(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mu="180",hg=0,pf=1,ug=2,Bp=1,fg=2,Vi=3,br=0,un=1,Nn=2,yr=0,Vs=1,mf=2,gf=3,xf=4,dg=5,Wr=100,pg=101,mg=102,gg=103,xg=104,vg=200,yg=201,_g=202,Mg=203,Jc=204,Qc=205,bg=206,Sg=207,wg=208,Eg=209,Tg=210,Ag=211,Rg=212,Cg=213,Pg=214,th=0,eh=1,nh=2,Qr=3,ih=4,rh=5,sh=6,oh=7,Hp=0,Ig=1,Lg=2,_r=0,Dg=1,Ug=2,zg=3,Ng=4,Fg=5,Og=6,Bg=7,Gp=300,Zs=301,Js=302,ah=303,lh=304,Il=306,ch=1e3,pr=1001,hh=1002,wn=1003,Hg=1004,xa=1005,mi=1006,ec=1007,mr=1008,Yi=1009,kp=1010,Vp=1011,$o=1012,gu=1013,ts=1014,gi=1015,sa=1016,xu=1017,vu=1018,Yo=1020,Wp=35902,qp=35899,Xp=1021,$p=1022,Bn=1023,jo=1026,Ko=1027,Yp=1028,yu=1029,jp=1030,_u=1031,Mu=1033,Ja=33776,Qa=33777,tl=33778,el=33779,uh=35840,fh=35841,dh=35842,ph=35843,mh=36196,gh=37492,xh=37496,vh=37808,yh=37809,_h=37810,Mh=37811,bh=37812,Sh=37813,wh=37814,Eh=37815,Th=37816,Ah=37817,Rh=37818,Ch=37819,Ph=37820,Ih=37821,Lh=36492,Dh=36494,Uh=36495,zh=36283,Nh=36284,Fh=36285,Oh=36286,Gg=3200,kg=3201,Vg=0,Wg=1,dr="",hn="srgb",es="srgb-linear",al="linear",ue="srgb",ps=7680,vf=519,qg=512,Xg=513,$g=514,Kp=515,Yg=516,jg=517,Kg=518,Zg=519,yf=35044,_f=35048,Tn="300 es",xi=2e3,ll=2001;class ao{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nc=Math.PI/180,Bh=180/Math.PI;function oa(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[e&255]+Ye[e>>8&255]+Ye[e>>16&255]+Ye[e>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[n&63|128]+Ye[n>>8&255]+"-"+Ye[n>>16&255]+Ye[n>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function ne(e,t,n){return Math.max(t,Math.min(n,e))}function Jg(e,t){return(e%t+t)%t}function ic(e,t,n){return(1-n)*e+n*t}function yo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ln(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}class ie{constructor(t=0,n=0){ie.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lo{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=p,t[n+2]=g,t[n+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a;const d=c*f+l*p+h*g+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const M=Math.sqrt(y),E=Math.atan2(M,d*_);m=Math.sin(m*E)/M,a=Math.sin(a*E)/M}const v=a*_;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[n]=a*g+h*u+c*p-l*f,t[n+1]=c*g+h*f+l*u-a*p,t[n+2]=l*g+h*p+a*f-c*u,t[n+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,f=Math.sin(n*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(t=0,n=0,i=0){nt.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Mf.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rc=new nt,Mf=new lo;class Jt{constructor(t,n,i,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],_=s[1],y=s[4],v=s[7],M=s[2],E=s[5],w=s[8];return r[0]=o*x+a*_+c*M,r[3]=o*m+a*y+c*E,r[6]=o*d+a*v+c*w,r[1]=l*x+h*_+u*M,r[4]=l*m+h*y+u*E,r[7]=l*d+h*v+u*w,r[2]=f*x+p*_+g*M,r[5]=f*m+p*y+g*E,r[8]=f*d+p*v+g*w,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=n*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*n-s*c)*x,t[5]=(s*r-a*n)*x,t[6]=p*x,t[7]=(i*c-l*n)*x,t[8]=(o*n-i*r)*x,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(sc.makeScale(t,n)),this}rotate(t){return this.premultiply(sc.makeRotation(-t)),this}translate(t,n){return this.premultiply(sc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sc=new Jt;function Zp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function cl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Qg(){const e=cl("canvas");return e.style.display="block",e}const bf={};function Zo(e){e in bf||(bf[e]=!0,console.warn(e))}function tx(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const Sf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ex(){const e={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dr?al:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[es]:{primaries:t,whitePoint:i,transfer:al,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),e}const ae=ex();function qi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ws(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let ms;class nx{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=cl("canvas")),ms.width=t.width,ms.height=t.height;const s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=cl("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qi(n[i]/255)*255):n[i]=qi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ix=0;class bu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=oa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function oc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?nx.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rx=0;const ac=new nt;class Ze extends ao{constructor(t=Ze.DEFAULT_IMAGE,n=Ze.DEFAULT_MAPPING,i=pr,s=pr,r=mi,o=mr,a=Bn,c=Yi,l=Ze.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=oa(),this.name="",this.source=new bu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ch:t.x=t.x-Math.floor(t.x);break;case pr:t.x=t.x<0?0:1;break;case hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ch:t.y=t.y-Math.floor(t.y);break;case pr:t.y=t.y<0?0:1;break;case hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Gp;Ze.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,n=0,i=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(l+1)/2,v=(p+1)/2,M=(d+1)/2,E=(h+f)/4,w=(u+x)/4,T=(g+m)/4;return y>v&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=w/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=w/r,s=T/r),this.set(i,s,r,n),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this.w=ne(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this.w=ne(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sx extends ao{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ye(0,0,t,n),this.scissorTest=!1,this.viewport=new ye(0,0,t,n);const s={width:t,height:n,depth:i.depth},r=new Ze(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},t.textures[n].image);this.textures[n].source=new bu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends sx{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class Jp extends Ze{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ox extends Ze{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class aa{constructor(t=new nt(1/0,1/0,1/0),n=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Wn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Wn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Wn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_o),ya.subVectors(this.max,_o),gs.subVectors(t.a,_o),xs.subVectors(t.b,_o),vs.subVectors(t.c,_o),tr.subVectors(xs,gs),er.subVectors(vs,xs),Dr.subVectors(gs,vs);let n=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Dr.z,Dr.y,tr.z,0,-tr.x,er.z,0,-er.x,Dr.z,0,-Dr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Dr.y,Dr.x,0];return!lc(n,gs,xs,vs,ya)||(n=[1,0,0,0,1,0,0,0,1],!lc(n,gs,xs,vs,ya))?!1:(_a.crossVectors(tr,er),n=[_a.x,_a.y,_a.z],lc(n,gs,xs,vs,ya))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ui=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Wn=new nt,va=new aa,gs=new nt,xs=new nt,vs=new nt,tr=new nt,er=new nt,Dr=new nt,_o=new nt,ya=new nt,_a=new nt,Ur=new nt;function lc(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Ur.fromArray(e,r);const a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),c=t.dot(Ur),l=n.dot(Ur),h=i.dot(Ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ax=new aa,Mo=new nt,cc=new nt;class la{constructor(t=new nt,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):ax.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);const n=Mo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Mo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(cc)),this.expandByPoint(Mo.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const zi=new nt,hc=new nt,Ma=new nt,nr=new nt,uc=new nt,ba=new nt,fc=new nt;class lx{constructor(t=new nt,n=new nt(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=zi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,n),zi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){hc.copy(t).add(n).multiplyScalar(.5),Ma.copy(n).sub(t).normalize(),nr.copy(this.origin).sub(hc);const r=t.distanceTo(n)*.5,o=-this.direction.dot(Ma),a=nr.dot(this.direction),c=-nr.dot(Ma),l=nr.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(Ma,f),p}intersectSphere(t,n){zi.subVectors(t.center,this.origin);const i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,n,i,s,r){uc.subVectors(n,t),ba.subVectors(i,t),fc.crossVectors(uc,ba);let o=this.direction.dot(fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);const c=a*this.direction.dot(ba.crossVectors(nr,ba));if(c<0)return null;const l=a*this.direction.dot(uc.cross(nr));if(l<0||c+l>o)return null;const h=-a*nr.dot(fc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,n,i,s,r,o,a,c,l,h,u,f,p,g,x,m){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,f,p,g,x,m)}set(t,n,i,s,r,o,a,c,l,h,u,f,p,g,x,m){const d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,p=o*u,g=a*h,x=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=p+g*l,n[5]=f-x*l,n[9]=-a*c,n[2]=x-f*l,n[6]=g+p*l,n[10]=o*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,g=l*h,x=l*u;n[0]=f+x*a,n[4]=g*a-p,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=p*a-g,n[6]=x+f*a,n[10]=o*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,g=l*h,x=l*u;n[0]=f-x*a,n[4]=-o*u,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*h,n[9]=x-f*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){const f=o*h,p=o*u,g=a*h,x=a*u;n[0]=c*h,n[4]=g*l-p,n[8]=f*l+x,n[1]=c*u,n[5]=x*l+f,n[9]=p*l-g,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){const f=o*c,p=o*l,g=a*c,x=a*l;n[0]=c*h,n[4]=x-f*u,n[8]=g*u+p,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=p*u+g,n[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,p=o*l,g=a*c,x=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=f*u+x,n[5]=o*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=a*h,n[10]=x*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cx,t,hx)}lookAt(t,n,i){const s=this.elements;return mn.subVectors(t,n),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),ir.crossVectors(i,mn),ir.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),ir.crossVectors(i,mn)),ir.normalize(),Sa.crossVectors(mn,ir),s[0]=ir.x,s[4]=Sa.x,s[8]=mn.x,s[1]=ir.y,s[5]=Sa.y,s[9]=mn.y,s[2]=ir.z,s[6]=Sa.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],y=i[7],v=i[11],M=i[15],E=s[0],w=s[4],T=s[8],b=s[12],S=s[1],A=s[5],C=s[9],R=s[13],I=s[2],B=s[6],O=s[10],H=s[14],U=s[3],N=s[7],D=s[11],k=s[15];return r[0]=o*E+a*S+c*I+l*U,r[4]=o*w+a*A+c*B+l*N,r[8]=o*T+a*C+c*O+l*D,r[12]=o*b+a*R+c*H+l*k,r[1]=h*E+u*S+f*I+p*U,r[5]=h*w+u*A+f*B+p*N,r[9]=h*T+u*C+f*O+p*D,r[13]=h*b+u*R+f*H+p*k,r[2]=g*E+x*S+m*I+d*U,r[6]=g*w+x*A+m*B+d*N,r[10]=g*T+x*C+m*O+d*D,r[14]=g*b+x*R+m*H+d*k,r[3]=_*E+y*S+v*I+M*U,r[7]=_*w+y*A+v*B+M*N,r[11]=_*T+y*C+v*O+M*D,r[15]=_*b+y*R+v*H+M*k,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*p-i*c*p)+x*(+n*c*p-n*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+n*l*u-n*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+d*(-s*a*h-n*c*u+n*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],_=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,y=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,M=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,E=n*_+i*y+s*v+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=_*w,t[1]=(x*f*r-u*m*r-x*s*p+i*m*p+u*s*d-i*f*d)*w,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*d+i*c*d)*w,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*p-i*c*p)*w,t[4]=y*w,t[5]=(h*m*r-g*f*r+g*s*p-n*m*p-h*s*d+n*f*d)*w,t[6]=(g*c*r-o*m*r-g*s*l+n*m*l+o*s*d-n*c*d)*w,t[7]=(o*f*r-h*c*r+h*s*l-n*f*l-o*s*p+n*c*p)*w,t[8]=v*w,t[9]=(g*u*r-h*x*r-g*i*p+n*x*p+h*i*d-n*u*d)*w,t[10]=(o*x*r-g*a*r+g*i*l-n*x*l-o*i*d+n*a*d)*w,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*p-n*a*p)*w,t[12]=M*w,t[13]=(h*x*s-g*u*s+g*i*f-n*x*f-h*i*m+n*u*m)*w,t[14]=(g*a*s-o*x*s-g*i*c+n*x*c+o*i*m-n*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*f+n*a*f)*w,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,_=c*l,y=c*h,v=c*u,M=i.x,E=i.y,w=i.z;return s[0]=(1-(x+d))*M,s[1]=(p+v)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+d))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+y)*w,s[9]=(m-_)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=ys.set(s[0],s[1],s[2]).length();const o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);const l=1/r,h=1/o,u=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,n.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=xi,c=!1){const l=this.elements,h=2*r/(n-t),u=2*r/(i-s),f=(n+t)/(n-t),p=(i+s)/(i-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===xi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ll)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=xi,c=!1){const l=this.elements,h=2/(n-t),u=2/(i-s),f=-(n+t)/(n-t),p=-(i+s)/(i-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===xi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ll)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const ys=new nt,qn=new Ae,cx=new nt(0,0,0),hx=new nt(1,1,1),ir=new nt,Sa=new nt,mn=new nt,Ef=new Ae,Tf=new lo;class ji{constructor(t=0,n=0,i=0,s=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ef,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";class Qp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ux=0;const Af=new nt,_s=new lo,Ni=new Ae,wa=new nt,bo=new nt,fx=new nt,dx=new lo,Rf=new nt(1,0,0),Cf=new nt(0,1,0),Pf=new nt(0,0,1),If={type:"added"},px={type:"removed"},Ms={type:"childadded",child:null},dc={type:"childremoved",child:null};class En extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const t=new nt,n=new ji,i=new lo,s=new nt(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Jt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return _s.setFromAxisAngle(t,n),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,n){return _s.setFromAxisAngle(t,n),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Rf,t)}rotateY(t){return this.rotateOnAxis(Cf,t)}rotateZ(t){return this.rotateOnAxis(Pf,t)}translateOnAxis(t,n){return Af.copy(t).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Rf,t)}translateY(t){return this.translateOnAxis(Cf,t)}translateZ(t){return this.translateOnAxis(Pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?wa.copy(t):wa.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(bo,wa,this.up):Ni.lookAt(wa,bo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(Ni),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(If),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(px),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(If),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}En.DEFAULT_UP=new nt(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new nt,Fi=new nt,pc=new nt,Oi=new nt,bs=new nt,Ss=new nt,Lf=new nt,mc=new nt,gc=new nt,xc=new nt,vc=new ye,yc=new ye,_c=new ye;class Zn{constructor(t=new nt,n=new nt,i=new nt){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Xn.subVectors(t,n),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Xn.subVectors(s,n),Fi.subVectors(i,n),pc.subVectors(t,n);const o=Xn.dot(Xn),a=Xn.dot(Fi),c=Xn.dot(pc),l=Fi.dot(Fi),h=Fi.dot(pc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(t,n,i,s,r,o){return vc.setScalar(0),yc.setScalar(0),_c.setScalar(0),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(t,n,i,s){return Xn.subVectors(i,n),Fi.subVectors(t,n),Xn.cross(Fi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),Xn.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Zn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return Zn.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;bs.subVectors(s,i),Ss.subVectors(r,i),mc.subVectors(t,i);const c=bs.dot(mc),l=Ss.dot(mc);if(c<=0&&l<=0)return n.copy(i);gc.subVectors(t,s);const h=bs.dot(gc),u=Ss.dot(gc);if(h>=0&&u<=h)return n.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(bs,o);xc.subVectors(t,r);const p=bs.dot(xc),g=Ss.dot(xc);if(g>=0&&p<=g)return n.copy(r);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(Ss,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Lf.subVectors(r,s),a=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector(Lf,a);const d=1/(m+x+f);return o=x*d,a=f*d,n.copy(i).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Mc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class ce{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ae.workingColorSpace){return this.r=t,this.g=n,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ae.workingColorSpace){if(t=Jg(t,1),n=ne(n,0,1),i=ne(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Mc(o,r,t+1/3),this.g=Mc(o,r,t),this.b=Mc(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,n=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=hn){const i=t0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ae.workingToColorSpace(je.copy(this),t),Math.round(ne(je.r*255,0,255))*65536+Math.round(ne(je.g*255,0,255))*256+Math.round(ne(je.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ae.workingColorSpace){ae.workingToColorSpace(je.copy(this),n);const i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=ae.workingColorSpace){return ae.workingToColorSpace(je.copy(this),n),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=hn){ae.workingToColorSpace(je.copy(this),t);const n=je.r,i=je.g,s=je.b;return t!==hn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+n,rr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(rr),t.getHSL(Ea);const i=ic(rr.h,Ea.h,n),s=ic(rr.s,Ea.s,n),r=ic(rr.l,Ea.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new ce;ce.NAMES=t0;let mx=0;class Ll extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=Vs,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Qc,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==Qc&&(i.blendDst=this.blendDst),this.blendEquation!==Wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Su extends Ll{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new nt,Ta=new ie;let gx=0;class we{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=yf,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ta.fromBufferAttribute(this,n),Ta.applyMatrix3(t),this.setXY(n,Ta.x,Ta.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.applyMatrix3(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.applyMatrix4(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.applyNormalMatrix(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.transformDirection(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=yo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ln(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=yo(n,this.array)),n}setX(t,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=yo(n,this.array)),n}setY(t,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=yo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=yo(n,this.array)),n}setW(t,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),s=ln(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),s=ln(s,this.array),r=ln(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yf&&(t.usage=this.usage),t}}class e0 extends we{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class n0 extends we{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class ve extends we{constructor(t,n,i){super(new Float32Array(t),n,i)}}let xx=0;const In=new Ae,bc=new En,ws=new nt,gn=new aa,So=new aa,Ie=new nt;class We extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?n0:e0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,n,i){return In.makeTranslation(t,n,i),this.applyMatrix4(In),this}scale(t,n,i){return In.makeScale(t,n,i),this.applyMatrix4(In),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{const i=Math.min(t.length,n.count);for(let s=0;s<i;s++){const r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new la);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(gn.min,So.min),gn.expandByPoint(Ie),Ie.addVectors(gn.max,So.max),gn.expandByPoint(Ie)):(gn.expandByPoint(So.min),gn.expandByPoint(So.max))}gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ie));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ie.fromBufferAttribute(a,l),c&&(ws.fromBufferAttribute(t,l),Ie.add(ws)),s=Math.max(s,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new nt,c[T]=new nt;const l=new nt,h=new nt,u=new nt,f=new ie,p=new ie,g=new ie,x=new nt,m=new nt;function d(T,b,S){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(x),a[b].add(x),a[S].add(x),c[T].add(m),c[b].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,b=_.length;T<b;++T){const S=_[T],A=S.start,C=S.count;for(let R=A,I=A+C;R<I;R+=3)d(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const y=new nt,v=new nt,M=new nt,E=new nt;function w(T){M.fromBufferAttribute(s,T),E.copy(M);const b=a[T];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(E,b);const A=v.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,b=_.length;T<b;++T){const S=_[T],A=S.start,C=S.count;for(let R=A,I=A+C;R<I;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new we(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new nt,r=new nt,o=new nt,a=new nt,c=new nt,l=new nt,h=new nt,u=new nt;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ie.fromBufferAttribute(t,n),Ie.normalize(),t.setXYZ(n,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new we(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new We,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);n.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,i);c.push(p)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(n))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Df=new Ae,zr=new lx,Aa=new la,Uf=new nt,Ra=new nt,Ca=new nt,Pa=new nt,Sc=new nt,Ia=new nt,zf=new nt,La=new nt;class Re extends En{constructor(t=new We,n=new Su){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Sc.fromBufferAttribute(u,t),o?Ia.addScaledVector(Sc,h):Ia.addScaledVector(Sc.sub(n),h))}n.add(Ia)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(r),zr.copy(t.ray).recast(t.near),!(Aa.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Aa,Uf)===null||zr.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Df.copy(r).invert(),zr.copy(t.ray).applyMatrix4(Df),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,zr)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){const E=a.getX(v),w=a.getX(v+1),T=a.getX(v+2);s=Da(this,d,t,i,l,h,u,E,w,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Da(this,o,t,i,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,M=y;v<M;v+=3){const E=v,w=v+1,T=v+2;s=Da(this,d,t,i,l,h,u,E,w,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=m,y=m+1,v=m+2;s=Da(this,o,t,i,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function vx(e,t,n,i,s,r,o,a){let c;if(t.side===un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===br,a),c===null)return null;La.copy(a),La.applyMatrix4(e.matrixWorld);const l=n.ray.origin.distanceTo(La);return l<n.near||l>n.far?null:{distance:l,point:La.clone(),object:e}}function Da(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,Ra),e.getVertexPosition(c,Ca),e.getVertexPosition(l,Pa);const h=vx(e,t,n,i,Ra,Ca,Pa,zf);if(h){const u=new nt;Zn.getBarycoord(zf,Ra,Ca,Pa,u),s&&(h.uv=Zn.getInterpolatedAttribute(s,a,c,l,u,new ie)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,a,c,l,u,new ie)),o&&(h.normal=Zn.getInterpolatedAttribute(o,a,c,l,u,new nt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new nt,materialIndex:0};Zn.getNormal(Ra,Ca,Pa,f.normal),h.face=f,h.barycoord=u}return h}class hs extends We{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(x,m,d,_,y,v,M,E,w,T,b){const S=v/w,A=M/T,C=v/2,R=M/2,I=E/2,B=w+1,O=T+1;let H=0,U=0;const N=new nt;for(let D=0;D<O;D++){const k=D*A-R;for(let $=0;$<B;$++){const q=$*S-C;N[x]=q*_,N[m]=k*y,N[d]=I,l.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[d]=E>0?1:-1,h.push(N.x,N.y,N.z),u.push($/w),u.push(1-D/T),H+=1}}for(let D=0;D<T;D++)for(let k=0;k<w;k++){const $=f+k+B*D,q=f+k+B*(D+1),J=f+(k+1)+B*(D+1),tt=f+(k+1)+B*D;c.push($,q,tt),c.push(q,J,tt),U+=6}a.addGroup(p,U,b),p+=U,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qs(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function nn(e){const t={};for(let n=0;n<e.length;n++){const i=Qs(e[n]);for(const s in i)t[s]=i[s]}return t}function yx(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function i0(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const _x={clone:Qs,merge:nn};var Mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends Ll{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mx,this.fragmentShader=bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class r0 extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new nt,Nf=new ie,Ff=new ie;class Un extends r0{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Bh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bh*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,n){return this.getViewBounds(t,Nf,Ff),n.subVectors(Ff,Nf)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(nc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Es=-90,Ts=1;class Sx extends En{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(Es,Ts,t,n);s.layers=this.layers,this.add(s);const r=new Un(Es,Ts,t,n);r.layers=this.layers,this.add(r);const o=new Un(Es,Ts,t,n);o.layers=this.layers,this.add(o);const a=new Un(Es,Ts,t,n);a.layers=this.layers,this.add(a);const c=new Un(Es,Ts,t,n);c.layers=this.layers,this.add(c);const l=new Un(Es,Ts,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(const l of n)this.remove(l);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class s0 extends Ze{constructor(t=[],n=Zs,i,s,r,o,a,c,l,h){super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wx extends ns{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new s0(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Ki({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:yr});r.uniforms.tEquirect.value=n;const o=new Re(s,r),a=n.minFilter;return n.minFilter===mr&&(n.minFilter=mi),new Sx(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}class Jn extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ex={type:"move"};class wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=n.getJointPose(x,i),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class Tx extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class o0 extends Ze{constructor(t=null,n=1,i=1,s,r,o,a,c,l=wn,h=wn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hh extends we{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ec=new nt,Ax=new nt,Rx=new Jt;class Br{constructor(t=new nt(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=Ec.subVectors(i,n).cross(Ax.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Ec),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Rx.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nr=new la,Cx=new ie(.5,.5),Ua=new nt;class a0{constructor(t=new Br,n=new Br,i=new Br,s=new Br,r=new Br,o=new Br){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=xi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],_=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-o,p-h,d-g,M-_).normalize(),s[1].setComponents(l+o,p+h,d+g,M+_).normalize(),s[2].setComponents(l+a,p+u,d+x,M+y).normalize(),s[3].setComponents(l-a,p-u,d-x,M-y).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,d-m,M-v).normalize();else if(s[4].setComponents(l-c,p-f,d-m,M-v).normalize(),n===xi)s[5].setComponents(l+c,p+f,d+m,M+v).normalize();else if(n===ll)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);const n=Cx.distanceTo(t.center);return Nr.radius=.7071067811865476+n,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class l0 extends Ze{constructor(t,n,i=ts,s,r,o,a=wn,c=wn,l,h=jo,u=1){if(h!==jo&&h!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class c0 extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class wu extends We{constructor(t=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=ne(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/n,u=new nt,f=new ie,p=new nt,g=new nt,x=new nt;let m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=n;_++){const y=i+_*h*s,v=Math.sin(y),M=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*M,o.push(u.x,u.y,u.z),f.x=_/n,f.y=E/(t.length-1),a.push(f.x,f.y);const w=c[3*E+0]*v,T=c[3*E+1],b=c[3*E+0]*M;l.push(w,T,b)}}for(let _=0;_<n;_++)for(let y=0;y<t.length-1;y++){const v=y+_*t.length,M=v,E=v+t.length,w=v+t.length+1,T=v+1;r.push(M,E,T),r.push(w,T,E)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wu(t.points,t.segments,t.phiStart,t.phiLength)}}class ca extends We{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=n/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const _=d*f-o;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const y=_+l*d,v=_+l*(d+1),M=_+1+l*(d+1),E=_+1+l*d;p.push(y,v,E),p.push(v,M,E)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.width,t.height,t.widthSegments,t.heightSegments)}}class ni extends Ki{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Px extends Ll{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ix extends Ll{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Lx extends r0{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class h0 extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Dx extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Of(e,t,n,i){const s=Ux(i);switch(n){case Xp:return e*t;case Yp:return e*t/s.components*s.byteLength;case yu:return e*t/s.components*s.byteLength;case jp:return e*t*2/s.components*s.byteLength;case _u:return e*t*2/s.components*s.byteLength;case $p:return e*t*3/s.components*s.byteLength;case Bn:return e*t*4/s.components*s.byteLength;case Mu:return e*t*4/s.components*s.byteLength;case Ja:case Qa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fh:case ph:return Math.max(e,16)*Math.max(t,8)/4;case uh:case dh:return Math.max(e,8)*Math.max(t,8)/2;case mh:case gh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _h:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Th:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Lh:case Dh:case Uh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case zh:case Nh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fh:case Oh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ux(e){switch(e){case Yi:case kp:return{byteLength:1,components:1};case $o:case Vp:case sa:return{byteLength:2,components:1};case xu:case vu:return{byteLength:2,components:4};case ts:case gu:case gi:return{byteLength:4,components:1};case Wp:case qp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function u0(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function zx(e){const t=new WeakMap;function n(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=e.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(e.bindBuffer(l,a),u.length===0)e.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];e.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fx=`#ifdef USE_ALPHAHASH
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
#endif`,Ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wx=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Kx=`#ifdef USE_BUMPMAP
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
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
#endif`,Uv=`struct PhysicalMaterial {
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
}`,zv=`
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zv=`#ifdef USE_MORPHTARGETS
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
#endif`,Jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_y=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,Sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ny=`uniform sampler2D t2D;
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,ky=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Zy=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,Qy=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,l_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Nx,alphahash_pars_fragment:Fx,alphamap_fragment:Ox,alphamap_pars_fragment:Bx,alphatest_fragment:Hx,alphatest_pars_fragment:Gx,aomap_fragment:kx,aomap_pars_fragment:Vx,batching_pars_vertex:Wx,batching_vertex:qx,begin_vertex:Xx,beginnormal_vertex:$x,bsdfs:Yx,iridescence_fragment:jx,bumpmap_pars_fragment:Kx,clipping_planes_fragment:Zx,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:Qx,clipping_planes_vertex:tv,color_fragment:ev,color_pars_fragment:nv,color_pars_vertex:iv,color_vertex:rv,common:sv,cube_uv_reflection_fragment:ov,defaultnormal_vertex:av,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:hv,emissivemap_pars_fragment:uv,colorspace_fragment:fv,colorspace_pars_fragment:dv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Rv,envmap_vertex:vv,fog_vertex:yv,fog_pars_vertex:_v,fog_fragment:Mv,fog_pars_fragment:bv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:wv,lights_lambert_fragment:Ev,lights_lambert_pars_fragment:Tv,lights_pars_begin:Av,lights_toon_fragment:Cv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Uv,lights_fragment_begin:zv,lights_fragment_maps:Nv,lights_fragment_end:Fv,logdepthbuf_fragment:Ov,logdepthbuf_pars_fragment:Bv,logdepthbuf_pars_vertex:Hv,logdepthbuf_vertex:Gv,map_fragment:kv,map_pars_fragment:Vv,map_particle_fragment:Wv,map_particle_pars_fragment:qv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:$v,morphinstance_vertex:Yv,morphcolor_vertex:jv,morphnormal_vertex:Kv,morphtarget_pars_vertex:Zv,morphtarget_vertex:Jv,normal_fragment_begin:Qv,normal_fragment_maps:ty,normal_pars_fragment:ey,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:oy,clearcoat_pars_fragment:ay,iridescence_pars_fragment:ly,opaque_fragment:cy,packing:hy,premultiplied_alpha_fragment:uy,project_vertex:fy,dithering_fragment:dy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:vy,shadowmap_vertex:yy,shadowmask_pars_fragment:_y,skinbase_vertex:My,skinning_pars_vertex:by,skinning_vertex:Sy,skinnormal_vertex:wy,specularmap_fragment:Ey,specularmap_pars_fragment:Ty,tonemapping_fragment:Ay,tonemapping_pars_fragment:Ry,transmission_fragment:Cy,transmission_pars_fragment:Py,uv_pars_fragment:Iy,uv_pars_vertex:Ly,uv_vertex:Dy,worldpos_vertex:Uy,background_vert:zy,background_frag:Ny,backgroundCube_vert:Fy,backgroundCube_frag:Oy,cube_vert:By,cube_frag:Hy,depth_vert:Gy,depth_frag:ky,distanceRGBA_vert:Vy,distanceRGBA_frag:Wy,equirect_vert:qy,equirect_frag:Xy,linedashed_vert:$y,linedashed_frag:Yy,meshbasic_vert:jy,meshbasic_frag:Ky,meshlambert_vert:Zy,meshlambert_frag:Jy,meshmatcap_vert:Qy,meshmatcap_frag:t_,meshnormal_vert:e_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:r_,meshphysical_vert:s_,meshphysical_frag:o_,meshtoon_vert:a_,meshtoon_frag:l_,points_vert:c_,points_frag:h_,shadow_vert:u_,shadow_frag:f_,sprite_vert:d_,sprite_frag:p_},At={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},hi={basic:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:nn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:nn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ce(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:nn([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:nn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:nn([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:nn([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:nn([At.common,At.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:nn([At.lights,At.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};hi.physical={uniforms:nn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const za={r:0,b:0,g:0},Fr=new ji,m_=new Ae;function g_(e,t,n,i,s,r,o){const a=new ce(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?n:t).get(v)),v}function x(y){let v=!1;const M=g(y);M===null?d(a,c):M&&M.isColor&&(d(M,1),v=!0);const E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,v){const M=g(v);M&&(M.isCubeTexture||M.mapping===Il)?(h===void 0&&(h=new Re(new hs(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Qs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fr.copy(v.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Fr)),h.material.toneMapped=ae.getTransfer(M.colorSpace)!==ue,(u!==M||f!==M.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Re(new ca(2,2),new Ki({name:"BackgroundMaterial",uniforms:Qs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ae.getTransfer(M.colorSpace)!==ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,p=e.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(za,i0(e)),i.buffers.color.setClear(za.r,za.g,za.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:x,addToRenderList:m,dispose:_}}function x_(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(S,A,C,R,I){let B=!1;const O=u(R,C,A);r!==O&&(r=O,l(r.object)),B=p(S,R,C,I),B&&g(S,R,C,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(S,A,C,R),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return e.createVertexArray()}function l(S){return e.bindVertexArray(S)}function h(S){return e.deleteVertexArray(S)}function u(S,A,C){const R=C.wireframe===!0;let I=i[S.id];I===void 0&&(I={},i[S.id]=I);let B=I[A.id];B===void 0&&(B={},I[A.id]=B);let O=B[R];return O===void 0&&(O=f(c()),B[R]=O),O}function f(S){const A=[],C=[],R=[];for(let I=0;I<n;I++)A[I]=0,C[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:S,attributes:{},index:null}}function p(S,A,C,R){const I=r.attributes,B=A.attributes;let O=0;const H=C.getAttributes();for(const U in H)if(H[U].location>=0){const D=I[U];let k=B[U];if(k===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),D===void 0||D.attribute!==k||k&&D.data!==k.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function g(S,A,C,R){const I={},B=A.attributes;let O=0;const H=C.getAttributes();for(const U in H)if(H[U].location>=0){let D=B[U];D===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));const k={};k.attribute=D,D&&D.data&&(k.data=D.data),I[U]=k,O++}r.attributes=I,r.attributesNum=O,r.index=R}function x(){const S=r.newAttributes;for(let A=0,C=S.length;A<C;A++)S[A]=0}function m(S){d(S,0)}function d(S,A){const C=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;C[S]=1,R[S]===0&&(e.enableVertexAttribArray(S),R[S]=1),I[S]!==A&&(e.vertexAttribDivisor(S,A),I[S]=A)}function _(){const S=r.newAttributes,A=r.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==S[C]&&(e.disableVertexAttribArray(C),A[C]=0)}function y(S,A,C,R,I,B,O){O===!0?e.vertexAttribIPointer(S,A,C,I,B):e.vertexAttribPointer(S,A,C,R,I,B)}function v(S,A,C,R){x();const I=R.attributes,B=C.getAttributes(),O=A.defaultAttributeValues;for(const H in B){const U=B[H];if(U.location>=0){let N=I[H];if(N===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(N=S.instanceColor)),N!==void 0){const D=N.normalized,k=N.itemSize,$=t.get(N);if($===void 0)continue;const q=$.buffer,J=$.type,tt=$.bytesPerElement,V=J===e.INT||J===e.UNSIGNED_INT||N.gpuType===gu;if(N.isInterleavedBufferAttribute){const X=N.data,Q=X.stride,et=N.offset;if(X.isInstancedInterleavedBuffer){for(let K=0;K<U.locationSize;K++)d(U.location+K,X.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let K=0;K<U.locationSize;K++)m(U.location+K);e.bindBuffer(e.ARRAY_BUFFER,q);for(let K=0;K<U.locationSize;K++)y(U.location+K,k/U.locationSize,J,D,Q*tt,(et+k/U.locationSize*K)*tt,V)}else{if(N.isInstancedBufferAttribute){for(let X=0;X<U.locationSize;X++)d(U.location+X,N.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let X=0;X<U.locationSize;X++)m(U.location+X);e.bindBuffer(e.ARRAY_BUFFER,q);for(let X=0;X<U.locationSize;X++)y(U.location+X,k/U.locationSize,J,D,k*tt,k/U.locationSize*X*tt,V)}}else if(O!==void 0){const D=O[H];if(D!==void 0)switch(D.length){case 2:e.vertexAttrib2fv(U.location,D);break;case 3:e.vertexAttrib3fv(U.location,D);break;case 4:e.vertexAttrib4fv(U.location,D);break;default:e.vertexAttrib1fv(U.location,D)}}}}_()}function M(){T();for(const S in i){const A=i[S];for(const C in A){const R=A[C];for(const I in R)h(R[I].object),delete R[I];delete A[C]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const C in A){const R=A[C];for(const I in R)h(R[I].object),delete R[I];delete A[C]}delete i[S.id]}function w(S){for(const A in i){const C=i[A];if(C[S.id]===void 0)continue;const R=C[S.id];for(const I in R)h(R[I].object),delete R[I];delete C[S.id]}}function T(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function v_(e,t,n){let i;function s(l){i=l}function r(l,h){e.drawArrays(i,l,h),n.update(h,i,1)}function o(l,h,u){u!==0&&(e.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];n.update(p,i,1)}function c(l,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function y_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Bn&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const T=w===sa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Yi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==gi&&!T)}function c(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function __(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new Br,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=e.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const _=r?0:i,y=_*4;let v=d.clippingState||null;c.value=v,v=h(g,f,y,p);for(let M=0;M!==y;++M)v[M]=n[M];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function M_(e){let t=new WeakMap;function n(o,a){return a===ah?o.mapping=Zs:a===lh&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ah||a===lh)if(t.has(o)){const c=t.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new wx(c.height);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Fs=4,Bf=[.125,.215,.35,.446,.526,.582],qr=20,Tc=new Lx,Hf=new ce;let Ac=null,Rc=0,Cc=0,Pc=!1;const Hr=(1+Math.sqrt(5))/2,As=1/Hr,Gf=[new nt(-Hr,As,0),new nt(Hr,As,0),new nt(-As,0,Hr),new nt(As,0,Hr),new nt(0,Hr,-As),new nt(0,Hr,As),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],b_=new nt;class kf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=b_}=r;Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Rc,Cc),this._renderer.xr.enabled=Pc,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Zs||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:sa,format:Bn,colorSpace:es,depthBuffer:!1},s=Vf(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vf(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S_(r)),this._blurMaterial=w_(r,t,n)}return s}_compileMaterial(t){const n=new Re(this._lodPlanes[0],t);this._renderer.compile(n,Tc)}_sceneToCubeUV(t,n,i,s,r){const c=new Un(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Hf),u.toneMapping=_r,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Su({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Re(new hs,x);let d=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,d=!0):(x.color.copy(Hf),d=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const M=this._cubeSize;Na(s,v*M,y>2?M:0,M,M),u.setRenderTarget(s),d&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=_}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===Zs||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Na(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Tc)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gf[(s-r-1)%Gf.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Re(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):qr;m>qr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qr}`);const d=[];let _=0;for(let w=0;w<qr;++w){const T=w/x,b=Math.exp(-T*T/2);d.push(b),w===0?_+=b:w<m&&(_+=2*b)}for(let w=0;w<d.length;w++)d[w]=d[w]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const v=this._sizeLods[s],M=3*v*(s>y-Fs?s-y+Fs:0),E=4*(this._cubeSize-v);Na(n,M,E,3*v,2*v),c.setRenderTarget(n),c.render(u,Tc)}}function S_(e){const t=[],n=[],i=[];let s=e;const r=e-Fs+1+Bf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let c=1/a;o>e-Fs?c=Bf[o-e+Fs-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let E=0;E<p;E++){const w=E%3*2/3-1,T=E>2?0:-1,b=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];_.set(b,x*g*E),y.set(f,m*g*E);const S=[E,E,E,E,E,E];v.set(S,d*g*E)}const M=new We;M.setAttribute("position",new we(_,x)),M.setAttribute("uv",new we(y,m)),M.setAttribute("faceIndex",new we(v,d)),t.push(M),s>Fs&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Vf(e,t,n){const i=new ns(e,t,n);return i.texture.mapping=Il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Na(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function w_(e,t,n){const i=new Float32Array(qr),s=new nt(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Wf(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function qf(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Eu(){return`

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
	`}function E_(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ah||c===lh,h=c===Zs||c===Js;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new kf(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new kf(e)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function T_(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Zo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function A_(e,t,n,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,n.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],e.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){const M=_[y+0],E=_[y+1],w=_[y+2];f.push(M,E,E,w,w,M)}}else if(g!==void 0){const _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const M=y+0,E=y+1,w=y+2;f.push(M,E,E,w,w,M)}}else return;const m=new(Zp(f)?n0:e0)(f,1);m.version=x;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function R_(e,t,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){e.drawElements(i,p,r,f*o),n.update(p,i,1)}function l(f,p,g){g!==0&&(e.drawElementsInstanced(i,p,r,f*o,g),n.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];n.update(m,i,1)}function u(f,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*x[_];n.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function C_(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function P_(e,t,n){const i=new WeakMap,s=new ye;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*M*4*u),w=new Jp(E,v,M,u);w.type=gi,w.needsUpdate=!0;const T=y*4;for(let S=0;S<u;S++){const A=m[S],C=d[S],R=_[S],I=v*M*4*S;for(let B=0;B<A.count;B++){const O=B*T;p===!0&&(s.fromBufferAttribute(A,B),E[I+O+0]=s.x,E[I+O+1]=s.y,E[I+O+2]=s.z,E[I+O+3]=0),g===!0&&(s.fromBufferAttribute(C,B),E[I+O+4]=s.x,E[I+O+5]=s.y,E[I+O+6]=s.z,E[I+O+7]=0),x===!0&&(s.fromBufferAttribute(R,B),E[I+O+8]=s.x,E[I+O+9]=s.y,E[I+O+10]=s.z,E[I+O+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new ie(v,M)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function I_(e,t,n,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}const f0=new Ze,Xf=new l0(1,1),d0=new Jp,p0=new ox,m0=new s0,$f=[],Yf=[],jf=new Float32Array(16),Kf=new Float32Array(9),Zf=new Float32Array(4);function co(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ce(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Pe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Dl(e,t){let n=Yf[t];n===void 0&&(n=new Int32Array(t),Yf[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function L_(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function D_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ce(n,t))return;e.uniform2fv(this.addr,t),Pe(n,t)}}function U_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ce(n,t))return;e.uniform3fv(this.addr,t),Pe(n,t)}}function z_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ce(n,t))return;e.uniform4fv(this.addr,t),Pe(n,t)}}function N_(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ce(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Pe(n,t)}else{if(Ce(n,i))return;Zf.set(i),e.uniformMatrix2fv(this.addr,!1,Zf),Pe(n,i)}}function F_(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ce(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Pe(n,t)}else{if(Ce(n,i))return;Kf.set(i),e.uniformMatrix3fv(this.addr,!1,Kf),Pe(n,i)}}function O_(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ce(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Pe(n,t)}else{if(Ce(n,i))return;jf.set(i),e.uniformMatrix4fv(this.addr,!1,jf),Pe(n,i)}}function B_(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function H_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ce(n,t))return;e.uniform2iv(this.addr,t),Pe(n,t)}}function G_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ce(n,t))return;e.uniform3iv(this.addr,t),Pe(n,t)}}function k_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ce(n,t))return;e.uniform4iv(this.addr,t),Pe(n,t)}}function V_(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function W_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ce(n,t))return;e.uniform2uiv(this.addr,t),Pe(n,t)}}function q_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ce(n,t))return;e.uniform3uiv(this.addr,t),Pe(n,t)}}function X_(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ce(n,t))return;e.uniform4uiv(this.addr,t),Pe(n,t)}}function $_(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(Xf.compareFunction=Kp,r=Xf):r=f0,n.setTexture2D(t||r,s)}function Y_(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||p0,s)}function j_(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||m0,s)}function K_(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||d0,s)}function Z_(e){switch(e){case 5126:return L_;case 35664:return D_;case 35665:return U_;case 35666:return z_;case 35674:return N_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return k_;case 5125:return V_;case 36294:return W_;case 36295:return q_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return K_}}function J_(e,t){e.uniform1fv(this.addr,t)}function Q_(e,t){const n=co(t,this.size,2);e.uniform2fv(this.addr,n)}function t1(e,t){const n=co(t,this.size,3);e.uniform3fv(this.addr,n)}function e1(e,t){const n=co(t,this.size,4);e.uniform4fv(this.addr,n)}function n1(e,t){const n=co(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i1(e,t){const n=co(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function r1(e,t){const n=co(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s1(e,t){e.uniform1iv(this.addr,t)}function o1(e,t){e.uniform2iv(this.addr,t)}function a1(e,t){e.uniform3iv(this.addr,t)}function l1(e,t){e.uniform4iv(this.addr,t)}function c1(e,t){e.uniform1uiv(this.addr,t)}function h1(e,t){e.uniform2uiv(this.addr,t)}function u1(e,t){e.uniform3uiv(this.addr,t)}function f1(e,t){e.uniform4uiv(this.addr,t)}function d1(e,t,n){const i=this.cache,s=t.length,r=Dl(n,s);Ce(i,r)||(e.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||f0,r[o])}function p1(e,t,n){const i=this.cache,s=t.length,r=Dl(n,s);Ce(i,r)||(e.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||p0,r[o])}function m1(e,t,n){const i=this.cache,s=t.length,r=Dl(n,s);Ce(i,r)||(e.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||m0,r[o])}function g1(e,t,n){const i=this.cache,s=t.length,r=Dl(n,s);Ce(i,r)||(e.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||d0,r[o])}function x1(e){switch(e){case 5126:return J_;case 35664:return Q_;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return r1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}class v1{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Z_(n.type)}}class y1{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=x1(n.type)}}class _1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Jf(e,t){e.seq.push(t),e.map[t.id]=t}function M1(e,t,n){const i=e.name,s=i.length;for(Ic.lastIndex=0;;){const r=Ic.exec(i),o=Ic.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jf(n,l===void 0?new v1(a,e,t):new y1(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new _1(a),Jf(n,u)),n=u}}}class nl{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);M1(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function Qf(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const b1=37297;let S1=0;function w1(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const td=new Jt;function E1(e){ae._getMatrix(td,ae.workingColorSpace,e);const t=`mat3( ${td.elements.map(n=>n.toFixed(4))} )`;switch(ae.getTransfer(e)){case al:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ed(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+w1(e.getShaderSource(t),a)}else return r}function T1(e,t){const n=E1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function A1(e,t){let n;switch(t){case Dg:n="Linear";break;case Ug:n="Reinhard";break;case zg:n="Cineon";break;case Ng:n="ACESFilmic";break;case Og:n="AgX";break;case Bg:n="Neutral";break;case Fg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Fa=new nt;function R1(){ae.getLuminanceCoefficients(Fa);const e=Fa.x.toFixed(4),t=Fa.y.toFixed(4),n=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function P1(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function I1(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Lo(e){return e!==""}function nd(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function id(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(e){return e.replace(L1,U1)}const D1=new Map;function U1(e,t){let n=Qt[t];if(n===void 0){const i=D1.get(t);if(i!==void 0)n=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gh(n)}const z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(e){return e.replace(z1,N1)}function N1(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function F1(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Bp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===fg?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function O1(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Zs:case Js:t="ENVMAP_TYPE_CUBE";break;case Il:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B1(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function H1(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Hp:t="ENVMAP_BLENDING_MULTIPLY";break;case Ig:t="ENVMAP_BLENDING_MIX";break;case Lg:t="ENVMAP_BLENDING_ADD";break}return t}function G1(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function k1(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=F1(n),l=O1(n),h=B1(n),u=H1(n),f=G1(n),p=C1(n),g=P1(r),x=s.createProgram();let m,d,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Lo).join(`
`),d.length>0&&(d+=`
`)):(m=[sd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),d=[sd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_r?"#define TONE_MAPPING":"",n.toneMapping!==_r?Qt.tonemapping_pars_fragment:"",n.toneMapping!==_r?A1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,T1("linearToOutputTexel",n.outputColorSpace),R1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Gh(o),o=nd(o,n),o=id(o,n),a=Gh(a),a=nd(a,n),a=id(a,n),o=rd(o),a=rd(a),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===Tn?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Tn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=_+m+o,v=_+d+a,M=Qf(s,s.VERTEX_SHADER,y),E=Qf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,E),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(e.debug.checkShaderErrors){const C=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(E)||"",B=C.trim(),O=R.trim(),H=I.trim();let U=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,M,E);else{const D=ed(s,M,"vertex"),k=ed(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+D+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||H==="")&&(N=!1);N&&(A.diagnostics={runnable:U,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(M),s.deleteShader(E),T=new nl(s,x),b=I1(s,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,b1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}let V1=0;class W1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new q1(t),n.set(t,i)),i}}class q1{constructor(t){this.id=V1++,this.code=t,this.usedTimes=0}}function X1(e,t,n,i,s,r,o){const a=new Qp,c=new W1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,C,R){const I=C.fog,B=R.geometry,O=b.isMeshStandardMaterial?C.environment:null,H=(b.isMeshStandardMaterial?n:t).get(b.envMap||O),U=H&&H.mapping===Il?H.image.height:null,N=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const D=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,k=D!==void 0?D.length:0;let $=0;B.morphAttributes.position!==void 0&&($=1),B.morphAttributes.normal!==void 0&&($=2),B.morphAttributes.color!==void 0&&($=3);let q,J,tt,V;if(N){const te=hi[N];q=te.vertexShader,J=te.fragmentShader}else q=b.vertexShader,J=b.fragmentShader,c.update(b),tt=c.getVertexShaderID(b),V=c.getFragmentShaderID(b);const X=e.getRenderTarget(),Q=e.state.buffers.depth.getReversed(),et=R.isInstancedMesh===!0,K=R.isBatchedMesh===!0,ot=!!b.map,mt=!!b.matcap,F=!!H,gt=!!b.aoMap,_t=!!b.lightMap,yt=!!b.bumpMap,pt=!!b.normalMap,Ht=!!b.displacementMap,xt=!!b.emissiveMap,Tt=!!b.metalnessMap,$t=!!b.roughnessMap,qt=b.anisotropy>0,G=b.clearcoat>0,P=b.dispersion>0,Z=b.iridescence>0,at=b.sheen>0,ft=b.transmission>0,st=qt&&!!b.anisotropyMap,Ct=G&&!!b.clearcoatMap,vt=G&&!!b.clearcoatNormalMap,Lt=G&&!!b.clearcoatRoughnessMap,Pt=Z&&!!b.iridescenceMap,dt=Z&&!!b.iridescenceThicknessMap,Et=at&&!!b.sheenColorMap,Gt=at&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,St=!!b.specularColorMap,kt=!!b.specularIntensityMap,W=ft&&!!b.transmissionMap,ht=ft&&!!b.thicknessMap,ut=!!b.gradientMap,Mt=!!b.alphaMap,ct=b.alphaTest>0,lt=!!b.alphaHash,wt=!!b.extensions;let Bt=_r;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Bt=e.toneMapping);const Kt={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:J,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:K,batchingColor:K&&R._colorsTexture!==null,instancing:et,instancingColor:et&&R.instanceColor!==null,instancingMorph:et&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?e.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:es,alphaToCoverage:!!b.alphaToCoverage,map:ot,matcap:mt,envMap:F,envMapMode:F&&H.mapping,envMapCubeUVHeight:U,aoMap:gt,lightMap:_t,bumpMap:yt,normalMap:pt,displacementMap:f&&Ht,emissiveMap:xt,normalMapObjectSpace:pt&&b.normalMapType===Wg,normalMapTangentSpace:pt&&b.normalMapType===Vg,metalnessMap:Tt,roughnessMap:$t,anisotropy:qt,anisotropyMap:st,clearcoat:G,clearcoatMap:Ct,clearcoatNormalMap:vt,clearcoatRoughnessMap:Lt,dispersion:P,iridescence:Z,iridescenceMap:Pt,iridescenceThicknessMap:dt,sheen:at,sheenColorMap:Et,sheenRoughnessMap:Gt,specularMap:Ut,specularColorMap:St,specularIntensityMap:kt,transmission:ft,transmissionMap:W,thicknessMap:ht,gradientMap:ut,opaque:b.transparent===!1&&b.blending===Vs&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:ct,alphaHash:lt,combine:b.combine,mapUv:ot&&x(b.map.channel),aoMapUv:gt&&x(b.aoMap.channel),lightMapUv:_t&&x(b.lightMap.channel),bumpMapUv:yt&&x(b.bumpMap.channel),normalMapUv:pt&&x(b.normalMap.channel),displacementMapUv:Ht&&x(b.displacementMap.channel),emissiveMapUv:xt&&x(b.emissiveMap.channel),metalnessMapUv:Tt&&x(b.metalnessMap.channel),roughnessMapUv:$t&&x(b.roughnessMap.channel),anisotropyMapUv:st&&x(b.anisotropyMap.channel),clearcoatMapUv:Ct&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(b.sheenRoughnessMap.channel),specularMapUv:Ut&&x(b.specularMap.channel),specularColorMapUv:St&&x(b.specularColorMap.channel),specularIntensityMapUv:kt&&x(b.specularIntensityMap.channel),transmissionMapUv:W&&x(b.transmissionMap.channel),thicknessMapUv:ht&&x(b.thicknessMap.channel),alphaMapUv:Mt&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pt||qt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(ot||Mt),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:Bt,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nn,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:wt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&b.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(S,b),y(S,b),S.push(e.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=g[b.type];let A;if(S){const C=hi[S];A=_x.clone(C.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let C=0,R=h.length;C<R;C++){const I=h[C];if(I.cacheKey===S){A=I,++A.usedTimes;break}}return A===void 0&&(A=new k1(e,S,b,r),h.push(A)),A}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:T}}function $1(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,c){e.get(o)[a]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Y1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function od(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ad(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,f,p,g,x,m){let d=e[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},e[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function c(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function l(u,f){n.length>1&&n.sort(u||Y1),i.length>1&&i.sort(f||od),s.length>1&&s.sort(f||od)}function h(){for(let u=t,f=e.length;u<f;u++){const p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function j1(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new ad,e.set(i,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function K1(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new nt,color:new ce};break;case"SpotLight":n={position:new nt,direction:new nt,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new nt,color:new ce,distance:0,decay:0};break;case"HemisphereLight":n={direction:new nt,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":n={color:new ce,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return e[t.id]=n,n}}}function Z1(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let J1=0;function Q1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function tM(e){const t=new K1,n=Z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new nt);const s=new nt,r=new Ae,o=new Ae;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,_=0,y=0,v=0,M=0,E=0,w=0;l.sort(Q1);for(let b=0,S=l.length;b<S;b++){const A=l[b],C=A.color,R=A.intensity,I=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*R,u+=C.g*R,f+=C.b*R;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],R);w++}else if(A.isDirectionalLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,U=n.get(A);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=A.shadow.matrix,_++}i.directional[p]=O,p++}else if(A.isSpotLight){const O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(C).multiplyScalar(R),O.distance=I,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[x]=O;const H=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,H.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[x]=H.matrix,A.castShadow){const U=n.get(A);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=B,v++}x++}else if(A.isRectAreaLight){const O=t.get(A);O.color.copy(C).multiplyScalar(R),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=O,m++}else if(A.isPointLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const H=A.shadow,U=n.get(A);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=O,g++}else if(A.isHemisphereLight){const O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(R),O.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[d]=O,d++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==d||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,T.directionalLength=p,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=d,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=w,i.version=J1++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){const y=l[d];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function ld(e){const t=new tM(e),n=[],i=[];function s(h){l.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function c(h){t.setupView(n,h)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eM(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ld(e),t.set(s,[a])):r>=o.length?(a=new ld(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`;function rM(e,t,n){let i=new a0;const s=new ie,r=new ie,o=new ye,a=new Px({depthPacking:kg}),c=new Ix,l={},h=n.maxTextureSize,u={[br]:un,[un]:br,[Nn]:Nn},f=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new We;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bp;let d=this.type;this.render=function(E,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=e.getRenderTarget(),S=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),C=e.state;C.setBlending(yr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const R=d!==Vi&&this.type===Vi,I=d===Vi&&this.type!==Vi;for(let B=0,O=E.length;B<O;B++){const H=E[B],U=H.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const N=U.getFrameExtents();if(s.multiply(N),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,U.mapSize.y=r.y)),U.map===null||R===!0||I===!0){const k=this.type!==Vi?{minFilter:wn,magFilter:wn}:{};U.map!==null&&U.map.dispose(),U.map=new ns(s.x,s.y,k),U.map.texture.name=H.name+".shadowMap",U.camera.updateProjectionMatrix()}e.setRenderTarget(U.map),e.clear();const D=U.getViewportCount();for(let k=0;k<D;k++){const $=U.getViewport(k);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),C.viewport(o),U.updateMatrices(H,k),i=U.getFrustum(),v(w,T,U.camera,H,this.type)}U.isPointLightShadow!==!0&&this.type===Vi&&_(U,T),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(b,S,A)};function _(E,w){const T=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ns(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(w,null,T,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(w,null,T,p,x,null)}function y(E,w,T,b){let S=null;const A=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)S=A;else if(S=T.isPointLight===!0?c:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const C=S.uuid,R=w.uuid;let I=l[C];I===void 0&&(I={},l[C]=I);let B=I[R];B===void 0&&(B=S.clone(),I[R]=B,w.addEventListener("dispose",M)),S=B}if(S.visible=w.visible,S.wireframe=w.wireframe,b===Vi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const C=e.properties.get(S);C.light=T}return S}function v(E,w,T,b,S){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Vi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const R=t.update(E),I=E.material;if(Array.isArray(I)){const B=R.groups;for(let O=0,H=B.length;O<H;O++){const U=B[O],N=I[U.materialIndex];if(N&&N.visible){const D=y(E,N,b,S);E.onBeforeShadow(e,E,w,T,R,D,U),e.renderBufferDirect(T,null,R,D,E,U),E.onAfterShadow(e,E,w,T,R,D,U)}}}else if(I.visible){const B=y(E,I,b,S);E.onBeforeShadow(e,E,w,T,R,B,null),e.renderBufferDirect(T,null,R,B,E,null),E.onAfterShadow(e,E,w,T,R,B,null)}}const C=E.children;for(let R=0,I=C.length;R<I;R++)v(C[R],w,T,b,S)}function M(E){E.target.removeEventListener("dispose",M);for(const T in l){const b=l[T],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const sM={[th]:eh,[nh]:sh,[ih]:oh,[Qr]:rh,[eh]:th,[sh]:nh,[oh]:ih,[rh]:Qr};function oM(e,t){function n(){let W=!1;const ht=new ye;let ut=null;const Mt=new ye(0,0,0,0);return{setMask:function(ct){ut!==ct&&!W&&(e.colorMask(ct,ct,ct,ct),ut=ct)},setLocked:function(ct){W=ct},setClear:function(ct,lt,wt,Bt,Kt){Kt===!0&&(ct*=Bt,lt*=Bt,wt*=Bt),ht.set(ct,lt,wt,Bt),Mt.equals(ht)===!1&&(e.clearColor(ct,lt,wt,Bt),Mt.copy(ht))},reset:function(){W=!1,ut=null,Mt.set(-1,0,0,0)}}}function i(){let W=!1,ht=!1,ut=null,Mt=null,ct=null;return{setReversed:function(lt){if(ht!==lt){const wt=t.get("EXT_clip_control");lt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),ht=lt;const Bt=ct;ct=null,this.setClear(Bt)}},getReversed:function(){return ht},setTest:function(lt){lt?X(e.DEPTH_TEST):Q(e.DEPTH_TEST)},setMask:function(lt){ut!==lt&&!W&&(e.depthMask(lt),ut=lt)},setFunc:function(lt){if(ht&&(lt=sM[lt]),Mt!==lt){switch(lt){case th:e.depthFunc(e.NEVER);break;case eh:e.depthFunc(e.ALWAYS);break;case nh:e.depthFunc(e.LESS);break;case Qr:e.depthFunc(e.LEQUAL);break;case ih:e.depthFunc(e.EQUAL);break;case rh:e.depthFunc(e.GEQUAL);break;case sh:e.depthFunc(e.GREATER);break;case oh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Mt=lt}},setLocked:function(lt){W=lt},setClear:function(lt){ct!==lt&&(ht&&(lt=1-lt),e.clearDepth(lt),ct=lt)},reset:function(){W=!1,ut=null,Mt=null,ct=null,ht=!1}}}function s(){let W=!1,ht=null,ut=null,Mt=null,ct=null,lt=null,wt=null,Bt=null,Kt=null;return{setTest:function(te){W||(te?X(e.STENCIL_TEST):Q(e.STENCIL_TEST))},setMask:function(te){ht!==te&&!W&&(e.stencilMask(te),ht=te)},setFunc:function(te,qe,Oe){(ut!==te||Mt!==qe||ct!==Oe)&&(e.stencilFunc(te,qe,Oe),ut=te,Mt=qe,ct=Oe)},setOp:function(te,qe,Oe){(lt!==te||wt!==qe||Bt!==Oe)&&(e.stencilOp(te,qe,Oe),lt=te,wt=qe,Bt=Oe)},setLocked:function(te){W=te},setClear:function(te){Kt!==te&&(e.clearStencil(te),Kt=te)},reset:function(){W=!1,ht=null,ut=null,Mt=null,ct=null,lt=null,wt=null,Bt=null,Kt=null}}}const r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,M=null,E=null,w=new ce(0,0,0),T=0,b=!1,S=null,A=null,C=null,R=null,I=null;const B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const U=e.getParameter(e.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=H>=2);let N=null,D={};const k=e.getParameter(e.SCISSOR_BOX),$=e.getParameter(e.VIEWPORT),q=new ye().fromArray(k),J=new ye().fromArray($);function tt(W,ht,ut,Mt){const ct=new Uint8Array(4),lt=e.createTexture();e.bindTexture(W,lt),e.texParameteri(W,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(W,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let wt=0;wt<ut;wt++)W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?e.texImage3D(ht,0,e.RGBA,1,1,Mt,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(ht+wt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return lt}const V={};V[e.TEXTURE_2D]=tt(e.TEXTURE_2D,e.TEXTURE_2D,1),V[e.TEXTURE_CUBE_MAP]=tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[e.TEXTURE_2D_ARRAY]=tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),V[e.TEXTURE_3D]=tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(e.DEPTH_TEST),o.setFunc(Qr),yt(!1),pt(pf),X(e.CULL_FACE),gt(yr);function X(W){h[W]!==!0&&(e.enable(W),h[W]=!0)}function Q(W){h[W]!==!1&&(e.disable(W),h[W]=!1)}function et(W,ht){return u[W]!==ht?(e.bindFramebuffer(W,ht),u[W]=ht,W===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ht),W===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ht),!0):!1}function K(W,ht){let ut=p,Mt=!1;if(W){ut=f.get(ht),ut===void 0&&(ut=[],f.set(ht,ut));const ct=W.textures;if(ut.length!==ct.length||ut[0]!==e.COLOR_ATTACHMENT0){for(let lt=0,wt=ct.length;lt<wt;lt++)ut[lt]=e.COLOR_ATTACHMENT0+lt;ut.length=ct.length,Mt=!0}}else ut[0]!==e.BACK&&(ut[0]=e.BACK,Mt=!0);Mt&&e.drawBuffers(ut)}function ot(W){return g!==W?(e.useProgram(W),g=W,!0):!1}const mt={[Wr]:e.FUNC_ADD,[pg]:e.FUNC_SUBTRACT,[mg]:e.FUNC_REVERSE_SUBTRACT};mt[gg]=e.MIN,mt[xg]=e.MAX;const F={[vg]:e.ZERO,[yg]:e.ONE,[_g]:e.SRC_COLOR,[Jc]:e.SRC_ALPHA,[Tg]:e.SRC_ALPHA_SATURATE,[wg]:e.DST_COLOR,[bg]:e.DST_ALPHA,[Mg]:e.ONE_MINUS_SRC_COLOR,[Qc]:e.ONE_MINUS_SRC_ALPHA,[Eg]:e.ONE_MINUS_DST_COLOR,[Sg]:e.ONE_MINUS_DST_ALPHA,[Ag]:e.CONSTANT_COLOR,[Rg]:e.ONE_MINUS_CONSTANT_COLOR,[Cg]:e.CONSTANT_ALPHA,[Pg]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(W,ht,ut,Mt,ct,lt,wt,Bt,Kt,te){if(W===yr){x===!0&&(Q(e.BLEND),x=!1);return}if(x===!1&&(X(e.BLEND),x=!0),W!==dg){if(W!==m||te!==b){if((d!==Wr||v!==Wr)&&(e.blendEquation(e.FUNC_ADD),d=Wr,v=Wr),te)switch(W){case Vs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case mf:e.blendFunc(e.ONE,e.ONE);break;case gf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Vs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case mf:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case gf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,y=null,M=null,E=null,w.set(0,0,0),T=0,m=W,b=te}return}ct=ct||ht,lt=lt||ut,wt=wt||Mt,(ht!==d||ct!==v)&&(e.blendEquationSeparate(mt[ht],mt[ct]),d=ht,v=ct),(ut!==_||Mt!==y||lt!==M||wt!==E)&&(e.blendFuncSeparate(F[ut],F[Mt],F[lt],F[wt]),_=ut,y=Mt,M=lt,E=wt),(Bt.equals(w)===!1||Kt!==T)&&(e.blendColor(Bt.r,Bt.g,Bt.b,Kt),w.copy(Bt),T=Kt),m=W,b=!1}function _t(W,ht){W.side===Nn?Q(e.CULL_FACE):X(e.CULL_FACE);let ut=W.side===un;ht&&(ut=!ut),yt(ut),W.blending===Vs&&W.transparent===!1?gt(yr):gt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const Mt=W.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),xt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?X(e.SAMPLE_ALPHA_TO_COVERAGE):Q(e.SAMPLE_ALPHA_TO_COVERAGE)}function yt(W){S!==W&&(W?e.frontFace(e.CW):e.frontFace(e.CCW),S=W)}function pt(W){W!==hg?(X(e.CULL_FACE),W!==A&&(W===pf?e.cullFace(e.BACK):W===ug?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Q(e.CULL_FACE),A=W}function Ht(W){W!==C&&(O&&e.lineWidth(W),C=W)}function xt(W,ht,ut){W?(X(e.POLYGON_OFFSET_FILL),(R!==ht||I!==ut)&&(e.polygonOffset(ht,ut),R=ht,I=ut)):Q(e.POLYGON_OFFSET_FILL)}function Tt(W){W?X(e.SCISSOR_TEST):Q(e.SCISSOR_TEST)}function $t(W){W===void 0&&(W=e.TEXTURE0+B-1),N!==W&&(e.activeTexture(W),N=W)}function qt(W,ht,ut){ut===void 0&&(N===null?ut=e.TEXTURE0+B-1:ut=N);let Mt=D[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},D[ut]=Mt),(Mt.type!==W||Mt.texture!==ht)&&(N!==ut&&(e.activeTexture(ut),N=ut),e.bindTexture(W,ht||V[W]),Mt.type=W,Mt.texture=ht)}function G(){const W=D[N];W!==void 0&&W.type!==void 0&&(e.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function P(){try{e.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{e.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{e.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{e.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{e.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{e.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{e.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{e.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{e.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{e.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(W){q.equals(W)===!1&&(e.scissor(W.x,W.y,W.z,W.w),q.copy(W))}function Gt(W){J.equals(W)===!1&&(e.viewport(W.x,W.y,W.z,W.w),J.copy(W))}function Ut(W,ht){let ut=l.get(ht);ut===void 0&&(ut=new WeakMap,l.set(ht,ut));let Mt=ut.get(W);Mt===void 0&&(Mt=e.getUniformBlockIndex(ht,W.name),ut.set(W,Mt))}function St(W,ht){const Mt=l.get(ht).get(W);c.get(ht)!==Mt&&(e.uniformBlockBinding(ht,Mt,W.__bindingPointIndex),c.set(ht,Mt))}function kt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},N=null,D={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,M=null,E=null,w=new ce(0,0,0),T=0,b=!1,S=null,A=null,C=null,R=null,I=null,q.set(0,0,e.canvas.width,e.canvas.height),J.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:Q,bindFramebuffer:et,drawBuffers:K,useProgram:ot,setBlending:gt,setMaterial:_t,setFlipSided:yt,setCullFace:pt,setLineWidth:Ht,setPolygonOffset:xt,setScissorTest:Tt,activeTexture:$t,bindTexture:qt,unbindTexture:G,compressedTexImage2D:P,compressedTexImage3D:Z,texImage2D:Pt,texImage3D:dt,updateUBOMapping:Ut,uniformBlockBinding:St,texStorage2D:vt,texStorage3D:Lt,texSubImage2D:at,texSubImage3D:ft,compressedTexSubImage2D:st,compressedTexSubImage3D:Ct,scissor:Et,viewport:Gt,reset:kt}}function aM(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(G,P){return p?new OffscreenCanvas(G,P):cl("canvas")}function x(G,P,Z){let at=1;const ft=qt(G);if((ft.width>Z||ft.height>Z)&&(at=Z/Math.max(ft.width,ft.height)),at<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const st=Math.floor(at*ft.width),Ct=Math.floor(at*ft.height);u===void 0&&(u=g(st,Ct));const vt=P?g(st,Ct):u;return vt.width=st,vt.height=Ct,vt.getContext("2d").drawImage(G,0,0,st,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+st+"x"+Ct+")."),vt}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),G;return G}function m(G){return G.generateMipmaps}function d(G){e.generateMipmap(G)}function _(G){return G.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?e.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(G,P,Z,at,ft=!1){if(G!==null){if(e[G]!==void 0)return e[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let st=P;if(P===e.RED&&(Z===e.FLOAT&&(st=e.R32F),Z===e.HALF_FLOAT&&(st=e.R16F),Z===e.UNSIGNED_BYTE&&(st=e.R8)),P===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(st=e.R8UI),Z===e.UNSIGNED_SHORT&&(st=e.R16UI),Z===e.UNSIGNED_INT&&(st=e.R32UI),Z===e.BYTE&&(st=e.R8I),Z===e.SHORT&&(st=e.R16I),Z===e.INT&&(st=e.R32I)),P===e.RG&&(Z===e.FLOAT&&(st=e.RG32F),Z===e.HALF_FLOAT&&(st=e.RG16F),Z===e.UNSIGNED_BYTE&&(st=e.RG8)),P===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(st=e.RG8UI),Z===e.UNSIGNED_SHORT&&(st=e.RG16UI),Z===e.UNSIGNED_INT&&(st=e.RG32UI),Z===e.BYTE&&(st=e.RG8I),Z===e.SHORT&&(st=e.RG16I),Z===e.INT&&(st=e.RG32I)),P===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(st=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(st=e.RGB16UI),Z===e.UNSIGNED_INT&&(st=e.RGB32UI),Z===e.BYTE&&(st=e.RGB8I),Z===e.SHORT&&(st=e.RGB16I),Z===e.INT&&(st=e.RGB32I)),P===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(st=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(st=e.RGBA16UI),Z===e.UNSIGNED_INT&&(st=e.RGBA32UI),Z===e.BYTE&&(st=e.RGBA8I),Z===e.SHORT&&(st=e.RGBA16I),Z===e.INT&&(st=e.RGBA32I)),P===e.RGB&&(Z===e.UNSIGNED_INT_5_9_9_9_REV&&(st=e.RGB9_E5),Z===e.UNSIGNED_INT_10F_11F_11F_REV&&(st=e.R11F_G11F_B10F)),P===e.RGBA){const Ct=ft?al:ae.getTransfer(at);Z===e.FLOAT&&(st=e.RGBA32F),Z===e.HALF_FLOAT&&(st=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(st=Ct===ue?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT_4_4_4_4&&(st=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(st=e.RGB5_A1)}return(st===e.R16F||st===e.R32F||st===e.RG16F||st===e.RG32F||st===e.RGBA16F||st===e.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(G,P){let Z;return G?P===null||P===ts||P===Yo?Z=e.DEPTH24_STENCIL8:P===gi?Z=e.DEPTH32F_STENCIL8:P===$o&&(Z=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ts||P===Yo?Z=e.DEPTH_COMPONENT24:P===gi?Z=e.DEPTH_COMPONENT32F:P===$o&&(Z=e.DEPTH_COMPONENT16),Z}function M(G,P){return m(G)===!0||G.isFramebufferTexture&&G.minFilter!==wn&&G.minFilter!==mi?Math.log2(Math.max(P.width,P.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?P.mipmaps.length:1}function E(G){const P=G.target;P.removeEventListener("dispose",E),T(P),P.isVideoTexture&&h.delete(P)}function w(G){const P=G.target;P.removeEventListener("dispose",w),S(P)}function T(G){const P=i.get(G);if(P.__webglInit===void 0)return;const Z=G.source,at=f.get(Z);if(at){const ft=at[P.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(G),Object.keys(at).length===0&&f.delete(Z)}i.remove(G)}function b(G){const P=i.get(G);e.deleteTexture(P.__webglTexture);const Z=G.source,at=f.get(Z);delete at[P.__cacheKey],o.memory.textures--}function S(G){const P=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let ft=0;ft<P.__webglFramebuffer[at].length;ft++)e.deleteFramebuffer(P.__webglFramebuffer[at][ft]);else e.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)e.deleteFramebuffer(P.__webglFramebuffer[at]);else e.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&e.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&e.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&e.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const Z=G.textures;for(let at=0,ft=Z.length;at<ft;at++){const st=i.get(Z[at]);st.__webglTexture&&(e.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(Z[at])}i.remove(G)}let A=0;function C(){A=0}function R(){const G=A;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),A+=1,G}function I(G){const P=[];return P.push(G.wrapS),P.push(G.wrapT),P.push(G.wrapR||0),P.push(G.magFilter),P.push(G.minFilter),P.push(G.anisotropy),P.push(G.internalFormat),P.push(G.format),P.push(G.type),P.push(G.generateMipmaps),P.push(G.premultiplyAlpha),P.push(G.flipY),P.push(G.unpackAlignment),P.push(G.colorSpace),P.join()}function B(G,P){const Z=i.get(G);if(G.isVideoTexture&&Tt(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&Z.__version!==G.version){const at=G.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Z,G,P);return}}else G.isExternalTexture&&(Z.__webglTexture=G.sourceTexture?G.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+P)}function O(G,P){const Z=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Z.__version!==G.version){V(Z,G,P);return}n.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+P)}function H(G,P){const Z=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Z.__version!==G.version){V(Z,G,P);return}n.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+P)}function U(G,P){const Z=i.get(G);if(G.version>0&&Z.__version!==G.version){X(Z,G,P);return}n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+P)}const N={[ch]:e.REPEAT,[pr]:e.CLAMP_TO_EDGE,[hh]:e.MIRRORED_REPEAT},D={[wn]:e.NEAREST,[Hg]:e.NEAREST_MIPMAP_NEAREST,[xa]:e.NEAREST_MIPMAP_LINEAR,[mi]:e.LINEAR,[ec]:e.LINEAR_MIPMAP_NEAREST,[mr]:e.LINEAR_MIPMAP_LINEAR},k={[qg]:e.NEVER,[Zg]:e.ALWAYS,[Xg]:e.LESS,[Kp]:e.LEQUAL,[$g]:e.EQUAL,[Kg]:e.GEQUAL,[Yg]:e.GREATER,[jg]:e.NOTEQUAL};function $(G,P){if(P.type===gi&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===mi||P.magFilter===ec||P.magFilter===xa||P.magFilter===mr||P.minFilter===mi||P.minFilter===ec||P.minFilter===xa||P.minFilter===mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(G,e.TEXTURE_WRAP_S,N[P.wrapS]),e.texParameteri(G,e.TEXTURE_WRAP_T,N[P.wrapT]),(G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY)&&e.texParameteri(G,e.TEXTURE_WRAP_R,N[P.wrapR]),e.texParameteri(G,e.TEXTURE_MAG_FILTER,D[P.magFilter]),e.texParameteri(G,e.TEXTURE_MIN_FILTER,D[P.minFilter]),P.compareFunction&&(e.texParameteri(G,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(G,e.TEXTURE_COMPARE_FUNC,k[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===wn||P.minFilter!==xa&&P.minFilter!==mr||P.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(G,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function q(G,P){let Z=!1;G.__webglInit===void 0&&(G.__webglInit=!0,P.addEventListener("dispose",E));const at=P.source;let ft=f.get(at);ft===void 0&&(ft={},f.set(at,ft));const st=I(P);if(st!==G.__cacheKey){ft[st]===void 0&&(ft[st]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ft[st].usedTimes++;const Ct=ft[G.__cacheKey];Ct!==void 0&&(ft[G.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(P)),G.__cacheKey=st,G.__webglTexture=ft[st].texture}return Z}function J(G,P,Z){return Math.floor(Math.floor(G/Z)/P)}function tt(G,P,Z,at){const st=G.updateRanges;if(st.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,P.width,P.height,Z,at,P.data);else{st.sort((dt,Et)=>dt.start-Et.start);let Ct=0;for(let dt=1;dt<st.length;dt++){const Et=st[Ct],Gt=st[dt],Ut=Et.start+Et.count,St=J(Gt.start,P.width,4),kt=J(Et.start,P.width,4);Gt.start<=Ut+1&&St===kt&&J(Gt.start+Gt.count-1,P.width,4)===St?Et.count=Math.max(Et.count,Gt.start+Gt.count-Et.start):(++Ct,st[Ct]=Gt)}st.length=Ct+1;const vt=e.getParameter(e.UNPACK_ROW_LENGTH),Lt=e.getParameter(e.UNPACK_SKIP_PIXELS),Pt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,P.width);for(let dt=0,Et=st.length;dt<Et;dt++){const Gt=st[dt],Ut=Math.floor(Gt.start/4),St=Math.ceil(Gt.count/4),kt=Ut%P.width,W=Math.floor(Ut/P.width),ht=St,ut=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(e.UNPACK_SKIP_ROWS,W),n.texSubImage2D(e.TEXTURE_2D,0,kt,W,ht,ut,Z,at,P.data)}G.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,vt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(e.UNPACK_SKIP_ROWS,Pt)}}function V(G,P,Z){let at=e.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=e.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=e.TEXTURE_3D);const ft=q(G,P),st=P.source;n.bindTexture(at,G.__webglTexture,e.TEXTURE0+Z);const Ct=i.get(st);if(st.version!==Ct.__version||ft===!0){n.activeTexture(e.TEXTURE0+Z);const vt=ae.getPrimaries(ae.workingColorSpace),Lt=P.colorSpace===dr?null:ae.getPrimaries(P.colorSpace),Pt=P.colorSpace===dr||vt===Lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let dt=x(P.image,!1,s.maxTextureSize);dt=$t(P,dt);const Et=r.convert(P.format,P.colorSpace),Gt=r.convert(P.type);let Ut=y(P.internalFormat,Et,Gt,P.colorSpace,P.isVideoTexture);$(at,P);let St;const kt=P.mipmaps,W=P.isVideoTexture!==!0,ht=Ct.__version===void 0||ft===!0,ut=st.dataReady,Mt=M(P,dt);if(P.isDepthTexture)Ut=v(P.format===Ko,P.type),ht&&(W?n.texStorage2D(e.TEXTURE_2D,1,Ut,dt.width,dt.height):n.texImage2D(e.TEXTURE_2D,0,Ut,dt.width,dt.height,0,Et,Gt,null));else if(P.isDataTexture)if(kt.length>0){W&&ht&&n.texStorage2D(e.TEXTURE_2D,Mt,Ut,kt[0].width,kt[0].height);for(let ct=0,lt=kt.length;ct<lt;ct++)St=kt[ct],W?ut&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,St.width,St.height,Et,Gt,St.data):n.texImage2D(e.TEXTURE_2D,ct,Ut,St.width,St.height,0,Et,Gt,St.data);P.generateMipmaps=!1}else W?(ht&&n.texStorage2D(e.TEXTURE_2D,Mt,Ut,dt.width,dt.height),ut&&tt(P,dt,Et,Gt)):n.texImage2D(e.TEXTURE_2D,0,Ut,dt.width,dt.height,0,Et,Gt,dt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){W&&ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Mt,Ut,kt[0].width,kt[0].height,dt.depth);for(let ct=0,lt=kt.length;ct<lt;ct++)if(St=kt[ct],P.format!==Bn)if(Et!==null)if(W){if(ut)if(P.layerUpdates.size>0){const wt=Of(St.width,St.height,P.format,P.type);for(const Bt of P.layerUpdates){const Kt=St.data.subarray(Bt*wt/St.data.BYTES_PER_ELEMENT,(Bt+1)*wt/St.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,Bt,St.width,St.height,1,Et,Kt)}P.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,dt.depth,Et,St.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ct,Ut,St.width,St.height,dt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?ut&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,dt.depth,Et,Gt,St.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ct,Ut,St.width,St.height,dt.depth,0,Et,Gt,St.data)}else{W&&ht&&n.texStorage2D(e.TEXTURE_2D,Mt,Ut,kt[0].width,kt[0].height);for(let ct=0,lt=kt.length;ct<lt;ct++)St=kt[ct],P.format!==Bn?Et!==null?W?ut&&n.compressedTexSubImage2D(e.TEXTURE_2D,ct,0,0,St.width,St.height,Et,St.data):n.compressedTexImage2D(e.TEXTURE_2D,ct,Ut,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?ut&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,St.width,St.height,Et,Gt,St.data):n.texImage2D(e.TEXTURE_2D,ct,Ut,St.width,St.height,0,Et,Gt,St.data)}else if(P.isDataArrayTexture)if(W){if(ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Mt,Ut,dt.width,dt.height,dt.depth),ut)if(P.layerUpdates.size>0){const ct=Of(dt.width,dt.height,P.format,P.type);for(const lt of P.layerUpdates){const wt=dt.data.subarray(lt*ct/dt.data.BYTES_PER_ELEMENT,(lt+1)*ct/dt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,dt.width,dt.height,1,Et,Gt,wt)}P.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Et,Gt,dt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ut,dt.width,dt.height,dt.depth,0,Et,Gt,dt.data);else if(P.isData3DTexture)W?(ht&&n.texStorage3D(e.TEXTURE_3D,Mt,Ut,dt.width,dt.height,dt.depth),ut&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Et,Gt,dt.data)):n.texImage3D(e.TEXTURE_3D,0,Ut,dt.width,dt.height,dt.depth,0,Et,Gt,dt.data);else if(P.isFramebufferTexture){if(ht)if(W)n.texStorage2D(e.TEXTURE_2D,Mt,Ut,dt.width,dt.height);else{let ct=dt.width,lt=dt.height;for(let wt=0;wt<Mt;wt++)n.texImage2D(e.TEXTURE_2D,wt,Ut,ct,lt,0,Et,Gt,null),ct>>=1,lt>>=1}}else if(kt.length>0){if(W&&ht){const ct=qt(kt[0]);n.texStorage2D(e.TEXTURE_2D,Mt,Ut,ct.width,ct.height)}for(let ct=0,lt=kt.length;ct<lt;ct++)St=kt[ct],W?ut&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,Et,Gt,St):n.texImage2D(e.TEXTURE_2D,ct,Ut,Et,Gt,St);P.generateMipmaps=!1}else if(W){if(ht){const ct=qt(dt);n.texStorage2D(e.TEXTURE_2D,Mt,Ut,ct.width,ct.height)}ut&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Et,Gt,dt)}else n.texImage2D(e.TEXTURE_2D,0,Ut,Et,Gt,dt);m(P)&&d(at),Ct.__version=st.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function X(G,P,Z){if(P.image.length!==6)return;const at=q(G,P),ft=P.source;n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+Z);const st=i.get(ft);if(ft.version!==st.__version||at===!0){n.activeTexture(e.TEXTURE0+Z);const Ct=ae.getPrimaries(ae.workingColorSpace),vt=P.colorSpace===dr?null:ae.getPrimaries(P.colorSpace),Lt=P.colorSpace===dr||Ct===vt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Pt=P.isCompressedTexture||P.image[0].isCompressedTexture,dt=P.image[0]&&P.image[0].isDataTexture,Et=[];for(let lt=0;lt<6;lt++)!Pt&&!dt?Et[lt]=x(P.image[lt],!0,s.maxCubemapSize):Et[lt]=dt?P.image[lt].image:P.image[lt],Et[lt]=$t(P,Et[lt]);const Gt=Et[0],Ut=r.convert(P.format,P.colorSpace),St=r.convert(P.type),kt=y(P.internalFormat,Ut,St,P.colorSpace),W=P.isVideoTexture!==!0,ht=st.__version===void 0||at===!0,ut=ft.dataReady;let Mt=M(P,Gt);$(e.TEXTURE_CUBE_MAP,P);let ct;if(Pt){W&&ht&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,kt,Gt.width,Gt.height);for(let lt=0;lt<6;lt++){ct=Et[lt].mipmaps;for(let wt=0;wt<ct.length;wt++){const Bt=ct[wt];P.format!==Bn?Ut!==null?W?ut&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,0,0,Bt.width,Bt.height,Ut,Bt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,kt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,0,0,Bt.width,Bt.height,Ut,St,Bt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt,kt,Bt.width,Bt.height,0,Ut,St,Bt.data)}}}else{if(ct=P.mipmaps,W&&ht){ct.length>0&&Mt++;const lt=qt(Et[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,kt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(dt){W?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Et[lt].width,Et[lt].height,Ut,St,Et[lt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,kt,Et[lt].width,Et[lt].height,0,Ut,St,Et[lt].data);for(let wt=0;wt<ct.length;wt++){const Kt=ct[wt].image[lt].image;W?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,0,0,Kt.width,Kt.height,Ut,St,Kt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,kt,Kt.width,Kt.height,0,Ut,St,Kt.data)}}else{W?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ut,St,Et[lt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,kt,Ut,St,Et[lt]);for(let wt=0;wt<ct.length;wt++){const Bt=ct[wt];W?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,0,0,Ut,St,Bt.image[lt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,wt+1,kt,Ut,St,Bt.image[lt])}}}m(P)&&d(e.TEXTURE_CUBE_MAP),st.__version=ft.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function Q(G,P,Z,at,ft,st){const Ct=r.convert(Z.format,Z.colorSpace),vt=r.convert(Z.type),Lt=y(Z.internalFormat,Ct,vt,Z.colorSpace),Pt=i.get(P),dt=i.get(Z);if(dt.__renderTarget=P,!Pt.__hasExternalTextures){const Et=Math.max(1,P.width>>st),Gt=Math.max(1,P.height>>st);ft===e.TEXTURE_3D||ft===e.TEXTURE_2D_ARRAY?n.texImage3D(ft,st,Lt,Et,Gt,P.depth,0,Ct,vt,null):n.texImage2D(ft,st,Lt,Et,Gt,0,Ct,vt,null)}n.bindFramebuffer(e.FRAMEBUFFER,G),xt(P)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,ft,dt.__webglTexture,0,Ht(P)):(ft===e.TEXTURE_2D||ft>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,at,ft,dt.__webglTexture,st),n.bindFramebuffer(e.FRAMEBUFFER,null)}function et(G,P,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,G),P.depthBuffer){const at=P.depthTexture,ft=at&&at.isDepthTexture?at.type:null,st=v(P.stencilBuffer,ft),Ct=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,vt=Ht(P);xt(P)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,vt,st,P.width,P.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,vt,st,P.width,P.height):e.renderbufferStorage(e.RENDERBUFFER,st,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ct,e.RENDERBUFFER,G)}else{const at=P.textures;for(let ft=0;ft<at.length;ft++){const st=at[ft],Ct=r.convert(st.format,st.colorSpace),vt=r.convert(st.type),Lt=y(st.internalFormat,Ct,vt,st.colorSpace),Pt=Ht(P);Z&&xt(P)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pt,Lt,P.width,P.height):xt(P)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pt,Lt,P.width,P.height):e.renderbufferStorage(e.RENDERBUFFER,Lt,P.width,P.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function K(G,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,G),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=i.get(P.depthTexture);at.__renderTarget=P,(!at.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),B(P.depthTexture,0);const ft=at.__webglTexture,st=Ht(P);if(P.depthTexture.format===jo)xt(P)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ft,0,st):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ft,0);else if(P.depthTexture.format===Ko)xt(P)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ft,0,st):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function ot(G){const P=i.get(G),Z=G.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==G.depthTexture){const at=G.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){const ft=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",ft)};at.addEventListener("dispose",ft),P.__depthDisposeCallback=ft}P.__boundDepthTexture=at}if(G.depthTexture&&!P.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const at=G.texture.mipmaps;at&&at.length>0?K(P.__webglFramebuffer[0],G):K(P.__webglFramebuffer,G)}else if(Z){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=e.createRenderbuffer(),et(P.__webglDepthbuffer[at],G,!1);else{const ft=G.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=P.__webglDepthbuffer[at];e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,st)}}else{const at=G.texture.mipmaps;if(at&&at.length>0?n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=e.createRenderbuffer(),et(P.__webglDepthbuffer,G,!1);else{const ft=G.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=P.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,st)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(G,P,Z){const at=i.get(G);P!==void 0&&Q(at.__webglFramebuffer,G,G.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&ot(G)}function F(G){const P=G.texture,Z=i.get(G),at=i.get(P);G.addEventListener("dispose",w);const ft=G.textures,st=G.isWebGLCubeRenderTarget===!0,Ct=ft.length>1;if(Ct||(at.__webglTexture===void 0&&(at.__webglTexture=e.createTexture()),at.__version=P.version,o.memory.textures++),st){Z.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer[vt]=[];for(let Lt=0;Lt<P.mipmaps.length;Lt++)Z.__webglFramebuffer[vt][Lt]=e.createFramebuffer()}else Z.__webglFramebuffer[vt]=e.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let vt=0;vt<P.mipmaps.length;vt++)Z.__webglFramebuffer[vt]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Ct)for(let vt=0,Lt=ft.length;vt<Lt;vt++){const Pt=i.get(ft[vt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=e.createTexture(),o.memory.textures++)}if(G.samples>0&&xt(G)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let vt=0;vt<ft.length;vt++){const Lt=ft[vt];Z.__webglColorRenderbuffer[vt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[vt]);const Pt=r.convert(Lt.format,Lt.colorSpace),dt=r.convert(Lt.type),Et=y(Lt.internalFormat,Pt,dt,Lt.colorSpace,G.isXRRenderTarget===!0),Gt=Ht(G);e.renderbufferStorageMultisample(e.RENDERBUFFER,Gt,Et,G.width,G.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+vt,e.RENDERBUFFER,Z.__webglColorRenderbuffer[vt])}e.bindRenderbuffer(e.RENDERBUFFER,null),G.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),et(Z.__webglDepthRenderbuffer,G,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(st){n.bindTexture(e.TEXTURE_CUBE_MAP,at.__webglTexture),$(e.TEXTURE_CUBE_MAP,P);for(let vt=0;vt<6;vt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Lt=0;Lt<P.mipmaps.length;Lt++)Q(Z.__webglFramebuffer[vt][Lt],G,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Lt);else Q(Z.__webglFramebuffer[vt],G,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(P)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ct){for(let vt=0,Lt=ft.length;vt<Lt;vt++){const Pt=ft[vt],dt=i.get(Pt);let Et=e.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Et=G.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Et,dt.__webglTexture),$(Et,Pt),Q(Z.__webglFramebuffer,G,Pt,e.COLOR_ATTACHMENT0+vt,Et,0),m(Pt)&&d(Et)}n.unbindTexture()}else{let vt=e.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(vt=G.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(vt,at.__webglTexture),$(vt,P),P.mipmaps&&P.mipmaps.length>0)for(let Lt=0;Lt<P.mipmaps.length;Lt++)Q(Z.__webglFramebuffer[Lt],G,P,e.COLOR_ATTACHMENT0,vt,Lt);else Q(Z.__webglFramebuffer,G,P,e.COLOR_ATTACHMENT0,vt,0);m(P)&&d(vt),n.unbindTexture()}G.depthBuffer&&ot(G)}function gt(G){const P=G.textures;for(let Z=0,at=P.length;Z<at;Z++){const ft=P[Z];if(m(ft)){const st=_(G),Ct=i.get(ft).__webglTexture;n.bindTexture(st,Ct),d(st),n.unbindTexture()}}}const _t=[],yt=[];function pt(G){if(G.samples>0){if(xt(G)===!1){const P=G.textures,Z=G.width,at=G.height;let ft=e.COLOR_BUFFER_BIT;const st=G.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ct=i.get(G),vt=P.length>1;if(vt)for(let Pt=0;Pt<P.length;Pt++)n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const Lt=G.texture.mipmaps;Lt&&Lt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Pt=0;Pt<P.length;Pt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(ft|=e.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(ft|=e.STENCIL_BUFFER_BIT)),vt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);const dt=i.get(P[Pt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,dt,0)}e.blitFramebuffer(0,0,Z,at,0,0,Z,at,ft,e.NEAREST),c===!0&&(_t.length=0,yt.length=0,_t.push(e.COLOR_ATTACHMENT0+Pt),G.depthBuffer&&G.resolveDepthBuffer===!1&&(_t.push(st),yt.push(st),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,yt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_t))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),vt)for(let Pt=0;Pt<P.length;Pt++){n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);const dt=i.get(P[Pt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.TEXTURE_2D,dt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){const P=G.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[P])}}}function Ht(G){return Math.min(s.maxSamples,G.samples)}function xt(G){const P=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Tt(G){const P=o.render.frame;h.get(G)!==P&&(h.set(G,P),G.update())}function $t(G,P){const Z=G.colorSpace,at=G.format,ft=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||Z!==es&&Z!==dr&&(ae.getTransfer(Z)===ue?(at!==Bn||ft!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),P}function qt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=U,this.rebindTextures=mt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=xt}function lM(e,t){function n(i,s=dr){let r;const o=ae.getTransfer(s);if(i===Yi)return e.UNSIGNED_BYTE;if(i===xu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Wp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===qp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===kp)return e.BYTE;if(i===Vp)return e.SHORT;if(i===$o)return e.UNSIGNED_SHORT;if(i===gu)return e.INT;if(i===ts)return e.UNSIGNED_INT;if(i===gi)return e.FLOAT;if(i===sa)return e.HALF_FLOAT;if(i===Xp)return e.ALPHA;if(i===$p)return e.RGB;if(i===Bn)return e.RGBA;if(i===jo)return e.DEPTH_COMPONENT;if(i===Ko)return e.DEPTH_STENCIL;if(i===Yp)return e.RED;if(i===yu)return e.RED_INTEGER;if(i===jp)return e.RG;if(i===_u)return e.RG_INTEGER;if(i===Mu)return e.RGBA_INTEGER;if(i===Ja||i===Qa||i===tl||i===el)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===fh||i===dh||i===ph)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mh||i===gh)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vh||i===yh||i===_h||i===Mh||i===bh||i===Sh||i===wh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ah)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rh)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ph)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ih)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lh||i===Dh||i===Uh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lh)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zh||i===Nh||i===Fh||i===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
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

}`;class uM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new c0(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Ki({vertexShader:cM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Re(new ca(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fM extends ao{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new uM,d={},_=n.getContextAttributes();let y=null,v=null;const M=[],E=[],w=new ie;let T=null;const b=new Un;b.viewport=new ye;const S=new Un;S.viewport=new ye;const A=[b,S],C=new Dx;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let X=M[V];return X===void 0&&(X=new wc,M[V]=X),X.getTargetRaySpace()},this.getControllerGrip=function(V){let X=M[V];return X===void 0&&(X=new wc,M[V]=X),X.getGripSpace()},this.getHand=function(V){let X=M[V];return X===void 0&&(X=new wc,M[V]=X),X.getHandSpace()};function B(V){const X=E.indexOf(V.inputSource);if(X===-1)return;const Q=M[X];Q!==void 0&&(Q.update(V.inputSource,V.frame,l||o),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let V=0;V<M.length;V++){const X=E[V];X!==null&&(E[V]=null,M[V].disconnect(X))}R=null,I=null,m.reset();for(const V in d)delete d[V];t.setRenderTarget(y),p=null,f=null,u=null,s=null,v=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,et=null,K=null;_.depth&&(K=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Q=_.stencil?Ko:jo,et=_.stencil?Yo:ts);const ot={colorFormat:n.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ns(f.textureWidth,f.textureHeight,{format:Bn,type:Yi,depthTexture:new l0(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ns(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(V){for(let X=0;X<V.removed.length;X++){const Q=V.removed[X],et=E.indexOf(Q);et>=0&&(E[et]=null,M[et].disconnect(Q))}for(let X=0;X<V.added.length;X++){const Q=V.added[X];let et=E.indexOf(Q);if(et===-1){for(let ot=0;ot<M.length;ot++)if(ot>=E.length){E.push(Q),et=ot;break}else if(E[ot]===null){E[ot]=Q,et=ot;break}if(et===-1)break}const K=M[et];K&&K.connect(Q)}}const U=new nt,N=new nt;function D(V,X,Q){U.setFromMatrixPosition(X.matrixWorld),N.setFromMatrixPosition(Q.matrixWorld);const et=U.distanceTo(N),K=X.projectionMatrix.elements,ot=Q.projectionMatrix.elements,mt=K[14]/(K[10]-1),F=K[14]/(K[10]+1),gt=(K[9]+1)/K[5],_t=(K[9]-1)/K[5],yt=(K[8]-1)/K[0],pt=(ot[8]+1)/ot[0],Ht=mt*yt,xt=mt*pt,Tt=et/(-yt+pt),$t=Tt*-yt;if(X.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX($t),V.translateZ(Tt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),K[10]===-1)V.projectionMatrix.copy(X.projectionMatrix),V.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const qt=mt+Tt,G=F+Tt,P=Ht-$t,Z=xt+(et-$t),at=gt*F/G*qt,ft=_t*F/G*qt;V.projectionMatrix.makePerspective(P,Z,at,ft,qt,G),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function k(V,X){X===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(X.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let X=V.near,Q=V.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),C.near=S.near=b.near=X,C.far=S.far=b.far=Q,(R!==C.near||I!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,I=C.far),C.layers.mask=V.layers.mask|6,b.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;const et=V.parent,K=C.cameras;k(C,et);for(let ot=0;ot<K.length;ot++)k(K[ot],et);K.length===2?D(C,b,S):C.projectionMatrix.copy(b.projectionMatrix),$(V,C,et)};function $(V,X,Q){Q===null?V.matrix.copy(X.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(X.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(X.projectionMatrix),V.projectionMatrixInverse.copy(X.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Bh*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(V){return d[V]};let q=null;function J(V,X){if(h=X.getViewerPose(l||o),g=X,h!==null){const Q=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let et=!1;Q.length!==C.cameras.length&&(C.cameras.length=0,et=!0);for(let F=0;F<Q.length;F++){const gt=Q[F];let _t=null;if(p!==null)_t=p.getViewport(gt);else{const pt=u.getViewSubImage(f,gt);_t=pt.viewport,F===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let yt=A[F];yt===void 0&&(yt=new Un,yt.layers.enable(F),yt.viewport=new ye,A[F]=yt),yt.matrix.fromArray(gt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(gt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(_t.x,_t.y,_t.width,_t.height),F===0&&(C.matrix.copy(yt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),et===!0&&C.cameras.push(yt)}const K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const F=u.getDepthInformation(Q[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(K&&K.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<Q.length;F++){const gt=Q[F].camera;if(gt){let _t=d[gt];_t||(_t=new c0,d[gt]=_t);const yt=u.getCameraImage(gt);_t.sourceTexture=yt}}}}for(let Q=0;Q<M.length;Q++){const et=E[Q],K=M[Q];et!==null&&K!==void 0&&K.update(et,X,l||o)}q&&q(V,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}const tt=new u0;tt.setAnimationLoop(J),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}}const Or=new ji,dM=new Ae;function pM(e,t){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,i0(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===un&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===un&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=t.get(d),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Or.copy(v),Or.x*=-1,Or.y*=-1,Or.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),m.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(Or)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mM(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const v=y.program;i.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));const M=y.program;i.updateUBOMapping(_,M);const E=t.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){const y=u();_.__bindingPointIndex=y;const v=e.createBuffer(),M=_.__size,E=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,M,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],v=_.uniforms,M=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let E=0,w=v.length;E<w;E++){const T=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,S=T.length;b<S;b++){const A=T[b];if(p(A,E,b,M)===!0){const C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value];let I=0;for(let B=0;B<R.length;B++){const O=R[B],H=x(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,C+I,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,C,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(_,y,v,M){const E=_.value,w=y+"_"+v;if(M[w]===void 0)return typeof E=="number"||typeof E=="boolean"?M[w]=E:M[w]=E.clone(),!0;{const T=M[w];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return M[w]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(_){const y=_.uniforms;let v=0;const M=16;for(let w=0,T=y.length;w<T;w++){const b=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,A=b.length;S<A;S++){const C=b[S],R=Array.isArray(C.value)?C.value:[C.value];for(let I=0,B=R.length;I<B;I++){const O=R[I],H=x(O),U=v%M,N=U%H.boundary,D=U+N;v+=N,D!==0&&M-D<H.storage&&(v+=M-D),C.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=H.storage}}}const E=v%M;return E>0&&(v+=M-E),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),e.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const _ in s)e.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class gM{constructor(t={}){const{canvas:n=Qg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const _=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=hn;let E=0,w=0,T=null,b=-1,S=null;const A=new ye,C=new ye;let R=null;const I=new ce(0);let B=0,O=n.width,H=n.height,U=1,N=null,D=null;const k=new ye(0,0,O,H),$=new ye(0,0,O,H);let q=!1;const J=new a0;let tt=!1,V=!1;const X=new Ae,Q=new nt,et=new ye,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function mt(){return T===null?U:1}let F=i;function gt(z,Y){return n.getContext(z,Y)}try{const z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${mu}`),n.addEventListener("webglcontextlost",ut,!1),n.addEventListener("webglcontextrestored",Mt,!1),n.addEventListener("webglcontextcreationerror",ct,!1),F===null){const Y="webgl2";if(F=gt(Y,z),F===null)throw gt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let _t,yt,pt,Ht,xt,Tt,$t,qt,G,P,Z,at,ft,st,Ct,vt,Lt,Pt,dt,Et,Gt,Ut,St,kt;function W(){_t=new T_(F),_t.init(),Ut=new lM(F,_t),yt=new y_(F,_t,t,Ut),pt=new oM(F,_t),yt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Ht=new C_(F),xt=new $1,Tt=new aM(F,_t,pt,xt,yt,Ut,Ht),$t=new M_(v),qt=new E_(v),G=new zx(F),St=new x_(F,G),P=new A_(F,G,Ht,St),Z=new I_(F,P,G,Ht),dt=new P_(F,yt,Tt),vt=new __(xt),at=new X1(v,$t,qt,_t,yt,St,vt),ft=new pM(v,xt),st=new j1,Ct=new eM(_t),Pt=new g_(v,$t,qt,pt,Z,p,c),Lt=new rM(v,Z,yt),kt=new mM(F,Ht,yt,pt),Et=new v_(F,_t,Ht),Gt=new R_(F,_t,Ht),Ht.programs=at.programs,v.capabilities=yt,v.extensions=_t,v.properties=xt,v.renderLists=st,v.shadowMap=Lt,v.state=pt,v.info=Ht}W();const ht=new fM(v,F);this.xr=ht,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const z=_t.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){const z=_t.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(z){z!==void 0&&(U=z,this.setSize(O,H,!1))},this.getSize=function(z){return z.set(O,H)},this.setSize=function(z,Y,it=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=z,H=Y,n.width=Math.floor(z*U),n.height=Math.floor(Y*U),it===!0&&(n.style.width=z+"px",n.style.height=Y+"px"),this.setViewport(0,0,z,Y)},this.getDrawingBufferSize=function(z){return z.set(O*U,H*U).floor()},this.setDrawingBufferSize=function(z,Y,it){O=z,H=Y,U=it,n.width=Math.floor(z*it),n.height=Math.floor(Y*it),this.setViewport(0,0,z,Y)},this.getCurrentViewport=function(z){return z.copy(A)},this.getViewport=function(z){return z.copy(k)},this.setViewport=function(z,Y,it,rt){z.isVector4?k.set(z.x,z.y,z.z,z.w):k.set(z,Y,it,rt),pt.viewport(A.copy(k).multiplyScalar(U).round())},this.getScissor=function(z){return z.copy($)},this.setScissor=function(z,Y,it,rt){z.isVector4?$.set(z.x,z.y,z.z,z.w):$.set(z,Y,it,rt),pt.scissor(C.copy($).multiplyScalar(U).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(z){pt.setScissorTest(q=z)},this.setOpaqueSort=function(z){N=z},this.setTransparentSort=function(z){D=z},this.getClearColor=function(z){return z.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(z=!0,Y=!0,it=!0){let rt=0;if(z){let j=!1;if(T!==null){const bt=T.texture.format;j=bt===Mu||bt===_u||bt===yu}if(j){const bt=T.texture.type,Rt=bt===Yi||bt===ts||bt===$o||bt===Yo||bt===xu||bt===vu,Ot=Pt.getClearColor(),zt=Pt.getClearAlpha(),Yt=Ot.r,jt=Ot.g,Vt=Ot.b;Rt?(g[0]=Yt,g[1]=jt,g[2]=Vt,g[3]=zt,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Yt,x[1]=jt,x[2]=Vt,x[3]=zt,F.clearBufferiv(F.COLOR,0,x))}else rt|=F.COLOR_BUFFER_BIT}Y&&(rt|=F.DEPTH_BUFFER_BIT),it&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ut,!1),n.removeEventListener("webglcontextrestored",Mt,!1),n.removeEventListener("webglcontextcreationerror",ct,!1),Pt.dispose(),st.dispose(),Ct.dispose(),xt.dispose(),$t.dispose(),qt.dispose(),Z.dispose(),St.dispose(),kt.dispose(),at.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Oe),ht.removeEventListener("sessionend",fs),kn.stop()};function ut(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const z=Ht.autoReset,Y=Lt.enabled,it=Lt.autoUpdate,rt=Lt.needsUpdate,j=Lt.type;W(),Ht.autoReset=z,Lt.enabled=Y,Lt.autoUpdate=it,Lt.needsUpdate=rt,Lt.type=j}function ct(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function lt(z){const Y=z.target;Y.removeEventListener("dispose",lt),wt(Y)}function wt(z){Bt(z),xt.remove(z)}function Bt(z){const Y=xt.get(z).programs;Y!==void 0&&(Y.forEach(function(it){at.releaseProgram(it)}),z.isShaderMaterial&&at.releaseShaderCache(z))}this.renderBufferDirect=function(z,Y,it,rt,j,bt){Y===null&&(Y=K);const Rt=j.isMesh&&j.matrixWorld.determinant()<0,Ot=Di(z,Y,it,rt,j);pt.setMaterial(rt,Rt);let zt=it.index,Yt=1;if(rt.wireframe===!0){if(zt=P.getWireframeAttribute(it),zt===void 0)return;Yt=2}const jt=it.drawRange,Vt=it.attributes.position;let ee=jt.start*Yt,he=(jt.start+jt.count)*Yt;bt!==null&&(ee=Math.max(ee,bt.start*Yt),he=Math.min(he,(bt.start+bt.count)*Yt)),zt!==null?(ee=Math.max(ee,0),he=Math.min(he,zt.count)):Vt!=null&&(ee=Math.max(ee,0),he=Math.min(he,Vt.count));const Se=he-ee;if(Se<0||Se===1/0)return;St.setup(j,rt,Ot,it,zt);let me,de=Et;if(zt!==null&&(me=G.get(zt),de=Gt,de.setIndex(me)),j.isMesh)rt.wireframe===!0?(pt.setLineWidth(rt.wireframeLinewidth*mt()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(j.isLine){let Xt=rt.linewidth;Xt===void 0&&(Xt=1),pt.setLineWidth(Xt*mt()),j.isLineSegments?de.setMode(F.LINES):j.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else j.isPoints?de.setMode(F.POINTS):j.isSprite&&de.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Zo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))de.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Xt=j._multiDrawStarts,_e=j._multiDrawCounts,se=j._multiDrawCount,dn=zt?G.get(zt).bytesPerElement:1,ds=xt.get(rt).currentProgram.getUniforms();for(let pn=0;pn<se;pn++)ds.setValue(F,"_gl_DrawID",pn),de.render(Xt[pn]/dn,_e[pn])}else if(j.isInstancedMesh)de.renderInstances(ee,Se,j.count);else if(it.isInstancedBufferGeometry){const Xt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,_e=Math.min(it.instanceCount,Xt);de.renderInstances(ee,Se,_e)}else de.render(ee,Se)};function Kt(z,Y,it){z.transparent===!0&&z.side===Nn&&z.forceSinglePass===!1?(z.side=un,z.needsUpdate=!0,Vn(z,Y,it),z.side=br,z.needsUpdate=!0,Vn(z,Y,it),z.side=Nn):Vn(z,Y,it)}this.compile=function(z,Y,it=null){it===null&&(it=z),d=Ct.get(it),d.init(Y),y.push(d),it.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),z!==it&&z.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();const rt=new Set;return z.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const bt=j.material;if(bt)if(Array.isArray(bt))for(let Rt=0;Rt<bt.length;Rt++){const Ot=bt[Rt];Kt(Ot,it,j),rt.add(Ot)}else Kt(bt,it,j),rt.add(bt)}),d=y.pop(),rt},this.compileAsync=function(z,Y,it=null){const rt=this.compile(z,Y,it);return new Promise(j=>{function bt(){if(rt.forEach(function(Rt){xt.get(Rt).currentProgram.isReady()&&rt.delete(Rt)}),rt.size===0){j(z);return}setTimeout(bt,10)}_t.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let te=null;function qe(z){te&&te(z)}function Oe(){kn.stop()}function fs(){kn.start()}const kn=new u0;kn.setAnimationLoop(qe),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(z){te=z,ht.setAnimationLoop(z),z===null?kn.stop():kn.start()},ht.addEventListener("sessionstart",Oe),ht.addEventListener("sessionend",fs),this.render=function(z,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Y),Y=ht.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,Y,T),d=Ct.get(z,y.length),d.init(Y),y.push(d),X.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(X,xi,Y.reversedDepth),V=this.localClippingEnabled,tt=vt.init(this.clippingPlanes,V),m=st.get(z,_.length),m.init(),_.push(m),ht.enabled===!0&&ht.isPresenting===!0){const bt=v.xr.getDepthSensingMesh();bt!==null&&Cr(bt,Y,-1/0,v.sortObjects)}Cr(z,Y,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(N,D),ot=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ot&&Pt.addToRenderList(m,z),this.info.render.frame++,tt===!0&&vt.beginShadows();const it=d.state.shadowsArray;Lt.render(it,z,Y),tt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=m.opaque,j=m.transmissive;if(d.setupLights(),Y.isArrayCamera){const bt=Y.cameras;if(j.length>0)for(let Rt=0,Ot=bt.length;Rt<Ot;Rt++){const zt=bt[Rt];Ir(rt,j,z,zt)}ot&&Pt.render(z);for(let Rt=0,Ot=bt.length;Rt<Ot;Rt++){const zt=bt[Rt];Pr(m,z,zt,zt.viewport)}}else j.length>0&&Ir(rt,j,z,Y),ot&&Pt.render(z),Pr(m,z,Y);T!==null&&w===0&&(Tt.updateMultisampleRenderTarget(T),Tt.updateRenderTargetMipmap(T)),z.isScene===!0&&z.onAfterRender(v,z,Y),St.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],tt===!0&&vt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Cr(z,Y,it,rt){if(z.visible===!1)return;if(z.layers.test(Y.layers)){if(z.isGroup)it=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Y);else if(z.isLight)d.pushLight(z),z.castShadow&&d.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||J.intersectsSprite(z)){rt&&et.setFromMatrixPosition(z.matrixWorld).applyMatrix4(X);const Rt=Z.update(z),Ot=z.material;Ot.visible&&m.push(z,Rt,Ot,it,et.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||J.intersectsObject(z))){const Rt=Z.update(z),Ot=z.material;if(rt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),et.copy(z.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),et.copy(Rt.boundingSphere.center)),et.applyMatrix4(z.matrixWorld).applyMatrix4(X)),Array.isArray(Ot)){const zt=Rt.groups;for(let Yt=0,jt=zt.length;Yt<jt;Yt++){const Vt=zt[Yt],ee=Ot[Vt.materialIndex];ee&&ee.visible&&m.push(z,Rt,ee,it,et.z,Vt)}}else Ot.visible&&m.push(z,Rt,Ot,it,et.z,null)}}const bt=z.children;for(let Rt=0,Ot=bt.length;Rt<Ot;Rt++)Cr(bt[Rt],Y,it,rt)}function Pr(z,Y,it,rt){const j=z.opaque,bt=z.transmissive,Rt=z.transparent;d.setupLightsView(it),tt===!0&&vt.setGlobalState(v.clippingPlanes,it),rt&&pt.viewport(A.copy(rt)),j.length>0&&Pi(j,Y,it),bt.length>0&&Pi(bt,Y,it),Rt.length>0&&Pi(Rt,Y,it),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ir(z,Y,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[rt.id]===void 0&&(d.state.transmissionRenderTarget[rt.id]=new ns(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?sa:Yi,minFilter:mr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const bt=d.state.transmissionRenderTarget[rt.id],Rt=rt.viewport||A;bt.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),zt=v.getActiveCubeFace(),Yt=v.getActiveMipmapLevel();v.setRenderTarget(bt),v.getClearColor(I),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),ot&&Pt.render(it);const jt=v.toneMapping;v.toneMapping=_r;const Vt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),d.setupLightsView(rt),tt===!0&&vt.setGlobalState(v.clippingPlanes,rt),Pi(z,it,rt),Tt.updateMultisampleRenderTarget(bt),Tt.updateRenderTargetMipmap(bt),_t.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Se=Y.length;he<Se;he++){const me=Y[he],de=me.object,Xt=me.geometry,_e=me.material,se=me.group;if(_e.side===Nn&&de.layers.test(rt.layers)){const dn=_e.side;_e.side=un,_e.needsUpdate=!0,tn(de,it,rt,Xt,_e,se),_e.side=dn,_e.needsUpdate=!0,ee=!0}}ee===!0&&(Tt.updateMultisampleRenderTarget(bt),Tt.updateRenderTargetMipmap(bt))}v.setRenderTarget(Ot,zt,Yt),v.setClearColor(I,B),Vt!==void 0&&(rt.viewport=Vt),v.toneMapping=jt}function Pi(z,Y,it){const rt=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,bt=z.length;j<bt;j++){const Rt=z[j],Ot=Rt.object,zt=Rt.geometry,Yt=Rt.group;let jt=Rt.material;jt.allowOverride===!0&&rt!==null&&(jt=rt),Ot.layers.test(it.layers)&&tn(Ot,Y,it,zt,jt,Yt)}}function tn(z,Y,it,rt,j,bt){z.onBeforeRender(v,Y,it,rt,j,bt),z.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),j.onBeforeRender(v,Y,it,rt,z,bt),j.transparent===!0&&j.side===Nn&&j.forceSinglePass===!1?(j.side=un,j.needsUpdate=!0,v.renderBufferDirect(it,Y,rt,j,z,bt),j.side=br,j.needsUpdate=!0,v.renderBufferDirect(it,Y,rt,j,z,bt),j.side=Nn):v.renderBufferDirect(it,Y,rt,j,z,bt),z.onAfterRender(v,Y,it,rt,j,bt)}function Vn(z,Y,it){Y.isScene!==!0&&(Y=K);const rt=xt.get(z),j=d.state.lights,bt=d.state.shadowsArray,Rt=j.state.version,Ot=at.getParameters(z,j.state,bt,Y,it),zt=at.getProgramCacheKey(Ot);let Yt=rt.programs;rt.environment=z.isMeshStandardMaterial?Y.environment:null,rt.fog=Y.fog,rt.envMap=(z.isMeshStandardMaterial?qt:$t).get(z.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&z.envMap===null?Y.environmentRotation:z.envMapRotation,Yt===void 0&&(z.addEventListener("dispose",lt),Yt=new Map,rt.programs=Yt);let jt=Yt.get(zt);if(jt!==void 0){if(rt.currentProgram===jt&&rt.lightsStateVersion===Rt)return Li(z,Ot),jt}else Ot.uniforms=at.getUniforms(z),z.onBeforeCompile(Ot,v),jt=at.acquireProgram(Ot,zt),Yt.set(zt,jt),rt.uniforms=Ot.uniforms;const Vt=rt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Vt.clippingPlanes=vt.uniform),Li(z,Ot),rt.needsLights=Xe(z),rt.lightsStateVersion=Rt,rt.needsLights&&(Vt.ambientLightColor.value=j.state.ambient,Vt.lightProbe.value=j.state.probe,Vt.directionalLights.value=j.state.directional,Vt.directionalLightShadows.value=j.state.directionalShadow,Vt.spotLights.value=j.state.spot,Vt.spotLightShadows.value=j.state.spotShadow,Vt.rectAreaLights.value=j.state.rectArea,Vt.ltc_1.value=j.state.rectAreaLTC1,Vt.ltc_2.value=j.state.rectAreaLTC2,Vt.pointLights.value=j.state.point,Vt.pointLightShadows.value=j.state.pointShadow,Vt.hemisphereLights.value=j.state.hemi,Vt.directionalShadowMap.value=j.state.directionalShadowMap,Vt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Vt.spotShadowMap.value=j.state.spotShadowMap,Vt.spotLightMatrix.value=j.state.spotLightMatrix,Vt.spotLightMap.value=j.state.spotLightMap,Vt.pointShadowMap.value=j.state.pointShadowMap,Vt.pointShadowMatrix.value=j.state.pointShadowMatrix),rt.currentProgram=jt,rt.uniformsList=null,jt}function Ii(z){if(z.uniformsList===null){const Y=z.currentProgram.getUniforms();z.uniformsList=nl.seqWithValue(Y.seq,z.uniforms)}return z.uniformsList}function Li(z,Y){const it=xt.get(z);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function Di(z,Y,it,rt,j){Y.isScene!==!0&&(Y=K),Tt.resetTextureUnits();const bt=Y.fog,Rt=rt.isMeshStandardMaterial?Y.environment:null,Ot=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:es,zt=(rt.isMeshStandardMaterial?qt:$t).get(rt.envMap||Rt),Yt=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,jt=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Vt=!!it.morphAttributes.position,ee=!!it.morphAttributes.normal,he=!!it.morphAttributes.color;let Se=_r;rt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Se=v.toneMapping);const me=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,de=me!==void 0?me.length:0,Xt=xt.get(rt),_e=d.state.lights;if(tt===!0&&(V===!0||z!==S)){const en=z===S&&rt.id===b;vt.setState(rt,z,en)}let se=!1;rt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==_e.state.version||Xt.outputColorSpace!==Ot||j.isBatchedMesh&&Xt.batching===!1||!j.isBatchedMesh&&Xt.batching===!0||j.isBatchedMesh&&Xt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xt.instancing===!1||!j.isInstancedMesh&&Xt.instancing===!0||j.isSkinnedMesh&&Xt.skinning===!1||!j.isSkinnedMesh&&Xt.skinning===!0||j.isInstancedMesh&&Xt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xt.instancingMorph===!1&&j.morphTexture!==null||Xt.envMap!==zt||rt.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==vt.numPlanes||Xt.numIntersection!==vt.numIntersection)||Xt.vertexAlphas!==Yt||Xt.vertexTangents!==jt||Xt.morphTargets!==Vt||Xt.morphNormals!==ee||Xt.morphColors!==he||Xt.toneMapping!==Se||Xt.morphTargetsCount!==de)&&(se=!0):(se=!0,Xt.__version=rt.version);let dn=Xt.currentProgram;se===!0&&(dn=Vn(rt,Y,j));let ds=!1,pn=!1,vo=!1;const Me=dn.getUniforms(),Cn=Xt.uniforms;if(pt.useProgram(dn.program)&&(ds=!0,pn=!0,vo=!0),rt.id!==b&&(b=rt.id,pn=!0),ds||S!==z){pt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",z.projectionMatrix),Me.setValue(F,"viewMatrix",z.matrixWorldInverse);const an=Me.map.cameraPosition;an!==void 0&&an.setValue(F,Q.setFromMatrixPosition(z.matrixWorld)),yt.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Me.setValue(F,"isOrthographic",z.isOrthographicCamera===!0),S!==z&&(S=z,pn=!0,vo=!0)}if(j.isSkinnedMesh){Me.setOptional(F,j,"bindMatrix"),Me.setOptional(F,j,"bindMatrixInverse");const en=j.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Me.setValue(F,"boneTexture",en.boneTexture,Tt))}j.isBatchedMesh&&(Me.setOptional(F,j,"batchingTexture"),Me.setValue(F,"batchingTexture",j._matricesTexture,Tt),Me.setOptional(F,j,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",j._indirectTexture,Tt),Me.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",j._colorsTexture,Tt));const Pn=it.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&dt.update(j,it,dn),(pn||Xt.receiveShadow!==j.receiveShadow)&&(Xt.receiveShadow=j.receiveShadow,Me.setValue(F,"receiveShadow",j.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Cn.envMap.value=zt,Cn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Y.environment!==null&&(Cn.envMapIntensity.value=Y.environmentIntensity),pn&&(Me.setValue(F,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&Rn(Cn,vo),bt&&rt.fog===!0&&ft.refreshFogUniforms(Cn,bt),ft.refreshMaterialUniforms(Cn,rt,U,H,d.state.transmissionRenderTarget[z.id]),nl.upload(F,Ii(Xt),Cn,Tt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(nl.upload(F,Ii(Xt),Cn,Tt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Me.setValue(F,"center",j.center),Me.setValue(F,"modelViewMatrix",j.modelViewMatrix),Me.setValue(F,"normalMatrix",j.normalMatrix),Me.setValue(F,"modelMatrix",j.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const en=rt.uniformsGroups;for(let an=0,tc=en.length;an<tc;an++){const Lr=en[an];kt.update(Lr,dn),kt.bind(Lr,dn)}}return dn}function Rn(z,Y){z.ambientLightColor.needsUpdate=Y,z.lightProbe.needsUpdate=Y,z.directionalLights.needsUpdate=Y,z.directionalLightShadows.needsUpdate=Y,z.pointLights.needsUpdate=Y,z.pointLightShadows.needsUpdate=Y,z.spotLights.needsUpdate=Y,z.spotLightShadows.needsUpdate=Y,z.rectAreaLights.needsUpdate=Y,z.hemisphereLights.needsUpdate=Y}function Xe(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(z,Y,it){const rt=xt.get(z);rt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),xt.get(z.texture).__webglTexture=Y,xt.get(z.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:it,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Y){const it=xt.get(z);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0};const $e=F.createFramebuffer();this.setRenderTarget=function(z,Y=0,it=0){T=z,E=Y,w=it;let rt=!0,j=null,bt=!1,Rt=!1;if(z){const zt=xt.get(z);if(zt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(zt.__webglFramebuffer===void 0)Tt.setupRenderTarget(z);else if(zt.__hasExternalTextures)Tt.rebindTextures(z,xt.get(z.texture).__webglTexture,xt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){const Vt=z.depthTexture;if(zt.__boundDepthTexture!==Vt){if(Vt!==null&&xt.has(Vt)&&(z.width!==Vt.image.width||z.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(z)}}const Yt=z.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Rt=!0);const jt=xt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(jt[Y])?j=jt[Y][it]:j=jt[Y],bt=!0):z.samples>0&&Tt.useMultisampledRTT(z)===!1?j=xt.get(z).__webglMultisampledFramebuffer:Array.isArray(jt)?j=jt[it]:j=jt,A.copy(z.viewport),C.copy(z.scissor),R=z.scissorTest}else A.copy(k).multiplyScalar(U).floor(),C.copy($).multiplyScalar(U).floor(),R=q;if(it!==0&&(j=$e),pt.bindFramebuffer(F.FRAMEBUFFER,j)&&rt&&pt.drawBuffers(z,j),pt.viewport(A),pt.scissor(C),pt.setScissorTest(R),bt){const zt=xt.get(z.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,zt.__webglTexture,it)}else if(Rt){const zt=Y;for(let Yt=0;Yt<z.textures.length;Yt++){const jt=xt.get(z.textures[Yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Yt,jt.__webglTexture,it,zt)}}else if(z!==null&&it!==0){const zt=xt.get(z.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,it)}b=-1},this.readRenderTargetPixels=function(z,Y,it,rt,j,bt,Rt,Ot=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=xt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt){pt.bindFramebuffer(F.FRAMEBUFFER,zt);try{const Yt=z.textures[Ot],jt=Yt.format,Vt=Yt.type;if(!yt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=z.width-rt&&it>=0&&it<=z.height-j&&(z.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(Y,it,rt,j,Ut.convert(jt),Ut.convert(Vt),bt))}finally{const Yt=T!==null?xt.get(T).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(z,Y,it,rt,j,bt,Rt,Ot=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=xt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt)if(Y>=0&&Y<=z.width-rt&&it>=0&&it<=z.height-j){pt.bindFramebuffer(F.FRAMEBUFFER,zt);const Yt=z.textures[Ot],jt=Yt.format,Vt=Yt.type;if(!yt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),z.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(Y,it,rt,j,Ut.convert(jt),Ut.convert(Vt),0);const he=T!==null?xt.get(T).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,he);const Se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tx(F,Se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.deleteBuffer(ee),F.deleteSync(Se),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Y=null,it=0){const rt=Math.pow(2,-it),j=Math.floor(z.image.width*rt),bt=Math.floor(z.image.height*rt),Rt=Y!==null?Y.x:0,Ot=Y!==null?Y.y:0;Tt.setTexture2D(z,0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,Rt,Ot,j,bt),pt.unbindTexture()};const ai=F.createFramebuffer(),cg=F.createFramebuffer();this.copyTextureToTexture=function(z,Y,it=null,rt=null,j=0,bt=null){bt===null&&(j!==0?(Zo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=j,j=0):bt=0);let Rt,Ot,zt,Yt,jt,Vt,ee,he,Se;const me=z.isCompressedTexture?z.mipmaps[bt]:z.image;if(it!==null)Rt=it.max.x-it.min.x,Ot=it.max.y-it.min.y,zt=it.isBox3?it.max.z-it.min.z:1,Yt=it.min.x,jt=it.min.y,Vt=it.isBox3?it.min.z:0;else{const Pn=Math.pow(2,-j);Rt=Math.floor(me.width*Pn),Ot=Math.floor(me.height*Pn),z.isDataArrayTexture?zt=me.depth:z.isData3DTexture?zt=Math.floor(me.depth*Pn):zt=1,Yt=0,jt=0,Vt=0}rt!==null?(ee=rt.x,he=rt.y,Se=rt.z):(ee=0,he=0,Se=0);const de=Ut.convert(Y.format),Xt=Ut.convert(Y.type);let _e;Y.isData3DTexture?(Tt.setTexture3D(Y,0),_e=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Tt.setTexture2DArray(Y,0),_e=F.TEXTURE_2D_ARRAY):(Tt.setTexture2D(Y,0),_e=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);const se=F.getParameter(F.UNPACK_ROW_LENGTH),dn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ds=F.getParameter(F.UNPACK_SKIP_PIXELS),pn=F.getParameter(F.UNPACK_SKIP_ROWS),vo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt);const Me=z.isDataArrayTexture||z.isData3DTexture,Cn=Y.isDataArrayTexture||Y.isData3DTexture;if(z.isDepthTexture){const Pn=xt.get(z),en=xt.get(Y),an=xt.get(Pn.__renderTarget),tc=xt.get(en.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,tc.__webglFramebuffer);for(let Lr=0;Lr<zt;Lr++)Me&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.get(z).__webglTexture,j,Vt+Lr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.get(Y).__webglTexture,bt,Se+Lr)),F.blitFramebuffer(Yt,jt,Rt,Ot,ee,he,Rt,Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||z.isRenderTargetTexture||xt.has(z)){const Pn=xt.get(z),en=xt.get(Y);pt.bindFramebuffer(F.READ_FRAMEBUFFER,ai),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,cg);for(let an=0;an<zt;an++)Me?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pn.__webglTexture,j,Vt+an):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pn.__webglTexture,j),Cn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,bt,Se+an):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,bt),j!==0?F.blitFramebuffer(Yt,jt,Rt,Ot,ee,he,Rt,Ot,F.COLOR_BUFFER_BIT,F.NEAREST):Cn?F.copyTexSubImage3D(_e,bt,ee,he,Se+an,Yt,jt,Rt,Ot):F.copyTexSubImage2D(_e,bt,ee,he,Yt,jt,Rt,Ot);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Cn?z.isDataTexture||z.isData3DTexture?F.texSubImage3D(_e,bt,ee,he,Se,Rt,Ot,zt,de,Xt,me.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(_e,bt,ee,he,Se,Rt,Ot,zt,de,me.data):F.texSubImage3D(_e,bt,ee,he,Se,Rt,Ot,zt,de,Xt,me):z.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,bt,ee,he,Rt,Ot,de,Xt,me.data):z.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,bt,ee,he,me.width,me.height,de,me.data):F.texSubImage2D(F.TEXTURE_2D,bt,ee,he,Rt,Ot,de,Xt,me);F.pixelStorei(F.UNPACK_ROW_LENGTH,se),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ds),F.pixelStorei(F.UNPACK_SKIP_ROWS,pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vo),bt===0&&Y.generateMipmaps&&F.generateMipmap(_e),pt.unbindTexture()},this.initRenderTarget=function(z){xt.get(z).__webglFramebuffer===void 0&&Tt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Tt.setTextureCube(z,0):z.isData3DTexture?Tt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Tt.setTexture2DArray(z,0):Tt.setTexture2D(z,0),pt.unbindTexture()},this.resetState=function(){E=0,w=0,T=null,pt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=ae._getUnpackColorSpace()}}const kh=6378137,hl=2*Math.PI*kh,Xi=Math.PI/180,Ge=e=>(e+180)/360,ke=e=>(1-Math.asinh(Math.tan(e*Xi))/Math.PI)/2,Ul=e=>e*360-180,is=e=>Math.atan(Math.sinh(Math.PI*(1-2*e)))/Xi,us=e=>hl*Math.cos(e*Xi),Si=e=>e-Math.round(e);function ii(e,t){const n=us(e.lat);return[Si(Ge(t.lon)-Ge(e.lon))*n,t.alt-e.alt,(ke(t.lat)-ke(e.lat))*n]}function Ne(e,t,n,i){let s=e.lon+t/(kh*Math.cos(e.lat*Xi))/Xi;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,e.lat-i/kh/Xi)),alt:e.alt+n}}const cd=(e,t)=>Math.hypot(...ii(e,t)),Gr=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],ur=(e,t)=>{const n=Math.sin(t/2);return[e[0]*n,e[1]*n,e[2]*n,Math.cos(t/2)]},il=e=>{const t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]};function Tu(e,t){const[n,i,s,r]=e,o=2*(i*t[2]-s*t[1]),a=2*(s*t[0]-n*t[2]),c=2*(n*t[1]-i*t[0]);return[t[0]+r*o+i*c-s*a,t[1]+r*a+s*o-n*c,t[2]+r*c+n*a-i*o]}const Hn=e=>Tu(e,[0,0,-1]),Vh=e=>Tu(e,[1,0,0]),g0=e=>Tu(e,[0,1,0]),rs=(e,t=0)=>Gr(ur([0,1,0],-e*Xi),ur([1,0,0],t*Xi)),Au=e=>{const t=Hn(e);return(Math.atan2(t[0],-t[2])/Xi+360)%360};function xM(e,t,n){const i=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]<0?-1:1;return il([e[0]+(t[0]*i-e[0])*n,e[1]+(t[1]*i-e[1])*n,e[2]+(t[2]*i-e[2])*n,e[3]+(t[3]*i-e[3])*n])}const bn=60,xn=1/bn,vM=9.81,yM={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},jn={stall:28,slow:36,cruise:95,full:130,boost:250},hd=4.5,_M=1.25,ud=3.4,MM=.5,bM=1.25,fd=.93,SM=.6,dd=1.6,pd=15,Ru=(e,t,n=jn.cruise)=>{const i=Hn(t);return{at:{...e},q:[...t],v:[i[0]*n,i[1]*n,i[2]*n],w:[0,0,0],down:!1,tick:0}},zl=e=>Math.hypot(...e.v);function wM(e,t,n){if(e.tick++,e.down)return[];const i=[];let s=zl(e),r=Hn(e.q),o=Vh(e.q);const a=g0(e.q),c=Math.max(.15,Math.min(1,(s-12)/(jn.slow-12))),l=Math.atan2(-o[1],a[1]);let h;Math.abs(t.roll)>fd?h=Math.sign(t.roll)*ud:Math.abs(l)<2&&Math.abs(r[1])<.94?h=Math.max(-2.6,Math.min(2.6,(t.roll*bM/fd-l)*(t.roll?3.2:1.6))):h=t.roll*ud;const u=[t.pitch*_M,h,t.yaw*MM],f=1-Math.exp(-xn*9);for(let M=0;M<3;M++)e.w[M]+=(u[M]*c-e.w[M])*f;if(e.q=Gr(e.q,Gr(Gr(ur([1,0,0],e.w[0]*xn),ur([0,0,1],-e.w[1]*xn)),ur([0,1,0],-e.w[2]*xn))),e.q=il(Gr(ur([0,1,0],o[1]*SM*c*xn*Math.sqrt(Math.max(0,1-r[1]*r[1]))),e.q)),s<jn.stall){r=Hn(e.q);const M=Math.hypot(r[0],r[2]);M>.05&&(e.q=il(Gr(ur([r[2]/M,0,-r[0]/M],(jn.stall-s)/jn.stall*1.4*xn*M),e.q)))}r=Hn(e.q),o=Vh(e.q);const p=t.brake?26:t.boost?jn.boost:jn.slow+(jn.full-jn.slow)*t.throttle;s=Math.max(4,s+((p-s)*(t.brake?.9:t.boost?.55:.32)-vM*r[1])*xn);const g=1-Math.exp(-xn*5*c);let x=[e.v[0]/s,e.v[1]/s,e.v[2]/s];x=[x[0]+(r[0]-x[0])*g,x[1]+(r[1]-x[1])*g,x[2]+(r[2]-x[2])*g];const m=Math.hypot(...x)||1;e.v=[x[0]/m*s,x[1]/m*s,x[2]/m*s];const d=n.ground(e.at.lon,e.at.lat),_=Ne(e.at,e.v[0]*xn,e.v[1]*xn,e.v[2]*xn),y=n.ground(_.lon,_.lat);if(e.at=_,y>-1/0&&_.alt<y+dd){const M=d>-1/0?(y-d)/xn:0;if(M-e.v[1]>pd)return e.down=!0,e.at.alt=Math.max(_.alt,y),i.push({type:"crash",into:"ground"}),i;e.at.alt=y+dd,e.v[1]=Math.max(e.v[1],Math.min(M,pd)),e.v[0]*=.998,e.v[2]*=.998;const w=Math.hypot(r[0],r[2])||1;r[1]<.02&&(e.q=il(Gr(ur([-r[2]/w,0,r[0]/w],1.2*xn),e.q))),i.push({type:"skim"})}const v=n.strike?.(e.at,o);if(v)if(v.kind==="landmark")e.down=!0,i.push({type:"crash",into:"landmark",name:v.name});else{for(let M=0;M<3;M++)e.v[M]*=.93;e.w[1]+=(e.tick&1?1:-1)*.7,i.push({type:"smash",strike:v})}return i}const Wh=1,EM=864e3,ul=1e7,x0=20,v0=1e3;class TM{constructor(t=10){this.hz=t}s=[];get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,n){this.s.push(t.lon,t.lat,t.alt,...n)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7}drop(t){this.s.splice(0,Math.max(0,t)*7)}clear(){this.s.length=0}pose(t){const n=t*7,i=this.s;return{at:{lon:i[n],lat:i[n+1],alt:i[n+2]},q:[i[n+3],i[n+4],i[n+5],i[n+6]]}}flight(){return AM(Array.from({length:this.n},(t,n)=>this.pose(n)),this.hz)}}function AM(e,t){const n=e.length,i={hz:t,n,lon:new Float64Array(n),lat:new Float64Array(n),alt:new Float64Array(n),q:new Float64Array(n*4)};return e.forEach((s,r)=>{i.lon[r]=s.at.lon,i.lat[r]=s.at.lat,i.alt[r]=s.at.alt,i.q.set(s.q,r*4)}),i}const fl=e=>Math.max(0,e.n-1)/e.hz,Mr=(e,t)=>({at:{lon:e.lon[t],lat:e.lat[t],alt:e.alt[t]},q:[e.q[t*4],e.q[t*4+1],e.q[t*4+2],e.q[t*4+3]]});function Lc(e,t,n){return t=Math.max(0,Math.min(e.n-1,Math.round(t))),n=Math.max(t,Math.min(e.n-1,Math.round(n))),{hz:e.hz,n:n-t+1,lon:e.lon.slice(t,n+1),lat:e.lat.slice(t,n+1),alt:e.alt.slice(t,n+1),q:e.q.slice(t*4,(n+1)*4)}}const Cu=(e,t)=>e-360*Math.round((e-t)/360);function wi(e,t){const n=Math.max(0,Math.min(e.n-1,t*e.hz)),i=Math.min(e.n-2,Math.floor(n));if(e.n<2)return Mr(e,0);const s=n-i,r=l=>{const h=l(i),u=l(i+1);return o(i?l(i-1):2*h-u,h,u,i+2<e.n?l(i+2):2*u-h)},o=(l,h,u,f)=>h+.5*s*(u-l+s*(2*l-5*h+4*u-f+s*(3*(h-u)+f-l))),a=e.lon[i],c=r(l=>Cu(e.lon[l],a));return{at:{lon:c>180?c-360:c<-180?c+360:c,lat:r(l=>e.lat[l]),alt:r(l=>e.alt[l])},q:xM(Mr(e,i).q,Mr(e,i+1).q,s)}}class RM{b=[];int(t){let n=t<0?-t*2-1:t*2;for(;n>=128;)this.b.push(n%128|128),n=Math.floor(n/128);this.b.push(n)}}class CM{constructor(t,n=0){this.b=t,this.at=n}int(){let t=0,n=1;for(let i=0;i<8;i++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*n,s<128)return t%2?-(t+1)/2:t/2;n*=128}throw new Error("flight: a number too long")}}function PM(e){const t=new RM;t.b.push(65,67,83,89,Wh),t.int(e.hz),t.int(e.n);const n=(r,o)=>{let a=0,c=0;for(let l=0;l<e.n;l++){const h=Math.round(r[l]*o),u=h-a;t.int(l>1?u-c:u),a=h,c=u}},i=Float64Array.from(e.lon);for(let r=1;r<e.n;r++)i[r]=Cu(i[r],i[r-1]);n(i,ul),n(e.lat,ul),n(e.alt,x0);const s=Float64Array.from(e.q);for(let r=1;r<e.n;r++){let o=0;for(let a=0;a<4;a++)o+=s[r*4+a]*s[r*4-4+a];if(o<0)for(let a=0;a<4;a++)s[r*4+a]*=-1}for(let r=0;r<4;r++){let o=0;for(let a=0;a<e.n;a++){const c=Math.round(s[a*4+r]*v0);t.int(c-o),o=c}}return Uint8Array.from(t.b)}function IM(e){if(e[0]!==65||e[1]!==67||e[2]!==83||e[3]!==89)throw new Error("flight: not one");if(e[4]!==Wh)throw new Error(`flight: version ${e[4]}, this game reads ${Wh}`);const t=new CM(e,5),n=t.int(),i=t.int();if(n<1||n>60||i<2||i>EM||i*7>e.length)throw new Error("flight: rate or count");const s=l=>{const h=new Float64Array(i);let u=0,f=0;for(let p=0;p<i;p++){const g=p>1?t.int()+f:t.int();u+=g,f=g,h[p]=u/l}return h},r=s(ul),o=s(ul),a=s(x0),c=new Float64Array(i*4);for(let l=0;l<4;l++){let h=0;for(let u=0;u<i;u++)h+=t.int(),c[u*4+l]=h/v0}for(let l=0;l<i;l++){r[l]=Cu(r[l],0);const h=Math.hypot(c[l*4],c[l*4+1],c[l*4+2],c[l*4+3]);if(!(Math.abs(o[l])<=85.1)||!(a[l]>-1e3&&a[l]<1e5)||!(h>.5&&h<2))throw new Error("flight: leaves the world");for(let u=0;u<4;u++)c[l*4+u]/=h}return{hz:n,n:i,lon:r,lat:o,alt:a,q:c}}const Oo=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],gr=e=>{const t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function y0(e,t){e=gr(e);let n=Oo(e,t);Math.hypot(...n)<1e-4&&(n=Oo(e,[1,0,0])),n=gr(n),t=Oo(n,e);const i=[n[0],t[0],-e[0],n[1],t[1],-e[1],n[2],t[2],-e[2]],s=i[0]+i[4]+i[8];if(s>0){const o=Math.sqrt(s+1)*2;return[(i[7]-i[5])/o,(i[2]-i[6])/o,(i[3]-i[1])/o,o/4]}if(i[0]>i[4]&&i[0]>i[8]){const o=Math.sqrt(1+i[0]-i[4]-i[8])*2;return[o/4,(i[1]+i[3])/o,(i[2]+i[6])/o,(i[7]-i[5])/o]}if(i[4]>i[8]){const o=Math.sqrt(1+i[4]-i[0]-i[8])*2;return[(i[1]+i[3])/o,o/4,(i[5]+i[7])/o,(i[2]-i[6])/o]}const r=Math.sqrt(1+i[8]-i[0]-i[4])*2;return[(i[2]+i[6])/r,(i[5]+i[7])/r,r/4,(i[3]-i[1])/r]}class _0{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;reset(){this.fresh=!0}see(t,n,i,s){const r=Hn(n),o=g0(n),a=o[1]>-.2&&Math.abs(r[1])<.85,c=a?gr([o[0]*.45,o[1]*.45+.55,o[2]*.45]):o,l=this.fresh?1:1-Math.exp(-s*5.5),h=this.fresh?1:1-Math.exp(-s*3.2);this.f=gr([0,1,2].map(m=>this.f[m]+(r[m]-this.f[m])*l)),this.u=gr([0,1,2].map(m=>this.u[m]+(c[m]-this.u[m])*h)),this.fast+=(Math.max(0,Math.min(1,(i-90)/160))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;const u=gr(Oo(this.f,this.u)),f=Oo(u,this.f),p=19+5*this.fast,g=5.2;return{at:Ne(t,-this.f[0]*p+f[0]*g,-this.f[1]*p+f[1]*g,-this.f[2]*p+f[2]*g),q:y0([this.f[0]-f[0]*.1,this.f[1]-f[1]*.1,this.f[2]-f[2]*.1],this.u),fov:62+16*this.fast}}}class LM{constructor(t,n){this.f=t,this.floor=n}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,n){const i=wi(this.f,t),s=fl(this.f);if(this.left-=n,!this.spot||this.left<=0||cd(this.spot,i.at)>900){this.n++,this.side=-this.side,this.left=3.6;const c=wi(this.f,Math.min(s,t+1.7)),l=Hn(c.q),h=Math.hypot(l[0],l[2])||1,u=[26,60,34,110][this.n%4],f=[4,22,-5,40][this.n%4];this.spot=Ne(c.at,-l[2]/h*u*this.side,f,l[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const r=Math.cos(this.spot.lat*Math.PI/180)*111319.49,o=gr([((i.at.lon-this.spot.lon+540)%360-180)*r,i.at.alt-this.spot.alt,-(i.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?o:gr([0,1,2].map(c=>this.aim[c]+(o[c]-this.aim[c])*(1-Math.exp(-n*14))));const a=cd(this.spot,i.at);return{at:this.spot,q:y0(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34/a)*360/Math.PI))}}}const An={uSun:{value:new nt(-.55,.42,.45).normalize()},uEye:{value:0},uTime:{value:0}},Ee=`precision highp float; precision highp int;
`,ho=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,oi=`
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
`,DM=Ee+ho+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,UM=Ee+oi+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n;
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,Pu=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}];function M0(e=Pu[0],t=0){const n=[],i=[],s=[],r=w=>{const T=new ce(w);return[T.r,T.g,T.b]},o=r(e.body),a=r(e.trim),c=r(e.belly),l=r(1054752),h=r(10133672),u=(w,T,b,S)=>{const A=n.length/3;n.push(...w,...T,...b);for(let C=0;C<3;C++)i.push(...S);s.push(A,A+1,A+2)},f=(w,T,b,S,A)=>{u(w,T,b,A),u(w,b,S,A)},p=[[-4.3,.05,.05,0],[-4.05,.42,.42,0],[-3.4,.62,.64,0],[-2.2,.66,.74,.02],[-.6,.6,.74,.05],[1.2,.44,.56,.12],[3,.24,.34,.22],[4.1,.08,.16,.3]],g=20,x=(w,T)=>{const b=T/g*Math.PI*2;return[Math.sin(b)*w[1],w[3]+Math.cos(b)*w[2],w[0]]};for(let w=0;w+1<p.length;w++)for(let T=0;T<g;T++){const b=Math.cos((T+.5)/g*Math.PI*2),S=w<2?a:b<-.35?c:Math.abs(b)<.28&&w>2?a:o;f(x(p[w],T),x(p[w+1],T),x(p[w+1],T+1),x(p[w],T+1),S)}const m=[[-1.7,.05,.05,.7],[-1.2,.34,.36,.72],[-.4,.38,.5,.72],[.5,.3,.36,.66],[1.3,.05,.05,.6]];for(let w=0;w+1<m.length;w++)for(let T=0;T<g;T++)f(x(m[w],T),x(m[w+1],T),x(m[w+1],T+1),x(m[w],T+1),l);const d=(w,T,b,S,A,C,R,I,B=!1)=>{const O=[[0,0],[.12,.8],[.35,1],[.7,.55],[1,0]],H=(N,D,k)=>{const $=b+(S-b)*N,q=A*$,J=[w[0]+(T[0]-w[0])*N,w[1]+(T[1]-w[1])*N,w[2]+(T[2]-w[2])*N],tt=O[D];return[J[0]+C[0]*tt[1]*q*k,J[1]+C[1]*tt[1]*q*k,J[2]+tt[0]*$]},U=6;for(let N=0;N<U;N++)for(let D=0;D<4;D++)for(const k of[1,-1])f(H(N/U,D,k),H(N/U,D+1,k),H((N+1)/U,D+1,k),H((N+1)/U,D,k),B&&N>=4||k<0?I:R);for(let N=0;N<4;N++)f(H(1,N,1),H(1,N+1,1),H(1,N+1,-1),H(1,N,-1),I)};for(const w of[-1,1])d([.4*w,-.25,-1.7],[4.5*w,.05,-1.35],1.75,.95,.07,[0,1,0],o,a,!0),d([.1*w,.3,3],[1.7*w,.34,3.35],1.05,.6,.05,[0,1,0],o,a);d([0,.35,2.7],[0,1.75,3.6],1.3,.62,.045,[1,0,0],a,a);for(const w of[-1,1])f([.1*w,0,-4.12],[.16*w,1.15,-4.1],[-.02*w,1.15,-4.13],[-.1*w,0,-4.14],h);const _=new We;_.setAttribute("position",new ve(n,3)),_.setAttribute("color",new ve(i,3)),_.setIndex(s),_.computeVertexNormals();const y=_.getAttribute("normal"),v=new Map;for(let w=0;w<n.length/3;w++){const T=`${n[w*3].toFixed(3)},${n[w*3+1].toFixed(3)},${n[w*3+2].toFixed(3)}`,b=v.get(T);b?b.push(w):v.set(T,[w])}const M=Float32Array.from(y.array);for(const w of v.values())for(const T of w){let b=0,S=0,A=0;for(const R of w)M[T*3]*M[R*3]+M[T*3+1]*M[R*3+1]+M[T*3+2]*M[R*3+2]>.6&&(b+=M[R*3],S+=M[R*3+1],A+=M[R*3+2]);const C=Math.hypot(b,S,A)||1;y.setXYZ(T,b/C,S/C,A/C)}const E=new Re(_,new ni({glslVersion:Tn,vertexShader:DM,fragmentShader:UM,side:Nn,transparent:t>0,depthWrite:t===0,uniforms:{...An,uGhost:{value:t}}}));return E.frustumCulled=!1,E.renderOrder=t?6:2,E}const qh=e=>({mx:Ge(e.lon),my:ke(e.lat),alt:e.alt,k:us(e.lat)});class zM{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=Ge(t.lon),this.my=ke(t.lat),this.alt=t.alt,this.k=us(t.lat)}see(t){return[Si(Ge(t.lon)-this.mx)*this.k,t.alt-this.alt,(ke(t.lat)-this.my)*this.k]}place(t,n){const i=this.k/n.k;t.position.set(Si(n.mx-this.mx)*this.k,n.alt-this.alt,(n.my-this.my)*this.k),t.scale.set(i,1,i)}}const dl=[{name:"rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]}],NM=3.2,Dc=48,FM=Ee+ho+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uNow, uFade;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vA; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(${NM.toFixed(1)}, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  vA = smoothstep(4.0, 26.0, d) * (1.0 - smoothstep(60000.0, 110000.0, d)) * uFade;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,OM=Ee+oi+`
uniform vec3 uBands[7]; uniform float uDone, uGlow; in vec3 vP; in float vX; in float vA; in float vT; out vec4 o;
void main() {
  float x = vX * 7.0, w = max(fwidth(x), 0.02), i = floor(x), e = clamp((fract(x) - 1.0 + w * 0.5) / w + 0.5, 0.0, 1.0);
  int a = int(clamp(i, 0.0, 6.0)), b = min(a + 1, 6);
  vec3 c = mix(uBands[a], uBands[b], fract(x) > 0.5 ? e : 0.0);
  // the part already flown burns, the rest waits
  float lit = vT < uDone ? 1.0 : 0.0; c *= 1.15 + uGlow * lit; c += vec3(0.5) * lit * uGlow * 0.4;
  float edge = smoothstep(0.0, 0.03 + fwidth(vX), vX) * smoothstep(0.0, 0.03 + fwidth(vX), 1.0 - vX);
  o = film(air(c, vP)); o.a = 0.9 * vA * edge;
}`;class ha{constructor(t=0){this.dye=t,this.mat=new ni({glslVersion:Tn,vertexShader:FM,fragmentShader:OM,transparent:!0,depthWrite:!1,side:Nn,uniforms:{...An,uPixel:{value:.001},uNow:{value:0},uFade:{value:1},uDone:{value:-1},uGlow:{value:0},uBands:{value:[]}}}),this.paint(t)}group=new Jn;mat;lengths=[];tail=[];from=0;static of(t,n){const i=new ha(n),s=[],r=3;for(let o=0;o<t.n-1;o++)for(let a=0;a<r;a++)s.push(a?wi(t,(o+a/r)/t.hz):Mr(t,o));s.push(Mr(t,t.n-1));for(let o=0;o<s.length-1;o+=Dc)i.length(s.slice(o,o+Dc+1),o/r/t.hz,1/r/t.hz);return i}paint(t){this.dye=t,this.mat.uniforms.uBands.value=(dl[t]??dl[0]).bands.map(n=>{const i=new ce(n);return new nt(i.r,i.g,i.b)})}length(t,n,i,s){const r=qh(t[0].at),o=[],a=[],c=[],l=[],h=new We;if(t.forEach((f,p)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*r.k,x=(qh(f.at).my-r.my)*r.k,m=f.at.alt-r.alt,d=Vh(f.q);for(const _ of[-1,1])o.push(g,m,x),a.push(...d),c.push(_,n+p*i);if(p){const _=p*2;l.push(_-2,_-1,_,_,_-1,_+1)}}),h.setAttribute("position",new ve(o,3)),h.setAttribute("wing",new ve(a,3)),h.setAttribute("at",new ve(c,2)),h.setIndex(l),h.computeBoundingSphere(),h.boundingSphere.radius+=200,s)return s.mesh.geometry.dispose(),s.mesh.geometry=h,s.anchor=r,s;const u={mesh:new Re(h,this.mat),anchor:r};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.lengths.push(u),u}push(t,n){this.tail.length>Dc/2&&(this.from+=this.tail.length-1,this.tail=[this.tail.at(-1)],this.open=null),this.tail.push({at:{...t.at},q:[...t.q]}),this.tail.length>1&&(this.open=this.length(this.tail,this.from/n,1/n,this.open??void 0))}open=null;clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.tail=[],this.from=0,this.open=null}update(t,n){this.mat.uniforms.uPixel.value=n;for(const i of this.lengths)t.place(i.mesh,i.anchor)}dispose(){this.clear(),this.mat.dispose()}}const Os=8,Nl=4,Xh=62,BM=38,HM=230,GM=16,kM=15,Uc=60,md=e=>{e.rng=e.rng+1831565813|0;let t=Math.imul(e.rng^e.rng>>>15,1|e.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function VM(e,t,n,i=1,s=0){const r=[];for(let o=0;o<Nl;o++)for(let a=0;a<Os;a++)r.push({row:o,col:a,alive:!0});return{over:e,floor:t,wave:i,saucers:r,x:0,way:1,down:0,bombs:[],next:60,rng:n|0,score:s,state:"on",tick:0}}const Jo=(e,t)=>Ne(e.over,(t.col-(Os-1)/2)*Xh+e.x,(Nl-1-t.row)*BM-e.down,0),pl=e=>e.saucers.reduce((t,n)=>t+(n.alive?1:0),0);function WM(e){if(e.state!=="on")return;e.tick++;const t=pl(e);if(!t){e.state="cleared";return}const n=(16+8*e.wave)*(1+2.6*(1-t/(Os*Nl))**2);e.x+=e.way*n/Uc;let i=0,s=1/0;for(const r of e.saucers)r.alive&&(i=Math.max(i,e.way*((r.col-(Os-1)/2)*Xh+e.x)),s=Math.min(s,Jo(e,r).alt));if(i>HM+(Os-1)/2*Xh&&(e.way=e.way>0?-1:1,e.down+=GM),s<e.floor){e.state="landed";return}if(--e.next<=0){const r=Math.floor(md(e)*Os),o=e.saucers.filter(a=>a.alive&&a.col===r).sort((a,c)=>c.row-a.row)[0];if(o){const a=Jo(e,o);e.bombs.push({at:{...a,alt:a.alt-6},v:30,age:0})}e.next=Math.round((40+md(e)*60)/(1+.25*e.wave))}for(const r of e.bombs)r.v=Math.min(110,r.v+9.81/Uc),r.at={...r.at,alt:r.at.alt-r.v/Uc},r.age++}function b0(e,t,n=kM){for(const i of e.saucers){if(!i.alive)continue;const s=ii(Jo(e,i),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<n)return i.alive=!1,e.score+=10*(Nl-i.row)*e.wave,i}return null}const qM=Ee+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",XM=Ee+oi+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = smoothstep(0.16, 0.08, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function gd(e,t){const n=new wu(e.map(([r,o])=>new ie(r,o)),t),i=n.getAttribute("position").count,s=new Float32Array(i*3);for(let r=0;r<i;r++){const o=e[r%e.length][2];s[r*3]=(o>>16&255)/255,s[r*3+1]=(o>>8&255)/255,s[r*3+2]=(o&255)/255}return n.setAttribute("color",new we(s,3)),n.deleteAttribute("uv"),n}class $M{group=new Jn;hulls=this.many(gd([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(gd([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,n){const i=new h0;i.index=t.index;for(const r of["position","normal","color"])i.setAttribute(r,t.getAttribute(r));i.setAttribute("at",new Hh(new Float32Array(n*4),4)),i.instanceCount=0;const s=new Re(i,new ni({glslVersion:Tn,vertexShader:qM,fragmentShader:XM,uniforms:{...An}}));return s.frustumCulled=!1,s}update(t,n,i){if(this.group.visible=!!t&&(pl(t)>0||t.bombs.length>0),!t)return;const s=(r,o)=>{const a=r.geometry.getAttribute("at"),c=Math.min(o.length,a.count);for(let l=0;l<c;l++){const h=n.see(o[l].at);a.setXYZW(l,h[0],h[1],h[2],o[l].s)}a.needsUpdate=!0,r.geometry.instanceCount=c};s(this.hulls,t.saucers.filter(r=>r.alive).map(r=>{const o=Jo(t,r);return o.alt+=Math.sin(i*2+r.col*.9+r.row)*1.6,{at:o,s:1}})),s(this.bombs,t.bombs.map(r=>({at:r.at,s:1.3})))}}const YM={race:60,trace:45},jM=220,KM=5;class ZM{constructor(t,n,i=YM[n]){this.flight=t,this.kind=n,this.tolerance=i;const s=t.n,r=Mr(t,0).at;this.mx=Ge(r.lon),this.my=ke(r.lat),this.k=us(r.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let o=0;o<s;o++)[this.x[o],this.y[o],this.z[o]]=this.here(Mr(t,o).at),o&&(this.along[o]=this.along[o-1]+Math.hypot(this.x[o]-this.x[o-1],this.y[o]-this.y[o-1],this.z[o]-this.z[o-1]));this.length=this.along[s-1],this.par=fl(t)}x;y;z;along;length;par;mx;my;k;here(t){return[Si(Ge(t.lon)-this.mx)*this.k,t.alt,(ke(t.lat)-this.my)*this.k]}nearest(t,n,i){const[s,r,o]=this.here(t),a=this.along;let c=0,l=a.length-1;for(;c<l-1;){const u=c+l>>1;a[u]<=n?c=u:l=u}let h={along:n,off:1/0};for(let u=c;u<a.length-1&&a[u]<=i;u++){const f=this.x[u],p=this.y[u],g=this.z[u],x=this.x[u+1]-f,m=this.y[u+1]-p,d=this.z[u+1]-g,_=x*x+m*m+d*d,y=a[u+1]-a[u],v=y?Math.max(0,(n-a[u])/y):0,M=y?Math.min(1,(i-a[u])/y):0,E=Math.max(v,Math.min(M,_?((s-f)*x+(r-p)*m+(o-g)*d)/_:0)),w=Math.hypot(f+x*E-s,p+m*E-r,g+d*E-o);w<h.off&&(h={along:a[u]+y*E,off:w})}return h}begins(t,n){const[i,s,r]=this.here(t);if(Math.hypot(i-this.x[0],s-this.y[0],r-this.z[0])>this.tolerance)return!1;const o=Hn(n),a=Math.min(this.flight.n-1,5),c=[this.x[a]-this.x[0],this.y[a]-this.y[0],this.z[a]-this.z[0]],l=Math.hypot(...c)||1;return(o[0]*c[0]+o[1]*c[1]+o[2]*c[2])/l>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,n){return this.kind==="race"?t.seconds<n.seconds:t.off<n.off}}class JM{constructor(t,n){this.course=t,this.hz=n}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;sum=0;away=0;get share(){return this.along/this.course.length}step(t){if(this.done||this.lost)return!1;this.ticks++;const n=this.course,i=n.nearest(t,this.along,Math.min(n.length,this.along+jM+this.away/this.hz*(n.length/Math.max(1,n.par))));return this.off=i.off,this.on=i.off<=n.tolerance,this.away=this.on?0:this.away+1,this.on?(this.sum+=i.off*(i.along-this.along),this.along=i.along,this.along<n.length-Math.min(8,n.length*.02)?!1:(this.done={seconds:this.ticks/this.hz,off:this.sum/Math.max(1,this.along)},!0)):(this.lost=this.away>KM*this.hz,!1)}}var He=Uint8Array,Sn=Uint16Array,Iu=Int32Array,Fl=new He([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ol=new He([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),$h=new He([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),S0=function(e,t){for(var n=new Sn(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var s=new Iu(n[30]),i=1;i<30;++i)for(var r=n[i];r<n[i+1];++r)s[r]=r-n[i]<<5|i;return{b:n,r:s}},w0=S0(Fl,2),E0=w0.b,Yh=w0.r;E0[28]=258,Yh[258]=28;var T0=S0(Ol,0),QM=T0.b,xd=T0.r,jh=new Sn(32768);for(var xe=0;xe<32768;++xe){var or=(xe&43690)>>1|(xe&21845)<<1;or=(or&52428)>>2|(or&13107)<<2,or=(or&61680)>>4|(or&3855)<<4,jh[xe]=((or&65280)>>8|(or&255)<<8)>>1}var yi=(function(e,t,n){for(var i=e.length,s=0,r=new Sn(t);s<i;++s)e[s]&&++r[e[s]-1];var o=new Sn(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(n){a=new Sn(1<<t);var c=15-t;for(s=0;s<i;++s)if(e[s])for(var l=s<<4|e[s],h=t-e[s],u=o[e[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[jh[u]>>c]=l}else for(a=new Sn(i),s=0;s<i;++s)e[s]&&(a[s]=jh[o[e[s]-1]++]>>15-e[s]);return a}),Sr=new He(288);for(var xe=0;xe<144;++xe)Sr[xe]=8;for(var xe=144;xe<256;++xe)Sr[xe]=9;for(var xe=256;xe<280;++xe)Sr[xe]=7;for(var xe=280;xe<288;++xe)Sr[xe]=8;var Qo=new He(32);for(var xe=0;xe<32;++xe)Qo[xe]=5;var tb=yi(Sr,9,0),eb=yi(Sr,9,1),nb=yi(Qo,5,0),ib=yi(Qo,5,1),zc=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},$n=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},Nc=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},Lu=function(e){return(e+7)/8|0},A0=function(e,t,n){return(n==null||n>e.length)&&(n=e.length),new He(e.subarray(t,n))},rb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Mn=function(e,t,n){var i=new Error(t||rb[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,Mn),!n)throw i;return i},Du=function(e,t,n,i){var s=e.length,r=i?i.length:0,o=s*8,a=!n,c=t.i,l=a||c!=2,h=t.f||0,u=t.p||0,f=t.b||0,p=t.l,g=t.d,x=t.m,m=t.n;if(!s||h&&!p)return a?new He(0):n.subarray(0,t.b||0);a&&(n=new He(s*3));var d=function(ot){var mt=n.length;if(ot>mt){var F=new He(Math.max(mt*2,ot));F.set(n),n=F}};do{if(!p){h=$n(e,u,1);var _=$n(e,u+1,3);if(u+=3,_)if(_==1)p=eb,g=ib,x=9,m=5;else if(_==2){var E=$n(e,u,31)+257,w=$n(e,u+10,15)+4,T=E+$n(e,u+5,31)+1;u+=14;for(var b=new He(T),S=new He(19),A=0;A<w;++A)S[$h[A]]=$n(e,u+A*3,7);u+=w*3;for(var C=zc(S),R=(1<<C)-1,I=yi(S,C,1),A=0;A<T;){var B=I[$n(e,u,R)];u+=B&15;var y=B>>4;if(y<16)b[A++]=y;else{var O=0,H=0;for(y==16?(H=3+$n(e,u,3),u+=2,O=b[A-1]):y==17?(H=3+$n(e,u,7),u+=3):y==18&&(H=11+$n(e,u,127),u+=7);H--;)b[A++]=O}}var U=b.subarray(0,E),N=b.subarray(E);x=zc(U),m=zc(N),p=yi(U,x,1),g=yi(N,m,1)}else Mn(1);else{var y=Lu(u)+4,v=e[y-4]|e[y-3]<<8,M=y+v;if(M>s){c&&Mn(0);break}l&&d(f+v),n.set(e.subarray(y,Math.min(M,y+n.length-f)),f),t.b=f+=v,t.p=u=M*8,t.f=h;continue}if(u>o){c&&Mn(0);break}}l&&d(f+131072);for(var D=(1<<x)-1,k=(1<<m)-1,$=u;;$=u){var O=p[Nc(e,u)&D],q=O>>4;if(u+=O&15,u>o){c&&Mn(0);break}if(O||Mn(2),q<256)n[f++]=q;else if(q==256){$=u,p=null;break}else{var J=q-254;if(q>264){var A=q-257,tt=Fl[A];J=$n(e,u,(1<<tt)-1)+E0[A],u+=tt}var V=g[Nc(e,u)&k],X=V>>4;V||Mn(3),u+=V&15;var N=QM[X];if(X>3){var tt=Ol[X];N+=Nc(e,u)&(1<<tt)-1,u+=tt}if(u>o){c&&Mn(0);break}l&&d(f+131072);var Q=f+J;if(f<N){var et=r-N,K=Math.min(N,Q);for(et+f<0&&Mn(3);f<K;++f)n[f]=i[et+f]}for(;f<Q;++f)n[f]=n[f-N]}}t.l=p,t.p=$,t.b=f,t.f=h,p&&(h=1,t.m=x,t.d=g,t.n=m)}while(!h&&(l||f<n.length));return f!=n.length&&a?A0(n,0,f):n.subarray(0,f)},Bi=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8},wo=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8,e[i+2]|=n>>16},Fc=function(e,t){for(var n=[],i=0;i<e.length;++i)e[i]&&n.push({s:i,f:e[i]});var s=n.length,r=n.slice();if(s<=1){var o=s&&n[0].s,a=new He(o+1);return a[o]=1,{t:a,l:1}}n.sort(function(E,w){return E.f-w.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],h=0,u=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=s-1;)c=n[n[h].f<n[f].f?h++:f++],l=n[h!=u&&n[h].f<n[f].f?h++:f++],n[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=r[0].s,i=1;i<s;++i)r[i].s>p&&(p=r[i].s);var g=new Sn(p+1),x=Kh(n[u-1],g,0);if(x>t){var i=0,m=0,d=x-t,_=1<<d;for(r.sort(function(w,T){return g[T.s]-g[w.s]||w.f-T.f});i<s;++i){var y=r[i].s;if(g[y]>t)m+=_-(1<<x-g[y]),g[y]=t;else break}for(m>>=d;m>0;){var v=r[i].s;g[v]<t?m-=1<<t-g[v]++-1:++i}for(;i>=0&&m;--i){var M=r[i].s;g[M]==t&&(--g[M],++m)}x=t}return{t:new He(g),l:x}},Kh=function(e,t,n){return e.s==-1?Math.max(Kh(e.l,t,n+1),Kh(e.r,t,n+1)):t[e.s]=n},vd=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Sn(++t),i=0,s=e[0],r=1,o=function(c){n[i++]=c},a=1;a<=t;++a)if(e[a]==s&&a!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=e[a]}return{c:n.subarray(0,i),n:t}},Eo=function(e,t){for(var n=0,i=0;i<t.length;++i)n+=e[i]*t[i];return n},R0=function(e,t,n){var i=n.length,s=Lu(t+2);e[s]=i,e[s+1]=i>>8,e[s+2]=e[s]^255,e[s+3]=e[s+1]^255;for(var r=0;r<i;++r)e[s+r+4]=n[r];return(s+4+i)*8},yd=function(e,t,n,i,s,r,o,a,c,l,h){Bi(t,h++,n),++s[256];for(var u=Fc(s,15),f=u.t,p=u.l,g=Fc(r,15),x=g.t,m=g.l,d=vd(f),_=d.c,y=d.n,v=vd(x),M=v.c,E=v.n,w=new Sn(19),T=0;T<_.length;++T)++w[_[T]&31];for(var T=0;T<M.length;++T)++w[M[T]&31];for(var b=Fc(w,7),S=b.t,A=b.l,C=19;C>4&&!S[$h[C-1]];--C);var R=l+5<<3,I=Eo(s,Sr)+Eo(r,Qo)+o,B=Eo(s,f)+Eo(r,x)+o+14+3*C+Eo(w,S)+2*w[16]+3*w[17]+7*w[18];if(c>=0&&R<=I&&R<=B)return R0(t,h,e.subarray(c,c+l));var O,H,U,N;if(Bi(t,h,1+(B<I)),h+=2,B<I){O=yi(f,p,0),H=f,U=yi(x,m,0),N=x;var D=yi(S,A,0);Bi(t,h,y-257),Bi(t,h+5,E-1),Bi(t,h+10,C-4),h+=14;for(var T=0;T<C;++T)Bi(t,h+3*T,S[$h[T]]);h+=3*C;for(var k=[_,M],$=0;$<2;++$)for(var q=k[$],T=0;T<q.length;++T){var J=q[T]&31;Bi(t,h,D[J]),h+=S[J],J>15&&(Bi(t,h,q[T]>>5&127),h+=q[T]>>12)}}else O=tb,H=Sr,U=nb,N=Qo;for(var T=0;T<a;++T){var tt=i[T];if(tt>255){var J=tt>>18&31;wo(t,h,O[J+257]),h+=H[J+257],J>7&&(Bi(t,h,tt>>23&31),h+=Fl[J]);var V=tt&31;wo(t,h,U[V]),h+=N[V],V>3&&(wo(t,h,tt>>5&8191),h+=Ol[V])}else wo(t,h,O[tt]),h+=H[tt]}return wo(t,h,O[256]),h+H[256]},sb=new Iu([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ob=new He(0),ab=function(e,t,n,i,s,r){var o=r.z==null?e.length:r.z,a=new He(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,h=(r.r||0)&7,u=r.w||0;if(t){h&&(c[0]=r.r>>3);for(var f=sb[t-1],p=f>>13,g=f&8191,x=(1<<n)-1,m=r.p||new Sn(32768),d=r.h||new Sn(x+1),_=Math.ceil(n/3),y=2*_,v=function(_t){return(e[_t]^e[_t+1]<<_^e[_t+2]<<y)&x},M=new Iu(25e3),E=new Sn(288),w=new Sn(32),T=0,b=0,S=r.i||0,A=0,C=u;S+2<o;++S){var R=v(S),I=S&32767,B=d[R];if(m[I]=B,d[R]=I,u<=S){var O=o-S;if((T>7e3||A>24576)&&(O>423||!l)){h=yd(e,c,0,M,E,w,b,A,C,S-C,h),A=T=b=0,C=S;for(var H=0;H<286;++H)E[H]=0;for(var H=0;H<30;++H)w[H]=0}var U=2,N=0,D=g,k=I-B&32767;if(O>2&&R==v(S-k))for(var $=Math.min(p,O)-1,q=Math.min(32767,S),J=Math.min(258,O);k<=q&&--D&&I!=B;){if(e[S+U]==e[S+U-k]){for(var tt=0;tt<J&&e[S+tt]==e[S+tt-k];++tt);if(tt>U){if(U=tt,N=k,tt>$)break;for(var V=Math.min(k,tt-2),X=0,H=0;H<V;++H){var Q=S-k+H&32767,et=m[Q],K=Q-et&32767;K>X&&(X=K,B=Q)}}}I=B,B=m[I],k+=I-B&32767}if(N){M[A++]=268435456|Yh[U]<<18|xd[N];var ot=Yh[U]&31,mt=xd[N]&31;b+=Fl[ot]+Ol[mt],++E[257+ot],++w[mt],u=S+U,++T}else M[A++]=e[S],++E[e[S]]}}for(S=Math.max(S,u);S<o;++S)M[A++]=e[S],++E[e[S]];h=yd(e,c,l,M,E,w,b,A,C,S-C,h),l||(r.r=h&7|c[h/8|0]<<3,h-=7,r.h=d,r.p=m,r.i=S)}else{for(var F=Math.max(o,u+l),S=u;S<F;S+=65535){var gt=S+65535;gt>=o&&(c[h/8|0]=l,gt=o),h=R0(c,h+1,e.subarray(S,gt))}r.i=o}return A0(a,0,i+Lu(h)+s)},lb=function(e,t,n,i,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),o=new He(r.length+e.length);o.set(r),o.set(e,r.length),e=o,s.w=r.length}return ab(e,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,s)},cb=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&Mn(6,"invalid gzip data");var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!e[n++]);return n+(t&2)},hb=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},ub=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&Mn(6,"invalid zlib data"),(e[1]>>5&1)==1&&Mn(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function C0(e,t){return lb(e,t||{},0,0)}function Uu(e,t){return Du(e,{i:2},t&&t.out,t&&t.dictionary)}function fb(e,t){var n=cb(e),i=e.length-n-8,s=hb(e);return(i<0||s>i*1032)&&Mn(6,"invalid gzip data"),Du(e.subarray(n,-8),{i:2},new He(s),t)}function db(e,t){return Du(e.subarray(ub(e),-4),{i:2},t,t)}function pb(e,t){return e[0]==31&&e[1]==139&&e[2]==8?fb(e,t):(e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31?Uu(e,t):db(e,t)}var mb=typeof TextDecoder<"u"&&new TextDecoder,gb=0;try{mb.decode(ob,{stream:!0}),gb=1}catch{}const Qn={name:60,by:24,message:280},Zh=1,P0=["race","trace","note"],xb=1<<20,qs=(e,t)=>[...String(e??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function zu(e){const t=new TextEncoder().encode(JSON.stringify([P0.indexOf(e.kind),qs(e.name,Qn.name),qs(e.by,Qn.by),qs(e.message,Qn.message),e.dye,e.day,...e.flight?[]:[e.at.lon,e.at.lat,e.at.alt]])),n=e.flight?PM(e.flight):new Uint8Array(0),i=new Uint8Array(3+t.length+n.length);return i[0]=Zh,i[1]=t.length&255,i[2]=t.length>>8,i.set(t,3),i.set(n,3+t.length),C0(i,{level:9})}function vb(e){const t=Uu(e,{out:new Uint8Array(xb)});if(t[0]!==Zh)throw new Error(`post: version ${t[0]}, this game reads ${Zh}`);const n=t[1]|t[2]<<8,i=JSON.parse(new TextDecoder().decode(t.subarray(3,3+n))),s=P0[i[0]];if(!Array.isArray(i)||!s)throw new Error("post: not one");const r=s==="note"?null:IM(t.slice(3+n)),o=(c,l,h)=>{if(typeof c!="number"||!(c>=l&&c<=h))throw new Error("post: a number out of range");return c},a=r?Mr(r,0).at:{lon:o(i[6],-180,180),lat:o(i[7],-85,85),alt:o(i[8],-1e3,1e5)};return{id:yb(e),kind:s,name:qs(i[1],Qn.name),by:qs(i[2],Qn.by),message:qs(i[3],Qn.message),dye:o(i[4],0,255),day:o(i[5],0,1e6),at:a,flight:r}}function yb(e){let t=0xcbf29ce484222325n;for(const n of e)t=(t^BigInt(n))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const I0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function _b(e){let t="";for(let n=0;n<e.length;n+=3){const i=e[n]<<16|(e[n+1]??0)<<8|(e[n+2]??0),s=Math.min(3,e.length-n);for(let r=0;r<=s;r++)t+=I0[i>>18-6*r&63]}return t}function Mb(e){const t=new Uint8Array(Math.floor(e.length*3/4));let n=0,i=0,s=0;for(const r of e){const o=I0.indexOf(r);if(o<0)throw new Error("link: a letter that is not ours");n=(n<<6|o)&16777215,i+=6,i>=8&&(i-=8,t[s++]=n>>i&255)}return t}class bb{constructor(t,n,i,s,r={win:window,doc:document}){this.pad=t,this.knob=n,this.button=i,this.onOdd=s,this.win=r.win,this.doc=r.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const o of["touchstart","touchend","touchcancel"])this.doc.addEventListener(o,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),i.addEventListener("pointerdown",this.onStompDown),i.addEventListener("pointerup",this.onStompUp),i.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let n=0;n<t.touches.length;n++){const i=t.touches[n].target;if(i===this.pad||this.pad.contains(i))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const n=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(n)&&this.pad.releasePointerCapture(n)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const n=this.pad.getBoundingClientRect();let i=(t.clientX-(n.left+n.width/2))/this.radius,s=(t.clientY-(n.top+n.height/2))/this.radius;const r=Math.hypot(i,s);r>1&&(i/=r,s/=r),this.x=i,this.y=-s,this.knob.style.transform=`translate(${i*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}class Sb{keys=new Set;held=new Set;stick;throttle=.6;pull=!0;fire=!1;onKey=()=>{};x=0;y=0;constructor(t){const n=r=>t.querySelector(r);this.stick=new bb(n("#stick"),n("#knob"),document.createElement("button"));const i=r=>/^(INPUT|TEXTAREA|SELECT)$/.test(r.target?.tagName??"");window.addEventListener("keydown",r=>{i(r)||r.metaKey||r.ctrlKey||r.altKey||(/^(Arrow|Space)/.test(r.code)&&r.preventDefault(),r.repeat||this.onKey(r.code),this.keys.add(r.code))}),window.addEventListener("keyup",r=>this.keys.delete(r.code));const s=()=>{this.keys.clear(),this.held.clear()};window.addEventListener("blur",s),document.addEventListener("visibilitychange",()=>{document.hidden&&s()});for(const r of t.querySelectorAll("[data-hold]")){const o=r.dataset.hold;r.addEventListener("pointerdown",a=>{a.preventDefault(),this.held.add(o),r.classList.add("on");try{r.setPointerCapture(a.pointerId)}catch{}});for(const a of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(a,()=>{this.held.delete(o),r.classList.remove("on")});r.addEventListener("contextmenu",a=>a.preventDefault())}}read(t){const n=(...g)=>g.some(x=>this.keys.has(x)),i=this.stick.sample(),s={...yM};let r=(n("ArrowRight","KeyD")?1:0)-(n("ArrowLeft","KeyA")?1:0),o=(n("ArrowUp","KeyW")?1:0)-(n("ArrowDown","KeyS")?1:0),a=(n("KeyE")?1:0)-(n("KeyQ")?1:0),c=(n("KeyC")?1:0)-(n("KeyZ")?1:0),l=n("ShiftLeft","ShiftRight")||this.held.has("boost"),h=n("KeyX")||this.held.has("brake"),u=n("Space","KeyF")||this.held.has("fire");n("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),n("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7);if(this.x+=(r*.9-this.x)*f,this.y+=(o-this.y)*f,r=this.x,o=this.y,i.confidence){const g=x=>Math.sign(x)*Math.abs(x)**1.5;r=g(i.x),o=g(i.y)}const p=[...navigator.getGamepads?.()??[]].find(g=>g?.connected);if(p){const g=(d=0)=>Math.abs(d)<.12?0:d,x=g(p.axes[0]),m=g(p.axes[1]);(x||m)&&(r=x*.92,o=-m),c||=g(p.axes[2]),a||=(p.buttons[5]?.pressed?1:0)-(p.buttons[4]?.pressed?1:0),l||=(p.buttons[7]?.value??0)>.3,h||=(p.buttons[6]?.value??0)>.3,u||=!!p.buttons[0]?.pressed}return s.roll=a||Math.max(-1,Math.min(1,r)),s.pitch=this.pull?-o:o,s.yaw=c,s.throttle=this.throttle,s.boost=l,s.brake=h,this.fire=u,s}}const _d=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}];class wb{tiles=new Map;cut(t,n,i){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const r=Math.round(i*10),o=s.get(n);return o!==void 0&&o<=r?!1:(s.set(n,r),!0)}topOf(t,n){const i=this.tiles.get(t)?.get(n);return i===void 0?void 0:i/10}merge(t,n){for(const[i,s]of n)this.cut(t,i,s/10)}get count(){let t=0;for(const n of this.tiles.values())t+=n.size;return t}clear(){this.tiles.clear()}}const Eb=e=>C0(new TextEncoder().encode([...e].sort((t,n)=>t[0]<n[0]?-1:1).map(([t,n])=>`${t} ${n}`).join(`
`)));function Tb(e){const t=new Map;for(const n of new TextDecoder().decode(Uu(e,{out:new Uint8Array(4<<20)})).split(`
`)){const i=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(n);i&&t.set(i[1],Math.min(t.get(i[1])??1/0,Number(i[2])))}return t}const Ab="airconseeyell",Rb=["posts","best","scars"];let Cb=null;const Pb=()=>Cb??=new Promise((e,t)=>{const n=indexedDB.open(Ab,1);n.onupgradeneeded=()=>{for(const i of Rb)n.result.createObjectStore(i)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Hi=async(e,t,n)=>{const i=await Pb();return new Promise((s,r)=>{const o=n(i.transaction(e,t).objectStore(e));o.onsuccess=()=>s(o.result),o.onerror=()=>r(o.error)})},_i={posts:async()=>await Hi("posts","readonly",e=>e.getAll()),keepPost:(e,t)=>Hi("posts","readwrite",n=>n.put(t,e)),dropPost:e=>Hi("posts","readwrite",t=>t.delete(e)),best:async()=>{const[e,t]=[await Hi("best","readonly",n=>n.getAllKeys()),await Hi("best","readonly",n=>n.getAll())];return new Map(e.map((n,i)=>[String(n),t[i]]))},keepBest:(e,t)=>Hi("best","readwrite",n=>n.put(t,e)),scars:async e=>{const t=await Hi("scars","readonly",n=>n.get(e));return t?Tb(t):null},keepScars:(e,t)=>Hi("scars","readwrite",n=>n.put(Eb(t),e)),dropScars:()=>Hi("scars","readwrite",e=>e.clear())},Md="acsy.",Mi={get:(e,t)=>{try{return localStorage.getItem(Md+e)??t}catch{return t}},set:(e,t)=>{try{localStorage.setItem(Md+e,t)}catch{}}},Wt=0,bd=1,Bo=2,Ib=3,L0=4,Sd=5,Je=[{id:0,name:"empty",score:0,color:0,interior:0,brittle:0,density:0},{id:1,name:"brick",score:1,color:10115644,interior:12092522,brittle:.7,density:.8},{id:2,name:"concrete",score:1.5,color:10197909,interior:9210500,brittle:.5,density:1},{id:3,name:"glass",score:.5,color:8370134,interior:12180714,brittle:1,density:.5},{id:4,name:"steel",score:2,color:6122360,interior:4871520,brittle:.15,density:1},{id:5,name:"stucco",score:.8,color:14273456,interior:15327180,brittle:.8,density:.45}],wd=24,D0=480,Nt=1,De=32,Lb=60,le=1/Lb,Db=100,Ub=1.5,U0=(e,t)=>Math.max(Db,Ub*e)*t,zb=.1,Nb=.6,Fb=(e,t,n,i)=>i>0&&e<=i*n&&t<=Nb*n,Ob=e=>!!e.lm&&!e.id.startsWith("ap:"),Bb=/office|commercial|retail|supermarket|hotel|apartments|residential|house|dormitory|hospital|medical|parking|garage|roof|canopy|industrial|warehouse|service|college|university|terminal|concourse|hangar|cargo|control_tower/;function Hb(e){const t=e.length-1;if(t<3)return 0;let n=0,i=0,s=0,r=0;for(let o=0;o<t;o++)n+=e[o][0]*e[o+1][1]-e[o+1][0]*e[o][1],i+=e[o][0]/t,s+=e[o][1]/t;if(n=Math.abs(n/2),n>260||n<=0)return 0;for(let o=0;o<t;o++){const a=e[o][0]-i,c=e[o][1]-s;r=Math.max(r,a*a+c*c)}return n/r>=1.5?Math.sqrt(n):0}const Gb=(e,t)=>e>=(t<=11?3.5:4.5)*t;function kb(e,t){if(e.lm||Bb.test(e.c??""))return!1;const n=e.h??0;if(Math.max(n,e.h??0)<25||e.f&&(e.h??0)/e.f<5||/glass|metal|steel|alumin/.test(e.fm??""))return!1;const i=Hb(e.r);return i>0?Gb(e.h??0,i):!1}function Vb(e){let t=e+1831565813|0,n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,{value:((n^n>>>14)>>>0)/4294967296,state:t}}function re(e,t=0,n=1){const i=Vb(e.rngState);return e.rngState=i.state,t+(n-t)*i.value}const Oa=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Wb=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function qb(e){const t=e.p,n=e.n,i=t.length/3/n,s=[],r=[],o=[];for(let l=0;l<t.length;l+=3)s.push([t[l],t[l+1],t[l+2]]),r.push([0,0,0]);const a=(l,h,u)=>{const f=Wb(Oa(s[h],s[l]),Oa(s[u],s[l]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){o.push([l,h,u]);for(const p of[l,h,u])for(let g=0;g<3;g++)r[p][g]+=f[g]}};for(let l=0;l+1<i;l++)for(let h=0;h+1<n;h++){const u=l*n+h,f=u+1,p=u+n+1,g=u+n,x=Math.hypot(...Oa(s[u],s[p])),m=Math.hypot(...Oa(s[f],s[g]));x<=m?(a(u,f,p),a(u,p,g)):(a(u,f,g),a(f,p,g))}const c=new Map;return s.forEach((l,h)=>{const u=l.map(p=>Math.round(p*1e3)).join(),f=c.get(u);if(f)for(let p=0;p<3;p++)f[p]+=r[h][p];else c.set(u,[...r[h]])}),s.forEach((l,h)=>{const u=c.get(l.map(p=>Math.round(p*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;r[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n,m:i,at:s,nr:r,tris:o}}function Xb(e,t,n,i,s,r){const o=s[0]-i[0],a=s[1]-i[1],c=s[2]-i[2],l=r[0]-i[0],h=r[1]-i[1],u=r[2]-i[2],f=e-i[0],p=t-i[1],g=n-i[2],x=o*f+a*p+c*g,m=l*f+h*p+u*g,d=(O,H)=>{const U=f-o*O-l*H,N=p-a*O-h*H,D=g-c*O-u*H;return U*U+N*N+D*D};if(x<=0&&m<=0)return d(0,0);const _=e-s[0],y=t-s[1],v=n-s[2],M=o*_+a*y+c*v,E=l*_+h*y+u*v;if(M>=0&&E<=M)return d(1,0);const w=x*E-M*m;if(w<=0&&x>=0&&M<=0)return d(x/(x-M),0);const T=e-r[0],b=t-r[1],S=n-r[2],A=o*T+a*b+c*S,C=l*T+h*b+u*S;if(C>=0&&A<=C)return d(0,1);const R=A*m-x*C;if(R<=0&&m>=0&&C<=0)return d(0,m/(m-C));const I=M*C-A*E;if(I<=0&&E-M>=0&&A-C>=0){const O=(E-M)/(E-M+(A-C));return d(1-O,O)}const B=1/(I+R+w);return d(R*B,w*B)}function $b(e){const t=qb(e),n=e.hz??.2,i=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let r=0;r<t.tris.length;r+=6){const o=t.tris.slice(r,r+6).map(([c,l,h])=>[t.at[c],t.at[l],t.at[h]]),a=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const c of o)for(const l of c)for(let h=0;h<3;h++)a[h]=Math.min(a[h],l[h]-n),a[h+3]=Math.max(a[h+3],l[h]+n);for(let c=0;c<3;c++)i[c]=Math.min(i[c],a[c]),i[c+3]=Math.max(i[c+3],a[c+3]);s.push({bb:a,t:o})}return{bb:i,d:(r,o,a)=>{let c=1/0;for(const l of s){const h=l.bb,u=Math.max(h[0]-r,r-h[3],0),f=Math.max(h[1]-o,o-h[4],0),p=Math.max(h[2]-a,a-h[5],0);if(!(u*u+f*f+p*p>c))for(const[g,x,m]of l.t){const d=Xb(r,o,a,g,x,m);d<c&&(c=d)}}return Math.sqrt(c)-n}}}const Ed=new WeakMap;function Yb(e){return e.mesh==="prims"?.03:Math.max(.03,e.res/2)}const z0=2;function Jh(e,t,n,i){const s=Math.abs(e)-n,r=Math.abs(t)-i,o=s>0?s:0,a=r>0?r:0;return Math.sqrt(o*o+a*a)+Math.min(Math.max(s,r),0)}function N0(e,t,n,i){const s=Math.hypot(e/n,t/i),r=Math.hypot(e/(n*n),t/(i*i));return r<1e-9?-Math.min(n,i):s*(s-1)/r}function jb(e,t,n){const i=Math.sqrt(3);let s=Math.abs(e)-n,r=t+n/i;if(s+i*r>0){const o=(s-i*r)/2,a=(-i*s-r)/2;s=o,r=a}return s-=Math.min(Math.max(s,-2*n),0),-Math.sqrt(s*s+r*r)*Math.sign(r)}function Td(e,t,n,i){let s=1/0,r=!1;for(let o=0,a=t-1;o<t;a=o++){const c=e[a*2],l=e[a*2+1],h=e[o*2],u=e[o*2+1],f=h-c,p=u-l,g=n-c,x=i-l,m=Math.max(0,Math.min(1,(g*f+x*p)/(f*f+p*p||1))),d=g-f*m,_=x-p*m,y=d*d+_*_;y<s&&(s=y),l>i!=u>i&&n<f*(i-l)/(p||1e-12)+c&&(r=!r)}return r?-Math.sqrt(s):Math.sqrt(s)}const Kb=e=>{const t=Math.min(1,Math.abs(e));return t*t*Math.sqrt(t)};function Ad(e,t,n,i){const s=2*Math.PI/i,r=Math.sqrt(e*e+t*t);let o=Math.atan2(t,e);o-=s*Math.floor(o/s)+s/2;const a=r*Math.sin(o),c=r*Math.cos(o);return{d:c-n*Math.cos(s/2),t:c>1e-6?a/(c*Math.tan(s/2)):0}}function Zb(e,t,n,i,s,r){const o=e.yaw??0,a=Math.cos(o),c=Math.sin(o),l=e.lift,h=e.s==="round",u=e.n??0;if(o)for(let m=0;m<n;m++){const d=t[m*5+1],_=t[m*5+2],y=t[m*5+3],v=t[m*5+4],M=h?Math.max(y,v):Math.abs(a)*y+Math.abs(c)*v,E=h?M:Math.abs(c)*y+Math.abs(a)*v;s=m?[Math.min(s[0],d-M),Math.min(s[1],_-E),s[2],Math.max(s[3],d+M),Math.max(s[4],_+E),s[5]]:[d-M,_-E,s[2],d+M,_+E,s[5]]}if(l)for(let m=0;m<n;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+l[m])];const f=t[0],p=t[(n-1)*5],g=m=>{let d=0;for(;d+2<n&&m>t[(d+1)*5];)d++;return[d,Math.min(1,Math.max(0,(m-t[d*5])/Math.max(1e-6,t[(d+1)*5]-t[d*5])))]},x=(m,d)=>{let _=f+d*l[0];if(m<=_)return m-d*l[0];for(let y=0;y+1<n;y++){const v=t[y*5],M=t[(y+1)*5],E=M+d*l[y+1];if(m<=E&&E>_)return v+(M-v)*(m-_)/(E-_);_=E}return m-d*l[n-1]};return{sub:e.sub===1,k:e.k??0,look:e.look??0,bb:r(s),d:(m,d,_)=>{let y=l?x(_,1):_;for(let v=l?0:4;;v++){const[M,E]=g(y),w=O=>t[M*5+O]+(t[(M+1)*5+O]-t[M*5+O])*E,T=m-w(1),b=d-w(2),S=w(3),A=w(4),C=a*T+c*b,R=-c*T+a*b;if(v<4){const O=Math.abs(C)/Math.max(.001,S),H=Math.abs(R)/Math.max(.001,A),U=u?Ad(C,R*S/Math.max(.001,A),S,u):null,N=Kb(U?U.t:Math.max(O,H)>1e-6?Math.min(O,H)/Math.max(O,H):0),D=U?1+U.d/Math.max(.001,S*Math.cos(Math.PI/u)):Math.max(O,H);y=x(_,N*Math.min(1,Math.max(0,D)));continue}const I=u&&u<16?Ad(C,R*S/Math.max(.001,A),S,u).d*Math.min(1,A/Math.max(.001,S)):h?N0(C,R,S,A):Jh(C,R,S,A),B=Do(I*i[M],Math.max(f-y,y-p));return B>0&&i[M]<.5?Math.max(B,Bs(s,m,d,_)):B}}}}function Do(e,t){return t>0?e>0?Math.sqrt(e*e+t*t):t:e>t?e:t}function Jb(e){const t=Qb(e),n=e.cut;if(!n?.length)return t;const i=t.d;let s=t.bb[5];for(const[r,o,a,c]of n)a>.05&&(s=Math.min(s,(c-Math.min(r*t.bb[0],r*t.bb[3])-Math.min(o*t.bb[1],o*t.bb[4]))/a));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(r,o,a)=>{let c=i(r,o,a);for(let l=0;l<n.length;l++){const h=n[l],u=h[0]*r+h[1]*o+h[2]*a-h[3];u>c&&(c=u)}return c}}}function Qb(e){const t=e.k??0,n=e.look??0,i=e.sub===1,s=e.round??0,r=y=>[y[0]-t,y[1]-t,y[2]-t,y[3]+t,y[4]+t,y[5]+t];if(e.t==="box"){const[y,v,M]=e.c,[E,w,T]=e.e,b=e.yaw??0,S=Math.cos(b),A=Math.sin(b),C=Math.abs(S)*E+Math.abs(A)*w,R=Math.abs(A)*E+Math.abs(S)*w;return{sub:i,k:t,look:n,bb:r([y-C,v-R,M-T,y+C,v+R,M+T]),d:(I,B,O)=>{const H=I-y,U=B-v,N=S*H+A*U,D=-A*H+S*U,k=Math.abs(N)-E,$=Math.abs(D)-w,q=Math.abs(O-M)-T;return Math.hypot(Math.max(k,0),Math.max($,0),Math.max(q,0))+Math.min(Math.max(k,$,q),0)}}}if(e.t==="patch"){const y=$b(e);return{sub:i,k:t,look:n,bb:r(y.bb),d:y.d}}if(e.t==="slab"){const[y,v,M]=e.c,[E,w,T]=e.e,b=e.a,S=Math.hypot(b[0],b[1],b[2])||1,A=e.roll??0,C=[b[0]/S,b[1]/S,b[2]/S];let R=[-C[1],C[0],0];const I=Math.hypot(R[0],R[1]);R=I<1e-6?[0,1,0]:[R[0]/I,R[1]/I,0];const B=[C[1]*R[2]-C[2]*R[1],C[2]*R[0]-C[0]*R[2],C[0]*R[1]-C[1]*R[0]],O=Math.cos(A),H=Math.sin(A),U=[0,1,2].map(k=>O*R[k]+H*B[k]),N=[0,1,2].map(k=>-H*R[k]+O*B[k]),D=[0,1,2].map(k=>Math.abs(C[k])*E+Math.abs(U[k])*w+Math.abs(N[k])*T);return{sub:i,k:t,look:n,bb:r([y-D[0],v-D[1],M-D[2],y+D[0],v+D[1],M+D[2]]),d:(k,$,q)=>{const J=k-y,tt=$-v,V=q-M,X=Math.abs(J*C[0]+tt*C[1]+V*C[2])-E,Q=Math.abs(J*U[0]+tt*U[1]+V*U[2])-w,et=Math.abs(J*N[0]+tt*N[1]+V*N[2])-T;return Math.hypot(Math.max(X,0),Math.max(Q,0),Math.max(et,0))+Math.min(Math.max(X,Q,et),0)}}}if(e.t==="ell"){const[y,v,M]=e.c,[E,w,T]=e.e;return{sub:i,k:t,look:n,bb:r([y-E,v-w,M-T,y+E,v+w,M+T]),d:(b,S,A)=>{const C=b-y,R=S-v,I=A-M,B=Math.hypot(C/E,R/w,I/T),O=Math.hypot(C/(E*E),R/(w*w),I/(T*T));return O<1e-9?-Math.min(E,w,T):B*(B-1)/O}}}if(e.t==="loft"){const y=e.p,v=y.length/5;let M=[1/0,1/0,y[0],-1/0,-1/0,y[(v-1)*5]];for(let b=0;b<v;b++){const S=y[b*5+1],A=y[b*5+2],C=y[b*5+3],R=y[b*5+4];M=[Math.min(M[0],S-C),Math.min(M[1],A-R),M[2],Math.max(M[3],S+C),Math.max(M[4],A+R),M[5]]}const E=[];for(let b=0;b+1<v;b++){const S=Math.max(1e-6,y[(b+1)*5]-y[b*5]);let A=0;for(const[C,R]of[[1,3],[2,4]]){const I=y[b*5+C]-y[b*5+R],B=y[(b+1)*5+C]-y[(b+1)*5+R],O=y[b*5+C]+y[b*5+R],H=y[(b+1)*5+C]+y[(b+1)*5+R];A=Math.max(A,Math.abs(B-I)/S,Math.abs(H-O)/S)}E.push(1/Math.sqrt(1+A*A))}const w=y[0],T=y[(v-1)*5];return e.lift||e.n||e.yaw?Zb(e,y,v,E,M,r):{sub:i,k:t,look:n,bb:r(M),d:(b,S,A)=>{let C=0;for(;C+2<v&&A>y[(C+1)*5];)C++;const R=y[C*5],I=y[(C+1)*5],B=Math.min(1,Math.max(0,(A-R)/Math.max(1e-6,I-R))),O=q=>y[C*5+q]+(y[(C+1)*5+q]-y[C*5+q])*B,H=b-O(1),U=S-O(2),N=O(3),D=O(4),k=(e.s==="round"?N0(H,U,N,D):Jh(H,U,N-s,D-s)-s)*E[C],$=Do(k,Math.max(w-A,A-T));return $>0&&E[C]<.5?Math.max($,Bs(M,b,S,A)):$}}}if(e.t==="prism"){const y=e.p,v=y.length/2,[M,E]=e.z;let w=[1/0,1/0,M,-1/0,-1/0,E];for(let b=0;b<v;b++)w=[Math.min(w[0],y[b*2]),Math.min(w[1],y[b*2+1]),M,Math.max(w[3],y[b*2]),Math.max(w[4],y[b*2+1]),E];const T=e.q;if(T){let b=0;for(let C=0;C<v;C++)w=[Math.min(w[0],T[C*2]),Math.min(w[1],T[C*2+1]),M,Math.max(w[3],T[C*2]),Math.max(w[4],T[C*2+1]),E];for(let C=0,R=v-1;C<v;R=C++)for(const I of[y,T]){const B=I[C*2]-I[R*2],O=I[C*2+1]-I[R*2+1],H=Math.hypot(B,O);if(!(H<1e-6))for(const U of[C,R])b=Math.max(b,Math.abs((T[U*2]-y[U*2])*O-(T[U*2+1]-y[U*2+1])*B)/H/Math.max(1e-6,E-M))}const S=1/Math.sqrt(1+b*b),A=new Float64Array(v*2);return{sub:i,k:t,look:n,bb:r(w),d:(C,R,I)=>{const B=Math.min(1,Math.max(0,(I-M)/(E-M)));for(let H=0;H<v*2;H++)A[H]=y[H]+(T[H]-y[H])*B;const O=Do(Td(A,v,C,R)*S,Math.max(M-I,I-E));return O>0&&S<.5?Math.max(O,Bs(w,C,R,I)):O}}}return{sub:i,k:t,look:n,bb:r(w),d:(b,S,A)=>Do(Td(y,v,b,S),Math.max(M-A,A-E))}}const o=e.p,a=o.length/4,c=e.s??"square",l=e.hz??0,h=e.frame==="local",u=y=>c==="rect"?Math.hypot(y,l):y*(c==="square"?1.42:c==="tri"?1.16:1);let f=o[(a-1)*4]-o[0],p=o[(a-1)*4+1]-o[1],g=Math.hypot(f,p);g<1e-6&&(f=1,p=0,g=1);const x=[p/g,-f/g,0],m=[];for(let y=0;y+1<a;y++){const v=o[y*4],M=o[y*4+1],E=o[y*4+2],w=o[y*4+4]-v,T=o[y*4+5]-M,b=o[y*4+6]-E,S=Math.hypot(w,T,b);if(S<1e-6)continue;const A=w/S,C=T/S,R=b/S,I=Math.hypot(A,C),B=h&&I>.001?[C/I,-A/I,0]:x,O=B[0]*A+B[1]*C;let H=[B[0]-O*A,B[1]-O*C,-O*R];const U=Math.hypot(H[0],H[1],H[2])||1;H=H.map(D=>D/U);const N=[H[1]*R-H[2]*C,H[2]*A-H[0]*R,H[0]*C-H[1]*A];m.push({ax:v,ay:M,az:E,tx:A,ty:C,tz:R,len:S,ra:o[y*4+3],rb:o[y*4+7],s1:H,s2:N,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let y=0;y+1<m.length;y++){const v=m[y],M=m[y+1],E=Math.max(-1,Math.min(1,v.tx*M.tx+v.ty*M.ty+v.tz*M.tz)),w=Math.acos(E)/2,T=u(v.rb)*Math.tan(Math.min(w,1.2));v.e1=T,M.e0=T}for(const y of m){const v=u(Math.max(y.ra,y.rb)),M=y.ax+y.tx*(y.len+y.e1),E=y.ay+y.ty*(y.len+y.e1),w=y.az+y.tz*(y.len+y.e1),T=y.ax-y.tx*y.e0,b=y.ay-y.ty*y.e0,S=y.az-y.tz*y.e0;y.bb=[Math.min(T,M)-v,Math.min(b,E)-v,Math.min(S,w)-v,Math.max(T,M)+v,Math.max(b,E)+v,Math.max(S,w)+v]}let d=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let y=0;y<a;y++){const v=u(o[y*4+3]);d=[Math.min(d[0],o[y*4]-v),Math.min(d[1],o[y*4+1]-v),Math.min(d[2],o[y*4+2]-v),Math.max(d[3],o[y*4]+v),Math.max(d[4],o[y*4+1]+v),Math.max(d[5],o[y*4+2]+v)]}for(const y of m)for(let v=0;v<3;v++)d[v]=Math.min(d[v],y.bb[v]),d[v+3]=Math.max(d[v+3],y.bb[v+3]);const _=[];for(let y=0;y<m.length;y+=8){const v=m.slice(y,y+8),M=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const E of v)for(let w=0;w<3;w++)M[w]=Math.min(M[w],E.bb[w]),M[w+3]=Math.max(M[w+3],E.bb[w+3]);_.push({bb:M,segs:v})}return{sub:i,k:t,look:n,bb:r(d),d:(y,v,M)=>{let E=1/0;for(let w=0;w<_.length;w++){const T=_[w];if(!(Bs(T.bb,y,v,M)>=E))for(let b=0;b<T.segs.length;b++){const S=T.segs[b];if(E<1e9&&Bs(S.bb,y,v,M)>=E)continue;const A=y-S.ax,C=v-S.ay,R=M-S.az,I=A*S.tx+C*S.ty+R*S.tz,B=Math.min(1,Math.max(0,I/S.len)),O=S.ra+(S.rb-S.ra)*B;let H;if(c==="round"){const U=A-S.tx*B*S.len,N=C-S.ty*B*S.len,D=R-S.tz*B*S.len;H=Math.sqrt(U*U+N*N+D*D)-O}else{const U=A*S.s1[0]+C*S.s1[1]+R*S.s1[2],N=A*S.s2[0]+C*S.s2[1]+R*S.s2[2],D=(c==="tri"?jb(U,N,O-s*1.732):Jh(U,N,O-s,(c==="rect"?l:O)-s))-s;H=Do(D,Math.max(-I-S.e0,I-S.len-S.e1))}H<E&&(E=H)}}return E}}}function Nu(e){let t=Ed.get(e);if(t)return t;const n=e.prims.map(Jb),i=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const a of n)if(!a.sub)for(let c=0;c<3;c++)i[c]=Math.min(i[c],a.bb[c]),i[c+3]=Math.max(i[c+3],a.bb[c+3]);i[2]=Math.max(i[2],-z0);const s=e.clip,r=e.whole?[...e.whole]:[...i];let o;if(s){const a=Yb(e);o=[s[0]-a,s[1]-a,s[2]+a,s[3]+a],i[0]=Math.max(i[0],o[0]),i[1]=Math.max(i[1],o[1]),i[3]=Math.min(i[3],o[2]),i[4]=Math.min(i[4],o[3])}return t={prims:n,bb:i,exact:e.prims.every(a=>a.t!=="ell"&&!a.lift&&!(a.t!=="tube"&&a.k)),...s?{clip:s,draw:o,whole:r}:{}},Ed.set(e,t),t}function Bs(e,t,n,i){const s=e[0]-t>0?e[0]-t:t-e[3]>0?t-e[3]:0,r=e[1]-n>0?e[1]-n:n-e[4]>0?n-e[4]:0,o=e[2]-i>0?e[2]-i:i-e[5]>0?i-e[5]:0;return Math.sqrt(s*s+r*r+o*o)}function tS(e,t,n,i,s){const r=Uo(e,t,n,i),o=e.draw;return o?Math.max(r,o[0]-t,t-o[2],o[1]-n,n-o[3]):r}function Uo(e,t,n,i,s){let r=1e9;for(const o of e.prims){const a=Bs(o.bb,t,n,i);if(o.sub){if(a>Math.abs(r)+o.k)continue;const l=-o.d(t,n,i);if(o.k>0){const h=Math.max(o.k-Math.abs(r-l),0)/o.k;r=Math.max(r,l)+h*h*o.k/4}else r=Math.max(r,l);continue}if(a>r+o.k)continue;const c=o.d(t,n,i);if(o.k>0){const l=Math.max(o.k-Math.abs(r-c),0)/o.k;r=Math.min(r,c)-l*l*o.k/4}else r=Math.min(r,c)}return Math.max(r,-(i+z0))}function eS(e,t,n,i,s,r,o,a){let c=a;for(const h of e.prims)c+=h.k;const l=e.prims.filter(h=>{const u=h.bb,f=Math.max(0,u[0]-s,t-u[3]),p=Math.max(0,u[1]-r,n-u[4]),g=Math.max(0,u[2]-o,i-u[5]);return f*f+p*p+g*g<=c*c});return l.length===e.prims.length?e:l.some(h=>!h.sub)?{...e,prims:l}:null}function nS(e,t,n){const i=t-e.x,s=n-e.y,r=Math.cos(e.yaw),o=Math.sin(e.yaw);return[i*r+s*o,-i*o+s*r]}function iS(e,t,n){const i=Math.cos(e.yaw),s=Math.sin(e.yaw);return[e.x+t*i-n*s,e.y+t*s+n*i]}function F0(e,t,n,i){const s=Nu(e),[r,o]=nS(e,t,n);return r<s.bb[0]||o<s.bb[1]||i<0||r>s.bb[3]||o>s.bb[4]||i>s.bb[5]?!1:tS(s,r,o,i)<0}const rS=[[0,0,0],[.5,.5,0],[.5,0,.5],[0,.5,.5]],Oc=.4,sS=.2;function To(e,t,n,i,s){let r=Math.imul(e,2654435761)^Math.imul(t,2246822519)^Math.imul(n,3266489917)^Math.imul(i,668265263)^s;return r=Math.imul(r^r>>>15,739982445),r=Math.imul(r^r>>>12,695872825),(r^r>>>15)>>>0}const Ba=e=>e/4294967296;function Bl(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function to(e,t,n,i,s){return O0(e,t,n,i,s)}const uo=4096,oS=uo-1,Rs=new Int32Array(uo*3),Rd=new Uint32Array(uo),Cd=new Uint8Array(uo),Xs=new Float64Array(uo*12),Qh=new Float64Array(uo*4);function aS(e,t,n,i){const s=To(e,t,n,16,i)&oS,r=s*3;if(Cd[s]&&Rs[r]===e&&Rs[r+1]===t&&Rs[r+2]===n&&Rd[s]===i)return s;Cd[s]=1,Rs[r]=e,Rs[r+1]=t,Rs[r+2]=n,Rd[s]=i;for(let o=0;o<4;o++){const a=To(e,t,n,o,i);if(Ba(a)<sS){Qh[s*4+o]=-1;continue}const c=rS[o],l=s*12+o*3;Qh[s*4+o]=a,Xs[l]=e+c[0]+(Ba(To(e,t,n,o+4,i))-.5)*Oc,Xs[l+1]=t+c[1]+(Ba(To(e,t,n,o+8,i))-.5)*Oc,Xs[l+2]=n+c[2]+(Ba(To(e,t,n,o+12,i))-.5)*Oc}return s}function O0(e,t,n,i,s,r){const o=e/i,a=t/i,c=n/i,l=Math.floor(o),h=Math.floor(a),u=Math.floor(c);let f=1/0,p=0;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++){const d=aS(l+m,h+x,u+g,s);for(let _=0;_<4;_++){const y=Qh[d*4+_];if(y<0)continue;const v=d*12+_*3,M=Xs[v],E=Xs[v+1],w=Xs[v+2],T=(M-o)*(M-o)+(E-a)*(E-a)+(w-c)*(w-c);T<f&&(f=T,p=y,r&&(r[0]=M*i,r[1]=E*i,r[2]=w*i))}}return p}const ui=255;function Fu(e,t,n=0,i=0,s=e.nx-1,r=e.ny-1){n=Math.max(0,n),i=Math.max(0,i),s=Math.min(e.nx-1,s),r=Math.min(e.ny-1,r);const{nx:o,ny:a,nz:c,mat:l}=e,h=o*a,u=[],f=(p,g)=>{(u[p]??=[]).push(g)};for(let p=i;p<=r;p++)for(let g=n;g<=s;g++){let x=e.zb,m=!0;if(e.feet){let d=0;for(;d<c&&l[g+o*(p+a*d)]===Wt;)d++;d<c&&e.feet[g+o*(p+a*d)]?x=d:m=!1}for(let d=0;d<c;d++){const _=g+o*(p+a*d);if(l[_]===Wt){t[_]=ui,d>=x&&(m=!1);continue}if(d<x){t[_]=0;continue}m?(t[_]=0,f(0,_)):t[_]=ui}}for(let p=0;p<c;p++)for(let g=i;g<=r;g++)for(let x=n;x<=s;x++){const m=x+o*(g+a*p);if(l[m]===Wt||t[m]===0)continue;let d=ui;if(x===n&&x>0){const _=m-1;l[_]!==Wt&&(d=Math.min(d,t[_]+1))}if(x===s&&x<o-1){const _=m+1;l[_]!==Wt&&(d=Math.min(d,t[_]+1))}if(g===i&&g>0){const _=m-o;l[_]!==Wt&&(d=Math.min(d,t[_]+1))}if(g===r&&g<a-1){const _=m+o;l[_]!==Wt&&(d=Math.min(d,t[_]+1))}d<ui-1&&(t[m]=d,f(d,m))}for(let p=0;p<ui-1;p++){const g=u[p];if(g)for(let x=0;x<g.length;x++){const m=g[x];if(t[m]!==p)continue;const d=m%o,_=Math.floor(m/o)%a,y=Math.floor(m/h);if(y>0){const v=m-h;l[v]!==Wt&&t[v]>p&&(t[v]=p,g.push(v))}if(y<c-1){const v=m+h;l[v]!==Wt&&t[v]>p&&(t[v]=p,g.push(v))}if(!(p+1>=ui-1)){if(d>n){const v=m-1;l[v]!==Wt&&t[v]>p+1&&(t[v]=p+1,f(p+1,v))}if(d<s){const v=m+1;l[v]!==Wt&&t[v]>p+1&&(t[v]=p+1,f(p+1,v))}if(_>i){const v=m-o;l[v]!==Wt&&t[v]>p+1&&(t[v]=p+1,f(p+1,v))}if(_<r){const v=m+o;l[v]!==Wt&&t[v]>p+1&&(t[v]=p+1,f(p+1,v))}}}}}function lS(e){switch(e){case"gabled":case"saltbox":return"gable";case"hipped":return"hip";case"half_hipped":return"half";case"skillion":return"lean";case"mansard":return"mansard";case"gambrel":return"gambrel";default:return null}}const ze=(e,t,n,i)=>e*i-t*n,Kn=(e,t,n)=>e+(t-e)*n,Ou={mansard:.72,gambrel:.62},Hs=.5;function cS(e,t){return e==="lean"?Math.min(.2*t,4):e==="hip"?Math.min(.35*t,4+.1*t):e==="mansard"?Math.min(.45*t,3.5+.06*t):e==="gambrel"?Math.min(.48*t,4+.12*t):Math.min(.42*t,5+.12*t)}function hS(e){const t=lS(e.s),n=e.h-e.m;if(!t||!(n>.6))return null;const i=e.r.length>1&&e.r[0][0]===e.r[e.r.length-1][0]&&e.r[0][1]===e.r[e.r.length-1][1]?e.r.slice(0,-1):e.r;if(i.length<3||i.length>160)return null;let s=0,r=0,o=0;for(let M=0;M<i.length;M++){const E=i[M],w=i[(M+1)%i.length];s+=ze(E[0]-i[0][0],E[1]-i[0][1],w[0]-i[0][0],w[1]-i[0][1]),r+=E[0],o+=E[1]}if(s/=2,r/=i.length,o/=i.length,Math.abs(s)<1)return null;const a=i.length,c=s>0,l=[],h=[];for(let M=0;M<a;M++){const E=c?M:a-1-M,w=[i[E][0]-r,i[E][1]-o],T=l[l.length-1],b=c?E:(E+a-1)%a;if(T&&Math.hypot(w[0]-T[0],w[1]-T[1])<.02){h[h.length-1]=b;continue}l.push(w),h.push(b)}for(;l.length>3&&Math.hypot(l[0][0]-l[l.length-1][0],l[0][1]-l[l.length-1][1])<.02;)l.pop(),h.pop();if(l.length<3)return null;const u=t==="lean"?uS(l,e):pS(l,t,e,n)??mS(l,t,e,n);if(!u)return null;const{tris:f,rims:p,dir:g,how:x}=u,m=u.rise,d=e.h-m;let _=0;for(let M=0;M<f.length;M+=9){const E=ze(f[M+3]-f[M],f[M+4]-f[M+1],f[M+6]-f[M],f[M+7]-f[M+1])/2;if(!(E>-.001))return null;_+=E}if(!f.length||Math.abs(_-Math.abs(s))>.002*Math.abs(s)+.05)return null;const y=[];for(let M=0;M<f.length;M+=9)if(!(ze(f[M+3]-f[M],f[M+4]-f[M+1],f[M+6]-f[M],f[M+7]-f[M+1])/2<1e-5))for(let w=0;w<9;w+=3){const T=f[M+w+2];if(!(T>-.01&&T<1.01))return null;y.push(f[M+w]+r,f[M+w+1]+o,d+m*Math.min(1,Math.max(0,T)))}const v=Array.from({length:a},()=>[[0,d],[1,d]]);for(let M=0;M<l.length;M++){let E=p[M].map(([w,T])=>[w,d+m*Math.min(1,Math.max(0,T))]);c||(E=E.map(([w,T])=>[1-w,T]).reverse()),v[h[M]]=E}for(let M=0;M<a;M++)if(!h.includes(M)){const E=v[(M+1)%a][0][1];v[M]=[[0,E],[1,E]]}return{form:t,how:x,eaves:d,rise:m,tris:y,rim:v,dir:g}}function Bu(e,t,n,i){const s=cS(e,i),r=t.rh&&t.rh>0?Math.min(t.rh,n):t.m>.5&&n<=1.6*s?n:Math.min(s,.45*n);return r>=.25?r:null}function uS(e,t){let n,i;if(t.rd!=null){const h=t.rd*Math.PI/180;n=Math.sin(h),i=Math.cos(h);let u=Math.cos(23*Math.PI/180),f=0;for(let p=0;p<e.length;p++){const g=e[p],x=e[(p+1)%e.length],m=x[0]-g[0],d=x[1]-g[1],_=Math.hypot(m,d);if(_<1)continue;if(Math.abs(d/_*Math.sin(h)-m/_*Math.cos(h))>=u&&_>f){f=_;const v=d/_*Math.sin(h)-m/_*Math.cos(h)>0?1:-1;n=d/_*v,i=-m/_*v}}u=0}else{const[h,u]=fS(e);n=u,i=-h,n+.37*i<0&&(n=-n,i=-i)}let s=1/0,r=-1/0;for(const[h,u]of e){const f=h*n+u*i;f<s&&(s=f),f>r&&(r=f)}const o=Bu("lean",t,t.h-t.m,r-s);if(o==null||r-s<.5)return null;const a=h=>(r-(h[0]*n+h[1]*i))/(r-s),c=e.map((h,u)=>({x:h[0],y:h[1],z:a(h),k:u,s:0})),l=[];return ml(c,l)?{tris:l,rims:H0(c,e.length),rise:o,dir:Math.atan2(i,n),how:"plane"}:null}function fS(e){let t=1/0,n=[1,0];for(let i=0;i<e.length;i++){const s=e[i],r=e[(i+1)%e.length],o=Math.hypot(r[0]-s[0],r[1]-s[1]);if(o<.5)continue;const a=(r[0]-s[0])/o,c=(r[1]-s[1])/o;let l=1/0,h=-1/0,u=1/0,f=-1/0;for(const[g,x]of e){const m=g*a+x*c,d=-g*c+x*a;m<l&&(l=m),m>h&&(h=m),d<u&&(u=d),d>f&&(f=d)}const p=(h-l)*(f-u);p<t-1e-6&&(t=p,n=h-l>=f-u?[a,c]:[-c,a])}return n}function dS(e){const t=e.map((a,c)=>c);for(;t.length>4;){let a=-1,c=1/0;for(let l=0;l<t.length;l++){const h=e[t[(l+t.length-1)%t.length]],u=e[t[l]],f=e[t[(l+1)%t.length]],p=Math.abs(ze(u[0]-h[0],u[1]-h[1],f[0]-h[0],f[1]-h[1]));p<c&&(c=p,a=l)}t.splice(a,1)}if(t.length<4)return null;const n=t.map(a=>e[a]),i=[];let s=0;for(let a=0;a<4;a++){const c=n[(a+3)%4],l=n[a],h=n[(a+1)%4],u=Math.hypot(l[0]-c[0],l[1]-c[1]),f=Math.hypot(h[0]-l[0],h[1]-l[1]);if(!(ze(l[0]-c[0],l[1]-c[1],h[0]-l[0],h[1]-l[1])/(u*f)>.766))return null;i.push(f),s+=ze(l[0],l[1],h[0],h[1])/2}let r=0;for(let a=0;a<e.length;a++)r+=ze(e[a][0],e[a][1],e[(a+1)%e.length][0],e[(a+1)%e.length][1])/2;if(Math.abs(r/s-1)>.12)return null;const o=Math.max(.6,.12*Math.min((i[0]+i[2])/2,(i[1]+i[3])/2));for(let a=0;a<4;a++){const c=n[a],l=n[(a+1)%4],h=i[a];for(let u=(t[a]+1)%e.length;u!==t[(a+1)%4];u=(u+1)%e.length){const f=e[u],p=((f[0]-c[0])*(l[0]-c[0])+(f[1]-c[1])*(l[1]-c[1]))/(h*h);if(Math.abs(ze(l[0]-c[0],l[1]-c[1],f[0]-c[0],f[1]-c[1]))/h>o||p<-.02||p>1.02)return null}}return t}function pS(e,t,n,i){const s=dS(e);if(!s)return null;const r=V=>{const X=e[s[V%4]],Q=e[s[(V+1)%4]];return Math.hypot(Q[0]-X[0],Q[1]-X[1])};let o=r(0)+r(2)>=r(1)+r(3)?0:1;if(n.ro)o=1-o;else if(n.rd!=null&&t!=="hip"&&t!=="mansard"){const V=n.rd*Math.PI/180,X=Math.sin(V),Q=Math.cos(V),et=K=>{const ot=e[s[K]],mt=e[s[K+1]],F=Math.hypot(mt[0]-ot[0],mt[1]-ot[1]);return Math.abs(((mt[1]-ot[1])*X-(mt[0]-ot[0])*Q)/F)};o=et(0)>=et(1)?0:1}const a=[s[o],s[o+1],s[(o+2)%4],s[(o+3)%4]],c=V=>{const X=[];for(let Q=a[V];X.push({x:e[Q][0],y:e[Q][1],z:0,k:Q,s:0}),Q!==a[(V+1)%4];Q=(Q+1)%e.length);return X},l=c(0),h=c(1),u=c(2),f=c(3),p=(r(o+1)+r(o+3))/2;(r(o)+r(o+2))/2;const g=Bu(t,n,i,p);if(g==null)return null;const x=t==="gable"||t==="half"||t==="gambrel",m=B0(t,g,p/2),d=Ou[t]??0,_=V=>{const X=Math.min(1,Math.max(0,1-Math.abs(2*V-1)));return t==="gambrel"?X<m?d*X/m:d+(1-d)*(X-m)/(1-m):t==="half"?Math.min(X,Hs):X},y=(V,X)=>{const Q=V[0],et=V[V.length-1],K=et.x-Q.x,ot=et.y-Q.y,mt=K*K+ot*ot,F=pt=>((pt.x-Q.x)*K+(pt.y-Q.y)*ot)/mt,gt=[],_t=[];let yt=0;for(let pt=0;pt<V.length;pt++){const Ht=V[pt],xt=F(Ht);gt.push({...Ht,z:x?_(xt):0});const Tt=V[pt+1];if(!Tt)break;const $t=F(Tt);for(;yt<X.length&&X[yt]<=$t+1e-9&&$t>xt;){const qt=Math.min(1,Math.max(0,(X[yt]-xt)/($t-xt))),G={x:Kn(Ht.x,Tt.x,qt),y:Kn(Ht.y,Tt.y,qt),z:x?_(X[yt]):0,k:Ht.k,s:qt};gt.push(G),_t.push(G),yt++}}return{pts:gt,at:_t}},v=t==="gambrel"?[m/2,.5,1-m/2]:t==="half"?[Hs/2,.5,1-Hs/2]:[.5],M=y(h,v),E=y(f,v);if(M.at.length!==v.length||E.at.length!==v.length)return null;const w=(v.length-1)/2,T=M.at[w],b=E.at[w],S=Math.hypot(T.x-b.x,T.y-b.y);if(S<.5)return null;const A=V=>({x:Kn(b.x,T.x,V),y:Kn(b.y,T.y,V),z:1,k:-1,s:0}),C=t==="half"?1-Hs:1;let R=x&&t!=="half"?0:C*r(o+3)/2/S,I=x&&t!=="half"?0:C*r(o+1)/2/S;if(I+R>.98){const V=1/(I+R);I*=V,R*=V}const B=t==="hip"||t==="half"||t==="mansard",O=I+R>.9999,H=B?A(R):{...b,z:1},U=B?O?H:A(1-I):{...T,z:1},N=[],D=(...V)=>ml(V.flat(),N),k=(V,X,Q)=>{const et=X<0?0:V.pts.indexOf(V.at[X]),K=Q>8?V.pts.length-1:V.pts.indexOf(V.at[Q]);return V.pts.slice(et,K+1)},$=V=>V.slice(1,-1);let q=!0;if(t==="gable")q=D($(l),k(M,-1,0),k(E,0,9))&&D($(u),k(E,-1,0),k(M,0,9));else if(t==="half"){const V=O?[U]:[U,H],X=O?[U]:[H,U];q=D($(l),k(M,-1,0),V,k(E,2,9))&&D(k(M,0,2),[U])&&D($(u),k(E,-1,0),X,k(M,2,9))&&D(k(E,0,2),[H])}else if(t==="hip")q=D(l,O?[U]:[U,H])&&D(h,[U])&&D(u,O?[U]:[H,U])&&D(f,[H]);else if(t==="gambrel"){const V=(et,K)=>$(et).map(ot=>{const mt=Math.min(1,Math.max(0,tt(ot,b,T))),F=A(mt);return{x:Kn(ot.x,F.x,m),y:Kn(ot.y,F.y,m),z:d,k:-1,s:K?mt:1-mt}}),X=V(l,!0).reverse(),Q=V(u,!1).reverse();q=D($(l),k(M,-1,0),X,k(E,2,9))&&D($(u),k(E,-1,0),Q,k(M,2,9))&&D(X.slice().reverse(),k(M,0,1),k(E,1,2))&&D(Q.slice().reverse(),k(E,0,1),k(M,1,2))}else{const V=(mt,F)=>({x:Kn(mt.x,F.x,m),y:Kn(mt.y,F.y,m),z:d,k:-1,s:0}),X=(mt,F,gt)=>mt.map((_t,yt)=>V(_t,A(yt===0?F:yt===mt.length-1?gt:Math.min(1-I,Math.max(R,tt(_t,b,T)))))),Q=X(l,R,1-I),et=h.map(mt=>V(mt,U)),K=X(u,1-I,R),ot=f.map(mt=>V(mt,H));for(const[mt,F]of[[l,Q],[h,et],[u,K],[f,ot]])for(let gt=0;gt+1<mt.length;gt++)q=D([mt[gt],mt[gt+1],F[gt+1],F[gt]])&&q;q=q&&D(Q,O?[U]:[U,H])&&D(et,[U])&&D(K,O?[U]:[H,U])&&D(ot,[H])}if(!q)return null;const J=x?H0([...l.slice(0,-1),...M.pts.slice(0,-1),...u.slice(0,-1),...E.pts.slice(0,-1)],e.length):e.map(()=>[[0,0],[1,0]]);return{tris:N,rims:J,rise:g,dir:O?null:Math.atan2(T.y-b.y,T.x-b.x),how:"four"};function tt(V,X,Q){const et=Q.x-X.x,K=Q.y-X.y;return((V.x-X.x)*et+(V.y-X.y)*K)/(et*et+K*K)}}function B0(e,t,n){const i=Ou[e];return i?Math.min(.45,Math.max(.04,i*t*(e==="mansard"?.325:.53)/Math.max(n,.1))):0}function H0(e,t){const n=Array.from({length:t},()=>[]);return e.forEach((i,s)=>{const r=n[i.k],o=e[(s+1)%e.length];(!r.length||i.s>r[r.length-1][0]+1e-6)&&r.push([i.s,i.z]),o.k!==i.k&&r.push([1,o.z])}),n}function ml(e,t){const n=e.filter((r,o)=>{const a=e[(o+1)%e.length];return Math.hypot(r.x-a.x,r.y-a.y)>1e-7}),i=n.map((r,o)=>o),s=(r,o,a)=>ze(o.x-r.x,o.y-r.y,a.x-r.x,a.y-r.y);for(;i.length>3;){let r=-1,o=1/0;for(let h=0;h<i.length;h++){const u=n[i[(h+i.length-1)%i.length]],f=n[i[h]],p=n[i[(h+1)%i.length]],g=s(u,f,p),x=Math.hypot(u.x-p.x,u.y-p.y);if(g<1e-9*(1+x)||x>=o)continue;let m=!0;for(const d of i){const _=n[d];if(!(_===u||_===f||_===p)&&s(u,f,_)>-1e-9&&s(f,p,_)>-1e-9&&s(p,u,_)>1e-9){m=!1;break}}m&&(r=h,o=x)}if(r<0){let h=0;for(let u=0;u<i.length;u++)h+=s(n[i[0]],n[i[u]],n[i[(u+1)%i.length]]);return Math.abs(h)<1e-4}const a=n[i[(r+i.length-1)%i.length]],c=n[i[r]],l=n[i[(r+1)%i.length]];t.push(a.x,a.y,a.z,c.x,c.y,c.z,l.x,l.y,l.z),i.splice(r,1)}if(i.length===3){const[r,o,a]=i.map(l=>n[l]),c=s(r,o,a);if(c<-1e-6)return!1;c>1e-9&&t.push(r.x,r.y,r.z,o.x,o.y,o.z,a.x,a.y,a.z)}return!0}const Gi=.02;function Ha(e,t,n){const i=e.length,s=[],r=[];for(let x=0;x<i;x++){const m=e[x],d=e[(x+1)%i],_=Math.hypot(d[0]-m[0],d[1]-m[1]);s.push((d[0]-m[0])/_),r.push((d[1]-m[1])/_)}const o=[],a=e.map(()=>[]),c=e.map(()=>!1);let l=[e.map((x,m)=>({e:m,x:x[0],y:x[1],ax:x[0],ay:x[1],bx:e[(m+1)%i][0],by:e[(m+1)%i][1],t0:0,prev:(m+i-1)%i,next:(m+1)%i,fresh:!0}))],h=0,u=0,f=!0;const p=(x,m,d,_,y,v)=>{if(h-x.t0<1e-9)return;if(t(x.e,(x.t0+h)/2)===0){a[x.e].push([x.ax,x.ay,x.t0],[x.bx,x.by,x.t0],[m,d,h],[_,y,h]);return}const M=[{x:x.ax,y:x.ay,z:x.t0,k:0,s:0},{x:x.bx,y:x.by,z:x.t0,k:0,s:0},{x:_,y,z:h,k:0,s:0}];v&&M.push({x:v[0],y:v[1],z:h,k:0,s:0}),M.push({x:m,y:d,z:h,k:0,s:0});let E=0;for(let w=0;w<M.length;w++)E+=ze(M[w].x-m,M[w].y-d,M[(w+1)%M.length].x-m,M[(w+1)%M.length].y-d);E<1e-6||ml(M,o)||(f=!1)},g=(x,m)=>{const d=t(x,h+1e-7),_=t(m,h+1e-7),y=ze(s[x],r[x],s[m],r[m]),v=s[x]*s[m]+r[x]*r[m]>0;if(Math.abs(y)<(v?.02:1e-6)){if(!v||d!==_)return null;const M=-(r[x]+r[m])/2,E=(s[x]+s[m])/2;return[M*d,E*d]}return[(d*s[m]-_*s[x])/y,(d*r[m]-_*r[x])/y]};for(let x=0;l.length&&f;x++){if(x>6*i+20)return null;let m=1/0;for(const v of n)v>h+1e-7&&(m=Math.min(m,v-h));const d=[];for(const v of l){const M=[];for(let E=0;E<v.length;E++){const w=g(v[(E+v.length-1)%v.length].e,v[E].e);if(!w)return null;M.push(w)}d.push(M);for(let E=0;E<v.length;E++){const w=(E+1)%v.length,T=v[E],b=v[w],S=T.e,A=(b.x-T.x)*s[S]+(b.y-T.y)*r[S],C=(M[w][0]-M[E][0])*s[S]+(M[w][1]-M[E][1])*r[S];C<-1e-9&&(m=Math.min(m,Math.max(0,-A/C)));const R=v[(E+v.length-1)%v.length].e;if(!(ze(s[R],r[R],s[S],r[S])>-.02))for(let I=0;I<v.length;I++){if(I===E||I===(E+v.length-1)%v.length)continue;const B=v[I],O=v[(I+1)%v.length],H=B.e,U=-r[H],N=s[H],D=(T.x-B.x)*U+(T.y-B.y)*N,k=M[E][0]*U+M[E][1]*N-t(H,h+1e-7);if(D<-Gi||k>-1e-9)continue;const $=Math.max(0,-D/k);if($>=m)continue;const q=T.x+M[E][0]*$,J=T.y+M[E][1]*$,tt=M[I],V=M[(I+1)%v.length],X=(q-B.x-tt[0]*$)*s[H]+(J-B.y-tt[1]*$)*r[H],Q=(O.x+V[0]*$-q)*s[H]+(O.y+V[1]*$-J)*r[H];X>-Gi&&Q>-Gi&&(m=$)}}}if(!Number.isFinite(m))return null;h+=m;const _=[];l.forEach((v,M)=>v.forEach((E,w)=>{E.x+=d[M][w][0]*m,E.y+=d[M][w][1]*m}));const y=n.some(v=>Math.abs(v-h)<1e-7);for(const v of l){const M=(R,I)=>Math.hypot(R.x-I.x,R.y-I.y)<Gi;for(let R=0;R<v.length;R++)for(let I=R+1;I<v.length;I++)M(v[R],v[I])&&(v[I].x=v[R].x,v[I].y=v[R].y);const E=(R,I)=>R.x===I.x&&R.y===I.y,w=[];for(let R=0;R<v.length;R++){const I=v[R],B=v[(R+1)%v.length],O=(B.x-I.x)*s[I.e]+(B.y-I.y)*r[I.e];if(!(O<2*Gi))for(let H=0;H<v.length;H++){const U=v[H];if(E(U,I)||E(U,B))continue;const N=(U.x-I.x)*s[I.e]+(U.y-I.y)*r[I.e],D=Math.abs(ze(s[I.e],r[I.e],U.x-I.x,U.y-I.y));N>Gi&&N<O-Gi&&D<Gi&&!w.some(k=>k.q===R&&k.x===U.x&&k.y===U.y)&&w.push({q:R,x:U.x,y:U.y})}}const T=[];for(let R=0;R<v.length;R++){const I=v[R],B=v[(R+1)%v.length],O=w.filter(H=>H.q===R).sort((H,U)=>(H.x-U.x)*s[I.e]+(H.y-U.y)*r[I.e]);if(O.length>1){let H=I.x,U=I.y;const N=[{x:I.ax,y:I.ay,z:I.t0,k:0,s:0},{x:I.bx,y:I.by,z:I.t0,k:0,s:0},{x:B.x,y:B.y,z:h,k:0,s:0},...O.slice().reverse().map(D=>({x:D.x,y:D.y,z:h,k:0,s:0})),{x:H,y:U,z:h,k:0,s:0}];t(I.e,(I.t0+h)/2)===0?p(I,I.x,I.y,B.x,B.y):h-I.t0>1e-9&&!ml(N,o)&&(f=!1);for(const D of[...O,{x:B.x,y:B.y}])T.push({...Bc(I,H,U,D.x,D.y,h),from:I}),H=D.x,U=D.y}else O.length?(p(I,I.x,I.y,B.x,B.y,[O[0].x,O[0].y]),T.push({...Bc(I,I.x,I.y,O[0].x,O[0].y,h),from:I},{...Bc(I,O[0].x,O[0].y,B.x,B.y,h),from:I})):T.push({...I,fresh:!1,from:I})}const b=[],S=[T];for(;S.length;){const R=S.pop();let I=!1;for(let B=0;B<R.length&&!I;B++)for(let O=B+1;O<R.length&&!I;O++)E(R[B],R[O])&&(S.push(R.slice(B,O),[...R.slice(O),...R.slice(0,B)]),I=!0);I||b.push(R)}const A=R=>{if(R.fresh)return[R.bx,R.by];const I=v[(v.indexOf(R.from)+1)%v.length];return[I.x,I.y]},C=R=>{if(!R.fresh){const[I,B]=A(R);p(R,R.x,R.y,I,B),E(R,{...R,x:I,y:B})&&R.t0===0&&R.ax===e[R.e][0]&&R.ay===e[R.e][1]&&R.bx===e[(R.e+1)%i][0]&&R.by===e[(R.e+1)%i][1]&&(c[R.e]=!0)}};for(const R of b){if(R.length<3){R.forEach(C),R.length&&(u=h);continue}let I=0,B=0;for(let H=0;H<R.length;H++){const U=R[H],N=R[(H+1)%R.length];I+=ze(U.x-R[0].x,U.y-R[0].y,N.x-R[0].x,N.y-R[0].y),B+=Math.hypot(N.x-U.x,N.y-U.y)}if(I/2<Gi*B){R.forEach(C),u=h;continue}const O=R.map((H,U)=>{const N=R[(U+R.length-1)%R.length].e,D=R[(U+1)%R.length].e,k=R[(U+1)%R.length];return!H.fresh&&!y&&H.prev===N&&H.next===D?{e:H.e,x:H.x,y:H.y,ax:H.ax,ay:H.ay,bx:H.bx,by:H.by,t0:H.t0,prev:N,next:D,fresh:!0}:(C(H),{e:H.e,x:H.x,y:H.y,ax:H.x,ay:H.y,bx:k.x,by:k.y,t0:h,prev:N,next:D,fresh:!0})});_.push(O)}}if(l=_,l.length>i)return null}return f&&u>0?{tris:o,T:u,still:a,ends:c}:null}function Bc(e,t,n,i,s,r){return{e:e.e,x:t,y:n,ax:t,ay:n,bx:i,by:s,t0:r,prev:e.prev,next:e.next,fresh:!0}}function mS(e,t,n,i){const s=e,r=s.length;let o=Ha(s,()=>1,[]);if(!o)return null;const a=t==="gable"||t==="half"||t==="gambrel",c=s.map(()=>!1);if(a){const d=s.map((v,M)=>Math.hypot(s[(M+1)%r][0]-v[0],s[(M+1)%r][1]-v[1])),_=v=>{const M=s[(v+r-1)%r],E=s[v],w=s[(v+1)%r];return Math.atan2(ze(E[0]-M[0],E[1]-M[1],w[0]-E[0],w[1]-E[1]),(E[0]-M[0])*(w[0]-E[0])+(E[1]-M[1])*(w[1]-E[1]))},y=s.map((v,M)=>M).filter(v=>o.ends[v]&&_(v)>1.2&&_(v)<1.95&&_((v+1)%r)>1.2&&_((v+1)%r)<1.95).sort((v,M)=>d[v]-d[M]||v-M);for(const v of y)!c[(v+1)%r]&&!c[(v+r-1)%r]&&(c[v]=!0);if(c.some(v=>v)){const v=Ha(s,M=>c[M]?0:1,[]);if(!v)return null;o=v}}const l=o.T,h=Bu(t,n,i,2*l);if(h==null)return null;const u=B0(t,h,l),f=Ou[t]??0;if(t==="half"&&c.some(d=>d)?o=Ha(s,(d,_)=>c[d]&&_<Hs*l?0:1,[Hs*l]):f&&(o=Ha(s,d=>c[d]?0:1,[u*l])),!o||Math.abs(o.T-l)>.35*l)return null;const p=o.T,g=d=>{const _=Math.min(1,d/p);return f?_<u*l/p?f*_*p/(u*l):f+(1-f)*(_*p-u*l)/(p-u*l):_},x=o.tris;for(let d=2;d<x.length;d+=3)x[d]=g(x[d]);const m=s.map((d,_)=>{const y=o.still[_],v=s[(_+1)%r];if(!y.length)return[[0,0],[1,0]];const M=v[0]-d[0],E=v[1]-d[1],w=M*M+E*E,T=y.map(([S,A,C])=>[((S-d[0])*M+(A-d[1])*E)/w,g(C)]).sort((S,A)=>S[0]-A[0]||S[1]-A[1]),b=[];for(const S of T){const A=b[b.length-1];A&&S[0]-A[0]<1e-4?S[1]>A[1]&&S[0]>1e-4&&S[0]<1-1e-4&&(A[1]=S[1]):b.push(S)}return b[0][0]>1e-4&&b.unshift([0,0]),b[0]=[0,b[0][1]],b[b.length-1][0]<1-.001&&b.push([1,0]),b[b.length-1]=[1,0],b});return{tris:x,rims:m,rise:h,dir:null,how:"front"}}function gS(e,t,n){const i=e.tris;let s=-1/0;for(let r=0;r<i.length;r+=9){const o=i[r],a=i[r+1],c=i[r+3],l=i[r+4],h=i[r+6],u=i[r+7],f=ze(c-o,l-a,h-o,u-a),p=ze(c-t,l-n,h-t,u-n)/f,g=ze(h-t,u-n,o-t,a-n)/f,x=1-p-g;if(p<-1e-6||g<-1e-6||x<-1e-6)continue;const m=p*i[r+2]+g*i[r+5]+x*i[r+8];m>s&&(s=m)}return s}function xS(e,t){if(!t)return e;const n=Math.cos(t),i=Math.sin(t),s=e.tris.slice();for(let r=0;r<s.length;r+=3){const o=s[r],a=s[r+1];s[r]=o*n+a*i,s[r+1]=-o*i+a*n}return{...e,tris:s,dir:e.dir==null?null:e.dir-t}}function vS(e,t,n,i,s,r){const o=new Float32Array(s*r).fill(-1/0),a=e.tris,c=i*.01;for(let l=0;l<a.length;l+=9){const h=Math.min(a[l],a[l+3],a[l+6]),u=Math.max(a[l],a[l+3],a[l+6]),f=Math.min(a[l+1],a[l+4],a[l+7]),p=Math.max(a[l+1],a[l+4],a[l+7]),g=Math.max(0,Math.floor((h-t)/i)),x=Math.min(s-1,Math.floor((u-t)/i)),m=Math.max(0,Math.floor((f-n)/i)),d=Math.min(r-1,Math.floor((p-n)/i)),_=[[a[l],a[l+1],a[l+2]],[a[l+3],a[l+4],a[l+5]],[a[l+6],a[l+7],a[l+8]]];for(let y=m;y<=d;y++){const v=Ga(Ga(_,1,n+y*i+c,!1),1,n+(y+1)*i-c,!0);if(!(v.length<3))for(let M=g;M<=x;M++){const E=Ga(Ga(v,0,t+M*i+c,!1),0,t+(M+1)*i-c,!0);if(E.length<3)continue;let w=-1/0;for(const b of E)b[2]>w&&(w=b[2]);const T=M+s*y;w>o[T]&&(o[T]=w)}}}return o}function Ga(e,t,n,i){const s=[];for(let r=0;r<e.length;r++){const o=e[r],a=e[(r+1)%e.length],c=i?n-o[t]:o[t]-n,l=i?n-a[t]:a[t]-n;if(c>=0&&s.push(o),c>=0!=l>=0){const h=c/(c-l);s.push([Kn(o[0],a[0],h),Kn(o[1],a[1],h),Kn(o[2],a[2],h)])}}return s}function Qe(e,t,n){if(!e)return 0;e.parts&&(e=Hu(e,t,n));const i=Math.min(e.nx-1.001,Math.max(0,(t-e.x0)/e.cell)),s=Math.min(e.ny-1.001,Math.max(0,(n-e.y0)/e.cell)),r=Math.floor(i),o=Math.floor(s),a=i-r,c=s-o,l=e.h,h=o*e.nx+r,u=l[h],f=l[h+1],p=l[h+e.nx],g=l[h+e.nx+1];return((u*(1-a)+f*a)*(1-c)+(p*(1-a)+g*a)*c)/10+(e.base??0)}function Hu(e,t,n){const i=e.parts;let s=i[0],r=1/0;for(const o of i){const a=(o.pad??0)*o.cell,c=Math.max(o.x0+a-t,0,t-(o.x0+(o.nx-1)*o.cell-a)),l=Math.max(o.y0+a-n,0,n-(o.y0+(o.ny-1)*o.cell-a)),h=c*c+l*l;if(h===0)return o;h<r&&(r=h,s=o)}return s}function yS(e){return{...e[0],parts:e}}function Hl(e,t){return t.lm?.base??_S(e,t.r,t.lm?bS:Qe)}function _S(e,t,n=Qe){if(!e)return 0;let i=1/0;for(const[s,r]of t)i=Math.min(i,n(e,s,r));return i}const ta=0;function gl(e,t,n){if(e?.parts&&(e=Hu(e,t,n)),!e)return-1/0;if(!e.lv)return Qe(e,t,n)<ta?ta:-1/0;if(!e.lv.nx||!e.m)return-1/0;const i=Math.min(e.nx-2,Math.max(0,Math.floor((t-e.x0)/e.cell))),s=Math.min(e.ny-2,Math.max(0,Math.floor((n-e.y0)/e.cell)))*e.nx+i;if(e.m[s]!==2&&e.m[s+1]!==2&&e.m[s+e.nx]!==2&&e.m[s+e.nx+1]!==2)return-1/0;const r=MS(e,t,n);return Qe(e,t,n)<r?r:-1/0}function MS(e,t,n){const i=e.lv,s=Math.min(i.nx-1.001,Math.max(0,(t-e.x0-i.ox)/i.cell)),r=Math.min(i.ny-1.001,Math.max(0,(n-e.y0-i.oy)/i.cell)),o=Math.floor(s),a=Math.floor(r),c=s-o,l=r-a,h=a*i.nx+o;return((i.l[h]*(1-c)+i.l[h+1]*c)*(1-l)+(i.l[h+i.nx]*(1-c)+i.l[h+i.nx+1]*c)*l)/10}function bS(e,t,n){return Math.max(Qe(e,t,n),gl(e,t,n))}const Pd=18,Id=.12,Ld=new WeakMap;function SS(e){let t=Ld.get(e);if(t)return t;const{nx:n,ny:i,h:s,m:r}=e,o=e.water*10;t=new Float32Array(n*i);const a=1e9,c=e.cell,l=e.cell*Math.SQRT2;for(let h=0;h<n*i;h++)t[h]=(e.lv?r?.[h]===2:s[h]<=o)?a:0;for(let h=0;h<i;h++)for(let u=0;u<n;u++){const f=h*n+u;if(!t[f])continue;let p=t[f];u>0&&(p=Math.min(p,t[f-1]+c)),h>0&&(p=Math.min(p,t[f-n]+c),u>0&&(p=Math.min(p,t[f-n-1]+l)),u<n-1&&(p=Math.min(p,t[f-n+1]+l))),t[f]=p}for(let h=i-1;h>=0;h--)for(let u=n-1;u>=0;u--){const f=h*n+u;if(!t[f])continue;let p=t[f];u<n-1&&(p=Math.min(p,t[f+1]+c)),h<i-1&&(p=Math.min(p,t[f+n]+c),u<n-1&&(p=Math.min(p,t[f+n+1]+l)),u>0&&(p=Math.min(p,t[f+n-1]+l))),t[f]=p}for(let h=0;h<n*i;h++)t[h]>=a&&(t[h]=1e4);return Ld.set(e,t),t}function fo(e,t,n){if(e?.parts&&(e=Hu(e,t,n)),!e)return 0;const i=Qe(e,t,n),s=e.lv?gl(e,t,n):ta;if(e.lv?s===-1/0:i>e.water+.5)return i;const r=SS(e),o=Math.min(e.nx-1.001,Math.max(0,(t-e.x0)/e.cell)),a=Math.min(e.ny-1.001,Math.max(0,(n-e.y0)/e.cell)),c=Math.floor(o),l=Math.floor(a),h=o-c,u=a-l,f=l*e.nx+c,p=(r[f]*(1-h)+r[f+1]*h)*(1-u)+(r[f+e.nx]*(1-h)+r[f+e.nx+1]*h)*u;return p<=0?i:e.lv?Math.min(i,s-Math.min(Pd,Math.min(1.7,p*.35)+p*Id)):Math.min(i,ta-Math.min(Pd,-(e.water-.3)+p*Id))}function wS(e,t,n){n.pts+=Je[e.mat[t]]?.score??0,(n.mats??=[]).push(e.mat[t]),e.mat[t]=Wt,e.alive--,n.cells.push(t)}function ss(e){if(e.h!=null&&e.h>0)return e.h;const t=e.c??"";return/office|commercial|hotel|apartments/.test(t)?24:/shed|garage|parking|roof/.test(t)?4:/^(terminal|concourse|hangar|cargo)$/.test(t)?14:12}const Dd=new WeakMap;function ES(e){let t=Dd.get(e);return t===void 0&&Dd.set(e,t=kb(e)),t}function tu(e,t,n){const i=e.c??"",s=n>40&&/office|commercial|hotel|apartments|^$/.test(i)&&!(i===""&&ES(e)),r=n<=16&&!/office|commercial|retail|hotel|industrial|warehouse|parking|school|church|civic|terminal|concourse|hangar|cargo|control_tower/.test(i);return t<4?n>60?L0:r?Sd:Bo:r?Sd:t<12?s?Bo:bd:s?Ib:n>30?Bo:bd}function Ud(e,t,n,i){if(ua(e,t,i))return!0;const s=n*.02,r=e-n+s,o=e+n-s,a=t-n+s,c=t+n-s;for(let l=0;l+1<i.length;l++){const[h,u]=i[l],[f,p]=i[l+1];let g=0,x=1;const m=f-h,d=p-u,_=(y,v)=>{if(y===0)return v>=0;const M=v/y;if(y<0){if(M>x)return!1;M>g&&(g=M)}else{if(M<g)return!1;M<x&&(x=M)}return!0};if(_(-m,h-r)&&_(m,o-h)&&_(-d,u-a)&&_(d,c-u)&&g<=x)return!0}return!1}function ua(e,t,n){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const[o,a]=n[s],[c,l]=n[r];a>t!=l>t&&e<(c-o)*(t-a)/(l-a)+o&&(i=!i)}return i}function fa(e){let t=1/0,n=1/0,i=-1/0,s=-1/0;for(const[r,o]of e)r<t&&(t=r),o<n&&(n=o),r>i&&(i=r),o>s&&(s=o);return[t,n,i,s]}function TS(e){const[t,n,i,s]=fa(e.r),r=(i-t)*(s-n)*ss(e);return Math.min(6,Math.max(2,Math.ceil(Math.cbrt(r/2e4))))}const AS=/^(pyramidal|dome|onion|round|cone)$/;function Ei(e,t,n){const i=Math.cos(e),s=Math.sin(e);return[t*i+n*s,-t*s+n*i]}function eo(e,t,n){const i=Math.cos(e),s=Math.sin(e);return[t*i-n*s,t*s+n*i]}function RS(e){if(e.lm)return e.lm.yaw;let t=0,n=0;const i=e.p&&e.p.length?e.p.map(r=>r.r):[e.r];for(const r of i)for(let o=0;o+1<r.length;o++){const a=r[o+1][0]-r[o][0],c=r[o+1][1]-r[o][1],l=Math.hypot(a,c),h=Math.atan2(c,a)*4;t+=l*Math.cos(h),n+=l*Math.sin(h)}if(Math.hypot(t,n)<1e-6)return 0;const s=Math.atan2(n,t)/4;return Math.abs(s)<.035?0:s}function G0(e){return(e.p&&e.p.length?e.p:[{r:e.r,m:e.m,h:ss(e),s:e.s??null,...e.rh?{rh:e.rh}:{},...e.rd!=null?{rd:e.rd}:{},...e.ro?{ro:e.ro}:{}}]).map(n=>{const i=fa(n.r);let s=0,r=0;const o=Math.max(1,n.r.length-1);for(let f=0;f<n.r.length-1;f++)s+=n.r[f][0],r+=n.r[f][1];const a=n.s??null,c=n.h-n.m;let l=0;for(let f=0;f+1<n.r.length;f++)l+=n.r[f][0]*n.r[f+1][1]-n.r[f+1][0]*n.r[f][1];const h=a&&AS.test(a)?Math.min(c,n.rh??(a==="pyramidal"||a==="cone"?c:Math.sqrt(Math.abs(l/2))/2)):0,u=hS(n);return{r:n.r,m:n.m,h:n.h,s:a,rh:u?u.rise:h,cx:s/o,cy:r/o,bb:i,roof:u}})}function CS(e,t){const n=G0(e);return t?n.map(i=>{const s=i.r.map(([a,c])=>Ei(t,a,c)),[r,o]=Ei(t,i.cx,i.cy);return{...i,r:s,cx:r,cy:o,bb:fa(s),roof:i.roof&&xS(i.roof,t)}}):n}function k0(e,t){if(e.rh<=0||e.roof)return 1;const n=(t-(e.h-e.rh))/e.rh;return n<=0?1:e.s==="pyramidal"||e.s==="cone"?Math.max(.05,1-n):Math.max(.05,Math.sqrt(Math.max(0,1-n*n)))}function PS(e,t,n,i){for(const s of e){if(i<s.m||i>s.h||t<s.bb[0]||t>s.bb[2]||n<s.bb[1]||n>s.bb[3]||s.roof&&i>s.h-s.rh&&i>gS(s.roof,t,n))continue;const r=k0(s,i);if(ua(s.cx+(t-s.cx)/r,s.cy+(n-s.cy)/r,s.r))return!0}return!1}function IS(e){return Math.max(2,Math.round(7.5/e))}function V0(e,t=null){if(e.lm)return LS(e,e.lm,t);const n=TS(e),i=RS(e),s=D=>D.map(([k,$])=>Ei(i,k,$)),r=i?{...e,r:s(e.r),...e.p?{p:e.p.map(D=>({...D,r:s(D.r)}))}:{}}:e,o=CS(e,i);let a=1/0,c=1/0,l=-1/0,h=-1/0,u=0,f=1/0;for(const D of o)a=Math.min(a,D.bb[0]),c=Math.min(c,D.bb[1]),l=Math.max(l,D.bb[2]),h=Math.max(h,D.bb[3]),u=Math.max(u,D.h),f=Math.min(f,D.m);const p=a,g=c,x=Math.max(1,Math.ceil((l-p)/n-.001)),m=Math.max(1,Math.ceil((h-g)/n-.001)),d=Math.max(1,Math.ceil(u/n)),_=new Uint8Array(x*m*d),y=new Uint8Array(x*m*d),v=Math.min(d-1,Math.floor(f/n)),M=Hl(t,e);let E=0,w=0;for(let D=0;D<r.r.length-1;D++)E+=r.r[D][0],w+=r.r[D][1];E/=Math.max(1,r.r.length-1),w/=Math.max(1,r.r.length-1);const T=o.map(D=>{const k=new Uint8Array(x*m);for(let $=0;$<m;$++)for(let q=0;q<x;q++)k[q+x*$]=Ud(p+(q+.5)*n,g+($+.5)*n,n/2,D.r)?1:0;return k}),b=o.map(D=>D.roof?vS(D.roof,p,g,n,x,m):null),S=(D,k,$)=>{if(D<0||k<0||D>=x||k>=m||$<0)return!1;const q=($+.5)*n;for(let J=0;J<o.length;J++){const tt=o[J];if(q<tt.m||q>=tt.h)continue;const V=b[J];if(V&&q>=tt.h-tt.rh&&q>=V[D+x*k])continue;const X=k0(tt,q);if(X===1){if(T[J][D+x*k]===1)return!0;continue}const Q=p+(D+.5)*n,et=g+(k+.5)*n;if(Ud(tt.cx+(Q-tt.cx)/X,tt.cy+(et-tt.cy)/X,n/2/X,tt.r))return!0}return!1},A=b.some(D=>D),C=(D,k,$)=>A&&(!S(D-1,k,$+1)||!S(D+1,k,$+1)||!S(D,k-1,$+1)||!S(D,k+1,$+1)),R=IS(n),I=u>24?Math.max(l-a,h-c)>40?n:n*.5:-1,B=u>16?Bo:tu(r,1,u),O=u>60?L0:Bo;let H=0,U=0;for(let D=v;D<d;D++){const k=D>v&&(D-v)%R===0||D===d-1;for(let $=0;$<m;$++){const q=g+($+.5)*n;for(let J=0;J<x;J++){if(!S(J,$,D))continue;const tt=p+(J+.5)*n,V=!S(J-1,$,D)||!S(J+1,$,D)||!S(J,$-1,D)||!S(J,$+1,D),X=!S(J,$,D+1),Q=D>v&&!S(J,$,D-1),et=k||X||Q||!V&&C(J,$,D),K=I>0&&Math.abs(tt-E)<=I+.01&&Math.abs(q-w)<=I+.01;if(!V&&!et&&!K&&d>1)continue;const ot=J+x*($+m*D);_[ot]=V?tu(r,(D+.5)*n,u):K&&!et?O:B;let mt=0;S(J+1,$,D)||(mt|=1),S(J-1,$,D)||(mt|=2),S(J,$+1,D)||(mt|=4),S(J,$-1,D)||(mt|=8),X&&(mt|=16),Q&&(mt|=32),y[ot]=mt,H++,D===v&&U++}}}const N={cell:n,...i?{yaw:i}:{},ox:p,oy:g,oz:M,nx:x,ny:m,nz:d,mat:_,ext:y,zb:v,total:H,alive:H,base:U,lastBite:-1e9,heat:0,batX:0,batY:0,reach0:new Uint8Array(_.length),reach:new Uint8Array(0)};return Fu(N,N.reach0),N.reach=N.reach0.slice(),N}function LS(e,t,n){const i=t.cell,s=t.yaw,r=Nu(t),[o,a]=Ei(s,t.x,t.y),c=r.clip,l=r.whole??r.bb,h=c?c[0]:r.bb[0],u=c?c[1]:r.bb[1],f=o+h,p=a+u,g=Math.max(1,Math.ceil(((c?Math.min(l[3],c[2]):r.bb[3])-h)/i-.001)),x=Math.max(1,Math.ceil(((c?Math.min(l[4],c[3]):r.bb[4])-u)/i-.001)),m=Math.max(1,Math.ceil(Math.min(t.h,c?l[5]:r.bb[5])/i)),d=g*x*m,_=new Float32Array(d),y=13e-7*i,v=.9*i+y,M=-t.hollow*i-y,E=Math.max(v,-M)+i*.01,w=(U,N,D,k,$)=>{const q=Math.min(g,U+k),J=Math.min(x,N+k),tt=Math.min(m,D+k);if(U>=q||N>=J||D>=tt)return;const V=k>1?eS($,h+U*i,u+N*i,D*i,h+q*i,u+J*i,tt*i,E):$;if(!V){for(let X=D;X<tt;X++)for(let Q=N;Q<J;Q++)for(let et=U;et<q;et++)_[et+g*(Q+x*X)]=1e9;return}if(k>1&&(V.exact||k>2)){const X=Math.hypot(q-U,J-N,tt-D)*i/2,Q=V.exact?Uo(V,h+(U+q)/2*i,u+(N+J)/2*i,(D+tt)/2*i):NaN,et=Q-X>=v?Q-X:Q+X<M?Q+X:NaN;if(!Number.isNaN(et)){for(let ot=D;ot<tt;ot++)for(let mt=N;mt<J;mt++)for(let F=U;F<q;F++)_[F+g*(mt+x*ot)]=et;return}const K=k/2;for(const ot of[0,K])for(const mt of[0,K])for(const F of[0,K])w(U+F,N+mt,D+ot,K,V);return}for(let X=D;X<tt;X++)for(let Q=N;Q<J;Q++)for(let et=U;et<q;et++)_[et+g*(Q+x*X)]=Uo(V,h+(et+.5)*i,u+(Q+.5)*i,(X+.5)*i)};for(let U=0;U<m;U+=8)for(let N=0;N<x;N+=8)for(let D=0;D<g;D+=8)w(D,N,U,8,r);const T=(U,N,D)=>{if(D<0||D>=m)return!1;if(U>=0&&N>=0&&U<g&&N<x)return _[U+g*(N+x*D)]<v;const k=r.clip,$=r.whole;if(!k||!$)return!1;const q=h+U*i,J=u+N*i,tt=.001*i;return q<$[0]-tt||q>$[3]-tt||J<$[1]-tt||J>$[4]-tt?!1:Uo(r,q+i/2,J+i/2,(D+.5)*i)<v},b=new Uint8Array(d),S=new Uint8Array(d);let A=0,C=0,R=m-1;for(let U=0;U<m;U++)for(let N=0;N<x;N++)for(let D=0;D<g;D++){const k=D+g*(N+x*U),$=_[k];if($>=v||$<M)continue;b[k]=t.mat;let q=0;T(D+1,N,U)||(q|=1),T(D-1,N,U)||(q|=2),T(D,N+1,U)||(q|=4),T(D,N-1,U)||(q|=8),T(D,N,U+1)||(q|=16),U>0&&!T(D,N,U-1)&&(q|=32),S[k]=q,A++,U<R&&(R=U,C=0),U===R&&C++}const I=Hl(n,e);let B=null;if(n){B=new Uint8Array(d);let U=0;const N=Math.cos(s),D=Math.sin(s);for(let k=0;k<x;k++)for(let $=0;$<g;$++){let q=0;for(;q<m&&!b[$+g*(k+x*q)];)q++;if(q>=m)continue;const J=f+($+.5)*i,tt=p+(k+.5)*i,V=Qe(n,J*N-tt*D,J*D+tt*N)-I+.25;Uo(r,h+($+.5)*i,u+(k+.5)*i,V)<.5*i&&(B[$+g*(k+x*q)]=1,U++)}U?C=U:B=null}let O=null;if(t.hung?.length){B=new Uint8Array(d),O={};let U=0;for(const N of t.hung){const D=Math.floor((N.at[0]-h)/i),k=Math.floor((N.at[1]-u)/i),$=Math.floor(N.at[2]/i);let q=-1,J=1/0;for(let et=-1;et<=1;et++)for(let K=-1;K<=1;K++)for(let ot=-1;ot<=1;ot++){const mt=D+ot,F=k+K,gt=$+et;if(mt<0||F<0||gt<0||mt>=g||F>=x||gt>=m||!b[mt+g*(F+x*gt)])continue;const _t=ot*ot+K*K+et*et;_t<J&&(J=_t,q=mt+g*(F+x*gt))}if(q<0)continue;const tt=q%g,V=Math.floor(q/g)%x;let X=0;for(;!b[tt+g*(V+x*X)];)X++;const Q=tt+g*(V+x*X);B[Q]||(B[Q]=1,U++),O[N.key]=Q}C=Math.max(1,U)}const H={cell:i,...s?{yaw:s}:{},ox:f,oy:p,oz:I,nx:g,ny:x,nz:m,mat:b,ext:S,zb:R,total:A,alive:A,base:C,lastBite:-1e9,heat:0,batX:0,batY:0,reach0:new Uint8Array(d),reach:new Uint8Array(0),...B?{feet:B}:{},...t.stand?{stand:t.stand}:{},...t.drop?{drop:1}:{},...O?{hung:1,holds:O,...t.panel?{panel:t.panel}:{}}:{}};return Fu(H,H.reach0),H.reach=H.reach0.slice(),H}function W0(e,t,n,i){const s=e.ox+(t+.5)*e.cell,r=e.oy+(n+.5)*e.cell;if(!e.yaw)return[s,r,e.oz+(i+.5)*e.cell];const[o,a]=eo(e.yaw,s,r);return[o,a,e.oz+(i+.5)*e.cell]}function Gu(e,t){const n=t%e.nx,i=Math.floor(t/e.nx)%e.ny,s=Math.floor(t/(e.nx*e.ny));return W0(e,n,i,s)}function ku(e,t,n){return e.yaw?Ei(e.yaw,t,n):[t,n]}function q0(e,t,n,i,s,r,o){const a={cells:[],pts:0};[t,n]=ku(e,t,n),i-=e.oz,r-=e.oz;const c=Math.max(0,Math.floor((t-s-e.ox)/e.cell)),l=Math.min(e.nx-1,Math.floor((t+s-e.ox)/e.cell)),h=Math.max(0,Math.floor((n-s-e.oy)/e.cell)),u=Math.min(e.ny-1,Math.floor((n+s-e.oy)/e.cell)),f=Math.min(e.nz-1,Math.floor(r/e.cell));if(f<0)return a;const p=s*s;for(let g=0;g<=f;g++){const x=(g+.5)*e.cell-i;for(let m=h;m<=u;m++){const d=e.oy+(m+.5)*e.cell-n;for(let _=c;_<=l;_++){const y=e.ox+(_+.5)*e.cell-t;if(y*y+d*d+(o?x*x:0)>p)continue;const M=_+e.nx*(m+e.ny*g);e.mat[M]!==Wt&&wS(e,M,a)}}}return a}const DS=.85,US=.9,zS=.1,NS=.7,FS=12;let zd=0,yn=new Int32Array(0),kr=new Int32Array(0),Vr=new Int32Array(0),Ls=new Int32Array(0),zo=new Float64Array(0),No=new Float64Array(0),Fo=new Float64Array(0),Ds=new Float64Array(0),Us=new Float64Array(0);function OS(e){e>zd&&(zd=e,yn=new Int32Array(e),kr=new Int32Array(e),Vr=new Int32Array(e),Ls=new Int32Array(e),zo=new Float64Array(e),No=new Float64Array(e),Fo=new Float64Array(e),Ds=new Float64Array(e),Us=new Float64Array(e)),yn.fill(-1,0,e)}function X0(e,t,n){const{nx:i,ny:s,nz:r}=e,o=i*s,a=e.mat.length;OS(a);const c=h=>{let u=h;for(;yn[u]!==u;)u=yn[u];for(;yn[h]!==u;){const f=yn[h];yn[h]=u,h=f}return u},l=(h,u)=>{let f=c(h),p=c(u);if(f!==p){if(kr[f]<kr[p]){const g=f;f=p,p=g}yn[p]=f,kr[f]+=kr[p],zo[f]+=zo[p],No[f]+=No[p],Fo[f]+=Fo[p],Ls[f]+=Ls[p],Ds[f]+=Ds[p],Us[f]+=Us[p],Vr[p]>Vr[f]&&(Vr[f]=Vr[p])}};for(let h=r-1;h>e.zb;h--){const u=h*o;let f=!1;for(let g=0;g<s;g++)for(let x=0;x<i;x++){const m=u+x+i*g;if(!t(m))continue;f=!0;const d=Je[e.mat[m]]?.density||1;yn[m]=m,kr[m]=1,Ls[m]=0,Ds[m]=0,Us[m]=0,zo[m]=d,No[m]=(x+.5)*d,Fo[m]=(g+.5)*d,Vr[m]=h,e.feet&&e.feet[m]&&(Ls[m]=1,Ds[m]=x+.5,Us[m]=g+.5),h<r-1&&yn[m+o]>=0&&l(m,m+o),x>0&&yn[m-1]>=0&&l(m,m-1),g>0&&yn[m-i]>=0&&l(m,m-i)}if(!f)continue;const p=new Map;for(let g=0;g<s;g++)for(let x=0;x<i;x++){const m=u+x+i*g;if(yn[m]<0)continue;const d=c(m);let _=p.get(d);_||p.set(d,_={root:d,n:kr[d],mass:zo[d],mx:No[d],my:Fo[d],hold:Ls[d],hx:Ds[d],hy:Us[d],top:Vr[d],x0:x,x1:x,y0:g,y1:g}),x<_.x0&&(_.x0=x),x>_.x1&&(_.x1=x),g<_.y0&&(_.y0=g),g>_.y1&&(_.y1=g),t(m-o)&&(_.hold++,_.hx+=x+.5,_.hy+=g+.5)}n(h,p,c)}}const Nd=new WeakMap;function BS(e){let t=Nd.get(e);if(t)return t;const n=e.reach0,i=e.nx*e.ny;return t={need:new Float32Array(e.mat.length),sound:new Float32Array(e.mat.length)},X0(e,s=>n[s]<ui,(s,r,o)=>{for(let a=s*i;a<(s+1)*i;a++){if(n[a]>=ui)continue;const c=r.get(o(a)),l=c.top+1-s,h=Math.min(c.x1-c.x0,c.y1-c.y0)+1,u=DS*(e.stand??Math.min(.6,.35+.25*Math.min(1,l/(2*h))));t.sound[a]=c.hold/c.n,t.need[a]=u*c.hold/c.n}}),Nd.set(e,t),t}function HS(e,t,n){if(e.hung||e.drop||!e.reach0||e.reach0.length!==e.mat.length||e.nz-e.zb<3||e.total-e.alive<4)return null;const{nx:i,ny:s}=e,r=i*s,{need:o,sound:a}=BS(e);let c=0;if(e.feet)for(let _=0;_<e.mat.length;_++)e.feet[_]&&e.mat[_]!==Wt&&c++;else for(let _=e.zb*r;_<(e.zb+1)*r;_++)e.mat[_]!==Wt&&c++;const l=e.stand??Math.min(.6,.35+.25*Math.min(1,(e.nz-e.zb)/(2*Math.min(e.nx,e.ny)))),h=c/Math.max(1,e.base)/l;let u=Math.min(1,h*NS),f=null;const p=_=>e.mat[_]!==Wt;if(X0(e,p,(_,y,v)=>{for(const M of y.values()){if(M.n<FS||M.hold===0)continue;let E=-1;for(let k=M.y0;k<=M.y1&&E<0;k++)for(let $=M.x0;$<=M.x1;$++){const q=_*r+$+i*k;if(p(q)&&v(q)===M.root){E=q;break}}const w=o[E],T=a[E],b=M.hold/M.n;if(!(w>0)||b>=T*US)continue;const S=M.hx/M.hold,A=M.hy/M.hold;let C=b/w,R=M.mx/M.mass-S,I=M.my/M.mass-A,B=Math.hypot(R,I);if(C>=1&&B<.5)continue;if(B<.3){R=(t-e.ox)/e.cell-S,I=(n-e.oy)/e.cell-A;const k=Math.hypot(R,I);k<.05?(R=1,I=0):(R/=k,I/=k),B=0}else R/=B,I/=B;let O=-1/0,H=0,U=0,N=0;const D=(k,$)=>{const q=(k+.5-S)*R+($+.5-A)*I;q>O+.51&&(H=0,U=0,N=0),q>=O-.51&&(H+=k+.5,U+=$+.5,N++),q>O&&(O=q)};for(let k=M.y0;k<=M.y1;k++)for(let $=M.x0;$<=M.x1;$++){const q=_*r+$+i*k;p(q)&&p(q-r)&&v(q)===M.root&&D($,k)}if(N){if(C>=1){if(B<=(O+.5)*(1-zS))continue;C=Math.min(C,.999)}C<u&&(u=C,f={z:_,dx:R,dy:I,px:e.ox+(H/N+R*.5)*e.cell,py:e.oy+(U/N+I*.5)*e.cell,cell:E})}}}),!f)return null;const g=f,x=new Uint8Array(e.mat.length),m=[g.cell],d=g.z*r;x[g.cell]=1;for(let _=0;_<m.length;_++){const y=m[_],v=y%i,M=Math.floor(y/i)%s,E=w=>{w>=d&&w<e.mat.length&&!x[w]&&e.mat[w]!==Wt&&(x[w]=1,m.push(w))};v>0&&E(y-1),v<i-1&&E(y+1),M>0&&E(y-i),M<s-1&&E(y+i),E(y-r),E(y+r)}return{z:g.z,cells:m,dx:g.dx,dy:g.dy,px:g.px,py:g.py}}const Fd=9.8,GS=12,kS=.995,VS=.9,WS=2,Od=120,qS=.01;function XS(e,t){const n=e.lm;if(!n?.ropes?.length)return[];const i=Hl(t,e),s=(r,o,a)=>{const[c,l]=iS(n,r,o);return[c,l,i+a]};return n.ropes.map((r,o)=>{const a=r.p.length/3,c=r.hang??[],l=new Float64Array((a+2*c.length)*3);for(let d=0;d<a;d++)l.set(s(r.p[d*3],r.p[d*3+1],r.p[d*3+2]),d*3);const h=[],u=[];for(let d=0;d+1<a;d++)h.push(d,d+1),u.push(r.r);const f=`${e.id}/${o}`,p=c.map((d,_)=>{const y=a+2*_,v=y+1,M=s(d.to[0],d.to[1],d.to[2]);for(let w=0;w<3;w++)l[y*3+w]=(l[d.at*3+w]+M[w])/2;l.set(M,v*3);const E=h.length/2;return h.push(d.at,y,y,v),u.push(d.r,d.r),{top:d.at,mid:y,bot:v,e0:E,e1:E+1,key:`${f}/${_}`,pin:{node:v,b:`lm:${d.deck}`,x:M[0],y:M[1],z:M[2]}}}),g=(d,_)=>_?{node:d,b:`lm:${_}`,x:l[d*3],y:l[d*3+1],z:l[d*3+2]}:null,x=new Float64Array(h.length/2);for(let d=0;d<x.length;d++){const _=h[d*2],y=h[d*2+1];x[d]=Math.hypot(l[y*3]-l[_*3],l[y*3+1]-l[_*3+1],l[y*3+2]-l[_*3+2])}const m=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let d=0;d<l.length/3;d++)for(let _=0;_<3;_++)m[_]=Math.min(m[_],l[d*3+_]),m[_+3]=Math.max(m[_+3],l[d*3+_]);return{key:f,owner:e.id,n:a,rest:l,edges:new Int32Array(h),len:x,rad:new Float64Array(u),look:r.look??0,ends:[g(0,r.ends[0]),g(a-1,r.ends[1])],hang:p,box:m}})}function $S(e){const t=Array.from(e.rest);return{pos:t,prev:t.slice(),cable:0,cut:[],loose:[],freed:[],dead:[],still:0}}function YS(e,t,n){if(n<e.n)return!!(!t.cable||n===0&&e.ends[0]&&!t.loose.includes(0)||n===e.n-1&&e.ends[1]&&!t.loose.includes(1));if((n-e.n)%2===1){const i=(n-e.n-1)/2;return!t.freed.includes(i)}return!1}function jS(e,t,n){if(!t)return!0;if(t.dead.includes(n)||t.freed.includes(n))return!1;const i=e.hang[n];return t.cut.includes(i.e0)||t.cut.includes(i.e1)?!1:!t.cable||t.pos[i.top*3+2]>=e.rest[i.top*3+2]-WS}function KS(e,t,n,i){if(t.still>=Od)return 0;const s=t.pos.length/3,r=t.pos,o=t.prev,a=new Float64Array(s);let c=!1;for(let g=0;g<s;g++)YS(e,t,g)||(a[g]=1,c=!0);if(!c)return t.still=Od,0;const l=new Uint8Array(e.len.length);for(const g of t.cut)l[g]=1;const h=Math.max(1,Math.round(n*60)),u=n/h,f=r.slice();for(let g=0;g<h;g++){for(let x=0;x<s;x++){if(!a[x]){o[x*3]=r[x*3],o[x*3+1]=r[x*3+1],o[x*3+2]=r[x*3+2];continue}const m=r[x*3+2]<ta,d=m?VS:kS,_=m?Fd*.3:Fd;for(let y=0;y<3;y++){const v=r[x*3+y],M=(v-o[x*3+y])*d;o[x*3+y]=v,r[x*3+y]=v+M-(y===2?_*u*u:0)}}for(let x=0;x<GS;x++)for(let m=0;m<e.len.length;m++){if(l[m])continue;const d=e.edges[m*2],_=e.edges[m*2+1],y=a[d],v=a[_];if(y+v===0)continue;const M=r[_*3]-r[d*3],E=r[_*3+1]-r[d*3+1],w=r[_*3+2]-r[d*3+2],T=Math.hypot(M,E,w);if(T<=e.len[m]||T<1e-9)continue;const b=(T-e.len[m])/(T*(y+v));r[d*3]=r[d*3]+M*b*y,r[d*3+1]=r[d*3+1]+E*b*y,r[d*3+2]=r[d*3+2]+w*b*y,r[_*3]=r[_*3]-M*b*v,r[_*3+1]=r[_*3+1]-E*b*v,r[_*3+2]=r[_*3+2]-w*b*v}for(let x=0;x<s;x++){if(!a[x])continue;const m=i.floor(r[x*3],r[x*3+1])+(x<e.n?e.rad[0]:.2);r[x*3+2]<m&&(r[x*3+2]=m,o[x*3]=r[x*3],o[x*3+1]=r[x*3+1],o[x*3+2]=m)}}for(let g=0;g<s;g++){if(!a[g])continue;const x=r[g*3],m=r[g*3+1],d=r[g*3+2],_=i.hull(x,m,d);if(_){r[g*3]=x+_[0]*_[3],r[g*3+1]=m+_[1]*_[3];continue}g<e.n&&i.solid(x,m,d)&&(r[g*3]=o[g*3],r[g*3+1]=o[g*3+1],r[g*3+2]=Math.max(d,o[g*3+2]),o[g*3+2]=r[g*3+2])}let p=0;for(let g=0;g<s;g++)p=Math.max(p,Math.hypot(r[g*3]-f[g*3],r[g*3+1]-f[g*3+1],r[g*3+2]-f[g*3+2]));return t.still=p<qS?t.still+1:0,p}function ZS(e,t){if(!t||!t.cable&&!t.freed.length)return e.box;const n=t.pos,i=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let s=0;s<n.length/3;s++)for(let r=0;r<3;r++)i[r]=Math.min(i[r],n[s*3+r]),i[r+3]=Math.max(i[r+3],n[s*3+r]);return i}function JS(e,t,n,i){const s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],r=[i[0]-n[0],i[1]-n[1],i[2]-n[2]],o=[e[0]-n[0],e[1]-n[1],e[2]-n[2]],a=s[0]*s[0]+s[1]*s[1]+s[2]*s[2],c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],l=r[0]*o[0]+r[1]*o[1]+r[2]*o[2];let h,u;if(a<1e-12&&c<1e-12)return o[0]*o[0]+o[1]*o[1]+o[2]*o[2];if(a<1e-12)h=0,u=Math.max(0,Math.min(1,l/c));else{const x=s[0]*o[0]+s[1]*o[1]+s[2]*o[2];if(c<1e-12)u=0,h=Math.max(0,Math.min(1,-x/a));else{const m=s[0]*r[0]+s[1]*r[1]+s[2]*r[2],d=a*c-m*m;h=d>1e-12?Math.max(0,Math.min(1,(m*l-x*c)/d)):0,u=(m*h+l)/c,u<0?(u=0,h=Math.max(0,Math.min(1,-x/a))):u>1&&(u=1,h=Math.max(0,Math.min(1,(m-x)/a)))}}const f=o[0]+s[0]*h-r[0]*u,p=o[1]+s[1]*h-r[1]*u,g=o[2]+s[2]*h-r[2]*u;return f*f+p*p+g*g}function QS(e,t,n,i,s){const r=[],o=t?t.pos:e.rest;for(let a=0;a<e.len.length;a++){if(t?.cut.includes(a))continue;const c=e.edges[a*2],l=e.edges[a*2+1],h=s+e.rad[a],u=[o[c*3],o[c*3+1],o[c*3+2]],f=[o[l*3],o[l*3+1],o[l*3+2]];JS(u,f,n,i)<h*h&&r.push(a)}return r}const tw={magma:2.4,chest:2.8,atomic:3,laser:3,lightning:3.2,eyes:3.4,swarm:3.2,missiles:3.8,boulder:4,howl:4,honk:4.4,glow:4.2,fire:4.4,yarn:4.6,darts:4.8,spit:5.5,trash:5.5},ew=.17,$0=45,nw=150,iw=.25,Bd={ranged:7,stomp:6},xl=()=>({v:1,rest:0,spent:!1}),Hd=e=>!e.spent&&e.v>0;function Gd(e,t){t>0&&(e.v=Math.max(0,e.v-t),e.v<1e-6?(e.v=0,e.spent=!0,e.rest=nw):e.rest=$0)}function kd(e,t,n){if(n&&!e.spent){e.v<1&&(e.rest=$0);return}if(e.rest>0){e.rest--;return}e.v<1&&(e.v=Math.min(1,e.v+1/(t*60))),e.spent&&e.v>=iw&&(e.spent=!1)}const rw=(e,t,n)=>n*t/(tw[e.ranged??"atomic"]*60),sw=(e,t)=>t*ew*e.stomp;let Xr=le,_n=1;const Vu=3;function eu(e,t=e){Xr=e,_n=e/Math.min(t,Vu*le),Math.abs(_n-1)<1e-9&&(_n=1)}const vl=6,po=2,rl=96,Y0={wet:.2,keep:.5,pieces:1,dust:1.5,span:2,sphere:1,dry:4,flat:zb,sand:.07,tire:1},Ve={...Y0},Vd=.9,ow=3,yl=16,aw=.2,lw=16,cw=.5,hw=.6,da=16,ea=6,uw=40,Wu=e=>Math.max(1,e/uw),Zr={splitMin:da,sand:0,rest:24},fw=3,dw=48,Wd=3,pw=8,mw=.6,gw=.45,qd=1<<24,xw=.5,vw=24,yw=e=>Math.max(vw,xw*e),_w=(e,t)=>(t*e)**3,Mw=8,bw=60,Sw=.85,Fn=9.8,Xd=70,j0=.9,ww=Math.cos(Math.atan(j0)),$d=.5,Ew=24,nu=1440,Yd=1.5,Hc=180,Tw=480,Aw=1,Rw=4,Cw=1.45,Pw=.8,Iw=.6,Lw=.2,K0=.12,Dw=.1,Uw=.2;function zw(e){const t=(e.nz-e.zb)*e.cell,n=Math.min(e.nx,e.ny)*e.cell;return e.stand??Math.min(.6,.35+.25*Math.min(1,t/(2*n)))}function wr(e,t,n){const i=e.nx*e.ny,s=t%e.nx,r=Math.floor(t/e.nx)%e.ny,o=Math.floor(t/i);n[0]=s>0?t-1:-1,n[1]=s<e.nx-1?t+1:-1,n[2]=r>0?t-e.nx:-1,n[3]=r<e.ny-1?t+e.nx:-1,n[4]=o>0?t-i:-1,n[5]=o<e.nz-1?t+i:-1}function Nw(e){const t=new Uint8Array(e.mat.length),n=[],i=e.nx*e.ny,s=i*e.zb;if(e.feet)for(let o=0;o<e.feet.length;o++)e.feet[o]&&e.mat[o]!==Wt&&(t[o]=1,n.push(o));else for(let o=0;o<i;o++)e.mat[s+o]!==Wt&&(t[s+o]=1,n.push(s+o));const r=[0,0,0,0,0,0];for(;n.length;){const o=n.pop();wr(e,o,r);for(const a of r)a>=0&&!t[a]&&e.mat[a]!==Wt&&(t[a]=1,n.push(a))}return t}function no(e,t,n,i){const s=[],r=[0,0,0,0,0,0];for(let o=0;o<e.mat.length;o++){if(t[o]||e.mat[o]===Wt||n&&n[o]!==i)continue;const a=[],c=[o];for(t[o]=1;c.length;){const l=c.pop();a.push(l),wr(e,l,r);for(const h of r)h>=0&&!t[h]&&e.mat[h]!==Wt&&(!n||n[h]===i)&&(t[h]=1,c.push(h))}s.push(a)}return s}function Fw(e,t){const n=[],i=[0,0,0,0,0,0],s=new Uint8Array(e.mat.length);for(let r=0;r<e.mat.length;r++){if(!t[r]||s[r])continue;const o=[],a=[r];for(s[r]=1;a.length;){const c=a.pop();o.push(c),wr(e,c,i);for(const l of i)l>=0&&t[l]&&!s[l]&&(s[l]=1,a.push(l))}n.push(o)}return n}function mo(e,t,n=0){if(t.length<4*po||n>=4)return[t];const i=e.nx*e.ny;let s=e.nx,r=e.ny,o=e.nz,a=-1,c=-1,l=-1;for(const E of t){const w=E%e.nx,T=Math.floor(E/e.nx)%e.ny,b=Math.floor(E/i);w<s&&(s=w),T<r&&(r=T),b<o&&(o=b),w>a&&(a=w),T>c&&(c=T),b>l&&(l=b)}const h=a-s+1,u=c-r+1,f=l-o+1,p=new Uint8Array(h*u),g=new Uint8Array(h*f),x=new Uint8Array(u*f);for(const E of t){const w=E%e.nx-s,T=Math.floor(E/e.nx)%e.ny-r,b=Math.floor(E/i)-o;p[w+h*T]=1,g[w+h*b]=1,x[T+u*b]=1}const m=E=>{let w=0;for(let T=0;T<E.length;T++)w+=E[T];return w/E.length};if(Math.min(m(p),m(g),m(x))>=Sw)return[t];const d=h>=u&&h>=f?0:u>=f?1:2,_=d===0?s+h/2:d===1?r+u/2:o+f/2,y=[],v=[];for(const E of t)((d===0?E%e.nx:d===1?Math.floor(E/e.nx)%e.ny:Math.floor(E/i))+.5<_?y:v).push(E);const M=[];for(const E of[y,v])for(const w of Z0(e,E))M.push(...mo(e,w,n+1));return M}function Z0(e,t){const n=[],i=[0,0,0,0,0,0],s=new Set(t),r=new Set;for(const o of[...t].sort((a,c)=>a-c)){if(r.has(o))continue;const a=[],c=[o];for(r.add(o);c.length;){const l=c.pop();a.push(l),wr(e,l,i);for(const h of i)h>=0&&s.has(h)&&!r.has(h)&&(r.add(h),c.push(h))}n.push(a)}return n}function Zi(e,t,n,i,s){let r=t.nx,o=t.ny,a=t.nz,c=-1,l=-1,h=-1;const u=t.nx*t.ny;for(const D of i){const k=D%t.nx,$=Math.floor(D/t.nx)%t.ny,q=Math.floor(D/u);k<r&&(r=k),$<o&&(o=$),q<a&&(a=q),k>c&&(c=k),$>l&&(l=$),q>h&&(h=q)}const f=c-r+1,p=l-o+1,g=h-a+1,x=new Uint8Array(f*p*g),m=new Uint8Array(f*p*g),d=[0,0,0,0,0,0];let _=0,y=0,v=0,M=0;for(const D of i){const k=D%t.nx,$=Math.floor(D/t.nx)%t.ny,q=Math.floor(D/u),J=t.mat[D],tt=k-r+f*($-o+p*(q-a));x[tt]=J,m[tt]=t.ext[D];const V=Je[J]?.density??1,[X,Q,et]=s(k,$,q);_+=V,y+=X*V,v+=Q*V,M+=et*V,d[J]+=1}const E=y/_,w=v/_,T=M/_,b=t.cell;let S=0,A=0,C=0;for(const D of i){const k=D%t.nx,$=Math.floor(D/t.nx)%t.ny,q=Math.floor(D/u),J=Je[t.mat[D]]?.density??1,[tt,V,X]=s(k,$,q),Q=tt-E,et=V-w,K=X-T;S+=J*(et*et+K*K),A+=J*(Q*Q+K*K),C+=J*(Q*Q+et*et)}const R=_*b*b/6,I=b*b*b,[B,O,H]=s(r,o,a);let U=1,N=-1;for(let D=1;D<d.length;D++)d[D]>N&&(N=d[D],U=D);return{id:e.nextChunkId++,bid:n,cell:b,nx:f,ny:p,nz:g,mat:x,ext:m,lx:B-b/2-E,ly:O-b/2-w,lz:H-b/2-T,x:E,y:w,z:T,bx:E,by:w,bz:T,n:i.length,n0:i.length,brittle:Je[U].brittle,gen:0,asleep:!1,scored:!1,impact:0,conflictTicks:0,hinge:null,vx:0,vy:0,vz:0,qx:0,qy:0,qz:0,qw:1,wx:0,wy:0,wz:0,mass:_*I,radius:.5*Math.hypot(f*b,p*b,g*b),ix:(S+R)*I,iy:(A+R)*I,iz:(C+R)*I,jolt:0,age:0,still:0,hits:0,onPiece:!1,ztop:NaN,byaw:0,grindCool:0,onto:t.onto??0}}const io=e=>(t,n,i)=>[e.ox+(t+.5)*e.cell,e.oy+(n+.5)*e.cell,e.oz+(i+.5)*e.cell];function ro(e,t){const n=t.yaw??0;if(!n)return e;const i=Math.cos(n),s=Math.sin(n),r=e.x*i-e.y*s,o=e.x*s+e.y*i;return e.x=r,e.y=o,e.bx=r,e.by=o,e.qx=0,e.qy=0,e.qz=Math.sin(n/2),e.qw=Math.cos(n/2),e.byaw=n,e}function $s(e,t,n,i){const s=e.byaw??0;if(!s)return[e.bx+t,e.by+n,e.bz+i];const r=Math.cos(s),o=Math.sin(s);return[e.bx+t*r-n*o,e.by+t*o+n*r,e.bz+i]}function Er(e,t){for(const n of t)e.mat[n]=Wt,e.alive--}function iu(e,t,n,i,s){const r=Nw(t),o=no(t,r),a={cells:[],pts:0},c=[],l=[];for(const h of o)for(const u of(t.panel?Ow(t,h):[h]).flatMap(f=>mo(t,f))){if(u.length<vl){for(const _ of u)a.pts+=Je[t.mat[_]]?.score??0,a.cells.push(_);Er(t,u);continue}const f=ro(Zi(e,t,n,u,io(t)),t);Er(t,u);for(const _ of u)l.push(_);let p=i-f.x,g=s-f.y;const x=Math.hypot(p,g)||1;p/=x,g/=x;const m=f.nz*f.cell,d=.35*(Math.min(.9,.25+m/200)*Math.min(1,x/(m*.5+1))+.15);f.vx=p*.6,f.vy=g*.6,f.wx=-g*d,f.wy=p*d,c.push(f)}return{chunks:c,crumbs:a,left:l}}function Ow(e,t){const n=new Map;for(const s of t){const r=Math.floor((s%e.nx+.5)*e.cell/e.panel);let o=n.get(r);o||n.set(r,o=[]),o.push(s)}const i=[];for(const s of n.values())for(const r of Z0(e,s))i.push(r);return i}const Bw=[0,1,4,3,6,2],ka=10,Hw=5,Gw=4,kw=12,jd=1.2;function Vw(e,t,n,i,s,r,o,a=1){const c={cells:[],pts:0},l=[],h=[];if(!t.reach0||!t.reach||t.reach.length!==t.mat.length)return{chunks:l,crumbs:c,left:h};i=Math.max(0,i-ka),s=Math.max(0,s-ka),r=Math.min(t.nx-1,r+ka),o=Math.min(t.ny-1,o+ka),Fu(t,t.reach,i,s,r,o);const{nx:u,ny:f,nz:p}=t,g=u*f,x=Bl(n),m=Hw*t.cell*a,d=io(t),_=t.yaw??0,y=(A,C,R)=>{const[I,B,O]=d(A,C,R);if(!_)return[I,B,O];const H=Math.cos(_),U=Math.sin(_);return[I*H-B*U,I*U+B*H,O]},v=new Set;for(let A=0;A<p;A++)for(let C=s;C<=o;C++)for(let R=i;R<=r;R++){const I=R+u*(C+f*A),B=t.mat[I];if(B===Wt)continue;const O=t.reach[I],H=t.reach0[I];if(O>=ui||H>=ui||O<=H+(Bw[B]??1)*Ve.span)continue;const[U,N,D]=y(R,C,A);v.add(to(U,N,D,m,x))}if(!v.size)return{chunks:l,crumbs:c,left:h};const M=new Int32Array(t.mat.length).fill(-1),E=new Map;for(let A=0;A<p;A++)for(let C=s;C<=o;C++)for(let R=i;R<=r;R++){const I=R+u*(C+f*A);if(t.mat[I]===Wt||t.reach[I]===0||t.reach[I]<=t.reach0[I])continue;const[B,O,H]=y(R,C,A),U=to(B,O,H,m,x);if(!v.has(U))continue;let N=E.get(U);N===void 0&&E.set(U,N=E.size),M[I]=N}const w=new Uint8Array(t.mat.length),T=[0,0,0,0,0,0],b=[];for(let A=0;A<E.size;A++)for(const C of no(t,w,M,A))for(const R of mo(t,C))b.push({comp:R,want:A});const S=new Set(b.filter(A=>A.comp.length>=Gw).sort((A,C)=>C.comp.length-A.comp.length).slice(0,kw));for(const A of b)if(!S.has(A)){for(const C of A.comp)c.pts+=Je[t.mat[C]]?.score??0,c.cells.push(C);Er(t,A.comp)}for(const A of b){if(!S.has(A))continue;const{comp:C,want:R}=A;let I=0,B=0,O=0,H=0;for(const N of C){wr(t,N,T);for(const D of T)if(D>=0&&t.mat[D]!==Wt&&M[D]!==R){const[k,$,q]=d(D%u,Math.floor(D/u)%f,Math.floor(D/g));I+=k,B+=$,O+=q,H++}}const U=Zi(e,t,n,C,d);if(H){let N=U.x-I/H,D=U.y-B/H,k=U.z-O/H;const $=Math.hypot(N,D,k)||1;N/=$,D/=$,k/=$;const q=Math.hypot(N,D)||1;U.vx=N/q*jd,U.vy=D/q*jd,U.vz=0,U.wx=-D*.4,U.wy=N*.4}if(ro(U,t),_){const N=Math.cos(_),D=Math.sin(_),k=U.vx*N-U.vy*D,$=U.vx*D+U.vy*N;U.vx=k,U.vy=$;const q=U.wx*N-U.wy*D,J=U.wx*D+U.wy*N;U.wx=q,U.wy=J}Er(t,C);for(const N of C)h.push(N);l.push(U)}return{chunks:l,crumbs:c,left:h}}const Ww=3.5,qw=7,Xw=1,Gc=3,$w=2;function Yw(e,t,n,i,s,r,o,a,c,l){const{keep:h,coarse:u=1,crush:f}=l,p={cells:[],pts:0},g=[],x=[],m=[],d={chunks:x,crumbs:p,left:m,crumbMats:g,crushed:0,small:0,over:0,spared:0},_=t.yaw??0,[y,v]=_?Ei(_,i,s):[i,s],{nx:M,ny:E,nz:w,cell:T}=t,b=Math.max(qw,Ww*T,l.spacing??0)*u,S=Bl(n),A=io(t),C=Math.cos(_),R=Math.sin(_),I=[0,0,0],B=(K,ot,mt,F)=>{const[gt,_t,yt]=A(K,ot,mt);return O0(gt*C-_t*R,gt*R+_t*C,yt,b,S,F)},O=K=>Math.floor((K-t.ox)/T),H=K=>Math.floor((K-t.oy)/T),U=K=>Math.floor((K-t.oz)/T),N=new Map,D=new Set;{const K=Math.max(0,O(y-o)),ot=Math.min(M-1,O(y+o)),mt=Math.max(0,H(v-o)),F=Math.min(E-1,H(v+o)),gt=c?Math.max(0,U(r-o)):0,_t=Math.min(w-1,U(c?r+o:a));for(let yt=gt;yt<=_t;yt++)for(let pt=mt;pt<=F;pt++)for(let Ht=K;Ht<=ot;Ht++){const xt=Ht+M*(pt+E*yt);if(t.mat[xt]===Wt)continue;const[Tt,$t,qt]=A(Ht,pt,yt),G=Tt-y,P=$t-v,Z=c?qt-r:0;if(G*G+P*P+Z*Z>o*o)continue;D.add(xt);const at=B(Ht,pt,yt,I);N.has(at)||N.set(at,[I[0]*C+I[1]*R,-I[0]*R+I[1]*C,I[2]])}}if(!N.size)return d;const k=new Map,$=new Map,q=new Set,J=Xw*b;for(const[K,ot,mt]of N.values()){const F=Math.max(0,O(K-J)),gt=Math.min(M-1,O(K+J)),_t=Math.max(0,H(ot-J)),yt=Math.min(E-1,H(ot+J)),pt=Math.max(0,U(mt-J)),Ht=Math.min(w-1,U(mt+J));for(let xt=pt;xt<=Ht;xt++)for(let Tt=_t;Tt<=yt;Tt++)for(let $t=F;$t<=gt;$t++){const qt=$t+M*(Tt+E*xt);if(t.mat[qt]===Wt||q.has(qt))continue;q.add(qt);const[G,P,Z]=A($t,Tt,xt);if((G-K)**2+(P-ot)**2+(Z-mt)**2>J*J)continue;const at=B($t,Tt,xt);if(!N.has(at))continue;if(f&&f(G*C-P*R,G*R+P*C,Z)){p.pts+=Je[t.mat[qt]]?.score??0,p.cells.push(qt),g.push(t.mat[qt]),t.mat[qt]=Wt,t.alive--,d.crushed++;continue}let ft=$.get(at);ft===void 0&&$.set(at,ft=$.size),k.set(qt,ft)}}const tt=[],V=[0,0,0,0,0,0],X=new Set;for(const[K,ot]of k){if(X.has(K))continue;const mt=[K];X.add(K);for(let F=0;F<mt.length;F++){wr(t,mt[F],V);for(const gt of V)gt>=0&&!X.has(gt)&&k.get(gt)===ot&&(X.add(gt),mt.push(gt))}for(const F of mo(t,mt))tt.push(F)}const Q=K=>K.some(ot=>D.has(ot)),et=new Set(tt.filter(K=>K.length>=Gc).sort((K,ot)=>(Q(ot)?1:0)-(Q(K)?1:0)||ot.length-K.length).slice(0,Math.max(0,h)));for(const K of tt)if(!et.has(K)){if(!Q(K)||c&&K.length>=Gc){d.spared+=K.length;continue}K.length<Gc?d.small+=K.length:d.over+=K.length;for(const ot of K)p.pts+=Je[t.mat[ot]]?.score??0,p.cells.push(ot),g.push(t.mat[ot]);Er(t,K)}for(const K of tt){if(!et.has(K))continue;const ot=Zi(e,t,n,K,A);let mt=ot.x-y,F=ot.y-v;const gt=Math.hypot(mt,F)||1;mt/=gt,F/=gt;const _t=$w*re(e,.6,1.2);if(ot.vx=mt*_t,ot.vy=F*_t,ot.vz=0,ot.wx=-F*.6+re(e,-.3,.3),ot.wy=mt*.6+re(e,-.3,.3),ro(ot,t),_){const yt=ot.vx*C-ot.vy*R,pt=ot.vx*R+ot.vy*C;ot.vx=yt,ot.vy=pt;const Ht=ot.wx*C-ot.wy*R,xt=ot.wx*R+ot.wy*C;ot.wx=Ht,ot.wy=xt}Er(t,K);for(const yt of K)m.push(yt);x.push(ot)}return d}function jw(e,t,n){const i=e.yaw??0;i&&t!==void 0&&n!==void 0&&([t,n]=Ei(i,t,n));const s=Kw(e,t,n);if(!i)return s;const[r,o]=eo(i,s.px,s.py),[a,c]=eo(i,s.dx,s.dy);return{...s,px:r,py:o,dx:a,dy:c}}function Kw(e,t,n){const i={unstable:!1,crush:!1,dx:0,dy:0,px:0,py:0},s=e.nx*e.ny,r=e.cell;let o=0,a=0,c=0,l=0,h=0,u=0;const f=[];for(let R=0;R<e.mat.length;R++){const I=e.mat[R];if(I===Wt)continue;const B=R%e.nx,O=Math.floor(R/e.nx)%e.ny,H=Math.floor(R/s),U=Je[I]?.density??1;o+=U,a+=(B+.5)*U,c+=(O+.5)*U,(e.feet?e.feet[R]:H===e.zb)&&(f.push(R),l++,h+=B+.5,u+=O+.5)}if(o===0)return i;if(e.hung)return l===0?{...i,crush:!0}:i;if(l===0||l<e.base*Uw)return{...i,crush:!0};const p=a/o,g=c/o,x=h/l,m=u/l,d=l<e.base*zw(e);if(d&&e.drop)return{...i,crush:!0};let _=p-x,y=g-m,v=Math.hypot(_,y);const M=v>=.05;if(d)_=e.nx/2-x,y=e.ny/2-m,v=Math.hypot(_,y),v<.3&&t!==void 0&&n!==void 0&&(_=(t-e.ox)/r-x,y=(n-e.oy)/r-m,v=Math.hypot(_,y)),v<.05&&(_=M?p-x:1,y=M?g-m:0,v=Math.hypot(_,y));else if(!M)return i;_/=v,y/=v;const E=M?Math.hypot(p-x,g-m):0;let w=-1/0;for(const R of f){const I=R%e.nx,B=Math.floor(R/e.nx)%e.ny,O=(I+.5-x)*_+(B+.5-m)*y;O>w&&(w=O)}const T=w+.5,b=d||E>T*(1-Dw);let S=0,A=0,C=0;for(const R of f){const I=R%e.nx,B=Math.floor(R/e.nx)%e.ny;(I+.5-x)*_+(B+.5-m)*y>=w-.51&&(S+=I+.5,A+=B+.5,C++)}return{unstable:b,crush:!1,dx:_,dy:y,px:e.ox+(S/C+_*.5)*r,py:e.oy+(A/C+y*.5)*r}}function Zw(e,t,n,i){const s={chunks:[],crumbs:{cells:[],pts:0},left:[]};if(t.alive<vl)return s;const r=t.oz+t.zb*t.cell,o=t.yaw??0,[a,c]=o?Ei(o,i.dx,i.dy):[i.dx,i.dy],l=t.nx*t.ny,h=no(t,new Uint8Array(t.mat.length));for(const f of h){if(f.length<vl){for(const E of f)s.crumbs.pts+=Je[t.mat[E]]?.score??0,s.crumbs.cells.push(E);continue}let p=i.px,g=i.py;if(h.length>1){let E=-1/0,w=0,T=0,b=0;for(const S of f){if(!(t.feet?t.feet[S]:Math.floor(S/l)===t.zb))continue;const A=(S%t.nx+.5)*a+(Math.floor(S/t.nx)%t.ny+.5)*c;A>E+.51&&(E=A,w=0,T=0,b=0),A>=E-.51&&(w+=S%t.nx+.5,T+=Math.floor(S/t.nx)%t.ny+.5,b++,A>E&&(E=A))}if(b){const S=t.ox+(w/b+a*.5)*t.cell,A=t.oy+(T/b+c*.5)*t.cell;[p,g]=o?eo(o,S,A):[S,A]}}const x=ro(Zi(e,t,n,f,io(t)),t),m=eE(t,f),d=m.length>1?m.map(E=>ro(Zi(e,t,n,E,io(t)),t)):[x],_=x,y=(_.x-p)*i.dx+(_.y-g)*i.dy,v=.03*Math.hypot(_.x-p,_.y-g,_.z-r);y<v&&(p+=(y-v)*i.dx,g+=(y-v)*i.dy);const M=d.length>1?Jw(_,p,g,r):null;for(const E of d)E.hinge={px:p,py:g,pz:r,dx:i.dx,dy:i.dy,rx:E.x-p,ry:E.y-g,rz:E.z-r,theta:0,omega:K0,back:0,load:M,joint:E!==d[0]?1:0},s.chunks.push(E)}const u=[];for(let f=0;f<t.mat.length;f++)t.mat[f]!==Wt&&u.push(f);return Er(t,u),s}function J0(e,t){const n=e.nz*e.cell,i=Math.max(e.nx,e.ny)*e.cell;return t*t+(n*n+i*i)/12}function Jw(e,t,n,i){const s=e.x-t,r=e.y-n,o=e.z-i;return{rx:s,ry:r,rz:o,inertia:J0(e,Math.hypot(s,r,o))}}const Qw=.75,tE=2,Kd=40,Zd=12;function eE(e,t){if(e.hung||e.drop||t.length<Kd+Zd)return[t];const n=e.nx*e.ny,i=new Int32Array(e.nz+1),s=Array.from({length:e.nz},()=>[1e9,-1,1e9,-1]);for(const u of t){const f=Math.floor(u/n),p=u%e.nx,g=Math.floor(u/e.nx)%e.ny,x=s[f];i[f]++,p<x[0]&&(x[0]=p),p>x[1]&&(x[1]=p),g<x[2]&&(x[2]=g),g>x[3]&&(x[3]=g)}const r=s.map(u=>u[1]<0?0:(u[1]-u[0]+1)*(u[3]-u[2]+1)),o=r.slice();for(let u=e.nz-2;u>=0;u--)o[u]=Math.max(o[u],o[u+1]);const a=[];for(let u=1,f=0;u<e.nz;u++){if(f+=i[u-1],f<Kd||t.length-f<Zd||!r[u-1])continue;const p=o[u]/r[u-1];p<Qw&&a.push({z:u,by:(1-p)*Math.sqrt((t.length-f)/t.length)})}if(!a.length)return[t];const c=[],l=Math.max(4,e.nz/7);for(const u of a.sort((f,p)=>p.by-f.by||f.z-p.z))c.length<tE&&c.every(f=>Math.abs(f-u.z)>=l)&&c.push(u.z);c.sort((u,f)=>u-f);const h=Array.from({length:c.length+1},()=>[]);for(const u of t){const f=Math.floor(u/n);let p=0;for(;p<c.length&&f>=c[p];)p++;h[p].push(u)}return h.filter(u=>u.length)}function nE(e,t,n,i){const s=ro(Zi(e,t,n,i.cells,io(t)),t),r=t.yaw??0;s.onto=1;let[o,a]=r?eo(r,i.px,i.py):[i.px,i.py];const[c,l]=r?eo(r,i.dx,i.dy):[i.dx,i.dy],h=t.oz+i.z*t.cell,u=(s.x-o)*c+(s.y-a)*l,f=.03*Math.hypot(s.x-o,s.y-a,s.z-h);return u<f&&(o+=(u-f)*c,a+=(u-f)*l),s.hinge={px:o,py:a,pz:h,dx:c,dy:l,rx:s.x-o,ry:s.y-a,rz:s.z-h,theta:0,omega:K0,back:0,load:null,joint:0},Er(t,i.cells),{chunks:[s],crumbs:{cells:[],pts:0},left:i.cells}}function Q0(e,t,n,i,s,r,o){const a=2*(t*o-n*r),c=2*(n*s-e*o),l=2*(e*r-t*s);return[s+i*a+(t*l-n*c),r+i*c+(n*a-e*l),o+i*l+(e*c-t*a)]}function so(e,t,n,i){return Q0(e.qx,e.qy,e.qz,e.qw,t,n,i)}function Gl(e,t,n,i){return Q0(-e.qx,-e.qy,-e.qz,e.qw,t,n,i)}const Va=[0,0,0];function Jd(e,t,n,i,s,r,o,a){const c=2*(t*o-n*r),l=2*(n*s-e*o),h=2*(e*r-t*s);a[0]=s+i*c+(t*h-n*l),a[1]=r+i*l+(n*c-e*h),a[2]=o+i*h+(e*l-t*c)}function Ho(e,t,n,i,s){const r=.4*e.mass*e.radius*e.radius;return Jd(-e.qx,-e.qy,-e.qz,e.qw,t,n,i,Va),Jd(e.qx,e.qy,e.qz,e.qw,Va[0]/(e.ix||r),Va[1]/(e.iy||r),Va[2]/(e.iz||r),s),s}const ru=[0,0,0],tm=[0,0,0];function sl(e,t,n,i,s,r,o){const a=Math.cos(i),c=Math.sin(i),l=e*s+t*r+n*o;return[s*a+(t*o-n*r)*c+e*l*(1-a),r*a+(n*s-e*o)*c+t*l*(1-a),o*a+(e*r-t*s)*c+n*l*(1-a)]}function iE(e,t){const{wx:n,wy:i,wz:s}=e,r=n*t*.5,o=i*t*.5,a=s*t*.5,{qx:c,qy:l,qz:h,qw:u}=e,f=u*r+l*a-h*o+c,p=u*o+h*r-c*a+l,g=u*a+c*o-l*r+h,x=u-(c*r+l*o+h*a),m=Math.hypot(f,p,g,x)||1;e.qx=f/m,e.qy=p/m,e.qz=g/m,e.qw=x/m}function Ti(e,t,n,i){const s=e.lx+(t+.5)*e.cell,r=e.ly+(n+.5)*e.cell,o=e.lz+(i+.5)*e.cell,[a,c,l]=so(e,s,r,o);return[e.x+a,e.y+c,e.z+l]}const zs=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(n||t||e)&&zs.push([n,t,e]);function pa(e){if(e.cc)return e.cc;const t=[e.nx,e.ny,e.nz],n=e.nx>=e.ny&&e.nx>=e.nz?0:e.ny>=e.nz?1:2,i=t[n],s=Math.max(1,Math.min(...t.filter((u,f)=>f!==n))),r=Math.max(1,Math.min(6,Math.round(i/Math.max(3,s*1.5)))),o=new Float64Array(r*zs.length).fill(-1/0),a=new Int32Array(r*zs.length).fill(-1),c=[0,0,0];for(let u=0;u<e.mat.length;u++){if(e.mat[u]===Wt)continue;c[0]=u%e.nx,c[1]=Math.floor(u/e.nx)%e.ny,c[2]=Math.floor(u/(e.nx*e.ny));const f=Math.min(r-1,Math.floor(c[n]*r/i));for(let p=0;p<zs.length;p++){const g=zs[p],x=g[0]*c[0]+g[1]*c[1]+g[2]*c[2],m=f*zs.length+p;x>o[m]&&(o[m]=x,a[m]=u)}}const l=new Set,h=[];for(const u of a)u<0||l.has(u)||(l.add(u),h.push(u%e.nx,Math.floor(u/e.nx)%e.ny,Math.floor(u/(e.nx*e.ny))));return h.length===0&&h.push(0,0,0),e.cc=new Int32Array(h),e.cc}const rE=1.5;function Qd(e){return(6+(1-e.brittle)*10)*sE(e)}function sE(e){const t=1-2*(e.qx*e.qx+e.qy*e.qy),n=Math.min(1,Math.max(0,(1-t)/.5));return 1-(1-Ve.wet)*n*n*(3-2*n)}function oE(e,t,n){const i=e.hinge,s=-i.dy,r=i.dx,o=Xr,a=i.load??null,[c,l]=a?sl(s,r,0,i.theta,a.rx,a.ry,a.rz):sl(s,r,0,i.theta,i.rx,i.ry,i.rz),h=c*i.dx+l*i.dy,u=a?Math.hypot(a.rx,a.ry,a.rz):Math.hypot(i.rx,i.ry,i.rz),f=a?a.inertia:J0(e,u),p=Fn*Math.max(h,.03*u)/f;i.omega+=p*o,i.theta,i.theta+=i.omega*o;const g=-i.dy,x=i.dx,[m,d,_]=sl(g,x,0,i.theta,i.rx,i.ry,i.rz);e.x=i.px+m,e.y=i.py+d,e.z=i.pz+_,aE(e,g,x,i.theta),e.wx=g*i.omega,e.wy=x*i.omega,e.wz=0,e.vx=e.wy*_-e.wz*d,e.vy=e.wz*m-e.wx*_,e.vz=e.wx*d-e.wy*m;let y=!1;const v=pa(e);Wi.length=0;for(let M=0;M<v.length;M+=3){const E=v[M],w=v[M+1],T=v[M+2],[b,S,A]=Ti(e,E,w,T);if(i.theta>.25&&A<t(b,S)+e.cell*.5&&(i.theta>Pw||Math.hypot(b-i.px,S-i.py,A-i.pz)>.5*e.nz*e.cell)&&(y=!0),i.theta*Math.hypot(b-i.px,S-i.py,A-i.pz)<e.cell)continue;const C=n.solidAt(b,S,A,e.onto?"":e.bid);C&&n.hit(C,b,S,A,e.cell*2.2,e.n,i.omega*Math.hypot(b-i.px,S-i.py,A-i.pz)),!e.grindCool&&(C||n.body(b,S,A))&&Wi.push(b,S,A)}if(a&&i.theta>Lw&&(i.load=null,i.joint)){e.hinge=null,e.hits=0,e.age=3;return}(i.theta>Cw||y||e.onto&&i.theta>Iw)&&(e.hinge=null,e.hits=0)}const Wi=[];function aE(e,t,n,i){const s=Math.sin(i/2),r=Math.cos(i/2),o=t*s,a=n*s,c=(e.byaw??0)/2,l=Math.sin(c),h=Math.cos(c);e.qx=o*h+a*l,e.qy=a*h-o*l,e.qz=r*l,e.qw=r*h}const Wa=[0,0,1];function lE(e,t,n,i){const s=(et,K)=>t.at(et,K),r=Xr,o=Xr/le;if(e.age+=o,e.impact=0,e.grindCool>0&&(e.grindCool=Math.max(0,e.grindCool-o)),e.hinge)return oE(e,s,n),{r:"flying",x:e.x,y:e.y,z:e.z,...Wi.length&&!e.grindCool?{struck:Wi.slice()}:{}};e.ztop!==e.ztop&&(e.ztop=e.z+(e.vx*e.vx+e.vy*e.vy+e.vz*e.vz)/(2*Fn)+e.cell*.5),e.vz-=Fn*r;const a=Math.hypot(e.vx,e.vy,e.vz);if(a>Xd){const et=Xd/a;e.vx*=et,e.vy*=et,e.vz*=et}e.x+=e.vx*r,e.y+=e.vy*r,e.z+=e.vz*r,e.ztop=Math.min(e.ztop,e.z+(e.vx*e.vx+e.vy*e.vy+e.vz*e.vz)/(2*Fn)+e.cell*.5),iE(e,r);const c=_n===1?.995:.995**_n,l=_n===1?.92:.92**_n,h=_n===1?.97:.97**_n,u=_n===1?0:Fn*(Xr-Xr/_n);e.wx*=c,e.wy*=c,e.wz*=c;const f=1/Math.max(1,e.mass);let p=0,g=!1,x=0,m=0,d=0,_=0,y=0,v=0,M=0,E=0,w=0,T=0,b=!1;const S=[];let A=0,C=0,R=0,I=0,B=0,O=0,H=!1,U=1,N=0,D=0;const k=n.bodyV?.[0]??0,$=n.bodyV?.[1]??0,q=!e.grindCool&&e.n>=lw&&e.radius>hw*(n.bodyR??0);Wi.length=0;const J=pa(e);for(let et=0;et<J.length;et+=3){const K=J[et],ot=J[et+1],mt=J[et+2],[F,gt,_t]=Ti(e,K,ot,mt),yt=n.body(F,gt,_t);if(yt){if(!H){let W=0,ht=0;n.bodyAxis&&(W=e.x-n.bodyAxis[0],ht=e.y-n.bodyAxis[1]);let ut=Math.hypot(W,ht);ut<.2&&(W=yt[0],ht=yt[1],ut=Math.hypot(W,ht)),ut<1e-6&&(W=1,ht=0,ut=1),U=W/ut,N=ht/ut}const Ct=U,vt=N,Lt=yt[3];H=!0,Lt>I&&(I=Lt,B=Ct,O=vt);const Pt=F-e.x,dt=gt-e.y,Et=_t-e.z,Gt=e.vx+(e.wy*Et-e.wz*dt),Ut=e.vy+(e.wz*Pt-e.wx*Et),St=Math.max(0,k*Ct+$*vt)+(yt[2]>0?rE:0),kt=Gt*Ct+Ut*vt;if(q&&St-kt>cw&&Wi.length<30&&Wi.push(F,gt,_t),kt<St){const W=-Et*vt,ht=Et*Ct,ut=Pt*vt-dt*Ct,Mt=Ho(e,W,ht,ut,ru),ct=(St-kt)/(f+W*Mt[0]+ht*Mt[1]+ut*Mt[2]);e.vx+=ct*Ct*f,e.vy+=ct*vt*f,e.wx+=Mt[0]*ct,e.wy+=Mt[1]*ct,e.wz+=Mt[2]*ct}continue}let pt=s(F,gt)+e.cell*.5-_t;if(pt>0&&t.bed){const Ct=t.bed(F,gt)+e.cell*.25-_t;Ct>D&&(D=Ct)}let Ht=null,xt=0,Tt=0,$t=1;if(pt>0?(g=!0,_+=F,y+=gt,v++,t.normal(F,gt,Wa),xt=Wa[0],Tt=Wa[1],$t=Wa[2],$t>=ww&&(M+=0,E+=0,w+=pt,T++,b=!0),pt*=$t):(Ht=n.solidAt(F,gt,_t,e.onto?"":e.bid),Ht&&(n.solidAt(F,gt,_t+e.cell,e.onto?"":e.bid)?(S.push(K+e.nx*(ot+e.ny*mt)),A+=F,C+=gt,R+=_t):g=!0,pt=e.cell*.5)),pt<=0)continue;p++,x+=F,m+=gt,d+=_t,b?b=!1:(M+=xt*pt,E+=Tt*pt,w+=$t*pt,T++);const qt=F-e.x,G=gt-e.y,P=_t-e.z,Z=e.vx+(e.wy*P-e.wz*G),at=e.vy+(e.wz*qt-e.wx*P),ft=e.vz+(e.wx*G-e.wy*qt),st=Z*xt+at*Tt+ft*$t;if(st<0){-st-u>e.impact&&(e.impact=-st-u);const Ct=G*$t-P*Tt,vt=P*xt-qt*$t,Lt=qt*Tt-G*xt,Pt=Ho(e,Ct,vt,Lt,ru),dt=-1.06*st/(f+Ct*Pt[0]+vt*Pt[1]+Lt*Pt[2]);e.vx+=dt*xt*f,e.vy+=dt*Tt*f,e.vz+=dt*$t*f,e.wx+=Pt[0]*dt,e.wy+=Pt[1]*dt,e.wz+=Pt[2]*dt;const Et=Z-st*xt,Gt=at-st*Tt,Ut=ft-st*$t,St=Math.hypot(Et,Gt,Ut);if(St>1e-4){const kt=Et/St,W=Gt/St,ht=Ut/St,ut=G*ht-P*W,Mt=P*kt-qt*ht,ct=qt*W-G*kt,lt=Ho(e,ut,Mt,ct,tm),wt=Math.min(St/(f+ut*lt[0]+Mt*lt[1]+ct*lt[2]),j0*dt);e.vx-=wt*kt*f,e.vy-=wt*W*f,e.vz-=wt*ht*f,e.wx-=lt[0]*wt,e.wy-=lt[1]*wt,e.wz-=lt[2]*wt}}Ht&&(n.hit(Ht,F,gt,_t,e.cell*1.5,e.n,Math.max(0,-st)),e.hits++)}const tt=p?{x:x/p,y:m/p,z:d/p}:{x:e.x,y:e.y,z:e.z};if(p&&e.vz>0){const et=e.ztop-e.z,K=et>0?Math.sqrt(2*Fn*et):0;e.vz>K&&(e.vz=K)}if(I>0){const et=Math.min(I*.8,e.cell*.35)*Math.min(1,yl/e.n);e.x+=B*et,e.y+=O*et}if(e.onPiece&&(g=!0,p++,e.onPiece=!1),p){if(T){let et=M/T,K=E/T,ot=w/T;const mt=Math.hypot(et,K,ot),F=e.cell*.25;mt>F&&(et*=F/mt,K*=F/mt,ot*=F/mt);const gt=ot>0?Math.min(ot,Math.max(0,e.ztop-e.z,D)):ot,_t=Math.min(1,yl/e.n);let yt=et,pt=K;const Ht=ot-gt;if(Ht>.001){const Tt=e.x-tt.x,$t=e.y-tt.y,qt=Math.hypot(Tt,$t);qt>.001&&(yt+=Tt/qt*Ht,pt+=$t/qt*Ht)}if(v&&e.n>=da){const Tt=Math.max(1,.5*Math.max(e.nx,e.ny)*e.cell),$t=Math.min(1,Math.hypot(_/v-e.x,y/v-e.y)/Tt);e.jolt=(e.jolt||0)+aw*(Math.hypot(yt,pt)/Xr+Math.hypot(e.vx,e.vy))*(1-_t)*$t}e.x+=yt*_t,e.y+=pt*_t,e.z+=gt;const xt=Math.hypot(et,K,ot);if(xt>1e-6){const Tt=(e.vx*et+e.vy*K+e.vz*ot)/xt;Tt<0&&(e.vx-=Tt*et/xt,e.vy-=Tt*K/xt,e.vz-=Tt*ot/xt)}}e.vx*=l,e.vy*=l,e.wx*=h,e.wy*=h,e.wz*=h}const V=e.gen<ea&&e.n>=Zr.splitMin;if(e.conflictTicks=S.length?e.conflictTicks+1:0,S.length>=2||S.length&&e.conflictTicks>=2){const et=S.length,K={x:A/et,y:C/et,z:R/et,inside:S};return e.n>=2*po?{r:"split",...K}:{r:"crumble",...K}}if(e.jolt=(e.jolt||0)*(_n===1?Vd:Vd**_n)+(p?e.impact:0),V&&p&&(e.impact>Qd(e)||e.jolt>ow*Qd(e)||e.hits>=Rw))return{r:"split",...tt};const X=e.age<=Hc||Ve.dry<=1?0:Math.min(1,(e.age-Hc)/(Tw-Hc)),Q=Math.hypot(e.vx,e.vy,e.vz)<$d+(Yd-$d)*X&&Math.hypot(e.wx,e.wy,e.wz)<.25+(Aw-.25)*X;return e.still=p&&Q&&g&&!H?e.still+o:0,e.age>=nu&&!(p&&g)?{r:"crumble",...tt}:e.still>=Ew||e.age>=nu&&p&&g&&Math.hypot(e.vx,e.vy,e.vz)<Yd?(i.push({type:"chunkLanded",id:e.id,...tt}),{r:"sleep",...tt}):{r:"flying",...tt,...Wi.length?{struck:Wi.slice()}:{}}}function cE(e,t,n,i,s,r,o,a=1,c=0){const l=t.cell,[h,u,f]=Gl(t,n-t.x,i-t.y,s-t.z),p=c>0?c:Math.max(1,Ve.pieces*Math.min(24,2+r*.4)/Math.max(1,a)/(1+t.gen)),g=Bl(t.bid);let x=l*Math.max(1.2,Math.min(3,3-r*.1-t.gen*.4),Math.cbrt(3.2*t.n/p));const m=new Uint8Array(t.mat.length);if(o){const N=[0,0,0,0,0,0];for(const D of o){m[D]=1,wr(t,D,N);for(const k of N)k>=0&&(m[k]=1)}}const d=c>0?0:l*(.3+t.brittle*.9)*Ve.dust,_=new Int32Array(t.mat.length),y=[];let v=0,M=0;const E=[],w=N=>{const D=N%t.nx,k=Math.floor(N/t.nx)%t.ny,$=Math.floor(N/(t.nx*t.ny)),[q,J,tt]=Ti(t,D,k,$);y.push(q,J,tt,t.mat[N]),v+=Je[t.mat[N]]?.score??0,M++},T=Math.max(2,Math.ceil(p*1.5)),b=!o&&t.n>=dw,S=[t.nx,t.ny,t.nz].sort((N,D)=>N-D)[1]*l,A=Math.min(x,S),C=Math.max(1.5*l,gw*A),R=mw*A;let I=[],B=[],O=[];for(let N=0;N<4;N++,x*=1.6){_.fill(-2);const D=new Map,k=new Map;for(let q=0;q<t.mat.length;q++){if(t.mat[q]===Wt)continue;const tt=q%t.nx,V=Math.floor(q/t.nx)%t.ny,X=Math.floor(q/(t.nx*t.ny)),Q=t.lx+(tt+.5)*l,et=t.ly+(V+.5)*l,K=t.lz+(X+.5)*l,ot=Math.hypot(Q-h,et-u,K-f);if(m[q]||ot<d){_[q]=-1;continue}const[mt,F,gt]=$s(t,Q,et,K);if(b&&ot<R){const pt=to(mt,F,gt,C,g);let Ht=k.get(pt);Ht===void 0&&k.set(pt,Ht=k.size),_[q]=qd+Ht;continue}const _t=to(mt,F,gt,x,g);let yt=D.get(_t);yt===void 0&&D.set(_t,yt=D.size),_[q]=yt}const $=new Uint8Array(t.mat.length);I=[],B=[],O=[];for(let q=0;q<D.size;q++)for(const J of no(t,$,_,q))for(const tt of mo(t,J,fw)){if(tt.length<po){for(const V of tt)B.push(V);continue}I.push(tt)}for(let q=0;q<k.size;q++)for(const J of no(t,$,_,qd+q))O.push(J);if(I.length<=T)break}for(let N=0;N<t.mat.length;N++)_[N]===-1&&w(N);for(const N of B)w(N);const H=N=>{const D=new Int32Array(t.mat.length).fill(-1);I.forEach((q,J)=>{for(const tt of q)D[tt]=J});const k=[0,0,0,0,0,0];let $=N;for(let q=0,J=-1;$.length&&$.length!==J;q++){J=$.length;const tt=[];for(const V of $){let X=-1;for(const Q of V){wr(t,Q,k);for(const et of k)if(et>=0&&D[et]>=0){X=D[et];break}if(X>=0)break}if(X<0){tt.push(V);continue}for(const Q of V)I[X].push(Q),D[Q]=X}$=tt}for(const q of $)for(const J of q)w(J)};if(I.length>T){I.sort((D,k)=>k.length-D.length);const N=I.findIndex((D,k)=>k>=T&&D.length<da);N>=0&&H(I.splice(N))}const U=Math.min(pw,Math.max(2,Math.round(p*.6)));O.sort((N,D)=>D.length-N.length);for(const N of O.filter((D,k)=>k<U&&D.length>=Wd))I.push(N);H(O.filter((N,D)=>!(D<U&&N.length>=Wd)));for(const N of I){const D=Zi(e,t,t.bid,N,(_t,yt,pt)=>[t.lx+(_t+.5)*l,t.ly+(yt+.5)*l,t.lz+(pt+.5)*l]),k=D.x,$=D.y,q=D.z;[D.bx,D.by,D.bz]=$s(t,k,$,q),D.byaw=t.byaw;const[J,tt,V]=so(t,k,$,q);D.x=t.x+J,D.y=t.y+tt,D.z=t.z+V,D.qx=t.qx,D.qy=t.qy,D.qz=t.qz,D.qw=t.qw;const[X,Q]=so(t,k-h,$-u,q-f),et=Math.hypot(X,Q),K=et>.001?0:re(e,0,Math.PI*2),ot=et>.001?X/et:Math.cos(K),mt=et>.001?Q/et:Math.sin(K),F=re(e,1,3)*(.5+t.brittle),gt=Ve.keep;D.vx=gt*(t.vx+(t.wy*V-t.wz*tt))+ot*F,D.vy=gt*(t.vy+(t.wz*J-t.wx*V))+mt*F,D.vz=gt*(t.vz+(t.wx*tt-t.wy*J)),D.wx=gt*t.wx+re(e,-.8,.8)*t.brittle,D.wy=gt*t.wy+re(e,-.8,.8)*t.brittle,D.wz=gt*t.wz+re(e,-.8,.8)*t.brittle,D.gen=N.length*2>t.n?t.gen:t.gen+1,D.scored=t.scored,E.push(D)}return{pieces:E,crumbs:y,pts:v,cells:M}}function hE(e,t,n,i,s=3){const r=t.cell,o=Bl(t.bid),a=new Set;for(let g=0;g<n.length&&a.size<s;g+=3){const[x,m,d]=Gl(t,n[g]-t.x,n[g+1]-t.y,n[g+2]-t.z),[_,y,v]=$s(t,x,m,d);a.add(to(_,y,v,i,o))}const c=new Uint8Array(t.mat.length);let l=0;for(let g=0;g<t.mat.length;g++){if(t.mat[g]===Wt)continue;const x=g%t.nx,m=Math.floor(g/t.nx)%t.ny,d=Math.floor(g/(t.nx*t.ny)),[_,y,v]=$s(t,t.lx+(x+.5)*r,t.ly+(m+.5)*r,t.lz+(d+.5)*r);a.has(to(_,y,v,i,o))&&(c[g]=1,l++)}const h=[],u=[];let f=0,p=0;if(!l||l>=t.n)return{pieces:h,crumbs:u,pts:f,cells:p};for(const g of Fw(t,c))for(const x of mo(t,g)){if(x.length<da)for(const m of x){const[d,_,y]=Ti(t,m%t.nx,Math.floor(m/t.nx)%t.ny,Math.floor(m/(t.nx*t.ny)));u.push(d,_,y,t.mat[m]),f+=Je[t.mat[m]]?.score??0,p++}else{const m=Zi(e,t,t.bid,x,(w,T,b)=>[t.lx+(w+.5)*r,t.ly+(T+.5)*r,t.lz+(b+.5)*r]),d=m.x,_=m.y,y=m.z;[m.bx,m.by,m.bz]=$s(t,d,_,y),m.byaw=t.byaw;const[v,M,E]=so(t,d,_,y);m.x=t.x+v,m.y=t.y+M,m.z=t.z+E,m.qx=t.qx,m.qy=t.qy,m.qz=t.qz,m.qw=t.qw,m.vx=t.vx+(t.wy*E-t.wz*M),m.vy=t.vy+(t.wz*v-t.wx*E),m.vz=t.vz+(t.wx*M-t.wy*v),m.wx=t.wx,m.wy=t.wy,m.wz=t.wz,m.gen=t.gen+1,m.scored=t.scored,h.push(m)}for(const m of x)t.mat[m]=Wt,t.n--}return t.cc=void 0,{pieces:h,crumbs:u,pts:f,cells:p}}function Ar(e,t,n,i,s){e.asleep=!1,e.still=0,e.age=0,e.hits=0,e.hinge=null,e.conflictTicks=0,e.vx+=t,e.vy+=n,e.vz+=i;const r=e.z+e.cell*.5;e.ztop=(e.ztop===e.ztop?Math.min(e.ztop,r):r)+Math.max(0,e.vz)**2/(2*Fn),e.wx+=s,e.wy-=s*.7}const vn=new Float64Array(24);function qa(e,t,n,i=!1){{const[ut,Mt,ct]=Gl(t,e.x-t.x,e.y-t.y,e.z-t.z),lt=t.cell,wt=Math.max(t.lx-ut,0,ut-(t.lx+t.nx*lt)),Bt=Math.max(t.ly-Mt,0,Mt-(t.ly+t.ny*lt)),Kt=Math.max(t.lz-ct,0,ct-(t.lz+t.nz*lt));if(wt*wt+Bt*Bt+Kt*Kt>=e.radius*e.radius)return null}const s=pa(e);let r=0,o=0,a=0,c=0,l=0,h=0,u=0,f=0;vn.fill(0);const{qx:p,qy:g,qz:x,qw:m,cell:d}=e,_=-t.qx,y=-t.qy,v=-t.qz,M=t.qw,E=t.cell,w=d*.45,T=t.lx-w,b=t.lx+t.nx*E+w,S=t.ly-w,A=t.ly+t.ny*E+w,C=t.lz-w,R=t.lz+t.nz*E+w;let I,B,O;{const ut=e.vx-t.vx,Mt=e.vy-t.vy,ct=e.vz-t.vz,lt=-t.qx,wt=-t.qy,Bt=-t.qz,Kt=t.qw,te=2*(wt*ct-Bt*Mt),qe=2*(Bt*ut-lt*ct),Oe=2*(lt*Mt-wt*ut);I=ut+Kt*te+(wt*Oe-Bt*qe),B=Mt+Kt*qe+(Bt*te-lt*Oe),O=ct+Kt*Oe+(lt*qe-wt*te)}const H=1/Math.max(.5,I),U=1/Math.max(.5,-I),N=1/Math.max(.5,B),D=1/Math.max(.5,-B),k=1/Math.max(.5,O),$=1/Math.max(.5,-O);for(let ut=0;ut<s.length;ut+=3){const Mt=e.lx+(s[ut]+.5)*d,ct=e.ly+(s[ut+1]+.5)*d,lt=e.lz+(s[ut+2]+.5)*d;let wt=2*(g*lt-x*ct),Bt=2*(x*Mt-p*lt),Kt=2*(p*ct-g*Mt);const te=e.x+Mt+m*wt+(g*Kt-x*Bt),qe=e.y+ct+m*Bt+(x*wt-p*Kt),Oe=e.z+lt+m*Kt+(p*Bt-g*wt),fs=te-t.x,kn=qe-t.y,Cr=Oe-t.z;wt=2*(y*Cr-v*kn),Bt=2*(v*fs-_*Cr),Kt=2*(_*kn-y*fs);const Pr=fs+M*wt+(y*Kt-v*Bt),Ir=kn+M*Bt+(v*wt-_*Kt),Pi=Cr+M*Kt+(_*Bt-y*wt);if(Pr<=T||Pr>=b||Ir<=S||Ir>=A||Pi<=C||Pi>=R)continue;let tn=Pr-T,Vn=-1,Ii=0,Li=0,Di=0,Rn=tn*H,Xe=b-Pr,$e=Xe*U;$e<Rn&&(Rn=$e,tn=Xe,Vn=1,Ii=0,Li=0,Di=1),Xe=Ir-S,$e=Xe*N,$e<Rn&&(Rn=$e,tn=Xe,Vn=0,Ii=-1,Li=0,Di=2),Xe=A-Ir,$e=Xe*D,$e<Rn&&(Rn=$e,tn=Xe,Vn=0,Ii=1,Li=0,Di=3),Xe=Pi-C,$e=Xe*k,$e<Rn&&(Rn=$e,tn=Xe,Vn=0,Ii=0,Li=-1,Di=4),Xe=R-Pi,$e=Xe*$,$e<Rn&&(Rn=$e,tn=Xe,Vn=0,Ii=0,Li=1,Di=5);const ai=Di*4;vn[ai]=vn[ai]+te*tn,vn[ai+1]=vn[ai+1]+qe*tn,vn[ai+2]=vn[ai+2]+Oe*tn,vn[ai+3]=vn[ai+3]+tn,tn>r&&(r=tn,o=Vn,a=Ii,c=Li,f=Di)}if(r<=0)return null;{const ut=f*4,Mt=vn[ut+3];l=vn[ut]/Mt,h=vn[ut+1]/Mt,u=vn[ut+2]/Mt}const[q,J,tt]=so(t,o,a,c),V=l-e.x,X=h-e.y,Q=u-e.z,et=l-t.x,K=h-t.y,ot=u-t.z,mt=(e.vx+(e.wy*Q-e.wz*X)-(t.vx+(t.wy*ot-t.wz*K)))*q+(e.vy+(e.wz*V-e.wx*Q)-(t.vy+(t.wz*et-t.wx*ot)))*J+(e.vz+(e.wx*X-e.wy*V)-(t.vz+(t.wx*K-t.wy*et)))*tt;if(i)return{speed:Math.max(0,-mt),x:l,y:h,z:u,nz:tt};const F=1/Math.max(1,e.mass),gt=n?0:1/Math.max(1,t.mass),_t=n?1:t.mass/(e.mass+t.mass),yt=Math.min(r,e.cell*.35);let pt=tt*yt*_t;pt>0&&e.ztop===e.ztop&&(pt=Math.min(pt,Math.max(0,e.ztop-e.z)));const Ht=Math.min(1,yl/e.n);if(e.x+=q*yt*_t*Ht,e.y+=J*yt*_t*Ht,e.z+=pt,!n){const ut=1-_t,Mt=Math.min(1,yl/t.n);let ct=-tt*yt*ut;ct>0&&t.ztop===t.ztop&&(ct=Math.min(ct,Math.max(0,t.ztop-t.z))),t.x-=q*yt*ut*Mt,t.y-=J*yt*ut*Mt,t.z+=ct}n&&tt>.5&&t.asleep&&(e.onPiece=!0);const xt=l-e.x,Tt=h-e.y,$t=u-e.z,qt=l-t.x,G=h-t.y,P=u-t.z,Z=e.vx+(e.wy*$t-e.wz*Tt),at=e.vy+(e.wz*xt-e.wx*$t),ft=e.vz+(e.wx*Tt-e.wy*xt),st=t.vx+(t.wy*P-t.wz*G),Ct=t.vy+(t.wz*qt-t.wx*P),vt=t.vz+(t.wx*G-t.wy*qt),Lt=(Z-st)*q+(at-Ct)*J+(ft-vt)*tt;if(Lt>=0)return{speed:0,x:l,y:h,z:u,nz:tt};const Pt=Tt*tt-$t*J,dt=$t*q-xt*tt,Et=xt*J-Tt*q,Gt=G*tt-P*J,Ut=P*q-qt*tt,St=qt*J-G*q,kt=Ho(e,Pt,dt,Et,ru),W=Ho(t,Gt,Ut,St,tm),ht=-1.06*Lt/(F+gt+Pt*kt[0]+dt*kt[1]+Et*kt[2]+(n?0:Gt*W[0]+Ut*W[1]+St*W[2])+1e-9);return e.vx+=ht*q*F,e.vy+=ht*J*F,e.vz+=ht*tt*F,e.wx+=kt[0]*ht,e.wy+=kt[1]*ht,e.wz+=kt[2]*ht,n||(t.vx-=ht*q*gt,t.vy-=ht*J*gt,t.vz-=ht*tt*gt,t.wx-=W[0]*ht,t.wy-=W[1]*ht,t.wz-=W[2]*ht),e.vx*=.97,e.vy*=.97,e.wx*=.95,e.wy*=.95,e.wz*=.95,{speed:-Lt,x:l,y:h,z:u,nz:tt}}function em(e,t,n,i,s){const r=[],o=[],a=s*s;for(let c=0;c<e.mat.length;c++){const l=e.mat[c];if(l===Wt)continue;const[h,u,f]=Ti(e,c%e.nx,Math.floor(c/e.nx)%e.ny,Math.floor(c/(e.nx*e.ny))),p=h-t,g=u-n,x=f-i;p*p+g*g+x*x>a||(r.push(h,u,f,l),o.push(c),e.mat[c]=Wt,e.n--)}return o.length&&(e.cc=void 0),{crumbs:r,cells:o}}function uE(e,t,n,i){const s=t-e.x,r=n-e.y,o=i-e.z;if(s*s+r*r+o*o>e.radius*e.radius)return!1;const[a,c,l]=Gl(e,s,r,o),h=e.cell,u=Math.floor((a-e.lx)/h),f=Math.floor((c-e.ly)/h),p=Math.floor((l-e.lz)/h);return u<0||f<0||p<0||u>=e.nx||f>=e.ny||p>=e.nz?!1:e.mat[u+e.nx*(f+e.ny*p)]!==Wt}function fE(e,t){const n=new Uint8Array(t.mat.length),i=no(t,n);if(i.length<=1)return[];const s=t.cell,r=[];for(const o of i){if(o.length<po)continue;const a=Zi(e,t,t.bid,o,(g,x,m)=>[t.lx+(g+.5)*s,t.ly+(x+.5)*s,t.lz+(m+.5)*s]),c=a.x,l=a.y,h=a.z;[a.bx,a.by,a.bz]=$s(t,c,l,h),a.byaw=t.byaw;const[u,f,p]=so(t,c,l,h);if(a.x=t.x+u,a.y=t.y+f,a.z=t.z+p,a.qx=t.qx,a.qy=t.qy,a.qz=t.qz,a.qw=t.qw,a.vx=t.vx+(t.wy*p-t.wz*f),a.vy=t.vy+(t.wz*u-t.wx*p),a.vz=t.vz+(t.wx*f-t.wy*u),a.wx=t.wx,a.wy=t.wy,a.wz=t.wz,a.gen=t.gen,a.scored=t.scored,t.hinge){const g=t.hinge;let x=1/0;for(let m=0;m<a.mat.length;m++)a.mat[m]&&(x=Math.min(x,Ti(a,m%a.nx,Math.floor(m/a.nx)%a.ny,Math.floor(m/(a.nx*a.ny)))[2]));if(x-g.pz<1.5*s){const[m,d,_]=sl(-g.dy,g.dx,0,-g.theta,a.x-g.px,a.y-g.py,a.z-g.pz);a.hinge={px:g.px,py:g.py,pz:g.pz,dx:g.dx,dy:g.dy,rx:m,ry:d,rz:_,theta:g.theta,omega:g.omega,back:g.back,load:g.load??null,joint:g.joint??0}}}r.push(a)}return r}function dE(e,t){const n=[],i=[],s=(r,o,a)=>{a&&(r.bid===o.bid&&Math.min(r.age,o.age)<bw||(a.speed>6&&(o.mass>.3*r.mass&&r.hits++,r.mass>.3*o.mass&&o.hits++),a.speed>r.impact&&(r.impact=a.speed),a.speed>o.impact&&(o.impact=a.speed),a.speed>Mw&&i.push({a:r,b:o,x:a.x,y:a.y,z:a.z,speed:a.speed})))};for(let r=0;r<e.length;r++){const o=e[r];for(let a=r+1;a<e.length;a++){const c=e[a],l=c.x-o.x,h=c.y-o.y,u=c.z-o.z,f=o.radius+c.radius;if(!(l*l+h*h+u*u>=f*f)&&!(o.hinge&&c.hinge&&o.bid===c.bid)){if(o.hinge&&c.hinge){s(o,c,qa(o,c,!0,!0));continue}o.hinge||s(o,c,qa(o,c,!!c.hinge)),c.hinge||s(c,o,qa(c,o,!!o.hinge))}}if(!o.hinge)for(const a of t(o)){if(!a.asleep)continue;const c=o.x-a.x,l=o.y-a.y,h=o.z-a.z,u=o.radius+a.radius;if(c*c+l*l+h*h>=u*u)continue;const f=qa(o,a,!0);f&&(f.speed>3&&a.mass<o.mass*3&&(a.asleep=!1,a.vx=o.vx*.3,a.vy=o.vy*.3,a.vz=0,a.ztop=a.z+a.cell*.5+a.vz*a.vz/(2*Fn),a.still=0,a.age=0,a.hits=0,n.push(a)),s(o,a,f))}}return{woke:n,grinds:i}}function kl(e){let t=0,n=0;for(let i=0;i<e.mat.length;i++){const s=e.mat[i];s!==Wt&&(t++,n+=Je[s]?.score??0)}return{cells:t,pts:n}}const Gs=2;function pE(){return{cols:new Map,dirty:!1}}const nm=(e,t)=>(e+1048576)*2097152+(t+1048576);function im(e,t){mE(t,(n,i)=>{const s=e.cols.get(n);(s===void 0||i>s)&&e.cols.set(n,i)})}function mE(e,t){const n=e.cell*.5-.01,{qx:i,qy:s,qz:r,qw:o,cell:a}=e,c=e.nx*e.ny;for(let l=0;l<e.mat.length;l++){if(e.mat[l]===Wt)continue;const h=l%e.nx,u=Math.floor(l/e.nx)%e.ny,f=Math.floor(l/c),p=e.lx+(h+.5)*a,g=e.ly+(u+.5)*a,x=e.lz+(f+.5)*a,m=2*(s*x-r*g),d=2*(r*p-i*x),_=2*(i*g-s*p),y=e.x+p+o*m+(s*_-r*d),v=e.y+g+o*d+(r*m-i*_),E=e.z+x+o*_+(i*d-s*m)+a*.5;for(let w=Math.floor((v-n)/Gs);w<=Math.floor((v+n)/Gs);w++)for(let T=Math.floor((y-n)/Gs);T<=Math.floor((y+n)/Gs);T++)t(nm(T,w),E)}}function gE(e,t){e.cols.clear();for(const n of t)n.asleep&&im(e,n);e.dirty=!1}function xE(e,t,n){return e.cols.get(nm(Math.floor(t/Gs),Math.floor(n/Gs)))??-1/0}const vi=Math.tan(38*Math.PI/180),_l=.25,tp=.8,vE=.5,Ys=.04,yE=.25,_E=1200,ME=24e3,os=2,na=6e3,bE=6e3,Go=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]],Ml=De*De;function SE(){return{chunks:{},active:[],head:0,drops:[]}}function rm(e,t,n){const i={terrain:t,recs:new Map,last:null,dirty:new Set,blocked:n,lost:0,looked:0};for(const[s,r]of Object.entries(e.chunks)){const[o,a]=s.split(",").map(Number);am(i,o,a).c=r}e.head??=0;for(let s=e.head;s<e.active.length;s++){const r=e.active[s],o=sm(r),a=om(r);Qi(i,o,a).q[Ji(o,a)]=1}return i}const wE=(e,t)=>(e+8388608)*16777216+(t+8388608),sm=e=>Math.floor(e/16777216)-8388608,om=e=>e%16777216-8388608,Ji=(e,t)=>(t&De-1)*De+(e&De-1);function am(e,t,n){const i=(t+1048576)*2097152+(n+1048576);let s=e.recs.get(i);if(!s){const r=new Float32Array(Ml);for(let o=0;o<De;o++)for(let a=0;a<De;a++)r[o*De+a]=fo(e.terrain,(t*De+a+.5)*Nt,(n*De+o+.5)*Nt);s={ci:t,cj:n,key:`${t},${n}`,c:null,bed:r,q:new Uint8Array(Ml)},e.recs.set(i,s)}return s}function Qi(e,t,n){const i=t>>5,s=n>>5,r=e.last;return r&&r.ci===i&&r.cj===s?r:e.last=am(e,i,s)}function qu(e,t,n,i){const s=Qi(t,n,i);return s.c?s.c.h[Ji(n,i)]:0}function On(e,t,n){const i=Qi(e,t,n),s=Ji(t,n);return i.bed[s]+(i.c?i.c.h[s]:0)}function $i(e,t,n,i){const s=Qi(t,n,i),r=Ji(n,i);s.q[r]||(s.q[r]=1,e.active.push(wE(n,i)))}function EE(e,t,n,i){const s=On(t,n,i);for(let r=0;r<8;r++){const[o,a,c]=Go[r];qu(e,t,n+o,i+a)>0&&On(t,n+o,i+a)-s>vi*c*Nt+Ys&&$i(e,t,n+o,i+a)}}function Xu(e,t,n,i,s,r){const o=Qi(t,n,i),a=Ji(n,i);o.c||(o.c={h:new Float32Array(Ml),mat:new Uint8Array(Ml)},e.chunks[o.key]=o.c);const c=o.c.h[a];o.c.h[a]=c+s,r&&(c<.05||s>.2*c)&&(o.c.mat[a]=r),t.dirty.add(o.key)}function bl(e,t,n,i,s,r){if(s<=0)return 0;const o=Math.max(.5*Nt,Math.cbrt(3*s/(Math.PI*vi))),a=Math.min(TE,1.5*o+2*Nt),c=Math.floor((n-a)/Nt),l=Math.floor((n+a)/Nt),h=Math.floor((i-a)/Nt),u=Math.floor((i+a)/Nt),f=l-c+1,p=f*(u-h+1);ar.length<p&&(ar=new Float64Array(p*2),Ao=new Float64Array(p*2));let g=1/0,x=0;for(let y=h;y<=u;y++)for(let v=c;v<=l;v++,x++){const M=On(t,v,y);ar[x]=M,g=Math.min(g,Ao[x]=M+vi*Math.hypot((v+.5)*Nt-n,(y+.5)*Nt-i))}const m=s/(Nt*Nt);let d=g+o*vi;for(let y=0;y<24;y++){let v=0,M=0;for(let w=0;w<p;w++){const T=d-Ao[w];T>0&&(v+=T,M++)}if(!M){d=g+m;continue}const E=d+(m-v)/M;if(Math.abs(E-d)<1e-7){d=E;break}d=E}let _=0;x=0;for(let y=h;y<=u;y++)for(let v=c;v<=l;v++,x++){const M=d-Ao[x];M<=0||t.blocked((v+.5)*Nt,(y+.5)*Nt,ar[x]+.3)||(Xu(e,t,v,y,M,r),ar[x]=ar[x]+M,_+=M)}x=0,Be.length=0;for(let y=h;y<=u;y++)for(let v=c;v<=l;v++,x++){if(d-Ao[x]<=0)continue;const M=ar[x];let E=v===c||v===l||y===h||y===u?Ys:0;if(!E)for(let w=0;w<8;w++){const[T,b,S]=Go[w];E=Math.max(E,M-ar[x+T+b*f]-vi*S*Nt)}E<Ys||($i(e,t,v,y),E>os&&Be.push(v,y))}return Be.length&&Vl(e,t,na),t.lost+=s-_*Nt*Nt,_*Nt*Nt}const TE=48;let ar=new Float64Array(1024),Ao=new Float64Array(1024);function AE(e,t,n,i,s,r,o,a){const c=Math.max(0,r-On(t,Math.floor(i/Nt),Math.floor(s/Nt)));e.drops.push({tick:n+Math.round(Math.sqrt(2*c/9.81)*60),x:i,y:s,v:o,mat:a})}function lm(e,t,n,i,s){const r=Qi(t,n,i),o=Ji(n,i),a=r.c;if(!a)return 0;const c=a.h[o];if(c<=1e-4)return 0;const l=r.bed[o]+c;let h=0,u=0,f=0;for(let y=0;y<8;y++){const[v,M,E]=Go[y],w=n+v,T=i+M,b=On(t,w,T);ep[y]=b;const S=l-b-vi*E*Nt,A=S>Ys&&t.blocked((w+.5)*Nt,(T+.5)*Nt,l-vi*E*Nt);ko[y]=w,Vo[y]=T,ci[y]=S>Ys&&!A?S:0,h+=ci[y]*.5*tp,ci[y]>0&&f++,ci[y]>u&&(u=ci[y])}if(t.looked++,h<=0)return 0;const p=u>os;if(!p&&!s)return-1;const g=p?2*h/(f+1):Math.max(vE,yE*u),x=Math.min(1,c/h,g/h),m=a.mat[o];let d=c;for(let y=0;y<8;y++){if(!ci[y])continue;const v=ci[y]*.5*tp*x;d-=v,Xu(e,t,ko[y],Vo[y],v,m),$i(e,t,ko[y],Vo[y])}a.h[o]=d<1e-4?0:d,t.dirty.add(r.key),$i(e,t,n,i);const _=r.bed[o]+a.h[o];for(let y=0;y<8;y++){if(ci[y]||ep[y]-_<=vi*Go[y][2]*Nt+Ys)continue;const[v,M]=Go[y];qu(e,t,n+v,i+M)>0&&$i(e,t,n+v,i+M)}return u}function RE(e,t,n){if(e.drops.length){const a=[];for(const c of e.drops)c.tick<=n?bl(e,t,c.x,c.y,c.v,c.mat):a.push(c);e.drops=a}if(n&1)return;const i=Math.min(e.active.length,e.head+ME);let s=0,r=0,o=0;for(;e.head<i&&o<bE&&r<na;e.head++){const a=e.active[e.head],c=sm(a),l=om(a);Qi(t,c,l).q[Ji(c,l)]=0;const h=s<_E;h||o++;const u=lm(e,t,c,l,h);if(u<0){$i(e,t,c,l);continue}if(u<=os){u>0&&s++;continue}Be.length=0,Be.push(c,l);for(let f=0;f<8;f++)ci[f]&&Be.push(ko[f],Vo[f]);r=1+Vl(e,t,na-r-1)+r}e.head>4096&&e.head*2>e.active.length&&(e.active=e.active.slice(e.head),e.head=0)}const Be=[];function Vl(e,t,n){let i=0;for(;Be.length&&i<n;){const s=Be.pop(),r=Be.pop();if(!(lm(e,t,r,s,!1)<=os)){i++,Be.push(r,s);for(let o=0;o<8;o++)ci[o]&&Be.push(ko[o],Vo[o])}}return Be.length=0,i}const ci=[0,0,0,0,0,0,0,0],ep=[0,0,0,0,0,0,0,0],ko=[0,0,0,0,0,0,0,0],Vo=[0,0,0,0,0,0,0,0];function ks(e,t,n,i){const s=n/Nt-.5,r=i/Nt-.5,o=Math.floor(s),a=Math.floor(r),c=s-o,l=r-a,h=(u,f)=>On(t,u,f);return(h(o,a)*(1-c)+h(o+1,a)*c)*(1-l)+(h(o,a+1)*(1-c)+h(o+1,a+1)*c)*l}function CE(e,t,n,i,s){const r=Nt,o=(ks(e,t,n+r,i)-ks(e,t,n-r,i))/(2*r),a=(ks(e,t,n,i+r)-ks(e,t,n,i-r))/(2*r),c=Math.hypot(o,a,1);return s[0]=-o/c,s[1]=-a/c,s[2]=1/c,s}const np=64;let lr=new Float64Array(64),Ro=new Float64Array(64),Xa=new Uint8Array(64),$a=new Float64Array(64),Ya=new Float64Array(64);const ki=[],Cs=[],Co=[];function $u(e,t,n,i,s,r,o){const a=Math.max(8,Math.ceil(2*Math.PI*s/Nt));lr.length<a&&(lr=new Float64Array(a),Ro=new Float64Array(a),Xa=new Uint8Array(a),$a=new Float64Array(a),Ya=new Float64Array(a)),Be.length=0,lr.fill(0,0,a),Ro.fill(-1/0,0,a),Xa.fill(0,0,a),$a.fill(0,0,a),Ya.fill(0,0,a);const c=Math.floor((n-s)/Nt),l=Math.floor((n+s)/Nt),h=Math.floor((i-s)/Nt),u=Math.floor((i+s)/Nt),f=(m,d)=>{const _=Math.atan2((d+.5)*Nt-i,(m+.5)*Nt-n);return Math.min(a-1,Math.floor((_+Math.PI)/(2*Math.PI)*a))};let p=!1;for(let m=h;m<=u;m++)for(let d=c;d<=l;d++){const _=(d+.5)*Nt,y=(m+.5)*Nt;if(Math.hypot(_-n,y-i)>s)continue;const v=Qi(t,d,m),M=v.c;if(!M)continue;const E=Ji(d,m),w=M.h[E];if(w<=r)continue;const T=(w-r)*o,b=f(d,m);lr[b]=lr[b]+T,p=!0,Ro[b]=Math.max(Ro[b],v.bed[E]+w),T>$a[b]&&($a[b]=T,Xa[b]=M.mat[E])}if(!p)return 0;const g=vi*Nt;for(let m=0;m<a;m++){const d=lr[m];if(d<=1e-6)continue;const _=-Math.PI+(m+.5)/a*2*Math.PI,y=Math.cos(_),v=Math.sin(_);ki.length=0,Cs.length=0,Co.length=0;for(let A=0,C=s+.5*Nt;ki.length<np&&A<4*np;A++,C+=.5*Nt){const R=Math.floor((n+y*C)/Nt),I=Math.floor((i+v*C)/Nt),B=ki.length;if(B&&ki[B-1]===R&&Cs[B-1]===I||Math.hypot((R+.5)*Nt-n,(I+.5)*Nt-i)<=s)continue;const O=On(t,R,I);if(t.blocked((R+.5)*Nt,(I+.5)*Nt,O+.3))break;ki.push(R),Cs.push(I),Co.push(O)}const M=ki.length;if(!M)continue;const E=A=>{let C=0;for(let R=0;R<M;R++){const I=A-R*g-Co[R];if(I<=0)break;C+=I}return C};let w=Co[0],T=Ro[m]+g;if(T<=w)continue;let b=T;if(E(T)>d){for(let A=0;A<30;A++){const C=.5*(w+T);E(C)>d?T=C:w=C}b=w}let S=0;for(let A=0;A<M;A++){const C=b-A*g-Co[A];if(C<=0)break;Xu(e,t,ki[A],Cs[A],C,Xa[m]),$i(e,t,ki[A],Cs[A]),C>os&&Be.push(ki[A],Cs[A]),S+=C}Ya[m]=S}let x=0;for(let m=h;m<=u;m++)for(let d=c;d<=l;d++){const _=(d+.5)*Nt,y=(m+.5)*Nt;if(Math.hypot(_-n,y-i)>s)continue;const v=Qi(t,d,m),M=v.c;if(!M)continue;const E=Ji(d,m),w=M.h[E];if(w<=r)continue;const T=f(d,m),b=lr[T]>0?Ya[T]/lr[T]:0;if(b<=0)continue;const S=(w-r)*o*Math.min(1,b);M.h[E]=w-S,t.dirty.add(v.key),$i(e,t,d,m),EE(e,t,d,m),S>os&&Be.push(d,m),x+=S}return Vl(e,t,4*na),x*Nt*Nt}function su(e,t,n,i,s,r){Be.length=0;for(let o=Math.floor(i/Nt)-1;o<=Math.floor(r/Nt)+1;o++)for(let a=Math.floor(n/Nt)-1;a<=Math.floor(s/Nt)+1;a++){if(qu(e,t,a,o)<=0)continue;$i(e,t,a,o);const c=On(t,a,o)-os-vi*Nt;(c>On(t,a+1,o)||c>On(t,a-1,o)||c>On(t,a,o+1)||c>On(t,a,o-1))&&Be.push(a,o)}Vl(e,t,na)}function PE(e){let t=0;for(const n of Object.values(e.chunks))for(let i=0;i<n.h.length;i++)t+=n.h[i];t*=Nt*Nt;for(const n of e.drops)t+=n.v;return t}const IE=300,Wl={id:"classic",start:20,max:120,speed:1,breath:1,stomp:1,special:"pulse",ranged:"atomic"},Ps=[.36,.78],kc=[.08,.85],Vc=[.16,.69],Wc=[.05,.8],cm={atomic:{engine:"beam",range:1,radius:1,spread:.035,sweep:1,every:2,pierce:0,from:Ps},eyes:{engine:"beam",range:1.3,radius:.45,spread:.004,sweep:.9,every:4,pierce:1,from:[.35,.79]},fire:{engine:"beam",range:.55,radius:1.5,spread:.12,sweep:1.6,every:1,pierce:0,from:Ps},laser:{engine:"beam",range:1.6,radius:.55,spread:.004,sweep:.5,every:2,pierce:2,from:kc},lightning:{engine:"beam",range:1.35,radius:.7,spread:.01,sweep:2.5,every:2,pierce:3,from:kc},magma:{engine:"beam",range:.85,radius:1.7,spread:.05,sweep:.8,every:3,pierce:0,from:Ps},glow:{engine:"beam",range:1.1,radius:1.2,spread:.06,sweep:1.2,every:2,pierce:0,from:kc},chest:{engine:"beam",range:1.3,radius:1.5,spread:.02,sweep:.6,every:2,pierce:1,from:Vc},missiles:{engine:"volley",every:9,count:2,spread:.25,speed:70,range:4,bite:.14,lob:!1,homing:3.5,pierce:0,k:2,from:Wc},swarm:{engine:"volley",every:4,count:3,spread:.6,speed:85,range:4.5,bite:.08,lob:!1,homing:4.5,pierce:0,k:2,from:Wc},darts:{engine:"volley",every:3,count:2,spread:.08,speed:120,range:3.5,bite:.06,lob:!1,homing:0,pierce:1,k:4,from:Vc},spit:{engine:"volley",every:10,count:1,spread:.05,speed:45,range:2.5,bite:.16,lob:!0,homing:0,pierce:0,k:3,from:Ps},trash:{engine:"volley",every:12,count:1,spread:.1,speed:40,range:3,bite:.18,lob:!0,homing:0,pierce:0,k:3,from:Vc},boulder:{engine:"volley",every:30,count:1,spread:0,speed:38,range:3.5,bite:.32,lob:!0,homing:0,pierce:0,k:3,from:Wc},yarn:{engine:"volley",every:26,count:1,spread:.06,speed:40,range:3.2,bite:.2,lob:!0,homing:0,pierce:3,k:5,from:[.34,.32],arc:.08,bounce:4},howl:{engine:"cone",every:10,reach:2.4,half:.35,bite:.14,push:6,from:Ps},honk:{engine:"cone",every:14,reach:1.6,half:.7,bite:.16,push:9,from:Ps}},ja={office:9e3,commercial:6500,retail:6e3,hotel:9500,entertainment:7500,apartments:7e3,residential:7e3,house:5500,detached:5500,semidetached_house:5500,terrace:5500,hospital:13e3,medical:12e3,education:8500,school:8500,university:9e3,library:8500,civic:9e3,government:9e3,public:8e3,fire_station:8e3,religious:8e3,church:8e3,chapel:8e3,cathedral:9e3,transportation:9e3,train_station:9e3,terminal:9e3,concourse:9e3,control_tower:12e3,hangar:3500,cargo:3e3,industrial:3500,warehouse:3e3,service:3500,parking:2500,garage:2500,carport:1e3,roof:1500,shed:1e3,pavilion:2e3,toilets:3e3},ou=30,LE=3.5,DE=7;function ip(e){let t=0;for(let n=0,i=e.length-1;n<e.length;i=n++)t+=e[i][0]*e[n][1]-e[n][0]*e[i][1];return Math.abs(t)/2}const rp=e=>Math.max(1,Math.round(e/LE)),Po={business:35.6/10.6,other:2,home:1.5,landmark:5},UE=/^(residential|house|detached|semidetached_house|terrace|shed|garage|carport|roof|pavilion|toilets)$/,zE=/^(office|commercial|retail|hotel|entertainment)$/,NE=e=>1+Math.min(.5,Math.max(0,e-ou)/400),FE={wide:33e7,narrow:11e7,regional:45e6,biz:25e6,prop:4e5,quad:4e8,double:44e7,tri:6e7,cargo:35e7,mil:25e7,narrowcargo:6e7,tee:4e7,slim:45e6,turbo:27e6,high:4e5,low:4e5,twin:9e5,heli:5e6},OE={car:45e3,police:8e4,ambulance:3e5,bus:8e5,cable:2e6,streetcar:4e6,tree:5e3,lamp:1e4,signal:8e4,sign:500,bench:2e3,bin:1e3,hydrant:8e3,bus_stop:3e3,shelter:3e4,bollard:1e3,post_box:1e3,statue:25e4,bike_rack:500,jet_bridge:12e5,wild_tree:500,wild_cactus:200,wild_bush:50,tug:3e5,tractor:45e3,dolly:6e3,uld:12e3,belt:6e4,fuel:25e4,catering:18e4,stairs:9e4,abus:55e4,deicer:45e4,follow:45e3,fire:9e5,gpu:6e4,cone:40,chock:80,mast:12e4,papi:4e4,approach_light:8e3,ils:5e5,windsock:8e3,beacon:15e4,radar:6e6,blast_fence:6e4,fence:3e3,airfield_sign:5e3},BE=e=>FE[e]??OE[e]??0;function HE(e){if(e.lm)return Math.round(e.lm.value*(e.c==="structure"?Po.other:Po.landmark));const t=e.h??DE,n=e.c&&ja[e.c]||(t>=ou?ja.office:ja.residential);let i=0;if(e.p?.length)for(const r of e.p)i+=ip(r.r)*rp(r.h-r.m);else i=ip(e.r)*rp(t-e.m);const s=e.c&&ja[e.c]?e.c:t>=ou?"office":"residential";return Math.round(i*n*NE(t)*(UE.test(s)?Po.home:zE.test(s)?Po.business:Po.other))}const GE=3,kE=.12,sp=2,VE=1.6,WE=.6,qE=.5,op=2.5,XE=.8,$E=3,YE=4,jE=300,Wo={dash:{cool:3,rush:.5,pace:3},roll:{cool:4,rush:.8,pace:2.5,trample:!0},charge:{cool:6,rush:1.2,pace:2},swoop:{cool:4,rush:.7,pace:3.5,land:!0,trample:!0},kick:{cool:5,rush:.6,pace:4,land:!0},quake:{cool:6},pulse:{cool:8},fist:{cool:2.5},spear:{cool:3.5},gust:{cool:5},blade:{cool:4},slam:{cool:5},lunge:{cool:3.5,rush:.45,pace:3.5,slash:!0},flop:{cool:5,rush:.55,pace:2.2,land:!0,landScale:1.8,trample:!0},bomb:{cool:7,rush:1.4,pace:4,air:!0},swat:{cool:1.1}},ap=7,KE=1,ZE=1.5,JE=.9,lp=.55,QE=.45,t2=8,e2=1.5,n2=96,i2=.25,cp=7,hp=.9,r2=.85,s2=.42,o2=.28,hm=2.6,a2=.55,up=.85,l2=2.2,fp=1.3,c2=90,h2=14,u2=.3,f2=.9,d2=.6,p2=140,m2=24,g2=.18,x2=3,dp=4,v2=2.6,y2=.6,_2=1.6,M2=30,au=60,b2=.3,ia=1,ri=1.5,S2=4,w2=36,Fe=64,E2=3,T2=8,A2=8,R2=3,C2=40,P2=.12,I2=1.5,um=24,pp=.45,L2=12e4,D2=30,xr=24,U2=8,ql=160,z2=2,N2=1,mp=3,F2=4,qc=4*rl,Sl=.8,O2=2/le,B2=6/le;function H2(e,t,n,i,s){if(e.hinge||Ve.dry<=1)return 1;const r=Math.hypot(e.x-t,e.y-n);if(r<=i)return 1;const o=Math.max(Math.min(1,(r-i)/i),Math.min(1,Math.max(0,(e.age-O2)/B2)));let a=1+(Ve.dry-1)*o;const c=Math.hypot(e.vx,e.vy,e.vz)+Math.hypot(e.wx,e.wy,e.wz)*e.radius;return c*s*a>Sl*e.cell&&(a=Sl*e.cell/(c*s)),a>1.05?a:1}function G2(e,t){const n=Vu*le;if(t<=n+1e-9)return 1;const i=Math.hypot(e.vx,e.vy,e.vz)+Math.hypot(e.wx,e.wy,e.wz)*e.radius;return i*t<=Sl*e.cell?1:Math.max(n/t,Sl*e.cell/(i*t))}const k2=240,V2=8,W2=180,q2=3,Xl=2,X2=15,$2=8,Y2=4,j2=2.6,wl=.12,qo=-.12,K2=.035,Z2=.07,J2=.5,gp=.5,Q2=1.6,Yu=1.5,Rr=(e,t)=>(e+1048576)*2097152+(t+1048576);function tT(e,t,n,i=Wl){const s=new Map,r=new Map,o=new Map;for(const x of e.buildings){s.set(x.id,x);const m=fa(x.r);if(r.set(x.id,m),!x.lm?.keep)for(let d=Math.floor(m[0]/Fe);d<=Math.floor(m[2]/Fe);d++)for(let _=Math.floor(m[1]/Fe);_<=Math.floor(m[3]/Fe);_++){const y=Rr(d,_);let v=o.get(y);v||o.set(y,v=[]),v.push(x.id)}}const[a,c,l,h]=e.bbox,u=n?.x??(a+l)/2,f=n?.y??(c+h)/2,p={tick:0,physTick:0,physTime:0,dust:{},rngState:t|0,kaiju:{...i},monster:{x:u,y:f,z:0,heading:Math.PI/2,size:i.start,stompCooldown:0,aimYaw:0,aimPitch:0,vx:0,vy:0,fly:0,specialCool:0,rush:0,aim:Math.PI/2,faceT:0,power:{ranged:xl(),stomp:xl()},paws:0},score:{score:0,cells:0,buildings:0,chain:0,lastHitTick:-1e9,claims:{}},distance:0,grids:{},gone:[],chunks:[],nextChunkId:1,rubble:SE(),tiles:[]};p.monster.z=fo(e.terrain,u,f);const g={world:e,state:p,byId:s,bounds:r,hash:o,goneSet:new Set,ropes:new Map,slack:new Set,value:new Map,paper:new Map,pile:pE(),rubble:null,dirty:new Map,held:new Map,shredded:new Set,sleepIndex:new Map,firstReal:!!(e.buildings.length||e.roads.length||e.terrain),firstBox:[...e.bbox],tileOwn:new Map,ownerOf:new Map,stats:{solidAt:0,contacts:0,settles:0,splits:0,pileRebuilds:0,rubble:0,lost:{grind:0,shed:0,split:0,conflict:0,budget:0,small:0,breath:0,dust:0},dustParks:0,dry:0,dryRate:1,capped:0,capRate:1,melted:0,flat:0,razed:0,touched:{kaiju:0,piece:0,breath:0},carved:{kaiju:0,piece:0,breath:0},far:{hits:0,ids:new Set,sizes:[],cells:0},born:{detach:0,cornice:0,crush:0,fell:0,waist:0,split:0,conflict:0,fracture:0,shed:0,shatter:0},contact:{pieces:0,crushed:0,small:0,over:0,spared:0}},bodyV:[0,0],crowd:1,shatterCredit:um};g.rubble=rm(p.rubble,e.terrain,(x,m,d)=>xo(g,x,m,d,"")!==null);for(const x of e.buildings)fm(g,x);return g}const eT=.55,nT=4;function iT(e,t){t!==void 0&&t>0&&(e.sizeTo=Math.min(IE,Math.max(nT,t)));const n=e.sizeTo;if(n===void 0)return;const i=Math.exp(eT*le);e.size=e.size<n?Math.min(n,e.size*i):Math.max(n,e.size/i),e.size===n&&delete e.sizeTo}const rT=4;function xp(e,t){if(!(Ve.flat>0)||Ob(t))return!1;const n=e.bounds.get(t.id);return!!n&&Fb(ss(t),Math.hypot(n[2]-n[0],n[3]-n[1]),e.state.monster.size,Ve.flat)}function vp(e,t,n,i){const s=e.state,r=t.id,o=ss(t);s.gone.push(r),e.goneSet.add(r),e.paper.delete(r),s.score.buildings++,e.stats.touched[i]++,e.stats.flat++,on(e,r,0,n,!0,oT);const a=t.r.length-1;let c=0,l=0,h=0,u=0;for(let d=0;d<a;d++)c+=t.r[d][0],l+=t.r[d][1],h+=Math.hypot(t.r[d+1][0]-t.r[d][0],t.r[d+1][1]-t.r[d][1]);c/=a,l/=a;for(let d=0;d<a;d++)u=Math.max(u,Math.hypot(t.r[d][0]-c,t.r[d][1]-l));const f=lu(t.r),p=_l*Math.min(f*o,h*2*o+f*2),g=tu(t,2,o),x=Math.max(1,Math.ceil(a/8)),m=Math.ceil(a/x)+1;bl(s.rubble,e.rubble,c,l,p/m,g);for(let d=0;d<a;d+=x)bl(s.rubble,e.rubble,(c+t.r[d][0])/2,(l+t.r[d][1])/2,p/m,g);Ju(s,c,l,p/(8*_l));for(const d of $l(e,c,l,u,!0).slice())!d.asleep||!ua(d.x,d.y,t.r)||(Ar(d,0,0,0,0),n.push({type:"chunkWake",id:d.id}),e.pile.dirty=!0);n.push({type:"flattened",id:r,x:c,y:l,z:Qe(e.world.terrain,c,l),h:o,r:u,mat:g})}function sT(e,t,n,i){const s=[],r=[];for(let o=0;o<n.mat.length;o++){const a=n.mat[o];if(a===Wt)continue;const[c,l,h]=Gu(n,o);s.push(o),r.push(c,l,h,a),n.mat[o]=Wt}n.alive=0,e.stats.razed++,s.length&&(i.push({type:"cells",id:t,cells:s,fell:!1}),Tr(e,r,n.cell)),Kl(e,t,i),e.dirty.delete(t),e.held.delete(t)}const oT={total:1};function fm(e,t){for(const[n,i]of e.ropes)i.owner===t.id&&e.ropes.delete(n);for(const n of XS(t,e.world.terrain))e.ropes.set(n.key,n)}function yp(e,t){e.byId.set(t.id,t);const n=fa(t.r);if(e.bounds.set(t.id,n),!t.lm?.keep)for(let i=Math.floor(n[0]/Fe);i<=Math.floor(n[2]/Fe);i++)for(let s=Math.floor(n[1]/Fe);s<=Math.floor(n[3]/Fe);s++){const r=Rr(i,s);let o=e.hash.get(r);o||e.hash.set(r,o=[]),o.includes(t.id)||o.push(t.id)}}function lu(e){let t=0;for(let n=0;n+1<e.length;n++)t+=e[n][0]*e[n+1][1]-e[n+1][0]*e[n][1];return Math.abs(t)/2}function aT(e,t,n,i){const s=e.world,r=[],o=[],a=new Map;s.buildings.forEach((c,l)=>a.set(c.id,l));for(const c of n.buildings){const l=a.get(c.id);if(l===void 0){a.set(c.id,s.buildings.length),s.buildings.push(c),yp(e,c),r.push(c),e.ownerOf.set(c.id,t);continue}const h=s.buildings[l];e.state.grids[c.id]||e.goneSet.has(c.id)||lu(c.r)<=lu(h.r)*1.001||(s.buildings[l]=c,yp(e,c),o.push(c),e.ownerOf.set(c.id,t))}for(const c of n.roads)s.roads.push(c);if(n.terrain&&(s.terrain=s.terrain?yS([...s.terrain.parts??[s.terrain],n.terrain]):n.terrain),n.terrain){const c=e.rubble.dirty;e.rubble=rm(e.state.rubble,s.terrain,e.rubble.blocked);for(const l of c)e.rubble.dirty.add(l)}n.terrain&&e.state.tick===0&&(e.state.monster.z=fo(s.terrain,e.state.monster.x,e.state.monster.y)),e.tileOwn.set(t,{roads:n.roads,terrain:n.terrain,bbox:n.bbox}),lT(e);for(const c of[...r,...o])fm(e,c);return e.state.tiles.push(t),{added:r,replaced:o}}function lT(e){let[t,n,i,s]=e.firstBox;for(const r of e.tileOwn.values())t=Math.min(t,r.bbox[0]),n=Math.min(n,r.bbox[1]),i=Math.max(i,r.bbox[2]),s=Math.max(s,r.bbox[3]);e.world.bbox=[t,n,i,s]}const cT=25;function hT(e,t){let n=1/0,i=t.x,s=t.y,r=0;const o=a=>{const c=Math.max(a[0],Math.min(a[2],t.x)),l=Math.max(a[1],Math.min(a[3],t.y)),h=Math.hypot(c-t.x,l-t.y);h<=cT&&r++,h<n&&(n=h,i=c,s=l)};if((e.firstReal||!e.tileOwn.size)&&o(e.firstBox),n>0){for(const a of e.tileOwn.values())if(o(a.bbox),n===0)break}n>0&&r<2&&(t.x=i,t.y=s)}function dm(e,t){im(e.pile,t),pm(e,t)}function pm(e,t){const n=t.radius,i=e.sleepIndex;for(let s=Math.floor((t.x-n)/xr);s<=Math.floor((t.x+n)/xr);s++)for(let r=Math.floor((t.y-n)/xr);r<=Math.floor((t.y+n)/xr);r++){const o=Rr(s,r);let a=i.get(o);a||i.set(o,a=[]),a.push(t)}}function _p(e){e.sleepIndex.clear();for(const t of e.state.chunks)t.asleep&&pm(e,t)}const Xc=[];let Is=new Int32Array(16384),uT=0;function $l(e,t,n,i,s){Xc.length=0;const r=++uT;for(let o=Math.floor((t-i)/xr);o<=Math.floor((t+i)/xr);o++)for(let a=Math.floor((n-i)/xr);a<=Math.floor((n+i)/xr);a++){const c=e.sleepIndex.get(Rr(o,a));if(c){for(const l of c)if(!(!l.asleep||s&&l.n<=2)){if(l.id>=Is.length){const h=new Int32Array(Math.max(l.id+1,Is.length*2));h.set(Is),Is=h}Is[l.id]!==r&&(Is[l.id]=r,Xc.push(l))}}}return Xc}function Yl(e,t,n){return Math.max(ks(e.state.rubble,e.rubble,t,n),xE(e.pile,t,n))}function fT(e){return{at:(t,n)=>ks(e.state.rubble,e.rubble,t,n),normal:(t,n,i)=>CE(e.state.rubble,e.rubble,t,n,i),bed:(t,n)=>fo(e.world.terrain,t,n)}}function vr(e){return e*.28}function jl(e,t=Wl){return(GE+kE*e)*t.speed}const Ke=e=>e.kaiju??Wl;function Ci(e,t,n,i){const s=[],r=new Set;for(let o=Math.floor((t-i)/Fe);o<=Math.floor((t+i)/Fe);o++)for(let a=Math.floor((n-i)/Fe);a<=Math.floor((n+i)/Fe);a++){const c=e.hash.get(Rr(o,a));if(c)for(const l of c){if(r.has(l))continue;r.add(l);const h=e.bounds.get(l);h[0]-i>t||h[2]+i<t||h[1]-i>n||h[3]+i<n||s.push(l)}}return s}function on(e,t,n,i,s=!1,r=e.state.grids[t]){const o=e.state;if(!r||!n&&!s)return;let a=e.value.get(t);if(a===void 0){const f=e.byId.get(t);a=f?HE(f):0,e.value.set(t,a)}const c=o.score,l=c.claims??={},h=l[t]??0,u=Math.round(Math.max(0,s?a-h:Math.min(a-h,n*a/Math.max(1,r.total))));c.cells+=n,u&&(l[t]=h+u,c.score+=u,c.lastHitTick=o.tick,i.push({type:"score",delta:u,chain:0}))}function dT(e,t,n){const i=e.score,s=i.claims??={};let r=0;for(const o of t){const a=BE(o.what)*(o.n??1),c=o.key&&`air:${o.key}`;if(c){if(s[c])continue;s[c]=a}r+=a}r&&(i.score+=r,i.lastHitTick=e.tick,n.push({type:"score",delta:r,chain:0}))}function Yr(e,t,n,i,s){e.stats.born[s]+=t.length;for(const r of t)e.state.chunks.push(r),i.push({type:"chunkBorn",id:r.id,bid:n})}function fn(e,t,n,i,s,r,o,a,c,l,h=0,u=1/0){const f=e.state;let p=f.grids[t];if(!p&&l==="piece"&&!go(e,n,i)){u>=Mp&&bp(e,t,n,i,s,r,o,c,h);return}if(!p){const M=e.byId.get(t);if(!M||e.goneSet.has(t))return;if(xp(e,M)){l!=="piece"?Tl(n,i,M.r)<r&&vp(e,M,c,l):u>=Mp&&(h>=rT?vp(e,M,c,l):bp(e,t,n,i,s,r,o,c,h));return}if(p=ju(e,t,M),p.total===0)return;f.grids[t]=p,f.score.buildings++,e.stats.touched[l]++,c.push({type:"voxelised",id:t}),vm(e,t,p)}if(p.alive===0)return;if(l==="kaiju"&&Ve.flat>0){const M=e.byId.get(t);if(M&&xp(e,M)&&Tl(n,i,M.r)<r){sT(e,t,p,c);return}}let g;const x=[];if(l==="kaiju"){const M=f.monster.size,E=Wu(M),w=Math.min(Math.floor(e.shatterCredit),Math.max(R2,Math.round(A2/E/Math.sqrt(e.crowd)))),T=Yw(f,p,t,n,i,s,r,o,a,{keep:w,spacing:P2*M,coarse:e.crowd>1?Xl:1,crush:a?(S,A,C)=>yT(e,S,A,C):void 0});if(!T.crumbs.cells.length&&!T.left.length)return;e.stats.carved[l]+=T.crumbs.cells.length+T.left.length;const b=e.stats.contact;b.pieces+=T.left.length,b.crushed+=T.crushed,b.small+=T.small,b.over+=T.over,b.spared+=T.spared,T.crumbs.cells.length&&(c.push({type:"cells",id:t,cells:T.crumbs.cells,fell:!1}),on(e,t,T.crumbs.cells.length,c)),T.left.length&&c.push({type:"cells",id:t,cells:T.left,fell:!1,quiet:!0}),Yr(e,T.chunks,t,c,"shatter"),e.shatterCredit-=T.chunks.length,hu(e,p,T.chunks),g={cells:[...T.crumbs.cells,...T.left],mats:T.crumbMats};for(const S of T.chunks)for(let A=0;A<S.mat.length;A+=7)S.mat[A]&&x.push(S.mat[A])}else{const M=q0(p,n,i,s,r,o,a);if(!M.cells.length)return;e.stats.carved[l]+=M.cells.length,c.push({type:"cells",id:t,cells:M.cells,fell:!1}),on(e,t,M.cells.length,c),g=M}{let M=1/0,E=1/0,w=-1/0,T=-1/0,b=0,S=0,A=0;const C=[],R=g.mats?.length??g.cells.length;for(let B=0;B<g.cells.length;B++){const[O,H,U]=Gu(p,g.cells[B]);O<M&&(M=O),O>w&&(w=O),H<E&&(E=H),H>T&&(T=H),b+=O,S+=H,A+=U,B<R&&C.push(O,H,U,g.mats?.[B]??2)}su(f.rubble,e.rubble,M-p.cell,E-p.cell,w+p.cell,T+p.cell),C.length&&Tr(e,C,p.cell);const I=g.cells.length;if(l==="kaiju"&&I){const B=new Map;for(const U of g.mats??[])B.set(U,(B.get(U)??0)+1);for(const U of x)B.set(U,(B.get(U)??0)+1);let O=2,H=0;for(const[U,N]of B)N>H&&(H=N,O=U);c.push({type:"contact",x:b/I,y:S/I,z:A/I,r:Math.max(p.cell,.5*Math.hypot(w-M,T-E)),n:I,mat:O})}}if(p.alive===0){Kl(e,t,c),e.dirty.delete(t);return}let m=1/0,d=1/0,_=-1/0,y=-1/0;for(const M of g.cells){const E=M%p.nx,w=Math.floor(M/p.nx)%p.ny;E<m&&(m=E),E>_&&(_=E),w<d&&(d=w),w>y&&(y=w)}const v=e.dirty.get(t);v&&(m=Math.min(m,v.gx0),d=Math.min(d,v.gy0),_=Math.max(_,v.gx1),y=Math.max(y,v.gy1)),e.dirty.set(t,{x:n,y:i,gx0:m,gy0:d,gx1:_,gy1:y})}function ju(e,t,n){const i=e.paper.get(t);return i?(e.paper.delete(t),i):V0(n,e.world.terrain)}const Mp=2;function bp(e,t,n,i,s,r,o,a,c){const l=e.stats.far;l.hits++,l.ids.add(t),l.sizes.push(c);let h=e.paper.get(t);if(!h){const f=e.byId.get(t);if(!f||e.goneSet.has(t)||(h=V0(f,e.world.terrain),h.total===0))return;e.paper.set(t,h)}const u=q0(h,n,i,s,r,o,!0);u.cells.length&&(l.cells+=u.cells.length,on(e,t,u.cells.length,a,!1,h))}function mm(e,t,n,i,s,r,o,a){const c=e.state;let l=0,h=0;const u=Vw(c,t,n,r.gx0,r.gy0,r.gx1,r.gy1,o);if(u.chunks.length||u.crumbs.cells.length){u.crumbs.cells.length&&(a.push({type:"cells",id:n,cells:u.crumbs.cells,fell:!0}),l+=u.crumbs.cells.length,h+=u.crumbs.pts),u.left.length&&a.push({type:"cells",id:n,cells:u.left,fell:!0,quiet:!0}),Yr(e,u.chunks,n,a,"cornice");const f=iu(c,t,n,i,s);f.crumbs.cells.length&&(a.push({type:"cells",id:n,cells:f.crumbs.cells,fell:!0}),l+=f.crumbs.cells.length,h+=f.crumbs.pts),f.left.length&&a.push({type:"cells",id:n,cells:f.left,fell:!0,quiet:!0}),Yr(e,f.chunks,n,a,"detach"),hu(e,t,u.chunks),hu(e,t,f.chunks)}return{chunks:u.chunks,crumbs:u.crumbs,count:l,pts:h}}function cu(e,t,n,i){const s=e.state,r=s.monster;i.push({type:"stomp",x:r.x,y:r.y,r:t});for(const o of Ci(e,r.x,r.y,t))Ai(e,o,ia),fn(e,o,r.x,r.y,r.z,t,r.z+t,!0,i,"kaiju"),Ai(e,o,ia);Em(e,t,i),$u(s.rubble,e.rubble,r.x,r.y,n*1.2,.2,.7),i.push({type:"puff",x:r.x,y:r.y,z:r.z,amount:.4})}function pT(e,t,n,i){const s=e.state,r=s.monster,o=Ke(s).special??"pulse",a=Wo[o];r.specialCool=Math.round(a.cool/le),a.rush?(r.aim=r.heading,r.faceT=0,n=r.heading):(r.aim=n,r.faceT=Math.round(d2/le));const c=r.z+r.size*.55;if(a.rush)r.rush=Math.round(a.rush/le);else if(o==="blade")_m(e,n,ZE*r.size,r.z+r.size*.5,i);else if(o==="slam"){const h=Math.cos(n),u=Math.sin(n),f=QE*r.size;for(const p of[-1,1])Mm(e,r.x+h*lp*r.size-u*p*f*.6,r.y+u*lp*r.size+h*p*f*.6,f,i)}else if(o==="quake")cu(e,t*2.2*Ke(s).stomp*l2,t,i);else if(o==="pulse"){const h=fp*r.size;for(const u of Ci(e,r.x,r.y,h)){const f=s.grids[u];f&&(f.heat=ri,f.lastBite=s.tick,f.batX=f.batY=0),fn(e,u,r.x,r.y,c,h,c+h,!0,i,"kaiju");const p=s.grids[u];p&&(p.heat=ri,p.lastBite=s.tick,p.batX=p.batY=0)}Em(e,h,i),i.push({type:"stomp",x:r.x,y:r.y,r:h})}else if(o==="fist"){const h=Math.cos(n),u=Math.sin(n),f=c2*Math.sqrt(Math.max(1,r.size/20));(s.shots??=[]).push({x:r.x+h*t,y:r.y+u*t,z:c,vx:h*f,vy:u*f,left:h2*r.size,r:Math.max(4,u2*r.size),k:0,pierce:0,last:"",vz:0,g:0,tx:0,ty:0,tz:0,turn:0,b:0})}else if(o==="spear"){const h=Math.cos(n),u=Math.sin(n),f=p2*Math.sqrt(Math.max(1,r.size/20));(s.shots??=[]).push({x:r.x+h*t,y:r.y+u*t,z:r.z+r.size*.7,vx:h*f,vy:u*f,left:m2*r.size,r:Math.max(3,g2*r.size),k:1,pierce:x2,last:"",vz:0,g:0,tx:0,ty:0,tz:0,turn:0,b:0})}else o==="gust"&&gT(e,c,n,i);const l=o==="swat"?LT(e,n,i):0;i.push({type:"special",kind:o,x:r.x,y:r.y,z:c,r:o==="pulse"?fp*r.size:t,aim:n,...l?{side:l}:{}})}function mT(e,t){const n=e.state,i=n.shots;for(let s=i.length-1;s>=0;s--){const r=i[s],o=r.g??0,a=r.turn??0;if(a>0){const p=Math.hypot(r.vx,r.vy,r.vz??0)||1,g=r.tx-r.x,x=r.ty-r.y,m=r.tz-r.z,d=Math.hypot(g,x,m)||1,_=Math.min(1,a*le);let y=r.vx/p+(g/d-r.vx/p)*_,v=r.vy/p+(x/d-r.vy/p)*_,M=(r.vz??0)/p+(m/d-(r.vz??0)/p)*_;const E=Math.hypot(y,v,M)||1;y/=E,v/=E,M/=E,r.vx=y*p,r.vy=v*p,r.vz=M*p}o&&(r.vz=(r.vz??0)-o*le);const c=Math.hypot(r.vx,r.vy,r.vz??0)*le,l=Math.max(1,Math.ceil(c/1.5));let h=null,u=!1;for(let p=0;p<l&&!h;p++){r.x+=r.vx*le/l,r.y+=r.vy*le/l,r.z+=(r.vz??0)*le/l,h=xo(e,r.x,r.y,r.z,r.last);const g=h?0:Qe(e.world.terrain,r.x,r.y);if(!h&&r.z<g){if((r.b??0)>0&&(r.vz??0)<0){r.z=g,r.vz=-(r.vz??0)*a2,r.vx*=up,r.vy*=up,r.b--,t.push({type:"bounce",x:r.x,y:r.y,z:g,r:r.r});continue}u=!0;break}}r.left-=c;const f=r.k>=2&&r.k!==5;if(u&&r.k===5&&t.push({type:"bounce",x:r.x,y:r.y,z:r.z,r:r.r,end:!0}),h){fn(e,h,r.x,r.y,r.z,r.r,r.z+r.r,!0,t,"kaiju");const p=n.grids[h];p&&(p.heat=ri,p.lastBite=n.tick,p.batX=p.batY=0),t.push(f?{type:"blast",k:r.k,x:r.x,y:r.y,z:r.z,r:r.r}:{type:"puff",x:r.x,y:r.y,z:r.z,amount:1,r:r.r}),r.pierce>0&&(r.pierce--,r.last=h,h=null)}else if(u&&f){const p=Qe(e.world.terrain,r.x,r.y);for(const g of Ci(e,r.x,r.y,r.r))fn(e,g,r.x,r.y,p,r.r,p+r.r,!0,t,"kaiju"),Ai(e,g,ia);t.push({type:"blast",k:r.k,x:r.x,y:r.y,z:p,r:r.r})}(h||u||r.left<=0)&&i.splice(s,1)}}function gT(e,t,n,i){const s=e.state,r=s.monster,o=Math.cos(n),a=Math.sin(n),c=v2*r.size;for(let u=1;u<=dp;u++){const f=u/dp,p=r.x+o*c*f,g=r.y+a*c*f,x=Math.max(r.z+2,t-r.size*.3*f),m=r.size*(.25+.3*f);for(const d of Ci(e,p,g,m)){fn(e,d,p,g,x,m,x+m,!0,i,"kaiju");const _=s.grids[d];_&&(_.heat=ri,_.lastBite=s.tick,_.batX=_.batY=0)}}const l=8*Math.sqrt(Math.max(1,r.size/20));let h=0;for(const u of s.chunks){if(!u.asleep||h>=ql)continue;const f=u.x-r.x,p=u.y-r.y,g=Math.hypot(f,p);g>c||g<1||(f*o+p*a)/g<Math.cos(y2)||(Ar(u,0,0,0,0),i.push({type:"chunkWake",id:u.id}),Ri(e,u,i),u.vx=o*l,u.vy=a*l,u.vz=l*.35,u.wx=re(s,-.5,.5),u.wy=re(s,-.5,.5),u.ztop=u.z+u.cell*.5+(u.vx*u.vx+u.vy*u.vy+u.vz*u.vz)/(2*Fn),h++)}h&&(e.pile.dirty=!0)}function Ai(e,t,n,i=0,s=0){const r=e.state.grids[t];r&&(r.heat=n,r.lastBite=e.state.tick,r.batX=i,r.batY=s)}function hu(e,t,n){const i=e.state,s=i.monster,r=t.heat??0;if(!n.length||r<=0||i.tick-t.lastBite>M2)return;const o=jl(s.size,Ke(i)),a=t.batX??0,c=t.batY??0;if(a||c){for(const l of n){const h=l.x-s.x,u=l.y-s.y,f=Math.hypot(h,u)||1,p=hm*o*Math.min(1,Math.sqrt(au/l.n))*re(i,.8,1.2);l.vx=(a+.4*h/f)*p,l.vy=(c+.4*u/f)*p,l.vz=.5*p*re(i,.7,1.1),l.wx=re(i,-1.5,1.5),l.wy=re(i,-1.5,1.5)}return}for(const l of n){const h=l.x-s.x,u=l.y-s.y,f=Math.hypot(h,u)||1,p=_2*r*o*Math.min(1,Math.sqrt(au/l.n))*re(i,.7,1.3);l.vx+=h/f*p,l.vy+=u/f*p,l.vz+=p*re(i,.4,.9),l.wx+=re(i,-1,1)*r,l.wy+=re(i,-1,1)*r}}function xT(e,t){if(!e.held.size)return;const n=e.state,i=n.physTick??n.tick,s=e.crowd>1;for(const[r,o]of e.held){if(s&&i-o.since<W2)break;e.held.delete(r);const a=n.grids[r];if(!a||a.alive===0)continue;const c=mm(e,a,r,o.x,o.y,o,s||!go(e,o.x,o.y)?Xl:1,t);if(on(e,r,c.count,t),a.alive===0){Kl(e,r,t);continue}if(e.dirty.has(r)||e.dirty.set(r,{x:o.x,y:o.y,gx0:o.gx0,gy0:o.gy0,gx1:o.gx1,gy1:o.gy1,snap:!1}),s)break}}function go(e,t,n){const i=e.state.monster,s=U0(i.size,Ve.sphere),r=s*s;if((t-i.x)**2+(n-i.y)**2<=r)return!0;const o=e.state.trail;if(o){for(let a=0;a+1<o.length;a+=2)if((t-o[a])**2+(n-o[a+1])**2<=r)return!0}return!1}const vT=2;function Sp(e,t){if(!e.dirty.size)return;const n=e.state;for(const[i,s]of e.dirty){const r=n.grids[i];if(!r||r.alive===0)continue;e.stats.settles++;const o=s.x,a=s.y;let c=0,l=0;const h=re(n,-.5,.5)*r.cell,u=iu(n,r,i,o+h,a-h);u.crumbs.cells.length&&(t.push({type:"cells",id:i,cells:u.crumbs.cells,fell:!0}),l+=u.crumbs.cells.length,c+=u.crumbs.pts),u.left.length&&t.push({type:"cells",id:i,cells:u.left,fell:!0,quiet:!0}),Yr(e,u.chunks,i,t,"detach");let f={chunks:[],crumbs:{cells:[]}};if(s.snap!==!1){const p=e.held.get(i);if(e.crowd>1||p)p?(p.gx0=Math.min(p.gx0,s.gx0),p.gy0=Math.min(p.gy0,s.gy0),p.gx1=Math.max(p.gx1,s.gx1),p.gy1=Math.max(p.gy1,s.gy1),p.x=o,p.y=a):e.held.set(i,{x:o,y:a,gx0:s.gx0,gy0:s.gy0,gx1:s.gx1,gy1:s.gy1,since:n.physTick??n.tick});else{const g=mm(e,r,i,o,a,s,go(e,o,a)?1:Xl,t);f=g,l+=g.count,c+=g.pts}}if(u.chunks.length||u.crumbs.cells.length||f.chunks.length||f.crumbs.cells.length){const p=e.bounds.get(i);p&&su(n.rubble,e.rubble,p[0]-r.cell,p[1]-r.cell,p[2]+r.cell,p[3]+r.cell)}if(r.alive>=vl){const p=jw(r,o,a),[g,x]=r.yaw?Ei(r.yaw,o,a):[o,a];if(p.crush){const m=r.nx*r.ny,d=m*r.zb,_=[];for(let v=0;v<m;v++)r.mat[d+v]!==Wt&&(_.push(d+v),c+=Je[r.mat[d+v]]?.score??0,r.mat[d+v]=Wt,r.alive--);if(r.feet)for(let v=0;v<r.feet.length;v++)r.feet[v]&&r.mat[v]!==Wt&&(_.push(v),c+=Je[r.mat[v]]?.score??0,r.mat[v]=Wt,r.alive--);_.length&&(t.push({type:"cells",id:i,cells:_,fell:!0}),l+=_.length);const y=iu(n,r,i,o,a);y.crumbs.cells.length&&(t.push({type:"cells",id:i,cells:y.crumbs.cells,fell:!0}),l+=y.crumbs.cells.length,c+=y.crumbs.pts),y.left.length&&t.push({type:"cells",id:i,cells:y.left,fell:!0,quiet:!0});for(const v of y.chunks)v.wx=0,v.wy=0,v.vx=0,v.vy=0;Yr(e,y.chunks,i,t,"crush")}else if(p.unstable){const m=Zw(n,r,i,p),d=e.bounds.get(i);d&&su(n.rubble,e.rubble,d[0],d[1],d[2],d[3]),m.crumbs.cells.length&&(t.push({type:"cells",id:i,cells:m.crumbs.cells,fell:!0}),l+=m.crumbs.cells.length,c+=m.crumbs.pts),Yr(e,m.chunks,i,t,"fell")}else for(let m=0;m<vT;m++){const d=HS(r,g,x);if(!d)break;const _=nE(n,r,i,d);t.push({type:"cells",id:i,cells:_.left,fell:!0,quiet:!0}),Yr(e,_.chunks,i,t,"waist")}}on(e,i,l,t),r.alive===0&&Kl(e,i,t)}e.dirty.clear()}function xo(e,t,n,i,s){e.stats.solidAt++;const r=Math.floor((t-.5)/Fe),o=Math.floor((t+.5)/Fe),a=Math.floor((n-.5)/Fe),c=Math.floor((n+.5)/Fe);for(let l=r;l<=o;l++)for(let h=a;h<=c;h++){const u=e.hash.get(Rr(l,h));if(u)for(let f=0;f<u.length;f++){const p=u[f];if(p===s||e.goneSet.has(p))continue;const g=e.bounds.get(p);if(g[0]>t||g[2]<t||g[1]>n||g[3]<n)continue;const x=e.state.grids[p];if(x){const[_,y]=ku(x,t,n),v=Math.floor((_-x.ox)/x.cell),M=Math.floor((y-x.oy)/x.cell),E=Math.floor((i-x.oz)/x.cell);if(v<0||M<0||E<0||v>=x.nx||M>=x.ny||E>=x.nz)continue;if(x.mat[v+x.nx*(M+x.ny*E)]!==Wt)return p;continue}const m=e.byId.get(p),d=wT(e,m);if(m.lm?F0(m.lm,t,n,i-d.base):PS(d.vols,t,n,i-d.base))return p}}return null}function yT(e,t,n,i){const s=e.state.monster,r=vr(s.size)*1.05,o=s.z+s.size,a=o-r;if(i<s.z||i>o)return!1;const c=i>a?Math.sqrt(Math.max(0,r*r-(i-a)*(i-a))):r;return(t-s.x)**2+(n-s.y)**2<c*c}function Ku(e,t){return{solidAt:(n,i,s,r)=>xo(e,n,i,s,r),hit(n,i,s,r,o,a,c){fn(e,n,i,s,r,o,r+o,!0,t,"piece",a,c)},body:(n,i,s)=>gm(e,n,i,s),bodyV:e.bodyV,bodyAxis:[e.state.monster.x,e.state.monster.y],bodyR:vr(e.state.monster.size)}}function gm(e,t,n,i){const s=e.state.monster,r=vr(s.size)*1.05,o=s.z,a=s.z+s.size,c=a-r;if(i<o||i>a)return null;const l=t-s.x,h=n-s.y,u=l*l+h*h,f=i>c?Math.sqrt(Math.max(0,r*r-(i-c)*(i-c))):r;if(u>=f*f)return null;const p=Math.sqrt(u),g=i>c?1:0;return p<.001?[Math.cos(s.heading),Math.sin(s.heading),g,f]:[l/p,h/p,g,f-p]}function wp(e,t,n,i,s){if(e.goneSet.has(t))return!1;const r=e.state.grids[t];if(!r)return!0;if(r.alive===0)return!1;const[o,a]=r.yaw?Ei(r.yaw,n,i):[n,i],c=Math.floor((o-r.ox)/r.cell),l=Math.floor((a-r.oy)/r.cell),h=Math.floor((s-r.oz)/r.cell);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++){const g=c+p,x=l+f,m=h+u;if(!(g<0||x<0||m<0||g>=r.nx||x>=r.ny||m>=r.nz)&&r.mat[g+r.nx*(x+r.ny*m)]!==Wt)return!0}return!1}function uu(e,t){const n=e.state.ropes??={};return n[t.key]??=$S(t)}function _T(e,t,n,i){if(!n.length)return;const s=uu(e,t),r=s.pos;for(const o of n){if(s.cut.includes(o))continue;s.cut.push(o),o<t.n-1&&(s.cable=1);const a=t.edges[o*2],c=t.edges[o*2+1];i.push({type:"rope",what:"snap",x:(r[a*3]+r[c*3])/2,y:(r[a*3+1]+r[c*3+1])/2,z:(r[a*3+2]+r[c*3+2])/2})}s.still=0}function xm(e,t,n,i,s){const r=[Math.min(t[0],n[0])-i,Math.min(t[1],n[1])-i,Math.min(t[2],n[2])-i],o=[Math.max(t[0],n[0])+i,Math.max(t[1],n[1])+i,Math.max(t[2],n[2])+i];for(const a of e.ropes.values()){const c=e.state.ropes?.[a.key],l=ZS(a,c);o[0]<l[0]||r[0]>l[3]||o[1]<l[1]||r[1]>l[4]||o[2]<l[2]||r[2]>l[5]||_T(e,a,QS(a,c,t,n,i),s)}}function MT(e,t){if(!e.ropes.size)return;const n=e.state.monster,i=vr(n.size);xm(e,[n.x,n.y,n.z+i],[n.x,n.y,n.z+n.size-i],i,t)}function bT(e,t,n){if(!e.ropes.size)return;const i=e.state,s={floor:(o,a)=>fo(e.world.terrain,o,a),solid:(o,a,c)=>xo(e,o,a,c,"")!==null,hull:(o,a,c)=>gm(e,o,a,c)},r=new Set;for(const o of e.ropes.values()){let a=i.ropes?.[o.key];for(let c=0;c<2;c++){const l=o.ends[c];!l||a?.loose.includes(c)||wp(e,l.b,l.x,l.y,l.z)||(a??=uu(e,o),a.loose.push(c),a.cable=1,a.still=0,n.push({type:"rope",what:"free",x:l.x,y:l.y,z:l.z}))}for(let c=0;c<o.hang.length;c++){const l=o.hang[c].pin;a?.freed.includes(c)||!i.grids[l.b]&&!e.goneSet.has(l.b)||wp(e,l.b,l.x,l.y,l.z)||(a??=uu(e,o),a.freed.push(c),a.still=0)}if(a){KS(o,a,t,s);for(let c=0;c<o.hang.length;c++){if(a.dead.includes(c)||jS(o,a,c))continue;a.dead.push(c);const l=o.hang[c];e.slack.has(l.key)||(e.slack.add(l.key),(i.slack??=[]).push(l.key),r.add(l.pin.b))}}}for(const o of r)ST(e,o,n)}function ST(e,t,n){const i=e.state;let s=i.grids[t];if(!s){if(e.goneSet.has(t))return;const r=e.byId.get(t);if(!r||(s=ju(e,t,r),s.total===0))return;i.grids[t]=s,i.score.buildings++,n.push({type:"voxelised",id:t})}vm(e,t,s)}function vm(e,t,n){if(!n.holds||!n.feet||!e.slack.size)return;let i=1/0,s=1/0,r=-1/0,o=-1/0,a=null;for(const[l,h]of Object.entries(n.holds)){if(!e.slack.has(l)||!n.feet[h])continue;n.feet[h]=0;const u=h%n.nx,f=Math.floor(h/n.nx)%n.ny;i=Math.min(i,u),s=Math.min(s,f),r=Math.max(r,u),o=Math.max(o,f),a??=Gu(n,h)}if(!a)return;const c=e.dirty.get(t);c&&(i=Math.min(i,c.gx0),s=Math.min(s,c.gy0),r=Math.max(r,c.gx1),o=Math.max(o,c.gy1)),e.dirty.set(t,{x:a[0],y:a[1],gx0:i,gy0:s,gx1:r,gy1:o})}const Ep=new WeakMap;function wT(e,t){let n=Ep.get(t);return n||Ep.set(t,n={vols:G0(t),base:Hl(e.world.terrain,t)}),n}function Kl(e,t,n){e.state.grids[t],!e.goneSet.has(t)&&(e.state.gone.push(t),e.goneSet.add(t),on(e,t,0,n,!0),n.push({type:"collapsed",id:t}))}function ET(e,t){const{state:n}=e,i=[],s=t.physics!==!1;n.physTick===void 0&&(n.physTick=n.tick),Object.assign(Ve,Y0,n.tune),t.struck?.length&&dT(n,t.struck,i);const r=n.monster;iT(r,t.size),Zr.splitMin=da*Wu(r.size),Zr.sand=_w(r.size,Ve.sand),Zr.rest=yw(r.size);const o=(r.fly??0)>0;r.fly=Math.max(0,Math.min(1,(r.fly??0)+(t.flying?1:-1)*le/$E));const a=r.fly>0,c=o&&!a,l=Math.min(1,Math.max(0,(gl(e.world.terrain,r.x,r.y)-r.z)/(r.size*.5))),h=jl(r.size,Ke(n))*(t.speedScale??1)*(1-.45*l);let u=0,f=0;if(t.target){const w=t.target.x-r.x,T=t.target.y-r.y,b=Math.hypot(w,T);if(b>((r.vx??0)!==0||(r.vy??0)!==0?.01:.25)){const S=Math.min(a?h+(jE-h)*r.fly:h,b/le);u=w/b*S,f=T/b*S}}else{const w=h*sp,T=Math.hypot(t.moveX,t.moveY);let b=0,S=0;if(T>.05){const U=Math.min(1,T)/T;b=t.moveX*U*w,S=t.moveY*U*w}const A=r.vx??0,C=r.vy??0,R=b-A,I=S-C,B=Math.hypot(R,I),O=b*A+S*C>=0&&Math.hypot(b,S)>=Math.hypot(A,C),H=w/(O?VE:WE)*le;B<=H?(u=b,f=S):(u=A+R/B*H,f=C+I/B*H)}if((r.rush??0)>0&&!a){const w=h*sp*(Wo[Ke(n).special??"pulse"].pace??1),T=r.aim??r.heading;u=Math.cos(T)*w,f=Math.sin(T)*w,r.rush=r.rush-1;const b=Wo[Ke(n).special??"pulse"];r.rush===0&&b.land&&cu(e,vr(r.size)*2.2*Ke(n).stomp*(b.landScale??1),vr(r.size),i),r.rush===0&&b.slash&&_m(e,T,JE*r.size,r.z+r.size*.4,i),b.air&&r.rush%t2===0&&Mm(e,r.x,r.y,vr(r.size)*e2,i)}r.vx=u,r.vy=f;const p=u!==0||f!==0,g=n.distance;e.bodyV[0]=u,e.bodyV[1]=f;const x=(r.rush??0)>0||(r.faceT??0)>0;if((r.faceT??0)>0&&r.faceT--,p||x){const w=!t.target&&Math.hypot(t.moveX,t.moveY)>.05;let b=(x&&r.aim!==void 0?r.aim:w?Math.atan2(t.moveY,t.moveX):Math.atan2(f,u))-r.heading;for(;b>Math.PI;)b-=2*Math.PI;for(;b<-Math.PI;)b+=2*Math.PI;const S=S2*le*(x?2:1);r.heading+=Math.max(-S,Math.min(S,b))}p&&(r.x+=u*le,r.y+=f*le,n.distance+=Math.hypot(u,f)*le),hT(e,r),r.z=fo(e.world.terrain,r.x,r.y),a&&(r.z=Math.max(r.z,gl(e.world.terrain,r.x,r.y))+r.fly*r.fly*(3-2*r.fly)*YE*r.size);const m=vr(r.size),d=(r.rush??0)>0&&!!Wo[Ke(n).special??"pulse"].air;(p||c)&&!a&&!d&&(QT(e,m,i),s&&JT(e,m,i),ZT(e,g)),a||MT(e,i),r.stompCooldown>0&&r.stompCooldown--;const _=r.power??={ranged:xl(),stomp:xl()},y=Ke(n),v=y.id===Wl.id?0:Ve.tire;c||t.stomp&&r.stompCooldown===0&&!a&&Hd(_.stomp)?(r.stompCooldown=w2,cu(e,m*2.2*y.stomp,m,i),c||Gd(_.stomp,sw(y,v))):kd(_.stomp,Bd.stomp,!!t.stomp&&!a),(r.specialCool??0)>0&&r.specialCool--,t.special&&!a&&!(r.specialCool??0)&&pT(e,m,t.aim??r.heading,i),n.shots?.length&&mT(e,i);const M=!!t.breath&&!a&&Hd(_.ranged),E=M?AT(e,i):0;if(E>0&&v>0?Gd(_.ranged,rw(y,E,v)):kd(_.ranged,Bd.ranged,M),!M&&(r.aimYaw||r.aimPitch)&&bm(r,0,0),s){const w=le*Math.max(1,Math.min(T2,t.physDt??1));eu(w);const T=Math.sqrt(Math.max(1,n.monster.size/C2));e.shatterCredit=Math.min(um*T,e.shatterCredit+I2*T*(w/le)),n.physTime=(n.physTime??(n.physTick??0)*le)+w,Sp(e,i),KT(e,i,w),Sp(e,i),xT(e,i),bT(e,Math.min(w,Vu*le),i),RE(n.rubble,e.rubble,n.physTick),e.stats.rubble=n.physTick%60?e.stats.rubble:PE(n.rubble),n.physTick%600===0&&VT(n),n.physTick++}if(n.tick%k2===0){const w=n.trail??=[];w.push(r.x,r.y),w.length>V2*2&&w.splice(0,2)}return e.rubble.dirty.size&&(i.push({type:"rubble",chunks:[...e.rubble.dirty]}),e.rubble.dirty.clear()),n.tick++,i}function TT(e,t,n="atomic",i=cm.atomic){const s=e.state.monster,r=s.size,o=Ke(e.state).breath,a=r*j2*i.range*Math.sqrt(o),c=Ku(e,t);Zu(e,a);const l=s.aimYaw??0,h=s.aimPitch??0,u=s.heading+l*.5,f=s.x+Math.cos(u)*r*i.from[0],p=s.y+Math.sin(u)*r*i.from[0],g=s.z+r*i.from[1],x=Z2*i.sweep,m=i.spread,d=e.state.tick,_=s.heading+l+x*Math.sin(d*.11)+re(e.state,-.02,.02),y=Math.cos(_),v=Math.sin(_),M=Math.tan(Math.atan(qo)+h)+x*.8*Math.sin(d*.07+1.3)+re(e.state,-.02,.02),E=1/Math.hypot(1,M),w=y*E,T=v*E,b=M*E,S=Math.max(1.2,r*K2*i.radius*o),A=e.state.tick%i.every===0;let C=!1,R=f,I=p,B=g,O="",H=i.pierce;const U=Math.min(r*wl,Yu);let N=r*.4;for(let D=r*.4;D<a;D+=U){if(R=f+w*D,I=p+T*D,B=g+b*D,B<Yl(e,R,I)){C=!0;break}const k=c.solidAt(R,I,B,O),$=S+D*m;if(k){if(A&&re(e.state,0,1)<(S/$)**2){const J=Math.max($,(e.state.grids[k]?.cell??2)*.9);fn(e,k,R,I,B,J,B+J,!0,t,"breath")}if(H>0){H--,O=k;continue}C=!0;break}if(D<N)continue;N+=r*wl;let q=null;for(const J of e.state.chunks)if(J.n>2&&uE(J,R,I,B)){q=J;break}if(q){const J=A?em(q,R,I,B,Math.max(S,q.cell*.9)):{crumbs:[],cells:[]};J.cells.length&&(e.stats.lost.breath+=J.cells.length,q.asleep&&(Ar(q,0,0,0,0),t.push({type:"chunkWake",id:q.id}),e.pile.dirty=!0),e.shredded.add(q),t.push({type:"crumbs",pieces:J.crumbs}),Tr(e,J.crumbs,q.cell),q.scored||on(e,q.bid,J.cells.length,t)),C=!0;break}}A&&xm(e,[f,p,g],[R,I,B],S,t),t.push({type:"breath",x:f,y:p,z:g,ex:R,ey:I,ez:B,hit:C,spread:m,kind:n,r:S})}function AT(e,t){const n=Ke(e.state).ranged??"atomic",i=cm[n];return i.engine==="beam"?(TT(e,t,n,i),1):(i.engine==="volley"?CT(e,n,i,t):PT(e,n,i,t))?i.every:0}function ym(e,t){const n=e.heading+(e.aimYaw??0)*.5,i=e.size;return[e.x+Math.cos(n)*i*t[0],e.y+Math.sin(n)*i*t[0],e.z+i*t[1]]}function RT(e,t,n,i,s){const r=e.state.monster,o=r.heading+(r.aimYaw??0),a=Math.tan(Math.atan(qo)+(r.aimPitch??0)),c=1/Math.hypot(1,a),l=Math.cos(o)*c,h=Math.sin(o)*c,u=a*c,f=Math.min(r.size*wl,Yu*2);for(let x=r.size*.4;x<s;x+=f){const m=t+l*x,d=n+h*x,_=i+u*x,y=Qe(e.world.terrain,m,d);if(_<y||xo(e,m,d,_,""))return[m,d,Math.max(_,y)]}const p=t+Math.cos(o)*s,g=n+Math.sin(o)*s;return[p,g,Qe(e.world.terrain,p,g)]}function CT(e,t,n,i){const s=e.state,r=s.monster,o=r.size,a=o*n.range*Math.sqrt(Ke(s).breath);if(Zu(e,a),s.tick%n.every!==0||(s.shots?.length??0)>=n2)return!1;const[c,l,h]=ym(r,n.from),[u,f,p]=RT(e,c,l,h,a),g=n.speed*Math.sqrt(Math.max(1,o/20)),x=9.8*Math.sqrt(Math.max(1,o/20)),m=Math.atan2(f-l,u-c),d=-Math.sin(r.heading),_=Math.cos(r.heading);for(let y=0;y<n.count;y++){const v=(n.count>1?(y/(n.count-1)-.5)*n.spread:0)+re(s,-.03,.03),M=(n.count>1?y%2?1:-1:0)*o*.14,E=c+d*M,w=l+_*M,T=m+v,b=Math.hypot(u-E,f-w);let S,A,C;if(n.lob){const R=Math.max(.8,2*Math.sqrt(2*(n.arc??i2)*b/x));S=Math.cos(T)*b/R,A=Math.sin(T)*b/R,C=(p-h)/R+.5*x*R}else if(n.homing>0)S=Math.cos(T+v)*g*.8,A=Math.sin(T+v)*g*.8,C=g*.6;else{const R=Math.hypot(b,p-h)||1;S=Math.cos(T)*g*b/R,A=Math.sin(T)*g*b/R,C=g*(p-h)/R}(s.shots??=[]).push({x:E,y:w,z:h,vx:S,vy:A,left:a*(n.bounce?3:1.6),r:Math.max(2,n.bite*o),k:n.k,pierce:n.pierce,last:"",vz:C,g:n.lob?x:0,tx:u,ty:f,tz:p,turn:n.homing,b:n.bounce??0})}return i.push({type:"launch",kind:t,x:c,y:l,z:h,n:n.count}),!0}function PT(e,t,n,i){const s=e.state,r=s.monster,o=r.size,a=o*n.reach*Math.sqrt(Ke(s).breath);if(Zu(e,a),s.tick%n.every!==0)return!1;const c=r.heading+(r.aimYaw??0),[l,h,u]=ym(r,n.from);for(let f=1;f<=4;f++){const p=f/4,g=Math.max(2,n.bite*o*(.7+.6*p));for(const x of[-.7,0,.7]){const m=c+x*n.half,d=l+Math.cos(m)*a*p,_=h+Math.sin(m)*a*p,y=Math.max(Qe(e.world.terrain,d,_)+2,u-o*.35*p);for(const v of Ci(e,d,_,g))fn(e,v,d,_,y,g,y+g,!0,i,"kaiju"),Ai(e,v,ri)}}return IT(e,c,a,n.half,n.push,i),i.push({type:"cone",kind:t,x:l,y:h,z:u,aim:c,reach:a,half:n.half}),!0}function IT(e,t,n,i,s,r){const o=e.state,a=o.monster,c=Math.cos(t),l=Math.sin(t),h=s*Math.sqrt(Math.max(1,a.size/20));let u=0;for(const f of o.chunks){if(!f.asleep||u>=ql)continue;const p=f.x-a.x,g=f.y-a.y,x=Math.hypot(p,g);x>n||x<1||(p*c+g*l)/x<Math.cos(i)||(Ar(f,0,0,0,0),r.push({type:"chunkWake",id:f.id}),Ri(e,f,r),f.vx=p/x*h,f.vy=g/x*h,f.vz=h*.35,f.wx=re(o,-.5,.5),f.wy=re(o,-.5,.5),f.ztop=f.z+f.cell*.5+(f.vx*f.vx+f.vy*f.vy+f.vz*f.vz)/(2*Fn),u++)}u&&(e.pile.dirty=!0)}function _m(e,t,n,i,s){const r=e.state.monster,o=Math.max(3,n*.22);for(let a=0;a<ap;a++){const c=t+(a/(ap-1)-.5)*2*KE,l=r.x+Math.cos(c)*n*.75,h=r.y+Math.sin(c)*n*.75;for(const u of Ci(e,l,h,o))Ai(e,u,ri),fn(e,u,l,h,i,o,i+o,!0,s,"kaiju"),Ai(e,u,ri)}s.push({type:"stomp",x:r.x+Math.cos(t)*n*.6,y:r.y+Math.sin(t)*n*.6,r:n*.6})}function LT(e,t,n){const i=e.state,s=i.monster,r=(s.paws??0)%2===0?-1:1;s.paws=(s.paws??0)+1;const o=r2*s.size,a=s.z+s2*s.size,c=Math.max(3,o2*s.size),l=hm*jl(s.size,Ke(i)),h=(g,x)=>{const m=l*Math.min(1,Math.sqrt(au/Math.max(1,g.n)))*re(i,.8,1.2),d=r*Math.sin(x),_=-r*Math.cos(x);g.vx=(d+.4*Math.cos(x))*m,g.vy=(_+.4*Math.sin(x))*m,g.vz=.5*m*re(i,.7,1.1),g.wx=re(i,-1.5,1.5),g.wy=re(i,-1.5,1.5)};for(let g=0;g<cp;g++){const x=t-r*(g/(cp-1)-.5)*2*hp,m=s.x+Math.cos(x)*o,d=s.y+Math.sin(x)*o,_=r*Math.sin(x),y=-r*Math.cos(x);for(const v of Ci(e,m,d,c)){Ai(e,v,ri,_,y);const M=i.chunks,E=M.length;if(fn(e,v,m,d,a,c,a+c,!0,n,"kaiju"),Ai(e,v,ri,_,y),i.chunks===M)for(let w=E;w<M.length;w++)h(M[w],x)}}const u=Math.cos(t),f=Math.sin(t);let p=0;for(const g of i.chunks){if(!g.asleep||p>=ql)continue;const x=g.x-s.x,m=g.y-s.y,d=Math.hypot(x,m);d>o+c||d<o*.3||g.z>a+c||(x*u+m*f)/d<Math.cos(hp+.2)||(Ar(g,0,0,0,0),n.push({type:"chunkWake",id:g.id}),Ri(e,g,n),h(g,Math.atan2(m,x)),g.ztop=g.z+g.cell*.5+(g.vx*g.vx+g.vy*g.vy+g.vz*g.vz)/(2*Fn),p++)}return p&&(e.pile.dirty=!0),r}function Mm(e,t,n,i,s){const r=Qe(e.world.terrain,t,n);s.push({type:"stomp",x:t,y:n,r:i});for(const o of Ci(e,t,n,i))Ai(e,o,ia),fn(e,o,t,n,r,i,r+i,!0,s,"kaiju"),Ai(e,o,ia);$u(e.state.rubble,e.rubble,t,n,i*.5,.2,.7),s.push({type:"puff",x:t,y:n,z:r,amount:.6,r:i})}function Zu(e,t){const n=e.state.monster,i=n.size,s=n.x+Math.cos(n.heading)*i*.36,r=n.y+Math.sin(n.heading)*i*.36,o=n.z+i*.78,a=1/Math.hypot(1,qo),c=Math.cos(n.heading)*a,l=Math.sin(n.heading)*a,h=qo*a;let u=!1;for(let g=i*.4;g<t&&!u;g+=Math.min(i*wl,Yu*2)){const x=s+c*g,m=r+l*g,d=o+h*g;if(d<Yl(e,x,m))break;const _=e.hash.get(Rr(Math.floor(x/Fe),Math.floor(m/Fe)));if(_)for(const y of _){if(e.goneSet.has(y))continue;const v=e.bounds.get(y);if(v[0]>x||v[2]<x||v[1]>m||v[3]<m)continue;const M=e.byId.get(y);if(d<Qe(e.world.terrain,x,m)+ss(M)&&ua(x,m,M.r)){u=!0;break}}}let f=0,p=0;if(!u){let g=-1;for(const x of Ci(e,n.x,n.y,t)){if(e.goneSet.has(x))continue;const m=e.bounds.get(x),d=e.byId.get(x),_=(m[0]+m[2])/2,y=(m[1]+m[3])/2,v=Math.hypot(_-s,y-r);if(v>t||v<i*.5||v<=g)continue;let M=Math.atan2(y-r,_-s)-n.heading;for(;M>Math.PI;)M-=2*Math.PI;for(;M<-Math.PI;)M+=2*Math.PI;if(Math.abs(M)>J2)continue;const E=Qe(e.world.terrain,_,y)+ss(d)/2;g=v,f=M,p=Math.max(-gp,Math.min(gp,Math.atan2(E-o,v)-Math.atan(qo)))}}bm(n,f,p)}function bm(e,t,n){const i=Q2*le,s=e.aimYaw??0,r=e.aimPitch??0;e.aimYaw=s+Math.max(-i,Math.min(i,t-s)),e.aimPitch=r+Math.max(-i,Math.min(i,n-r))}function El(e,t,n,i=!1){const s=pa(t);let r=1/0,o=1/0;for(let c=0;c<s.length;c+=3){const[l,h,u]=Ti(t,s[c],s[c+1],s[c+2]);if(u<o&&(o=u),xo(e,l,h,u-t.cell,t.onto?"":t.bid)){r=Math.min(r,0);continue}r=Math.min(r,u-t.cell*.5-Yl(e,l,h))}if(r>t.cell||!i&&(Math.hypot(t.vx,t.vy,t.vz)>N2||Math.hypot(t.wx,t.wy,t.wz)>.5)||t.z-o>.5*Math.min(t.nx,t.ny,t.nz)*t.cell+t.cell)return!1;const a=Ku(e,n);for(let c=0;c<s.length;c+=3){const[l,h,u]=Ti(t,s[c],s[c+1],s[c+2]);if(a.body(l,h,u))return!1}return r!==1/0&&r>0&&(t.z-=r),t.asleep=!0,t.hinge=null,t.vx=t.vy=t.vz=0,t.wx=t.wy=t.wz=0,t.scored||(t.scored=!0,on(e,t.bid,kl(t).cells,n)),n.push({type:"chunkLanded",id:t.id,x:t.x,y:t.y,z:t.z}),dm(e,t),!0}function DT(e,t){if(!e.shredded.size)return;const n=e.state,i=new Set,s=[];for(const r of e.shredded){if(r.n<po){t.push({type:"chunkGone",id:r.id}),i.add(r);continue}r.hinge&&r.n<.5*r.n0&&(r.hinge=null,r.hits=0);const o=fE(n,r);if(o.length){t.push({type:"chunkGone",id:r.id}),i.add(r);for(const c of o)s.push(c),t.push({type:"chunkBorn",id:c.id,bid:r.bid});e.stats.splits++;continue}const a=[];for(let c=0;c<r.mat.length;c++)r.mat[c]===Wt&&a.push(c);t.push({type:"chunkCells",id:r.id,cells:a})}e.shredded.clear(),i.size&&(n.chunks=n.chunks.filter(r=>!i.has(r))),e.stats.born.fracture+=s.length;for(const r of s)n.chunks.push(r)}function UT(e,t,n,i,s){t.grindCool=$2;const r=hE(e.state,t,n,t.cell*Y2*(go(e,t.x,t.y)?1:Xl),4);if(!(!r.pieces.length&&!r.cells)){for(const o of r.pieces)s.push(o),i.push({type:"chunkBorn",id:o.id,bid:t.bid});e.stats.born.shed+=r.pieces.length,r.cells&&(e.stats.lost.shed+=r.cells,i.push({type:"crumbs",pieces:r.crumbs}),Tr(e,r.crumbs,t.cell),t.scored||on(e,t.bid,r.cells,i)),i.push({type:"puff",x:n[0],y:n[1],z:n[2],amount:.4}),e.shredded.add(t)}}function ol(e,t,n,i=!1){const s=[],r=[],o=Math.max(1,Math.floor(t.n/24));for(let a=0,c=0;a<t.mat.length;a++){if(t.mat[a]===Wt)continue;const l=c++%o===0;if(!l&&!i)continue;const[h,u,f]=Ti(t,a%t.nx,Math.floor(a/t.nx)%t.ny,Math.floor(a/(t.nx*t.ny)));l&&s.push(h,u,f,t.mat[a]),i&&r.push(h,u,f,t.mat[a])}t.scored||(t.scored=!0,on(e,t.bid,kl(t).cells,n)),n.push({type:"chunkGone",id:t.id,melt:!0},{type:"crumbs",pieces:s}),t.asleep?(e.pile.dirty=!0,Ri(e,t,n),i&&Tr(e,r,t.cell)):Tr(e,s,t.cell)}function Sm(e,t){return`${Math.floor(e/wd)},${Math.floor(t/wd)}`}function wm(e,t,n){const i=e.dust?.[Sm(t,n)];return i?i[0]*.5**(((e.physTick??e.tick)-i[1])/D0):0}function Ju(e,t,n,i){e.dust||(e.dust={}),e.dust[Sm(t,n)]=[wm(e,t,n)+i,e.physTick??e.tick]}const zT=40,NT=60,FT=12,OT=48,BT=6,HT=3;function GT(e,t){const n=e.state;if((n.physTick??n.tick)%HT)return;let i=null;for(const s of n.chunks)if(!(s.asleep||s.hinge||s.n>OT||s.age<NT||wm(n,s.x,s.y)<zT)&&kT(e,s)){if(s.n<=FT)e.stats.lost.dust+=s.n,ol(e,s,t),(i??=new Set).add(s);else if(Math.hypot(s.vx,s.vy,s.vz)<BT&&El(e,s,t,!0))e.stats.dustParks++;else continue;t.push({type:"puff",x:s.x,y:s.y,z:s.z,amount:Math.min(1,.2+s.n/80),r:s.radius})}i&&(n.chunks=n.chunks.filter(s=>!i.has(s)))}function kT(e,t){const n=pa(t);for(let i=0;i<n.length;i+=3){const[s,r,o]=Ti(t,n[i],n[i+1],n[i+2]);if(o-t.cell*.5-Yl(e,s,r)<=t.cell)return!0}return!1}function VT(e){const t=e.physTick??e.tick;for(const[n,i]of Object.entries(e.dust??{}))i[0]*.5**((t-i[1])/D0)<.5&&delete e.dust[n]}function Tr(e,t,n){const i=t.length/4;if(!i)return;const s=new Map;for(let o=0;o<i;o++){const a=t[o*4],c=t[o*4+1],l=t[o*4+2],h=Rr(Math.floor(a/mp),Math.floor(c/mp))*128+(Math.floor(l/F2)&127),u=s.get(h);u?(u.x+=a,u.y+=c,u.z+=l,u.c++):s.set(h,{x:a,y:c,z:l,c:1,mat:t[o*4+3]})}const r=n*n*n*_l;for(const o of s.values())Ju(e.state,o.x/o.c,o.y/o.c,o.c);for(const o of s.values())AE(e.state.rubble,e.rubble,e.state.physTick??e.state.tick,o.x/o.c,o.y/o.c,o.z/o.c,o.c*r,o.mat)}const WT=e=>e.gen<ea&&e.n>=Zr.splitMin&&Math.max(e.nx,e.ny,e.nz)*e.cell>Zr.rest,qT=4,XT=10;function $T(e,t,n){const i=[];if(Qu(e,t,t.x,t.y,t.z,XT,n,i,void 0,Math.max(2,Math.round(qT*Ve.pieces))),!i.includes(t)){e.stats.splits++,n.push({type:"puff",x:t.x,y:t.y,z:t.z-t.radius*.4,amount:Math.min(.6,.15+t.n/800),r:t.radius*.6}),t.asleep=!1,e.pile.dirty=!0,Ri(e,t,n),e.state.chunks=e.state.chunks.filter(s=>s!==t);for(const s of i)e.state.chunks.push(s)}}const Tp=e=>e.n<=z2||e.n*e.cell*e.cell*e.cell<=Zr.sand;function YT(e,t,n){let i=0;for(let s=0;s<t.mat.length&&!i;s++)i=t.mat[s];t.scored||(t.scored=!0,on(e,t.bid,kl(t).cells,n)),bl(e.state.rubble,e.rubble,t.x,t.y,t.n*t.cell*t.cell*t.cell*_l,i),Ju(e.state,t.x,t.y,t.n),t.asleep=!1,e.pile.dirty=!0,n.push({type:"chunkGone",id:t.id,melt:!0})}function Ri(e,t,n,i=0){if(!(i>6||t.n<=2))for(const s of $l(e,t.x,t.y,t.radius,!0).slice())!s.asleep||s===t||s.z<=t.z+.5||Math.hypot(s.x-t.x,s.y-t.y)>(s.radius+t.radius)*.6||(Ar(s,0,0,0,0),n.push({type:"chunkWake",id:s.id}),e.pile.dirty=!0,Ri(e,s,n,i+1))}function Qu(e,t,n,i,s,r,o,a,c,l=0){const h=e.state,u=cE(h,t,n,i,s,r,c,(go(e,n,i)?e.crowd:e.crowd*q2)*Math.sqrt(Wu(h.monster.size)),l);if(!u.pieces.length&&!u.cells){t.gen=ea,El(e,t,o),a.push(t);return}if(l){let f=0;for(const p of u.pieces)f=Math.max(f,p.n);if(u.pieces.length<2||f*10>t.n*9){t.gen=ea,a.push(t);return}}o.push({type:"chunkGone",id:t.id}),e.stats.born[c?"conflict":"split"]+=u.pieces.length;for(const f of u.pieces)a.push(f),o.push({type:"chunkBorn",id:f.id,bid:t.bid});u.cells&&(e.stats.lost[c?"conflict":"split"]+=u.cells,o.push({type:"crumbs",pieces:u.crumbs}),t.scored||on(e,t.bid,u.cells,o),Tr(e,u.crumbs,t.cell))}function jT(e,t,n,i,s,r,o){if(t.impact<4)return;const a=t.onto?"":t.bid,c=r.solidAt(n,i,s-t.cell,a)??r.solidAt(n,i,s,a);c&&fn(e,c,n,i,s,t.cell*2,s+t.cell*2,!0,o,"piece",t.n,t.impact),o.push({type:"puff",x:n,y:i,z:s,amount:Math.min(1,t.n*.01)})}function KT(e,t,n=le){const i=e.state,s=[];for(const p of i.chunks)p.asleep||s.push(p);e.crowd=Math.max(1,s.length/rl);const r=new Set,o=[];if(s.length){const{woke:p,grinds:g}=dE(s,T=>$l(e,T.x,T.y,T.radius,!0));for(const T of p)t.push({type:"chunkWake",id:T.id}),e.pile.dirty=!0,Ri(e,T,t);for(const T of g){for(const b of[T.a,T.b]){if(b.grindCool>0)continue;const S=b===T.a?T.b:T.a,A=Math.min(1,2*S.mass/(b.mass+S.mass));if(A<.15)continue;b.grindCool=X2;const C=b.cell*(.45+Math.min(1.2,T.speed/12)*(.5+b.brittle))*A,R=em(b,T.x,T.y,T.z,C);R.cells.length&&(e.stats.lost.grind+=R.cells.length,e.shredded.add(b),t.push({type:"crumbs",pieces:R.crumbs}),Tr(e,R.crumbs,b.cell),b.scored||on(e,b.bid,R.cells.length,t))}t.push({type:"puff",x:T.x,y:T.y,z:T.z,amount:.3})}const x=Ku(e,t),m=fT(e),d=[],_=i.monster,y=U0(_.size,Ve.sphere);let v=0,M=0,E=0,w=0;for(const T of s){if(T.asleep)continue;let b=G2(T,n);b<1?(E++,w+=b):(b=H2(T,_.x,_.y,y,n),b>1&&(v++,M+=b)),b!==1&&eu(n*b,n);const S=lE(T,m,x,t);if(b!==1&&eu(n),S.r==="flying"){S.struck&&UT(e,T,S.struck,t,o);continue}if(S.r==="crumble"){S.inside?(e.stats.lost.conflict+=T.n,ol(e,T,t),r.add(T)):El(e,T,t)||(T.age=nu-60);continue}if(jT(e,T,S.x,S.y,S.z,x,t),S.r==="split"){e.stats.splits++,d.length=0,Qu(e,T,S.x,S.y,S.z,Math.max(T.impact,S.inside?10:0),t,d,S.inside);for(const A of d)A!==T&&o.push(A);d.includes(T)||r.add(T);continue}T.asleep=!0,T.scored||(T.scored=!0,on(e,T.bid,kl(T).cells,t)),dm(e,T)}e.stats.dry=v,e.stats.dryRate=v?M/v:1,e.stats.capped=E,e.stats.capRate=E?w/E:1}else e.stats.dry=0,e.stats.capped=0;r.size&&(i.chunks=i.chunks.filter(p=>!r.has(p)));for(const p of o)i.chunks.push(p);DT(e,t),GT(e,t);let a=0,c=0,l=0,h=null;for(const p of i.chunks)p.asleep?(c+=p.n,Tp(p)?l++:!h&&WT(p)&&(h=p)):a++;if(l){const p=[],g=[];for(const x of i.chunks)x.asleep&&Tp(x)?(c-=x.n,e.stats.lost.small+=x.n,g.push(x)):p.push(x);i.chunks=p;for(const x of g)YT(e,x,t),Ri(e,x,t)}if(h&&a<qc&&(c-=h.n,$T(e,h,t),h.asleep&&(c+=h.n)),a>rl){const p=m=>Math.hypot(m.vx,m.vy,m.vz),g=i.chunks.filter(m=>!m.asleep&&!m.hinge).sort((m,d)=>p(m)-p(d)||m.n-d.n);let x=a-rl;for(const m of g){if(x<=0)break;Math.hypot(m.wx,m.wy,m.wz)>.5||El(e,m,t)&&(c+=m.n,x--)}if(x>qc){const m=new Set;for(const d of g){if(x<=qc)break;d.asleep||d.gen>0||d.age>2||d.n>=20||(e.stats.lost.budget+=d.n,ol(e,d,t),m.add(d),x--)}m.size&&(i.chunks=i.chunks.filter(d=>!m.has(d)))}}const u=e.restCells??L2;if(c>u){const p=new Set;for(const g of[!0,!1])for(const x of i.chunks)!x.asleep||p.has(x)||c<=u*.9||g&&go(e,x.x,x.y)||(c-=x.n,e.stats.lost.budget+=x.n,e.stats.melted+=x.n,ol(e,x,t,!0),p.add(x));p.size&&(i.chunks=i.chunks.filter(g=>!p.has(g)))}const f=i.physTick??i.tick;e.pile.dirty&&f%D2===0?(gE(e.pile,i.chunks),_p(e),e.stats.pileRebuilds++):f%600===0&&_p(e)}function ZT(e,t){const n=e.state,i=n.monster,s=Math.max(4,.45*i.size)/2,r=Math.floor(n.distance/s);if(r===Math.floor(t/s))return;const o=r%2?1:-1,a=Math.cos(i.heading),c=Math.sin(i.heading),l=i.x+a*.1*i.size-c*o*.115*i.size,h=i.y+c*.1*i.size+a*o*.115*i.size;$u(n.rubble,e.rubble,l,h,.1*i.size,.3,.6)}function JT(e,t,n){const i=e.state.monster;if((e.state.physTick??e.state.tick)%3)return;const s=Math.cos(i.heading),r=Math.sin(i.heading),o=i.z+i.size;let a=0;for(const c of $l(e,i.x,i.y,t*1.3+10,!1).slice()){if(a>=U2)break;if(!c.asleep)continue;const l=c.x-i.x,h=c.y-i.y,u=Math.hypot(l,h);if(u>t+c.radius*.8||c.z-c.radius>o||l*s+h*r<-.2*u)continue;a++;const f=u>.001?l/u:s,p=u>.001?h/u:r,g=Math.max(0,e.bodyV[0]*f+e.bodyV[1]*p)+1.5;Ar(c,f*g,p*g,0,re(e.state,-.5,.5)),n.push({type:"chunkWake",id:c.id}),e.pile.dirty=!0,Ri(e,c,n)}}function Em(e,t,n){const i=e.state,s=i.monster,r=[];for(const l of i.chunks){if(!l.asleep)continue;const h=Math.hypot(l.x-s.x,l.y-s.y);h<=t+l.radius*.5&&r.push({k:l,d:h})}if(!r.length)return;r.sort((l,h)=>l.d-h.d||l.k.id-h.k.id);const o=new Set(r.slice(0,ql).map(l=>l.k)),a=[];let c=!1;for(const l of i.chunks){if(!o.has(l)){a.push(l);continue}if(c=!0,Ar(l,0,0,0,0),n.push({type:"chunkWake",id:l.id}),Ri(e,l,n),l.gen<ea&&l.n>=2*po){const h=l.x-s.x,u=l.y-s.y,f=Math.hypot(h,u)||1;Qu(e,l,l.x-h/f*l.radius*.5,l.y-u/f*l.radius*.5,l.z,12,n,a)}else{const h=l.x-s.x,u=l.y-s.y,f=Math.hypot(h,u)||1,p=(3+re(i,0,3))*Math.sqrt(Math.max(1,s.size/20));l.vz=p*re(i,.4,.8),l.vx=h/f*p,l.vy=u/f*p,l.ztop=l.z+l.cell*.5+(l.vx*l.vx+l.vy*l.vy+l.vz*l.vz)/(2*Fn),l.wx=re(i,-1,1),l.wy=re(i,-1,1),a.push(l)}}c&&(i.chunks=a,e.pile.dirty=!0)}function QT(e,t,n){const i=e.state.monster,s=i.z,r=i.z+i.size*.9;for(const o of Ci(e,i.x,i.y,t)){if(e.goneSet.has(o))continue;const a=e.byId.get(o),c=ss(a),l=(i.rush??0)>0&&!!Wo[Ke(e.state).special??"pulse"].trample;if(c<=i.size*(l?f2:pp)){if(fn(e,o,i.x,i.y,i.z,t,r,!1,n,"kaiju"),!e.goneSet.has(o)&&Tl(i.x,i.y,a.r)<t){const N=Math.max(0,1-XE*le*(c/(i.size*pp)));i.vx=(i.vx??0)*N,i.vy=(i.vy??0)*N}continue}let h=e.state.grids[o];if(!h){if(Tl(i.x,i.y,a.r)>t||(h=ju(e,o,a),h.total===0))continue;e.state.grids[o]=h,e.state.score.buildings++,e.stats.touched.kaiju++,n.push({type:"voxelised",id:o})}const u=t+h.cell,[f,p]=ku(h,i.x,i.y),g=Math.max(0,Math.floor((f-u-h.ox)/h.cell)),x=Math.min(h.nx-1,Math.floor((f+u-h.ox)/h.cell)),m=Math.max(0,Math.floor((p-u-h.oy)/h.cell)),d=Math.min(h.ny-1,Math.floor((p+u-h.oy)/h.cell)),_=Math.max(0,Math.floor((s-h.oz)/h.cell)),y=Math.min(h.nz-1,Math.floor((r-h.oz)/h.cell));let v=1/0,M=0,E=0,w=0;for(let N=_;N<=y;N++)for(let D=m;D<=d;D++)for(let k=g;k<=x;k++){if(h.mat[k+h.nx*(D+h.ny*N)]===Wt)continue;const $=h.ox+(k+.5)*h.cell,q=h.oy+(D+.5)*h.cell,J=Math.hypot($-f,q-p);J<v&&(v=J,M=k,E=D,w=N)}const T=t+h.cell*.5-v;if(T<=0)continue;const[b,S,A]=W0(h,M,E,w);let C=i.x-b,R=i.y-S;const I=Math.hypot(C,R);I<.001?(C=-Math.cos(i.heading),R=-Math.sin(i.heading)):(C/=I,R/=I),i.x+=C*T*.85,i.y+=R*T*.85;const B=-((i.vx??0)*C+(i.vy??0)*R),O=jl(i.size,Ke(e.state));B>0&&(i.vx=(i.vx??0)+B*C,i.vy=(i.vy??0)+B*R);const H=(i.rush??0)>0&&B>0,U=H||B>qE*O;if(U||e.state.tick-h.lastBite>=E2){h.lastBite=e.state.tick,h.heat=H?ri:U?Math.min(ri,B/O):b2,h.batX=h.batY=0;const N=Math.max(h.cell*1.3,t*.6)*(H?op:U?Math.min(op,1+B/O):1),D=U?b-C*N*.3:b,k=U?S-R*N*.3:S,$=U?Math.max(A,i.z+i.size*.3):A;fn(e,o,D,k,$,N,$+N,!0,n,"kaiju"),U&&n.push({type:"puff",x:D,y:k,z:$,amount:Math.min(1,B/O)})}}}function Tl(e,t,n){if(ua(e,t,n))return 0;let i=1/0;for(let s=0;s+1<n.length;s++){const[r,o]=n[s],[a,c]=n[s+1],l=a-r,h=c-o,u=Math.max(0,Math.min(1,((e-r)*l+(t-o)*h)/(l*l+h*h||1))),f=Math.hypot(e-(r+u*l),t-(o+u*h));f<i&&(i=f)}return i}const cr=300,tA=2600,eA=30,Ap=70,nA=.3,iA={moveX:0,moveY:0,stomp:!1,flying:!0};class rA{constructor(t){this.site=t}sim=null;mx=0;my=0;k=1;origin={lon:0,lat:0,alt:0};patches=new Set;blows=[];here(t){return[Si(Ge(t.lon)-this.mx)*this.k,-(ke(t.lat)-this.my)*this.k,t.alt]}get busy(){const t=this.sim;return!!t&&(t.state.chunks.some(n=>!n.asleep)||(t.state.shots?.length??0)>0||t.dirty.size>0||t.held.size>0||t.state.rubble.active.length>t.state.rubble.head||t.state.rubble.drops.length>0)}left(t){if(!this.sim)return!1;const n=this.here(t);return Math.hypot(n[0],n[1])>tA}drop(){this.sim=null,this.patches.clear()}hit(t){if(!this.sim){this.origin={...t.at},this.mx=Ge(t.at.lon),this.my=ke(t.at.lat),this.k=us(t.at.lat);const g={name:"here",origin:{lon:t.at.lon,lat:t.at.lat},bbox:[0,0,0,0],release:"",attribution:"",buildings:[],roads:[],terrain:null};this.sim=tT(g,1,{x:0,y:0}),this.sim.state.monster.size=eA,this.sim.state.monster.fly=1,this.sim.state.tune={flat:0}}const n=this.sim,[i,s,r]=this.here(t.at),o=n.state.monster,a=Math.hypot(...t.v)||1,c=Math.hypot(t.v[0],t.v[2]),l=Math.floor(i/cr),h=Math.floor(s/cr);for(let g=h-1;g<=h+1;g++)for(let x=l-1;x<=l+1;x++)this.patch(x,g);c>1?(o.x=i-t.v[0]/c*Ap,o.y=s+t.v[2]/c*Ap):(o.x=i+1,o.y=s+1),this.blows.push(t),this.blows.length>40&&this.blows.shift();const u=[t.v[0]/a,t.v[1]/a,t.v[2]/a],f=240,p=3;(n.state.shots??=[]).push({x:i-u[0]*p,y:s+u[2]*p,z:r-u[1]*p,vx:u[0]*f,vy:-u[2]*f,vz:u[1]*f,left:14,r:t.r,k:2,pierce:0,last:"",g:0,tx:0,ty:0,tz:0,turn:0,b:0})}step(t=1){const n=this.sim;if(!n)return[];const i=ET(n,{...iA,physDt:t});for(const s of i)if(s.type==="blast"){const r=c=>{const l=this.here(c.at);return Math.hypot(l[0]-s.x,l[1]-s.y,l[2]-s.z)},o=this.blows.reduce((c,l)=>!c||r(l)<r(c)?l:c,null);if(!o||r(o)>30)continue;this.blows=this.blows.filter(c=>c!==o);const a=new Set(i.flatMap(c=>c.type==="chunkBorn"?[c.id]:[]));for(const c of n.state.chunks)if(a.has(c.id)&&Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z)<s.r*2.5){const l=nA*Math.min(1,Math.sqrt(12/c.n))*(.6+.8*(c.id*.618034%1));c.vx+=o.v[0]*l,c.vy-=o.v[2]*l,c.vz+=Math.max(0,o.v[1])*l+4*(c.id*.7548777%1),c.ztop=Math.max(c.ztop,c.z+c.vz*c.vz/19.6+c.cell/2)}}return i}solid(t){const n=this.sim;if(!n)return null;const[i,s,r]=this.here(t);for(const o in n.state.grids){const a=n.state.grids[o],c=n.bounds.get(o);if(i<c[0]-a.cell||i>c[2]+a.cell||s<c[1]-a.cell||s>c[3]+a.cell||r<a.oz)continue;const l=Math.cos(a.yaw??0),h=Math.sin(a.yaw??0),u=Math.floor((i*l+s*h-a.ox)/a.cell),f=Math.floor((-i*h+s*l-a.oy)/a.cell),p=Math.floor((r-a.oz)/a.cell);if(u>=0&&f>=0&&u<a.nx&&f<a.ny&&p<a.nz&&a.mat[u+a.nx*(f+a.ny*p)])return o}return null}*tops(){const t=this.sim;if(t){for(const n in t.state.grids){const i=t.state.grids[n],s=i.nx*i.ny;let r=i.nz-1,o=0;const a=Math.max(1,i.total/Math.max(1,i.nz)*.25);for(;r>=0;r--){o=0;for(let c=0;c<s;c++)i.mat[r*s+c]&&o++;if(o>=a)break}yield[n,i.oz+(r+1)*i.cell]}for(const n of t.state.gone)if(!t.state.grids[n]){const i=t.byId.get(n);i&&(yield[n,this.site.ground(this.mx+i.r[0][0]/this.k,this.my-i.r[0][1]/this.k)])}}}patch(t,n){const i=`${t}_${n}`,s=this.sim;if(this.patches.has(i))return;this.patches.add(i);const r=t*cr,o=n*cr,a=r+cr,c=o+cr,l=_=>this.mx+_/this.k,h=_=>this.my-_/this.k,u=31,f=cr/(u-1),p=[];for(let _=0;_<u;_++)for(let y=0;y<u;y++)p.push(this.site.ground(l(r+y*f),h(o+_*f)));const g=Math.min(...p),x=Math.floor(g),m={file:i,cell:f,nx:u,ny:u,x0:r,y0:o,min:g,max:Math.max(...p),water:-9999,source:"",h:Int16Array.from(p,_=>Math.round((_-x)*10)),base:x,lv:{cell:cr,nx:0,ny:0,ox:0,oy:0,l:[]}},d=[];for(const _ of this.site.blocks(l(r),h(c),l(a),h(o))){const y=w=>{const T=w.map(([b,S])=>[Si(b-this.mx)*this.k,-(S-this.my)*this.k]);return T.push([...T[0]]),T},v=Math.min(_.ground,..._.parts.flatMap(w=>w.ring.map(([T,b])=>this.site.ground(T,b)))),M=_.parts.map(w=>({r:y(w.ring),m:w.foot<=_.ground+.5?0:w.foot-v,h:Math.max(2,w.top-v)})),E=M.reduce((w,T)=>Rp(T.r)>Rp(w.r)?T:w);d.push({id:_.id,h:Math.max(...M.map(w=>w.h)),m:Math.min(...M.map(w=>w.m)),c:null,s:"flat",n:null,r:M.length>1?sA(M.map(w=>w.r)):E.r,...M.length>1?{p:M.map(w=>({...w,s:"flat"}))}:{}})}aT(s,i,{origin:s.world.origin,bbox:[r,o,a,c],buildings:d,roads:[],terrain:m})}}const Rp=e=>{const t=e.map(i=>i[0]),n=e.map(i=>i[1]);return Math.hypot(Math.max(...t)-Math.min(...t),Math.max(...n)-Math.min(...n))};function sA(e){const t=e.flat(),n=Math.min(...t.map(o=>o[0])),i=Math.max(...t.map(o=>o[0])),s=Math.min(...t.map(o=>o[1])),r=Math.max(...t.map(o=>o[1]));return[[n,s],[i,s],[i,r],[n,r],[n,s]]}const oA=900,aA=500,lA=Ee+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,cA=Ee+oi+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.7) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n) * (0.85 + 0.5 * vQ.y * 0.4 + 0.45); o = film(air(c, vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,hA=Ee+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,uA=Ee+oi+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class Cp{constructor(t,n,i){this.most=t,this.g=new h0,this.g.index=n.index;for(const s of["position","normal"])n.getAttribute(s)&&this.g.setAttribute(s,n.getAttribute(s));this.a=new Hh(new Float32Array(t*4),4),this.h=new Hh(new Float32Array(t*3),3),this.a.setUsage(_f),this.h.setUsage(_f),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new Re(this.g,i),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,n,i){const s=this.bits.map(r=>({b:r,p:t.see(r.at)}));i&&s.sort((r,o)=>Math.hypot(...o.p)-Math.hypot(...r.p)),s.forEach(({b:r,p:o},a)=>{this.a.setXYZW(a,o[0],o[1],o[2],r.r),this.h.setXYZ(a,n(r),r.seed,r.spin*r.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class fA{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new Jn;motes=new Cp(oA,new ca(2,2),new ni({glslVersion:Tn,vertexShader:lA,fragmentShader:cA,transparent:!0,depthWrite:!1,uniforms:{...An}}));chips=new Cp(aA,new hs(1,1,1),new ni({glslVersion:Tn,vertexShader:hA,fragmentShader:uA,uniforms:{...An}}));burst(t){const n=Math.random,i=r=>(n()-.5)*2*r,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let r=0;r<s;r++)this.motes.add({at:Ne(t.at,i(t.r*.6),i(t.r*.4),i(t.r*.6)),v:[t.v[0]+i(5),t.v[1]+1.5+n()*2.5,t.v[2]+i(5)],r:t.r*(.5+n()*.4),grow:t.r*(.35+n()*.35),age:0,life:3.5+n()*4+t.r*.22,seed:n(),spin:i(.25),a:.8});if(t.kind==="chips")for(let r=0;r<46;r++)this.chips.add({at:Ne(t.at,i(t.r*.6),i(t.r*.6),i(t.r*.6)),v:[t.v[0]*.4+i(16),t.v[1]*.3+i(10)+6,t.v[2]*.4+i(16)],r:.25+n()*n()*1.5,grow:0,age:0,life:5+n()*4,seed:n(),spin:3+n()*9,a:1})}update(t,n){n=Math.min(n,.1);for(const i of[this.motes,this.chips])i.bits=i.bits.filter(s=>(s.age+=n)<s.life);for(const i of this.motes.bits){const s=Math.exp(-n*1.4);i.v=[i.v[0]*s+.4*n,i.v[1]*s,i.v[2]*s],i.at=Ne(i.at,i.v[0]*n,i.v[1]*n,i.v[2]*n),i.r+=i.grow*n*Math.exp(-i.age*.5)}for(const i of this.chips.bits){if(!i.spin)continue;i.v[1]-=9.81*n,i.at=Ne(i.at,i.v[0]*n,i.v[1]*n,i.v[2]*n);const s=this.ground(i.at.lon,i.at.lat);i.at.alt<s+.2&&(i.at.alt=s+.2,i.v=[i.v[0]*.5,-i.v[1]*.25,i.v[2]*.5],Math.hypot(...i.v)<1&&(i.spin=0))}this.motes.put(t,i=>i.a*Math.min(1,i.age*8)*(1-i.age/i.life)**1.3,!0),this.chips.put(t,i=>Math.min(1,(i.life-i.age)*1.5),!1)}}const dA=Ee+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,pA=Ee+oi+`in vec3 vD; out vec4 o; uniform vec2 uDrift;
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
}`;function mA(){const e=new We;e.setAttribute("position",new ve([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Re(e,new ni({glslVersion:Tn,vertexShader:dA,fragmentShader:pA,depthWrite:!1,depthFunc:Qr,uniforms:{...An,uDrift:{value:new ie}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const tf=`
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
`;function jr(e,t){this.x=e,this.y=t}jr.prototype={clone(){return new jr(this.x,this.y)},add(e){return this.clone()._add(e)},sub(e){return this.clone()._sub(e)},multByPoint(e){return this.clone()._multByPoint(e)},divByPoint(e){return this.clone()._divByPoint(e)},mult(e){return this.clone()._mult(e)},div(e){return this.clone()._div(e)},rotate(e){return this.clone()._rotate(e)},rotateAround(e,t){return this.clone()._rotateAround(e,t)},matMult(e){return this.clone()._matMult(e)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(e){return this.x===e.x&&this.y===e.y},dist(e){return Math.sqrt(this.distSqr(e))},distSqr(e){const t=e.x-this.x,n=e.y-this.y;return t*t+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(e){return Math.atan2(this.y-e.y,this.x-e.x)},angleWith(e){return this.angleWithSep(e.x,e.y)},angleWithSep(e,t){return Math.atan2(this.x*t-this.y*e,this.x*e+this.y*t)},_matMult(e){const t=e[0]*this.x+e[1]*this.y,n=e[2]*this.x+e[3]*this.y;return this.x=t,this.y=n,this},_add(e){return this.x+=e.x,this.y+=e.y,this},_sub(e){return this.x-=e.x,this.y-=e.y,this},_mult(e){return this.x*=e,this.y*=e,this},_div(e){return this.x/=e,this.y/=e,this},_multByPoint(e){return this.x*=e.x,this.y*=e.y,this},_divByPoint(e){return this.x/=e.x,this.y/=e.y,this},_unit(){return this._div(this.mag()),this},_perp(){const e=this.y;return this.y=this.x,this.x=-e,this},_rotate(e){const t=Math.cos(e),n=Math.sin(e),i=t*this.x-n*this.y,s=n*this.x+t*this.y;return this.x=i,this.y=s,this},_rotateAround(e,t){const n=Math.cos(e),i=Math.sin(e),s=t.x+n*(this.x-t.x)-i*(this.y-t.y),r=t.y+i*(this.x-t.x)+n*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:jr};jr.convert=function(e){if(e instanceof jr)return e;if(Array.isArray(e))return new jr(+e[0],+e[1]);if(e.x!==void 0&&e.y!==void 0)return new jr(+e.x,+e.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const gA=14,hr=16384,Yn=8;class fr{constructor(t){this.city=t;const{ring:n,corner:i}=t;for(let s=0;s+1<n.length;s++){let r=1/0,o=-1/0,a=1/0,c=-1/0;for(let l=n[s];l<n[s+1];l++){const h=i[l*2],u=i[l*2+1];r=Math.min(r,h),o=Math.max(o,h),a=Math.min(a,u),c=Math.max(c,u)}for(let l=Math.floor(a/fr.B);l<=Math.floor(c/fr.B);l++)for(let h=Math.floor(r/fr.B);h<=Math.floor(o/fr.B);h++){const u=(l+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(s)}}}bins=new Map;static B=hr/64;ringOf(t){const{ring:n,corner:i}=this.city,s=[];for(let r=n[t];r<n[t+1];r++)s.push([i[r*2],i[r*2+1]]);return s}at(t,n,i){for(const s of this.bins.get((Math.floor(n/fr.B)+64)*256+Math.floor(t/fr.B)+64)??[]){if(i>this.city.rows[s*Yn+1]||i<this.city.rows[s*Yn])continue;const{ring:r,corner:o}=this.city;let a=!1;for(let c=r[s],l=r[s+1]-1;c<r[s+1];l=c++){const h=o[c*2],u=o[c*2+1],f=o[l*2],p=o[l*2+1];u>n!=p>n&&t<(f-h)*(n-u)/(p-u)+h&&(a=!a)}if(a)return s}return-1}}const Zt=2**gA,Xo=256,Tm=1500,Am=260,xA=e=>Tm+Am*e,vA=Ee+ho+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${Xo}, b / ${Xo});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${Tm.toFixed(1)} + ${Am.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,yA=Ee+oi+tf+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  if (n.y > 0.7) n = vec3(0.0, 1.0, 0.0); else n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  o = film(air(facade(vW, n, n, normalize(vP), vCol, vKind, px), vP));
}`;class _A{constructor(t,n,i=5600){this.jobs=t,this.regions=n,this.far=i}group=new Jn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,n,i){this.wanting=0,this.triangles=0;const s=[];for(const[r,o]of[[t.at,this.far],[i,this.far*.7]]){const a=Ge(r.lon),c=ke(r.lat),l=o/t.k;for(let h=Math.max(0,Math.floor((c-l)*Zt));h<=Math.min(Zt-1,Math.floor((c+l)*Zt));h++)for(let u=Math.floor((a-l)*Zt);u<=Math.floor((a+l)*Zt);u++){const f=(u%Zt+Zt)%Zt,p=`${f}/${h}`;let g=this.tiles.get(p);const x=hl*Math.cos(is((h+.5)/Zt)*Math.PI/180)/Zt;g??={x:f,y:h,key:p,city:null,plans:null,mesh:null,rows:null,own:new Map,first:null,reach:new Float32Array(0),born:0,unit:x/hr,width:x,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&r===t.at)&&(this.tiles.set(p,g),g.city||(this.wanting++,!g.asked&&n>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((r,o)=>r.dist-o.dist);for(const r of s){if(this.asking>=4)break;this.load(r,n)}for(const r of this.tiles.values()){if(r.dist=this.distance(r,t),!r.asked&&r.dist>this.far+r.width*1.6){this.drop(r);continue}const o=r.mesh;if(!o||!r.city)continue;r.born||(r.born=n);let a=0,c=r.reach.length;for(;a<c;){const f=a+c>>1;r.reach[f]>r.dist?a=f+1:c=f}const l=a?r.city.ends[a-1]:0;if(o.visible=l>0&&r.dist<this.far,!o.visible)continue;o.geometry.setDrawRange(0,l),this.triangles+=l/3,t.place(o,{mx:r.x/Zt,my:r.y/Zt,alt:0,k:r.width*Zt});const h=o.material.uniforms,u=Math.min(1,(n-r.born)/1.4);h.uFar.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,n){const i=n.k/Zt,s=Si((t.x+.5)/Zt-n.mx)*n.k,r=((t.y+.5)/Zt-n.my)*n.k;return Math.hypot(Math.max(0,Math.abs(s)-i/2),Math.max(0,Math.abs(r)-i/2))}async load(t,n){t.asked=!0,this.asking++;try{const i=await this.regions(t.x/Zt,t.y/Zt,(t.x+1)/Zt,(t.y+1)/Zt),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:i})).city;if(t.city=s,t.plans=new fr(s),t.first=s.rows.slice(),s.own.forEach((r,o)=>{const a=t.own.get(r);a?a.push(o):t.own.set(r,[o])}),t.reach=Float32Array.from(s.ids,(r,o)=>xA(s.rows[o*Yn+1]-s.rows[o*Yn])),s.ids.length){const r=new We,o=Math.max(1,Math.ceil(s.ids.length*2/Xo)),a=new Float32Array(Xo*o*4);a.set(s.rows),s.rows=a,r.setAttribute("vert",new we(s.vert,4)),r.setIndex(new we(s.idx,1));let c=1/0,l=-1/0;for(let h=0;h<s.ids.length;h++)c=Math.min(c,s.rows[h*Yn]),l=Math.max(l,s.rows[h*Yn+1]);r.boundingSphere=new la(new nt(t.width/2,(c+l)/2,t.width/2),Math.hypot(t.width*.8,(l-c)/2+20)),t.rows=new o0(a,Xo,o,Bn,gi),t.rows.needsUpdate=!0,t.mesh=new Re(r,new ni({glslVersion:Tn,vertexShader:vA,fragmentShader:yA,uniforms:{...An,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+a.byteLength}this.onTile(t.key)}catch(i){t.failed=n+5,console.warn(`city ${t.key}:`,i.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(Ge(t.lon)*Zt)}/${Math.floor(ke(t.lat)*Zt)}`}at(t){const n=Ge(t.lon)*Zt,i=ke(t.lat)*Zt,s=Math.floor(n),r=Math.floor(i),o=n-s,a=i-r,c=.06;for(const l of a<c?[0,-1]:a>1-c?[0,1]:[0])for(const h of o<c?[0,-1]:o>1-c?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%Zt+Zt)%Zt}/${r+l}`),f=u?.plans?.at((o-h)*hr,(a-l)*hr,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,n,i,s){const r=[];for(let o=Math.floor(n*Zt);o<=Math.floor(s*Zt);o++)for(let a=Math.floor(t*Zt);a<=Math.floor(i*Zt);a++){const c=this.tiles.get(`${(a%Zt+Zt)%Zt}/${o}`),l=c?.city;if(!(!c||!l))for(const[h,u]of c.own){const f=u[0]*Yn,p=(c.x+l.rows[f+2]/hr)/Zt,g=(c.y+l.rows[f+3]/hr)/Zt;if(p<t||p>=i||g<n||g>=s)continue;const x=Math.min(...u.map(d=>l.base[d])),m=u.map(d=>({ring:c.plans.ringOf(d).map(([_,y])=>[(c.x+_/hr)/Zt,(c.y+y/hr)/Zt]),foot:l.rows[d*Yn],top:l.rows[d*Yn+1]})).filter(d=>d.top>x+1&&d.top>d.foot);m.length&&r.push({id:`${c.key}#${h}`,parts:m,ground:x})}}return r}paint(t,n){const i=this.tiles.get(t),s=i?.own.get(n)?.[0];if(!i?.city||s===void 0)return null;const r=i.city.rows,o=s*Yn,a=r[o+4];return{col:[(a>>16)/255,(a>>8&255)/255,(a&255)/255],kind:r[o+7],x:i.x/Zt,y:i.y/Zt,unit:i.width*Zt,base:r[o+5]}}write(t,n,i){const s=t.city;for(const r of t.own.get(n)??[]){const o=r*Yn,[a,c]=i(t.first[o],t.first[o+1],s.base[r]);s.rows[o]=a,s.rows[o+1]=c}t.rows&&(t.rows.needsUpdate=!0)}hide(t,n){const i=this.tiles.get(t);i?.city&&(i.hidden.add(n),this.write(i,n,(s,r,o)=>[o-40,o-40]))}cut(t,n,i){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(n),this.write(s,n,(r,o,a)=>i<a+1||i<=r?[a-40,a-40]:[r,Math.min(o,i)]))}isHidden(t,n){return!!this.tiles.get(t)?.hidden.has(n)}static geo(t,n,i){return{lon:Ul(t),lat:is(n),alt:i}}}const Rm="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",Pp=[{name:"usgs",most:16,url:(e,t,n)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${e}/${n}/${t}`},{name:"s2",most:14,url:(e,t,n)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${e}/${n}/${t}.jpg`}],MA=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function bA(e,t,n){const i=2**e,s=Ul((t+.5)/i),r=is((n+.5)/i);return e>=8&&MA.some(([o,a,c,l])=>s>o&&s<c&&r>a&&r<l)}class SA{constructor(t){this.renderer=t;const n=new o0(new Uint8Array([92,98,86,255]),1,1);n.colorSpace=hn,n.needsUpdate=!0,this.grey={key:"grey",tex:n,users:1,z:0,x:0,y:0,at:()=>[0,0,1]}}had=new Map;grey;async get(t,n,i){for(const s of bA(t,n,i)?Pp:Pp.slice(1)){const r=Math.max(0,t-s.most),o=await this.one(s,t-r,n>>r,i>>r);if(o)return o.users++,o}return this.grey}one(t,n,i,s){const r=`${t.name}/${n}/${i}/${s}`;let o=this.had.get(r);return o||this.had.set(r,o=(async()=>{for(let a=0;a<3;a++)try{const c=await fetch(t.url(n,i,s));if(c.status===404||c.status===400)return null;if(!c.ok)throw new Error(String(c.status));const l=await createImageBitmap(await c.blob()),h=new Ze(l);return h.flipY=!1,h.colorSpace=hn,h.wrapS=h.wrapT=pr,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=mr,h.needsUpdate=!0,{key:r,tex:h,users:0,z:n,x:i,y:s,at:(u,f,p)=>{const g=2**(u-n);return[f/g-i,p/g-s,1/g]}}}catch{await new Promise(c=>setTimeout(c,500*(a+1)))}return null})()),o}release(t){t===this.grey||--t.users>0||(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const sn=32;function wA(){const e=sn+1,t=[];for(let n=0;n<sn;n++)t.push(n);for(let n=0;n<sn;n++)t.push(n*e+sn);for(let n=sn;n>0;n--)t.push(sn*e+n);for(let n=sn;n>0;n--)t.push(n*e);return t}function EA(){const e=sn+1,t=[],n=wA();for(let i=0;i<sn;i++)for(let s=0;s<sn;s++){const r=i*e+s,o=r+1,a=r+e,c=a+1;t.push(r,a,o,o,a,c)}return n.forEach((i,s)=>{const r=n[(s+1)%n.length],o=e*e+s,a=e*e+(s+1)%n.length;t.push(i,r,o,r,a,o)}),Uint16Array.from(t)}function Ip(e,t,n){const i=sn+1,s=Math.max(0,Math.min(sn-1e-6,t*sn)),r=Math.max(0,Math.min(sn-1e-6,n*sn)),o=Math.floor(s),a=Math.floor(r),c=s-o,l=r-a,h=a*i+o;return c+l<=1?e[h]+(e[h+1]-e[h])*c+(e[h+i]-e[h])*l:e[h+i+1]+(e[h+i]-e[h+i+1])*(1-c)+(e[h+1]-e[h+i+1])*(1-l)}const $c=6,Lp=16,Dp=1.9,TA=Ee+ho+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh;
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vMorph = max(smoothstep(0.72, 0.98, d / uEyeSplit), uFresh);
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,AA=Ee+oi+`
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
}`;class RA{constructor(t,n,i=11e4){this.jobs=t,this.renderer=n,this.far=i,this.images=new SA(n)}group=new Jn;tiles=new Map;index=new we(EA(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,n,i,s){const r=`${t}/${n}/${i}`;let o=this.tiles.get(r);return o||this.tiles.set(r,o={z:t,x:n,y:i,key:r,parent:s,kids:null,mesh:null,data:null,image:null,state:"new",failed:0,used:0,born:0,width:hl*Math.cos(is((i+.5)/2**t)*Math.PI/180)/2**t,dist:0}),o.used=this.frame,o}update(t,n){this.frame++,this.drawn=0,this.wanting=0;const i=[],s=[],r=2**$c,o=l=>{const h=2**l.z,u=t.k/h,f=Si((l.x+.5)/h-t.mx)*t.k,p=((l.y+.5)/h-t.my)*t.k,g=l.data?Math.max(0,l.data.min-t.alt,t.alt-l.data.max):0;return Math.hypot(Math.max(0,Math.abs(f)-u/2),g,Math.max(0,Math.abs(p)-u/2))},a=l=>{if(l.dist=o(l),l.state!=="here"){l.state==="new"&&n>l.failed&&i.push(l),this.wanting++;return}if(l.z<Lp&&l.dist<l.width*Dp){l.kids=[0,1,2,3].map(u=>this.tile(l.z+1,l.x*2+(u&1),l.y*2+(u>>1),l));const h=l.kids.every(u=>u.state==="here");for(const u of l.kids)h?a(u):(u.dist=o(u),u.state==="new"&&n>u.failed&&i.push(u),u.state!=="here"&&this.wanting++);if(h)return}s.push(l)},c=this.far/t.k;for(let l=Math.max(0,Math.floor((t.my-c)*r));l<=Math.min(r-1,Math.floor((t.my+c)*r));l++)for(let h=Math.floor((t.mx-c)*r);h<=Math.floor((t.mx+c)*r);h++)a(this.tile($c,(h%r+r)%r,l,null));i.sort((l,h)=>l.z-h.z||l.dist-h.dist);for(const l of i){if(this.asking>=10)break;this.load(l,n)}for(const l of this.tiles.values())l.mesh&&(l.mesh.visible=!1);for(const l of s){const h=l.mesh,u=h.material.uniforms;h.visible=!0,this.drawn++,l.born||(l.born=n),t.place(h,{mx:l.x/2**l.z,my:l.y/2**l.z,alt:0,k:hl*Math.cos(is((l.y+.5)/2**l.z)*Math.PI/180)}),u.uEyeSplit.value=l.parent?l.parent.width*Dp:1e9,u.uFresh.value=l.parent?Math.max(0,1-(n-l.born)/.7):0}if(this.frame%60===0)for(const l of this.tiles.values())l.used<this.frame-400&&l.state!=="asked"&&this.drop(l)}async load(t,n){t.state="asked",this.asking++;try{const[i,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=i.ground,t.image=s;const r=new We;r.setAttribute("vert",new we(t.data.vert,4)),r.setAttribute("slope",new we(t.data.slope,2)),r.setIndex(this.index),r.boundingSphere=new la(new nt(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const o=t.parent?.image??s,a=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],c=s.at(t.z,t.x,t.y),l=t.parent?o.at(t.parent.z,t.parent.x,t.parent.y):c,h=new ni({glslVersion:Tn,vertexShader:TA,fragmentShader:AA,uniforms:{...An,uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCorner:{value:new ie(t.x%64*t.width,t.y%64*t.width)},uMap:{value:s.tex},uUp:{value:o.tex},uMapAt:{value:new ye(c[0],c[1],c[2],c[2])},uUpAt:{value:new ye(l[0]+a[0]*l[2],l[1]+a[1]*l[2],l[2]*a[2],l[2]*a[2])}}});t.mesh=new Re(r,h),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(i){t.state="new",t.failed=n+4,console.warn(`ground ${t.key}:`,i.message)}finally{this.asking--}}drop(t){for(const n of t.kids??[])if(this.tiles.has(n.key))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.image&&this.images.release(t.image),this.tiles.delete(t.key)}heightAt(t,n){const i=Ge(t),s=ke(n),r=this.lately;if(r&&r.frame===this.frame){const o=2**r.t.z,a=i*o-r.t.x,c=s*o-r.t.y;if(a>=0&&c>=0&&a<1&&c<1)return Ip(r.t.data.h,a,c)}for(let o=Lp;o>=$c;o--){const a=2**o,c=Math.floor(i*a),l=Math.floor(s*a),h=this.tiles.get(`${o}/${c}/${l}`);if(h?.data)return this.lately={t:h,frame:this.frame},Ip(h.data.h,i*a-c,s*a-l)}return-1/0}ready(t,n,i=14){const s=2**i;return!!this.tiles.get(`${i}/${Math.floor(Ge(t)*s)}/${Math.floor(ke(n)*s)}`)?.data}}class CA{n=0;open=new Map;w;constructor(){this.w=[0,1].map(()=>{const t=new Worker(new URL(""+new URL("worker-BmqalSQn.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=n=>{const i=this.open.get(n.data.n);this.open.delete(n.data.n),n.data.error?i?.no(new Error(n.data.error)):i?.ok(n.data)},t.onerror=n=>console.error("worker:",n.message),t})}ask(t){const n=++this.n;return new Promise((i,s)=>{this.open.set(n,{ok:i,no:s}),this.w[t.do==="ground"?0:1].postMessage({...t,n})})}}const PA=e=>({...e,x:0,y:0,yaw:e.yaw*Math.PI/180}),IA=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],Yc=9e3,LA=Ee+ho+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color; out vec3 vP, vN, vW; out vec4 vC;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,DA=Ee+oi+tf+`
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
}`;class UA{constructor(t,n){this.jobs=t,this.heightAt=n}group=new Jn;cells=new Map;stands=new Map;mat=()=>new ni({glslVersion:Tn,vertexShader:LA,fragmentShader:DA,side:Nn,uniforms:{...An,uUp:{value:0},uTall:{value:0}}});near=[];nearKey="";asking=0;async read(t){for(const n of IA)try{const i=await fetch(n+t);if(i.ok&&i.headers.get("content-type")?.includes("json"))return await i.json()}catch{}return null}cell(t,n){const i=`${t}_${n}`;let s=this.cells.get(i);return s||this.cells.set(i,s=this.read(`near/${i}.json`).then(r=>r??[])),s}around(t,n,i){const s=[];for(let r=Math.floor((n-i)/2);r<=Math.floor((n+i)/2);r++)for(let o=Math.floor((t-i)/2);o<=Math.floor((t+i)/2);o++)s.push(this.cell(o,r));return s}async regions(t,n,i,s){const r=(await Promise.all(this.around(Ul((t+i)/2),is((n+s)/2),.05))).flat(),o=[];for(const a of r){const c=a.region?.map(([l,h])=>[Ge(l),ke(h)]);c?.some(([l,h])=>l>t-2e-5&&l<i+2e-5&&h>n-2e-5&&h<s+2e-5)&&o.push(c)}return o}update(t,n,i){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,.15)).then(o=>{this.near=o.flat()}));for(const o of this.near){if(this.stands.has(o.id))continue;Math.hypot(Si(Ge(o.lon)-t.mx),ke(o.lat)-t.my)*t.k<Yc&&this.stands.set(o.id,{e:o,def:null,lm:null,mesh:null,anchor:qh({lon:o.lon,lat:o.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const r=[...this.stands.values()].map(o=>({s:o,d:Math.hypot(Si(o.anchor.mx-t.mx),o.anchor.my-t.my)*t.k})).sort((o,a)=>o.d-a.d);for(const{s:o,d:a}of r){if(!o.mesh){a>Yc*1.3?this.stands.delete(o.e.id):!o.asked&&n>o.failed&&this.asking<3&&this.load(o,n);continue}if(a>Yc*1.3){this.group.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.stands.delete(o.e.id);continue}const c=o.mesh.material.uniforms;if(!o.based){const l=this.heightAt(o.e.lon,o.e.lat);l>-1/0&&(o.base=o.base?o.base+(l-o.base)*Math.min(1,i*3):l,o.anchor.alt=o.base)}c.uUp.value=Math.min(1,c.uUp.value+i/1.2),o.mesh.visible=!0,t.place(o.mesh,o.anchor)}}async load(t,n){t.asked=!0,this.asking++;try{const i=await this.read(`${t.e.id}.json`);if(!i)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:i})).landmark,r=new We,o=this.mat();r.setAttribute("position",new we(s.pos,3)),r.setAttribute("normal",new we(s.nrm,3,!0)),r.setAttribute("color",new we(s.col,4,!0)),r.setIndex(new we(s.idx,1)),r.computeBoundingSphere(),o.uniforms.uTall.value=i.h,t.def=i,t.based=s.based,t.reach=s.reach,t.base=i.base??0,t.lm=PA(i),Nu(t.lm),t.mesh=new Re(r,o),t.mesh.visible=!1,this.group.add(t.mesh)}catch(i){t.failed=n+20,console.warn(`landmark ${t.e.id}:`,i.message)}finally{t.asked=!1,this.asking--}}at(t){for(const n of this.stands.values()){if(!n.lm||!n.def)continue;const i=ii({lon:n.e.lon,lat:n.e.lat,alt:n.base},t);if(!(Math.hypot(...i)>n.reach+5)&&F0(n.lm,i[0],-i[2],i[1]))return{id:n.def.id,name:n.def.name}}return null}get count(){let t=0;for(const n of this.stands.values())n.mesh&&t++;return t}get waiting(){let t=0;for(const n of this.stands.values())n.asked&&t++;return t}}const Up=Ee+ho+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; in vec4 paint;
out vec3 vP, vN, vW, vF; out float vOut; flat out vec4 vPaint;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vF = normal; vW = wall.xyz; vOut = wall.w; vPaint = paint; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,zA=Ee+oi+tf+`
in vec3 vP, vN, vW, vF; in float vOut; flat in vec4 vPaint; uniform float uBirth; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), vPaint.rgb, vPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,NA=Ee+oi+`
in vec3 vP, vN, vW, vF; in float vOut; flat in vec4 vPaint; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,FA=[[1,0,0,[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]],[-1,0,0,[[0,1,0],[0,0,0],[0,0,1],[0,1,1]]],[0,1,0,[[1,1,0],[0,1,0],[0,1,1],[1,1,1]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[0,1,0],[1,1,0],[1,0,0],[0,0,0]]]];class OA{constructor(t,n,i){this.engine=t,this.cities=n,this.ground=i,this.group.matrixAutoUpdate=!0}group=new Jn;mat=new ni({glslVersion:Tn,vertexShader:Up,fragmentShader:zA,uniforms:{...An}});heap=new ni({glslVersion:Tn,vertexShader:Up,fragmentShader:NA,uniforms:{...An}});grids=new Map;pieces=new Map;heaps=new Map;stale=new Set;heapStale=new Set;bursts=[];paintOf(t){const n=t.indexOf("#");return this.cities.paint(t.slice(0,n),t.slice(n+1))}geo(t,n,i){const s=this.engine;return this.cities.constructor.geo(s.mx+t/s.k,s.my-n/s.k,i)}build(t,n,i,s,r){const o=[],a=[],c=[],l=[],h=[],{nx:u,ny:f,nz:p,cell:g,mat:x,ext:m}=t,d=this.engine,_=Math.cos(i),y=Math.sin(i),v=n??{col:[.7,.68,.64],kind:1.5,x:d.mx,y:d.my,unit:d.k,base:0},M=(d.mx-v.x)*v.unit,E=(d.my-v.y)*v.unit,w=v.unit/d.k;for(let b=0;b<p;b++)for(let S=0;S<f;S++)for(let A=0;A<u;A++){const C=A+u*(S+f*b);if(x[C])for(let R=0;R<6;R++){const[I,B,O,H]=FA[R],U=A+I,N=S+B,D=b+O;if(U>=0&&N>=0&&D>=0&&U<u&&N<f&&D<p&&x[U+u*(N+f*D)])continue;const k=o.length/3,$=m[C]&1<<R?1:0,q=I*_-B*y,J=I*y+B*_;for(const tt of H){const V=(A+tt[0])*g,X=(S+tt[1])*g,Q=(b+tt[2])*g,et=s(V,X,Q),K=r(V,X,Q);o.push(et[0],et[2],-et[1]),a.push(q,O,-J),c.push(M+K[0]*w,K[2]-v.base,E-K[1]*w,$),l.push(v.col[0],v.col[1],v.col[2],v.kind)}h.push(k,k+1,k+2,k,k+2,k+3)}}if(!h.length)return null;const T=new We;return T.setAttribute("position",new ve(o,3)),T.setAttribute("normal",new ve(a,3)),T.setAttribute("wall",new ve(c,4)),T.setAttribute("paint",new ve(l,4)),T.setIndex(h),T.computeBoundingSphere(),T}put(t,n,i,s=this.mat){const r=t.get(n);if(r)return r.geometry.dispose(),i?(r.geometry=i,r):(this.group.remove(r),t.delete(n),null);if(!i)return null;const o=new Re(i,s);return this.group.add(o),t.set(n,o),o}grid(t,n){const i=n.yaw??0,s=Math.cos(i),r=Math.sin(i),o=(a,c,l)=>{const h=n.ox+a,u=n.oy+c;return[h*s-u*r,h*r+u*s,n.oz+l]};this.put(this.grids,t,this.build(n,this.paintOf(t),i,o,o))}piece(t){const n=t.byaw??0,i=Math.cos(n),s=Math.sin(n);this.put(this.pieces,t.id,this.build(t,this.paintOf(t.bid),0,(r,o,a)=>[t.lx+r,t.ly+o,t.lz+a],(r,o,a)=>{const c=t.lx+r,l=t.ly+o;return[t.bx+c*i-l*s,t.by+c*s+l*i,t.bz+t.lz+a]}))}rubble(t){const n=this.engine.sim.state.rubble,[i,s]=t.split(",").map(Number),r=this.engine,o=De+1,a=new Float32Array((o+2)*(o+2)),c=(m,d)=>{const _=Math.floor(m/De),y=Math.floor(d/De);return n.chunks[`${i+_},${s+y}`]?.h[(d-y*De)*De+m-_*De]??0};let l=0;for(let m=0;m<o+2;m++)for(let d=0;d<o+2;d++)l=Math.max(l,a[m*(o+2)+d]=c(d-1,m-1));if(l<.1){this.put(this.heaps,t,null);return}const h=[],u=[],f=[],p=[],g=[];for(let m=0;m<o;m++)for(let d=0;d<o;d++){const _=(i*De+d+.5)*Nt,y=(s*De+m+.5)*Nt,v=(T,b)=>a[(m+1+b)*(o+2)+d+1+T],M=(v(-1,0)-v(1,0))/(2*Nt),E=(v(0,-1)-v(0,1))/(2*Nt),w=Math.hypot(M,E,1);if(h.push(_,this.ground(r.mx+_/r.k,r.my-y/r.k)+v(0,0),-y),u.push(M/w,1/w,-E/w),f.push(_,0,-y,v(0,0)),p.push(0,0,0,0),d<o-1&&m<o-1){const T=m*o+d;g.push(T,T+1,T+o+1,T,T+o+1,T+o)}}const x=new We;x.setAttribute("position",new ve(h,3)),x.setAttribute("normal",new ve(u,3)),x.setAttribute("wall",new ve(f,4)),x.setAttribute("paint",new ve(p,4)),x.setIndex(g),x.computeBoundingSphere(),this.put(this.heaps,t,x,this.heap)}take(t){const n=this.engine.sim;if(!n)return;const i=n.state;for(const s of t)if(s.type==="voxelised"){const r=s.id.indexOf("#");this.cities.hide(s.id.slice(0,r),s.id.slice(r+1)),this.stale.add(s.id)}else if(s.type==="cells"){this.stale.add(s.id);const r=i.grids[s.id];if(r&&!s.quiet)for(let o=Math.min(6,s.cells.length),a=0;a<o;a++){const c=s.cells[Math.floor(a/o*s.cells.length)],l=r.ox+(c%r.nx+.5)*r.cell,h=r.oy+(Math.floor(c/r.nx)%r.ny+.5)*r.cell,u=Math.cos(r.yaw??0),f=Math.sin(r.yaw??0);this.bursts.push({at:this.geo(l*u-h*f,l*f+h*u,r.oz+(Math.floor(c/(r.nx*r.ny))+.5)*r.cell),r:r.cell*1.4,v:[0,0,0],kind:"dust"})}}else if(s.type==="collapsed")this.stale.add(s.id);else if(s.type==="chunkBorn"){const r=i.chunks.find(o=>o.id===s.id);r&&this.piece(r)}else if(s.type==="chunkCells"){const r=i.chunks.find(o=>o.id===s.id);r&&this.piece(r)}else if(s.type==="chunkGone"){const r=this.pieces.get(s.id);r&&s.melt&&this.bursts.push({at:this.geo(r.position.x,-r.position.z,r.position.y),r:5,v:[0,0,0],kind:"dust"}),this.put(this.pieces,s.id,null)}else if(s.type==="chunkLanded"){const r=i.chunks.find(o=>o.id===s.id);this.bursts.push({at:this.geo(s.x,s.y,s.z),r:Math.min(38,(r?.radius??4)*1.5),v:[0,0,0],kind:"dust"})}else if(s.type==="blast")this.bursts.push({at:this.geo(s.x,s.y,s.z),r:s.r,v:[0,0,0],kind:"chips"});else if(s.type==="rubble")for(const r of s.chunks)this.heapStale.add(r);else s.type==="puff"&&this.bursts.push({at:this.geo(s.x,s.y,s.z),r:s.r??4,v:[0,0,0],kind:"dust"})}update(t,n){const i=this.engine,s=i.sim;if(this.group.visible=!!s,!s)return;t.place(this.group,{mx:i.mx,my:i.my,alt:0,k:i.k});let r=3;for(const o of this.stale){if(r--<=0)break;this.stale.delete(o);const a=s.state.grids[o];a?this.grid(o,a):this.put(this.grids,o,null)}r=3;for(const o of this.heapStale){if(r--<=0)break;this.heapStale.delete(o),this.rubble(o)}for(const o of s.state.chunks){const a=this.pieces.get(o.id);if(!a){this.piece(o);continue}if(o.asleep&&a.userData.still)continue;const c=a.userData.seen?1-Math.exp(-n*22):1;a.position.x+=(o.x-a.position.x)*c,a.position.y+=(o.z-a.position.y)*c,a.position.z+=(-o.y-a.position.z)*c,zp.set(o.qx,o.qz,-o.qy,o.qw),a.quaternion.slerp(zp,c),a.userData.seen=!0,a.userData.still=o.asleep&&a.position.distanceToSquared(BA.set(o.x,o.z,-o.y))<1e-4,!o.asleep&&o.n>20&&Math.hypot(o.vx,o.vy,o.vz)>6&&Math.random()<n*5&&this.bursts.push({at:this.geo(o.x,o.y,o.z),r:Math.min(26,o.radius*1.1),v:[o.vx*.25,o.vz*.2,-o.vy*.25],kind:"dust"})}}clear(){for(const t of[this.grids,this.pieces,this.heaps]){for(const n of t.values())this.group.remove(n),n.geometry.dispose();t.clear()}this.stale.clear(),this.heapStale.clear()}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}}const zp=new lo,BA=new nt;class HA{scene=new Tx;eye=new zM;jobs=new CA;ground_;marks;cities;engine;wreck;dust;scars=new wb;sky=mA();changed=new Set;recall=async()=>{};ms=0;last=null;odd=!1;since=0;constructor(t){this.ground_=new RA(this.jobs,t),this.marks=new UA(this.jobs,(i,s)=>this.ground_.heightAt(i,s)),this.cities=new _A(this.jobs,(i,s,r,o)=>this.marks.regions(i,s,r,o));const n=(i,s)=>{const r=this.ground_.heightAt(Ul(i),is(s));return r>-1/0?r:0};this.engine=new rA({blocks:(i,s,r,o)=>this.cities.blocks(i,s,r,o),ground:n}),this.wreck=new OA(this.engine,this.cities,n),this.dust=new fA((i,s)=>Math.max(-50,this.ground_.heightAt(i,s))),this.cities.onTile=i=>{this.recall(i).then(()=>this.wear(i))},this.scene.add(this.ground_.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group)}wear(t){for(const[n,i]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,n)||this.cities.cut(t,n,i/10)}ground(t,n){const i=this.ground_.heightAt(t,n);return i>-1/0?Math.max(i,0):i}meets(t){const n=this.marks.at(t);if(n)return{kind:"landmark",id:n.id,name:n.name};const i=this.engine.solid(t);if(i)return{kind:"building",id:i};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}strike(t,n){for(const i of[0,-hd,hd]){const s=i?Ne(t,n[0]*i,n[1]*i,n[2]*i):t,r=this.meets(s);if(r)return r.kind==="landmark"?r:this.last&&Math.hypot(...ii(this.last,t))<5?null:(this.last={...t},r)}return null}hit(t,n,i){this.engine.left(t)&&this.settle(!0),this.engine.hit({at:t,v:n,r:i})}settle(t=!1){for(const[n,i]of this.engine.tops()){const s=n.indexOf("#"),r=n.slice(0,s),o=n.slice(s+1);this.scars.cut(r,o,i)&&this.changed.add(r),t&&this.cities.cut(r,o,this.scars.topOf(r,o)??i)}t&&(this.engine.drop(),this.wreck.clear())}mend(){this.engine.drop(),this.wreck.clear();for(const[t,n]of this.scars.tiles){this.changed.add(t);for(const i of n.keys())this.cities.cut(t,i,1/0)}for(const t of this.cities.tiles.values())for(const n of[...t.hidden])this.cities.cut(t.key,n,1/0);this.scars.clear()}tick(){if(!this.engine.sim||!this.engine.busy&&++this.since>30)return[];this.engine.busy&&(this.since=0);const t=this.ms>5;if(this.odd=!this.odd,t&&this.odd)return[];const n=performance.now(),i=this.engine.step(t?2:1);return this.ms+=(performance.now()-n-this.ms)*.05,this.wreck.take(i),i}draw(t,n,i,s){this.eye.set(t),An.uEye.value=Math.max(0,t.alt),An.uTime.value=n%3600;const r=this.sky.material.uniforms.uDrift.value,o=us(t.lat);r.set(Ge(t.lon)*o%52e5,0),this.ground_.update(this.eye,n),this.cities.update(this.eye,n,s),this.marks.update(this.eye,n,i),this.wreck.update(this.eye,i);for(const a of this.wreck.bursts.splice(0))this.dust.burst(a);this.dust.update(this.eye,i)}}const Cm="Terrain: Mapterhorn (mapterhorn.com/attribution)";var GA=Object.defineProperty,kA=Math.pow,fe=(e,t)=>GA(e,"name",{value:t,configurable:!0}),Ue=(e,t,n)=>new Promise((i,s)=>{var r=c=>{try{a(n.next(c))}catch(l){s(l)}},o=c=>{try{a(n.throw(c))}catch(l){s(l)}},a=c=>c.done?i(c.value):Promise.resolve(c.value).then(r,o);a((n=n.apply(e,t)).next())});fe((e,t)=>{let n=!1,i="",s=L.GridLayer.extend({createTile:fe((r,o)=>{let a=document.createElement("img"),c=new AbortController,l=c.signal;return a.cancel=()=>{c.abort()},n||(e.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?i="image/png":h.tileType===3?i="image/jpeg":h.tileType===4?i="image/webp":h.tileType===5&&(i="image/avif")}),n=!0),e.getZxy(r.z,r.x,r.y,l).then(h=>{if(h){let u=new Blob([h.data],{type:i}),f=window.URL.createObjectURL(u);a.src=f}else a.style.display="none";a.cancel=void 0,o(void 0,a)}).catch(h=>{if(h.name!=="AbortError")throw h}),a},"createTile"),_removeTile:fe(function(r){let o=this._tiles[r];o&&(o.el.cancel&&o.el.cancel(),o.el.src&&window.URL.revokeObjectURL(o.el.src),o.el.width=0,o.el.height=0,o.el.deleted=!0,L.DomUtil.remove(o.el),delete this._tiles[r],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(r)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var VA=fe(e=>(t,n)=>{if(n instanceof AbortController)return e(t,n);let i=new AbortController;return e(t,i).then(s=>n(void 0,s.data,s.cacheControl||"",s.expires||""),s=>n(s)).catch(s=>n(s)),{cancel:fe(()=>i.abort(),"cancel")}},"v3compat"),WA=class{constructor(t){this.tilev4=fe((n,i)=>Ue(this,null,function*(){if(n.type==="json"){let p=n.url.substr(10),g=this.tiles.get(p);if(g||(g=new Np(p),this.tiles.set(p,g)),this.metadata){let m=yield g.getTileJson(n.url);return i.signal.throwIfAborted(),{data:m}}let x=yield g.getHeader();return i.signal.throwIfAborted(),(x.minLon>=x.maxLon||x.minLat>=x.maxLat)&&console.error(`Bounds of PMTiles archive ${x.minLon},${x.minLat},${x.maxLon},${x.maxLat} are not valid.`),{data:{tiles:[`${n.url}/{z}/{x}/{y}`],minzoom:x.minZoom,maxzoom:x.maxZoom,bounds:[x.minLon,x.minLat,x.maxLon,x.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),r=n.url.match(s);if(!r)throw new Error("Invalid PMTiles protocol URL");let o=r[1],a=this.tiles.get(o);a||(a=new Np(o),this.tiles.set(o,a));let c=r[2],l=r[3],h=r[4],u=yield a?.getZxy(+c,+l,+h,i.signal);if(i.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield a.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=VA(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};fe(WA,"Protocol");function Pm(e,t){return(t>>>0)*4294967296+(e>>>0)}fe(Pm,"toNum");function Im(e,t){let n=t.buf,i=n[t.pos++],s=(i&112)>>4;if(i<128||(i=n[t.pos++],s|=(i&127)<<3,i<128)||(i=n[t.pos++],s|=(i&127)<<10,i<128)||(i=n[t.pos++],s|=(i&127)<<17,i<128)||(i=n[t.pos++],s|=(i&127)<<24,i<128)||(i=n[t.pos++],s|=(i&1)<<31,i<128))return Pm(e,s);throw new Error("Expected varint not more than 10 bytes")}fe(Im,"readVarintRemainder");function Ns(e){let t=e.buf,n=t[e.pos++],i=n&127;return n<128||(n=t[e.pos++],i|=(n&127)<<7,n<128)||(n=t[e.pos++],i|=(n&127)<<14,n<128)||(n=t[e.pos++],i|=(n&127)<<21,n<128)?i:(n=t[e.pos],i|=(n&15)<<28,Im(i,e))}fe(Ns,"readVarint");function ef(e,t,n,i,s){return s===0?i!==0?[e-1-n,e-1-t]:[n,t]:[t,n]}fe(ef,"rotate");function Lm(e,t,n){if(e>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<e||n>=1<<e)throw new Error("tile x/y outside zoom level bounds");let i=((1<<e)*(1<<e)-1)/3,s=e-1,[r,o]=[t,n];for(let a=1<<s;a>0;a>>=1){let c=r&a,l=o&a;i+=(3*c^l)*(1<<s),[r,o]=ef(a,r,o,c,l),s--}return i}fe(Lm,"zxyToTileId");function Dm(e){let t=3*e+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}fe(Dm,"tileIdToZ");function qA(e){let t=Dm(e)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let n=((1<<t)*(1<<t)-1)/3,i=e-n,s=0,r=0,o=1<<t;for(let a=1;a<o;a<<=1){let c=a&i/2,l=a&(i^c);[s,r]=ef(a,s,r,c,l),i=i/2,s+=c,r+=l}return[t,s,r]}fe(qA,"tileIdToZxy");var XA=(e=>(e[e.Unknown=0]="Unknown",e[e.None=1]="None",e[e.Gzip=2]="Gzip",e[e.Brotli=3]="Brotli",e[e.Zstd=4]="Zstd",e))(XA||{});function Zl(e,t){return Ue(this,null,function*(){if(t===1||t===0)return e;if(t===2){if(typeof globalThis.DecompressionStream>"u")return pb(new Uint8Array(e));let n=new Response(e).body;if(!n)throw new Error("Failed to read response stream");let i=n.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(i).arrayBuffer()}throw new Error("Compression method not supported")})}fe(Zl,"defaultDecompress");var $A=(e=>(e[e.Unknown=0]="Unknown",e[e.Mvt=1]="Mvt",e[e.Png=2]="Png",e[e.Jpeg=3]="Jpeg",e[e.Webp=4]="Webp",e[e.Avif=5]="Avif",e[e.Mlt=6]="Mlt",e))($A||{});function Um(e){return e===1?".mvt":e===2?".png":e===3?".jpg":e===4?".webp":e===5?".avif":e===6?".mlt":""}fe(Um,"tileTypeExt");var YA=127;function zm(e,t){let n=0,i=e.length-1;for(;n<=i;){let s=i+n>>1,r=t-e[s].tileId;if(r>0)n=s+1;else if(r<0)i=s-1;else return e[s]}return i>=0&&(e[i].runLength===0||t-e[i].tileId<e[i].runLength)?e[i]:null}fe(zm,"findTile");var jA=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,n){return Ue(this,null,function*(){return{data:yield this.file.slice(t,t+n).arrayBuffer()}})}};fe(jA,"FileSource");var Nm=class{constructor(t,n=new Headers,i=void 0){var s,r;this.url=t,this.customHeaders=n,this.credentials=i,this.mustReload=!1;let o="";"navigator"in globalThis&&(o=(r=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?r:"");let a=o.indexOf("Windows")>-1,c=/Chrome|Chromium|Edg|OPR|Brave/.test(o);this.chromeWindowsNoCache=!1,a&&c&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,n,i,s){return Ue(this,null,function*(){let r,o;i?o=i:(r=new AbortController,o=r.signal);let a=new Headers(this.customHeaders);a.set("range",`bytes=${t}-${t+n-1}`);let c;this.mustReload?c="reload":this.chromeWindowsNoCache&&(c="no-store");let l=yield fetch(this.url,{signal:o,cache:c,headers:a,credentials:this.credentials});if(t===0&&l.status===416){let f=l.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let p=+f.substr(8);a.set("range",`bytes=0-${p-1}`),l=yield fetch(this.url,{signal:o,cache:"reload",headers:a,credentials:this.credentials})}let h=l.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),l.status===416||s&&h&&h!==s)throw this.mustReload=!0,new fu(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(l.status>=300)throw new Error(`Bad response code: ${l.status}`);let u=l.headers.get("Content-Length");if(l.status===200&&(!u||+u>n))throw r&&r.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield l.arrayBuffer(),etag:h||void 0,cacheControl:l.headers.get("Cache-Control")||void 0,expires:l.headers.get("Expires")||void 0}})}};fe(Nm,"FetchSource");var KA=Nm;function Ln(e,t){let n=e.getUint32(t+4,!0),i=e.getUint32(t+0,!0);return n*kA(2,32)+i}fe(Ln,"getUint64");function Fm(e,t){let n=new DataView(e),i=n.getUint8(7);if(i>3)throw new Error(`Archive is spec version ${i} but this library supports up to spec version 3`);return{specVersion:i,rootDirectoryOffset:Ln(n,8),rootDirectoryLength:Ln(n,16),jsonMetadataOffset:Ln(n,24),jsonMetadataLength:Ln(n,32),leafDirectoryOffset:Ln(n,40),leafDirectoryLength:Ln(n,48),tileDataOffset:Ln(n,56),tileDataLength:Ln(n,64),numAddressedTiles:Ln(n,72),numTileEntries:Ln(n,80),numTileContents:Ln(n,88),clustered:n.getUint8(96)===1,internalCompression:n.getUint8(97),tileCompression:n.getUint8(98),tileType:n.getUint8(99),minZoom:n.getUint8(100),maxZoom:n.getUint8(101),minLon:n.getInt32(102,!0)/1e7,minLat:n.getInt32(106,!0)/1e7,maxLon:n.getInt32(110,!0)/1e7,maxLat:n.getInt32(114,!0)/1e7,centerZoom:n.getUint8(118),centerLon:n.getInt32(119,!0)/1e7,centerLat:n.getInt32(123,!0)/1e7,etag:t}}fe(Fm,"bytesToHeader");function nf(e){let t={buf:new Uint8Array(e),pos:0},n=Ns(t),i=[],s=0;for(let r=0;r<n;r++){let o=Ns(t);i.push({tileId:s+o,offset:0,length:0,runLength:1}),s+=o}for(let r=0;r<n;r++)i[r].runLength=Ns(t);for(let r=0;r<n;r++)i[r].length=Ns(t);for(let r=0;r<n;r++){let o=Ns(t);o===0&&r>0?i[r].offset=i[r-1].offset+i[r-1].length:i[r].offset=o-1}return i}fe(nf,"deserializeIndex");var Om=class extends Error{};fe(Om,"EtagMismatch");var fu=Om;function rf(e,t){return Ue(this,null,function*(){let n=yield e.getBytes(0,16384);if(new DataView(n.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let i=n.data.slice(0,YA),s=Fm(i,n.etag),r=n.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),o=`${e.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,a=nf(yield t(r,s.internalCompression));return[s,[o,a.length,a]]})}fe(rf,"getHeaderAndRoot");function sf(e,t,n,i,s,r){return Ue(this,null,function*(){let o=yield e.getBytes(n,i,r,s.etag),a=yield t(o.data,s.internalCompression),c=nf(a);if(c.length===0)throw new Error("Empty directory is invalid");return c})}fe(sf,"getDirectory");var ZA=class{constructor(t=100,n=!0,i=Zl){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return Ue(this,null,function*(){let n=t.getKey(),i=this.cache.get(n);if(i)return i.lastUsed=this.counter++,i.data;let s=yield rf(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(n,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,n,i,s,r){return Ue(this,null,function*(){let o=`${t.getKey()}|${s.etag||""}|${n}|${i}`,a=this.cache.get(o);if(a)return a.lastUsed=this.counter++,a.data;let c=yield sf(t,this.decompress,n,i,s,r);return this.cache.set(o,{lastUsed:this.counter++,data:c}),this.prune(),c})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,n;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,n=s)}),n&&this.cache.delete(n)}}invalidate(t){return Ue(this,null,function*(){this.cache.delete(t.getKey())})}};fe(ZA,"ResolvedValueCache");var Bm=class{constructor(t=100,n=!0,i=Zl){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return Ue(this,null,function*(){let n=t.getKey(),i=this.cache.get(n);if(i)return i.lastUsed=this.counter++,yield i.data;let s=new Promise((r,o)=>{rf(t,this.decompress).then(a=>{a[1]&&this.cache.set(a[1][0],{lastUsed:this.counter++,data:Promise.resolve(a[1][2])}),r(a[0]),this.prune()}).catch(a=>{o(a)})});return this.cache.set(n,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,n,i){n.refs++,i.addEventListener("abort",()=>{--n.refs<=0&&this.pendingFetches.get(t)===n&&(n.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,n,i,s,r){return Ue(this,null,function*(){let o=`${t.getKey()}|${s.etag||""}|${n}|${i}`,a=this.cache.get(o);if(a){a.lastUsed=this.counter++;let u=this.pendingFetches.get(o);return u&&this.trackSignal(o,u,r??new AbortController().signal),yield a.data}let c=new AbortController,l={controller:c,refs:0};this.trackSignal(o,l,r??new AbortController().signal),this.pendingFetches.set(o,l);let h=new Promise((u,f)=>{sf(t,this.decompress,n,i,s,c.signal).then(p=>{this.pendingFetches.delete(o),u(p),this.prune()}).catch(p=>{f(p)})});return this.cache.set(o,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,n;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,n=s)}),n&&this.cache.delete(n)}}invalidate(t){return Ue(this,null,function*(){let n=t.getKey();if(this.invalidations.get(n))return yield this.invalidations.get(n);this.cache.delete(t.getKey());let i=new Promise((s,r)=>{this.getHeader(t).then(o=>{s(),this.invalidations.delete(n)}).catch(o=>{r(o)})});this.invalidations.set(n,i)})}};fe(Bm,"SharedPromiseCache");var JA=Bm,Hm=class{constructor(t,n,i){typeof t=="string"?this.source=new KA(t):this.source=t,i?this.decompress=i:this.decompress=Zl,n?this.cache=n:this.cache=new JA}getHeader(){return Ue(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,n,i,s){return Ue(this,null,function*(){let r=Lm(t,n,i),o=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<o.minZoom||t>o.maxZoom)return;let a=o.rootDirectoryOffset,c=o.rootDirectoryLength;for(let l=0;l<=3;l++){let h=yield this.cache.getDirectory(this.source,a,c,o,s);s?.throwIfAborted();let u=zm(h,r);if(u){if(u.runLength>0){let f=yield this.source.getBytes(o.tileDataOffset+u.offset,u.length,s,o.etag);return{data:yield this.decompress(f.data,o.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}a=o.leafDirectoryOffset+u.offset,c=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,n,i,s){return Ue(this,null,function*(){try{return yield this.getZxyAttempt(t,n,i,s)}catch(r){if(r instanceof fu)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,n,i,s);throw r}})}getMetadataAttempt(){return Ue(this,null,function*(){let t=yield this.cache.getHeader(this.source),n=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),i=yield this.decompress(n.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(i))})}getMetadata(){return Ue(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof fu)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return Ue(this,null,function*(){let n=yield this.getHeader(),i=yield this.getMetadata(),s=Um(n.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:i.vector_layers,attribution:i.attribution,description:i.description,name:i.name,version:i.version,bounds:[n.minLon,n.minLat,n.maxLon,n.maxLat],center:[n.centerLon,n.centerLat,n.centerZoom],minzoom:n.minZoom,maxzoom:n.maxZoom}})}};fe(Hm,"PMTiles");var Np=Hm;const Gm="Buildings: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",It=e=>document.querySelector(e),be=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),of=new URLSearchParams(location.search),as=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`,bi=new gM({canvas:It("#view"),antialias:!0,powerPreference:"high-performance"});bi.outputColorSpace=es;bi.setClearColor(10466502);bi.setPixelRatio(Math.min(devicePixelRatio,Number(of.get("dpr"))||2));const Dn=new Un(62,1,1.5,16e4),km=()=>{bi.setSize(innerWidth,innerHeight,!1),Dn.aspect=innerWidth/innerHeight,Dn.updateProjectionMatrix()};addEventListener("resize",km);km();const Ft=new HA(bi),fi=new Sb(document.body),ma=new _0,Le=new TM(10);fi.pull=Mi.get("pull","1")==="1";const zn=M0(Pu[0]),Jr=M0(Pu[1],.55),Gn=new ha(Number(Mi.get("dye","0")));Jr.visible=!1;Ft.scene.add(zn,Jr,Gn.group);const Vm=new $M;Ft.scene.add(Vm.group);let pe="cover",Dt=Ru({lon:-122.4935,lat:37.8105,alt:130},rs(62)),ls=0,rn={at:Dt.at,q:Dt.q,fov:62},Wm=0,Al=0,cs=0,jc=0,$r=Mi.get("scars","1")==="1";const js=[],QA=new hs(.35,.35,9),t3=new Su({color:16771488}),ti=new Map;let Rl=new Map;function oo(e,t){try{const n=vb(e),i=ti.get(n.id);if(i)return i.mine||=t,i;const s={post:n,bytes:e,mine:t,ribbon:null,course:n.flight&&n.kind!=="note"?new ZM(n.flight,n.kind):null,mark:null,found:!1};return ti.set(n.id,s),s}catch(n){return console.warn("a post that will not open:",n.message),null}}async function e3(){try{const e=await fetch("ribbons/index.json");if(!e.ok)return;for(const t of await e.json()){const n=await fetch(`ribbons/${t}`);n.ok&&oo(new Uint8Array(await n.arrayBuffer()),!1)}}catch{}}const n3=e=>`${location.origin}${location.pathname}#r=${_b(e.bytes)}`,qm=()=>Math.floor(Date.now()/864e5);let Xm=0;function si(e,t=3){const n=It("#say");n.innerHTML=e,n.classList.add("on"),Xm=ls+t}let ge=null,ra=null;function i3(e){ge={k:e,a:new JM(e.course,bn)},ra=e.post.id,si(`<b>${be(e.post.name)}</b><small>by ${be(e.post.by||"someone")} · ${e.post.kind==="race"?`beat ${as(e.course.par)}`:"stay on the line"}</small>`,3)}function Cl(){ge?.k.ribbon&&(ge.k.ribbon.mat.uniforms.uDone.value=-1),ge=null,Jr.visible=!1,It("#run").hidden=!0}function r3(){for(const e of ti.values())if(!(!e.course||ge)){if(ra===e.post.id){Math.hypot(...ii(e.post.at,Dt.at))>300&&(ra=null);continue}e.course.begins(Dt.at,Dt.q)&&i3(e)}for(const e of ti.values())e.post.kind==="note"&&!e.found&&Math.hypot(...ii(e.post.at,Dt.at))<70&&(e.found=!0,si(`<q>${be(e.post.message)}</q><small>${be(e.post.by||"someone")}${e.post.name?`, ${be(e.post.name)}`:""}</small>`,7))}function s3(){if(!ge)return;const{k:e,a:t}=ge;if(t.step(Dt.at)){const n=t.done,i=e.course,s=Rl.get(e.post.id),r=i.medal(n),o=`${n.off.toFixed(1)} m off the line`;(!s||i.better(n,s))&&(Rl.set(e.post.id,n),_i.keepBest(e.post.id,n)),si(`<b>${r==="done"?"Flown":r[0].toUpperCase()+r.slice(1)}</b> ${as(n.seconds)} · ${o}${e.post.message?`<q>${be(e.post.message)}</q>`:""}<small>${be(e.post.by||"someone")} flew it in ${as(i.par)}</small>`,9),e.found=!0,Cl();return}t.lost&&(si("Off the ribbon. Fly back to its start to try again."),Cl())}function Jl(e,t=Dt.q,n=jn.cruise){Dt=Ru(e,t,n),Le.clear(),Gn.clear(),ma.reset(),js.splice(0).forEach(i=>Ft.scene.remove(i.mesh)),ra=null,oe=null,Cl()}function $m(e=3){const t=Math.max(0,Le.n-1-Math.round(e*Le.hz)),n=Le.n?Le.pose(t):{at:Ne(Dt.at,0,200,0),q:Dt.q};Le.cut(t+1),Dt=Ru(n.at,n.q,jn.cruise),Gn.clear();for(let i=Math.max(0,Le.n-600);i<Le.n;i++)Gn.push(Le.pose(i),Le.hz);ma.reset(),zn.visible=!0,pe="fly",ge&&(si("Rewound. The course begins again at its start."),Cl())}function Ym(e){pe="down",Wm=1.5,zn.visible=!1,Ft.dust.burst({at:Dt.at,r:7,v:[Dt.v[0]*.2,6,Dt.v[2]*.2],kind:"chips"}),si(e)}function o3(){const e=Hn(Dt.q),t=zl(Dt)+420,n=new Re(QA,t3);n.quaternion.set(...Dt.q),n.frustumCulled=!1,Ft.scene.add(n),js.push({at:Ne(Dt.at,e[0]*8,e[1]*8,e[2]*8),v:[e[0]*t,e[1]*t,e[2]*t],left:2.6,mesh:n})}function a3(){for(let e=js.length-1;e>=0;e--){const t=js[e],n=5;t.left-=1/bn;let i=t.left<=0;for(let s=0;s<n&&!i;s++){if(t.at=Ne(t.at,t.v[0]/bn/n,t.v[1]/bn/n,t.v[2]/bn/n),oe&&b0(oe,t.at)){Ft.dust.burst({at:t.at,r:11,v:[0,2,0],kind:"chips"}),i=!0;break}const r=Ft.meets(t.at),o=Ft.ground(t.at.lon,t.at.lat);r?.kind==="building"?(Ft.hit(t.at,[t.v[0]*.3,t.v[1]*.3,t.v[2]*.3],7.5),i=!0):(r||t.at.alt<o)&&(Ft.dust.burst({at:t.at,r:4,v:[0,4,0],kind:"chips"}),i=!0)}i&&(Ft.scene.remove(t.mesh),js.splice(e,1))}}let oe=null,af=0,Fp=0;function lf(e=1,t=0){const n=Hn(Dt.q),i=Math.hypot(n[0],n[2])||1,s=Ne(Dt.at,n[0]/i*1100,0,n[2]/i*1100),r=Math.max(0,Ft.ground(s.lon,s.lat)),o=700/Ft.eye.k,a=(s.lon+180)/360,c=ke(s.lat),l=Ft.cities.blocks(a-o,c-o,a+o,c+o).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=l[Math.min(5,l.length-1)]??r+30;e===1&&(af=cs),oe=VM({...s,alt:Math.max(r+260,h+170)},Math.max(r+60,h*.6+r*.4),Math.floor(Dt.at.lon*1e5),e,t),si(`<b>Wave ${e}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function l3(){if(!oe)return;if(oe.state!=="on"){ls>Fp&&(oe.state==="cleared"?lf(oe.wave+1,oe.score):oe=null);return}WM(oe);for(let t=oe.bombs.length-1;t>=0;t--){const n=oe.bombs[t],i=Ft.meets(n.at),s=Ft.ground(n.at.lon,n.at.lat);if(i?.kind==="building")Ft.hit(n.at,[0,-30,0],13);else if(i||n.at.alt<s)Ft.dust.burst({at:n.at,r:9,v:[0,6,0],kind:"chips"});else if(n.age<1500)continue;oe.bombs.splice(t,1)}pe==="fly"&&b0(oe,Dt.at,18)&&(Ft.dust.burst({at:Dt.at,r:12,v:[0,0,0],kind:"chips"}),Ym("Into a saucer"));const e=oe.state;if(e!=="on"){Fp=ls+6;const t=cs-af;si(e==="cleared"?`<b>Wave ${oe.wave} is gone</b><small>${oe.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${oe.score.toLocaleString()} points, wave ${oe.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let Pl=null;function c3(){const e=Pl?Pl(Dt):fi.read(1/bn);if(pe==="fly"){for(const t of wM(Dt,e,Ft))t.type==="crash"?Ym(t.into==="ground"?"Into the ground":`Into ${be(t.name??"a landmark")}`):t.type==="smash"&&(t.strike.id!=="piece"&&Al++,Ft.hit(Dt.at,[...Dt.v],6.5));Dt.tick%(bn/Le.hz)===0&&!Dt.down&&(Le.push(Dt.at,Dt.q),Gn.push({at:Dt.at,q:Dt.q},Le.hz),Le.n>9e3&&Le.drop(3e3)),jc-=1/bn,fi.fire&&jc<=0&&(o3(),jc=.16),Dt.tick%6===0&&r3(),s3()}a3(),l3();for(const t of Ft.tick())t.type==="collapsed"&&cs++}let cn=null;function cf(e,t,n=t?.post.dye??0,i="fly"){cn={f:e,t:0,cam:new LM(e,(s,r)=>Math.max(0,Ft.ground(s,r))),k:t,back:i},pe="watch",ei(!1),It("#stopwatch").hidden=!1,It("#tools").hidden=It("#dials").hidden=!0,t&&si(`<b>${be(t.post.name)}</b><small>by ${be(t.post.by||"someone")}</small>`,4)}function jm(){const e=cn;if(cn=null,It("#stopwatch").hidden=!0,It("#tools").hidden=It("#dials").hidden=!1,Jr.visible=!1,zn.visible=!0,pe="fly",ma.reset(),e&&Math.hypot(...ii(Dt.at,wi(e.f,e.t).at))>8e3){const t=wi(e.f,0);Km(t.at,t.q)}}It("#stopwatch").onclick=jm;function Km(e,t){const n=Hn(t),i=Math.hypot(n[0],n[2])||1,s=Ne(e,-n[0]/i*420,12,-n[2]/i*420);Jl({...s,alt:Math.max(s.alt,Ft.ground(s.lon,s.lat)+30)},rs(Au(t)))}const Kr=It("#sheet");function ga(e){Kr.innerHTML=e,It("#panel").hidden=!1,pe==="fly"&&(pe="paused")}let di=null,Ks=null;function ei(e=!0){It("#panel").hidden=!0,di&&(Ft.scene.remove(di.group),di.dispose(),di=null),Ks=null,Gn.group.visible=!0,e&&pe==="paused"&&(pe="fly")}const h3=e=>`<div class="row">${dl.map((t,n)=>`<button class="dye" data-dye="${n}" aria-label="${t.name}" aria-pressed="${n===e}" style="background:linear-gradient(90deg,${t.bands.map((i,s)=>`#${i.toString(16).padStart(6,"0")} ${s*100/7}% ${(s+1)*100/7}%`).join(",")})"></button>`).join("")}</div>`;function Zm(){if(Le.seconds<3){si("Fly a little first.");return}const e=Le.flight(),t=e.n-1;let n=Math.max(0,t-60*e.hz),i=t,s=Gn.dye;ga(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${n}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${i}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${Qn.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${Qn.by}" value="${be(Mi.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${Qn.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>${h3(s)}
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let r="race";const o=a=>{i-n<20&&(a===n?n=Math.max(0,i-20):i=Math.min(t,n+20)),It("#say").classList.remove("on"),It("#la").textContent=`${((t-n)/e.hz).toFixed(0)} s ago`,It("#lb").textContent=i===t?"now":`${((t-i)/e.hz).toFixed(0)} s ago`,di&&(Ft.scene.remove(di.group),di.dispose()),di=ha.of(Lc(e,n,i),s),Ft.scene.add(di.group),Gn.group.visible=!1;const c=wi(e,a/e.hz);Ks=new _0().see(c.at,c.q,95,0),zn.userData.at=c};It("#ra").oninput=a=>{n=Number(a.target.value),o(n)},It("#rb").oninput=a=>{i=Number(a.target.value),o(i)};for(const a of Kr.querySelectorAll("[data-kind]"))a.onclick=()=>{r=a.dataset.kind,Kr.querySelectorAll("[data-kind]").forEach(c=>c.setAttribute("aria-pressed",String(c===a)))};for(const a of Kr.querySelectorAll("[data-dye]"))a.onclick=()=>{s=Number(a.dataset.dye),Mi.set("dye",String(s)),Gn.paint(s),Kr.querySelectorAll("[data-dye]").forEach(c=>c.setAttribute("aria-pressed",String(c===a))),o(i)};It("#no").onclick=()=>ei(),It("#see").onclick=()=>cf(Lc(e,n,i),null,s),It("#keep").onclick=()=>{const a=It("#rw").value;Mi.set("by",a);const c=Lc(e,n,i),l=oo(zu({kind:r,name:It("#rn").value.trim()||"A ribbon",by:a,message:It("#rm").value,dye:s,day:qm(),at:wi(c,0).at,flight:c}),!0);_i.keepPost(l.post.id,l.bytes).catch(()=>si("This browser would not store it. Copy its link to keep it.",5)),ra=l.post.id,hf(l,"Kept")},o(i)}function hf(e,t){const n=n3(e);ga(`<h2>${be(t)}: ${be(e.post.name||"a note")}</h2><p>The whole ${e.post.flight?"flight":"note"} is in its link (${(n.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${e.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),It("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(n),It("#copy").textContent="Copied"}catch{It("#copy").textContent="Could not copy"}};const i=Kr.querySelector("#send");i&&(i.onclick=()=>void navigator.share({title:"Air Con See Yell",text:e.post.name,url:n}).catch(()=>{})),It("#no").onclick=()=>ei()}function Jm(){const e={...Dt.at};ga(`<h2>Yell here</h2><p>It hangs in the air at ${Math.round(e.alt)} m, for whoever flies within 70 m of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${Qn.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${Qn.by}" value="${be(Mi.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),It("#ym").focus(),It("#no").onclick=()=>ei(),It("#keep").onclick=()=>{const t=It("#ym").value.trim(),n=It("#yw").value;if(Mi.set("by",n),!t){It("#ym").focus();return}const i=oo(zu({kind:"note",name:"",by:n,message:t,dye:Gn.dye,day:qm(),at:e,flight:null}),!0);i.found=!0,_i.keepPost(i.post.id,i.bytes).catch(()=>{}),hf(i,"Left here")}}function uf(){const e=[...ti.values()].map(n=>({k:n,d:Math.hypot(...ii(Dt.at,n.post.at))})).sort((n,i)=>n.d-i.d).slice(0,60);ga(`<h2>Ribbons and yells</h2>${e.length?`<ul>${e.map(({k:n,d:i})=>{const s=Rl.get(n.post.id);return`<li><b>${be(n.post.name||(n.found?n.post.message:"A note, not found yet"))}</b><p>${be(n.post.by||"someone")} · ${i>2e3?`${Math.round(i/1e3).toLocaleString()} km`:`${Math.round(i)} m`} away${n.course?` · ${as(n.course.par)} · ${n.post.kind}`:""}${s?` · your best ${as(s.seconds)}, ${s.off.toFixed(1)} m off`:""}</p><button data-go="${n.post.id}">${n.course?"Fly it":"Go there"}</button>${n.course?`<button data-watch="${n.post.id}">Watch</button>`:""}<button data-share="${n.post.id}">Share</button>${n.mine?`<button data-drop="${n.post.id}">Delete</button>`:""}</li>`}).join("")}</ul>`:"<p>None yet. Fly something, then press CON to keep it.</p>"}<div class="row"><button id="no">Keep flying</button></div>`),It("#no").onclick=()=>ei();const t=(n,i)=>Kr.querySelectorAll(`[data-${n}]`).forEach(s=>{s.onclick=()=>i(ti.get(s.dataset[n]))});t("go",n=>{ei(),ff(n)}),t("watch",n=>cf(n.post.flight,n)),t("share",n=>hf(n,"Share")),t("drop",n=>{ti.delete(n.post.id),rg(n),_i.dropPost(n.post.id),uf()})}function ff(e){const t=e.post.flight?wi(e.post.flight,0):{at:e.post.at,q:Dt.q};Km(t.at,t.q),Ql()}function Qm(){ga(`<h2>Air Con See Yell</h2><div class="row"><button id="else">Fly somewhere else</button><button id="pull" aria-pressed="${fi.pull}">Pull back to climb</button><button id="raid">${oe?"Call off the invasion":"Invade this city"}</button><button id="scars" aria-pressed="${$r}">Broken stays broken</button></div><p>${Al?`You have struck ${Al} times and brought down ${cs} building${cs===1?"":"s"}. `:""}${Ft.scars.count?`${Ft.scars.count} building${Ft.scars.count===1?" is":"s are"} kept broken here.`:""}</p><div class="row"><button id="mend">Mend everything</button><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${be(Cm)}. ${be(Gm)}. ${be(Rm)}. Build ${be("58ff44f · 2026-12-28 00:03Z")}</p>`),It("#no").onclick=()=>ei(),It("#else").onclick=()=>{ei(!1),eg()},It("#raid").onclick=()=>{ei(),oe?oe=null:lf()},It("#pull").onclick=e=>{fi.pull=!fi.pull,Mi.set("pull",fi.pull?"1":"0"),e.target.setAttribute("aria-pressed",String(fi.pull))},It("#scars").onclick=e=>{$r=!$r,Mi.set("scars",$r?"1":"0"),e.target.setAttribute("aria-pressed",String($r))},It("#mend").onclick=()=>{Ft.mend(),_i.dropScars(),It("#mend").textContent="Mended"}}const tg={con:Zm,see:uf,yell:Jm,menu:Qm};for(const e of document.querySelectorAll("#tools [data-do]"))e.onclick=()=>{pe==="fly"&&tg[e.dataset.do]()};fi.onKey=e=>{if(e==="Escape"){cn?jm():It("#panel").hidden?pe==="fly"&&Qm():ei();return}pe==="fly"&&(e==="KeyK"?Zm():e==="KeyO"?uf():e==="KeyY"?Jm():e==="KeyR"&&$m())};function eg(){pe="cover",It("#cover").hidden=!1,It("#hud").hidden=!0,It("#marks").hidden=!0,It("#wait").textContent=""}let pi=null;function ng(){It("#places").innerHTML=(pi?`<button class="go" data-link="1">${be(pi.post.name||"A note")}<small>${pi.post.kind==="note"?"left":"flown"} by ${be(pi.post.by||"someone")}, sent to you</small></button>`:"")+_d.map((e,t)=>`<button data-i="${t}">${e.name}<small>${e.what}</small></button>`).join("");for(const e of document.querySelectorAll("#places button"))e.onclick=()=>{if(e.dataset.link)ff(pi);else{const t=_d[Number(e.dataset.i)].at;Jl({lon:t[0],lat:t[1],alt:t[2]},rs(t[3])),Ql()}}}async function Ql(){eg(),It("#cover").classList.add("fly");const e=performance.now(),t=()=>Ft.ground_.ready(Dt.at.lon,Dt.at.lat,13),n=()=>t()&&Ft.cities.ready(Dt.at)&&Ft.cities.wanting<6&&Ft.ground_.wanting<12&&Ft.marks.waiting===0;for(;!n();){const i=(performance.now()-e)/1e3;if(It("#wait").textContent=`${t()?"Ground is here. Buildings coming":"Fetching the ground"} · ${i.toFixed(0)} s`,i>20&&t()||i>60)break;await new Promise(s=>setTimeout(s,120))}for(;Ft.ground(Dt.at.lon,Dt.at.lat)+25>Dt.at.alt||Ft.meets(Dt.at);)Dt.at.alt+=25;It("#cover").hidden=!0,It("#hud").hidden=!1,It("#marks").hidden=!1,ma.reset(),pe="fly",Pl=null}const ig=new Ae,li=new ye;function u3(){for(const e of ti.values()){const t=ii(rn.at,e.post.at),n=Math.hypot(...t),i=n<3e4&&pe!=="cover";if(e.post.flight&&(n<6e4&&!e.ribbon?(e.ribbon=ha.of(e.post.flight,e.post.dye),Ft.scene.add(e.ribbon.group)):n>9e4&&e.ribbon&&rg(e)),li.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(ig),!(i&&li.w>0&&Math.abs(li.x)<li.w&&Math.abs(li.y)<li.w&&ge?.k!==e)){e.mark&&(e.mark.hidden=!0);continue}e.mark||(e.mark=document.createElement("div"),e.mark.className="mark",e.mark.style.setProperty("--c",`#${dl[e.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),It("#marks").append(e.mark)),e.mark.hidden=!1;const r=`<b>${be(e.post.kind==="note"?e.found?e.post.message.slice(0,40):"A yell":e.post.name)}</b>${n>1e3?`${(n/1e3).toFixed(1)} km`:`${Math.round(n/10)*10} m`}`;e.mark.dataset.t!==r&&(e.mark.dataset.t=r,e.mark.innerHTML=r),e.mark.style.transform=`translate(${(li.x/li.w+1)/2*innerWidth}px,${(1-li.y/li.w)/2*innerHeight}px)`,e.mark.style.opacity=String(Math.max(.35,1-n/4e4))}}function rg(e){e.ribbon&&(Ft.scene.remove(e.ribbon.group),e.ribbon.dispose(),e.ribbon=null),ti.has(e.post.id)||(e.mark?.remove(),e.mark=null)}let du=0,Io=0,pu=60,sg=!1,og=!1,Ka=0;const Za=(e,t,n)=>{const i=Ft.eye.see(t);e.position.set(...i),e.quaternion.set(...n)};function ag(e){if(requestAnimationFrame(ag),sg)return;const t=Math.min(.25,Math.max(.001,(e-du)/1e3));du=e,lg(t)}let Kc={at:Dt.at,q:Dt.q};function lg(e){if(ls+=e,pu+=(1/e-pu)*.05,pe==="fly"||pe==="down"||pe==="watch")for(Io=Math.min(Io+e*bn,8);Io>=1;)Kc={at:{...Dt.at},q:[...Dt.q]},c3(),Io--;pe==="down"&&(Wm-=e)<=0&&$m();const t=Math.min(1,Io),n=ii(Kc.at,Dt.at),i=Math.hypot(...n)<30?Ne(Kc.at,n[0]*t,n[1]*t,n[2]*t):Dt.at,s=Dt.q;if(pe==="watch"&&cn){cn.t+=e;const r=wi(cn.f,cn.t);rn=cn.cam.see(Math.min(cn.t,fl(cn.f)),e),cn.t>fl(cn.f)+1.5&&(cn.t=0),Zc(e,r.at),Za(zn,r.at,r.q),zn.visible=!0,Jr.visible=!1}else if(pe==="cover"){Ka+=e*.05;const r=700;rn={at:{...Ne(Dt.at,Math.sin(Ka)*r,0,Math.cos(Ka)*r),alt:Math.max(Dt.at.alt+160,Ft.ground(Dt.at.lon,Dt.at.lat)+260)},q:rs(-Ka*180/Math.PI,-14),fov:60},Zc(e,Dt.at),zn.visible=!1}else{Ks?rn=Ks:pe!=="down"&&(rn=ma.see(i,s,zl(Dt),e));const r=Ft.ground(rn.at.lon,rn.at.lat);rn.at.alt<r+2&&(rn={...rn,at:{...rn.at,alt:r+2}});const o=Dt.v;Zc(e,Ne(Dt.at,o[0]*14,0,o[2]*14));const a=Ks?zn.userData.at:{at:i,q:s};if(Za(zn,a.at,a.q),zn.visible=pe!=="down",ge){const c=wi(ge.k.post.flight,ge.a.ticks/bn);if(Za(Jr,c.at,c.q),Jr.visible=ge.a.ticks/bn<ge.k.course.par,ge.k.ribbon){const l=ge.k.course;let h=0;for(;h<l.along.length-1&&l.along[h]<ge.a.along;)h++;ge.k.ribbon.mat.uniforms.uDone.value=h/ge.k.post.flight.hz,ge.k.ribbon.mat.uniforms.uGlow.value=.8}}}for(const r of js)Za(r.mesh,r.at,[r.mesh.quaternion.x,r.mesh.quaternion.y,r.mesh.quaternion.z,r.mesh.quaternion.w]);u3(),og||bi.render(Ft.scene,Dn),f3(e)}function Zc(e,t){Dn.quaternion.set(...rn.q),Math.abs(Dn.fov-rn.fov)>.01&&(Dn.fov=rn.fov*(Dn.aspect<.8?1.12:1),Dn.updateProjectionMatrix()),Dn.updateMatrixWorld(),Ft.draw(rn.at,ls,e,t),ig.multiplyMatrices(Dn.projectionMatrix,Dn.matrixWorldInverse);const n=2*Math.tan(Dn.fov*Math.PI/360)/bi.domElement.height;Vm.update(oe,Ft.eye,ls),Gn.update(Ft.eye,n),di?.update(Ft.eye,n);for(const i of ti.values())i.ribbon?.update(Ft.eye,n)}let Op=0;function f3(e){if(ls>Xm&&It("#say").classList.remove("on"),!((Op-=e)>0)&&(Op=.1,It("#speed").textContent=String(Math.round(zl(Dt)*3.6)),It("#height").textContent=Math.round(Dt.at.alt).toLocaleString(),It("#course").textContent=String(Math.round(Au(Dt.q))%360).padStart(3,"0"),It("#run").hidden=!ge&&!oe,oe&&!ge&&(It("#runname").textContent=`Wave ${oe.wave} · ${oe.score.toLocaleString()}`,It("#bar i").style.width=`${pl(oe)/oe.saucers.length*100}%`,It("#run").classList.remove("off"),It("#runline").textContent=`${pl(oe)} saucers · ${cs-af} buildings lost`),ge)){const{a:t,k:n}=ge;It("#runname").textContent=n.post.name,It("#bar i").style.width=`${t.share*100}%`,It("#run").classList.toggle("off",!t.on),It("#runline").textContent=t.on?`${as(t.ticks/bn)} of ${as(n.course.par)} · ${t.off.toFixed(0)} m off`:`Off the ribbon by ${t.off.toFixed(0)} m`}}Ft.recall=async e=>{if(!$r)return;const t=await _i.scars(e).catch(()=>null);t&&Ft.scars.merge(e,t)};async function df(){if($r){Ft.settle();for(const e of[...Ft.changed]){Ft.changed.delete(e);const t=Ft.scars.tiles.get(e);t&&await _i.keepScars(e,t).catch(()=>{})}}}setInterval(()=>void df(),8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&df()});It("#credit").textContent=`${Cm} · ${Gm} · ${Rm}`;async function d3(){const e=/[#&]r=([\w-]+)/.exec(location.hash);if(e)try{pi=oo(Mb(e[1]),!1),pi||(It("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{It("#wait").textContent="That link is damaged."}pi&&_i.keepPost(pi.post.id,pi.bytes).catch(()=>{}),await Promise.all([e3(),_i.posts().then(n=>n.forEach(i=>oo(i,!0))).catch(()=>{}),_i.best().then(n=>{Rl=n}).catch(()=>{})]),ng();const t=of.get("at")?.split(",").map(Number);t&&t.length>=2&&t.every(Number.isFinite)&&(Jl({lat:t[0],lon:t[1],alt:t[2]??300},rs(t[3]??0)),Ql())}ng();d3();requestAnimationFrame(e=>{du=e,ag(e)});of.get("test")&&Object.assign(window,{__acsy:{get plane(){return Dt},get mode(){return pe},get fps(){return pu},earth:Ft,known:ti,renderer:bi,hands:fi,rec:Le,trail:Gn,place:(e,t,n,i,s=0)=>(Jl({lat:e,lon:t,alt:n},rs(i,s)),Ql()),pause:e=>{sg=e},blind:e=>{og=e},advance:lg,setMode:e=>{pe=e},setAuto:e=>{Pl=e},acts:tg,closePanel:ei,watch:cf,toPost:ff,setView:e=>{Ks=e,e&&(zn.userData.at={at:Dt.at,q:Dt.q})},heading:rs,kAt:us,offset:ii,moved:Ne,noseOf:Hn,compass:Au,pack:zu,known_:oo,run:()=>ge,raid:()=>oe,invade:lf,placeOf:Jo,saveScars:df,stats:()=>({broken:Al,felled:cs,...Ft.wreck.counts,ms:Ft.ms,buildings:Ft.cities.buildings,cityMB:Ft.cities.bytes/1e6,triangles:bi.info.render.triangles,calls:bi.info.render.calls,ground:Ft.ground_.drawn,marks:Ft.marks.count})}});
