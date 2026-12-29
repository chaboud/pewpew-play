(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ku="180",W1=0,af=1,q1=2,Lp=1,$1=2,ts=3,Hi=0,Bn=1,Ne=2,Ds=0,tr=1,rf=2,of=3,lf=4,Ip=5,ea=100,X1=101,Y1=102,j1=103,K1=104,Dp=200,Up=201,Z1=202,J1=203,Dl=204,yo=205,Q1=206,tg=207,eg=208,ng=209,ig=210,sg=211,ag=212,rg=213,og=214,kh=0,Lh=1,Ih=2,ua=3,Dh=4,Uh=5,Nh=6,Fh=7,Np=0,lg=1,cg=2,Us=0,hg=1,ug=2,fg=3,dg=4,pg=5,mg=6,gg=7,Fp=300,rr=301,or=302,Oh=303,zh=304,nc=306,lr=1e3,Ps=1001,Bh=1002,_n=1003,vg=1004,Ho=1005,Re=1006,Sc=1007,ui=1008,Si=1009,Op=1010,zp=1011,wo=1012,Zu=1013,us=1014,Di=1015,ga=1016,Ju=1017,Qu=1018,Mo=1020,Bp=35902,Hp=35899,Gp=1021,Vp=1022,fi=1023,_o=1026,bo=1027,oa=1028,t0=1029,Wp=1030,e0=1031,n0=1033,wl=33776,Ml=33777,_l=33778,bl=33779,Hh=35840,Gh=35841,Vh=35842,Wh=35843,qh=36196,$h=37492,Xh=37496,Yh=37808,jh=37809,Kh=37810,Zh=37811,Jh=37812,Qh=37813,tu=37814,eu=37815,nu=37816,iu=37817,su=37818,au=37819,ru=37820,ou=37821,lu=36492,cu=36494,hu=36495,uu=36283,fu=36284,du=36285,pu=36286,xg=3200,yg=3201,wg=0,Mg=1,Ts="",Fn="srgb",fa="srgb-linear",Ul="linear",xe="srgb",wa=7680,cf=519,_g=512,bg=513,Sg=514,i0=515,Eg=516,Tg=517,Ag=518,Rg=519,hf=35044,cr=35048,ze="300 es",Ui=2e3,Nl=2001;class Mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ec=Math.PI/180,mu=180/Math.PI;function Po(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Cg(i,t){return(i%t+t)%t}function Tc(i,t,e){return(1-e)*i+e*t}function kr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _r{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const _=Math.sqrt(x),S=Math.atan2(_,p*w);m=Math.sin(m*S)/_,o=Math.sin(o*S)/_}const y=o*w;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),f=l(n/2),d=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ac=new B,uf=new _r;class Jt{constructor(t,e,n,s,a,r,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],w=s[1],x=s[4],y=s[7],_=s[2],S=s[5],E=s[8];return a[0]=r*v+o*w+l*_,a[3]=r*m+o*x+l*S,a[6]=r*p+o*y+l*E,a[1]=c*v+h*w+u*_,a[4]=c*m+h*x+u*S,a[7]=c*p+h*y+u*E,a[2]=f*v+d*w+g*_,a[5]=f*m+d*x+g*S,a[8]=f*p+d*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*r)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rc=new Jt;function qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pg(){const i=Fl("canvas");return i.style.display="block",i}const ff={};function So(i){i in ff||(ff[i]=!0,console.warn(i))}function kg(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const df=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){const i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xe&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return So("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return So("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:t,whitePoint:n,transfer:Ul,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}const ue=Lg();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ma;class Ig{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ma===void 0&&(Ma=Fl("canvas")),Ma.width=t.width,Ma.height=t.height;const s=Ma.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ma}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=rs(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dg=0;class s0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Cc(s[r].image)):a.push(Cc(s[r]))}else a=Cc(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ig.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ug=0;const Pc=new B;class bn extends Mr{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,n=Ps,s=Ps,a=Re,r=ui,o=fi,l=Si,c=bn.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Po(),this.name="",this.source=new s0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Bh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Bh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Fp;bn.DEFAULT_ANISOTROPY=1;class $t{constructor(t=0,e=0,n=0,s=1){$t.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(d+1)/2,_=(p+1)/2,S=(h+f)/4,E=(u+v)/4,R=(g+m)/4;return x>y&&x>_?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=S/n,a=E/n):y>_?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=S/s,a=R/s):_<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(_),n=E/a,s=R/a),this.set(n,s,a,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ng extends Mr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);const s={width:t,height:e,depth:n.depth},a=new bn(s);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new s0(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends Ng{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $p extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gu extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ko{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,pi):pi.fromBufferAttribute(a,r),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Vo.subVectors(this.max,Lr),_a.subVectors(t.a,Lr),ba.subVectors(t.b,Lr),Sa.subVectors(t.c,Lr),gs.subVectors(ba,_a),vs.subVectors(Sa,ba),Ws.subVectors(_a,Sa);let e=[0,-gs.z,gs.y,0,-vs.z,vs.y,0,-Ws.z,Ws.y,gs.z,0,-gs.x,vs.z,0,-vs.x,Ws.z,0,-Ws.x,-gs.y,gs.x,0,-vs.y,vs.x,0,-Ws.y,Ws.x,0];return!kc(e,_a,ba,Sa,Vo)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,_a,ba,Sa,Vo))?!1:(Wo.crossVectors(gs,vs),e=[Wo.x,Wo.y,Wo.z],kc(e,_a,ba,Sa,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qi=[new B,new B,new B,new B,new B,new B,new B,new B],pi=new B,Go=new ko,_a=new B,ba=new B,Sa=new B,gs=new B,vs=new B,Ws=new B,Lr=new B,Vo=new B,Wo=new B,qs=new B;function kc(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){qs.fromArray(i,a);const o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Fg=new ko,Ir=new B,Lc=new B;class va{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fg.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);const e=Ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Lc)),this.expandByPoint(Ir.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const $i=new B,Ic=new B,qo=new B,xs=new B,Dc=new B,$o=new B,Uc=new B;class Og{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(Ic);const a=t.distanceTo(e)*.5,r=-this.direction.dot(qo),o=xs.dot(this.direction),l=-xs.dot(qo),c=xs.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*l-o,f=r*o-l,g=a*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ic).addScaledVector(qo,f),d}intersectSphere(t,e){$i.subVectors(t.center,this.origin);const n=$i.dot(this.direction),s=$i.dot($i)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,a){Dc.subVectors(e,t),$o.subVectors(n,t),Uc.crossVectors(Dc,$o);let r=this.direction.dot(Uc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;xs.subVectors(this.origin,t);const l=o*this.direction.dot($o.crossVectors(xs,$o));if(l<0)return null;const c=o*this.direction.dot(Dc.cross(xs));if(c<0||l+c>r)return null;const h=-o*xs.dot(Uc);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,n,s,a,r,o,l,c,h,u,f,d,g,v,m){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,a,r,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ea.setFromMatrixColumn(t,0).length(),a=1/Ea.setFromMatrixColumn(t,1).length(),r=1/Ea.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,d=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zg,t,Bg)}lookAt(t,e,n){const s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ys.crossVectors(n,$n),ys.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ys.crossVectors(n,$n)),ys.normalize(),Xo.crossVectors($n,ys),s[0]=ys.x,s[4]=Xo.x,s[8]=$n.x,s[1]=ys.y,s[5]=Xo.y,s[9]=$n.y,s[2]=ys.z,s[6]=Xo.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],w=n[3],x=n[7],y=n[11],_=n[15],S=s[0],E=s[4],R=s[8],b=s[12],M=s[1],T=s[5],P=s[9],k=s[13],N=s[2],H=s[6],F=s[10],z=s[14],U=s[3],W=s[7],X=s[11],J=s[15];return a[0]=r*S+o*M+l*N+c*U,a[4]=r*E+o*T+l*H+c*W,a[8]=r*R+o*P+l*F+c*X,a[12]=r*b+o*k+l*z+c*J,a[1]=h*S+u*M+f*N+d*U,a[5]=h*E+u*T+f*H+d*W,a[9]=h*R+u*P+f*F+d*X,a[13]=h*b+u*k+f*z+d*J,a[2]=g*S+v*M+m*N+p*U,a[6]=g*E+v*T+m*H+p*W,a[10]=g*R+v*P+m*F+p*X,a[14]=g*b+v*k+m*z+p*J,a[3]=w*S+x*M+y*N+_*U,a[7]=w*E+x*T+y*H+_*W,a[11]=w*R+x*P+y*F+_*X,a[15]=w*b+x*k+y*z+_*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*u-s*c*u-a*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+a*r*f-s*r*d+s*c*h-a*l*h)+m*(+e*c*u-e*o*d-a*r*u+n*r*d+a*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],w=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,x=g*f*c-h*m*c-g*l*d+r*m*d+h*l*p-r*f*p,y=h*v*c-g*u*c+g*o*d-r*v*d-h*o*p+r*u*p,_=g*u*l-h*v*l-g*o*f+r*v*f+h*o*m-r*u*m,S=e*w+n*x+s*y+a*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=w*E,t[1]=(v*f*a-u*m*a-v*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*a-v*l*a+v*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(u*l*a-o*f*a-u*s*c+n*f*c+o*s*d-n*l*d)*E,t[4]=x*E,t[5]=(h*m*a-g*f*a+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*a-r*m*a-g*s*c+e*m*c+r*s*p-e*l*p)*E,t[7]=(r*f*a-h*l*a+h*s*c-e*f*c-r*s*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*a-h*v*a-g*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(r*v*a-g*o*a+g*n*c-e*v*c-r*n*p+e*o*p)*E,t[11]=(h*o*a-r*u*a-h*n*c+e*u*c+r*n*d-e*o*d)*E,t[12]=_*E,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-r*v*s-g*n*l+e*v*l+r*n*m-e*o*m)*E,t[15]=(r*u*s-h*o*s+h*n*l-e*u*l-r*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,g=a*u,v=r*h,m=r*u,p=o*u,w=l*c,x=l*h,y=l*u,_=n.x,S=n.y,E=n.z;return s[0]=(1-(v+p))*_,s[1]=(d+y)*_,s[2]=(g-x)*_,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-w)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Ea.set(s[0],s[1],s[2]).length();const r=Ea.set(s[4],s[5],s[6]).length(),o=Ea.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],mi.copy(this);const c=1/a,h=1/r,u=1/o;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Ui,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===Ui)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Nl)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Ui,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===Ui)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===Nl)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ea=new B,mi=new Se,zg=new B(0,0,0),Bg=new B(1,1,1),ys=new B,Xo=new B,$n=new B,mf=new Se,gf=new _r;class fs{constructor(t=0,e=0,n=0,s=fs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fs.DEFAULT_ORDER="XYZ";class Xp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hg=0;const vf=new B,Ta=new _r,Xi=new Se,Yo=new B,Dr=new B,Gg=new B,Vg=new _r,xf=new B(1,0,0),yf=new B(0,1,0),wf=new B(0,0,1),Mf={type:"added"},Wg={type:"removed"},Aa={type:"childadded",child:null},Nc={type:"childremoved",child:null};class Qn extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const t=new B,e=new fs,n=new _r,s=new B(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Qn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ta.setFromAxisAngle(t,e),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(t,e){return Ta.setFromAxisAngle(t,e),this.quaternion.premultiply(Ta),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(wf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Dr,Yo,this.up):Xi.lookAt(Yo,Dr,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Ta.setFromRotationMatrix(Xi),this.quaternion.premultiply(Ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),Aa.child=t,this.dispatchEvent(Aa),Aa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wg),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),Aa.child=t,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Qn.DEFAULT_UP=new B(0,1,0);Qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new B,Yi=new B,Fc=new B,ji=new B,Ra=new B,Ca=new B,_f=new B,Oc=new B,zc=new B,Bc=new B,Hc=new $t,Gc=new $t,Vc=new $t;class xi{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){gi.subVectors(s,e),Yi.subVectors(n,e),Fc.subVectors(t,e);const r=gi.dot(gi),o=gi.dot(Yi),l=gi.dot(Fc),c=Yi.dot(Yi),h=Yi.dot(Fc),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ji.x),l.addScaledVector(r,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return Hc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Hc,a.x),r.addScaledVector(Gc,a.y),r.addScaledVector(Vc,a.z),r}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),Yi.subVectors(t,e),gi.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return xi.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Ra.subVectors(s,n),Ca.subVectors(a,n),Oc.subVectors(t,n);const l=Ra.dot(Oc),c=Ca.dot(Oc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);const h=Ra.dot(zc),u=Ca.dot(zc);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ra,r);Bc.subVectors(t,a);const d=Ra.dot(Bc),g=Ca.dot(Bc);if(g>=0&&d<=g)return e.copy(a);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ca,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return _f.subVectors(a,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(_f,o);const p=1/(m+v+f);return r=v*p,o=f*p,e.copy(n).addScaledVector(Ra,r).addScaledVector(Ca,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Cg(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Wc(r,a,t+1/3),this.g=Wc(r,a,t),this.b=Wc(r,a,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){const n=Yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return ue.workingToColorSpace(pn.copy(this),t),Math.round(se(pn.r*255,0,255))*65536+Math.round(se(pn.g*255,0,255))*256+Math.round(se(pn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,a=pn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Fn){ue.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(jo);const n=Tc(ws.h,jo.h,e),s=Tc(ws.s,jo.s,e),a=Tc(ws.l,jo.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new pe;pe.NAMES=Yp;let qg=0;class ic extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=tr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=yo,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==yo&&(n.blendDst=this.blendDst),this.blendEquation!==ea&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ua&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oo extends ic{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new B,Ko=new Ht;let $g=0;class ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=In(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array),a=In(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hf&&(t.usage=this.usage),t}}class jp extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kp extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xg=0;const si=new Se,qc=new Qn,Pa=new B,Xn=new ko,Ur=new ko,en=new B;class ge extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qp(t)?Kp:jp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pa).negate(),this.translate(Pa.x,Pa.y,Pa.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ko);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Xn.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new va);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Xn.min,Ur.min),Xn.expandByPoint(en),en.addVectors(Xn.max,Ur.max),Xn.expandByPoint(en)):(Xn.expandByPoint(Ur.min),Xn.expandByPoint(Ur.max))}Xn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)en.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(en));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Pa.fromBufferAttribute(t,c),en.add(Pa)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new B,l[R]=new B;const c=new B,h=new B,u=new B,f=new Ht,d=new Ht,g=new Ht,v=new B,m=new B;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(a,R),d.fromBufferAttribute(a,b),g.fromBufferAttribute(a,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),o[R].add(v),o[b].add(v),o[M].add(v),l[R].add(m),l[b].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,b=w.length;R<b;++R){const M=w[R],T=M.start,P=M.count;for(let k=T,N=T+P;k<N;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new B,y=new B,_=new B,S=new B;function E(R){_.fromBufferAttribute(s,R),S.copy(_);const b=o[R];x.copy(b),x.sub(_.multiplyScalar(_.dot(b))).normalize(),y.crossVectors(S,b);const T=y.dot(l[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,T)}for(let R=0,b=w.length;R<b;++R){const M=w[R],T=M.start,P=M.count;for(let k=T,N=T+P;k<N;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,a=new B,r=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new Se,$s=new Og,Zo=new va,Sf=new B,Jo=new B,Qo=new B,tl=new B,$c=new B,el=new B,Ef=new B,nl=new B;class Zt extends Qn{constructor(t=new ge,e=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){el.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&($c.fromBufferAttribute(u,t),r?el.addScaledVector($c,h):el.addScaledVector($c.sub(e),h))}e.add(el)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(a),$s.copy(t.ray).recast(t.near),!(Zo.containsPoint($s.origin)===!1&&($s.intersectSphere(Zo,Sf)===null||$s.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(a).invert(),$s.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,_=x;y<_;y+=3){const S=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);s=il(this,p,t,n,c,h,u,S,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=il(this,r,t,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,_=x;y<_;y+=3){const S=y,E=y+1,R=y+2;s=il(this,p,t,n,c,h,u,S,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=m,x=m+1,y=m+2;s=il(this,r,t,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Yg(i,t,e,n,s,a,r,o){let l;if(t.side===Bn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Hi,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,Jo),i.getVertexPosition(l,Qo),i.getVertexPosition(c,tl);const h=Yg(i,t,e,n,Jo,Qo,tl,Ef);if(h){const u=new B;xi.getBarycoord(Ef,Jo,Qo,tl,u),s&&(h.uv=xi.getInterpolatedAttribute(s,o,l,c,u,new Ht)),a&&(h.uv1=xi.getInterpolatedAttribute(a,o,l,c,u,new Ht)),r&&(h.normal=xi.getInterpolatedAttribute(r,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new B,materialIndex:0};xi.getNormal(Jo,Qo,tl,f.normal),h.face=f,h.barycoord=u}return h}class br extends ge{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(v,m,p,w,x,y,_,S,E,R,b){const M=y/E,T=_/R,P=y/2,k=_/2,N=S/2,H=E+1,F=R+1;let z=0,U=0;const W=new B;for(let X=0;X<F;X++){const J=X*T-k;for(let ut=0;ut<H;ut++){const ht=ut*M-P;W[v]=ht*w,W[m]=J*x,W[p]=N,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ut/E),u.push(1-X/R),z+=1}}for(let X=0;X<R;X++)for(let J=0;J<E;J++){const ut=f+J+H*X,ht=f+J+H*(X+1),kt=f+(J+1)+H*(X+1),yt=f+(J+1)+H*X;l.push(ut,ht,yt),l.push(ht,kt,yt),U+=6}o.addGroup(d,U,b),d+=U,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function En(i){const t={};for(let e=0;e<i.length;e++){const n=hr(i[e]);for(const s in n)t[s]=n[s]}return t}function jg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zp(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Kg={clone:hr,merge:En};var Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends ic{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class a0 extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ms=new B,Tf=new Ht,Af=new Ht;class Kn extends a0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=mu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mu*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ka=-90,La=1;class Qg extends Qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kn(ka,La,t,e);s.layers=this.layers,this.add(s);const a=new Kn(ka,La,t,e);a.layers=this.layers,this.add(a);const r=new Kn(ka,La,t,e);r.layers=this.layers,this.add(r);const o=new Kn(ka,La,t,e);o.layers=this.layers,this.add(o);const l=new Kn(ka,La,t,e);l.layers=this.layers,this.add(l);const c=new Kn(ka,La,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jp extends bn{constructor(t=[],e=rr,n,s,a,r,o,l,c,h){super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tv extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new br(5,5,5),a=new ds({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Ds});a.uniforms.tEquirect.value=e;const r=new Zt(s,a),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=Re),new Qg(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class fn extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ev={type:"move"};class Xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class vu extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class os extends bn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=_n,h=_n,u,f){super(null,r,o,l,c,h,s,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yc=new B,nv=new B,iv=new Jt;class Js{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Yc.subVectors(n,e).cross(nv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||iv.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new va,sv=new Ht(.5,.5),sl=new B;class Qp{constructor(t=new Js,e=new Js,n=new Js,s=new Js,a=new Js,r=new Js){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],g=a[8],v=a[9],m=a[10],p=a[11],w=a[12],x=a[13],y=a[14],_=a[15];if(s[0].setComponents(c-r,d-h,p-g,_-w).normalize(),s[1].setComponents(c+r,d+h,p+g,_+w).normalize(),s[2].setComponents(c+o,d+u,p+v,_+x).normalize(),s[3].setComponents(c-o,d-u,p-v,_-x).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,_-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,_-y).normalize(),e===Ui)s[5].setComponents(c+l,d+f,p+m,_+y).normalize();else if(e===Nl)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);const e=sv.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sc extends bn{constructor(t,e,n=us,s,a,r,o=_n,l=_n,c,h=_o,u=1){if(h!==_o&&h!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new s0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class tm extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class r0 extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new B,h=new Ht;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class o0 extends ge{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function w(){const y=new B,_=new B;let S=0;const E=(e-t)/n;for(let R=0;R<=a;R++){const b=[],M=R/a,T=M*(e-t)+t;for(let P=0;P<=s;P++){const k=P/s,N=k*l+o,H=Math.sin(N),F=Math.cos(N);_.x=T*H,_.y=-M*n+m,_.z=T*F,u.push(_.x,_.y,_.z),y.set(H,E,F).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-M),b.push(g++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<a;b++){const M=v[b][R],T=v[b+1][R],P=v[b+1][R+1],k=v[b][R+1];(t>0||b!==0)&&(h.push(M,T,k),S+=3),(e>0||b!==a-1)&&(h.push(T,P,k),S+=3)}c.addGroup(p,S,0),p+=S}function x(y){const _=g,S=new Ht,E=new B;let R=0;const b=y===!0?t:e,M=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const T=g;for(let P=0;P<=s;P++){const N=P/s*l+o,H=Math.cos(N),F=Math.sin(N);E.x=b*F,E.y=m*M,E.z=b*H,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=H*.5+.5,S.y=F*.5*M+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){const k=_+P,N=T+P;y===!0?h.push(N,N+1,k):h.push(N+1,N,k),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class l0 extends o0{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new l0(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class c0 extends ge{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/e,u=new B,f=new Ht,d=new B,g=new B,v=new B;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let w=0;w<=e;w++){const x=n+w*h*s,y=Math.sin(x),_=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*_,r.push(u.x,u.y,u.z),f.x=w/e,f.y=S/(t.length-1),o.push(f.x,f.y);const E=l[3*S+0]*y,R=l[3*S+1],b=l[3*S+0]*_;c.push(E,R,b)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const y=x+w*t.length,_=y,S=y+t.length,E=y+t.length+1,R=y+1;a.push(_,S,R),a.push(E,R,S)}this.setIndex(a),this.setAttribute("position",new ae(r,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c0(t.points,t.segments,t.phiStart,t.phiLength)}}class Sr extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const w=p*f-r;for(let x=0;x<c;x++){const y=x*u-a;g.push(y,-w,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const x=w+c*p,y=w+c*(p+1),_=w+1+c*(p+1),S=w+1+c*p;d.push(x,y,S),d.push(y,_,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.width,t.height,t.widthSegments,t.heightSegments)}}class h0 extends ge{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new B,f=new B,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){const S=_/e;u.x=-t*Math.cos(s+S*a)*Math.sin(r+x*o),u.y=t*Math.cos(r+x*o),u.z=t*Math.sin(s+S*a)*Math.sin(r+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+y,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],y=h[p][w],_=h[p+1][w],S=h[p+1][w+1];(p!==0||r>0)&&d.push(x,y,S),(p!==n-1||l<Math.PI)&&d.push(y,_,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class We extends ds{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class av extends ic{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rv extends ic{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class u0 extends a0{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Os extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class ov extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Rf(i,t,e,n){const s=lv(n);switch(e){case Gp:return i*t;case oa:return i*t/s.components*s.byteLength;case t0:return i*t/s.components*s.byteLength;case Wp:return i*t*2/s.components*s.byteLength;case e0:return i*t*2/s.components*s.byteLength;case Vp:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case n0:return i*t*4/s.components*s.byteLength;case wl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _l:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gh:case Wh:return Math.max(i,16)*Math.max(t,8)/4;case Hh:case Vh:return Math.max(i,8)*Math.max(t,8)/2;case qh:case $h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case iu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case su:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lu:case cu:case hu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uu:case fu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case du:case pu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lv(i){switch(i){case Si:case Op:return{byteLength:1,components:1};case wo:case zp:case ga:return{byteLength:2,components:1};case Ju:case Qu:return{byteLength:2,components:4};case us:case Zu:case Di:return{byteLength:4,components:1};case Bp:case Hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ku}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ku);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function em(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function cv(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gv=`#ifdef USE_AOMAP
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
#endif`,vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xv=`#ifdef USE_BATCHING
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
#endif`,yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_v=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bv=`#ifdef USE_IRIDESCENCE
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
#endif`,Sv=`#ifdef USE_BUMPMAP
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Iv=`#define PI 3.141592653589793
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
} // validated`,Dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zv=`#ifdef USE_GRADIENTMAP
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
}`,Jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e2=`uniform bool receiveShadow;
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
#endif`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o2=`PhysicalMaterial material;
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
#endif`,l2=`struct PhysicalMaterial {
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
}`,c2=`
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
#endif`,h2=`#if defined( RE_IndirectDiffuse )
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
#endif`,u2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y2=`#if defined( USE_POINTS_UV )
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
#endif`,w2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E2=`#ifdef USE_MORPHTARGETS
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
#endif`,T2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L2=`#ifdef USE_NORMALMAP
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
#endif`,I2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y2=`float getShadowMask() {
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
}`,j2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,Z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J2=`#ifdef USE_SKINNING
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
#endif`,Q2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define MATCAP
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define NORMAL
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
}`,Px=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Dx=`#define STANDARD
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
}`,Ux=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:hv,alphahash_pars_fragment:uv,alphamap_fragment:fv,alphamap_pars_fragment:dv,alphatest_fragment:pv,alphatest_pars_fragment:mv,aomap_fragment:gv,aomap_pars_fragment:vv,batching_pars_vertex:xv,batching_vertex:yv,begin_vertex:wv,beginnormal_vertex:Mv,bsdfs:_v,iridescence_fragment:bv,bumpmap_pars_fragment:Sv,clipping_planes_fragment:Ev,clipping_planes_pars_fragment:Tv,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Rv,color_fragment:Cv,color_pars_fragment:Pv,color_pars_vertex:kv,color_vertex:Lv,common:Iv,cube_uv_reflection_fragment:Dv,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Nv,displacementmap_vertex:Fv,emissivemap_fragment:Ov,emissivemap_pars_fragment:zv,colorspace_fragment:Bv,colorspace_pars_fragment:Hv,envmap_fragment:Gv,envmap_common_pars_fragment:Vv,envmap_pars_fragment:Wv,envmap_pars_vertex:qv,envmap_physical_pars_fragment:n2,envmap_vertex:$v,fog_vertex:Xv,fog_pars_vertex:Yv,fog_fragment:jv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Zv,lightmap_pars_fragment:Jv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:t2,lights_pars_begin:e2,lights_toon_fragment:i2,lights_toon_pars_fragment:s2,lights_phong_fragment:a2,lights_phong_pars_fragment:r2,lights_physical_fragment:o2,lights_physical_pars_fragment:l2,lights_fragment_begin:c2,lights_fragment_maps:h2,lights_fragment_end:u2,logdepthbuf_fragment:f2,logdepthbuf_pars_fragment:d2,logdepthbuf_pars_vertex:p2,logdepthbuf_vertex:m2,map_fragment:g2,map_pars_fragment:v2,map_particle_fragment:x2,map_particle_pars_fragment:y2,metalnessmap_fragment:w2,metalnessmap_pars_fragment:M2,morphinstance_vertex:_2,morphcolor_vertex:b2,morphnormal_vertex:S2,morphtarget_pars_vertex:E2,morphtarget_vertex:T2,normal_fragment_begin:A2,normal_fragment_maps:R2,normal_pars_fragment:C2,normal_pars_vertex:P2,normal_vertex:k2,normalmap_pars_fragment:L2,clearcoat_normal_fragment_begin:I2,clearcoat_normal_fragment_maps:D2,clearcoat_pars_fragment:U2,iridescence_pars_fragment:N2,opaque_fragment:F2,packing:O2,premultiplied_alpha_fragment:z2,project_vertex:B2,dithering_fragment:H2,dithering_pars_fragment:G2,roughnessmap_fragment:V2,roughnessmap_pars_fragment:W2,shadowmap_pars_fragment:q2,shadowmap_pars_vertex:$2,shadowmap_vertex:X2,shadowmask_pars_fragment:Y2,skinbase_vertex:j2,skinning_pars_vertex:K2,skinning_vertex:Z2,skinnormal_vertex:J2,specularmap_fragment:Q2,specularmap_pars_fragment:tx,tonemapping_fragment:ex,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:ax,uv_pars_vertex:rx,uv_vertex:ox,worldpos_vertex:lx,background_vert:cx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:fx,cube_vert:dx,cube_frag:px,depth_vert:mx,depth_frag:gx,distanceRGBA_vert:vx,distanceRGBA_frag:xx,equirect_vert:yx,equirect_frag:wx,linedashed_vert:Mx,linedashed_frag:_x,meshbasic_vert:bx,meshbasic_frag:Sx,meshlambert_vert:Ex,meshlambert_frag:Tx,meshmatcap_vert:Ax,meshmatcap_frag:Rx,meshnormal_vert:Cx,meshnormal_frag:Px,meshphong_vert:kx,meshphong_frag:Lx,meshphysical_vert:Ix,meshphysical_frag:Dx,meshtoon_vert:Ux,meshtoon_frag:Nx,points_vert:Fx,points_frag:Ox,shadow_vert:zx,shadow_frag:Bx,sprite_vert:Hx,sprite_frag:Gx},gt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Pi={basic:{uniforms:En([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:En([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:En([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:En([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:En([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:En([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:En([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:En([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:En([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:En([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:En([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:En([gt.common,gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:En([gt.lights,gt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Pi.physical={uniforms:En([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const al={r:0,b:0,g:0},Ys=new fs,Vx=new Se;function Wx(i,t,e,n,s,a,r){const o=new pe(0);let l=a===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const _=g(x);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===nc)?(h===void 0&&(h=new Zt(new br(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:hr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ys.copy(y.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Ys)),h.material.toneMapped=ue.getTransfer(_.colorSpace)!==xe,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Zt(new Sr(2,2),new ds({name:"BackgroundMaterial",uniforms:hr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(al,Zp(i)),n.buffers.color.setClear(al.r,al.g,al.b,y,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m,dispose:w}}function qx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(M,T,P,k,N){let H=!1;const F=u(k,P,T);a!==F&&(a=F,c(a.object)),H=d(M,k,P,N),H&&g(M,k,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(M,T,P,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,P){const k=P.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let H=N[T.id];H===void 0&&(H={},N[T.id]=H);let F=H[k];return F===void 0&&(F=f(l()),H[k]=F),F}function f(M){const T=[],P=[],k=[];for(let N=0;N<e;N++)T[N]=0,P[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,T,P,k){const N=a.attributes,H=T.attributes;let F=0;const z=P.getAttributes();for(const U in z)if(z[U].location>=0){const X=N[U];let J=H[U];if(J===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;F++}return a.attributesNum!==F||a.index!==k}function g(M,T,P,k){const N={},H=T.attributes;let F=0;const z=P.getAttributes();for(const U in z)if(z[U].location>=0){let X=H[U];X===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));const J={};J.attribute=X,X&&X.data&&(J.data=X.data),N[U]=J,F++}a.attributes=N,a.attributesNum=F,a.index=k}function v(){const M=a.newAttributes;for(let T=0,P=M.length;T<P;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){const P=a.newAttributes,k=a.enabledAttributes,N=a.attributeDivisors;P[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),N[M]!==T&&(i.vertexAttribDivisor(M,T),N[M]=T)}function w(){const M=a.newAttributes,T=a.enabledAttributes;for(let P=0,k=T.length;P<k;P++)T[P]!==M[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function x(M,T,P,k,N,H,F){F===!0?i.vertexAttribIPointer(M,T,P,N,H):i.vertexAttribPointer(M,T,P,k,N,H)}function y(M,T,P,k){v();const N=k.attributes,H=P.getAttributes(),F=T.defaultAttributeValues;for(const z in H){const U=H[z];if(U.location>=0){let W=N[z];if(W===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const X=W.normalized,J=W.itemSize,ut=t.get(W);if(ut===void 0)continue;const ht=ut.buffer,kt=ut.type,yt=ut.bytesPerElement,Y=kt===i.INT||kt===i.UNSIGNED_INT||W.gpuType===Zu;if(W.isInterleavedBufferAttribute){const Q=W.data,dt=Q.stride,At=W.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<U.locationSize;mt++)p(U.location+mt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<U.locationSize;mt++)m(U.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let mt=0;mt<U.locationSize;mt++)x(U.location+mt,J/U.locationSize,kt,X,dt*yt,(At+J/U.locationSize*mt)*yt,Y)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)p(U.location+Q,W.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Q=0;Q<U.locationSize;Q++)x(U.location+Q,J/U.locationSize,kt,X,J*yt,J/U.locationSize*Q*yt,Y)}}else if(F!==void 0){const X=F[z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}w()}function _(){R();for(const M in n){const T=n[M];for(const P in T){const k=T[P];for(const N in k)h(k[N].object),delete k[N];delete T[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const P in T){const k=T[P];for(const N in k)h(k[N].object),delete k[N];delete T[P]}delete n[M.id]}function E(M){for(const T in n){const P=n[T];if(P[M.id]===void 0)continue;const k=P[M.id];for(const N in k)h(k[N].object),delete k[N];delete P[M.id]}}function R(){b(),r=!0,a!==s&&(a=s,c(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function $x(i,t,e){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===ga&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Si&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Di&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:_,maxSamples:S}}function Yx(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Js,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const w=a?0:n,x=w*4;let y=p.clippingState||null;l.value=y,y=h(g,f,x,d);for(let _=0;_!==x;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)r.copy(u[x]).applyMatrix4(w,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function jx(i){let t=new WeakMap;function e(r,o){return o===Oh?r.mapping=rr:o===zh&&(r.mapping=or),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Oh||o===zh)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new tv(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const qa=4,Cf=[.125,.215,.35,.446,.526,.582],na=20,jc=new u0,Pf=new pe;let Kc=null,Zc=0,Jc=0,Qc=!1;const Qs=(1+Math.sqrt(5))/2,Ia=1/Qs,kf=[new B(-Qs,Ia,0),new B(Qs,Ia,0),new B(-Ia,0,Qs),new B(Ia,0,Qs),new B(0,Qs,-Ia),new B(0,Qs,Ia),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Kx=new B;class Lf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Kx}=a;Kc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kc,Zc,Jc),this._renderer.xr.enabled=Qc,t.scissorTest=!1,rl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:ga,format:fi,colorSpace:fa,depthBuffer:!1},s=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zx(a)),this._blurMaterial=Jx(a,t,e)}return s}_compileMaterial(t){const e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,jc)}_sceneToCubeUV(t,e,n,s,a){const l=new Kn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Pf),u.toneMapping=Us,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new oo({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),m=new Zt(new br,v);let p=!1;const w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,p=!0):(v.color.copy(Pf),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[x],a.y,a.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[x],a.z)):(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[x]));const _=this._cubeSize;rl(s,y*_,x>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Zt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;rl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,jc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=kf[(s-a-1)%kf.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Zt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*na-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):na;m>na&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${na}`);const p=[];let w=0;for(let E=0;E<na;++E){const R=E/v,b=Math.exp(-R*R/2);p.push(b),E===0?w+=b:E<m&&(w+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const y=this._sizeLods[s],_=3*y*(s>x-qa?s-x+qa:0),S=4*(this._cubeSize-y);rl(e,_,S,3*y,2*y),l.setRenderTarget(e),l.render(u,jc)}}function Zx(i){const t=[],e=[],n=[];let s=i;const a=i-qa+1+Cf.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>i-qa?l=Cf[r-i+qa-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,R=S>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];w.set(b,v*g*S),x.set(f,m*g*S);const M=[S,S,S,S,S,S];y.set(M,p*g*S)}const _=new ge;_.setAttribute("position",new ee(w,v)),_.setAttribute("uv",new ee(x,m)),_.setAttribute("faceIndex",new ee(y,p)),t.push(_),s>qa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(i,t,e){const n=new Hn(i,t,e);return n.texture.mapping=nc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jx(i,t,e){const n=new Float32Array(na),s=new B(0,1,0);return new ds({name:"SphericalGaussianBlur",defines:{n:na,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:f0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Df(){return new ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:f0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Uf(){return new ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:f0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function f0(){return`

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
	`}function Qx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Oh||l===zh,h=l===rr||l===or;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Lf(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Lf(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function ty(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&So("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ey(i,t,e,n){const s={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let x=0,y=w.length;x<y;x+=3){const _=w[x+0],S=w[x+1],E=w[x+2];f.push(_,S,S,E,E,_)}}else if(g!==void 0){const w=g.array;v=g.version;for(let x=0,y=w.length/3-1;x<y;x+=3){const _=x+0,S=x+1,E=x+2;f.push(_,S,S,E,E,_)}}else return;const m=new(qp(f)?Kp:jp)(f,1);m.version=v;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ny(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,a,f*r),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,a,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,a,f,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function iy(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sy(i,t,e){const n=new WeakMap,s=new $t;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*_*4*u),E=new $p(S,y,_,u);E.type=Di,E.needsUpdate=!0;const R=x*4;for(let M=0;M<u;M++){const T=m[M],P=p[M],k=w[M],N=y*_*4*M;for(let H=0;H<T.count;H++){const F=H*R;d===!0&&(s.fromBufferAttribute(T,H),S[N+F+0]=s.x,S[N+F+1]=s.y,S[N+F+2]=s.z,S[N+F+3]=0),g===!0&&(s.fromBufferAttribute(P,H),S[N+F+4]=s.x,S[N+F+5]=s.y,S[N+F+6]=s.z,S[N+F+7]=0),v===!0&&(s.fromBufferAttribute(k,H),S[N+F+8]=s.x,S[N+F+9]=s.y,S[N+F+10]=s.z,S[N+F+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Ht(y,_)},n.set(o,f),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function ay(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const nm=new bn,Nf=new sc(1,1),im=new $p,sm=new gu,am=new Jp,Ff=[],Of=[],zf=new Float32Array(16),Bf=new Float32Array(9),Hf=new Float32Array(4);function Er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Ff[s];if(a===void 0&&(a=new Float32Array(s),Ff[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ry(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function ly(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function cy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function hy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),tn(e,n)}}function uy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),tn(e,n)}}function fy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),tn(e,n)}}function dy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function py(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function my(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function gy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function vy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function yy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function wy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function My(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Nf.compareFunction=i0,a=Nf):a=nm,e.setTexture2D(t||a,s)}function _y(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sm,s)}function by(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||am,s)}function Sy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||im,s)}function Ey(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return xy;case 36295:return yy;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ty(i,t){i.uniform1fv(this.addr,t)}function Ay(i,t){const e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function Ry(i,t){const e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function Cy(i,t){const e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function Py(i,t){const e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ky(i,t){const e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ly(i,t){const e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Iy(i,t){i.uniform1iv(this.addr,t)}function Dy(i,t){i.uniform2iv(this.addr,t)}function Uy(i,t){i.uniform3iv(this.addr,t)}function Ny(i,t){i.uniform4iv(this.addr,t)}function Fy(i,t){i.uniform1uiv(this.addr,t)}function Oy(i,t){i.uniform2uiv(this.addr,t)}function zy(i,t){i.uniform3uiv(this.addr,t)}function By(i,t){i.uniform4uiv(this.addr,t)}function Hy(i,t,e){const n=this.cache,s=t.length,a=ac(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||nm,a[r])}function Gy(i,t,e){const n=this.cache,s=t.length,a=ac(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||sm,a[r])}function Vy(i,t,e){const n=this.cache,s=t.length,a=ac(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||am,a[r])}function Wy(i,t,e){const n=this.cache,s=t.length,a=ac(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||im,a[r])}function qy(i){switch(i){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return ky;case 35676:return Ly;case 5124:case 35670:return Iy;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Ny;case 5125:return Fy;case 36294:return Oy;case 36295:return zy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}class $y{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}}class Xy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qy(e.type)}}class Yy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const th=/(\w+)(\])?(\[|\.)?/g;function Gf(i,t){i.seq.push(t),i.map[t.id]=t}function jy(i,t,e){const n=i.name,s=n.length;for(th.lastIndex=0;;){const a=th.exec(n),r=th.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Gf(e,c===void 0?new $y(o,i,t):new Xy(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Yy(o),Gf(e,u)),e=u}}}class Sl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);jy(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Vf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ky=37297;let Zy=0;function Jy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Wf=new Jt;function Qy(i){ue._getMatrix(Wf,ue.workingColorSpace,i);const t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Ul:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Jy(i.getShaderSource(t),o)}else return a}function tw(i,t){const e=Qy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ew(i,t){let e;switch(t){case hg:e="Linear";break;case ug:e="Reinhard";break;case fg:e="Cineon";break;case dg:e="ACESFilmic";break;case mg:e="AgX";break;case gg:e="Neutral";break;case pg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ol=new B;function nw(){ue.getLuminanceCoefficients(ol);const i=ol.x.toFixed(4),t=ol.y.toFixed(4),e=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function sw(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aw(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Qr(i){return i!==""}function $f(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rw=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(rw,lw)}const ow=new Map;function lw(i,t){let e=Qt[t];if(e===void 0){const n=ow.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xu(e)}const cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(cw,hw)}function hw(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function uw(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function fw(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dw(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function pw(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Np:t="ENVMAP_BLENDING_MULTIPLY";break;case lg:t="ENVMAP_BLENDING_MIX";break;case cg:t="ENVMAP_BLENDING_ADD";break}return t}function mw(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gw(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=uw(e),c=fw(e),h=dw(e),u=pw(e),f=mw(e),d=iw(e),g=sw(a),v=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(m=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Us?ew("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,tw("linearToOutputTexel",e.outputColorSpace),nw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),r=xu(r),r=$f(r,e),r=Xf(r,e),o=xu(o),o=$f(o,e),o=Xf(o,e),r=Yf(r),o=Yf(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ze?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ze?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+m+r,y=w+p+o,_=Vf(s,s.VERTEX_SHADER,x),S=Vf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,_),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(T){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",H=P.trim(),F=k.trim(),z=N.trim();let U=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,S);else{const X=qf(s,_,"vertex"),J=qf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+X+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||z==="")&&(W=!1);W&&(T.diagnostics={runnable:U,programLog:H,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(_),s.deleteShader(S),R=new Sl(s,v),b=aw(s,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Ky)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=S,this}let vw=0;class xw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yw(t),e.set(t,n)),n}}class yw{constructor(t){this.id=vw++,this.code=t,this.usedTimes=0}}function ww(i,t,e,n,s,a,r){const o=new Xp,l=new xw,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,T,P,k){const N=P.fog,H=k.geometry,F=b.isMeshStandardMaterial?P.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),U=z&&z.mapping===nc?z.image.height:null,W=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=X!==void 0?X.length:0;let ut=0;H.morphAttributes.position!==void 0&&(ut=1),H.morphAttributes.normal!==void 0&&(ut=2),H.morphAttributes.color!==void 0&&(ut=3);let ht,kt,yt,Y;if(W){const fe=Pi[W];ht=fe.vertexShader,kt=fe.fragmentShader}else ht=b.vertexShader,kt=b.fragmentShader,l.update(b),yt=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);const Q=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),At=k.isInstancedMesh===!0,mt=k.isBatchedMesh===!0,Xt=!!b.map,re=!!b.matcap,D=!!z,oe=!!b.aoMap,Ft=!!b.lightMap,Ot=!!b.bumpMap,bt=!!b.normalMap,me=!!b.displacementMap,Tt=!!b.emissiveMap,jt=!!b.metalnessMap,Be=!!b.roughnessMap,Ie=b.anisotropy>0,I=b.clearcoat>0,A=b.dispersion>0,q=b.iridescence>0,et=b.sheen>0,st=b.transmission>0,tt=Ie&&!!b.anisotropyMap,It=I&&!!b.clearcoatMap,ft=I&&!!b.clearcoatNormalMap,Rt=I&&!!b.clearcoatRoughnessMap,Pt=q&&!!b.iridescenceMap,lt=q&&!!b.iridescenceThicknessMap,vt=et&&!!b.sheenColorMap,Bt=et&&!!b.sheenRoughnessMap,Lt=!!b.specularMap,it=!!b.specularColorMap,Dt=!!b.specularIntensityMap,O=st&&!!b.transmissionMap,at=st&&!!b.thicknessMap,pt=!!b.gradientMap,Mt=!!b.alphaMap,rt=b.alphaTest>0,nt=!!b.alphaHash,wt=!!b.extensions;let Yt=Us;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const Ee={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:kt,defines:b.defines,customVertexShaderID:yt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:mt,batchingColor:mt&&k._colorsTexture!==null,instancing:At,instancingColor:At&&k.instanceColor!==null,instancingMorph:At&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:fa,alphaToCoverage:!!b.alphaToCoverage,map:Xt,matcap:re,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:U,aoMap:oe,lightMap:Ft,bumpMap:Ot,normalMap:bt,displacementMap:f&&me,emissiveMap:Tt,normalMapObjectSpace:bt&&b.normalMapType===Mg,normalMapTangentSpace:bt&&b.normalMapType===wg,metalnessMap:jt,roughnessMap:Be,anisotropy:Ie,anisotropyMap:tt,clearcoat:I,clearcoatMap:It,clearcoatNormalMap:ft,clearcoatRoughnessMap:Rt,dispersion:A,iridescence:q,iridescenceMap:Pt,iridescenceThicknessMap:lt,sheen:et,sheenColorMap:vt,sheenRoughnessMap:Bt,specularMap:Lt,specularColorMap:it,specularIntensityMap:Dt,transmission:st,transmissionMap:O,thicknessMap:at,gradientMap:pt,opaque:b.transparent===!1&&b.blending===tr&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:rt,alphaHash:nt,combine:b.combine,mapUv:Xt&&v(b.map.channel),aoMapUv:oe&&v(b.aoMap.channel),lightMapUv:Ft&&v(b.lightMap.channel),bumpMapUv:Ot&&v(b.bumpMap.channel),normalMapUv:bt&&v(b.normalMap.channel),displacementMapUv:me&&v(b.displacementMap.channel),emissiveMapUv:Tt&&v(b.emissiveMap.channel),metalnessMapUv:jt&&v(b.metalnessMap.channel),roughnessMapUv:Be&&v(b.roughnessMap.channel),anisotropyMapUv:tt&&v(b.anisotropyMap.channel),clearcoatMapUv:It&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(b.sheenRoughnessMap.channel),specularMapUv:Lt&&v(b.specularMap.channel),specularColorMapUv:it&&v(b.specularColorMap.channel),specularIntensityMapUv:Dt&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:at&&v(b.thicknessMap.channel),alphaMapUv:Mt&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(bt||Ie),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Xt||Mt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Xt&&b.map.isVideoTexture===!0&&ue.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:Tt&&b.emissiveMap.isVideoTexture===!0&&ue.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ne,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&b.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)M.push(T),M.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(w(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const M=g[b.type];let T;if(M){const P=Pi[M];T=Kg.clone(P.uniforms)}else T=b.uniforms;return T}function _(b,M){let T;for(let P=0,k=h.length;P<k;P++){const N=h[P];if(N.cacheKey===M){T=N,++T.usedTimes;break}}return T===void 0&&(T=new gw(i,M,b,a),h.push(T)),T}function S(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:R}}function Mw(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function _w(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||_w),n.length>1&&n.sort(f||Kf),s.length>1&&s.sort(f||Kf)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function bw(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Zf,i.set(n,[r])):s>=a.length?(r=new Zf,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new pe};break;case"SpotLight":e={position:new B,direction:new B,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Ew(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Tw=0;function Aw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rw(i){const t=new Sw,e=Ew(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,a=new Se,r=new Se;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,w=0,x=0,y=0,_=0,S=0,E=0;c.sort(Aw);for(let b=0,M=c.length;b<M;b++){const T=c[b],P=T.color,k=T.intensity,N=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=P.r*k,u+=P.g*k,f+=P.b*k;else if(T.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(T.sh.coefficients[F],k);E++}else if(T.isDirectionalLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const z=T.shadow,U=e.get(T);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=T.shadow.matrix,w++}n.directional[d]=F,d++}else if(T.isSpotLight){const F=t.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(P).multiplyScalar(k),F.distance=N,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,n.spot[v]=F;const z=T.shadow;if(T.map&&(n.spotLightMap[_]=T.map,_++,z.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[v]=z.matrix,T.castShadow){const U=e.get(T);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=H,y++}v++}else if(T.isRectAreaLight){const F=t.get(T);F.color.copy(P).multiplyScalar(k),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=F,m++}else if(T.isPointLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const z=T.shadow,U=e.get(T);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=T.shadow.matrix,x++}n.point[g]=F,g++}else if(T.isHemisphereLight){const F=t.get(T);F.skyColor.copy(T.color).multiplyScalar(k),F.groundColor.copy(T.groundColor).multiplyScalar(k),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==_||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+_-S,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=_,R.numLightProbes=E,n.version=Tw++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Jf(i){const t=new Rw(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Cw(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Jf(i),t.set(s,[o])):a>=r.length?(o=new Jf(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kw=`uniform sampler2D shadow_pass;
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
}`;function Lw(i,t,e){let n=new Qp;const s=new Ht,a=new Ht,r=new $t,o=new av({depthPacking:yg}),l=new rv,c={},h=e.maxTextureSize,u={[Hi]:Bn,[Bn]:Hi,[Ne]:Ne},f=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Pw,fragmentShader:kw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lp;let p=this.type;this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ds),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const k=p!==ts&&this.type===ts,N=p===ts&&this.type!==ts;for(let H=0,F=S.length;H<F;H++){const z=S[H],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const W=U.getFrameExtents();if(s.multiply(W),a.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/W.x),s.x=a.x*W.x,U.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/W.y),s.y=a.y*W.y,U.mapSize.y=a.y)),U.map===null||k===!0||N===!0){const J=this.type!==ts?{minFilter:_n,magFilter:_n}:{};U.map!==null&&U.map.dispose(),U.map=new Hn(s.x,s.y,J),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const X=U.getViewportCount();for(let J=0;J<X;J++){const ut=U.getViewport(J);r.set(a.x*ut.x,a.y*ut.y,a.x*ut.z,a.y*ut.w),P.viewport(r),U.updateMatrices(z,J),n=U.getFrustum(),y(E,R,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===ts&&w(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,T)};function w(S,E){const R=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Hn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,R,d,v,null)}function x(S,E,R,b){let M=null;const T=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=M.uuid,k=E.uuid;let N=c[P];N===void 0&&(N={},c[P]=N);let H=N[k];H===void 0&&(H=M.clone(),N[k]=H,E.addEventListener("dispose",_)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,b===ts?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=R}return M}function y(S,E,R,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ts)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const k=t.update(S),N=S.material;if(Array.isArray(N)){const H=k.groups;for(let F=0,z=H.length;F<z;F++){const U=H[F],W=N[U.materialIndex];if(W&&W.visible){const X=x(S,W,b,M);S.onBeforeShadow(i,S,E,R,k,X,U),i.renderBufferDirect(R,null,k,X,S,U),S.onAfterShadow(i,S,E,R,k,X,U)}}}else if(N.visible){const H=x(S,N,b,M);S.onBeforeShadow(i,S,E,R,k,H,null),i.renderBufferDirect(R,null,k,H,S,null),S.onAfterShadow(i,S,E,R,k,H,null)}}const P=S.children;for(let k=0,N=P.length;k<N;k++)y(P[k],E,R,b,M)}function _(S){S.target.removeEventListener("dispose",_);for(const R in c){const b=c[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Iw={[kh]:Lh,[Ih]:Nh,[Dh]:Fh,[ua]:Uh,[Lh]:kh,[Nh]:Ih,[Fh]:Dh,[Uh]:ua};function Dw(i,t){function e(){let O=!1;const at=new $t;let pt=null;const Mt=new $t(0,0,0,0);return{setMask:function(rt){pt!==rt&&!O&&(i.colorMask(rt,rt,rt,rt),pt=rt)},setLocked:function(rt){O=rt},setClear:function(rt,nt,wt,Yt,Ee){Ee===!0&&(rt*=Yt,nt*=Yt,wt*=Yt),at.set(rt,nt,wt,Yt),Mt.equals(at)===!1&&(i.clearColor(rt,nt,wt,Yt),Mt.copy(at))},reset:function(){O=!1,pt=null,Mt.set(-1,0,0,0)}}}function n(){let O=!1,at=!1,pt=null,Mt=null,rt=null;return{setReversed:function(nt){if(at!==nt){const wt=t.get("EXT_clip_control");nt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),at=nt;const Yt=rt;rt=null,this.setClear(Yt)}},getReversed:function(){return at},setTest:function(nt){nt?Q(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(nt){pt!==nt&&!O&&(i.depthMask(nt),pt=nt)},setFunc:function(nt){if(at&&(nt=Iw[nt]),Mt!==nt){switch(nt){case kh:i.depthFunc(i.NEVER);break;case Lh:i.depthFunc(i.ALWAYS);break;case Ih:i.depthFunc(i.LESS);break;case ua:i.depthFunc(i.LEQUAL);break;case Dh:i.depthFunc(i.EQUAL);break;case Uh:i.depthFunc(i.GEQUAL);break;case Nh:i.depthFunc(i.GREATER);break;case Fh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=nt}},setLocked:function(nt){O=nt},setClear:function(nt){rt!==nt&&(at&&(nt=1-nt),i.clearDepth(nt),rt=nt)},reset:function(){O=!1,pt=null,Mt=null,rt=null,at=!1}}}function s(){let O=!1,at=null,pt=null,Mt=null,rt=null,nt=null,wt=null,Yt=null,Ee=null;return{setTest:function(fe){O||(fe?Q(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(fe){at!==fe&&!O&&(i.stencilMask(fe),at=fe)},setFunc:function(fe,Wi,Ei){(pt!==fe||Mt!==Wi||rt!==Ei)&&(i.stencilFunc(fe,Wi,Ei),pt=fe,Mt=Wi,rt=Ei)},setOp:function(fe,Wi,Ei){(nt!==fe||wt!==Wi||Yt!==Ei)&&(i.stencilOp(fe,Wi,Ei),nt=fe,wt=Wi,Yt=Ei)},setLocked:function(fe){O=fe},setClear:function(fe){Ee!==fe&&(i.clearStencil(fe),Ee=fe)},reset:function(){O=!1,at=null,pt=null,Mt=null,rt=null,nt=null,wt=null,Yt=null,Ee=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,_=null,S=null,E=new pe(0,0,0),R=0,b=!1,M=null,T=null,P=null,k=null,N=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=z>=2);let W=null,X={};const J=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),ht=new $t().fromArray(J),kt=new $t().fromArray(ut);function yt(O,at,pt,Mt){const rt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(O,nt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<pt;wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(at+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return nt}const Y={};Y[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),r.setFunc(ua),Ot(!1),bt(af),Q(i.CULL_FACE),oe(Ds);function Q(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function dt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function At(O,at){return u[O]!==at?(i.bindFramebuffer(O,at),u[O]=at,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function mt(O,at){let pt=d,Mt=!1;if(O){pt=f.get(at),pt===void 0&&(pt=[],f.set(at,pt));const rt=O.textures;if(pt.length!==rt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,wt=rt.length;nt<wt;nt++)pt[nt]=i.COLOR_ATTACHMENT0+nt;pt.length=rt.length,Mt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(pt)}function Xt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const re={[ea]:i.FUNC_ADD,[X1]:i.FUNC_SUBTRACT,[Y1]:i.FUNC_REVERSE_SUBTRACT};re[j1]=i.MIN,re[K1]=i.MAX;const D={[Dp]:i.ZERO,[Up]:i.ONE,[Z1]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[ig]:i.SRC_ALPHA_SATURATE,[eg]:i.DST_COLOR,[Q1]:i.DST_ALPHA,[J1]:i.ONE_MINUS_SRC_COLOR,[yo]:i.ONE_MINUS_SRC_ALPHA,[ng]:i.ONE_MINUS_DST_COLOR,[tg]:i.ONE_MINUS_DST_ALPHA,[sg]:i.CONSTANT_COLOR,[ag]:i.ONE_MINUS_CONSTANT_COLOR,[rg]:i.CONSTANT_ALPHA,[og]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(O,at,pt,Mt,rt,nt,wt,Yt,Ee,fe){if(O===Ds){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),O!==Ip){if(O!==m||fe!==b){if((p!==ea||y!==ea)&&(i.blendEquation(i.FUNC_ADD),p=ea,y=ea),fe)switch(O){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rf:i.blendFunc(i.ONE,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case of:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,x=null,_=null,S=null,E.set(0,0,0),R=0,m=O,b=fe}return}rt=rt||at,nt=nt||pt,wt=wt||Mt,(at!==p||rt!==y)&&(i.blendEquationSeparate(re[at],re[rt]),p=at,y=rt),(pt!==w||Mt!==x||nt!==_||wt!==S)&&(i.blendFuncSeparate(D[pt],D[Mt],D[nt],D[wt]),w=pt,x=Mt,_=nt,S=wt),(Yt.equals(E)===!1||Ee!==R)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Ee),E.copy(Yt),R=Ee),m=O,b=!1}function Ft(O,at){O.side===Ne?dt(i.CULL_FACE):Q(i.CULL_FACE);let pt=O.side===Bn;at&&(pt=!pt),Ot(pt),O.blending===tr&&O.transparent===!1?oe(Ds):oe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);const Mt=O.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function bt(O){O!==W1?(Q(i.CULL_FACE),O!==T&&(O===af?i.cullFace(i.BACK):O===q1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),T=O}function me(O){O!==P&&(F&&i.lineWidth(O),P=O)}function Tt(O,at,pt){O?(Q(i.POLYGON_OFFSET_FILL),(k!==at||N!==pt)&&(i.polygonOffset(at,pt),k=at,N=pt)):dt(i.POLYGON_OFFSET_FILL)}function jt(O){O?Q(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Be(O){O===void 0&&(O=i.TEXTURE0+H-1),W!==O&&(i.activeTexture(O),W=O)}function Ie(O,at,pt){pt===void 0&&(W===null?pt=i.TEXTURE0+H-1:pt=W);let Mt=X[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},X[pt]=Mt),(Mt.type!==O||Mt.texture!==at)&&(W!==pt&&(i.activeTexture(pt),W=pt),i.bindTexture(O,at||Y[O]),Mt.type=O,Mt.texture=at)}function I(){const O=X[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(O){ht.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function Bt(O){kt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),kt.copy(O))}function Lt(O,at){let pt=c.get(at);pt===void 0&&(pt=new WeakMap,c.set(at,pt));let Mt=pt.get(O);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,O.name),pt.set(O,Mt))}function it(O,at){const Mt=c.get(at).get(O);l.get(at)!==Mt&&(i.uniformBlockBinding(at,Mt,O.__bindingPointIndex),l.set(at,Mt))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,X={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,_=null,S=null,E=new pe(0,0,0),R=0,b=!1,M=null,T=null,P=null,k=null,N=null,ht.set(0,0,i.canvas.width,i.canvas.height),kt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Q,disable:dt,bindFramebuffer:At,drawBuffers:mt,useProgram:Xt,setBlending:oe,setMaterial:Ft,setFlipSided:Ot,setCullFace:bt,setLineWidth:me,setPolygonOffset:Tt,setScissorTest:jt,activeTexture:Be,bindTexture:Ie,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:Pt,texImage3D:lt,updateUBOMapping:Lt,uniformBlockBinding:it,texStorage2D:ft,texStorage3D:Rt,texSubImage2D:et,texSubImage3D:st,compressedTexSubImage2D:tt,compressedTexSubImage3D:It,scissor:vt,viewport:Bt,reset:Dt}}function Uw(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):Fl("canvas")}function v(I,A,q){let et=1;const st=Ie(I);if((st.width>q||st.height>q)&&(et=q/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const tt=Math.floor(et*st.width),It=Math.floor(et*st.height);u===void 0&&(u=g(tt,It));const ft=A?g(tt,It):u;return ft.width=tt,ft.height=It,ft.getContext("2d").drawImage(I,0,0,tt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+It+")."),ft}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,A,q,et,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let tt=A;if(A===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),A===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),A===i.RGBA){const It=st?Ul:ue.getTransfer(et);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=It===xe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(I,A){let q;return I?A===null||A===us||A===Mo?q=i.DEPTH24_STENCIL8:A===Di?q=i.DEPTH32F_STENCIL8:A===wo&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===us||A===Mo?q=i.DEPTH_COMPONENT24:A===Di?q=i.DEPTH_COMPONENT32F:A===wo&&(q=i.DEPTH_COMPONENT16),q}function _(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Re?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){const A=I.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&h.delete(A)}function E(I){const A=I.target;A.removeEventListener("dispose",E),M(A)}function R(I){const A=n.get(I);if(A.__webglInit===void 0)return;const q=I.source,et=f.get(q);if(et){const st=et[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(I),Object.keys(et).length===0&&f.delete(q)}n.remove(I)}function b(I){const A=n.get(I);i.deleteTexture(A.__webglTexture);const q=I.source,et=f.get(q);delete et[A.__cacheKey],r.memory.textures--}function M(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let st=0;st<A.__webglFramebuffer[et].length;st++)i.deleteFramebuffer(A.__webglFramebuffer[et][st]);else i.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)i.deleteFramebuffer(A.__webglFramebuffer[et]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=I.textures;for(let et=0,st=q.length;et<st;et++){const tt=n.get(q[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),r.memory.textures--),n.remove(q[et])}n.remove(I)}let T=0;function P(){T=0}function k(){const I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function N(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){const q=n.get(I);if(I.isVideoTexture&&jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,I,A);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function F(I,A){const q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function z(I,A){const q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function U(I,A){const q=n.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}const W={[lr]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Bh]:i.MIRRORED_REPEAT},X={[_n]:i.NEAREST,[vg]:i.NEAREST_MIPMAP_NEAREST,[Ho]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Sc]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},J={[_g]:i.NEVER,[Rg]:i.ALWAYS,[bg]:i.LESS,[i0]:i.LEQUAL,[Sg]:i.EQUAL,[Ag]:i.GEQUAL,[Eg]:i.GREATER,[Tg]:i.NOTEQUAL};function ut(I,A){if(A.type===Di&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Re||A.magFilter===Sc||A.magFilter===Ho||A.magFilter===ui||A.minFilter===Re||A.minFilter===Sc||A.minFilter===Ho||A.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,W[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,W[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,W[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,X[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,X[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_n||A.minFilter!==Ho&&A.minFilter!==ui||A.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ht(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));const et=A.source;let st=f.get(et);st===void 0&&(st={},f.set(et,st));const tt=N(A);if(tt!==I.__cacheKey){st[tt]===void 0&&(st[tt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),st[tt].usedTimes++;const It=st[I.__cacheKey];It!==void 0&&(st[I.__cacheKey].usedTimes--,It.usedTimes===0&&b(A)),I.__cacheKey=tt,I.__webglTexture=st[tt].texture}return q}function kt(I,A,q){return Math.floor(Math.floor(I/q)/A)}function yt(I,A,q,et){const tt=I.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,et,A.data);else{tt.sort((lt,vt)=>lt.start-vt.start);let It=0;for(let lt=1;lt<tt.length;lt++){const vt=tt[It],Bt=tt[lt],Lt=vt.start+vt.count,it=kt(Bt.start,A.width,4),Dt=kt(vt.start,A.width,4);Bt.start<=Lt+1&&it===Dt&&kt(Bt.start+Bt.count-1,A.width,4)===it?vt.count=Math.max(vt.count,Bt.start+Bt.count-vt.start):(++It,tt[It]=Bt)}tt.length=It+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let lt=0,vt=tt.length;lt<vt;lt++){const Bt=tt[lt],Lt=Math.floor(Bt.start/4),it=Math.ceil(Bt.count/4),Dt=Lt%A.width,O=Math.floor(Lt/A.width),at=it,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Dt,O,at,pt,q,et,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function Y(I,A,q){let et=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=i.TEXTURE_3D);const st=ht(I,A),tt=A.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+q);const It=n.get(tt);if(tt.version!==It.__version||st===!0){e.activeTexture(i.TEXTURE0+q);const ft=ue.getPrimaries(ue.workingColorSpace),Rt=A.colorSpace===Ts?null:ue.getPrimaries(A.colorSpace),Pt=A.colorSpace===Ts||ft===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=v(A.image,!1,s.maxTextureSize);lt=Be(A,lt);const vt=a.convert(A.format,A.colorSpace),Bt=a.convert(A.type);let Lt=x(A.internalFormat,vt,Bt,A.colorSpace,A.isVideoTexture);ut(et,A);let it;const Dt=A.mipmaps,O=A.isVideoTexture!==!0,at=It.__version===void 0||st===!0,pt=tt.dataReady,Mt=_(A,lt);if(A.isDepthTexture)Lt=y(A.format===bo,A.type),at&&(O?e.texStorage2D(i.TEXTURE_2D,1,Lt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,lt.width,lt.height,0,vt,Bt,null));else if(A.isDataTexture)if(Dt.length>0){O&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,Lt,Dt[0].width,Dt[0].height);for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,Bt,it.data):e.texImage2D(i.TEXTURE_2D,rt,Lt,it.width,it.height,0,vt,Bt,it.data);A.generateMipmaps=!1}else O?(at&&e.texStorage2D(i.TEXTURE_2D,Mt,Lt,lt.width,lt.height),pt&&yt(A,lt,vt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Lt,lt.width,lt.height,0,vt,Bt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){O&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Lt,Dt[0].width,Dt[0].height,lt.depth);for(let rt=0,nt=Dt.length;rt<nt;rt++)if(it=Dt[rt],A.format!==fi)if(vt!==null)if(O){if(pt)if(A.layerUpdates.size>0){const wt=Rf(it.width,it.height,A.format,A.type);for(const Yt of A.layerUpdates){const Ee=it.data.subarray(Yt*wt/it.data.BYTES_PER_ELEMENT,(Yt+1)*wt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Yt,it.width,it.height,1,vt,Ee)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,it.width,it.height,lt.depth,vt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Lt,it.width,it.height,lt.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,it.width,it.height,lt.depth,vt,Bt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Lt,it.width,it.height,lt.depth,0,vt,Bt,it.data)}else{O&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,Lt,Dt[0].width,Dt[0].height);for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],A.format!==fi?vt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Lt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,Bt,it.data):e.texImage2D(i.TEXTURE_2D,rt,Lt,it.width,it.height,0,vt,Bt,it.data)}else if(A.isDataArrayTexture)if(O){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Lt,lt.width,lt.height,lt.depth),pt)if(A.layerUpdates.size>0){const rt=Rf(lt.width,lt.height,A.format,A.type);for(const nt of A.layerUpdates){const wt=lt.data.subarray(nt*rt/lt.data.BYTES_PER_ELEMENT,(nt+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,vt,Bt,wt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,Bt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,lt.width,lt.height,lt.depth,0,vt,Bt,lt.data);else if(A.isData3DTexture)O?(at&&e.texStorage3D(i.TEXTURE_3D,Mt,Lt,lt.width,lt.height,lt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,Bt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,lt.width,lt.height,lt.depth,0,vt,Bt,lt.data);else if(A.isFramebufferTexture){if(at)if(O)e.texStorage2D(i.TEXTURE_2D,Mt,Lt,lt.width,lt.height);else{let rt=lt.width,nt=lt.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Lt,rt,nt,0,vt,Bt,null),rt>>=1,nt>>=1}}else if(Dt.length>0){if(O&&at){const rt=Ie(Dt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Lt,rt.width,rt.height)}for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,vt,Bt,it):e.texImage2D(i.TEXTURE_2D,rt,Lt,vt,Bt,it);A.generateMipmaps=!1}else if(O){if(at){const rt=Ie(lt);e.texStorage2D(i.TEXTURE_2D,Mt,Lt,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Bt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Lt,vt,Bt,lt);m(A)&&p(et),It.__version=tt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Q(I,A,q){if(A.image.length!==6)return;const et=ht(I,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);const tt=n.get(st);if(st.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+q);const It=ue.getPrimaries(ue.workingColorSpace),ft=A.colorSpace===Ts?null:ue.getPrimaries(A.colorSpace),Rt=A.colorSpace===Ts||It===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!Pt&&!lt?vt[nt]=v(A.image[nt],!0,s.maxCubemapSize):vt[nt]=lt?A.image[nt].image:A.image[nt],vt[nt]=Be(A,vt[nt]);const Bt=vt[0],Lt=a.convert(A.format,A.colorSpace),it=a.convert(A.type),Dt=x(A.internalFormat,Lt,it,A.colorSpace),O=A.isVideoTexture!==!0,at=tt.__version===void 0||et===!0,pt=st.dataReady;let Mt=_(A,Bt);ut(i.TEXTURE_CUBE_MAP,A);let rt;if(Pt){O&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Dt,Bt.width,Bt.height);for(let nt=0;nt<6;nt++){rt=vt[nt].mipmaps;for(let wt=0;wt<rt.length;wt++){const Yt=rt[wt];A.format!==fi?Lt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Yt.width,Yt.height,Lt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Dt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Yt.width,Yt.height,Lt,it,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Dt,Yt.width,Yt.height,0,Lt,it,Yt.data)}}}else{if(rt=A.mipmaps,O&&at){rt.length>0&&Mt++;const nt=Ie(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Dt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,Lt,it,vt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Dt,vt[nt].width,vt[nt].height,0,Lt,it,vt[nt].data);for(let wt=0;wt<rt.length;wt++){const Ee=rt[wt].image[nt].image;O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Ee.width,Ee.height,Lt,it,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Dt,Ee.width,Ee.height,0,Lt,it,Ee.data)}}else{O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Lt,it,vt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Dt,Lt,it,vt[nt]);for(let wt=0;wt<rt.length;wt++){const Yt=rt[wt];O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Lt,it,Yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Dt,Lt,it,Yt.image[nt])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),tt.__version=st.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function dt(I,A,q,et,st,tt){const It=a.convert(q.format,q.colorSpace),ft=a.convert(q.type),Rt=x(q.internalFormat,It,ft,q.colorSpace),Pt=n.get(A),lt=n.get(q);if(lt.__renderTarget=A,!Pt.__hasExternalTextures){const vt=Math.max(1,A.width>>tt),Bt=Math.max(1,A.height>>tt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,Rt,vt,Bt,A.depth,0,It,ft,null):e.texImage2D(st,tt,Rt,vt,Bt,0,It,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,st,lt.__webglTexture,0,me(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,st,lt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(I,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){const et=A.depthTexture,st=et&&et.isDepthTexture?et.type:null,tt=y(A.stencilBuffer,st),It=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=me(A);Tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,tt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{const et=A.textures;for(let st=0;st<et.length;st++){const tt=et[st],It=a.convert(tt.format,tt.colorSpace),ft=a.convert(tt.type),Rt=x(tt.internalFormat,It,ft,tt.colorSpace),Pt=me(A);q&&Tt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Rt,A.width,A.height):Tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(A.depthTexture);et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);const st=et.__webglTexture,tt=me(A);if(A.depthTexture.format===_o)Tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(A.depthTexture.format===bo)Tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Xt(I){const A=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){const st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=et}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const et=I.texture.mipmaps;et&&et.length>0?mt(A.__webglFramebuffer[0],I):mt(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=i.createRenderbuffer(),At(A.__webglDepthbuffer[et],I,!1);else{const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}else{const et=I.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),At(A.__webglDepthbuffer,I,!1);else{const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,A,q){const et=n.get(I);A!==void 0&&dt(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Xt(I)}function D(I){const A=I.texture,q=n.get(I),et=n.get(A);I.addEventListener("dispose",E);const st=I.textures,tt=I.isWebGLCubeRenderTarget===!0,It=st.length>1;if(It||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=A.version,r.memory.textures++),tt){q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[ft]=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)q.__webglFramebuffer[ft][Rt]=i.createFramebuffer()}else q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)q.__webglFramebuffer[ft]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(It)for(let ft=0,Rt=st.length;ft<Rt;ft++){const Pt=n.get(st[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Tt(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){const Rt=st[ft];q.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ft]);const Pt=a.convert(Rt.format,Rt.colorSpace),lt=a.convert(Rt.type),vt=x(Rt.internalFormat,Pt,lt,Rt.colorSpace,I.isXRRenderTarget===!0),Bt=me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,vt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,q.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),At(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ut(i.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)dt(q.__webglFramebuffer[ft][Rt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt);else dt(q.__webglFramebuffer[ft],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ft=0,Rt=st.length;ft<Rt;ft++){const Pt=st[ft],lt=n.get(Pt);let vt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),ut(vt,Pt),dt(q.__webglFramebuffer,I,Pt,i.COLOR_ATTACHMENT0+ft,vt,0),m(Pt)&&p(vt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),ut(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)dt(q.__webglFramebuffer[Rt],I,A,i.COLOR_ATTACHMENT0,ft,Rt);else dt(q.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ft,0);m(A)&&p(ft),e.unbindTexture()}I.depthBuffer&&Xt(I)}function oe(I){const A=I.textures;for(let q=0,et=A.length;q<et;q++){const st=A[q];if(m(st)){const tt=w(I),It=n.get(st).__webglTexture;e.bindTexture(tt,It),p(tt),e.unbindTexture()}}}const Ft=[],Ot=[];function bt(I){if(I.samples>0){if(Tt(I)===!1){const A=I.textures,q=I.width,et=I.height;let st=i.COLOR_BUFFER_BIT;const tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),ft=A.length>1;if(ft)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Rt=I.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const lt=n.get(A[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,q,et,0,0,q,et,st,i.NEAREST),l===!0&&(Ft.length=0,Ot.length=0,Ft.push(i.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ft.push(tt),Ot.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const lt=n.get(A[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function me(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){const A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(I){const A=r.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Be(I,A){const q=I.colorSpace,et=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==fa&&q!==Ts&&(ue.getTransfer(q)===xe?(et!==fi||st!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=re,this.setupRenderTarget=D,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Tt}function Nw(i,t){function e(n,s=Ts){let a;const r=ue.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Ju)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Op)return i.BYTE;if(n===zp)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===Zu)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===ga)return i.HALF_FLOAT;if(n===Gp)return i.ALPHA;if(n===Vp)return i.RGB;if(n===fi)return i.RGBA;if(n===_o)return i.DEPTH_COMPONENT;if(n===bo)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===t0)return i.RED_INTEGER;if(n===Wp)return i.RG;if(n===e0)return i.RG_INTEGER;if(n===n0)return i.RGBA_INTEGER;if(n===wl||n===Ml||n===_l||n===bl)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===wl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_l)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===wl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_l)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hh||n===Gh||n===Vh||n===Wh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Hh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qh||n===$h||n===Xh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===qh||n===$h)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Xh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yh||n===jh||n===Kh||n===Zh||n===Jh||n===Qh||n===tu||n===eu||n===nu||n===iu||n===su||n===au||n===ru||n===ou)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Yh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===su)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ru)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lu||n===cu||n===hu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===lu)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===fu||n===du||n===pu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===uu)return a.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Fw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ow=`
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

}`;class zw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new tm(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ds({vertexShader:Fw,fragmentShader:Ow,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bw extends Mr{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new zw,p={},w=e.getContextAttributes();let x=null,y=null;const _=[],S=[],E=new Ht;let R=null;const b=new Kn;b.viewport=new $t;const M=new Kn;M.viewport=new $t;const T=[b,M],P=new ov;let k=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=_[Y];return Q===void 0&&(Q=new Xc,_[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=_[Y];return Q===void 0&&(Q=new Xc,_[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=_[Y];return Q===void 0&&(Q=new Xc,_[Y]=Q),Q.getHandSpace()};function H(Y){const Q=S.indexOf(Y.inputSource);if(Q===-1)return;const dt=_[Q];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||r),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<_.length;Y++){const Q=S[Y];Q!==null&&(S[Y]=null,_[Y].disconnect(Q))}k=null,N=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,At=null,mt=null;w.depth&&(mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=w.stencil?bo:_o,At=w.stencil?Mo:us);const Xt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Hn(f.textureWidth,f.textureHeight,{format:fi,type:Si,depthTexture:new sc(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Hn(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Y){for(let Q=0;Q<Y.removed.length;Q++){const dt=Y.removed[Q],At=S.indexOf(dt);At>=0&&(S[At]=null,_[At].disconnect(dt))}for(let Q=0;Q<Y.added.length;Q++){const dt=Y.added[Q];let At=S.indexOf(dt);if(At===-1){for(let Xt=0;Xt<_.length;Xt++)if(Xt>=S.length){S.push(dt),At=Xt;break}else if(S[Xt]===null){S[Xt]=dt,At=Xt;break}if(At===-1)break}const mt=_[At];mt&&mt.connect(dt)}}const U=new B,W=new B;function X(Y,Q,dt){U.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const At=U.distanceTo(W),mt=Q.projectionMatrix.elements,Xt=dt.projectionMatrix.elements,re=mt[14]/(mt[10]-1),D=mt[14]/(mt[10]+1),oe=(mt[9]+1)/mt[5],Ft=(mt[9]-1)/mt[5],Ot=(mt[8]-1)/mt[0],bt=(Xt[8]+1)/Xt[0],me=re*Ot,Tt=re*bt,jt=At/(-Ot+bt),Be=jt*-Ot;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Be),Y.translateZ(jt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ie=re+jt,I=D+jt,A=me-Be,q=Tt+(At-Be),et=oe*D/I*Ie,st=Ft*D/I*Ie;Y.projectionMatrix.makePerspective(A,q,et,st,Ie,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),P.near=M.near=b.near=Q,P.far=M.far=b.far=dt,(k!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,N=P.far),P.layers.mask=Y.layers.mask|6,b.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const At=Y.parent,mt=P.cameras;J(P,At);for(let Xt=0;Xt<mt.length;Xt++)J(mt[Xt],At);mt.length===2?X(P,b,M):P.projectionMatrix.copy(b.projectionMatrix),ut(Y,P,At)};function ut(Y,Q,dt){dt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=mu*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let ht=null;function kt(Y,Q){if(h=Q.getViewerPose(c||r),g=Q,h!==null){const dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let At=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let D=0;D<dt.length;D++){const oe=dt[D];let Ft=null;if(d!==null)Ft=d.getViewport(oe);else{const bt=u.getViewSubImage(f,oe);Ft=bt.viewport,D===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let Ot=T[D];Ot===void 0&&(Ot=new Kn,Ot.layers.enable(D),Ot.viewport=new $t,T[D]=Ot),Ot.matrix.fromArray(oe.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(oe.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),D===0&&(P.matrix.copy(Ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(Ot)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<dt.length;D++){const oe=dt[D].camera;if(oe){let Ft=p[oe];Ft||(Ft=new tm,p[oe]=Ft);const Ot=u.getCameraImage(oe);Ft.sourceTexture=Ot}}}}for(let dt=0;dt<_.length;dt++){const At=S[dt],mt=_[dt];At!==null&&mt!==void 0&&mt.update(At,Q,c||r)}ht&&ht(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const yt=new em;yt.setAnimationLoop(kt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}}const js=new fs,Hw=new Se;function Gw(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,y=w.envMapRotation;x&&(m.envMap.value=x,js.copy(y),js.x*=-1,js.y*=-1,js.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(Hw.makeRotationFromEuler(js)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vw(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const y=x.program;n.uniformBlockBinding(w,y)}function c(w,x){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));const _=x.program;n.updateUBOMapping(w,_);const S=t.render.frame;a[w.id]!==S&&(f(w),a[w.id]=S)}function h(w){const x=u();w.__bindingPointIndex=x;const y=i.createBuffer(),_=w.__size,S=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=s[w.id],y=w.uniforms,_=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){const R=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=R.length;b<M;b++){const T=R[b];if(d(T,S,b,_)===!0){const P=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let N=0;for(let H=0;H<k.length;H++){const F=k[H],z=v(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+N,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,x,y,_){const S=w.value,E=x+"_"+y;if(_[E]===void 0)return typeof S=="number"||typeof S=="boolean"?_[E]=S:_[E]=S.clone(),!0;{const R=_[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return _[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(w){const x=w.uniforms;let y=0;const _=16;for(let E=0,R=x.length;E<R;E++){const b=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,T=b.length;M<T;M++){const P=b[M],k=Array.isArray(P.value)?P.value:[P.value];for(let N=0,H=k.length;N<H;N++){const F=k[N],z=v(F),U=y%_,W=U%z.boundary,X=U+W;y+=W,X!==0&&_-X<z.storage&&(y+=_-X),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=z.storage}}}const S=y%_;return S>0&&(y+=_-S),w.__size=y,w.__cache={},this}function v(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class Ww{constructor(t={}){const{canvas:e=Pg(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let _=!1;this._outputColorSpace=Fn;let S=0,E=0,R=null,b=-1,M=null;const T=new $t,P=new $t;let k=null;const N=new pe(0);let H=0,F=e.width,z=e.height,U=1,W=null,X=null;const J=new $t(0,0,F,z),ut=new $t(0,0,F,z);let ht=!1;const kt=new Qp;let yt=!1,Y=!1;const Q=new Se,dt=new B,At=new $t,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function re(){return R===null?U:1}let D=n;function oe(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ku}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),D===null){const G="webgl2";if(D=oe(G,C),D===null)throw oe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ft,Ot,bt,me,Tt,jt,Be,Ie,I,A,q,et,st,tt,It,ft,Rt,Pt,lt,vt,Bt,Lt,it,Dt;function O(){Ft=new ty(D),Ft.init(),Lt=new Nw(D,Ft),Ot=new Xx(D,Ft,t,Lt),bt=new Dw(D,Ft),Ot.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),me=new iy(D),Tt=new Mw,jt=new Uw(D,Ft,bt,Tt,Ot,Lt,me),Be=new jx(y),Ie=new Qx(y),I=new cv(D),it=new qx(D,I),A=new ey(D,I,me,it),q=new ay(D,A,I,me),lt=new sy(D,Ot,jt),ft=new Yx(Tt),et=new ww(y,Be,Ie,Ft,Ot,it,ft),st=new Gw(y,Tt),tt=new bw,It=new Cw(Ft),Pt=new Wx(y,Be,Ie,bt,q,d,l),Rt=new Lw(y,q,Ot),Dt=new Vw(D,me,Ot,bt),vt=new $x(D,Ft,me),Bt=new ny(D,Ft,me),me.programs=et.programs,y.capabilities=Ot,y.extensions=Ft,y.properties=Tt,y.renderLists=tt,y.shadowMap=Rt,y.state=bt,y.info=me}O();const at=new Bw(y,D);this.xr=at,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(F,z,!1))},this.getSize=function(C){return C.set(F,z)},this.setSize=function(C,G,j=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,z=G,e.width=Math.floor(C*U),e.height=Math.floor(G*U),j===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(F*U,z*U).floor()},this.setDrawingBufferSize=function(C,G,j){F=C,z=G,U=j,e.width=Math.floor(C*j),e.height=Math.floor(G*j),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,G,j,K){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,G,j,K),bt.viewport(T.copy(J).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,G,j,K){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,G,j,K),bt.scissor(P.copy(ut).multiplyScalar(U).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){bt.setScissorTest(ht=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,j=!0){let K=0;if(C){let V=!1;if(R!==null){const ct=R.texture.format;V=ct===n0||ct===e0||ct===t0}if(V){const ct=R.texture.type,xt=ct===Si||ct===us||ct===wo||ct===Mo||ct===Ju||ct===Qu,Ct=Pt.getClearColor(),_t=Pt.getClearAlpha(),Vt=Ct.r,Wt=Ct.g,Nt=Ct.b;xt?(g[0]=Vt,g[1]=Wt,g[2]=Nt,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Vt,v[1]=Wt,v[2]=Nt,v[3]=_t,D.clearBufferiv(D.COLOR,0,v))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),j&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Pt.dispose(),tt.dispose(),It.dispose(),Tt.dispose(),Be.dispose(),Ie.dispose(),q.dispose(),it.dispose(),Dt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ei),at.removeEventListener("sessionend",J0),Gs.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const C=me.autoReset,G=Rt.enabled,j=Rt.autoUpdate,K=Rt.needsUpdate,V=Rt.type;O(),me.autoReset=C,Rt.enabled=G,Rt.autoUpdate=j,Rt.needsUpdate=K,Rt.type=V}function rt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function nt(C){const G=C.target;G.removeEventListener("dispose",nt),wt(G)}function wt(C){Yt(C),Tt.remove(C)}function Yt(C){const G=Tt.get(C).programs;G!==void 0&&(G.forEach(function(j){et.releaseProgram(j)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,j,K,V,ct){G===null&&(G=mt);const xt=V.isMesh&&V.matrixWorld.determinant()<0,Ct=O1(C,G,j,K,V);bt.setMaterial(K,xt);let _t=j.index,Vt=1;if(K.wireframe===!0){if(_t=A.getWireframeAttribute(j),_t===void 0)return;Vt=2}const Wt=j.drawRange,Nt=j.attributes.position;let ne=Wt.start*Vt,ve=(Wt.start+Wt.count)*Vt;ct!==null&&(ne=Math.max(ne,ct.start*Vt),ve=Math.min(ve,(ct.start+ct.count)*Vt)),_t!==null?(ne=Math.max(ne,0),ve=Math.min(ve,_t.count)):Nt!=null&&(ne=Math.max(ne,0),ve=Math.min(ve,Nt.count));const He=ve-ne;if(He<0||He===1/0)return;it.setup(V,K,Ct,j,_t);let Ae,_e=vt;if(_t!==null&&(Ae=I.get(_t),_e=Bt,_e.setIndex(Ae)),V.isMesh)K.wireframe===!0?(bt.setLineWidth(K.wireframeLinewidth*re()),_e.setMode(D.LINES)):_e.setMode(D.TRIANGLES);else if(V.isLine){let zt=K.linewidth;zt===void 0&&(zt=1),bt.setLineWidth(zt*re()),V.isLineSegments?_e.setMode(D.LINES):V.isLineLoop?_e.setMode(D.LINE_LOOP):_e.setMode(D.LINE_STRIP)}else V.isPoints?_e.setMode(D.POINTS):V.isSprite&&_e.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)So("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))_e.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const zt=V._multiDrawStarts,De=V._multiDrawCounts,he=V._multiDrawCount,Wn=_t?I.get(_t).bytesPerElement:1,ya=Tt.get(K).currentProgram.getUniforms();for(let qn=0;qn<he;qn++)ya.setValue(D,"_gl_DrawID",qn),_e.render(zt[qn]/Wn,De[qn])}else if(V.isInstancedMesh)_e.renderInstances(ne,He,V.count);else if(j.isInstancedBufferGeometry){const zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,zt);_e.renderInstances(ne,He,De)}else _e.render(ne,He)};function Ee(C,G,j){C.transparent===!0&&C.side===Ne&&C.forceSinglePass===!1?(C.side=Bn,C.needsUpdate=!0,Bo(C,G,j),C.side=Hi,C.needsUpdate=!0,Bo(C,G,j),C.side=Ne):Bo(C,G,j)}this.compile=function(C,G,j=null){j===null&&(j=C),p=It.get(j),p.init(G),x.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==j&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ct=V.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const Ct=ct[xt];Ee(Ct,j,V),K.add(Ct)}else Ee(ct,j,V),K.add(ct)}),p=x.pop(),K},this.compileAsync=function(C,G,j=null){const K=this.compile(C,G,j);return new Promise(V=>{function ct(){if(K.forEach(function(xt){Tt.get(xt).currentProgram.isReady()&&K.delete(xt)}),K.size===0){V(C);return}setTimeout(ct,10)}Ft.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let fe=null;function Wi(C){fe&&fe(C)}function Ei(){Gs.stop()}function J0(){Gs.start()}const Gs=new em;Gs.setAnimationLoop(Wi),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(C){fe=C,at.setAnimationLoop(C),C===null?Gs.stop():Gs.start()},at.addEventListener("sessionstart",Ei),at.addEventListener("sessionend",J0),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(G),G=at.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,G,R),p=It.get(C,x.length),p.init(G),x.push(p),Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),kt.setFromProjectionMatrix(Q,Ui,G.reversedDepth),Y=this.localClippingEnabled,yt=ft.init(this.clippingPlanes,Y),m=tt.get(C,w.length),m.init(),w.push(m),at.enabled===!0&&at.isPresenting===!0){const ct=y.xr.getDepthSensingMesh();ct!==null&&_c(ct,G,-1/0,y.sortObjects)}_c(C,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,X),Xt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Xt&&Pt.addToRenderList(m,C),this.info.render.frame++,yt===!0&&ft.beginShadows();const j=p.state.shadowsArray;Rt.render(j,C,G),yt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ct=G.cameras;if(V.length>0)for(let xt=0,Ct=ct.length;xt<Ct;xt++){const _t=ct[xt];tf(K,V,C,_t)}Xt&&Pt.render(C);for(let xt=0,Ct=ct.length;xt<Ct;xt++){const _t=ct[xt];Q0(m,C,_t,_t.viewport)}}else V.length>0&&tf(K,V,C,G),Xt&&Pt.render(C),Q0(m,C,G);R!==null&&E===0&&(jt.updateMultisampleRenderTarget(R),jt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,G),it.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],yt===!0&&ft.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function _c(C,G,j,K){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||kt.intersectsSprite(C)){K&&At.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);const xt=q.update(C),Ct=C.material;Ct.visible&&m.push(C,xt,Ct,j,At.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||kt.intersectsObject(C))){const xt=q.update(C),Ct=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),At.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),At.copy(xt.boundingSphere.center)),At.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(Ct)){const _t=xt.groups;for(let Vt=0,Wt=_t.length;Vt<Wt;Vt++){const Nt=_t[Vt],ne=Ct[Nt.materialIndex];ne&&ne.visible&&m.push(C,xt,ne,j,At.z,Nt)}}else Ct.visible&&m.push(C,xt,Ct,j,At.z,null)}}const ct=C.children;for(let xt=0,Ct=ct.length;xt<Ct;xt++)_c(ct[xt],G,j,K)}function Q0(C,G,j,K){const V=C.opaque,ct=C.transmissive,xt=C.transparent;p.setupLightsView(j),yt===!0&&ft.setGlobalState(y.clippingPlanes,j),K&&bt.viewport(T.copy(K)),V.length>0&&zo(V,G,j),ct.length>0&&zo(ct,G,j),xt.length>0&&zo(xt,G,j),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function tf(C,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Hn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?ga:Si,minFilter:ui,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ct=p.state.transmissionRenderTarget[K.id],xt=K.viewport||T;ct.setSize(xt.z*y.transmissionResolutionScale,xt.w*y.transmissionResolutionScale);const Ct=y.getRenderTarget(),_t=y.getActiveCubeFace(),Vt=y.getActiveMipmapLevel();y.setRenderTarget(ct),y.getClearColor(N),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Xt&&Pt.render(j);const Wt=y.toneMapping;y.toneMapping=Us;const Nt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),yt===!0&&ft.setGlobalState(y.clippingPlanes,K),zo(C,j,K),jt.updateMultisampleRenderTarget(ct),jt.updateRenderTargetMipmap(ct),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ve=0,He=G.length;ve<He;ve++){const Ae=G[ve],_e=Ae.object,zt=Ae.geometry,De=Ae.material,he=Ae.group;if(De.side===Ne&&_e.layers.test(K.layers)){const Wn=De.side;De.side=Bn,De.needsUpdate=!0,ef(_e,j,K,zt,De,he),De.side=Wn,De.needsUpdate=!0,ne=!0}}ne===!0&&(jt.updateMultisampleRenderTarget(ct),jt.updateRenderTargetMipmap(ct))}y.setRenderTarget(Ct,_t,Vt),y.setClearColor(N,H),Nt!==void 0&&(K.viewport=Nt),y.toneMapping=Wt}function zo(C,G,j){const K=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ct=C.length;V<ct;V++){const xt=C[V],Ct=xt.object,_t=xt.geometry,Vt=xt.group;let Wt=xt.material;Wt.allowOverride===!0&&K!==null&&(Wt=K),Ct.layers.test(j.layers)&&ef(Ct,G,j,_t,Wt,Vt)}}function ef(C,G,j,K,V,ct){C.onBeforeRender(y,G,j,K,V,ct),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,G,j,K,C,ct),V.transparent===!0&&V.side===Ne&&V.forceSinglePass===!1?(V.side=Bn,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,C,ct),V.side=Hi,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,C,ct),V.side=Ne):y.renderBufferDirect(j,G,K,V,C,ct),C.onAfterRender(y,G,j,K,V,ct)}function Bo(C,G,j){G.isScene!==!0&&(G=mt);const K=Tt.get(C),V=p.state.lights,ct=p.state.shadowsArray,xt=V.state.version,Ct=et.getParameters(C,V.state,ct,G,j),_t=et.getProgramCacheKey(Ct);let Vt=K.programs;K.environment=C.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(C.isMeshStandardMaterial?Ie:Be).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",nt),Vt=new Map,K.programs=Vt);let Wt=Vt.get(_t);if(Wt!==void 0){if(K.currentProgram===Wt&&K.lightsStateVersion===xt)return sf(C,Ct),Wt}else Ct.uniforms=et.getUniforms(C),C.onBeforeCompile(Ct,y),Wt=et.acquireProgram(Ct,_t),Vt.set(_t,Wt),K.uniforms=Ct.uniforms;const Nt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=ft.uniform),sf(C,Ct),K.needsLights=B1(C),K.lightsStateVersion=xt,K.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.lightProbe.value=V.state.probe,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.directionalShadowMap.value=V.state.directionalShadowMap,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotShadowMap.value=V.state.spotShadowMap,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMap.value=V.state.pointShadowMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Wt,K.uniformsList=null,Wt}function nf(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Sl.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function sf(C,G){const j=Tt.get(C);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function O1(C,G,j,K,V){G.isScene!==!0&&(G=mt),jt.resetTextureUnits();const ct=G.fog,xt=K.isMeshStandardMaterial?G.environment:null,Ct=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fa,_t=(K.isMeshStandardMaterial?Ie:Be).get(K.envMap||xt),Vt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Wt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Nt=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,ve=!!j.morphAttributes.color;let He=Us;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(He=y.toneMapping);const Ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_e=Ae!==void 0?Ae.length:0,zt=Tt.get(K),De=p.state.lights;if(yt===!0&&(Y===!0||C!==M)){const Sn=C===M&&K.id===b;ft.setState(K,C,Sn)}let he=!1;K.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==De.state.version||zt.outputColorSpace!==Ct||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==_t||K.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ft.numPlanes||zt.numIntersection!==ft.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Wt||zt.morphTargets!==Nt||zt.morphNormals!==ne||zt.morphColors!==ve||zt.toneMapping!==He||zt.morphTargetsCount!==_e)&&(he=!0):(he=!0,zt.__version=K.version);let Wn=zt.currentProgram;he===!0&&(Wn=Bo(K,G,V));let ya=!1,qn=!1,Pr=!1;const Ue=Wn.getUniforms(),ni=zt.uniforms;if(bt.useProgram(Wn.program)&&(ya=!0,qn=!0,Pr=!0),K.id!==b&&(b=K.id,qn=!0),ya||M!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ue.setValue(D,"projectionMatrix",C.projectionMatrix),Ue.setValue(D,"viewMatrix",C.matrixWorldInverse);const Ln=Ue.map.cameraPosition;Ln!==void 0&&Ln.setValue(D,dt.setFromMatrixPosition(C.matrixWorld)),Ot.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,qn=!0,Pr=!0)}if(V.isSkinnedMesh){Ue.setOptional(D,V,"bindMatrix"),Ue.setOptional(D,V,"bindMatrixInverse");const Sn=V.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ue.setValue(D,"boneTexture",Sn.boneTexture,jt))}V.isBatchedMesh&&(Ue.setOptional(D,V,"batchingTexture"),Ue.setValue(D,"batchingTexture",V._matricesTexture,jt),Ue.setOptional(D,V,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",V._indirectTexture,jt),Ue.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",V._colorsTexture,jt));const ii=j.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&lt.update(V,j,Wn),(qn||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,Ue.setValue(D,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ni.envMap.value=_t,ni.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(ni.envMapIntensity.value=G.environmentIntensity),qn&&(Ue.setValue(D,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&z1(ni,Pr),ct&&K.fog===!0&&st.refreshFogUniforms(ni,ct),st.refreshMaterialUniforms(ni,K,U,z,p.state.transmissionRenderTarget[C.id]),Sl.upload(D,nf(zt),ni,jt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Sl.upload(D,nf(zt),ni,jt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ue.setValue(D,"center",V.center),Ue.setValue(D,"modelViewMatrix",V.modelViewMatrix),Ue.setValue(D,"normalMatrix",V.normalMatrix),Ue.setValue(D,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Sn=K.uniformsGroups;for(let Ln=0,bc=Sn.length;Ln<bc;Ln++){const Vs=Sn[Ln];Dt.update(Vs,Wn),Dt.bind(Vs,Wn)}}return Wn}function z1(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function B1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,G,j){const K=Tt.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Tt.get(C.texture).__webglTexture=G,Tt.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){const j=Tt.get(C);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const H1=D.createFramebuffer();this.setRenderTarget=function(C,G=0,j=0){R=C,S=G,E=j;let K=!0,V=null,ct=!1,xt=!1;if(C){const _t=Tt.get(C);if(_t.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(_t.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(_t.__hasExternalTextures)jt.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Nt=C.depthTexture;if(_t.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}const Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(xt=!0);const Wt=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?V=Wt[G][j]:V=Wt[G],ct=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?V=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?V=Wt[j]:V=Wt,T.copy(C.viewport),P.copy(C.scissor),k=C.scissorTest}else T.copy(J).multiplyScalar(U).floor(),P.copy(ut).multiplyScalar(U).floor(),k=ht;if(j!==0&&(V=H1),bt.bindFramebuffer(D.FRAMEBUFFER,V)&&K&&bt.drawBuffers(C,V),bt.viewport(T),bt.scissor(P),bt.setScissorTest(k),ct){const _t=Tt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,_t.__webglTexture,j)}else if(xt){const _t=G;for(let Vt=0;Vt<C.textures.length;Vt++){const Wt=Tt.get(C.textures[Vt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Vt,Wt.__webglTexture,j,_t)}}else if(C!==null&&j!==0){const _t=Tt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(C,G,j,K,V,ct,xt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(_t=_t[xt]),_t){bt.bindFramebuffer(D.FRAMEBUFFER,_t);try{const Vt=C.textures[Ct],Wt=Vt.format,Nt=Vt.type;if(!Ot.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(G,j,K,V,Lt.convert(Wt),Lt.convert(Nt),ct))}finally{const Vt=R!==null?Tt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,G,j,K,V,ct,xt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(_t=_t[xt]),_t)if(G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V){bt.bindFramebuffer(D.FRAMEBUFFER,_t);const Vt=C.textures[Ct],Wt=Vt.format,Nt=Vt.type;if(!Ot.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(G,j,K,V,Lt.convert(Wt),Lt.convert(Nt),0);const ve=R!==null?Tt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,ve);const He=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await kg(D,He,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(ne),D.deleteSync(He),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,j=0){const K=Math.pow(2,-j),V=Math.floor(C.image.width*K),ct=Math.floor(C.image.height*K),xt=G!==null?G.x:0,Ct=G!==null?G.y:0;jt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,xt,Ct,V,ct),bt.unbindTexture()};const G1=D.createFramebuffer(),V1=D.createFramebuffer();this.copyTextureToTexture=function(C,G,j=null,K=null,V=0,ct=null){ct===null&&(V!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=V,V=0):ct=0);let xt,Ct,_t,Vt,Wt,Nt,ne,ve,He;const Ae=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(j!==null)xt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,_t=j.isBox3?j.max.z-j.min.z:1,Vt=j.min.x,Wt=j.min.y,Nt=j.isBox3?j.min.z:0;else{const ii=Math.pow(2,-V);xt=Math.floor(Ae.width*ii),Ct=Math.floor(Ae.height*ii),C.isDataArrayTexture?_t=Ae.depth:C.isData3DTexture?_t=Math.floor(Ae.depth*ii):_t=1,Vt=0,Wt=0,Nt=0}K!==null?(ne=K.x,ve=K.y,He=K.z):(ne=0,ve=0,He=0);const _e=Lt.convert(G.format),zt=Lt.convert(G.type);let De;G.isData3DTexture?(jt.setTexture3D(G,0),De=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(jt.setTexture2DArray(G,0),De=D.TEXTURE_2D_ARRAY):(jt.setTexture2D(G,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const he=D.getParameter(D.UNPACK_ROW_LENGTH),Wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ya=D.getParameter(D.UNPACK_SKIP_PIXELS),qn=D.getParameter(D.UNPACK_SKIP_ROWS),Pr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nt);const Ue=C.isDataArrayTexture||C.isData3DTexture,ni=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){const ii=Tt.get(C),Sn=Tt.get(G),Ln=Tt.get(ii.__renderTarget),bc=Tt.get(Sn.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Ln.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,bc.__webglFramebuffer);for(let Vs=0;Vs<_t;Vs++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,V,Nt+Vs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(G).__webglTexture,ct,He+Vs)),D.blitFramebuffer(Vt,Wt,xt,Ct,ne,ve,xt,Ct,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Tt.has(C)){const ii=Tt.get(C),Sn=Tt.get(G);bt.bindFramebuffer(D.READ_FRAMEBUFFER,G1),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,V1);for(let Ln=0;Ln<_t;Ln++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ii.__webglTexture,V,Nt+Ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ii.__webglTexture,V),ni?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,ct,He+Ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,ct),V!==0?D.blitFramebuffer(Vt,Wt,xt,Ct,ne,ve,xt,Ct,D.COLOR_BUFFER_BIT,D.NEAREST):ni?D.copyTexSubImage3D(De,ct,ne,ve,He+Ln,Vt,Wt,xt,Ct):D.copyTexSubImage2D(De,ct,ne,ve,Vt,Wt,xt,Ct);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ni?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(De,ct,ne,ve,He,xt,Ct,_t,_e,zt,Ae.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(De,ct,ne,ve,He,xt,Ct,_t,_e,Ae.data):D.texSubImage3D(De,ct,ne,ve,He,xt,Ct,_t,_e,zt,Ae):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,ne,ve,xt,Ct,_e,zt,Ae.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,ne,ve,Ae.width,Ae.height,_e,Ae.data):D.texSubImage2D(D.TEXTURE_2D,ct,ne,ve,xt,Ct,_e,zt,Ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,he),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ya),D.pixelStorei(D.UNPACK_SKIP_ROWS,qn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pr),ct===0&&G.generateMipmaps&&D.generateMipmap(De),bt.unbindTexture()},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,bt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Te=6378137,nr=2*Math.PI*Te,ls=Math.PI/180,Je=i=>(i+180)/360,Ye=i=>(1-Math.asinh(Math.tan(i*ls))/Math.PI)/2,yi=i=>i*360-180,wn=i=>Math.atan(Math.sinh(Math.PI*(1-2*i)))/ls,Tr=i=>nr*Math.cos(i*ls),Gn=i=>i-Math.round(i);function Pe(i,t){const e=Tr(i.lat);return[Gn(Je(t.lon)-Je(i.lon))*e,t.alt-i.alt,(Ye(t.lat)-Ye(i.lat))*e]}function ce(i,t,e,n){let s=i.lon+t/(Te*Math.cos(i.lat*ls))/ls;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,i.lat-n/Te/ls)),alt:i.alt+e}}const Ol=(i,t)=>Math.hypot(...Pe(i,t)),$e=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],Ze=(i,t)=>{const e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},ur=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t,i[3]/t]};function la(i,t){const[e,n,s,a]=i,r=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+a*r+n*l-s*o,t[1]+a*o+s*r-e*l,t[2]+a*l+e*o-n*r]}const Oe=i=>la(i,[0,0,-1]),kn=i=>la(i,[1,0,0]),ms=i=>la(i,[0,1,0]),On=(i,t=0)=>$e(Ze([0,1,0],-i*ls),Ze([1,0,0],t*ls)),xa=i=>{const t=Oe(i);return(Math.atan2(t[0],-t[2])/ls+360)%360};function rc(i,t,e){const n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3]<0?-1:1;return ur([i[0]+(t[0]*n-i[0])*e,i[1]+(t[1]*n-i[1])*e,i[2]+(t[2]*n-i[2])*e,i[3]+(t[3]*n-i[3])*e])}const d0=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,high:2500,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,high:2500,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.1,rated:0}},{id:"triplane",name:"Fokker triplane",what:"1917, three wings, turns on a coin",wing:3.6,nose:1.9,tail:3.9,belly:1.6,room:0,high:2500,start:44,arcade:{stall:16,slow:22,cruise:50,full:66,boost:100,pitch:1.35,roll:2.8,turn:.75},aero:{mass:586,area:18.7,span:7.2,chord:1,ix:520,iy:640,iz:950,cl0:.25,cla:4.2,stall:.3,soft:.05,cd0:.036,e:.72,mdd:.5,cdw:.05,brake:0,cma:-.45,cmq:-9,most:.34,gMax:6,gMin:-3,clb:-.03,clp:-.4,clr:.1,helix:.26,pMax:2.8,spin:1.3,cnb:.045,cnr:-.09,cnp:-.03,adverse:-.018,slip:.4,prop:.06,cyb:-.4,wire:!1,damper:!1,watts:82e3*.74,still:2100,lag:.3,fade:1.1,rated:0}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,high:7e3,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"warthog",name:"A-10 Warthog",what:"slow, low, and built round a gun",wing:8.8,nose:8.3,tail:8,belly:2.2,room:30,high:4e3,start:140,arcade:{stall:38,slow:50,cruise:115,full:155,boost:215,pitch:1.1,roll:2.2,turn:.6},aero:{mass:14500,area:47,span:17.5,chord:2.7,ix:11e4,iy:13e4,iz:225e3,cl0:.25,cla:4.9,stall:.33,soft:.04,cd0:.038,e:.8,mdd:.58,cdw:.07,brake:.09,cma:-.7,cmq:-14,most:.36,gMax:7.3,gMin:-3,clb:-.07,clp:-.45,clr:.14,helix:.11,pMax:2.2,spin:1,cnb:.11,cnr:-.2,cnp:-.03,adverse:0,slip:.18,prop:0,cyb:-.8,wire:!1,damper:!0,dry:80600,wet:80600,lag:2.2,fade:.95,rated:0}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,high:12200,start:235,arcade:{stall:45,slow:62,cruise:210,full:440,boost:640,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.0235,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:10,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,dash:.6,lag:1.1,fade:.77,rated:0}},{id:"raptor",name:"F-22 Raptor",what:"points where it likes and is there first",wing:6.8,nose:9.9,tail:9.1,belly:2.1,room:90,high:15200,start:245,arcade:{stall:44,slow:60,cruise:230,full:500,boost:740,pitch:1.35,roll:3.8,turn:.66},aero:{mass:25500,area:78,span:13.56,chord:6.4,ix:62e3,iy:26e4,iz:31e4,cl0:.02,cla:3.5,stall:.72,soft:.09,cd0:.0145,e:.82,mdd:.92,cdw:.0155,brake:.07,cma:-.55,cmq:-5,most:.68,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.12,pMax:4,spin:.55,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.9,wire:!0,damper:!0,dry:232e3,wet:312e3,dash:.75,lag:.9,fade:.64,rated:0}},{id:"lightning",name:"F-35 Lightning",what:"one enormous engine and a great deal of software",wing:5.4,nose:8.3,tail:7.5,belly:2,room:70,high:12200,start:235,arcade:{stall:46,slow:64,cruise:200,full:400,boost:560,pitch:1.15,roll:3.3,turn:.58},aero:{mass:18e3,area:42.7,span:10.67,chord:4.6,ix:36e3,iy:17e4,iz:195e3,cl0:.04,cla:3.5,stall:.6,soft:.07,cd0:.021,e:.8,mdd:.9,cdw:.03,brake:.07,cma:-.65,cmq:-6,most:.56,gMax:9,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.12,pMax:3.7,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:125e3,wet:191e3,dash:.5,lag:1.2,fade:.77,rated:0}},{id:"felon",name:"Su-57 Felon",what:"very wide, very flat, dances",wing:7.05,nose:10.6,tail:9.6,belly:2.1,room:90,high:14e3,start:240,arcade:{stall:42,slow:58,cruise:220,full:470,boost:700,pitch:1.4,roll:3.5,turn:.68},aero:{mass:23500,area:78.8,span:14.1,chord:6.6,ix:75e3,iy:27e4,iz:335e3,cl0:.02,cla:3.5,stall:.78,soft:.1,cd0:.0155,e:.8,mdd:.91,cdw:.0165,brake:.07,cma:-.5,cmq:-4.8,most:.74,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.11,pMax:3.8,spin:.5,cnb:.12,cnr:-.32,cnp:-.02,adverse:0,slip:.18,prop:0,cyb:-.9,wire:!0,damper:!0,dry:176e3,wet:284e3,dash:.7,lag:1,fade:.68,rated:0}},{id:"blackbird",name:"SR-71 Blackbird",what:"three times the speed of sound, sixteen miles up",wing:8.5,nose:19,tail:13.7,belly:2.3,room:900,high:24400,start:300,arcade:{stall:70,slow:110,cruise:380,full:720,boost:1150,pitch:.75,roll:1.9,turn:.38},aero:{mass:5e4,area:167,span:16.9,chord:11.5,ix:33e4,iy:22e5,iz:245e4,cl0:.02,cla:2.5,stall:.42,soft:.06,cd0:.0105,e:.85,mdd:.93,cdw:.02,sleek:.95,brake:0,cma:-.32,cmq:-2.6,most:.33,gMax:3.5,gMin:-1,clb:-.05,clp:-.24,clr:.08,helix:.055,pMax:1.5,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:212e3,wet:302e3,dash:.6,ram:.36,swallow:3.2,lag:1.6,fade:.85,rated:0}},{id:"darkstar",name:"Darkstar",what:"Mach 10. It was only ever in a film",wing:6.1,nose:12.3,tail:9,belly:2.2,room:1200,high:34e3,start:320,arcade:{stall:80,slow:130,cruise:520,full:1300,boost:2600,pitch:.8,roll:2.2,turn:.36},aero:{mass:32e3,area:112,span:12.2,chord:12,ix:13e4,iy:85e4,iz:95e4,cl0:.02,cla:2.3,stall:.42,soft:.06,cd0:.0085,e:.8,mdd:.95,cdw:.017,sleek:1,brake:0,cma:-.3,cmq:-2.6,most:.33,gMax:6,gMin:-2,clb:-.05,clp:-.24,clr:.08,helix:.07,pMax:1.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:2e5,wet:33e4,dash:.6,ram:.09,swallow:10,lag:1.4,fade:.6,rated:0}},{id:"concorde",name:"Concorde",what:"lunch over the Atlantic at Mach 2",wing:12.8,nose:33,tail:28.6,belly:4.4,room:600,high:16500,start:200,arcade:{stall:72,slow:95,cruise:220,full:360,boost:650,pitch:.55,roll:1,turn:.33},aero:{mass:12e4,area:358,span:25.6,chord:18,ix:19e5,iy:135e5,iz:15e6,cl0:0,cla:2.3,stall:.42,soft:.06,cd0:.0105,e:.8,mdd:.94,cdw:.0165,sleek:1.5,brake:0,cma:-.3,cmq:-2.4,most:.34,gMax:2.5,gMin:-.5,clb:-.05,clp:-.22,clr:.08,helix:.05,pMax:.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!1,damper:!0,dry:557e3,wet:677e3,ram:.26,swallow:2.05,lag:2,fade:.85,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,high:10700,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}},{id:"paper",name:"Paper plane",what:"one sheet, five folds, somebody very large",wing:4,nose:5.2,tail:4.8,belly:1.2,room:0,high:3e3,start:34,arcade:{stall:12,slow:17,cruise:46,full:64,boost:120,pitch:1.25,roll:3,turn:.72},aero:{mass:200,area:27,span:8,chord:6,ix:170,iy:520,iz:650,cl0:.02,cla:2.5,stall:.5,soft:.09,cd0:.02,e:.75,mdd:.6,cdw:.1,brake:0,cma:-.2,cmq:-2.2,most:.5,gMax:5,gMin:-3,clb:-.05,clp:-.24,clr:.08,helix:.3,pMax:3.4,spin:.9,cnb:.07,cnr:-.14,cnp:-.02,adverse:0,slip:.3,prop:0,cyb:-.5,wire:!1,damper:!1,dry:640,wet:640,lag:.4,fade:.9,rated:0}}],Lo=d0[0],Hs=i=>d0.find(t=>t.id===i)??Lo,Ve=60,Tn=1/Ve,qw=9.81,$w={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},Xw=Lo.arcade,Yw=.5,jw=1.25,Qf=.93,Kw=.6,td=15,Zw=5,rm=(i,t,e=Xw.cruise)=>{const n=Oe(t);return{at:{...i},q:[...t],v:[n[0]*e,n[1]*e,n[2]*e],w:[0,0,0],down:!1,tick:0}},Io=i=>Math.hypot(...i.v);function Jw(i,t,e,n=Lo){const s=n.arcade,a=n.arcade.pitch,r=n.arcade.roll,o=n.arcade.turn;if(i.tick++,i.down)return[];const l=[];let c=Io(i),h=Oe(i.q);const u=ms(i.q),f=kn(i.q),d=Math.max(.15,Math.min(1,(c-s.slow/3)/(s.slow*(2/3)))),g=Math.atan2(-f[1],u[1]);let v;const m=Math.abs(t.roll)>((i.spin??0)>.5?Kw:Qf);m?v=Math.sign(t.roll)*r:Math.abs(g)<2&&Math.abs(h[1])<.94?v=Math.max(-r*.7647,Math.min(r*.7647,(t.roll*jw/Qf*(1-(i.spin??0))-g)*(t.roll?3.2:2.6))):v=t.roll*r;const p=[t.pitch*a,v,t.yaw*Yw],w=1-Math.exp(-Tn*9);for(let E=0;E<3;E++)i.w[E]+=(p[E]*d-i.w[E])*w;if(i.q=$e(i.q,$e($e(Ze([1,0,0],i.w[0]*Tn),Ze([0,0,1],-i.w[1]*Tn)),Ze([0,1,0],-i.w[2]*Tn))),i.spin=(i.spin??0)+((m?1:0)-(i.spin??0))*(m?.35:1-Math.exp(-Tn*2)),i.q=ur($e(Ze([0,1,0],f[1]*o*(1-i.spin)*d*Tn*Math.sqrt(Math.max(0,1-h[1]*h[1]))),i.q)),c<s.stall){h=Oe(i.q);const E=Math.hypot(h[0],h[2]);E>.05&&(i.q=ur($e(Ze([h[2]/E,0,-h[0]/E],(s.stall-c)/s.stall*1.4*Tn*E),i.q)))}h=Oe(i.q);const x=t.brake?s.stall*.93:t.boost?s.boost:s.slow+(s.full-s.slow)*t.throttle;c=Math.max(4,c+((x-c)*(t.brake?.9:t.boost?.55:.32)-qw*h[1])*Tn);const y=1-Math.exp(-Tn*5*d);let _=[i.v[0]/c,i.v[1]/c,i.v[2]/c];_=[_[0]+(h[0]-_[0])*y,_[1]+(h[1]-_[1])*y,_[2]+(h[2]-_[2])*y];const S=Math.hypot(..._)||1;return i.v=[_[0]/S*c,_[1]/S*c,_[2]/S*c],om(i,ce(i.at,i.v[0]*Tn,i.v[1]*Tn,i.v[2]*Tn),e,n,l,!1)||lm(i,e,n,l,!1),l}function om(i,t,e,n,s,a){const r=e.ground(i.at.lon,i.at.lat),o=e.ground(t.lon,t.lat),l=Oe(i.q);if(i.at=t,!(o>-1/0&&t.alt<o+n.belly))return!1;const c=r>-1/0?(o-r)/Tn:0,h=c-i.v[1],u=Math.hypot(l[0],l[2])||1,f=kn(i.q),d=ms(i.q);return h>(a?Zw:td)||a&&(d[1]<.8||c>12)?(i.down=!0,i.at.alt=Math.max(t.alt,o),s.push({type:"crash",into:"ground"}),!0):(i.at.alt=o+n.belly,i.v[1]=Math.max(i.v[1],Math.min(c,td)),a?(i.v[0]*=.9996,i.v[2]*=.9996,i.w[1]=-Math.atan2(-f[1],d[1])*4,l[1]<0&&(i.w[0]=Math.max(i.w[0],0),i.q=ur($e(Ze([-l[2]/u,0,l[0]/u],Math.min(1.2*Tn,-l[1])),i.q)))):(i.v[0]*=.998,i.v[2]*=.998,l[1]<.02&&(i.q=ur($e(Ze([-l[2]/u,0,l[0]/u],1.2*Tn),i.q)))),s.push({type:"skim"}),!1)}function lm(i,t,e,n,s){const a=t.strike?.(i.at,kn(i.q),Oe(i.q));if(a){if(a.kind==="landmark"){i.down=!0,n.push({type:"crash",into:"landmark",name:a.name});return}if(n.push({type:"smash",strike:a}),s){i.down=!0,n.push({type:"crash",into:"building"});return}for(let r=0;r<3;r++)i.v[r]*=.93;i.w[1]+=(i.tick&1?1:-1)*e.arcade.roll*(.7/3.4)}}const is=9.81,yu=4,nn=1/Ve/yu;function ps(i){const t=Math.max(-500,Math.min(6e4,i)),e=Math.min(t,11e3),n=288.15-.0065*e;let s=n,a=101325*(n/288.15)**5.2559;if(t>11e3&&(a*=Math.exp(-is*(Math.min(t,2e4)-11e3)/(287.05*n))),t>2e4){const r=Math.min(t,32e3);s=n+.001*(r-2e4),a*=(s/n)**-34.163,t>32e3&&(a*=Math.exp(-is*(t-32e3)/(287.05*s)))}return{rho:a/(287.05*s),sound:Math.sqrt(1.4*287.05*s)}}const je=(i,t,e)=>Math.max(t,Math.min(e,i)),p0=(i,t)=>1/(1+Math.exp((i.stall-Math.abs(t))/i.soft*2.2)),Qw=(i,t)=>{const e=p0(i,t);return(1-e)*(i.cl0+i.cla*t)+e*1.8*Math.sin(t)*Math.cos(t)};function m0(i,t,e=0){const n=p0(i,t),s=i.cl0+i.cla*t,a=1/(Math.PI*i.e*(i.span*i.span/i.area)),r=je((e-i.mdd)/.16,0,1);return i.cd0+(1-n)*a*s*s+n*1.8*Math.sin(t)**2+i.cdw*r*r*(3-2*r)*(e>1.2?(1.2/e)**(i.sleek??1):1)}const ci=.8;function zl(i,t,e,n,s){const a=Math.min(1,n/ps(i.rated).rho)**i.fade;if(i.watts){const f=i.watts/i.still;return t*a*i.watts/(Math.max(0,e)**4+f**4)**.25}const r=e/s,o=i.dry,l=i.wet,c=l>o,u=(1+(i.dash??0)*je((r-.6)/.3,0,1)*je((t-ci)/(1-ci),0,1))*(c?t<=ci?t/ci*o:o+(t-ci)/(1-ci)*(l-o):t*o);return i.ram?u*a*(1+i.ram*Math.min(r,i.swallow)**2)*(1-je((r-i.swallow)/.25,0,.9)):u*a*(c?(1-.25*r+.22*r*r)*(1-je((r-1.75)/.3,0,.9)):Math.max(.35,1-.75*r+.25*r*r))}function cm(i,t,e){const n=i.aero,{rho:s,sound:a}=ps(t),r=.5*s*e*e*n.area,o=je((n.mass*is/r-n.cl0)/n.cla,-.1,n.stall*.85),l=r*m0(n,o,e/a);let c=0,h=1;for(let u=0;u<24;u++){const f=(c+h)/2;zl(n,f,e,s,a)<l?c=f:h=f}return{aoa:o,throttle:h}}function Bl(i,t){const e=i.aero,{rho:n,sound:s}=ps(t);let a=0;for(let r=20;r<1400;r+=1){const o=.5*n*r*r*e.area,l=(e.mass*is/o-e.cl0)/e.cla;l<e.stall*.9&&zl(e,1,r,n,s)>=o*m0(e,l,r/s)&&(a=r)}return a}const tM=(i,t)=>t<2e3?i.start:Math.max(i.start*.9,Math.min(Bl(i,t)*.93,i.start*Math.sqrt(ps(0).rho/ps(t).rho)));function hm(i,t,e,n=i.start){const s=Oe(e),a=cm(i,t.alt,n);return{at:{...t},q:$e(e,Ze([1,0,0],a.aoa)),v:[s[0]*n,s[1]*n,s[2]*n],w:[0,0,0],down:!1,tick:0,real:{power:a.throttle,trim:a.aoa,feet:0,s:[0,0,0],g:1,aoa:a.aoa,slip:0,mach:n/ps(t.alt).sound,stalled:0}}}const eM=.12,nM=2;function iM(i,t,e,n=Lo){if(i.tick++,i.down)return[];const s=n.aero,a=i.real??=hm(n,i.at,i.q).real,r=s.mass*is,o=je(t.throttle,0,1);a.power+=(o-a.power)*(1-Math.exp(-1/Ve/s.lag));const l=1-Math.exp(-1/Ve/.09);a.s[0]+=(je(t.pitch,-1,1)-a.s[0])*l,a.s[1]+=(je(t.roll,-1,1)-a.s[1])*l,a.s[2]+=(je(t.yaw,-1,1)-a.s[2])*l;const{rho:c,sound:h}=ps(i.at.alt),u=s.span/2;let f=0;const d=t.pitch===0,g=Math.abs(t.pitch)<=.02;s.prop&&!a.feet&&(a.feet=zl(s,a.power,Math.hypot(...i.v),c,h)/(.5*c*Math.max(400,i.v[0]**2+i.v[1]**2+i.v[2]**2)*s.area));for(let p=0;p<yu;p++){const w=Oe(i.q),x=kn(i.q),y=ms(i.q),_=it=>i.v[0]*it[0]+i.v[1]*it[1]+i.v[2]*it[2],S=_(w),E=_(x),R=-_(y),b=Math.max(6,Math.hypot(...i.v)),M=Math.atan2(R,S),T=Math.asin(je(E/b,-1,1)),P=.5*c*b*b,k=P*s.area,N=p0(s,M),[H,F,z]=i.w,U=u/b,W=je(Math.abs(F)/(.35*Math.min(s.pMax,s.helix/U)),0,1),X=x[1]*x[1]+y[1]*y[1],J=y[1]/(Math.sqrt(X)||1),ut=je((J-.3)/.25,0,1),ht=y[1]+(1-W)*(J>.3?ut*x[1]*x[1]/y[1]:0);a.trim+=(je((ht*r/k-s.cl0)/s.cla,-s.stall*.7,s.stall*.85)-a.trim)*(1-Math.exp(-nn/.07));const kt=Math.max(a.trim+.02,Math.min(s.most,(s.gMax*r/k-s.cl0)/s.cla)),yt=Math.min(a.trim-.02,Math.max(-s.stall*.8,(s.gMin*r/k-s.cl0)/s.cla));let Y=d?a.trim:a.s[0]>0?a.trim+(kt-a.trim)*a.s[0]:a.trim+(a.trim-yt)*a.s[0];const Q=[i.v[0]/b,i.v[1]/b,i.v[2]/b],dt=d?1:1-Math.min(1,Math.abs(a.s[0])*25);let At=0;if(!a.to||!g){a.go=H;const it=Math.cos(a.trim),Dt=Math.sin(a.trim);a.to=[w[0]*it-y[0]*Dt,w[1]*it-y[1]*Dt,w[2]*it-y[2]*Dt]}else{const it=(a.go??0)*nn,Dt=a.to;a.go=d?(a.go??0)*Math.exp(-nn/eM):0;const O=Dt;if(Math.abs(it)>1e-7){const rt=Dt[0]*w[0]+Dt[1]*w[1]+Dt[2]*w[2],nt=Dt[0]*y[0]+Dt[1]*y[1]+Dt[2]*y[2];a.to=[Dt[0]+(y[0]*rt-w[0]*nt)*it,Dt[1]+(y[1]*rt-w[1]*nt)*it,Dt[2]+(y[2]*rt-w[2]*nt)*it];const wt=Math.hypot(...a.to);a.to=[a.to[0]/wt,a.to[1]/wt,a.to[2]/wt]}const at=a.to,pt=Math.hypot(at[0],at[2]),Mt=Math.hypot(Q[0],Q[2]);if(pt>.03&&Mt>.03){const rt=Math.atan2(at[2]*Q[0]-at[0]*Q[2],at[0]*Q[0]+at[2]*Q[2])*(1-W)*(1-Math.exp(-nn*12)),nt=Math.cos(rt),wt=Math.sin(rt);a.to=[at[0]*nt+at[2]*wt,at[1],at[2]*nt-at[0]*wt]}d&&(At=nM*(H-((a.to[0]-O[0])*y[0]+(a.to[1]-O[1])*y[1]+(a.to[2]-O[2])*y[2])/nn)/Math.sqrt(-s.cma*k*s.chord/s.iy))}const mt=(a.to[0]-Q[0])*y[0]+(a.to[1]-Q[1])*y[1]+(a.to[2]-Q[2])*y[2]-At,Xt=je(Y+mt*dt,Math.max(yt,-s.stall*.8),Math.min(kt,s.stall*.9));if(dt>0){if(dt===1&&Math.abs(Y+mt-Xt)>.01){const it=1-Math.exp(-nn*.25);a.to=[a.to[0]+(Q[0]-a.to[0])*it,a.to[1]+(Q[1]-a.to[1])*it,a.to[2]+(Q[2]-a.to[2])*it]}Y=Xt}d&&(a.s[0]=je(Y>a.trim?(Y-a.trim)/(kt-a.trim):(Y-a.trim)/(a.trim-yt),-1,1));const re=(s.cl0+s.cla*Y)*k/r-1,D=s.cmq*s.chord/(2*b)*re*is/b/s.cma,oe=Qw(s,M),Ft=m0(s,M,b/h)+(t.brake?s.brake:0)+.6*Math.sin(T)**2,Ot=zl(s,a.power,S,c,h);a.feet+=(Ot/k-a.feet)*(1-Math.exp(-nn/2.5));const bt=Math.cos(M),me=Math.sin(M),Tt=k*(oe*me-Ft*bt)+Ot,jt=k*s.cyb*Math.sin(T),Be=k*(oe*bt+Ft*me);f+=Be/r/yu;for(let it=0;it<3;it++)i.v[it]+=(Tt*w[it]+jt*x[it]+Be*y[it])/s.mass*nn;i.v[1]-=is*nn;const Ie=s.chord/(2*b),I=1-.75*N,A=Math.min(s.helix,s.pMax*U),q=.7*Math.sqrt(-s.cma*k*s.chord*s.iy)*(1-N),et=k*s.chord*s.cma*(Math.sin(M)-Math.sin(Y+(M>s.stall?0:D)))+q*((Be*bt+Tt*me)/s.mass-is*(y[1]*bt+w[1]*me))/b,st=-k*s.chord*s.cmq*Ie+q,tt=k*s.span*(s.clb*T-s.clp*A*a.s[1]*I+s.clr*U*z),It=-k*s.span*s.clp*U*(1-s.spin*N),ft=Math.hypot(x[1],y[1])||1,Rt=is*-x[1]/ft/b*(Math.abs(w[1])<.9?1-W:0)+F*Math.sin(je(M,-.3,.3)),Pt=1.5*Math.sqrt(s.cnb*k*s.span*s.iz)*(1-N*Math.min(1,3*Math.max(d?0:Math.abs(a.s[0]),Math.abs(a.s[2])))),lt=.15+.85*N,vt=Math.min(1,(n.start*1.2)**2/(b*b)),Bt=k*s.span*(s.cnb*(Math.sin(T)+s.slip*a.s[2]*vt)+(s.cnp*U*F+s.adverse*a.s[1]*I)*lt-s.cnr*U*Rt)+Pt*Rt-k*s.span*s.prop*lt*je(Ot/k-a.feet,-.15,.35),Lt=-k*s.span*s.cnr*U+Pt;i.w=[(H+(et+(s.iz-s.ix)*F*z)/s.iy*nn)/(1+st/s.iy*nn),(F+(tt+(s.iy-s.iz)*H*z)/s.ix*nn)/(1+It/s.ix*nn),(z+(Bt+(s.ix-s.iy)*F*H)/s.iz*nn)/(1+Lt/s.iz*nn)];for(let it=0;it<3;it++)i.w[it]=je(i.w[it],-9,9);i.q=ur($e(i.q,$e($e(Ze([1,0,0],i.w[0]*nn),Ze([0,0,1],-i.w[1]*nn)),Ze([0,1,0],-i.w[2]*nn)))),a.aoa=M,a.slip=T,a.stalled=N,a.mach=b/h}a.g=f;const v=[],m=ce(i.at,i.v[0]/Ve,i.v[1]/Ve,i.v[2]/Ve);return om(i,m,e,n,v,!0)||lm(i,e,n,v,!0),v}const Ks=(i,t,e,n=1300)=>({name:"a pair of 20 mm cannon it never had",rpm:n,spin:0,speed:860,drag:6e-4,spread:4,bite:.42,kick:0,at:[[i,t,e],[-i,t,e]],meet:350}),ed={hornet:{name:"M61 Vulcan, 20 mm",rpm:6e3,spin:.3,speed:1050,drag:45e-5,spread:4,bite:.32,kick:17e3,at:[[0,.45,-8.3]]},raptor:{name:"M61A2 Vulcan, 20 mm",rpm:6600,spin:.25,speed:1050,drag:45e-5,spread:4,bite:.32,kick:18500,at:[[1.35,.5,-3.2]]},lightning:{name:"GAU-22 Equalizer, 25 mm",rpm:3300,spin:.4,speed:1040,drag:35e-5,spread:4,bite:.55,kick:15e3,at:[[-1.15,.55,-3.4]]},felon:{name:"GSh-30-1, 30 mm",rpm:1650,spin:0,speed:880,drag:32e-5,spread:4.5,bite:.8,kick:2e4,at:[[1.05,.35,-5.4]]},warthog:{name:"GAU-8 Avenger, 30 mm",rpm:3900,spin:.55,speed:1010,drag:18e-5,spread:5,bite:1,kick:45e3,at:[[-.1,-.5,-8.6]]},spitfire:{name:"two Hispano 20 mm cannon",rpm:1300,spin:0,speed:860,drag:6e-4,spread:4,bite:.32,kick:0,at:[[2.35,-.2,-1.6],[-2.35,-.2,-1.6]],meet:230},triplane:{name:"two LMG 08/15 machine guns, 7.92 mm",rpm:900,spin:0,speed:820,drag:.0011,spread:6,bite:.12,kick:0,at:[[.13,.5,-1.4],[-.13,.5,-1.4]]},stunt:Ks(1.6,-.35,-1.6),cessna:Ks(2.2,.75,-.8),jumbo:Ks(6,-3,-14),concorde:Ks(3,-1.4,-12),blackbird:Ks(1.6,-.3,-14),darkstar:Ks(1.1,-.3,-8),paper:Ks(.8,.1,-3)},g0=i=>ed[i]??ed.stunt,nd=9.81,sM=4;class aM{constructor(t){this.gun=t}turning=0;owed=0;turn=0;rng=625341585;suit(t){this.gun=t,this.turning=this.owed=0}draw(){this.rng=this.rng+1831565813|0;let t=Math.imul(this.rng^this.rng>>>15,1|this.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}pull(t,e,n,s,a){const r=this.gun,o=this.turning;if(this.turning=t?r.spin?Math.min(1,o+e/r.spin):1:r.spin?Math.max(0,o-e/(r.spin*2)):0,!t)return this.owed=0,[];!o&&!r.spin&&(this.owed=1);const l=r.rpm/60*(o+this.turning)*.5;this.owed+=l*e;const c=Oe(s),h=kn(s),u=ms(s),f=[];for(;this.owed>=1;this.owed--){const d=r.at[this.turn++%r.at.length],g=Math.min(e,(this.owed-1)/Math.max(1,l)),v=this.draw()*Math.PI*2,m=r.spread/1794*Math.sqrt(-2*Math.log(1-this.draw()*.9999)),p=Math.cos(v)*m-(r.meet?d[0]/r.meet:0),w=Math.sin(v)*m,x=[0,0,0],y=[0,0,0];for(let _=0;_<3;_++)x[_]=a[_]+r.speed*(c[_]+h[_]*p+u[_]*w),y[_]=h[_]*d[0]+u[_]*d[1]-c[_]*d[2]+(x[_]-a[_])*g;f.push({at:ce(n,...y),v:x,age:g,bite:r.bite})}return f}}function wu(i,t,e,n=1){const s=Math.hypot(...i.v),a=1/(1+e*n*s*t);i.at=ce(i.at,i.v[0]*t,i.v[1]*t-nd*t*t/2,i.v[2]*t),i.v=[i.v[0]*a,(i.v[1]-nd*t)*a,i.v[2]*a],i.age+=t}function rM(i,t,e,n,s,a=1){const r=Oe(e),o={at:ce(t,r[0]*12,r[1]*12,r[2]*12),v:[n[0]+r[0]*i.speed,n[1]+r[1]*i.speed,n[2]+r[2]*i.speed],age:0};let l=null;for(;o.age<3;){if(wu(o,1/90,i.drag,a),s(o.at))return{at:o.at,hit:!0};!l&&o.age>1.5&&(l=o.at)}return{at:l,hit:!1}}class oM{constructor(t){this.apart=t}open=[];since=0;add(t){for(const e of this.open)if(this.apart(e.at,t.at)<7){e.n++,e.bite+=t.bite;const n=1/e.n;e.at={lon:e.at.lon+(t.at.lon-e.at.lon)*n,lat:e.at.lat+(t.at.lat-e.at.lat)*n,alt:e.at.alt+(t.at.alt-e.at.alt)*n};return}this.open.push({at:{...t.at},v:[...t.v],bite:t.bite,n:1})}take(t){if((this.since+=t)<.1)return[];this.since=0;const e=[];for(let n=this.open.length-1;n>=0;n--){const s=this.open[n];if(s.bite<.8&&s.n<9){this.open.length>40&&this.open.splice(n,1);continue}this.open.splice(n,1),e.push({at:s.at,v:s.v,r:lM(s.bite)})}return e}clear(){this.open.length=0}}const lM=i=>Math.max(4.5,Math.min(10,4.8*Math.cbrt(i))),to=1.943844,$a=3.28084,fr=1852,cM=i=>i*to,um=i=>i*$a,fm=i=>Math.round(i).toLocaleString("en"),an=(i,t=1)=>`${fm(Math.round(um(i)/t)*t)} ft`,El=i=>i<900?an(i,i<60?1:10):i<18e3?`${(i/fr).toFixed(1)} nm`:`${fm(i/fr)} nm`,hM=15,uM=1.1,fM=.55;class dM{constructor(t){this.all=t}back=0;shown=0;from=0;t=1;still=0;get spent(){return this.back>=this.all-1e-6}tap(){this.from=this.shown,this.back=Math.min(this.all,this.back+hM),this.t=0,this.still=0}step(t,e=!0){this.t=Math.min(1,this.t+t/fM);const n=this.t*this.t*(3-2*this.t);return this.shown=this.from+(this.back-this.from)*n,this.t>=1&&(this.still+=t),this.t>=1&&this.still>=uM&&e}}class pM{constructor(t=120){this.most=t}last=-1/0;far=0;back(t,e){return this.far=t-this.last<Math.max(12,this.far*1.5)?Math.min(this.most,Math.max(e,this.far*2)):e,this.last=t,this.far}}const ks=255,mM=5e3;function gM(i){const t=[];for(const e of i)t.length&&t.at(-1).from===e.from&&t.pop(),t.at(-1)?.dye!==e.dye&&t.push({...e});return t[0]&&(t[0].from=0),t.length>1||t[0]?.dye===ks?t:void 0}function vM(i,t,e){let n=e;for(const s of i.ink??[]){if(s.from>t)break;n=s.dye}return n}const id=2,xM=864e3,Hl=1e7,dm=20,pm=1e3;class yM{constructor(t=10){this.hz=t}s=[];ink=[];dye=0;get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,e){this.ink.at(-1)?.dye!==this.dye&&this.ink.push({from:this.n,dye:this.dye}),this.s.push(t.lon,t.lat,t.alt,...e)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7,this.ink=this.ink.filter(e=>e.from<this.n)}drop(t){this.s.splice(0,Math.max(0,t)*7),this.ink=mm(this.ink,t)}inkOf(t){let e=this.dye;for(const n of this.ink){if(n.from>t)break;e=n.dye}return e}clear(){this.s.length=0,this.ink=[]}pose(t){const e=t*7,n=this.s;return{at:{lon:n[e],lat:n[e+1],alt:n[e+2]},q:[n[e+3],n[e+4],n[e+5],n[e+6]]}}flight(){return wM(Array.from({length:this.n},(t,e)=>this.pose(e)),this.hz,this.ink)}}const mm=(i,t)=>{const e=[];for(const n of i)n.from<=t?(e.length=0,e.push({from:0,dye:n.dye})):e.push({from:n.from-t,dye:n.dye});return e};function wM(i,t,e=[]){const n=i.length,s={hz:t,n,lon:new Float64Array(n),lat:new Float64Array(n),alt:new Float64Array(n),q:new Float64Array(n*4)};return i.forEach((a,r)=>{s.lon[r]=a.at.lon,s.lat[r]=a.at.lat,s.alt[r]=a.at.alt,s.q.set(a.q,r*4)}),e.length&&(s.ink=e.map(a=>({...a}))),s}const lo=i=>Math.max(0,i.n-1)/i.hz,ti=(i,t)=>({at:{lon:i.lon[t],lat:i.lat[t],alt:i.alt[t]},q:[i.q[t*4],i.q[t*4+1],i.q[t*4+2],i.q[t*4+3]]});function eh(i,t,e){t=Math.max(0,Math.min(i.n-1,Math.round(t))),e=Math.max(t,Math.min(i.n-1,Math.round(e)));const n=i.ink&&mm(i.ink,t).filter(s=>s.from<=e-t);return{...n?{ink:n}:{},hz:i.hz,n:e-t+1,lon:i.lon.slice(t,e+1),lat:i.lat.slice(t,e+1),alt:i.alt.slice(t,e+1),q:i.q.slice(t*4,(e+1)*4)}}const v0=(i,t)=>i-360*Math.round((i-t)/360);function Cn(i,t){const e=Math.max(0,Math.min(i.n-1,t*i.hz)),n=Math.min(i.n-2,Math.floor(e));if(i.n<2)return ti(i,0);const s=e-n,a=c=>{const h=c(n),u=c(n+1);return r(n?c(n-1):2*h-u,h,u,n+2<i.n?c(n+2):2*u-h)},r=(c,h,u,f)=>h+.5*s*(u-c+s*(2*c-5*h+4*u-f+s*(3*(h-u)+f-c))),o=i.lon[n],l=a(c=>v0(i.lon[c],o));return{at:{lon:l>180?l-360:l<-180?l+360:l,lat:a(c=>i.lat[c]),alt:a(c=>i.alt[c])},q:rc(ti(i,n).q,ti(i,n+1).q,s)}}function MM(i){let t=0;for(let e=1;e<i.n;e++)t+=Ol(ti(i,e-1).at,ti(i,e).at);return t}class _M{b=[];int(t){let e=t<0?-t*2-1:t*2;for(;e>=128;)this.b.push(e%128|128),e=Math.floor(e/128);this.b.push(e)}}class bM{constructor(t,e=0){this.b=t,this.at=e}int(){let t=0,e=1;for(let n=0;n<8;n++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*e,s<128)return t%2?-(t+1)/2:t/2;e*=128}throw new Error("flight: a number too long")}}function SM(i){const t=new _M,e=gM(i.ink??[]);if(t.b.push(65,67,83,89,e?2:1),t.int(i.hz),t.int(i.n),e){t.int(e.length);let r=0;for(const o of e)t.int(o.from-r),t.int(o.dye),r=o.from}const n=(r,o)=>{let l=0,c=0;for(let h=0;h<i.n;h++){const u=Math.round(r[h]*o),f=u-l;t.int(h>1?f-c:f),l=u,c=f}},s=Float64Array.from(i.lon);for(let r=1;r<i.n;r++)s[r]=v0(s[r],s[r-1]);n(s,Hl),n(i.lat,Hl),n(i.alt,dm);const a=Float64Array.from(i.q);for(let r=1;r<i.n;r++){let o=0;for(let l=0;l<4;l++)o+=a[r*4+l]*a[r*4-4+l];if(o<0)for(let l=0;l<4;l++)a[r*4+l]*=-1}for(let r=0;r<4;r++){let o=0;for(let l=0;l<i.n;l++){const c=Math.round(a[l*4+r]*pm);t.int(c-o),o=c}}return Uint8Array.from(t.b)}function EM(i){if(i[0]!==65||i[1]!==67||i[2]!==83||i[3]!==89)throw new Error("flight: not one");if(i[4]!==1&&i[4]!==id)throw new Error(`flight: version ${i[4]}, this game reads ${id}`);const t=new bM(i,5),e=t.int(),n=t.int();if(e<1||e>60||n<2||n>xM||n*7>i.length)throw new Error("flight: rate or count");let s;if(i[4]===2){const h=t.int();if(h<1||h>mM||h>n)throw new Error("flight: its ink");s=[];let u=0;for(let f=0;f<h;f++){const d=t.int(),g=t.int();if(u+=d,(f?d<1:d!==0)||u>=n||g<0||g>255)throw new Error("flight: its ink");s.push({from:u,dye:g})}}const a=h=>{const u=new Float64Array(n);let f=0,d=0;for(let g=0;g<n;g++){const v=g>1?t.int()+d:t.int();f+=v,d=v,u[g]=f/h}return u},r=a(Hl),o=a(Hl),l=a(dm),c=new Float64Array(n*4);for(let h=0;h<4;h++){let u=0;for(let f=0;f<n;f++)u+=t.int(),c[f*4+h]=u/pm}for(let h=0;h<n;h++){r[h]=v0(r[h],0);const u=Math.hypot(c[h*4],c[h*4+1],c[h*4+2],c[h*4+3]);if(!(Math.abs(o[h])<=85.1)||!(l[h]>-1e3&&l[h]<1e5)||!(u>.5&&u<2))throw new Error("flight: leaves the world");for(let f=0;f<4;f++)c[h*4+f]/=u}return{hz:e,n,lon:r,lat:o,alt:l,q:c,...s?{ink:s}:{}}}const Nr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ns=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],hi=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]};function Gl(i,t){i=hi(i);let e=ns(i,t);Math.hypot(...e)<1e-4&&(e=ns(i,[1,0,0])),e=hi(e),t=ns(e,i);const n=[e[0],t[0],-i[0],e[1],t[1],-i[1],e[2],t[2],-i[2]],s=n[0]+n[4]+n[8];if(s>0){const r=Math.sqrt(s+1)*2;return[(n[7]-n[5])/r,(n[2]-n[6])/r,(n[3]-n[1])/r,r/4]}if(n[0]>n[4]&&n[0]>n[8]){const r=Math.sqrt(1+n[0]-n[4]-n[8])*2;return[r/4,(n[1]+n[3])/r,(n[2]+n[6])/r,(n[7]-n[5])/r]}if(n[4]>n[8]){const r=Math.sqrt(1+n[4]-n[0]-n[8])*2;return[(n[1]+n[3])/r,r/4,(n[5]+n[7])/r,(n[2]-n[6])/r]}const a=Math.sqrt(1+n[8]-n[0]-n[4])*2;return[(n[2]+n[6])/a,(n[5]+n[7])/a,a/4,(n[3]-n[1])/a]}const Tl=["chase","far","nose","wing","back","ground"],TM={chase:"Behind",far:"Far behind",nose:"Nose",wing:"Wing tip",back:"Looking back",ground:"Watched go by"},AM={yaw:0,pitch:0};class Mu{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;was=null;lean=0;calm=1;right=1;size=1;cruise=95;top=250;suit(t,e,n){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=e,this.top=n}reset(){this.fresh=!0}see(t,e,n,s,a=1,r=AM,o){const l=Oe(e),c=ms(e),h=o&&n>8?hi(o):l,u=z=>this.fresh?1:1-Math.exp(-s*z),f=z=>{const U=Math.max(0,Math.min(1,z));return U*U*(3-2*U)},d=.6*f((Math.acos(Math.max(-1,Math.min(1,Nr(l,h))))-.07)/.25),g=hi([0,1,2].map(z=>h[z]+(l[z]-h[z])*d));let v=0,m=0;if(this.was&&s>0&&!this.fresh){const z=$e([-this.was[0],-this.was[1],-this.was[2],this.was[3]],e),U=z[3]<0?-2:2;m=z[0]*U/s,v=-z[2]*U/s}this.was=[...e];const p=u(5.5);this.f=hi([0,1,2].map(z=>this.f[z]+(g[z]-this.f[z])*p));const w=this.f,x=hi(ns(w,this.u));this.u=ns(x,w);const y=Math.hypot(w[0],w[2]),_=y>.001?[-w[2]/y,0,w[0]/y]:x,S=ns(_,w),E=Math.atan2(Nr(c,_),Nr(c,S));this.calm+=(1-f((Math.abs(v)-.5)/.9)-this.calm)*u(Math.abs(v)>.9?12:3),this.lean+=(Math.max(-1.2,Math.min(1.2,E))*.36*(1-f((Math.abs(E)-1.35)/.6))*this.calm-this.lean)*u(3.2);const R=Math.atan2(Nr(this.u,_),Nr(this.u,S)),b=Math.abs(R)>1.4&&Math.abs(m)>.15;this.right+=((b?0:1)-this.right)*u(b?20:1.6);const M=Math.atan2(Math.sin(this.lean-R),Math.cos(this.lean-R))*u(4.5*this.right*f((y-.2)/.4)),T=this.fresh?9:2.6*s;this.fresh&&y<.2?this.u=c:this.u=la(Ze(w,Math.max(-T,Math.min(T,M))),this.u),this.fast+=(Math.max(0,Math.min(1,(n-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;let P=this.f,k=hi(ns(ns(this.f,this.u),this.f));if(r.yaw||r.pitch){const z=$e(Ze(k,-r.yaw),Ze(hi(ns(P,k)),r.pitch));P=la(z,P),k=la(z,k)}const N=(19+5*this.fast)*this.size*a,H=5.2*this.size*a;return{at:ce(t,-P[0]*N+k[0]*H,-P[1]*N+k[1]*H,-P[2]*N+k[2]*H),q:Gl([P[0]-k[0]*.1,P[1]-k[1]*.1,P[2]-k[2]*.1],k),fov:62+16*this.fast}}}class RM{chase=new Mu;cam_="chase";from=null;t=1;last=null;spot=null;side=1;held=0;swing={yaw:0,pitch:0};want={yaw:0,pitch:0};shape=[4.5,4.3,4.1];get cam(){return this.cam_}set cam(t){t!==this.cam_&&(this.last&&(this.from={off:Pe(this.last.at,this.last.v.at),q:this.last.v.q,fov:this.last.v.fov},this.t=0),this.cam_=t,this.spot=null,this.ahead())}get away(){return Math.abs(this.want.yaw)+Math.abs(this.want.pitch)>.01}look(t,e){this.want.yaw+=t,this.want.pitch=Math.max(-1.3,Math.min(1.3,this.want.pitch+e))}ahead(){this.want.pitch=0,this.want.yaw=0;const t=Math.PI*2;this.swing.yaw-=Math.round(this.swing.yaw/t)*t}reset(){this.chase.reset(),this.spot=null,this.last=null,this.t=1}get inside(){return this.cam_==="nose"?this.t>.7:!!this.from&&this.t<.3&&Math.hypot(...this.from.off)<this.shape[1]*1.5}turned(t){const e=1-Math.exp(-t*14);return this.swing.yaw+=(this.want.yaw-this.swing.yaw)*e,this.swing.pitch+=(this.want.pitch-this.swing.pitch)*e,this.swing}see(t,e,n,s,a){this.turned(s);const r=Math.hypot(...n),o=this.swing,l=this.cam_,[c,h,u]=this.shape,f=(v,m,p)=>{const w=la(e,[v,m,p]);return ce(t,w[0],w[1],w[2])};let d=this.chase.see(t,e,r,s,l==="far"?2.3:1,l==="back"?{yaw:o.yaw+Math.PI,pitch:o.pitch}:o,n);const g=$e(Ze([0,1,0],-o.yaw),Ze([1,0,0],o.pitch));if(l==="nose")d={at:f(0,h*.12+.3,-h*.75),q:$e(e,g),fov:74};else if(l==="wing"){const v=[c*1.35+3,1.2+c*.2,u+c*1.1],m=hi([-v[0]*.8,-v[1]*.5,-v[2]-h*1.1]);d={at:f(...v),q:$e($e(e,Gl(m,[0,1,0])),g),fov:66}}else if(l==="ground"){if(this.held+=s,!this.spot||Ol(this.spot,t)>Math.max(500,r*4.2)+h*12||this.held>9){const w=Math.hypot(n[0],n[2])||1,x=Math.max(90,r*2.3),y=(14+h*3)*(this.side=-this.side);this.spot=ce(t,n[0]/w*x+-n[2]/w*y,n[1]*2.3-4,n[2]/w*x+n[0]/w*y),this.held=0}const v=a(this.spot.lon,this.spot.lat);this.spot.alt<v+3&&(this.spot.alt=v+3);const m=Pe(this.spot,t),p=Math.hypot(...m);d={at:this.spot,q:$e(Gl(hi(m),[0,1,0]),g),fov:Math.max(14,Math.min(62,Math.atan((26+h*4)/p)*360/Math.PI))}}if(this.from&&this.t<1){this.t=Math.min(1,this.t+s/.55);const v=this.t*this.t*(3-2*this.t),m=Pe(t,d.at),p=this.from.off;d={at:ce(t,p[0]+(m[0]-p[0])*v,p[1]+(m[1]-p[1])*v,p[2]+(m[2]-p[2])*v),q:rc(this.from.q,d.q,v),fov:this.from.fov+(d.fov-this.from.fov)*v}}return this.last={v:d,at:{...t}},d}}class CM{constructor(t,e,n=1){this.f=t,this.floor=e,this.size=n}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,e){const n=Cn(this.f,t),s=lo(this.f);if(this.left-=e,!this.spot||this.left<=0||Ol(this.spot,n.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const l=Cn(this.f,Math.min(s,t+1.7)),c=Oe(l.q),h=Math.hypot(c[0],c[2])||1,u=[26,60,34,110][this.n%4]*this.size,f=[4,22,-5,40][this.n%4]*this.size;this.spot=ce(l.at,-c[2]/h*u*this.side,f,c[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const a=Math.cos(this.spot.lat*Math.PI/180)*111319.49,r=hi([((n.at.lon-this.spot.lon+540)%360-180)*a,n.at.alt-this.spot.alt,-(n.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?r:hi([0,1,2].map(l=>this.aim[l]+(r[l]-this.aim[l])*(1-Math.exp(-e*14))));const o=Ol(this.spot,n.at);return{at:this.spot,q:Gl(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/o)*360/Math.PI))}}}const Da=(i,t,e)=>({value:new B(i,t,e)}),Vl=3,Ut={uSun:{value:new B(-.55,.42,.45).normalize()},uSunAt:{value:new B(-.55,.42,.45).normalize()},uSunlight:Da(2.5,2.15,1.65),uSkyUp:Da(.42,.54,.74),uSkyDown:Da(.3,.27,.24),uZenith:Da(.13,.3,.66),uRim:Da(.74,.8,.86),uWarm:Da(1,.86,.7),uHour:{value:new $t(1,0,0,0)},uEye:{value:0},uTime:{value:0},uAir:{value:new $t(1,0,90,0)},uGround:{value:new Ht(0,0)},uSnow:{value:9e3},uLeaves:{value:new Ht(0,0)},uGrain:{value:null},uShadowMap:{value:null},uShadowOf:{value:Array.from({length:Vl},()=>new Se)},uShadowIs:{value:new $t(0,0,0,0)},uShadowWide:{value:new B(1,1,1)},uCloudMap:{value:null},uCloudAt:{value:new $t(0,0,1/16e3,0)},uCloudIs:{value:new $t(1300,2300,0,1)},uCloudKind:{value:new B(.45,0,0)},uSheets:{value:new $t(0,0,.4,0)},uSheetsAt:{value:new Ht(4600,9600)},uCloudLean:{value:new Ht(0,0)},uBounce:{value:null},uBounceAt:{value:new $t(0,0,.001,0)},uBounceUp:{value:0},uPlan:{value:0},uSkyKept:{value:null},uSkyFar:{value:null},uSkyIs:{value:new B(1,1,0)},uCity:{value:5600},uNight:{value:null},uNightAt:{value:new $t(-1,-1,0,0)},uWaters:{value:null},uWatersAt:{value:new $t(-1,-1,0,0)}},cs={blending:Ip,blendSrc:Dl,blendDst:yo,blendSrcAlpha:Dp,blendDstAlpha:yo},Gt=`precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler3D;
`,ei=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,ln=`
uniform vec3 uSun, uSunAt, uSunlight, uSkyUp, uSkyDown, uZenith, uRim, uWarm; uniform vec4 uHour, uAir; uniform vec2 uGround; uniform float uEye, uTime, uPlan, uSnow; uniform sampler2D uGrain; 
uniform sampler2DShadow uShadowMap; uniform mat4 uShadowOf[${Vl}]; uniform vec4 uShadowIs; uniform vec3 uShadowWide;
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
  for (int i = 0; i < ${Vl}; i++) {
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
`,PM=Gt+ei+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,kM=Gt+ln+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n; stand(vP, n);
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,sd=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],Wl=(i,t,e)=>i+(t-i)*e;class LM{pos=[];col=[];c=new pe;tri(t,e,n,s){this.c.set(s),this.pos.push(...t,...e,...n);for(let a=0;a<3;a++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,e,n,s,a){this.tri(t,e,n,a),this.tri(t,n,s,a)}body(t,e,n=20,s=2){const a=(r,o)=>{const l=o/n*Math.PI*2,c=Math.sin(l),h=Math.cos(l),u=2/s;return[(r[5]??0)+Math.sign(c)*Math.abs(c)**u*r[1],r[4]+Math.sign(h)*Math.abs(h)**u*(h>0?r[2]:r[3]),r[0]]};for(let r=0;r+1<t.length;r++)for(let o=0;o<n;o++){const l=Math.cos((o+.5)/n*Math.PI*2),c=typeof e=="number"?e:e(r,l,o<n/2?1:-1);this.quad(a(t[r],o),a(t[r+1],o),a(t[r+1],o+1),a(t[r],o+1),c)}}wing(t,e,n,s=4){const a=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],r=(t.length-1)*s,o=(l,c,h)=>{const u=Math.min(t.length-2,Math.floor(l/s)),f=l/s-u,d=t[u],g=t[u+1],v=w=>Wl(d[w],g[w],f),m=a[c],p=m[1]*v(3)*v(4)*h/2;return[v(0)+e[0]*p,v(1)+e[1]*p,v(2)+m[0]*v(3)+e[2]*p]};for(let l=0;l<r;l++)for(let c=0;c+1<a.length;c++)for(const h of[1,-1])this.quad(o(l,c,h),o(l,c+1,h),o(l+1,c+1,h),o(l+1,c,h),typeof n=="number"?n:n((l+.5)/r,(a[c][0]+a[c+1][0])/2,h));for(let l=0;l+1<a.length;l++)this.quad(o(r,l,1),o(r,l+1,1),o(r,l+1,-1),o(r,l,-1),typeof n=="number"?n:n(1,.5,1))}rod(t,e,n,s,a=n,r=8){const o=new B(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),l=new B(0,1,0).cross(o);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=l.clone().cross(o),h=(u,f,d)=>{const g=f/r*Math.PI*2,v=Math.cos(g)*d,m=Math.sin(g)*d;return[u[0]+l.x*v+c.x*m,u[1]+l.y*v+c.y*m,u[2]+l.z*v+c.z*m]};for(let u=0;u<r;u++)this.quad(h(t,u,n),h(e,u,a),h(e,u+1,a),h(t,u+1,n),s),this.tri(t,h(t,u,n),h(t,u+1,n),s),this.tri(e,h(e,u+1,a),h(e,u,a),s)}wheel(t,e,n,s,a){this.rod([t-a/2,e,n],[t+a/2,e,n],s,1513756,s,14),this.rod([t-a*.53,e,n],[t+a*.53,e,n],s*.5,12172996,s*.5,10)}target(t,e,n,s,a){s.forEach(([o,l],c)=>{const h=f=>{const d=f/24*Math.PI*2,g=Math.cos(d)*o,v=Math.sin(d)*o,m=c+1;return[t[0]+e[0]*g+n[0]*v+a[0]*m,t[1]+e[1]*g+n[1]*v+a[1]*m,t[2]+e[2]*g+n[2]*v+a[2]*m]},u=[t[0]+a[0]*(c+1),t[1]+a[1]*(c+1),t[2]+a[2]*(c+1)];for(let f=0;f<24;f++)this.tri(u,h(f),h(f+1),l)})}mesh(){const t=new ge,e=this.pos,n=Array.from({length:e.length/3},(o,l)=>l);t.setAttribute("position",new ae(e,3)),t.setAttribute("color",new ae(this.col,3)),t.setIndex(n),t.computeVertexNormals();const s=t.getAttribute("normal"),a=new Map;for(let o=0;o<e.length/3;o++){const l=`${e[o*3].toFixed(3)},${e[o*3+1].toFixed(3)},${e[o*3+2].toFixed(3)}`,c=a.get(l);c?c.push(o):a.set(l,[o])}const r=Float32Array.from(s.array);for(const o of a.values())for(const l of o){let c=0,h=0,u=0;for(const d of o)r[l*3]*r[d*3]+r[l*3+1]*r[d*3+1]+r[l*3+2]*r[d*3+2]>.6&&(c+=r[d*3],h+=r[d*3+1],u+=r[d*3+2]);const f=Math.hypot(c,h,u)||1;s.setXYZ(l,c/f,h/f,u/f)}return t}}const x0=1054752,y0=10133672,gm=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function vm(i,t){const{body:e,trim:n,belly:s}=t;i.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(a,r)=>a<2?n:r<-.35?s:Math.abs(r)<.28&&a>2?n:e),i.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],x0);for(const a of[-1,1])i.wing([[.4*a,-.25,-1.7,1.75,.14],[4.5*a,.05,-1.35,.95,.14]],[0,1,0],(r,o,l)=>r>.66||l<0?n:e,6),i.wing([[.1*a,.3,3,1.05,.1],[1.7*a,.34,3.35,.6,.1]],[0,1,0],(r,o,l)=>l<0?n:e),i.rod([.55*a,-.5,-1.2],[1.05*a,-1.25,-1.35],.05,e),i.wheel(1.05*a,-1.3,-1.35,.24,.16);return i.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],n),{props:[[0,0,-4.12,1]]}}function IM(i,t){const{body:e,trim:n}=t,s=1780280;i.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(a,r)=>a===3&&r>.25||(a===4||a===5)&&r>.28&&r<.93?s:Math.abs(r+.12)<.16?n:e,24,2.7);for(const a of[-1,1])i.wing([[0,.98,-.52,1.63,.13],[2.6*a,1.03,-.52,1.63,.13],[5.5*a,1.12,-.3,1.12,.1]],[0,1,0],(r,o)=>r>.86?n:o>.8?14868440:e,5),i.rod([.5*a,-.42,.05],[2.55*a,.94,.05],.055,e),i.rod([.42*a,-.55,.3],[1.22*a,-1.12,.36],.055,e),i.wheel(1.27*a,-1.17,.36,.22,.16),i.body([[-.1,.03,.03,.03,-1.12,1.27*a],[.12,.13,.14,.16,-1.1,1.27*a],[.5,.12,.13,.15,-1.1,1.27*a],[.95,.02,.02,.02,-1.06,1.27*a]],n,10),i.wing([[.05*a,.34,4.05,1.2,.09],[1.72*a,.34,4.35,.8,.09]],[0,1,0],e);return i.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],a=>a>.75?n:e),i.rod([0,-.4,-1.95],[0,-1.1,-2],.045,y0),i.wheel(0,-1.18,-2,.19,.14),i.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],n,12),{props:[[0,0,-2.58,.95]]}}function DM(i){const s=(c,h)=>Math.sin(c*1.15+h*.7)+Math.sin(h*1.5-c*.55+1.3)>.1?5069370:7034424,a=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],r=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],o=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],l=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];i.body(a.map((c,h)=>[c,r[h],o[h],l[h],.02+h*.012]),(c,h,u)=>h<-.45?11122868:c===8?13226692:s(u*2+h,a[c]+.4),22,2.2),i.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),i.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],x0,16);for(const c of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(f=>{const d=2.55*Math.sqrt(1-f*f);return[5.6*f*c,-.42+.56*f,-.72+(2.55-d)*.33,Math.max(.12,d),.13-.05*f]});i.wing(h,[0,1,0],(f,d,g)=>g<0?11122868:s(f*5.6*c,d*2.4),2),i.target([3.95*c,.075,.27],[1,.1*c,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),i.target([4*c,-.135,.27],[1,.1*c,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),i.target([.345*c,.1,2.75],[0,1,0],[-.09*c,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*c,0,0]),i.body([[.05,.3,.12,.2,-.44,1.55*c],[.9,.3,.1,.22,-.42,1.55*c],[1.4,.26,.05,.05,-.36,1.55*c]],11122868,12,4),i.rod([2.35*c,-.2,-1.35],[2.35*c,-.2,-.4],.05,y0,.06);for(let f=0;f<6;f++)i.rod([.38*c,.2,-2.1+f*.24],[.5*c,.17,-1.98+f*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(f=>{const d=1.25*Math.sqrt(1-f*f);return[1.6*f*c,.28,4.35+(1.25-d)*.35,Math.max(.08,d),.09]});i.wing(u,[0,1,0],(f,d,g)=>g<0?11122868:s(f*2*c,5+d),2)}return i.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(c,h)=>s(1+c*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function UM(i,t){const{trim:r}=t,o=(l,c)=>c>.45?8226963:c<-.3?11844803:10003115;i.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(l,c)=>l<2?9081755:o(l,c),20,2.3),i.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const l of[-1,1])i.wing([[.55*l,.32,-5.6,7.2,.012],[.95*l,.31,-4.5,6.1,.014],[1.3*l,.3,-2.7,4.3,.022],[1.6*l,.28,-.9,2.6,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,3),i.wing([[1.25*l,.26,-.5,4.1,.05],[5.65*l,.1,1.2,1.9,.04]],[0,1,0],(h,u,f)=>f<0?11844803:u>.82?7371654:h>.97?r:8226963,6),i.body([[-2.1,.4,.42,.5,-.38,.98*l],[-.6,.5,.5,.55,-.34,.98*l],[2.2,.62,.56,.6,-.22,.86*l],[4.8,.6,.56,.56,-.08,.74*l],[6.1,.52,.5,.5,-.02,.64*l]],o,18,3),i.quad([.62*l,.02,-2.115],[1.34*l,.02,-2.115],[1.34*l,-.84,-2.115],[.62*l,-.84,-2.115],1316634),i.body([[6.1,.5,.5,.5,-.02,.64*l],[6.65,.44,.44,.44,0,.62*l],[7.2,.35,.35,.35,.02,.6*l]],h=>h?4867651:3883336,16),i.body([[7.19,.34,.34,.34,.02,.6*l],[6.65,.02,.02,.02,.02,.6*l]],1380623,14),i.wing([[1.15*l,.35,2.55,3,.05],[(1.15+2.75*.36)*l,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*l,0],(h,u)=>h>.82?r:u>.75?7371654:10003115,5),i.wing([[1.05*l,-.02,4.4,2.5,.045],[3.35*l,-.08,6.75,1.12,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,4),i.body([[-.6,.02,.02,.02,.1,5.74*l],[-.35,.065,.065,.065,.1,5.74*l],[2.2,.065,.065,.065,.1,5.74*l],[2.3,.02,.02,.02,.1,5.74*l]],14277855,8),i.wing([[5.7*l,.1,1.8,.5,.05],[5.98*l,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function NM(i){const a=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];i.body(a,(r,o)=>o<-.45?12172996:o<-.2&&o>-.35?2060241:16053230,36),i.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const r of[-1,1]){for(let o=0;o<3;o++){const l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o],c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o+1],h=.62,u=.62;i.quad([l[0]*r,l[1]-.05,l[2]-.14],[c[0]*r-.04*r,c[1]-.05,c[2]-.14],[(c[0]-.1)*r,c[1]+h,c[2]+u-.22],[l[0]*r,l[1]+h,l[2]+u-.22],1845043)}for(let o=-26;o<25;o+=1.02)if(Math.abs(o+11)>.9&&Math.abs(o-9)>.9){const l=o>14?Wl(3.2,2.62,(o-14)/11):3.25,c=.62+(o>14?(o-14)*.03:0);i.quad([(l+0)*r,c,o],[(l+0)*r,c,o+.4],[(l-.05)*r,c+.52,o+.4],[(l-.05)*r,c+.52,o],1845043)}for(let o=-26.5;o<-9.5;o+=1.02)i.quad([2.37*r,2.35,o],[2.37*r,2.35,o+.4],[2.3*r,2.85,o+.4],[2.3*r,2.85,o],1845043);i.wing([[2.2*r,-2.3,-12.6,16.6,.13],[11.8*r,-1.35,-4.4,10.4,.1],[31.6*r,.95,13.2,4,.08]],[0,1,0],(o,l,c)=>c<0?10923187:l>.8?10133929:12172996,6),i.wing([[31.6*r,.95,13.4,3.6,.06],[32.2*r,2.75,16.2,1.3,.06]],[1,-.3*r,0],2060241,2);for(const[o,l,c]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])i.body([[c,1.2,1.2,1.2,l,o*r],[c+.35,1.36,1.36,1.36,l,o*r],[c+2.6,1.38,1.38,1.38,l,o*r],[c+4.4,1.05,1.05,1.05,l,o*r]],h=>h?16053230:y0,22),i.body([[c+.12,1.16,1.16,1.16,l,o*r],[c+.7,.35,.35,.35,l,o*r],[c+.25,.02,.02,.02,l,o*r]],2369581,22),i.body([[c+4.3,.78,.78,.78,l,o*r],[c+5.9,.42,.42,.42,l,o*r],[c+6.8,.06,.06,.06,l,o*r]],7169887,16),i.wing([[o*r,l+1.2,c+1.2,6.4,.06],[o*r,l+2.35,c+4.2,6.2,.06]],[1,0,0],12172996,1);i.wing([[.6*r,1.3,25.4,9.2,.09],[11.1*r,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return i.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],r=>r<.28?16053230:gm[6-Math.min(6,Math.floor((r-.28)/.72*7))],14),{}}function FM(i){i.body([[-1.75,.3,.3,.3,0],[-1.68,.44,.44,.44,0],[-1.05,.46,.46,.46,0],[-1,.42,.44,.46,0],[0,.38,.42,.45,0],[1.2,.3,.3,.36,.02],[2.6,.17,.17,.2,.08],[3.75,.03,.08,.08,.12]],s=>s<2?9212054:11736603,18,2.8),i.body([[-.1,.02,.02,.02,.42],[.1,.2,.06,.02,.42],[.6,.2,.06,.02,.4],[.8,.02,.02,.02,.38]],x0,12),i.body([[.35,.02,.02,.02,.55],[.45,.12,.14,.1,.58],[.6,.02,.02,.02,.56]],7031343,10);for(const s of[-1,1]){for(const[a,r,o]of[[-.55,2.85,-.75],[.32,3.1,-1.05],[1.28,3.6,-1.35]])i.wing([[0,a,o,1,.13],[r*.94*s,a,o,1,.13],[r*s,a,o+.25,.6,.1]],[0,1,0],(l,c,h)=>h<0?10466493:c>.8?9245719:11736603,3);i.rod([2.35*s,-.55,-.3],[2.35*s,1.28,-.95],.045,14272928);for(const a of[-.9,-.4])i.rod([.38*s,.35,a],[.62*s,1.26,a-.25],.03,9212054);i.rod([.3*s,-.42,-.6],[.78*s,-1.25,-.85],.035,9212054),i.rod([.3*s,-.42,-1],[.78*s,-1.25,-.85],.035,9212054),i.wheel(.84*s,-1.25,-.85,.36,.12),i.rod([.13*s,.5,-1],[.13*s,.5,.05],.045,2237994),i.wing([[.04*s,.16,2.35,1.35,.06],[1.05*s,.16,2.85,.85,.06],[1.4*s,.16,3.2,.4,.05]],[0,1,0],(a,r,o)=>o<0?10466493:11736603,3)}return i.wing([[-.8,-1.25,-1.15,.6,.12],[.8,-1.25,-1.15,.6,.12]],[0,1,0],11736603,2),i.wing([[0,.05,3.3,.55,.06],[0,.5,3.12,.85,.06],[0,.92,3.25,.55,.06],[0,1.04,3.42,.2,.05]],[1,0,0],15789280,3),i.rod([0,-.05,3.3],[0,-.42,3.7],.03,9212054),{props:[[0,0,-1.85,1.3]]}}function OM(i){const s=(o,l)=>l>.2?6845306:9410975;i.body([[-7.75,.12,.1,.16,-.12],[-7.45,.36,.34,.42,-.1],[-6.9,.54,.52,.6,-.06],[-6.2,.62,.62,.7,-.02],[-5.2,.66,.72,.76,0],[-3.2,.68,.8,.8,0],[.5,.66,.76,.76,.02],[3.4,.5,.56,.56,.12],[6,.3,.34,.34,.24],[8,.08,.12,.12,.32]],(o,l)=>o>0&&o<3&&l<-.2&&l>-.62?8264218:s(o,l),26,2.4);const a=-.1,r=-.5;for(let o=0;o<7;o++){const l=o/7*6.283;i.rod([a+Math.cos(l)*.13,r+Math.sin(l)*.13,-8.3],[a+Math.cos(l)*.13,r+Math.sin(l)*.13,-7.1],.035,2764595,.035,6)}i.rod([a,r,-8.05],[a,r,-7.9],.2,2764595,.2,14),i.rod([a,r,-7.5],[a,r,-7],.27,2764595,.3,14);for(const o of[-1,1])for(let l=0;l<6;l++){const c=-7.35+l*.2,h=(.4+Math.min(.24,(c+7.4)*.22))*o,u=(.42+Math.min(.24,(c+7.3)*.22))*o;i.tri([h,-.17,c],[u,-.17,c+.17],[(h+u)/2,-.3,c+.085],15921126),i.tri([h*.97,-.52,c],[u*.97,-.52,c+.17],[(h+u)/2*1.01,-.4,c+.085],15921126)}i.body([[-6.35,.03,.03,.03,.55],[-5.7,.36,.42,.2,.56],[-4.9,.42,.66,.2,.58],[-4.1,.38,.58,.2,.62],[-3.1,.1,.14,.1,.78]],1779248,18);for(const o of[-1,1]){i.wing([[.55*o,-.42,-1.6,3.05,.16],[3.1*o,-.42,-1.6,3.05,.16],[8.3*o,.22,-1.25,2,.13]],[0,1,0],(l,c,h)=>h<0?9410975:c>.78?5989740:6845306,5),i.wing([[8.3*o,.22,-1.25,2,.13],[8.8*o,-.12,-.9,1.4,.1]],[0,1,0],6845306,2);for(const l of[1.5,3.6,4.7,5.9])i.rod([l*o,-.75,-1.5],[l*o,-.75,.7],.08,9410975),l<5&&l>3&&i.body([[-2.2,.02,.02,.02,-1,l*o],[-1.7,.17,.17,.17,-1,l*o],[.4,.17,.17,.17,-1,l*o],[.9,.06,.06,.06,-1,l*o]],5134917,10);i.body([[-2.6,.05,.05,.05,-.85,2.65*o],[-2,.32,.3,.38,-.8,2.65*o],[.4,.32,.3,.38,-.76,2.65*o],[1.6,.05,.05,.05,-.55,2.65*o]],9410975,12),i.wheel(2.65*o,-1.05,-1.3,.36,.22),i.body([[1.35,.72,.72,.72,1.35,1.62*o],[1.7,.82,.82,.82,1.35,1.62*o],[3.4,.82,.82,.82,1.38,1.62*o],[4.5,.68,.68,.68,1.44,1.62*o]],s,22),i.body([[1.45,.7,.7,.7,1.35,1.62*o],[2,.24,.24,.24,1.35,1.62*o],[1.6,.02,.02,.02,1.35,1.62*o]],1382427,20),i.body([[4.4,.52,.52,.52,1.44,1.62*o],[5.2,.4,.4,.4,1.47,1.62*o],[5,.05,.05,.05,1.47,1.62*o]],3815994,16),i.wing([[.4*o,.6,2,2.4,.12],[1.2*o,1,2,2.2,.12]],[0,1,0],6845306,2),i.wing([[0,.26,5.75,2.05,.1],[2.9*o,.26,5.9,1.9,.1]],[0,1,0],(l,c,h)=>h<0?9410975:6845306,3),i.wing([[2.95*o,-.55,5.9,1.9,.09],[2.95*o,.4,5.65,2.2,.09],[2.95*o,2,6.25,1.45,.08]],[1,0,0],l=>l>.85?14201402:6845306,3)}return{}}function zM(i){i.body([[-19,.03,.03,.03,0],[-17.8,.2,.22,.12,.02],[-15.5,.48,.52,.32,.05],[-13,.68,.78,.5,.05],[-10,.78,.86,.64,.03],[-4,.82,.8,.7,0],[5,.82,.74,.7,0],[10,.6,.52,.5,0],[13.7,.05,.05,.05,0]],(s,a)=>a>0?1908774:1382172,22);for(const s of[-1,1]){i.wing([[.05*s,-.02,-18.8,25,.004],[.55*s,-.02,-17.2,23.2,.008],[1.15*s,-.02,-14.2,20.2,.012],[1.6*s,-.02,-9.5,15.5,.014],[1.85*s,-.02,-3.5,10,.02]],[0,1,0],(r,o,l)=>l>0?1908774:1382172,3),i.wing([[1.3*s,0,-2.6,13.6,.035],[6.6*s,-.04,6.4,4.8,.035],[8.2*s,-.1,9.3,1.9,.03],[8.5*s,-.12,10.1,1,.03]],[0,1,0],(r,o,l)=>l>0&&o>.72&&o<.76&&r<.5?10692138:l>0?1908774:1382172,4);const a=4.65*s;i.body([[-2.3,.78,.78,.78,0,a],[-1.2,.9,.9,.9,0,a],[2,.98,.98,.98,0,a],[8.5,.98,.98,.98,0,a],[11.2,.88,.88,.88,0,a],[12.3,.74,.74,.74,0,a]],(r,o)=>o>0?1908774:1382172,24),i.rod([a,0,-4.35],[a,0,-1.9],.02,2303532,.56,20),i.body([[-2.25,.77,.77,.77,0,a],[-1.4,.55,.55,.55,0,a]],723982,20),i.body([[12.2,.72,.72,.72,0,a],[11.4,.02,.02,.02,0,a]],4012084,18),i.wing([[a,.8,6,4.6,.06],[a-.72*s,3.4,8.3,2.2,.05]],[.96,.26*s,0],(r,o)=>r>.55&&r<.6&&o<.9?10692138:1908774,5),i.quad([.12*s,.86,-13.6],[.44*s,.7,-13.2],[.42*s,.9,-12.4],[.1*s,1,-12.6],3360858),i.quad([.56*s,.66,-13],[.66*s,.42,-12.9],[.68*s,.6,-11.9],[.56*s,.82,-11.9],3360858)}return i.body([[-14.2,.02,.02,.02,.5],[-13.2,.34,.3,.1,.55],[-12,.4,.4,.1,.55],[-9,.3,.32,.1,.6],[-4,.06,.06,.06,.74]],1908774,16),{burners:[[4.65,0,12.2,.66,11],[-4.65,0,12.2,.66,11]]}}function BM(i){i.body([[-33,.04,.04,.04,-.75],[-31.6,.3,.26,.26,-.68],[-29,.7,.66,.62,-.5],[-26.5,1.02,1.05,.95,-.28],[-23.5,1.28,1.34,1.3,-.1],[-20,1.42,1.5,1.5,0],[10,1.42,1.5,1.5,0],[17,1.25,1.3,1.2,.1],[23,.75,.8,.7,.35],[28.6,.06,.08,.08,.6]],15987695,30);for(const s of[-1,1]){i.quad([.04*s,.62,-26.9],[.62*s,.42,-26.7],[.66*s,.86,-25.3],[.04*s,1.08,-25.4],1845043),i.quad([.66*s,.4,-26.6],[.98*s,.05,-26.1],[1.02*s,.4,-25],[.7*s,.82,-25.2],1845043);for(let r=-19.5;r<14;r+=.95)i.quad([1.425*s,.36,r],[1.425*s,.36,r+.24],[1.4*s,.62,r+.24],[1.4*s,.62,r],1845043);i.wing([[1.1*s,-1,-15.2,29.5,.022],[2.2*s,-1,-10.6,25.2,.024],[3.6*s,-.98,-6.6,21.4,.026],[6.2*s,-.94,-1.2,16,.028],[9.4*s,-.9,5.3,9.4,.03],[11.6*s,-.86,9.8,4.7,.03],[12.6*s,-.84,12.6,1.8,.03],[12.8*s,-.84,13.7,.7,.03]],[0,1,0],(r,o,l)=>l<0?13094097:o>.88?14343388:15987695,3);const a=5.4*s;i.body([[4.6,1.35,.5,.75,-1.65,a],[5.2,1.42,.6,.85,-1.65,a],[14,1.42,.65,.8,-1.6,a],[16.4,1.3,.55,.6,-1.5,a]],13094097,20,7),i.quad([a-1.25,-1.2,4.58],[a+1.25,-1.2,4.58],[a+1.25,-2.3,4.58],[a-1.25,-2.3,4.58],1316634);for(const r of[-.65,.65])i.body([[16.2,.55,.55,.55,-1.5,a+r],[17.3,.46,.46,.46,-1.45,a+r],[16.4,.02,.02,.02,-1.45,a+r]],5722443,14)}return i.wing([[0,1.1,11.5,13.2,.03],[0,3.6,16.6,8.6,.035],[0,7.2,20.9,4.6,.035],[0,8.6,23.2,2.4,.035]],[1,0,0],(s,a)=>a>.72||s<.2?15987695:gm[6-Math.min(6,Math.floor((s-.2)/.8*7))],7),{burners:[[4.75,-1.45,17.1,.4,4.5],[6.05,-1.45,17.1,.4,4.5],[-4.75,-1.45,17.1,.4,4.5],[-6.05,-1.45,17.1,.4,4.5]]}}function HM(i){for(const o of[-1,1]){for(let l=0;l<60;l++){const c=l/60,h=(l+1)/60,u=Wl(-5.2,4.8,c),f=Wl(-5.2,4.8,h),d=l%5===4?9418461:16513002,g=(v,m,p)=>[(.05+.18*v+(3.95-.18)*v*m)*o,.05*v+.75*v*m,p];for(const[v,m,p]of[[0,.1,d],[.1,.12,14250618],[.12,1,d]])i.quad(g(c,v,u),g(h,v,f),g(h,m,f),g(c,m,u),p);i.quad([(.05+.18*c)*o,.05*c,u],[(.05+.18*h)*o,.05*h,f],[.02*o,-1.25*h,f],[.02*o,-1.25*c,u],l%5===4?9418461:15657174)}i.tri([.12*o,.03,-5.2+1.4],[.3*o,.12,2.6],[2.3*o,.62,2.9],15657174)}return{}}const Al=(i,t,e)=>{const n=(s,a)=>{const r=Math.sin(s*127.1+a*311.7)*43758.5453;return r-Math.floor(r)};return n(Math.floor(i/e),Math.floor(t/e))*.62+n(Math.floor((i+9)/(e*.5)),Math.floor((t+5)/(e*.5)))*.38};function GM(i){const r=l=>(c,h)=>h<-.25?10462892:Al(c*3,l,2.6)>.5?9081496:8160652,o=[-9.9,-9.2,-8,-6.6,-5,-3,0,4,6.5,7.6];i.body([[-9.9,.03,.03,.03,-.1],[-9.2,.29,.22,.2,-.08],[-8,.58,.42,.36,-.04],[-6.6,.82,.56,.5,0],[-5,1,.66,.6,.02],[-3,1.25,.72,.62,.05],[0,1.5,.72,.62,.05],[4,1.45,.58,.55,.05],[6.5,1.25,.4,.42,.03],[7.6,.95,.24,.28,.02]],(l,c,h)=>l===0?6252398:r(o[l])(h,c),20,1.55),i.body([[-7.3,.04,.03,.04,.4],[-6.7,.36,.38,.2,.42],[-5.8,.46,.62,.2,.44],[-4.8,.46,.6,.2,.46],[-3.7,.34,.36,.2,.55],[-2.6,.08,.1,.1,.72]],4864796,18);for(const l of[-1,1]){i.body([[-3.6,.5,.42,.6,-.12,1.5*l],[-2,.62,.5,.66,-.1,1.55*l],[1.5,.66,.5,.62,-.06,1.45*l],[5,.6,.42,.5,0,1.15*l],[6.6,.55,.36,.4,.02,.85*l]],(h,u)=>u<-.4?10462892:h%2?9081496:8160652,18,5),i.quad([1.02*l,.3,-4.1],[2*l,.3,-3.62],[1.95*l,-.7,-3.3],[1.02*l,-.7,-3.62],1119255),i.quad([1.02*l,.3,-4.1],[2*l,.3,-3.62],[2*l,.32,-3],[1.02*l,.32,-3],9081496),i.quad([2*l,.3,-3.62],[1.95*l,-.7,-3.3],[2*l,-.7,-2.6],[2.05*l,.3,-2.6],8160652),i.wing([[.3*l,-.06,-8.9,6.4,.012],[.95*l,.05,-6.6,5.4,.014],[1.25*l,.14,-4.4,4.4,.016]],[0,1,0],(h,u,f)=>f>0?8160652:10462892,2);const c=(h,u,f)=>u<.05?6252398:f<0?10462892:u>.84?8160652:Al(h*5*l+3,u*5,1.7)>.52?9081496:8160652;i.wing([[1.7*l,.2,-2.6,8.3,.04],[6.3*l,.02,1.75,2.45,.035],[6.78*l,0,2.6,1,.03]],[0,1,0],c,7),i.wing([[1.55*l,.42,1.7,4.3,.045],[2.75*l,2.75,3.25,2.35,.04],[2.95*l,3.1,3.85,1.35,.035]],[.89,-.46*l,0],(h,u)=>u<.05||h>.95?6252398:u>.72?8160652:Al(h*3,u*4+2,1.4)>.5?9081496:8160652,5),i.wing([[1.3*l,.06,4.7,3.7,.035],[3.5*l,.02,6.35,2.75,.03],[4.42*l,0,7.45,.8,.03]],[0,1,0],c,4),i.body([[6.4,.54,.36,.4,.02,.68*l],[7.4,.5,.33,.33,.02,.62*l],[8.2,.44,.14,.14,.02,.6*l]],h=>h?5525579:7170662,16,9),i.quad([.2*l,.14,8.19],[1*l,.14,8.19],[1*l,-.1,8.19],[.2*l,-.1,8.19],1380623)}return{burners:[[.6,.02,8.1,.26,5.5],[-.6,.02,8.1,.26,5.5]]}}function VM(i){const a=(r,o)=>r===1||r===4?9410460:o<-.3?8094601:7305085;i.body([[-8.3,.03,.03,.03,-.16],[-7.6,.3,.25,.24,-.13],[-7.4,.38,.32,.29,-.12],[-6.5,.6,.48,.44,-.06],[-5.2,.8,.62,.62,0],[-4.95,.84,.64,.64,0],[-3.4,1,.84,.78,.02],[-1,1.25,.98,.9,.02],[2.4,1.25,.86,.9,0],[4.8,.95,.66,.72,0],[5.9,.64,.6,.6,0]],a,20,1.75),i.body([[-6.5,.04,.03,.04,.38],[-5.9,.36,.38,.2,.42],[-5,.46,.6,.2,.46],[-4.1,.46,.58,.2,.5],[-3.2,.34,.36,.2,.62]],3813922,18);for(const r of[-1,1]){i.body([[-3.5,.42,.5,.5,-.1,1.2*r],[-1.8,.56,.56,.62,-.1,1.25*r],[1.5,.6,.52,.66,-.12,1.2*r],[4.4,.42,.36,.45,-.05,1.05*r]],(l,c)=>c<-.3?8094601:7305085,18,4),i.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[.84*r,-.58,-3.6],1119255),i.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.68*r,.4,-2.6],[.9*r,.44,-2.6],7305085),i.quad([1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[1.72*r,-.6,-2.4],[1.75*r,.32,-2.4],7305085),r<0&&i.body([[-3.2,.03,.03,.03,.5,-1.15],[-2.5,.16,.17,.1,.5,-1.15],[-1.2,.18,.16,.1,.48,-1.15],[.4,.03,.03,.03,.45,-1.15]],7305085,12);const o=(l,c,h)=>c<.05?6054761:c>.8&&c<.86?9410460:h<0?8094601:7305085;i.wing([[1.2*r,.24,-2.1,6.3,.045],[5.25*r,.08,1,1.8,.04],[5.33*r,.08,1.2,1.5,.03]],[0,1,0],o,6),i.wing([[1.25*r,.42,2.2,3,.05],[2.25*r,2.45,3.7,1.55,.045]],[.9,-.43*r,0],(l,c)=>c<.05||l>.94?6054761:c>.7&&c<.78?9410460:7305085,4),i.wing([[1*r,.02,4.2,2.8,.04],[3.35*r,0,6,1.45,.035]],[0,1,0],o,4),i.body([[2.5,.3,.2,.3,0,1*r],[5.4,.24,.14,.2,0,.95*r],[6.9,.05,.04,.05,0,.92*r]],7305085,12,3)}return i.body([[5.85,.62,.6,.6,0],[6.5,.56,.56,.56,0],[7.2,.46,.46,.46,0]],r=>r?5722700:6973024,20),i.body([[7.19,.45,.45,.45,0],[6.3,.02,.02,.02,0]],1380623,18),{burners:[[0,0,7,.42,6.5]]}}function WM(i){const a=(o,l)=>{const c=Al(o,l,1.5);return c>.62?5003362:c>.4?7635596:11122365},r=[-10.6,-9.8,-8.4,-6.6,-4.4,-1,3,6.5,9.6];i.body([[-10.6,.03,.03,.03,-.16],[-9.8,.3,.24,.24,-.12],[-8.4,.62,.48,.44,-.05],[-6.6,.84,.66,.58,.02],[-4.4,1,.82,.55,.08],[-1,1.15,.72,.4,.1],[3,1,.5,.32,.1],[6.5,.6,.32,.28,.08],[9.6,.12,.1,.1,.05]],(o,l,c)=>o===0?14146782:l<-.35?12174795:l>.4?5003362:a(c*2,r[o]),20,1.9),i.body([[-7.9,.04,.03,.04,.42],[-7.3,.34,.36,.2,.46],[-6.4,.44,.58,.2,.5],[-5.4,.42,.54,.2,.58],[-4.3,.26,.3,.2,.7]],3878684,18),i.wheel(.18,.72,-8.05,.07,.12);for(const o of[-1,1]){const l=(h,u,f)=>f<0?12174795:u<.04?14146782:a(h*5*o+20,u*8),c=(h,u,f)=>u<.05||h>.97?14146782:f<0?12174795:a(h*5*o+7,u*6+3);i.wing([[.7*o,.12,-6.9,13.2,.02],[1.45*o,.12,-5.3,12.4,.026],[2.4*o,.1,-3.1,10.6,.034],[2.9*o,.09,-2.3,9.2,.04]],[0,1,0],l,3),i.wing([[2.8*o,.09,-2.4,8.7,.042],[6.55*o,0,2.75,2.8,.036],[7.05*o,0,3.8,1.2,.03]],[0,1,0],c,6),i.body([[-3.4,.5,.42,.62,-.42,1.75*o],[-1.5,.62,.52,.7,-.4,1.75*o],[3,.66,.56,.68,-.3,1.72*o],[6,.62,.56,.6,-.14,1.7*o],[7.5,.56,.54,.54,-.06,1.68*o]],(h,u)=>u<0?12174795:7635596,18,3.4),i.quad([1.28*o,.02,-4.1],[2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[1.28*o,-1.02,-3.55],1119255),i.quad([2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[2.3*o,-1.05,-2.5],[2.33*o,.02,-2.5],11122365),i.quad([1.28*o,.02,-4.1],[1.28*o,-1.02,-3.55],[1.2*o,-1.05,-2.5],[1.2*o,.02,-2.5],11122365),i.body([[7.45,.55,.53,.53,-.06,1.68*o],[8.1,.5,.5,.5,-.04,1.67*o],[8.8,.4,.4,.4,-.02,1.66*o]],h=>h?6116942:8222059,18),i.body([[8.79,.39,.39,.39,-.02,1.66*o],[8,.02,.02,.02,-.02,1.66*o]],1380623,16),i.wing([[2.5*o,.25,4.3,2.9,.05],[3.45*o,2.3,6,1.45,.045]],[.9,-.42*o,0],(h,u)=>u<.06||h>.95?14146782:a(h*3+30,u*4),4),i.wing([[2.4*o,.05,5.7,3.4,.035],[5*o,0,8.1,1.35,.03]],[0,1,0],c,4)}return{burners:[[1.66,-.02,8.6,.38,6],[-1.66,-.02,8.6,.38,6]]}}function qM(i){i.body([[-12.3,.02,.02,.02,-.12],[-10.6,.42,.2,.17,-.1],[-8.6,.88,.42,.32,-.05],[-6.9,1.28,.72,.42,0],[-5.4,1.62,.98,.5,.02],[-3.4,2.1,1.05,.55,.05],[-1,2.75,.98,.55,.05],[1.5,3.1,.82,.5,.05],[4.5,3.05,.62,.42,.05],[7,2.3,.42,.32,.05],[9,.25,.08,.08,.05]],(s,a)=>a>0?2303791:1316379,28,1.12),i.quad([-.06,1.015,-5],[.06,1.015,-5],[.05,1.09,-2.4],[-.05,1.09,-2.4],1316379);for(const s of[-1,1]){i.quad([.4*s,.5,-7.35],[.72*s,.33,-7.15],[.76*s,.4,-6.45],[.42*s,.66,-6.5],4150630),i.wing([[2.3*s,.09,-.4,8,.026],[6*s,.05,2.5,3.7,.026],[6.1*s,.05,2.9,3,.022]],[0,1,0],(r,o,l)=>l>0?2303791:1316379,5);{const o=[[3.5*s,.215,1.9],[5.5*s,.16,3.4],[5.45*s,.145,5.3],[3.5*s,.16999999999999998,6.3]],l=.035;o.forEach((c,h)=>{const u=o[(h+1)%4],f=u[0]-c[0],d=u[2]-c[2],g=Math.hypot(f,d),v=-d/g*l,m=f/g*l;i.quad([c[0]-v,c[1],c[2]-m],[u[0]-v,u[1],u[2]-m],[u[0]+v,u[1],u[2]+m],[c[0]+v,c[1],c[2]+m],5857645)})}const a=2.15*s;i.body([[-.9,.98,.4,.86,-.32,a],[2,.98,.42,.88,-.3,a],[6,.86,.4,.66,-.2,a],[8.2,.62,.34,.4,-.02,a]],(r,o)=>o>.3?2303791:1316379,20,7),i.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a-.8*s,-1.18,-.92],395018),i.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+1*s,.1,-.8],[a-.98*s,.1,-.8],2303791),i.quad([a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a+.98*s,-1.18,-.5],[a+1.02*s,.05,-.5],1316379),i.quad([a-.98*s,.05,-2],[a-.8*s,-1.18,-.92],[a-.98*s,-1.18,-.5],[a-.98*s,.05,-.5],1316379),i.body([[-.2,.05,.05,.05,.62,a],[1,.6,.42,.4,.62,a],[2.6,.82,.66,.5,.58,a],[5,.84,.66,.5,.5,a],[7.4,.68,.48,.4,.36,a],[8.6,.5,.36,.34,.26,a]],(r,o)=>o>-.2?2303791:1316379,22),i.wing([[a+.05*s,1,3.5,4.2,.05],[a-.12*s,2.95,5.9,1.75,.045]],[.995,.09*s,0],(r,o)=>o>.74?1316379:2303791,4),i.body([[8.55,.52,.36,.42,.18,a],[8,.02,.02,.02,.18,a]],3814189,18,3)}return{burners:[[2.15,.14,8.4,.42,13],[-2.15,.14,8.4,.42,13]]}}const $M={stunt:vm,cessna:IM,spitfire:i=>DM(i),hornet:UM,jumbo:i=>NM(i),triplane:i=>FM(i),warthog:i=>OM(i),blackbird:i=>zM(i),concorde:i=>BM(i),raptor:i=>GM(i),lightning:i=>VM(i),felon:i=>WM(i),darkstar:i=>qM(i),paper:i=>HM(i)},ad=new Map;function rd(i,t){const e=`${i} ${t}`;let n=ad.get(e);if(!n){const s=new LM,a=($M[i]??vm)(s,sd[t]??sd[0]);ad.set(e,n={props:[],burners:[],...a,g:s.mesh()})}return n}class ir extends fn{constructor(t,e=0,n=0){super(),this.paint=e,this.mesh=new Zt(rd("stunt",e).g,new We({glslVersion:ze,vertexShader:PM,fragmentShader:kM,side:Ne,transparent:n>0,...n>0?cs:{},depthWrite:n===0,uniforms:{...Ut,uGhost:{value:n}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:2,this.blur=new oo({color:5857900,transparent:!0,opacity:n?.06:.16,...cs,depthWrite:!1,side:Ne});for(const s of[15738904,1634400,15790320,16053492,16053492]){const a=new Zt(ir.bulb,new oo({color:s}));a.frustumCulled=!1,this.lamps.add(a)}this.lamps.visible=!1,n&&this.lamps.scale.setScalar(0),this.add(this.mesh,this.spin,this.fire,this.lamps),this.become(t)}craft="";mesh;spin=new fn;fire=new fn;burn=0;static disc=new r0(1,40);static flame=new l0(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);static bulb=new h0(1,10,8);lamps=new fn;lampR=.05;blur;hot=[16742954,16763024,10470655].map((t,e)=>new oo({color:t,transparent:!0,opacity:[.3,.5,.75][e],...cs,blendDst:Up,depthWrite:!1,side:Ne}));become(t){if(t=Hs(t).id,t===this.craft)return;this.craft=t;const e=rd(t,this.paint);this.mesh.geometry=e.g,this.spin.clear(),this.fire.clear();{const n=e.g.getAttribute("position"),s=[0,0,0],a=[0,0,0],r=[0,0,0],o=(l,c)=>{l[0]=n.getX(c),l[1]=n.getY(c),l[2]=n.getZ(c)};for(let l=0;l<n.count;l++)n.getX(l)<s[0]&&o(s,l),n.getX(l)>a[0]&&o(a,l),n.getZ(l)>r[2]&&o(r,l);[s,a,r,s,a].forEach((l,c)=>this.lamps.children[c]?.position.set(l[0],l[1],l[2])),this.lampR=Math.max(.06,(a[0]-s[0])*.0065)}for(const[n,s,a,r]of e.props){const o=new Zt(ir.disc,this.blur);o.position.set(n,s,a),o.scale.setScalar(r),o.renderOrder=7,o.frustumCulled=!1,this.spin.add(o)}for(const[n,s,a,r,o]of e.burners)[1,.72,.45].forEach((l,c)=>{const h=new Zt(ir.flame,this.hot[c]);h.position.set(n,s,a),h.scale.set(r*l,r*l,o*l),h.userData.l=o*l,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}lights(t,e){if(this.lamps.visible=t>.02,!this.lamps.visible)return;const n=e%1.3,s=n<.05||n>.16&&n<.21;this.lamps.children.forEach((a,r)=>{a.scale.setScalar(this.lampR*t*(r>2?s?1.7:0:1)+1e-5)})}engine(t,e,n){this.burn+=(t-this.burn)*(1-Math.exp(-e*5)),this.fire.visible=this.burn>.02,this.fire.visible&&this.fire.children.forEach((s,a)=>{s.scale.z=s.userData.l*this.burn*(1+.08*Math.sin(n*61+a*2))})}}const XM=Gt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ar=`
uniform sampler2D uDepth; uniform mat4 uUnview; uniform vec4 uLens;
vec3 rayOf(vec2 uv) { return mat3(uUnview) * vec3((uv * 2.0 - 1.0) * uLens.xy, -1.0); }
float depthOf(vec2 uv) { float z = texelFetch(uDepth, ivec2(uv * vec2(textureSize(uDepth, 0))), 0).r; return z >= 0.9999999 ? 1e6 : uLens.z * uLens.w / (uLens.w - z * (uLens.w - uLens.z)); }
`,xm=`
float before(vec2 at, float d) { if (d > 9e5) return 1.0; vec2 m = exp2(at * 20.0) - 1.0; float w = max(m.y, m.x * 0.12 + 15.0); return smoothstep(m.x - 1.7 * w, m.x + 1.5 * w, d); }
`,oc=xm+`
uniform sampler2D uSkyKept, uSkyFar; uniform vec3 uSkyIs;
vec3 veil(vec3 c, vec3 p) { if (uSkyIs.z < 0.5) return c; vec2 uv = gl_FragCoord.xy * uSkyIs.xy; vec4 h = texture(uSkyKept, uv); float t = pow(max(h.a, 1e-4), before(texture(uSkyFar, uv).rg, length(p))); return c * t + h.rgb * (1.0 - t) / max(1.0 - h.a, 1e-3); }
`,YM=Gt+ln+Ar+`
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
}`,jM=Gt+Ar+`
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
}`,KM=Gt+ln+Ar+`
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
}`,ZM=Gt+Ar+`
in vec2 vUv; out vec4 o; uniform sampler2D uFrom;
void main() {
  ivec2 n = textureSize(uFrom, 0), at = ivec2(gl_FragCoord.xy); float d = min(depthOf(vUv), 9000.0), w = 0.0; vec4 s = vec4(0.0);
  // a four by four box twice over: the pattern the rays were started in still cancels to nothing, and one ray's luck is a soft blot, not a square
  for (int j = -3; j < 4; j++) for (int i = -3; i < 4; i++) { ivec2 q = clamp(at + ivec2(i, j), ivec2(0), n - 1); float e = min(depthOf((vec2(q) + 0.5) / vec2(n)), 9000.0), k = float((4 - abs(i)) * (4 - abs(j))) * (exp(-4.0 * abs(log(e / d))) + 1e-4); s += k * texelFetch(uFrom, q, 0); w += k; }
  o = s / w;
}`,ym=xm+`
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
}`,Xa=i=>({mx:Je(i.lon),my:Ye(i.lat),alt:i.alt,k:Tr(i.lat)});class JM{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=Je(t.lon),this.my=Ye(t.lat),this.alt=t.alt,this.k=Tr(t.lat)}see(t){return[Gn(Je(t.lon)-this.mx)*this.k,t.alt-this.alt,(Ye(t.lat)-this.my)*this.k]}place(t,e){const n=this.k/e.k;t.position.set(Gn(e.mx-this.mx)*this.k,e.alt-this.alt,(e.my-this.my)*this.k),t.scale.set(n,1,n)}}const Mn=[{name:"Rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"Sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"Sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"Smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"Candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"Wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"Forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]},{name:"Red",bands:[12785180,14492198,15740976,16071736,15740976,14492198,12785180]},{name:"Orange",bands:[14244864,15757320,16745490,16748576,16745490,15757320,14244864]},{name:"Yellow",bands:[14723072,15908362,16765466,16768060,16765466,15908362,14723072]},{name:"Green",bands:[1542716,2139722,2932826,3985e3,2932826,2139722,1542716]},{name:"Blue",bands:[677304,944854,1736944,3182842,1736944,944854,677304]},{name:"Violet",bands:[5909160,7354566,9063648,10117356,9063648,7354566,5909160]},{name:"Pink",bands:[13904512,15484054,16409260,16742584,16409260,15484054,13904512]},{name:"White",bands:[14212324,15527924,16777215,16777215,16777215,15527924,14212324]},{name:"Ember",bands:[3803652,11017734,16734730,16760896,16734730,11017734,3803652],does:1},{name:"Neon",bands:[16716947,3149884,3149884,58879,3149884,3149884,16716947],does:2},{name:"Aurora",bands:[736604,1212522,3135114,10354608,4638920,5921488,8007582],does:3},{name:"Finish flag",bands:[16777215,16777215,16777215,16777215,16777215,16777215,16777215],does:4},{name:"Gold dust",bands:[9067018,13142552,15250480,16767072,15250480,13142552,9067018],does:5},{name:"Shock wave",bands:[10474751,13166847,15792895,16777215,15792895,13166847,10474751],does:6}],_u=3.2,od=48,ld=96,w0=i=>Math.max(_u,i*.5),QM=Gt+ei+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uHalf;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,t_=Gt+ln+oc+`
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
}`,cd=i=>(Mn[i]??Mn[0]).bands.map(t=>{const e=new pe(t);return new B(e.r,e.g,e.b)});class Do{constructor(t=0,e=_u){this.dye=t,this.mat=new We({glslVersion:ze,vertexShader:QM,fragmentShader:t_,transparent:!0,...cs,depthWrite:!1,side:Ne,uniforms:{...Ut,uLeast:{value:.004},uPixel:{value:.001},uHalf:{value:e},uNear:{value:new Ht(4,26)},uDone:{value:-1},uGlow:{value:0},uDoes:{value:0},uBands:{value:[]}}}),this.solid=this.mat.clone(),this.solid.uniforms={...this.mat.uniforms,uLeast:{value:.88}},this.solid.colorWrite=!1,this.solid.depthWrite=!0,this.solid.polygonOffset=!1,this.mat.uniforms.uDoes.value=Mn[t]?.does??0,this.mat.uniforms.uBands.value=cd(t),this.mats.set(t,this.mat)}group=new fn;mat;solid;lengths=[];mats=new Map;static of(t,e,n=_u){const s=new Do(e,n),a=[],r=3;for(let l=0;l<t.n-1;l++)for(let c=0;c<r;c++)a.push(c?Cn(t,(l+c/r)/t.hz):ti(t,l));a.push(ti(t,t.n-1));const o=t.ink??[{from:0,dye:e}];return o.forEach((l,c)=>{const h=Math.min(a.length-1,(o[c+1]?.from??1/0)*r);if(l.dye!==ks)for(let u=l.from*r;u<h;u+=od)s.length(a.slice(u,Math.min(u+od,h)+1),u/r/t.hz,1/r/t.hz,l.dye)}),s}set half(t){this.mat.uniforms.uHalf.value=t}ink(t){let e=this.mats.get(t);return e||(e=this.mat.clone(),e.uniforms={...this.mat.uniforms,uDoes:{value:Mn[t]?.does??0},uBands:{value:cd(t)}},this.mats.set(t,e)),e}paint(t){if(t===this.dye)return;this.dye=t;const e=this.open;e&&(e.l.mesh.geometry.setDrawRange(0,(e.n-1)*6),this.open=null),this.joined=t!==ks&&!!this.last&&!!e}joined=!1;under(t){const e=new Zt(t.geometry,this.solid);e.renderOrder=4.5,e.frustumCulled=t.frustumCulled,t.add(e)}length(t,e,n,s){const a=Xa(t[0].at),r=[],o=[],l=[],c=[],h=new ge;t.forEach((f,d)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*a.k,v=(Xa(f.at).my-a.my)*a.k,m=f.at.alt-a.alt,p=kn(f.q);for(const w of[-1,1])r.push(g,m,v),o.push(...p),l.push(w,e+d*n);if(d){const w=d*2;c.push(w-2,w-1,w,w,w-1,w+1)}}),h.setAttribute("position",new ae(r,3)),h.setAttribute("wing",new ae(o,3)),h.setAttribute("at",new ae(l,2)),h.setIndex(c),h.computeBoundingSphere(),h.boundingSphere.radius+=200;const u={mesh:new Zt(h,this.ink(s)),anchor:a};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.under(u.mesh),this.lengths.push(u),u}push(t,e){if(this.dye===ks){this.t+=1/e,this.last=null;return}this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),this.lay(t,this.t+1/e)}follow(t,e){if(this.dye===ks){this.t+=e,this.since=0,this.last=null;return}this.since+=e,this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),!this.open||this.since>=.1?this.lay(t,this.t+(this.open?this.since:0)):this.end(t,this.t+this.since)}open=null;t=0;since=0;last=null;lay(t,e){if(this.open&&this.open.n>=ld){const{l:n,n:s}=this.open;n.mesh.geometry.setDrawRange(0,(s-1)*6),this.open=null,this.last&&this.lay(this.last,this.t)}if(!this.open){const n=new ge,s=(ld+1)*2,a=[],r=c=>new ee(new Float32Array(s*c),c).setUsage(cr);for(let c=2;c<s;c+=2)a.push(c-2,c-1,c,c,c-1,c+1);n.setAttribute("position",r(3)),n.setAttribute("wing",r(3)),n.setAttribute("at",r(2)),n.setIndex(a);const o=new Zt(n,this.ink(this.dye));o.renderOrder=5,o.frustumCulled=!1,this.group.add(o),this.under(o);const l={mesh:o,anchor:Xa(t.at)};this.lengths.push(l),this.open={l,first:{...t.at},n:0}}this.open.n++,this.put(this.open.n-1,t,e),this.end(t,e),this.t=e,this.since=0,this.last={at:{...t.at},q:[...t.q]}}end(t,e){const n=this.open;this.put(n.n,t,e),n.l.mesh.geometry.setDrawRange(0,n.n*6)}put(t,e,n){const{l:s,first:a}=this.open,r=s.anchor,o=s.mesh.geometry,l=kn(e.q),c=Oe(e.q),h=this.behind?ce(e.at,-c[0]*this.behind,-c[1]*this.behind,-c[2]*this.behind):e.at,u=((h.lon-a.lon+540)%360-180)/360*r.k,f=h.alt-r.alt,d=(Xa(h).my-r.my)*r.k,g=o.getAttribute("position"),v=o.getAttribute("wing"),m=o.getAttribute("at");for(const p of[0,1])g.setXYZ(t*2+p,u,f,d),v.setXYZ(t*2+p,...l),m.setXY(t*2+p,p*2-1,n);for(const p of[g,v,m])p.addUpdateRange(t*2*p.itemSize,2*p.itemSize),p.needsUpdate=!0}clearOf(t){this.mat.uniforms.uNear.value.set(t*.3,t*1.05)}behind=0;get tip(){if(!this.open)return null;const{l:t,n:e}=this.open,n=t.mesh.geometry.getAttribute("position"),s=e*2;return ce({lon:(t.anchor.mx??0)*360-180,lat:wn(t.anchor.my),alt:t.anchor.alt},n.getX(s),n.getY(s),n.getZ(s))}clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.open=null,this.last=null,this.joined=!1,this.t=this.since=0}update(t,e){this.mat.uniforms.uPixel.value=e;for(const n of this.lengths)t.place(n.mesh,n.anchor)}dispose(){this.clear();for(const t of this.mats.values())t.dispose();this.solid.dispose(),this.mats.clear()}}const Ya=8,lc=4,bu=62,e_=38,n_=230,i_=16,s_=15,nh=60,hd=i=>{i.rng=i.rng+1831565813|0;let t=Math.imul(i.rng^i.rng>>>15,1|i.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function a_(i,t,e,n=1,s=0){const a=[];for(let r=0;r<lc;r++)for(let o=0;o<Ya;o++)a.push({row:r,col:o,alive:!0});return{over:i,floor:t,wave:n,saucers:a,x:0,way:1,down:0,bombs:[],next:60,rng:e|0,score:s,state:"on",tick:0}}const Eo=(i,t)=>ce(i.over,(t.col-(Ya-1)/2)*bu+i.x,(lc-1-t.row)*e_-i.down,0),ql=i=>i.saucers.reduce((t,e)=>t+(e.alive?1:0),0);function r_(i){if(i.state!=="on")return;i.tick++;const t=ql(i);if(!t){i.state="cleared";return}const e=(16+8*i.wave)*(1+2.6*(1-t/(Ya*lc))**2);i.x+=i.way*e/nh;let n=0,s=1/0;for(const a of i.saucers)a.alive&&(n=Math.max(n,i.way*((a.col-(Ya-1)/2)*bu+i.x)),s=Math.min(s,Eo(i,a).alt));if(n>n_+(Ya-1)/2*bu&&(i.way=i.way>0?-1:1,i.down+=i_),s<i.floor){i.state="landed";return}if(--i.next<=0){const a=Math.floor(hd(i)*Ya),r=i.saucers.filter(o=>o.alive&&o.col===a).sort((o,l)=>l.row-o.row)[0];if(r){const o=Eo(i,r);i.bombs.push({at:{...o,alt:o.alt-6},v:30,age:0})}i.next=Math.round((40+hd(i)*60)/(1+.25*i.wave))}for(const a of i.bombs)a.v=Math.min(110,a.v+9.81/nh),a.at={...a.at,alt:a.at.alt-a.v/nh},a.age++}function wm(i,t,e=s_){for(const n of i.saucers){if(!n.alive)continue;const s=Pe(Eo(i,n),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<e)return n.alive=!1,i.score+=10*(lc-n.row)*i.wave,n}return null}const o_=Gt+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",l_=Gt+ln+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  stand(vP, n); vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = (1.0 - smoothstep(0.08, 0.16, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35)))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function ud(i,t){const e=new c0(i.map(([a,r])=>new Ht(a,r)),t),n=e.getAttribute("position").count,s=new Float32Array(n*3);for(let a=0;a<n;a++){const r=i[a%i.length][2];s[a*3]=(r>>16&255)/255,s[a*3+1]=(r>>8&255)/255,s[a*3+2]=(r&255)/255}return e.setAttribute("color",new ee(s,3)),e.deleteAttribute("uv"),e}class c_{group=new fn;hulls=this.many(ud([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(ud([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,e){const n=new Os;n.index=t.index;for(const a of["position","normal","color"])n.setAttribute(a,t.getAttribute(a));n.setAttribute("at",new Rn(new Float32Array(e*4),4)),n.instanceCount=0;const s=new Zt(n,new We({glslVersion:ze,vertexShader:o_,fragmentShader:l_,uniforms:{...Ut}}));return s.frustumCulled=!1,s}warm(){return[this.hulls,this.bombs].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Zt(e,t.material)})}update(t,e,n){if(this.group.visible=!!t&&(ql(t)>0||t.bombs.length>0),!t)return;const s=(a,r)=>{const o=a.geometry.getAttribute("at"),l=Math.min(r.length,o.count);for(let c=0;c<l;c++){const h=e.see(r[c].at);o.setXYZW(c,h[0],h[1],h[2],r[c].s)}o.needsUpdate=!0,a.geometry.instanceCount=l};s(this.hulls,t.saucers.filter(a=>a.alive).map(a=>{const r=Eo(t,a);return r.alt+=Math.sin(n*2+a.col*.9+a.row)*1.6,{at:r,s:1}})),s(this.bombs,t.bombs.map(a=>({at:a.at,s:1.3})))}}const ih=640,h_=Gt+ei+`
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
}`,u_=Gt+`in vec2 vC; in float vLong, vHot, vFar; out vec4 o;
void main() { float along = clamp(vC.y, 0.0, vLong), d = length(vec2(vC.x, vC.y - along)), core = (1.0 - smoothstep(0.15, 0.5, d)), glow = max(0.0, 1.0 - d); glow *= glow; float tail = 1.0 - 0.75 * along / max(vLong, 1.0);
  vec3 c = mix(mix(vec3(1.0, 0.82, 0.5), vec3(1.0, 0.36, 0.08), vHot), vec3(1.0, 0.95, 0.8), core * mix(0.5, 0.9, vHot)); o = vec4(c, min(1.0, core + glow * 0.9) * tail * mix(0.6, 1.0, vHot) * smoothstep(3.0, 14.0, vFar) * exp(-vFar / 9000.0)); }`;class f_{mesh;at=new Rn(new Float32Array(ih*4),4);back=new Rn(new Float32Array(ih*3),3);g=new Os;m;constructor(){this.g.setAttribute("position",new ae([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.g.setIndex([0,1,2,0,2,3]);for(const t of[this.at,this.back])t.setUsage(cr);this.g.setAttribute("at",this.at),this.g.setAttribute("back",this.back),this.g.instanceCount=0,this.m=new We({glslVersion:ze,vertexShader:h_,fragmentShader:u_,transparent:!0,...cs,depthWrite:!1,side:Ne,uniforms:{...Ut,uPixel:{value:.002},uWide:{value:1}}}),this.mesh=new Zt(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,s,a){let r=Math.min(ih-1,t.length);const o=t.length-r,l=this.at.array,c=this.back.array;this.m.uniforms.uPixel.value=2/innerHeight,this.m.uniforms.uWide.value=innerWidth/innerHeight;for(let h=0;h<r;h++){const{r:u,hot:f}=t[o+h],d=e.see(u.at),g=Math.min(.016,u.age);l[h*4]=d[0]+u.v[0]*n,l[h*4+1]=d[1]+u.v[1]*n,l[h*4+2]=d[2]+u.v[2]*n,l[h*4+3]=f?1:0;for(let v=0;v<3;v++)c[h*3+v]=-(u.v[v]-s[v])*g-.01}if(a){const h=e.see(a.at),u=.8+Math.random()*2.4;l.set([h[0]+a.f[0]*u,h[1]+a.f[1]*u,h[2]+a.f[2]*u,2],r*4),c.set([-a.f[0]*u,-a.f[1]*u,-a.f[2]*u],r*3),r++}if(this.g.instanceCount=r,this.mesh.visible=r>0,!!r)for(const h of[this.at,this.back])h.clearUpdateRanges(),h.addUpdateRange(0,r*h.itemSize),h.needsUpdate=!0}}const Mm={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},_m=i=>!i.rings.length&&i.ceiling===null&&i.deck===null&&i.line===null,$l={race:5,trace:4},d_=2,bm=64;function p_(i,t){const e=i.length,n=[];let s=0;for(let a=1;a<=Math.min(t,bm);a++){const r=i[e-1]*a/t;for(;s<e-1&&i[s]<r;)s++;n.at(-1)!==s&&n.push(s)}return n}function m_(i){return!i||_m(i)?0:[Math.round(i.ring),i.rings.map((t,e)=>t-(i.rings[e-1]??0)),i.ceiling===null?null:Math.round(i.ceiling),i.deck===null?null:Math.round(i.deck),i.over==="ground"?1:0,i.line===null?null:Math.round(i.line)]}function g_(i,t){if(i===0||i===null||i===void 0)return null;const e=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(i)||!t||!Array.isArray(i[1])||i[1].length>bm)return e();const n=(l,c,h)=>typeof l=="number"&&l>=c&&l<=h?l:e(),s=(l,c,h)=>l===null?null:n(l,c,h);let a=0;const r=i[1].map(l=>(a+=n(l,1,t.n),Number.isInteger(a)&&a<t.n?a:e())),o={ring:n(i[0],4,400),rings:r,ceiling:s(i[2],-500,4e4),deck:s(i[3],-500,4e4),over:i[4]===1?"ground":"sea",line:s(i[5],4,1e3)};return o.ceiling!==null&&o.deck!==null&&o.ceiling-o.deck<5?e():_m(o)?null:o}const fd={race:60,trace:45},v_=250,x_=220,dd=5;class Su{constructor(t,e,n=null){this.flight=t,this.kind=e,this.limits=n??Mm,this.tolerance=this.limits.line??(this.limits.rings.length?v_:fd[e]);const s=t.n,a=ti(t,0).at;this.mx=Je(a.lon),this.my=Ye(a.lat),this.k=Tr(a.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let r=0;r<s;r++)[this.x[r],this.y[r],this.z[r]]=this.here(ti(t,r).at),r&&(this.along[r]=this.along[r-1]+Math.hypot(this.x[r]-this.x[r-1],this.y[r]-this.y[r-1],this.z[r]-this.z[r-1]));this.length=this.along[s-1],this.par=lo(t);for(const r of this.limits.rings){const o=Math.max(0,r-5),l=Math.min(s-1,r+5),c=[this.x[l]-this.x[o],this.y[l]-this.y[o],this.z[l]-this.z[o]],h=Math.hypot(...c)||1;this.rings.push({i:r,along:this.along[r],at:[this.x[r],this.y[r],this.z[r]],way:[c[0]/h,c[1]/h,c[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[Gn(Je(t.lon)-this.mx)*this.k,t.alt,(Ye(t.lat)-this.my)*this.k]}placeAt(t){const e=this.along;let n=0,s=e.length-1;for(;n<s-1;){const r=n+s>>1;e[r]<=t?n=r:s=r}const a=Math.max(0,Math.min(1,(t-e[n])/(e[s]-e[n]||1)));return[this.x[n]+(this.x[s]-this.x[n])*a,this.y[n]+(this.y[s]-this.y[n])*a,this.z[n]+(this.z[s]-this.z[n])*a]}nearest(t,e,n){const[s,a,r]=this.here(t),o=this.along;let l=0,c=o.length-1;for(;l<c-1;){const u=l+c>>1;o[u]<=e?l=u:c=u}let h={along:e,off:1/0};for(let u=l;u<o.length-1&&o[u]<=n;u++){const f=this.x[u],d=this.y[u],g=this.z[u],v=this.x[u+1]-f,m=this.y[u+1]-d,p=this.z[u+1]-g,w=v*v+m*m+p*p,x=o[u+1]-o[u],y=x?Math.max(0,(e-o[u])/x):0,_=x?Math.min(1,(n-o[u])/x):0,S=Math.max(y,Math.min(_,w?((s-f)*v+(a-d)*m+(r-g)*p)/w:0)),E=Math.hypot(f+v*S-s,d+m*S-a,g+p*S-r);E<h.off&&(h={along:o[u]+x*S,off:E})}return h}begins(t,e){const[n,s,a]=this.here(t);if(Math.hypot(n-this.x[0],s-this.y[0],a-this.z[0])>fd[this.kind])return!1;const r=Oe(e),o=Math.min(this.flight.n-1,5),l=[this.x[o]-this.x[0],this.y[o]-this.y[0],this.z[o]-this.z[0]],c=Math.hypot(...l)||1;return(r[0]*l[0]+r[1]*l[1]+r[2]*l[2])/c>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,e){return this.kind==="race"?t.seconds<e.seconds:t.off<e.off}}class y_{constructor(t,e){this.course=t,this.hz=e}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const e=this.course.rings[this.next],n=this.was;if(this.was=t,!e||!n)return;const s=o=>(o[0]-e.at[0])*e.way[0]+(o[1]-e.at[1])*e.way[1]+(o[2]-e.at[2])*e.way[2],a=s(n),r=s(t);if(a<0&&r>=0){const o=a/(a-r),l=Math.hypot(n[0]+(t[0]-n[0])*o-e.at[0],n[1]+(t[1]-n[1])*o-e.at[1],n[2]+(t[2]-n[2])*o-e.at[2]),c=this.course.limits.ring;if(l<=c){this.passed.push(!0),this.next++;return}if(l<c*3+60){this.passed.push(!1),this.next++;return}}this.along>e.along+60&&(this.passed.push(!1),this.next++)}level(t,e){const n=this.course.limits,s=n.over==="ground"?t.alt-e:t.alt;return n.over==="ground"&&!(e>-1/0)?null:n.ceiling!==null&&s>n.ceiling?"ceiling":n.deck!==null&&s<n.deck?"deck":null}step(t,e=0){if(this.done||this.lost)return!1;this.ticks++;const n=this.level(t,e);if(this.over=n?this.over+1:0,this.breach=n,this.left=d_-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=n,!1;this.thread(this.course.here(t));const s=this.course,a=s.nearest(t,this.along,Math.min(s.length,this.along+x_+this.away/this.hz*(s.length/Math.max(1,s.par))));if(this.off=a.off,this.on=a.off<=s.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=dd-this.away/this.hz),this.lost=this.away>dd*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=a.off*(a.along-this.along),this.along=a.along,this.along<s.length-Math.min(8,s.length*.02))return!1;if(this.next<s.rings.length&&this.was){const l=s.rings[this.next],c=this.was;if((c[0]-l.at[0])*l.way[0]+(c[1]-l.at[1])*l.way[1]+(c[2]-l.at[2])*l.way[2]<0)return!1}for(;this.passed.length<s.rings.length;)this.passed.push(!1);const r=this.missed,o=s.kind==="race";return this.done={seconds:this.ticks/this.hz+(o?r*$l.race:0),off:this.sum/Math.max(1,this.along)+(o?0:r*$l.trace),...s.rings.length?{missed:r}:{}},!0}}const w_=Gt+ei+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,M_=Gt+ln+oc+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(veil(air(c, vP), vP)); o.a = vDye.a; }`,__=Gt+ei+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",b_=Gt+ln+oc+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * (1.0 - smoothstep(0.0, 3.0, abs(d - gap - 8.0)));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(veil(air(uDye * 1.25, vP), vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,S_=[1,.72,.1],E_=[.85,.93,1],T_=[.2,.95,.45],Eu=[1,.2,.14],Sm=[.35,.85,1],Em=[1,.62,.1],mn=45,Ua=40,pd=96;class md{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new ge,e=[];for(let n=0;n<mn-1;n++)for(let s=0;s<mn-1;s++){const a=n*mn+s;e.push(a,a+1,a+mn,a+1,a+mn+1,a+mn)}t.setAttribute("position",new ee(new Float32Array(mn*mn*3),3)),t.setAttribute("where",new ee(new Float32Array(mn*mn*2),2)),t.setIndex(e),this.mesh=new Zt(t,new We({glslVersion:ze,vertexShader:__,fragmentShader:b_,transparent:!0,...cs,depthWrite:!1,side:Ne,uniforms:{...Ut,uDye:{value:new B},uNear:{value:0},uOut:{value:0},uReach:{value:mn*Ua/2},uPlane:{value:new B}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e,n,s,a,r){if(this.shown+=((n===null?0:1)-this.shown)*(1-Math.exp(-r*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||n!==null,n!==null){this.wait-=r;const o=this.from?Pe(this.from,e):null;(!o||Math.hypot(o[0],o[2])>Ua*4||s&&this.wait<0)&&this.lay(e,n,s);const l=s?s(e.lon,e.lat)+n:n,c=Math.abs(e.alt-l),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-c/90)-h.uNear.value)*(1-Math.exp(-r*6)),h.uOut.value=a?1:0,h.uDye.value.set(...a?Eu:c<20?Em:Sm),h.uPlane.value.set(...t.see(e)),h.uReach.value=(mn-9)*Ua/2}this.anchor&&t.place(this.mesh,this.anchor),n===null&&this.shown<.02&&(this.from=null)}lay(t,e,n){const s=Ua/111319.49,a=s/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),r=Math.round(t.lon/a),o=Math.round(t.lat/s),l={lon:r*a,lat:o*s,alt:0},c=this.mesh.geometry,h=c.getAttribute("position"),u=c.getAttribute("where"),f=(mn-1)/2,d=Pe(l,{...l,lon:l.lon+a}),g=Pe(l,{...l,lat:l.lat+s});let v=e+(n?Math.max(0,t.alt-e):0);for(let m=0;m<mn;m++)for(let p=0;p<mn;p++){const w=m*mn+p,x=p-f,y=m-f,_=n?n(l.lon+x*a,l.lat+y*s):0;_>-1/0&&(v=_+e),h.setXYZ(w,x*d[0],v,y*g[2]),u.setXY(w,(r+x)%4e3*Ua,(o+y)%4e3*Ua)}h.needsUpdate=u.needsUpdate=!0,this.anchor=Xa(l),this.from={...t},this.wait=1.2}}class A_{group=new fn;rings;ceiling=new md;deck=new md;of=null;places=[];went=[];hoops=0;constructor(){const t=new Os,e=72,n=8,s=[],a=[];for(let r=0;r<=e;r++)for(let o=0;o<=n;o++)s.push(r/e*Math.PI*2,o/n*Math.PI*2,0);for(let r=0;r<e;r++)for(let o=0;o<n;o++){const l=r*(n+1)+o;a.push(l,l+n+1,l+1,l+1,l+n+1,l+n+2)}t.setAttribute("position",new ae(s,3)),t.setIndex(a);for(const r of["at","way","dye"])t.setAttribute(r,new Rn(new Float32Array(pd*4),4));t.instanceCount=0,this.rings=new Zt(t,new We({glslVersion:ze,vertexShader:w_,fragmentShader:M_,transparent:!0,...cs,depthWrite:!0,side:Ne,uniforms:{...Ut,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,e,n,s,a,r,o,l){e!==this.of&&(this.of=e,this.went=[],this.places=e?e.rings.map(p=>ti(e.flight,p.i).at):[]);const c=e?.limits,h=c?.over==="ground"?a:null;this.ceiling.update(t,s,c?.ceiling??null,h,n?.breach==="ceiling",o),this.deck.update(t,s,c?.deck??null,h,n?.breach==="deck",o);const u=this.rings.geometry,f=u.getAttribute("at"),d=u.getAttribute("way"),g=u.getAttribute("dye");let v=0;const m=(p,w,x,y,_,S)=>{v>=pd||S<.01||(f.setXYZW(v,p[0],p[1],p[2],w),d.setXYZW(v,x[0],x[1],x[2],y),g.setXYZW(v,_[0],_[1],_[2],S),v++)};if(e&&c){e.rings.forEach((x,y)=>{const _=t.see(this.places[y]),S=n?n.passed[y]:void 0,E=!n||y===n.next,R=c.ring,b=R*.05;if(S===void 0){const M=y-(n?.next??0);m(_,R,x.way,E&&n?b*(1.45+.35*Math.sin(r*6)):b,E&&n?S_:E_,E?1:Math.max(.3,.85-M*.12))}else{const M=Math.min(1,(this.went[y]=(this.went[y]??0)+o)/.8);M<1&&m(_,S?R*(1+M*.6):R*(1-M*.5),x.way,b*(1.6-M),S?T_:Eu,1-M)}});const p=n?n.off/e.tolerance:0,w=c.line!==null?.35+.6*Math.min(1,p):c.rings.length?0:Math.max(0,Math.min(1,(p-.55)*2.5));if(this.hoops+=(w-this.hoops)*(1-Math.exp(-o*5)),this.hoops>.02){const x=Math.max(45,e.tolerance*1.5),y=Math.ceil((n?.along??0)/x)*x,_=t.see(ti(e.flight,0).at),S=p>1?Eu:p>.7?Em:Sm;for(let E=y;E<y+x*14&&E<e.length;E+=x){const R=e.placeAt(E),b=e.placeAt(Math.min(e.length,E+4)),M=e.placeAt(0),T=[b[0]-R[0],b[1]-R[1],b[2]-R[2]],P=Math.hypot(...T)||1,k=(E-(n?.along??0))/(x*14);m([_[0]+R[0]-M[0],_[1]+R[1]-M[1],_[2]+R[2]-M[2]],e.tolerance,T.map(N=>N/P),.25,S,this.hoops*(1-k)*Math.min(1,(E-(n?.along??0))/20+.1))}}}f.needsUpdate=d.needsUpdate=g.needsUpdate=!0,u.instanceCount=v,this.rings.visible=v>0,this.rings.material.uniforms.uPixel.value=l}}const R_=60;class C_{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=e=>t.querySelector(e)}q;pips="";flash=0;v=new $t;ring(t){this.flash=t?.45:-.45}update(t,e,n,s,a,r,o){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:l}=t,c=l.course,h=c.limits,u=(W,X,J)=>W.classList.toggle(X,J),f=c.here(e.at),d=c.nearest(e.at,l.along,Math.min(c.length,l.along+60)),g=c.placeAt(d.along),v=kn(e.q),m=ms(e.q),p=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],w=(p[0]*v[0]+p[1]*v[1]+p[2]*v[2])/c.tolerance,x=(p[0]*m[0]+p[1]*m[1]+p[2]*m[2])/c.tolerance,y=Math.max(1,Math.hypot(w,x)),_=this.q("#dot"),S=this.q("#scope");_.style.transform=`translate(${w/y*31}px,${-x/y*31}px)`,u(S,"near",l.off>c.tolerance*.7),u(S,"out",l.off>c.tolerance);const E=h.over==="ground"&&n>-1/0?e.at.alt-n:e.at.alt,R=this.q("#tape");if(R.hidden=h.ceiling===null&&h.deck===null,!R.hidden){const W=this.q("#tape .c"),X=this.q("#tape .d"),J=ut=>`${50-Math.max(-1,Math.min(1,ut/R_))*50}%`;W.hidden=h.ceiling===null,X.hidden=h.deck===null,h.ceiling!==null&&(W.style.height=J(h.ceiling-E),u(W,"near",h.ceiling-E<20)),h.deck!==null&&(X.style.height=J(E-h.deck),u(X,"near",E-h.deck<20))}const b=c.rings.map((W,X)=>l.passed[X]===void 0?X===l.next?"n":"":l.passed[X]?"y":"x").join(",");b!==this.pips&&(this.pips=b,this.q("#pips").innerHTML=c.rings.map((W,X)=>`<i class="${b.split(",")[X]}"></i>`).join(""));const M=this.q("#point"),T=c.rings[l.next];let P=!1;if(T){const W=a.see(ti(c.flight,T.i).at),X=this.v.set(W[0],W[1],W[2],1).applyMatrix4(s),J=X.w<=0;let ut=X.x/Math.abs(X.w),ht=X.y/Math.abs(X.w);if(J||Math.abs(ut)>.92||Math.abs(ht)>.88){P=!0,J&&Math.abs(ut)<.3&&Math.abs(ht)<.3&&(ht=-1);const kt=Math.max(Math.abs(ut)/.84,ht>0?ht/.22:-ht/.34,.001);ut/=kt,ht/=kt,M.style.transform=`translate(${(ut+1)/2*innerWidth}px,${(1-ht)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(ut*innerWidth,ht*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...W)/10)*10} m`}}M.hidden=!P;const k=this.q("#warn"),N=Math.max(0,l.left).toFixed(1),H=h.ceiling===null?1/0:h.ceiling-E,F=h.deck===null?1/0:E-h.deck,z=l.breach==="ceiling"?`TOO HIGH · ${N}`:l.breach==="deck"?`TOO LOW · ${N}`:l.breach==="line"?`OFF THE LINE · ${N}`:H<20?`CEILING ${an(Math.max(0,H),5)}`:F<20?`DECK ${an(Math.max(0,F),5)}`:"";k.textContent!==z&&(k.textContent=z),document.body.classList.toggle("warned",!!z),u(k,"out",!!l.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),o);const U=this.q("#edge");u(U,"good",this.flash>0),U.style.opacity=String(l.breach?.65+.35*Math.sin(r*12):Math.min(1,Math.abs(this.flash)*2.5))}}const P_=()=>({far:0,low:0,high:0,upside:0,mach:0,polar:0,pull:0,ribbons:0,medals:0,golds:0,racegold:0,rings:0,kept:0,left:0,read:0,saucers:0,waves:0,felled:0,crashes:0}),k_=new Set(["high","mach","polar","pull","ribbons","medals","golds","racegold"]),Xl=7,es=i=>String(Math.floor(i)),gd=i=>`${Math.floor(i)} s`,Tu=i=>`${(i/fr).toFixed(i<18520?1:0)} nm`,M0=[{dye:8,feat:"far",need:5*fr,how:"Fly 5 nautical miles",so:Tu},{dye:9,feat:"ribbons",need:1,how:"Fly a ribbon to its end"},{dye:10,feat:"kept",need:1,how:"Keep a ribbon of your own"},{dye:11,feat:"high",need:9e3/3.28084,how:"Climb to 9,000 ft",so:i=>`${Math.floor(um(i)).toLocaleString("en")} ft`},{dye:12,feat:"left",need:1,how:"Leave a yell"},{dye:13,feat:"medals",need:1,how:"Win any medal"},{dye:14,feat:"pull",need:9,how:"Pull 9 g, flying for real",so:i=>`${i.toFixed(1)} g`},{dye:1,feat:"ribbons",need:3,how:"Fly three ribbons to their ends",so:es},{dye:2,feat:"far",need:50*fr,how:"Fly 50 nautical miles",so:Tu},{dye:3,feat:"upside",need:20,how:"Fly upside down for 20 seconds in all",so:gd},{dye:4,feat:"read",need:3,how:"Read three messages",so:es},{dye:5,feat:"saucers",need:25,how:"Shoot down 25 saucers",so:es},{dye:6,feat:"low",need:60,how:"Fly within 100 ft of the ground for a minute in all",so:gd},{dye:0,feat:"golds",need:3,how:"Win gold on three ribbons",so:es},{dye:15,feat:"felled",need:10,how:"Bring down ten buildings",so:es},{dye:16,feat:"waves",need:3,how:"See off three waves",so:es},{dye:17,feat:"polar",need:1,how:"Fly inside a polar circle"},{dye:18,feat:"racegold",need:1,how:"Win gold in a race"},{dye:19,feat:"rings",need:25,how:"Go through 25 rings",so:es},{dye:20,feat:"mach",need:1,how:"Fly faster than sound",so:i=>`Mach ${i.toFixed(2)}`}],Yl=[{gear:"wind",name:"Wind back",what:"take back fifteen seconds a tap, as many as you like",feat:"crashes",need:3,how:"Fly into something three times",so:es},{gear:"pen",name:"The pen",what:"stop and start your ribbon, to write in the sky",feat:"far",need:20*fr,how:"Fly 20 nautical miles",so:Tu},{gear:"guns",name:"Guns",what:"each plane has its own",feat:"ribbons",need:2,how:"Fly two ribbons to their ends",so:es},{gear:"raid",name:"Invasions",what:"saucers over any city you like",feat:"felled",need:1,how:"Bring down a building, with guns to defend the rest"}],_0=i=>Yl.find(t=>t.gear===i),dr=(i,t)=>{const e=_0(t);return i[e.feat]>=e.need&&(t!=="raid"||dr(i,"guns"))},sh=[Xl,...M0.map(i=>i.dye)],Tm=i=>M0.find(t=>t.dye===i)??null,b0=(i,t)=>{const e=Tm(t);return t===Xl||!!e&&i[e.feat]>=e.need};function L_(i,t,e=1){if(!(e>0))return[];const n=i[t],s=Yl.filter(a=>dr(i,a.gear));return i[t]=k_.has(t)?Math.max(n,e):n+e,[...M0.filter(a=>a.feat===t&&n<a.need&&i[t]>=a.need).map(a=>a.dye),...Yl.filter(a=>!s.includes(a)&&dr(i,a.gear)).map(a=>a.gear)]}function I_(i){const t=P_();let e=null;try{e=JSON.parse(i)}catch{}if(e&&typeof e=="object")for(const n of Object.keys(t)){const s=e[n];typeof s=="number"&&Number.isFinite(s)&&s>0&&(t[n]=s)}return t}var un=Uint8Array,Jn=Uint16Array,S0=Int32Array,cc=new un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hc=new un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Au=new un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Am=function(i,t){for(var e=new Jn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new S0(e[30]),n=1;n<30;++n)for(var a=e[n];a<e[n+1];++a)s[a]=a-e[n]<<5|n;return{b:e,r:s}},Rm=Am(cc,2),Cm=Rm.b,Ru=Rm.r;Cm[28]=258,Ru[258]=28;var Pm=Am(hc,0),D_=Pm.b,vd=Pm.r,Cu=new Jn(32768);for(var Ce=0;Ce<32768;++Ce){var _s=(Ce&43690)>>1|(Ce&21845)<<1;_s=(_s&52428)>>2|(_s&13107)<<2,_s=(_s&61680)>>4|(_s&3855)<<4,Cu[Ce]=((_s&65280)>>8|(_s&255)<<8)>>1}var Oi=(function(i,t,e){for(var n=i.length,s=0,a=new Jn(t);s<n;++s)i[s]&&++a[i[s]-1];var r=new Jn(t);for(s=1;s<t;++s)r[s]=r[s-1]+a[s-1]<<1;var o;if(e){o=new Jn(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=r[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Cu[u]>>l]=c}else for(o=new Jn(n),s=0;s<n;++s)i[s]&&(o[s]=Cu[r[i[s]-1]++]>>15-i[s]);return o}),zs=new un(288);for(var Ce=0;Ce<144;++Ce)zs[Ce]=8;for(var Ce=144;Ce<256;++Ce)zs[Ce]=9;for(var Ce=256;Ce<280;++Ce)zs[Ce]=7;for(var Ce=280;Ce<288;++Ce)zs[Ce]=8;var To=new un(32);for(var Ce=0;Ce<32;++Ce)To[Ce]=5;var U_=Oi(zs,9,0),N_=Oi(zs,9,1),F_=Oi(To,5,0),O_=Oi(To,5,1),ah=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},vi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},rh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},E0=function(i){return(i+7)/8|0},km=function(i,t,e){return(e==null||e>i.length)&&(e=i.length),new un(i.subarray(t,e))},z_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],jn=function(i,t,e){var n=new Error(t||z_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,jn),!e)throw n;return n},T0=function(i,t,e,n){var s=i.length,a=n?n.length:0,r=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!d)return o?new un(0):e.subarray(0,t.b||0);o&&(e=new un(s*3));var p=function(Xt){var re=e.length;if(Xt>re){var D=new un(Math.max(re*2,Xt));D.set(e),e=D}};do{if(!d){h=vi(i,u,1);var w=vi(i,u+1,3);if(u+=3,w)if(w==1)d=N_,g=O_,v=9,m=5;else if(w==2){var S=vi(i,u,31)+257,E=vi(i,u+10,15)+4,R=S+vi(i,u+5,31)+1;u+=14;for(var b=new un(R),M=new un(19),T=0;T<E;++T)M[Au[T]]=vi(i,u+T*3,7);u+=E*3;for(var P=ah(M),k=(1<<P)-1,N=Oi(M,P,1),T=0;T<R;){var H=N[vi(i,u,k)];u+=H&15;var x=H>>4;if(x<16)b[T++]=x;else{var F=0,z=0;for(x==16?(z=3+vi(i,u,3),u+=2,F=b[T-1]):x==17?(z=3+vi(i,u,7),u+=3):x==18&&(z=11+vi(i,u,127),u+=7);z--;)b[T++]=F}}var U=b.subarray(0,S),W=b.subarray(S);v=ah(U),m=ah(W),d=Oi(U,v,1),g=Oi(W,m,1)}else jn(1);else{var x=E0(u)+4,y=i[x-4]|i[x-3]<<8,_=x+y;if(_>s){l&&jn(0);break}c&&p(f+y),e.set(i.subarray(x,Math.min(_,x+e.length-f)),f),t.b=f+=y,t.p=u=_*8,t.f=h;continue}if(u>r){l&&jn(0);break}}c&&p(f+131072);for(var X=(1<<v)-1,J=(1<<m)-1,ut=u;;ut=u){var F=d[rh(i,u)&X],ht=F>>4;if(u+=F&15,u>r){l&&jn(0);break}if(F||jn(2),ht<256)e[f++]=ht;else if(ht==256){ut=u,d=null;break}else{var kt=ht-254;if(ht>264){var T=ht-257,yt=cc[T];kt=vi(i,u,(1<<yt)-1)+Cm[T],u+=yt}var Y=g[rh(i,u)&J],Q=Y>>4;Y||jn(3),u+=Y&15;var W=D_[Q];if(Q>3){var yt=hc[Q];W+=rh(i,u)&(1<<yt)-1,u+=yt}if(u>r){l&&jn(0);break}c&&p(f+131072);var dt=f+kt;if(f<W){var At=a-W,mt=Math.min(W,dt);for(At+f<0&&jn(3);f<mt;++f)e[f]=n[At+f]}for(;f<dt;++f)e[f]=e[f-W]}}t.l=d,t.p=ut,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&o?km(e,0,f):e.subarray(0,f)},Ki=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Fr=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},oh=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,a=e.slice();if(s<=1){var r=s&&e[0].s,o=new un(r+1);return o[r]=1,{t:o,l:1}}e.sort(function(S,E){return S.f-E.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=s-1;)l=e[e[h].f<e[f].f?h++:f++],c=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=a[0].s,n=1;n<s;++n)a[n].s>d&&(d=a[n].s);var g=new Jn(d+1),v=Pu(e[u-1],g,0);if(v>t){var n=0,m=0,p=v-t,w=1<<p;for(a.sort(function(E,R){return g[R.s]-g[E.s]||E.f-R.f});n<s;++n){var x=a[n].s;if(g[x]>t)m+=w-(1<<v-g[x]),g[x]=t;else break}for(m>>=p;m>0;){var y=a[n].s;g[y]<t?m-=1<<t-g[y]++-1:++n}for(;n>=0&&m;--n){var _=a[n].s;g[_]==t&&(--g[_],++m)}v=t}return{t:new un(g),l:v}},Pu=function(i,t,e){return i.s==-1?Math.max(Pu(i.l,t,e+1),Pu(i.r,t,e+1)):t[i.s]=e},xd=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Jn(++t),n=0,s=i[0],a=1,r=function(l){e[n++]=l},o=1;o<=t;++o)if(i[o]==s&&o!=t)++a;else{if(!s&&a>2){for(;a>138;a-=138)r(32754);a>2&&(r(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(r(s),--a;a>6;a-=6)r(8304);a>2&&(r(a-3<<5|8208),a=0)}for(;a--;)r(s);a=1,s=i[o]}return{c:e.subarray(0,n),n:t}},Or=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},Lm=function(i,t,e){var n=e.length,s=E0(t+2);i[s]=n,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var a=0;a<n;++a)i[s+a+4]=e[a];return(s+4+n)*8},yd=function(i,t,e,n,s,a,r,o,l,c,h){Ki(t,h++,e),++s[256];for(var u=oh(s,15),f=u.t,d=u.l,g=oh(a,15),v=g.t,m=g.l,p=xd(f),w=p.c,x=p.n,y=xd(v),_=y.c,S=y.n,E=new Jn(19),R=0;R<w.length;++R)++E[w[R]&31];for(var R=0;R<_.length;++R)++E[_[R]&31];for(var b=oh(E,7),M=b.t,T=b.l,P=19;P>4&&!M[Au[P-1]];--P);var k=c+5<<3,N=Or(s,zs)+Or(a,To)+r,H=Or(s,f)+Or(a,v)+r+14+3*P+Or(E,M)+2*E[16]+3*E[17]+7*E[18];if(l>=0&&k<=N&&k<=H)return Lm(t,h,i.subarray(l,l+c));var F,z,U,W;if(Ki(t,h,1+(H<N)),h+=2,H<N){F=Oi(f,d,0),z=f,U=Oi(v,m,0),W=v;var X=Oi(M,T,0);Ki(t,h,x-257),Ki(t,h+5,S-1),Ki(t,h+10,P-4),h+=14;for(var R=0;R<P;++R)Ki(t,h+3*R,M[Au[R]]);h+=3*P;for(var J=[w,_],ut=0;ut<2;++ut)for(var ht=J[ut],R=0;R<ht.length;++R){var kt=ht[R]&31;Ki(t,h,X[kt]),h+=M[kt],kt>15&&(Ki(t,h,ht[R]>>5&127),h+=ht[R]>>12)}}else F=U_,z=zs,U=F_,W=To;for(var R=0;R<o;++R){var yt=n[R];if(yt>255){var kt=yt>>18&31;Fr(t,h,F[kt+257]),h+=z[kt+257],kt>7&&(Ki(t,h,yt>>23&31),h+=cc[kt]);var Y=yt&31;Fr(t,h,U[Y]),h+=W[Y],Y>3&&(Fr(t,h,yt>>5&8191),h+=hc[Y])}else Fr(t,h,F[yt]),h+=z[yt]}return Fr(t,h,F[256]),h+z[256]},B_=new S0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),H_=new un(0),G_=function(i,t,e,n,s,a){var r=a.z==null?i.length:a.z,o=new un(n+r+5*(1+Math.ceil(r/7e3))+s),l=o.subarray(n,o.length-s),c=a.l,h=(a.r||0)&7,u=a.w||0;if(t){h&&(l[0]=a.r>>3);for(var f=B_[t-1],d=f>>13,g=f&8191,v=(1<<e)-1,m=a.p||new Jn(32768),p=a.h||new Jn(v+1),w=Math.ceil(e/3),x=2*w,y=function(Ft){return(i[Ft]^i[Ft+1]<<w^i[Ft+2]<<x)&v},_=new S0(25e3),S=new Jn(288),E=new Jn(32),R=0,b=0,M=a.i||0,T=0,P=u;M+2<r;++M){var k=y(M),N=M&32767,H=p[k];if(m[N]=H,p[k]=N,u<=M){var F=r-M;if((R>7e3||T>24576)&&(F>423||!c)){h=yd(i,l,0,_,S,E,b,T,P,M-P,h),T=R=b=0,P=M;for(var z=0;z<286;++z)S[z]=0;for(var z=0;z<30;++z)E[z]=0}var U=2,W=0,X=g,J=N-H&32767;if(F>2&&k==y(M-J))for(var ut=Math.min(d,F)-1,ht=Math.min(32767,M),kt=Math.min(258,F);J<=ht&&--X&&N!=H;){if(i[M+U]==i[M+U-J]){for(var yt=0;yt<kt&&i[M+yt]==i[M+yt-J];++yt);if(yt>U){if(U=yt,W=J,yt>ut)break;for(var Y=Math.min(J,yt-2),Q=0,z=0;z<Y;++z){var dt=M-J+z&32767,At=m[dt],mt=dt-At&32767;mt>Q&&(Q=mt,H=dt)}}}N=H,H=m[N],J+=N-H&32767}if(W){_[T++]=268435456|Ru[U]<<18|vd[W];var Xt=Ru[U]&31,re=vd[W]&31;b+=cc[Xt]+hc[re],++S[257+Xt],++E[re],u=M+U,++R}else _[T++]=i[M],++S[i[M]]}}for(M=Math.max(M,u);M<r;++M)_[T++]=i[M],++S[i[M]];h=yd(i,l,c,_,S,E,b,T,P,M-P,h),c||(a.r=h&7|l[h/8|0]<<3,h-=7,a.h=p,a.p=m,a.i=M)}else{for(var D=Math.max(r,u+c),M=u;M<D;M+=65535){var oe=M+65535;oe>=r&&(l[h/8|0]=c,oe=r),h=Lm(l,h+1,i.subarray(M,oe))}a.i=r}return km(o,0,n+E0(h)+s)},V_=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),r=new un(a.length+i.length);r.set(a),r.set(i,a.length),i=r,s.w=a.length}return G_(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},W_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&jn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},q_=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0},$_=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&jn(6,"invalid zlib data"),(i[1]>>5&1)==1&&jn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Im(i,t){return V_(i,t||{},0,0)}function A0(i,t){return T0(i,{i:2},t&&t.out,t&&t.dictionary)}function X_(i,t){var e=W_(i),n=i.length-e-8,s=q_(i);return(n<0||s>n*1032)&&jn(6,"invalid gzip data"),T0(i.subarray(e,-8),{i:2},new un(s),t)}function Y_(i,t){return T0(i.subarray($_(i),-4),{i:2},t,t)}function j_(i,t){return i[0]==31&&i[1]==139&&i[2]==8?X_(i,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?A0(i,t):Y_(i,t)}var K_=typeof TextDecoder<"u"&&new TextDecoder,Z_=0;try{K_.decode(H_,{stream:!0}),Z_=1}catch{}class J_{tiles=new Map;cut(t,e,n){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const a=Math.round(n*10),r=s.get(e);return r!==void 0&&r<=a?!1:(s.set(e,a),!0)}topOf(t,e){const n=this.tiles.get(t)?.get(e);return n===void 0?void 0:n/10}merge(t,e){for(const[n,s]of e)this.cut(t,n,s/10)}get count(){let t=0;for(const e of this.tiles.values())t+=e.size;return t}clear(){this.tiles.clear()}}const Q_=i=>Im(new TextEncoder().encode([...i].sort((t,e)=>t[0]<e[0]?-1:1).map(([t,e])=>`${t} ${e}`).join(`
`)));function tb(i){const t=new Map;for(const e of new TextDecoder().decode(A0(i,{out:new Uint8Array(4<<20)})).split(`
`)){const n=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(e);n&&t.set(n[1],Math.min(t.get(n[1])??1/0,Number(n[2])))}return t}const eb="airconseeyell",nb=["posts","best","scars"];let ib=null;const sb=()=>ib??=new Promise((i,t)=>{const e=indexedDB.open(eb,1);e.onupgradeneeded=()=>{for(const n of nb)e.result.createObjectStore(n)},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}),Zi=async(i,t,e)=>{const n=await sb();return new Promise((s,a)=>{const r=e(n.transaction(i,t).objectStore(i));r.onsuccess=()=>s(r.result),r.onerror=()=>a(r.error)})},zi={posts:async()=>await Zi("posts","readonly",i=>i.getAll()),keepPost:(i,t)=>Zi("posts","readwrite",e=>e.put(t,i)),dropPost:i=>Zi("posts","readwrite",t=>t.delete(i)),best:async()=>{const[i,t]=[await Zi("best","readonly",e=>e.getAllKeys()),await Zi("best","readonly",e=>e.getAll())];return new Map(i.map((e,n)=>[String(e),t[n]]))},keepBest:(i,t)=>Zi("best","readwrite",e=>e.put(t,i)),scars:async i=>{const t=await Zi("scars","readonly",e=>e.get(i));return t?tb(t):null},keepScars:(i,t)=>Zi("scars","readwrite",e=>e.put(Q_(t),i)),dropScars:()=>Zi("scars","readwrite",i=>i.clear())},wd="acsy.",qt={get:(i,t)=>{try{return localStorage.getItem(wd+i)??t}catch{return t}},set:(i,t)=>{try{localStorage.setItem(wd+i,t)}catch{}}},Gi=I_(qt.get("tally",""));let ss=qt.get("luggage","0")==="1",ku=!1;const Rl=i=>ss||b0(Gi,i),Xe=i=>ss||dr(Gi,i),uc=i=>{const t=_0(i);return dr(Gi,i)?`${t.how}: done.`:`${t.how}.${t.so?` So far: ${t.so(Gi[t.feat])}.`:""}`},Md=()=>`<ul class="kit">${Yl.map(i=>`<li${Xe(i.gear)?"":' class="no"'}><b>${i.name}</b> ${i.what}.<br><small>${uc(i.gear)}${ss&&!dr(Gi,i.gear)?" Out of the luggage for now.":""}</small></li>`).join("")}</ul>`,R0=()=>{const i=Number(qt.get("dye",String(Xl)));return Mn[i]&&Rl(i)?i:Xl},ab=i=>qt.set("dye",String(i));function rb(i,t=1){const e=L_(Gi,i,t);return ku=!0,e.length&&C0(),e}function C0(){ku&&(ku=!1,qt.set("tally",JSON.stringify(Gi)))}const fc=i=>Mn[i].does===4?"repeating-conic-gradient(#111 0 25%, #fff 0 50%) 0 0/22px 22px":`linear-gradient(90deg,${Mn[i].bands.map((e,n)=>`#${e.toString(16).padStart(6,"0")} ${n*100/7}% ${(n+1)*100/7}%`).join(",")})`,ob=i=>{const t=Tm(i),e=`<b>${Mn[i].name}</b>`;return t?b0(Gi,i)?`${e}. ${t.how}: done.`:`${e}. ${t.how}${t.so?`. So far: ${t.so(Gi[t.feat])}`:""}.${ss?" Out of the luggage for now.":""}`:`${e}. Everyone starts with it.`};function lb(i,t,e){const n=sh.filter(a=>b0(Gi,a)).length;i.innerHTML=`<div class="trails">${sh.map(a=>`<button class="dye" data-dye="${a}" aria-label="${Mn[a].name}${Rl(a)?"":", not earned yet"}" aria-pressed="${a===t}" ${Rl(a)?"":"data-shut"} style="background:${fc(a)}"></button>`).join("")}</div><p class="earn" role="status">${n} of ${sh.length} trails earned. Tap one to see how.</p>`;const s=i.querySelector(".earn");for(const a of i.querySelectorAll("[data-dye]"))a.onclick=()=>{const r=Number(a.dataset.dye);s.innerHTML=ob(r),Rl(r)&&(ab(r),i.querySelectorAll("[data-dye]").forEach(o=>o.setAttribute("aria-pressed",String(o===a))),e(r))}}const cb=()=>{ss=!0};function hb(i,t){const e=(n="")=>{i.innerHTML=ss?`<div class="row"><b>Presidential luggage</b><button type="button">Shut it</button></div><p role="status">${n||"Open: every trail, the pen, winding back, the guns and the invasions."}</p>`:`<form class="row"><label for="combo">Presidential luggage</label><input id="combo" type="text" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="combination"><button>Open</button></form><p role="status">${n}</p>`,ss?i.querySelector("button").onclick=()=>{ss=!1,qt.set("luggage","0"),t(),e()}:i.querySelector("form").onsubmit=s=>{s.preventDefault();const a=i.querySelector("input");if(!a.value.trim()){a.focus();return}if(a.value.replace(/[\s\-.,]/g,"")!=="12345"){i.querySelector("p").textContent="It stays shut.",a.select();return}a.blur(),ss=!0,qt.set("luggage","1"),t(),e("1, 2, 3, 4, 5? Amazing. Every trail and every toy is yours to try. Now go and change the combination on your own.")}};e()}function ub(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function P0(i,t,e,n,s,a,r,o=.002){const l=2*Math.PI*Math.min(n,e*.45)/e,c=Math.exp(-1/(s*e/6.9)),h=2*c*Math.cos(l),u=-c*c,f=(1-c)*2,d=Math.max(1,Math.round(o*e)),g=Math.min(i.length-t,Math.round(s*e)+d);let v=0,m=0;for(let p=0;p<g;p++){const w=p<d?(r()*2-1)*(1-p/d):0,x=f*w+h*v+u*m;m=v,v=x,i[t+p]+=x*a}}function hs(i,t,e,n,s,a,r,o=0){const l=Math.min(i.length-t,Math.round(n*e)),c=Math.max(1,Math.round(2e-4*e)),h=1-Math.exp(-2*Math.PI*Math.min(a,e*.45)/e),u=o>0?Math.exp(-2*Math.PI*o/e):0,f=Math.exp(-6.9/Math.max(1,n*e));let d=0,g=0,v=0,m=s;for(let p=0;p<l;p++){d+=h*(r()*2-1-d);let w=d;u&&(v=u*(v+w-g),g=w,w=v),i[t+p]+=w*m*(p<c?p/c:1),m*=f}}function Lu(i,t,e,n,s,a,r,o){const l=Math.min(i.length-t,Math.round(a*1.6*e));for(let c=0;c<s.length;c++){const h=n*s[c];if(h>e*.45)continue;const u=2*Math.PI*h/e,f=o()*6.28,d=a/(1+c*.7),g=r/(1+c*.9),v=Math.exp(-1/(d*e)),m=2*v*Math.cos(u),p=v*v;let w=g*Math.sin(f),x=g*v*Math.sin(u+f);l>0&&(i[t]+=w),l>1&&(i[t+1]+=x);for(let y=2;y<l;y++){const _=m*x-p*w;w=x,x=_,i[t+y]+=_}}}function dc(i,t=.9){let e=0;for(let s=0;s<i.length;s++)e=Math.max(e,Math.abs(i[s]));if(e>0)for(let s=0;s<i.length;s++)i[s]*=t/e;const n=Math.min(i.length>>2,96);for(let s=0;s<n;s++)i[s]*=s/n,i[i.length-1-s]*=s/n;return i}const zn=(i,t,e)=>t*Math.pow(e/t,i());function*ll(i,t,e,n,s,a,r,o=!1){const l=new Float32Array(Math.round(i*t));let c=0,h=0;for(;c<t;){++h%60===0&&(yield);const u=o?e:e*Math.exp(-c/n);if(c+=-Math.log(1-r()*.999)/Math.max(u,2),c>=t)break;const f=r(),d=f*f*f,g=Math.round(c*i);r()<.16?P0(l,g,i,zn(r,s,Math.min(a,3e3)),.004+.006*r(),.3+.5*d,r,8e-4):hs(l,g,i,.003+.012*r()+.03*d,.15+.85*d,zn(r,s,a)*(1-.5*d),r,150),d>.4&&hs(l,g,i,.03+.03*r(),.6*d,zn(r,250,600),r)}if(!o)for(let u=0;u<3+Math.floor(r()*4);u++)hs(l,Math.round(r()*.1*i),i,.04+.04*r(),1,zn(r,300,900),r);return dc(l)}function fb(i,t){const e=new Float32Array(Math.round(i*.3)),n=1+Math.floor(t()*3);for(let s=0;s<n;s++){const a=Math.round(t()*.02*i);hs(e,a,i,.002+.002*t(),1,14e3,t,300);for(let r=0;r<3+Math.floor(t()*3);r++)hs(e,a+Math.round(t()*.006*i),i,.004+.01*t(),.5+.4*t(),zn(t,2e3,12e3),t,200);P0(e,a,i,zn(t,160,420),.015,.5,t,.001)}for(let s=0;s<30;s++)hs(e,Math.round((.01+t()*.15)*i),i,.002+.004*t(),.25*t(),zn(t,3e3,14e3),t,500);return dc(e)}function*db(i,t){const e=new Float32Array(Math.round(i*.9));for(let a=0;a<2;a++)hs(e,Math.round(t()*.01*i),i,.05+.03*t(),.25,zn(t,300,700),t);for(let a=0;a<320;a++){a%40===0&&(yield);const r=.08*Math.pow(t(),1.5);hs(e,Math.round(r*i),i,.002+.008*t(),(.2+.8*t()**2)*(1-r*6),zn(t,2e3,16e3),t,600)}let n=.04,s=0;for(;n<.85&&(++s%40===0&&(yield),n+=-Math.log(1-t()*.999)/(300*Math.exp(-n/.2)+15),!(n>=.85));)t()<.07?Lu(e,Math.round(n*i),i,zn(t,2500,9e3),[1,2.32],.006+.01*t(),.1+.15*t(),t):hs(e,Math.round(n*i),i,.002+.01*t(),.1+.5*t()**2,zn(t,1500,14e3),t,400);return dc(e)}function pb(i,t){const e=new Float32Array(Math.round(i*.9)),n=zn(t,160,340),s=.25+.3*t();return Lu(e,0,i,n,[1,2.76,5.4,8.93],s,1,t),Lu(e,0,i,n*1.007,[1,2.76,5.4],s*.8,.5,t),P0(e,0,i,zn(t,1500,3e3),.02,.8,t,.001),dc(e)}function*mb(i,t){const n=Math.round(i*2.2),s=[new Float32Array(n),new Float32Array(n)],a=Math.exp(-6.9/2/i),r=Math.pow(.1,32/i/2.2);for(const o of s){let l=0,c=1,h=6e3,u=0;for(let g=0;g<n;g++)(g&31)===0&&(u=1-Math.exp(-2*Math.PI*h/i),h*=r,(g&16383)===0&&(yield)),l+=u*(t()*2-1-l),c*=a,o[g]=l*c*Math.min(1,g/(i*.012));for(let g=0;g<7;g++){const v=Math.round(zn(t,.04,.48)*i);v<n&&(o[v]+=(.25+.35*t())*Math.exp(-v/i/.5)*(t()<.5?-1:1))}let f=0;for(let g=0;g<n;g++)f+=o[g]*o[g];const d=1/Math.sqrt(f||1);for(let g=0;g<n;g++)o[g]*=d}return s}function*gb(i,t=1){const e=ub(t),n=function*(d,g){const v=[];for(let m=0;m<d;m++){const p=g();v.push(p instanceof Float32Array?p:yield*p),yield}return v},s=yield*mb(i,e),a=yield*n(6,()=>ll(i,.7,180,.15,1200,12e3,e)),r=yield*n(8,()=>fb(i,e)),o=yield*n(6,()=>ll(i,1.3,240,.3,400,7e3,e)),l=yield*n(4,()=>db(i,e)),c=yield*n(3,()=>pb(i,e)),h=[yield*ll(i,3.7,45,1,200,3e3,e,!0),yield*ll(i,5.3,35,1,150,2400,e,!0)],u={rubble:o,gravel:a,crack:r,glass:l,metal:c,trickle:h,reverb:s};let f=0;for(const d of Object.values(u))for(const g of d)f+=g.byteLength;return{...u,bytes:f}}const lh={stunt:{kind:"piston",cylinders:6,blades:3,turns:45,prop:45,loud:1,bright:2600},cessna:{kind:"piston",cylinders:4,blades:2,turns:42,prop:42,loud:.8,bright:1500},spitfire:{kind:"piston",cylinders:12,blades:4,turns:50,prop:24,loud:1.15,bright:3200},hornet:{kind:"jet",shaft:230,whine:2900,loud:1.1},jumbo:{kind:"fan",shaft:55,whine:2050,loud:1},triplane:{kind:"piston",cylinders:9,blades:2,turns:20,prop:20,loud:.95,bright:2100},warthog:{kind:"fan",shaft:118,whine:3300,loud:.9},blackbird:{kind:"jet",shaft:165,whine:2300,loud:1.2},raptor:{kind:"jet",shaft:205,whine:2700,loud:1.2},lightning:{kind:"jet",shaft:180,whine:2400,loud:1.25},felon:{kind:"jet",shaft:215,whine:2600,loud:1.2},darkstar:{kind:"jet",shaft:120,whine:1900,loud:1.3},concorde:{kind:"jet",shaft:150,whine:2500,loud:1.2},paper:{kind:"piston",cylinders:1,blades:1,turns:3,prop:3,loud:0,bright:100}},ch=340,vb=26,zr=i=>1-i+2*i*Math.random();class sa{constructor(t){this.ctx=t;const e=t,n=e.sampleRate,s=e.createDynamicsCompressor();s.threshold.value=-11,s.knee.value=8,s.ratio.value=12,s.attack.value=.003,s.release.value=.18,this.bus=e.createGain(),this.volume=this.volume_,this.bus.connect(s),s.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.bus),this.verb=e.createConvolver(),this.verb.normalize=!1,this.wet=e.createGain(),this.wet.gain.value=.55,this.wet.connect(this.verb),this.verb.connect(this.bus);const a=(p,w)=>{const x=e.createBuffer(1,Math.round(n*p),n);return w(x.getChannelData(0)),x};this.white=a(2.7,p=>{for(let w=0;w<p.length;w++)p[w]=Math.random()*2-1}),this.brown=a(4.1,p=>{let w=0,x=0;for(let _=0;_<p.length;_++)w=w*.998+(Math.random()*2-1)*.06,p[_]=w;const y=p[p.length-1]-p[0];for(let _=0;_<p.length;_++)p[_]-=y*_/p.length,x=Math.max(x,Math.abs(p[_]));for(let _=0;_<p.length;_++)p[_]/=x}),this.spit=a(3.3,p=>{let w=0;for(;w<p.length;){w+=Math.round(-Math.log(1-Math.random()*.999)*n*(Math.random()<.7?.004:.03));const x=Math.random()**2.2,y=Math.round(n*(.0012+.003*Math.random()));for(let _=0;_<y&&w+_<p.length;_++)p[w+_]+=x*(1-1.7*_/y)}}),this.curve=new Float32Array(1025);for(let p=0;p<1025;p++){const w=(p/512-1)*3;this.curve[p]=Math.tanh(w+.25)-Math.tanh(.25)}this.hull=e.createGain(),this.mouth=e.createBiquadFilter(),this.mouth.type="lowpass",this.mouth.Q.value=.3,this.side=e.createStereoPanner(),this.hull.gain.value=0,this.hull.connect(this.mouth).connect(this.side).connect(this.bus);const r=(p,w,x,y)=>{const _=this.loop(p),S=e.createBiquadFilter(),E=e.createGain();return S.type=w,S.frequency.value=x,S.Q.value=y,E.gain.value=0,_.connect(S).connect(E).connect(this.bus),{f:S,g:E}},o=r(this.white,"bandpass",500,.5),l=r(this.white,"highpass",3e3,.4);this.wind={...o,hiss:l.f,hg:l.g};const c=r(this.brown,"bandpass",230,.8),h=e.createGain(),u=e.createOscillator(),f=e.createGain();c.g.disconnect(),h.gain.value=.5,f.gain.value=.5,u.frequency.value=12,u.connect(f).connect(h.gain),u.start(),c.g.connect(this.bent(1)).connect(h).connect(this.bus),this.shake={g:c.g,lfo:u};const d=e.createOscillator(),g=e.createOscillator(),v=e.createBiquadFilter(),m=e.createGain();d.type=g.type="sawtooth",v.type="bandpass",v.Q.value=2,m.gain.value=0,d.connect(v),g.connect(v),v.connect(m).connect(this.bus),d.start(),g.start(),this.horn={a:d,b:g,g:m,f:v},this.steps=sa.made?null:gb(n),sa.made&&this.took(sa.made)}bus;fx;verb;wet;white;brown;spit;curve;static made=null;steps;bank=null;mouth;hull;side;engine=null;wind;shake;horn;gun=null;firing=0;ends=[];spool=0;beeped=0;hornAt=0;mach=0;volume_=.7;get volume(){return this.volume_}set volume(t){this.volume_=t,this.bus.gain.setTargetAtTime(t*t*1.45,this.ctx.currentTime,.03)}loop(t){const e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}bent(t){const e=this.ctx.createGain(),n=this.ctx.createWaveShaper(),s=this.ctx.createGain();return e.gain.value=t,n.curve=this.curve,s.gain.value=.6,e.connect(n).connect(s),Object.assign(e,{connect:a=>s.connect(a)})}build(t){const e=this.ctx,n=lh[t]??lh.stunt,s=e.createGain(),a=[];s.gain.value=0,s.connect(this.hull);const r=(U=0)=>{const W=e.createGain();return W.gain.value=U,W},o=(U,W,X=.5)=>{const J=e.createBiquadFilter();return J.type=U,J.frequency.value=W,J.Q.value=X,J},l=(U,W)=>{const X=new Float32Array(U+1),J=new Float32Array(U+1);for(let ht=1;ht<=U;ht++){const kt=W(ht),yt=Math.random()*6.283;X[ht]=kt*Math.cos(yt),J[ht]=kt*Math.sin(yt)}const ut=e.createOscillator();return ut.setPeriodicWave(e.createPeriodicWave(X,J)),ut.start(),a.push(ut),ut},c=U=>{const W=this.loop(U);return a.push(W),W},h=e.currentTime,u=(U,W,X,J=.06)=>U.setTargetAtTime(W,X,X<=h?5e-4:J);if(n.kind==="piston"){const U=n.cylinders,W=l(U*9,mt=>mt%U===0?(mt/U)**-.75:.2*Math.random()*(mt/U+.4)**-.6),X=l(U*9,mt=>mt%U===0?.6*(mt/U)**-.8:.16*Math.random()),J=o("lowpass",900),ut=this.bent(1.5),ht=r(.5);W.connect(ut),X.connect(ut),ut.connect(J),J.connect(ht).connect(s);const kt=l(14,mt=>mt**-.6),yt=r(),Y=r(.35),Q=c(this.white),dt=o("bandpass",700),At=r();return kt.connect(yt).connect(s),kt.connect(r(.6)).connect(Y.gain),Q.connect(dt).connect(Y).connect(At).connect(s),{craft:t,out:s,stop:()=>a.forEach(mt=>mt.stop()),set:(mt,Xt,re)=>{const D=(.62+.3*this.spool+.08*Math.min(1.5,mt.brisk))*Xt,oe=n.turns/2*D,Ft=n.prop*n.blades*D;u(W.frequency,oe,re),u(X.frequency,oe*1.006,re),u(kt.frequency,Ft,re),u(J.frequency,350+n.bright*this.spool**1.3,re),u(ht.gain,.2+.42*this.spool,re),u(yt.gain,.12+.2*this.spool,re),u(dt.frequency,500+700*this.spool,re),u(At.gain,.1+.3*this.spool,re),u(s.gain,.3*n.loud,re)}}}const f=n.kind==="jet",d=c(this.white),g=o("lowpass",500,.3),v=r(),m=c(this.brown),p=this.bent(2),w=r(),x=c(this.white),y=o("bandpass",2600,.6),_=r();d.connect(g).connect(v).connect(s),m.connect(p),p.connect(w),w.connect(s),x.connect(y).connect(_).connect(s);const S=l(48,U=>(.3+Math.random())*U**(f?-.9:-.45)),E=o("lowpass",f?1400:1100),R=r();S.connect(E).connect(R).connect(s);const b=e.createOscillator(),M=e.createOscillator(),T=r();b.connect(T),M.connect(T),T.connect(s),b.start(),M.start(),a.push(b,M);const P=c(this.brown),k=this.bent(3.2),N=r(),H=c(this.spit),F=o("bandpass",900,.35),z=r();return P.connect(k),k.connect(N),N.connect(s),H.connect(F).connect(z).connect(s),{craft:t,out:s,stop:()=>a.forEach(U=>U.stop()),set:(U,W,X)=>{const J=this.spool,ut=(.55+.45*J)*W;u(g.frequency,(f?420+1500*J*J:260+800*J*J)*W,X),u(v.gain,.08+.55*J*J,X),u(w.gain,.1+.26*J,X),u(y.frequency,2600*W,X),u(_.gain,.02+(f?.12:.05)*J,X),u(S.frequency,n.shaft*ut,X),u(R.gain,f?.035+.03*J:.12+.2*J*J,X),u(b.frequency,n.whine*ut,X),u(M.frequency,n.whine*1.013*ut,X),u(T.gain,(f?.014:.01)*(.5+J),X),u(N.gain,.42*U.burn,X,.12),u(z.gain,2.6*U.burn,X,.12);for(const ht of[d,m,P,H])u(ht.playbackRate,Math.max(.4,Math.min(2.4,W)),X);u(s.gain,.3*n.loud,X)}}}frame(t,e){const n=this.ctx,s=n.currentTime,a=(d,g,v=.06)=>d.setTargetAtTime(g,s,v);if(this.steps){const d=performance.now();do{const g=this.steps.next();if(g.done){this.steps=null,sa.made=g.value,this.took(g.value);break}}while(performance.now()-d<3)}if(this.engine?.craft!==t.craft){const d=this.engine;d&&(d.out.gain.setTargetAtTime(0,s,.08),setTimeout(()=>{d.stop(),d.out.disconnect()},700)),this.engine=this.build(t.craft),this.spool=t.power,this.mach=t.mach}this.spool+=(t.power-this.spool)*(1-Math.exp(-e/.35));const r=Math.max(.55,Math.min(2,ch/(ch-Math.max(-260,Math.min(165,t.closing))))),o=Math.max(1,t.far/Math.max(1,t.near)),l=t.still?0:1;this.engine.set(t,r,s),a(this.hull.gain,l*(t.inside?.7:1.15/(.15+o**1.15*.85)),t.still?.12:.05),a(this.mouth.frequency,t.inside?1100:Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0))),.1),a(this.side.pan,Math.max(-.8,Math.min(.8,t.pan)),.05);const c=Math.min(2,t.brisk),h=o<4?1/o:.1;a(this.wind.f.frequency,260+t.speed*3.6),a(this.wind.g.gain,l*h*(t.inside?.24:.13)*c**1.8),a(this.wind.hiss.frequency,2500+t.speed*6),a(this.wind.hg.gain,l*h*.035*c**2.4);const u=Math.max(0,Math.min(1,(t.edge-.72)/.28)),f=Math.max(0,Math.min(1,(Math.abs(t.g)-3)/6));if(a(this.shake.g.gain,l*h*(.34*u+.24*f)),a(this.shake.lfo.frequency,9+7*u),this.warnings(t,u,l,s),this.shooting(t,l*h,s),l&&this.mach&&(t.mach-1)*(this.mach-1)<0&&Math.abs(t.mach-this.mach)<.2)for(const d of[0,.11])this.thump(s+d,70,26,.5,.9);this.mach=t.mach}shooting(t,e,n){const s=this.ctx,a=t.gun?t.fire??0:0,r=t.gun;if(!a&&!this.gun)return;if(r&&a&&this.gun?.rpm!==r.rpm){this.gun?.s.stop();const l=s.sampleRate,c=Math.max(2,Math.round(r.rpm/60)),h=Math.round(c/(r.rpm/60)*l),u=s.createBuffer(1,h,l),f=u.getChannelData(0),d=Math.cbrt(r.bite);let g=0;for(let y=0;y<c;y++){const _=Math.round((y+(Math.random()-.5)*.06)*h/c),S=zr(.16),E=150/(.6+d)*zr(.06),R=Math.round(l*(.03+.05*d));let b=0;for(let M=0;M<R;M++){const T=M/l;b+=(Math.random()*2-1-b)*(.95-.45*d),f[(_+M+h)%h]+=S*Math.min(1,M/12)*(b*Math.exp(-T/(.005+.008*d))+.22*Math.sin(6.283*E*T*(1-T*3))*Math.exp(-T/(.01+.014*d)))}}for(const y of f)g=Math.max(g,Math.abs(y));for(let y=0;y<h;y++)f[y]/=g;const v=s.createBufferSource(),m=this.bent(1.6),p=s.createBiquadFilter(),w=s.createGain(),x=s.createGain();v.buffer=u,v.loop=!0,p.type="lowpass",w.gain.value=0,x.gain.value=.35,v.connect(m),m.connect(p),p.connect(w).connect(this.fx),w.connect(x).connect(this.wet),v.start(),this.gun={rpm:r.rpm,s:v,g:w,f:p}}const o=this.gun;o.s.playbackRate.setTargetAtTime(Math.max(.3,a),n,.02),o.f.frequency.setTargetAtTime(t.inside?2600:9e3,n,.05),o.g.gain.setTargetAtTime(a*e*.95,n,a?.008:.012),this.firing=a?n:this.firing,!a&&n>this.firing+2&&(o.s.stop(),this.gun=null)}warnings(t,e,n,s){const a=lh[t.craft]?.kind??"piston",r=this.horn,o=(c,h,u)=>{r.a.frequency.setTargetAtTime(c,s,.03),r.b.frequency.setTargetAtTime(h,s,.03),r.f.frequency.setTargetAtTime(u,s,.03)},l=n&&e>.45;if(a==="piston")o(415*(1+.05*e),421,900),r.g.gain.setTargetAtTime(l?.12*e:0,s,.05);else{const c=a==="fan"?.045:.2-.1*e;o(a==="fan"?95:820,a==="fan"?141:826,a==="fan"?700:1300),l&&s>this.hornAt?(this.hornAt=s+c,r.g.gain.cancelScheduledValues(s),r.g.gain.setValueAtTime(a==="fan"?.3:.1,s),r.g.gain.setValueAtTime(0,s+c*.5)):l||r.g.gain.setTargetAtTime(0,s,.02)}n&&t.warn&&s>this.beeped&&(this.beeped=s+(t.warn>1?.24:.8),this.tone(s,t.warn>1?1180:780,.09,t.warn>1?.13:.08,"square"),t.warn===1&&this.tone(s+.13,780,.09,.08,"square"))}took(t){const e=this.ctx,n=a=>{const r=e.createBuffer(1,a.length,e.sampleRate);return r.copyToChannel(a,0),r};this.bank={rubble:t.rubble.map(n),gravel:t.gravel.map(n),crack:t.crack.map(n),glass:t.glass.map(n),metal:t.metal.map(n)};const s=e.createBuffer(2,t.reverb[0].length,e.sampleRate);t.reverb.forEach((a,r)=>s.copyToChannel(a,r)),this.verb.buffer=s}tone(t,e,n,s,a="sine",r=e,o=this.bus){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=a,l.frequency.setValueAtTime(e,t),r!==e&&l.frequency.exponentialRampToValueAtTime(r,t+n),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(s,t+.004),c.gain.exponentialRampToValueAtTime(s*.001,t+n),l.connect(c).connect(o),l.start(t),l.stop(t+n+.02)}thump(t,e,n,s,a,r=this.fx){const o=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.bent(1.6);o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(n,t+s),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(a,t+.006),l.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(l).connect(c),c.connect(r),o.start(t),o.stop(t+s+.02)}gust(t,e,n,s,a,r){const o=this.ctx.createBufferSource(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.white,o.loop=!0,l.type="lowpass",l.frequency.setValueAtTime(e,t),l.frequency.exponentialRampToValueAtTime(n,t+s),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+Math.min(.02,s*.1)),c.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(l).connect(c).connect(r),o.start(t,Math.random()*2),o.stop(t+s+.02)}play(t,e,n,s,a){const r=this.bank?.[t];if(!r)return;const o=this.ctx.createBufferSource(),l=this.ctx.createGain();o.buffer=r[Math.floor(Math.random()*r.length)],o.playbackRate.value=s*zr(.18),l.gain.value=n,o.connect(l).connect(a),o.start(e)}place(t,e,n,s){const a=this.ctx,r=a.currentTime;if(this.ends=this.ends.filter(d=>d>r),this.ends.length>=vb||t>5e3)return null;const o=r+Math.min(4,t/ch),l=a.createGain(),c=a.createBiquadFilter(),h=a.createStereoPanner(),u=a.createGain(),f=1/(1+t/220);return this.ends.push(o+n),c.type="lowpass",c.frequency.value=Math.max(350,15e3*f**1.3),h.pan.value=Math.max(-.85,Math.min(.85,e)),l.gain.value=s*f,u.gain.value=Math.min(.9,.25+t/900),l.connect(c).connect(h).connect(this.fx),h.connect(u).connect(this.wet),{out:l,t:o}}hit(t,e,n){const s=Math.min(1.6,n/8),a=this.place(t,e,1.3,.55+.4*s);a&&(this.thump(a.t,120/(.7+s*.5),32,.35+.25*s,.42,a.out),this.gust(a.t,6e3,500,.3+.3*s,.8,a.out),this.play("crack",a.t,1.2,.9,a.out),this.play("glass",a.t+.02,1,.95,a.out),this.play("rubble",a.t+.05,1.5,1/(.8+s*.3),a.out))}land(t,e,n){const s=Math.min(2,n/14),a=this.place(t,e,.9,.3+.4*s);a&&(this.thump(a.t,85/(.8+s*.4),30,.3+.3*s,.4,a.out),this.play(Math.random()<.6?"rubble":"gravel",a.t,1.3,.95/(.8+.4*s),a.out))}fall(t,e){const n=this.place(t,e,5,1.3);if(n){this.tone(n.t,74,1.5,.16,"sawtooth",41,n.out),this.gust(n.t+.5,2600,260,4.4,1,n.out);for(let s=0;s<9;s++){const a=n.t+.3+s*.34*zr(.4);this.play("rubble",a,1.5,.76,n.out),s%3===0&&this.thump(a,80,30,.7,.45,n.out),s%4===1&&this.play("metal",a,.35,.6,n.out)}}}crash(){const t=this.ctx.currentTime,e=this.place(0,0,2,1.25);e&&(this.thump(t,160,30,.9,.6,e.out),this.gust(t,9e3,160,1.5,.9,e.out),this.play("metal",t,.8,.75,e.out),this.play("glass",t+.03,.7,.9,e.out),this.play("metal",t+.16,.5,1.1,e.out),this.play("rubble",t+.1,.9,.8,e.out))}thunder(t,e){const n=this.place(Math.min(t,6e3)*.25,e,6,1.1);if(!n)return;const s=n.t+t/340*.6,a=Math.max(0,1-t/2500);a>.05&&this.gust(s,7e3,500,.5,.9*a,n.out);for(let r=0;r<7;r++){const o=s+.08+r*.42*zr(.5);this.gust(o,420-r*30,60,1.5,.75*(1-r*.1),n.out),r%2===0&&this.thump(o,62,26,1.1,.35,n.out)}}pop(t,e){const n=this.place(t,e,.7,.9);n&&(this.tone(n.t,900,.5,.35,"square",90,n.out),this.gust(n.t,7e3,400,.45,.6,n.out),this.thump(n.t,130,40,.4,.8,n.out))}ring(t){const e=this.ctx.currentTime;if(t)for(const[n,s,a]of[[1046.5,.16,0],[2093,.06,0],[1568,.15,.07],[3136,.05,.07]])this.tone(e+a,n,.55,s);else this.tone(e,220,.35,.22,"triangle",140)}finish(t){const e=this.ctx.currentTime,n={gold:5,silver:4,bronze:3}[t]??2;[523.3,659.3,784,1046.5,1318.5].slice(0,n).forEach((s,a)=>{this.tone(e+a*.12,s,.9,.16,"triangle"),this.tone(e+a*.12,s*2,.6,.05)})}begin(){const t=this.ctx.currentTime;this.tone(t,523.3,.25,.14,"triangle"),this.tone(t+.11,784,.45,.14,"triangle")}earned(){const t=this.ctx.currentTime;[784,987.8,1174.7,1568,1975.5].forEach((e,n)=>this.tone(t+n*.06,e,.8,.09))}}class pc{constructor(t,e){this.volume=t,this.loud=e;const n=()=>{if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:"interactive"}),this.sound=new sa(this.ctx),this.sound.volume=this.volume}catch{return}this.session()}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})};for(const s of["pointerup","touchend","click","keydown"])window.addEventListener(s,n,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}sound=null;ctx=null;static hasSwitch=typeof navigator<"u"&&"audioSession"in navigator;session(){if(pc.hasSwitch)try{navigator.audioSession.type=this.loud?"playback":"ambient"}catch{}}set(t,e=this.loud){this.volume=t,this.loud=e,this.sound&&(this.sound.volume=t),this.session()}get state(){return this.ctx?.state??"none"}}const Mi={name:60,by:24,message:280},Iu=2,Dm=["race","trace","note"],xb=1<<20,Ls=(i,t)=>[...String(i??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function k0(i){const t=new TextEncoder().encode(JSON.stringify([Dm.indexOf(i.kind),Ls(i.name,Mi.name),Ls(i.by,Mi.by),Ls(i.message,Mi.message),i.dye,i.day,Ls(i.plane??"stunt",16),i.real?1:0,i.flight?m_(i.limits):0,...i.flight?[]:[i.at.lon,i.at.lat,i.at.alt]])),e=i.flight?SM(i.flight):new Uint8Array(0),n=new Uint8Array(3+t.length+e.length);return n[0]=Iu,n[1]=t.length&255,n[2]=t.length>>8,n.set(t,3),n.set(e,3+t.length),Im(n,{level:9})}function yb(i){const t=A0(i,{out:new Uint8Array(xb)}),e=t[0];if(e!==1&&e!==Iu)throw new Error(`post: version ${e}, this game reads ${Iu}`);const n=t[1]|t[2]<<8,s=JSON.parse(new TextDecoder().decode(t.subarray(3,3+n))),a=Dm[s[0]],r=e===1?6:9;if(!Array.isArray(s)||!a)throw new Error("post: not one");const o=a==="note"?null:EM(t.slice(3+n)),l=(h,u,f)=>{if(typeof h!="number"||!(h>=u&&h<=f))throw new Error("post: a number out of range");return h},c=o?ti(o,0).at:{lon:l(s[r],-180,180),lat:l(s[r+1],-85,85),alt:l(s[r+2],-1e3,1e5)};return{id:wb(i),kind:a,name:Ls(s[1],Mi.name),by:Ls(s[2],Mi.by),message:Ls(s[3],Mi.message),dye:l(s[4],0,255),day:l(s[5],0,1e6),at:c,flight:o,plane:e===1?"stunt":Ls(s[6],16)||"stunt",real:e!==1&&s[7]===1,limits:e===1?null:g_(s[8],o)}}function wb(i){let t=0xcbf29ce484222325n;for(const e of i)t=(t^BigInt(e))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const Um="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function Mb(i){let t="";for(let e=0;e<i.length;e+=3){const n=i[e]<<16|(i[e+1]??0)<<8|(i[e+2]??0),s=Math.min(3,i.length-e);for(let a=0;a<=s;a++)t+=Um[n>>18-6*a&63]}return t}function _b(i){const t=new Uint8Array(Math.floor(i.length*3/4));let e=0,n=0,s=0;for(const a of i){const r=Um.indexOf(a);if(r<0)throw new Error("link: a letter that is not ours");e=(e<<6|r)&16777215,n+=6,n>=8&&(n-=8,t[s++]=e>>n&255)}return t}const Nm="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",_d=[{name:"usgs",most:16,url:(i,t,e)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${i}/${e}/${t}`},{name:"s2",most:14,url:(i,t,e)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${i}/${e}/${t}.jpg`}],Fm=11,bb=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function Sb(i,t,e){const n=2**i,s=yi((t+.5)/n),a=wn((e+.5)/n);return i>=Fm&&bb.some(([r,o,l,c])=>s>r&&s<l&&a>o&&a<c)}const Nn=16;function bd(i,t,e,n){if(!i.tones)return null;const s=Math.max(0,Math.min(Nn-1,Math.floor(t*Nn+1e-6))),a=Math.max(0,Math.min(Nn-1,Math.floor(e*Nn+1e-6))),r=Math.max(1,Math.round(n*Nn));let o=0,l=0,c=0,h=0;for(let u=a;u<Math.min(Nn,a+r);u++)for(let f=s;f<Math.min(Nn,s+r);f++){const d=(u*Nn+f)*3;o+=i.tones[d],l+=i.tones[d+1],c+=i.tones[d+2],h++}return[o/h,l/h,c/h]}const Eb=Float32Array.from({length:256},(i,t)=>(t/255)**2.2);class Om{constructor(t,e=0){this.renderer=t,this.from=e;const n=new os(new Uint8Array([92,98,86,255]),1,1);n.colorSpace=Fn,n.needsUpdate=!0,this.grey={key:"grey",tex:n,users:1,z:0,x:0,y:0,at:()=>[0,0,1],tones:null}}had=new Map;small=new OffscreenCanvas(Nn*4,Nn*4).getContext("2d",{willReadFrequently:!0});grey;async get(t,e,n){for(const s of t>=this.from&&Sb(t,e,n)?_d:_d.slice(1))for(let a=Math.max(0,t-s.most),r=!1;t-a>=(s.name==="usgs"?Fm:4)||a===0;a++,r=!0){const o=await this.one(s,t-a,e>>a,n>>a);if(o==="none")break;if(o!=="not now")return o.users++,r?Object.assign(Object.create(o),{lent:r,of:o}):o}return this.grey}one(t,e,n,s){const a=`${t.name}/${e}/${n}/${s}`;let r=this.had.get(a);return r||this.had.set(a,r=(async()=>{for(let o=0;o<2;o++)try{const l=await fetch(t.url(e,n,s));if(l.status===404||l.status===400)return"none";if(!l.ok)throw new Error(String(l.status));const c=await createImageBitmap(await l.blob()),h=new bn(c);return h.flipY=!1,h.colorSpace=Fn,h.wrapS=h.wrapT=Ps,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=ui,h.needsUpdate=!0,{key:a,tex:h,users:0,z:e,x:n,y:s,tones:this.tones(c),at:(u,f,d)=>{const g=2**(u-e);return[f/g-n,d/g-s,1/g]}}}catch{await new Promise(l=>setTimeout(l,500*(o+1)))}return setTimeout(()=>this.had.delete(a),12e3),"not now"})()),r}tones(t){const e=Nn*4,n=this.small,s=new Float32Array(Nn*Nn*3);n.drawImage(t,0,0,e,e);const a=n.getImageData(0,0,e,e).data;for(let r=0;r<e;r++)for(let o=0;o<e;o++){const l=(r*e+o)*4,c=((r>>2)*Nn+(o>>2))*3;for(let h=0;h<3;h++)s[c+h]=s[c+h]+Eb[a[l+h]]/16}return s}release(t){t=t.of??t,!(t===this.grey||--t.users>0)&&(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const Ni=Math.PI/180,Fi=(i,t)=>{const e=Math.cos(t*Ni);return[e*Math.sin(i*Ni),Math.sin(t*Ni),e*Math.cos(i*Ni)]},co=i=>({lon:Math.atan2(i[0],i[2])/Ni,lat:Math.atan2(i[1],Math.hypot(i[0],i[2]))/Ni}),Is=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ca=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},cn=(i,t)=>2*Math.asin(Math.min(1,Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2])/2)),Du=i=>((i+180)%360+360)%360-180,Sd=1200;class Tb{lon=0;lat=0;h=2e7;w=1;tall=1;cx=.5;cy=.5;freeW=1;freeH=1;f=1;east=[1,0,0];north=[0,1,0];up=[0,0,1];size(t,e,n){this.w=t,this.tall=e,this.cx=n.x+n.w/2,this.cy=n.y+n.h/2,this.freeW=n.w,this.freeH=n.h,this.f=Math.max(t,e)*1.15}set(t){this.lon=Du(t.lon),this.lat=Math.max(-86,Math.min(86,t.lat)),this.h=Math.max(Sd,Math.min(this.whole*1.15,t.h));const e=this.lon*Ni,n=this.lat*Ni;this.up=Fi(this.lon,this.lat),this.east=[Math.cos(e),0,-Math.sin(e)],this.north=[-Math.sin(n)*Math.sin(e),Math.cos(n),-Math.sin(n)*Math.cos(e)]}get spot(){return{lon:this.lon,lat:this.lat,h:this.h}}get whole(){const t=.45*Math.min(this.freeW,this.freeH);return Te/(t/Math.hypot(t,this.f))-Te}get scale(){return this.h/this.f}see(t){const e=this.h/Te,n=[t[0]-this.up[0],t[1]-this.up[1],t[2]-this.up[2]],s=e-Is(n,this.up),a=Is(t,this.up)>1/(1+e);return{x:this.cx+this.f*Is(n,this.east)/s,y:this.cy-this.f*Is(n,this.north)/s,front:a}}under(t,e){const n=(t-this.cx)/this.f,s=-(e-this.cy)/this.f,a=this.h/Te,r=1+n*n+s*s,o=1+a,l=o*o-r*a*(2+a);if(l<0)return null;const c=a*(2+a)/(o+Math.sqrt(l)),h=a-c;return ca([0,1,2].map(u=>this.up[u]+this.up[u]*h+c*(n*this.east[u]+s*this.north[u])))}drag(t,e){const n=this.scale/Te/Ni,s=Math.max(.15,Math.cos(this.lat*Ni));this.set({lon:this.lon-(e[0]-t[0])*n/s,lat:this.lat+(e[1]-t[1])*n,h:this.h})}zoom(t,e=this.cx,n=this.cy){const s=this.under(e,n);if(this.set({...this.spot,h:this.h*t}),!!s)for(let a=0;a<2;a++){const r=this.see(s);r.front&&Math.hypot(r.x-e,r.y-n)<this.freeW&&this.drag([r.x,r.y],[e,n])}}fit(t,e=Sd*2){const n=t.reduce((l,c)=>[l[0]+c[0],l[1]+c[1],l[2]+c[2]],[0,0,0]);if(!t.length||Math.hypot(...n)<1e-6)return{...this.spot,h:this.whole};let s=ca(n);for(let l=0;l<24;l++){const c=t.reduce((h,u)=>cn(s,u)>cn(s,h)?u:h);s=ca([s[0]+(c[0]-s[0])/(l+2),s[1]+(c[1]-s[1])/(l+2),s[2]+(c[2]-s[2])/(l+2)])}const a=Math.min(1.2,Math.max(...t.map(l=>cn(s,l)))),r=.36*Math.min(this.freeW,this.freeH);return{...co(s),h:Math.max(e,Math.min(this.whole,Te*(this.f*Math.sin(a)/r-(1-Math.cos(a)))))}}}function Ab(i,t,e){const s=Fi(i.lon,i.lat),a=Fi(t.lon,t.lat),r=cn(s,a),o=r*Te,l=i.h,c=t.h,h=m=>{if(r<1e-9)return{lon:t.lon,lat:t.lat};if(r>3.1){const y=Du(t.lon-i.lon);return{lon:Du(i.lon+y*m),lat:i.lat+(t.lat-i.lat)*m}}const p=Math.sin(r),w=Math.sin((1-m)*r)/p,x=Math.sin(m*r)/p;return co(ca([s[0]*w+a[0]*x,s[1]*w+a[1]*x,s[2]*w+a[2]*x]))},u=m=>m*m*(3-2*m),f=(m,p)=>({secs:Math.max(.45,Math.min(2.4,m*.42)),at:w=>{if(w>=1)return{...t};const[x,y]=p(u(Math.max(0,w))*m);return{...h(x),h:Math.min(Math.max(e,l,c),y)}}});if(o<Math.min(l,c)*.02){const m=Math.abs(Math.log(c/l))/1.4,p=c<l?-1:1;return f(m,w=>[m?w/m:1,l*Math.exp(p*1.4*w)])}const d=1.4**4*o*o,g=-Math.asinh((c*c-l*l+d)/(2*l*1.4*1.4*o)),v=-Math.asinh((c*c-l*l-d)/(2*c*1.4*1.4*o));return f((v-g)/1.4,m=>[Math.max(0,Math.min(1,l/(1.4*1.4)*(Math.cosh(g)*Math.tanh(1.4*m+g)-Math.sinh(g))/o)),l*Math.cosh(g)/Math.cosh(1.4*m+g)])}function Rb(i,t){const e=new Int32Array(i.length),n=new Map,s=Math.max(t,1e-9),a=(r,o,l)=>`${r},${o},${l}`;return i.forEach((r,o)=>{const[l,c,h]=r.map(d=>Math.floor(d/s));let u=-1,f=t;for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(const m of n.get(a(l+d,c+g,h+v))??[]){const p=cn(r,i[m]);p<f&&(f=p,u=m)}if(e[o]=u<0?o:u,u<0){const d=a(l,c,h),g=n.get(d);g?g.push(o):n.set(d,[o])}}),e}function Cb(i,t,e){let n=1/0;for(let s=2;s<e.length;s+=2){const a=e[s-2],r=e[s-1],o=e[s]-a,l=e[s+1]-r,c=Math.max(0,Math.min(1,((i-a)*o+(t-r)*l)/(o*o+l*l||1)));n=Math.min(n,Math.hypot(i-a-o*c,t-r-l*c))}return n}const Ed=150,Pb=10,kb=16,Td=[.065,.122,.23],Lb=[1,1,1],Ib=Gt+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; in vec2 uv; out vec2 vU; out vec3 vN;
void main() { vU = uv; vN = normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,Db=Gt+`
uniform sampler2D uMap; uniform vec3 uPart, uFlat, uUp; uniform float uA, uHas, uHigh; in vec2 vU; in vec3 vN; out vec4 o;
void main() {
  vec3 c = uFlat; if (uHas > 0.5) { c = texture(uMap, clamp(uPart.xy + vU * uPart.z, 0.002, 0.998)).rgb; c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  c = pow(c, vec3(0.88)); c *= 1.0 - 0.14 * c * c; vec3 n = normalize(vN), v = normalize(uUp * (1.0 + uHigh) - n); float rim = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, vec3(0.42, 0.66, 0.95), (0.06 + 0.6 * pow(rim, 3.0)) * smoothstep(0.02, 0.6, uHigh));
  o = vec4(c, uA);
}`,Ub=Gt+`
uniform vec3 uUp, uEast, uNorth; uniform vec4 uLens; uniform float uHigh; out vec4 o;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main() {
  vec2 a = vec2(gl_FragCoord.x - uLens.x, gl_FragCoord.y - uLens.y) / uLens.z; vec3 d = normalize(a.x * uEast + a.y * uNorth - uUp);
  float off = length(cross(uUp * (1.0 + uHigh), d)); vec3 c = mix(vec3(0.02, 0.035, 0.08), vec3(0.05, 0.1, 0.2), exp(-max(off - 1.0, 0.0) * 2.5));
  c += vec3(0.32, 0.6, 1.0) * 0.75 * exp(-max(off - 1.0, 0.0) * 42.0);
  vec3 g = d * 90.0, n = floor(g); float s = h31(n + 200.0); c += step(0.988, s) * (1.0 - smoothstep(0.0, 0.22, length(fract(g) - 0.5))) * (0.35 + 0.65 * h31(n + 71.0));
  o = vec4(c, 1.0);
}`;class Nb{scene=new vu;camera=new Kn;images;pieces=new Map;under=[];sky;asking=0;tick=0;gone=!1;slack=1;busy=!0;constructor(t){this.images=new Om(t,13),this.camera.matrixAutoUpdate=!1,this.sky=new We({glslVersion:ze,vertexShader:Gt+"in vec3 position; void main() { gl_Position = vec4(position.xy, 0.5, 1.0); }",fragmentShader:Ub,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new B},uEast:{value:new B},uNorth:{value:new B},uLens:{value:new $t},uHigh:{value:1}}});const e=new Zt(new Sr(2,2),this.sky);e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e);for(const[n,s,a]of[[-90,-84.9,Lb],[-85.1,90,Td]]){const r=Ad(-180,180,l=>n+(s-n)*l,64,48,[0,0,0]),o=new Zt(r,this.material(a));o.renderOrder=-5,o.frustumCulled=!1,this.under.push(o),this.scene.add(o)}}material(t,e,n=0,s=0,a=0){return new We({glslVersion:ze,vertexShader:Ib,fragmentShader:Db,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:e?.tex??null},uHas:{value:e?1:0},uPart:{value:new B(...e?.at(n,s,a)??[0,0,1])},uFlat:{value:new B(...t)},uUp:{value:new B},uA:{value:1},uHigh:{value:1}}})}piece(t,e,n){const s=`${t}/${e}/${n}`,a=this.pieces.get(s);if(a)return a;const r=2**t,o=yi(e/r),l=yi((e+1)/r),c=wn(n/r),h=wn((n+1)/r),u=Fi((o+l)/2,(c+h)/2),f={key:s,z:t,x:e,y:n,mid:u,round:t<2?Math.PI:Math.max(...[[o,c],[l,c],[o,h],[l,h]].map(([d,g])=>cn(u,Fi(d,g)))),mesh:null,mat:null,image:null,a:0,seen:0,asked:!1};return this.pieces.set(s,f),f}wanted(t,e){const n=[],s=t.h/Te,a=Math.acos(1/(1+s)),r=[t.up[0]*(1+s),t.up[1]*(1+s),t.up[2]*(1+s)],o=c=>{if(cn(c.mid,t.up)-c.round>a)return!1;if(c.round>.7)return!0;const h=[c.mid[0]-t.up[0],c.mid[1]-t.up[1],c.mid[2]-t.up[2]],u=Is(h,t.east)*t.f,f=Is(h,t.north)*t.f,d=s-Is(h,t.up);return u+t.cx*d>-c.round*Math.hypot(t.f,t.cx)&&(t.w-t.cx)*d-u>-c.round*Math.hypot(t.f,t.w-t.cx)&&t.cy*d-f>-c.round*Math.hypot(t.f,t.cy)&&f+(t.tall-t.cy)*d>-c.round*Math.hypot(t.f,t.tall-t.cy)},l=(c,h,u)=>{const f=this.piece(c,h,u);if(!o(f))return;const d=[r[0]-f.mid[0],r[1]-f.mid[1],r[2]-f.mid[2]],g=Math.hypot(...d),v=c<3?1:Math.max(.3,Math.min(1,Is(f.mid,d)/g+f.round)),m=2*Math.PI*Math.sqrt(1-Math.min(.999,f.mid[1]**2))/2**c/256,p=t.f*e*m*v/Math.max(s,g-f.round);if(c<2||c<kb&&p>1.9*this.slack)for(let w=0;w<4;w++)l(c+1,h*2+(w&1),u*2+(w>>1));else n.push(f)};return l(0,0,0),n}ask(t){t.asked=!0,this.asking++,this.images.get(t.z,t.x,t.y).then(e=>{if(this.asking--,this.busy=!0,this.gone){this.images.release(e);return}const n=2**t.z,s=Math.max(8,64>>t.z),a=t.y/n,r=t.mat=this.material(Td,e,t.z,t.x,t.y);t.image=e,t.mesh=new Zt(Ad(yi(t.x/n),yi((t.x+1)/n),o=>wn(a+(1-o)/n),s,s,t.mid),r),t.mesh.renderOrder=t.z,t.mesh.frustumCulled=!1,t.mesh.visible=!1,this.scene.add(t.mesh)})}drop(t){t.mesh&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose(),this.images.release(t.image)),this.pieces.delete(t.key)}update(t,e,n){const s=++this.tick,a=this.wanted(t,e);this.slack=Math.max(1,Math.min(4,this.slack*(a.length>90?1.1:a.length<60?.97:1)));const r=new Set(a),o=new Set,l=(m,p)=>{for(let w=m.z-1,x=m.x>>1,y=m.y>>1;w>=0;w--,x>>=1,y>>=1){const _=this.pieces.get(`${w}/${x}/${y}`);if(_&&p(_))return}};this.busy=!1;const c=a.filter(m=>!m.asked).sort((m,p)=>m.z-p.z||cn(m.mid,t.up)-cn(p.mid,t.up));for(const m of c){if(this.asking>=Pb)break;this.ask(m)}this.asking&&(this.busy=!0);for(const m of a)m.seen=s,(!m.mesh||m.a<1)&&l(m,p=>p.mesh?(o.add(p),p.seen=s,p.a>=1):!1);for(const m of this.pieces.values()){if(!m.mesh){!m.asked&&s-m.seen>2&&this.pieces.delete(m.key);continue}let p=r.has(m)||o.has(m)?1:0,w=p===1;if(!w){let x=null;l(m,_=>r.has(_)?(x=_,!0):!1);const y=x;y&&(p=y.mesh&&y.a>=1?0:1,w=m.a>0)}w&&m.a!==p&&(m.a=p>m.a?Math.min(1,m.a+n*4):Math.max(0,m.a-n*4),this.busy=!0),m.mesh.visible!==w&&(m.mesh.visible=w),w&&(m.seen=s,m.mat.uniforms.uA.value=m.a,this.put(m.mesh,m.mid,t))}const h=[...this.pieces.values()].filter(m=>m.mesh);if(h.length>Ed){h.sort((m,p)=>m.seen-p.seen);for(const m of h.slice(0,h.length-Ed))m.seen<s&&this.drop(m)}for(const m of this.under)this.put(m,[0,0,0],t);const u=this.sky.uniforms;u.uUp.value.set(...t.up),u.uEast.value.set(...t.east),u.uNorth.value.set(...t.north),u.uHigh.value=t.h/Te,u.uLens.value.set(t.cx*e,(t.tall-t.cy)*e,t.f*e,0);const f=this.camera,d=Math.max(50,t.h*.05),g=t.h+2.2*Te,v=d/t.f;return f.projectionMatrix.makePerspective(-t.cx*v,(t.w-t.cx)*v,t.cy*v,-(t.tall-t.cy)*v,d,g),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.matrix.makeBasis(hh(t.east),hh(t.north),hh(t.up)),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),this.busy}put(t,e,n){const s=n.h/Te;t.position.set((e[0]-n.up[0]-n.up[0]*s)*Te,(e[1]-n.up[1]-n.up[1]*s)*Te,(e[2]-n.up[2]-n.up[2]*s)*Te);const a=t.material.uniforms;a.uUp.value.set(...n.up),a.uHigh.value=s}get count(){let t=0;for(const e of this.pieces.values())e.mesh&&t++;return t}dispose(){this.gone=!0;for(const t of[...this.pieces.values()])this.drop(t);for(const t of this.under)t.geometry.dispose(),t.material.dispose();this.sky.dispose()}}const hh=i=>new B(...i);function Ad(i,t,e,n,s,a){const r=(n+1)*(s+1),o=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*2),h=[];for(let f=0,d=0;f<=s;f++)for(let g=0;g<=n;g++,d++){const v=ca(Fi(i+(t-i)*g/n,e(f/s)));for(let m=0;m<3;m++)o[d*3+m]=(v[m]-a[m])*Te,l[d*3+m]=v[m];c[d*2]=g/n,c[d*2+1]=1-f/s,f<s&&g<n&&h.push(d,d+1,d+n+2,d,d+n+2,d+n+1)}const u=new ge;return u.setAttribute("position",new ee(o,3)),u.setAttribute("normal",new ee(l,3)),u.setAttribute("uv",new ee(c,2)),u.setIndex(h),u}const cl={all:{name:"All",keep:()=>!0},new:{name:"Not flown",keep:(i,t)=>i.course?!t:!i.found},mine:{name:"Yours",keep:i=>i.mine},notes:{name:"Notes",keep:i=>!i.course}},uh=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),bs="#0d1b33",Br="#fffaf0",Hr="#ffc42e",Fb=8,Ob=40,zb='600 13px "Avenir Next","Futura","Century Gothic","Trebuchet MS",system-ui,sans-serif',Rd=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},hl=i=>i.post.name||(i.found||i.mine?i.post.message:"")||"A note, not found yet";class Bb{constructor(t,e,n,s,a={}){this.root=t,this.renderer=e,this.picture=n,this.do_=s,t.innerHTML=`<canvas id="atlas"></canvas><header><h2>Trails</h2><div id="sift" role="group" aria-label="Show"></div><button id="shut" aria-label="Close the map">✕</button></header>
      <div id="zoom"><button data-z="in" aria-label="Nearer">+</button><button data-z="out" aria-label="Further">−</button><button data-z="all" aria-label="The whole Earth"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>${s.you()?'<button data-z="you" aria-label="Where you are"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l7 19-7-4-7 4z"/></svg></button>':""}</div><aside id="seen"></aside>`,t.hidden=!1,this.sky=t.querySelector("#atlas"),this.ctx=this.sky.getContext("2d"),this.list=t.querySelector("#seen"),this.ball=new Nb(e);const r=(h,u,f,d)=>{h.addEventListener(u,f,d),this.off.push(()=>h.removeEventListener(u,f,d))};r(window,"resize",()=>this.size()),r(document,"visibilitychange",()=>this.touch()),r(t.querySelector("#shut"),"click",()=>this.do_.back());for(const h of t.querySelectorAll("[data-z]"))h.onclick=()=>this.press(h.dataset.z);const o=this.sky;r(o,"pointerdown",h=>{try{o.setPointerCapture(h.pointerId)}catch{}this.held.size||(this.went=0),this.held.set(h.pointerId,[h.clientX,h.clientY]),this.trip=null,this.slide=[0,0]}),r(o,"pointermove",h=>this.move(h)),r(o,"pointerup",h=>this.lift(h,!0)),r(o,"pointercancel",h=>this.lift(h,!1)),r(o,"lostpointercapture",h=>this.lift(h,!1)),r(o,"wheel",h=>{h.preventDefault(),this.trip=null,this.orb.zoom(Math.exp(Math.max(-.5,Math.min(.5,h.deltaY*(h.deltaMode?30:1)*(h.ctrlKey?.01:.0016)))),h.clientX,h.clientY),this.touch()},{passive:!1}),this.reload(),this.size();const l=s.you()?.at??null,c=this.marks.find(h=>h.id===a.to);this.orb.set(a.from??{lon:l?.lon??-30,lat:(l?.lat??40)*.75,h:this.orb.whole}),c?(this.chosen=c.id,this.go(this.orb.fit(c.line?kd(c):[c.own],4e3))):a.from&&this.go({lon:a.from.lon,lat:a.from.lat*.75,h:this.orb.whole})}orb=new Tb;ball;ctx;sky;list;marks=[];filter="all";chosen=null;pin=null;level=-99;trip=null;slide=[0,0];dirty=!0;still=0;listed="";closed=!1;held=new Map;went=0;tapped=null;off=[];ratio=2;touch(){this.dirty=!0,this.still=0}reload(){const t=new Map(this.marks.map(e=>[e.id,e]));this.marks=[...this.do_.all()].sort((e,n)=>Number(n.mine)-Number(e.mine)||(e.post.id<n.post.id?-1:1)).map((e,n)=>{const s=e.post.id,a=t.get(s);if(a)return a.t=e,a.lead=n,a;const r=Fi(e.post.at.lon,e.post.at.lat),o=e.post.flight;let l=null,c=r,h=0;if(o){const u=Math.min(o.n,700);l=new Float64Array(u*3);for(let d=0;d<u;d++){const g=Math.round(d*(o.n-1)/Math.max(1,u-1));l.set(Fi(o.lon[g],o.lat[g]),d*3)}const f=[0,0,0];for(let d=0;d<l.length;d++)f[d%3]+=l[d];c=ca(f);for(let d=0;d<u;d++)h=Math.max(h,cn(c,[l[d*3],l[d*3+1],l[d*3+2]]))}return{id:s,t:e,own:r,now:r,lead:n,line:l,mid:c,wide:h,long:o?MM(o):0,on:0,dot:0,name:0,n:1,px:l&&new Float64Array(l.length/3*2),at:{x:0,y:0,front:!1}}}),this.chosen&&!this.marks.some(e=>e.id===this.chosen)&&(this.chosen=null),this.level=-99,this.listed="",this.sift(),this.touch()}kept(t){return cl[this.filter].keep(t.t,this.do_.best(t.id))}sift(){const t=this.root.querySelector("#sift");t.innerHTML=Object.keys(cl).map(e=>{const n=this.marks.filter(s=>cl[e].keep(s.t,this.do_.best(s.id))).length;return`<button data-f="${e}" aria-pressed="${e===this.filter}">${cl[e].name} <i>${n}</i></button>`}).join("");for(const e of t.querySelectorAll("button"))e.onclick=()=>{this.filter=e.dataset.f,this.chosen=this.pin=null,this.level=-99,this.listed="",this.sift(),this.touch(),t.querySelector(`[data-f="${this.filter}"]`)?.focus({preventScroll:!0})}}size(){const t=innerWidth,e=innerHeight,n=t>=700,s=this.list.getBoundingClientRect(),a=this.root.querySelector("header").getBoundingClientRect().bottom;this.shut=[...this.root.querySelectorAll("#zoom button, header, #seen")].map(l=>{const c=l.getBoundingClientRect();return[c.left-4,c.top,c.right,c.bottom]}),this.ratio=this.renderer.getPixelRatio();const r=Math.min(devicePixelRatio,3);this.sky.width=Math.round(t*r),this.sky.height=Math.round(e*r);const o=this.orb.h/this.orb.whole;this.orb.size(t,e,n?{x:s.right,y:0,w:t-s.right,h:e}:{x:0,y:a,w:t,h:Math.max(120,s.top-a)}),this.orb.set({...this.orb.spot,h:Number.isFinite(o)&&o>.6?o*this.orb.whole:this.orb.h}),this.touch()}go(t,e=null){this.slide=[0,0],this.trip={v:Ab(this.orb.spot,t,this.orb.whole),t:0,then:e},this.touch()}press(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot;if(t==="in"||t==="out")this.go({...n,h:Math.max(1200,Math.min(e.whole,n.h*(t==="in"?.4:2.5)))});else if(t==="all")this.chosen=this.pin=null,this.listed="",this.go({lon:n.lon,lat:n.lat*.6,h:e.whole});else{const s=this.do_.you();s&&this.go({lon:s.at.lon,lat:s.at.lat,h:12e3})}}key(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot,s=Math.min(e.freeW,e.freeH)*.3*n.h/e.f/Te/(Math.PI/180),a=Math.max(.15,Math.cos(n.lat*Math.PI/180));if(t==="Escape"||t==="KeyO")this.do_.back();else if(t==="Equal"||t==="NumpadAdd")this.press("in");else if(t==="Minus"||t==="NumpadSubtract")this.press("out");else if(t==="Digit0"||t==="Home")this.press("all");else if(/^Arrow/.test(t))this.go({lon:n.lon+(t==="ArrowRight"?s:t==="ArrowLeft"?-s:0)/a,lat:Math.max(-85,Math.min(85,n.lat+(t==="ArrowUp"?s:t==="ArrowDown"?-s:0))),h:n.h});else return!1;return!0}move(t){const e=this.held.get(t.pointerId);if(!e)return;const n=[t.clientX,t.clientY],s=[n[0]-e[0],n[1]-e[1]];if(this.held.size===1){if(this.went+=Math.hypot(...s),this.went>6){this.orb.drag(e,n);const a=Math.max(.004,(t.timeStamp-(this.moved_??0))/1e3);this.slide=[this.slide[0]*.5+s[0]/a*.5,this.slide[1]*.5+s[1]/a*.5]}}else{const a=[...this.held].find(([l])=>l!==t.pointerId)[1],r=Math.hypot(e[0]-a[0],e[1]-a[1]),o=Math.hypot(n[0]-a[0],n[1]-a[1]);this.went=99,this.orb.drag([(e[0]+a[0])/2,(e[1]+a[1])/2],[(n[0]+a[0])/2,(n[1]+a[1])/2]),this.orb.zoom(Math.max(20,r)/Math.max(20,o),(n[0]+a[0])/2,(n[1]+a[1])/2),this.slide=[0,0]}this.moved_=t.timeStamp,this.held.set(t.pointerId,n),this.touch()}moved_=null;lift(t,e){if(!this.held.delete(t.pointerId)||((t.timeStamp-(this.moved_??0)>60||this.held.size)&&(this.slide=[0,0]),!e||this.held.size||this.went>6))return;const n=t.clientX,s=t.clientY,a=this.tapped;if(this.tapped={t:t.timeStamp,x:n,y:s},a&&t.timeStamp-a.t<320&&Math.hypot(n-a.x,s-a.y)<30){this.tapped=null,this.pin=null,this.listed="";const r=this.orb.under(n,s);r&&this.go({...co(r),h:Math.max(1200,this.orb.h*.35)});return}this.tap(n,s)}tap(t,e){let n=null,s=26;this.pin=null;for(const a of this.marks)if(a.on>.5&&a.dot>.5&&a.at.front){const r=Math.hypot(a.at.x-t,a.at.y-e);r<s&&(s=r,n=a)}if(!n){s=16;for(const a of this.marks)if(a.px&&a.on>.5&&this.big(a)>.5){const r=Cb(t,e,a.px);r<s&&(s=r,n=a)}}if(n){const a=this.marks.filter(r=>this.marks[r.lead]===n&&this.kept(r));a.length>1&&this.apart_(a)?(this.chosen=null,this.listed="",this.go(this.orb.fit(a.map(r=>r.own)))):this.pick(n.id);return}this.chosen=null,this.pin=this.orb.under(t,e),this.level=-99,this.listed="",this.still=9,this.dirty=!0}apart_(t){return Math.max(...t.map(e=>cn(t[0].own,e.own)))*Te>60}pick(t,e=!0){const n=this.marks.find(s=>s.id===t);n&&(this.chosen=t,this.pin=null,this.level=-99,this.listed="",e&&this.go(this.orb.fit(n.line?kd(n):[n.own],4e3)),this.still=9,this.touch(),this.still=9)}write(){const t=this.orb,e=innerWidth>=700,n=this.marks.filter(m=>this.kept(m)),s=this.do_.you(),a=n.filter(m=>{const p=t.see(m.own);return p.front&&Math.abs(p.x-t.cx)<t.freeW/2&&Math.abs(p.y-t.cy)<t.freeH/2}),r=m=>m.id===this.chosen?-1:cn(m.own,t.up);a.sort((m,p)=>r(m)-r(p));const o=this.marks.find(m=>m.id===this.chosen);o&&!a.includes(o)&&a.unshift(o);const l=a.slice(0,40),c=`${this.filter}|${this.chosen}|${this.pin?this.pin.join():""}|${l.map(m=>m.id).join()}|${a.length}|${e}|${a.length?"":n.length}`;if(c===this.listed)return;this.listed=c;const h=m=>{const{post:p,course:w}=m.t,x=this.do_.best(m.id),y=m.id===this.chosen,_=Hs(p.plane).name,S=w&&x?w.medal(x):null,E=w?`${El(m.long)} · ${this.do_.clock(w.par)} · ${p.kind}`:`A note, ${an(p.at.alt,10)} up`,R=p.limits?[p.limits.rings.length?`${p.limits.rings.length} rings`:"",p.limits.ceiling!==null?"a ceiling":"",p.limits.deck!==null?"a hard deck":""].filter(Boolean).join(", "):"";return`<li${y?' class="open"':""}><button class="row_" data-pick="${m.id}" aria-expanded="${y}"><i style="background:${w?fc(Mn[p.dye]?p.dye:0):`radial-gradient(circle at 50%,${bs} 1.7px,#0000 2.2px) 0 0/7px 26px repeat-x,${Hr}`}"></i><span><b>${uh(hl(m.t))}</b><small>${uh(p.by||"someone")} · ${E}${x?` · <em class="${S}">your best ${this.do_.clock(x.seconds)}${S&&S!=="done"?`, ${S}`:""}</em>`:""}</small></span></button>${y?`<p>${[w?`Flown in the ${_}${p.real?", for real":""}`:"",R,s?`${El(cn(m.own,Fi(s.at.lon,s.at.lat))*Te)} from you`:""].filter(Boolean).join(" · ")}</p><div class="acts"><button class="main" data-fly="${m.id}">${w?"Fly it":"Go there"}</button>${w?`<button data-watch="${m.id}">Watch</button>`:""}<button data-share="${m.id}">Share</button>${m.t.mine?`<button data-drop="${m.id}">Delete</button>`:""}</div>`:""}</li>`},u=m=>{const p=m.filter(x=>!x.t.course).length,w=m.length-p;return[w?`${w} ribbon${w===1?"":"s"}`:"",p?`${p} note${p===1?"":"s"}`:""].filter(Boolean).join(" and ")},f=a.length?null:n.reduce((m,p)=>!m||cn(p.own,t.up)<cn(m.own,t.up)?p:m,null),d=this.pin?co(this.pin):null;this.list.innerHTML=`${d?`<div class="spot"><p><b>${Math.abs(d.lat).toFixed(2)}° ${d.lat<0?"S":"N"}, ${Math.abs(d.lon).toFixed(2)}° ${d.lon<0?"W":"E"}</b></p><button class="main" id="there">Fly from here</button></div>`:""}<h3>${a.length?`${u(a)} in view`:n.length?"Nothing in view":"Nothing to show"}</h3>${f?`<p>The nearest is <button class="to" data-pick="${f.id}">${uh(hl(f.t))}</button>, ${El(cn(f.own,t.up)*Te)} away.</p>`:""}${n.length?"":`<p>${this.filter==="mine"?"You have kept none yet. Fly something, then press CON.":this.filter==="notes"?"No notes yet. Press YELL in the air to leave one.":"You have flown everything there is."}</p>`}<ul>${l.map(h).join("")}</ul>${a.length>40?`<p>And ${a.length-40} more. Go nearer to see them.</p>`:""}<p class="fine">The game’s own, yours, and those sent to you by link. Nobody else’s show up here yet.</p>`,(this.chosen||d)&&(this.list.scrollTop=0);const g=(m,p)=>this.list.querySelectorAll(`[data-${m}]`).forEach(w=>{w.onclick=()=>p(w.dataset[m],w)});g("pick",m=>{m===this.chosen?(this.chosen=null,this.level=-99,this.listed="",this.write(),this.touch()):this.pick(m),this.write(),this.list.querySelector(`[data-pick="${m}"]`)?.focus({preventScroll:!0})}),g("fly",m=>this.dive(m,()=>this.do_.fly(m))),g("watch",m=>this.dive(m,()=>this.do_.watch(m))),g("share",m=>this.do_.share(m)),g("drop",(m,p)=>{p.dataset.sure?(this.do_.drop(m),this.reload(),this.write()):(p.dataset.sure="1",p.textContent="Delete for good")});const v=this.list.querySelector("#there");v&&d&&(v.onclick=()=>this.go({...d,h:Math.min(this.orb.h,9e3)},()=>this.do_.from(d)))}dive(t,e){const n=this.marks.find(a=>a.id===t);if(!n)return;const s=co(n.own);this.go({...s,h:Math.min(this.orb.h,5e3)},e)}big(t){return t.line?Rd(12,40,t.wide*Te*2/this.orb.scale):0}frame(t,e=!1){if(this.closed)return;const n=this.orb;if(this.trip){const o=this.trip;if(o.t+=t/o.v.secs,n.set(o.v.at(Math.min(1,o.t))),this.dirty=!0,this.still=0,o.t>=1&&(this.trip=null,this.still=9,o.then?.(),this.closed))return}else if(!this.held.size&&Math.hypot(...this.slide)>6){n.drag([0,0],[this.slide[0]*t,this.slide[1]*t]);const o=Math.exp(-t*4.5);this.slide=[this.slide[0]*o,this.slide[1]*o],this.touch()}if(this.still+=t,this.still>.18&&!this.held.size&&this.write(),!this.dirty&&!this.ball.busy)return;this.dirty=!1;const s=Math.round(Math.log2(n.h)*2);if(s!==this.level){this.level=s;const o=this.marks.map((c,h)=>h).filter(c=>this.kept(this.marks[c])&&this.marks[c].id!==this.chosen),l=Rb(o.map(c=>this.marks[c].own),Math.min(.5,Ob*2**(s/2)/n.f/Te));this.marks.forEach((c,h)=>{c.lead=h,c.n=1}),l.forEach((c,h)=>{this.marks[o[h]].lead=o[c],h!==c&&this.marks[o[c]].n++})}const a=1-Math.exp(-t*9),r=(o,l)=>{const c=o+(l-o)*a;return Math.abs(l-c)<.004?l:(this.dirty=!0,c)};this.marks.forEach((o,l)=>{const c=this.marks[o.lead],h=cn(o.now,c.own)*Te/n.scale;o.on=r(o.on,this.kept(o)?1:0),h>.3?(o.now=ca([o.now[0]+(c.own[0]-o.now[0])*a,o.now[1]+(c.own[1]-o.now[1])*a,o.now[2]+(c.own[2]-o.now[2])*a]),this.dirty=!0):o.now=c.own,o.dot=r(o.dot,o.lead===l||h>3?1:0),o.at=n.see(o.now)}),this.ball.update(n,this.ratio,t),!e&&(this.picture.plain(this.ball.scene,this.ball.camera),this.draw(r))}draw(t){const e=this.ctx,n=this.orb,s=this.sky.width/n.w;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,n.w,n.tall),e.lineJoin=e.lineCap="round";for(const c of[...this.marks].sort((h,u)=>+(h.id===this.chosen)-+(u.id===this.chosen)))this.line(e,c);const a=this.do_.you();if(a){const c=n.see(Fi(a.at.lon,a.at.lat));c.front&&(e.save(),e.translate(c.x,c.y),e.rotate(a.deg*Math.PI/180),e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fillStyle=Hr,e.strokeStyle=bs,e.lineWidth=2,e.stroke(),e.fill(),e.restore())}if(this.pin){const c=n.see(this.pin);e.strokeStyle=bs,e.lineWidth=6,e.beginPath(),e.arc(c.x,c.y,9,0,7),e.stroke(),e.strokeStyle=Hr,e.lineWidth=3,e.stroke()}const r=this.marks.filter((c,h)=>c.at.front&&c.lead===h&&c.on>.5).map(c=>[c.at.x-11,c.at.y-9,c.at.x+11,c.at.y+9]).concat(this.shut),o=c=>!r.some(h=>h[0]<c[2]&&c[0]<h[2]&&h[1]<c[3]&&c[1]<h[3]);e.font=zb,e.textBaseline="middle";const l=this.marks.map((c,h)=>({m:c,i:h})).sort((c,h)=>+(h.m.id===this.chosen)-+(c.m.id===this.chosen)||h.m.n-c.m.n);for(const{m:c,i:h}of l){if(c.on<.01||!c.at.front){c.name&&(c.name=0);continue}const{x:u,y:f}=c.at,d=c.n>1?14:Fb,g=hl(c.t),v=c.n>1?`${Cd(g)} and ${c.n-1} more`:Cd(g);let m=null;if(c.lead===h&&this.kept(c)){const w=e.measureText(v).width,x=[d+6,0],y=[-d-6-w,0],_=[-w/2,-d-13],S=[-w/2,d+13];let E=[x,y,S,_];if(this.big(c)>.3){const R=n.see(c.mid);E=R.x>u?[y,R.y>f?_:S]:[x,R.y>f?_:S]}for(const[R,b]of E){const M=u+R,T=f+b,P=[M-3,T-9,M+w+3,T+9];if(M>6&&M+w<n.w-6&&o(P)){m=[R,b],r.push(P);break}}}c.name=t(c.name,m===null?0:1),m!==null&&this.sat.set(c.id,[...m,v]);const p=this.sat.get(c.id);c.name>.01&&p&&(e.globalAlpha=c.name*c.on,e.lineWidth=4,e.strokeStyle="rgba(13,27,51,.85)",e.strokeText(p[2],u+p[0],f+p[1]),e.fillStyle=Br,e.fillText(p[2],u+p[0],f+p[1])),e.globalAlpha=c.on*c.dot,this.spot(e,c,u,f,d),e.globalAlpha=1}}shut=[];sat=new Map;spot(t,e,n,s,a){const r=e.id===this.chosen;if(t.beginPath(),t.arc(n,s,a+2,0,7),t.fillStyle=bs,t.fill(),e.n>1){t.beginPath(),t.arc(n,s,a,0,7),t.fillStyle=Br,t.fill(),t.fillStyle=bs,t.textAlign="center",t.fillText(String(e.n),n,s+.5),t.textAlign="left";return}if(e.t.course){const o=Mn[e.t.post.dye]??Mn[0];t.save(),t.beginPath(),t.arc(n,s,a,0,7),t.clip(),o.bands.forEach((l,c)=>{t.fillStyle=Pd(o.does===4?c%2?1118481:16777215:l),t.fillRect(n-a+c*2*a/7,s-a,2*a/7+.5,2*a)}),t.restore()}else{t.beginPath(),t.arc(n,s,a,0,7),t.fillStyle=Hr,t.fill(),t.fillStyle=bs;for(const o of[-3.5,0,3.5])t.beginPath(),t.arc(n+o,s,1.2,0,7),t.fill()}t.beginPath(),t.arc(n,s,a,0,7),t.lineWidth=r?3:1.6,t.strokeStyle=r?Hr:Br,t.stroke()}line(t,e){const n=this.orb,s=this.big(e)*e.on,a=e.line,r=e.px;if(!a||!r||s<.01)return;const o=n.see(e.mid),l=e.wide*Te/n.scale+30;if(!o.front||o.x+l<0||o.x-l>n.w||o.y+l<0||o.y-l>n.tall){r.fill(1e6);return}const c=e.t.post.flight,h=[],u=a.length/3,f=[];for(let R=0;R<a.length;R+=3){const b=n.see([a[R],a[R+1],a[R+2]]);r[R/3*2]=b.x,r[R/3*2+1]=b.y;const M=f.length;(!M||R===a.length-3||Math.hypot(b.x-f[M-2],b.y-f[M-1])>2.5)&&(f.push(b.x,b.y),h.push(c.ink?vM(c,Math.round(R/3*(c.n-1)/Math.max(1,u-1)),e.t.post.dye):e.t.post.dye))}if(f.length<4)return;const d=f.length/2,g=e.id===this.chosen,v=3+4*Rd(40,260,l*2)+(g?1.5:0),m=[];for(let R=0;R<d;R++){const b=Math.max(0,R-1),M=Math.min(d-1,R+1),T=f[M*2]-f[b*2],P=f[M*2+1]-f[b*2+1],k=Math.hypot(T,P)||1;m.push(-P/k,T/k)}const p=[];for(let R=0;R+1<d;R++){const b=h[R],M=p.at(-1);M&&M[2]===b?M[1]=R+1:p.push([R,R+1,b])}const w=(R,[b,M])=>{t.beginPath();for(let T=b;T<=M;T++){const P=f[T*2]+m[T*2]*R,k=f[T*2+1]+m[T*2+1]*R;T>b?t.lineTo(P,k):t.moveTo(P,k)}t.stroke()};t.globalAlpha=s,t.lineCap="butt";for(const R of p)if(R[2]!==ks){t.strokeStyle=g?Br:bs,t.lineWidth=v+(g?4:3),w(0,R);const b=Mn[R[2]]??Mn[0];b.does===4?(t.strokeStyle="#fff",t.lineWidth=v,w(0,R),t.strokeStyle="#111",t.setLineDash([v,v]),w(0,R),t.setLineDash([])):b.bands.forEach((M,T)=>{t.strokeStyle=Pd(M),t.lineWidth=v/7+.5,w((T-3)*v/7,R)})}const x=f[d*2-2],y=f[d*2-1],_=m[d*2-1],S=-m[d*2-2],E=v+3;t.beginPath(),t.moveTo(x+_*E*1.5,y+S*E*1.5),t.lineTo(x-S*E,y+_*E),t.lineTo(x+S*E,y-_*E),t.closePath(),t.lineWidth=2,t.strokeStyle=bs,t.stroke(),t.fillStyle=Br,t.fill(),t.globalAlpha=1,t.lineCap="round"}get state(){return{...this.orb.spot,whole:this.orb.whole,pieces:this.ball.count,busy:this.ball.busy||this.dirty||!!this.trip,chosen:this.chosen,dots:this.marks.filter((t,e)=>t.lead===e&&t.on>.5).map(t=>({id:t.id,name:hl(t.t),n:t.n,...t.at,named:t.name,big:this.big(t)}))}}dispose(){this.closed=!0;for(const t of this.off)t();this.ball.dispose(),this.sky.width=this.sky.height=0,this.root.innerHTML="",this.root.hidden=!0}}const Cd=i=>{const t=[...i];return t.length>26?`${t.slice(0,25).join("")}…`:i},Pd=i=>`#${i.toString(16).padStart(6,"0")}`,kd=i=>{const t=[];for(let e=0;e<i.line.length;e+=15)t.push([i.line[e],i.line[e+1],i.line[e+2]]);return t},Ti=Math.PI/180,gn="#fffaf0",ai="#ffc42e",Ld="#fffaf08c";function Hb(i,t){const e=i.aero,n=Math.sqrt(2*e.mass*9.81/(1.225*e.area*(e.cl0+e.cla*e.stall*.93))),s=Math.max(Bl(i,300),Bl(i,i.high))*1.08;return t?{stall:n,normal:Math.min(i.start*1.25,s*.86),end:s}:{stall:i.arcade.stall,normal:i.arcade.full,end:i.arcade.boost*1.08}}const Gb=i=>{const t=10**Math.floor(Math.log10(i/5)),e=i/5/t;return(e>5?10:e>2?5:e>1?2:1)*t},Id=i=>Math.atan(i/12)*2/Math.PI;class Vb{constructor(t){this.canvas=t,this.g=t.getContext("2d")}now={speed:0,bank:0,pitch:0,alt:0,turn:0,ball:0,course:0,climb:0,mach:0};g;was=null;r=0;px=0;speeds={stall:0,normal:1,end:1};suit(t,e){this.speeds=Hb(t,e),this.was=null}read(t,e){const n=this.now,s=Oe(t.q),a=kn(t.q),r=ms(t.q),o=xa(t.q);n.speed=Io(t),n.alt=t.at.alt,n.course=o,n.climb=t.v[1],n.mach=t.real?.mach??n.speed/340,n.pitch=Math.asin(Math.max(-1,Math.min(1,s[1])))/Ti,n.bank=Math.atan2(-a[1],r[1])/Ti;const l=this.was===null||e<=0?n.turn:Math.max(-60,Math.min(60,((o-this.was+540)%360-180)/e)),c=1-Math.exp(-e*6);return this.was=o,n.turn+=(l-n.turn)*c,n.ball+=(Math.max(-1,Math.min(1,(t.real?.slip??0)/.2))-n.ball)*c,n}draw(){const t=this.now,e=this.canvas,n=e.clientWidth,s=Math.min(3,devicePixelRatio||1);if(!n)return;this.px!==n*s&&(this.px=n*s,e.width=Math.round(n*s),e.height=Math.round(e.clientHeight*s));const a=this.g,r=n/3,o=this.r=r/2-2;a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,n,e.clientHeight),a.textAlign="center",a.textBaseline="middle";const l=(c,h)=>{a.save(),a.translate(r*(c%3+.5),r*(Math.floor(c/3)+.5)),a.beginPath(),a.arc(0,0,o,0,7),a.fillStyle="#0d1b33cc",a.fill(),h(),a.beginPath(),a.arc(0,0,o,0,7),a.lineWidth=1.4,a.strokeStyle="#fffaf07a",a.stroke(),a.restore()};l(0,()=>this.speed(t)),l(1,()=>this.horizon(t)),l(2,()=>this.height(t)),l(3,()=>this.turning(t)),l(4,()=>this.heading(t)),l(5,()=>this.climb(t))}line(t,e,n,s,a,r){const o=this.g;o.beginPath(),o.moveTo(t,e),o.lineTo(n,s),o.lineWidth=a,o.lineCap="round",o.strokeStyle=r,o.stroke()}ray(t,e,n,s,a){const r=Math.sin(t*Ti)*this.r,o=-Math.cos(t*Ti)*this.r;this.line(r*e,o*e,r*n,o*n,s,a)}figure(t,e,n,s=""){const a=this.g,r=Math.max(9.5,this.r*.4);a.font=`700 ${r}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;const o=a.measureText(t).width+3;a.fillStyle="#0d1b33d9",a.fillRect(e-o/2,n-r*.52,o,r),a.fillStyle=gn,a.fillText(t,e,n),s&&(a.fillStyle=Ld,a.font=`600 ${Math.max(6.5,r*.62)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`,a.fillText(s,e,n+r*.86))}hub(){const t=this.g;t.beginPath(),t.arc(0,0,2,0,7),t.fillStyle=gn,t.fill()}speed(t){const{stall:e,normal:n,end:s}=this.speeds,a=this.g,r=c=>-140+280*Math.min(1,c/s),o=(c,h,u)=>{a.beginPath(),a.arc(0,0,this.r*.9,(r(c)-90)*Ti,(r(h)-90)*Ti),a.lineWidth=this.r*.11,a.lineCap="butt",a.strokeStyle=u,a.stroke()};o(0,e,"#e5352b"),o(e,n,"#34c759"),o(n,s,ai);const l=Gb(s*to);for(let c=0;c<=s*to;c+=l)this.ray(r(c/to),.68,.82,1.2,gn);this.ray(r(t.speed),-.12,.76,1.8,gn),this.hub(),this.figure(String(Math.round(t.speed*to)),0,this.r*.42,t.mach<.75?"kt":`M ${t.mach.toFixed(2)}`)}horizon(t){const e=this.g,n=this.r,s=n/26;e.save(),e.beginPath(),e.arc(0,0,n,0,7),e.clip(),e.rotate(-t.bank*Ti);const a=Math.max(-n*.86,Math.min(n*.86,t.pitch*s));e.fillStyle="#3f8fdc",e.fillRect(-n*2,-n*3,n*4,n*3+a),e.fillStyle="#8a5a34",e.fillRect(-n*2,a,n*4,n*3),this.line(-n*2,a,n*2,a,1.4,gn);for(let r=Math.round(t.pitch/10)-2,o=0;o<5;o++,r++)if(r){const l=r%2?.18:.34,c=(t.pitch-r*10)*s;Math.abs(c)<n*.75&&Math.abs(r)<10&&this.line(-n*l,c,n*l,c,1,"#fffaf0c0")}this.ray(0,.8,1,1.8,gn),e.restore();for(const r of[-60,-30,0,30,60])this.ray(r,.9,1,1.2,r?gn:ai);this.line(-n*.62,0,-n*.24,0,2.4,ai),this.line(n*.24,0,n*.62,0,2.4,ai),e.beginPath(),e.arc(0,0,1.8,0,7),e.fillStyle=ai,e.fill()}height(t){for(let e=0;e<10;e++)e!==5&&this.ray(e*36,.8,.95,e?1:1.8,gn);this.ray(t.alt*$a/1e4*360,-.1,.46,3,ai),this.ray(t.alt*$a/1e3*360,-.14,.78,1.7,gn),this.hub(),this.figure((Math.round(t.alt*$a/10)*10).toLocaleString("en"),0,this.r*.44,"ft")}turning(t){const e=this.g,n=this.r,s=Math.max(-50,Math.min(50,t.turn/3*20));for(const o of[-1,1])this.ray(90*o,.82,.97,1.4,Ld),this.ray(90*o+20*o,.82,.97,1.8,gn);e.save(),e.translate(0,-n*.1),e.rotate(s*Ti),this.line(-n*.66,0,n*.66,0,2.2,ai),this.line(0,0,0,-n*.24,2,ai),e.beginPath(),e.arc(0,0,n*.12,0,7),e.fillStyle=ai,e.fill(),e.restore();const a=n*.52;e.beginPath(),e.lineCap="round",e.moveTo(-n*.42,a-n*.05),e.quadraticCurveTo(0,a+n*.1,n*.42,a-n*.05),e.lineWidth=n*.27,e.strokeStyle="#fffaf045",e.stroke();for(const o of[-1,1])this.line(o*n*.14,a-n*.12,o*n*.14,a+n*.16,1,gn);const r=t.ball*.42;e.beginPath(),e.arc(r*n,a+n*(.03-.4*r*r),n*.105,0,7),e.fillStyle=gn,e.fill()}heading(t){const e=this.g,n=this.r;e.save(),e.rotate(-t.course*Ti),e.font=`700 ${Math.max(8,n*.32)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;for(let s=0;s<360;s+=30)s%90?this.ray(s,.78,.94,1,gn):(e.save(),e.rotate(s*Ti),e.fillStyle=s?gn:ai,e.fillText("NESW"[s/90],0,-n*.72),e.restore());e.restore(),e.beginPath(),e.moveTo(0,-n*.5),e.lineTo(-n*.12,-n*.3),e.lineTo(n*.12,-n*.3),e.closePath(),e.fillStyle=ai,e.fill(),this.figure(String(Math.round(t.course)%360).padStart(3,"0"),0,n*.06)}climb(t){for(const n of[-100,-30,-10,0,10,30,100])this.ray(-90+Id(n)*165,.78,.95,n?1.1:2,n?gn:ai);this.ray(-90+Id(t.climb)*165,-.12,.74,1.8,gn),this.hub();const e=Math.round(t.climb*$a*60/100)/10;this.figure(`${e>0?"+":e<0?"−":""}${Math.abs(e)<10?Math.abs(e).toFixed(1):Math.round(Math.abs(e))}`,this.r*.4,-this.r*.08,"×1000")}}class Wb{constructor(t,e,n,s,a={win:window,doc:document}){this.pad=t,this.knob=e,this.button=n,this.onOdd=s,this.win=a.win,this.doc=a.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const r of["touchstart","touchend","touchcancel"])this.doc.addEventListener(r,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),n.addEventListener("pointerdown",this.onStompDown),n.addEventListener("pointerup",this.onStompUp),n.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let e=0;e<t.touches.length;e++){const n=t.touches[e].target;if(n===this.pad||this.pad.contains(n))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const e=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(e)&&this.pad.releasePointerCapture(e)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const e=this.pad.getBoundingClientRect();let n=(t.clientX-(e.left+e.width/2))/this.radius,s=(t.clientY-(e.top+e.height/2))/this.radius;const a=Math.hypot(n,s);a>1&&(n/=a,s/=a),this.x=n,this.y=-s,this.knob.style.transform=`translate(${n*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}function qb(i,t,e){const n=(l,c)=>Math.sign(l)*Math.min(1,Math.abs(l))**c,s=Math.max(Math.abs(i),Math.abs(t)),a=Math.abs(i)>.5?Math.max(0,Math.min(1,(Math.abs(t/i)-.3)/.35)):1,r=Math.min(1,(Math.abs(i)-.5)/.3),o=1-Math.max(0,r)*(1-a);return[n(i*1.12,1.5),n(s?t*Math.hypot(i,t)/s:0,e?1.2:1.5)*o]}class ul{x=0;v=0;hold(t){return this.v=0,this.x=t}free(t,e=0){const n=this.x-e,s=this.v+fh*n,a=Math.exp(-fh*t);return this.v=(this.v-fh*t*s)*a,this.x=e+(n+s*t)*a,Math.abs(this.x-e)<.003&&Math.abs(this.v)<.1&&(this.x=e,this.v=0),this.x}pad(t,e){return t*this.x<0||Math.abs(t)>=Math.abs(this.x)?this.hold(t):this.free(e,t)}}const fh=16;class $b{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};onPad=()=>{};head=[0,0];pressed=[!1,!1];rolls=new ul;pulls=new ul;knob=[new ul,new ul];drawn="";constructor(t){const e=l=>t.querySelector(l);this.stick=new Wb(e("#stick"),document.createElement("i"),document.createElement("button"));const n=e("#stick"),s=e("#knob"),a=(n.clientWidth/2||60)*.6;this.draw=()=>{const l=this.stick.sample(),[c,h]=l.confidence?[l.x,l.y]:[this.knob[0].x,this.knob[1].x],u=c||h?`translate(${(c*a).toFixed(1)}px, ${(-h*a).toFixed(1)}px)`:"";u!==this.drawn&&(s.style.transform=this.drawn=u)},this.slides(e("#rudder"),e("#lever"));const r=l=>/^(INPUT|TEXTAREA|SELECT)$/.test(l.target?.tagName??"");window.addEventListener("keydown",l=>{r(l)||l.metaKey||l.ctrlKey||l.altKey||(/^(Arrow|Space)/.test(l.code)&&l.preventDefault(),l.repeat||this.onKey(l.code),this.keys.add(l.code))}),window.addEventListener("keyup",l=>this.keys.delete(l.code));const o=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});for(const l of t.querySelectorAll("[data-hold]")){const c=l.dataset.hold;l.addEventListener("pointerdown",h=>{h.preventDefault(),this.held.add(c),l.classList.add("on");try{l.setPointerCapture(h.pointerId)}catch{}});for(const h of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(h,()=>{this.held.delete(c),l.classList.remove("on")});l.addEventListener("contextmenu",h=>h.preventDefault())}}slides(t,e){const n=(s,a,r)=>{let o=null;s.addEventListener("pointerdown",c=>{c.preventDefault(),o=c.pointerId,s.classList.add("on");try{s.setPointerCapture(o)}catch{}a(c,s.getBoundingClientRect())}),s.addEventListener("pointermove",c=>{c.pointerId===o&&a(c,s.getBoundingClientRect())});const l=()=>{o!==null&&(o=null,s.classList.remove("on"),r())};for(const c of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(c,h=>{h.pointerId===o&&l()});for(const c of["touchend","touchcancel"])window.addEventListener(c,h=>{[...h.touches].some(u=>s.contains(u.target))||l()});window.addEventListener("blur",l),s.addEventListener("contextmenu",c=>c.preventDefault())};n(t,(s,a)=>{const r=Math.max(-1,Math.min(1,((s.clientX-a.left)/a.width-.5)*2.5));this.foot=Math.sign(r)*Math.abs(r)**1.3},()=>{this.foot=0}),n(e,(s,a)=>{this.lever=Math.max(0,Math.min(1,1-(s.clientY-a.top-16)/(a.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),e.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};draw=()=>{};read(t){const e=(...p)=>p.some(w=>this.keys.has(w)),n=this.stick.sample(),s={...$w};let a=(e("ArrowRight","KeyD")?1:0)-(e("ArrowLeft","KeyA")?1:0),r=(e("ArrowUp","KeyW")?1:0)-(e("ArrowDown","KeyS")?1:0),o=(e("KeyE")?1:0)-(e("KeyQ")?1:0),l=(e("KeyC","Period")?1:0)-(e("KeyZ","Comma")?1:0),c=e("ShiftLeft","ShiftRight")||this.held.has("boost"),h=e("KeyX")||this.held.has("brake"),u=e("Space","KeyF")||this.held.has("fire");e("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),e("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7),d=!!n.confidence;let g=d||!!r;if(d){this.knob[0].hold(n.x),this.knob[1].hold(n.y);const[p,w]=qb(n.x,n.y,this.real);this.rolls.hold(p),this.pulls.hold(w)}else this.knob[0].free(t),this.knob[1].free(t);let v=!1;const m=[...navigator.getGamepads?.()??[]].find(p=>p?.connected);if(m){const p=(y=0)=>Math.abs(y)<.12?0:y,w=p(m.axes[0]),x=p(m.axes[1]);(w||x)&&!d&&(this.rolls.pad(w*.92,t),this.pulls.pad(-x,t),g=!!x,v=!0),l||=p(m.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((m.buttons[7]?.value??0)-(m.buttons[6]?.value??0))*t*.7))),o||=(m.buttons[5]?.pressed?1:0)-(m.buttons[4]?.pressed?1:0),c||=(m.buttons[7]?.value??0)>.3,h||=(m.buttons[6]?.value??0)>.3,u||=!!m.buttons[0]?.pressed}if(m){const p=w=>!!m.buttons[w]?.pressed;this.head=[(p(15)?1:0)-(p(14)?1:0),(p(12)?1:0)-(p(13)?1:0)],[[10,"cam"],[11,"ahead"]].forEach(([w,x],y)=>{p(w)&&!this.pressed[y]&&this.onPad(x),this.pressed[y]=p(w)})}if(!d&&!v)for(const[p,w]of[[this.rolls,a*.9],[this.pulls,r]])w?p.hold(p.x+(w-p.x)*f):p.free(t);if(a=this.rolls.x,r=g||!this.real?this.pulls.x:0,s.roll=o||Math.max(-1,Math.min(1,a)),s.pitch=this.pull?-r:r,s.yaw=l,s.throttle=this.throttle,s.boost=c,s.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((e("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(e("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const p=this.foot||l;this.feet+=(p-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),s.yaw=this.feet,s.throttle=this.lever,s.boost=!1,s.brake=e("KeyB")||this.held.has("brake")||!!m?.buttons[1]?.pressed}return s}}const zm="Place search: Nominatim, © OpenStreetMap contributors",Xb=84.5,Yb=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function jb(i){const t=Yb.exec(i);if(!t)return null;const e=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),n=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(e)<=90&&Math.abs(n)<=180?{label:`${e.toFixed(4)}, ${n.toFixed(4)}`,lat:e,lon:n,wide:0}:null}let Dd=0;async function Kb(i){const t=jb(i);if(t)return[t];const e=Date.now(),n=Math.max(e,Dd+1100);Dd=n,n>e&&await new Promise(a=>setTimeout(a,n-e));const s=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`the place search answered ${s.status}`);return(await s.json()).map(a=>{const r=(a.boundingbox??[]).map(Number),o=Number(a.lat),l=r.length===4&&r.every(Number.isFinite)?Math.hypot((r[1]-r[0])*111320,(r[3]-r[2])*111320*Math.cos(o*Math.PI/180)):0;return{label:a.display_name,lat:o,lon:Number(a.lon),wide:l}}).filter(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lon))}function mc(){try{return JSON.parse(qt.get("went","[]")).filter(i=>typeof i.label=="string"&&Number.isFinite(i.lat)&&Number.isFinite(i.lon))}catch{return[]}}function Zb(i){qt.set("went",JSON.stringify([i,...mc().filter(t=>t.label!==i.label)].slice(0,4)))}const Ud=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],wi=Math.PI/180,sr=Math.PI*2,Uu=i=>(i%sr+sr)%sr;function Bm(i,t,e){const n=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(i),s=-Math.cos(t)*Math.sin(i),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(i);return{alt:Math.asin(Math.max(-1,Math.min(1,n))),az:Uu(Math.atan2(s,a)),hour:Uu(i+Math.PI)/sr*24}}function Hm(i){const t=i/864e5+24405875e-1-2451545,e=(280.46+.9856474*t)*wi,n=(357.528+.9856003*t)*wi,s=e+(1.915*Math.sin(n)+.02*Math.sin(2*n))*wi,a=(23.439-4e-7*t)*wi;return{ra:Math.atan2(Math.cos(a)*Math.sin(s),Math.cos(s)),dec:Math.asin(Math.sin(a)*Math.sin(s)),d:t}}function Cl(i,t,e){const{ra:n,dec:s,d:a}=Hm(i);return Bm(Uu((280.46062+360.98564737*a+e)*wi-n+Math.PI)-Math.PI,s,t*wi)}function ho(i,t,e){return{...Bm((i-12)/24*sr,e===void 0?0:Hm(e).dec,(Math.abs(t)<5?t<0?-5:5:t)*wi),hour:i}}const Nd=i=>[Math.sin(i.az)*Math.cos(i.alt),Math.sin(i.alt),-Math.cos(i.az)*Math.cos(i.alt)];function Jb(i){const t=Math.round(i.alt/wi),e=["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(i.az/sr*8)%8];return t<-9?"night":t<=0?i.hour<12?"first light":"dusk":`sun ${t}° up in the ${e}`}function fl(i,t,e,n){let s=12,a=n?24:0;if(ho(s,t,e).alt<i*wi)return s;if(ho(a,t,e).alt>i*wi)return a===24?23.99:a;for(let r=0;r<24;r++){const o=(s+a)/2;ho(o,t,e).alt>i*wi?s=o:a=o}return(s+a)/2}const As=[{name:"Lowest",sharp:.85,msaa:0,shades:0,shade:512,cloud:5,steps:10,shafts:0,bounce:0,reach:1700,plenty:.4,city:3800,drops:500},{name:"Low",sharp:1,msaa:2,shades:2,shade:768,cloud:4,steps:12,shafts:6,bounce:0,reach:2100,plenty:.6,city:4600,drops:900},{name:"Medium",sharp:1.25,msaa:4,shades:3,shade:1024,cloud:4,steps:16,shafts:9,bounce:1,reach:2500,plenty:.8,city:5200,drops:1600},{name:"High",sharp:1.6,msaa:4,shades:3,shade:1536,cloud:4,steps:22,shafts:14,bounce:.6,reach:2800,plenty:1,city:5600,drops:2600},{name:"Ultra",sharp:2,msaa:4,shades:3,shade:2048,cloud:3,steps:32,shafts:22,bounce:.35,reach:3200,plenty:1,city:6400,drops:4e3}];class Qb{constructor(t,e=As.length-1){this.level=t,this.most=e}frames=[];span=0;bad=0;good=0;burnt=As.map(()=>-1e9);now=0;frame(t){if(t>400)return this.frames=[],this.span=0,this.level;if(this.frames.push(t),this.span+=t,this.now+=t/1e3,this.span<1500)return this.level;const e=[...this.frames].sort((s,a)=>s-a),n=e[Math.floor(e.length*.66)];return this.frames=[],this.span=0,n>27?(this.good=0,++this.bad>=(n>45?1:2)&&this.level>0&&(this.burnt[this.level]=this.now,this.level--,this.bad=0)):(this.bad=0,n<18.5?++this.good>=10&&this.level<this.most&&this.now-this.burnt[this.level+1]>180&&(this.level++,this.good=0):this.good=0),this.level}}const ri=i=>({cover:0,base:1300,top:2300,thick:1,tower:.45,soft:0,anvil:0,mid:0,cells:1,cirrus:.4,veil:0,haze:1,fog:0,deep:90,rain:0,snow:0,storm:0,wind:6,wet:0,white:0,...i}),Nu=[{id:"clear",name:"Clear",w:ri({cirrus:0})},{id:"high",name:"Mares’ tails",w:ri({cirrus:.85})},{id:"veil",name:"A ring round the sun",w:ri({cirrus:.35,veil:1,haze:1.2})},{id:"mackerel",name:"Mackerel sky",w:ri({mid:.7,cirrus:.3})},{id:"fair",name:"Fair",w:ri({cover:.4,top:2700,tower:.35,cirrus:.3})},{id:"towers",name:"Towering cloud",w:ri({cover:.6,base:1100,top:7200,tower:.75,thick:1.2,cirrus:.2,haze:1.3,wind:9})},{id:"broken",name:"Broken cloud",w:ri({cover:.68,base:1100,top:2900,tower:.3,mid:.4,cirrus:.25,haze:1.3,wind:10})},{id:"overcast",name:"Overcast",w:ri({cover:.97,base:900,top:3500,tower:.4,cirrus:.2,haze:2.2,wind:8})},{id:"rain",name:"Rain",w:ri({cover:1,base:1e3,top:5e3,thick:1.3,tower:.25,soft:.6,mid:.7,cells:0,cirrus:0,haze:5,rain:.75,wet:1,wind:11})},{id:"storm",name:"Thunderstorm",w:ri({cover:.95,base:1100,top:11800,thick:1.6,tower:1,anvil:1,cirrus:.4,haze:5,rain:1,storm:1,wet:1,wind:17})},{id:"snow",name:"Snow",w:ri({cover:1,base:900,top:3900,thick:.9,tower:.2,soft:.8,mid:.6,cells:0,cirrus:0,haze:9,snow:1,white:1,wind:5})},{id:"fog",name:"Low fog",w:ri({cover:0,base:1500,cirrus:.5,haze:1.6,fog:.0055,deep:75,wind:2,wet:.25})}];function t3(i){const t=[],e=i.top-i.base;return i.fog>.001&&t.push("fog"),i.cover>.12&&t.push(i.storm>.3||i.anvil>.5?"cumulonimbus":i.rain+i.snow>.25&&i.soft>.3?"nimbostratus":i.soft>.5?"stratus":e>3200&&i.cover<.9?"towering cumulus":i.cover>.62?"stratocumulus":"cumulus"),i.mid>.12&&t.push(i.cells>.5?"altocumulus":"altostratus"),i.veil>.3&&t.push("cirrostratus"),i.cirrus>.12&&t.push("cirrus"),t}const uo=i=>({...(Nu.find(t=>t.id===i)??Nu.find(t=>t.id==="fair")).w}),e3={wet:9,white:14,cover:7,base:9,top:9,tower:8,soft:8,anvil:9,mid:8,cells:8,cirrus:8,veil:8};function n3(i,t,e){for(const n of Object.keys(i)){const s=t[n]-i[n];i[n]=Math.abs(s)<1e-6?t[n]:i[n]+s*(1-Math.exp(-e/(e3[n]??5)))}}class i3{constructor(t=7){this.seed=t}flash=0;az=0;far=3e3;next=4;left=0;last=-9;now=0;target=0;roll(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}step(t,e,n=!1){this.now+=e;let s=!1;t>.3&&(this.next-=e)<=0&&(this.left=1+Math.floor(this.roll()*2),this.next=4+this.roll()*11,this.az=this.roll()*6.283,this.far=900+7e3*this.roll()**2,s=!0),this.left>0&&this.now-this.last>.36&&(this.left--,this.last=this.now,this.target=(.55+.45*this.roll())*t*(n?.3:1));const a=this.now-this.last<.1?this.target:0;return this.flash+=(a-this.flash)*(1-Math.exp(-e/(a>this.flash?.05:.16))),s}}const s3="Weather as it is there: Open-Meteo.com (CC BY 4.0)",a3="weather_code,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,snow_depth,temperature_2m,wind_speed_10m,wind_direction_10m,relative_humidity_2m",Ba=.5,Gr=2,Fd=900,Zs=(i,t,e)=>Math.max(t,Math.min(e,i)),Od=i=>Ba*2**Math.round(Math.log2(1/Math.max(.09,Math.cos(i*Math.PI/180))));function r3(i){const t=i.current,e=(n,s=0)=>typeof t[n]=="number"&&Number.isFinite(t[n])?t[n]:s;return{code:e("weather_code"),low:e("cloud_cover_low")/100,mid:e("cloud_cover_mid")/100,high:e("cloud_cover_high")/100,sight:e("visibility",25e3),lying:e("snow_depth"),temp:e("temperature_2m",15),wind:e("wind_speed_10m",15)/3.6,from:e("wind_direction_10m",250),damp:e("relative_humidity_2m",60)/100,ground:Number(i.elevation)||0,time:String(t.time??"")}}function o3(i){const t={51:.2,53:.3,55:.42,56:.25,57:.4,61:.42,63:.7,65:1,66:.5,67:.8,80:.45,81:.75,82:1,95:.9,96:1,99:1},e={71:.4,73:.7,75:1,77:.3,85:.5,86:1};return[t[i]??0,e[i]??0,i>=96?1:i===95?.75:0]}function l3(i){const[t,e,n]=o3(i.code),s=i.code>=80&&i.code<=86,a=t+e>.35&&!n&&!s,r=Zs((1-i.damp)*100*25,350,2600),o=i.low>.85&&!n&&!s,l=(f,d,g)=>{const v=Zs((g-f)/(d-f),0,1);return v*v*(3-2*v)},c=i.low<.04?0:Zs(.24+.74*i.low,0,1),h=t+e+n===0,u=i.code===45||i.code===48||h&&i.sight<1500;return{...uo("clear"),cover:s?Zs(c,.6,.85):n||a||t>.5?Math.max(c,.92):c,base:r,top:r+(n?10500:s?5600:a?3900:o?2300:1100+1300*i.low),thick:n?1.6:t>.4?1.3:e?.9:1,tower:n?1:s?.75:a?.22:.35,soft:a?.65:o&&i.damp>.92?.7:0,anvil:n?1:0,mid:.9*l(.04,1,i.mid),cells:1-l(.6,.95,i.mid),cirrus:.9*i.high*(1-.4*l(.7,1,i.high)),veil:l(.6,1,i.high),haze:u?1.8:Zs(32e3/Math.max(i.sight,1500),.85,11),fog:u?Zs(3.9/Math.max(i.sight,120),.0016,.02):0,deep:i.sight<400?130:80,rain:t,snow:e,storm:n,wind:Zs(i.wind,.5,25),wet:t>0?1:u?.25:0,white:e*.6}}const c3=[[0,"Clear"],[1,"Mostly clear"],[2,"Some cloud"],[3,"Overcast"],[45,"Fog"],[48,"Freezing fog"],[51,"Drizzle"],[56,"Freezing drizzle"],[61,"Light rain"],[63,"Rain"],[65,"Heavy rain"],[66,"Freezing rain"],[71,"Light snow"],[73,"Snow"],[75,"Heavy snow"],[77,"Snow grains"],[80,"Showers"],[82,"Violent showers"],[85,"Snow showers"],[95,"Thunderstorm"],[96,"Thunderstorm with hail"]];function h3(i){const t=c3.filter(([s])=>s<=i.code).pop()[1],e=Math.round(i.temp),n=i.lying>=.02?`, ${Math.round(i.lying*100)} cm of snow lying`:"";return`${t}, ${e<0?`−${-e}`:e} °C, wind ${Math.round(i.wind*1.944)} kt from ${String(Math.round(i.from)%360).padStart(3,"0")}${n}. Said at ${i.time.slice(11,16)} UTC.`}class u3{constructor(t=async e=>{const n=await fetch(e,{signal:AbortSignal.timeout(9e3)});if(!n.ok)throw new Error(String(n.status));return n.json()}){this.get=t}cells=new Map;busy=!1;again=0;failed=!1;key(t,e,n){return`${t}/${e}/${n}`}at(t,e){const n=Od(t.lat),s=t.lat/Ba,a=t.lon/n,r=Math.round(360/n),o=T=>((T+r/2)%r+r)%r-r/2,l=Math.round(s),c=Math.round(a),h=[];for(let T=-Gr;T<=Gr;T++)for(let P=-Gr;P<=Gr;P++){if(Math.abs((l+T)*Ba)>90)continue;const k=this.cells.get(this.key(o(c+P),l+T,n));(!k||e-k.at>Fd)&&h.push([o(c+P),l+T])}!this.busy&&e>=this.again&&h.length&&(h.length>=Gr*2+1||h.some(([T,P])=>Math.abs(P-s)<1.2&&Math.abs(o(T-c))<2))&&this.ask(h,n,e);const u={};let f=0,d=0,g=0,v=null,m=0;const p=Math.floor(a),w=Math.floor(s),x=[];for(let T=0;T<2;T++)for(let P=0;P<2;P++){const k=this.cells.get(this.key(o(p+P),w+T,n))?.r;if(!k)continue;const N=Math.max(1e-4,(P?a-p:1-a+p)*(T?s-w:1-s+w)),H=l3(k),F=(k.from+180)*Math.PI/180;for(const z of Object.keys(H))u[z]=(u[z]??0)+H[z]*N;d+=Math.sin(F)*H.wind*N,g-=Math.cos(F)*H.wind*N,f+=N,x.push({c:H.cover,x:P,y:T}),N>m&&(m=N,v=k)}if(!v)return null;for(const T of Object.keys(u))u[T]=u[T]/f;const y=T=>{const P=x.filter(T);return P.length?P.reduce((k,N)=>k+N.c,0)/P.length:null},_=y(T=>T.x===1),S=y(T=>T.x===0),E=y(T=>T.y===1),R=y(T=>T.y===0),b=111320,M=n*b*Math.max(.05,Math.cos(t.lat*Math.PI/180));return{w:u,way:[d/f,g/f],lean:[_!==null&&S!==null?(_-S)/M:0,E!==null&&R!==null?(R-E)/(Ba*b):0],near:v}}round(t,e){const n=[],s=Od(e),a=Math.round(360/s),r=u=>((u+a/2)%a+a)%a-a/2,o=t/s,l=e/Ba,c=Math.floor(o),h=Math.floor(l);for(let u=0;u<2;u++)for(let f=0;f<2;f++){const d=this.cells.get(this.key(r(c+f),h+u,s))?.r;d&&n.push({r:d,near:(f?o-c:1-o+c)*(u?l-h:1-l+h)})}return n}told=0;async ask(t,e,n){this.busy=!0,this.again=n+4;const s=a=>{const r=a*e;return r>180?r-360:r<-180?r+360:r};try{const a=await this.get(`https://api.open-meteo.com/v1/forecast?latitude=${t.map(([,o])=>+(o*Ba).toFixed(2)).join(",")}&longitude=${t.map(([o])=>+s(o).toFixed(2)).join(",")}&current=${a3}&timezone=UTC`),r=Array.isArray(a)?a:[a];if(t.forEach(([o,l],c)=>{r[c]?.current&&this.cells.set(this.key(o,l,e),{r:r3(r[c]),at:n})}),this.told++,this.failed=!r[0]?.current,this.failed&&(this.again=n+60),this.cells.size>900)for(const[o,l]of this.cells)n-l.at>Fd&&this.cells.delete(o)}catch{this.failed=!0,this.again=n+60}finally{this.busy=!1}}}const f3="Snow: a line by month from NASA’s MODIS cover",zd=[{id:"now",name:"As it is now"},{id:"winter",name:"Winter"},{id:"spring",name:"Spring"},{id:"summer",name:"Summer"},{id:"autumn",name:"Autumn"}],Rs=720,fo=360,Fu=(i,t,e)=>Math.max(t,Math.min(e,i));function Gm(i,t,e){return i==="now"?e.getUTCMonth()+(e.getUTCDate()-1)/31:({winter:.6,spring:3.7,summer:7.2,autumn:9.9}[i]+(t<0?6:0))%12}function d3(i,t){return t.lying>=.02?Math.min(i,t.ground-60-900*Fu(t.lying,0,.4)):Math.max(i,t.ground+120+90*Fu(t.temp,0,25))}class p3{constructor(t){this.get=t}maps=new Map;season="now";said=null;turn=0;set(t){this.season=t,this.turn++}read(t,e,n){const s=this.maps.get(t);if(!s)return this.maps.set(t,"asked"),this.get(t).then(h=>{this.maps.set(t,h),this.turn++},()=>{setTimeout(()=>this.maps.delete(t),2e4)}),null;if(s==="asked")return null;const a=Math.floor(e),r=Math.floor(n),o=e-a,l=n-r,c=(h,u)=>s[Fu(u,0,fo-1)*Rs+(h%Rs+Rs)%Rs];return((c(a,r)*(1-o)+c(a+1,r)*o)*(1-l)+(c(a,r+1)*(1-o)+c(a+1,r+1)*o)*l)*30-600}at(t,e,n=new Date){const s=Gm(this.season,e,n)-.5,a=Math.floor(s),r=s-a,o=(t+180)/360*Rs-.5,l=(90-e)/180*fo-.5,c=this.read((a+12)%12,o,l),h=this.read((a+13)%12,o,l);if(c===null||h===null)return 9e3;let u=c*(1-r)+h*r;if(this.season!=="now"||!this.said)return u;let f=0,d=0;for(const{r:g,near:v}of this.said(t,e))f+=d3(u,g)*v,d+=v;return d>0&&(u=u*(1-Math.min(1,d))+f/d*Math.min(1,d)),u}}async function m3(i){const t=await fetch(`./snow/${String(i+1).padStart(2,"0")}.png`);if(!t.ok)throw new Error(String(t.status));const e=await createImageBitmap(await t.blob(),{colorSpaceConversion:"none"}),n=document.createElement("canvas");n.width=Rs,n.height=fo;const s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0),e.close();const a=s.getImageData(0,0,Rs,fo).data,r=new Uint8Array(Rs*fo);for(let o=0;o<r.length;o++)r[o]=a[o*4];return r}const Bd=i=>{const t=t3(i),e=t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0]??"no cloud";return`${e[0].toUpperCase()}${e.slice(1)}.`},Hd=[{id:"there",name:"As it is there"},...Nu],Gd=[["now","As it is there"],["dawn","Dawn"],["day","Day"],["gold","Golden hour"],["dusk","Dusk"],["night","Night"]],Vr=(i,t)=>{const e=Date.now();return i==="now"?null:i==="dawn"?fl(2.5,t,e,!1):i==="day"?fl(34,t,e,!0):i==="gold"?fl(6,t,e,!0):i==="dusk"?fl(-4,t,e,!0):i==="night"?23:Number(i)};class g3{constructor(t,e){this.earth=t,this.when=e.get("hour")??qt.get("hour","day"),!Gd.some(([s])=>s===this.when)&&!Number.isFinite(Number.parseFloat(this.when))&&(this.when="day"),this.weather=e.get("weather")??qt.get("weather","fair"),Hd.some(s=>s.id===this.weather)||(this.weather="fair");const n=e.get("season")??qt.get("season","now");t.snow.set(zd.some(s=>s.id===n)?n:"now"),this.grade=e.get("look")??(e.get("test")?"0":qt.get("look","auto")),this.gov=new Qb(Math.min(As.length-1,Number(qt.get("held",matchMedia("(pointer: coarse)").matches?"1":"3"))||0)),t.heavens.become(this.weather,!0),t.heavens.soft=matchMedia("(prefers-reduced-motion: reduce)").matches,this.apply()}when;weather;grade;gov;lat=40;lon=0;level=-1;apply(){const t=this.grade==="auto"?this.gov.level:Math.max(0,Math.min(As.length-1,Number(this.grade)||0));t!==this.level&&(this.level=t,this.earth.set(As[t]))}arrive(t,e){this.lat=t,this.lon=e,this.earth.heavens.hour=Vr(this.when,t),this.earth.heavens.fresh()}show(t,e,n){this.when=t,this.weather=e,n&&(this.grade=n,this.apply()),this.earth.heavens.become(e,!0),this.arrive(this.lat,this.lon)}frame(t){if(this.grade!=="auto")return;const e=this.gov.level;this.gov.frame(t)!==e&&(qt.set("held",String(this.gov.level)),this.apply())}words(){return Jb(this.when==="now"?Cl(Date.now(),this.lat,this.lon):ho(Vr(this.when,this.lat),this.lat,Date.now()))}html(){const t=(s,a,r,o)=>`<button data-${s}="${a}" aria-pressed="${r}">${o}</button>`,e=Vr(this.when,this.lat)??Cl(Date.now(),this.lat,this.lon).hour,n=(s,a,r,o="")=>`<section><h3>${s}</h3><div class="tiles ${a}" role="group" aria-label="${s}">${r}</div>${o}</section>`;return`<div class="skies">${n("Time of day","hours",Gd.map(([s,a])=>t("hour",s,s===this.when,a)).join(""),`<label class="clock"><span>Any hour</span><input id="hour" type="range" min="0" max="24" step="0.1" value="${e.toFixed(1)}" aria-label="The sun's hour"><output>${this.words()}</output></label>`)}${n("Weather","odd",Hd.map(s=>t("weather",s.id,s.id===this.weather,s.name)).join(""),`<p class="said" role="status">${this.said()}</p>`)}${n("Season","odd",zd.map(s=>t("season",s.id,s.id===this.earth.snow.season,s.name)).join(""))}</div>`}said(){const t=this.earth.heavens;return this.weather!=="there"?Bd(uo(this.weather)):t.here?`${h3(t.here.near)} ${Bd(t.here.w)} <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>`:t.skies?.failed?"No word of the weather there: it stays as it was, and is asked for again.":"Asking about the weather there."}wire(t){const e=t.querySelector(".skies");if(!e)return;const n=(h,u)=>e.querySelectorAll(`[data-${h}]`).forEach(f=>f.setAttribute("aria-pressed",String(f.dataset[h]===u))),s=e.querySelector("#hour"),a=e.querySelector("output"),r=h=>{this.when=h,qt.set("hour",h),this.earth.heavens.hour=Vr(h,this.lat),n("hour",h),a.textContent=this.words()};e.querySelectorAll("[data-hour]").forEach(h=>{h.onclick=()=>{r(h.dataset.hour),s.value=String(Vr(this.when,this.lat)??Cl(Date.now(),this.lat,this.lon).hour)}}),s.oninput=()=>r(s.value),e.querySelectorAll("[data-weather]").forEach(h=>{h.onclick=()=>{this.weather=h.dataset.weather,qt.set("weather",this.weather),this.earth.heavens.become(this.weather),n("weather",this.weather),l()}}),e.querySelectorAll("[data-season]").forEach(h=>{h.onclick=()=>{const u=h.dataset.season;this.earth.snow.set(u),qt.set("season",u),n("season",u)}});const o=e.querySelector(".said"),l=()=>{const h=this.said();o.innerHTML!==h&&(o.innerHTML=h)},c=setInterval(()=>{o.isConnected?l():clearInterval(c)},400)}grades(){return`<h3>Picture</h3><div class="tiles thirds" id="grades" role="group" aria-label="How much is drawn"><button data-look="auto" aria-pressed="${this.grade==="auto"}">Automatic</button>${As.map((t,e)=>`<button data-look="${e}" aria-pressed="${this.grade===String(e)}">${t.name}</button>`).join("")}</div><p id="gradenow">${this.now()}</p>`}now(){return`Now: ${As[this.level].name}.${this.grade==="auto"?" It goes up and down by itself to keep the picture moving.":""}`}wireGrades(t){t.querySelectorAll("[data-look]").forEach(e=>{e.onclick=()=>{this.grade=e.dataset.look,qt.set("look",this.grade),this.apply(),t.querySelectorAll("[data-look]").forEach(n=>n.setAttribute("aria-pressed",String(n===e))),t.querySelector("#gradenow").textContent=this.now()}})}}const v3=900,x3=500,y3=Gt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,w3=Gt+ln+oc+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = (1.0 - smoothstep(0.25, 1.0, r + (n - 0.5) * 0.7)) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n); stand(vP, vec3(0.0, 1.0, 0.0)); c *= SUNLIGHT * (0.34 + 0.09 * vQ.y) + (uSkyUp + uSkyDown) * 0.62; o = film(veil(air(c, vP), vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,M3=Gt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,_3=Gt+ln+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); stand(vP, n); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class Vd{constructor(t,e,n){this.most=t,this.g=new Os,this.g.index=e.index;for(const s of["position","normal"])e.getAttribute(s)&&this.g.setAttribute(s,e.getAttribute(s));this.a=new Rn(new Float32Array(t*4),4),this.h=new Rn(new Float32Array(t*3),3),this.a.setUsage(cr),this.h.setUsage(cr),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new Zt(this.g,n),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,e,n){const s=this.bits.map(a=>({b:a,p:t.see(a.at)}));n&&s.sort((a,r)=>Math.hypot(...r.p)-Math.hypot(...a.p)),s.forEach(({b:a,p:r},o)=>{this.a.setXYZW(o,r[0],r[1],r[2],a.r),this.h.setXYZ(o,e(a),a.seed,a.spin*a.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class b3{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new fn;motes=new Vd(v3,new Sr(2,2),new We({glslVersion:ze,vertexShader:y3,fragmentShader:w3,transparent:!0,...cs,depthWrite:!1,uniforms:{...Ut}}));chips=new Vd(x3,new br(1,1,1),new We({glslVersion:ze,vertexShader:M3,fragmentShader:_3,uniforms:{...Ut}}));burst(t){const e=Math.random,n=a=>(e()-.5)*2*a,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let a=0;a<s;a++)this.motes.add({at:ce(t.at,n(t.r*.6),n(t.r*.4),n(t.r*.6)),v:[t.v[0]+n(5),t.v[1]+1.5+e()*2.5,t.v[2]+n(5)],r:t.r*(.5+e()*.4),grow:t.r*(.35+e()*.35),age:0,life:3.5+e()*4+t.r*.22,seed:e(),spin:n(.25),a:.8});if(t.kind==="chips")for(let a=0;a<46;a++)this.chips.add({at:ce(t.at,n(t.r*.6),n(t.r*.6),n(t.r*.6)),v:[t.v[0]*.4+n(16),t.v[1]*.3+n(10)+6,t.v[2]*.4+n(16)],r:.25+e()*e()*1.5,grow:0,age:0,life:5+e()*4,seed:e(),spin:3+e()*9,a:1})}warm(){return[this.motes.mesh,this.chips.mesh].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Zt(e,t.material)})}update(t,e){e=Math.min(e,.1);for(const n of[this.motes,this.chips])n.bits=n.bits.filter(s=>(s.age+=e)<s.life);for(const n of this.motes.bits){const s=Math.exp(-e*1.4);n.v=[n.v[0]*s+.4*e,n.v[1]*s,n.v[2]*s],n.at=ce(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e),n.r+=n.grow*e*Math.exp(-n.age*.5)}for(const n of this.chips.bits){if(!n.spin)continue;n.v[1]-=9.81*e,n.at=ce(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e);const s=this.ground(n.at.lon,n.at.lat);n.at.alt<s+.2&&(n.at.alt=s+.2,n.v=[n.v[0]*.5,-n.v[1]*.25,n.v[2]*.5],Math.hypot(...n.v)<1&&(n.spin=0))}this.motes.put(t,n=>n.a*Math.min(1,n.age*8)*(1-n.age/n.life)**1.3,!0),this.chips.put(t,n=>Math.min(1,(n.life-n.age)*1.5),!1)}}const S3="precision mediump float; out vec4 o; void main() { o = vec4(1.0); }",Wd=new WeakMap;function Ou(i){let t=Wd.get(i);return t||Wd.set(i,t=new We({glslVersion:ze,vertexShader:i.vertexShader,fragmentShader:S3,uniforms:i.uniforms,side:Ne,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2})),t}function jl(i,t,e,n){const s=[];for(const a of t)a.traverseVisible(r=>{const o=r;o.isMesh&&o.material.isRawShaderMaterial&&(s.push([o,o.material]),o.material=n(o.material))});for(const a of t)a.visible&&i.render(a,e);for(const[a,r]of s)a.material=r}const qd=[170,800,3600],E3=[1,3,12],Wr=.24,dh=1.5,T3=(i,t,e)=>{const n=Math.max(i,t*1.3);if(e>=i&&n<=e&&n*dh*dh>e)return e;let s=i;for(;s<n;)s*=dh;return s},qr=new B,dl=new B,$r=new B,vn=new B,$d=new Se,Xd=new Se;class A3{constructor(t){this.renderer=t,this.cam.matrixAutoUpdate=!1;const e=this.picture(1,2);this.none=e.depthTexture;const n=t.getRenderTarget();t.setRenderTarget(e),t.clear(!0,!0,!1),t.setRenderTarget(n),Ut.uShadowMap.value=this.none}map=null;cam=new u0;held=Array.from({length:Vl},()=>({m:new Se,x:0,y:0,z:0,half:0,there:!1}));count=0;size=0;frame=0;strong=0;from=new B(0,1,0);none;picture(t,e){const n=new sc(e*t,e,us);return n.compareFunction=i0,n.minFilter=n.magFilter=Re,new Hn(e*t,e,{depthTexture:n,format:oa,type:Si,minFilter:_n,magFilter:_n,generateMipmaps:!1})}set(t,e){if(!(t===this.count&&e===this.size)){this.count=t,this.size=e,this.map?.dispose(),this.map?.depthTexture?.dispose(),this.map=null;for(const n of this.held)n.there=!1;Ut.uShadowMap.value=this.none,t&&(this.map=this.picture(t,e),this.map.scissorTest=!0)}}update(t,e,n,s,a,r){const o=this.count>0&&a>.004&&Ut.uSun.value.y>.01;if(this.strong+=((o?1:0)-this.strong)*(1-Math.exp(-s*2.5)),Ut.uShadowIs.value.set(this.count&&this.strong>.01?this.strong:0,this.count,1/Math.max(1,this.size),1/Math.max(1,this.count)),!o||!this.map)return;if(this.frame++,vn.copy(Ut.uSun.value),vn.y<Wr){const f=Math.sqrt((1-Wr*Wr)/Math.max(1e-9,vn.x*vn.x+vn.z*vn.z));vn.set(vn.x*f,Wr,vn.z*f)}this.from.angleTo(vn)>9e-4&&this.from.copy(vn),$r.copy(this.from),qr.set(0,1,0).cross($r).normalize(),dl.copy($r).cross(qr);const l=this.renderer,c=l.getRenderTarget(),h=l.autoClear;let u=!1;for(let f=0;f<this.count;f++){const d=this.held[f],g=f===this.count-1;if(!d.there||(this.frame+f)%(g&&f===1?6:E3[f])===0){const v=d.half=f?T3(qd[f]*(g&&f===1?1.7:1),r,d.half):qd[0],m=2*v/this.size,p=f?v/Wr+1500:2500;Ut.uShadowWide.value.setComponent(f,m),vn.set(e.x,0,e.z).multiplyScalar(v*.72);const w=t[0]+vn.x,x=t[1]-(f?r:Math.min(v*.5,r*.5)),y=t[2]+vn.z,_=k=>{const N=w*k.x+x*k.y+y*k.z;return Math.round(N/m)*m-N},S=w-t[0],E=x-t[1],R=y-t[2],b=_(qr),M=_(dl);vn.set(S,E,R).addScaledVector(qr,b).addScaledVector(dl,M).addScaledVector($r,p);const T=this.cam;T.left=T.bottom=-v,T.right=T.top=v,T.near=0,T.far=p*2,T.updateProjectionMatrix(),T.matrix.makeBasis(qr,dl,$r).setPosition(vn),T.matrixWorld.copy(T.matrix),T.matrixWorldInverse.copy(T.matrix).invert(),T.matrixWorldAutoUpdate=!1,u||(u=!0,l.autoClear=!1),this.map.viewport.set(f*this.size,0,this.size,this.size),this.map.scissor.copy(this.map.viewport),l.setRenderTarget(this.map),l.clear(!0,!0,!1),jl(l,n,T,Ou);const P=this.count;Xd.set(.5/P,0,0,(f+.5)/P,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.m.multiplyMatrices(Xd,$d.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)),[d.x,d.y,d.z]=t,d.there=!0}Ut.uShadowOf.value[f].copy(d.m).multiply($d.makeTranslation(t[0]-d.x,t[1]-d.y,t[2]-d.z))}u&&(l.setRenderTarget(c),l.autoClear=h),Ut.uShadowMap.value=this.map.depthTexture}}const Ri=900,R3=256,eo=128,pl=2*Ri/eo,C3=Gt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",P3=Gt+`in vec2 vUv; out vec4 o; uniform sampler2D uFrom; uniform vec2 uWay;
void main() { vec4 s = vec4(0.0); float w = 0.0; for (int i = -5; i <= 5; i++) { float g = exp(-float(i * i) / 9.0); s += g * texture(uFrom, vUv + uWay * float(i)); w += g; } o = s / w; }`,k3=new B;class L3{constructor(t,e){this.renderer=t,this.able=e;const n=new ge;n.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Zt(n,new We({glslVersion:ze,vertexShader:C3,fragmentShader:P3,depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:null},uWay:{value:new Ht}}})),this.quad.frustumCulled=!1,this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1}plan=null;mid=null;soft=null;cam=new u0(-Ri,Ri,Ri,-Ri,0,9e3);quad;every=0;since=1e9;strong=0;x=0;y=0;z=0;there=!1;warm(){const t=this.renderer,e=t.getRenderTarget(),n=new Hn(4,4);t.setRenderTarget(n),t.render(this.quad,this.cam),t.setRenderTarget(e),n.dispose()}set(t){this.every=this.able?t:0}make(){const t=(e,n)=>new Hn(e,e,{type:ga,depthBuffer:n,minFilter:Re,magFilter:Re,generateMipmaps:!1});this.plan=t(R3,!0),this.mid=t(eo,!1),this.soft=t(eo,!1)}update(t,e,n,s){const a=this.every>0&&s;if(this.since+=n,this.strong+=((a&&this.there?1:0)-this.strong)*(1-Math.exp(-n*1.6)),a&&(this.since>this.every||Math.hypot(t[0]-this.x,t[2]-this.z)>Ri*.4)){this.plan||this.make(),this.since=0,Math.hypot(t[0]-this.x,t[2]-this.z)>Ri&&(this.strong=0);const o=this.renderer,l=o.getRenderTarget(),c=o.autoClear,h=Math.round(t[0]/pl)*pl,u=Math.round(t[2]/pl)*pl,f=this.cam;f.matrix.makeBasis(k3.set(1,0,0),new B(0,0,-1),new B(0,1,0)).setPosition(h-t[0],4500,u-t[2]),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),Ut.uPlan.value=1,o.autoClear=!1,o.setRenderTarget(this.plan),o.clear(!0,!0,!1),jl(o,e,f,v=>v),Ut.uPlan.value=0;const d=this.quad.material.uniforms,g=(v,m,p,w)=>{d.uFrom.value=v.texture,d.uWay.value.set(p,w),o.setRenderTarget(m),o.render(this.quad,f)};g(this.plan,this.mid,1/eo,0),g(this.mid,this.soft,0,1/eo),o.setRenderTarget(l),o.autoClear=c,this.x=h,this.z=u,this.y=t[1],this.there=!0}Ut.uBounce.value=this.soft?.texture??null,Ut.uBounceUp.value=this.y-t[1],Ut.uBounceAt.value.set(.5+(t[0]-this.x)/(2*Ri),.5-(t[2]-this.z)/(2*Ri),1/(2*Ri),this.there&&this.strong>.01?this.strong:0)}}const I3=256,D3=48,ml=[[-16,[.085,.115,.19],[.026,.036,.068],[.014,.017,.026],[.004,.008,.026],[.018,.026,.055],[.022,.028,.056],0,1.45],[-9,[.05,.07,.12],[.05,.07,.135],[.026,.03,.045],[.012,.026,.085],[.06,.08,.155],[.23,.13,.12],.05,1.38],[-5,[0,0,0],[.088,.115,.215],[.045,.048,.066],[.026,.055,.165],[.125,.135,.235],[.7,.3,.17],.16,1.28],[-1.5,[.05,.015,.005],[.15,.18,.31],[.085,.08,.092],[.048,.1,.265],[.27,.235,.33],[1.08,.46,.19],.42,1.16],[2,[1.3,.5,.16],[.215,.245,.38],[.14,.122,.118],[.07,.145,.37],[.44,.375,.43],[1.22,.58,.24],.8,1.07],[7,[2.15,1.18,.52],[.29,.345,.505],[.205,.18,.16],[.09,.205,.505],[.61,.58,.61],[1.14,.72,.4],1,1],[16,[2.5,1.82,1.12],[.37,.465,.65],[.265,.238,.21],[.112,.262,.605],[.7,.725,.77],[1.02,.8,.56],1,1],[32,[2.52,2.15,1.62],[.42,.54,.74],[.3,.272,.242],[.125,.298,.665],[.735,.8,.865],[.98,.86,.7],.95,1],[60,[2.66,2.46,2.14],[.44,.57,.78],[.32,.3,.275],[.12,.3,.71],[.71,.805,.9],[.9,.88,.86],.85,.96]],po=(i,t,e)=>i+(t-i)*e,Xr=(i,t,e)=>[po(i[0],t[0],e),po(i[1],t[1],e),po(i[2],t[2],e)],gl=i=>i[0]*.3+i[1]*.55+i[2]*.15,Pl=i=>Math.max(0,Math.min(1,i)),Yr=(i,t,e)=>{const n=Pl((e-i)/(t-i));return n*n*(3-2*n)};function Yd(i,t,e=1,n=1){const s=i*180/Math.PI;let a=1;for(;a<ml.length-1&&ml[a][0]<s;)a++;const r=ml[a-1],o=ml[a],l=Pl((s-r[0])/(o[0]-r[0])),c=_=>Xr(r[_],o[_],l),h=Yr(.3,.9,t.mid)*(1-t.cells)*n,u=Math.max(Yr(.6,.97,t.cover)*e,.7*h),f=1-.42*u-.22*u*Pl((t.top-t.base-1800)/4e3+t.rain*.3),d=(_,S)=>{const E=gl(_);return Xr(_,[E*.94,E*.99,E*1.07],S)},g=d(c(2),.8*u),v=d(c(5),.85*u),m=c(4),p=Pl((t.haze-1)/9)*e,w=Xr(Xr(m,[gl(v)*.72,gl(v)*.76,gl(v)*.82],.88*u),v,.35*p),x=(_,S)=>[_[0]*S,_[1]*S,_[2]*S],y=Math.max(Yr(4,-3,s),.75*u*Yr(16,6,s));return{sun:x(c(1),(1-.72*h)*(1-.22*t.mid*t.cells*n)*(1-.18*t.veil)),moon:s<-5,up:x(g,f*(1+.35*t.white)),down:x(d(c(3),.5*u),f*(1+.9*t.white)),zenith:x(w,f),rim:x(v,f),warm:x(Xr(c(6),v,.9*u),f),glow:po(r[7],o[7],l)*(1-.92*u),lamps:y,stars:Yr(-4,-11,s)*(1-u),exposure:po(r[8],o[8],l)*(1+.22*u)}}const Ai=256;class jd{constructor(t,e,n,s){this.url=t,this.level=e,this.across=n,this.says=s}key="";at=[0,0];again=0;sure=0;last=0;texture=null;update(t,e,n,s){const a=2**this.level,r=Math.floor(t.mx*a),o=Math.floor(t.my*a),l=`${r}/${o}`,c=Math.min(.1,Math.max(0,n-this.last));if(this.last=n,e&&l!==this.key&&n>this.again&&(this.key=l,this.load(r,o,l).catch(()=>{this.again=n+20,this.key===l&&(this.key="")})),!this.texture){s.set(-1,-1,0,0);return}this.sure=Math.min(1,this.sure+c/1.5),s.set((t.mx*a-this.at[0])/this.across,(t.my*a-this.at[1])/this.across,a/this.across/t.k,this.sure)}async load(t,e,n){const s=2**this.level,a=this.across,r=(a-1)/2,o=new OffscreenCanvas(Ai*a,Ai*a),l=o.getContext("2d",{willReadFrequently:!0});let c=0;if(await Promise.all(Array.from({length:a*a},async(d,g)=>{const v=t-r+g%a,m=e-r+Math.floor(g/a);if(m<0||m>=s)return;const p=await fetch(this.url(this.level,(v%s+s)%s,m));p.ok&&(l.drawImage(await createImageBitmap(await p.blob()),g%a*Ai,Math.floor(g/a)*Ai),c++)})),!c)throw new Error("no answer");if(this.key!==n)return;const h=l.getImageData(0,0,Ai*a,Ai*a).data,u=new Uint8Array(Ai*Ai*a*a);for(let d=0;d<u.length;d++)u[d]=h[d*4+3]?this.says(h[d*4]):0;const f=new os(u,Ai*a,Ai*a,oa);f.minFilter=f.magFilter=Re,f.needsUpdate=!0,this.texture?.dispose(),this.texture=f,this.at=[t-r,e-r]}}const Kd=(i,t)=>(e,n,s)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${i}/GoogleMapsCompatible_Level${t}/${e}/${s}/${n}.png`,U3="Night lights: NASA Earth Observatory / GIBS",N3="Water: MODIS / SRTM mask, NASA GIBS";class F3{lights=new jd(Kd("VIIRS_Black_Marble/default/2016-01-01",8),8,3,t=>t);waters=new jd(Kd("MODIS_Water_Mask/default",9),9,5,()=>255);update(t,e,n){this.lights.update(t,e>0,n,Ut.uNightAt.value),Ut.uNight.value=this.lights.texture,this.waters.update(t,!0,n,Ut.uWatersAt.value),Ut.uWaters.value=this.waters.texture}}const Vm=`
uniform sampler2D uScene;
vec3 open_(vec3 c) { return c / (1.0 - min(max(c.r, max(c.g, c.b)), 0.965)); }`,O3=Gt+Ar+Vm+ym+`in vec2 vUv; out vec4 o; uniform vec2 uTexel; uniform float uFirst; uniform float uExpose;
vec3 look(vec2 uv) { if (uFirst < 0.5) return texture(uScene, uv).rgb; vec4 f = texture(uScene, uv), a = over(uv, f.a, false); vec3 c = open_(f.rgb) * a.a + a.rgb; c = min(c * uExpose, vec3(16.0)); float m = max(c.r, max(c.g, c.b)); return c * smoothstep(1.1, 3.2, m) / (1.0 + 0.07 * m); }
void main() { vec3 c = look(vUv) * 4.0; for (int i = 0; i < 4; i++) c += look(vUv + uTexel * vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0)); o = vec4(c / 8.0, 1.0); }`,z3=Gt+`in vec2 vUv; out vec4 o; uniform sampler2D uScene, uUnder; uniform vec2 uTexel;
void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 s = vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0); c += texture(uUnder, vUv + s * uTexel).rgb * 2.0; c += texture(uUnder, vUv + vec2(i < 2 ? s.x * 2.0 : 0.0, i < 2 ? 0.0 : s.x * 2.0) * uTexel).rgb; } o = vec4(texture(uScene, vUv).rgb + c / 12.0 * 0.92, 1.0); }`,B3=Gt+Ar+Vm+ym+`in vec2 vUv; out vec4 o; uniform sampler2D uBloom; uniform float uPlain, uExpose, uSpill;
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
}`,jr=5,Zd=(i,t)=>{let e=1,n=0;for(;i>0;i=Math.floor(i/t))e/=t,n+=e*(i%t);return n},ph=16,H3=.6180339887;class G3{constructor(t){this.renderer=t,this.able=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),this.deep=this.able?ga:Si;const e=new ge;e.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3));const n=new gu(new Uint8Array(1),1,1,1),s={uDepth:{value:null},uUnview:{value:new Se},uLens:{value:new $t}},a={uHaze:{value:null},uHazy:{value:new Ht},uSkyKept:Ut.uSkyKept,uSkyFar:Ut.uSkyFar,uExpose:{value:1},uScene:{value:null}};n.format=oa,n.needsUpdate=!0;const r=(l,c)=>new We({glslVersion:ze,vertexShader:XM,fragmentShader:l,depthTest:!1,depthWrite:!1,uniforms:c}),o={uTurn:{value:new $t}};this.p={cloud:r(YM,{...Ut,...s,...o,uVol:{value:n},uSteps:{value:0},uGusts:{value:new Ht}}),keep:r(jM,{...s,...o,uNow:{value:null},uNowAt:{value:null},uOld:{value:null},uOldAt:{value:null},uWas:{value:this.was.lens},uBack:{value:new Se},uGone:{value:new B},uShare:{value:1},uSoft:{value:1}}),shaft:r(KM,{...Ut,...s,uShafts:{value:0},uShaft:{value:0}}),settle:r(ZM,{...s,uFrom:{value:null}}),down:r(O3,{...s,...a,uTexel:{value:new Ht},uFirst:{value:0}}),up:r(z3,{uScene:{value:null},uUnder:{value:null},uTexel:{value:new Ht}}),last:r(B3,{...s,...a,uScene:{value:null},uBloom:{value:null},uPlain:{value:0},uSpill:{value:.5}})},this.p.down.uniforms.uScene={value:null},this.quad=new Zt(e,this.p.last),this.quad.frustumCulled=!1}scene=null;haze=[];now=null;kept=[];turn=0;held=0;was={turn:new Se,lens:new $t};down=[];up=[];quad;flat=new a0;deep;able;p;begun=!1;w=0;h=0;key="";q=null;eased={shaft:0};exposure=1;clouds(t,e,n,s){const a=new os(t,e,e,oa);a.wrapS=a.wrapT=lr,a.magFilter=Re,a.minFilter=ui,a.generateMipmaps=!0,a.needsUpdate=!0,Ut.uCloudMap.value=a;const r=new gu(n,s,s,s);r.format=oa,r.wrapS=r.wrapT=r.wrapR=lr,r.minFilter=r.magFilter=Re,r.needsUpdate=!0,this.p.cloud.uniforms.uVol.value=r,this.held=0}set(t){this.q=t,this.key=""}size(){const t=this.renderer.domElement,e=this.renderer.getPixelRatio(),n=this.q,s=Math.min(1,n.sharp/e),a=Math.max(16,Math.round(t.width*s)),r=Math.max(16,Math.round(t.height*s)),o=`${a} ${r} ${n.msaa} ${n.cloud}`;if(o===this.key)return;this.key=o,this.w=a,this.h=r;for(const d of[this.scene,this.now,...this.kept,...this.haze,...this.down,...this.up])d?.depthTexture?.dispose(),d?.dispose();this.down.length=this.up.length=0;const l=(d,g)=>new Hn(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{type:this.deep,depthBuffer:!1,minFilter:Re,magFilter:Re,generateMipmaps:!1}),c=new sc(a,r,us);c.minFilter=c.magFilter=_n,this.scene=new Hn(a,r,{type:this.deep,depthTexture:c,samples:n.msaa,minFilter:Re,magFilter:Re,generateMipmaps:!1});const h=(d,g)=>new Hn(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{count:2,type:this.deep,depthBuffer:!1,minFilter:Re,magFilter:Re,generateMipmaps:!1});this.now=h(a/n.cloud,r/n.cloud),this.kept=[h(2*a/n.cloud,2*r/n.cloud),h(2*a/n.cloud,2*r/n.cloud)],this.held=0,Ut.uSkyIs.value.set(1/a,1/r,0),this.haze=[l(a/6,r/6),l(a/6,r/6)];let u=a/2,f=r/2;for(let d=0;d<jr;d++)this.down.push(l(u,f)),d<jr-1&&this.up.push(l(u,f)),u/=2,f/=2}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.flat)}plain(t,e){this.size(),this.held=0,Ut.uSkyIs.value.z=0;const n=this.renderer;n.setRenderTarget(this.scene),n.render(t,e);const s=this.p.last.uniforms;s.uPlain.value=1,s.uScene.value=this.scene.texture,s.uBloom.value=null,s.uDepth.value=null,s.uHaze.value=null,this.pass(this.p.last,null)}render(t,e,n,s=null){this.size();const a=this.renderer,r=this.q,o=this.p,l=!this.begun;this.begun=!0,a.setRenderTarget(this.scene),a.render(t,e);const c=Math.tan(e.fov*Math.PI/360),h=o.cloud.uniforms,u=Ut.uSheets.value,f=l||Ut.uCloudIs.value.z>.01||u.x+u.z+u.w>.01,d=l||r.shafts>0;this.eased.shaft+=((r.shafts>0?1:0)-this.eased.shaft)*(1-Math.exp(-n*2));const g=h.uUnview.value,v=h.uLens.value;if(g.copy(e.matrixWorld).setPosition(0,0,0),v.set(c*e.aspect,c,e.near,e.far),h.uDepth.value=this.scene.depthTexture,f){const y=this.now,[_,S]=this.kept,E=o.keep.uniforms,R=this.turn=(this.turn+1)%(ph*64);h.uTurn.value.set((Zd(R%ph+1,2)-.5)/y.width,(Zd(R%ph+1,3)-.5)/y.height,R*H3%1,0),h.uSteps.value=r.steps,this.pass(o.cloud,y),E.uNow.value=y.textures[0],E.uNowAt.value=y.textures[1],E.uOld.value=_.textures[0],E.uOldAt.value=_.textures[1],E.uBack.value.copy(this.was.turn).transpose(),s&&E.uGone.value.fromArray(s),s||(this.held=0);const b=1/(this.held+1);E.uShare.value=Math.max(b,.045,Math.min(.3,1-Math.exp(-n*3.4))),E.uSoft.value=Math.min(1,b*2),this.pass(o.keep,S),this.kept=[S,_],this.held++,Ut.uSkyKept.value=S.textures[0],Ut.uSkyFar.value=S.textures[1]}else this.held=0;if(Ut.uSkyIs.value.z=this.held?1:0,this.was.turn.copy(g),this.was.lens.copy(v),d){const y=o.shaft.uniforms;y.uShafts.value=r.shafts,y.uShaft.value=this.eased.shaft,this.pass(o.shaft,this.haze[0]),o.settle.uniforms.uFrom.value=this.haze[0].texture,this.pass(o.settle,this.haze[1])}const m=o.last.uniforms;m.uHaze.value=this.haze[1].texture,m.uHazy.value.set(f?1:0,d?1:0),m.uExpose.value=this.exposure;let p=this.scene;const w=o.down.uniforms;for(let y=0;y<jr;y++)w.uFirst.value=y?0:1,w.uScene.value=p.texture,w.uTexel.value.set(1/p.width,1/p.height),this.pass(o.down,this.down[y]),p=this.down[y];const x=o.up.uniforms;for(let y=jr-2;y>=0;y--){const _=y===jr-2?this.down[y+1]:this.up[y+1];x.uScene.value=this.down[y].texture,x.uUnder.value=_.texture,x.uTexel.value.set(.5/_.width,.5/_.height),this.pass(o.up,this.up[y])}m.uPlain.value=0,m.uScene.value=this.scene.texture,m.uBloom.value=this.up[0].texture,m.uSpill.value=.16,this.pass(o.last,null)}get sized(){return[this.w,this.h]}}const mh=4e3,Cs=46,V3=Gt+`
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uGone, uPast; uniform float uSnow, uWide; in vec3 position; in vec4 at; out vec2 vC; out float vA;
void main() {
  vec3 p = mod(at.xyz * ${Cs}.0 - uGone, ${Cs}.0) - ${Cs/2}.0; if (uSnow > 0.5) p += 0.5 * vec3(sin(uWide + at.w * 40.0), 0.0, cos(uWide * 0.8 + at.w * 70.0));
  vec3 s = uPast * (uSnow > 0.5 ? 0.35 : 1.0); float l = length(s), thin = uSnow > 0.5 ? 0.022 + 0.018 * at.w : 0.007; vec3 way = l > 1e-4 ? s / l : vec3(0, 1, 0), side = normalize(cross(way, p) + 1e-6);
  float d = length(p), w = max(thin, d * 0.0011), long_ = max(l, 2.0 * w); vec3 q = p + side * position.x * w + way * position.y * long_ * 0.5; vC = position.xy;
  // a drop smeared long or drawn wider than it is, is that much fainter
  vA = (uSnow > 0.5 ? 1.0 : 0.75) * thin / w * min(1.0, 0.6 / long_ + 0.25) * (1.0 - smoothstep(${(Cs*.3).toFixed(1)}, ${(Cs*.5).toFixed(1)}, d)) * smoothstep(0.8, 3.0, d);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}`,W3=Gt+`in vec2 vC; in float vA; out vec4 o; uniform vec3 uSkyUp, uSunlight; uniform vec4 uHour; uniform float uSnow;
void main() { float a = vA * (1.0 - vC.x * vC.x) * (uSnow > 0.5 ? max(0.0, 1.0 - vC.y * vC.y) : 1.0 - abs(vC.y)); vec3 c = uSkyUp * 2.2 + uSunlight * 0.05 + uHour.y * vec3(1.0, 0.63, 0.29) * 0.06 + uHour.z; o = vec4(c / (1.0 + max(c.r, max(c.g, c.b))), min(a, 1.0)); }`;class q3{mesh;most=mh;gone=[0,0,0];wide=0;constructor(){const t=new Os,e=new Float32Array(mh*4);let n=9;for(let s=0;s<e.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,e[s]=n/4294967296;t.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("at",new Rn(e,4)),t.instanceCount=0,this.mesh=new Zt(t,new We({glslVersion:ze,vertexShader:V3,fragmentShader:W3,transparent:!0,...cs,depthWrite:!1,side:Ne,uniforms:{...Ut,uGone:{value:new B},uPast:{value:new B},uSnow:{value:0},uWide:{value:0}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}update(t,e,n,s,a){const r=n.snow>n.rain,o=Math.max(n.rain,n.snow)*s;if(this.mesh.geometry.instanceCount=Math.min(mh,Math.round(this.most*o)),this.mesh.visible=o>.02,!this.mesh.visible)return;const l=r?1.6:8.5,c=this.gone,h=this.mesh.material.uniforms,u=f=>(f%Cs+Cs)%Cs;c[0]=u(c[0]-n.wind*.7*a),c[1]=u(c[1]+l*a),c[2]=u(c[2]-n.wind*.3*a),this.wide=(this.wide+a*1.6)%628,h.uGone.value.set(u(t[0])+c[0],u(t[1])+c[1],u(t[2])+c[2]),h.uSnow.value=r?1:0,h.uWide.value=this.wide,h.uPast.value.set(e[0]-n.wind*.7,e[1]+l,e[2]-n.wind*.3).multiplyScalar(.02)}}const Kr=16e3,$3=9700;class X3{constructor(t,e){this.sky=e,this.picture=new G3(t),this.shadows=new A3(t),this.bounce=new L3(t,this.picture.able),this.look=Yd(.5,this.weather),this.set(this.quality)}picture;shadows;bounce;drops=new q3;night=new F3;bolt=new i3(11);weather=uo("fair");to=uo("fair");hour=15.6;soft=!1;sun={alt:.5,az:4,hour:15};look;shown=null;quality=As[2];roam=[0,0,0];last=null;low=0;settled=!1;gone=[0,0];vel=[0,0,0];since=null;struck=null;noise(t){this.picture.clouds(t.map,I3,t.vol,D3)}set(t){this.quality=t,this.picture.set(t),this.shadows.set(t.shades,t.shade),this.bounce.set(t.bounce),this.drops.most=t.drops}become(t,e=!1){if(this.real=t==="there",this.real){if(this.skies??=new u3,this.found=!1,!e)return;t="fair"}this.to=uo(t),this.lean=[0,0],this.away=[.9*this.to.wind,.35*this.to.wind],e&&(this.weather={...this.to},this.way=[...this.away])}real=!1;skies=null;here=null;found=!1;new_=0;way=[5.4,2.1];away=[5.4,2.1];lean=[0,0];ask(t,e){this.new_+=e;const n=this.here=this.skies.at(t,performance.now()/1e3);n&&(this.to=n.w,this.away=n.way,this.lean=n.lean,this.found||(this.found=!0,this.new_<1.2&&(this.weather={...n.w},this.way=[...n.way],Ut.uCloudLean.value.set(...n.lean))))}lying=0;fresh(){this.settled=!1}update(t,e,n){const s=t.at,a=this.roam,r=this.last?Pe(this.last,s):[0,0,0],o=Math.hypot(r[0],r[2])>4e3,l=this.way;if(this.last={...s},o||!this.settled?this.since=null:this.since&&(this.since[0]+=r[0]-l[0]*n,this.since[1]+=s.alt-a[1],this.since[2]+=r[2]-l[1]*n),!o){a[0]+=r[0],a[2]+=r[2];const _=n>0?1/n:0,S=1-Math.exp(-n*8);for(let E=0;E<3;E++)this.vel[E]+=(Math.max(-900,Math.min(900,r[E]*_))-this.vel[E])*S}a[1]=s.alt,(o||!this.settled)&&(this.new_=0,this.found=!1),this.real&&this.ask(s,n),n3(this.weather,this.to,n);const c=this.weather,h=1-Math.exp(-n/6),u=Ut.uCloudLean.value;for(const _ of[0,1])l[_]+=(this.away[_]-l[_])*h;u.x+=(this.lean[0]-u.x)*h,u.y+=(this.lean[1]-u.y)*h,!this.settled||o?this.low=e:this.low+=(e-this.low)*(1-Math.exp(-n/12));const f=this.hour===null?null:this.hour;if(f!==null)if(this.shown===null||!this.settled)this.shown=f;else{let _=f-this.shown;_>12&&(_-=24),_<-12&&(_+=24),this.shown=(this.shown+_*(1-Math.exp(-n*1.4))+24)%24}this.sun=f===null?Cl(Date.now(),s.lat,s.lon):ho(this.shown,s.lat,Date.now()),this.settled=!0;const d=Math.max(4600,this.low*.6+3600,c.mid>.02&&c.top<6e3?this.low+c.top+500:0),g=this.low+c.base,v=this.low+c.top,m=1-Math.max(0,Math.min(1,(s.alt-g)/Math.max(200,v-g))),p=this.look=Yd(this.sun.alt,this.lying>c.white?{...c,white:this.lying}:c,m,s.alt<d?1:1-Math.min(1,(s.alt-d)/900)),w=Ut;w.uSunAt.value.set(...Nd(this.sun)),p.moon?w.uSun.value.set(...Nd({alt:.72,az:this.sun.az+2.4})):w.uSun.value.copy(w.uSunAt.value).setY(Math.max(w.uSunAt.value.y,.012)).normalize(),w.uSunlight.value.set(...p.sun),w.uSkyUp.value.set(...p.up),w.uSkyDown.value.set(...p.down),w.uZenith.value.set(...p.zenith),w.uRim.value.set(...p.rim),w.uWarm.value.set(...p.warm),this.bolt.step(c.storm,n,this.soft)&&(this.struck={far:this.bolt.far,az:this.bolt.az}),w.uHour.value.set(p.glow,p.lamps,this.bolt.flash*1.6*(p.moon?.5:1),p.stars),w.uAir.value.set(1+(c.haze-1)*(.25+.75*m),c.fog,c.deep,this.low),w.uGround.value.set(c.wet,c.white),this.gone[0]=(this.gone[0]+l[0]*n)%(Kr*100),this.gone[1]=(this.gone[1]+l[1]*n)%(Kr*100),w.uCloudIs.value.set(g,v,Math.abs(u.x)+Math.abs(u.y)>3e-6?Math.max(.011,c.cover):c.cover,c.thick),w.uCloudAt.value.set((a[0]-this.gone[0])/Kr%1e3,(a[2]-this.gone[1])/Kr%1e3,1/Kr,0),w.uCloudKind.value.set(c.tower,c.soft,c.anvil),w.uSheets.value.set(c.mid,c.cells,c.cirrus,c.veil),w.uSheetsAt.value.set(d,$3);const x=1450*390*2;this.picture.p.cloud.uniforms.uGusts.value.set((a[0]-this.gone[0]*1.15)%x,(a[2]-this.gone[1]*1.15)%x);const y=this.sky.material.uniforms;y.uMoon.value=p.moon?Math.min(1,(-.09-this.sun.alt)*12)*(1-Math.min(1,c.cover*m)):0,this.night.update(t,p.lamps,performance.now()/1e3),this.picture.exposure=p.exposure,this.drops.update(this.roam,this.vel,c,s.alt<g+300?1:0,n)}show(t,e,n,s,a,r){const o=new B(0,0,-1).applyQuaternion(e.quaternion);o.y=0,o.normalize();const l=this.look.sun;this.shadows.update(this.roam,o,[...n,...s],a,Math.max(l[0],l[2]),Math.max(0,r)),this.bounce.update(this.roam,[...s,...n],a,r<1300),this.picture.render(t,e,a,this.since),this.since=[0,0,0]}}const Y3=Gt+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,j3=Gt+ln+`in vec3 vD; out vec4 o; uniform float uMoon;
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
}`;function K3(){const i=new ge;i.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Zt(i,new We({glslVersion:ze,vertexShader:Y3,fragmentShader:j3,depthWrite:!1,depthFunc:ua,uniforms:{...Ut,uMoon:{value:0}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const Uo=`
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
`;function aa(i,t){this.x=i,this.y=t}aa.prototype={clone(){return new aa(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){const t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){const t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){const i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){const t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){const e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),a=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:aa};aa.convert=function(i){if(i instanceof aa)return i;if(Array.isArray(i))return new aa(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new aa(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const Z3=14,Ci=16384,Yn=8;class Es{constructor(t){this.city=t;const{ring:e,corner:n}=t;for(let s=0;s+1<e.length;s++){let a=1/0,r=-1/0,o=1/0,l=-1/0;for(let c=e[s];c<e[s+1];c++){const h=n[c*2],u=n[c*2+1];a=Math.min(a,h),r=Math.max(r,h),o=Math.min(o,u),l=Math.max(l,u)}for(let c=Math.floor(o/Es.B);c<=Math.floor(l/Es.B);c++)for(let h=Math.floor(a/Es.B);h<=Math.floor(r/Es.B);h++){const u=(c+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(s)}}}bins=new Map;static B=Ci/64;ringOf(t){const{ring:e,corner:n}=this.city,s=[];for(let a=e[t];a<e[t+1];a++)s.push([n[a*2],n[a*2+1]]);return s}at(t,e,n){for(const s of this.bins.get((Math.floor(e/Es.B)+64)*256+Math.floor(t/Es.B)+64)??[]){if(n>this.city.rows[s*Yn+1]||n<this.city.rows[s*Yn])continue;const{ring:a,corner:r}=this.city;let o=!1;for(let l=a[s],c=a[s+1]-1;l<a[s+1];c=l++){const h=r[l*2],u=r[l*2+1],f=r[c*2],d=r[c*2+1];u>e!=d>e&&t<(f-h)*(e-u)/(d-u)+h&&(o=!o)}if(o)return s}return-1}}const Kt=2**Z3,mo=256,ja=8,gh=i=>Math.max(0,Math.min(ja-1,Math.floor(i/Ci*ja))),Wm=1500,qm=260,J3=i=>Wm+qm*i,Q3=Gt+ei+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${mo}, b / ${mo});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${Wm.toFixed(1)} + ${qm.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) + (vert.z - 1.0) * 0.1 * up : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,tS=Gt+ln+Uo+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  vec3 look = n;
  if (n.y > 0.98) look = n = vec3(0.0, 1.0, 0.0); else if (n.y > 0.3) n = vec3(0.0, 1.0, 0.0); else look = n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  stand(vP, look); float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  // from far off its lit rooms and the street at its foot are in the same pixel as its roof
  o = film(air(facade(vW, n, look, normalize(vP), vCol, vKind, px) + LAMP * uHour.y * 0.018 * smoothstep(1200.0, 6000.0, length(vP)), vP));
}`;class eS{constructor(t,e,n=5600){this.jobs=t,this.regions=e,this.far=n}group=new fn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,e,n){this.wanting=0,this.triangles=0;const s=[];for(const[a,r]of[[t.at,this.far],[n,this.far*.7]]){const o=Je(a.lon),l=Ye(a.lat),c=r/t.k;for(let h=Math.max(0,Math.floor((l-c)*Kt));h<=Math.min(Kt-1,Math.floor((l+c)*Kt));h++)for(let u=Math.floor((o-c)*Kt);u<=Math.floor((o+c)*Kt);u++){const f=(u%Kt+Kt)%Kt,d=`${f}/${h}`;let g=this.tiles.get(d);const v=nr*Math.cos(wn((h+.5)/Kt)*Math.PI/180)/Kt;g??={x:f,y:h,key:d,city:null,plans:null,mesh:null,rows:null,own:new Map,bins:[],first:null,reach:new Float32Array(0),born:0,unit:v/Ci,width:v,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&a===t.at)&&(this.tiles.set(d,g),g.city||(this.wanting++,!g.asked&&e>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((a,r)=>a.dist-r.dist);for(const a of s){if(this.asking>=4)break;this.load(a,e)}for(const a of this.tiles.values()){if(a.dist=this.distance(a,t),!a.asked&&a.dist>this.far+a.width*1.6){this.drop(a);continue}const r=a.mesh;if(!r||!a.city)continue;a.born||(a.born=e);let o=0,l=a.reach.length;for(;o<l;){const f=o+l>>1;a.reach[f]>a.dist?o=f+1:l=f}const c=o?a.city.ends[o-1]:0;if(r.visible=c>0&&a.dist<this.far,!r.visible)continue;r.geometry.setDrawRange(0,c),this.triangles+=c/3,t.place(r,{mx:a.x/Kt,my:a.y/Kt,alt:0,k:a.width*Kt});const h=r.material.uniforms,u=Math.min(1,(e-a.born)/1.4);h.uFar.value=Ut.uCity.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,e){const n=e.k/Kt,s=Gn((t.x+.5)/Kt-e.mx)*e.k,a=((t.y+.5)/Kt-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(a)-n/2))}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.regions(t.x/Kt,t.y/Kt,(t.x+1)/Kt,(t.y+1)/Kt),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:n})).city;t.city=s,t.plans=new Es(s),t.first=s.rows.slice(),s.own.forEach((a,r)=>{const o=t.own.get(a);o?o.push(r):t.own.set(a,[r])}),t.bins=Array.from({length:ja*ja},()=>[]);for(const[a,r]of t.own)t.bins[gh(s.rows[r[0]*Yn+3])*ja+gh(s.rows[r[0]*Yn+2])].push(a);if(t.reach=Float32Array.from(s.ids,(a,r)=>J3(s.rows[r*Yn+1]-s.rows[r*Yn])),s.ids.length){const a=new ge,r=Math.max(1,Math.ceil(s.ids.length*2/mo)),o=new Float32Array(mo*r*4);o.set(s.rows),s.rows=o,a.setAttribute("vert",new ee(s.vert,4)),a.setIndex(new ee(s.idx,1));let l=1/0,c=-1/0;for(let h=0;h<s.ids.length;h++)l=Math.min(l,s.rows[h*Yn]),c=Math.max(c,s.rows[h*Yn+1]);a.boundingSphere=new va(new B(t.width/2,(l+c)/2,t.width/2),Math.hypot(t.width*.8,(c-l)/2+20)),t.rows=new os(o,mo,r,fi,Di),t.rows.needsUpdate=!0,t.mesh=new Zt(a,new We({glslVersion:ze,vertexShader:Q3,fragmentShader:tS,uniforms:{...Ut,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+o.byteLength}this.onTile(t.key)}catch(n){t.failed=e+5,console.warn(`city ${t.key}:`,n.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(Je(t.lon)*Kt)}/${Math.floor(Ye(t.lat)*Kt)}`}at(t){const e=Je(t.lon)*Kt,n=Ye(t.lat)*Kt,s=Math.floor(e),a=Math.floor(n),r=e-s,o=n-a,l=.06;for(const c of o<l?[0,-1]:o>1-l?[0,1]:[0])for(const h of r<l?[0,-1]:r>1-l?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%Kt+Kt)%Kt}/${a+c}`),f=u?.plans?.at((r-h)*Ci,(o-c)*Ci,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,e,n,s){const a=[];for(let r=Math.floor(e*Kt);r<=Math.floor(s*Kt);r++)for(let o=Math.floor(t*Kt);o<=Math.floor(n*Kt);o++){const l=this.tiles.get(`${(o%Kt+Kt)%Kt}/${r}`),c=l?.city;if(!l||!c)continue;const h=(u,f)=>gh((u*Kt-f)*Ci);for(let u=h(e,r);u<=h(s,r);u++)for(let f=h(t,o);f<=h(n,o);f++)for(const d of l.bins[u*ja+f]){const g=l.own.get(d),v=g[0]*Yn,m=(l.x+c.rows[v+2]/Ci)/Kt,p=(l.y+c.rows[v+3]/Ci)/Kt;if(m<t||m>=n||p<e||p>=s)continue;const w=Math.min(...g.map(y=>c.base[y])),x=g.map(y=>({ring:l.plans.ringOf(y).map(([_,S])=>[(l.x+_/Ci)/Kt,(l.y+S/Ci)/Kt]),foot:c.rows[y*Yn],top:c.rows[y*Yn+1]})).filter(y=>y.top>w+1&&y.top>y.foot);x.length&&a.push({id:`${l.key}#${d}`,parts:x,ground:w})}}return a}paint(t,e){const n=this.tiles.get(t),s=n?.own.get(e)?.[0];if(!n?.city||s===void 0)return null;const a=n.city.rows,r=s*Yn,o=a[r+4];return{col:[(o>>16)/255,(o>>8&255)/255,(o&255)/255],kind:a[r+7],x:n.x/Kt,y:n.y/Kt,unit:n.width*Kt,base:a[r+5]}}write(t,e,n){const s=t.city;for(const a of t.own.get(e)??[]){const r=a*Yn,[o,l]=n(t.first[r],t.first[r+1],s.base[a]);s.rows[r]=o,s.rows[r+1]=l}t.rows&&(t.rows.needsUpdate=!0)}hide(t,e){const n=this.tiles.get(t);n?.city&&(n.hidden.add(e),this.write(n,e,(s,a,r)=>[r-40,r-40]))}cut(t,e,n){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(e),this.write(s,e,(a,r,o)=>n<o+1||n<=a?[o-40,o-40]:[a,Math.min(r,n)]))}isHidden(t,e){return!!this.tiles.get(t)?.hidden.has(e)}static geo(t,e,n){return{lon:yi(t),lat:wn(e),alt:n}}}const zu=256,kl=(i,t,e)=>{let n=Math.imul(i,1597334677)^Math.imul(t,-482951495)^Math.imul(e,668265263);return n=Math.imul(n^n>>>15,-2048144777),n=Math.imul(n^n>>>13,-1028477379),((n^n>>>16)>>>0)/4294967296},pr=(i,t)=>(i%t+t)%t;function Jd(i,t,e,n){const s=Math.floor(i),a=Math.floor(t),r=i-s,o=t-a,l=r*r*r*(r*(r*6-15)+10),c=o*o*o*(o*(o*6-15)+10),h=(u,f)=>kl(pr(s+u,e),pr(a+f,e),n);return(h(0,0)*(1-l)+h(1,0)*l)*(1-c)+(h(0,1)*(1-l)+h(1,1)*l)*c}function Qd(i,t,e,n){const s=Math.floor(i),a=Math.floor(t);let r=9;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){const c=pr(s+l,e),h=pr(a+o,e),u=s+l+.1+.8*kl(c,h,n)-i,f=a+o+.1+.8*kl(c,h,n+1)-t,d=.45+.55*kl(c,h,n+2);r=Math.min(r,Math.hypot(u,f)/d)}return Math.max(0,1-r)}function nS(){const i=zu,t=new Float32Array(i*i),e=new Uint8Array(i*i*4),n=new Float32Array(i*i),s=new Float32Array(i*i);for(let u=0;u<i;u++)for(let f=0;f<i;f++){const d=f/i,g=u/i;let v=0,m=1,p=0,w=1;for(const x of[5,11,23,47,95]){const y=1-Math.abs(2*Jd(d*x+.3,g*x+.7,x,x)-1),_=y*y*w;v+=_*m,w=Math.min(1,.35+1.1*y),m*=.52}m=.5;for(const x of[4,9,19,41,83])p+=m*Jd(d*x,g*x,x,x+200),m*=.62;t[u*i+f]=v,n[u*i+f]=p,s[u*i+f]=Math.max(Qd(d*19,g*19,19,7),.75*Qd(d*37,g*37,37,17))}const a=u=>{let f=0,d=0;for(const g of u)f+=g;f/=u.length;for(const g of u)d+=(g-f)**2;return[f,Math.sqrt(d/u.length)]},[r,o]=a(n),[l,c]=a(s),h=u=>Math.max(0,Math.min(255,Math.round(u)));for(let u=0;u<i;u++)for(let f=0;f<i;f++){const d=u*i+f,g=(v,m)=>t[pr(u+m,i)*i+pr(f+v,i)];e[d*4]=h(128+(g(1,0)-g(-1,0))*330),e[d*4+1]=h(128+(g(0,1)-g(0,-1))*330),e[d*4+2]=h(128+(n[d]-r)/o*46),e[d*4+3]=h(128+(s[d]-l)/c*46)}return e}const $m={spruce:{h:17,r:2.7,y:"fall",c:3033648},fir:{h:34,r:4,y:"fall",c:2902572},pine:{h:18,r:3.1,y:"fall",c:4612154},ponderosa:{h:24,r:3.5,y:"fall",c:5005880},larch:{h:18,r:2.7,y:"fall",c:7176256},birch:{h:14,r:2.6,y:"fall",c:7178818},aspen:{h:15,r:2.3,y:"fall",c:7639626},oak:{h:14,r:5,y:"fall",c:5073711},beech:{h:21,r:4.4,y:"fall",c:5403700},cypress:{h:14,r:1.2,y:"fall",c:2834472},stonepine:{h:14,r:4.8,y:"fall",c:4678970},olive:{h:5.5,r:2.7,y:"fall",c:7766876},acacia:{h:8,r:5.2,y:"fall",c:7306303},baobab:{h:15,r:5.4,y:"fall",c:6845500},jungle:{h:25,r:4.8,y:"fall",c:3495978},emergent:{h:43,r:9,y:"fall",c:4154160},junglepalm:{h:15,r:3.4,y:"fall",c:5075508},datepalm:{h:13,r:3.6,y:"fall",c:6650440},mangrove:{h:8,r:3.6,y:"fall",c:4153134},eucalypt:{h:19,r:4.2,y:"fall",c:6846284},saguaro:{h:8,r:1.1,y:"fall",c:5795912},joshua:{h:5.5,r:2.2,y:"fall",c:7107656},juniper:{h:4.6,r:2.1,y:"fall",c:5004346},krummholz:{h:1.9,r:2.2,y:"flat",c:3426607},baldcypress:{h:21,r:3.2,y:"fall",c:6123584},bamboo:{h:10,r:2.4,y:"fall",c:7178810},treefern:{h:6,r:2.8,y:"fall",c:4943918},thorn:{h:4.6,r:2.4,y:"fall",c:7041092},snag:{h:10,r:.9,y:"fall",c:8747628},sage:{h:1.1,r:.9,y:"flat",c:8751728},creosote:{h:1.8,r:1.1,y:"flat",c:6713404},shrub:{h:2.4,r:1.6,y:"flat",c:5071668},ocotillo:{h:4,r:1.3,y:"flat",c:7043652},cholla:{h:1.6,r:.8,y:"flat",c:9869922},agave:{h:1,r:.8,y:"flat",c:8031340},fern:{h:.9,r:.9,y:"flat",c:5537850},palmetto:{h:1.6,r:1.3,y:"flat",c:6258242},heather:{h:.5,r:.8,y:"flat",c:7232092},spinifex:{h:.9,r:.9,y:"flat",c:10525274},vine:{h:1.7,r:1,y:"flat",c:6258744},boulder:{h:1.5,r:1.3,y:"kick",c:9275002},slab:{h:2.2,r:1.9,y:"kick",c:9732974},scree:{h:.7,r:1.6,y:"kick",c:9077624},termite:{h:2.6,r:.9,y:"kick",c:10119748},log:{h:.6,r:2.6,y:"kick",c:7628634},tuft:{h:.6,r:.45,y:"flat",c:9211984},tallgrass:{h:1.3,r:.6,y:"flat",c:10130770},reeds:{h:2.3,r:.6,y:"flat",c:8358474},flowers:{h:.45,r:.45,y:"flat",c:8228936},wheat:{h:.9,r:.8,y:"flat",c:12626016},corn:{h:2.4,r:.7,y:"flat",c:7178812},rice:{h:.8,r:.7,y:"flat",c:8823626}},ta=Object.keys($m);Object.fromEntries(ta.map((i,t)=>[i,t]));const iS="What grows: RESOLVE Ecoregions 2017, CC BY 4.0",sS=0,Na=1,vh=2,tp=3,vl=4,Dn=5,aS={spruce:Na,fir:Na,pine:Na,ponderosa:Na,larch:Na,baldcypress:Na,junglepalm:vh,datepalm:vh,treefern:vh,cypress:tp,saguaro:tp,acacia:vl,stonepine:vl,baobab:vl,emergent:vl,juniper:Dn,joshua:Dn,krummholz:Dn,sage:Dn,creosote:Dn,shrub:Dn,ocotillo:Dn,cholla:Dn,agave:Dn,palmetto:Dn,heather:Dn,mangrove:Dn,bamboo:Dn,spinifex:Dn},rS=new Set(["larch","birch","aspen","oak","beech","baldcypress"]),oS=i=>{const t=i/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},lS=`
// its leaves' colour, and how wide it is to its height
const vec4 PLANT[${ta.length}] = vec4[${ta.length}](${ta.map(i=>{const t=$m[i];return`vec4(${[16,8,0].map(e=>(oS(t.c>>e&255)*.72).toFixed(4)).join(", ")}, ${(t.r/t.h).toFixed(3)})`}).join(", ")});
// its form, and 8 more if it is bare in winter
const int FORM[${ta.length}] = int[${ta.length}](${ta.map(i=>(aS[i]??sS)+(rS.has(i)?8:0)).join(", ")});
`;function cS(i,t){const e=(t+(i<0?6:0))%12,n=Math.abs(i),s=Math.max(0,Math.min(1,(n-29)/9)),a=Math.max(0,Math.min(1,(48-n)/20)),r=(h,u,f)=>Math.max(0,Math.min(1,(h-u)/(f-u))),o=9+a,l=4.4-a,c=e>7?r(e,o+.9,o+1.8):1-r(e,l-.6,l+.3);return[s*(e>7?r(e,o,o+.8):e<l?1:0),s*c]}const hS=1,ep=2,np=3,uS=4,xh=5,fS=10,ip=13,Bu=32,yh=40,Xm=64,wh=3.3,dS=[[.2,.2,.18],[.235,.225,.205],[.072,.118,.034],[.05,.07,.026],[.33,.3,.26],[.06,.15,.038],[.055,.135,.125],[.52,.44,.31],[.27,.205,.14],[.088,.088,.092],[.17,.15,.135],[.26,.235,.2],[.24,.22,.2],[.012,.05,.07],[.3,.16,.1],[.3,.265,.21]],pS=[.066,.067,.071],mS=[.31,.3,.28],sp=16,Mh=i=>`vec3(${i.map(t=>t.toFixed(4)).join(", ")})`,Ym=`
const vec3 KINDS[16] = vec3[16](${dS.map(Mh).join(", ")});
const vec3 ASPHALT = ${Mh(pS)}, WALK = ${Mh(mS)};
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
  float hd = float(lanes) * ${(wh/2).toFixed(2)}, lane = (a + hd) / ${wh.toFixed(1)}, soft = 1.0 - smoothstep(0.4, 2.0, px);
  if (abs(a) < hd) c *= 1.0 + soft * (0.10 * cos((lane - 0.5) * 12.566) - 0.02);
  if (px > 1.6) return c;
  float white = 0.0, gold = 0.0, i = floor(lane + 0.5), x = (lane - i) * ${wh.toFixed(1)}, fade = 1.0 - smoothstep(0.7, 1.6, px);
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
`,Ka=1024,no=512,Ji=4,jm=`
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
`,Hu=14,be=2**Hu,Qi=32,gS=2300,vS=900,Fa=1e3,Ss=1100,Km=`
uniform float uFront;
// leave: how near a thing is to where it is seen last
float grown(vec3 at, float rank, float near, float far, out float leave) {
  float d = length(at), to = near + (far - near) * pow(1.0 - rank, 2.2); leave = d / to;
  // where streets have only just come they come up a few at a time, over a second and more, and not as a front
  float g = clamp((to - d) / (0.28 * to + 25.0), 0.0, 1.0) * clamp((uFront - length(at.xz) - 900.0 * rank) / 500.0, 0.0, 1.0);
  float b = g - 1.0; return g <= 0.0 ? 0.0 : 1.0 + 2.3 * b * b * b + 1.3 * b * b;
}`,_h=Gt+ei+Km+lS+jm+`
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
}`,ap=Gt+ln+`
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
}`,bh=Gt+ei+Km+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position, normal; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; float leave, g = grown(o, how.x, 420.0, ${Ss.toFixed(1)}, leave), c = cos(at.w), s = sin(at.w), kind = floor(how.z * 255.0 + 0.5);
  vec3 q = position; if (kind > 0.5 && kind < 1.5) q *= vec3(1.25, 1.45, 1.08); q *= 0.94 + 0.12 * how.w;
  vec3 p = bend(o + vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c) * g); vP = p; vQ = position; vHow = vec4(how.y, kind, how.w, how.x); vN = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,Sh=Gt+ln+`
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
}`,rp=Gt+ei+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFront, uFar; in vec3 position; in vec4 road; out vec3 vP, vW; out vec3 vA; flat out int vCode;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float up = clamp((uFront - length(p.xz)) / 500.0, 0.0, 1.0) * (1.0 - smoothstep(0.84, 0.99, length(p) / uFar)); up = up * up * (3.0 - 2.0 * up);
  p.y -= (1.0 - up) * 70.0; p = bend(p); vP = p; vW = position; vA = road.xyw; vCode = int(road.z + 0.5);
  gl_Position = up > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,op=Gt+ln+Uo+Ym+`
in vec3 vP, vW, vA; flat in int vCode; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy) + 1e-9); if (dot(n, vP) > 0.0) n = -n; float px = max(length(dx), length(dy)); vec3 c; stand(vP, n);
  if (vCode >= ${Xm}) { c = painted(asphalt(vW.xz, px), vA.x, vA.z, vA.y, vCode, px); }
  else if (vCode == ${Bu}) c = rails(vec3(0.15, 0.135, 0.12), vA.x, vA.y, px);
  else { float fine = 1.0 - smoothstep(0.2, 1.4, px); c = vec3(0.29, 0.28, 0.265) * (0.86 + 0.22 * noise(vec2(vA.y * 0.12, vW.y * 0.3)) + 0.16 * fine * (noise(vec2(vA.y * 1.4, vW.y * 2.0)) - 0.5)); c *= 1.0 - 0.3 * fine * band(vA.y / 12.0, 0.0, 0.02, px / 12.0); }
  // its lamps, what they come to between them
  o = film(air(c * (light(n) + LAMP * uHour.y * 3.2 * max(n.y, 0.0)), vP));
}`;function lp(i,t){const e=[],n=[],s=(r,o)=>{for(let l=0;l+1<o;l++)for(let c=0;c<i;c++){const h=r+l*(i+1)+c,u=h+i+1;n.push(h,u,h+1,h+1,u,u+1)}};for(const[r,o]of[[1,t],[0,2]]){const l=e.length/3;for(let c=0;c<o;c++)for(let h=0;h<=i;h++)e.push(h/i,c/(o-1),r);s(l,o)}const a=new ge;return a.setAttribute("position",new ae(e,3)),a.setIndex(n),a}function xS(){const i=[],t=[],e=[],n=(a,r,o,l,c,h=a,u=r,f=c)=>{const d=[[a,o,-c],[r,o,-c],[r,o,c],[a,o,c],[h,l,-f],[u,l,-f],[u,l,f],[h,l,f]];for(const[g,v,m,p,w]of[[4,7,6,5,[0,1,0]],[0,4,5,1,[0,0,-1]],[2,6,7,3,[0,0,1]],[1,5,6,2,[1,0,0]],[3,7,4,0,[-1,0,0]]]){const x=i.length/3;for(const y of[g,v,m,p])i.push(...d[y]),t.push(...w);e.push(x,x+1,x+2,x,x+2,x+3)}};n(-2.25,2.25,.22,.92,.9),n(-1.7,.95,.92,1.46,.84,-1.2,.3,.7);const s=new ge;return s.setAttribute("position",new ae(i,3)),s.setAttribute("normal",new ae(t,3)),s.setIndex(e),s}const yS=[[-11,49.5,2,61],[122,24,146,46],[112,-44,180,-10],[68,5,90,36],[16,-35,41,-15],[97,1,106,21],[29,-12,42,5]];class wS{constructor(t,e){this.jobs=t,this.regions=e,this.none=new os(new Uint8Array(4),1,1),this.none.needsUpdate=!0,this.carAt.setUsage(cr),this.carHow.setUsage(cr),this.cars=new Zt(this.instanced(this.car,this.carAt,this.carHow),this.material(bh,Sh,{value:1e9})),this.cars.frustumCulled=!1,this.group.add(this.cars)}group=new fn;none;gold={value:1};picture=null;was=0;reach={value:2800};tiles=new Map;near=lp(8,7);far=lp(5,5);car=xS();cars;carAt=new Rn(new Float32Array(Fa*4),4);carHow=new Rn(new Uint8Array(Fa*4),4,!0);asking=0;left=!1;cabs=!1;wanting=0;bytes=0;moving=0;ms=[];plenty=1;material(t,e,n,s=Hi){return new We({glslVersion:ze,vertexShader:t,fragmentShader:e,side:s,uniforms:{...Ut,uFront:n,uFar:this.reach,uGold:this.gold}})}tone_=new B;instanced(t,e,n){const s=new Os;s.index=t.index;for(const a of Object.keys(t.attributes))s.setAttribute(a,t.getAttribute(a));return s.setAttribute("at",e),s.setAttribute("how",n),s.instanceCount=0,s}distance(t,e){const n=e.k/be,s=Gn((t.x+.5)/be-e.mx)*e.k,a=((t.y+.5)/be-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(a)-n/2))}update(t,e,n,s){const a=Math.max(0,Math.min(.1,e-this.was));this.was=e,this.wanting=0;const r=this.reach.value,o=[],{lon:l,lat:c}=t.at;if(this.gold.value=l<-30?1:0,this.left=yS.some(([h,u,f,d])=>l>h&&l<f&&c>u&&c<d),this.cabs=l>-74.05&&l<-73.85&&c>40.68&&c<40.9,s<gS&&s>-500)for(const[h,u]of[[t.at,r],[n,r*.5]]){const f=Je(h.lon),d=Ye(h.lat),g=u/t.k;for(let v=Math.max(0,Math.floor((d-g)*be));v<=Math.min(be-1,Math.floor((d+g)*be));v++)for(let m=Math.floor((f-g)*be);m<=Math.floor((f+g)*be);m++){const p=(m%be+be)%be,w=`${p}/${v}`;let x=this.tiles.get(w);if(!x){if(x={x:p,y:v,key:w,width:nr*Math.cos(wn((v+.5)/be)*Math.PI/180)/be,s:null,field:null,mean:null,deck:null,chunks:[],bins:new Map,born:0,dist:0,asked:!1,failed:0,tint:0,mats:[],bytes:0,lines:[],front:{value:0},low:0,high:0},x.dist=this.distance(x,t),h===t.at&&x.dist>r)continue;this.tiles.set(w,x)}x.s||(this.wanting++,!x.asked&&e>x.failed&&!o.includes(x)&&o.push(x))}}o.sort((h,u)=>this.distance(h,t)-this.distance(u,t));for(const h of o){if(this.asking>=2)break;this.load(h,e)}for(const h of this.tiles.values()){if(h.dist=this.distance(h,t),!h.asked&&h.dist>r+h.width){this.drop(h);continue}if(!h.s)continue;h.born||(h.born=e),h.front.value=Math.max(0,h.dist-100)+(e-h.born)*vS;const u=h.mats[0].uniforms,f=this.picture?.(Hu,h.x,h.y)??null;if(f){u.uMap.value=f.tex,u.uMapAt.value.set(...f.at);const p=u.uTone.value;h.tint?p.lerp(this.tone_.set(...f.tone),1-Math.exp(-a/.5)):p.set(...f.tone),h.tint=Math.min(1,h.tint+.01+a)}else h.tint=0,u.uMap.value=this.none;u.uTint.value=h.tint;const d={mx:h.x/be,my:h.y/be,alt:0,k:h.width*be};h.deck&&(h.deck.visible=h.dist<r,t.place(h.deck,d));const g=Gn(d.mx-t.mx)*t.k,v=(d.my-t.my)*t.k,m=h.width/Ji/2;for(const p of h.chunks){const w=Math.hypot(Math.max(0,Math.abs(g+p.x)-m),Math.max(0,s-40),Math.max(0,Math.abs(v+p.z)-m));if(p.trees){const x=this.count(p.ranks,w,420,r);if(p.trees.visible=x>0,x){const y=p.trees.geometry,_=w<500?this.near:this.far;y.index!==_.index&&(y.index=_.index,y.setAttribute("position",_.getAttribute("position"))),y.instanceCount=x,t.place(p.trees,d)}}if(p.cars){const x=this.count(p.carRanks,w,420,Ss);p.cars.visible=x>0,x&&(p.cars.geometry.instanceCount=x,t.place(p.cars,d))}}}this.drive(t,e,s)}count(t,e,n,s){if(e>=s)return 0;const a=(e<=n?1:1-((e-n)/(s-n))**(1/2.2))*255*this.plenty;let r=0,o=t.length;for(;r<o;){const l=r+o>>1;t[l]<=a?r=l+1:o=l}return r}drive(t,e,n){let s=0;const a=this.carAt.array,r=this.carHow.array;if(n<Ss)for(const o of this.tiles.values()){if(!o.s||o.dist>Ss||s>=Fa)continue;const l=Gn(o.x/be-t.mx)*t.k,c=(o.y/be-t.my)*t.k,h=t.k/(o.width*be);for(let u=0;u<o.lines.length&&s<Fa;u++){const{r:f,s:d,box:g}=o.lines[u],v=f.p,m=d.length,p=d[m-1],w=Math.floor(p/f.gap);if(!w)continue;const x=Math.max(0,g[0]*h+l,-(g[2]*h+l)),y=Math.max(0,g[1]*h+c,-(g[3]*h+c)),_=x*x+y*y+n*n;if(_>Ss*Ss)continue;const S=_<=420*420?255:255*(1-((Math.sqrt(_)-420)/(Ss-420))**(1/2.2)),E=p/w;for(let R=0;R<f.lanes&&s<Fa;R++){const b=(R+.5)*3.3-f.hd,M=!f.one&&(f.lanes===1?!1:b<0!==this.left),T=e*f.v*(.85+.3*((u*7+R*13)%10/10))*(M?-1:1)+u*37.3+R*11.9,P=Math.floor(T/E),k=T-P*E;for(let N=0;N<w&&s<Fa;N++){const H=((N-P)%w+w)%w,F=(Math.imul(H+1,2654435761)^Math.imul(u+3,1597334677)^Math.imul(R+5,951274213))>>>0,z=F>>>8&255;if(z>S||(F&255)>235-60*(1-this.plenty))continue;const U=k+N*E;let W=1,X=m-1;for(;W<X;){const mt=W+X>>1;d[mt]<U?W=mt+1:X=mt}const J=Math.max(.01,d[W]-d[W-1]),ut=Math.min(1,(U-d[W-1])/J),ht=W*3-3,kt=(v[ht+3]-v[ht])/J,yt=(v[ht+5]-v[ht+2])/J,Y=(v[ht]+(v[ht+3]-v[ht])*ut-yt*b)*h+l,Q=(v[ht+2]+(v[ht+5]-v[ht+2])*ut+kt*b)*h+c,dt=420+(Ss-420)*(1-z/255)**2.2;if(Y*Y+Q*Q+n*n>dt*dt)continue;const At=Math.min(1,Math.min(U,p-U)/14);a[s*4]=Y,a[s*4+1]=v[ht+1]+(v[ht+4]-v[ht+1])*ut-t.alt+.05-(1-At)*2.2,a[s*4+2]=Q,a[s*4+3]=Math.atan2(yt,kt)+(M?Math.PI:0),r[s*4]=z,r[s*4+1]=F>>>15&255,r[s*4+2]=this.cabs&&(F>>>23&7)<3?2:(F>>>26)%8===0?1:0,r[s*4+3]=F>>>3&255,s++}}}}this.moving=s,this.cars.geometry.instanceCount=s,this.cars.visible=s>0,s&&(this.carAt.needsUpdate=this.carHow.needsUpdate=!0)}async load(t,e){t.asked=!0,this.asking++;let n=0;try{const s=await this.jobs.ask({do:"street",x:t.x,y:t.y,regions:await this.regions(t.x/be,t.y/be,(t.x+1)/be,(t.y+1)/be)}),a=s.street;this.ms.push(s.ms??0),t.field=new os(a.field,Ka,Ka),t.field.needsUpdate=!0,t.mean=new os(a.mean,no,no),t.mean.generateMipmaps=!0,t.mean.minFilter=ui,t.mean.magFilter=Re,t.mean.anisotropy=4,t.mean.needsUpdate=!0;for(const h of[t.field,t.mean])h.onUpdate=()=>{h.image={data:null,width:h.image.width,height:h.image.height},h.onUpdate=null};n+=Ka*Ka*4+Math.round(no*no*16/3);const r=this.material(_h,ap,t.front,Ne),o=this.material(bh,Sh,t.front),l=this.material(rp,op,t.front,Ne);if(t.mats=[r,o,l],Object.assign(r.uniforms,{uMap:{value:this.none},uMapAt:{value:new B(0,0,1)},uTone:{value:new B(1,1,1)},uTint:{value:0},uWide:{value:t.width}}),a.deck){const h=new ge;h.setAttribute("position",new ee(a.deck.pos,3)),h.setAttribute("road",new ee(a.deck.road,4)),h.setIndex(new ee(a.deck.idx,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=80,t.deck=new Zt(h,l),this.group.add(t.deck),n+=a.deck.pos.byteLength+a.deck.road.byteLength+a.deck.idx.byteLength,t.low=1/0,t.high=-1/0;for(let u=0;u<a.spans.length;u+=7){const f=a.spans,d=f[u+6],g=v=>Math.max(0,Math.min(Qi-1,Math.floor(v/t.width*Qi)));t.low=Math.min(t.low,f[u+1],f[u+4]),t.high=Math.max(t.high,f[u+1],f[u+4]);for(let v=g(Math.min(f[u+2],f[u+5])-d);v<=g(Math.max(f[u+2],f[u+5])+d);v++)for(let m=g(Math.min(f[u],f[u+3])-d);m<=g(Math.max(f[u],f[u+3])+d);m++){const p=t.bins.get(v*Qi+m);p?p.push(u):t.bins.set(v*Qi+m,[u])}}}const c=(h,u,f,d)=>{const g=u?h.ends[u-1]:0,v=h.ends[u];if(v<=g)return[null,new Uint8Array(0)];const m=h.at.slice(g*4,v*4),p=h.how.slice(g*4,v*4),w=this.instanced(f,new Rn(m,4),new Rn(p,4,!0));let x=1/0,y=-1/0;for(let E=1;E<m.length;E+=4)x=Math.min(x,m[E]),y=Math.max(y,m[E]);const _=t.width/Ji;w.boundingSphere=new va(new B((u%Ji+.5)*_,(x+y)/2+6,(Math.floor(u/Ji)+.5)*_),Math.hypot(_*.71,(y-x)/2+16)+12);const S=new Zt(w,d);return S.visible=!1,this.group.add(S),n+=m.byteLength+p.byteLength,[S,Uint8Array.from({length:v-g},(E,R)=>p[R*4])]};for(let h=0;h<Ji*Ji;h++){const[u,f]=c(a.trees,h,this.far,r),[d,g]=c(a.parked,h,this.car,o),v=t.width/Ji;t.chunks.push({trees:u,cars:d,ranks:f,carRanks:g,x:(h%Ji+.5)*v,z:(Math.floor(h/Ji)+.5)*v})}t.lines=a.runs.map(h=>{const u=h.p.length/3,f=new Float32Array(u),d=[1/0,1/0,-1/0,-1/0];for(let g=0;g<u;g++){const v=h.p[g*3],m=h.p[g*3+2];g&&(f[g]=f[g-1]+Math.hypot(v-h.p[g*3-3],m-h.p[g*3-1])),d[0]=Math.min(d[0],v),d[1]=Math.min(d[1],m),d[2]=Math.max(d[2],v),d[3]=Math.max(d[3],m)}return{r:h,s:f,box:d}}),a.field=a.mean=new Uint8Array(0),a.trees=a.parked={at:new Float32Array(0),how:new Uint8Array(0),ends:new Uint32Array(0)},a.deck=null,t.s=a,t.bytes=n,this.bytes+=n}catch(s){t.failed=e+6,console.warn(`street ${t.key}:`,s.message)}finally{t.asked=!1,this.asking--}}drop(t){for(const e of[t.deck,...t.chunks.flatMap(n=>[n.trees,n.cars])])if(e)if(this.group.remove(e),e===t.deck)e.geometry.dispose();else{const n=e.geometry;for(const s of Object.keys(n.attributes))s!=="at"&&s!=="how"&&n.deleteAttribute(s);n.index=null,n.dispose()}this.bytes-=t.bytes,t.field?.dispose(),t.mean?.dispose();for(const e of t.mats)e.dispose();this.tiles.delete(t.key)}of(t,e,n){const s=2**(t-Hu),a=this.tiles.get(`${Math.floor(e/s)}/${Math.floor(n/s)}`);return a?.s&&a.field?{field:a.field,mean:a.mean,at:[e/s%1,n/s%1,1/s],front:a.front.value}:null}at(t){const e=Je(t.lon)*be,n=Ye(t.lat)*be,s=this.tiles.get(`${Math.floor(e)}/${Math.floor(n)}`);if(!s?.s||!s.deck||t.alt>s.high+1.2||t.alt<s.low-2)return!1;const a=(e-s.x)*s.width,r=(n-s.y)*s.width,o=s.s.spans;for(const l of s.bins.get(Math.min(Qi-1,Math.floor(r/s.width*Qi))*Qi+Math.min(Qi-1,Math.floor(a/s.width*Qi)))??[]){const c=o[l+3]-o[l],h=o[l+5]-o[l+2],u=Math.max(0,Math.min(1,((a-o[l])*c+(r-o[l+2])*h)/Math.max(.01,c*c+h*h)));if(Math.hypot(a-o[l]-c*u,r-o[l+2]-h*u)<o[l+6]&&Math.abs(o[l+1]+(o[l+4]-o[l+1])*u-.3-t.alt)<1.2)return!0}return!1}ready(t){return!!this.tiles.get(`${Math.floor(Je(t.lon)*be)}/${Math.floor(Ye(t.lat)*be)}`)?.s}get count_(){let t=0;for(const e of this.tiles.values())e.s&&t++;return{tiles:t,bytes:this.bytes,moving:this.moving}}warm(){const t=new Rn(new Float32Array([0,0,-50,5]),4),e=new Rn(new Uint8Array(4),4,!0),n=(a,r,o)=>{const l=this.instanced(a,t,e);return l.instanceCount=1,new Zt(l,this.material(r,o,{value:1e9},r===_h?Ne:Hi))},s=new ge;return s.setAttribute("position",new ae([0,0,-50,1,0,-50,0,1,-50],3)),s.setAttribute("road",new ae(new Float32Array(12),4)),[n(this.near,_h,ap),n(this.car,bh,Sh),new Zt(s,this.material(rp,op,{value:1e9},Ne))]}}const yn=32,Gu=64,go=Gu+2;function MS(){const i=yn+1,t=[];for(let e=0;e<yn;e++)t.push(e);for(let e=0;e<yn;e++)t.push(e*i+yn);for(let e=yn;e>0;e--)t.push(yn*i+e);for(let e=yn;e>0;e--)t.push(e*i);return t}function _S(){const i=yn+1,t=[],e=MS();for(let n=0;n<yn;n++)for(let s=0;s<yn;s++){const a=n*i+s,r=a+1,o=a+i,l=o+1;t.push(a,o,r,r,o,l)}return e.forEach((n,s)=>{const a=e[(s+1)%e.length],r=i*i+s,o=i*i+(s+1)%e.length;t.push(n,a,r,a,o,r)}),Uint16Array.from(t)}function cp(i,t,e){const n=yn+1,s=Math.max(0,Math.min(yn-1e-6,t*yn)),a=Math.max(0,Math.min(yn-1e-6,e*yn)),r=Math.floor(s),o=Math.floor(a),l=s-r,c=a-o,h=o*n+r;return l+c<=1?i[h]+(i[h+1]-i[h])*l+(i[h+n]-i[h])*c:i[h+n+1]+(i[h+n]-i[h+n+1])*(1-l)+(i[h+1]-i[h+n+1])*(1-c)}const Oa=6,hp=16,Eh=1.9,up=24576,fp=.7,dp=4,za=(i,t,e)=>i*2**34+t*2**17+e,bS=Gt+ei+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh; uniform vec4 uCoarse; uniform vec3 uTone[4], uToneUp[4];
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH; out vec3 vTone, vToneUp;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vec2 k = vert.xy; vTone = mix(mix(uTone[0], uTone[1], k.x), mix(uTone[2], uTone[3], k.x), k.y); vToneUp = mix(mix(uToneUp[0], uToneUp[1], k.x), mix(uToneUp[2], uToneUp[3], k.x), k.y);
  vMorph = max(max(smoothstep(0.58, 0.98, d / uEyeSplit), uFresh), mix(mix(uCoarse.x, uCoarse.y, k.x), mix(uCoarse.z, uCoarse.w, k.x), k.y));
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  // the skirt is the rim's own ground hung down: it says the rim's height, or a sea has a line of land round every tile of it
  if (gl_VertexID >= ${(yn+1)**2}) vH += max(6.0, uWidth * 0.03);
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,SS=Gt+ln+Uo+Ym+jm+`
uniform sampler2D uField, uMean; uniform vec4 uStreetAt; uniform float uFront, uStreetFar;
uniform float uCity; uniform sampler2D uNight, uWaters; uniform vec4 uNightAt, uWatersAt; uniform sampler2D uMap, uUp; uniform vec4 uMapAt, uUpAt; uniform vec2 uCorner; uniform float uSpan; uniform sampler2D uRelief, uReliefUp; uniform vec3 uReliefAt; uniform vec4 uLine; uniform float uSide;
in vec3 vP; in vec2 vUv; in vec2 vSlope; in float vMorph; in float vH; in vec3 vTone, vToneUp; out vec4 o;
// a kind of ground, up close: grass is mown or not, paving is laid
vec3 kindOf(int k, vec2 w, float px) {
  vec3 c = KINDS[k]; float fine = 1.0 - smoothstep(0.2, 0.9, px), mid = 1.0 - smoothstep(1.0, 5.0, px);
  if (k == ${ep} || k == ${np} || k == ${xh}) { c *= 1.0 + mid * 0.5 * (noise(w * 0.16) - 0.5) + fine * 0.6 * (noise(w * 2.3) - 0.5); if (k == ${xh}) c *= 1.0 + 0.16 * mid * (step(0.5, fract(w.x / 11.0)) - 0.5); }
  else if (k == ${hS} || k == ${uS}) c *= 1.0 + mid * 0.42 * (h21(floor(w / 13.0)) - 0.5) + mid * 0.24 * (noise(w * 0.21) - 0.5) + fine * 0.18 * (noise(w * 2.9) - 0.5);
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
  vec2 q = uv * ${Ka}.0 - 0.5; ivec2 b = ivec2(floor(q)); vec2 f = q - vec2(b); int at = (f.x > 0.5 ? 1 : 0) + (f.y > 0.5 ? 2 : 0);
  ivec4 t[4]; float share[4];
  for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i & 1, i >> 1); t[i] = ivec4(texelFetch(uField, clamp(b + o, ivec2(0), ivec2(${Ka-1})), 0) * 255.0 + 0.5); share[i] = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y); }
  // the kerb lies between texels; what is along and across is the nearest's, helped by those that speak of the same road
  float edge = 0.0, wet = 0.0, a = 0.0, s = 0.0, sum = 0.0; vec3 g = vec3(0.0); ivec4 m = t[at];
  for (int i = 0; i < 4; i++) {
    int k = t[i].w; edge += share[i] * float(t[i].x);
    bool grown = k == 0 || k == ${ep} || k == ${np} || k == ${xh};
    g += share[i] * (k == 0 ? photo : grown ? photo * kindOf(k, w, px) / KINDS[k] : k >= ${yh} ? pull * WALK * (1.0 + 0.16 * (1.0 - smoothstep(0.3, 1.4, px)) * (h21(floor(w / 1.5)) - 0.5)) : (k == ${ip} ? vec3(1.0) : pull) * kindOf(k == ${Bu} ? ${fS} : k, w, px)); wet += k == ${ip} ? share[i] : 0.0; laid += grown ? 0.0 : share[i];
    int along = t[i].z - m.z; along += along > 128 ? -256 : along < -128 ? 256 : 0;
    if (k == m.w && abs(t[i].y - m.y) < 28 && abs(along) < 28) { a += share[i] * float(t[i].y); s += share[i] * float(m.z + along); sum += share[i]; }
  }
  edge = edge / 8.0 - ${sp}.0; a = a / max(sum, 0.01) / 8.0 - ${sp}.0; s = s / max(sum, 0.01) / 8.0;
  if (m.w >= ${yh}) {
    vec3 r = asphalt(w, px) * pull;
    if (m.w >= ${Xm}) r = painted(r, a, abs(a) - edge, s, m.w, px); else r = crossing(r, a, s, px);
    float on = clamp(0.5 - edge / max(px, 0.12), 0.0, 1.0), kerb = stroke(edge - 0.1, 0.12, px) * (1.0 - smoothstep(0.4, 1.4, px));
    g = mix(g, r, on); g = mix(g, vec3(0.42, 0.41, 0.39) * pull, kerb * 0.6);
  } else if (m.w == ${Bu}) g = rails(g, a, s, px);
  if (uHour.y > 0.01 && m.w >= ${yh}) {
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
  vec3 n = normalize(vec3(-vSlope.x, 1.0, -vSlope.y)); float d = length(vP), made = 0.0; vec2 rv = (vUv * ${Gu}.0 + 1.0) / ${go}.0;
  // the light's own shape of the ground, finer than the mesh. Where it is all but level a byte is too coarse for it, and the mesh's will do
  vec4 rf = mix(texture(uRelief, rv), texture(uReliefUp, (uReliefAt.xy + vUv * uReliefAt.z) * ${Gu/go} + ${1/go}), vMorph); vec2 rs = (rf.rg * 255.0 - 127.5) / 127.0; n = normalize(mix(n, vec3(rs.x, sqrt(max(1.0 - dot(rs, rs), 0.01)), rs.y), smoothstep(0.03, 0.10, length(rs)))); float hollow = rf.b * 2.0 - 1.0;
  vec2 w = uCorner + vUv * uSpan; float px = max(length(dFdx(w)), length(dFdy(w))), town = 0.0, water = 0.0, lamp = 0.0; stand(vP, n);
  vec3 bare = c, n0 = n; Land l = wild(c, n, w, vH, hollow); c = l.c;
  if (uStreetAt.w > 0.5) {
    // it spreads out from under the eye, and goes again before its tile does
    float lie = length(vP.xz); town = smoothstep(0.0, 1500.0, uFront - lie + 150.0 * (noise(w * 0.012) - 0.5)) * (1.0 - smoothstep(0.22, 0.97, d / uStreetFar));
    if (town > 0.0) {
      // What the map draws is the photograph with more to it, and not another country. Grass and woods keep the picture's own colour; what is laid is brought to the
      // light that the picture has there over some forty metres, whole from far off, a little near by, where asphalt is asphalt. So there is no line where it begins
      vec2 at = uStreetAt.xy + vUv * uStreetAt.z; float blur = 42.0 / uSpan; vec4 mean = textureLod(uMean, at, max(0.0, log2(blur * uStreetAt.z * ${no}.0))); vec3 pull = vec3(1.0);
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
}`,pp=()=>[0,1,2,3].map(()=>new B(1,1,1));class ES{constructor(t,e,n,s,a=11e4){this.jobs=t,this.renderer=e,this.streets=n,this.snow=s,this.far=a,this.images=new Om(e),n.picture=(r,o,l)=>this.picture(r,o,l)}group=new fn;tiles=new Map;corners=new Map;fine=new Set;last={mx:0,my:0,at:-1,vx:0,vy:0};index=new ee(_S(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,e,n,s){const a=za(t,e,n);let r=this.tiles.get(a);return r||this.tiles.set(a,r={other:[1,1,1],year:[1,1,1],again:0,id:a,z:t,x:e,y:n,key:`${t}/${e}/${n}`,parent:s,kids:null,mesh:null,data:null,image:null,relief:null,turn:-1,state:"new",failed:0,used:0,born:0,width:nr*Math.cos(wn((n+.5)/2**t)*Math.PI/180)/2**t,dist:0}),r.used=this.frame,r}slide=1;was=0;update(t,e){this.slide=1-Math.exp(-Math.min(1,Math.max(0,e-this.was))/1.4),this.was=e,this.frame++,this.drawn=0,this.wanting=0;const n=[],s=[],a=2**Oa,r=f=>{const d=2**f.z,g=t.k/d,v=Gn((f.x+.5)/d-t.mx)*t.k,m=((f.y+.5)/d-t.my)*t.k,p=f.data?Math.max(0,f.data.min-t.alt,t.alt-f.data.max):0;return Math.hypot(Math.max(0,Math.abs(v)-g/2),p,Math.max(0,Math.abs(m)-g/2))},o=this.last,l=e-o.at;if(l>.02){const f=o.at<0||l>1?0:1-Math.exp(-l/.5);o.vx+=(Gn(t.mx-o.mx)/l-o.vx)*f,o.vy+=((t.my-o.my)/l-o.vy)*f,(!f||Math.hypot(o.vx,o.vy)*t.k>12e3)&&(o.vx=o.vy=0),o.mx=t.mx,o.my=t.my,o.at=e}const c=f=>{const d=2**f.z,g=t.k/d,v=Gn((f.x+.5)/d-t.mx-o.vx*dp)*t.k,m=((f.y+.5)/d-t.my-o.vy*dp)*t.k,p=f.data?Math.max(0,f.data.min-t.alt,t.alt-f.data.max):0;return Math.hypot(Math.max(0,Math.abs(v)-g/2),p,Math.max(0,Math.abs(m)-g/2))};this.fine.clear();const h=f=>{if(f.dist=r(f),f.state!=="here"){f.state==="new"&&e>f.failed&&n.push(f),this.wanting++;return}this.fine.add(f.id);const d=f.dist<f.width*Eh;if(f.z<hp&&(d||c(f)<f.width*Eh)){f.kids=[0,1,2,3].map(v=>this.tile(f.z+1,f.x*2+(v&1),f.y*2+(v>>1),f));const g=d&&f.kids.every(v=>v.state==="here");for(const v of f.kids)g?h(v):(v.dist=r(v),v.state==="new"&&e>v.failed&&n.push(v),d&&v.state!=="here"&&this.wanting++);if(g)return}s.push(f)},u=Math.max(this.far,5e4+Math.sqrt(1276e4*Math.max(0,t.alt)))/t.k;for(let f=Math.max(0,Math.floor((t.my-u)*a));f<=Math.min(a-1,Math.floor((t.my+u)*a));f++)for(let d=Math.floor((t.mx-u)*a);d<=Math.floor((t.mx+u)*a);d++)h(this.tile(Oa,(d%a+a)%a,f,null));n.sort((f,d)=>f.z-d.z||f.dist-d.dist);for(const f of n){if(this.asking>=10)break;this.load(f,e)}for(const f of this.tiles.values())f.mesh&&(f.mesh.visible=!1);for(const f of s){const d=f.mesh,g=d.material.uniforms;d.visible=!0,this.drawn++,f.born||(f.born=e),t.place(d,{mx:f.x/2**f.z,my:f.y/2**f.z,alt:0,k:nr*Math.cos(wn((f.y+.5)/2**f.z)*Math.PI/180)}),g.uEyeSplit.value=f.parent?f.parent.width*Eh:1e9;const v=f.z>=14?this.streets.of(f.z,f.x,f.y):null;if(v?(g.uField.value=v.field,g.uMean.value=v.mean,g.uStreetAt.value.set(v.at[0],v.at[1],v.at[2],1),g.uFront.value=v.front):g.uStreetAt.value.w=0,f.turn!==this.snow.turn){f.turn=this.snow.turn;const m=2**f.z,p=yi(f.x/m),w=yi((f.x+1)/m),x=wn(f.y/m),y=wn((f.y+1)/m),_=g.uLineTo.value;_.set(this.snow.at(p,x),this.snow.at(w,x),this.snow.at(p,y),this.snow.at(w,y)),g.uSide.value=Math.max(-1,Math.min(1,(x+y)/30)),(!f.born||f.born===e)&&g.uLine.value.copy(_)}g.uLine.value.lerp(g.uLineTo.value,this.slide),g.uFresh.value=f.parent?Math.max(0,1-(e-f.born)/fp):0,this.dress(f,g,l),f.again&&e>f.again&&(f.again=0,this.better(f,e))}if(this.frame%60===0)for(const f of this.tiles.values())f.used<this.frame-400&&f.state!=="asked"&&this.drop(f);if(this.frame%240===0)for(const[f,d]of this.corners)d.frame<this.frame-200&&this.corners.delete(f)}async load(t,e){t.state="asked",this.asking++;try{const[n,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=n.ground,t.image=s,this.tune(t),s.lent&&(t.again=e+15);const a=t.relief=new os(t.data.relief,go,go);a.minFilter=ui,a.magFilter=Re,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0;const r=new ge;r.setAttribute("vert",new ee(t.data.vert,4)),r.setAttribute("slope",new ee(t.data.slope,2)),r.setIndex(this.index),r.boundingSphere=new va(new B(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const o=nr*Math.cos(wn((Math.floor(t.y/2**(t.z-Oa))+.5)/2**Oa)*Math.PI/180),l=t.parent?.image??s,c=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],h=s.at(t.z,t.x,t.y),u=t.parent?l.at(t.parent.z,t.parent.x,t.parent.y):h,f=new We({glslVersion:ze,vertexShader:bS,fragmentShader:SS,uniforms:{...Ut,uGold:this.streets.gold,uStreetFar:this.streets.reach,uField:{value:this.streets.none},uMean:{value:this.streets.none},uStreetAt:{value:new $t(0,0,1,0)},uFront:{value:0},uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCoarse:{value:new $t(1,1,1,1)},uTone:{value:pp()},uToneUp:{value:pp()},uCorner:{value:new Ht(t.x/2**t.z*o%up,t.y/2**t.z*o%up)},uSpan:{value:o/2**t.z},uRelief:{value:a},uReliefUp:{value:t.parent?.relief??a},uReliefAt:{value:new B(c[0],c[1],c[2])},uLine:{value:new $t(9e3,9e3,9e3,9e3)},uLineTo:{value:new $t(9e3,9e3,9e3,9e3)},uSide:{value:1},uMap:{value:s.tex},uUp:{value:l.tex},uMapAt:{value:new $t(h[0],h[1],h[2],h[2])},uUpAt:{value:new $t(u[0]+c[0]*u[2],u[1]+c[1]*u[2],u[2]*c[2],u[2]*c[2])}}});t.mesh=new Zt(r,f),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(n){t.state="new",t.failed=e+4,console.warn(`ground ${t.key}:`,n.message)}finally{this.asking--}}tune(t){const e=t.parent,n=t.image,s=e?.image;if(!e||!n||!s||n.key===s.key){e&&(t.other=[...e.other],t.year=[...e.year]);return}const a=n.at(t.z,t.x,t.y),r=s.at(t.z,t.x,t.y),o=bd(n,...a),l=bd(s,...r);if(!o||!l)return;const c=n.key[0]===s.key[0],h=o.map((u,f)=>Math.max(.4,Math.min(2.5,(l[f]+.002)/(u+.002))));for(const u of[0,1,2])t.other[u]=c?e.other[u]**.55:h[u]*e.other[u]*e.year[u],t.year[u]=c?Math.max(.5,Math.min(2,h[u]*e.year[u]**.9)):1}corner(t,e,n,s){const a=2**t,r=(e%a+a)%a,o=za(t,r,n);let l=this.corners.get(o);if(l&&l.frame===this.frame)return l;let c=!0,h=0,u=0,f=0,d=0;for(let g=0;g<4;g++){const v=n-(g>>1);if(v<0||v>=a)continue;const m=za(t,(r-(g&1)+a)%a,v),p=this.tiles.get(m);this.fine.has(m)||(c=!1),p?.image&&(h+=p.other[0]*p.year[0],u+=p.other[1]*p.year[1],f+=p.other[2]*p.year[2],d++)}if(d?(h/=d,u/=d,f/=d):h=u=f=1,!l)this.corners.set(o,l={v:1,r:h,g:u,b:f,frame:0});else{const g=1-Math.exp(-Math.min(s,.2)/.5),v=s>0?g:0;l.r+=(h-l.r)*v,l.g+=(u-l.g)*v,l.b+=(f-l.b)*v}return l.v=Math.max(0,Math.min(1,l.v+(c||t===Oa?-1:1)*Math.min(s,.1)/fp)),l.frame=this.frame,l}dress(t,e,n){const s=e.uCoarse.value,a=e.uTone.value,r=e.uToneUp.value,o=t.parent,l=[0,0,0,0];for(let u=0;u<4;u++){const f=this.corner(t.z,t.x+(u&1),t.y+(u>>1),n);a[u].set(f.r,f.g,f.b),l[u]=f.v*f.v*(3-2*f.v)}if(s.set(l[0],l[1],l[2],l[3]),!o){for(let u=0;u<4;u++)r[u].copy(a[u]);return}const c=[0,1,2,3].map(u=>this.corner(o.z,o.x+(u&1),o.y+(u>>1),n)),h=this.mix_;for(let u=0;u<4;u++){const f=((t.x&1)+(u&1))/2,d=((t.y&1)+(u>>1))/2;h.set(0,0,0),c.forEach((g,v)=>{const m=(v&1?f:1-f)*(v>>1?d:1-d);h.x+=g.r*m,h.y+=g.g*m,h.z+=g.b*m}),r[u].copy(h)}}mix_=new B;async better(t,e){const n=await this.images.get(t.z,t.x,t.y),s=t.mesh?.material.uniforms;if(n.lent||!s||this.tiles.get(t.id)!==t||!t.image){this.images.release(n),s&&(t.again=e+30);return}const a=t.image,r=n.at(t.z,t.x,t.y);t.image=n,this.tune(t),s.uMap.value=n.tex,s.uMapAt.value.set(r[0],r[1],r[2],r[2]),t.born=e;for(const o of t.kids??[])o.mesh&&this.tiles.get(o.id)===o&&(o.mesh.material.uniforms.uUp.value=n.tex,o.mesh.material.uniforms.uUpAt.value.set(r[0]+(o.x&1)/2*r[2],r[1]+(o.y&1)/2*r[2],r[2]/2,r[2]/2));this.images.release(a)}picture(t,e,n){const s=this.tiles.get(za(t,e,n));return s?.image&&s.mesh?{tex:s.image.tex,at:s.image.at(t,e,n),tone:[s.other[0]*s.year[0],s.other[1]*s.year[1],s.other[2]*s.year[2]]}:null}drop(t){for(const e of t.kids??[])if(this.tiles.has(e.id))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.relief?.dispose(),t.image&&this.images.release(t.image),this.tiles.delete(t.id)}heightAt(t,e){const n=Je(t),s=Ye(e),a=this.lately;if(a&&a.frame===this.frame){const r=2**a.t.z,o=n*r-a.t.x,l=s*r-a.t.y;if(o>=0&&l>=0&&o<1&&l<1)return cp(a.t.data.h,o,l)}for(let r=hp;r>=Oa;r--){const o=2**r,l=Math.floor(n*o),c=Math.floor(s*o),h=this.tiles.get(za(r,l,c));if(h?.data)return this.lately={t:h,frame:this.frame},cp(h.data.h,n*o-l,s*o-c)}return-1/0}ready(t,e,n=14){const s=2**n;return!!this.tiles.get(za(n,Math.floor(Je(t)*s),Math.floor(Ye(e)*s)))?.data}}class TS{n=0;open=new Map;w;constructor(){this.w=[0,1,2].map(()=>{const t=new Worker(new URL(""+new URL("worker-ConhjJWK.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=e=>{const n=this.open.get(e.data.n);this.open.delete(e.data.n),e.data.error?n?.no(new Error(e.data.error)):n?.ok(e.data)},t.onerror=e=>console.error("worker:",e.message),t})}ask(t){const e=++this.n;return new Promise((n,s)=>{this.open.set(e,{ok:n,no:s}),this.w[t.do==="ground"?0:t.do==="street"?2:1].postMessage({...t,n:e})})}}const xl=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],AS=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function RS(i){const t=i.p,e=i.n,n=t.length/3/e,s=[],a=[],r=[];for(let c=0;c<t.length;c+=3)s.push([t[c],t[c+1],t[c+2]]),a.push([0,0,0]);const o=(c,h,u)=>{const f=AS(xl(s[h],s[c]),xl(s[u],s[c]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){r.push([c,h,u]);for(const d of[c,h,u])for(let g=0;g<3;g++)a[d][g]+=f[g]}};for(let c=0;c+1<n;c++)for(let h=0;h+1<e;h++){const u=c*e+h,f=u+1,d=u+e+1,g=u+e,v=Math.hypot(...xl(s[u],s[d])),m=Math.hypot(...xl(s[f],s[g]));v<=m?(o(u,f,d),o(u,d,g)):(o(u,f,g),o(f,d,g))}const l=new Map;return s.forEach((c,h)=>{const u=c.map(d=>Math.round(d*1e3)).join(),f=l.get(u);if(f)for(let d=0;d<3;d++)f[d]+=a[h][d];else l.set(u,[...a[h]])}),s.forEach((c,h)=>{const u=l.get(c.map(d=>Math.round(d*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;a[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n:e,m:n,at:s,nr:a,tris:r}}function CS(i,t,e,n,s,a){const r=s[0]-n[0],o=s[1]-n[1],l=s[2]-n[2],c=a[0]-n[0],h=a[1]-n[1],u=a[2]-n[2],f=i-n[0],d=t-n[1],g=e-n[2],v=r*f+o*d+l*g,m=c*f+h*d+u*g,p=(F,z)=>{const U=f-r*F-c*z,W=d-o*F-h*z,X=g-l*F-u*z;return U*U+W*W+X*X};if(v<=0&&m<=0)return p(0,0);const w=i-s[0],x=t-s[1],y=e-s[2],_=r*w+o*x+l*y,S=c*w+h*x+u*y;if(_>=0&&S<=_)return p(1,0);const E=v*S-_*m;if(E<=0&&v>=0&&_<=0)return p(v/(v-_),0);const R=i-a[0],b=t-a[1],M=e-a[2],T=r*R+o*b+l*M,P=c*R+h*b+u*M;if(P>=0&&T<=P)return p(0,1);const k=T*m-v*P;if(k<=0&&m>=0&&P<=0)return p(0,m/(m-P));const N=_*P-T*S;if(N<=0&&S-_>=0&&T-P>=0){const F=(S-_)/(S-_+(T-P));return p(1-F,F)}const H=1/(N+k+E);return p(k*H,E*H)}function PS(i){const t=RS(i),e=i.hz??.2,n=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let a=0;a<t.tris.length;a+=6){const r=t.tris.slice(a,a+6).map(([l,c,h])=>[t.at[l],t.at[c],t.at[h]]),o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const l of r)for(const c of l)for(let h=0;h<3;h++)o[h]=Math.min(o[h],c[h]-e),o[h+3]=Math.max(o[h+3],c[h]+e);for(let l=0;l<3;l++)n[l]=Math.min(n[l],o[l]),n[l+3]=Math.max(n[l+3],o[l+3]);s.push({bb:o,t:r})}return{bb:n,d:(a,r,o)=>{let l=1/0;for(const c of s){const h=c.bb,u=Math.max(h[0]-a,a-h[3],0),f=Math.max(h[1]-r,r-h[4],0),d=Math.max(h[2]-o,o-h[5],0);if(!(u*u+f*f+d*d>l))for(const[g,v,m]of c.t){const p=CS(a,r,o,g,v,m);p<l&&(l=p)}}return Math.sqrt(l)-e}}}const mp=new WeakMap;function kS(i){return i.mesh==="prims"?.03:Math.max(.03,i.res/2)}const Zm=2;function Vu(i,t,e,n){const s=Math.abs(i)-e,a=Math.abs(t)-n,r=s>0?s:0,o=a>0?a:0;return Math.sqrt(r*r+o*o)+Math.min(Math.max(s,a),0)}function Jm(i,t,e,n){const s=Math.hypot(i/e,t/n),a=Math.hypot(i/(e*e),t/(n*n));return a<1e-9?-Math.min(e,n):s*(s-1)/a}function LS(i,t,e){const n=Math.sqrt(3);let s=Math.abs(i)-e,a=t+e/n;if(s+n*a>0){const r=(s-n*a)/2,o=(-n*s-a)/2;s=r,a=o}return s-=Math.min(Math.max(s,-2*e),0),-Math.sqrt(s*s+a*a)*Math.sign(a)}function gp(i,t,e,n){let s=1/0,a=!1;for(let r=0,o=t-1;r<t;o=r++){const l=i[o*2],c=i[o*2+1],h=i[r*2],u=i[r*2+1],f=h-l,d=u-c,g=e-l,v=n-c,m=Math.max(0,Math.min(1,(g*f+v*d)/(f*f+d*d||1))),p=g-f*m,w=v-d*m,x=p*p+w*w;x<s&&(s=x),c>n!=u>n&&e<f*(n-c)/(d||1e-12)+l&&(a=!a)}return a?-Math.sqrt(s):Math.sqrt(s)}const IS=i=>{const t=Math.min(1,Math.abs(i));return t*t*Math.sqrt(t)};function vp(i,t,e,n){const s=2*Math.PI/n,a=Math.sqrt(i*i+t*t);let r=Math.atan2(t,i);r-=s*Math.floor(r/s)+s/2;const o=a*Math.sin(r),l=a*Math.cos(r);return{d:l-e*Math.cos(s/2),t:l>1e-6?o/(l*Math.tan(s/2)):0}}function DS(i,t,e,n,s,a){const r=i.yaw??0,o=Math.cos(r),l=Math.sin(r),c=i.lift,h=i.s==="round",u=i.n??0;if(r)for(let m=0;m<e;m++){const p=t[m*5+1],w=t[m*5+2],x=t[m*5+3],y=t[m*5+4],_=h?Math.max(x,y):Math.abs(o)*x+Math.abs(l)*y,S=h?_:Math.abs(l)*x+Math.abs(o)*y;s=m?[Math.min(s[0],p-_),Math.min(s[1],w-S),s[2],Math.max(s[3],p+_),Math.max(s[4],w+S),s[5]]:[p-_,w-S,s[2],p+_,w+S,s[5]]}if(c)for(let m=0;m<e;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+c[m])];const f=t[0],d=t[(e-1)*5],g=m=>{let p=0;for(;p+2<e&&m>t[(p+1)*5];)p++;return[p,Math.min(1,Math.max(0,(m-t[p*5])/Math.max(1e-6,t[(p+1)*5]-t[p*5])))]},v=(m,p)=>{let w=f+p*c[0];if(m<=w)return m-p*c[0];for(let x=0;x+1<e;x++){const y=t[x*5],_=t[(x+1)*5],S=_+p*c[x+1];if(m<=S&&S>w)return y+(_-y)*(m-w)/(S-w);w=S}return m-p*c[e-1]};return{sub:i.sub===1,k:i.k??0,look:i.look??0,bb:a(s),d:(m,p,w)=>{let x=c?v(w,1):w;for(let y=c?0:4;;y++){const[_,S]=g(x),E=F=>t[_*5+F]+(t[(_+1)*5+F]-t[_*5+F])*S,R=m-E(1),b=p-E(2),M=E(3),T=E(4),P=o*R+l*b,k=-l*R+o*b;if(y<4){const F=Math.abs(P)/Math.max(.001,M),z=Math.abs(k)/Math.max(.001,T),U=u?vp(P,k*M/Math.max(.001,T),M,u):null,W=IS(U?U.t:Math.max(F,z)>1e-6?Math.min(F,z)/Math.max(F,z):0),X=U?1+U.d/Math.max(.001,M*Math.cos(Math.PI/u)):Math.max(F,z);x=v(w,W*Math.min(1,Math.max(0,X)));continue}const N=u&&u<16?vp(P,k*M/Math.max(.001,T),M,u).d*Math.min(1,T/Math.max(.001,M)):h?Jm(P,k,M,T):Vu(P,k,M,T),H=io(N*n[_],Math.max(f-x,x-d));return H>0&&n[_]<.5?Math.max(H,Za(s,m,p,w)):H}}}}function io(i,t){return t>0?i>0?Math.sqrt(i*i+t*t):t:i>t?i:t}function US(i){const t=NS(i),e=i.cut;if(!e?.length)return t;const n=t.d;let s=t.bb[5];for(const[a,r,o,l]of e)o>.05&&(s=Math.min(s,(l-Math.min(a*t.bb[0],a*t.bb[3])-Math.min(r*t.bb[1],r*t.bb[4]))/o));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(a,r,o)=>{let l=n(a,r,o);for(let c=0;c<e.length;c++){const h=e[c],u=h[0]*a+h[1]*r+h[2]*o-h[3];u>l&&(l=u)}return l}}}function NS(i){const t=i.k??0,e=i.look??0,n=i.sub===1,s=i.round??0,a=x=>[x[0]-t,x[1]-t,x[2]-t,x[3]+t,x[4]+t,x[5]+t];if(i.t==="box"){const[x,y,_]=i.c,[S,E,R]=i.e,b=i.yaw??0,M=Math.cos(b),T=Math.sin(b),P=Math.abs(M)*S+Math.abs(T)*E,k=Math.abs(T)*S+Math.abs(M)*E;return{sub:n,k:t,look:e,bb:a([x-P,y-k,_-R,x+P,y+k,_+R]),d:(N,H,F)=>{const z=N-x,U=H-y,W=M*z+T*U,X=-T*z+M*U,J=Math.abs(W)-S,ut=Math.abs(X)-E,ht=Math.abs(F-_)-R;return Math.hypot(Math.max(J,0),Math.max(ut,0),Math.max(ht,0))+Math.min(Math.max(J,ut,ht),0)}}}if(i.t==="patch"){const x=PS(i);return{sub:n,k:t,look:e,bb:a(x.bb),d:x.d}}if(i.t==="slab"){const[x,y,_]=i.c,[S,E,R]=i.e,b=i.a,M=Math.hypot(b[0],b[1],b[2])||1,T=i.roll??0,P=[b[0]/M,b[1]/M,b[2]/M];let k=[-P[1],P[0],0];const N=Math.hypot(k[0],k[1]);k=N<1e-6?[0,1,0]:[k[0]/N,k[1]/N,0];const H=[P[1]*k[2]-P[2]*k[1],P[2]*k[0]-P[0]*k[2],P[0]*k[1]-P[1]*k[0]],F=Math.cos(T),z=Math.sin(T),U=[0,1,2].map(J=>F*k[J]+z*H[J]),W=[0,1,2].map(J=>-z*k[J]+F*H[J]),X=[0,1,2].map(J=>Math.abs(P[J])*S+Math.abs(U[J])*E+Math.abs(W[J])*R);return{sub:n,k:t,look:e,bb:a([x-X[0],y-X[1],_-X[2],x+X[0],y+X[1],_+X[2]]),d:(J,ut,ht)=>{const kt=J-x,yt=ut-y,Y=ht-_,Q=Math.abs(kt*P[0]+yt*P[1]+Y*P[2])-S,dt=Math.abs(kt*U[0]+yt*U[1]+Y*U[2])-E,At=Math.abs(kt*W[0]+yt*W[1]+Y*W[2])-R;return Math.hypot(Math.max(Q,0),Math.max(dt,0),Math.max(At,0))+Math.min(Math.max(Q,dt,At),0)}}}if(i.t==="ell"){const[x,y,_]=i.c,[S,E,R]=i.e;return{sub:n,k:t,look:e,bb:a([x-S,y-E,_-R,x+S,y+E,_+R]),d:(b,M,T)=>{const P=b-x,k=M-y,N=T-_,H=Math.hypot(P/S,k/E,N/R),F=Math.hypot(P/(S*S),k/(E*E),N/(R*R));return F<1e-9?-Math.min(S,E,R):H*(H-1)/F}}}if(i.t==="loft"){const x=i.p,y=x.length/5;let _=[1/0,1/0,x[0],-1/0,-1/0,x[(y-1)*5]];for(let b=0;b<y;b++){const M=x[b*5+1],T=x[b*5+2],P=x[b*5+3],k=x[b*5+4];_=[Math.min(_[0],M-P),Math.min(_[1],T-k),_[2],Math.max(_[3],M+P),Math.max(_[4],T+k),_[5]]}const S=[];for(let b=0;b+1<y;b++){const M=Math.max(1e-6,x[(b+1)*5]-x[b*5]);let T=0;for(const[P,k]of[[1,3],[2,4]]){const N=x[b*5+P]-x[b*5+k],H=x[(b+1)*5+P]-x[(b+1)*5+k],F=x[b*5+P]+x[b*5+k],z=x[(b+1)*5+P]+x[(b+1)*5+k];T=Math.max(T,Math.abs(H-N)/M,Math.abs(z-F)/M)}S.push(1/Math.sqrt(1+T*T))}const E=x[0],R=x[(y-1)*5];return i.lift||i.n||i.yaw?DS(i,x,y,S,_,a):{sub:n,k:t,look:e,bb:a(_),d:(b,M,T)=>{let P=0;for(;P+2<y&&T>x[(P+1)*5];)P++;const k=x[P*5],N=x[(P+1)*5],H=Math.min(1,Math.max(0,(T-k)/Math.max(1e-6,N-k))),F=ht=>x[P*5+ht]+(x[(P+1)*5+ht]-x[P*5+ht])*H,z=b-F(1),U=M-F(2),W=F(3),X=F(4),J=(i.s==="round"?Jm(z,U,W,X):Vu(z,U,W-s,X-s)-s)*S[P],ut=io(J,Math.max(E-T,T-R));return ut>0&&S[P]<.5?Math.max(ut,Za(_,b,M,T)):ut}}}if(i.t==="prism"){const x=i.p,y=x.length/2,[_,S]=i.z;let E=[1/0,1/0,_,-1/0,-1/0,S];for(let b=0;b<y;b++)E=[Math.min(E[0],x[b*2]),Math.min(E[1],x[b*2+1]),_,Math.max(E[3],x[b*2]),Math.max(E[4],x[b*2+1]),S];const R=i.q;if(R){let b=0;for(let P=0;P<y;P++)E=[Math.min(E[0],R[P*2]),Math.min(E[1],R[P*2+1]),_,Math.max(E[3],R[P*2]),Math.max(E[4],R[P*2+1]),S];for(let P=0,k=y-1;P<y;k=P++)for(const N of[x,R]){const H=N[P*2]-N[k*2],F=N[P*2+1]-N[k*2+1],z=Math.hypot(H,F);if(!(z<1e-6))for(const U of[P,k])b=Math.max(b,Math.abs((R[U*2]-x[U*2])*F-(R[U*2+1]-x[U*2+1])*H)/z/Math.max(1e-6,S-_))}const M=1/Math.sqrt(1+b*b),T=new Float64Array(y*2);return{sub:n,k:t,look:e,bb:a(E),d:(P,k,N)=>{const H=Math.min(1,Math.max(0,(N-_)/(S-_)));for(let z=0;z<y*2;z++)T[z]=x[z]+(R[z]-x[z])*H;const F=io(gp(T,y,P,k)*M,Math.max(_-N,N-S));return F>0&&M<.5?Math.max(F,Za(E,P,k,N)):F}}}return{sub:n,k:t,look:e,bb:a(E),d:(b,M,T)=>io(gp(x,y,b,M),Math.max(_-T,T-S))}}const r=i.p,o=r.length/4,l=i.s??"square",c=i.hz??0,h=i.frame==="local",u=x=>l==="rect"?Math.hypot(x,c):x*(l==="square"?1.42:l==="tri"?1.16:1);let f=r[(o-1)*4]-r[0],d=r[(o-1)*4+1]-r[1],g=Math.hypot(f,d);g<1e-6&&(f=1,d=0,g=1);const v=[d/g,-f/g,0],m=[];for(let x=0;x+1<o;x++){const y=r[x*4],_=r[x*4+1],S=r[x*4+2],E=r[x*4+4]-y,R=r[x*4+5]-_,b=r[x*4+6]-S,M=Math.hypot(E,R,b);if(M<1e-6)continue;const T=E/M,P=R/M,k=b/M,N=Math.hypot(T,P),H=h&&N>.001?[P/N,-T/N,0]:v,F=H[0]*T+H[1]*P;let z=[H[0]-F*T,H[1]-F*P,-F*k];const U=Math.hypot(z[0],z[1],z[2])||1;z=z.map(X=>X/U);const W=[z[1]*k-z[2]*P,z[2]*T-z[0]*k,z[0]*P-z[1]*T];m.push({ax:y,ay:_,az:S,tx:T,ty:P,tz:k,len:M,ra:r[x*4+3],rb:r[x*4+7],s1:z,s2:W,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let x=0;x+1<m.length;x++){const y=m[x],_=m[x+1],S=Math.max(-1,Math.min(1,y.tx*_.tx+y.ty*_.ty+y.tz*_.tz)),E=Math.acos(S)/2,R=u(y.rb)*Math.tan(Math.min(E,1.2));y.e1=R,_.e0=R}for(const x of m){const y=u(Math.max(x.ra,x.rb)),_=x.ax+x.tx*(x.len+x.e1),S=x.ay+x.ty*(x.len+x.e1),E=x.az+x.tz*(x.len+x.e1),R=x.ax-x.tx*x.e0,b=x.ay-x.ty*x.e0,M=x.az-x.tz*x.e0;x.bb=[Math.min(R,_)-y,Math.min(b,S)-y,Math.min(M,E)-y,Math.max(R,_)+y,Math.max(b,S)+y,Math.max(M,E)+y]}let p=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let x=0;x<o;x++){const y=u(r[x*4+3]);p=[Math.min(p[0],r[x*4]-y),Math.min(p[1],r[x*4+1]-y),Math.min(p[2],r[x*4+2]-y),Math.max(p[3],r[x*4]+y),Math.max(p[4],r[x*4+1]+y),Math.max(p[5],r[x*4+2]+y)]}for(const x of m)for(let y=0;y<3;y++)p[y]=Math.min(p[y],x.bb[y]),p[y+3]=Math.max(p[y+3],x.bb[y+3]);const w=[];for(let x=0;x<m.length;x+=8){const y=m.slice(x,x+8),_=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const S of y)for(let E=0;E<3;E++)_[E]=Math.min(_[E],S.bb[E]),_[E+3]=Math.max(_[E+3],S.bb[E+3]);w.push({bb:_,segs:y})}return{sub:n,k:t,look:e,bb:a(p),d:(x,y,_)=>{let S=1/0;for(let E=0;E<w.length;E++){const R=w[E];if(!(Za(R.bb,x,y,_)>=S))for(let b=0;b<R.segs.length;b++){const M=R.segs[b];if(S<1e9&&Za(M.bb,x,y,_)>=S)continue;const T=x-M.ax,P=y-M.ay,k=_-M.az,N=T*M.tx+P*M.ty+k*M.tz,H=Math.min(1,Math.max(0,N/M.len)),F=M.ra+(M.rb-M.ra)*H;let z;if(l==="round"){const U=T-M.tx*H*M.len,W=P-M.ty*H*M.len,X=k-M.tz*H*M.len;z=Math.sqrt(U*U+W*W+X*X)-F}else{const U=T*M.s1[0]+P*M.s1[1]+k*M.s1[2],W=T*M.s2[0]+P*M.s2[1]+k*M.s2[2],X=(l==="tri"?LS(U,W,F-s*1.732):Vu(U,W,F-s,(l==="rect"?c:F)-s))-s;z=io(X,Math.max(-N-M.e0,N-M.len-M.e1))}z<S&&(S=z)}}return S}}}function Qm(i){let t=mp.get(i);if(t)return t;const e=i.prims.map(US),n=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const o of e)if(!o.sub)for(let l=0;l<3;l++)n[l]=Math.min(n[l],o.bb[l]),n[l+3]=Math.max(n[l+3],o.bb[l+3]);n[2]=Math.max(n[2],-Zm);const s=i.clip,a=i.whole?[...i.whole]:[...n];let r;if(s){const o=kS(i);r=[s[0]-o,s[1]-o,s[2]+o,s[3]+o],n[0]=Math.max(n[0],r[0]),n[1]=Math.max(n[1],r[1]),n[3]=Math.min(n[3],r[2]),n[4]=Math.min(n[4],r[3])}return t={prims:e,bb:n,exact:i.prims.every(o=>o.t!=="ell"&&!o.lift&&!(o.t!=="tube"&&o.k)),...s?{clip:s,draw:r,whole:a}:{}},mp.set(i,t),t}function Za(i,t,e,n){const s=i[0]-t>0?i[0]-t:t-i[3]>0?t-i[3]:0,a=i[1]-e>0?i[1]-e:e-i[4]>0?e-i[4]:0,r=i[2]-n>0?i[2]-n:n-i[5]>0?n-i[5]:0;return Math.sqrt(s*s+a*a+r*r)}function FS(i,t,e,n,s){const a=OS(i,t,e,n),r=i.draw;return r?Math.max(a,r[0]-t,t-r[2],r[1]-e,e-r[3]):a}function OS(i,t,e,n,s){let a=1e9;for(const r of i.prims){const o=Za(r.bb,t,e,n);if(r.sub){if(o>Math.abs(a)+r.k)continue;const c=-r.d(t,e,n);if(r.k>0){const h=Math.max(r.k-Math.abs(a-c),0)/r.k;a=Math.max(a,c)+h*h*r.k/4}else a=Math.max(a,c);continue}if(o>a+r.k)continue;const l=r.d(t,e,n);if(r.k>0){const c=Math.max(r.k-Math.abs(a-l),0)/r.k;a=Math.min(a,l)-c*c*r.k/4}else a=Math.min(a,l)}return Math.max(a,-(n+Zm))}function zS(i,t,e){const n=t-i.x,s=e-i.y,a=Math.cos(i.yaw),r=Math.sin(i.yaw);return[n*a+s*r,-n*r+s*a]}function BS(i,t,e,n){const s=Qm(i),[a,r]=zS(i,t,e);return a<s.bb[0]||r<s.bb[1]||n<0||a>s.bb[3]||r>s.bb[4]||n>s.bb[5]?!1:FS(s,a,r,n)<0}const HS=i=>({...i,x:0,y:0,yaw:i.yaw*Math.PI/180}),GS=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],VS=i=>Math.max(6e3,Math.min(32e3,i?Math.max(i[0],i[1]*.5)*95:9e3)),WS=150,qS=Gt+ei+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color, glow; out vec3 vP, vN, vW; out vec4 vC, vG;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; vG = glow; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,$S=Gt+ln+Uo+`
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
}`;class XS{constructor(t,e){this.jobs=t,this.heightAt=e}group=new fn;cells=new Map;stands=new Map;mat=()=>new We({glslVersion:ze,vertexShader:qS,fragmentShader:$S,side:Ne,uniforms:{...Ut,uUp:{value:0},uTall:{value:0},uFoot:{value:0}}});sizes={};list=fetch("./monuments.json").then(t=>t.json()).then(t=>(this.sizes=t.sizes,t.list)).catch(()=>[]);near=[];nearKey="";asking=0;async read(t){for(const e of GS)try{const n=await fetch(e+t);if(n.ok&&n.headers.get("content-type")?.includes("json"))return await n.json()}catch{}return null}cell(t,e){const n=`${t}_${e}`;let s=this.cells.get(n);return s||this.cells.set(n,s=this.read(`near/${n}.json`).then(a=>a??[])),s}around(t,e,n){const s=[];for(let a=Math.floor((e-n)/2);a<=Math.floor((e+n)/2);a++)for(let r=Math.floor((t-n)/2);r<=Math.floor((t+n)/2);r++)s.push(this.cell(r,a));return s}async regions(t,e,n,s){const a=(await Promise.all(this.around(yi((t+n)/2),wn((e+s)/2),.05))).flat(),r=[];for(const o of a){const l=o.region?.map(([c,h])=>[Je(c),Ye(h)]);l?.some(([c,h])=>c>t-2e-5&&c<n+2e-5&&h>e-2e-5&&h<s+2e-5)&&r.push(l)}return r}update(t,e,n){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,Math.min(1.9,.3/Math.cos(t.at.lat*Math.PI/180)))).then(o=>{this.near=o.flat()}));for(const o of this.near){if(this.stands.has(o.id))continue;const l=Math.hypot(Gn(Je(o.lon)-t.mx),Ye(o.lat)-t.my)*t.k,c=VS(this.sizes[o.id]);l<c&&this.stands.set(o.id,{e:o,far:c,grown:0,def:null,lm:null,mesh:null,anchor:Xa({lon:o.lon,lat:o.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const a=[...this.stands.values()].map(o=>({s:o,d:Math.hypot(Gn(o.anchor.mx-t.mx),o.anchor.my-t.my)*t.k})).sort((o,l)=>o.d/o.s.far-l.d/l.s.far);let r=0;for(const{s:o,d:l}of a){const c=r++<WS;if(!o.mesh){l>o.far*1.1&&!o.asked?this.stands.delete(o.e.id):c&&!o.asked&&e>o.failed&&this.asking<3&&this.load(o,e);continue}if(l>o.far*1.1||!c&&o.grown<=0){this.group.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.stands.delete(o.e.id);continue}const h=o.mesh.material.uniforms;if(!o.based){const f=this.heightAt(o.e.lon,o.e.lat);f>-1/0&&(o.base=o.base?o.base+(f-o.base)*Math.min(1,n*3):f,o.anchor.alt=o.base)}o.grown=Math.max(0,Math.min(1,o.grown+(c?n:-n)/1.2));const u=Math.max(0,Math.min(1,(o.far-l)/(.08*o.far)));h.uUp.value=Math.min(o.grown,u*u*(3-2*u)),o.mesh.visible=h.uUp.value>0,t.place(o.mesh,o.anchor)}}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.read(`${t.e.id}.json`);if(!n)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:n})).landmark,a=new ge,r=this.mat();a.setAttribute("position",new ee(s.pos,3)),a.setAttribute("normal",new ee(s.nrm,3,!0)),a.setAttribute("color",new ee(s.col,4,!0)),a.setAttribute("glow",new ee(s.glow,4,!0)),a.setIndex(new ee(s.idx,1)),a.computeBoundingSphere(),r.uniforms.uTall.value=n.h,r.uniforms.uFoot.value=s.based?n.base??0:0,t.def=n,t.based=s.based,t.reach=s.reach,t.base=n.base??0,t.lm=HS(n),Qm(t.lm),t.mesh=new Zt(a,r),t.mesh.visible=!1,this.group.add(t.mesh)}catch(n){t.failed=e+20,console.warn(`landmark ${t.e.id}:`,n.message)}finally{t.asked=!1,this.asking--}}wide(t){const e=this.sizes[t];return e?3.4*Math.max(e[0],e[1]*.6):0}at(t){for(const e of this.stands.values()){if(!e.lm||!e.def)continue;const n=Pe({lon:e.e.lon,lat:e.e.lat,alt:e.base},t);if(!(Math.hypot(...n)>e.reach+5)&&BS(e.lm,n[0],-n[2],n[1]))return{id:e.def.id,name:e.def.name}}return null}get count(){let t=0;for(const e of this.stands.values())e.mesh&&t++;return t}get waiting(){let t=0;for(const e of this.stands.values())e.asked&&t++;return t}}const YS=32,An=300,xp=2600,Ha=31,yp=An/(Ha-1);function jS(i,t,e,n){const s=e*An,a=n*An,r=c=>t.mx+c/t.k,o=c=>t.my-c/t.k,l=new Float32Array(Ha*Ha);for(let c=0;c<Ha;c++)for(let h=0;h<Ha;h++)l[c*Ha+h]=i.ground(r(s+h*yp),o(a+c*yp));return{i:e,j:n,h:l,blocks:i.blocks(r(s),o(a+An),r(s+An),o(a))}}const wp=14,KS=4,ZS=Gt+ei+`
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
}`,JS=Gt+ln+Uo+`
in vec3 vP, vN, vW, vF; flat in float vOut; uniform vec4 uPaint; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  stand(vP, n); vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), uPaint.rgb, uPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,QS=Gt+ei+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; out vec3 vP, vN, vW; out float vOut;
void main() { vP = bend((modelMatrix * vec4(position, 1.0)).xyz); vN = mat3(modelMatrix) * normal; vW = wall.xyz; vOut = wall.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,t5=Gt+ln+`
in vec3 vP, vN, vW; in float vOut; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  stand(vP, n); o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,Mp=new ee(new Uint16Array([0,1,2,0,2,3]),1),e5=(()=>{const i=YS+1,t=[];for(let e=0;e<i-1;e++)for(let n=0;n<i-1;n++){const s=e*i+n;t.push(s,s+1,s+i+1,s,s+i+1,s+i)}return new ee(Uint16Array.from(t),1)})();class n5{constructor(t,e){this.site=t,this.cities=e,this.worker.onmessage=n=>{this.out--,n.data.run===this.run&&this.answer(n.data),this.waiting.splice(0).forEach(s=>s())},this.worker.onerror=n=>console.error("wreck:",n.message),this.group.visible=!1}group=new fn;mat=new We({glslVersion:ze,vertexShader:ZS,fragmentShader:JS,uniforms:{...Ut,uCell:{value:1},uL:{value:new B},uB:{value:new B},uYaw:{value:new Ht(1,0)},uBYaw:{value:new Ht(1,0)},uWall:{value:new $t},uPaint:{value:new $t}}});heap=new We({glslVersion:ze,vertexShader:QS,fragmentShader:t5,uniforms:{...Ut}});grids=new Map;pieces=new Map;heaps=new Map;standing=new Map;poses=new Map;bursts=[];worker=new Worker(new URL(""+new URL("wreck.worker-COkOrWfY.js",import.meta.url).href,import.meta.url),{type:"module"});frame=null;run=0;sent=new Set;queue=[];out=0;owed=0;idle=0;struck=!1;heard={felled:0,landed:[]};busy=!1;ms=0;waiting=[];tell(t){this.worker.postMessage(t)}here(t){const e=this.frame;return[Gn(Je(t.lon)-e.mx)*e.k,-(Ye(t.lat)-e.my)*e.k,t.alt]}geo(t,e,n){const s=this.frame;return{lon:yi(s.mx+t/s.k),lat:wn(s.my-e/s.k),alt:n}}left(t){if(!this.frame)return!1;const e=this.here(t);return Math.hypot(e[0],e[1])>xp}open(t){this.frame={mx:Je(t.lon),my:Ye(t.lat),k:Tr(t.lat)},this.run++,this.sent.clear(),this.queue.length=0,this.busy=!1,this.owed=0,this.tell({do:"open",run:this.run,frame:this.frame})}give(t,e){const n=`${t}_${e}`;this.sent.has(n)||(this.sent.add(n),this.tell({do:"patch",patch:jS(this.site,this.frame,t,e)}))}near(t,e){(!this.frame||!this.standing.size&&!this.busy&&!this.struck&&this.left(t))&&this.open(t);const n=this.queue.shift();if(n){this.give(n[0],n[1]);return}const[s,a]=this.here(t),r=Math.floor(s/An),o=Math.floor(a/An);if(!(Math.hypot(s,a)>xp*1.4)){for(const[l,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!this.sent.has(`${r+l}_${o+c}`)&&e(this.geo((r+l+.5)*An,(o+c+.5)*An,0))){this.give(r+l,o+c);return}}}hit(t){this.frame||this.open(t.at);const[e,n]=this.here(t.at),s=Math.floor(e/An),a=Math.floor(n/An),r=t.r+40;for(let o=a-1;o<=a+1;o++)for(let l=s-1;l<=s+1;l++)this.sent.has(`${l}_${o}`)||(e>l*An-r&&e<(l+1)*An+r&&n>o*An-r&&n<(o+1)*An+r?this.give(l,o):this.queue.some(c=>c[0]===l&&c[1]===o)||this.queue.push([l,o]));this.tell({do:"hit",blow:{at:{...t.at},v:[...t.v],r:t.r}}),this.struck=this.busy=!0,this.idle=0,this.bursts.push({at:{...t.at},r:t.r,v:[0,0,0],kind:"chips"})}tick(){this.frame&&this.struck&&(this.busy||this.idle++<30)&&(this.owed=Math.min(this.owed+1,8),this.out<2&&(this.tell({do:"step",ticks:this.owed}),this.out++,this.owed=0));const t=this.heard;return(t.felled||t.landed.length)&&(this.heard={felled:0,landed:[]}),t}async caught(){for(;this.out>0;)await new Promise(t=>this.waiting.push(t))}solid(t){if(!this.standing.size)return null;const[e,n,s]=this.here(t);for(const[a,{solid:r}]of this.standing){if(!r||s<r.oz)continue;const o=Math.cos(r.yaw),l=Math.sin(r.yaw),c=Math.floor((e*o+n*l-r.ox)/r.cell),h=Math.floor((-e*l+n*o-r.oy)/r.cell),u=Math.floor((s-r.oz)/r.cell);if(c>=0&&h>=0&&c<r.nx&&h<r.ny&&u<r.nz&&r.mat[c+r.nx*(h+r.ny*u)])return a}return null}*tops(){for(const t of this.standing.values())yield[t.id,t.top]}get opened(){return this.standing.size>0}answer(t){this.busy=t.busy,t.busy&&(this.idle=0),this.ms+=(t.ms/t.ticks-this.ms)*.08,this.heard.felled+=t.felled.length;for(const e of t.standing){const n=e.id.indexOf("#"),s=!this.standing.has(e.id);this.standing.set(e.id,e),this.put(this.grids,e.id,e.mesh,e.id),s&&this.cities.hide(e.id.slice(0,n),e.id.slice(n+1))}for(const e of t.pieces)this.put(this.pieces,e.id,e.mesh,e.of);for(let e=0;e<t.poses.length;e+=wp)this.poses.set(t.poses[e],t.poses.subarray(e,e+wp));for(const e of t.gone)this.put(this.pieces,e,null,""),this.poses.delete(e);for(const e of t.heaps)this.lay(e.key,e.pos,e.nrm,e.wall);for(let e=0;e<t.puffs.length;e+=KS)this.bursts.push({at:this.geo(t.puffs[e],t.puffs[e+1],t.puffs[e+2]),r:t.puffs[e+3],v:[0,0,0],kind:"dust"});for(let e=0;e<t.landed.length;e+=4)this.heard.landed.push({at:this.geo(t.landed[e],t.landed[e+1],t.landed[e+2]),r:t.landed[e+3]})}put(t,e,n,s){const a=t.get(e);if(!n){a&&(this.group.remove(a),a.geometry.dispose(),t.delete(e));return}const r=new Os;if(r.setIndex(Mp),r.setAttribute("face",new Rn(n.faces,4)),r.instanceCount=n.faces.length/4,r.boundingSphere=new va(new B(n.ball[0],n.ball[2],-n.ball[1]),n.ball[3]),a){a.geometry.dispose(),a.geometry=r,Object.assign(a.userData.look,{cell:n.cell}),a.userData.look.l.set(...n.l);return}const o=new Zt(r,this.mat),l=this.look(n,s);o.userData.look=l,o.onBeforeRender=()=>{const c=this.mat.uniforms;c.uCell.value=l.cell,c.uL.value=l.l,c.uB.value=l.b,c.uYaw.value=l.yaw,c.uBYaw.value=l.byaw,c.uWall.value=l.wall,c.uPaint.value=l.paint,this.mat.uniformsNeedUpdate=!0},this.group.add(o),t.set(e,o)}look(t,e){const n=this.frame,s=e.indexOf("#"),a=this.cities.paint(e.slice(0,s),e.slice(s+1))??{col:[.7,.68,.64],kind:1.5,x:n.mx,y:n.my,unit:n.k,base:0};return{cell:t.cell,l:new B(...t.l),b:new B(...t.b),yaw:new Ht(Math.cos(t.yaw),Math.sin(t.yaw)),byaw:new Ht(Math.cos(t.byaw),Math.sin(t.byaw)),wall:new $t((n.mx-a.x)*a.unit,(n.my-a.y)*a.unit,a.unit/n.k,a.base),paint:new $t(...a.col,a.kind)}}lay(t,e,n,s){const a=this.heaps.get(t);if(!e){a&&(this.group.remove(a),a.geometry.dispose(),this.heaps.delete(t));return}const r=new ge;if(r.setIndex(e5),r.setAttribute("position",new ee(e,3)),r.setAttribute("normal",new ee(n,3)),r.setAttribute("wall",new ee(s,4)),r.computeBoundingSphere(),a){a.geometry.dispose(),a.geometry=r;return}const o=new Zt(r,this.heap);this.group.add(o),this.heaps.set(t,o)}update(t,e){if(this.group.visible=!!this.frame&&this.standing.size>0,!this.group.visible)return;const n=this.frame;t.place(this.group,{mx:n.mx,my:n.my,alt:0,k:n.k});for(const[s,a]of this.poses){const r=this.pieces.get(s);if(!r)continue;const o=a[13]===1;if(o&&r.userData.still)continue;const l=r.userData.seen?1-Math.exp(-e*22):1;Th.set(a[1],a[3],-a[2]),r.position.lerp(Th,l),_p.set(a[4],a[6],-a[5],a[7]),r.quaternion.slerp(_p,l),r.userData.seen=!0,r.userData.still=o&&r.position.distanceToSquared(Th)<1e-4,!o&&a[11]>20&&Math.hypot(a[8],a[9],a[10])>6&&Math.random()<e*5&&this.bursts.push({at:this.geo(a[1],a[2],a[3]),r:Math.min(26,a[12]*1.1),v:[a[8]*.25,a[10]*.2,-a[9]*.25],kind:"dust"})}}drop(){for(const t of[this.grids,this.pieces,this.heaps]){for(const e of t.values())this.group.remove(e),e.geometry.dispose();t.clear()}this.standing.clear(),this.poses.clear(),this.frame=null,this.run++,this.busy=this.struck=!1,this.owed=0,this.tell({do:"drop"})}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}warm(){const t=new Os;t.setIndex(Mp),t.setAttribute("face",new Rn(new Uint16Array(4),4)),t.instanceCount=1;const e=new ge;for(const[n,s]of[["position",3],["normal",3],["wall",4]])e.setAttribute(n,new ee(new Float32Array(3*s),s));return[new Zt(t,this.mat),new Zt(e,this.heap)]}}const _p=new _r,Th=new B;class i5{scene=new vu;eye=new JM;jobs=new TS;snow=new p3(m3);ground_;streets;marks;cities;wreck;dust;scars=new J_;sky=K3();heavens;changed=new Set;recall=async()=>{};last=null;constructor(t){this.heavens=new X3(t,this.sky),this.jobs.ask({do:"clouds"}).then(n=>this.heavens.noise(n.clouds)),this.streets=new wS(this.jobs,(n,s,a,r)=>this.marks.regions(n,s,a,r)),this.ground_=new ES(this.jobs,t,this.streets,this.snow);{const n=new os(nS(),zu,zu);n.wrapS=n.wrapT=lr,n.minFilter=ui,n.magFilter=Re,n.generateMipmaps=!0,n.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),n.needsUpdate=!0,Ut.uGrain.value=n}this.marks=new XS(this.jobs,(n,s)=>this.ground_.heightAt(n,s)),this.cities=new eS(this.jobs,(n,s,a,r)=>this.marks.regions(n,s,a,r));const e=(n,s)=>{const a=this.ground_.heightAt(yi(n),wn(s));return a>-1/0?a:0};this.wreck=new n5({blocks:(n,s,a,r)=>this.cities.blocks(n,s,a,r),ground:e},this.cities),this.dust=new b3((n,s)=>Math.max(-50,this.ground_.heightAt(n,s))),this.cities.onTile=n=>{this.recall(n).then(()=>this.wear(n))},this.scene.add(this.ground_.group,this.streets.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group,this.heavens.drops.mesh)}set(t){this.heavens.set(t),this.streets.reach.value=t.reach,this.streets.plenty=t.plenty,this.cities.far=t.city}wear(t){for(const[e,n]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,e)||this.cities.cut(t,e,n/10)}ground(t,e){const n=this.ground_.heightAt(t,e);return n>-1/0?Math.max(n,0):n}meets(t){const e=this.marks.at(t);if(e)return{kind:"landmark",id:e.id,name:e.name};if(this.streets.at(t))return{kind:"landmark",id:"bridge",name:"a bridge"};const n=this.wreck.solid(t);if(n)return{kind:"building",id:n};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}craft=Lo;turn=0;feel(){const t=this.craft,e=[[0,0]],n=Math.ceil(t.wing/6),s=t.nose>6?Math.ceil(t.nose/8):0,a=t.tail>7?Math.ceil(t.tail/9):0;for(let r=1;r<=n;r++)for(const o of[-1,1])e.push([-t.tail*.3*r/n*(t.wing>10?1:0),o*t.wing*r/n]);for(let r=1;r<=s;r++)e.push([t.nose*r/s,0]);for(let r=1;r<=a;r++)e.push([-t.tail*r/a,0]);return e}touches(t,e,n){return this.feel().some(([s,a])=>this.meets(ce(t,e[0]*a+n[0]*s,e[1]*a+n[1]*s,e[2]*a+n[2]*s))!==null)}strike(t,e,n){const s=this.feel();this.turn++;for(let a=0;a<s.length;a++){const[r,o]=s[s.length>5?(a+this.turn)%s.length:a],l=r||o?ce(t,e[0]*o+n[0]*r,e[1]*o+n[1]*r,e[2]*o+n[2]*r):t,c=this.meets(l);if(c)return c.kind==="landmark"?c:this.last&&Math.hypot(...Pe(this.last,t))<5?null:(this.last={...t},s.length>5?{...c,at:l}:c)}return null}hit(t,e,n){this.wreck.left(t)&&this.settle(!0),this.wreck.hit({at:t,v:e,r:n})}settle(t=!1){for(const[e,n]of this.wreck.tops()){const s=e.indexOf("#"),a=e.slice(0,s),r=e.slice(s+1);this.scars.cut(a,r,n)&&this.changed.add(a),t&&this.cities.cut(a,r,this.scars.topOf(a,r)??n)}t&&this.wreck.drop()}mend(){this.wreck.drop();for(const[t,e]of this.scars.tiles){this.changed.add(t);for(const n of e.keys())this.cities.cut(t,n,1/0)}for(const t of this.cities.tiles.values())for(const e of[...t.hidden])this.cities.cut(t.key,e,1/0);this.scars.clear()}tick(){return this.wreck.tick()}ready(t){t.alt-this.ground(t.lon,t.lat)<900&&this.wreck.near(t,e=>this.cities.ready(e)&&this.ground_.ready(e.lon,e.lat,13))}warm(t,e,n=[]){const s=new vu;for(const a of[...this.wreck.warm(),...this.dust.warm(),...this.streets.warm(),...n])a.frustumCulled=!1,s.add(a);jl(t,[s],e,Ou),this.heavens.bounce.warm(),this.heavens.picture.render(s,e,.01)}primed=!1;prime(t,e){if(this.primed)return;this.primed=!0;const n=this.heavens.picture.renderer,s=new Hn(4,4),a=n.getRenderTarget();n.setRenderTarget(s);const r=e.visible,o=[];e.visible=!0;for(const l of[this.cities.group,this.marks.group,this.ground_.group,e])l.traverse(c=>{c.frustumCulled&&(c.frustumCulled=!1,o.push(c))});jl(n,[this.cities.group,this.marks.group,this.ground_.group,e],t,Ou),e.visible=r;for(const l of o)l.frustumCulled=!0;n.setRenderTarget(a),s.dispose()}draw(t,e,n,s){this.eye.set(t),Ut.uEye.value=Math.max(0,t.alt),Ut.uTime.value=e%3600;const a=Math.max(0,this.ground_.heightAt(t.lon,t.lat));this.high=t.alt-a,this.lies(t,a,n),this.heavens.update(this.eye,a,n),this.streets.update(this.eye,e,s,this.high),this.ground_.update(this.eye,e),this.cities.update(this.eye,e,s),this.marks.update(this.eye,e,n),this.wreck.update(this.eye,n);for(const r of this.wreck.bursts.splice(0))this.dust.burst(r);this.dust.update(this.eye,n)}lies(t,e,n){const s=this.heavens.real?this.heavens.skies:null,a=s?s.told+1:0;a!==this.heard&&(this.heard=a,this.snow.said=s?(o,l)=>s.round(o,l):null,this.snow.turn++);const r=this.snow.at(t.lon,t.lat);this.line=Math.abs(r-this.line)>4e3||n<=0?r:this.line+(r-this.line)*(1-Math.exp(-n/1.4)),Ut.uSnow.value=this.line-t.alt,Ut.uLeaves.value.set(...cS(t.lat,Gm(this.snow.season,t.lat,new Date))),this.heavens.lying=Math.max(0,Math.min(1,(e-this.line)/400+.3))}heard=0;line=9e3;high=0;show(t,e,n){this.heavens.show(this.scene,t,[this.cities.group,this.streets.group,this.marks.group,this.wreck.group,...n],[this.ground_.group],e,this.high)}}const t1="Terrain: Mapterhorn (mapterhorn.com/attribution)";var s5=Object.defineProperty,a5=Math.pow,Me=(i,t)=>s5(i,"name",{value:t,configurable:!0}),sn=(i,t,e)=>new Promise((n,s)=>{var a=l=>{try{o(e.next(l))}catch(c){s(c)}},r=l=>{try{o(e.throw(l))}catch(c){s(c)}},o=l=>l.done?n(l.value):Promise.resolve(l.value).then(a,r);o((e=e.apply(i,t)).next())});Me((i,t)=>{let e=!1,n="",s=L.GridLayer.extend({createTile:Me((a,r)=>{let o=document.createElement("img"),l=new AbortController,c=l.signal;return o.cancel=()=>{l.abort()},e||(i.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?n="image/png":h.tileType===3?n="image/jpeg":h.tileType===4?n="image/webp":h.tileType===5&&(n="image/avif")}),e=!0),i.getZxy(a.z,a.x,a.y,c).then(h=>{if(h){let u=new Blob([h.data],{type:n}),f=window.URL.createObjectURL(u);o.src=f}else o.style.display="none";o.cancel=void 0,r(void 0,o)}).catch(h=>{if(h.name!=="AbortError")throw h}),o},"createTile"),_removeTile:Me(function(a){let r=this._tiles[a];r&&(r.el.cancel&&r.el.cancel(),r.el.src&&window.URL.revokeObjectURL(r.el.src),r.el.width=0,r.el.height=0,r.el.deleted=!0,L.DomUtil.remove(r.el),delete this._tiles[a],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(a)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var r5=Me(i=>(t,e)=>{if(e instanceof AbortController)return i(t,e);let n=new AbortController;return i(t,n).then(s=>e(void 0,s.data,s.cacheControl||"",s.expires||""),s=>e(s)).catch(s=>e(s)),{cancel:Me(()=>n.abort(),"cancel")}},"v3compat"),o5=class{constructor(t){this.tilev4=Me((e,n)=>sn(this,null,function*(){if(e.type==="json"){let d=e.url.substr(10),g=this.tiles.get(d);if(g||(g=new bp(d),this.tiles.set(d,g)),this.metadata){let m=yield g.getTileJson(e.url);return n.signal.throwIfAborted(),{data:m}}let v=yield g.getHeader();return n.signal.throwIfAborted(),(v.minLon>=v.maxLon||v.minLat>=v.maxLat)&&console.error(`Bounds of PMTiles archive ${v.minLon},${v.minLat},${v.maxLon},${v.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:v.minZoom,maxzoom:v.maxZoom,bounds:[v.minLon,v.minLat,v.maxLon,v.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),a=e.url.match(s);if(!a)throw new Error("Invalid PMTiles protocol URL");let r=a[1],o=this.tiles.get(r);o||(o=new bp(r),this.tiles.set(r,o));let l=a[2],c=a[3],h=a[4],u=yield o?.getZxy(+l,+c,+h,n.signal);if(n.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield o.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=r5(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};Me(o5,"Protocol");function e1(i,t){return(t>>>0)*4294967296+(i>>>0)}Me(e1,"toNum");function n1(i,t){let e=t.buf,n=e[t.pos++],s=(n&112)>>4;if(n<128||(n=e[t.pos++],s|=(n&127)<<3,n<128)||(n=e[t.pos++],s|=(n&127)<<10,n<128)||(n=e[t.pos++],s|=(n&127)<<17,n<128)||(n=e[t.pos++],s|=(n&127)<<24,n<128)||(n=e[t.pos++],s|=(n&1)<<31,n<128))return e1(i,s);throw new Error("Expected varint not more than 10 bytes")}Me(n1,"readVarintRemainder");function Ga(i){let t=i.buf,e=t[i.pos++],n=e&127;return e<128||(e=t[i.pos++],n|=(e&127)<<7,e<128)||(e=t[i.pos++],n|=(e&127)<<14,e<128)||(e=t[i.pos++],n|=(e&127)<<21,e<128)?n:(e=t[i.pos],n|=(e&15)<<28,n1(n,i))}Me(Ga,"readVarint");function L0(i,t,e,n,s){return s===0?n!==0?[i-1-e,i-1-t]:[e,t]:[t,e]}Me(L0,"rotate");function i1(i,t,e){if(i>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<i||e>=1<<i)throw new Error("tile x/y outside zoom level bounds");let n=((1<<i)*(1<<i)-1)/3,s=i-1,[a,r]=[t,e];for(let o=1<<s;o>0;o>>=1){let l=a&o,c=r&o;n+=(3*l^c)*(1<<s),[a,r]=L0(o,a,r,l,c),s--}return n}Me(i1,"zxyToTileId");function s1(i){let t=3*i+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}Me(s1,"tileIdToZ");function l5(i){let t=s1(i)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let e=((1<<t)*(1<<t)-1)/3,n=i-e,s=0,a=0,r=1<<t;for(let o=1;o<r;o<<=1){let l=o&n/2,c=o&(n^l);[s,a]=L0(o,s,a,l,c),n=n/2,s+=l,a+=c}return[t,s,a]}Me(l5,"tileIdToZxy");var c5=(i=>(i[i.Unknown=0]="Unknown",i[i.None=1]="None",i[i.Gzip=2]="Gzip",i[i.Brotli=3]="Brotli",i[i.Zstd=4]="Zstd",i))(c5||{});function gc(i,t){return sn(this,null,function*(){if(t===1||t===0)return i;if(t===2){if(typeof globalThis.DecompressionStream>"u")return j_(new Uint8Array(i));let e=new Response(i).body;if(!e)throw new Error("Failed to read response stream");let n=e.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(n).arrayBuffer()}throw new Error("Compression method not supported")})}Me(gc,"defaultDecompress");var h5=(i=>(i[i.Unknown=0]="Unknown",i[i.Mvt=1]="Mvt",i[i.Png=2]="Png",i[i.Jpeg=3]="Jpeg",i[i.Webp=4]="Webp",i[i.Avif=5]="Avif",i[i.Mlt=6]="Mlt",i))(h5||{});function a1(i){return i===1?".mvt":i===2?".png":i===3?".jpg":i===4?".webp":i===5?".avif":i===6?".mlt":""}Me(a1,"tileTypeExt");var u5=127;function r1(i,t){let e=0,n=i.length-1;for(;e<=n;){let s=n+e>>1,a=t-i[s].tileId;if(a>0)e=s+1;else if(a<0)n=s-1;else return i[s]}return n>=0&&(i[n].runLength===0||t-i[n].tileId<i[n].runLength)?i[n]:null}Me(r1,"findTile");var f5=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,e){return sn(this,null,function*(){return{data:yield this.file.slice(t,t+e).arrayBuffer()}})}};Me(f5,"FileSource");var o1=class{constructor(t,e=new Headers,n=void 0){var s,a;this.url=t,this.customHeaders=e,this.credentials=n,this.mustReload=!1;let r="";"navigator"in globalThis&&(r=(a=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?a:"");let o=r.indexOf("Windows")>-1,l=/Chrome|Chromium|Edg|OPR|Brave/.test(r);this.chromeWindowsNoCache=!1,o&&l&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,e,n,s){return sn(this,null,function*(){let a,r;n?r=n:(a=new AbortController,r=a.signal);let o=new Headers(this.customHeaders);o.set("range",`bytes=${t}-${t+e-1}`);let l;this.mustReload?l="reload":this.chromeWindowsNoCache&&(l="no-store");let c=yield fetch(this.url,{signal:r,cache:l,headers:o,credentials:this.credentials});if(t===0&&c.status===416){let f=c.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let d=+f.substr(8);o.set("range",`bytes=0-${d-1}`),c=yield fetch(this.url,{signal:r,cache:"reload",headers:o,credentials:this.credentials})}let h=c.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),c.status===416||s&&h&&h!==s)throw this.mustReload=!0,new Wu(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(c.status>=300)throw new Error(`Bad response code: ${c.status}`);let u=c.headers.get("Content-Length");if(c.status===200&&(!u||+u>e))throw a&&a.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield c.arrayBuffer(),etag:h||void 0,cacheControl:c.headers.get("Cache-Control")||void 0,expires:c.headers.get("Expires")||void 0}})}};Me(o1,"FetchSource");var d5=o1;function oi(i,t){let e=i.getUint32(t+4,!0),n=i.getUint32(t+0,!0);return e*a5(2,32)+n}Me(oi,"getUint64");function l1(i,t){let e=new DataView(i),n=e.getUint8(7);if(n>3)throw new Error(`Archive is spec version ${n} but this library supports up to spec version 3`);return{specVersion:n,rootDirectoryOffset:oi(e,8),rootDirectoryLength:oi(e,16),jsonMetadataOffset:oi(e,24),jsonMetadataLength:oi(e,32),leafDirectoryOffset:oi(e,40),leafDirectoryLength:oi(e,48),tileDataOffset:oi(e,56),tileDataLength:oi(e,64),numAddressedTiles:oi(e,72),numTileEntries:oi(e,80),numTileContents:oi(e,88),clustered:e.getUint8(96)===1,internalCompression:e.getUint8(97),tileCompression:e.getUint8(98),tileType:e.getUint8(99),minZoom:e.getUint8(100),maxZoom:e.getUint8(101),minLon:e.getInt32(102,!0)/1e7,minLat:e.getInt32(106,!0)/1e7,maxLon:e.getInt32(110,!0)/1e7,maxLat:e.getInt32(114,!0)/1e7,centerZoom:e.getUint8(118),centerLon:e.getInt32(119,!0)/1e7,centerLat:e.getInt32(123,!0)/1e7,etag:t}}Me(l1,"bytesToHeader");function I0(i){let t={buf:new Uint8Array(i),pos:0},e=Ga(t),n=[],s=0;for(let a=0;a<e;a++){let r=Ga(t);n.push({tileId:s+r,offset:0,length:0,runLength:1}),s+=r}for(let a=0;a<e;a++)n[a].runLength=Ga(t);for(let a=0;a<e;a++)n[a].length=Ga(t);for(let a=0;a<e;a++){let r=Ga(t);r===0&&a>0?n[a].offset=n[a-1].offset+n[a-1].length:n[a].offset=r-1}return n}Me(I0,"deserializeIndex");var c1=class extends Error{};Me(c1,"EtagMismatch");var Wu=c1;function D0(i,t){return sn(this,null,function*(){let e=yield i.getBytes(0,16384);if(new DataView(e.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let n=e.data.slice(0,u5),s=l1(n,e.etag),a=e.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),r=`${i.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,o=I0(yield t(a,s.internalCompression));return[s,[r,o.length,o]]})}Me(D0,"getHeaderAndRoot");function U0(i,t,e,n,s,a){return sn(this,null,function*(){let r=yield i.getBytes(e,n,a,s.etag),o=yield t(r.data,s.internalCompression),l=I0(o);if(l.length===0)throw new Error("Empty directory is invalid");return l})}Me(U0,"getDirectory");var p5=class{constructor(t=100,e=!0,n=gc){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return sn(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,n.data;let s=yield D0(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(e,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,e,n,s,a){return sn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(r);if(o)return o.lastUsed=this.counter++,o.data;let l=yield U0(t,this.decompress,e,n,s,a);return this.cache.set(r,{lastUsed:this.counter++,data:l}),this.prune(),l})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return sn(this,null,function*(){this.cache.delete(t.getKey())})}};Me(p5,"ResolvedValueCache");var h1=class{constructor(t=100,e=!0,n=gc){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return sn(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,yield n.data;let s=new Promise((a,r)=>{D0(t,this.decompress).then(o=>{o[1]&&this.cache.set(o[1][0],{lastUsed:this.counter++,data:Promise.resolve(o[1][2])}),a(o[0]),this.prune()}).catch(o=>{r(o)})});return this.cache.set(e,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,e,n){e.refs++,n.addEventListener("abort",()=>{--e.refs<=0&&this.pendingFetches.get(t)===e&&(e.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,e,n,s,a){return sn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(r);if(o){o.lastUsed=this.counter++;let u=this.pendingFetches.get(r);return u&&this.trackSignal(r,u,a??new AbortController().signal),yield o.data}let l=new AbortController,c={controller:l,refs:0};this.trackSignal(r,c,a??new AbortController().signal),this.pendingFetches.set(r,c);let h=new Promise((u,f)=>{U0(t,this.decompress,e,n,s,l.signal).then(d=>{this.pendingFetches.delete(r),u(d),this.prune()}).catch(d=>{f(d)})});return this.cache.set(r,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return sn(this,null,function*(){let e=t.getKey();if(this.invalidations.get(e))return yield this.invalidations.get(e);this.cache.delete(t.getKey());let n=new Promise((s,a)=>{this.getHeader(t).then(r=>{s(),this.invalidations.delete(e)}).catch(r=>{a(r)})});this.invalidations.set(e,n)})}};Me(h1,"SharedPromiseCache");var m5=h1,u1=class{constructor(t,e,n){typeof t=="string"?this.source=new d5(t):this.source=t,n?this.decompress=n:this.decompress=gc,e?this.cache=e:this.cache=new m5}getHeader(){return sn(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,e,n,s){return sn(this,null,function*(){let a=i1(t,e,n),r=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<r.minZoom||t>r.maxZoom)return;let o=r.rootDirectoryOffset,l=r.rootDirectoryLength;for(let c=0;c<=3;c++){let h=yield this.cache.getDirectory(this.source,o,l,r,s);s?.throwIfAborted();let u=r1(h,a);if(u){if(u.runLength>0){let f=yield this.source.getBytes(r.tileDataOffset+u.offset,u.length,s,r.etag);return{data:yield this.decompress(f.data,r.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}o=r.leafDirectoryOffset+u.offset,l=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,e,n,s){return sn(this,null,function*(){try{return yield this.getZxyAttempt(t,e,n,s)}catch(a){if(a instanceof Wu)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,e,n,s);throw a}})}getMetadataAttempt(){return sn(this,null,function*(){let t=yield this.cache.getHeader(this.source),e=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),n=yield this.decompress(e.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(n))})}getMetadata(){return sn(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof Wu)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return sn(this,null,function*(){let e=yield this.getHeader(),n=yield this.getMetadata(),s=a1(e.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:n.vector_layers,attribution:n.attribution,description:n.description,name:n.name,version:n.version,bounds:[e.minLon,e.minLat,e.maxLon,e.maxLat],center:[e.centerLon,e.centerLat,e.centerZoom],minzoom:e.minZoom,maxzoom:e.maxZoom}})}};Me(u1,"PMTiles");var bp=u1;const f1="Buildings and streets: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",$=i=>document.querySelector(i),we=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Rr=new URLSearchParams(location.search),mr=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,_i=new Ww({canvas:$("#view"),antialias:!1,powerPreference:"high-performance"});_i.outputColorSpace=fa;_i.setClearColor(10466502);_i.setPixelRatio(Math.min(devicePixelRatio,Number(Rr.get("dpr"))||2));const Un=new Kn(62,1,1.5,16e5),d1=()=>{_i.setSize(innerWidth,innerHeight,!1),Un.aspect=innerWidth/innerHeight,Un.updateProjectionMatrix()};addEventListener("resize",d1);d1();const ot=new i5(_i),Fe=new $b(document.body),te=new RM,gr=te.chase,da=new g3(ot,Rr),rn=new pc(Number(qt.get("volume","0.7")),qt.get("loud","0")==="1"),ie=new yM(10);Fe.pull=qt.get("pull","1")==="1";const Kl=new Vb($("#six"));let ar=qt.get("six","1")==="1";function p1(i){ar=i,qt.set("six",i?"1":"0"),document.body.classList.toggle("six",i)}let St=Hs(Rr.get("craft")??qt.get("craft","stunt")),ye=(Rr.get("real")??qt.get("real","0"))==="1";const Ge=new ir(St.id),Ns=new ir("stunt",1,.55),Vn=new Do(R0());Ns.visible=!1;ot.scene.add(Ge,Ns,Vn.group);const N0=new c_,m1=new A_,g1=new C_($("#guide"));ot.scene.add(N0.group,m1.group);let Ja=null,Et="cover",Z=rm({lon:-122.4935,lat:37.8105,alt:130},On(62)),Pn=0,Ke={at:Z.at,q:Z.q,fov:62},v1=0,Zl=0,pa=0,ia=qt.get("scars","1")==="1";const Fs=[],F0=new f_,bi=new aM(g0(St.id)),Ll=new oM((i,t)=>Math.hypot(...Pe(i,t)));ot.scene.add(F0.mesh);let ki=!0;const hn=new Map;let vr=new Map;function xr(i,t){try{const e=yb(i),n=hn.get(e.id);if(n)return n.mine||=t,n;const s={post:e,bytes:i,mine:t,ribbon:null,course:e.flight&&e.kind!=="note"?new Su(e.flight,e.kind,e.limits):null,mark:null,found:!1};return hn.set(e.id,s),s}catch(e){return console.warn("a post that will not open:",e.message),null}}async function g5(){try{const i=await fetch("ribbons/index.json");if(!i.ok)return;for(const t of await i.json()){const e=await fetch(`ribbons/${t}`);e.ok&&xr(new Uint8Array(await e.arrayBuffer()),!1)}}catch{}}const v5=i=>`${location.origin}${location.pathname}#r=${Mb(i.bytes)}`,x1=()=>Math.floor(Date.now()/864e5);let O0=0;function on(i,t=3){const e=$("#say");e.innerHTML=i,e.classList.add("on"),O0=Pn+t}const qu=[];function Le(i,t=1){const e=rb(i,t);e.length&&(qu.push(...e),vc())}function vc(){document.body.classList.toggle("armed",Xe("guns")),Xe("pen")||(ki=!0),$("#wind").hidden=!Xe("wind"),No(),P1()}function No(i){i!==void 0&&(ki=!0,Bi=i);const t=ki?Bi:ks;Vn.paint(t),ie.dye=t;const e=$("#pen");e.hidden=!Xe("pen"),e.classList.toggle("up",!ki),e.setAttribute("aria-pressed",String(!ki)),e.querySelector("i").style.background=fc(Bi),e.querySelector("span").textContent=ki?"Lift pen":"Pen down"}let Bi=R0();function xc(){if(!Xe("pen")){on(`<b>The pen</b><small>${uc("pen")}</small>`,3);return}ki=!ki,No()}function y1(){let i=0,t=0,e=0;for(const[n,s]of vr){const a=hn.get(n)?.course;if(!a)continue;const r=a.medal(s);r!=="done"&&i++,r==="gold"&&(t++,a.kind==="race"&&e++)}Le("ribbons",vr.size),Le("medals",i),Le("golds",t),Le("racegold",e)}function x5(i){const t=Io(Z),e=ot.ground(Z.at.lon,Z.at.lat);Le("far",t*i),Le("high",Z.at.alt),Le("mach",Z.real?.mach??t/340),Z.real&&Le("pull",ra),e>-1/0&&Z.at.alt-Math.max(0,e)<30&&Le("low",i),ms(Z.q)[1]<-.5&&Le("upside",i),Math.abs(Z.at.lat)>66.56&&Le("polar")}function y5(){if(!qu.length||Pn<O0+.4||Et!=="fly")return;const i=qu.shift();if(rn.sound?.earned(),typeof i=="number"){on(`New trail: <b>${we(Mn[i].name)}</b><small>Write with it from CON.</small>`,4);return}const t=_0(i),e=matchMedia("(pointer:coarse)").matches;on(`Earned: <b>${t.name}</b><small>${i==="guns"?`${e?"FIRE":"Space"} shoots. This one has ${g0(St.id).name}.`:i==="pen"?`${e?"Its button":"P"} lifts it and puts it down.`:i==="wind"?`${e?"Its button":"T"} takes back fifteen seconds. Tap again for more.`:"Start one from the menu, over any city."}</small>`,5)}function Ao(i){const t=Pe(Ke.at,i),e=Math.hypot(...t)||1,n=kn(Ke.q);return[e,(t[0]*n[0]+t[1]*n[1]+t[2]*n[2])/e]}let w1=null,$u=[0,0,0];function Sp(i,t){const e=rn.sound;if(!e)return;const n=Et==="watch"?ke:null,s=n?Hs(n.k?.post.plane??St.id):St,a=n?$u:Z.v,r=Math.hypot(...a),[o,l]=Ao(t),c=Pe(Ke.at,t),h=n?null:Z.real,u=s.aero.wet>s.aero.dry,f=h?h.power:n?.7:Qa?.boost?1:Qa?.brake?.25:.4+.35*(Qa?.throttle??.6),d=n?!te.away:te.cam==="ground";e.frame({craft:s.id,power:h&&u?Math.min(1,f/ci):f,burn:u?h?Math.max(0,f-ci)/(1-ci):!n&&Qa?.boost?1:0:0,speed:r,brisk:r/gr.cruise,g:h?.g??1,edge:h?Math.max(h.aoa/s.aero.stall,h.stalled):n?0:Math.max(0,1.9-r/s.arcade.stall),mach:h?.mach??r/340,far:o,near:gr.size*20,closing:d?-(a[0]*c[0]+a[1]*c[1]+a[2]*c[2])/Math.max(1,o):0,pan:d?l:0,inside:!n&&te.inside,warn:Et==="fly"&&document.body.classList.contains("warned")?$("#warn").classList.contains("out")?2:1:0,still:Et!=="fly"&&Et!=="watch",gun:bi.gun,fire:Et==="fly"&&Xe("guns")&&Fe.fire?bi.turning:0},i)}te.cam=(i=>Tl.includes(i)&&i!=="ground"?i:"chase")(qt.get("cam","chase"));function z0(){te.cam=Tl[(Tl.indexOf(te.cam)+1)%Tl.length],qt.set("cam",te.cam),on(TM[te.cam],1.3)}{const i=$("#view");let t=null,e=0,n=0,s=0,a=0;i.addEventListener("pointerdown",o=>{t=o.pointerId,e=o.clientX,n=o.clientY,s=0,a=performance.now();try{i.setPointerCapture(t)}catch{}}),i.addEventListener("pointermove",o=>{if(o.pointerId!==t)return;const l=2.4/Math.min(innerWidth,innerHeight),c=o.clientX-e,h=o.clientY-n;e=o.clientX,n=o.clientY,s+=Math.hypot(c,h),s>7&&te.look(-c*l,h*l)});const r=o=>{o.pointerId===t&&(t=null,(s<=7&&performance.now()-a<400||Math.abs(te.want.yaw)+Math.abs(te.want.pitch)<.2)&&te.ahead())};for(const o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,r)}$("#ahead").onclick=()=>{te.ahead(),$("#ahead").blur()};Fe.onPad=i=>{i==="cam"?z0():te.ahead()};let de=null,Ro=null;function w5(i){de={k:i,a:new y_(i.course,Ve)},Ns.become(i.post.plane),Ro=i.post.id,rn.sound?.begin(),on(`<b>${we(i.post.name)}</b><small>by ${we(i.post.by||"someone")}${b1(i)} · ${i.post.kind==="race"?`beat ${mr(i.course.par)}`:"stay on the line"}</small>${M5(i.course.limits)}`,4)}function M5(i){const t=i.over==="ground"?"above the ground":"above the sea",e=[i.rings.length?`${i.rings.length} rings`:"",i.ceiling!==null?`under ${an(i.ceiling)}${i.deck===null?` ${t}`:""}`:"",i.deck!==null?`over ${an(i.deck)} ${t}`:"",i.line!==null?`within ${an(i.line)} of the line`:""].filter(Boolean);return e.length?`<small>${e.join(" · ")}</small>`:""}function Co(){de?.k.ribbon&&(de.k.ribbon.mat.uniforms.uDone.value=-1),de=null,Ns.visible=!1,$("#run").hidden=!0}function _5(){for(const i of hn.values())if(!(!i.course||de)){if(Ro===i.post.id){Math.hypot(...Pe(i.post.at,Z.at))>300&&(Ro=null);continue}i.course.begins(Z.at,Z.q)&&w5(i)}for(const i of hn.values())i.post.kind==="note"&&!i.found&&Math.hypot(...Pe(i.post.at,Z.at))<70&&(i.found=!0,Le("read"),rn.sound?.ring(!0),on(`<q>${we(i.post.message)}</q><small>${we(i.post.by||"someone")}${i.post.name?`, ${we(i.post.name)}`:""}</small>`,7))}function b5(){if(!de)return;const{k:i,a:t}=de,e=t.passed.length,n=t.step(Z.at,ot.ground(Z.at.lon,Z.at.lat));if(t.passed.length>e){const s=t.passed.at(-1);g1.ring(s),rn.sound?.ring(s),s&&Le("rings"),s||on(`Missed a ring<small>${i.course.kind==="race"?`+${$l.race} s`:`+${an($l.trace)}`}</small>`,1.6)}if(n){const s=t.done,a=i.course,r=vr.get(i.post.id),o=a.medal(s),l=`${an(s.off)} off the line${s.missed===void 0?"":` · ${a.rings.length-s.missed} of ${a.rings.length} rings`}`;(!r||a.better(s,r))&&(vr.set(i.post.id,s),zi.keepBest(i.post.id,s)),on(`<b>${o==="done"?"Flown":o[0].toUpperCase()+o.slice(1)}</b> ${mr(s.seconds)} · ${l}${i.post.message?`<q>${we(i.post.message)}</q>`:""}<small>${we(i.post.by||"someone")} flew it in ${mr(a.par)}</small>`,9),i.found=!0,rn.sound?.finish(o),y1(),i.post.message&&Le("read"),Co();return}t.lost&&(rn.sound?.ring(!1),on(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),Co())}function yr(i,t,e,n=!1){if(!ye)return rm(i,t,Math.max(St.arcade.slow,e??St.arcade.cruise));const s=tM(St,i.alt),a=Math.max(s*.75,Math.min(Math.max(s*1.5,Bl(St,i.alt)*.97),e??s));n&&(t=$e(t,Ze([1,0,0],-cm(St,i.alt,a).aoa)));const r=hm(St,i,t,a);return Fe.lever=r.real.power,r}function B0(i){gr.suit(i.nose+i.tail,ye?i.start:i.arcade.cruise,ye?i.start*2:i.arcade.boost),te.shape=[i.wing,i.nose,i.tail],Vn.clearOf(gr.size*20)}function M1(){qt.set("craft",St.id),qt.set("real",ye?"1":"0"),qt.set("side",wr?"1":"0"),Fe.real=ye,ot.craft=St,bi.suit(g0(St.id)),Ge.become(St.id),Kl.suit(St,ye),Vn.half=w0(St.wing),Vn.behind=St.tail*.92,B0(St),document.body.classList.toggle("real",ye),document.body.classList.toggle("mirror",wr),$("#pads [data-hold=brake]").hidden=ye&&!St.aero.brake,$("#pads [data-hold=brake]").textContent=ye?"BRAKE":"SLOW"}p1(ar);let wr=qt.get("side","0")==="1",ha=qt.get("high","0")==="1",Jl=!1;function so(i){if(i.high!==void 0){if(ha=i.high,qt.set("high",ha?"1":"0"),Et==="paused"){const n=Math.max(0,ot.ground(Z.at.lon,Z.at.lat));ma({...Z.at,alt:ha?St.high:n+400+St.room},On(xa(Z.q))),Jl=!0}return}const t=!!Z.real,e=i.craft!==void 0||i.real!==void 0;if(St=Hs(i.craft??St.id),ye=i.real??ye,wr=i.lefty??wr,e){const n=Io(Z);Z=yr(Z.at,Z.q,n,t),de&&Co()}M1(),te.reset()}function ma(i,t=Z.q,e){Z=yr(i,t,e),ie.clear(),Vn.clear(),te.reset(),Fs.length=0,Ll.clear(),Zn=null,$("#wind").classList.remove("on"),Ro=null,le=null,Co()}function H0(i=ye?6:3){const t=Math.max(0,ie.n-1-Math.round(i*ie.hz)),e=ie.n?ie.pose(t):{at:ce(Z.at,0,200,0),q:Z.q},n=t>0?Math.hypot(...Pe(ie.pose(t-1).at,e.at))*ie.hz:void 0;ie.cut(t+1),Z=yr(e.at,e.q,ye?n:void 0,!0),Wa={at:Z.at,q:Z.q},Vn.clear();for(let s=Math.max(0,ie.n-600);s<ie.n;s++)Vn.paint(ie.inkOf(s)),Vn.push(ie.pose(s),ie.hz);No(),te.reset(),Ge.visible=!0,Et="fly",de&&(on("Rewound. The course begins again at its start."),Co())}let Zn=null;const S5=new pM;let Ep=0;function G0(){if(!Xe("wind")){Et==="fly"&&on(`<b>Wind back</b><small>${uc("wind")}</small>`,3);return}if(Et!=="fly"&&Et!=="down"&&Et!=="wind"||ie.n<2)return;Zn||(Zn=new dM((ie.n-1)/ie.hz),Fs.length=0,Et="wind",$("#wind").classList.add("on")),Zn.tap();const i=Math.round(Zn.back);on(`<b>${i<60?`${i} s`:`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`} back</b><small>${Zn.spent?"That is where it began.":"Tap again for more."}</small>`,2.5)}function E5(){const i=Math.max(0,ie.n-1-Zn.shown*ie.hz),t=Math.min(ie.n-2,Math.floor(i)),e=ie.pose(t),n=ie.pose(t+1),s=Pe(e.at,n.at),a=i-t;return{at:ce(e.at,s[0]*a,s[1]*a,s[2]*a),q:rc(e.q,n.q,a),v:[s[0]*ie.hz,s[1]*ie.hz,s[2]*ie.hz]}}function T5(){const i=Zn.back;Zn=null,$("#wind").classList.remove("on"),H0(i)}function _1(i){Le("crashes"),Et="down",v1=1.5,rn.sound?.crash(),Ge.visible=!1,ot.dust.burst({at:Z.at,r:5+St.wing*.45,v:[Z.v[0]*.2,6,Z.v[2]*.2],kind:"chips"}),on(i)}function V0(i,t){w1={...i},rn.sound?.hit(...Ao(i),t)}let Tp=0,Ah=null,vo=0;function A5(){const i=Xe("guns")&&Fe.fire&&!Z.down,t=bi.pull(i,1/Ve,Z.at,Z.q,Z.v),e=bi.gun;if(i&&ye&&e.kick){const s=Oe(Z.q),a=e.kick*bi.turning/St.aero.mass/Ve;for(let r=0;r<3;r++)Z.v[r]-=s[r]*a}const n=Math.max(1,Math.ceil(e.rpm/60/40));for(const s of t){const a={r:s,hot:Tp%4===0,lead:null,met:1/0};Tp++%n===0||!Ah?Ah=a:a.lead=Ah,Fs.push(a)}}let R5=0,ao={at:Z.at,q:Z.q};function C5(){const i=bi.gun;if(Et!=="fly"||!bi.turning||!Fe.fire||!Xe("guns")||te.inside)return null;const t=i.at[R5++%i.at.length],e=Oe(ao.q),n=kn(ao.q),s=ms(ao.q);return{at:ce(ao.at,n[0]*t[0]+s[0]*t[1]-e[0]*t[2],n[1]*t[0]+s[1]*t[1]-e[1]*t[2],n[2]*t[0]+s[2]*t[1]-e[2]*t[2]),f:e}}function P5(){const i=bi.gun,t=ps(Z.at.alt).rho/1.225;vo-=1/Ve;let e=0;for(const n of Fs){const{r:s}=n;let a=s.age>sM;if(n.lead)wu(s,1/Ve,i.drag,t),s.age>=n.lead.met&&(a=!0,ot.meets(s.at)?.kind==="building"?Ll.add(s):Math.random()<.3&&Ap(s.at));else{const r=Math.max(2,Math.ceil(Math.hypot(...s.v)/Ve/6)),o=s.at.alt<ot.ground(s.at.lon,s.at.lat)+1e3;for(let l=0;l<r&&!a;l++){if(wu(s,1/Ve/r,i.drag,t),le&&wm(le,s.at)){Le("saucers"),rn.sound?.pop(...Ao(s.at)),ot.dust.burst({at:s.at,r:11,v:[0,2,0],kind:"chips"}),a=!0;break}if(!o)continue;const c=ot.meets(s.at);c?.kind==="building"?(Ll.add(s),a=!0,vo<=0&&(vo=.06,ot.dust.burst({at:s.at,r:2+2*s.bite,v:[-s.v[0]*.015,3,-s.v[2]*.015],kind:"chips"}))):(c||s.at.alt<ot.ground(s.at.lon,s.at.lat))&&(Ap(s.at),a=!0)}a&&(n.met=s.age)}a||(Fs[e++]=n)}Fs.length=e;for(const n of Ll.take(1/Ve))ot.hit(n.at,[n.v[0]*.3,n.v[1]*.3,n.v[2]*.3],n.r),V0(n.at,n.r)}function Ap(i){vo>0||(vo=.05,ot.dust.burst({at:i,r:3.5,v:[0,5,0],kind:"dust"}))}let le=null,W0=0,Rp=0;function q0(i=1,t=0){const e=Oe(Z.q),n=Math.hypot(e[0],e[2])||1,s=ce(Z.at,e[0]/n*1100,0,e[2]/n*1100),a=Math.max(0,ot.ground(s.lon,s.lat)),r=700/ot.eye.k,o=(s.lon+180)/360,l=Ye(s.lat),c=ot.cities.blocks(o-r,l-r,o+r,l+r).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=c[Math.min(5,c.length-1)]??a+30;i===1&&(W0=pa),le=a_({...s,alt:Math.max(a+260,h+170)},Math.max(a+60,h*.6+a*.4),Math.floor(Z.at.lon*1e5),i,t),on(`<b>Wave ${i}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function k5(){if(!le)return;if(le.state!=="on"){Pn>Rp&&(le.state==="cleared"?q0(le.wave+1,le.score):le=null);return}r_(le);for(let t=le.bombs.length-1;t>=0;t--){const e=le.bombs[t],n=ot.meets(e.at),s=ot.ground(e.at.lon,e.at.lat);if(n?.kind==="building")ot.hit(e.at,[0,-30,0],13),V0(e.at,13);else if(n||e.at.alt<s)ot.dust.burst({at:e.at,r:9,v:[0,6,0],kind:"chips"});else if(e.age<1500)continue;le.bombs.splice(t,1)}Et==="fly"&&wm(le,Z.at,13.5+St.wing)&&(Le("saucers"),ot.dust.burst({at:Z.at,r:12,v:[0,0,0],kind:"chips"}),_1("Into a saucer"));const i=le.state;if(i!=="on"){Rp=Pn+6,i==="cleared"&&(Le("waves"),rn.sound?.finish("silver"));const t=pa-W0;on(i==="cleared"?`<b>Wave ${le.wave} is gone</b><small>${le.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${le.score.toLocaleString()} points, wave ${le.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let ra=1,Xu=0,Ql=null,Qa=null;const L5=i=>ye?iM(Z,i,ot,St):Jw(Z,i,ot,St);function I5(){const i=Ql?Ql(Z):Fe.read(1/Ve);if(Qa=i,Et==="fly"){for(const e of L5(i))if(e.type==="crash")_1(e.into==="ground"?"Into the ground":e.into==="building"?"Into a building":`Into ${we(e.name??"a landmark")}`);else if(e.type==="smash"){e.strike.id!=="piece"&&Zl++;{const n=Math.max(6.5,4+St.wing*.35);ot.hit(e.strike.at??Z.at,[...Z.v],n),V0(e.strike.at??Z.at,n)}}Z.real&&Z.real.g>ra&&(ra=Z.real.g,Xu=Pn),Z.tick%(Ve/ie.hz)===0&&!Z.down&&(ie.push(Z.at,Z.q),ie.n>9e3&&ie.drop(3e3)),A5(),Z.tick%6===0&&_5(),b5()}P5(),k5();const t=ot.tick();for(let e=0;e<t.felled;e++)pa++,Le("felled"),rn.sound?.fall(...Ao(w1??Z.at));for(const e of t.landed)rn.sound?.land(...Ao(e.at),e.r)}let ke=null;function $0(i,t,e=t?.post.dye??0,n="fly"){const s=Hs(t?.post.plane??St.id);Ge.become(s.id),B0(s),te.reset(),te.ahead(),ke={f:i,t:0,cam:new CM(i,(a,r)=>Math.max(0,ot.ground(a,r)),Math.max(1,(s.nose+s.tail)/14)),k:t,back:n},Et="watch",Vi(!1),$("#stopwatch").hidden=!1,$("#stopwatch").textContent=n==="globe"?"Back to the trails":"Back to flying",$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!0,t&&on(`<b>${we(t.post.name)}</b><small>by ${we(t.post.by||"someone")}${b1(t)}</small>`,4)}function b1(i){return i.post.plane==="stunt"&&!i.post.real?"":`, in the ${Hs(i.post.plane).name}${i.post.real?", for real":""}`}function S1(){ke=null,Ge.become(St.id),B0(St),te.ahead(),$("#stopwatch").hidden=!0,$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!1,Ns.visible=!1,Ge.visible=!0,te.reset()}function E1(){const i=ke;if(i?.back==="globe"&&i.k){Oo(i.k.post.id);return}if(S1(),Et="fly",i&&Math.hypot(...Pe(Z.at,Cn(i.f,i.t).at))>8e3){const t=Cn(i.f,0);T1(t.at,t.q)}}$("#stopwatch").onclick=E1;function T1(i,t){const e=Oe(t),n=Math.hypot(e[0],e[2])||1,s=420*Math.max(1,(ye?St.start:St.arcade.cruise)/95),a=ce(i,-e[0]/n*s,12,-e[2]/n*s);ma({...a,alt:Math.max(a.alt,ot.ground(a.lon,a.lat)+30)},On(xa(t)))}function D5(i,t){const e=420*Math.max(1,(ye?St.start:St.arcade.cruise)/95),n=Oe(On(t)),s=St.wing+6,a=kn(On(t)),r=(l,c)=>{for(let h=0;h<=l+20;h+=12)for(const u of[-s,0,s]){const f=ce(i,-n[0]*h+a[0]*u,h*c,-n[2]*h+a[2]*u);if(h>40&&ot.ground(f.lon,f.lat)+St.belly+6>f.alt||ot.meets(f))return!1}return!0};for(const l of[1,.75,.55,.4,.28])for(const c of[.03,.12,.25]){const h=e*l;if(r(h,c)){const u=ce(i,-n[0]*h,h*c,-n[2]*h);Z=yr(u,On(t,-Math.atan(c)*57.3));return}}let o=i.alt;for(let l=-e;l<=e*1.5;l+=25)for(const c of[-s,0,s]){const h=ce(i,n[0]*l+a[0]*c,0,n[2]*l+a[2]*c),u=ot.ground(h.lon,h.lat);u>o&&(o=u)}Z=yr({...ce(i,-n[0]*e,0,-n[2]*e),alt:o+St.belly+60},On(t))}const li=$("#sheet");function Fo(i){li.innerHTML=i,$("#panel").hidden=!1,Et==="fly"&&(Et="paused")}let Li=null,as=null;function Vi(i=!0){$("#panel").hidden=!0,Li&&(ot.scene.remove(Li.group),Li.dispose(),Li=null),as=null,Ja=null,Vn.group.visible=!0,i&&Et==="paused"&&(Et="fly")}function A1(){Fo('<h2>Your ribbon</h2><p style="margin:0 0 6px">From here on you write in this. What you have written stays as it is.</p><div id="dyes"></div><div class="row" id="nib"></div><div class="row end"><button class="main" id="no">Keep flying</button><button id="keepit">Keep what you have flown</button></div>');const i=()=>{$("#nib").innerHTML=Xe("pen")?`<button id="up" aria-pressed="${!ki}">${ki?"Lift the pen":"The pen is up: put it down"}</button>`:`<p class="earn" style="margin:0;min-height:0"><b>Lift the pen</b>, to leave gaps: not yet. ${uc("pen")}</p>`;const e=li.querySelector("#up");e&&(e.onclick=()=>{xc(),i()})};lb($("#dyes"),Bi,e=>{No(e),i()}),i();const t=$("#keepit");t.disabled=ie.seconds<3,t.disabled&&(t.textContent="Nothing flown to keep yet"),t.onclick=()=>{Vi(),U5()},$("#no").onclick=()=>Vi()}function U5(){if(ie.seconds<3){on("Fly a little first.");return}const i=ie.flight(),t=i.n-1;let e=Math.max(0,t-60*i.hz),n=t,s=!1;const a=()=>{const d=eh(i,e,n),g=(d.ink??[]).filter(v=>v.dye!==ks);return s||!g.length?(delete d.ink,{cut:d,dye:Bi}):{cut:d,dye:g[0].dye}};Fo(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${e}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${n}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${Mi.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${Mi.by}" value="${we(qt.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${Mi.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,St.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details><div class="row" id="inks"><button data-plain="0" aria-pressed="true">As I wrote it</button><button data-plain="1" aria-pressed="false">All in <i style="display:inline-block;width:34px;height:13px;border-radius:4px;vertical-align:-1px;background:${fc(Bi)}"></i></button></div>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let r="race",o="sea",l=Mm;const c=d=>Number($(d).value),h=()=>{const d=eh(i,e,n);let g=-1/0,v=1/0;for(let E=0;E<d.n;E+=2){const R=Cn(d,E/d.hz).at,b=o==="ground"?ot.ground(R.lon,R.lat):0;b>-1/0&&(g=Math.max(g,R.alt-b),v=Math.min(v,R.alt-b))}const m=E=>5+E*3+E*E*.4,p=c("#gc"),w=c("#gd"),x=c("#gl"),y=St.belly+2;l={rings:p_(new Su(d,r).along,c("#gr")),ring:c("#gs"),ceiling:p===40||g===-1/0?null:Math.ceil(g+m(p)),deck:w===0||v===1/0?null:Math.floor(Math.max(o==="ground"?y:-400,v-m(40-w))),over:o,line:x===21?null:x*5},Ja=new Su(d,r,l);const _=(E,R)=>{$(E).textContent=R},S=l.over==="ground"?"above ground":"above sea";_("#lgr",l.rings.length?String(l.rings.length):"none"),_("#lgs",an(l.ring)),_("#lgc",l.ceiling===null?"none":`${an(l.ceiling)} ${S}`),_("#lgd",l.deck===null?"none":`${an(l.deck)} ${S}`),_("#lgl",l.line===null?"not set":an(l.line))},u=d=>{if(li.classList.toggle("peek",d),d){const g=(e+(n-e)*.3)/i.hz,v=Cn(i,g),m=new Mu;m.suit(St.nose+St.tail,95,250),as=m.see(v.at,v.q,95,0),Ge.userData.at=v}};for(const d of["#gr","#gs","#gc","#gd","#gl"]){const g=$(d);g.oninput=h,g.onpointerdown=()=>u(!0),g.onpointerup=g.onpointercancel=g.onblur=()=>u(!1),g.onkeydown=v=>{/^Arrow/.test(v.key)&&u(!0)},g.onkeyup=()=>u(!1)}for(const d of li.querySelectorAll("[data-over]"))d.onclick=()=>{o=d.dataset.over,li.querySelectorAll("[data-over]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};const f=d=>{n-e<20&&(d===e?e=Math.max(0,n-20):n=Math.min(t,e+20)),$("#say").classList.remove("on"),$("#la").textContent=`${((t-e)/i.hz).toFixed(0)} s ago`,$("#lb").textContent=n===t?"now":`${((t-n)/i.hz).toFixed(0)} s ago`,Li&&(ot.scene.remove(Li.group),Li.dispose());const g=a();Li=Do.of(g.cut,g.dye,w0(St.wing)),ot.scene.add(Li.group),Vn.group.visible=!1;const v=Cn(i,d/i.hz),m=new Mu;m.suit(St.nose+St.tail,95,250),as=m.see(v.at,v.q,95,0),Ge.userData.at=v,h()};$("#ra").oninput=d=>{e=Number(d.target.value),f(e)},$("#rb").oninput=d=>{n=Number(d.target.value),f(n)};for(const d of li.querySelectorAll("[data-kind]"))d.onclick=()=>{r=d.dataset.kind,li.querySelectorAll("[data-kind]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};$("#inks").hidden=!i.ink||i.ink.length<2&&i.ink[0]?.dye===Bi;for(const d of li.querySelectorAll("[data-plain]"))d.onclick=()=>{s=d.dataset.plain==="1",li.querySelectorAll("[data-plain]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),f(n)};$("#no").onclick=()=>Vi(),$("#see").onclick=()=>$0(eh(i,e,n),null),$("#keep").onclick=()=>{const d=$("#rw").value;qt.set("by",d);const{cut:g,dye:v}=a(),m=xr(k0({kind:r,name:$("#rn").value.trim()||"A ribbon",by:d,message:$("#rm").value,dye:v,day:x1(),at:Cn(g,0).at,flight:g,plane:St.id,real:ye,limits:l}),!0);zi.keepPost(m.post.id,m.bytes).catch(()=>on("This browser would not store it. Copy its link to keep it.",5)),Ro=m.post.id,Le("kept"),X0(m,"Kept")},f(n)}function X0(i,t){const e=v5(i);Fo(`<h2>${we(t)}: ${we(i.post.name||"a note")}</h2><p>The whole ${i.post.flight?"flight":"note"} is in its link (${(e.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${i.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),$("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(e),$("#copy").textContent="Copied"}catch{$("#copy").textContent="Could not copy"}};const n=li.querySelector("#send");n&&(n.onclick=()=>void navigator.share({title:"Air Con See Yell",text:i.post.name,url:e}).catch(()=>{})),$("#no").onclick=()=>Vi(),di&&($("#no").textContent="Back to the map")}function R1(){const i={...Z.at};Fo(`<h2>Yell here</h2><p>It hangs in the air at ${an(i.alt,10)}, for whoever flies within ${an(70,10)} of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${Mi.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${Mi.by}" value="${we(qt.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),$("#ym").focus(),$("#no").onclick=()=>Vi(),$("#keep").onclick=()=>{const t=$("#ym").value.trim(),e=$("#yw").value;if(qt.set("by",e),!t){$("#ym").focus();return}const n=xr(k0({kind:"note",name:"",by:e,message:t,dye:Bi,day:x1(),at:i,flight:null,plane:St.id,real:ye}),!0);n.found=!0,zi.keepPost(n.post.id,n.bytes).catch(()=>{}),Le("left"),X0(n,"Left here")}}let di=null,xo=!1;function Zr(i){const t=$("#veil");t.classList.contains("on")||(t.hidden=!1,t.offsetWidth,t.classList.add("on"),setTimeout(()=>{i(),requestAnimationFrame(()=>t.classList.remove("on")),setTimeout(()=>{t.classList.contains("on")||(t.hidden=!0)},320)},200))}function Oo(i){if(di)return;const t=Et==="fly"||Et==="paused";xo=t||xo&&!!i,Zr(()=>{di||(ke&&S1(),Yu++,Et="globe",$("#cover").hidden=$("#hud").hidden=$("#marks").hidden=!0,di=new Bb($("#globe"),_i,ot.heavens.picture,{all:()=>hn.values(),best:e=>vr.get(e),clock:mr,back:()=>Zr(N5),you:()=>xo?{at:Z.at,deg:xa(Z.q)}:null,fly:e=>Zr(()=>{Il(),Y0(hn.get(e))}),watch:e=>Zr(()=>{const n=hn.get(e);Il(),$("#hud").hidden=$("#marks").hidden=!1,$0(n.post.flight,n,n.post.dye,"globe")}),share:e=>X0(hn.get(e),"Share"),drop:e=>{const n=hn.get(e);hn.delete(e),D1(n),zi.dropPost(e)},from:e=>Zr(()=>{Il(),Cr({label:`${e.lat.toFixed(4)}, ${e.lon.toFixed(4)}`,...e,wide:0})})},i?{to:i}:t?{from:{lon:Z.at.lon,lat:Z.at.lat,h:4e4}}:{}))})}function Il(){di?.dispose(),di=null}function N5(){di&&(Il(),xo?ot.ground_.ready(Z.at.lon,Z.at.lat,13)?($("#hud").hidden=$("#marks").hidden=!1,Et="fly"):Bs():L1())}function Y0(i){const t=i.post.flight?Cn(i.post.flight,0):{at:i.post.at,q:Z.q};T1(t.at,t.q),Bs({to:t.at,deg:xa(t.q)})}function C1(){const i=ot.scars.count,t=`${Zl?`You have struck ${Zl} times and brought down ${pa} building${pa===1?"":"s"}. `:""}${i?`${i} building${i===1?" is":"s are"} kept broken here.`:""}`;Fo(`<h2>Air Con See Yell</h2><h3>In the air</h3><div class="tiles"><button id="pull" aria-pressed="${Fe.pull}">Pull back to climb</button><button id="gauges" aria-pressed="${ar}">Six gauges</button><button id="scars" aria-pressed="${ia}">Broken stays broken</button><button id="mend">Mend everything</button><button id="raid" class="wide"${Xe("raid")?"":" disabled"}>${le?"Call off the invasion":Xe("raid")?"Invade this city":"Invade this city: not earned yet"}</button></div>${t?`<p>${t}</p>`:""}<h3>Things to earn</h3><div id="kit">${Md()}</div>${da.grades()}<h3><label for="vol">Sound</label></h3><input id="vol" type="range" min="0" max="100" value="${Math.round(Number(qt.get("volume","0.7"))*100)}">${pc.hasSwitch?`<div class="tiles"><button id="loud" class="wide" aria-pressed="${qt.get("loud","0")==="1"}">Play even when the phone is on silent</button></div>`:""}<div id="luggage"></div><div class="row end"><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${we(t1)}. ${we(f1)}. ${we(Nm)}. ${we(zm)}. Build ${we("4ea307e · 2026-12-29 08:52Z")}</p>`),hb($("#luggage"),()=>{Bi=R0(),vc(),$("#kit").innerHTML=Md();const n=$("#raid");n.disabled=!Xe("raid"),le||(n.textContent=Xe("raid")?"Invade this city":"Invade this city: not earned yet"),Xe("raid")||(le=null)}),$("#vol").oninput=n=>{const s=Number(n.target.value)/100;qt.set("volume",String(s)),rn.set(s),rn.sound?.ring(!0)};const e=li.querySelector("#loud");e&&(e.onclick=()=>{const n=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(n)),qt.set("loud",n?"1":"0"),rn.set(Number(qt.get("volume","0.7")),n)}),da.wireGrades(li),$("#no").onclick=()=>Vi(),$("#raid").onclick=()=>{Vi(),le?le=null:q0()},$("#pull").onclick=n=>{Fe.pull=!Fe.pull,qt.set("pull",Fe.pull?"1":"0"),n.target.setAttribute("aria-pressed",String(Fe.pull))},$("#scars").onclick=n=>{ia=!ia,qt.set("scars",ia?"1":"0"),n.target.setAttribute("aria-pressed",String(ia))},$("#gauges").onclick=n=>{p1(!ar),n.target.setAttribute("aria-pressed",String(ar))},$("#mend").onclick=()=>{ot.mend(),zi.dropScars(),$("#mend").textContent="Mended"}}function yc(){const i=(e,n,s,a,r="")=>`<button data-${e}="${n}" aria-pressed="${s}">${a}${r?`<small>${r}</small>`:""}</button>`,t=(e,n,s)=>`<section><h3>${e}</h3><div class="pair" role="group" aria-label="${e}">${n}${s}</div></section>`;return`<div class="choices"><section><h3>Aeroplane</h3><div class="tiles planes" role="group" aria-label="Aeroplane">${d0.map(e=>i("craft",e.id,e===St,e.name,e.what)).join("")}</div></section>
  <div class="pairs">${t("How it flies",i("real","0",!ye,"Arcade"),i("real","1",ye,"Real"))}
  <p class="how">${ye?"The air decides. Let go of the stick and it holds the way it points. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p>
  ${t("Stick",i("side","0",!wr,"Left thumb"),i("side","1",wr,"Right thumb"))}${t("Start",i("high","0",!ha,"Low"),i("high","1",ha,`At ${an(St.high,1e3)}`))}</div></div>${da.html()}`}function wc(i,t=!0){t&&da.wire(i);const e=i.querySelector(".choices"),n=(s,a)=>e.querySelectorAll(`[data-${s}]`).forEach(r=>{r.onclick=()=>{a(r.dataset[s]);const o=document.createElement("div");o.innerHTML=yc(),e.replaceWith(o.firstElementChild),wc(i,!1),P1(),i.querySelector(`[data-${s}="${r.dataset[s]}"]`)?.focus({preventScroll:!0})}});n("craft",s=>so({craft:s})),n("real",s=>so({real:s==="1"})),n("side",s=>so({lefty:s==="1"})),n("high",s=>so({high:s==="1"}))}function P1(){const i=Xe("guns")?"Space fire · ":"",t=`${Xe("pen")?"P lift pen · ":""}${Xe("wind")?"T wind back · ":""}`;$(".keys").textContent=ye?`Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`:`Arrows or WASD steer · Q E roll · Shift boost · X slow · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`}function j0(){if(Et!=="fly")return;Et="paused",Jl=!1,$("#setup").innerHTML=yc(),wc($("#setup")),Mc(mc()),$("#wait").textContent="";const i=$("#cover");i.classList.add("fly","aloft"),i.hidden=!1,i.scrollTop=0,$("#hud").hidden=$("#marks").hidden=!0}function K0(){const i=$("#cover");if(!(!i.classList.contains("aloft")||i.hidden)){if(i.hidden=!0,i.classList.remove("aloft"),Jl){Jl=!1,Bs();return}$("#hud").hidden=$("#marks").hidden=!1,Et==="paused"&&(Et="fly")}}$("#stay").onclick=K0;$("#pen").onclick=()=>{xc(),$("#pen").blur()};$("#wind").onclick=()=>{G0(),$("#wind").blur()};const k1={air:j0,con:A1,see:()=>Oo(),yell:R1,menu:C1,cam:z0};for(const i of document.querySelectorAll("#tools [data-do]"))i.onclick=()=>{Et==="fly"&&k1[i.dataset.do]()};Fe.onKey=i=>{if(di&&$("#panel").hidden){di.key(i);return}if(i==="Escape"){!$("#cover").hidden&&$("#cover").classList.contains("aloft")?K0():ke?E1():$("#panel").hidden?Et==="fly"&&C1():Vi();return}Et==="fly"&&(i==="KeyK"?A1():i==="KeyG"?j0():i==="KeyP"?xc():i==="KeyO"?Oo():i==="KeyY"?R1():i==="KeyR"?H0():i==="KeyV"&&z0()),i==="KeyT"&&G0()};function L1(){Et="cover",$("#cover").classList.remove("aloft"),$("#setup").innerHTML=yc(),wc($("#setup")),$("#cover").hidden=!1,$("#hud").hidden=!0,$("#marks").hidden=!0,$("#wait").textContent=""}let Ii=null;function I1(){$("#places").innerHTML=(Ii?`<button class="go" data-link="1">${we(Ii.post.name||"A note")}<small>${Ii.post.kind==="note"?"left":"flown"} by ${we(Ii.post.by||"someone")}, sent to you</small></button>`:"")+Ud.map((i,t)=>`<button data-i="${t}">${i.name}<small>${i.what}</small></button>`).join("");for(const i of document.querySelectorAll("#places button"))i.onclick=()=>{if(i.dataset.link)Y0(Ii);else{const t=Ud[Number(i.dataset.i)].at;ma({lon:t[0],lat:t[1],alt:ha?St.high:t[2]+St.room},On(t[3])),Bs()}}}function Cr(i){if(Math.abs(i.lat)>Xb){$("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}Zb(i),Mc(mc());const t=Math.max(900,Math.min(5e3,i.wide*.7))*Math.max(1,(ye?St.start:St.arcade.cruise)/95),e={lon:i.lon,lat:i.lat,alt:400};if(ha){ma({...ce(e,0,0,t*3),alt:St.high},On(0)),Bs();return}ma(ce(e,0,0,t),On(0)),Bs({to:e,up:220+St.room*.6})}ot.marks.list.then(i=>{const t=$("#monuments");i.length&&(t.hidden=!1,t.querySelector("small").textContent=`${i.reduce((e,n)=>e+n.of.length,0)} built by hand, from the Pyramids to the Golden Gate`,t.querySelector("div").innerHTML=i.map((e,n)=>`<h3>${we(e.where)}</h3><div class="set">${e.of.map((s,a)=>`<button type="button" data-m="${n}/${a}">${we(s.name)}<small>${we(s.town)}</small></button>`).join("")}</div>`).join(""),t.querySelectorAll("[data-m]").forEach(e=>{e.onclick=()=>{const[n,s]=e.dataset.m.split("/").map(Number),a=i[n].of[s];Cr({label:`${a.name}, ${a.town}`,lon:a.lon,lat:a.lat,wide:ot.marks.wide(a.id)})}}))});function Mc(i){$("#found").innerHTML=i.map((t,e)=>{const[n,...s]=t.label.split(", ");return`<button type="button" data-f="${e}"><b>${we(/^-?\d/.test(t.label)&&s.length===1?t.label:n)}</b>${s.length>1?` ${we(s.slice(-3).join(", "))}`:""}</button>`}).join(""),$("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>Cr(i[Number(t.dataset.f)])})}$("#seek").onsubmit=async i=>{i.preventDefault();const t=$("#where").value.trim(),e=$("#seek button");if(!(!t||e.disabled)){e.disabled=!0,$("#wait").textContent="Looking for it";try{const n=await Kb(t);$("#wait").textContent=n.length?n.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,n.length===1?Cr(n[0]):n.length&&(Mc(n),$("#found button").focus({preventScroll:!0}))}catch(n){$("#wait").textContent=`The place search did not answer (${n.message}). Coordinates like 36.1, -112.1 work without it.`}finally{e.disabled=!1}}};let Yu=0;async function Bs(i=null){da.arrive(i?i.to.lat:Z.at.lat,i?i.to.lon:Z.at.lon);const t=++Yu;L1(),$("#cover").classList.add("fly");const e=performance.now(),n=()=>ot.ground_.ready(Z.at.lon,Z.at.lat,13),s=()=>n()&&ot.cities.ready(Z.at)&&ot.cities.wanting<6&&ot.ground_.wanting<12&&ot.marks.waiting===0;for(;!s();){const a=(performance.now()-e)/1e3;if($("#wait").textContent=`${n()?"Ground is here. Buildings coming":"Fetching the ground"} · ${a.toFixed(0)} s`,a>20&&n()||a>60)break;if(await new Promise(r=>setTimeout(r,120)),t!==Yu)return}if(i&&"deg"in i)D5(i.to,i.deg);else if(i){const a=r=>Math.max(0,ot.ground(r.lon,r.lat));Z.at.alt=Math.max(a(Z.at),a(i.to))+i.up}for(;ot.ground(Z.at.lon,Z.at.lat)+25+St.belly>Z.at.alt||ot.touches(Z.at,kn(Z.q),Oe(Z.q));)Z.at.alt+=25;$("#cover").hidden=!0,$("#hud").hidden=!1,$("#marks").hidden=!1,te.reset(),ot.prime(Un,Ge),Et="fly",Ql=null}const tc=new Se,xn=new $t;function F5(){for(const i of hn.values()){const t=Pe(Ke.at,i.post.at),e=Math.hypot(...t),n=e<3e4&&Et!=="cover";if(i.post.flight&&(e<6e4&&!i.ribbon?(i.ribbon=Do.of(i.post.flight,i.post.dye,w0(Hs(i.post.plane).wing)),ot.scene.add(i.ribbon.group)):e>9e4&&i.ribbon&&D1(i)),xn.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(tc),!(n&&xn.w>0&&Math.abs(xn.x)<xn.w&&Math.abs(xn.y)<xn.w&&de?.k!==i)){i.mark&&(i.mark.hidden=!0);continue}i.mark||(i.mark=document.createElement("div"),i.mark.className="mark",i.mark.style.setProperty("--c",`#${Mn[i.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),$("#marks").append(i.mark)),i.mark.hidden=!1;const a=`<b>${we(i.post.kind==="note"?i.found?i.post.message.slice(0,40):"A yell":i.post.name)}</b>${El(e)}`;i.mark.dataset.t!==a&&(i.mark.dataset.t=a,i.mark.innerHTML=a),i.mark.style.transform=`translate(${(xn.x/xn.w+1)/2*innerWidth}px,${(1-xn.y/xn.w)/2*innerHeight}px)`,i.mark.style.opacity=String(Math.max(.35,1-e/4e4))}}function D1(i){i.ribbon&&(ot.scene.remove(i.ribbon.group),i.ribbon.dispose(),i.ribbon=null),hn.has(i.post.id)||(i.mark?.remove(),i.mark=null)}let ro=0,Va=0,ju=60,U1=!1,ec=!1,yl=0;const Rh=(i,t,e)=>{const n=ot.eye.see(t);i.position.set(...n),i.quaternion.set(...e)};function N1(i){if(requestAnimationFrame(N1),U1)return;Et!=="globe"&&i-ro>0&&da.frame(i-ro);const t=Math.min(.25,Math.max(.001,(i-ro)/1e3));ro=i,F1(t)}let Wa={at:Z.at,q:Z.q},Cp=0;function F1(i){if(Fe.draw(),Pn+=i,ju+=(1/i-ju)*.05,Et==="globe"){di?.frame(i,ec),Sp(i,Z.at);return}if(Et==="fly"||Et==="down"||Et==="watch")for(Va=Math.min(Va+i*Ve,8);Va>=1;)Wa={at:{...Z.at},q:[...Z.q]},I5(),Va--;if(Et==="fly"&&(Ep+=i),Et==="down"&&(v1-=i)<=0&&H0(S5.back(Ep,ye?6:3)),Et==="wind"&&Zn){const r=ie.pose(Math.max(0,ie.n-1-Math.round(Zn.back*ie.hz))).at;if(Zn.step(i,ot.ground_.ready(r.lon,r.lat,12)||(Cp+=i)>12))Cp=0,T5();else{const l=E5();Z.at=l.at,Z.q=l.q,Z.v=l.v,Wa={at:l.at,q:l.q},te.reset()}}const t=Math.min(1,Va),e=Pe(Wa.at,Z.at),n=Math.hypot(...e)<120,s=n?ce(Wa.at,e[0]*t,e[1]*t,e[2]*t):Z.at,a=n?rc(Wa.q,Z.q,t):Z.q;if(Et==="watch"&&ke){ke.t+=i;const r=Cn(ke.f,ke.t),o=Math.min(ke.t,lo(ke.f)-.1),l=Pe(Cn(ke.f,o).at,Cn(ke.f,o+.1).at);$u=[l[0]*10,l[1]*10,l[2]*10];const c=ke.cam.see(Math.min(ke.t,lo(ke.f)),i);Ke=te.away?gr.see(r.at,r.q,Math.hypot(...$u),i,1,te.turned(i)):c,ke.t>lo(ke.f)+1.5&&(ke.t=0),Ch(i,r.at),Rh(Ge,r.at,r.q),Ge.visible=!0,Ns.visible=!1}else if(Et==="cover"){yl+=i*.05;const r=700;Ke={at:{...ce(Z.at,Math.sin(yl)*r,0,Math.cos(yl)*r),alt:Math.max(Z.at.alt+160,ot.ground(Z.at.lon,Z.at.lat)+260)},q:On(-yl*180/Math.PI,-14),fov:60},Ch(i,Z.at),Ge.visible=!1}else{if(as?Ke=as:Et!=="down"&&((Fe.head[0]||Fe.head[1])&&te.look(Fe.head[0]*i*2.2,Fe.head[1]*i*2.2),Ke=te.see(s,a,Z.v,i,(c,h)=>Math.max(0,ot.ground(c,h))),Et==="fly"&&Vn.follow({at:s,q:a},i)),Ge.lights(ot.heavens.look.lamps,Pn),ot.heavens.struck){const c=ot.heavens.struck;ot.heavens.struck=null;const h=Math.sin(c.az)*kn(Z.q)[0]-Math.cos(c.az)*kn(Z.q)[2];rn.sound?.thunder(c.far,h*.8)}Ge.engine(ye&&St.aero.wet>St.aero.dry?Math.max(0,(Z.real?.power??0)-ci)/(1-ci):!ye&&Qa?.boost?1:0,i,Pn);const r=ot.ground(Ke.at.lon,Ke.at.lat);Ke.at.alt<r+2&&(Ke={...Ke,at:{...Ke.at,alt:r+2}}),ao={at:s,q:a};const o=Z.v;Ch(i,ce(Z.at,o[0]*14,0,o[2]*14));const l=as?Ge.userData.at:{at:s,q:a};if(Rh(Ge,l.at,l.q),Ge.visible=Et!=="down"&&(!!as||!te.inside),de){const c=Cn(de.k.post.flight,de.a.ticks/Ve);if(Rh(Ns,c.at,c.q),Ns.visible=de.a.ticks/Ve<de.k.course.par,de.k.ribbon){const h=de.k.course;let u=0;for(;u<h.along.length-1&&h.along[u]<de.a.along;)u++;de.k.ribbon.mat.uniforms.uDone.value=u/de.k.post.flight.hz,de.k.ribbon.mat.uniforms.uGlow.value=.8}}}Et==="fly"&&ot.ready(Z.at),Sp(i,Et==="watch"&&ke?Cn(ke.f,ke.t).at:s),F5(),O5(i),ec||ot.show(Un,i,[Ge]),z5(i)}function Ch(i,t){Un.quaternion.set(...Ke.q),Math.abs(Un.fov-Ke.fov)>.01&&(Un.fov=Ke.fov*(Un.aspect<.8?1.12:1),Un.updateProjectionMatrix()),Un.updateMatrixWorld(),ot.draw(Ke.at,Pn,i,t),tc.multiplyMatrices(Un.projectionMatrix,Un.matrixWorldInverse);const e=2*Math.tan(Un.fov*Math.PI/360)/_i.domElement.height,n=!de&&!Ja&&Et==="fly"?[...hn.values()].find(r=>r.post.limits&&Math.hypot(...Pe(Z.at,r.post.at))<2500):null,s=Ja??de?.k.course??n?.course??null,a=Ja&&as?Ge.userData.at.at:Z.at;m1.update(ot.eye,Et==="watch"?ke?.k?.course??null:s,Ja?null:de?.a??null,a,(r,o)=>ot.ground(r,o),Pn,i,e),g1.update(Et==="fly"?de:null,Z,ot.ground(Z.at.lon,Z.at.lat),tc,ot.eye,Pn,i),N0.update(le,ot.eye,Pn),Vn.update(ot.eye,e),F0.update(Fs,ot.eye,(Math.min(1,Va)-1)/Ve,Z.v,C5()),Li?.update(ot.eye,e);for(const r of hn.values())r.ribbon?.update(ot.eye,e)}let Jr=null,Pp=0;function O5(i){const t=$("#sight"),e=Et==="fly"&&te.cam==="nose"&&te.inside&&Xe("guns");if(t.hidden=!e,!e){Jr=null;return}(!Jr||(Pp-=i)<=0)&&(Pp=.05,Jr=rM(bi.gun,Z.at,Z.q,Z.v,s=>s.alt<ot.ground(s.lon,s.lat)||ot.meets(s)!==null,ps(Z.at.alt).rho/1.225));const n=Pe(Ke.at,Jr.at);if(xn.set(n[0],n[1],n[2],1).applyMatrix4(tc),xn.w<=0){t.hidden=!0;return}t.classList.toggle("on",Jr.hit),t.style.transform=`translate(${(xn.x/xn.w+1)/2*innerWidth}px,${(1-xn.y/xn.w)/2*innerHeight}px)`}let kp=0,Ph=0;function z5(i){Pn>O0&&$("#say").classList.remove("on");{const e=$("#ahead"),n=te.away&&(Et==="fly"||Et==="watch");e.hidden===n&&(e.hidden=!n),n&&e.style.setProperty("--a",`${(-te.swing.yaw*180/Math.PI).toFixed(1)}deg`)}if(ar&&Et!=="watch"&&(Kl.read(Z,i),ec||Kl.draw()),Ph+=i,(kp-=i)>0)return;kp=.1,Et==="fly"&&x5(Math.min(.5,Ph)),Ph=0,y5(),$("#speed").textContent=String(Math.round(cM(Io(Z)))),$("#height").textContent=(Math.round(Z.at.alt*$a/10)*10).toLocaleString(),$("#course").textContent=String(Math.round(xa(Z.q))%360).padStart(3,"0"),Fe.show();const t=Z.real;if(t&&($("#power").textContent=String(Math.round(Fe.lever*100)),$("#gee").textContent=t.g.toFixed(1),Pn-Xu>5&&(ra=t.g,Xu=Pn),$("#most").textContent=ra>2&&ra>t.g+.2?` max ${ra.toFixed(1)}`:"",$("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),$("#lever").classList.toggle("burn",St.aero.wet>St.aero.dry&&Fe.lever>ci)),$("#stall").hidden=!(t&&Et==="fly"&&(t.stalled>.35||t.aoa>St.aero.stall*.88)),$("#run").hidden=!de&&!le,le&&!de&&($("#runname").textContent=`Wave ${le.wave} · ${le.score.toLocaleString()}`,$("#bar i").style.width=`${ql(le)/le.saucers.length*100}%`,$("#run").classList.remove("off"),$("#runline").textContent=`${ql(le)} saucers · ${pa-W0} buildings lost`),de){const{a:e,k:n}=de;$("#runname").textContent=n.post.name,$("#bar i").style.width=`${e.share*100}%`,$("#run").classList.toggle("off",!e.on),$("#runline").textContent=e.on?`${mr(e.ticks/Ve)} of ${mr(n.course.par)} · ${an(e.off)} off`:`Off the ribbon by ${an(e.off)}`}}ot.recall=async i=>{if(!ia)return;const t=await zi.scars(i).catch(()=>null);t&&ot.scars.merge(i,t)};async function Z0(){if(ia){ot.settle();for(const i of[...ot.changed]){ot.changed.delete(i);const t=ot.scars.tiles.get(i);t&&await zi.keepScars(i,t).catch(()=>{})}}}setInterval(()=>{Z0(),C0()},8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&(Z0(),C0())});ot.warm(_i,Un,[F0.mesh.clone(),...N0.warm()]);$("#credit").textContent=`${t1} · ${f1} · ${Nm} · ${U3} · ${N3} · ${s3} · ${f3} · ${iS} · ${zm}`;async function B5(){const i=/[#&]r=([\w-]+)/.exec(location.hash);if(i)try{Ii=xr(_b(i[1]),!1),Ii||($("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{$("#wait").textContent="That link is damaged."}Ii&&zi.keepPost(Ii.post.id,Ii.bytes).catch(()=>{}),await Promise.all([g5(),zi.posts().then(n=>n.forEach(s=>xr(s,!0))).catch(()=>{}),zi.best().then(n=>{vr=n}).catch(()=>{})]),y1();const t=[...hn.values()].filter(n=>n.mine);t.some(n=>n.post.flight)&&Le("kept"),t.some(n=>!n.post.flight)&&Le("left"),di?.reload(),I1();const e=Rr.get("at")?.split(",").map(Number);e&&e.length>=2&&e.every(Number.isFinite)&&(e.length===2?Cr({label:`${e[0]}, ${e[1]}`,lat:e[0],lon:e[1],wide:0}):(ma({lat:e[0],lon:e[1],alt:e[2]??300},On(e[3]??0)),Bs()))}$("#world").onclick=()=>{xo=!1,Oo()};M1();Z=yr(Z.at,Z.q);vc();$("#setup").innerHTML=yc();wc($("#setup"));Mc(mc());I1();B5();requestAnimationFrame(i=>{ro=i,N1(i)});Rr.get("test")&&Object.assign(window,{__acsy:{sky:da,get plane(){return Z},get mode(){return Et},get fps(){return ju},earth:ot,known:hn,renderer:_i,hands:Fe,rec:ie,trail:Vn,place:(i,t,e,n,s=0)=>(ma({lat:i,lon:t,alt:e},On(n,s)),Bs()),pause:i=>{U1=i},blind:i=>{ec=i},advance:F1,setMode:i=>{Et=i},setAuto:i=>{Ql=i},change:so,get craft(){return St},get real(){return ye},jet:Ge,chase:gr,eyes:te,gauges:Kl,speaker:rn,Sound:sa,earn:Le,goTo:Cr,acts:k1,closePanel:Vi,watch:$0,toPost:Y0,setView:i=>{as=i,i&&(Ge.userData.at={at:Z.at,q:Z.q})},heading:On,kAt:Tr,offset:Pe,moved:ce,noseOf:Oe,compass:xa,pack:k0,known_:xr,get globe(){return di},see:Oo,run:()=>de,raid:()=>le,invade:q0,arm:()=>{cb(),vc()},shots:Fs,trigger:bi,write:No,lift:xc,wind:G0,get winding(){return Zn},aloft:j0,stay:K0,get ink(){return Bi},placeOf:Eo,saveScars:Z0,fall:async i=>{for(let t=0;t<i;t++)ot.tick(),await ot.wreck.caught()},stats:()=>({broken:Zl,felled:pa,...ot.wreck.counts,ms:ot.wreck.ms,buildings:ot.cities.buildings,streets:{...ot.streets.count_,ms:ot.streets.ms.map(Math.round)},cityMB:ot.cities.bytes/1e6,triangles:_i.info.render.triangles,calls:_i.info.render.calls,ground:ot.ground_.drawn,marks:ot.marks.count})}});
