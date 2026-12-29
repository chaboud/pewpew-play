(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $u="180",L1=0,tf=1,k1=2,yp=1,I1=2,Qi=3,zi=0,zn=1,Ne=2,Ds=0,Ja=1,ef=2,nf=3,sf=4,wp=5,ta=100,D1=101,U1=102,N1=103,F1=104,Mp=200,_p=201,O1=202,z1=203,Il=204,mo=205,B1=206,H1=207,G1=208,V1=209,W1=210,q1=211,$1=212,X1=213,Y1=214,Rh=0,Ch=1,Ph=2,ha=3,Lh=4,kh=5,Ih=6,Dh=7,bp=0,j1=1,K1=2,Us=0,Z1=1,J1=2,Q1=3,tg=4,eg=5,ng=6,ig=7,Sp=300,sr=301,ar=302,Uh=303,Nh=304,ec=306,rr=1e3,Ps=1001,Fh=1002,Mn=1003,sg=1004,Fo=1005,Re=1006,bc=1007,gi=1008,_i=1009,Ep=1010,Tp=1011,go=1012,Xu=1013,hs=1014,ki=1015,ma=1016,Yu=1017,ju=1018,vo=1020,Ap=35902,Rp=35899,Cp=1021,Pp=1022,li=1023,xo=1026,yo=1027,ra=1028,Ku=1029,Lp=1030,Zu=1031,Ju=1033,xl=33776,yl=33777,wl=33778,Ml=33779,Oh=35840,zh=35841,Bh=35842,Hh=35843,Gh=36196,Vh=37492,Wh=37496,qh=37808,$h=37809,Xh=37810,Yh=37811,jh=37812,Kh=37813,Zh=37814,Jh=37815,Qh=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,au=36492,ru=36494,ou=36495,lu=36283,cu=36284,hu=36285,uu=36286,ag=3200,rg=3201,og=0,lg=1,Ts="",Nn="srgb",ua="srgb-linear",Dl="linear",xe="srgb",ya=7680,af=519,cg=512,hg=513,ug=514,Qu=515,fg=516,dg=517,pg=518,mg=519,rf=35044,or=35048,ze="300 es",Ii=2e3,Ul=2001;class yr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sc=Math.PI/180,fu=180/Math.PI;function To(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function gg(i,t){return(i%t+t)%t}function Ec(i,t,e){return(1-e)*i+e*t}function Cr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*v,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const b=Math.sqrt(x),S=Math.atan2(b,p*w);m=Math.sin(m*S)/b,o=Math.sin(o*S)/b}const y=o*w;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(a/2),f=c(n/2),d=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(r-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-s)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tc=new B,of=new wr;class Jt{constructor(t,e,n,s,a,r,o,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],w=s[1],x=s[4],y=s[7],b=s[2],S=s[5],E=s[8];return a[0]=r*v+o*w+c*b,a[3]=r*m+o*x+c*S,a[6]=r*p+o*y+c*E,a[1]=l*v+h*w+u*b,a[4]=l*m+h*x+u*S,a[7]=l*p+h*y+u*E,a[2]=f*v+d*w+g*b,a[5]=f*m+d*x+g*S,a[8]=f*p+d*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,f=o*c-h*a,d=l*a-r*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*r)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*a-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ac=new Jt;function kp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vg(){const i=Nl("canvas");return i.style.display="block",i}const lf={};function wo(i){i in lf||(lf[i]=!0,console.warn(i))}function xg(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const cf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){const i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xe&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=Qa(s.r),s.g=Qa(s.g),s.b=Qa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Dl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:t,whitePoint:n,transfer:Dl,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}const ue=yg();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wa;class wg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wa===void 0&&(wa=Nl("canvas")),wa.width=t.width,wa.height=t.height;const s=wa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=wa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=as(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mg=0;class t0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=To(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Rc(s[r].image)):a.push(Rc(s[r]))}else a=Rc(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _g=0;const Cc=new B;class _n extends yr{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,n=Ps,s=Ps,a=Re,r=gi,o=li,c=_i,l=_n.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=To(),this.name="",this.source=new t0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Fh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Fh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Sp;_n.DEFAULT_ANISOTROPY=1;class Kt{constructor(t=0,e=0,n=0,s=1){Kt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(d+1)/2,b=(p+1)/2,S=(h+f)/4,E=(u+v)/4,R=(g+m)/4;return x>y&&x>b?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=S/n,a=E/n):y>b?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=S/s,a=R/s):b<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(b),n=E/a,s=R/a),this.set(n,s,a,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bg extends yr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e);const s={width:t,height:e,depth:n.depth},a=new _n(s);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new t0(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends bg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ip extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class du extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ui):ui.fromBufferAttribute(a,r),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),zo.subVectors(this.max,Pr),Ma.subVectors(t.a,Pr),_a.subVectors(t.b,Pr),ba.subVectors(t.c,Pr),ms.subVectors(_a,Ma),gs.subVectors(ba,_a),Ws.subVectors(Ma,ba);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ws.z,Ws.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ws.z,0,-Ws.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ws.y,Ws.x,0];return!Pc(e,Ma,_a,ba,zo)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,Ma,_a,ba,zo))?!1:(Bo.crossVectors(ms,gs),e=[Bo.x,Bo.y,Bo.z],Pc(e,Ma,_a,ba,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vi=[new B,new B,new B,new B,new B,new B,new B,new B],ui=new B,Oo=new Ao,Ma=new B,_a=new B,ba=new B,ms=new B,gs=new B,Ws=new B,Pr=new B,zo=new B,Bo=new B,qs=new B;function Pc(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){qs.fromArray(i,a);const o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=t.dot(qs),l=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Sg=new Ao,Lr=new B,Lc=new B;class ga{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sg.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);const e=Lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Lc)),this.expandByPoint(Lr.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Wi=new B,kc=new B,Ho=new B,vs=new B,Ic=new B,Go=new B,Dc=new B;class Eg{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),vs.copy(this.origin).sub(kc);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ho),o=vs.dot(this.direction),c=-vs.dot(Ho),l=vs.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*c-o,f=r*o-c,g=a*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*c)+l}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-a,-c),a),d=f*(f+2*c)+l):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(Ho,f),d}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);const n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,a){Ic.subVectors(e,t),Go.subVectors(n,t),Dc.crossVectors(Ic,Go);let r=this.direction.dot(Dc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;vs.subVectors(this.origin,t);const c=o*this.direction.dot(Go.crossVectors(vs,Go));if(c<0)return null;const l=o*this.direction.dot(Ic.cross(vs));if(l<0||c+l>r)return null;const h=-o*vs.dot(Dc);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,n,s,a,r,o,c,l,h,u,f,d,g,v,m){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,u,f,d,g,v,m)}set(t,e,n,s,a,r,o,c,l,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Sa.setFromMatrixColumn(t,0).length(),a=1/Sa.setFromMatrixColumn(t,1).length(),r=1/Sa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*c,d=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tg,t,Ag)}lookAt(t,e,n){const s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),xs.crossVectors(n,Wn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),xs.crossVectors(n,Wn)),xs.normalize(),Vo.crossVectors(Wn,xs),s[0]=xs.x,s[4]=Vo.x,s[8]=Wn.x,s[1]=xs.y,s[5]=Vo.y,s[9]=Wn.y,s[2]=xs.z,s[6]=Vo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],w=n[3],x=n[7],y=n[11],b=n[15],S=s[0],E=s[4],R=s[8],_=s[12],M=s[1],T=s[5],P=s[9],k=s[13],N=s[2],H=s[6],F=s[10],z=s[14],U=s[3],W=s[7],X=s[11],J=s[15];return a[0]=r*S+o*M+c*N+l*U,a[4]=r*E+o*T+c*H+l*W,a[8]=r*R+o*P+c*F+l*X,a[12]=r*_+o*k+c*z+l*J,a[1]=h*S+u*M+f*N+d*U,a[5]=h*E+u*T+f*H+d*W,a[9]=h*R+u*P+f*F+d*X,a[13]=h*_+u*k+f*z+d*J,a[2]=g*S+v*M+m*N+p*U,a[6]=g*E+v*T+m*H+p*W,a[10]=g*R+v*P+m*F+p*X,a[14]=g*_+v*k+m*z+p*J,a[3]=w*S+x*M+y*N+b*U,a[7]=w*E+x*T+y*H+b*W,a[11]=w*R+x*P+y*F+b*X,a[15]=w*_+x*k+y*z+b*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*c*u-s*l*u-a*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+a*r*f-s*r*d+s*l*h-a*c*h)+m*(+e*l*u-e*o*d-a*r*u+n*r*d+a*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*r*u-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],w=u*m*l-v*f*l+v*c*d-o*m*d-u*c*p+o*f*p,x=g*f*l-h*m*l-g*c*d+r*m*d+h*c*p-r*f*p,y=h*v*l-g*u*l+g*o*d-r*v*d-h*o*p+r*u*p,b=g*u*c-h*v*c-g*o*f+r*v*f+h*o*m-r*u*m,S=e*w+n*x+s*y+a*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=w*E,t[1]=(v*f*a-u*m*a-v*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*a-v*c*a+v*s*l-n*m*l-o*s*p+n*c*p)*E,t[3]=(u*c*a-o*f*a-u*s*l+n*f*l+o*s*d-n*c*d)*E,t[4]=x*E,t[5]=(h*m*a-g*f*a+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*c*a-r*m*a-g*s*l+e*m*l+r*s*p-e*c*p)*E,t[7]=(r*f*a-h*c*a+h*s*l-e*f*l-r*s*d+e*c*d)*E,t[8]=y*E,t[9]=(g*u*a-h*v*a-g*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(r*v*a-g*o*a+g*n*l-e*v*l-r*n*p+e*o*p)*E,t[11]=(h*o*a-r*u*a-h*n*l+e*u*l+r*n*d-e*o*d)*E,t[12]=b*E,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-r*v*s-g*n*c+e*v*c+r*n*m-e*o*m)*E,t[15]=(r*u*s-h*o*s+h*n*c-e*u*c-r*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,f=a*l,d=a*h,g=a*u,v=r*h,m=r*u,p=o*u,w=c*l,x=c*h,y=c*u,b=n.x,S=n.y,E=n.z;return s[0]=(1-(v+p))*b,s[1]=(d+y)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-w)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Sa.set(s[0],s[1],s[2]).length();const r=Sa.set(s[4],s[5],s[6]).length(),o=Sa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);const l=1/a,h=1/r,u=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Ii,c=!1){const l=this.elements,h=2*a/(e-t),u=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(c)g=a/(r-a),v=r*a/(r-a);else if(o===Ii)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Ul)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Ii,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(c)g=1/(r-a),v=r/(r-a);else if(o===Ii)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===Ul)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Sa=new B,fi=new Se,Tg=new B(0,0,0),Ag=new B(1,1,1),xs=new B,Vo=new B,Wn=new B,uf=new Se,ff=new wr;class us{constructor(t=0,e=0,n=0,s=us.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}us.DEFAULT_ORDER="XYZ";class Dp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rg=0;const df=new B,Ea=new wr,qi=new Se,Wo=new B,kr=new B,Cg=new B,Pg=new wr,pf=new B(1,0,0),mf=new B(0,1,0),gf=new B(0,0,1),vf={type:"added"},Lg={type:"removed"},Ta={type:"childadded",child:null},Uc={type:"childremoved",child:null};class Zn extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zn.DEFAULT_UP.clone();const t=new B,e=new us,n=new wr,s=new B(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ea.setFromAxisAngle(t,e),this.quaternion.multiply(Ea),this}rotateOnWorldAxis(t,e){return Ea.setFromAxisAngle(t,e),this.quaternion.premultiply(Ea),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(kr,Wo,this.up):qi.lookAt(Wo,kr,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Ea.setFromRotationMatrix(qi),this.quaternion.premultiply(Ea.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lg),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,Cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Zn.DEFAULT_UP=new B(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new B,$i=new B,Nc=new B,Xi=new B,Aa=new B,Ra=new B,xf=new B,Fc=new B,Oc=new B,zc=new B,Bc=new Kt,Hc=new Kt,Gc=new Kt;class mi{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){di.subVectors(s,e),$i.subVectors(n,e),Nc.subVectors(t,e);const r=di.dot(di),o=di.dot($i),c=di.dot(Nc),l=$i.dot($i),h=$i.dot(Nc),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(r*h-o*c)*f;return a.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Xi.x),c.addScaledVector(r,Xi.y),c.addScaledVector(o,Xi.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return Bc.setScalar(0),Hc.setScalar(0),Gc.setScalar(0),Bc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Bc,a.x),r.addScaledVector(Hc,a.y),r.addScaledVector(Gc,a.z),r}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),$i.subVectors(t,e),di.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),di.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return mi.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Aa.subVectors(s,n),Ra.subVectors(a,n),Fc.subVectors(t,n);const c=Aa.dot(Fc),l=Ra.dot(Fc);if(c<=0&&l<=0)return e.copy(n);Oc.subVectors(t,s);const h=Aa.dot(Oc),u=Ra.dot(Oc);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Aa,r);zc.subVectors(t,a);const d=Aa.dot(zc),g=Ra.dot(zc);if(g>=0&&d<=g)return e.copy(a);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ra,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return xf.subVectors(a,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(xf,o);const p=1/(m+v+f);return r=v*p,o=f*p,e.copy(n).addScaledVector(Aa,r).addScaledVector(Ra,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=gg(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Vc(r,a,t+1/3),this.g=Vc(r,a,t),this.b=Vc(r,a,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){const n=Up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Qa(t.r),this.g=Qa(t.g),this.b=Qa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return ue.workingToColorSpace(pn.copy(this),t),Math.round(se(pn.r*255,0,255))*65536+Math.round(se(pn.g*255,0,255))*256+Math.round(se(pn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,a=pn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Nn){ue.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(qo);const n=Ec(ys.h,qo.h,e),s=Ec(ys.s,qo.s,e),a=Ec(ys.l,qo.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new pe;pe.NAMES=Up;let kg=0;class nc extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=To(),this.name="",this.type="Material",this.blending=Ja,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=mo,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ja&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==ta&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ha&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ya&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ya&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ya&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class so extends nc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new B,$o=new Ht;let Ig=0;class ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=In(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array),a=In(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rf&&(t.usage=this.usage),t}}class Np extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fp extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Dg=0;const ni=new Se,Wc=new Zn,Ca=new B,qn=new Ao,Ir=new Ao,en=new B;class ge extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?Fp:Np)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];qn.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ga);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(qn.min,Ir.min),qn.expandByPoint(en),en.addVectors(qn.max,Ir.max),qn.expandByPoint(en)):(qn.expandByPoint(Ir.min),qn.expandByPoint(Ir.max))}qn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)en.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(en));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)en.fromBufferAttribute(o,l),c&&(Ca.fromBufferAttribute(t,l),en.add(Ca)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new B,c[R]=new B;const l=new B,h=new B,u=new B,f=new Ht,d=new Ht,g=new Ht,v=new B,m=new B;function p(R,_,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,M),f.fromBufferAttribute(a,R),d.fromBufferAttribute(a,_),g.fromBufferAttribute(a,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),o[R].add(v),o[_].add(v),o[M].add(v),c[R].add(m),c[_].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,_=w.length;R<_;++R){const M=w[R],T=M.start,P=M.count;for(let k=T,N=T+P;k<N;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new B,y=new B,b=new B,S=new B;function E(R){b.fromBufferAttribute(s,R),S.copy(b);const _=o[R];x.copy(_),x.sub(b.multiplyScalar(b.dot(_))).normalize(),y.crossVectors(S,_);const T=y.dot(c[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,T)}for(let R=0,_=w.length;R<_;++R){const M=w[R],T=M.start,P=M.count;for(let k=T,N=T+P;k<N;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,a=new B,r=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yf=new Se,$s=new Eg,Xo=new ga,wf=new B,Yo=new B,jo=new B,Ko=new B,qc=new B,Zo=new B,Mf=new B,Jo=new B;class Zt extends Zn{constructor(t=new ge,e=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Zo.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(qc.fromBufferAttribute(u,t),r?Zo.addScaledVector(qc,h):Zo.addScaledVector(qc.sub(e),h))}e.add(Zo)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(a),$s.copy(t.ray).recast(t.near),!(Xo.containsPoint($s.origin)===!1&&($s.intersectSphere(Xo,wf)===null||$s.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(yf.copy(a).invert(),$s.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,b=x;y<b;y+=3){const S=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);s=Qo(this,p,t,n,l,h,u,S,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=Qo(this,r,t,n,l,h,u,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,b=x;y<b;y+=3){const S=y,E=y+1,R=y+2;s=Qo(this,p,t,n,l,h,u,S,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=m,x=m+1,y=m+2;s=Qo(this,r,t,n,l,h,u,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ug(i,t,e,n,s,a,r,o){let c;if(t.side===zn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===zi,o),c===null)return null;Jo.copy(o),Jo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Jo);return l<e.near||l>e.far?null:{distance:l,point:Jo.clone(),object:i}}function Qo(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Yo),i.getVertexPosition(c,jo),i.getVertexPosition(l,Ko);const h=Ug(i,t,e,n,Yo,jo,Ko,Mf);if(h){const u=new B;mi.getBarycoord(Mf,Yo,jo,Ko,u),s&&(h.uv=mi.getInterpolatedAttribute(s,o,c,l,u,new Ht)),a&&(h.uv1=mi.getInterpolatedAttribute(a,o,c,l,u,new Ht)),r&&(h.normal=mi.getInterpolatedAttribute(r,o,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new B,materialIndex:0};mi.getNormal(Yo,jo,Ko,f.normal),h.face=f,h.barycoord=u}return h}class Mr extends ge{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(v,m,p,w,x,y,b,S,E,R,_){const M=y/E,T=b/R,P=y/2,k=b/2,N=S/2,H=E+1,F=R+1;let z=0,U=0;const W=new B;for(let X=0;X<F;X++){const J=X*T-k;for(let ut=0;ut<H;ut++){const ht=ut*M-P;W[v]=ht*w,W[m]=J*x,W[p]=N,l.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ut/E),u.push(1-X/R),z+=1}}for(let X=0;X<R;X++)for(let J=0;J<E;J++){const ut=f+J+H*X,ht=f+J+H*(X+1),Lt=f+(J+1)+H*(X+1),yt=f+(J+1)+H*X;c.push(ut,ht,yt),c.push(ht,Lt,yt),U+=6}o.addGroup(d,U,_),d+=U,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function lr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Sn(i){const t={};for(let e=0;e<i.length;e++){const n=lr(i[e]);for(const s in n)t[s]=n[s]}return t}function Ng(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Op(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Fg={clone:lr,merge:Sn};var Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fs extends nc{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class e0 extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ws=new B,_f=new Ht,bf=new Ht;class Yn extends e0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fu*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,_f,bf),e.subVectors(bf,_f)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pa=-90,La=1;class Bg extends Zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yn(Pa,La,t,e);s.layers=this.layers,this.add(s);const a=new Yn(Pa,La,t,e);a.layers=this.layers,this.add(a);const r=new Yn(Pa,La,t,e);r.layers=this.layers,this.add(r);const o=new Yn(Pa,La,t,e);o.layers=this.layers,this.add(o);const c=new Yn(Pa,La,t,e);c.layers=this.layers,this.add(c);const l=new Yn(Pa,La,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ul)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class zp extends _n{constructor(t=[],e=sr,n,s,a,r,o,c,l,h){super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hg extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mr(5,5,5),a=new fs({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Ds});a.uniforms.tEquirect.value=e;const r=new Zt(s,a),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Re),new Bg(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class fn extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gg={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pu extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rs extends _n{constructor(t=null,e=1,n=1,s,a,r,o,c,l=Mn,h=Mn,u,f){super(null,r,o,c,l,h,s,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xc=new B,Vg=new B,Wg=new Jt;class Zs{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Xc.subVectors(n,e).cross(Vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wg.getNormalMatrix(t),s=this.coplanarPoint(Xc).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new ga,qg=new Ht(.5,.5),tl=new B;class Bp{constructor(t=new Zs,e=new Zs,n=new Zs,s=new Zs,a=new Zs,r=new Zs){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],f=a[6],d=a[7],g=a[8],v=a[9],m=a[10],p=a[11],w=a[12],x=a[13],y=a[14],b=a[15];if(s[0].setComponents(l-r,d-h,p-g,b-w).normalize(),s[1].setComponents(l+r,d+h,p+g,b+w).normalize(),s[2].setComponents(l+o,d+u,p+v,b+x).normalize(),s[3].setComponents(l-o,d-u,p-v,b-x).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,b-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-y).normalize(),e===Ii)s[5].setComponents(l+c,d+f,p+m,b+y).normalize();else if(e===Ul)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);const e=qg.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ic extends _n{constructor(t,e,n=hs,s,a,r,o=Mn,c=Mn,l,h=xo,u=1){if(h!==xo&&h!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new t0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Hp extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class n0 extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new B,h=new Ht;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class i0 extends ge{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function w(){const y=new B,b=new B;let S=0;const E=(e-t)/n;for(let R=0;R<=a;R++){const _=[],M=R/a,T=M*(e-t)+t;for(let P=0;P<=s;P++){const k=P/s,N=k*c+o,H=Math.sin(N),F=Math.cos(N);b.x=T*H,b.y=-M*n+m,b.z=T*F,u.push(b.x,b.y,b.z),y.set(H,E,F).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-M),_.push(g++)}v.push(_)}for(let R=0;R<s;R++)for(let _=0;_<a;_++){const M=v[_][R],T=v[_+1][R],P=v[_+1][R+1],k=v[_][R+1];(t>0||_!==0)&&(h.push(M,T,k),S+=3),(e>0||_!==a-1)&&(h.push(T,P,k),S+=3)}l.addGroup(p,S,0),p+=S}function x(y){const b=g,S=new Ht,E=new B;let R=0;const _=y===!0?t:e,M=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const T=g;for(let P=0;P<=s;P++){const N=P/s*c+o,H=Math.cos(N),F=Math.sin(N);E.x=_*F,E.y=m*M,E.z=_*H,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=H*.5+.5,S.y=F*.5*M+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){const k=b+P,N=T+P;y===!0?h.push(N,N+1,k):h.push(N+1,N,k),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class s0 extends i0{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new s0(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class a0 extends ge{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new B,f=new Ht,d=new B,g=new B,v=new B;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let w=0;w<=e;w++){const x=n+w*h*s,y=Math.sin(x),b=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*b,r.push(u.x,u.y,u.z),f.x=w/e,f.y=S/(t.length-1),o.push(f.x,f.y);const E=c[3*S+0]*y,R=c[3*S+1],_=c[3*S+0]*b;l.push(E,R,_)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const y=x+w*t.length,b=y,S=y+t.length,E=y+t.length+1,R=y+1;a.push(b,S,R),a.push(E,R,S)}this.setIndex(a),this.setAttribute("position",new ae(r,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a0(t.points,t.segments,t.phiStart,t.phiLength)}}class _r extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const w=p*f-r;for(let x=0;x<l;x++){const y=x*u-a;g.push(y,-w,0),v.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){const x=w+l*p,y=w+l*(p+1),b=w+1+l*(p+1),S=w+1+l*p;d.push(x,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.width,t.height,t.widthSegments,t.heightSegments)}}class r0 extends ge{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new B,f=new B,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){const S=b/e;u.x=-t*Math.cos(s+S*a)*Math.sin(r+x*o),u.y=t*Math.cos(r+x*o),u.z=t*Math.sin(s+S*a)*Math.sin(r+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+y,1-x),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],y=h[p][w],b=h[p+1][w],S=h[p+1][w+1];(p!==0||r>0)&&d.push(x,y,S),(p!==n-1||c<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class We extends fs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $g extends nc{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xg extends nc{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class o0 extends e0{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Os extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Yg extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Sf(i,t,e,n){const s=jg(n);switch(e){case Cp:return i*t;case ra:return i*t/s.components*s.byteLength;case Ku:return i*t/s.components*s.byteLength;case Lp:return i*t*2/s.components*s.byteLength;case Zu:return i*t*2/s.components*s.byteLength;case Pp:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case Ju:return i*t*4/s.components*s.byteLength;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zh:case Hh:return Math.max(i,16)*Math.max(t,8)/4;case Oh:case Bh:return Math.max(i,8)*Math.max(t,8)/2;case Gh:case Vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $h:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case au:case ru:case ou:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lu:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hu:case uu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(i){switch(i){case _i:case Ep:return{byteLength:1,components:1};case go:case Tp:case ma:return{byteLength:2,components:1};case Yu:case ju:return{byteLength:2,components:4};case hs:case Xu:case ki:return{byteLength:4,components:1};case Ap:case Rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$u}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$u);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gp(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Kg(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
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
#endif`,sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hv=`#ifdef USE_IRIDESCENCE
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
#endif`,uv=`#ifdef USE_BUMPMAP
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wv=`#define PI 3.141592653589793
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
} // validated`,Mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_v=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,jv=`struct PhysicalMaterial {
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
}`,Kv=`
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r2=`#if defined( USE_POINTS_UV )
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
#endif`,o2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`#ifdef USE_MORPHTARGETS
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
#endif`,d2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y2=`#ifdef USE_NORMALMAP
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
#endif`,w2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U2=`float getShadowMask() {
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
}`,N2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F2=`#ifdef USE_SKINNING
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
#endif`,O2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z2=`#ifdef USE_SKINNING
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
#endif`,B2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W2=`#ifdef USE_TRANSMISSION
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
#endif`,q2=`#ifdef USE_TRANSMISSION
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
#endif`,$2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z2=`uniform sampler2D t2D;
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
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,bx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:Qg,alphamap_pars_fragment:tv,alphatest_fragment:ev,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:sv,batching_pars_vertex:av,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:hv,bumpmap_pars_fragment:uv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:dv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:gv,color_pars_fragment:vv,color_pars_vertex:xv,color_vertex:yv,common:wv,cube_uv_reflection_fragment:Mv,defaultnormal_vertex:_v,displacementmap_pars_vertex:bv,displacementmap_vertex:Sv,emissivemap_fragment:Ev,emissivemap_pars_fragment:Tv,colorspace_fragment:Av,colorspace_pars_fragment:Rv,envmap_fragment:Cv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Lv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:Vv,envmap_vertex:Iv,fog_vertex:Dv,fog_pars_vertex:Uv,fog_fragment:Nv,fog_pars_fragment:Fv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:zv,lights_lambert_fragment:Bv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Gv,lights_toon_fragment:Wv,lights_toon_pars_fragment:qv,lights_phong_fragment:$v,lights_phong_pars_fragment:Xv,lights_physical_fragment:Yv,lights_physical_pars_fragment:jv,lights_fragment_begin:Kv,lights_fragment_maps:Zv,lights_fragment_end:Jv,logdepthbuf_fragment:Qv,logdepthbuf_pars_fragment:t2,logdepthbuf_pars_vertex:e2,logdepthbuf_vertex:n2,map_fragment:i2,map_pars_fragment:s2,map_particle_fragment:a2,map_particle_pars_fragment:r2,metalnessmap_fragment:o2,metalnessmap_pars_fragment:l2,morphinstance_vertex:c2,morphcolor_vertex:h2,morphnormal_vertex:u2,morphtarget_pars_vertex:f2,morphtarget_vertex:d2,normal_fragment_begin:p2,normal_fragment_maps:m2,normal_pars_fragment:g2,normal_pars_vertex:v2,normal_vertex:x2,normalmap_pars_fragment:y2,clearcoat_normal_fragment_begin:w2,clearcoat_normal_fragment_maps:M2,clearcoat_pars_fragment:_2,iridescence_pars_fragment:b2,opaque_fragment:S2,packing:E2,premultiplied_alpha_fragment:T2,project_vertex:A2,dithering_fragment:R2,dithering_pars_fragment:C2,roughnessmap_fragment:P2,roughnessmap_pars_fragment:L2,shadowmap_pars_fragment:k2,shadowmap_pars_vertex:I2,shadowmap_vertex:D2,shadowmask_pars_fragment:U2,skinbase_vertex:N2,skinning_pars_vertex:F2,skinning_vertex:O2,skinnormal_vertex:z2,specularmap_fragment:B2,specularmap_pars_fragment:H2,tonemapping_fragment:G2,tonemapping_pars_fragment:V2,transmission_fragment:W2,transmission_pars_fragment:q2,uv_pars_fragment:$2,uv_pars_vertex:X2,uv_vertex:Y2,worldpos_vertex:j2,background_vert:K2,background_frag:Z2,backgroundCube_vert:J2,backgroundCube_frag:Q2,cube_vert:tx,cube_frag:ex,depth_vert:nx,depth_frag:ix,distanceRGBA_vert:sx,distanceRGBA_frag:ax,equirect_vert:rx,equirect_frag:ox,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:fx,meshlambert_frag:dx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:vx,meshphong_vert:xx,meshphong_frag:yx,meshphysical_vert:wx,meshphysical_frag:Mx,meshtoon_vert:_x,meshtoon_frag:bx,points_vert:Sx,points_frag:Ex,shadow_vert:Tx,shadow_frag:Ax,sprite_vert:Rx,sprite_frag:Cx},gt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ri={basic:{uniforms:Sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Sn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Sn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Sn([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Sn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Sn([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Sn([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Sn([gt.common,gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Sn([gt.lights,gt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ri.physical={uniforms:Sn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const el={r:0,b:0,g:0},Ys=new us,Px=new Se;function Lx(i,t,e,n,s,a,r){const o=new pe(0);let c=a===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const b=g(x);b===null?p(o,c):b&&b.isColor&&(p(b,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===ec)?(h===void 0&&(h=new Zt(new Mr(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:lr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ys.copy(y.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(Ys)),h.material.toneMapped=ue.getTransfer(b.colorSpace)!==xe,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Zt(new _r(2,2),new fs({name:"BackgroundMaterial",uniforms:lr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(el,Op(i)),n.buffers.color.setClear(el.r,el.g,el.b,y,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:v,addToRenderList:m,dispose:w}}function kx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(M,T,P,k,N){let H=!1;const F=u(k,P,T);a!==F&&(a=F,l(a.object)),H=d(M,k,P,N),H&&g(M,k,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(M,T,P,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,P){const k=P.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let H=N[T.id];H===void 0&&(H={},N[T.id]=H);let F=H[k];return F===void 0&&(F=f(c()),H[k]=F),F}function f(M){const T=[],P=[],k=[];for(let N=0;N<e;N++)T[N]=0,P[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,T,P,k){const N=a.attributes,H=T.attributes;let F=0;const z=P.getAttributes();for(const U in z)if(z[U].location>=0){const X=N[U];let J=H[U];if(J===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;F++}return a.attributesNum!==F||a.index!==k}function g(M,T,P,k){const N={},H=T.attributes;let F=0;const z=P.getAttributes();for(const U in z)if(z[U].location>=0){let X=H[U];X===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));const J={};J.attribute=X,X&&X.data&&(J.data=X.data),N[U]=J,F++}a.attributes=N,a.attributesNum=F,a.index=k}function v(){const M=a.newAttributes;for(let T=0,P=M.length;T<P;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){const P=a.newAttributes,k=a.enabledAttributes,N=a.attributeDivisors;P[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),N[M]!==T&&(i.vertexAttribDivisor(M,T),N[M]=T)}function w(){const M=a.newAttributes,T=a.enabledAttributes;for(let P=0,k=T.length;P<k;P++)T[P]!==M[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function x(M,T,P,k,N,H,F){F===!0?i.vertexAttribIPointer(M,T,P,N,H):i.vertexAttribPointer(M,T,P,k,N,H)}function y(M,T,P,k){v();const N=k.attributes,H=P.getAttributes(),F=T.defaultAttributeValues;for(const z in H){const U=H[z];if(U.location>=0){let W=N[z];if(W===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const X=W.normalized,J=W.itemSize,ut=t.get(W);if(ut===void 0)continue;const ht=ut.buffer,Lt=ut.type,yt=ut.bytesPerElement,Y=Lt===i.INT||Lt===i.UNSIGNED_INT||W.gpuType===Xu;if(W.isInterleavedBufferAttribute){const Q=W.data,dt=Q.stride,At=W.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<U.locationSize;mt++)p(U.location+mt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<U.locationSize;mt++)m(U.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let mt=0;mt<U.locationSize;mt++)x(U.location+mt,J/U.locationSize,Lt,X,dt*yt,(At+J/U.locationSize*mt)*yt,Y)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)p(U.location+Q,W.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Q=0;Q<U.locationSize;Q++)x(U.location+Q,J/U.locationSize,Lt,X,J*yt,J/U.locationSize*Q*yt,Y)}}else if(F!==void 0){const X=F[z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}w()}function b(){R();for(const M in n){const T=n[M];for(const P in T){const k=T[P];for(const N in k)h(k[N].object),delete k[N];delete T[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const P in T){const k=T[P];for(const N in k)h(k[N].object),delete k[N];delete T[P]}delete n[M.id]}function E(M){for(const T in n){const P=n[T];if(P[M.id]===void 0)continue;const k=P[M.id];for(const N in k)h(k[N].object),delete k[N];delete P[M.id]}}function R(){_(),r=!0,a!==s&&(a=s,l(a.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Ix(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Dx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==li&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===ma&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==_i&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ki&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function Ux(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Zs,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):l();else{const w=a?0:n,x=w*4;let y=p.clippingState||null;c.value=y,y=h(g,f,x,d);for(let b=0;b!==x;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)r.copy(u[x]).applyMatrix4(w,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Nx(i){let t=new WeakMap;function e(r,o){return o===Uh?r.mapping=sr:o===Nh&&(r.mapping=ar),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Uh||o===Nh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Hg(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const Va=4,Ef=[.125,.215,.35,.446,.526,.582],ea=20,Yc=new o0,Tf=new pe;let jc=null,Kc=0,Zc=0,Jc=!1;const Js=(1+Math.sqrt(5))/2,ka=1/Js,Af=[new B(-Js,ka,0),new B(Js,ka,0),new B(-ka,0,Js),new B(ka,0,Js),new B(0,Js,-ka),new B(0,Js,ka),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Fx=new B;class Rf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Fx}=a;jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jc,Kc,Zc),this._renderer.xr.enabled=Jc,t.scissorTest=!1,nl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:ma,format:li,colorSpace:ua,depthBuffer:!1},s=Cf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(a)),this._blurMaterial=zx(a,t,e)}return s}_compileMaterial(t){const e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,s,a){const c=new Yn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Tf),u.toneMapping=Us,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new so({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),m=new Zt(new Mr,v);let p=!1;const w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,p=!0):(v.color.copy(Tf),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(c.up.set(0,l[x],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[x],a.y,a.z)):y===1?(c.up.set(0,0,l[x]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[x],a.z)):(c.up.set(0,l[x],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[x]));const b=this._cubeSize;nl(s,y*b,x>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===sr||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Zt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;nl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Yc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Af[(s-a-1)%Af.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Zt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*ea-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):ea;m>ea&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ea}`);const p=[];let w=0;for(let E=0;E<ea;++E){const R=E/v,_=Math.exp(-R*R/2);p.push(_),E===0?w+=_:E<m&&(w+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const y=this._sizeLods[s],b=3*y*(s>x-Va?s-x+Va:0),S=4*(this._cubeSize-y);nl(e,b,S,3*y,2*y),c.setRenderTarget(e),c.render(u,Yc)}}function Ox(i){const t=[],e=[],n=[];let s=i;const a=i-Va+1+Ef.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-Va?c=Ef[r-i+Va-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,R=S>2?0:-1,_=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];w.set(_,v*g*S),x.set(f,m*g*S);const M=[S,S,S,S,S,S];y.set(M,p*g*S)}const b=new ge;b.setAttribute("position",new ee(w,v)),b.setAttribute("uv",new ee(x,m)),b.setAttribute("faceIndex",new ee(y,p)),t.push(b),s>Va&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cf(i,t,e){const n=new Bn(i,t,e);return n.texture.mapping=ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zx(i,t,e){const n=new Float32Array(ea),s=new B(0,1,0);return new fs({name:"SphericalGaussianBlur",defines:{n:ea,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:l0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Pf(){return new fs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:l0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Lf(){return new fs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:l0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function l0(){return`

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
	`}function Bx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Uh||c===Nh,h=c===sr||c===ar;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Rf(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Rf(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Hx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&wo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gx(i,t,e,n){const s={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let x=0,y=w.length;x<y;x+=3){const b=w[x+0],S=w[x+1],E=w[x+2];f.push(b,S,S,E,E,b)}}else if(g!==void 0){const w=g.array;v=g.version;for(let x=0,y=w.length/3-1;x<y;x+=3){const b=x+0,S=x+1,E=x+2;f.push(b,S,S,E,E,b)}}else return;const m=new(kp(f)?Fp:Np)(f,1);m.version=v;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Vx(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,a,f*r),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,a,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/r,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,a,f,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,t,e){const n=new WeakMap,s=new Kt;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let _=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*b*4*u),E=new Ip(S,y,b,u);E.type=ki,E.needsUpdate=!0;const R=x*4;for(let M=0;M<u;M++){const T=m[M],P=p[M],k=w[M],N=y*b*4*M;for(let H=0;H<T.count;H++){const F=H*R;d===!0&&(s.fromBufferAttribute(T,H),S[N+F+0]=s.x,S[N+F+1]=s.y,S[N+F+2]=s.z,S[N+F+3]=0),g===!0&&(s.fromBufferAttribute(P,H),S[N+F+4]=s.x,S[N+F+5]=s.y,S[N+F+6]=s.z,S[N+F+7]=0),v===!0&&(s.fromBufferAttribute(k,H),S[N+F+8]=s.x,S[N+F+9]=s.y,S[N+F+10]=s.z,S[N+F+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Ht(y,b)},n.set(o,f),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function $x(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}const Vp=new _n,kf=new ic(1,1),Wp=new Ip,qp=new du,$p=new zp,If=[],Df=[],Uf=new Float32Array(16),Nf=new Float32Array(9),Ff=new Float32Array(4);function br(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=If[s];if(a===void 0&&(a=new Float32Array(s),If[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function jx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function Kx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function Zx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),tn(e,n)}}function Jx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Nf.set(n),i.uniformMatrix3fv(this.addr,!1,Nf),tn(e,n)}}function Qx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),tn(e,n)}}function ty(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ey(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function ny(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function iy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function sy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ay(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function ry(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function oy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function ly(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(kf.compareFunction=Qu,a=kf):a=Vp,e.setTexture2D(t||a,s)}function cy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qp,s)}function hy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$p,s)}function uy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function fy(i){switch(i){case 5126:return Xx;case 35664:return Yx;case 35665:return jx;case 35666:return Kx;case 35674:return Zx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ay;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function dy(i,t){i.uniform1fv(this.addr,t)}function py(i,t){const e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function my(i,t){const e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function gy(i,t){const e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function vy(i,t){const e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xy(i,t){const e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yy(i,t){const e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wy(i,t){i.uniform1iv(this.addr,t)}function My(i,t){i.uniform2iv(this.addr,t)}function _y(i,t){i.uniform3iv(this.addr,t)}function by(i,t){i.uniform4iv(this.addr,t)}function Sy(i,t){i.uniform1uiv(this.addr,t)}function Ey(i,t){i.uniform2uiv(this.addr,t)}function Ty(i,t){i.uniform3uiv(this.addr,t)}function Ay(i,t){i.uniform4uiv(this.addr,t)}function Ry(i,t,e){const n=this.cache,s=t.length,a=sc(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Vp,a[r])}function Cy(i,t,e){const n=this.cache,s=t.length,a=sc(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||qp,a[r])}function Py(i,t,e){const n=this.cache,s=t.length,a=sc(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||$p,a[r])}function Ly(i,t,e){const n=this.cache,s=t.length,a=sc(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Wp,a[r])}function ky(i){switch(i){case 5126:return dy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return vy;case 35675:return xy;case 35676:return yy;case 5124:case 35670:return wy;case 35667:case 35671:return My;case 35668:case 35672:return _y;case 35669:case 35673:return by;case 5125:return Sy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}class Iy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fy(e.type)}}class Dy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ky(e.type)}}class Uy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Qc=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function Ny(i,t,e){const n=i.name,s=n.length;for(Qc.lastIndex=0;;){const a=Qc.exec(n),r=Qc.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Of(e,l===void 0?new Iy(o,i,t):new Dy(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Uy(o),Of(e,u)),e=u}}}class _l{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);Ny(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function zf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Fy=37297;let Oy=0;function zy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Bf=new Jt;function By(i){ue._getMatrix(Bf,ue.workingColorSpace,i);const t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Dl:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+zy(i.getShaderSource(t),o)}else return a}function Hy(i,t){const e=By(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gy(i,t){let e;switch(t){case Z1:e="Linear";break;case J1:e="Reinhard";break;case Q1:e="Cineon";break;case tg:e="ACESFilmic";break;case ng:e="AgX";break;case ig:e="Neutral";break;case eg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const il=new B;function Vy(){ue.getLuminanceCoefficients(il);const i=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function qy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $y(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Zr(i){return i!==""}function Gf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(Xy,jy)}const Yy=new Map;function jy(i,t){let e=Qt[t];if(e===void 0){const n=Yy.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mu(e)}const Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(Ky,Zy)}function Zy(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===I1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Qy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case ar:t="ENVMAP_TYPE_CUBE";break;case ec:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tw(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ar:t="ENVMAP_MODE_REFRACTION";break}return t}function ew(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bp:t="ENVMAP_BLENDING_MULTIPLY";break;case j1:t="ENVMAP_BLENDING_MIX";break;case K1:t="ENVMAP_BLENDING_ADD";break}return t}function nw(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iw(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Jy(e),l=Qy(e),h=tw(e),u=ew(e),f=nw(e),d=Wy(e),g=qy(a),v=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(m=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Us?Gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),r=mu(r),r=Gf(r,e),r=Vf(r,e),o=mu(o),o=Gf(o,e),o=Vf(o,e),r=Wf(r),o=Wf(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ze?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ze?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+m+r,y=w+p+o,b=zf(s,s.VERTEX_SHADER,x),S=zf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(T){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(S)||"",H=P.trim(),F=k.trim(),z=N.trim();let U=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,S);else{const X=Hf(s,b,"vertex"),J=Hf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+X+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||z==="")&&(W=!1);W&&(T.diagnostics={runnable:U,programLog:H,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(b),s.deleteShader(S),R=new _l(s,v),_=$y(s,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Fy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Oy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}let sw=0;class aw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rw(t),e.set(t,n)),n}}class rw{constructor(t){this.id=sw++,this.code=t,this.usedTimes=0}}function ow(i,t,e,n,s,a,r){const o=new Dp,c=new aw,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,T,P,k){const N=P.fog,H=k.geometry,F=_.isMeshStandardMaterial?P.environment:null,z=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),U=z&&z.mapping===ec?z.image.height:null,W=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=X!==void 0?X.length:0;let ut=0;H.morphAttributes.position!==void 0&&(ut=1),H.morphAttributes.normal!==void 0&&(ut=2),H.morphAttributes.color!==void 0&&(ut=3);let ht,Lt,yt,Y;if(W){const fe=Ri[W];ht=fe.vertexShader,Lt=fe.fragmentShader}else ht=_.vertexShader,Lt=_.fragmentShader,c.update(_),yt=c.getVertexShaderID(_),Y=c.getFragmentShaderID(_);const Q=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),At=k.isInstancedMesh===!0,mt=k.isBatchedMesh===!0,$t=!!_.map,re=!!_.matcap,D=!!z,oe=!!_.aoMap,Ft=!!_.lightMap,Ot=!!_.bumpMap,bt=!!_.normalMap,me=!!_.displacementMap,Tt=!!_.emissiveMap,Yt=!!_.metalnessMap,Be=!!_.roughnessMap,Ie=_.anisotropy>0,I=_.clearcoat>0,A=_.dispersion>0,q=_.iridescence>0,et=_.sheen>0,st=_.transmission>0,tt=Ie&&!!_.anisotropyMap,It=I&&!!_.clearcoatMap,ft=I&&!!_.clearcoatNormalMap,Rt=I&&!!_.clearcoatRoughnessMap,Pt=q&&!!_.iridescenceMap,lt=q&&!!_.iridescenceThicknessMap,vt=et&&!!_.sheenColorMap,Bt=et&&!!_.sheenRoughnessMap,kt=!!_.specularMap,it=!!_.specularColorMap,Dt=!!_.specularIntensityMap,O=st&&!!_.transmissionMap,at=st&&!!_.thicknessMap,pt=!!_.gradientMap,Mt=!!_.alphaMap,rt=_.alphaTest>0,nt=!!_.alphaHash,wt=!!_.extensions;let Xt=Us;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const Ee={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:ht,fragmentShader:Lt,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:mt,batchingColor:mt&&k._colorsTexture!==null,instancing:At,instancingColor:At&&k.instanceColor!==null,instancingMorph:At&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ua,alphaToCoverage:!!_.alphaToCoverage,map:$t,matcap:re,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:U,aoMap:oe,lightMap:Ft,bumpMap:Ot,normalMap:bt,displacementMap:f&&me,emissiveMap:Tt,normalMapObjectSpace:bt&&_.normalMapType===lg,normalMapTangentSpace:bt&&_.normalMapType===og,metalnessMap:Yt,roughnessMap:Be,anisotropy:Ie,anisotropyMap:tt,clearcoat:I,clearcoatMap:It,clearcoatNormalMap:ft,clearcoatRoughnessMap:Rt,dispersion:A,iridescence:q,iridescenceMap:Pt,iridescenceThicknessMap:lt,sheen:et,sheenColorMap:vt,sheenRoughnessMap:Bt,specularMap:kt,specularColorMap:it,specularIntensityMap:Dt,transmission:st,transmissionMap:O,thicknessMap:at,gradientMap:pt,opaque:_.transparent===!1&&_.blending===Ja&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:rt,alphaHash:nt,combine:_.combine,mapUv:$t&&v(_.map.channel),aoMapUv:oe&&v(_.aoMap.channel),lightMapUv:Ft&&v(_.lightMap.channel),bumpMapUv:Ot&&v(_.bumpMap.channel),normalMapUv:bt&&v(_.normalMap.channel),displacementMapUv:me&&v(_.displacementMap.channel),emissiveMapUv:Tt&&v(_.emissiveMap.channel),metalnessMapUv:Yt&&v(_.metalnessMap.channel),roughnessMapUv:Be&&v(_.roughnessMap.channel),anisotropyMapUv:tt&&v(_.anisotropyMap.channel),clearcoatMapUv:It&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(_.sheenRoughnessMap.channel),specularMapUv:kt&&v(_.specularMap.channel),specularColorMapUv:it&&v(_.specularColorMap.channel),specularIntensityMapUv:Dt&&v(_.specularIntensityMap.channel),transmissionMapUv:O&&v(_.transmissionMap.channel),thicknessMapUv:at&&v(_.thicknessMap.channel),alphaMapUv:Mt&&v(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(bt||Ie),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&($t||Mt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:$t&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Tt&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===zn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:wt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&_.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)M.push(T),M.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(w(M,_),x(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function w(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){const M=g[_.type];let T;if(M){const P=Ri[M];T=Fg.clone(P.uniforms)}else T=_.uniforms;return T}function b(_,M){let T;for(let P=0,k=h.length;P<k;P++){const N=h[P];if(N.cacheKey===M){T=N,++T.usedTimes;break}}return T===void 0&&(T=new iw(i,M,_,a),h.push(T)),T}function S(_){if(--_.usedTimes===0){const M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function E(_){c.remove(_)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:R}}function lw(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function cw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||cw),n.length>1&&n.sort(f||$f),s.length>1&&s.sort(f||$f)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function hw(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Xf,i.set(n,[r])):s>=a.length?(r=new Xf,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function uw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new pe};break;case"SpotLight":e={position:new B,direction:new B,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function fw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dw=0;function pw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mw(i){const t=new uw,e=fw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,a=new Se,r=new Se;function o(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,w=0,x=0,y=0,b=0,S=0,E=0;l.sort(pw);for(let _=0,M=l.length;_<M;_++){const T=l[_],P=T.color,k=T.intensity,N=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=P.r*k,u+=P.g*k,f+=P.b*k;else if(T.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(T.sh.coefficients[F],k);E++}else if(T.isDirectionalLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const z=T.shadow,U=e.get(T);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=T.shadow.matrix,w++}n.directional[d]=F,d++}else if(T.isSpotLight){const F=t.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(P).multiplyScalar(k),F.distance=N,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,n.spot[v]=F;const z=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,z.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[v]=z.matrix,T.castShadow){const U=e.get(T);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=H,y++}v++}else if(T.isRectAreaLight){const F=t.get(T);F.color.copy(P).multiplyScalar(k),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=F,m++}else if(T.isPointLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const z=T.shadow,U=e.get(T);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=T.shadow.matrix,x++}n.point[g]=F,g++}else if(T.isHemisphereLight){const F=t.get(T);F.skyColor.copy(T.color).multiplyScalar(k),F.groundColor.copy(T.groundColor).multiplyScalar(k),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=E,n.version=dw++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const x=l[p];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Yf(i){const t=new mw(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function gw(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Yf(i),t.set(s,[o])):a>=r.length?(o=new Yf(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xw=`uniform sampler2D shadow_pass;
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
}`;function yw(i,t,e){let n=new Bp;const s=new Ht,a=new Ht,r=new Kt,o=new $g({depthPacking:rg}),c=new Xg,l={},h=e.maxTextureSize,u={[zi]:zn,[zn]:zi,[Ne]:Ne},f=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:vw,fragmentShader:xw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let p=this.type;this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const _=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ds),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const k=p!==Qi&&this.type===Qi,N=p===Qi&&this.type!==Qi;for(let H=0,F=S.length;H<F;H++){const z=S[H],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const W=U.getFrameExtents();if(s.multiply(W),a.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/W.x),s.x=a.x*W.x,U.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/W.y),s.y=a.y*W.y,U.mapSize.y=a.y)),U.map===null||k===!0||N===!0){const J=this.type!==Qi?{minFilter:Mn,magFilter:Mn}:{};U.map!==null&&U.map.dispose(),U.map=new Bn(s.x,s.y,J),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const X=U.getViewportCount();for(let J=0;J<X;J++){const ut=U.getViewport(J);r.set(a.x*ut.x,a.y*ut.y,a.x*ut.z,a.y*ut.w),P.viewport(r),U.updateMatrices(z,J),n=U.getFrustum(),y(E,R,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===Qi&&w(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,M,T)};function w(S,E){const R=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Bn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,R,d,v,null)}function x(S,E,R,_){let M=null;const T=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=R.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=M.uuid,k=E.uuid;let N=l[P];N===void 0&&(N={},l[P]=N);let H=N[k];H===void 0&&(H=M.clone(),N[k]=H,E.addEventListener("dispose",b)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,_===Qi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=R}return M}function y(S,E,R,_,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Qi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const k=t.update(S),N=S.material;if(Array.isArray(N)){const H=k.groups;for(let F=0,z=H.length;F<z;F++){const U=H[F],W=N[U.materialIndex];if(W&&W.visible){const X=x(S,W,_,M);S.onBeforeShadow(i,S,E,R,k,X,U),i.renderBufferDirect(R,null,k,X,S,U),S.onAfterShadow(i,S,E,R,k,X,U)}}}else if(N.visible){const H=x(S,N,_,M);S.onBeforeShadow(i,S,E,R,k,H,null),i.renderBufferDirect(R,null,k,H,S,null),S.onAfterShadow(i,S,E,R,k,H,null)}}const P=S.children;for(let k=0,N=P.length;k<N;k++)y(P[k],E,R,_,M)}function b(S){S.target.removeEventListener("dispose",b);for(const R in l){const _=l[R],M=S.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const ww={[Rh]:Ch,[Ph]:Ih,[Lh]:Dh,[ha]:kh,[Ch]:Rh,[Ih]:Ph,[Dh]:Lh,[kh]:ha};function Mw(i,t){function e(){let O=!1;const at=new Kt;let pt=null;const Mt=new Kt(0,0,0,0);return{setMask:function(rt){pt!==rt&&!O&&(i.colorMask(rt,rt,rt,rt),pt=rt)},setLocked:function(rt){O=rt},setClear:function(rt,nt,wt,Xt,Ee){Ee===!0&&(rt*=Xt,nt*=Xt,wt*=Xt),at.set(rt,nt,wt,Xt),Mt.equals(at)===!1&&(i.clearColor(rt,nt,wt,Xt),Mt.copy(at))},reset:function(){O=!1,pt=null,Mt.set(-1,0,0,0)}}}function n(){let O=!1,at=!1,pt=null,Mt=null,rt=null;return{setReversed:function(nt){if(at!==nt){const wt=t.get("EXT_clip_control");nt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),at=nt;const Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return at},setTest:function(nt){nt?Q(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(nt){pt!==nt&&!O&&(i.depthMask(nt),pt=nt)},setFunc:function(nt){if(at&&(nt=ww[nt]),Mt!==nt){switch(nt){case Rh:i.depthFunc(i.NEVER);break;case Ch:i.depthFunc(i.ALWAYS);break;case Ph:i.depthFunc(i.LESS);break;case ha:i.depthFunc(i.LEQUAL);break;case Lh:i.depthFunc(i.EQUAL);break;case kh:i.depthFunc(i.GEQUAL);break;case Ih:i.depthFunc(i.GREATER);break;case Dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=nt}},setLocked:function(nt){O=nt},setClear:function(nt){rt!==nt&&(at&&(nt=1-nt),i.clearDepth(nt),rt=nt)},reset:function(){O=!1,pt=null,Mt=null,rt=null,at=!1}}}function s(){let O=!1,at=null,pt=null,Mt=null,rt=null,nt=null,wt=null,Xt=null,Ee=null;return{setTest:function(fe){O||(fe?Q(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(fe){at!==fe&&!O&&(i.stencilMask(fe),at=fe)},setFunc:function(fe,Gi,bi){(pt!==fe||Mt!==Gi||rt!==bi)&&(i.stencilFunc(fe,Gi,bi),pt=fe,Mt=Gi,rt=bi)},setOp:function(fe,Gi,bi){(nt!==fe||wt!==Gi||Xt!==bi)&&(i.stencilOp(fe,Gi,bi),nt=fe,wt=Gi,Xt=bi)},setLocked:function(fe){O=fe},setClear:function(fe){Ee!==fe&&(i.clearStencil(fe),Ee=fe)},reset:function(){O=!1,at=null,pt=null,Mt=null,rt=null,nt=null,wt=null,Xt=null,Ee=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,b=null,S=null,E=new pe(0,0,0),R=0,_=!1,M=null,T=null,P=null,k=null,N=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=z>=2);let W=null,X={};const J=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),ht=new Kt().fromArray(J),Lt=new Kt().fromArray(ut);function yt(O,at,pt,Mt){const rt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(O,nt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<pt;wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(at+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return nt}const Y={};Y[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),r.setFunc(ha),Ot(!1),bt(tf),Q(i.CULL_FACE),oe(Ds);function Q(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function dt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function At(O,at){return u[O]!==at?(i.bindFramebuffer(O,at),u[O]=at,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function mt(O,at){let pt=d,Mt=!1;if(O){pt=f.get(at),pt===void 0&&(pt=[],f.set(at,pt));const rt=O.textures;if(pt.length!==rt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,wt=rt.length;nt<wt;nt++)pt[nt]=i.COLOR_ATTACHMENT0+nt;pt.length=rt.length,Mt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(pt)}function $t(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const re={[ta]:i.FUNC_ADD,[D1]:i.FUNC_SUBTRACT,[U1]:i.FUNC_REVERSE_SUBTRACT};re[N1]=i.MIN,re[F1]=i.MAX;const D={[Mp]:i.ZERO,[_p]:i.ONE,[O1]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[W1]:i.SRC_ALPHA_SATURATE,[G1]:i.DST_COLOR,[B1]:i.DST_ALPHA,[z1]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[V1]:i.ONE_MINUS_DST_COLOR,[H1]:i.ONE_MINUS_DST_ALPHA,[q1]:i.CONSTANT_COLOR,[$1]:i.ONE_MINUS_CONSTANT_COLOR,[X1]:i.CONSTANT_ALPHA,[Y1]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(O,at,pt,Mt,rt,nt,wt,Xt,Ee,fe){if(O===Ds){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),O!==wp){if(O!==m||fe!==_){if((p!==ta||y!==ta)&&(i.blendEquation(i.FUNC_ADD),p=ta,y=ta),fe)switch(O){case Ja:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,x=null,b=null,S=null,E.set(0,0,0),R=0,m=O,_=fe}return}rt=rt||at,nt=nt||pt,wt=wt||Mt,(at!==p||rt!==y)&&(i.blendEquationSeparate(re[at],re[rt]),p=at,y=rt),(pt!==w||Mt!==x||nt!==b||wt!==S)&&(i.blendFuncSeparate(D[pt],D[Mt],D[nt],D[wt]),w=pt,x=Mt,b=nt,S=wt),(Xt.equals(E)===!1||Ee!==R)&&(i.blendColor(Xt.r,Xt.g,Xt.b,Ee),E.copy(Xt),R=Ee),m=O,_=!1}function Ft(O,at){O.side===Ne?dt(i.CULL_FACE):Q(i.CULL_FACE);let pt=O.side===zn;at&&(pt=!pt),Ot(pt),O.blending===Ja&&O.transparent===!1?oe(Ds):oe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);const Mt=O.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function bt(O){O!==L1?(Q(i.CULL_FACE),O!==T&&(O===tf?i.cullFace(i.BACK):O===k1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),T=O}function me(O){O!==P&&(F&&i.lineWidth(O),P=O)}function Tt(O,at,pt){O?(Q(i.POLYGON_OFFSET_FILL),(k!==at||N!==pt)&&(i.polygonOffset(at,pt),k=at,N=pt)):dt(i.POLYGON_OFFSET_FILL)}function Yt(O){O?Q(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Be(O){O===void 0&&(O=i.TEXTURE0+H-1),W!==O&&(i.activeTexture(O),W=O)}function Ie(O,at,pt){pt===void 0&&(W===null?pt=i.TEXTURE0+H-1:pt=W);let Mt=X[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},X[pt]=Mt),(Mt.type!==O||Mt.texture!==at)&&(W!==pt&&(i.activeTexture(pt),W=pt),i.bindTexture(O,at||Y[O]),Mt.type=O,Mt.texture=at)}function I(){const O=X[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(O){ht.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function Bt(O){Lt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Lt.copy(O))}function kt(O,at){let pt=l.get(at);pt===void 0&&(pt=new WeakMap,l.set(at,pt));let Mt=pt.get(O);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,O.name),pt.set(O,Mt))}function it(O,at){const Mt=l.get(at).get(O);c.get(at)!==Mt&&(i.uniformBlockBinding(at,Mt,O.__bindingPointIndex),c.set(at,Mt))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,X={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,b=null,S=null,E=new pe(0,0,0),R=0,_=!1,M=null,T=null,P=null,k=null,N=null,ht.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Q,disable:dt,bindFramebuffer:At,drawBuffers:mt,useProgram:$t,setBlending:oe,setMaterial:Ft,setFlipSided:Ot,setCullFace:bt,setLineWidth:me,setPolygonOffset:Tt,setScissorTest:Yt,activeTexture:Be,bindTexture:Ie,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:Pt,texImage3D:lt,updateUBOMapping:kt,uniformBlockBinding:it,texStorage2D:ft,texStorage3D:Rt,texSubImage2D:et,texSubImage3D:st,compressedTexSubImage2D:tt,compressedTexSubImage3D:It,scissor:vt,viewport:Bt,reset:Dt}}function _w(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):Nl("canvas")}function v(I,A,q){let et=1;const st=Ie(I);if((st.width>q||st.height>q)&&(et=q/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const tt=Math.floor(et*st.width),It=Math.floor(et*st.height);u===void 0&&(u=g(tt,It));const ft=A?g(tt,It):u;return ft.width=tt,ft.height=It,ft.getContext("2d").drawImage(I,0,0,tt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+It+")."),ft}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,A,q,et,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let tt=A;if(A===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),A===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),A===i.RGBA){const It=st?Dl:ue.getTransfer(et);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=It===xe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(I,A){let q;return I?A===null||A===hs||A===vo?q=i.DEPTH24_STENCIL8:A===ki?q=i.DEPTH32F_STENCIL8:A===go&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hs||A===vo?q=i.DEPTH_COMPONENT24:A===ki?q=i.DEPTH_COMPONENT32F:A===go&&(q=i.DEPTH_COMPONENT16),q}function b(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Re?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){const A=I.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&h.delete(A)}function E(I){const A=I.target;A.removeEventListener("dispose",E),M(A)}function R(I){const A=n.get(I);if(A.__webglInit===void 0)return;const q=I.source,et=f.get(q);if(et){const st=et[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(I),Object.keys(et).length===0&&f.delete(q)}n.remove(I)}function _(I){const A=n.get(I);i.deleteTexture(A.__webglTexture);const q=I.source,et=f.get(q);delete et[A.__cacheKey],r.memory.textures--}function M(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let st=0;st<A.__webglFramebuffer[et].length;st++)i.deleteFramebuffer(A.__webglFramebuffer[et][st]);else i.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)i.deleteFramebuffer(A.__webglFramebuffer[et]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=I.textures;for(let et=0,st=q.length;et<st;et++){const tt=n.get(q[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),r.memory.textures--),n.remove(q[et])}n.remove(I)}let T=0;function P(){T=0}function k(){const I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function N(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){const q=n.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,I,A);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function F(I,A){const q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function z(I,A){const q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function U(I,A){const q=n.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}const W={[rr]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Fh]:i.MIRRORED_REPEAT},X={[Mn]:i.NEAREST,[sg]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[bc]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},J={[cg]:i.NEVER,[mg]:i.ALWAYS,[hg]:i.LESS,[Qu]:i.LEQUAL,[ug]:i.EQUAL,[pg]:i.GEQUAL,[fg]:i.GREATER,[dg]:i.NOTEQUAL};function ut(I,A){if(A.type===ki&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Re||A.magFilter===bc||A.magFilter===Fo||A.magFilter===gi||A.minFilter===Re||A.minFilter===bc||A.minFilter===Fo||A.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,W[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,W[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,W[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,X[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,X[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==Fo&&A.minFilter!==gi||A.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ht(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));const et=A.source;let st=f.get(et);st===void 0&&(st={},f.set(et,st));const tt=N(A);if(tt!==I.__cacheKey){st[tt]===void 0&&(st[tt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),st[tt].usedTimes++;const It=st[I.__cacheKey];It!==void 0&&(st[I.__cacheKey].usedTimes--,It.usedTimes===0&&_(A)),I.__cacheKey=tt,I.__webglTexture=st[tt].texture}return q}function Lt(I,A,q){return Math.floor(Math.floor(I/q)/A)}function yt(I,A,q,et){const tt=I.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,et,A.data);else{tt.sort((lt,vt)=>lt.start-vt.start);let It=0;for(let lt=1;lt<tt.length;lt++){const vt=tt[It],Bt=tt[lt],kt=vt.start+vt.count,it=Lt(Bt.start,A.width,4),Dt=Lt(vt.start,A.width,4);Bt.start<=kt+1&&it===Dt&&Lt(Bt.start+Bt.count-1,A.width,4)===it?vt.count=Math.max(vt.count,Bt.start+Bt.count-vt.start):(++It,tt[It]=Bt)}tt.length=It+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let lt=0,vt=tt.length;lt<vt;lt++){const Bt=tt[lt],kt=Math.floor(Bt.start/4),it=Math.ceil(Bt.count/4),Dt=kt%A.width,O=Math.floor(kt/A.width),at=it,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Dt,O,at,pt,q,et,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function Y(I,A,q){let et=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=i.TEXTURE_3D);const st=ht(I,A),tt=A.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+q);const It=n.get(tt);if(tt.version!==It.__version||st===!0){e.activeTexture(i.TEXTURE0+q);const ft=ue.getPrimaries(ue.workingColorSpace),Rt=A.colorSpace===Ts?null:ue.getPrimaries(A.colorSpace),Pt=A.colorSpace===Ts||ft===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=v(A.image,!1,s.maxTextureSize);lt=Be(A,lt);const vt=a.convert(A.format,A.colorSpace),Bt=a.convert(A.type);let kt=x(A.internalFormat,vt,Bt,A.colorSpace,A.isVideoTexture);ut(et,A);let it;const Dt=A.mipmaps,O=A.isVideoTexture!==!0,at=It.__version===void 0||st===!0,pt=tt.dataReady,Mt=b(A,lt);if(A.isDepthTexture)kt=y(A.format===yo,A.type),at&&(O?e.texStorage2D(i.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,kt,lt.width,lt.height,0,vt,Bt,null));else if(A.isDataTexture)if(Dt.length>0){O&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,kt,Dt[0].width,Dt[0].height);for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,Bt,it.data):e.texImage2D(i.TEXTURE_2D,rt,kt,it.width,it.height,0,vt,Bt,it.data);A.generateMipmaps=!1}else O?(at&&e.texStorage2D(i.TEXTURE_2D,Mt,kt,lt.width,lt.height),pt&&yt(A,lt,vt,Bt)):e.texImage2D(i.TEXTURE_2D,0,kt,lt.width,lt.height,0,vt,Bt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){O&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,kt,Dt[0].width,Dt[0].height,lt.depth);for(let rt=0,nt=Dt.length;rt<nt;rt++)if(it=Dt[rt],A.format!==li)if(vt!==null)if(O){if(pt)if(A.layerUpdates.size>0){const wt=Sf(it.width,it.height,A.format,A.type);for(const Xt of A.layerUpdates){const Ee=it.data.subarray(Xt*wt/it.data.BYTES_PER_ELEMENT,(Xt+1)*wt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Xt,it.width,it.height,1,vt,Ee)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,it.width,it.height,lt.depth,vt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,kt,it.width,it.height,lt.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,it.width,it.height,lt.depth,vt,Bt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,kt,it.width,it.height,lt.depth,0,vt,Bt,it.data)}else{O&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,kt,Dt[0].width,Dt[0].height);for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],A.format!==li?vt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,kt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,Bt,it.data):e.texImage2D(i.TEXTURE_2D,rt,kt,it.width,it.height,0,vt,Bt,it.data)}else if(A.isDataArrayTexture)if(O){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,kt,lt.width,lt.height,lt.depth),pt)if(A.layerUpdates.size>0){const rt=Sf(lt.width,lt.height,A.format,A.type);for(const nt of A.layerUpdates){const wt=lt.data.subarray(nt*rt/lt.data.BYTES_PER_ELEMENT,(nt+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,vt,Bt,wt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,Bt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,vt,Bt,lt.data);else if(A.isData3DTexture)O?(at&&e.texStorage3D(i.TEXTURE_3D,Mt,kt,lt.width,lt.height,lt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,Bt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,vt,Bt,lt.data);else if(A.isFramebufferTexture){if(at)if(O)e.texStorage2D(i.TEXTURE_2D,Mt,kt,lt.width,lt.height);else{let rt=lt.width,nt=lt.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,kt,rt,nt,0,vt,Bt,null),rt>>=1,nt>>=1}}else if(Dt.length>0){if(O&&at){const rt=Ie(Dt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,kt,rt.width,rt.height)}for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,vt,Bt,it):e.texImage2D(i.TEXTURE_2D,rt,kt,vt,Bt,it);A.generateMipmaps=!1}else if(O){if(at){const rt=Ie(lt);e.texStorage2D(i.TEXTURE_2D,Mt,kt,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Bt,lt)}else e.texImage2D(i.TEXTURE_2D,0,kt,vt,Bt,lt);m(A)&&p(et),It.__version=tt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Q(I,A,q){if(A.image.length!==6)return;const et=ht(I,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);const tt=n.get(st);if(st.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+q);const It=ue.getPrimaries(ue.workingColorSpace),ft=A.colorSpace===Ts?null:ue.getPrimaries(A.colorSpace),Rt=A.colorSpace===Ts||It===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!Pt&&!lt?vt[nt]=v(A.image[nt],!0,s.maxCubemapSize):vt[nt]=lt?A.image[nt].image:A.image[nt],vt[nt]=Be(A,vt[nt]);const Bt=vt[0],kt=a.convert(A.format,A.colorSpace),it=a.convert(A.type),Dt=x(A.internalFormat,kt,it,A.colorSpace),O=A.isVideoTexture!==!0,at=tt.__version===void 0||et===!0,pt=st.dataReady;let Mt=b(A,Bt);ut(i.TEXTURE_CUBE_MAP,A);let rt;if(Pt){O&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Dt,Bt.width,Bt.height);for(let nt=0;nt<6;nt++){rt=vt[nt].mipmaps;for(let wt=0;wt<rt.length;wt++){const Xt=rt[wt];A.format!==li?kt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Xt.width,Xt.height,kt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Dt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Xt.width,Xt.height,kt,it,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Dt,Xt.width,Xt.height,0,kt,it,Xt.data)}}}else{if(rt=A.mipmaps,O&&at){rt.length>0&&Mt++;const nt=Ie(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Dt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,kt,it,vt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Dt,vt[nt].width,vt[nt].height,0,kt,it,vt[nt].data);for(let wt=0;wt<rt.length;wt++){const Ee=rt[wt].image[nt].image;O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Ee.width,Ee.height,kt,it,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Dt,Ee.width,Ee.height,0,kt,it,Ee.data)}}else{O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,kt,it,vt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Dt,kt,it,vt[nt]);for(let wt=0;wt<rt.length;wt++){const Xt=rt[wt];O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,kt,it,Xt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Dt,kt,it,Xt.image[nt])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),tt.__version=st.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function dt(I,A,q,et,st,tt){const It=a.convert(q.format,q.colorSpace),ft=a.convert(q.type),Rt=x(q.internalFormat,It,ft,q.colorSpace),Pt=n.get(A),lt=n.get(q);if(lt.__renderTarget=A,!Pt.__hasExternalTextures){const vt=Math.max(1,A.width>>tt),Bt=Math.max(1,A.height>>tt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,Rt,vt,Bt,A.depth,0,It,ft,null):e.texImage2D(st,tt,Rt,vt,Bt,0,It,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,st,lt.__webglTexture,0,me(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,st,lt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(I,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){const et=A.depthTexture,st=et&&et.isDepthTexture?et.type:null,tt=y(A.stencilBuffer,st),It=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=me(A);Tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,tt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{const et=A.textures;for(let st=0;st<et.length;st++){const tt=et[st],It=a.convert(tt.format,tt.colorSpace),ft=a.convert(tt.type),Rt=x(tt.internalFormat,It,ft,tt.colorSpace),Pt=me(A);q&&Tt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Rt,A.width,A.height):Tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(A.depthTexture);et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);const st=et.__webglTexture,tt=me(A);if(A.depthTexture.format===xo)Tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(A.depthTexture.format===yo)Tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function $t(I){const A=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){const st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=et}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const et=I.texture.mipmaps;et&&et.length>0?mt(A.__webglFramebuffer[0],I):mt(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=i.createRenderbuffer(),At(A.__webglDepthbuffer[et],I,!1);else{const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}else{const et=I.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),At(A.__webglDepthbuffer,I,!1);else{const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,A,q){const et=n.get(I);A!==void 0&&dt(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&$t(I)}function D(I){const A=I.texture,q=n.get(I),et=n.get(A);I.addEventListener("dispose",E);const st=I.textures,tt=I.isWebGLCubeRenderTarget===!0,It=st.length>1;if(It||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=A.version,r.memory.textures++),tt){q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[ft]=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)q.__webglFramebuffer[ft][Rt]=i.createFramebuffer()}else q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)q.__webglFramebuffer[ft]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(It)for(let ft=0,Rt=st.length;ft<Rt;ft++){const Pt=n.get(st[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Tt(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){const Rt=st[ft];q.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ft]);const Pt=a.convert(Rt.format,Rt.colorSpace),lt=a.convert(Rt.type),vt=x(Rt.internalFormat,Pt,lt,Rt.colorSpace,I.isXRRenderTarget===!0),Bt=me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,vt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,q.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),At(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ut(i.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)dt(q.__webglFramebuffer[ft][Rt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt);else dt(q.__webglFramebuffer[ft],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ft=0,Rt=st.length;ft<Rt;ft++){const Pt=st[ft],lt=n.get(Pt);let vt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),ut(vt,Pt),dt(q.__webglFramebuffer,I,Pt,i.COLOR_ATTACHMENT0+ft,vt,0),m(Pt)&&p(vt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),ut(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)dt(q.__webglFramebuffer[Rt],I,A,i.COLOR_ATTACHMENT0,ft,Rt);else dt(q.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ft,0);m(A)&&p(ft),e.unbindTexture()}I.depthBuffer&&$t(I)}function oe(I){const A=I.textures;for(let q=0,et=A.length;q<et;q++){const st=A[q];if(m(st)){const tt=w(I),It=n.get(st).__webglTexture;e.bindTexture(tt,It),p(tt),e.unbindTexture()}}}const Ft=[],Ot=[];function bt(I){if(I.samples>0){if(Tt(I)===!1){const A=I.textures,q=I.width,et=I.height;let st=i.COLOR_BUFFER_BIT;const tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),ft=A.length>1;if(ft)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Rt=I.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const lt=n.get(A[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,q,et,0,0,q,et,st,i.NEAREST),c===!0&&(Ft.length=0,Ot.length=0,Ft.push(i.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ft.push(tt),Ot.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const lt=n.get(A[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function me(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){const A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Yt(I){const A=r.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Be(I,A){const q=I.colorSpace,et=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==ua&&q!==Ts&&(ue.getTransfer(q)===xe?(et!==li||st!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=re,this.setupRenderTarget=D,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Tt}function bw(i,t){function e(n,s=Ts){let a;const r=ue.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ju)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ep)return i.BYTE;if(n===Tp)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===Xu)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===ma)return i.HALF_FLOAT;if(n===Cp)return i.ALPHA;if(n===Pp)return i.RGB;if(n===li)return i.RGBA;if(n===xo)return i.DEPTH_COMPONENT;if(n===yo)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===Ku)return i.RED_INTEGER;if(n===Lp)return i.RG;if(n===Zu)return i.RG_INTEGER;if(n===Ju)return i.RGBA_INTEGER;if(n===xl||n===yl||n===wl||n===Ml)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===xl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===xl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ml)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oh||n===zh||n===Bh||n===Hh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Oh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gh||n===Vh||n===Wh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Gh||n===Vh)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Wh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qh||n===$h||n===Xh||n===Yh||n===jh||n===Kh||n===Zh||n===Jh||n===Qh||n===tu||n===eu||n===nu||n===iu||n===su)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===qh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$h)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iu)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===au||n===ru||n===ou)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===au)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ru)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ou)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===cu||n===hu||n===uu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===lu)return a.COMPRESSED_RED_RGTC1_EXT;if(n===cu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Sw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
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

}`;class Tw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Hp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fs({vertexShader:Sw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new _r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Aw extends yr{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Tw,p={},w=e.getContextAttributes();let x=null,y=null;const b=[],S=[],E=new Ht;let R=null;const _=new Yn;_.viewport=new Kt;const M=new Yn;M.viewport=new Kt;const T=[_,M],P=new Yg;let k=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=b[Y];return Q===void 0&&(Q=new $c,b[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=b[Y];return Q===void 0&&(Q=new $c,b[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=b[Y];return Q===void 0&&(Q=new $c,b[Y]=Q),Q.getHandSpace()};function H(Y){const Q=S.indexOf(Y.inputSource);if(Q===-1)return;const dt=b[Q];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,l||r),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<b.length;Y++){const Q=S[Y];Q!==null&&(S[Y]=null,b[Y].disconnect(Q))}k=null,N=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,At=null,mt=null;w.depth&&(mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=w.stencil?yo:xo,At=w.stencil?vo:hs);const $t={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Bn(f.textureWidth,f.textureHeight,{format:li,type:_i,depthTexture:new ic(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Bn(d.framebufferWidth,d.framebufferHeight,{format:li,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Y){for(let Q=0;Q<Y.removed.length;Q++){const dt=Y.removed[Q],At=S.indexOf(dt);At>=0&&(S[At]=null,b[At].disconnect(dt))}for(let Q=0;Q<Y.added.length;Q++){const dt=Y.added[Q];let At=S.indexOf(dt);if(At===-1){for(let $t=0;$t<b.length;$t++)if($t>=S.length){S.push(dt),At=$t;break}else if(S[$t]===null){S[$t]=dt,At=$t;break}if(At===-1)break}const mt=b[At];mt&&mt.connect(dt)}}const U=new B,W=new B;function X(Y,Q,dt){U.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const At=U.distanceTo(W),mt=Q.projectionMatrix.elements,$t=dt.projectionMatrix.elements,re=mt[14]/(mt[10]-1),D=mt[14]/(mt[10]+1),oe=(mt[9]+1)/mt[5],Ft=(mt[9]-1)/mt[5],Ot=(mt[8]-1)/mt[0],bt=($t[8]+1)/$t[0],me=re*Ot,Tt=re*bt,Yt=At/(-Ot+bt),Be=Yt*-Ot;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Be),Y.translateZ(Yt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ie=re+Yt,I=D+Yt,A=me-Be,q=Tt+(At-Be),et=oe*D/I*Ie,st=Ft*D/I*Ie;Y.projectionMatrix.makePerspective(A,q,et,st,Ie,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),P.near=M.near=_.near=Q,P.far=M.far=_.far=dt,(k!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,N=P.far),P.layers.mask=Y.layers.mask|6,_.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const At=Y.parent,mt=P.cameras;J(P,At);for(let $t=0;$t<mt.length;$t++)J(mt[$t],At);mt.length===2?X(P,_,M):P.projectionMatrix.copy(_.projectionMatrix),ut(Y,P,At)};function ut(Y,Q,dt){dt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fu*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let ht=null;function Lt(Y,Q){if(h=Q.getViewerPose(l||r),g=Q,h!==null){const dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let At=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let D=0;D<dt.length;D++){const oe=dt[D];let Ft=null;if(d!==null)Ft=d.getViewport(oe);else{const bt=u.getViewSubImage(f,oe);Ft=bt.viewport,D===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let Ot=T[D];Ot===void 0&&(Ot=new Yn,Ot.layers.enable(D),Ot.viewport=new Kt,T[D]=Ot),Ot.matrix.fromArray(oe.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(oe.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),D===0&&(P.matrix.copy(Ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(Ot)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<dt.length;D++){const oe=dt[D].camera;if(oe){let Ft=p[oe];Ft||(Ft=new Hp,p[oe]=Ft);const Ot=u.getCameraImage(oe);Ft.sourceTexture=Ot}}}}for(let dt=0;dt<b.length;dt++){const At=S[dt],mt=b[dt];At!==null&&mt!==void 0&&mt.update(At,Q,l||r)}ht&&ht(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const yt=new Gp;yt.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}}const js=new us,Rw=new Se;function Cw(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Op(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,w,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,y=w.envMapRotation;x&&(m.envMap.value=x,js.copy(y),js.x*=-1,js.y*=-1,js.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(Rw.makeRotationFromEuler(js)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pw(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,x){const y=x.program;n.uniformBlockBinding(w,y)}function l(w,x){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));const b=x.program;n.updateUBOMapping(w,b);const S=t.render.frame;a[w.id]!==S&&(f(w),a[w.id]=S)}function h(w){const x=u();w.__bindingPointIndex=x;const y=i.createBuffer(),b=w.__size,S=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=s[w.id],y=w.uniforms,b=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){const R=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,M=R.length;_<M;_++){const T=R[_];if(d(T,S,_,b)===!0){const P=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let N=0;for(let H=0;H<k.length;H++){const F=k[H],z=v(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+N,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,x,y,b){const S=w.value,E=x+"_"+y;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{const R=b[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(w){const x=w.uniforms;let y=0;const b=16;for(let E=0,R=x.length;E<R;E++){const _=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,T=_.length;M<T;M++){const P=_[M],k=Array.isArray(P.value)?P.value:[P.value];for(let N=0,H=k.length;N<H;N++){const F=k[N],z=v(F),U=y%b,W=U%z.boundary,X=U+W;y+=W,X!==0&&b-X<z.storage&&(y+=b-X),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=z.storage}}}const S=y%b;return S>0&&(y+=b-S),w.__size=y,w.__cache={},this}function v(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}class Lw{constructor(t={}){const{canvas:e=vg(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let b=!1;this._outputColorSpace=Nn;let S=0,E=0,R=null,_=-1,M=null;const T=new Kt,P=new Kt;let k=null;const N=new pe(0);let H=0,F=e.width,z=e.height,U=1,W=null,X=null;const J=new Kt(0,0,F,z),ut=new Kt(0,0,F,z);let ht=!1;const Lt=new Bp;let yt=!1,Y=!1;const Q=new Se,dt=new B,At=new Kt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function re(){return R===null?U:1}let D=n;function oe(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$u}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),D===null){const G="webgl2";if(D=oe(G,C),D===null)throw oe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ft,Ot,bt,me,Tt,Yt,Be,Ie,I,A,q,et,st,tt,It,ft,Rt,Pt,lt,vt,Bt,kt,it,Dt;function O(){Ft=new Hx(D),Ft.init(),kt=new bw(D,Ft),Ot=new Dx(D,Ft,t,kt),bt=new Mw(D,Ft),Ot.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),me=new Wx(D),Tt=new lw,Yt=new _w(D,Ft,bt,Tt,Ot,kt,me),Be=new Nx(y),Ie=new Bx(y),I=new Kg(D),it=new kx(D,I),A=new Gx(D,I,me,it),q=new $x(D,A,I,me),lt=new qx(D,Ot,Yt),ft=new Ux(Tt),et=new ow(y,Be,Ie,Ft,Ot,it,ft),st=new Cw(y,Tt),tt=new hw,It=new gw(Ft),Pt=new Lx(y,Be,Ie,bt,q,d,c),Rt=new yw(y,q,Ot),Dt=new Pw(D,me,Ot,bt),vt=new Ix(D,Ft,me),Bt=new Vx(D,Ft,me),me.programs=et.programs,y.capabilities=Ot,y.extensions=Ft,y.properties=Tt,y.renderLists=tt,y.shadowMap=Rt,y.state=bt,y.info=me}O();const at=new Aw(y,D);this.xr=at,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(F,z,!1))},this.getSize=function(C){return C.set(F,z)},this.setSize=function(C,G,j=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,z=G,e.width=Math.floor(C*U),e.height=Math.floor(G*U),j===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(F*U,z*U).floor()},this.setDrawingBufferSize=function(C,G,j){F=C,z=G,U=j,e.width=Math.floor(C*j),e.height=Math.floor(G*j),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,G,j,K){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,G,j,K),bt.viewport(T.copy(J).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,G,j,K){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,G,j,K),bt.scissor(P.copy(ut).multiplyScalar(U).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){bt.setScissorTest(ht=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,j=!0){let K=0;if(C){let V=!1;if(R!==null){const ct=R.texture.format;V=ct===Ju||ct===Zu||ct===Ku}if(V){const ct=R.texture.type,xt=ct===_i||ct===hs||ct===go||ct===vo||ct===Yu||ct===ju,Ct=Pt.getClearColor(),_t=Pt.getClearAlpha(),Vt=Ct.r,Wt=Ct.g,Ut=Ct.b;xt?(g[0]=Vt,g[1]=Wt,g[2]=Ut,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Vt,v[1]=Wt,v[2]=Ut,v[3]=_t,D.clearBufferiv(D.COLOR,0,v))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),j&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Pt.dispose(),tt.dispose(),It.dispose(),Tt.dispose(),Be.dispose(),Ie.dispose(),q.dispose(),it.dispose(),Dt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",bi),at.removeEventListener("sessionend",Y0),Gs.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=me.autoReset,G=Rt.enabled,j=Rt.autoUpdate,K=Rt.needsUpdate,V=Rt.type;O(),me.autoReset=C,Rt.enabled=G,Rt.autoUpdate=j,Rt.needsUpdate=K,Rt.type=V}function rt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function nt(C){const G=C.target;G.removeEventListener("dispose",nt),wt(G)}function wt(C){Xt(C),Tt.remove(C)}function Xt(C){const G=Tt.get(C).programs;G!==void 0&&(G.forEach(function(j){et.releaseProgram(j)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,j,K,V,ct){G===null&&(G=mt);const xt=V.isMesh&&V.matrixWorld.determinant()<0,Ct=E1(C,G,j,K,V);bt.setMaterial(K,xt);let _t=j.index,Vt=1;if(K.wireframe===!0){if(_t=A.getWireframeAttribute(j),_t===void 0)return;Vt=2}const Wt=j.drawRange,Ut=j.attributes.position;let ne=Wt.start*Vt,ve=(Wt.start+Wt.count)*Vt;ct!==null&&(ne=Math.max(ne,ct.start*Vt),ve=Math.min(ve,(ct.start+ct.count)*Vt)),_t!==null?(ne=Math.max(ne,0),ve=Math.min(ve,_t.count)):Ut!=null&&(ne=Math.max(ne,0),ve=Math.min(ve,Ut.count));const He=ve-ne;if(He<0||He===1/0)return;it.setup(V,K,Ct,j,_t);let Ae,_e=vt;if(_t!==null&&(Ae=I.get(_t),_e=Bt,_e.setIndex(Ae)),V.isMesh)K.wireframe===!0?(bt.setLineWidth(K.wireframeLinewidth*re()),_e.setMode(D.LINES)):_e.setMode(D.TRIANGLES);else if(V.isLine){let zt=K.linewidth;zt===void 0&&(zt=1),bt.setLineWidth(zt*re()),V.isLineSegments?_e.setMode(D.LINES):V.isLineLoop?_e.setMode(D.LINE_LOOP):_e.setMode(D.LINE_STRIP)}else V.isPoints?_e.setMode(D.POINTS):V.isSprite&&_e.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))_e.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const zt=V._multiDrawStarts,De=V._multiDrawCounts,he=V._multiDrawCount,Gn=_t?I.get(_t).bytesPerElement:1,xa=Tt.get(K).currentProgram.getUniforms();for(let Vn=0;Vn<he;Vn++)xa.setValue(D,"_gl_DrawID",Vn),_e.render(zt[Vn]/Gn,De[Vn])}else if(V.isInstancedMesh)_e.renderInstances(ne,He,V.count);else if(j.isInstancedBufferGeometry){const zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,zt);_e.renderInstances(ne,He,De)}else _e.render(ne,He)};function Ee(C,G,j){C.transparent===!0&&C.side===Ne&&C.forceSinglePass===!1?(C.side=zn,C.needsUpdate=!0,No(C,G,j),C.side=zi,C.needsUpdate=!0,No(C,G,j),C.side=Ne):No(C,G,j)}this.compile=function(C,G,j=null){j===null&&(j=C),p=It.get(j),p.init(G),x.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==j&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ct=V.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const Ct=ct[xt];Ee(Ct,j,V),K.add(Ct)}else Ee(ct,j,V),K.add(ct)}),p=x.pop(),K},this.compileAsync=function(C,G,j=null){const K=this.compile(C,G,j);return new Promise(V=>{function ct(){if(K.forEach(function(xt){Tt.get(xt).currentProgram.isReady()&&K.delete(xt)}),K.size===0){V(C);return}setTimeout(ct,10)}Ft.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let fe=null;function Gi(C){fe&&fe(C)}function bi(){Gs.stop()}function Y0(){Gs.start()}const Gs=new Gp;Gs.setAnimationLoop(Gi),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(C){fe=C,at.setAnimationLoop(C),C===null?Gs.stop():Gs.start()},at.addEventListener("sessionstart",bi),at.addEventListener("sessionend",Y0),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(G),G=at.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,G,R),p=It.get(C,x.length),p.init(G),x.push(p),Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Lt.setFromProjectionMatrix(Q,Ii,G.reversedDepth),Y=this.localClippingEnabled,yt=ft.init(this.clippingPlanes,Y),m=tt.get(C,w.length),m.init(),w.push(m),at.enabled===!0&&at.isPresenting===!0){const ct=y.xr.getDepthSensingMesh();ct!==null&&Mc(ct,G,-1/0,y.sortObjects)}Mc(C,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,X),$t=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,$t&&Pt.addToRenderList(m,C),this.info.render.frame++,yt===!0&&ft.beginShadows();const j=p.state.shadowsArray;Rt.render(j,C,G),yt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ct=G.cameras;if(V.length>0)for(let xt=0,Ct=ct.length;xt<Ct;xt++){const _t=ct[xt];K0(K,V,C,_t)}$t&&Pt.render(C);for(let xt=0,Ct=ct.length;xt<Ct;xt++){const _t=ct[xt];j0(m,C,_t,_t.viewport)}}else V.length>0&&K0(K,V,C,G),$t&&Pt.render(C),j0(m,C,G);R!==null&&E===0&&(Yt.updateMultisampleRenderTarget(R),Yt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,G),it.resetDefaultState(),_=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],yt===!0&&ft.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Mc(C,G,j,K){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Lt.intersectsSprite(C)){K&&At.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);const xt=q.update(C),Ct=C.material;Ct.visible&&m.push(C,xt,Ct,j,At.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Lt.intersectsObject(C))){const xt=q.update(C),Ct=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),At.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),At.copy(xt.boundingSphere.center)),At.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(Ct)){const _t=xt.groups;for(let Vt=0,Wt=_t.length;Vt<Wt;Vt++){const Ut=_t[Vt],ne=Ct[Ut.materialIndex];ne&&ne.visible&&m.push(C,xt,ne,j,At.z,Ut)}}else Ct.visible&&m.push(C,xt,Ct,j,At.z,null)}}const ct=C.children;for(let xt=0,Ct=ct.length;xt<Ct;xt++)Mc(ct[xt],G,j,K)}function j0(C,G,j,K){const V=C.opaque,ct=C.transmissive,xt=C.transparent;p.setupLightsView(j),yt===!0&&ft.setGlobalState(y.clippingPlanes,j),K&&bt.viewport(T.copy(K)),V.length>0&&Uo(V,G,j),ct.length>0&&Uo(ct,G,j),xt.length>0&&Uo(xt,G,j),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function K0(C,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Bn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?ma:_i,minFilter:gi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ct=p.state.transmissionRenderTarget[K.id],xt=K.viewport||T;ct.setSize(xt.z*y.transmissionResolutionScale,xt.w*y.transmissionResolutionScale);const Ct=y.getRenderTarget(),_t=y.getActiveCubeFace(),Vt=y.getActiveMipmapLevel();y.setRenderTarget(ct),y.getClearColor(N),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),$t&&Pt.render(j);const Wt=y.toneMapping;y.toneMapping=Us;const Ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),yt===!0&&ft.setGlobalState(y.clippingPlanes,K),Uo(C,j,K),Yt.updateMultisampleRenderTarget(ct),Yt.updateRenderTargetMipmap(ct),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ve=0,He=G.length;ve<He;ve++){const Ae=G[ve],_e=Ae.object,zt=Ae.geometry,De=Ae.material,he=Ae.group;if(De.side===Ne&&_e.layers.test(K.layers)){const Gn=De.side;De.side=zn,De.needsUpdate=!0,Z0(_e,j,K,zt,De,he),De.side=Gn,De.needsUpdate=!0,ne=!0}}ne===!0&&(Yt.updateMultisampleRenderTarget(ct),Yt.updateRenderTargetMipmap(ct))}y.setRenderTarget(Ct,_t,Vt),y.setClearColor(N,H),Ut!==void 0&&(K.viewport=Ut),y.toneMapping=Wt}function Uo(C,G,j){const K=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ct=C.length;V<ct;V++){const xt=C[V],Ct=xt.object,_t=xt.geometry,Vt=xt.group;let Wt=xt.material;Wt.allowOverride===!0&&K!==null&&(Wt=K),Ct.layers.test(j.layers)&&Z0(Ct,G,j,_t,Wt,Vt)}}function Z0(C,G,j,K,V,ct){C.onBeforeRender(y,G,j,K,V,ct),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,G,j,K,C,ct),V.transparent===!0&&V.side===Ne&&V.forceSinglePass===!1?(V.side=zn,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,C,ct),V.side=zi,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,C,ct),V.side=Ne):y.renderBufferDirect(j,G,K,V,C,ct),C.onAfterRender(y,G,j,K,V,ct)}function No(C,G,j){G.isScene!==!0&&(G=mt);const K=Tt.get(C),V=p.state.lights,ct=p.state.shadowsArray,xt=V.state.version,Ct=et.getParameters(C,V.state,ct,G,j),_t=et.getProgramCacheKey(Ct);let Vt=K.programs;K.environment=C.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(C.isMeshStandardMaterial?Ie:Be).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",nt),Vt=new Map,K.programs=Vt);let Wt=Vt.get(_t);if(Wt!==void 0){if(K.currentProgram===Wt&&K.lightsStateVersion===xt)return Q0(C,Ct),Wt}else Ct.uniforms=et.getUniforms(C),C.onBeforeCompile(Ct,y),Wt=et.acquireProgram(Ct,_t),Vt.set(_t,Wt),K.uniforms=Ct.uniforms;const Ut=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=ft.uniform),Q0(C,Ct),K.needsLights=A1(C),K.lightsStateVersion=xt,K.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Wt,K.uniformsList=null,Wt}function J0(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=_l.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Q0(C,G){const j=Tt.get(C);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function E1(C,G,j,K,V){G.isScene!==!0&&(G=mt),Yt.resetTextureUnits();const ct=G.fog,xt=K.isMeshStandardMaterial?G.environment:null,Ct=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ua,_t=(K.isMeshStandardMaterial?Ie:Be).get(K.envMap||xt),Vt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Wt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ut=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,ve=!!j.morphAttributes.color;let He=Us;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(He=y.toneMapping);const Ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_e=Ae!==void 0?Ae.length:0,zt=Tt.get(K),De=p.state.lights;if(yt===!0&&(Y===!0||C!==M)){const bn=C===M&&K.id===_;ft.setState(K,C,bn)}let he=!1;K.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==De.state.version||zt.outputColorSpace!==Ct||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==_t||K.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ft.numPlanes||zt.numIntersection!==ft.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Wt||zt.morphTargets!==Ut||zt.morphNormals!==ne||zt.morphColors!==ve||zt.toneMapping!==He||zt.morphTargetsCount!==_e)&&(he=!0):(he=!0,zt.__version=K.version);let Gn=zt.currentProgram;he===!0&&(Gn=No(K,G,V));let xa=!1,Vn=!1,Rr=!1;const Ue=Gn.getUniforms(),ti=zt.uniforms;if(bt.useProgram(Gn.program)&&(xa=!0,Vn=!0,Rr=!0),K.id!==_&&(_=K.id,Vn=!0),xa||M!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ue.setValue(D,"projectionMatrix",C.projectionMatrix),Ue.setValue(D,"viewMatrix",C.matrixWorldInverse);const kn=Ue.map.cameraPosition;kn!==void 0&&kn.setValue(D,dt.setFromMatrixPosition(C.matrixWorld)),Ot.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Vn=!0,Rr=!0)}if(V.isSkinnedMesh){Ue.setOptional(D,V,"bindMatrix"),Ue.setOptional(D,V,"bindMatrixInverse");const bn=V.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ue.setValue(D,"boneTexture",bn.boneTexture,Yt))}V.isBatchedMesh&&(Ue.setOptional(D,V,"batchingTexture"),Ue.setValue(D,"batchingTexture",V._matricesTexture,Yt),Ue.setOptional(D,V,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",V._indirectTexture,Yt),Ue.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",V._colorsTexture,Yt));const ei=j.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&lt.update(V,j,Gn),(Vn||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,Ue.setValue(D,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ti.envMap.value=_t,ti.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(ti.envMapIntensity.value=G.environmentIntensity),Vn&&(Ue.setValue(D,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&T1(ti,Rr),ct&&K.fog===!0&&st.refreshFogUniforms(ti,ct),st.refreshMaterialUniforms(ti,K,U,z,p.state.transmissionRenderTarget[C.id]),_l.upload(D,J0(zt),ti,Yt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(_l.upload(D,J0(zt),ti,Yt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ue.setValue(D,"center",V.center),Ue.setValue(D,"modelViewMatrix",V.modelViewMatrix),Ue.setValue(D,"normalMatrix",V.normalMatrix),Ue.setValue(D,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const bn=K.uniformsGroups;for(let kn=0,_c=bn.length;kn<_c;kn++){const Vs=bn[kn];Dt.update(Vs,Gn),Dt.bind(Vs,Gn)}}return Gn}function T1(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function A1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,G,j){const K=Tt.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Tt.get(C.texture).__webglTexture=G,Tt.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){const j=Tt.get(C);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const R1=D.createFramebuffer();this.setRenderTarget=function(C,G=0,j=0){R=C,S=G,E=j;let K=!0,V=null,ct=!1,xt=!1;if(C){const _t=Tt.get(C);if(_t.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(_t.__webglFramebuffer===void 0)Yt.setupRenderTarget(C);else if(_t.__hasExternalTextures)Yt.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ut=C.depthTexture;if(_t.__boundDepthTexture!==Ut){if(Ut!==null&&Tt.has(Ut)&&(C.width!==Ut.image.width||C.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(C)}}const Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(xt=!0);const Wt=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?V=Wt[G][j]:V=Wt[G],ct=!0):C.samples>0&&Yt.useMultisampledRTT(C)===!1?V=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?V=Wt[j]:V=Wt,T.copy(C.viewport),P.copy(C.scissor),k=C.scissorTest}else T.copy(J).multiplyScalar(U).floor(),P.copy(ut).multiplyScalar(U).floor(),k=ht;if(j!==0&&(V=R1),bt.bindFramebuffer(D.FRAMEBUFFER,V)&&K&&bt.drawBuffers(C,V),bt.viewport(T),bt.scissor(P),bt.setScissorTest(k),ct){const _t=Tt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,_t.__webglTexture,j)}else if(xt){const _t=G;for(let Vt=0;Vt<C.textures.length;Vt++){const Wt=Tt.get(C.textures[Vt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Vt,Wt.__webglTexture,j,_t)}}else if(C!==null&&j!==0){const _t=Tt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,j)}_=-1},this.readRenderTargetPixels=function(C,G,j,K,V,ct,xt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(_t=_t[xt]),_t){bt.bindFramebuffer(D.FRAMEBUFFER,_t);try{const Vt=C.textures[Ct],Wt=Vt.format,Ut=Vt.type;if(!Ot.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(G,j,K,V,kt.convert(Wt),kt.convert(Ut),ct))}finally{const Vt=R!==null?Tt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,G,j,K,V,ct,xt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(_t=_t[xt]),_t)if(G>=0&&G<=C.width-K&&j>=0&&j<=C.height-V){bt.bindFramebuffer(D.FRAMEBUFFER,_t);const Vt=C.textures[Ct],Wt=Vt.format,Ut=Vt.type;if(!Ot.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(G,j,K,V,kt.convert(Wt),kt.convert(Ut),0);const ve=R!==null?Tt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,ve);const He=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await xg(D,He,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(ne),D.deleteSync(He),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,j=0){const K=Math.pow(2,-j),V=Math.floor(C.image.width*K),ct=Math.floor(C.image.height*K),xt=G!==null?G.x:0,Ct=G!==null?G.y:0;Yt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,xt,Ct,V,ct),bt.unbindTexture()};const C1=D.createFramebuffer(),P1=D.createFramebuffer();this.copyTextureToTexture=function(C,G,j=null,K=null,V=0,ct=null){ct===null&&(V!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=V,V=0):ct=0);let xt,Ct,_t,Vt,Wt,Ut,ne,ve,He;const Ae=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(j!==null)xt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,_t=j.isBox3?j.max.z-j.min.z:1,Vt=j.min.x,Wt=j.min.y,Ut=j.isBox3?j.min.z:0;else{const ei=Math.pow(2,-V);xt=Math.floor(Ae.width*ei),Ct=Math.floor(Ae.height*ei),C.isDataArrayTexture?_t=Ae.depth:C.isData3DTexture?_t=Math.floor(Ae.depth*ei):_t=1,Vt=0,Wt=0,Ut=0}K!==null?(ne=K.x,ve=K.y,He=K.z):(ne=0,ve=0,He=0);const _e=kt.convert(G.format),zt=kt.convert(G.type);let De;G.isData3DTexture?(Yt.setTexture3D(G,0),De=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Yt.setTexture2DArray(G,0),De=D.TEXTURE_2D_ARRAY):(Yt.setTexture2D(G,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const he=D.getParameter(D.UNPACK_ROW_LENGTH),Gn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),xa=D.getParameter(D.UNPACK_SKIP_PIXELS),Vn=D.getParameter(D.UNPACK_SKIP_ROWS),Rr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const Ue=C.isDataArrayTexture||C.isData3DTexture,ti=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){const ei=Tt.get(C),bn=Tt.get(G),kn=Tt.get(ei.__renderTarget),_c=Tt.get(bn.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,kn.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,_c.__webglFramebuffer);for(let Vs=0;Vs<_t;Vs++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,V,Ut+Vs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(G).__webglTexture,ct,He+Vs)),D.blitFramebuffer(Vt,Wt,xt,Ct,ne,ve,xt,Ct,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Tt.has(C)){const ei=Tt.get(C),bn=Tt.get(G);bt.bindFramebuffer(D.READ_FRAMEBUFFER,C1),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,P1);for(let kn=0;kn<_t;kn++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ei.__webglTexture,V,Ut+kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ei.__webglTexture,V),ti?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,ct,He+kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,ct),V!==0?D.blitFramebuffer(Vt,Wt,xt,Ct,ne,ve,xt,Ct,D.COLOR_BUFFER_BIT,D.NEAREST):ti?D.copyTexSubImage3D(De,ct,ne,ve,He+kn,Vt,Wt,xt,Ct):D.copyTexSubImage2D(De,ct,ne,ve,Vt,Wt,xt,Ct);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ti?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(De,ct,ne,ve,He,xt,Ct,_t,_e,zt,Ae.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(De,ct,ne,ve,He,xt,Ct,_t,_e,Ae.data):D.texSubImage3D(De,ct,ne,ve,He,xt,Ct,_t,_e,zt,Ae):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,ne,ve,xt,Ct,_e,zt,Ae.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,ne,ve,Ae.width,Ae.height,_e,Ae.data):D.texSubImage2D(D.TEXTURE_2D,ct,ne,ve,xt,Ct,_e,zt,Ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,he),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Gn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xa),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rr),ct===0&&G.generateMipmaps&&D.generateMipmap(De),bt.unbindTexture()},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&Yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Yt.setTextureCube(C,0):C.isData3DTexture?Yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Yt.setTexture2DArray(C,0):Yt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,bt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Te=6378137,tr=2*Math.PI*Te,os=Math.PI/180,Je=i=>(i+180)/360,Ye=i=>(1-Math.asinh(Math.tan(i*os))/Math.PI)/2,vi=i=>i*360-180,yn=i=>Math.atan(Math.sinh(Math.PI*(1-2*i)))/os,Sr=i=>tr*Math.cos(i*os),ci=i=>i-Math.round(i);function Pe(i,t){const e=Sr(i.lat);return[ci(Je(t.lon)-Je(i.lon))*e,t.alt-i.alt,(Ye(t.lat)-Ye(i.lat))*e]}function ce(i,t,e,n){let s=i.lon+t/(Te*Math.cos(i.lat*os))/os;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,i.lat-n/Te/os)),alt:i.alt+e}}const Fl=(i,t)=>Math.hypot(...Pe(i,t)),$e=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],Ze=(i,t)=>{const e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},cr=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t,i[3]/t]};function oa(i,t){const[e,n,s,a]=i,r=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+a*r+n*c-s*o,t[1]+a*o+s*r-e*c,t[2]+a*c+e*o-n*r]}const Oe=i=>oa(i,[0,0,-1]),Ln=i=>oa(i,[1,0,0]),ps=i=>oa(i,[0,1,0]),Fn=(i,t=0)=>$e(Ze([0,1,0],-i*os),Ze([1,0,0],t*os)),va=i=>{const t=Oe(i);return(Math.atan2(t[0],-t[2])/os+360)%360};function ac(i,t,e){const n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3]<0?-1:1;return cr([i[0]+(t[0]*n-i[0])*e,i[1]+(t[1]*n-i[1])*e,i[2]+(t[2]*n-i[2])*e,i[3]+(t[3]*n-i[3])*e])}const c0=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,high:2500,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,high:2500,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.1,rated:0}},{id:"triplane",name:"Fokker triplane",what:"1917, three wings, turns on a coin",wing:3.6,nose:1.9,tail:3.9,belly:1.6,room:0,high:2500,start:44,arcade:{stall:16,slow:22,cruise:50,full:66,boost:100,pitch:1.35,roll:2.8,turn:.75},aero:{mass:586,area:18.7,span:7.2,chord:1,ix:520,iy:640,iz:950,cl0:.25,cla:4.2,stall:.3,soft:.05,cd0:.036,e:.72,mdd:.5,cdw:.05,brake:0,cma:-.45,cmq:-9,most:.34,gMax:6,gMin:-3,clb:-.03,clp:-.4,clr:.1,helix:.26,pMax:2.8,spin:1.3,cnb:.045,cnr:-.09,cnp:-.03,adverse:-.018,slip:.4,prop:.06,cyb:-.4,wire:!1,damper:!1,watts:82e3*.74,still:2100,lag:.3,fade:1.1,rated:0}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,high:7e3,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"warthog",name:"A-10 Warthog",what:"slow, low, and built round a gun",wing:8.8,nose:8.3,tail:8,belly:2.2,room:30,high:4e3,start:140,arcade:{stall:38,slow:50,cruise:115,full:155,boost:215,pitch:1.1,roll:2.2,turn:.6},aero:{mass:14500,area:47,span:17.5,chord:2.7,ix:11e4,iy:13e4,iz:225e3,cl0:.25,cla:4.9,stall:.33,soft:.04,cd0:.038,e:.8,mdd:.58,cdw:.07,brake:.09,cma:-.7,cmq:-14,most:.36,gMax:7.3,gMin:-3,clb:-.07,clp:-.45,clr:.14,helix:.11,pMax:2.2,spin:1,cnb:.11,cnr:-.2,cnp:-.03,adverse:0,slip:.18,prop:0,cyb:-.8,wire:!1,damper:!0,dry:80600,wet:80600,lag:2.2,fade:.95,rated:0}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,high:12200,start:235,arcade:{stall:45,slow:62,cruise:210,full:440,boost:640,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.0235,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:10,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,dash:.6,lag:1.1,fade:.77,rated:0}},{id:"raptor",name:"F-22 Raptor",what:"points where it likes and is there first",wing:6.8,nose:9.9,tail:9.1,belly:2.1,room:90,high:15200,start:245,arcade:{stall:44,slow:60,cruise:230,full:500,boost:740,pitch:1.35,roll:3.8,turn:.66},aero:{mass:25500,area:78,span:13.56,chord:6.4,ix:62e3,iy:26e4,iz:31e4,cl0:.02,cla:3.5,stall:.72,soft:.09,cd0:.0145,e:.82,mdd:.92,cdw:.0155,brake:.07,cma:-.55,cmq:-5,most:.68,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.12,pMax:4,spin:.55,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.9,wire:!0,damper:!0,dry:232e3,wet:312e3,dash:.75,lag:.9,fade:.64,rated:0}},{id:"lightning",name:"F-35 Lightning",what:"one enormous engine and a great deal of software",wing:5.4,nose:8.3,tail:7.5,belly:2,room:70,high:12200,start:235,arcade:{stall:46,slow:64,cruise:200,full:400,boost:560,pitch:1.15,roll:3.3,turn:.58},aero:{mass:18e3,area:42.7,span:10.67,chord:4.6,ix:36e3,iy:17e4,iz:195e3,cl0:.04,cla:3.5,stall:.6,soft:.07,cd0:.021,e:.8,mdd:.9,cdw:.03,brake:.07,cma:-.65,cmq:-6,most:.56,gMax:9,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.12,pMax:3.7,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:125e3,wet:191e3,dash:.5,lag:1.2,fade:.77,rated:0}},{id:"felon",name:"Su-57 Felon",what:"very wide, very flat, dances",wing:7.05,nose:10.6,tail:9.6,belly:2.1,room:90,high:14e3,start:240,arcade:{stall:42,slow:58,cruise:220,full:470,boost:700,pitch:1.4,roll:3.5,turn:.68},aero:{mass:23500,area:78.8,span:14.1,chord:6.6,ix:75e3,iy:27e4,iz:335e3,cl0:.02,cla:3.5,stall:.78,soft:.1,cd0:.0155,e:.8,mdd:.91,cdw:.0165,brake:.07,cma:-.5,cmq:-4.8,most:.74,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.11,pMax:3.8,spin:.5,cnb:.12,cnr:-.32,cnp:-.02,adverse:0,slip:.18,prop:0,cyb:-.9,wire:!0,damper:!0,dry:176e3,wet:284e3,dash:.7,lag:1,fade:.68,rated:0}},{id:"blackbird",name:"SR-71 Blackbird",what:"three times the speed of sound, sixteen miles up",wing:8.5,nose:19,tail:13.7,belly:2.3,room:900,high:24400,start:300,arcade:{stall:70,slow:110,cruise:380,full:720,boost:1150,pitch:.75,roll:1.9,turn:.38},aero:{mass:5e4,area:167,span:16.9,chord:11.5,ix:33e4,iy:22e5,iz:245e4,cl0:.02,cla:2.5,stall:.42,soft:.06,cd0:.0105,e:.85,mdd:.93,cdw:.02,sleek:.95,brake:0,cma:-.32,cmq:-2.6,most:.33,gMax:3.5,gMin:-1,clb:-.05,clp:-.24,clr:.08,helix:.055,pMax:1.5,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:212e3,wet:302e3,dash:.6,ram:.36,swallow:3.2,lag:1.6,fade:.85,rated:0}},{id:"darkstar",name:"Darkstar",what:"Mach 10. It was only ever in a film",wing:6.1,nose:12.3,tail:9,belly:2.2,room:1200,high:34e3,start:320,arcade:{stall:80,slow:130,cruise:520,full:1300,boost:2600,pitch:.8,roll:2.2,turn:.36},aero:{mass:32e3,area:112,span:12.2,chord:12,ix:13e4,iy:85e4,iz:95e4,cl0:.02,cla:2.3,stall:.42,soft:.06,cd0:.0085,e:.8,mdd:.95,cdw:.017,sleek:1,brake:0,cma:-.3,cmq:-2.6,most:.33,gMax:6,gMin:-2,clb:-.05,clp:-.24,clr:.08,helix:.07,pMax:1.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:2e5,wet:33e4,dash:.6,ram:.09,swallow:10,lag:1.4,fade:.6,rated:0}},{id:"concorde",name:"Concorde",what:"lunch over the Atlantic at Mach 2",wing:12.8,nose:33,tail:28.6,belly:4.4,room:600,high:16500,start:200,arcade:{stall:72,slow:95,cruise:220,full:360,boost:650,pitch:.55,roll:1,turn:.33},aero:{mass:12e4,area:358,span:25.6,chord:18,ix:19e5,iy:135e5,iz:15e6,cl0:0,cla:2.3,stall:.42,soft:.06,cd0:.0105,e:.8,mdd:.94,cdw:.0165,sleek:1.5,brake:0,cma:-.3,cmq:-2.4,most:.34,gMax:2.5,gMin:-.5,clb:-.05,clp:-.22,clr:.08,helix:.05,pMax:.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!1,damper:!0,dry:557e3,wet:677e3,ram:.26,swallow:2.05,lag:2,fade:.85,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,high:10700,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}},{id:"paper",name:"Paper plane",what:"one sheet, five folds, somebody very large",wing:4,nose:5.2,tail:4.8,belly:1.2,room:0,high:3e3,start:34,arcade:{stall:12,slow:17,cruise:46,full:64,boost:120,pitch:1.25,roll:3,turn:.72},aero:{mass:200,area:27,span:8,chord:6,ix:170,iy:520,iz:650,cl0:.02,cla:2.5,stall:.5,soft:.09,cd0:.02,e:.75,mdd:.6,cdw:.1,brake:0,cma:-.2,cmq:-2.2,most:.5,gMax:5,gMin:-3,clb:-.05,clp:-.24,clr:.08,helix:.3,pMax:3.4,spin:.9,cnb:.07,cnr:-.14,cnp:-.02,adverse:0,slip:.3,prop:0,cyb:-.5,wire:!1,damper:!1,dry:640,wet:640,lag:.4,fade:.9,rated:0}}],Ro=c0[0],Hs=i=>c0.find(t=>t.id===i)??Ro,Ve=60,En=1/Ve,kw=9.81,Iw={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},Dw=Ro.arcade,Uw=.5,Nw=1.25,jf=.93,Fw=.6,Kf=15,Ow=5,Xp=(i,t,e=Dw.cruise)=>{const n=Oe(t);return{at:{...i},q:[...t],v:[n[0]*e,n[1]*e,n[2]*e],w:[0,0,0],down:!1,tick:0}},Co=i=>Math.hypot(...i.v);function zw(i,t,e,n=Ro){const s=n.arcade,a=n.arcade.pitch,r=n.arcade.roll,o=n.arcade.turn;if(i.tick++,i.down)return[];const c=[];let l=Co(i),h=Oe(i.q);const u=ps(i.q),f=Ln(i.q),d=Math.max(.15,Math.min(1,(l-s.slow/3)/(s.slow*(2/3)))),g=Math.atan2(-f[1],u[1]);let v;const m=Math.abs(t.roll)>((i.spin??0)>.5?Fw:jf);m?v=Math.sign(t.roll)*r:Math.abs(g)<2&&Math.abs(h[1])<.94?v=Math.max(-r*.7647,Math.min(r*.7647,(t.roll*Nw/jf*(1-(i.spin??0))-g)*(t.roll?3.2:2.6))):v=t.roll*r;const p=[t.pitch*a,v,t.yaw*Uw],w=1-Math.exp(-En*9);for(let E=0;E<3;E++)i.w[E]+=(p[E]*d-i.w[E])*w;if(i.q=$e(i.q,$e($e(Ze([1,0,0],i.w[0]*En),Ze([0,0,1],-i.w[1]*En)),Ze([0,1,0],-i.w[2]*En))),i.spin=(i.spin??0)+((m?1:0)-(i.spin??0))*(m?.35:1-Math.exp(-En*2)),i.q=cr($e(Ze([0,1,0],f[1]*o*(1-i.spin)*d*En*Math.sqrt(Math.max(0,1-h[1]*h[1]))),i.q)),l<s.stall){h=Oe(i.q);const E=Math.hypot(h[0],h[2]);E>.05&&(i.q=cr($e(Ze([h[2]/E,0,-h[0]/E],(s.stall-l)/s.stall*1.4*En*E),i.q)))}h=Oe(i.q);const x=t.brake?s.stall*.93:t.boost?s.boost:s.slow+(s.full-s.slow)*t.throttle;l=Math.max(4,l+((x-l)*(t.brake?.9:t.boost?.55:.32)-kw*h[1])*En);const y=1-Math.exp(-En*5*d);let b=[i.v[0]/l,i.v[1]/l,i.v[2]/l];b=[b[0]+(h[0]-b[0])*y,b[1]+(h[1]-b[1])*y,b[2]+(h[2]-b[2])*y];const S=Math.hypot(...b)||1;return i.v=[b[0]/S*l,b[1]/S*l,b[2]/S*l],Yp(i,ce(i.at,i.v[0]*En,i.v[1]*En,i.v[2]*En),e,n,c,!1)||jp(i,e,n,c,!1),c}function Yp(i,t,e,n,s,a){const r=e.ground(i.at.lon,i.at.lat),o=e.ground(t.lon,t.lat),c=Oe(i.q);if(i.at=t,!(o>-1/0&&t.alt<o+n.belly))return!1;const l=r>-1/0?(o-r)/En:0,h=l-i.v[1],u=Math.hypot(c[0],c[2])||1,f=Ln(i.q),d=ps(i.q);return h>(a?Ow:Kf)||a&&(d[1]<.8||l>12)?(i.down=!0,i.at.alt=Math.max(t.alt,o),s.push({type:"crash",into:"ground"}),!0):(i.at.alt=o+n.belly,i.v[1]=Math.max(i.v[1],Math.min(l,Kf)),a?(i.v[0]*=.9996,i.v[2]*=.9996,i.w[1]=-Math.atan2(-f[1],d[1])*4,c[1]<0&&(i.w[0]=Math.max(i.w[0],0),i.q=cr($e(Ze([-c[2]/u,0,c[0]/u],Math.min(1.2*En,-c[1])),i.q)))):(i.v[0]*=.998,i.v[2]*=.998,c[1]<.02&&(i.q=cr($e(Ze([-c[2]/u,0,c[0]/u],1.2*En),i.q)))),s.push({type:"skim"}),!1)}function jp(i,t,e,n,s){const a=t.strike?.(i.at,Ln(i.q),Oe(i.q));if(a){if(a.kind==="landmark"){i.down=!0,n.push({type:"crash",into:"landmark",name:a.name});return}if(n.push({type:"smash",strike:a}),s){i.down=!0,n.push({type:"crash",into:"building"});return}for(let r=0;r<3;r++)i.v[r]*=.93;i.w[1]+=(i.tick&1?1:-1)*e.arcade.roll*(.7/3.4)}}const ns=9.81,gu=4,nn=1/Ve/gu;function ds(i){const t=Math.max(-500,Math.min(6e4,i)),e=Math.min(t,11e3),n=288.15-.0065*e;let s=n,a=101325*(n/288.15)**5.2559;if(t>11e3&&(a*=Math.exp(-ns*(Math.min(t,2e4)-11e3)/(287.05*n))),t>2e4){const r=Math.min(t,32e3);s=n+.001*(r-2e4),a*=(s/n)**-34.163,t>32e3&&(a*=Math.exp(-ns*(t-32e3)/(287.05*s)))}return{rho:a/(287.05*s),sound:Math.sqrt(1.4*287.05*s)}}const je=(i,t,e)=>Math.max(t,Math.min(e,i)),h0=(i,t)=>1/(1+Math.exp((i.stall-Math.abs(t))/i.soft*2.2)),Bw=(i,t)=>{const e=h0(i,t);return(1-e)*(i.cl0+i.cla*t)+e*1.8*Math.sin(t)*Math.cos(t)};function u0(i,t,e=0){const n=h0(i,t),s=i.cl0+i.cla*t,a=1/(Math.PI*i.e*(i.span*i.span/i.area)),r=je((e-i.mdd)/.16,0,1);return i.cd0+(1-n)*a*s*s+n*1.8*Math.sin(t)**2+i.cdw*r*r*(3-2*r)*(e>1.2?(1.2/e)**(i.sleek??1):1)}const ri=.8;function Ol(i,t,e,n,s){const a=Math.min(1,n/ds(i.rated).rho)**i.fade;if(i.watts){const f=i.watts/i.still;return t*a*i.watts/(Math.max(0,e)**4+f**4)**.25}const r=e/s,o=i.dry,c=i.wet,l=c>o,u=(1+(i.dash??0)*je((r-.6)/.3,0,1)*je((t-ri)/(1-ri),0,1))*(l?t<=ri?t/ri*o:o+(t-ri)/(1-ri)*(c-o):t*o);return i.ram?u*a*(1+i.ram*Math.min(r,i.swallow)**2)*(1-je((r-i.swallow)/.25,0,.9)):u*a*(l?(1-.25*r+.22*r*r)*(1-je((r-1.75)/.3,0,.9)):Math.max(.35,1-.75*r+.25*r*r))}function Kp(i,t,e){const n=i.aero,{rho:s,sound:a}=ds(t),r=.5*s*e*e*n.area,o=je((n.mass*ns/r-n.cl0)/n.cla,-.1,n.stall*.85),c=r*u0(n,o,e/a);let l=0,h=1;for(let u=0;u<24;u++){const f=(l+h)/2;Ol(n,f,e,s,a)<c?l=f:h=f}return{aoa:o,throttle:h}}function zl(i,t){const e=i.aero,{rho:n,sound:s}=ds(t);let a=0;for(let r=20;r<1400;r+=1){const o=.5*n*r*r*e.area,c=(e.mass*ns/o-e.cl0)/e.cla;c<e.stall*.9&&Ol(e,1,r,n,s)>=o*u0(e,c,r/s)&&(a=r)}return a}const Hw=(i,t)=>t<2e3?i.start:Math.max(i.start*.9,Math.min(zl(i,t)*.93,i.start*Math.sqrt(ds(0).rho/ds(t).rho)));function Zp(i,t,e,n=i.start){const s=Oe(e),a=Kp(i,t.alt,n);return{at:{...t},q:$e(e,Ze([1,0,0],a.aoa)),v:[s[0]*n,s[1]*n,s[2]*n],w:[0,0,0],down:!1,tick:0,real:{power:a.throttle,trim:a.aoa,feet:0,s:[0,0,0],g:1,aoa:a.aoa,slip:0,mach:n/ds(t.alt).sound,stalled:0}}}const Gw=.12,Vw=2;function Ww(i,t,e,n=Ro){if(i.tick++,i.down)return[];const s=n.aero,a=i.real??=Zp(n,i.at,i.q).real,r=s.mass*ns,o=je(t.throttle,0,1);a.power+=(o-a.power)*(1-Math.exp(-1/Ve/s.lag));const c=1-Math.exp(-1/Ve/.09);a.s[0]+=(je(t.pitch,-1,1)-a.s[0])*c,a.s[1]+=(je(t.roll,-1,1)-a.s[1])*c,a.s[2]+=(je(t.yaw,-1,1)-a.s[2])*c;const{rho:l,sound:h}=ds(i.at.alt),u=s.span/2;let f=0;const d=t.pitch===0,g=Math.abs(t.pitch)<=.02;s.prop&&!a.feet&&(a.feet=Ol(s,a.power,Math.hypot(...i.v),l,h)/(.5*l*Math.max(400,i.v[0]**2+i.v[1]**2+i.v[2]**2)*s.area));for(let p=0;p<gu;p++){const w=Oe(i.q),x=Ln(i.q),y=ps(i.q),b=it=>i.v[0]*it[0]+i.v[1]*it[1]+i.v[2]*it[2],S=b(w),E=b(x),R=-b(y),_=Math.max(6,Math.hypot(...i.v)),M=Math.atan2(R,S),T=Math.asin(je(E/_,-1,1)),P=.5*l*_*_,k=P*s.area,N=h0(s,M),[H,F,z]=i.w,U=u/_,W=je(Math.abs(F)/(.35*Math.min(s.pMax,s.helix/U)),0,1),X=x[1]*x[1]+y[1]*y[1],J=y[1]/(Math.sqrt(X)||1),ut=je((J-.3)/.25,0,1),ht=y[1]+(1-W)*(J>.3?ut*x[1]*x[1]/y[1]:0);a.trim+=(je((ht*r/k-s.cl0)/s.cla,-s.stall*.7,s.stall*.85)-a.trim)*(1-Math.exp(-nn/.07));const Lt=Math.max(a.trim+.02,Math.min(s.most,(s.gMax*r/k-s.cl0)/s.cla)),yt=Math.min(a.trim-.02,Math.max(-s.stall*.8,(s.gMin*r/k-s.cl0)/s.cla));let Y=d?a.trim:a.s[0]>0?a.trim+(Lt-a.trim)*a.s[0]:a.trim+(a.trim-yt)*a.s[0];const Q=[i.v[0]/_,i.v[1]/_,i.v[2]/_],dt=d?1:1-Math.min(1,Math.abs(a.s[0])*25);let At=0;if(!a.to||!g){a.go=H;const it=Math.cos(a.trim),Dt=Math.sin(a.trim);a.to=[w[0]*it-y[0]*Dt,w[1]*it-y[1]*Dt,w[2]*it-y[2]*Dt]}else{const it=(a.go??0)*nn,Dt=a.to;a.go=d?(a.go??0)*Math.exp(-nn/Gw):0;const O=Dt;if(Math.abs(it)>1e-7){const rt=Dt[0]*w[0]+Dt[1]*w[1]+Dt[2]*w[2],nt=Dt[0]*y[0]+Dt[1]*y[1]+Dt[2]*y[2];a.to=[Dt[0]+(y[0]*rt-w[0]*nt)*it,Dt[1]+(y[1]*rt-w[1]*nt)*it,Dt[2]+(y[2]*rt-w[2]*nt)*it];const wt=Math.hypot(...a.to);a.to=[a.to[0]/wt,a.to[1]/wt,a.to[2]/wt]}const at=a.to,pt=Math.hypot(at[0],at[2]),Mt=Math.hypot(Q[0],Q[2]);if(pt>.03&&Mt>.03){const rt=Math.atan2(at[2]*Q[0]-at[0]*Q[2],at[0]*Q[0]+at[2]*Q[2])*(1-W)*(1-Math.exp(-nn*12)),nt=Math.cos(rt),wt=Math.sin(rt);a.to=[at[0]*nt+at[2]*wt,at[1],at[2]*nt-at[0]*wt]}d&&(At=Vw*(H-((a.to[0]-O[0])*y[0]+(a.to[1]-O[1])*y[1]+(a.to[2]-O[2])*y[2])/nn)/Math.sqrt(-s.cma*k*s.chord/s.iy))}const mt=(a.to[0]-Q[0])*y[0]+(a.to[1]-Q[1])*y[1]+(a.to[2]-Q[2])*y[2]-At,$t=je(Y+mt*dt,Math.max(yt,-s.stall*.8),Math.min(Lt,s.stall*.9));if(dt>0){if(dt===1&&Math.abs(Y+mt-$t)>.01){const it=1-Math.exp(-nn*.25);a.to=[a.to[0]+(Q[0]-a.to[0])*it,a.to[1]+(Q[1]-a.to[1])*it,a.to[2]+(Q[2]-a.to[2])*it]}Y=$t}d&&(a.s[0]=je(Y>a.trim?(Y-a.trim)/(Lt-a.trim):(Y-a.trim)/(a.trim-yt),-1,1));const re=(s.cl0+s.cla*Y)*k/r-1,D=s.cmq*s.chord/(2*_)*re*ns/_/s.cma,oe=Bw(s,M),Ft=u0(s,M,_/h)+(t.brake?s.brake:0)+.6*Math.sin(T)**2,Ot=Ol(s,a.power,S,l,h);a.feet+=(Ot/k-a.feet)*(1-Math.exp(-nn/2.5));const bt=Math.cos(M),me=Math.sin(M),Tt=k*(oe*me-Ft*bt)+Ot,Yt=k*s.cyb*Math.sin(T),Be=k*(oe*bt+Ft*me);f+=Be/r/gu;for(let it=0;it<3;it++)i.v[it]+=(Tt*w[it]+Yt*x[it]+Be*y[it])/s.mass*nn;i.v[1]-=ns*nn;const Ie=s.chord/(2*_),I=1-.75*N,A=Math.min(s.helix,s.pMax*U),q=.7*Math.sqrt(-s.cma*k*s.chord*s.iy)*(1-N),et=k*s.chord*s.cma*(Math.sin(M)-Math.sin(Y+(M>s.stall?0:D)))+q*((Be*bt+Tt*me)/s.mass-ns*(y[1]*bt+w[1]*me))/_,st=-k*s.chord*s.cmq*Ie+q,tt=k*s.span*(s.clb*T-s.clp*A*a.s[1]*I+s.clr*U*z),It=-k*s.span*s.clp*U*(1-s.spin*N),ft=Math.hypot(x[1],y[1])||1,Rt=ns*-x[1]/ft/_*(Math.abs(w[1])<.9?1-W:0)+F*Math.sin(je(M,-.3,.3)),Pt=1.5*Math.sqrt(s.cnb*k*s.span*s.iz)*(1-N*Math.min(1,3*Math.max(d?0:Math.abs(a.s[0]),Math.abs(a.s[2])))),lt=.15+.85*N,vt=Math.min(1,(n.start*1.2)**2/(_*_)),Bt=k*s.span*(s.cnb*(Math.sin(T)+s.slip*a.s[2]*vt)+(s.cnp*U*F+s.adverse*a.s[1]*I)*lt-s.cnr*U*Rt)+Pt*Rt-k*s.span*s.prop*lt*je(Ot/k-a.feet,-.15,.35),kt=-k*s.span*s.cnr*U+Pt;i.w=[(H+(et+(s.iz-s.ix)*F*z)/s.iy*nn)/(1+st/s.iy*nn),(F+(tt+(s.iy-s.iz)*H*z)/s.ix*nn)/(1+It/s.ix*nn),(z+(Bt+(s.ix-s.iy)*F*H)/s.iz*nn)/(1+kt/s.iz*nn)];for(let it=0;it<3;it++)i.w[it]=je(i.w[it],-9,9);i.q=cr($e(i.q,$e($e(Ze([1,0,0],i.w[0]*nn),Ze([0,0,1],-i.w[1]*nn)),Ze([0,1,0],-i.w[2]*nn)))),a.aoa=M,a.slip=T,a.stalled=N,a.mach=_/h}a.g=f;const v=[],m=ce(i.at,i.v[0]/Ve,i.v[1]/Ve,i.v[2]/Ve);return Yp(i,m,e,n,v,!0)||jp(i,e,n,v,!0),v}const Ks=(i,t,e,n=1300)=>({name:"a pair of 20 mm cannon it never had",rpm:n,spin:0,speed:860,drag:6e-4,spread:4,bite:.42,kick:0,at:[[i,t,e],[-i,t,e]],meet:350}),Zf={hornet:{name:"M61 Vulcan, 20 mm",rpm:6e3,spin:.3,speed:1050,drag:45e-5,spread:4,bite:.32,kick:17e3,at:[[0,.45,-8.3]]},raptor:{name:"M61A2 Vulcan, 20 mm",rpm:6600,spin:.25,speed:1050,drag:45e-5,spread:4,bite:.32,kick:18500,at:[[1.35,.5,-3.2]]},lightning:{name:"GAU-22 Equalizer, 25 mm",rpm:3300,spin:.4,speed:1040,drag:35e-5,spread:4,bite:.55,kick:15e3,at:[[-1.15,.55,-3.4]]},felon:{name:"GSh-30-1, 30 mm",rpm:1650,spin:0,speed:880,drag:32e-5,spread:4.5,bite:.8,kick:2e4,at:[[1.05,.35,-5.4]]},warthog:{name:"GAU-8 Avenger, 30 mm",rpm:3900,spin:.55,speed:1010,drag:18e-5,spread:5,bite:1,kick:45e3,at:[[-.1,-.5,-8.6]]},spitfire:{name:"two Hispano 20 mm cannon",rpm:1300,spin:0,speed:860,drag:6e-4,spread:4,bite:.32,kick:0,at:[[2.35,-.2,-1.6],[-2.35,-.2,-1.6]],meet:230},triplane:{name:"two LMG 08/15 machine guns, 7.92 mm",rpm:900,spin:0,speed:820,drag:.0011,spread:6,bite:.12,kick:0,at:[[.13,.5,-1.4],[-.13,.5,-1.4]]},stunt:Ks(1.6,-.35,-1.6),cessna:Ks(2.2,.75,-.8),jumbo:Ks(6,-3,-14),concorde:Ks(3,-1.4,-12),blackbird:Ks(1.6,-.3,-14),darkstar:Ks(1.1,-.3,-8),paper:Ks(.8,.1,-3)},f0=i=>Zf[i]??Zf.stunt,Jf=9.81,qw=4;class $w{constructor(t){this.gun=t}turning=0;owed=0;turn=0;rng=625341585;suit(t){this.gun=t,this.turning=this.owed=0}draw(){this.rng=this.rng+1831565813|0;let t=Math.imul(this.rng^this.rng>>>15,1|this.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}pull(t,e,n,s,a){const r=this.gun,o=this.turning;if(this.turning=t?r.spin?Math.min(1,o+e/r.spin):1:r.spin?Math.max(0,o-e/(r.spin*2)):0,!t)return this.owed=0,[];!o&&!r.spin&&(this.owed=1);const c=r.rpm/60*(o+this.turning)*.5;this.owed+=c*e;const l=Oe(s),h=Ln(s),u=ps(s),f=[];for(;this.owed>=1;this.owed--){const d=r.at[this.turn++%r.at.length],g=Math.min(e,(this.owed-1)/Math.max(1,c)),v=this.draw()*Math.PI*2,m=r.spread/1794*Math.sqrt(-2*Math.log(1-this.draw()*.9999)),p=Math.cos(v)*m-(r.meet?d[0]/r.meet:0),w=Math.sin(v)*m,x=[0,0,0],y=[0,0,0];for(let b=0;b<3;b++)x[b]=a[b]+r.speed*(l[b]+h[b]*p+u[b]*w),y[b]=h[b]*d[0]+u[b]*d[1]-l[b]*d[2]+(x[b]-a[b])*g;f.push({at:ce(n,...y),v:x,age:g,bite:r.bite})}return f}}function vu(i,t,e,n=1){const s=Math.hypot(...i.v),a=1/(1+e*n*s*t);i.at=ce(i.at,i.v[0]*t,i.v[1]*t-Jf*t*t/2,i.v[2]*t),i.v=[i.v[0]*a,(i.v[1]-Jf*t)*a,i.v[2]*a],i.age+=t}function Xw(i,t,e,n,s,a=1){const r=Oe(e),o={at:ce(t,r[0]*12,r[1]*12,r[2]*12),v:[n[0]+r[0]*i.speed,n[1]+r[1]*i.speed,n[2]+r[2]*i.speed],age:0};let c=null;for(;o.age<3;){if(vu(o,1/90,i.drag,a),s(o.at))return{at:o.at,hit:!0};!c&&o.age>1.5&&(c=o.at)}return{at:c,hit:!1}}class Yw{constructor(t){this.apart=t}open=[];since=0;add(t){for(const e of this.open)if(this.apart(e.at,t.at)<7){e.n++,e.bite+=t.bite;const n=1/e.n;e.at={lon:e.at.lon+(t.at.lon-e.at.lon)*n,lat:e.at.lat+(t.at.lat-e.at.lat)*n,alt:e.at.alt+(t.at.alt-e.at.alt)*n};return}this.open.push({at:{...t.at},v:[...t.v],bite:t.bite,n:1})}take(t){if((this.since+=t)<.1)return[];this.since=0;const e=[];for(let n=this.open.length-1;n>=0;n--){const s=this.open[n];if(s.bite<.8&&s.n<9){this.open.length>40&&this.open.splice(n,1);continue}this.open.splice(n,1),e.push({at:s.at,v:s.v,r:jw(s.bite)})}return e}clear(){this.open.length=0}}const jw=i=>Math.max(4.5,Math.min(10,4.8*Math.cbrt(i))),Jr=1.943844,Wa=3.28084,hr=1852,Kw=i=>i*Jr,Jp=i=>i*Wa,Qp=i=>Math.round(i).toLocaleString("en"),an=(i,t=1)=>`${Qp(Math.round(Jp(i)/t)*t)} ft`,bl=i=>i<900?an(i,i<60?1:10):i<18e3?`${(i/hr).toFixed(1)} nm`:`${Qp(i/hr)} nm`,Zw=15,Jw=1.1,Qw=.55;class tM{constructor(t){this.all=t}back=0;shown=0;from=0;t=1;still=0;get spent(){return this.back>=this.all-1e-6}tap(){this.from=this.shown,this.back=Math.min(this.all,this.back+Zw),this.t=0,this.still=0}step(t,e=!0){this.t=Math.min(1,this.t+t/Qw);const n=this.t*this.t*(3-2*this.t);return this.shown=this.from+(this.back-this.from)*n,this.t>=1&&(this.still+=t),this.t>=1&&this.still>=Jw&&e}}class eM{constructor(t=120){this.most=t}last=-1/0;far=0;back(t,e){return this.far=t-this.last<Math.max(12,this.far*1.5)?Math.min(this.most,Math.max(e,this.far*2)):e,this.last=t,this.far}}const Ls=255,nM=5e3;function iM(i){const t=[];for(const e of i)t.length&&t.at(-1).from===e.from&&t.pop(),t.at(-1)?.dye!==e.dye&&t.push({...e});return t[0]&&(t[0].from=0),t.length>1||t[0]?.dye===Ls?t:void 0}function sM(i,t,e){let n=e;for(const s of i.ink??[]){if(s.from>t)break;n=s.dye}return n}const Qf=2,aM=864e3,Bl=1e7,tm=20,em=1e3;class rM{constructor(t=10){this.hz=t}s=[];ink=[];dye=0;get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,e){this.ink.at(-1)?.dye!==this.dye&&this.ink.push({from:this.n,dye:this.dye}),this.s.push(t.lon,t.lat,t.alt,...e)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7,this.ink=this.ink.filter(e=>e.from<this.n)}drop(t){this.s.splice(0,Math.max(0,t)*7),this.ink=nm(this.ink,t)}inkOf(t){let e=this.dye;for(const n of this.ink){if(n.from>t)break;e=n.dye}return e}clear(){this.s.length=0,this.ink=[]}pose(t){const e=t*7,n=this.s;return{at:{lon:n[e],lat:n[e+1],alt:n[e+2]},q:[n[e+3],n[e+4],n[e+5],n[e+6]]}}flight(){return oM(Array.from({length:this.n},(t,e)=>this.pose(e)),this.hz,this.ink)}}const nm=(i,t)=>{const e=[];for(const n of i)n.from<=t?(e.length=0,e.push({from:0,dye:n.dye})):e.push({from:n.from-t,dye:n.dye});return e};function oM(i,t,e=[]){const n=i.length,s={hz:t,n,lon:new Float64Array(n),lat:new Float64Array(n),alt:new Float64Array(n),q:new Float64Array(n*4)};return i.forEach((a,r)=>{s.lon[r]=a.at.lon,s.lat[r]=a.at.lat,s.alt[r]=a.at.alt,s.q.set(a.q,r*4)}),e.length&&(s.ink=e.map(a=>({...a}))),s}const ao=i=>Math.max(0,i.n-1)/i.hz,Jn=(i,t)=>({at:{lon:i.lon[t],lat:i.lat[t],alt:i.alt[t]},q:[i.q[t*4],i.q[t*4+1],i.q[t*4+2],i.q[t*4+3]]});function th(i,t,e){t=Math.max(0,Math.min(i.n-1,Math.round(t))),e=Math.max(t,Math.min(i.n-1,Math.round(e)));const n=i.ink&&nm(i.ink,t).filter(s=>s.from<=e-t);return{...n?{ink:n}:{},hz:i.hz,n:e-t+1,lon:i.lon.slice(t,e+1),lat:i.lat.slice(t,e+1),alt:i.alt.slice(t,e+1),q:i.q.slice(t*4,(e+1)*4)}}const d0=(i,t)=>i-360*Math.round((i-t)/360);function Cn(i,t){const e=Math.max(0,Math.min(i.n-1,t*i.hz)),n=Math.min(i.n-2,Math.floor(e));if(i.n<2)return Jn(i,0);const s=e-n,a=l=>{const h=l(n),u=l(n+1);return r(n?l(n-1):2*h-u,h,u,n+2<i.n?l(n+2):2*u-h)},r=(l,h,u,f)=>h+.5*s*(u-l+s*(2*l-5*h+4*u-f+s*(3*(h-u)+f-l))),o=i.lon[n],c=a(l=>d0(i.lon[l],o));return{at:{lon:c>180?c-360:c<-180?c+360:c,lat:a(l=>i.lat[l]),alt:a(l=>i.alt[l])},q:ac(Jn(i,n).q,Jn(i,n+1).q,s)}}function lM(i){let t=0;for(let e=1;e<i.n;e++)t+=Fl(Jn(i,e-1).at,Jn(i,e).at);return t}class cM{b=[];int(t){let e=t<0?-t*2-1:t*2;for(;e>=128;)this.b.push(e%128|128),e=Math.floor(e/128);this.b.push(e)}}class hM{constructor(t,e=0){this.b=t,this.at=e}int(){let t=0,e=1;for(let n=0;n<8;n++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*e,s<128)return t%2?-(t+1)/2:t/2;e*=128}throw new Error("flight: a number too long")}}function uM(i){const t=new cM,e=iM(i.ink??[]);if(t.b.push(65,67,83,89,e?2:1),t.int(i.hz),t.int(i.n),e){t.int(e.length);let r=0;for(const o of e)t.int(o.from-r),t.int(o.dye),r=o.from}const n=(r,o)=>{let c=0,l=0;for(let h=0;h<i.n;h++){const u=Math.round(r[h]*o),f=u-c;t.int(h>1?f-l:f),c=u,l=f}},s=Float64Array.from(i.lon);for(let r=1;r<i.n;r++)s[r]=d0(s[r],s[r-1]);n(s,Bl),n(i.lat,Bl),n(i.alt,tm);const a=Float64Array.from(i.q);for(let r=1;r<i.n;r++){let o=0;for(let c=0;c<4;c++)o+=a[r*4+c]*a[r*4-4+c];if(o<0)for(let c=0;c<4;c++)a[r*4+c]*=-1}for(let r=0;r<4;r++){let o=0;for(let c=0;c<i.n;c++){const l=Math.round(a[c*4+r]*em);t.int(l-o),o=l}}return Uint8Array.from(t.b)}function fM(i){if(i[0]!==65||i[1]!==67||i[2]!==83||i[3]!==89)throw new Error("flight: not one");if(i[4]!==1&&i[4]!==Qf)throw new Error(`flight: version ${i[4]}, this game reads ${Qf}`);const t=new hM(i,5),e=t.int(),n=t.int();if(e<1||e>60||n<2||n>aM||n*7>i.length)throw new Error("flight: rate or count");let s;if(i[4]===2){const h=t.int();if(h<1||h>nM||h>n)throw new Error("flight: its ink");s=[];let u=0;for(let f=0;f<h;f++){const d=t.int(),g=t.int();if(u+=d,(f?d<1:d!==0)||u>=n||g<0||g>255)throw new Error("flight: its ink");s.push({from:u,dye:g})}}const a=h=>{const u=new Float64Array(n);let f=0,d=0;for(let g=0;g<n;g++){const v=g>1?t.int()+d:t.int();f+=v,d=v,u[g]=f/h}return u},r=a(Bl),o=a(Bl),c=a(tm),l=new Float64Array(n*4);for(let h=0;h<4;h++){let u=0;for(let f=0;f<n;f++)u+=t.int(),l[f*4+h]=u/em}for(let h=0;h<n;h++){r[h]=d0(r[h],0);const u=Math.hypot(l[h*4],l[h*4+1],l[h*4+2],l[h*4+3]);if(!(Math.abs(o[h])<=85.1)||!(c[h]>-1e3&&c[h]<1e5)||!(u>.5&&u<2))throw new Error("flight: leaves the world");for(let f=0;f<4;f++)l[h*4+f]/=u}return{hz:e,n,lon:r,lat:o,alt:c,q:l,...s?{ink:s}:{}}}const Dr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],es=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],oi=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]};function Hl(i,t){i=oi(i);let e=es(i,t);Math.hypot(...e)<1e-4&&(e=es(i,[1,0,0])),e=oi(e),t=es(e,i);const n=[e[0],t[0],-i[0],e[1],t[1],-i[1],e[2],t[2],-i[2]],s=n[0]+n[4]+n[8];if(s>0){const r=Math.sqrt(s+1)*2;return[(n[7]-n[5])/r,(n[2]-n[6])/r,(n[3]-n[1])/r,r/4]}if(n[0]>n[4]&&n[0]>n[8]){const r=Math.sqrt(1+n[0]-n[4]-n[8])*2;return[r/4,(n[1]+n[3])/r,(n[2]+n[6])/r,(n[7]-n[5])/r]}if(n[4]>n[8]){const r=Math.sqrt(1+n[4]-n[0]-n[8])*2;return[(n[1]+n[3])/r,r/4,(n[5]+n[7])/r,(n[2]-n[6])/r]}const a=Math.sqrt(1+n[8]-n[0]-n[4])*2;return[(n[2]+n[6])/a,(n[5]+n[7])/a,a/4,(n[3]-n[1])/a]}const Sl=["chase","far","nose","wing","back","ground"],dM={chase:"Behind",far:"Far behind",nose:"Nose",wing:"Wing tip",back:"Looking back",ground:"Watched go by"},pM={yaw:0,pitch:0};class xu{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;was=null;lean=0;calm=1;right=1;size=1;cruise=95;top=250;suit(t,e,n){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=e,this.top=n}reset(){this.fresh=!0}see(t,e,n,s,a=1,r=pM,o){const c=Oe(e),l=ps(e),h=o&&n>8?oi(o):c,u=z=>this.fresh?1:1-Math.exp(-s*z),f=z=>{const U=Math.max(0,Math.min(1,z));return U*U*(3-2*U)},d=.6*f((Math.acos(Math.max(-1,Math.min(1,Dr(c,h))))-.07)/.25),g=oi([0,1,2].map(z=>h[z]+(c[z]-h[z])*d));let v=0,m=0;if(this.was&&s>0&&!this.fresh){const z=$e([-this.was[0],-this.was[1],-this.was[2],this.was[3]],e),U=z[3]<0?-2:2;m=z[0]*U/s,v=-z[2]*U/s}this.was=[...e];const p=u(5.5);this.f=oi([0,1,2].map(z=>this.f[z]+(g[z]-this.f[z])*p));const w=this.f,x=oi(es(w,this.u));this.u=es(x,w);const y=Math.hypot(w[0],w[2]),b=y>.001?[-w[2]/y,0,w[0]/y]:x,S=es(b,w),E=Math.atan2(Dr(l,b),Dr(l,S));this.calm+=(1-f((Math.abs(v)-.5)/.9)-this.calm)*u(Math.abs(v)>.9?12:3),this.lean+=(Math.max(-1.2,Math.min(1.2,E))*.36*(1-f((Math.abs(E)-1.35)/.6))*this.calm-this.lean)*u(3.2);const R=Math.atan2(Dr(this.u,b),Dr(this.u,S)),_=Math.abs(R)>1.4&&Math.abs(m)>.15;this.right+=((_?0:1)-this.right)*u(_?20:1.6);const M=Math.atan2(Math.sin(this.lean-R),Math.cos(this.lean-R))*u(4.5*this.right*f((y-.2)/.4)),T=this.fresh?9:2.6*s;this.fresh&&y<.2?this.u=l:this.u=oa(Ze(w,Math.max(-T,Math.min(T,M))),this.u),this.fast+=(Math.max(0,Math.min(1,(n-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;let P=this.f,k=oi(es(es(this.f,this.u),this.f));if(r.yaw||r.pitch){const z=$e(Ze(k,-r.yaw),Ze(oi(es(P,k)),r.pitch));P=oa(z,P),k=oa(z,k)}const N=(19+5*this.fast)*this.size*a,H=5.2*this.size*a;return{at:ce(t,-P[0]*N+k[0]*H,-P[1]*N+k[1]*H,-P[2]*N+k[2]*H),q:Hl([P[0]-k[0]*.1,P[1]-k[1]*.1,P[2]-k[2]*.1],k),fov:62+16*this.fast}}}class mM{chase=new xu;cam_="chase";from=null;t=1;last=null;spot=null;side=1;held=0;swing={yaw:0,pitch:0};want={yaw:0,pitch:0};shape=[4.5,4.3,4.1];get cam(){return this.cam_}set cam(t){t!==this.cam_&&(this.last&&(this.from={off:Pe(this.last.at,this.last.v.at),q:this.last.v.q,fov:this.last.v.fov},this.t=0),this.cam_=t,this.spot=null,this.ahead())}get away(){return Math.abs(this.want.yaw)+Math.abs(this.want.pitch)>.01}look(t,e){this.want.yaw+=t,this.want.pitch=Math.max(-1.3,Math.min(1.3,this.want.pitch+e))}ahead(){this.want.pitch=0,this.want.yaw=0;const t=Math.PI*2;this.swing.yaw-=Math.round(this.swing.yaw/t)*t}reset(){this.chase.reset(),this.spot=null,this.last=null,this.t=1}get inside(){return this.cam_==="nose"?this.t>.7:!!this.from&&this.t<.3&&Math.hypot(...this.from.off)<this.shape[1]*1.5}turned(t){const e=1-Math.exp(-t*14);return this.swing.yaw+=(this.want.yaw-this.swing.yaw)*e,this.swing.pitch+=(this.want.pitch-this.swing.pitch)*e,this.swing}see(t,e,n,s,a){this.turned(s);const r=Math.hypot(...n),o=this.swing,c=this.cam_,[l,h,u]=this.shape,f=(v,m,p)=>{const w=oa(e,[v,m,p]);return ce(t,w[0],w[1],w[2])};let d=this.chase.see(t,e,r,s,c==="far"?2.3:1,c==="back"?{yaw:o.yaw+Math.PI,pitch:o.pitch}:o,n);const g=$e(Ze([0,1,0],-o.yaw),Ze([1,0,0],o.pitch));if(c==="nose")d={at:f(0,h*.12+.3,-h*.75),q:$e(e,g),fov:74};else if(c==="wing"){const v=[l*1.35+3,1.2+l*.2,u+l*1.1],m=oi([-v[0]*.8,-v[1]*.5,-v[2]-h*1.1]);d={at:f(...v),q:$e($e(e,Hl(m,[0,1,0])),g),fov:66}}else if(c==="ground"){if(this.held+=s,!this.spot||Fl(this.spot,t)>Math.max(500,r*4.2)+h*12||this.held>9){const w=Math.hypot(n[0],n[2])||1,x=Math.max(90,r*2.3),y=(14+h*3)*(this.side=-this.side);this.spot=ce(t,n[0]/w*x+-n[2]/w*y,n[1]*2.3-4,n[2]/w*x+n[0]/w*y),this.held=0}const v=a(this.spot.lon,this.spot.lat);this.spot.alt<v+3&&(this.spot.alt=v+3);const m=Pe(this.spot,t),p=Math.hypot(...m);d={at:this.spot,q:$e(Hl(oi(m),[0,1,0]),g),fov:Math.max(14,Math.min(62,Math.atan((26+h*4)/p)*360/Math.PI))}}if(this.from&&this.t<1){this.t=Math.min(1,this.t+s/.55);const v=this.t*this.t*(3-2*this.t),m=Pe(t,d.at),p=this.from.off;d={at:ce(t,p[0]+(m[0]-p[0])*v,p[1]+(m[1]-p[1])*v,p[2]+(m[2]-p[2])*v),q:ac(this.from.q,d.q,v),fov:this.from.fov+(d.fov-this.from.fov)*v}}return this.last={v:d,at:{...t}},d}}class gM{constructor(t,e,n=1){this.f=t,this.floor=e,this.size=n}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,e){const n=Cn(this.f,t),s=ao(this.f);if(this.left-=e,!this.spot||this.left<=0||Fl(this.spot,n.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const c=Cn(this.f,Math.min(s,t+1.7)),l=Oe(c.q),h=Math.hypot(l[0],l[2])||1,u=[26,60,34,110][this.n%4]*this.size,f=[4,22,-5,40][this.n%4]*this.size;this.spot=ce(c.at,-l[2]/h*u*this.side,f,l[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const a=Math.cos(this.spot.lat*Math.PI/180)*111319.49,r=oi([((n.at.lon-this.spot.lon+540)%360-180)*a,n.at.alt-this.spot.alt,-(n.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?r:oi([0,1,2].map(c=>this.aim[c]+(r[c]-this.aim[c])*(1-Math.exp(-e*14))));const o=Fl(this.spot,n.at);return{at:this.spot,q:Hl(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/o)*360/Math.PI))}}}const Ia=(i,t,e)=>({value:new B(i,t,e)}),Gl=3,Nt={uSun:{value:new B(-.55,.42,.45).normalize()},uSunAt:{value:new B(-.55,.42,.45).normalize()},uSunlight:Ia(2.5,2.15,1.65),uSkyUp:Ia(.42,.54,.74),uSkyDown:Ia(.3,.27,.24),uZenith:Ia(.13,.3,.66),uRim:Ia(.74,.8,.86),uWarm:Ia(1,.86,.7),uHour:{value:new Kt(1,0,0,0)},uEye:{value:0},uTime:{value:0},uAir:{value:new Kt(1,0,90,0)},uGround:{value:new Ht(0,0)},uSnow:{value:9e3},uLeaves:{value:new Ht(0,0)},uGrain:{value:null},uShadowMap:{value:null},uShadowOf:{value:Array.from({length:Gl},()=>new Se)},uShadowIs:{value:new Kt(0,0,0,0)},uShadowWide:{value:new B(1,1,1)},uCloudMap:{value:null},uCloudAt:{value:new Kt(0,0,1/16e3,0)},uCloudIs:{value:new Kt(1300,2300,0,1)},uCloudLean:{value:new Ht(0,0)},uBounce:{value:null},uBounceAt:{value:new Kt(0,0,.001,0)},uBounceUp:{value:0},uPlan:{value:0},uSkyKept:{value:null},uSkyFar:{value:null},uSkyIs:{value:new B(1,1,0)},uCity:{value:5600},uNight:{value:null},uNightAt:{value:new B(0,0,0)}},ls={blending:wp,blendSrc:Il,blendDst:mo,blendSrcAlpha:Mp,blendDstAlpha:mo},Gt=`precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler3D;
`,Qn=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,ln=`
uniform vec3 uSun, uSunAt, uSunlight, uSkyUp, uSkyDown, uZenith, uRim, uWarm; uniform vec4 uHour, uAir; uniform vec2 uGround; uniform float uEye, uTime, uPlan, uSnow; uniform sampler2D uGrain; 
uniform sampler2DShadow uShadowMap; uniform mat4 uShadowOf[${Gl}]; uniform vec4 uShadowIs; uniform vec3 uShadowWide;
uniform sampler2D uCloudMap; uniform vec4 uCloudAt, uCloudIs; uniform vec2 uCloudLean; uniform sampler2D uBounce; uniform vec4 uBounceAt; uniform float uBounceUp;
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
float heaps(vec2 p) {
  vec2 q = p * uCloudAt.z + uCloudAt.xy; float cover = clamp(uCloudIs.z + dot(uCloudLean, p), 0.0, 1.0); if (cover < 0.02) return 0.0;
  float m = 0.66 * textureLod(uCloudMap, q, 0.0).r + 0.34 * textureLod(uCloudMap, vec2(q.x * 1.83 - q.y * 1.31, q.x * 1.31 + q.y * 1.83), 0.0).r;
  float wide = 0.6 * textureLod(uCloudMap, vec2(q.x * 0.083 + q.y * 0.031, q.y * 0.083 - q.x * 0.031), 0.0).r + 0.4 * textureLod(uCloudMap, vec2(q.x * 0.17 - q.y * 0.23, q.y * 0.17 + q.x * 0.23), 0.0).r - 0.5;
  cover = clamp(cover + 3.4 * wide * cover * (1.0 - cover), 0.0, 1.0); return smoothstep(0.0, 0.30, m - 0.86 + cover * cover);
}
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
  for (int i = 0; i < ${Gl}; i++) {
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
`,vM=Gt+Qn+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,xM=Gt+ln+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n; stand(vP, n);
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,td=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],Vl=(i,t,e)=>i+(t-i)*e;class yM{pos=[];col=[];c=new pe;tri(t,e,n,s){this.c.set(s),this.pos.push(...t,...e,...n);for(let a=0;a<3;a++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,e,n,s,a){this.tri(t,e,n,a),this.tri(t,n,s,a)}body(t,e,n=20,s=2){const a=(r,o)=>{const c=o/n*Math.PI*2,l=Math.sin(c),h=Math.cos(c),u=2/s;return[(r[5]??0)+Math.sign(l)*Math.abs(l)**u*r[1],r[4]+Math.sign(h)*Math.abs(h)**u*(h>0?r[2]:r[3]),r[0]]};for(let r=0;r+1<t.length;r++)for(let o=0;o<n;o++){const c=Math.cos((o+.5)/n*Math.PI*2),l=typeof e=="number"?e:e(r,c,o<n/2?1:-1);this.quad(a(t[r],o),a(t[r+1],o),a(t[r+1],o+1),a(t[r],o+1),l)}}wing(t,e,n,s=4){const a=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],r=(t.length-1)*s,o=(c,l,h)=>{const u=Math.min(t.length-2,Math.floor(c/s)),f=c/s-u,d=t[u],g=t[u+1],v=w=>Vl(d[w],g[w],f),m=a[l],p=m[1]*v(3)*v(4)*h/2;return[v(0)+e[0]*p,v(1)+e[1]*p,v(2)+m[0]*v(3)+e[2]*p]};for(let c=0;c<r;c++)for(let l=0;l+1<a.length;l++)for(const h of[1,-1])this.quad(o(c,l,h),o(c,l+1,h),o(c+1,l+1,h),o(c+1,l,h),typeof n=="number"?n:n((c+.5)/r,(a[l][0]+a[l+1][0])/2,h));for(let c=0;c+1<a.length;c++)this.quad(o(r,c,1),o(r,c+1,1),o(r,c+1,-1),o(r,c,-1),typeof n=="number"?n:n(1,.5,1))}rod(t,e,n,s,a=n,r=8){const o=new B(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),c=new B(0,1,0).cross(o);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();const l=c.clone().cross(o),h=(u,f,d)=>{const g=f/r*Math.PI*2,v=Math.cos(g)*d,m=Math.sin(g)*d;return[u[0]+c.x*v+l.x*m,u[1]+c.y*v+l.y*m,u[2]+c.z*v+l.z*m]};for(let u=0;u<r;u++)this.quad(h(t,u,n),h(e,u,a),h(e,u+1,a),h(t,u+1,n),s),this.tri(t,h(t,u,n),h(t,u+1,n),s),this.tri(e,h(e,u+1,a),h(e,u,a),s)}wheel(t,e,n,s,a){this.rod([t-a/2,e,n],[t+a/2,e,n],s,1513756,s,14),this.rod([t-a*.53,e,n],[t+a*.53,e,n],s*.5,12172996,s*.5,10)}target(t,e,n,s,a){s.forEach(([o,c],l)=>{const h=f=>{const d=f/24*Math.PI*2,g=Math.cos(d)*o,v=Math.sin(d)*o,m=l+1;return[t[0]+e[0]*g+n[0]*v+a[0]*m,t[1]+e[1]*g+n[1]*v+a[1]*m,t[2]+e[2]*g+n[2]*v+a[2]*m]},u=[t[0]+a[0]*(l+1),t[1]+a[1]*(l+1),t[2]+a[2]*(l+1)];for(let f=0;f<24;f++)this.tri(u,h(f),h(f+1),c)})}mesh(){const t=new ge,e=this.pos,n=Array.from({length:e.length/3},(o,c)=>c);t.setAttribute("position",new ae(e,3)),t.setAttribute("color",new ae(this.col,3)),t.setIndex(n),t.computeVertexNormals();const s=t.getAttribute("normal"),a=new Map;for(let o=0;o<e.length/3;o++){const c=`${e[o*3].toFixed(3)},${e[o*3+1].toFixed(3)},${e[o*3+2].toFixed(3)}`,l=a.get(c);l?l.push(o):a.set(c,[o])}const r=Float32Array.from(s.array);for(const o of a.values())for(const c of o){let l=0,h=0,u=0;for(const d of o)r[c*3]*r[d*3]+r[c*3+1]*r[d*3+1]+r[c*3+2]*r[d*3+2]>.6&&(l+=r[d*3],h+=r[d*3+1],u+=r[d*3+2]);const f=Math.hypot(l,h,u)||1;s.setXYZ(c,l/f,h/f,u/f)}return t}}const p0=1054752,m0=10133672,im=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function sm(i,t){const{body:e,trim:n,belly:s}=t;i.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(a,r)=>a<2?n:r<-.35?s:Math.abs(r)<.28&&a>2?n:e),i.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],p0);for(const a of[-1,1])i.wing([[.4*a,-.25,-1.7,1.75,.14],[4.5*a,.05,-1.35,.95,.14]],[0,1,0],(r,o,c)=>r>.66||c<0?n:e,6),i.wing([[.1*a,.3,3,1.05,.1],[1.7*a,.34,3.35,.6,.1]],[0,1,0],(r,o,c)=>c<0?n:e),i.rod([.55*a,-.5,-1.2],[1.05*a,-1.25,-1.35],.05,e),i.wheel(1.05*a,-1.3,-1.35,.24,.16);return i.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],n),{props:[[0,0,-4.12,1]]}}function wM(i,t){const{body:e,trim:n}=t,s=1780280;i.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(a,r)=>a===3&&r>.25||(a===4||a===5)&&r>.28&&r<.93?s:Math.abs(r+.12)<.16?n:e,24,2.7);for(const a of[-1,1])i.wing([[0,.98,-.52,1.63,.13],[2.6*a,1.03,-.52,1.63,.13],[5.5*a,1.12,-.3,1.12,.1]],[0,1,0],(r,o)=>r>.86?n:o>.8?14868440:e,5),i.rod([.5*a,-.42,.05],[2.55*a,.94,.05],.055,e),i.rod([.42*a,-.55,.3],[1.22*a,-1.12,.36],.055,e),i.wheel(1.27*a,-1.17,.36,.22,.16),i.body([[-.1,.03,.03,.03,-1.12,1.27*a],[.12,.13,.14,.16,-1.1,1.27*a],[.5,.12,.13,.15,-1.1,1.27*a],[.95,.02,.02,.02,-1.06,1.27*a]],n,10),i.wing([[.05*a,.34,4.05,1.2,.09],[1.72*a,.34,4.35,.8,.09]],[0,1,0],e);return i.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],a=>a>.75?n:e),i.rod([0,-.4,-1.95],[0,-1.1,-2],.045,m0),i.wheel(0,-1.18,-2,.19,.14),i.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],n,12),{props:[[0,0,-2.58,.95]]}}function MM(i){const s=(l,h)=>Math.sin(l*1.15+h*.7)+Math.sin(h*1.5-l*.55+1.3)>.1?5069370:7034424,a=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],r=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],o=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],c=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];i.body(a.map((l,h)=>[l,r[h],o[h],c[h],.02+h*.012]),(l,h,u)=>h<-.45?11122868:l===8?13226692:s(u*2+h,a[l]+.4),22,2.2),i.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),i.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],p0,16);for(const l of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(f=>{const d=2.55*Math.sqrt(1-f*f);return[5.6*f*l,-.42+.56*f,-.72+(2.55-d)*.33,Math.max(.12,d),.13-.05*f]});i.wing(h,[0,1,0],(f,d,g)=>g<0?11122868:s(f*5.6*l,d*2.4),2),i.target([3.95*l,.075,.27],[1,.1*l,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),i.target([4*l,-.135,.27],[1,.1*l,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),i.target([.345*l,.1,2.75],[0,1,0],[-.09*l,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*l,0,0]),i.body([[.05,.3,.12,.2,-.44,1.55*l],[.9,.3,.1,.22,-.42,1.55*l],[1.4,.26,.05,.05,-.36,1.55*l]],11122868,12,4),i.rod([2.35*l,-.2,-1.35],[2.35*l,-.2,-.4],.05,m0,.06);for(let f=0;f<6;f++)i.rod([.38*l,.2,-2.1+f*.24],[.5*l,.17,-1.98+f*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(f=>{const d=1.25*Math.sqrt(1-f*f);return[1.6*f*l,.28,4.35+(1.25-d)*.35,Math.max(.08,d),.09]});i.wing(u,[0,1,0],(f,d,g)=>g<0?11122868:s(f*2*l,5+d),2)}return i.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(l,h)=>s(1+l*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function _M(i,t){const{trim:r}=t,o=(c,l)=>l>.45?8226963:l<-.3?11844803:10003115;i.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(c,l)=>c<2?9081755:o(c,l),20,2.3),i.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const c of[-1,1])i.wing([[.55*c,.32,-5.6,7.2,.012],[.95*c,.31,-4.5,6.1,.014],[1.3*c,.3,-2.7,4.3,.022],[1.6*c,.28,-.9,2.6,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,3),i.wing([[1.25*c,.26,-.5,4.1,.05],[5.65*c,.1,1.2,1.9,.04]],[0,1,0],(h,u,f)=>f<0?11844803:u>.82?7371654:h>.97?r:8226963,6),i.body([[-2.1,.4,.42,.5,-.38,.98*c],[-.6,.5,.5,.55,-.34,.98*c],[2.2,.62,.56,.6,-.22,.86*c],[4.8,.6,.56,.56,-.08,.74*c],[6.1,.52,.5,.5,-.02,.64*c]],o,18,3),i.quad([.62*c,.02,-2.115],[1.34*c,.02,-2.115],[1.34*c,-.84,-2.115],[.62*c,-.84,-2.115],1316634),i.body([[6.1,.5,.5,.5,-.02,.64*c],[6.65,.44,.44,.44,0,.62*c],[7.2,.35,.35,.35,.02,.6*c]],h=>h?4867651:3883336,16),i.body([[7.19,.34,.34,.34,.02,.6*c],[6.65,.02,.02,.02,.02,.6*c]],1380623,14),i.wing([[1.15*c,.35,2.55,3,.05],[(1.15+2.75*.36)*c,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*c,0],(h,u)=>h>.82?r:u>.75?7371654:10003115,5),i.wing([[1.05*c,-.02,4.4,2.5,.045],[3.35*c,-.08,6.75,1.12,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,4),i.body([[-.6,.02,.02,.02,.1,5.74*c],[-.35,.065,.065,.065,.1,5.74*c],[2.2,.065,.065,.065,.1,5.74*c],[2.3,.02,.02,.02,.1,5.74*c]],14277855,8),i.wing([[5.7*c,.1,1.8,.5,.05],[5.98*c,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function bM(i){const a=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];i.body(a,(r,o)=>o<-.45?12172996:o<-.2&&o>-.35?2060241:16053230,36),i.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const r of[-1,1]){for(let o=0;o<3;o++){const c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o],l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o+1],h=.62,u=.62;i.quad([c[0]*r,c[1]-.05,c[2]-.14],[l[0]*r-.04*r,l[1]-.05,l[2]-.14],[(l[0]-.1)*r,l[1]+h,l[2]+u-.22],[c[0]*r,c[1]+h,c[2]+u-.22],1845043)}for(let o=-26;o<25;o+=1.02)if(Math.abs(o+11)>.9&&Math.abs(o-9)>.9){const c=o>14?Vl(3.2,2.62,(o-14)/11):3.25,l=.62+(o>14?(o-14)*.03:0);i.quad([(c+0)*r,l,o],[(c+0)*r,l,o+.4],[(c-.05)*r,l+.52,o+.4],[(c-.05)*r,l+.52,o],1845043)}for(let o=-26.5;o<-9.5;o+=1.02)i.quad([2.37*r,2.35,o],[2.37*r,2.35,o+.4],[2.3*r,2.85,o+.4],[2.3*r,2.85,o],1845043);i.wing([[2.2*r,-2.3,-12.6,16.6,.13],[11.8*r,-1.35,-4.4,10.4,.1],[31.6*r,.95,13.2,4,.08]],[0,1,0],(o,c,l)=>l<0?10923187:c>.8?10133929:12172996,6),i.wing([[31.6*r,.95,13.4,3.6,.06],[32.2*r,2.75,16.2,1.3,.06]],[1,-.3*r,0],2060241,2);for(const[o,c,l]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])i.body([[l,1.2,1.2,1.2,c,o*r],[l+.35,1.36,1.36,1.36,c,o*r],[l+2.6,1.38,1.38,1.38,c,o*r],[l+4.4,1.05,1.05,1.05,c,o*r]],h=>h?16053230:m0,22),i.body([[l+.12,1.16,1.16,1.16,c,o*r],[l+.7,.35,.35,.35,c,o*r],[l+.25,.02,.02,.02,c,o*r]],2369581,22),i.body([[l+4.3,.78,.78,.78,c,o*r],[l+5.9,.42,.42,.42,c,o*r],[l+6.8,.06,.06,.06,c,o*r]],7169887,16),i.wing([[o*r,c+1.2,l+1.2,6.4,.06],[o*r,c+2.35,l+4.2,6.2,.06]],[1,0,0],12172996,1);i.wing([[.6*r,1.3,25.4,9.2,.09],[11.1*r,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return i.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],r=>r<.28?16053230:im[6-Math.min(6,Math.floor((r-.28)/.72*7))],14),{}}function SM(i){i.body([[-1.75,.3,.3,.3,0],[-1.68,.44,.44,.44,0],[-1.05,.46,.46,.46,0],[-1,.42,.44,.46,0],[0,.38,.42,.45,0],[1.2,.3,.3,.36,.02],[2.6,.17,.17,.2,.08],[3.75,.03,.08,.08,.12]],s=>s<2?9212054:11736603,18,2.8),i.body([[-.1,.02,.02,.02,.42],[.1,.2,.06,.02,.42],[.6,.2,.06,.02,.4],[.8,.02,.02,.02,.38]],p0,12),i.body([[.35,.02,.02,.02,.55],[.45,.12,.14,.1,.58],[.6,.02,.02,.02,.56]],7031343,10);for(const s of[-1,1]){for(const[a,r,o]of[[-.55,2.85,-.75],[.32,3.1,-1.05],[1.28,3.6,-1.35]])i.wing([[0,a,o,1,.13],[r*.94*s,a,o,1,.13],[r*s,a,o+.25,.6,.1]],[0,1,0],(c,l,h)=>h<0?10466493:l>.8?9245719:11736603,3);i.rod([2.35*s,-.55,-.3],[2.35*s,1.28,-.95],.045,14272928);for(const a of[-.9,-.4])i.rod([.38*s,.35,a],[.62*s,1.26,a-.25],.03,9212054);i.rod([.3*s,-.42,-.6],[.78*s,-1.25,-.85],.035,9212054),i.rod([.3*s,-.42,-1],[.78*s,-1.25,-.85],.035,9212054),i.wheel(.84*s,-1.25,-.85,.36,.12),i.rod([.13*s,.5,-1],[.13*s,.5,.05],.045,2237994),i.wing([[.04*s,.16,2.35,1.35,.06],[1.05*s,.16,2.85,.85,.06],[1.4*s,.16,3.2,.4,.05]],[0,1,0],(a,r,o)=>o<0?10466493:11736603,3)}return i.wing([[-.8,-1.25,-1.15,.6,.12],[.8,-1.25,-1.15,.6,.12]],[0,1,0],11736603,2),i.wing([[0,.05,3.3,.55,.06],[0,.5,3.12,.85,.06],[0,.92,3.25,.55,.06],[0,1.04,3.42,.2,.05]],[1,0,0],15789280,3),i.rod([0,-.05,3.3],[0,-.42,3.7],.03,9212054),{props:[[0,0,-1.85,1.3]]}}function EM(i){const s=(o,c)=>c>.2?6845306:9410975;i.body([[-7.75,.12,.1,.16,-.12],[-7.45,.36,.34,.42,-.1],[-6.9,.54,.52,.6,-.06],[-6.2,.62,.62,.7,-.02],[-5.2,.66,.72,.76,0],[-3.2,.68,.8,.8,0],[.5,.66,.76,.76,.02],[3.4,.5,.56,.56,.12],[6,.3,.34,.34,.24],[8,.08,.12,.12,.32]],(o,c)=>o>0&&o<3&&c<-.2&&c>-.62?8264218:s(o,c),26,2.4);const a=-.1,r=-.5;for(let o=0;o<7;o++){const c=o/7*6.283;i.rod([a+Math.cos(c)*.13,r+Math.sin(c)*.13,-8.3],[a+Math.cos(c)*.13,r+Math.sin(c)*.13,-7.1],.035,2764595,.035,6)}i.rod([a,r,-8.05],[a,r,-7.9],.2,2764595,.2,14),i.rod([a,r,-7.5],[a,r,-7],.27,2764595,.3,14);for(const o of[-1,1])for(let c=0;c<6;c++){const l=-7.35+c*.2,h=(.4+Math.min(.24,(l+7.4)*.22))*o,u=(.42+Math.min(.24,(l+7.3)*.22))*o;i.tri([h,-.17,l],[u,-.17,l+.17],[(h+u)/2,-.3,l+.085],15921126),i.tri([h*.97,-.52,l],[u*.97,-.52,l+.17],[(h+u)/2*1.01,-.4,l+.085],15921126)}i.body([[-6.35,.03,.03,.03,.55],[-5.7,.36,.42,.2,.56],[-4.9,.42,.66,.2,.58],[-4.1,.38,.58,.2,.62],[-3.1,.1,.14,.1,.78]],1779248,18);for(const o of[-1,1]){i.wing([[.55*o,-.42,-1.6,3.05,.16],[3.1*o,-.42,-1.6,3.05,.16],[8.3*o,.22,-1.25,2,.13]],[0,1,0],(c,l,h)=>h<0?9410975:l>.78?5989740:6845306,5),i.wing([[8.3*o,.22,-1.25,2,.13],[8.8*o,-.12,-.9,1.4,.1]],[0,1,0],6845306,2);for(const c of[1.5,3.6,4.7,5.9])i.rod([c*o,-.75,-1.5],[c*o,-.75,.7],.08,9410975),c<5&&c>3&&i.body([[-2.2,.02,.02,.02,-1,c*o],[-1.7,.17,.17,.17,-1,c*o],[.4,.17,.17,.17,-1,c*o],[.9,.06,.06,.06,-1,c*o]],5134917,10);i.body([[-2.6,.05,.05,.05,-.85,2.65*o],[-2,.32,.3,.38,-.8,2.65*o],[.4,.32,.3,.38,-.76,2.65*o],[1.6,.05,.05,.05,-.55,2.65*o]],9410975,12),i.wheel(2.65*o,-1.05,-1.3,.36,.22),i.body([[1.35,.72,.72,.72,1.35,1.62*o],[1.7,.82,.82,.82,1.35,1.62*o],[3.4,.82,.82,.82,1.38,1.62*o],[4.5,.68,.68,.68,1.44,1.62*o]],s,22),i.body([[1.45,.7,.7,.7,1.35,1.62*o],[2,.24,.24,.24,1.35,1.62*o],[1.6,.02,.02,.02,1.35,1.62*o]],1382427,20),i.body([[4.4,.52,.52,.52,1.44,1.62*o],[5.2,.4,.4,.4,1.47,1.62*o],[5,.05,.05,.05,1.47,1.62*o]],3815994,16),i.wing([[.4*o,.6,2,2.4,.12],[1.2*o,1,2,2.2,.12]],[0,1,0],6845306,2),i.wing([[0,.26,5.75,2.05,.1],[2.9*o,.26,5.9,1.9,.1]],[0,1,0],(c,l,h)=>h<0?9410975:6845306,3),i.wing([[2.95*o,-.55,5.9,1.9,.09],[2.95*o,.4,5.65,2.2,.09],[2.95*o,2,6.25,1.45,.08]],[1,0,0],c=>c>.85?14201402:6845306,3)}return{}}function TM(i){i.body([[-19,.03,.03,.03,0],[-17.8,.2,.22,.12,.02],[-15.5,.48,.52,.32,.05],[-13,.68,.78,.5,.05],[-10,.78,.86,.64,.03],[-4,.82,.8,.7,0],[5,.82,.74,.7,0],[10,.6,.52,.5,0],[13.7,.05,.05,.05,0]],(s,a)=>a>0?1908774:1382172,22);for(const s of[-1,1]){i.wing([[.05*s,-.02,-18.8,25,.004],[.55*s,-.02,-17.2,23.2,.008],[1.15*s,-.02,-14.2,20.2,.012],[1.6*s,-.02,-9.5,15.5,.014],[1.85*s,-.02,-3.5,10,.02]],[0,1,0],(r,o,c)=>c>0?1908774:1382172,3),i.wing([[1.3*s,0,-2.6,13.6,.035],[6.6*s,-.04,6.4,4.8,.035],[8.2*s,-.1,9.3,1.9,.03],[8.5*s,-.12,10.1,1,.03]],[0,1,0],(r,o,c)=>c>0&&o>.72&&o<.76&&r<.5?10692138:c>0?1908774:1382172,4);const a=4.65*s;i.body([[-2.3,.78,.78,.78,0,a],[-1.2,.9,.9,.9,0,a],[2,.98,.98,.98,0,a],[8.5,.98,.98,.98,0,a],[11.2,.88,.88,.88,0,a],[12.3,.74,.74,.74,0,a]],(r,o)=>o>0?1908774:1382172,24),i.rod([a,0,-4.35],[a,0,-1.9],.02,2303532,.56,20),i.body([[-2.25,.77,.77,.77,0,a],[-1.4,.55,.55,.55,0,a]],723982,20),i.body([[12.2,.72,.72,.72,0,a],[11.4,.02,.02,.02,0,a]],4012084,18),i.wing([[a,.8,6,4.6,.06],[a-.72*s,3.4,8.3,2.2,.05]],[.96,.26*s,0],(r,o)=>r>.55&&r<.6&&o<.9?10692138:1908774,5),i.quad([.12*s,.86,-13.6],[.44*s,.7,-13.2],[.42*s,.9,-12.4],[.1*s,1,-12.6],3360858),i.quad([.56*s,.66,-13],[.66*s,.42,-12.9],[.68*s,.6,-11.9],[.56*s,.82,-11.9],3360858)}return i.body([[-14.2,.02,.02,.02,.5],[-13.2,.34,.3,.1,.55],[-12,.4,.4,.1,.55],[-9,.3,.32,.1,.6],[-4,.06,.06,.06,.74]],1908774,16),{burners:[[4.65,0,12.2,.66,11],[-4.65,0,12.2,.66,11]]}}function AM(i){i.body([[-33,.04,.04,.04,-.75],[-31.6,.3,.26,.26,-.68],[-29,.7,.66,.62,-.5],[-26.5,1.02,1.05,.95,-.28],[-23.5,1.28,1.34,1.3,-.1],[-20,1.42,1.5,1.5,0],[10,1.42,1.5,1.5,0],[17,1.25,1.3,1.2,.1],[23,.75,.8,.7,.35],[28.6,.06,.08,.08,.6]],15987695,30);for(const s of[-1,1]){i.quad([.04*s,.62,-26.9],[.62*s,.42,-26.7],[.66*s,.86,-25.3],[.04*s,1.08,-25.4],1845043),i.quad([.66*s,.4,-26.6],[.98*s,.05,-26.1],[1.02*s,.4,-25],[.7*s,.82,-25.2],1845043);for(let r=-19.5;r<14;r+=.95)i.quad([1.425*s,.36,r],[1.425*s,.36,r+.24],[1.4*s,.62,r+.24],[1.4*s,.62,r],1845043);i.wing([[1.1*s,-1,-15.2,29.5,.022],[2.2*s,-1,-10.6,25.2,.024],[3.6*s,-.98,-6.6,21.4,.026],[6.2*s,-.94,-1.2,16,.028],[9.4*s,-.9,5.3,9.4,.03],[11.6*s,-.86,9.8,4.7,.03],[12.6*s,-.84,12.6,1.8,.03],[12.8*s,-.84,13.7,.7,.03]],[0,1,0],(r,o,c)=>c<0?13094097:o>.88?14343388:15987695,3);const a=5.4*s;i.body([[4.6,1.35,.5,.75,-1.65,a],[5.2,1.42,.6,.85,-1.65,a],[14,1.42,.65,.8,-1.6,a],[16.4,1.3,.55,.6,-1.5,a]],13094097,20,7),i.quad([a-1.25,-1.2,4.58],[a+1.25,-1.2,4.58],[a+1.25,-2.3,4.58],[a-1.25,-2.3,4.58],1316634);for(const r of[-.65,.65])i.body([[16.2,.55,.55,.55,-1.5,a+r],[17.3,.46,.46,.46,-1.45,a+r],[16.4,.02,.02,.02,-1.45,a+r]],5722443,14)}return i.wing([[0,1.1,11.5,13.2,.03],[0,3.6,16.6,8.6,.035],[0,7.2,20.9,4.6,.035],[0,8.6,23.2,2.4,.035]],[1,0,0],(s,a)=>a>.72||s<.2?15987695:im[6-Math.min(6,Math.floor((s-.2)/.8*7))],7),{burners:[[4.75,-1.45,17.1,.4,4.5],[6.05,-1.45,17.1,.4,4.5],[-4.75,-1.45,17.1,.4,4.5],[-6.05,-1.45,17.1,.4,4.5]]}}function RM(i){for(const o of[-1,1]){for(let c=0;c<60;c++){const l=c/60,h=(c+1)/60,u=Vl(-5.2,4.8,l),f=Vl(-5.2,4.8,h),d=c%5===4?9418461:16513002,g=(v,m,p)=>[(.05+.18*v+(3.95-.18)*v*m)*o,.05*v+.75*v*m,p];for(const[v,m,p]of[[0,.1,d],[.1,.12,14250618],[.12,1,d]])i.quad(g(l,v,u),g(h,v,f),g(h,m,f),g(l,m,u),p);i.quad([(.05+.18*l)*o,.05*l,u],[(.05+.18*h)*o,.05*h,f],[.02*o,-1.25*h,f],[.02*o,-1.25*l,u],c%5===4?9418461:15657174)}i.tri([.12*o,.03,-5.2+1.4],[.3*o,.12,2.6],[2.3*o,.62,2.9],15657174)}return{}}const El=(i,t,e)=>{const n=(s,a)=>{const r=Math.sin(s*127.1+a*311.7)*43758.5453;return r-Math.floor(r)};return n(Math.floor(i/e),Math.floor(t/e))*.62+n(Math.floor((i+9)/(e*.5)),Math.floor((t+5)/(e*.5)))*.38};function CM(i){const r=c=>(l,h)=>h<-.25?10462892:El(l*3,c,2.6)>.5?9081496:8160652,o=[-9.9,-9.2,-8,-6.6,-5,-3,0,4,6.5,7.6];i.body([[-9.9,.03,.03,.03,-.1],[-9.2,.29,.22,.2,-.08],[-8,.58,.42,.36,-.04],[-6.6,.82,.56,.5,0],[-5,1,.66,.6,.02],[-3,1.25,.72,.62,.05],[0,1.5,.72,.62,.05],[4,1.45,.58,.55,.05],[6.5,1.25,.4,.42,.03],[7.6,.95,.24,.28,.02]],(c,l,h)=>c===0?6252398:r(o[c])(h,l),20,1.55),i.body([[-7.3,.04,.03,.04,.4],[-6.7,.36,.38,.2,.42],[-5.8,.46,.62,.2,.44],[-4.8,.46,.6,.2,.46],[-3.7,.34,.36,.2,.55],[-2.6,.08,.1,.1,.72]],4864796,18);for(const c of[-1,1]){i.body([[-3.6,.5,.42,.6,-.12,1.5*c],[-2,.62,.5,.66,-.1,1.55*c],[1.5,.66,.5,.62,-.06,1.45*c],[5,.6,.42,.5,0,1.15*c],[6.6,.55,.36,.4,.02,.85*c]],(h,u)=>u<-.4?10462892:h%2?9081496:8160652,18,5),i.quad([1.02*c,.3,-4.1],[2*c,.3,-3.62],[1.95*c,-.7,-3.3],[1.02*c,-.7,-3.62],1119255),i.quad([1.02*c,.3,-4.1],[2*c,.3,-3.62],[2*c,.32,-3],[1.02*c,.32,-3],9081496),i.quad([2*c,.3,-3.62],[1.95*c,-.7,-3.3],[2*c,-.7,-2.6],[2.05*c,.3,-2.6],8160652),i.wing([[.3*c,-.06,-8.9,6.4,.012],[.95*c,.05,-6.6,5.4,.014],[1.25*c,.14,-4.4,4.4,.016]],[0,1,0],(h,u,f)=>f>0?8160652:10462892,2);const l=(h,u,f)=>u<.05?6252398:f<0?10462892:u>.84?8160652:El(h*5*c+3,u*5,1.7)>.52?9081496:8160652;i.wing([[1.7*c,.2,-2.6,8.3,.04],[6.3*c,.02,1.75,2.45,.035],[6.78*c,0,2.6,1,.03]],[0,1,0],l,7),i.wing([[1.55*c,.42,1.7,4.3,.045],[2.75*c,2.75,3.25,2.35,.04],[2.95*c,3.1,3.85,1.35,.035]],[.89,-.46*c,0],(h,u)=>u<.05||h>.95?6252398:u>.72?8160652:El(h*3,u*4+2,1.4)>.5?9081496:8160652,5),i.wing([[1.3*c,.06,4.7,3.7,.035],[3.5*c,.02,6.35,2.75,.03],[4.42*c,0,7.45,.8,.03]],[0,1,0],l,4),i.body([[6.4,.54,.36,.4,.02,.68*c],[7.4,.5,.33,.33,.02,.62*c],[8.2,.44,.14,.14,.02,.6*c]],h=>h?5525579:7170662,16,9),i.quad([.2*c,.14,8.19],[1*c,.14,8.19],[1*c,-.1,8.19],[.2*c,-.1,8.19],1380623)}return{burners:[[.6,.02,8.1,.26,5.5],[-.6,.02,8.1,.26,5.5]]}}function PM(i){const a=(r,o)=>r===1||r===4?9410460:o<-.3?8094601:7305085;i.body([[-8.3,.03,.03,.03,-.16],[-7.6,.3,.25,.24,-.13],[-7.4,.38,.32,.29,-.12],[-6.5,.6,.48,.44,-.06],[-5.2,.8,.62,.62,0],[-4.95,.84,.64,.64,0],[-3.4,1,.84,.78,.02],[-1,1.25,.98,.9,.02],[2.4,1.25,.86,.9,0],[4.8,.95,.66,.72,0],[5.9,.64,.6,.6,0]],a,20,1.75),i.body([[-6.5,.04,.03,.04,.38],[-5.9,.36,.38,.2,.42],[-5,.46,.6,.2,.46],[-4.1,.46,.58,.2,.5],[-3.2,.34,.36,.2,.62]],3813922,18);for(const r of[-1,1]){i.body([[-3.5,.42,.5,.5,-.1,1.2*r],[-1.8,.56,.56,.62,-.1,1.25*r],[1.5,.6,.52,.66,-.12,1.2*r],[4.4,.42,.36,.45,-.05,1.05*r]],(c,l)=>l<-.3?8094601:7305085,18,4),i.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[.84*r,-.58,-3.6],1119255),i.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.68*r,.4,-2.6],[.9*r,.44,-2.6],7305085),i.quad([1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[1.72*r,-.6,-2.4],[1.75*r,.32,-2.4],7305085),r<0&&i.body([[-3.2,.03,.03,.03,.5,-1.15],[-2.5,.16,.17,.1,.5,-1.15],[-1.2,.18,.16,.1,.48,-1.15],[.4,.03,.03,.03,.45,-1.15]],7305085,12);const o=(c,l,h)=>l<.05?6054761:l>.8&&l<.86?9410460:h<0?8094601:7305085;i.wing([[1.2*r,.24,-2.1,6.3,.045],[5.25*r,.08,1,1.8,.04],[5.33*r,.08,1.2,1.5,.03]],[0,1,0],o,6),i.wing([[1.25*r,.42,2.2,3,.05],[2.25*r,2.45,3.7,1.55,.045]],[.9,-.43*r,0],(c,l)=>l<.05||c>.94?6054761:l>.7&&l<.78?9410460:7305085,4),i.wing([[1*r,.02,4.2,2.8,.04],[3.35*r,0,6,1.45,.035]],[0,1,0],o,4),i.body([[2.5,.3,.2,.3,0,1*r],[5.4,.24,.14,.2,0,.95*r],[6.9,.05,.04,.05,0,.92*r]],7305085,12,3)}return i.body([[5.85,.62,.6,.6,0],[6.5,.56,.56,.56,0],[7.2,.46,.46,.46,0]],r=>r?5722700:6973024,20),i.body([[7.19,.45,.45,.45,0],[6.3,.02,.02,.02,0]],1380623,18),{burners:[[0,0,7,.42,6.5]]}}function LM(i){const a=(o,c)=>{const l=El(o,c,1.5);return l>.62?5003362:l>.4?7635596:11122365},r=[-10.6,-9.8,-8.4,-6.6,-4.4,-1,3,6.5,9.6];i.body([[-10.6,.03,.03,.03,-.16],[-9.8,.3,.24,.24,-.12],[-8.4,.62,.48,.44,-.05],[-6.6,.84,.66,.58,.02],[-4.4,1,.82,.55,.08],[-1,1.15,.72,.4,.1],[3,1,.5,.32,.1],[6.5,.6,.32,.28,.08],[9.6,.12,.1,.1,.05]],(o,c,l)=>o===0?14146782:c<-.35?12174795:c>.4?5003362:a(l*2,r[o]),20,1.9),i.body([[-7.9,.04,.03,.04,.42],[-7.3,.34,.36,.2,.46],[-6.4,.44,.58,.2,.5],[-5.4,.42,.54,.2,.58],[-4.3,.26,.3,.2,.7]],3878684,18),i.wheel(.18,.72,-8.05,.07,.12);for(const o of[-1,1]){const c=(h,u,f)=>f<0?12174795:u<.04?14146782:a(h*5*o+20,u*8),l=(h,u,f)=>u<.05||h>.97?14146782:f<0?12174795:a(h*5*o+7,u*6+3);i.wing([[.7*o,.12,-6.9,13.2,.02],[1.45*o,.12,-5.3,12.4,.026],[2.4*o,.1,-3.1,10.6,.034],[2.9*o,.09,-2.3,9.2,.04]],[0,1,0],c,3),i.wing([[2.8*o,.09,-2.4,8.7,.042],[6.55*o,0,2.75,2.8,.036],[7.05*o,0,3.8,1.2,.03]],[0,1,0],l,6),i.body([[-3.4,.5,.42,.62,-.42,1.75*o],[-1.5,.62,.52,.7,-.4,1.75*o],[3,.66,.56,.68,-.3,1.72*o],[6,.62,.56,.6,-.14,1.7*o],[7.5,.56,.54,.54,-.06,1.68*o]],(h,u)=>u<0?12174795:7635596,18,3.4),i.quad([1.28*o,.02,-4.1],[2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[1.28*o,-1.02,-3.55],1119255),i.quad([2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[2.3*o,-1.05,-2.5],[2.33*o,.02,-2.5],11122365),i.quad([1.28*o,.02,-4.1],[1.28*o,-1.02,-3.55],[1.2*o,-1.05,-2.5],[1.2*o,.02,-2.5],11122365),i.body([[7.45,.55,.53,.53,-.06,1.68*o],[8.1,.5,.5,.5,-.04,1.67*o],[8.8,.4,.4,.4,-.02,1.66*o]],h=>h?6116942:8222059,18),i.body([[8.79,.39,.39,.39,-.02,1.66*o],[8,.02,.02,.02,-.02,1.66*o]],1380623,16),i.wing([[2.5*o,.25,4.3,2.9,.05],[3.45*o,2.3,6,1.45,.045]],[.9,-.42*o,0],(h,u)=>u<.06||h>.95?14146782:a(h*3+30,u*4),4),i.wing([[2.4*o,.05,5.7,3.4,.035],[5*o,0,8.1,1.35,.03]],[0,1,0],l,4)}return{burners:[[1.66,-.02,8.6,.38,6],[-1.66,-.02,8.6,.38,6]]}}function kM(i){i.body([[-12.3,.02,.02,.02,-.12],[-10.6,.42,.2,.17,-.1],[-8.6,.88,.42,.32,-.05],[-6.9,1.28,.72,.42,0],[-5.4,1.62,.98,.5,.02],[-3.4,2.1,1.05,.55,.05],[-1,2.75,.98,.55,.05],[1.5,3.1,.82,.5,.05],[4.5,3.05,.62,.42,.05],[7,2.3,.42,.32,.05],[9,.25,.08,.08,.05]],(s,a)=>a>0?2303791:1316379,28,1.12),i.quad([-.06,1.015,-5],[.06,1.015,-5],[.05,1.09,-2.4],[-.05,1.09,-2.4],1316379);for(const s of[-1,1]){i.quad([.4*s,.5,-7.35],[.72*s,.33,-7.15],[.76*s,.4,-6.45],[.42*s,.66,-6.5],4150630),i.wing([[2.3*s,.09,-.4,8,.026],[6*s,.05,2.5,3.7,.026],[6.1*s,.05,2.9,3,.022]],[0,1,0],(r,o,c)=>c>0?2303791:1316379,5);{const o=[[3.5*s,.215,1.9],[5.5*s,.16,3.4],[5.45*s,.145,5.3],[3.5*s,.16999999999999998,6.3]],c=.035;o.forEach((l,h)=>{const u=o[(h+1)%4],f=u[0]-l[0],d=u[2]-l[2],g=Math.hypot(f,d),v=-d/g*c,m=f/g*c;i.quad([l[0]-v,l[1],l[2]-m],[u[0]-v,u[1],u[2]-m],[u[0]+v,u[1],u[2]+m],[l[0]+v,l[1],l[2]+m],5857645)})}const a=2.15*s;i.body([[-.9,.98,.4,.86,-.32,a],[2,.98,.42,.88,-.3,a],[6,.86,.4,.66,-.2,a],[8.2,.62,.34,.4,-.02,a]],(r,o)=>o>.3?2303791:1316379,20,7),i.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a-.8*s,-1.18,-.92],395018),i.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+1*s,.1,-.8],[a-.98*s,.1,-.8],2303791),i.quad([a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a+.98*s,-1.18,-.5],[a+1.02*s,.05,-.5],1316379),i.quad([a-.98*s,.05,-2],[a-.8*s,-1.18,-.92],[a-.98*s,-1.18,-.5],[a-.98*s,.05,-.5],1316379),i.body([[-.2,.05,.05,.05,.62,a],[1,.6,.42,.4,.62,a],[2.6,.82,.66,.5,.58,a],[5,.84,.66,.5,.5,a],[7.4,.68,.48,.4,.36,a],[8.6,.5,.36,.34,.26,a]],(r,o)=>o>-.2?2303791:1316379,22),i.wing([[a+.05*s,1,3.5,4.2,.05],[a-.12*s,2.95,5.9,1.75,.045]],[.995,.09*s,0],(r,o)=>o>.74?1316379:2303791,4),i.body([[8.55,.52,.36,.42,.18,a],[8,.02,.02,.02,.18,a]],3814189,18,3)}return{burners:[[2.15,.14,8.4,.42,13],[-2.15,.14,8.4,.42,13]]}}const IM={stunt:sm,cessna:wM,spitfire:i=>MM(i),hornet:_M,jumbo:i=>bM(i),triplane:i=>SM(i),warthog:i=>EM(i),blackbird:i=>TM(i),concorde:i=>AM(i),raptor:i=>CM(i),lightning:i=>PM(i),felon:i=>LM(i),darkstar:i=>kM(i),paper:i=>RM(i)},ed=new Map;function nd(i,t){const e=`${i} ${t}`;let n=ed.get(e);if(!n){const s=new yM,a=(IM[i]??sm)(s,td[t]??td[0]);ed.set(e,n={props:[],burners:[],...a,g:s.mesh()})}return n}class er extends fn{constructor(t,e=0,n=0){super(),this.paint=e,this.mesh=new Zt(nd("stunt",e).g,new We({glslVersion:ze,vertexShader:vM,fragmentShader:xM,side:Ne,transparent:n>0,...n>0?ls:{},depthWrite:n===0,uniforms:{...Nt,uGhost:{value:n}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:2,this.blur=new so({color:5857900,transparent:!0,opacity:n?.06:.16,...ls,depthWrite:!1,side:Ne});for(const s of[15738904,1634400,15790320,16053492,16053492]){const a=new Zt(er.bulb,new so({color:s}));a.frustumCulled=!1,this.lamps.add(a)}this.lamps.visible=!1,n&&this.lamps.scale.setScalar(0),this.add(this.mesh,this.spin,this.fire,this.lamps),this.become(t)}craft="";mesh;spin=new fn;fire=new fn;burn=0;static disc=new n0(1,40);static flame=new s0(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);static bulb=new r0(1,10,8);lamps=new fn;lampR=.05;blur;hot=[16742954,16763024,10470655].map((t,e)=>new so({color:t,transparent:!0,opacity:[.3,.5,.75][e],...ls,blendDst:_p,depthWrite:!1,side:Ne}));become(t){if(t=Hs(t).id,t===this.craft)return;this.craft=t;const e=nd(t,this.paint);this.mesh.geometry=e.g,this.spin.clear(),this.fire.clear();{const n=e.g.getAttribute("position"),s=[0,0,0],a=[0,0,0],r=[0,0,0],o=(c,l)=>{c[0]=n.getX(l),c[1]=n.getY(l),c[2]=n.getZ(l)};for(let c=0;c<n.count;c++)n.getX(c)<s[0]&&o(s,c),n.getX(c)>a[0]&&o(a,c),n.getZ(c)>r[2]&&o(r,c);[s,a,r,s,a].forEach((c,l)=>this.lamps.children[l]?.position.set(c[0],c[1],c[2])),this.lampR=Math.max(.06,(a[0]-s[0])*.0065)}for(const[n,s,a,r]of e.props){const o=new Zt(er.disc,this.blur);o.position.set(n,s,a),o.scale.setScalar(r),o.renderOrder=7,o.frustumCulled=!1,this.spin.add(o)}for(const[n,s,a,r,o]of e.burners)[1,.72,.45].forEach((c,l)=>{const h=new Zt(er.flame,this.hot[l]);h.position.set(n,s,a),h.scale.set(r*c,r*c,o*c),h.userData.l=o*c,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}lights(t,e){if(this.lamps.visible=t>.02,!this.lamps.visible)return;const n=e%1.3,s=n<.05||n>.16&&n<.21;this.lamps.children.forEach((a,r)=>{a.scale.setScalar(this.lampR*t*(r>2?s?1.7:0:1)+1e-5)})}engine(t,e,n){this.burn+=(t-this.burn)*(1-Math.exp(-e*5)),this.fire.visible=this.burn>.02,this.fire.visible&&this.fire.children.forEach((s,a)=>{s.scale.z=s.userData.l*this.burn*(1+.08*Math.sin(n*61+a*2))})}}const DM=Gt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Er=`
uniform sampler2D uDepth; uniform mat4 uUnview; uniform vec4 uLens;
vec3 rayOf(vec2 uv) { return mat3(uUnview) * vec3((uv * 2.0 - 1.0) * uLens.xy, -1.0); }
float depthOf(vec2 uv) { float z = texelFetch(uDepth, ivec2(uv * vec2(textureSize(uDepth, 0))), 0).r; return z >= 0.9999999 ? 1e6 : uLens.z * uLens.w / (uLens.w - z * (uLens.w - uLens.z)); }
`,am=`
float before(vec2 at, float d) { if (d > 9e5) return 1.0; vec2 m = exp2(at * 20.0) - 1.0; float w = max(m.y, m.x * 0.12 + 15.0); return smoothstep(m.x - 1.7 * w, m.x + 1.5 * w, d); }
`,rc=am+`
uniform sampler2D uSkyKept, uSkyFar; uniform vec3 uSkyIs;
vec3 veil(vec3 c, vec3 p) { if (uSkyIs.z < 0.5) return c; vec2 uv = gl_FragCoord.xy * uSkyIs.xy; vec4 h = texture(uSkyKept, uv); float t = pow(max(h.a, 1e-4), before(texture(uSkyFar, uv).rg, length(p))); return c * t + h.rgb * (1.0 - t) / max(1.0 - h.a, 1e-3); }
`,UM=Gt+ln+Er+`
in vec2 vUv; layout(location = 0) out vec4 o; layout(location = 1) out vec4 oAt; uniform sampler3D uVol; uniform int uSteps; uniform vec2 uGusts; uniform vec4 uTurn;
float hg(float c, float g) { return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5) * 0.0796; }
// the cloud at a point: a heap has a flat foot, and its top is as high as it is thick
float body(vec3 p, out float h) {
  h = (p.y + uEye - uCloudIs.x) / (uCloudIs.y - uCloudIs.x); if (h <= 0.0 || h >= 1.0) return 0.0;
  // where a heap stands leans and wanders with height: without this every cloud is a column straight up out of the map
  float lean = textureLod(uVol, (vec3(p.x, p.y + uEye, p.z) + vec3(uGusts.x, 0.0, uGusts.y)).zxy / 2900.0, 0.0).r - 0.5;
  float m = heaps(p.xz + vec2(1500.0, -1150.0) * lean); if (m <= 0.0) return 0.0; float top = 0.25 + 0.75 * pow(m, 0.7);
  return min(m * 1.8, 1.0) * smoothstep(0.0, 0.07, h) * (1.0 - smoothstep(top * 0.45, top, h));
}
float eaten(vec3 p, float b, float h) {
  vec3 q = vec3(p.x, p.y + uEye, p.z) + vec3(uGusts.x, 0.0, uGusts.y);
  float a = textureLod(uVol, q / 1450.0, 0.0).r * 0.62 + textureLod(uVol, q.zxy / 390.0, 0.0).r * 0.38;
  // the foot is torn, the top is billows
  return clamp((b - (1.0 - a) * mix(0.70, 1.0, h) * (1.0 - 0.30 * b)) * 3.2, 0.0, 1.0);
}
void main() {
  vec3 d = normalize(rayOf(vUv + uTurn.xy)); ivec2 c = ivec2(gl_FragCoord.xy) & 3; o = vec4(0.0, 0.0, 0.0, 1.0); oAt = vec4(0.80, 0.5, 0.0, 1.0);
  int b = ((c.x ^ c.y) & 1) * 8 + (c.y & 1) * 4 + (((c.x ^ c.y) >> 1) & 1) * 2 + ((c.y >> 1) & 1); float off = fract((float(b) + 0.5) / 16.0 + uTurn.z), mu = dot(d, uSun);
  if (uCloudIs.z <= 0.01) return;
  // between the clouds' foot and their top, on a round Earth: from under them, from among them or from far above, as far as the horizon
  float lo = uCloudIs.x - uEye, hi = uCloudIs.y - uEye, bow = max((1.0 - d.y * d.y) / 12756274.0, 1e-12), far = 90000.0 + 1.2 * sqrt(12756274.0 * uEye), t0 = 0.0, t1 = 0.0;
  float dl = d.y * d.y + 4.0 * bow * lo, dh = d.y * d.y + 4.0 * bow * hi;
  if (lo > 0.0) { t0 = 2.0 * lo / (d.y + sqrt(dl)); t1 = 2.0 * hi / (d.y + sqrt(dh)); if (d.y + sqrt(dl) <= 0.0) return; }
  else if (hi < 0.0) { if (d.y >= 0.0 || dh <= 0.0) return; t0 = 2.0 * -hi / (-d.y + sqrt(dh)); t1 = dl > 0.0 ? 2.0 * -lo / (-d.y + sqrt(dl)) : (-d.y + sqrt(dh)) / (2.0 * bow); }
  else t1 = d.y < 0.0 && dl > 0.0 ? 2.0 * -lo / (-d.y + sqrt(dl)) : (-d.y + sqrt(max(dh, 0.0))) / (2.0 * bow);
  t1 = min(min(t1, t0 + 45000.0 + 0.06 * far), far); if (t1 <= t0) return;
  // the steps are short near the eye and long far off
  float L = t1 - t0, bend_ = mix(1.0, 2.1, smoothstep(2500.0, 16000.0, L)), mean = 0.0, square = 0.0, sum = 0.0, thick = uCloudIs.w * 0.014; float phase = 0.70 * hg(mu, 0.62) + 0.30 * hg(mu, -0.22) + 0.012;
  float last = t0; vec3 col = vec3(0.0); float T = 1.0;
  for (int i = 0; i < 48; i++) {
    if (i >= uSteps || T < 0.02) break;
    float next = t0 + L * pow((float(i) + 1.0) / float(uSteps), bend_), dt = next - last, from = last; last = next; vec3 p = d * (from + dt * off); p.y += sag(p);
    // nothing about here: on. Something: this step again in four, finer, for its edges
    float h, m = max(body(p, h), body(d * (from + dt * 0.5) + vec3(0.0, sag(p), 0.0), h)); if (m <= 0.0) continue;
    // how deep toward the sun it lies: three looks, each further
    float up, s = 0.0; vec3 q = p; q += uSun * 90.0; s += body(q, up) * 160.0; q += uSun * 230.0; s += body(q, up) * 330.0; q += uSun * 620.0; s += body(q, up) * 700.0;
    for (int k = 0; k < 4; k++) {
      float t = from + dt * (float(k) + off) * 0.25; p = d * t; p.y += sag(p); m = body(p, h); if (m <= 0.0) continue; m = eaten(p, m, h); if (m <= 0.01) continue;
      float in_ = eaten(p + uSun * 70.0, body(p + uSun * 70.0, up), up), tau = (s * 0.8 + in_ * 260.0) * thick * 0.62, sun = max(exp(-tau), 0.30 * exp(-tau * 0.20)), g = exp(-m * thick * dt * 0.25), dark = 1.0 - 0.5 * exp(-m * 2.2);
      vec3 l = uSunlight * sun * phase * 9.5 * dark + uSkyUp * (0.34 + 0.66 * h) * (1.0 - 0.35 * m) + uSkyDown * 0.42 * (1.0 - h) + uHour.z * vec3(1.6, 1.8, 2.3) * (0.35 + 0.65 * h) + LAMP * 0.030 * uHour.y * (1.0 - h);
      float w = T * (1.0 - g); col += w * l; mean += w * t; square += w * t * t; sum += w; T *= g;
    }
  }
  if (sum < 0.0005) return; mean /= sum; float deep = sqrt(max(square / sum - mean * mean, 0.0));
  float fog, w = lost(d * mean, fog); w = max(w, smoothstep(0.55, 0.95, mean / far)); o = vec4(mix(col, skyBy(clamp(mean / 8000.0, 1.0, 35.0), d) * sum, w), T); oAt = vec4(log2(1.0 + mean) / 20.0, log2(1.0 + deep) / 20.0, 0.0, 1.0);
}`,NM=Gt+Er+`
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
}`,FM=Gt+ln+Er+`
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
}`,OM=Gt+Er+`
in vec2 vUv; out vec4 o; uniform sampler2D uFrom;
void main() {
  ivec2 n = textureSize(uFrom, 0), at = ivec2(gl_FragCoord.xy); float d = min(depthOf(vUv), 9000.0), w = 0.0; vec4 s = vec4(0.0);
  // a four by four box twice over: the pattern the rays were started in still cancels to nothing, and one ray's luck is a soft blot, not a square
  for (int j = -3; j < 4; j++) for (int i = -3; i < 4; i++) { ivec2 q = clamp(at + ivec2(i, j), ivec2(0), n - 1); float e = min(depthOf((vec2(q) + 0.5) / vec2(n)), 9000.0), k = float((4 - abs(i)) * (4 - abs(j))) * (exp(-4.0 * abs(log(e / d))) + 1e-4); s += k * texelFetch(uFrom, q, 0); w += k; }
  o = s / w;
}`,rm=am+`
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
}`,qa=i=>({mx:Je(i.lon),my:Ye(i.lat),alt:i.alt,k:Sr(i.lat)});class zM{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=Je(t.lon),this.my=Ye(t.lat),this.alt=t.alt,this.k=Sr(t.lat)}see(t){return[ci(Je(t.lon)-this.mx)*this.k,t.alt-this.alt,(Ye(t.lat)-this.my)*this.k]}place(t,e){const n=this.k/e.k;t.position.set(ci(e.mx-this.mx)*this.k,e.alt-this.alt,(e.my-this.my)*this.k),t.scale.set(n,1,n)}}const wn=[{name:"Rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"Sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"Sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"Smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"Candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"Wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"Forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]},{name:"Red",bands:[12785180,14492198,15740976,16071736,15740976,14492198,12785180]},{name:"Orange",bands:[14244864,15757320,16745490,16748576,16745490,15757320,14244864]},{name:"Yellow",bands:[14723072,15908362,16765466,16768060,16765466,15908362,14723072]},{name:"Green",bands:[1542716,2139722,2932826,3985e3,2932826,2139722,1542716]},{name:"Blue",bands:[677304,944854,1736944,3182842,1736944,944854,677304]},{name:"Violet",bands:[5909160,7354566,9063648,10117356,9063648,7354566,5909160]},{name:"Pink",bands:[13904512,15484054,16409260,16742584,16409260,15484054,13904512]},{name:"White",bands:[14212324,15527924,16777215,16777215,16777215,15527924,14212324]},{name:"Ember",bands:[3803652,11017734,16734730,16760896,16734730,11017734,3803652],does:1},{name:"Neon",bands:[16716947,3149884,3149884,58879,3149884,3149884,16716947],does:2},{name:"Aurora",bands:[736604,1212522,3135114,10354608,4638920,5921488,8007582],does:3},{name:"Finish flag",bands:[16777215,16777215,16777215,16777215,16777215,16777215,16777215],does:4},{name:"Gold dust",bands:[9067018,13142552,15250480,16767072,15250480,13142552,9067018],does:5},{name:"Shock wave",bands:[10474751,13166847,15792895,16777215,15792895,13166847,10474751],does:6}],yu=3.2,id=48,sd=96,g0=i=>Math.max(yu,i*.5),BM=Gt+Qn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uHalf;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,HM=Gt+ln+rc+`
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
}`,ad=i=>(wn[i]??wn[0]).bands.map(t=>{const e=new pe(t);return new B(e.r,e.g,e.b)});class Po{constructor(t=0,e=yu){this.dye=t,this.mat=new We({glslVersion:ze,vertexShader:BM,fragmentShader:HM,transparent:!0,...ls,depthWrite:!1,side:Ne,uniforms:{...Nt,uLeast:{value:.004},uPixel:{value:.001},uHalf:{value:e},uNear:{value:new Ht(4,26)},uDone:{value:-1},uGlow:{value:0},uDoes:{value:0},uBands:{value:[]}}}),this.solid=this.mat.clone(),this.solid.uniforms={...this.mat.uniforms,uLeast:{value:.88}},this.solid.colorWrite=!1,this.solid.depthWrite=!0,this.solid.polygonOffset=!1,this.mat.uniforms.uDoes.value=wn[t]?.does??0,this.mat.uniforms.uBands.value=ad(t),this.mats.set(t,this.mat)}group=new fn;mat;solid;lengths=[];mats=new Map;static of(t,e,n=yu){const s=new Po(e,n),a=[],r=3;for(let c=0;c<t.n-1;c++)for(let l=0;l<r;l++)a.push(l?Cn(t,(c+l/r)/t.hz):Jn(t,c));a.push(Jn(t,t.n-1));const o=t.ink??[{from:0,dye:e}];return o.forEach((c,l)=>{const h=Math.min(a.length-1,(o[l+1]?.from??1/0)*r);if(c.dye!==Ls)for(let u=c.from*r;u<h;u+=id)s.length(a.slice(u,Math.min(u+id,h)+1),u/r/t.hz,1/r/t.hz,c.dye)}),s}set half(t){this.mat.uniforms.uHalf.value=t}ink(t){let e=this.mats.get(t);return e||(e=this.mat.clone(),e.uniforms={...this.mat.uniforms,uDoes:{value:wn[t]?.does??0},uBands:{value:ad(t)}},this.mats.set(t,e)),e}paint(t){if(t===this.dye)return;this.dye=t;const e=this.open;e&&(e.l.mesh.geometry.setDrawRange(0,(e.n-1)*6),this.open=null),this.joined=t!==Ls&&!!this.last&&!!e}joined=!1;under(t){const e=new Zt(t.geometry,this.solid);e.renderOrder=4.5,e.frustumCulled=t.frustumCulled,t.add(e)}length(t,e,n,s){const a=qa(t[0].at),r=[],o=[],c=[],l=[],h=new ge;t.forEach((f,d)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*a.k,v=(qa(f.at).my-a.my)*a.k,m=f.at.alt-a.alt,p=Ln(f.q);for(const w of[-1,1])r.push(g,m,v),o.push(...p),c.push(w,e+d*n);if(d){const w=d*2;l.push(w-2,w-1,w,w,w-1,w+1)}}),h.setAttribute("position",new ae(r,3)),h.setAttribute("wing",new ae(o,3)),h.setAttribute("at",new ae(c,2)),h.setIndex(l),h.computeBoundingSphere(),h.boundingSphere.radius+=200;const u={mesh:new Zt(h,this.ink(s)),anchor:a};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.under(u.mesh),this.lengths.push(u),u}push(t,e){if(this.dye===Ls){this.t+=1/e,this.last=null;return}this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),this.lay(t,this.t+1/e)}follow(t,e){if(this.dye===Ls){this.t+=e,this.since=0,this.last=null;return}this.since+=e,this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),!this.open||this.since>=.1?this.lay(t,this.t+(this.open?this.since:0)):this.end(t,this.t+this.since)}open=null;t=0;since=0;last=null;lay(t,e){if(this.open&&this.open.n>=sd){const{l:n,n:s}=this.open;n.mesh.geometry.setDrawRange(0,(s-1)*6),this.open=null,this.last&&this.lay(this.last,this.t)}if(!this.open){const n=new ge,s=(sd+1)*2,a=[],r=l=>new ee(new Float32Array(s*l),l).setUsage(or);for(let l=2;l<s;l+=2)a.push(l-2,l-1,l,l,l-1,l+1);n.setAttribute("position",r(3)),n.setAttribute("wing",r(3)),n.setAttribute("at",r(2)),n.setIndex(a);const o=new Zt(n,this.ink(this.dye));o.renderOrder=5,o.frustumCulled=!1,this.group.add(o),this.under(o);const c={mesh:o,anchor:qa(t.at)};this.lengths.push(c),this.open={l:c,first:{...t.at},n:0}}this.open.n++,this.put(this.open.n-1,t,e),this.end(t,e),this.t=e,this.since=0,this.last={at:{...t.at},q:[...t.q]}}end(t,e){const n=this.open;this.put(n.n,t,e),n.l.mesh.geometry.setDrawRange(0,n.n*6)}put(t,e,n){const{l:s,first:a}=this.open,r=s.anchor,o=s.mesh.geometry,c=Ln(e.q),l=Oe(e.q),h=this.behind?ce(e.at,-l[0]*this.behind,-l[1]*this.behind,-l[2]*this.behind):e.at,u=((h.lon-a.lon+540)%360-180)/360*r.k,f=h.alt-r.alt,d=(qa(h).my-r.my)*r.k,g=o.getAttribute("position"),v=o.getAttribute("wing"),m=o.getAttribute("at");for(const p of[0,1])g.setXYZ(t*2+p,u,f,d),v.setXYZ(t*2+p,...c),m.setXY(t*2+p,p*2-1,n);for(const p of[g,v,m])p.addUpdateRange(t*2*p.itemSize,2*p.itemSize),p.needsUpdate=!0}clearOf(t){this.mat.uniforms.uNear.value.set(t*.3,t*1.05)}behind=0;get tip(){if(!this.open)return null;const{l:t,n:e}=this.open,n=t.mesh.geometry.getAttribute("position"),s=e*2;return ce({lon:(t.anchor.mx??0)*360-180,lat:yn(t.anchor.my),alt:t.anchor.alt},n.getX(s),n.getY(s),n.getZ(s))}clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.open=null,this.last=null,this.joined=!1,this.t=this.since=0}update(t,e){this.mat.uniforms.uPixel.value=e;for(const n of this.lengths)t.place(n.mesh,n.anchor)}dispose(){this.clear();for(const t of this.mats.values())t.dispose();this.solid.dispose(),this.mats.clear()}}const $a=8,oc=4,wu=62,GM=38,VM=230,WM=16,qM=15,eh=60,rd=i=>{i.rng=i.rng+1831565813|0;let t=Math.imul(i.rng^i.rng>>>15,1|i.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function $M(i,t,e,n=1,s=0){const a=[];for(let r=0;r<oc;r++)for(let o=0;o<$a;o++)a.push({row:r,col:o,alive:!0});return{over:i,floor:t,wave:n,saucers:a,x:0,way:1,down:0,bombs:[],next:60,rng:e|0,score:s,state:"on",tick:0}}const Mo=(i,t)=>ce(i.over,(t.col-($a-1)/2)*wu+i.x,(oc-1-t.row)*GM-i.down,0),Wl=i=>i.saucers.reduce((t,e)=>t+(e.alive?1:0),0);function XM(i){if(i.state!=="on")return;i.tick++;const t=Wl(i);if(!t){i.state="cleared";return}const e=(16+8*i.wave)*(1+2.6*(1-t/($a*oc))**2);i.x+=i.way*e/eh;let n=0,s=1/0;for(const a of i.saucers)a.alive&&(n=Math.max(n,i.way*((a.col-($a-1)/2)*wu+i.x)),s=Math.min(s,Mo(i,a).alt));if(n>VM+($a-1)/2*wu&&(i.way=i.way>0?-1:1,i.down+=WM),s<i.floor){i.state="landed";return}if(--i.next<=0){const a=Math.floor(rd(i)*$a),r=i.saucers.filter(o=>o.alive&&o.col===a).sort((o,c)=>c.row-o.row)[0];if(r){const o=Mo(i,r);i.bombs.push({at:{...o,alt:o.alt-6},v:30,age:0})}i.next=Math.round((40+rd(i)*60)/(1+.25*i.wave))}for(const a of i.bombs)a.v=Math.min(110,a.v+9.81/eh),a.at={...a.at,alt:a.at.alt-a.v/eh},a.age++}function om(i,t,e=qM){for(const n of i.saucers){if(!n.alive)continue;const s=Pe(Mo(i,n),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<e)return n.alive=!1,i.score+=10*(oc-n.row)*i.wave,n}return null}const YM=Gt+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",jM=Gt+ln+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  stand(vP, n); vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = (1.0 - smoothstep(0.08, 0.16, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35)))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function od(i,t){const e=new a0(i.map(([a,r])=>new Ht(a,r)),t),n=e.getAttribute("position").count,s=new Float32Array(n*3);for(let a=0;a<n;a++){const r=i[a%i.length][2];s[a*3]=(r>>16&255)/255,s[a*3+1]=(r>>8&255)/255,s[a*3+2]=(r&255)/255}return e.setAttribute("color",new ee(s,3)),e.deleteAttribute("uv"),e}class KM{group=new fn;hulls=this.many(od([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(od([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,e){const n=new Os;n.index=t.index;for(const a of["position","normal","color"])n.setAttribute(a,t.getAttribute(a));n.setAttribute("at",new Rn(new Float32Array(e*4),4)),n.instanceCount=0;const s=new Zt(n,new We({glslVersion:ze,vertexShader:YM,fragmentShader:jM,uniforms:{...Nt}}));return s.frustumCulled=!1,s}warm(){return[this.hulls,this.bombs].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Zt(e,t.material)})}update(t,e,n){if(this.group.visible=!!t&&(Wl(t)>0||t.bombs.length>0),!t)return;const s=(a,r)=>{const o=a.geometry.getAttribute("at"),c=Math.min(r.length,o.count);for(let l=0;l<c;l++){const h=e.see(r[l].at);o.setXYZW(l,h[0],h[1],h[2],r[l].s)}o.needsUpdate=!0,a.geometry.instanceCount=c};s(this.hulls,t.saucers.filter(a=>a.alive).map(a=>{const r=Mo(t,a);return r.alt+=Math.sin(n*2+a.col*.9+a.row)*1.6,{at:r,s:1}})),s(this.bombs,t.bombs.map(a=>({at:a.at,s:1.3})))}}const nh=640,ZM=Gt+Qn+`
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
}`,JM=Gt+`in vec2 vC; in float vLong, vHot, vFar; out vec4 o;
void main() { float along = clamp(vC.y, 0.0, vLong), d = length(vec2(vC.x, vC.y - along)), core = (1.0 - smoothstep(0.15, 0.5, d)), glow = max(0.0, 1.0 - d); glow *= glow; float tail = 1.0 - 0.75 * along / max(vLong, 1.0);
  vec3 c = mix(mix(vec3(1.0, 0.82, 0.5), vec3(1.0, 0.36, 0.08), vHot), vec3(1.0, 0.95, 0.8), core * mix(0.5, 0.9, vHot)); o = vec4(c, min(1.0, core + glow * 0.9) * tail * mix(0.6, 1.0, vHot) * smoothstep(3.0, 14.0, vFar) * exp(-vFar / 9000.0)); }`;class QM{mesh;at=new Rn(new Float32Array(nh*4),4);back=new Rn(new Float32Array(nh*3),3);g=new Os;m;constructor(){this.g.setAttribute("position",new ae([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.g.setIndex([0,1,2,0,2,3]);for(const t of[this.at,this.back])t.setUsage(or);this.g.setAttribute("at",this.at),this.g.setAttribute("back",this.back),this.g.instanceCount=0,this.m=new We({glslVersion:ze,vertexShader:ZM,fragmentShader:JM,transparent:!0,...ls,depthWrite:!1,side:Ne,uniforms:{...Nt,uPixel:{value:.002},uWide:{value:1}}}),this.mesh=new Zt(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,s,a){let r=Math.min(nh-1,t.length);const o=t.length-r,c=this.at.array,l=this.back.array;this.m.uniforms.uPixel.value=2/innerHeight,this.m.uniforms.uWide.value=innerWidth/innerHeight;for(let h=0;h<r;h++){const{r:u,hot:f}=t[o+h],d=e.see(u.at),g=Math.min(.016,u.age);c[h*4]=d[0]+u.v[0]*n,c[h*4+1]=d[1]+u.v[1]*n,c[h*4+2]=d[2]+u.v[2]*n,c[h*4+3]=f?1:0;for(let v=0;v<3;v++)l[h*3+v]=-(u.v[v]-s[v])*g-.01}if(a){const h=e.see(a.at),u=.8+Math.random()*2.4;c.set([h[0]+a.f[0]*u,h[1]+a.f[1]*u,h[2]+a.f[2]*u,2],r*4),l.set([-a.f[0]*u,-a.f[1]*u,-a.f[2]*u],r*3),r++}if(this.g.instanceCount=r,this.mesh.visible=r>0,!!r)for(const h of[this.at,this.back])h.clearUpdateRanges(),h.addUpdateRange(0,r*h.itemSize),h.needsUpdate=!0}}const lm={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},cm=i=>!i.rings.length&&i.ceiling===null&&i.deck===null&&i.line===null,ql={race:5,trace:4},t_=2,hm=64;function e_(i,t){const e=i.length,n=[];let s=0;for(let a=1;a<=Math.min(t,hm);a++){const r=i[e-1]*a/t;for(;s<e-1&&i[s]<r;)s++;n.at(-1)!==s&&n.push(s)}return n}function n_(i){return!i||cm(i)?0:[Math.round(i.ring),i.rings.map((t,e)=>t-(i.rings[e-1]??0)),i.ceiling===null?null:Math.round(i.ceiling),i.deck===null?null:Math.round(i.deck),i.over==="ground"?1:0,i.line===null?null:Math.round(i.line)]}function i_(i,t){if(i===0||i===null||i===void 0)return null;const e=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(i)||!t||!Array.isArray(i[1])||i[1].length>hm)return e();const n=(c,l,h)=>typeof c=="number"&&c>=l&&c<=h?c:e(),s=(c,l,h)=>c===null?null:n(c,l,h);let a=0;const r=i[1].map(c=>(a+=n(c,1,t.n),Number.isInteger(a)&&a<t.n?a:e())),o={ring:n(i[0],4,400),rings:r,ceiling:s(i[2],-500,4e4),deck:s(i[3],-500,4e4),over:i[4]===1?"ground":"sea",line:s(i[5],4,1e3)};return o.ceiling!==null&&o.deck!==null&&o.ceiling-o.deck<5?e():cm(o)?null:o}const ld={race:60,trace:45},s_=250,a_=220,cd=5;class Mu{constructor(t,e,n=null){this.flight=t,this.kind=e,this.limits=n??lm,this.tolerance=this.limits.line??(this.limits.rings.length?s_:ld[e]);const s=t.n,a=Jn(t,0).at;this.mx=Je(a.lon),this.my=Ye(a.lat),this.k=Sr(a.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let r=0;r<s;r++)[this.x[r],this.y[r],this.z[r]]=this.here(Jn(t,r).at),r&&(this.along[r]=this.along[r-1]+Math.hypot(this.x[r]-this.x[r-1],this.y[r]-this.y[r-1],this.z[r]-this.z[r-1]));this.length=this.along[s-1],this.par=ao(t);for(const r of this.limits.rings){const o=Math.max(0,r-5),c=Math.min(s-1,r+5),l=[this.x[c]-this.x[o],this.y[c]-this.y[o],this.z[c]-this.z[o]],h=Math.hypot(...l)||1;this.rings.push({i:r,along:this.along[r],at:[this.x[r],this.y[r],this.z[r]],way:[l[0]/h,l[1]/h,l[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[ci(Je(t.lon)-this.mx)*this.k,t.alt,(Ye(t.lat)-this.my)*this.k]}placeAt(t){const e=this.along;let n=0,s=e.length-1;for(;n<s-1;){const r=n+s>>1;e[r]<=t?n=r:s=r}const a=Math.max(0,Math.min(1,(t-e[n])/(e[s]-e[n]||1)));return[this.x[n]+(this.x[s]-this.x[n])*a,this.y[n]+(this.y[s]-this.y[n])*a,this.z[n]+(this.z[s]-this.z[n])*a]}nearest(t,e,n){const[s,a,r]=this.here(t),o=this.along;let c=0,l=o.length-1;for(;c<l-1;){const u=c+l>>1;o[u]<=e?c=u:l=u}let h={along:e,off:1/0};for(let u=c;u<o.length-1&&o[u]<=n;u++){const f=this.x[u],d=this.y[u],g=this.z[u],v=this.x[u+1]-f,m=this.y[u+1]-d,p=this.z[u+1]-g,w=v*v+m*m+p*p,x=o[u+1]-o[u],y=x?Math.max(0,(e-o[u])/x):0,b=x?Math.min(1,(n-o[u])/x):0,S=Math.max(y,Math.min(b,w?((s-f)*v+(a-d)*m+(r-g)*p)/w:0)),E=Math.hypot(f+v*S-s,d+m*S-a,g+p*S-r);E<h.off&&(h={along:o[u]+x*S,off:E})}return h}begins(t,e){const[n,s,a]=this.here(t);if(Math.hypot(n-this.x[0],s-this.y[0],a-this.z[0])>ld[this.kind])return!1;const r=Oe(e),o=Math.min(this.flight.n-1,5),c=[this.x[o]-this.x[0],this.y[o]-this.y[0],this.z[o]-this.z[0]],l=Math.hypot(...c)||1;return(r[0]*c[0]+r[1]*c[1]+r[2]*c[2])/l>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,e){return this.kind==="race"?t.seconds<e.seconds:t.off<e.off}}class r_{constructor(t,e){this.course=t,this.hz=e}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const e=this.course.rings[this.next],n=this.was;if(this.was=t,!e||!n)return;const s=o=>(o[0]-e.at[0])*e.way[0]+(o[1]-e.at[1])*e.way[1]+(o[2]-e.at[2])*e.way[2],a=s(n),r=s(t);if(a<0&&r>=0){const o=a/(a-r),c=Math.hypot(n[0]+(t[0]-n[0])*o-e.at[0],n[1]+(t[1]-n[1])*o-e.at[1],n[2]+(t[2]-n[2])*o-e.at[2]),l=this.course.limits.ring;if(c<=l){this.passed.push(!0),this.next++;return}if(c<l*3+60){this.passed.push(!1),this.next++;return}}this.along>e.along+60&&(this.passed.push(!1),this.next++)}level(t,e){const n=this.course.limits,s=n.over==="ground"?t.alt-e:t.alt;return n.over==="ground"&&!(e>-1/0)?null:n.ceiling!==null&&s>n.ceiling?"ceiling":n.deck!==null&&s<n.deck?"deck":null}step(t,e=0){if(this.done||this.lost)return!1;this.ticks++;const n=this.level(t,e);if(this.over=n?this.over+1:0,this.breach=n,this.left=t_-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=n,!1;this.thread(this.course.here(t));const s=this.course,a=s.nearest(t,this.along,Math.min(s.length,this.along+a_+this.away/this.hz*(s.length/Math.max(1,s.par))));if(this.off=a.off,this.on=a.off<=s.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=cd-this.away/this.hz),this.lost=this.away>cd*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=a.off*(a.along-this.along),this.along=a.along,this.along<s.length-Math.min(8,s.length*.02))return!1;if(this.next<s.rings.length&&this.was){const c=s.rings[this.next],l=this.was;if((l[0]-c.at[0])*c.way[0]+(l[1]-c.at[1])*c.way[1]+(l[2]-c.at[2])*c.way[2]<0)return!1}for(;this.passed.length<s.rings.length;)this.passed.push(!1);const r=this.missed,o=s.kind==="race";return this.done={seconds:this.ticks/this.hz+(o?r*ql.race:0),off:this.sum/Math.max(1,this.along)+(o?0:r*ql.trace),...s.rings.length?{missed:r}:{}},!0}}const o_=Gt+Qn+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,l_=Gt+ln+rc+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(veil(air(c, vP), vP)); o.a = vDye.a; }`,c_=Gt+Qn+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",h_=Gt+ln+rc+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * (1.0 - smoothstep(0.0, 3.0, abs(d - gap - 8.0)));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(veil(air(uDye * 1.25, vP), vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,u_=[1,.72,.1],f_=[.85,.93,1],d_=[.2,.95,.45],_u=[1,.2,.14],um=[.35,.85,1],fm=[1,.62,.1],mn=45,Da=40,hd=96;class ud{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new ge,e=[];for(let n=0;n<mn-1;n++)for(let s=0;s<mn-1;s++){const a=n*mn+s;e.push(a,a+1,a+mn,a+1,a+mn+1,a+mn)}t.setAttribute("position",new ee(new Float32Array(mn*mn*3),3)),t.setAttribute("where",new ee(new Float32Array(mn*mn*2),2)),t.setIndex(e),this.mesh=new Zt(t,new We({glslVersion:ze,vertexShader:c_,fragmentShader:h_,transparent:!0,...ls,depthWrite:!1,side:Ne,uniforms:{...Nt,uDye:{value:new B},uNear:{value:0},uOut:{value:0},uReach:{value:mn*Da/2},uPlane:{value:new B}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e,n,s,a,r){if(this.shown+=((n===null?0:1)-this.shown)*(1-Math.exp(-r*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||n!==null,n!==null){this.wait-=r;const o=this.from?Pe(this.from,e):null;(!o||Math.hypot(o[0],o[2])>Da*4||s&&this.wait<0)&&this.lay(e,n,s);const c=s?s(e.lon,e.lat)+n:n,l=Math.abs(e.alt-c),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-l/90)-h.uNear.value)*(1-Math.exp(-r*6)),h.uOut.value=a?1:0,h.uDye.value.set(...a?_u:l<20?fm:um),h.uPlane.value.set(...t.see(e)),h.uReach.value=(mn-9)*Da/2}this.anchor&&t.place(this.mesh,this.anchor),n===null&&this.shown<.02&&(this.from=null)}lay(t,e,n){const s=Da/111319.49,a=s/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),r=Math.round(t.lon/a),o=Math.round(t.lat/s),c={lon:r*a,lat:o*s,alt:0},l=this.mesh.geometry,h=l.getAttribute("position"),u=l.getAttribute("where"),f=(mn-1)/2,d=Pe(c,{...c,lon:c.lon+a}),g=Pe(c,{...c,lat:c.lat+s});let v=e+(n?Math.max(0,t.alt-e):0);for(let m=0;m<mn;m++)for(let p=0;p<mn;p++){const w=m*mn+p,x=p-f,y=m-f,b=n?n(c.lon+x*a,c.lat+y*s):0;b>-1/0&&(v=b+e),h.setXYZ(w,x*d[0],v,y*g[2]),u.setXY(w,(r+x)%4e3*Da,(o+y)%4e3*Da)}h.needsUpdate=u.needsUpdate=!0,this.anchor=qa(c),this.from={...t},this.wait=1.2}}class p_{group=new fn;rings;ceiling=new ud;deck=new ud;of=null;places=[];went=[];hoops=0;constructor(){const t=new Os,e=72,n=8,s=[],a=[];for(let r=0;r<=e;r++)for(let o=0;o<=n;o++)s.push(r/e*Math.PI*2,o/n*Math.PI*2,0);for(let r=0;r<e;r++)for(let o=0;o<n;o++){const c=r*(n+1)+o;a.push(c,c+n+1,c+1,c+1,c+n+1,c+n+2)}t.setAttribute("position",new ae(s,3)),t.setIndex(a);for(const r of["at","way","dye"])t.setAttribute(r,new Rn(new Float32Array(hd*4),4));t.instanceCount=0,this.rings=new Zt(t,new We({glslVersion:ze,vertexShader:o_,fragmentShader:l_,transparent:!0,...ls,depthWrite:!0,side:Ne,uniforms:{...Nt,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,e,n,s,a,r,o,c){e!==this.of&&(this.of=e,this.went=[],this.places=e?e.rings.map(p=>Jn(e.flight,p.i).at):[]);const l=e?.limits,h=l?.over==="ground"?a:null;this.ceiling.update(t,s,l?.ceiling??null,h,n?.breach==="ceiling",o),this.deck.update(t,s,l?.deck??null,h,n?.breach==="deck",o);const u=this.rings.geometry,f=u.getAttribute("at"),d=u.getAttribute("way"),g=u.getAttribute("dye");let v=0;const m=(p,w,x,y,b,S)=>{v>=hd||S<.01||(f.setXYZW(v,p[0],p[1],p[2],w),d.setXYZW(v,x[0],x[1],x[2],y),g.setXYZW(v,b[0],b[1],b[2],S),v++)};if(e&&l){e.rings.forEach((x,y)=>{const b=t.see(this.places[y]),S=n?n.passed[y]:void 0,E=!n||y===n.next,R=l.ring,_=R*.05;if(S===void 0){const M=y-(n?.next??0);m(b,R,x.way,E&&n?_*(1.45+.35*Math.sin(r*6)):_,E&&n?u_:f_,E?1:Math.max(.3,.85-M*.12))}else{const M=Math.min(1,(this.went[y]=(this.went[y]??0)+o)/.8);M<1&&m(b,S?R*(1+M*.6):R*(1-M*.5),x.way,_*(1.6-M),S?d_:_u,1-M)}});const p=n?n.off/e.tolerance:0,w=l.line!==null?.35+.6*Math.min(1,p):l.rings.length?0:Math.max(0,Math.min(1,(p-.55)*2.5));if(this.hoops+=(w-this.hoops)*(1-Math.exp(-o*5)),this.hoops>.02){const x=Math.max(45,e.tolerance*1.5),y=Math.ceil((n?.along??0)/x)*x,b=t.see(Jn(e.flight,0).at),S=p>1?_u:p>.7?fm:um;for(let E=y;E<y+x*14&&E<e.length;E+=x){const R=e.placeAt(E),_=e.placeAt(Math.min(e.length,E+4)),M=e.placeAt(0),T=[_[0]-R[0],_[1]-R[1],_[2]-R[2]],P=Math.hypot(...T)||1,k=(E-(n?.along??0))/(x*14);m([b[0]+R[0]-M[0],b[1]+R[1]-M[1],b[2]+R[2]-M[2]],e.tolerance,T.map(N=>N/P),.25,S,this.hoops*(1-k)*Math.min(1,(E-(n?.along??0))/20+.1))}}}f.needsUpdate=d.needsUpdate=g.needsUpdate=!0,u.instanceCount=v,this.rings.visible=v>0,this.rings.material.uniforms.uPixel.value=c}}const m_=60;class g_{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=e=>t.querySelector(e)}q;pips="";flash=0;v=new Kt;ring(t){this.flash=t?.45:-.45}update(t,e,n,s,a,r,o){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:c}=t,l=c.course,h=l.limits,u=(W,X,J)=>W.classList.toggle(X,J),f=l.here(e.at),d=l.nearest(e.at,c.along,Math.min(l.length,c.along+60)),g=l.placeAt(d.along),v=Ln(e.q),m=ps(e.q),p=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],w=(p[0]*v[0]+p[1]*v[1]+p[2]*v[2])/l.tolerance,x=(p[0]*m[0]+p[1]*m[1]+p[2]*m[2])/l.tolerance,y=Math.max(1,Math.hypot(w,x)),b=this.q("#dot"),S=this.q("#scope");b.style.transform=`translate(${w/y*31}px,${-x/y*31}px)`,u(S,"near",c.off>l.tolerance*.7),u(S,"out",c.off>l.tolerance);const E=h.over==="ground"&&n>-1/0?e.at.alt-n:e.at.alt,R=this.q("#tape");if(R.hidden=h.ceiling===null&&h.deck===null,!R.hidden){const W=this.q("#tape .c"),X=this.q("#tape .d"),J=ut=>`${50-Math.max(-1,Math.min(1,ut/m_))*50}%`;W.hidden=h.ceiling===null,X.hidden=h.deck===null,h.ceiling!==null&&(W.style.height=J(h.ceiling-E),u(W,"near",h.ceiling-E<20)),h.deck!==null&&(X.style.height=J(E-h.deck),u(X,"near",E-h.deck<20))}const _=l.rings.map((W,X)=>c.passed[X]===void 0?X===c.next?"n":"":c.passed[X]?"y":"x").join(",");_!==this.pips&&(this.pips=_,this.q("#pips").innerHTML=l.rings.map((W,X)=>`<i class="${_.split(",")[X]}"></i>`).join(""));const M=this.q("#point"),T=l.rings[c.next];let P=!1;if(T){const W=a.see(Jn(l.flight,T.i).at),X=this.v.set(W[0],W[1],W[2],1).applyMatrix4(s),J=X.w<=0;let ut=X.x/Math.abs(X.w),ht=X.y/Math.abs(X.w);if(J||Math.abs(ut)>.92||Math.abs(ht)>.88){P=!0,J&&Math.abs(ut)<.3&&Math.abs(ht)<.3&&(ht=-1);const Lt=Math.max(Math.abs(ut)/.84,ht>0?ht/.22:-ht/.34,.001);ut/=Lt,ht/=Lt,M.style.transform=`translate(${(ut+1)/2*innerWidth}px,${(1-ht)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(ut*innerWidth,ht*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...W)/10)*10} m`}}M.hidden=!P;const k=this.q("#warn"),N=Math.max(0,c.left).toFixed(1),H=h.ceiling===null?1/0:h.ceiling-E,F=h.deck===null?1/0:E-h.deck,z=c.breach==="ceiling"?`TOO HIGH · ${N}`:c.breach==="deck"?`TOO LOW · ${N}`:c.breach==="line"?`OFF THE LINE · ${N}`:H<20?`CEILING ${an(Math.max(0,H),5)}`:F<20?`DECK ${an(Math.max(0,F),5)}`:"";k.textContent!==z&&(k.textContent=z),document.body.classList.toggle("warned",!!z),u(k,"out",!!c.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),o);const U=this.q("#edge");u(U,"good",this.flash>0),U.style.opacity=String(c.breach?.65+.35*Math.sin(r*12):Math.min(1,Math.abs(this.flash)*2.5))}}const v_=()=>({far:0,low:0,high:0,upside:0,mach:0,polar:0,pull:0,ribbons:0,medals:0,golds:0,racegold:0,rings:0,kept:0,left:0,read:0,saucers:0,waves:0,felled:0,crashes:0}),x_=new Set(["high","mach","polar","pull","ribbons","medals","golds","racegold"]),$l=7,ts=i=>String(Math.floor(i)),fd=i=>`${Math.floor(i)} s`,bu=i=>`${(i/hr).toFixed(i<18520?1:0)} nm`,v0=[{dye:8,feat:"far",need:5*hr,how:"Fly 5 nautical miles",so:bu},{dye:9,feat:"ribbons",need:1,how:"Fly a ribbon to its end"},{dye:10,feat:"kept",need:1,how:"Keep a ribbon of your own"},{dye:11,feat:"high",need:9e3/3.28084,how:"Climb to 9,000 ft",so:i=>`${Math.floor(Jp(i)).toLocaleString("en")} ft`},{dye:12,feat:"left",need:1,how:"Leave a yell"},{dye:13,feat:"medals",need:1,how:"Win any medal"},{dye:14,feat:"pull",need:9,how:"Pull 9 g, flying for real",so:i=>`${i.toFixed(1)} g`},{dye:1,feat:"ribbons",need:3,how:"Fly three ribbons to their ends",so:ts},{dye:2,feat:"far",need:50*hr,how:"Fly 50 nautical miles",so:bu},{dye:3,feat:"upside",need:20,how:"Fly upside down for 20 seconds in all",so:fd},{dye:4,feat:"read",need:3,how:"Read three messages",so:ts},{dye:5,feat:"saucers",need:25,how:"Shoot down 25 saucers",so:ts},{dye:6,feat:"low",need:60,how:"Fly within 100 ft of the ground for a minute in all",so:fd},{dye:0,feat:"golds",need:3,how:"Win gold on three ribbons",so:ts},{dye:15,feat:"felled",need:10,how:"Bring down ten buildings",so:ts},{dye:16,feat:"waves",need:3,how:"See off three waves",so:ts},{dye:17,feat:"polar",need:1,how:"Fly inside a polar circle"},{dye:18,feat:"racegold",need:1,how:"Win gold in a race"},{dye:19,feat:"rings",need:25,how:"Go through 25 rings",so:ts},{dye:20,feat:"mach",need:1,how:"Fly faster than sound",so:i=>`Mach ${i.toFixed(2)}`}],Xl=[{gear:"wind",name:"Wind back",what:"take back fifteen seconds a tap, as many as you like",feat:"crashes",need:3,how:"Fly into something three times",so:ts},{gear:"pen",name:"The pen",what:"stop and start your ribbon, to write in the sky",feat:"far",need:20*hr,how:"Fly 20 nautical miles",so:bu},{gear:"guns",name:"Guns",what:"each plane has its own",feat:"ribbons",need:2,how:"Fly two ribbons to their ends",so:ts},{gear:"raid",name:"Invasions",what:"saucers over any city you like",feat:"felled",need:1,how:"Bring down a building, with guns to defend the rest"}],x0=i=>Xl.find(t=>t.gear===i),ur=(i,t)=>{const e=x0(t);return i[e.feat]>=e.need&&(t!=="raid"||ur(i,"guns"))},ih=[$l,...v0.map(i=>i.dye)],dm=i=>v0.find(t=>t.dye===i)??null,y0=(i,t)=>{const e=dm(t);return t===$l||!!e&&i[e.feat]>=e.need};function y_(i,t,e=1){if(!(e>0))return[];const n=i[t],s=Xl.filter(a=>ur(i,a.gear));return i[t]=x_.has(t)?Math.max(n,e):n+e,[...v0.filter(a=>a.feat===t&&n<a.need&&i[t]>=a.need).map(a=>a.dye),...Xl.filter(a=>!s.includes(a)&&ur(i,a.gear)).map(a=>a.gear)]}function w_(i){const t=v_();let e=null;try{e=JSON.parse(i)}catch{}if(e&&typeof e=="object")for(const n of Object.keys(t)){const s=e[n];typeof s=="number"&&Number.isFinite(s)&&s>0&&(t[n]=s)}return t}var un=Uint8Array,Kn=Uint16Array,w0=Int32Array,lc=new un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cc=new un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Su=new un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pm=function(i,t){for(var e=new Kn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new w0(e[30]),n=1;n<30;++n)for(var a=e[n];a<e[n+1];++a)s[a]=a-e[n]<<5|n;return{b:e,r:s}},mm=pm(lc,2),gm=mm.b,Eu=mm.r;gm[28]=258,Eu[258]=28;var vm=pm(cc,0),M_=vm.b,dd=vm.r,Tu=new Kn(32768);for(var Ce=0;Ce<32768;++Ce){var Ms=(Ce&43690)>>1|(Ce&21845)<<1;Ms=(Ms&52428)>>2|(Ms&13107)<<2,Ms=(Ms&61680)>>4|(Ms&3855)<<4,Tu[Ce]=((Ms&65280)>>8|(Ms&255)<<8)>>1}var Ni=(function(i,t,e){for(var n=i.length,s=0,a=new Kn(t);s<n;++s)i[s]&&++a[i[s]-1];var r=new Kn(t);for(s=1;s<t;++s)r[s]=r[s-1]+a[s-1]<<1;var o;if(e){o=new Kn(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],u=r[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Tu[u]>>c]=l}else for(o=new Kn(n),s=0;s<n;++s)i[s]&&(o[s]=Tu[r[i[s]-1]++]>>15-i[s]);return o}),zs=new un(288);for(var Ce=0;Ce<144;++Ce)zs[Ce]=8;for(var Ce=144;Ce<256;++Ce)zs[Ce]=9;for(var Ce=256;Ce<280;++Ce)zs[Ce]=7;for(var Ce=280;Ce<288;++Ce)zs[Ce]=8;var _o=new un(32);for(var Ce=0;Ce<32;++Ce)_o[Ce]=5;var __=Ni(zs,9,0),b_=Ni(zs,9,1),S_=Ni(_o,5,0),E_=Ni(_o,5,1),sh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},pi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},ah=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},M0=function(i){return(i+7)/8|0},xm=function(i,t,e){return(e==null||e>i.length)&&(e=i.length),new un(i.subarray(t,e))},T_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Xn=function(i,t,e){var n=new Error(t||T_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Xn),!e)throw n;return n},_0=function(i,t,e,n){var s=i.length,a=n?n.length:0,r=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!d)return o?new un(0):e.subarray(0,t.b||0);o&&(e=new un(s*3));var p=function($t){var re=e.length;if($t>re){var D=new un(Math.max(re*2,$t));D.set(e),e=D}};do{if(!d){h=pi(i,u,1);var w=pi(i,u+1,3);if(u+=3,w)if(w==1)d=b_,g=E_,v=9,m=5;else if(w==2){var S=pi(i,u,31)+257,E=pi(i,u+10,15)+4,R=S+pi(i,u+5,31)+1;u+=14;for(var _=new un(R),M=new un(19),T=0;T<E;++T)M[Su[T]]=pi(i,u+T*3,7);u+=E*3;for(var P=sh(M),k=(1<<P)-1,N=Ni(M,P,1),T=0;T<R;){var H=N[pi(i,u,k)];u+=H&15;var x=H>>4;if(x<16)_[T++]=x;else{var F=0,z=0;for(x==16?(z=3+pi(i,u,3),u+=2,F=_[T-1]):x==17?(z=3+pi(i,u,7),u+=3):x==18&&(z=11+pi(i,u,127),u+=7);z--;)_[T++]=F}}var U=_.subarray(0,S),W=_.subarray(S);v=sh(U),m=sh(W),d=Ni(U,v,1),g=Ni(W,m,1)}else Xn(1);else{var x=M0(u)+4,y=i[x-4]|i[x-3]<<8,b=x+y;if(b>s){c&&Xn(0);break}l&&p(f+y),e.set(i.subarray(x,Math.min(b,x+e.length-f)),f),t.b=f+=y,t.p=u=b*8,t.f=h;continue}if(u>r){c&&Xn(0);break}}l&&p(f+131072);for(var X=(1<<v)-1,J=(1<<m)-1,ut=u;;ut=u){var F=d[ah(i,u)&X],ht=F>>4;if(u+=F&15,u>r){c&&Xn(0);break}if(F||Xn(2),ht<256)e[f++]=ht;else if(ht==256){ut=u,d=null;break}else{var Lt=ht-254;if(ht>264){var T=ht-257,yt=lc[T];Lt=pi(i,u,(1<<yt)-1)+gm[T],u+=yt}var Y=g[ah(i,u)&J],Q=Y>>4;Y||Xn(3),u+=Y&15;var W=M_[Q];if(Q>3){var yt=cc[Q];W+=ah(i,u)&(1<<yt)-1,u+=yt}if(u>r){c&&Xn(0);break}l&&p(f+131072);var dt=f+Lt;if(f<W){var At=a-W,mt=Math.min(W,dt);for(At+f<0&&Xn(3);f<mt;++f)e[f]=n[At+f]}for(;f<dt;++f)e[f]=e[f-W]}}t.l=d,t.p=ut,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(l||f<e.length));return f!=e.length&&o?xm(e,0,f):e.subarray(0,f)},Yi=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Ur=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},rh=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,a=e.slice();if(s<=1){var r=s&&e[0].s,o=new un(r+1);return o[r]=1,{t:o,l:1}}e.sort(function(S,E){return S.f-E.f}),e.push({s:-1,f:25001});var c=e[0],l=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=s-1;)c=e[e[h].f<e[f].f?h++:f++],l=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var d=a[0].s,n=1;n<s;++n)a[n].s>d&&(d=a[n].s);var g=new Kn(d+1),v=Au(e[u-1],g,0);if(v>t){var n=0,m=0,p=v-t,w=1<<p;for(a.sort(function(E,R){return g[R.s]-g[E.s]||E.f-R.f});n<s;++n){var x=a[n].s;if(g[x]>t)m+=w-(1<<v-g[x]),g[x]=t;else break}for(m>>=p;m>0;){var y=a[n].s;g[y]<t?m-=1<<t-g[y]++-1:++n}for(;n>=0&&m;--n){var b=a[n].s;g[b]==t&&(--g[b],++m)}v=t}return{t:new un(g),l:v}},Au=function(i,t,e){return i.s==-1?Math.max(Au(i.l,t,e+1),Au(i.r,t,e+1)):t[i.s]=e},pd=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Kn(++t),n=0,s=i[0],a=1,r=function(c){e[n++]=c},o=1;o<=t;++o)if(i[o]==s&&o!=t)++a;else{if(!s&&a>2){for(;a>138;a-=138)r(32754);a>2&&(r(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(r(s),--a;a>6;a-=6)r(8304);a>2&&(r(a-3<<5|8208),a=0)}for(;a--;)r(s);a=1,s=i[o]}return{c:e.subarray(0,n),n:t}},Nr=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},ym=function(i,t,e){var n=e.length,s=M0(t+2);i[s]=n,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var a=0;a<n;++a)i[s+a+4]=e[a];return(s+4+n)*8},md=function(i,t,e,n,s,a,r,o,c,l,h){Yi(t,h++,e),++s[256];for(var u=rh(s,15),f=u.t,d=u.l,g=rh(a,15),v=g.t,m=g.l,p=pd(f),w=p.c,x=p.n,y=pd(v),b=y.c,S=y.n,E=new Kn(19),R=0;R<w.length;++R)++E[w[R]&31];for(var R=0;R<b.length;++R)++E[b[R]&31];for(var _=rh(E,7),M=_.t,T=_.l,P=19;P>4&&!M[Su[P-1]];--P);var k=l+5<<3,N=Nr(s,zs)+Nr(a,_o)+r,H=Nr(s,f)+Nr(a,v)+r+14+3*P+Nr(E,M)+2*E[16]+3*E[17]+7*E[18];if(c>=0&&k<=N&&k<=H)return ym(t,h,i.subarray(c,c+l));var F,z,U,W;if(Yi(t,h,1+(H<N)),h+=2,H<N){F=Ni(f,d,0),z=f,U=Ni(v,m,0),W=v;var X=Ni(M,T,0);Yi(t,h,x-257),Yi(t,h+5,S-1),Yi(t,h+10,P-4),h+=14;for(var R=0;R<P;++R)Yi(t,h+3*R,M[Su[R]]);h+=3*P;for(var J=[w,b],ut=0;ut<2;++ut)for(var ht=J[ut],R=0;R<ht.length;++R){var Lt=ht[R]&31;Yi(t,h,X[Lt]),h+=M[Lt],Lt>15&&(Yi(t,h,ht[R]>>5&127),h+=ht[R]>>12)}}else F=__,z=zs,U=S_,W=_o;for(var R=0;R<o;++R){var yt=n[R];if(yt>255){var Lt=yt>>18&31;Ur(t,h,F[Lt+257]),h+=z[Lt+257],Lt>7&&(Yi(t,h,yt>>23&31),h+=lc[Lt]);var Y=yt&31;Ur(t,h,U[Y]),h+=W[Y],Y>3&&(Ur(t,h,yt>>5&8191),h+=cc[Y])}else Ur(t,h,F[yt]),h+=z[yt]}return Ur(t,h,F[256]),h+z[256]},A_=new w0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),R_=new un(0),C_=function(i,t,e,n,s,a){var r=a.z==null?i.length:a.z,o=new un(n+r+5*(1+Math.ceil(r/7e3))+s),c=o.subarray(n,o.length-s),l=a.l,h=(a.r||0)&7,u=a.w||0;if(t){h&&(c[0]=a.r>>3);for(var f=A_[t-1],d=f>>13,g=f&8191,v=(1<<e)-1,m=a.p||new Kn(32768),p=a.h||new Kn(v+1),w=Math.ceil(e/3),x=2*w,y=function(Ft){return(i[Ft]^i[Ft+1]<<w^i[Ft+2]<<x)&v},b=new w0(25e3),S=new Kn(288),E=new Kn(32),R=0,_=0,M=a.i||0,T=0,P=u;M+2<r;++M){var k=y(M),N=M&32767,H=p[k];if(m[N]=H,p[k]=N,u<=M){var F=r-M;if((R>7e3||T>24576)&&(F>423||!l)){h=md(i,c,0,b,S,E,_,T,P,M-P,h),T=R=_=0,P=M;for(var z=0;z<286;++z)S[z]=0;for(var z=0;z<30;++z)E[z]=0}var U=2,W=0,X=g,J=N-H&32767;if(F>2&&k==y(M-J))for(var ut=Math.min(d,F)-1,ht=Math.min(32767,M),Lt=Math.min(258,F);J<=ht&&--X&&N!=H;){if(i[M+U]==i[M+U-J]){for(var yt=0;yt<Lt&&i[M+yt]==i[M+yt-J];++yt);if(yt>U){if(U=yt,W=J,yt>ut)break;for(var Y=Math.min(J,yt-2),Q=0,z=0;z<Y;++z){var dt=M-J+z&32767,At=m[dt],mt=dt-At&32767;mt>Q&&(Q=mt,H=dt)}}}N=H,H=m[N],J+=N-H&32767}if(W){b[T++]=268435456|Eu[U]<<18|dd[W];var $t=Eu[U]&31,re=dd[W]&31;_+=lc[$t]+cc[re],++S[257+$t],++E[re],u=M+U,++R}else b[T++]=i[M],++S[i[M]]}}for(M=Math.max(M,u);M<r;++M)b[T++]=i[M],++S[i[M]];h=md(i,c,l,b,S,E,_,T,P,M-P,h),l||(a.r=h&7|c[h/8|0]<<3,h-=7,a.h=p,a.p=m,a.i=M)}else{for(var D=Math.max(r,u+l),M=u;M<D;M+=65535){var oe=M+65535;oe>=r&&(c[h/8|0]=l,oe=r),h=ym(c,h+1,i.subarray(M,oe))}a.i=r}return xm(o,0,n+M0(h)+s)},P_=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),r=new un(a.length+i.length);r.set(a),r.set(i,a.length),i=r,s.w=a.length}return C_(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},L_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Xn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},k_=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0},I_=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Xn(6,"invalid zlib data"),(i[1]>>5&1)==1&&Xn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function wm(i,t){return P_(i,t||{},0,0)}function b0(i,t){return _0(i,{i:2},t&&t.out,t&&t.dictionary)}function D_(i,t){var e=L_(i),n=i.length-e-8,s=k_(i);return(n<0||s>n*1032)&&Xn(6,"invalid gzip data"),_0(i.subarray(e,-8),{i:2},new un(s),t)}function U_(i,t){return _0(i.subarray(I_(i),-4),{i:2},t,t)}function N_(i,t){return i[0]==31&&i[1]==139&&i[2]==8?D_(i,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?b0(i,t):U_(i,t)}var F_=typeof TextDecoder<"u"&&new TextDecoder,O_=0;try{F_.decode(R_,{stream:!0}),O_=1}catch{}class z_{tiles=new Map;cut(t,e,n){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const a=Math.round(n*10),r=s.get(e);return r!==void 0&&r<=a?!1:(s.set(e,a),!0)}topOf(t,e){const n=this.tiles.get(t)?.get(e);return n===void 0?void 0:n/10}merge(t,e){for(const[n,s]of e)this.cut(t,n,s/10)}get count(){let t=0;for(const e of this.tiles.values())t+=e.size;return t}clear(){this.tiles.clear()}}const B_=i=>wm(new TextEncoder().encode([...i].sort((t,e)=>t[0]<e[0]?-1:1).map(([t,e])=>`${t} ${e}`).join(`
`)));function H_(i){const t=new Map;for(const e of new TextDecoder().decode(b0(i,{out:new Uint8Array(4<<20)})).split(`
`)){const n=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(e);n&&t.set(n[1],Math.min(t.get(n[1])??1/0,Number(n[2])))}return t}const G_="airconseeyell",V_=["posts","best","scars"];let W_=null;const q_=()=>W_??=new Promise((i,t)=>{const e=indexedDB.open(G_,1);e.onupgradeneeded=()=>{for(const n of V_)e.result.createObjectStore(n)},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}),ji=async(i,t,e)=>{const n=await q_();return new Promise((s,a)=>{const r=e(n.transaction(i,t).objectStore(i));r.onsuccess=()=>s(r.result),r.onerror=()=>a(r.error)})},Fi={posts:async()=>await ji("posts","readonly",i=>i.getAll()),keepPost:(i,t)=>ji("posts","readwrite",e=>e.put(t,i)),dropPost:i=>ji("posts","readwrite",t=>t.delete(i)),best:async()=>{const[i,t]=[await ji("best","readonly",e=>e.getAllKeys()),await ji("best","readonly",e=>e.getAll())];return new Map(i.map((e,n)=>[String(e),t[n]]))},keepBest:(i,t)=>ji("best","readwrite",e=>e.put(t,i)),scars:async i=>{const t=await ji("scars","readonly",e=>e.get(i));return t?H_(t):null},keepScars:(i,t)=>ji("scars","readwrite",e=>e.put(B_(t),i)),dropScars:()=>ji("scars","readwrite",i=>i.clear())},gd="acsy.",qt={get:(i,t)=>{try{return localStorage.getItem(gd+i)??t}catch{return t}},set:(i,t)=>{try{localStorage.setItem(gd+i,t)}catch{}}},Bi=w_(qt.get("tally",""));let is=qt.get("luggage","0")==="1",Ru=!1;const Tl=i=>is||y0(Bi,i),Xe=i=>is||ur(Bi,i),hc=i=>{const t=x0(i);return ur(Bi,i)?`${t.how}: done.`:`${t.how}.${t.so?` So far: ${t.so(Bi[t.feat])}.`:""}`},vd=()=>`<ul class="kit">${Xl.map(i=>`<li${Xe(i.gear)?"":' class="no"'}><b>${i.name}</b> ${i.what}.<br><small>${hc(i.gear)}${is&&!ur(Bi,i.gear)?" Out of the luggage for now.":""}</small></li>`).join("")}</ul>`,S0=()=>{const i=Number(qt.get("dye",String($l)));return wn[i]&&Tl(i)?i:$l},$_=i=>qt.set("dye",String(i));function X_(i,t=1){const e=y_(Bi,i,t);return Ru=!0,e.length&&E0(),e}function E0(){Ru&&(Ru=!1,qt.set("tally",JSON.stringify(Bi)))}const uc=i=>wn[i].does===4?"repeating-conic-gradient(#111 0 25%, #fff 0 50%) 0 0/22px 22px":`linear-gradient(90deg,${wn[i].bands.map((e,n)=>`#${e.toString(16).padStart(6,"0")} ${n*100/7}% ${(n+1)*100/7}%`).join(",")})`,Y_=i=>{const t=dm(i),e=`<b>${wn[i].name}</b>`;return t?y0(Bi,i)?`${e}. ${t.how}: done.`:`${e}. ${t.how}${t.so?`. So far: ${t.so(Bi[t.feat])}`:""}.${is?" Out of the luggage for now.":""}`:`${e}. Everyone starts with it.`};function j_(i,t,e){const n=ih.filter(a=>y0(Bi,a)).length;i.innerHTML=`<div class="trails">${ih.map(a=>`<button class="dye" data-dye="${a}" aria-label="${wn[a].name}${Tl(a)?"":", not earned yet"}" aria-pressed="${a===t}" ${Tl(a)?"":"data-shut"} style="background:${uc(a)}"></button>`).join("")}</div><p class="earn" role="status">${n} of ${ih.length} trails earned. Tap one to see how.</p>`;const s=i.querySelector(".earn");for(const a of i.querySelectorAll("[data-dye]"))a.onclick=()=>{const r=Number(a.dataset.dye);s.innerHTML=Y_(r),Tl(r)&&($_(r),i.querySelectorAll("[data-dye]").forEach(o=>o.setAttribute("aria-pressed",String(o===a))),e(r))}}const K_=()=>{is=!0};function Z_(i,t){const e=(n="")=>{i.innerHTML=is?`<div class="row"><b>Presidential luggage</b><button type="button">Shut it</button></div><p role="status">${n||"Open: every trail, the pen, winding back, the guns and the invasions."}</p>`:`<form class="row"><label for="combo">Presidential luggage</label><input id="combo" type="text" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="combination"><button>Open</button></form><p role="status">${n}</p>`,is?i.querySelector("button").onclick=()=>{is=!1,qt.set("luggage","0"),t(),e()}:i.querySelector("form").onsubmit=s=>{s.preventDefault();const a=i.querySelector("input");if(!a.value.trim()){a.focus();return}if(a.value.replace(/[\s\-.,]/g,"")!=="12345"){i.querySelector("p").textContent="It stays shut.",a.select();return}a.blur(),is=!0,qt.set("luggage","1"),t(),e("1, 2, 3, 4, 5? Amazing. Every trail and every toy is yours to try. Now go and change the combination on your own.")}};e()}function J_(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function T0(i,t,e,n,s,a,r,o=.002){const c=2*Math.PI*Math.min(n,e*.45)/e,l=Math.exp(-1/(s*e/6.9)),h=2*l*Math.cos(c),u=-l*l,f=(1-l)*2,d=Math.max(1,Math.round(o*e)),g=Math.min(i.length-t,Math.round(s*e)+d);let v=0,m=0;for(let p=0;p<g;p++){const w=p<d?(r()*2-1)*(1-p/d):0,x=f*w+h*v+u*m;m=v,v=x,i[t+p]+=x*a}}function cs(i,t,e,n,s,a,r,o=0){const c=Math.min(i.length-t,Math.round(n*e)),l=Math.max(1,Math.round(2e-4*e)),h=1-Math.exp(-2*Math.PI*Math.min(a,e*.45)/e),u=o>0?Math.exp(-2*Math.PI*o/e):0,f=Math.exp(-6.9/Math.max(1,n*e));let d=0,g=0,v=0,m=s;for(let p=0;p<c;p++){d+=h*(r()*2-1-d);let w=d;u&&(v=u*(v+w-g),g=w,w=v),i[t+p]+=w*m*(p<l?p/l:1),m*=f}}function Cu(i,t,e,n,s,a,r,o){const c=Math.min(i.length-t,Math.round(a*1.6*e));for(let l=0;l<s.length;l++){const h=n*s[l];if(h>e*.45)continue;const u=2*Math.PI*h/e,f=o()*6.28,d=a/(1+l*.7),g=r/(1+l*.9),v=Math.exp(-1/(d*e)),m=2*v*Math.cos(u),p=v*v;let w=g*Math.sin(f),x=g*v*Math.sin(u+f);c>0&&(i[t]+=w),c>1&&(i[t+1]+=x);for(let y=2;y<c;y++){const b=m*x-p*w;w=x,x=b,i[t+y]+=b}}}function fc(i,t=.9){let e=0;for(let s=0;s<i.length;s++)e=Math.max(e,Math.abs(i[s]));if(e>0)for(let s=0;s<i.length;s++)i[s]*=t/e;const n=Math.min(i.length>>2,96);for(let s=0;s<n;s++)i[s]*=s/n,i[i.length-1-s]*=s/n;return i}const On=(i,t,e)=>t*Math.pow(e/t,i());function*sl(i,t,e,n,s,a,r,o=!1){const c=new Float32Array(Math.round(i*t));let l=0,h=0;for(;l<t;){++h%60===0&&(yield);const u=o?e:e*Math.exp(-l/n);if(l+=-Math.log(1-r()*.999)/Math.max(u,2),l>=t)break;const f=r(),d=f*f*f,g=Math.round(l*i);r()<.16?T0(c,g,i,On(r,s,Math.min(a,3e3)),.004+.006*r(),.3+.5*d,r,8e-4):cs(c,g,i,.003+.012*r()+.03*d,.15+.85*d,On(r,s,a)*(1-.5*d),r,150),d>.4&&cs(c,g,i,.03+.03*r(),.6*d,On(r,250,600),r)}if(!o)for(let u=0;u<3+Math.floor(r()*4);u++)cs(c,Math.round(r()*.1*i),i,.04+.04*r(),1,On(r,300,900),r);return fc(c)}function Q_(i,t){const e=new Float32Array(Math.round(i*.3)),n=1+Math.floor(t()*3);for(let s=0;s<n;s++){const a=Math.round(t()*.02*i);cs(e,a,i,.002+.002*t(),1,14e3,t,300);for(let r=0;r<3+Math.floor(t()*3);r++)cs(e,a+Math.round(t()*.006*i),i,.004+.01*t(),.5+.4*t(),On(t,2e3,12e3),t,200);T0(e,a,i,On(t,160,420),.015,.5,t,.001)}for(let s=0;s<30;s++)cs(e,Math.round((.01+t()*.15)*i),i,.002+.004*t(),.25*t(),On(t,3e3,14e3),t,500);return fc(e)}function*tb(i,t){const e=new Float32Array(Math.round(i*.9));for(let a=0;a<2;a++)cs(e,Math.round(t()*.01*i),i,.05+.03*t(),.25,On(t,300,700),t);for(let a=0;a<320;a++){a%40===0&&(yield);const r=.08*Math.pow(t(),1.5);cs(e,Math.round(r*i),i,.002+.008*t(),(.2+.8*t()**2)*(1-r*6),On(t,2e3,16e3),t,600)}let n=.04,s=0;for(;n<.85&&(++s%40===0&&(yield),n+=-Math.log(1-t()*.999)/(300*Math.exp(-n/.2)+15),!(n>=.85));)t()<.07?Cu(e,Math.round(n*i),i,On(t,2500,9e3),[1,2.32],.006+.01*t(),.1+.15*t(),t):cs(e,Math.round(n*i),i,.002+.01*t(),.1+.5*t()**2,On(t,1500,14e3),t,400);return fc(e)}function eb(i,t){const e=new Float32Array(Math.round(i*.9)),n=On(t,160,340),s=.25+.3*t();return Cu(e,0,i,n,[1,2.76,5.4,8.93],s,1,t),Cu(e,0,i,n*1.007,[1,2.76,5.4],s*.8,.5,t),T0(e,0,i,On(t,1500,3e3),.02,.8,t,.001),fc(e)}function*nb(i,t){const n=Math.round(i*2.2),s=[new Float32Array(n),new Float32Array(n)],a=Math.exp(-6.9/2/i),r=Math.pow(.1,32/i/2.2);for(const o of s){let c=0,l=1,h=6e3,u=0;for(let g=0;g<n;g++)(g&31)===0&&(u=1-Math.exp(-2*Math.PI*h/i),h*=r,(g&16383)===0&&(yield)),c+=u*(t()*2-1-c),l*=a,o[g]=c*l*Math.min(1,g/(i*.012));for(let g=0;g<7;g++){const v=Math.round(On(t,.04,.48)*i);v<n&&(o[v]+=(.25+.35*t())*Math.exp(-v/i/.5)*(t()<.5?-1:1))}let f=0;for(let g=0;g<n;g++)f+=o[g]*o[g];const d=1/Math.sqrt(f||1);for(let g=0;g<n;g++)o[g]*=d}return s}function*ib(i,t=1){const e=J_(t),n=function*(d,g){const v=[];for(let m=0;m<d;m++){const p=g();v.push(p instanceof Float32Array?p:yield*p),yield}return v},s=yield*nb(i,e),a=yield*n(6,()=>sl(i,.7,180,.15,1200,12e3,e)),r=yield*n(8,()=>Q_(i,e)),o=yield*n(6,()=>sl(i,1.3,240,.3,400,7e3,e)),c=yield*n(4,()=>tb(i,e)),l=yield*n(3,()=>eb(i,e)),h=[yield*sl(i,3.7,45,1,200,3e3,e,!0),yield*sl(i,5.3,35,1,150,2400,e,!0)],u={rubble:o,gravel:a,crack:r,glass:c,metal:l,trickle:h,reverb:s};let f=0;for(const d of Object.values(u))for(const g of d)f+=g.byteLength;return{...u,bytes:f}}const oh={stunt:{kind:"piston",cylinders:6,blades:3,turns:45,prop:45,loud:1,bright:2600},cessna:{kind:"piston",cylinders:4,blades:2,turns:42,prop:42,loud:.8,bright:1500},spitfire:{kind:"piston",cylinders:12,blades:4,turns:50,prop:24,loud:1.15,bright:3200},hornet:{kind:"jet",shaft:230,whine:2900,loud:1.1},jumbo:{kind:"fan",shaft:55,whine:2050,loud:1},triplane:{kind:"piston",cylinders:9,blades:2,turns:20,prop:20,loud:.95,bright:2100},warthog:{kind:"fan",shaft:118,whine:3300,loud:.9},blackbird:{kind:"jet",shaft:165,whine:2300,loud:1.2},raptor:{kind:"jet",shaft:205,whine:2700,loud:1.2},lightning:{kind:"jet",shaft:180,whine:2400,loud:1.25},felon:{kind:"jet",shaft:215,whine:2600,loud:1.2},darkstar:{kind:"jet",shaft:120,whine:1900,loud:1.3},concorde:{kind:"jet",shaft:150,whine:2500,loud:1.2},paper:{kind:"piston",cylinders:1,blades:1,turns:3,prop:3,loud:0,bright:100}},lh=340,sb=26,Fr=i=>1-i+2*i*Math.random();class ia{constructor(t){this.ctx=t;const e=t,n=e.sampleRate,s=e.createDynamicsCompressor();s.threshold.value=-11,s.knee.value=8,s.ratio.value=12,s.attack.value=.003,s.release.value=.18,this.bus=e.createGain(),this.volume=this.volume_,this.bus.connect(s),s.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.bus),this.verb=e.createConvolver(),this.verb.normalize=!1,this.wet=e.createGain(),this.wet.gain.value=.55,this.wet.connect(this.verb),this.verb.connect(this.bus);const a=(p,w)=>{const x=e.createBuffer(1,Math.round(n*p),n);return w(x.getChannelData(0)),x};this.white=a(2.7,p=>{for(let w=0;w<p.length;w++)p[w]=Math.random()*2-1}),this.brown=a(4.1,p=>{let w=0,x=0;for(let b=0;b<p.length;b++)w=w*.998+(Math.random()*2-1)*.06,p[b]=w;const y=p[p.length-1]-p[0];for(let b=0;b<p.length;b++)p[b]-=y*b/p.length,x=Math.max(x,Math.abs(p[b]));for(let b=0;b<p.length;b++)p[b]/=x}),this.spit=a(3.3,p=>{let w=0;for(;w<p.length;){w+=Math.round(-Math.log(1-Math.random()*.999)*n*(Math.random()<.7?.004:.03));const x=Math.random()**2.2,y=Math.round(n*(.0012+.003*Math.random()));for(let b=0;b<y&&w+b<p.length;b++)p[w+b]+=x*(1-1.7*b/y)}}),this.curve=new Float32Array(1025);for(let p=0;p<1025;p++){const w=(p/512-1)*3;this.curve[p]=Math.tanh(w+.25)-Math.tanh(.25)}this.hull=e.createGain(),this.mouth=e.createBiquadFilter(),this.mouth.type="lowpass",this.mouth.Q.value=.3,this.side=e.createStereoPanner(),this.hull.gain.value=0,this.hull.connect(this.mouth).connect(this.side).connect(this.bus);const r=(p,w,x,y)=>{const b=this.loop(p),S=e.createBiquadFilter(),E=e.createGain();return S.type=w,S.frequency.value=x,S.Q.value=y,E.gain.value=0,b.connect(S).connect(E).connect(this.bus),{f:S,g:E}},o=r(this.white,"bandpass",500,.5),c=r(this.white,"highpass",3e3,.4);this.wind={...o,hiss:c.f,hg:c.g};const l=r(this.brown,"bandpass",230,.8),h=e.createGain(),u=e.createOscillator(),f=e.createGain();l.g.disconnect(),h.gain.value=.5,f.gain.value=.5,u.frequency.value=12,u.connect(f).connect(h.gain),u.start(),l.g.connect(this.bent(1)).connect(h).connect(this.bus),this.shake={g:l.g,lfo:u};const d=e.createOscillator(),g=e.createOscillator(),v=e.createBiquadFilter(),m=e.createGain();d.type=g.type="sawtooth",v.type="bandpass",v.Q.value=2,m.gain.value=0,d.connect(v),g.connect(v),v.connect(m).connect(this.bus),d.start(),g.start(),this.horn={a:d,b:g,g:m,f:v},this.steps=ia.made?null:ib(n),ia.made&&this.took(ia.made)}bus;fx;verb;wet;white;brown;spit;curve;static made=null;steps;bank=null;mouth;hull;side;engine=null;wind;shake;horn;gun=null;firing=0;ends=[];spool=0;beeped=0;hornAt=0;mach=0;volume_=.7;get volume(){return this.volume_}set volume(t){this.volume_=t,this.bus.gain.setTargetAtTime(t*t*1.45,this.ctx.currentTime,.03)}loop(t){const e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}bent(t){const e=this.ctx.createGain(),n=this.ctx.createWaveShaper(),s=this.ctx.createGain();return e.gain.value=t,n.curve=this.curve,s.gain.value=.6,e.connect(n).connect(s),Object.assign(e,{connect:a=>s.connect(a)})}build(t){const e=this.ctx,n=oh[t]??oh.stunt,s=e.createGain(),a=[];s.gain.value=0,s.connect(this.hull);const r=(U=0)=>{const W=e.createGain();return W.gain.value=U,W},o=(U,W,X=.5)=>{const J=e.createBiquadFilter();return J.type=U,J.frequency.value=W,J.Q.value=X,J},c=(U,W)=>{const X=new Float32Array(U+1),J=new Float32Array(U+1);for(let ht=1;ht<=U;ht++){const Lt=W(ht),yt=Math.random()*6.283;X[ht]=Lt*Math.cos(yt),J[ht]=Lt*Math.sin(yt)}const ut=e.createOscillator();return ut.setPeriodicWave(e.createPeriodicWave(X,J)),ut.start(),a.push(ut),ut},l=U=>{const W=this.loop(U);return a.push(W),W},h=e.currentTime,u=(U,W,X,J=.06)=>U.setTargetAtTime(W,X,X<=h?5e-4:J);if(n.kind==="piston"){const U=n.cylinders,W=c(U*9,mt=>mt%U===0?(mt/U)**-.75:.2*Math.random()*(mt/U+.4)**-.6),X=c(U*9,mt=>mt%U===0?.6*(mt/U)**-.8:.16*Math.random()),J=o("lowpass",900),ut=this.bent(1.5),ht=r(.5);W.connect(ut),X.connect(ut),ut.connect(J),J.connect(ht).connect(s);const Lt=c(14,mt=>mt**-.6),yt=r(),Y=r(.35),Q=l(this.white),dt=o("bandpass",700),At=r();return Lt.connect(yt).connect(s),Lt.connect(r(.6)).connect(Y.gain),Q.connect(dt).connect(Y).connect(At).connect(s),{craft:t,out:s,stop:()=>a.forEach(mt=>mt.stop()),set:(mt,$t,re)=>{const D=(.62+.3*this.spool+.08*Math.min(1.5,mt.brisk))*$t,oe=n.turns/2*D,Ft=n.prop*n.blades*D;u(W.frequency,oe,re),u(X.frequency,oe*1.006,re),u(Lt.frequency,Ft,re),u(J.frequency,350+n.bright*this.spool**1.3,re),u(ht.gain,.2+.42*this.spool,re),u(yt.gain,.12+.2*this.spool,re),u(dt.frequency,500+700*this.spool,re),u(At.gain,.1+.3*this.spool,re),u(s.gain,.3*n.loud,re)}}}const f=n.kind==="jet",d=l(this.white),g=o("lowpass",500,.3),v=r(),m=l(this.brown),p=this.bent(2),w=r(),x=l(this.white),y=o("bandpass",2600,.6),b=r();d.connect(g).connect(v).connect(s),m.connect(p),p.connect(w),w.connect(s),x.connect(y).connect(b).connect(s);const S=c(48,U=>(.3+Math.random())*U**(f?-.9:-.45)),E=o("lowpass",f?1400:1100),R=r();S.connect(E).connect(R).connect(s);const _=e.createOscillator(),M=e.createOscillator(),T=r();_.connect(T),M.connect(T),T.connect(s),_.start(),M.start(),a.push(_,M);const P=l(this.brown),k=this.bent(3.2),N=r(),H=l(this.spit),F=o("bandpass",900,.35),z=r();return P.connect(k),k.connect(N),N.connect(s),H.connect(F).connect(z).connect(s),{craft:t,out:s,stop:()=>a.forEach(U=>U.stop()),set:(U,W,X)=>{const J=this.spool,ut=(.55+.45*J)*W;u(g.frequency,(f?420+1500*J*J:260+800*J*J)*W,X),u(v.gain,.08+.55*J*J,X),u(w.gain,.1+.26*J,X),u(y.frequency,2600*W,X),u(b.gain,.02+(f?.12:.05)*J,X),u(S.frequency,n.shaft*ut,X),u(R.gain,f?.035+.03*J:.12+.2*J*J,X),u(_.frequency,n.whine*ut,X),u(M.frequency,n.whine*1.013*ut,X),u(T.gain,(f?.014:.01)*(.5+J),X),u(N.gain,.42*U.burn,X,.12),u(z.gain,2.6*U.burn,X,.12);for(const ht of[d,m,P,H])u(ht.playbackRate,Math.max(.4,Math.min(2.4,W)),X);u(s.gain,.3*n.loud,X)}}}frame(t,e){const n=this.ctx,s=n.currentTime,a=(d,g,v=.06)=>d.setTargetAtTime(g,s,v);if(this.steps){const d=performance.now();do{const g=this.steps.next();if(g.done){this.steps=null,ia.made=g.value,this.took(g.value);break}}while(performance.now()-d<3)}if(this.engine?.craft!==t.craft){const d=this.engine;d&&(d.out.gain.setTargetAtTime(0,s,.08),setTimeout(()=>{d.stop(),d.out.disconnect()},700)),this.engine=this.build(t.craft),this.spool=t.power,this.mach=t.mach}this.spool+=(t.power-this.spool)*(1-Math.exp(-e/.35));const r=Math.max(.55,Math.min(2,lh/(lh-Math.max(-260,Math.min(165,t.closing))))),o=Math.max(1,t.far/Math.max(1,t.near)),c=t.still?0:1;this.engine.set(t,r,s),a(this.hull.gain,c*(t.inside?.7:1.15/(.15+o**1.15*.85)),t.still?.12:.05),a(this.mouth.frequency,t.inside?1100:Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0))),.1),a(this.side.pan,Math.max(-.8,Math.min(.8,t.pan)),.05);const l=Math.min(2,t.brisk),h=o<4?1/o:.1;a(this.wind.f.frequency,260+t.speed*3.6),a(this.wind.g.gain,c*h*(t.inside?.24:.13)*l**1.8),a(this.wind.hiss.frequency,2500+t.speed*6),a(this.wind.hg.gain,c*h*.035*l**2.4);const u=Math.max(0,Math.min(1,(t.edge-.72)/.28)),f=Math.max(0,Math.min(1,(Math.abs(t.g)-3)/6));if(a(this.shake.g.gain,c*h*(.34*u+.24*f)),a(this.shake.lfo.frequency,9+7*u),this.warnings(t,u,c,s),this.shooting(t,c*h,s),c&&this.mach&&(t.mach-1)*(this.mach-1)<0&&Math.abs(t.mach-this.mach)<.2)for(const d of[0,.11])this.thump(s+d,70,26,.5,.9);this.mach=t.mach}shooting(t,e,n){const s=this.ctx,a=t.gun?t.fire??0:0,r=t.gun;if(!a&&!this.gun)return;if(r&&a&&this.gun?.rpm!==r.rpm){this.gun?.s.stop();const c=s.sampleRate,l=Math.max(2,Math.round(r.rpm/60)),h=Math.round(l/(r.rpm/60)*c),u=s.createBuffer(1,h,c),f=u.getChannelData(0),d=Math.cbrt(r.bite);let g=0;for(let y=0;y<l;y++){const b=Math.round((y+(Math.random()-.5)*.06)*h/l),S=Fr(.16),E=150/(.6+d)*Fr(.06),R=Math.round(c*(.03+.05*d));let _=0;for(let M=0;M<R;M++){const T=M/c;_+=(Math.random()*2-1-_)*(.95-.45*d),f[(b+M+h)%h]+=S*Math.min(1,M/12)*(_*Math.exp(-T/(.005+.008*d))+.22*Math.sin(6.283*E*T*(1-T*3))*Math.exp(-T/(.01+.014*d)))}}for(const y of f)g=Math.max(g,Math.abs(y));for(let y=0;y<h;y++)f[y]/=g;const v=s.createBufferSource(),m=this.bent(1.6),p=s.createBiquadFilter(),w=s.createGain(),x=s.createGain();v.buffer=u,v.loop=!0,p.type="lowpass",w.gain.value=0,x.gain.value=.35,v.connect(m),m.connect(p),p.connect(w).connect(this.fx),w.connect(x).connect(this.wet),v.start(),this.gun={rpm:r.rpm,s:v,g:w,f:p}}const o=this.gun;o.s.playbackRate.setTargetAtTime(Math.max(.3,a),n,.02),o.f.frequency.setTargetAtTime(t.inside?2600:9e3,n,.05),o.g.gain.setTargetAtTime(a*e*.95,n,a?.008:.012),this.firing=a?n:this.firing,!a&&n>this.firing+2&&(o.s.stop(),this.gun=null)}warnings(t,e,n,s){const a=oh[t.craft]?.kind??"piston",r=this.horn,o=(l,h,u)=>{r.a.frequency.setTargetAtTime(l,s,.03),r.b.frequency.setTargetAtTime(h,s,.03),r.f.frequency.setTargetAtTime(u,s,.03)},c=n&&e>.45;if(a==="piston")o(415*(1+.05*e),421,900),r.g.gain.setTargetAtTime(c?.12*e:0,s,.05);else{const l=a==="fan"?.045:.2-.1*e;o(a==="fan"?95:820,a==="fan"?141:826,a==="fan"?700:1300),c&&s>this.hornAt?(this.hornAt=s+l,r.g.gain.cancelScheduledValues(s),r.g.gain.setValueAtTime(a==="fan"?.3:.1,s),r.g.gain.setValueAtTime(0,s+l*.5)):c||r.g.gain.setTargetAtTime(0,s,.02)}n&&t.warn&&s>this.beeped&&(this.beeped=s+(t.warn>1?.24:.8),this.tone(s,t.warn>1?1180:780,.09,t.warn>1?.13:.08,"square"),t.warn===1&&this.tone(s+.13,780,.09,.08,"square"))}took(t){const e=this.ctx,n=a=>{const r=e.createBuffer(1,a.length,e.sampleRate);return r.copyToChannel(a,0),r};this.bank={rubble:t.rubble.map(n),gravel:t.gravel.map(n),crack:t.crack.map(n),glass:t.glass.map(n),metal:t.metal.map(n)};const s=e.createBuffer(2,t.reverb[0].length,e.sampleRate);t.reverb.forEach((a,r)=>s.copyToChannel(a,r)),this.verb.buffer=s}tone(t,e,n,s,a="sine",r=e,o=this.bus){const c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=a,c.frequency.setValueAtTime(e,t),r!==e&&c.frequency.exponentialRampToValueAtTime(r,t+n),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(s,t+.004),l.gain.exponentialRampToValueAtTime(s*.001,t+n),c.connect(l).connect(o),c.start(t),c.stop(t+n+.02)}thump(t,e,n,s,a,r=this.fx){const o=this.ctx.createOscillator(),c=this.ctx.createGain(),l=this.bent(1.6);o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(n,t+s),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+.006),c.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(c).connect(l),l.connect(r),o.start(t),o.stop(t+s+.02)}gust(t,e,n,s,a,r){const o=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();o.buffer=this.white,o.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,t),c.frequency.exponentialRampToValueAtTime(n,t+s),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(a,t+Math.min(.02,s*.1)),l.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(c).connect(l).connect(r),o.start(t,Math.random()*2),o.stop(t+s+.02)}play(t,e,n,s,a){const r=this.bank?.[t];if(!r)return;const o=this.ctx.createBufferSource(),c=this.ctx.createGain();o.buffer=r[Math.floor(Math.random()*r.length)],o.playbackRate.value=s*Fr(.18),c.gain.value=n,o.connect(c).connect(a),o.start(e)}place(t,e,n,s){const a=this.ctx,r=a.currentTime;if(this.ends=this.ends.filter(d=>d>r),this.ends.length>=sb||t>5e3)return null;const o=r+Math.min(4,t/lh),c=a.createGain(),l=a.createBiquadFilter(),h=a.createStereoPanner(),u=a.createGain(),f=1/(1+t/220);return this.ends.push(o+n),l.type="lowpass",l.frequency.value=Math.max(350,15e3*f**1.3),h.pan.value=Math.max(-.85,Math.min(.85,e)),c.gain.value=s*f,u.gain.value=Math.min(.9,.25+t/900),c.connect(l).connect(h).connect(this.fx),h.connect(u).connect(this.wet),{out:c,t:o}}hit(t,e,n){const s=Math.min(1.6,n/8),a=this.place(t,e,1.3,.55+.4*s);a&&(this.thump(a.t,120/(.7+s*.5),32,.35+.25*s,.42,a.out),this.gust(a.t,6e3,500,.3+.3*s,.8,a.out),this.play("crack",a.t,1.2,.9,a.out),this.play("glass",a.t+.02,1,.95,a.out),this.play("rubble",a.t+.05,1.5,1/(.8+s*.3),a.out))}land(t,e,n){const s=Math.min(2,n/14),a=this.place(t,e,.9,.3+.4*s);a&&(this.thump(a.t,85/(.8+s*.4),30,.3+.3*s,.4,a.out),this.play(Math.random()<.6?"rubble":"gravel",a.t,1.3,.95/(.8+.4*s),a.out))}fall(t,e){const n=this.place(t,e,5,1.3);if(n){this.tone(n.t,74,1.5,.16,"sawtooth",41,n.out),this.gust(n.t+.5,2600,260,4.4,1,n.out);for(let s=0;s<9;s++){const a=n.t+.3+s*.34*Fr(.4);this.play("rubble",a,1.5,.76,n.out),s%3===0&&this.thump(a,80,30,.7,.45,n.out),s%4===1&&this.play("metal",a,.35,.6,n.out)}}}crash(){const t=this.ctx.currentTime,e=this.place(0,0,2,1.25);e&&(this.thump(t,160,30,.9,.6,e.out),this.gust(t,9e3,160,1.5,.9,e.out),this.play("metal",t,.8,.75,e.out),this.play("glass",t+.03,.7,.9,e.out),this.play("metal",t+.16,.5,1.1,e.out),this.play("rubble",t+.1,.9,.8,e.out))}thunder(t,e){const n=this.place(Math.min(t,6e3)*.25,e,6,1.1);if(!n)return;const s=n.t+t/340*.6,a=Math.max(0,1-t/2500);a>.05&&this.gust(s,7e3,500,.5,.9*a,n.out);for(let r=0;r<7;r++){const o=s+.08+r*.42*Fr(.5);this.gust(o,420-r*30,60,1.5,.75*(1-r*.1),n.out),r%2===0&&this.thump(o,62,26,1.1,.35,n.out)}}pop(t,e){const n=this.place(t,e,.7,.9);n&&(this.tone(n.t,900,.5,.35,"square",90,n.out),this.gust(n.t,7e3,400,.45,.6,n.out),this.thump(n.t,130,40,.4,.8,n.out))}ring(t){const e=this.ctx.currentTime;if(t)for(const[n,s,a]of[[1046.5,.16,0],[2093,.06,0],[1568,.15,.07],[3136,.05,.07]])this.tone(e+a,n,.55,s);else this.tone(e,220,.35,.22,"triangle",140)}finish(t){const e=this.ctx.currentTime,n={gold:5,silver:4,bronze:3}[t]??2;[523.3,659.3,784,1046.5,1318.5].slice(0,n).forEach((s,a)=>{this.tone(e+a*.12,s,.9,.16,"triangle"),this.tone(e+a*.12,s*2,.6,.05)})}begin(){const t=this.ctx.currentTime;this.tone(t,523.3,.25,.14,"triangle"),this.tone(t+.11,784,.45,.14,"triangle")}earned(){const t=this.ctx.currentTime;[784,987.8,1174.7,1568,1975.5].forEach((e,n)=>this.tone(t+n*.06,e,.8,.09))}}class dc{constructor(t,e){this.volume=t,this.loud=e;const n=()=>{if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:"interactive"}),this.sound=new ia(this.ctx),this.sound.volume=this.volume}catch{return}this.session()}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})};for(const s of["pointerup","touchend","click","keydown"])window.addEventListener(s,n,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}sound=null;ctx=null;static hasSwitch=typeof navigator<"u"&&"audioSession"in navigator;session(){if(dc.hasSwitch)try{navigator.audioSession.type=this.loud?"playback":"ambient"}catch{}}set(t,e=this.loud){this.volume=t,this.loud=e,this.sound&&(this.sound.volume=t),this.session()}get state(){return this.ctx?.state??"none"}}const yi={name:60,by:24,message:280},Pu=2,Mm=["race","trace","note"],ab=1<<20,ks=(i,t)=>[...String(i??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function A0(i){const t=new TextEncoder().encode(JSON.stringify([Mm.indexOf(i.kind),ks(i.name,yi.name),ks(i.by,yi.by),ks(i.message,yi.message),i.dye,i.day,ks(i.plane??"stunt",16),i.real?1:0,i.flight?n_(i.limits):0,...i.flight?[]:[i.at.lon,i.at.lat,i.at.alt]])),e=i.flight?uM(i.flight):new Uint8Array(0),n=new Uint8Array(3+t.length+e.length);return n[0]=Pu,n[1]=t.length&255,n[2]=t.length>>8,n.set(t,3),n.set(e,3+t.length),wm(n,{level:9})}function rb(i){const t=b0(i,{out:new Uint8Array(ab)}),e=t[0];if(e!==1&&e!==Pu)throw new Error(`post: version ${e}, this game reads ${Pu}`);const n=t[1]|t[2]<<8,s=JSON.parse(new TextDecoder().decode(t.subarray(3,3+n))),a=Mm[s[0]],r=e===1?6:9;if(!Array.isArray(s)||!a)throw new Error("post: not one");const o=a==="note"?null:fM(t.slice(3+n)),c=(h,u,f)=>{if(typeof h!="number"||!(h>=u&&h<=f))throw new Error("post: a number out of range");return h},l=o?Jn(o,0).at:{lon:c(s[r],-180,180),lat:c(s[r+1],-85,85),alt:c(s[r+2],-1e3,1e5)};return{id:ob(i),kind:a,name:ks(s[1],yi.name),by:ks(s[2],yi.by),message:ks(s[3],yi.message),dye:c(s[4],0,255),day:c(s[5],0,1e6),at:l,flight:o,plane:e===1?"stunt":ks(s[6],16)||"stunt",real:e!==1&&s[7]===1,limits:e===1?null:i_(s[8],o)}}function ob(i){let t=0xcbf29ce484222325n;for(const e of i)t=(t^BigInt(e))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const _m="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function lb(i){let t="";for(let e=0;e<i.length;e+=3){const n=i[e]<<16|(i[e+1]??0)<<8|(i[e+2]??0),s=Math.min(3,i.length-e);for(let a=0;a<=s;a++)t+=_m[n>>18-6*a&63]}return t}function cb(i){const t=new Uint8Array(Math.floor(i.length*3/4));let e=0,n=0,s=0;for(const a of i){const r=_m.indexOf(a);if(r<0)throw new Error("link: a letter that is not ours");e=(e<<6|r)&16777215,n+=6,n>=8&&(n-=8,t[s++]=e>>n&255)}return t}const bm="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",xd=[{name:"usgs",most:16,url:(i,t,e)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${i}/${e}/${t}`},{name:"s2",most:14,url:(i,t,e)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${i}/${e}/${t}.jpg`}],hb=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function ub(i,t,e){const n=2**i,s=vi((t+.5)/n),a=yn((e+.5)/n);return i>=8&&hb.some(([r,o,c,l])=>s>r&&s<c&&a>o&&a<l)}class Sm{constructor(t,e=0){this.renderer=t,this.from=e;const n=new rs(new Uint8Array([92,98,86,255]),1,1);n.colorSpace=Nn,n.needsUpdate=!0,this.grey={key:"grey",tex:n,users:1,z:0,x:0,y:0,at:()=>[0,0,1]}}had=new Map;grey;async get(t,e,n){for(const s of t>=this.from&&ub(t,e,n)?xd:xd.slice(1)){const a=Math.max(0,t-s.most),r=await this.one(s,t-a,e>>a,n>>a);if(r)return r.users++,r}return this.grey}one(t,e,n,s){const a=`${t.name}/${e}/${n}/${s}`;let r=this.had.get(a);return r||this.had.set(a,r=(async()=>{for(let o=0;o<3;o++)try{const c=await fetch(t.url(e,n,s));if(c.status===404||c.status===400)return null;if(!c.ok)throw new Error(String(c.status));const l=await createImageBitmap(await c.blob()),h=new _n(l);return h.flipY=!1,h.colorSpace=Nn,h.wrapS=h.wrapT=Ps,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=gi,h.needsUpdate=!0,{key:a,tex:h,users:0,z:e,x:n,y:s,at:(u,f,d)=>{const g=2**(u-e);return[f/g-n,d/g-s,1/g]}}}catch{await new Promise(c=>setTimeout(c,500*(o+1)))}return null})()),r}release(t){t===this.grey||--t.users>0||(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const Di=Math.PI/180,Ui=(i,t)=>{const e=Math.cos(t*Di);return[e*Math.sin(i*Di),Math.sin(t*Di),e*Math.cos(i*Di)]},ro=i=>({lon:Math.atan2(i[0],i[2])/Di,lat:Math.atan2(i[1],Math.hypot(i[0],i[2]))/Di}),Is=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],la=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},cn=(i,t)=>2*Math.asin(Math.min(1,Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2])/2)),Lu=i=>((i+180)%360+360)%360-180,yd=1200;class fb{lon=0;lat=0;h=2e7;w=1;tall=1;cx=.5;cy=.5;freeW=1;freeH=1;f=1;east=[1,0,0];north=[0,1,0];up=[0,0,1];size(t,e,n){this.w=t,this.tall=e,this.cx=n.x+n.w/2,this.cy=n.y+n.h/2,this.freeW=n.w,this.freeH=n.h,this.f=Math.max(t,e)*1.15}set(t){this.lon=Lu(t.lon),this.lat=Math.max(-86,Math.min(86,t.lat)),this.h=Math.max(yd,Math.min(this.whole*1.15,t.h));const e=this.lon*Di,n=this.lat*Di;this.up=Ui(this.lon,this.lat),this.east=[Math.cos(e),0,-Math.sin(e)],this.north=[-Math.sin(n)*Math.sin(e),Math.cos(n),-Math.sin(n)*Math.cos(e)]}get spot(){return{lon:this.lon,lat:this.lat,h:this.h}}get whole(){const t=.45*Math.min(this.freeW,this.freeH);return Te/(t/Math.hypot(t,this.f))-Te}get scale(){return this.h/this.f}see(t){const e=this.h/Te,n=[t[0]-this.up[0],t[1]-this.up[1],t[2]-this.up[2]],s=e-Is(n,this.up),a=Is(t,this.up)>1/(1+e);return{x:this.cx+this.f*Is(n,this.east)/s,y:this.cy-this.f*Is(n,this.north)/s,front:a}}under(t,e){const n=(t-this.cx)/this.f,s=-(e-this.cy)/this.f,a=this.h/Te,r=1+n*n+s*s,o=1+a,c=o*o-r*a*(2+a);if(c<0)return null;const l=a*(2+a)/(o+Math.sqrt(c)),h=a-l;return la([0,1,2].map(u=>this.up[u]+this.up[u]*h+l*(n*this.east[u]+s*this.north[u])))}drag(t,e){const n=this.scale/Te/Di,s=Math.max(.15,Math.cos(this.lat*Di));this.set({lon:this.lon-(e[0]-t[0])*n/s,lat:this.lat+(e[1]-t[1])*n,h:this.h})}zoom(t,e=this.cx,n=this.cy){const s=this.under(e,n);if(this.set({...this.spot,h:this.h*t}),!!s)for(let a=0;a<2;a++){const r=this.see(s);r.front&&Math.hypot(r.x-e,r.y-n)<this.freeW&&this.drag([r.x,r.y],[e,n])}}fit(t,e=yd*2){const n=t.reduce((c,l)=>[c[0]+l[0],c[1]+l[1],c[2]+l[2]],[0,0,0]);if(!t.length||Math.hypot(...n)<1e-6)return{...this.spot,h:this.whole};let s=la(n);for(let c=0;c<24;c++){const l=t.reduce((h,u)=>cn(s,u)>cn(s,h)?u:h);s=la([s[0]+(l[0]-s[0])/(c+2),s[1]+(l[1]-s[1])/(c+2),s[2]+(l[2]-s[2])/(c+2)])}const a=Math.min(1.2,Math.max(...t.map(c=>cn(s,c)))),r=.36*Math.min(this.freeW,this.freeH);return{...ro(s),h:Math.max(e,Math.min(this.whole,Te*(this.f*Math.sin(a)/r-(1-Math.cos(a)))))}}}function db(i,t,e){const s=Ui(i.lon,i.lat),a=Ui(t.lon,t.lat),r=cn(s,a),o=r*Te,c=i.h,l=t.h,h=m=>{if(r<1e-9)return{lon:t.lon,lat:t.lat};if(r>3.1){const y=Lu(t.lon-i.lon);return{lon:Lu(i.lon+y*m),lat:i.lat+(t.lat-i.lat)*m}}const p=Math.sin(r),w=Math.sin((1-m)*r)/p,x=Math.sin(m*r)/p;return ro(la([s[0]*w+a[0]*x,s[1]*w+a[1]*x,s[2]*w+a[2]*x]))},u=m=>m*m*(3-2*m),f=(m,p)=>({secs:Math.max(.45,Math.min(2.4,m*.42)),at:w=>{if(w>=1)return{...t};const[x,y]=p(u(Math.max(0,w))*m);return{...h(x),h:Math.min(Math.max(e,c,l),y)}}});if(o<Math.min(c,l)*.02){const m=Math.abs(Math.log(l/c))/1.4,p=l<c?-1:1;return f(m,w=>[m?w/m:1,c*Math.exp(p*1.4*w)])}const d=1.4**4*o*o,g=-Math.asinh((l*l-c*c+d)/(2*c*1.4*1.4*o)),v=-Math.asinh((l*l-c*c-d)/(2*l*1.4*1.4*o));return f((v-g)/1.4,m=>[Math.max(0,Math.min(1,c/(1.4*1.4)*(Math.cosh(g)*Math.tanh(1.4*m+g)-Math.sinh(g))/o)),c*Math.cosh(g)/Math.cosh(1.4*m+g)])}function pb(i,t){const e=new Int32Array(i.length),n=new Map,s=Math.max(t,1e-9),a=(r,o,c)=>`${r},${o},${c}`;return i.forEach((r,o)=>{const[c,l,h]=r.map(d=>Math.floor(d/s));let u=-1,f=t;for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(const m of n.get(a(c+d,l+g,h+v))??[]){const p=cn(r,i[m]);p<f&&(f=p,u=m)}if(e[o]=u<0?o:u,u<0){const d=a(c,l,h),g=n.get(d);g?g.push(o):n.set(d,[o])}}),e}function mb(i,t,e){let n=1/0;for(let s=2;s<e.length;s+=2){const a=e[s-2],r=e[s-1],o=e[s]-a,c=e[s+1]-r,l=Math.max(0,Math.min(1,((i-a)*o+(t-r)*c)/(o*o+c*c||1)));n=Math.min(n,Math.hypot(i-a-o*l,t-r-c*l))}return n}const wd=150,gb=10,vb=16,Md=[.065,.122,.23],xb=[1,1,1],yb=Gt+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; in vec2 uv; out vec2 vU; out vec3 vN;
void main() { vU = uv; vN = normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,wb=Gt+`
uniform sampler2D uMap; uniform vec3 uPart, uFlat, uUp; uniform float uA, uHas, uHigh; in vec2 vU; in vec3 vN; out vec4 o;
void main() {
  vec3 c = uFlat; if (uHas > 0.5) { c = texture(uMap, clamp(uPart.xy + vU * uPart.z, 0.002, 0.998)).rgb; c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  c = pow(c, vec3(0.88)); c *= 1.0 - 0.14 * c * c; vec3 n = normalize(vN), v = normalize(uUp * (1.0 + uHigh) - n); float rim = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, vec3(0.42, 0.66, 0.95), (0.06 + 0.6 * pow(rim, 3.0)) * smoothstep(0.02, 0.6, uHigh));
  o = vec4(c, uA);
}`,Mb=Gt+`
uniform vec3 uUp, uEast, uNorth; uniform vec4 uLens; uniform float uHigh; out vec4 o;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main() {
  vec2 a = vec2(gl_FragCoord.x - uLens.x, gl_FragCoord.y - uLens.y) / uLens.z; vec3 d = normalize(a.x * uEast + a.y * uNorth - uUp);
  float off = length(cross(uUp * (1.0 + uHigh), d)); vec3 c = mix(vec3(0.02, 0.035, 0.08), vec3(0.05, 0.1, 0.2), exp(-max(off - 1.0, 0.0) * 2.5));
  c += vec3(0.32, 0.6, 1.0) * 0.75 * exp(-max(off - 1.0, 0.0) * 42.0);
  vec3 g = d * 90.0, n = floor(g); float s = h31(n + 200.0); c += step(0.988, s) * (1.0 - smoothstep(0.0, 0.22, length(fract(g) - 0.5))) * (0.35 + 0.65 * h31(n + 71.0));
  o = vec4(c, 1.0);
}`;class _b{scene=new pu;camera=new Yn;images;pieces=new Map;under=[];sky;asking=0;tick=0;gone=!1;slack=1;busy=!0;constructor(t){this.images=new Sm(t,13),this.camera.matrixAutoUpdate=!1,this.sky=new We({glslVersion:ze,vertexShader:Gt+"in vec3 position; void main() { gl_Position = vec4(position.xy, 0.5, 1.0); }",fragmentShader:Mb,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new B},uEast:{value:new B},uNorth:{value:new B},uLens:{value:new Kt},uHigh:{value:1}}});const e=new Zt(new _r(2,2),this.sky);e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e);for(const[n,s,a]of[[-90,-84.9,xb],[-85.1,90,Md]]){const r=_d(-180,180,c=>n+(s-n)*c,64,48,[0,0,0]),o=new Zt(r,this.material(a));o.renderOrder=-5,o.frustumCulled=!1,this.under.push(o),this.scene.add(o)}}material(t,e,n=0,s=0,a=0){return new We({glslVersion:ze,vertexShader:yb,fragmentShader:wb,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:e?.tex??null},uHas:{value:e?1:0},uPart:{value:new B(...e?.at(n,s,a)??[0,0,1])},uFlat:{value:new B(...t)},uUp:{value:new B},uA:{value:1},uHigh:{value:1}}})}piece(t,e,n){const s=`${t}/${e}/${n}`,a=this.pieces.get(s);if(a)return a;const r=2**t,o=vi(e/r),c=vi((e+1)/r),l=yn(n/r),h=yn((n+1)/r),u=Ui((o+c)/2,(l+h)/2),f={key:s,z:t,x:e,y:n,mid:u,round:t<2?Math.PI:Math.max(...[[o,l],[c,l],[o,h],[c,h]].map(([d,g])=>cn(u,Ui(d,g)))),mesh:null,mat:null,image:null,a:0,seen:0,asked:!1};return this.pieces.set(s,f),f}wanted(t,e){const n=[],s=t.h/Te,a=Math.acos(1/(1+s)),r=[t.up[0]*(1+s),t.up[1]*(1+s),t.up[2]*(1+s)],o=l=>{if(cn(l.mid,t.up)-l.round>a)return!1;if(l.round>.7)return!0;const h=[l.mid[0]-t.up[0],l.mid[1]-t.up[1],l.mid[2]-t.up[2]],u=Is(h,t.east)*t.f,f=Is(h,t.north)*t.f,d=s-Is(h,t.up);return u+t.cx*d>-l.round*Math.hypot(t.f,t.cx)&&(t.w-t.cx)*d-u>-l.round*Math.hypot(t.f,t.w-t.cx)&&t.cy*d-f>-l.round*Math.hypot(t.f,t.cy)&&f+(t.tall-t.cy)*d>-l.round*Math.hypot(t.f,t.tall-t.cy)},c=(l,h,u)=>{const f=this.piece(l,h,u);if(!o(f))return;const d=[r[0]-f.mid[0],r[1]-f.mid[1],r[2]-f.mid[2]],g=Math.hypot(...d),v=l<3?1:Math.max(.3,Math.min(1,Is(f.mid,d)/g+f.round)),m=2*Math.PI*Math.sqrt(1-Math.min(.999,f.mid[1]**2))/2**l/256,p=t.f*e*m*v/Math.max(s,g-f.round);if(l<2||l<vb&&p>1.9*this.slack)for(let w=0;w<4;w++)c(l+1,h*2+(w&1),u*2+(w>>1));else n.push(f)};return c(0,0,0),n}ask(t){t.asked=!0,this.asking++,this.images.get(t.z,t.x,t.y).then(e=>{if(this.asking--,this.busy=!0,this.gone){this.images.release(e);return}const n=2**t.z,s=Math.max(8,64>>t.z),a=t.y/n,r=t.mat=this.material(Md,e,t.z,t.x,t.y);t.image=e,t.mesh=new Zt(_d(vi(t.x/n),vi((t.x+1)/n),o=>yn(a+(1-o)/n),s,s,t.mid),r),t.mesh.renderOrder=t.z,t.mesh.frustumCulled=!1,t.mesh.visible=!1,this.scene.add(t.mesh)})}drop(t){t.mesh&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose(),this.images.release(t.image)),this.pieces.delete(t.key)}update(t,e,n){const s=++this.tick,a=this.wanted(t,e);this.slack=Math.max(1,Math.min(4,this.slack*(a.length>90?1.1:a.length<60?.97:1)));const r=new Set(a),o=new Set,c=(m,p)=>{for(let w=m.z-1,x=m.x>>1,y=m.y>>1;w>=0;w--,x>>=1,y>>=1){const b=this.pieces.get(`${w}/${x}/${y}`);if(b&&p(b))return}};this.busy=!1;const l=a.filter(m=>!m.asked).sort((m,p)=>m.z-p.z||cn(m.mid,t.up)-cn(p.mid,t.up));for(const m of l){if(this.asking>=gb)break;this.ask(m)}this.asking&&(this.busy=!0);for(const m of a)m.seen=s,(!m.mesh||m.a<1)&&c(m,p=>p.mesh?(o.add(p),p.seen=s,p.a>=1):!1);for(const m of this.pieces.values()){if(!m.mesh){!m.asked&&s-m.seen>2&&this.pieces.delete(m.key);continue}let p=r.has(m)||o.has(m)?1:0,w=p===1;if(!w){let x=null;c(m,b=>r.has(b)?(x=b,!0):!1);const y=x;y&&(p=y.mesh&&y.a>=1?0:1,w=m.a>0)}w&&m.a!==p&&(m.a=p>m.a?Math.min(1,m.a+n*4):Math.max(0,m.a-n*4),this.busy=!0),m.mesh.visible!==w&&(m.mesh.visible=w),w&&(m.seen=s,m.mat.uniforms.uA.value=m.a,this.put(m.mesh,m.mid,t))}const h=[...this.pieces.values()].filter(m=>m.mesh);if(h.length>wd){h.sort((m,p)=>m.seen-p.seen);for(const m of h.slice(0,h.length-wd))m.seen<s&&this.drop(m)}for(const m of this.under)this.put(m,[0,0,0],t);const u=this.sky.uniforms;u.uUp.value.set(...t.up),u.uEast.value.set(...t.east),u.uNorth.value.set(...t.north),u.uHigh.value=t.h/Te,u.uLens.value.set(t.cx*e,(t.tall-t.cy)*e,t.f*e,0);const f=this.camera,d=Math.max(50,t.h*.05),g=t.h+2.2*Te,v=d/t.f;return f.projectionMatrix.makePerspective(-t.cx*v,(t.w-t.cx)*v,t.cy*v,-(t.tall-t.cy)*v,d,g),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.matrix.makeBasis(ch(t.east),ch(t.north),ch(t.up)),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),this.busy}put(t,e,n){const s=n.h/Te;t.position.set((e[0]-n.up[0]-n.up[0]*s)*Te,(e[1]-n.up[1]-n.up[1]*s)*Te,(e[2]-n.up[2]-n.up[2]*s)*Te);const a=t.material.uniforms;a.uUp.value.set(...n.up),a.uHigh.value=s}get count(){let t=0;for(const e of this.pieces.values())e.mesh&&t++;return t}dispose(){this.gone=!0;for(const t of[...this.pieces.values()])this.drop(t);for(const t of this.under)t.geometry.dispose(),t.material.dispose();this.sky.dispose()}}const ch=i=>new B(...i);function _d(i,t,e,n,s,a){const r=(n+1)*(s+1),o=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*2),h=[];for(let f=0,d=0;f<=s;f++)for(let g=0;g<=n;g++,d++){const v=la(Ui(i+(t-i)*g/n,e(f/s)));for(let m=0;m<3;m++)o[d*3+m]=(v[m]-a[m])*Te,c[d*3+m]=v[m];l[d*2]=g/n,l[d*2+1]=1-f/s,f<s&&g<n&&h.push(d,d+1,d+n+2,d,d+n+2,d+n+1)}const u=new ge;return u.setAttribute("position",new ee(o,3)),u.setAttribute("normal",new ee(c,3)),u.setAttribute("uv",new ee(l,2)),u.setIndex(h),u}const al={all:{name:"All",keep:()=>!0},new:{name:"Not flown",keep:(i,t)=>i.course?!t:!i.found},mine:{name:"Yours",keep:i=>i.mine},notes:{name:"Notes",keep:i=>!i.course}},hh=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),_s="#0d1b33",Or="#fffaf0",zr="#ffc42e",bb=8,Sb=40,Eb='600 13px "Avenir Next","Futura","Century Gothic","Trebuchet MS",system-ui,sans-serif',bd=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},rl=i=>i.post.name||(i.found||i.mine?i.post.message:"")||"A note, not found yet";class Tb{constructor(t,e,n,s,a={}){this.root=t,this.renderer=e,this.picture=n,this.do_=s,t.innerHTML=`<canvas id="atlas"></canvas><header><h2>Trails</h2><div id="sift" role="group" aria-label="Show"></div><button id="shut" aria-label="Close the map">✕</button></header>
      <div id="zoom"><button data-z="in" aria-label="Nearer">+</button><button data-z="out" aria-label="Further">−</button><button data-z="all" aria-label="The whole Earth"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>${s.you()?'<button data-z="you" aria-label="Where you are"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l7 19-7-4-7 4z"/></svg></button>':""}</div><aside id="seen"></aside>`,t.hidden=!1,this.sky=t.querySelector("#atlas"),this.ctx=this.sky.getContext("2d"),this.list=t.querySelector("#seen"),this.ball=new _b(e);const r=(h,u,f,d)=>{h.addEventListener(u,f,d),this.off.push(()=>h.removeEventListener(u,f,d))};r(window,"resize",()=>this.size()),r(document,"visibilitychange",()=>this.touch()),r(t.querySelector("#shut"),"click",()=>this.do_.back());for(const h of t.querySelectorAll("[data-z]"))h.onclick=()=>this.press(h.dataset.z);const o=this.sky;r(o,"pointerdown",h=>{try{o.setPointerCapture(h.pointerId)}catch{}this.held.size||(this.went=0),this.held.set(h.pointerId,[h.clientX,h.clientY]),this.trip=null,this.slide=[0,0]}),r(o,"pointermove",h=>this.move(h)),r(o,"pointerup",h=>this.lift(h,!0)),r(o,"pointercancel",h=>this.lift(h,!1)),r(o,"lostpointercapture",h=>this.lift(h,!1)),r(o,"wheel",h=>{h.preventDefault(),this.trip=null,this.orb.zoom(Math.exp(Math.max(-.5,Math.min(.5,h.deltaY*(h.deltaMode?30:1)*(h.ctrlKey?.01:.0016)))),h.clientX,h.clientY),this.touch()},{passive:!1}),this.reload(),this.size();const c=s.you()?.at??null,l=this.marks.find(h=>h.id===a.to);this.orb.set(a.from??{lon:c?.lon??-30,lat:(c?.lat??40)*.75,h:this.orb.whole}),l?(this.chosen=l.id,this.go(this.orb.fit(l.line?Td(l):[l.own],4e3))):a.from&&this.go({lon:a.from.lon,lat:a.from.lat*.75,h:this.orb.whole})}orb=new fb;ball;ctx;sky;list;marks=[];filter="all";chosen=null;pin=null;level=-99;trip=null;slide=[0,0];dirty=!0;still=0;listed="";closed=!1;held=new Map;went=0;tapped=null;off=[];ratio=2;touch(){this.dirty=!0,this.still=0}reload(){const t=new Map(this.marks.map(e=>[e.id,e]));this.marks=[...this.do_.all()].sort((e,n)=>Number(n.mine)-Number(e.mine)||(e.post.id<n.post.id?-1:1)).map((e,n)=>{const s=e.post.id,a=t.get(s);if(a)return a.t=e,a.lead=n,a;const r=Ui(e.post.at.lon,e.post.at.lat),o=e.post.flight;let c=null,l=r,h=0;if(o){const u=Math.min(o.n,700);c=new Float64Array(u*3);for(let d=0;d<u;d++){const g=Math.round(d*(o.n-1)/Math.max(1,u-1));c.set(Ui(o.lon[g],o.lat[g]),d*3)}const f=[0,0,0];for(let d=0;d<c.length;d++)f[d%3]+=c[d];l=la(f);for(let d=0;d<u;d++)h=Math.max(h,cn(l,[c[d*3],c[d*3+1],c[d*3+2]]))}return{id:s,t:e,own:r,now:r,lead:n,line:c,mid:l,wide:h,long:o?lM(o):0,on:0,dot:0,name:0,n:1,px:c&&new Float64Array(c.length/3*2),at:{x:0,y:0,front:!1}}}),this.chosen&&!this.marks.some(e=>e.id===this.chosen)&&(this.chosen=null),this.level=-99,this.listed="",this.sift(),this.touch()}kept(t){return al[this.filter].keep(t.t,this.do_.best(t.id))}sift(){const t=this.root.querySelector("#sift");t.innerHTML=Object.keys(al).map(e=>{const n=this.marks.filter(s=>al[e].keep(s.t,this.do_.best(s.id))).length;return`<button data-f="${e}" aria-pressed="${e===this.filter}">${al[e].name} <i>${n}</i></button>`}).join("");for(const e of t.querySelectorAll("button"))e.onclick=()=>{this.filter=e.dataset.f,this.chosen=this.pin=null,this.level=-99,this.listed="",this.sift(),this.touch(),t.querySelector(`[data-f="${this.filter}"]`)?.focus({preventScroll:!0})}}size(){const t=innerWidth,e=innerHeight,n=t>=700,s=this.list.getBoundingClientRect(),a=this.root.querySelector("header").getBoundingClientRect().bottom;this.shut=[...this.root.querySelectorAll("#zoom button, header, #seen")].map(c=>{const l=c.getBoundingClientRect();return[l.left-4,l.top,l.right,l.bottom]}),this.ratio=this.renderer.getPixelRatio();const r=Math.min(devicePixelRatio,3);this.sky.width=Math.round(t*r),this.sky.height=Math.round(e*r);const o=this.orb.h/this.orb.whole;this.orb.size(t,e,n?{x:s.right,y:0,w:t-s.right,h:e}:{x:0,y:a,w:t,h:Math.max(120,s.top-a)}),this.orb.set({...this.orb.spot,h:Number.isFinite(o)&&o>.6?o*this.orb.whole:this.orb.h}),this.touch()}go(t,e=null){this.slide=[0,0],this.trip={v:db(this.orb.spot,t,this.orb.whole),t:0,then:e},this.touch()}press(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot;if(t==="in"||t==="out")this.go({...n,h:Math.max(1200,Math.min(e.whole,n.h*(t==="in"?.4:2.5)))});else if(t==="all")this.chosen=this.pin=null,this.listed="",this.go({lon:n.lon,lat:n.lat*.6,h:e.whole});else{const s=this.do_.you();s&&this.go({lon:s.at.lon,lat:s.at.lat,h:12e3})}}key(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot,s=Math.min(e.freeW,e.freeH)*.3*n.h/e.f/Te/(Math.PI/180),a=Math.max(.15,Math.cos(n.lat*Math.PI/180));if(t==="Escape"||t==="KeyO")this.do_.back();else if(t==="Equal"||t==="NumpadAdd")this.press("in");else if(t==="Minus"||t==="NumpadSubtract")this.press("out");else if(t==="Digit0"||t==="Home")this.press("all");else if(/^Arrow/.test(t))this.go({lon:n.lon+(t==="ArrowRight"?s:t==="ArrowLeft"?-s:0)/a,lat:Math.max(-85,Math.min(85,n.lat+(t==="ArrowUp"?s:t==="ArrowDown"?-s:0))),h:n.h});else return!1;return!0}move(t){const e=this.held.get(t.pointerId);if(!e)return;const n=[t.clientX,t.clientY],s=[n[0]-e[0],n[1]-e[1]];if(this.held.size===1){if(this.went+=Math.hypot(...s),this.went>6){this.orb.drag(e,n);const a=Math.max(.004,(t.timeStamp-(this.moved_??0))/1e3);this.slide=[this.slide[0]*.5+s[0]/a*.5,this.slide[1]*.5+s[1]/a*.5]}}else{const a=[...this.held].find(([c])=>c!==t.pointerId)[1],r=Math.hypot(e[0]-a[0],e[1]-a[1]),o=Math.hypot(n[0]-a[0],n[1]-a[1]);this.went=99,this.orb.drag([(e[0]+a[0])/2,(e[1]+a[1])/2],[(n[0]+a[0])/2,(n[1]+a[1])/2]),this.orb.zoom(Math.max(20,r)/Math.max(20,o),(n[0]+a[0])/2,(n[1]+a[1])/2),this.slide=[0,0]}this.moved_=t.timeStamp,this.held.set(t.pointerId,n),this.touch()}moved_=null;lift(t,e){if(!this.held.delete(t.pointerId)||((t.timeStamp-(this.moved_??0)>60||this.held.size)&&(this.slide=[0,0]),!e||this.held.size||this.went>6))return;const n=t.clientX,s=t.clientY,a=this.tapped;if(this.tapped={t:t.timeStamp,x:n,y:s},a&&t.timeStamp-a.t<320&&Math.hypot(n-a.x,s-a.y)<30){this.tapped=null,this.pin=null,this.listed="";const r=this.orb.under(n,s);r&&this.go({...ro(r),h:Math.max(1200,this.orb.h*.35)});return}this.tap(n,s)}tap(t,e){let n=null,s=26;this.pin=null;for(const a of this.marks)if(a.on>.5&&a.dot>.5&&a.at.front){const r=Math.hypot(a.at.x-t,a.at.y-e);r<s&&(s=r,n=a)}if(!n){s=16;for(const a of this.marks)if(a.px&&a.on>.5&&this.big(a)>.5){const r=mb(t,e,a.px);r<s&&(s=r,n=a)}}if(n){const a=this.marks.filter(r=>this.marks[r.lead]===n&&this.kept(r));a.length>1&&this.apart_(a)?(this.chosen=null,this.listed="",this.go(this.orb.fit(a.map(r=>r.own)))):this.pick(n.id);return}this.chosen=null,this.pin=this.orb.under(t,e),this.level=-99,this.listed="",this.still=9,this.dirty=!0}apart_(t){return Math.max(...t.map(e=>cn(t[0].own,e.own)))*Te>60}pick(t,e=!0){const n=this.marks.find(s=>s.id===t);n&&(this.chosen=t,this.pin=null,this.level=-99,this.listed="",e&&this.go(this.orb.fit(n.line?Td(n):[n.own],4e3)),this.still=9,this.touch(),this.still=9)}write(){const t=this.orb,e=innerWidth>=700,n=this.marks.filter(m=>this.kept(m)),s=this.do_.you(),a=n.filter(m=>{const p=t.see(m.own);return p.front&&Math.abs(p.x-t.cx)<t.freeW/2&&Math.abs(p.y-t.cy)<t.freeH/2}),r=m=>m.id===this.chosen?-1:cn(m.own,t.up);a.sort((m,p)=>r(m)-r(p));const o=this.marks.find(m=>m.id===this.chosen);o&&!a.includes(o)&&a.unshift(o);const c=a.slice(0,40),l=`${this.filter}|${this.chosen}|${this.pin?this.pin.join():""}|${c.map(m=>m.id).join()}|${a.length}|${e}|${a.length?"":n.length}`;if(l===this.listed)return;this.listed=l;const h=m=>{const{post:p,course:w}=m.t,x=this.do_.best(m.id),y=m.id===this.chosen,b=Hs(p.plane).name,S=w&&x?w.medal(x):null,E=w?`${bl(m.long)} · ${this.do_.clock(w.par)} · ${p.kind}`:`A note, ${an(p.at.alt,10)} up`,R=p.limits?[p.limits.rings.length?`${p.limits.rings.length} rings`:"",p.limits.ceiling!==null?"a ceiling":"",p.limits.deck!==null?"a hard deck":""].filter(Boolean).join(", "):"";return`<li${y?' class="open"':""}><button class="row_" data-pick="${m.id}" aria-expanded="${y}"><i style="background:${w?uc(wn[p.dye]?p.dye:0):`radial-gradient(circle at 50%,${_s} 1.7px,#0000 2.2px) 0 0/7px 26px repeat-x,${zr}`}"></i><span><b>${hh(rl(m.t))}</b><small>${hh(p.by||"someone")} · ${E}${x?` · <em class="${S}">your best ${this.do_.clock(x.seconds)}${S&&S!=="done"?`, ${S}`:""}</em>`:""}</small></span></button>${y?`<p>${[w?`Flown in the ${b}${p.real?", for real":""}`:"",R,s?`${bl(cn(m.own,Ui(s.at.lon,s.at.lat))*Te)} from you`:""].filter(Boolean).join(" · ")}</p><div class="acts"><button class="main" data-fly="${m.id}">${w?"Fly it":"Go there"}</button>${w?`<button data-watch="${m.id}">Watch</button>`:""}<button data-share="${m.id}">Share</button>${m.t.mine?`<button data-drop="${m.id}">Delete</button>`:""}</div>`:""}</li>`},u=m=>{const p=m.filter(x=>!x.t.course).length,w=m.length-p;return[w?`${w} ribbon${w===1?"":"s"}`:"",p?`${p} note${p===1?"":"s"}`:""].filter(Boolean).join(" and ")},f=a.length?null:n.reduce((m,p)=>!m||cn(p.own,t.up)<cn(m.own,t.up)?p:m,null),d=this.pin?ro(this.pin):null;this.list.innerHTML=`${d?`<div class="spot"><p><b>${Math.abs(d.lat).toFixed(2)}° ${d.lat<0?"S":"N"}, ${Math.abs(d.lon).toFixed(2)}° ${d.lon<0?"W":"E"}</b></p><button class="main" id="there">Fly from here</button></div>`:""}<h3>${a.length?`${u(a)} in view`:n.length?"Nothing in view":"Nothing to show"}</h3>${f?`<p>The nearest is <button class="to" data-pick="${f.id}">${hh(rl(f.t))}</button>, ${bl(cn(f.own,t.up)*Te)} away.</p>`:""}${n.length?"":`<p>${this.filter==="mine"?"You have kept none yet. Fly something, then press CON.":this.filter==="notes"?"No notes yet. Press YELL in the air to leave one.":"You have flown everything there is."}</p>`}<ul>${c.map(h).join("")}</ul>${a.length>40?`<p>And ${a.length-40} more. Go nearer to see them.</p>`:""}<p class="fine">The game’s own, yours, and those sent to you by link. Nobody else’s show up here yet.</p>`,(this.chosen||d)&&(this.list.scrollTop=0);const g=(m,p)=>this.list.querySelectorAll(`[data-${m}]`).forEach(w=>{w.onclick=()=>p(w.dataset[m],w)});g("pick",m=>{m===this.chosen?(this.chosen=null,this.level=-99,this.listed="",this.write(),this.touch()):this.pick(m),this.write(),this.list.querySelector(`[data-pick="${m}"]`)?.focus({preventScroll:!0})}),g("fly",m=>this.dive(m,()=>this.do_.fly(m))),g("watch",m=>this.dive(m,()=>this.do_.watch(m))),g("share",m=>this.do_.share(m)),g("drop",(m,p)=>{p.dataset.sure?(this.do_.drop(m),this.reload(),this.write()):(p.dataset.sure="1",p.textContent="Delete for good")});const v=this.list.querySelector("#there");v&&d&&(v.onclick=()=>this.go({...d,h:Math.min(this.orb.h,9e3)},()=>this.do_.from(d)))}dive(t,e){const n=this.marks.find(a=>a.id===t);if(!n)return;const s=ro(n.own);this.go({...s,h:Math.min(this.orb.h,5e3)},e)}big(t){return t.line?bd(12,40,t.wide*Te*2/this.orb.scale):0}frame(t,e=!1){if(this.closed)return;const n=this.orb;if(this.trip){const o=this.trip;if(o.t+=t/o.v.secs,n.set(o.v.at(Math.min(1,o.t))),this.dirty=!0,this.still=0,o.t>=1&&(this.trip=null,this.still=9,o.then?.(),this.closed))return}else if(!this.held.size&&Math.hypot(...this.slide)>6){n.drag([0,0],[this.slide[0]*t,this.slide[1]*t]);const o=Math.exp(-t*4.5);this.slide=[this.slide[0]*o,this.slide[1]*o],this.touch()}if(this.still+=t,this.still>.18&&!this.held.size&&this.write(),!this.dirty&&!this.ball.busy)return;this.dirty=!1;const s=Math.round(Math.log2(n.h)*2);if(s!==this.level){this.level=s;const o=this.marks.map((l,h)=>h).filter(l=>this.kept(this.marks[l])&&this.marks[l].id!==this.chosen),c=pb(o.map(l=>this.marks[l].own),Math.min(.5,Sb*2**(s/2)/n.f/Te));this.marks.forEach((l,h)=>{l.lead=h,l.n=1}),c.forEach((l,h)=>{this.marks[o[h]].lead=o[l],h!==l&&this.marks[o[l]].n++})}const a=1-Math.exp(-t*9),r=(o,c)=>{const l=o+(c-o)*a;return Math.abs(c-l)<.004?c:(this.dirty=!0,l)};this.marks.forEach((o,c)=>{const l=this.marks[o.lead],h=cn(o.now,l.own)*Te/n.scale;o.on=r(o.on,this.kept(o)?1:0),h>.3?(o.now=la([o.now[0]+(l.own[0]-o.now[0])*a,o.now[1]+(l.own[1]-o.now[1])*a,o.now[2]+(l.own[2]-o.now[2])*a]),this.dirty=!0):o.now=l.own,o.dot=r(o.dot,o.lead===c||h>3?1:0),o.at=n.see(o.now)}),this.ball.update(n,this.ratio,t),!e&&(this.picture.plain(this.ball.scene,this.ball.camera),this.draw(r))}draw(t){const e=this.ctx,n=this.orb,s=this.sky.width/n.w;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,n.w,n.tall),e.lineJoin=e.lineCap="round";for(const l of[...this.marks].sort((h,u)=>+(h.id===this.chosen)-+(u.id===this.chosen)))this.line(e,l);const a=this.do_.you();if(a){const l=n.see(Ui(a.at.lon,a.at.lat));l.front&&(e.save(),e.translate(l.x,l.y),e.rotate(a.deg*Math.PI/180),e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fillStyle=zr,e.strokeStyle=_s,e.lineWidth=2,e.stroke(),e.fill(),e.restore())}if(this.pin){const l=n.see(this.pin);e.strokeStyle=_s,e.lineWidth=6,e.beginPath(),e.arc(l.x,l.y,9,0,7),e.stroke(),e.strokeStyle=zr,e.lineWidth=3,e.stroke()}const r=this.marks.filter((l,h)=>l.at.front&&l.lead===h&&l.on>.5).map(l=>[l.at.x-11,l.at.y-9,l.at.x+11,l.at.y+9]).concat(this.shut),o=l=>!r.some(h=>h[0]<l[2]&&l[0]<h[2]&&h[1]<l[3]&&l[1]<h[3]);e.font=Eb,e.textBaseline="middle";const c=this.marks.map((l,h)=>({m:l,i:h})).sort((l,h)=>+(h.m.id===this.chosen)-+(l.m.id===this.chosen)||h.m.n-l.m.n);for(const{m:l,i:h}of c){if(l.on<.01||!l.at.front){l.name&&(l.name=0);continue}const{x:u,y:f}=l.at,d=l.n>1?14:bb,g=rl(l.t),v=l.n>1?`${Sd(g)} and ${l.n-1} more`:Sd(g);let m=null;if(l.lead===h&&this.kept(l)){const w=e.measureText(v).width,x=[d+6,0],y=[-d-6-w,0],b=[-w/2,-d-13],S=[-w/2,d+13];let E=[x,y,S,b];if(this.big(l)>.3){const R=n.see(l.mid);E=R.x>u?[y,R.y>f?b:S]:[x,R.y>f?b:S]}for(const[R,_]of E){const M=u+R,T=f+_,P=[M-3,T-9,M+w+3,T+9];if(M>6&&M+w<n.w-6&&o(P)){m=[R,_],r.push(P);break}}}l.name=t(l.name,m===null?0:1),m!==null&&this.sat.set(l.id,[...m,v]);const p=this.sat.get(l.id);l.name>.01&&p&&(e.globalAlpha=l.name*l.on,e.lineWidth=4,e.strokeStyle="rgba(13,27,51,.85)",e.strokeText(p[2],u+p[0],f+p[1]),e.fillStyle=Or,e.fillText(p[2],u+p[0],f+p[1])),e.globalAlpha=l.on*l.dot,this.spot(e,l,u,f,d),e.globalAlpha=1}}shut=[];sat=new Map;spot(t,e,n,s,a){const r=e.id===this.chosen;if(t.beginPath(),t.arc(n,s,a+2,0,7),t.fillStyle=_s,t.fill(),e.n>1){t.beginPath(),t.arc(n,s,a,0,7),t.fillStyle=Or,t.fill(),t.fillStyle=_s,t.textAlign="center",t.fillText(String(e.n),n,s+.5),t.textAlign="left";return}if(e.t.course){const o=wn[e.t.post.dye]??wn[0];t.save(),t.beginPath(),t.arc(n,s,a,0,7),t.clip(),o.bands.forEach((c,l)=>{t.fillStyle=Ed(o.does===4?l%2?1118481:16777215:c),t.fillRect(n-a+l*2*a/7,s-a,2*a/7+.5,2*a)}),t.restore()}else{t.beginPath(),t.arc(n,s,a,0,7),t.fillStyle=zr,t.fill(),t.fillStyle=_s;for(const o of[-3.5,0,3.5])t.beginPath(),t.arc(n+o,s,1.2,0,7),t.fill()}t.beginPath(),t.arc(n,s,a,0,7),t.lineWidth=r?3:1.6,t.strokeStyle=r?zr:Or,t.stroke()}line(t,e){const n=this.orb,s=this.big(e)*e.on,a=e.line,r=e.px;if(!a||!r||s<.01)return;const o=n.see(e.mid),c=e.wide*Te/n.scale+30;if(!o.front||o.x+c<0||o.x-c>n.w||o.y+c<0||o.y-c>n.tall){r.fill(1e6);return}const l=e.t.post.flight,h=[],u=a.length/3,f=[];for(let R=0;R<a.length;R+=3){const _=n.see([a[R],a[R+1],a[R+2]]);r[R/3*2]=_.x,r[R/3*2+1]=_.y;const M=f.length;(!M||R===a.length-3||Math.hypot(_.x-f[M-2],_.y-f[M-1])>2.5)&&(f.push(_.x,_.y),h.push(l.ink?sM(l,Math.round(R/3*(l.n-1)/Math.max(1,u-1)),e.t.post.dye):e.t.post.dye))}if(f.length<4)return;const d=f.length/2,g=e.id===this.chosen,v=3+4*bd(40,260,c*2)+(g?1.5:0),m=[];for(let R=0;R<d;R++){const _=Math.max(0,R-1),M=Math.min(d-1,R+1),T=f[M*2]-f[_*2],P=f[M*2+1]-f[_*2+1],k=Math.hypot(T,P)||1;m.push(-P/k,T/k)}const p=[];for(let R=0;R+1<d;R++){const _=h[R],M=p.at(-1);M&&M[2]===_?M[1]=R+1:p.push([R,R+1,_])}const w=(R,[_,M])=>{t.beginPath();for(let T=_;T<=M;T++){const P=f[T*2]+m[T*2]*R,k=f[T*2+1]+m[T*2+1]*R;T>_?t.lineTo(P,k):t.moveTo(P,k)}t.stroke()};t.globalAlpha=s,t.lineCap="butt";for(const R of p)if(R[2]!==Ls){t.strokeStyle=g?Or:_s,t.lineWidth=v+(g?4:3),w(0,R);const _=wn[R[2]]??wn[0];_.does===4?(t.strokeStyle="#fff",t.lineWidth=v,w(0,R),t.strokeStyle="#111",t.setLineDash([v,v]),w(0,R),t.setLineDash([])):_.bands.forEach((M,T)=>{t.strokeStyle=Ed(M),t.lineWidth=v/7+.5,w((T-3)*v/7,R)})}const x=f[d*2-2],y=f[d*2-1],b=m[d*2-1],S=-m[d*2-2],E=v+3;t.beginPath(),t.moveTo(x+b*E*1.5,y+S*E*1.5),t.lineTo(x-S*E,y+b*E),t.lineTo(x+S*E,y-b*E),t.closePath(),t.lineWidth=2,t.strokeStyle=_s,t.stroke(),t.fillStyle=Or,t.fill(),t.globalAlpha=1,t.lineCap="round"}get state(){return{...this.orb.spot,whole:this.orb.whole,pieces:this.ball.count,busy:this.ball.busy||this.dirty||!!this.trip,chosen:this.chosen,dots:this.marks.filter((t,e)=>t.lead===e&&t.on>.5).map(t=>({id:t.id,name:rl(t.t),n:t.n,...t.at,named:t.name,big:this.big(t)}))}}dispose(){this.closed=!0;for(const t of this.off)t();this.ball.dispose(),this.sky.width=this.sky.height=0,this.root.innerHTML="",this.root.hidden=!0}}const Sd=i=>{const t=[...i];return t.length>26?`${t.slice(0,25).join("")}…`:i},Ed=i=>`#${i.toString(16).padStart(6,"0")}`,Td=i=>{const t=[];for(let e=0;e<i.line.length;e+=15)t.push([i.line[e],i.line[e+1],i.line[e+2]]);return t},Si=Math.PI/180,gn="#fffaf0",ii="#ffc42e",Ad="#fffaf08c";function Ab(i,t){const e=i.aero,n=Math.sqrt(2*e.mass*9.81/(1.225*e.area*(e.cl0+e.cla*e.stall*.93))),s=Math.max(zl(i,300),zl(i,i.high))*1.08;return t?{stall:n,normal:Math.min(i.start*1.25,s*.86),end:s}:{stall:i.arcade.stall,normal:i.arcade.full,end:i.arcade.boost*1.08}}const Rb=i=>{const t=10**Math.floor(Math.log10(i/5)),e=i/5/t;return(e>5?10:e>2?5:e>1?2:1)*t},Rd=i=>Math.atan(i/12)*2/Math.PI;class Cb{constructor(t){this.canvas=t,this.g=t.getContext("2d")}now={speed:0,bank:0,pitch:0,alt:0,turn:0,ball:0,course:0,climb:0,mach:0};g;was=null;r=0;px=0;speeds={stall:0,normal:1,end:1};suit(t,e){this.speeds=Ab(t,e),this.was=null}read(t,e){const n=this.now,s=Oe(t.q),a=Ln(t.q),r=ps(t.q),o=va(t.q);n.speed=Co(t),n.alt=t.at.alt,n.course=o,n.climb=t.v[1],n.mach=t.real?.mach??n.speed/340,n.pitch=Math.asin(Math.max(-1,Math.min(1,s[1])))/Si,n.bank=Math.atan2(-a[1],r[1])/Si;const c=this.was===null||e<=0?n.turn:Math.max(-60,Math.min(60,((o-this.was+540)%360-180)/e)),l=1-Math.exp(-e*6);return this.was=o,n.turn+=(c-n.turn)*l,n.ball+=(Math.max(-1,Math.min(1,(t.real?.slip??0)/.2))-n.ball)*l,n}draw(){const t=this.now,e=this.canvas,n=e.clientWidth,s=Math.min(3,devicePixelRatio||1);if(!n)return;this.px!==n*s&&(this.px=n*s,e.width=Math.round(n*s),e.height=Math.round(e.clientHeight*s));const a=this.g,r=n/3,o=this.r=r/2-2;a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,n,e.clientHeight),a.textAlign="center",a.textBaseline="middle";const c=(l,h)=>{a.save(),a.translate(r*(l%3+.5),r*(Math.floor(l/3)+.5)),a.beginPath(),a.arc(0,0,o,0,7),a.fillStyle="#0d1b33cc",a.fill(),h(),a.beginPath(),a.arc(0,0,o,0,7),a.lineWidth=1.4,a.strokeStyle="#fffaf07a",a.stroke(),a.restore()};c(0,()=>this.speed(t)),c(1,()=>this.horizon(t)),c(2,()=>this.height(t)),c(3,()=>this.turning(t)),c(4,()=>this.heading(t)),c(5,()=>this.climb(t))}line(t,e,n,s,a,r){const o=this.g;o.beginPath(),o.moveTo(t,e),o.lineTo(n,s),o.lineWidth=a,o.lineCap="round",o.strokeStyle=r,o.stroke()}ray(t,e,n,s,a){const r=Math.sin(t*Si)*this.r,o=-Math.cos(t*Si)*this.r;this.line(r*e,o*e,r*n,o*n,s,a)}figure(t,e,n,s=""){const a=this.g,r=Math.max(9.5,this.r*.4);a.font=`700 ${r}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;const o=a.measureText(t).width+3;a.fillStyle="#0d1b33d9",a.fillRect(e-o/2,n-r*.52,o,r),a.fillStyle=gn,a.fillText(t,e,n),s&&(a.fillStyle=Ad,a.font=`600 ${Math.max(6.5,r*.62)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`,a.fillText(s,e,n+r*.86))}hub(){const t=this.g;t.beginPath(),t.arc(0,0,2,0,7),t.fillStyle=gn,t.fill()}speed(t){const{stall:e,normal:n,end:s}=this.speeds,a=this.g,r=l=>-140+280*Math.min(1,l/s),o=(l,h,u)=>{a.beginPath(),a.arc(0,0,this.r*.9,(r(l)-90)*Si,(r(h)-90)*Si),a.lineWidth=this.r*.11,a.lineCap="butt",a.strokeStyle=u,a.stroke()};o(0,e,"#e5352b"),o(e,n,"#34c759"),o(n,s,ii);const c=Rb(s*Jr);for(let l=0;l<=s*Jr;l+=c)this.ray(r(l/Jr),.68,.82,1.2,gn);this.ray(r(t.speed),-.12,.76,1.8,gn),this.hub(),this.figure(String(Math.round(t.speed*Jr)),0,this.r*.42,t.mach<.75?"kt":`M ${t.mach.toFixed(2)}`)}horizon(t){const e=this.g,n=this.r,s=n/26;e.save(),e.beginPath(),e.arc(0,0,n,0,7),e.clip(),e.rotate(-t.bank*Si);const a=Math.max(-n*.86,Math.min(n*.86,t.pitch*s));e.fillStyle="#3f8fdc",e.fillRect(-n*2,-n*3,n*4,n*3+a),e.fillStyle="#8a5a34",e.fillRect(-n*2,a,n*4,n*3),this.line(-n*2,a,n*2,a,1.4,gn);for(let r=Math.round(t.pitch/10)-2,o=0;o<5;o++,r++)if(r){const c=r%2?.18:.34,l=(t.pitch-r*10)*s;Math.abs(l)<n*.75&&Math.abs(r)<10&&this.line(-n*c,l,n*c,l,1,"#fffaf0c0")}this.ray(0,.8,1,1.8,gn),e.restore();for(const r of[-60,-30,0,30,60])this.ray(r,.9,1,1.2,r?gn:ii);this.line(-n*.62,0,-n*.24,0,2.4,ii),this.line(n*.24,0,n*.62,0,2.4,ii),e.beginPath(),e.arc(0,0,1.8,0,7),e.fillStyle=ii,e.fill()}height(t){for(let e=0;e<10;e++)e!==5&&this.ray(e*36,.8,.95,e?1:1.8,gn);this.ray(t.alt*Wa/1e4*360,-.1,.46,3,ii),this.ray(t.alt*Wa/1e3*360,-.14,.78,1.7,gn),this.hub(),this.figure((Math.round(t.alt*Wa/10)*10).toLocaleString("en"),0,this.r*.44,"ft")}turning(t){const e=this.g,n=this.r,s=Math.max(-50,Math.min(50,t.turn/3*20));for(const o of[-1,1])this.ray(90*o,.82,.97,1.4,Ad),this.ray(90*o+20*o,.82,.97,1.8,gn);e.save(),e.translate(0,-n*.1),e.rotate(s*Si),this.line(-n*.66,0,n*.66,0,2.2,ii),this.line(0,0,0,-n*.24,2,ii),e.beginPath(),e.arc(0,0,n*.12,0,7),e.fillStyle=ii,e.fill(),e.restore();const a=n*.52;e.beginPath(),e.lineCap="round",e.moveTo(-n*.42,a-n*.05),e.quadraticCurveTo(0,a+n*.1,n*.42,a-n*.05),e.lineWidth=n*.27,e.strokeStyle="#fffaf045",e.stroke();for(const o of[-1,1])this.line(o*n*.14,a-n*.12,o*n*.14,a+n*.16,1,gn);const r=t.ball*.42;e.beginPath(),e.arc(r*n,a+n*(.03-.4*r*r),n*.105,0,7),e.fillStyle=gn,e.fill()}heading(t){const e=this.g,n=this.r;e.save(),e.rotate(-t.course*Si),e.font=`700 ${Math.max(8,n*.32)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;for(let s=0;s<360;s+=30)s%90?this.ray(s,.78,.94,1,gn):(e.save(),e.rotate(s*Si),e.fillStyle=s?gn:ii,e.fillText("NESW"[s/90],0,-n*.72),e.restore());e.restore(),e.beginPath(),e.moveTo(0,-n*.5),e.lineTo(-n*.12,-n*.3),e.lineTo(n*.12,-n*.3),e.closePath(),e.fillStyle=ii,e.fill(),this.figure(String(Math.round(t.course)%360).padStart(3,"0"),0,n*.06)}climb(t){for(const n of[-100,-30,-10,0,10,30,100])this.ray(-90+Rd(n)*165,.78,.95,n?1.1:2,n?gn:ii);this.ray(-90+Rd(t.climb)*165,-.12,.74,1.8,gn),this.hub();const e=Math.round(t.climb*Wa*60/100)/10;this.figure(`${e>0?"+":e<0?"−":""}${Math.abs(e)<10?Math.abs(e).toFixed(1):Math.round(Math.abs(e))}`,this.r*.4,-this.r*.08,"×1000")}}class Pb{constructor(t,e,n,s,a={win:window,doc:document}){this.pad=t,this.knob=e,this.button=n,this.onOdd=s,this.win=a.win,this.doc=a.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const r of["touchstart","touchend","touchcancel"])this.doc.addEventListener(r,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),n.addEventListener("pointerdown",this.onStompDown),n.addEventListener("pointerup",this.onStompUp),n.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let e=0;e<t.touches.length;e++){const n=t.touches[e].target;if(n===this.pad||this.pad.contains(n))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const e=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(e)&&this.pad.releasePointerCapture(e)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const e=this.pad.getBoundingClientRect();let n=(t.clientX-(e.left+e.width/2))/this.radius,s=(t.clientY-(e.top+e.height/2))/this.radius;const a=Math.hypot(n,s);a>1&&(n/=a,s/=a),this.x=n,this.y=-s,this.knob.style.transform=`translate(${n*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}function Lb(i,t,e){const n=(c,l)=>Math.sign(c)*Math.min(1,Math.abs(c))**l,s=Math.max(Math.abs(i),Math.abs(t)),a=Math.abs(i)>.5?Math.max(0,Math.min(1,(Math.abs(t/i)-.3)/.35)):1,r=Math.min(1,(Math.abs(i)-.5)/.3),o=1-Math.max(0,r)*(1-a);return[n(i*1.12,1.5),n(s?t*Math.hypot(i,t)/s:0,e?1.2:1.5)*o]}class ol{x=0;v=0;hold(t){return this.v=0,this.x=t}free(t,e=0){const n=this.x-e,s=this.v+uh*n,a=Math.exp(-uh*t);return this.v=(this.v-uh*t*s)*a,this.x=e+(n+s*t)*a,Math.abs(this.x-e)<.003&&Math.abs(this.v)<.1&&(this.x=e,this.v=0),this.x}pad(t,e){return t*this.x<0||Math.abs(t)>=Math.abs(this.x)?this.hold(t):this.free(e,t)}}const uh=16;class kb{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};onPad=()=>{};head=[0,0];pressed=[!1,!1];rolls=new ol;pulls=new ol;knob=[new ol,new ol];drawn="";constructor(t){const e=c=>t.querySelector(c);this.stick=new Pb(e("#stick"),document.createElement("i"),document.createElement("button"));const n=e("#stick"),s=e("#knob"),a=(n.clientWidth/2||60)*.6;this.draw=()=>{const c=this.stick.sample(),[l,h]=c.confidence?[c.x,c.y]:[this.knob[0].x,this.knob[1].x],u=l||h?`translate(${(l*a).toFixed(1)}px, ${(-h*a).toFixed(1)}px)`:"";u!==this.drawn&&(s.style.transform=this.drawn=u)},this.slides(e("#rudder"),e("#lever"));const r=c=>/^(INPUT|TEXTAREA|SELECT)$/.test(c.target?.tagName??"");window.addEventListener("keydown",c=>{r(c)||c.metaKey||c.ctrlKey||c.altKey||(/^(Arrow|Space)/.test(c.code)&&c.preventDefault(),c.repeat||this.onKey(c.code),this.keys.add(c.code))}),window.addEventListener("keyup",c=>this.keys.delete(c.code));const o=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});for(const c of t.querySelectorAll("[data-hold]")){const l=c.dataset.hold;c.addEventListener("pointerdown",h=>{h.preventDefault(),this.held.add(l),c.classList.add("on");try{c.setPointerCapture(h.pointerId)}catch{}});for(const h of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(h,()=>{this.held.delete(l),c.classList.remove("on")});c.addEventListener("contextmenu",h=>h.preventDefault())}}slides(t,e){const n=(s,a,r)=>{let o=null;s.addEventListener("pointerdown",l=>{l.preventDefault(),o=l.pointerId,s.classList.add("on");try{s.setPointerCapture(o)}catch{}a(l,s.getBoundingClientRect())}),s.addEventListener("pointermove",l=>{l.pointerId===o&&a(l,s.getBoundingClientRect())});const c=()=>{o!==null&&(o=null,s.classList.remove("on"),r())};for(const l of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(l,h=>{h.pointerId===o&&c()});for(const l of["touchend","touchcancel"])window.addEventListener(l,h=>{[...h.touches].some(u=>s.contains(u.target))||c()});window.addEventListener("blur",c),s.addEventListener("contextmenu",l=>l.preventDefault())};n(t,(s,a)=>{const r=Math.max(-1,Math.min(1,((s.clientX-a.left)/a.width-.5)*2.5));this.foot=Math.sign(r)*Math.abs(r)**1.3},()=>{this.foot=0}),n(e,(s,a)=>{this.lever=Math.max(0,Math.min(1,1-(s.clientY-a.top-16)/(a.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),e.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};draw=()=>{};read(t){const e=(...p)=>p.some(w=>this.keys.has(w)),n=this.stick.sample(),s={...Iw};let a=(e("ArrowRight","KeyD")?1:0)-(e("ArrowLeft","KeyA")?1:0),r=(e("ArrowUp","KeyW")?1:0)-(e("ArrowDown","KeyS")?1:0),o=(e("KeyE")?1:0)-(e("KeyQ")?1:0),c=(e("KeyC","Period")?1:0)-(e("KeyZ","Comma")?1:0),l=e("ShiftLeft","ShiftRight")||this.held.has("boost"),h=e("KeyX")||this.held.has("brake"),u=e("Space","KeyF")||this.held.has("fire");e("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),e("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7),d=!!n.confidence;let g=d||!!r;if(d){this.knob[0].hold(n.x),this.knob[1].hold(n.y);const[p,w]=Lb(n.x,n.y,this.real);this.rolls.hold(p),this.pulls.hold(w)}else this.knob[0].free(t),this.knob[1].free(t);let v=!1;const m=[...navigator.getGamepads?.()??[]].find(p=>p?.connected);if(m){const p=(y=0)=>Math.abs(y)<.12?0:y,w=p(m.axes[0]),x=p(m.axes[1]);(w||x)&&!d&&(this.rolls.pad(w*.92,t),this.pulls.pad(-x,t),g=!!x,v=!0),c||=p(m.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((m.buttons[7]?.value??0)-(m.buttons[6]?.value??0))*t*.7))),o||=(m.buttons[5]?.pressed?1:0)-(m.buttons[4]?.pressed?1:0),l||=(m.buttons[7]?.value??0)>.3,h||=(m.buttons[6]?.value??0)>.3,u||=!!m.buttons[0]?.pressed}if(m){const p=w=>!!m.buttons[w]?.pressed;this.head=[(p(15)?1:0)-(p(14)?1:0),(p(12)?1:0)-(p(13)?1:0)],[[10,"cam"],[11,"ahead"]].forEach(([w,x],y)=>{p(w)&&!this.pressed[y]&&this.onPad(x),this.pressed[y]=p(w)})}if(!d&&!v)for(const[p,w]of[[this.rolls,a*.9],[this.pulls,r]])w?p.hold(p.x+(w-p.x)*f):p.free(t);if(a=this.rolls.x,r=g||!this.real?this.pulls.x:0,s.roll=o||Math.max(-1,Math.min(1,a)),s.pitch=this.pull?-r:r,s.yaw=c,s.throttle=this.throttle,s.boost=l,s.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((e("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(e("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const p=this.foot||c;this.feet+=(p-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),s.yaw=this.feet,s.throttle=this.lever,s.boost=!1,s.brake=e("KeyB")||this.held.has("brake")||!!m?.buttons[1]?.pressed}return s}}const Em="Place search: Nominatim, © OpenStreetMap contributors",Ib=84.5,Db=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function Ub(i){const t=Db.exec(i);if(!t)return null;const e=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),n=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(e)<=90&&Math.abs(n)<=180?{label:`${e.toFixed(4)}, ${n.toFixed(4)}`,lat:e,lon:n,wide:0}:null}let Cd=0;async function Nb(i){const t=Ub(i);if(t)return[t];const e=Date.now(),n=Math.max(e,Cd+1100);Cd=n,n>e&&await new Promise(a=>setTimeout(a,n-e));const s=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`the place search answered ${s.status}`);return(await s.json()).map(a=>{const r=(a.boundingbox??[]).map(Number),o=Number(a.lat),c=r.length===4&&r.every(Number.isFinite)?Math.hypot((r[1]-r[0])*111320,(r[3]-r[2])*111320*Math.cos(o*Math.PI/180)):0;return{label:a.display_name,lat:o,lon:Number(a.lon),wide:c}}).filter(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lon))}function pc(){try{return JSON.parse(qt.get("went","[]")).filter(i=>typeof i.label=="string"&&Number.isFinite(i.lat)&&Number.isFinite(i.lon))}catch{return[]}}function Fb(i){qt.set("went",JSON.stringify([i,...pc().filter(t=>t.label!==i.label)].slice(0,4)))}const Pd=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],xi=Math.PI/180,nr=Math.PI*2,ku=i=>(i%nr+nr)%nr;function Tm(i,t,e){const n=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(i),s=-Math.cos(t)*Math.sin(i),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(i);return{alt:Math.asin(Math.max(-1,Math.min(1,n))),az:ku(Math.atan2(s,a)),hour:ku(i+Math.PI)/nr*24}}function Am(i){const t=i/864e5+24405875e-1-2451545,e=(280.46+.9856474*t)*xi,n=(357.528+.9856003*t)*xi,s=e+(1.915*Math.sin(n)+.02*Math.sin(2*n))*xi,a=(23.439-4e-7*t)*xi;return{ra:Math.atan2(Math.cos(a)*Math.sin(s),Math.cos(s)),dec:Math.asin(Math.sin(a)*Math.sin(s)),d:t}}function Al(i,t,e){const{ra:n,dec:s,d:a}=Am(i);return Tm(ku((280.46062+360.98564737*a+e)*xi-n+Math.PI)-Math.PI,s,t*xi)}function oo(i,t,e){return{...Tm((i-12)/24*nr,e===void 0?0:Am(e).dec,(Math.abs(t)<5?t<0?-5:5:t)*xi),hour:i}}const Ld=i=>[Math.sin(i.az)*Math.cos(i.alt),Math.sin(i.alt),-Math.cos(i.az)*Math.cos(i.alt)];function Ob(i){const t=Math.round(i.alt/xi),e=["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(i.az/nr*8)%8];return t<-9?"night":t<=0?i.hour<12?"first light":"dusk":`sun ${t}° up in the ${e}`}function ll(i,t,e,n){let s=12,a=n?24:0;if(oo(s,t,e).alt<i*xi)return s;if(oo(a,t,e).alt>i*xi)return a===24?23.99:a;for(let r=0;r<24;r++){const o=(s+a)/2;oo(o,t,e).alt>i*xi?s=o:a=o}return(s+a)/2}const As=[{name:"Lowest",sharp:.85,msaa:0,shades:0,shade:512,cloud:5,steps:10,shafts:0,bounce:0,reach:1700,plenty:.4,city:3800,drops:500},{name:"Low",sharp:1,msaa:2,shades:2,shade:768,cloud:4,steps:12,shafts:6,bounce:0,reach:2100,plenty:.6,city:4600,drops:900},{name:"Medium",sharp:1.25,msaa:4,shades:3,shade:1024,cloud:4,steps:16,shafts:9,bounce:1,reach:2500,plenty:.8,city:5200,drops:1600},{name:"High",sharp:1.6,msaa:4,shades:3,shade:1536,cloud:4,steps:22,shafts:14,bounce:.6,reach:2800,plenty:1,city:5600,drops:2600},{name:"Ultra",sharp:2,msaa:4,shades:3,shade:2048,cloud:3,steps:32,shafts:22,bounce:.35,reach:3200,plenty:1,city:6400,drops:4e3}];class zb{constructor(t,e=As.length-1){this.level=t,this.most=e}frames=[];span=0;bad=0;good=0;burnt=As.map(()=>-1e9);now=0;frame(t){if(t>400)return this.frames=[],this.span=0,this.level;if(this.frames.push(t),this.span+=t,this.now+=t/1e3,this.span<1500)return this.level;const e=[...this.frames].sort((s,a)=>s-a),n=e[Math.floor(e.length*.66)];return this.frames=[],this.span=0,n>27?(this.good=0,++this.bad>=(n>45?1:2)&&this.level>0&&(this.burnt[this.level]=this.now,this.level--,this.bad=0)):(this.bad=0,n<18.5?++this.good>=10&&this.level<this.most&&this.now-this.burnt[this.level+1]>180&&(this.level++,this.good=0):this.good=0),this.level}}const bs=i=>({cover:0,base:1300,top:2300,thick:1,cirrus:.4,haze:1,fog:0,deep:90,rain:0,snow:0,storm:0,wind:6,wet:0,white:0,...i}),Iu=[{id:"clear",name:"Clear",w:bs({})},{id:"fair",name:"Fair",w:bs({cover:.4,top:2500,cirrus:.3})},{id:"broken",name:"Broken cloud",w:bs({cover:.62,base:1100,top:2900,cirrus:.25,haze:1.3,wind:10})},{id:"overcast",name:"Overcast",w:bs({cover:.96,base:900,top:2100,cirrus:0,haze:2.2,wind:8})},{id:"rain",name:"Rain",w:bs({cover:1,base:700,top:2900,thick:1.3,cirrus:0,haze:5,rain:.75,wet:1,wind:11})},{id:"storm",name:"Thunderstorm",w:bs({cover:.98,base:800,top:6500,thick:1.7,cirrus:0,haze:5,rain:1,storm:1,wet:1,wind:17})},{id:"snow",name:"Snow",w:bs({cover:1,base:700,top:2300,thick:.9,cirrus:0,haze:9,snow:1,white:1,wind:5})},{id:"fog",name:"Low fog",w:bs({cover:.12,base:1500,cirrus:.6,haze:1.6,fog:.0055,deep:75,wind:2,wet:.25})}],Rl=i=>({...(Iu.find(t=>t.id===i)??Iu[1]).w}),Bb={wet:9,white:14,cover:7,base:9,top:9};function Hb(i,t,e){for(const n of Object.keys(i)){const s=t[n]-i[n];i[n]=Math.abs(s)<1e-6?t[n]:i[n]+s*(1-Math.exp(-e/(Bb[n]??5)))}}class Gb{constructor(t=7){this.seed=t}flash=0;az=0;far=3e3;next=4;left=0;last=-9;now=0;target=0;roll(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}step(t,e,n=!1){this.now+=e;let s=!1;t>.3&&(this.next-=e)<=0&&(this.left=1+Math.floor(this.roll()*2),this.next=4+this.roll()*11,this.az=this.roll()*6.283,this.far=900+7e3*this.roll()**2,s=!0),this.left>0&&this.now-this.last>.36&&(this.left--,this.last=this.now,this.target=(.55+.45*this.roll())*t*(n?.3:1));const a=this.now-this.last<.1?this.target:0;return this.flash+=(a-this.flash)*(1-Math.exp(-e/(a>this.flash?.05:.16))),s}}const Vb="Weather as it is there: Open-Meteo.com (CC BY 4.0)",Wb="weather_code,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,snow_depth,temperature_2m,wind_speed_10m,wind_direction_10m,relative_humidity_2m",Oa=.5,Br=2,kd=900,Ua=(i,t,e)=>Math.max(t,Math.min(e,i)),Id=i=>Oa*2**Math.round(Math.log2(1/Math.max(.09,Math.cos(i*Math.PI/180))));function qb(i){const t=i.current,e=(n,s=0)=>typeof t[n]=="number"&&Number.isFinite(t[n])?t[n]:s;return{code:e("weather_code"),low:e("cloud_cover_low")/100,mid:e("cloud_cover_mid")/100,high:e("cloud_cover_high")/100,sight:e("visibility",25e3),lying:e("snow_depth"),temp:e("temperature_2m",15),wind:e("wind_speed_10m",15)/3.6,from:e("wind_direction_10m",250),damp:e("relative_humidity_2m",60)/100,ground:Number(i.elevation)||0,time:String(t.time??"")}}function $b(i){const t={51:.2,53:.3,55:.42,56:.25,57:.4,61:.42,63:.7,65:1,66:.5,67:.8,80:.45,81:.75,82:1,95:.9,96:1,99:1},e={71:.4,73:.7,75:1,77:.3,85:.5,86:1};return[t[i]??0,e[i]??0,i>=96?1:i===95?.75:0]}function Xb(i){const[t,e,n]=$b(i.code),s=1-(1-i.low)*(1-i.mid*.75),a=i.low>=i.mid*.6||t+e>0,r=i.code>=80&&i.code<=86,o=Ua((1-i.damp)*100*25,350,2600),c=a?o:Ua(o+1700,2400,3600),l=i.low>.85&&!n&&!r,h=s<.04?0:Ua(.24+.74*s,0,1),u=t+e+n===0,f=i.code===45||i.code===48||u&&i.sight<1500;return{...Rl("clear"),cover:n||t>.5?Math.max(h,.9):h,base:c,top:c+(n?5700:r?3300:t>.6?2300:l?1200:900+1100*s),thick:n?1.7:t>.4?1.3:e?.9:1,cirrus:.9*i.high*(1-.7*s),haze:f?1.8:Ua(32e3/Math.max(i.sight,1500),.85,11),fog:f?Ua(3.9/Math.max(i.sight,120),.0016,.02):0,deep:i.sight<400?130:80,rain:t,snow:e,storm:n,wind:Ua(i.wind,.5,25),wet:t>0?1:f?.25:0,white:e*.6}}const Yb=[[0,"Clear"],[1,"Mostly clear"],[2,"Some cloud"],[3,"Overcast"],[45,"Fog"],[48,"Freezing fog"],[51,"Drizzle"],[56,"Freezing drizzle"],[61,"Light rain"],[63,"Rain"],[65,"Heavy rain"],[66,"Freezing rain"],[71,"Light snow"],[73,"Snow"],[75,"Heavy snow"],[77,"Snow grains"],[80,"Showers"],[82,"Violent showers"],[85,"Snow showers"],[95,"Thunderstorm"],[96,"Thunderstorm with hail"]];function jb(i){const t=Yb.filter(([s])=>s<=i.code).pop()[1],e=Math.round(i.temp),n=i.lying>=.02?`, ${Math.round(i.lying*100)} cm of snow lying`:"";return`${t}, ${e<0?`−${-e}`:e} °C, wind ${Math.round(i.wind*1.944)} kt from ${String(Math.round(i.from)%360).padStart(3,"0")}${n}. Said at ${i.time.slice(11,16)} UTC.`}class Kb{constructor(t=async e=>{const n=await fetch(e,{signal:AbortSignal.timeout(9e3)});if(!n.ok)throw new Error(String(n.status));return n.json()}){this.get=t}cells=new Map;busy=!1;again=0;failed=!1;key(t,e,n){return`${t}/${e}/${n}`}at(t,e){const n=Id(t.lat),s=t.lat/Oa,a=t.lon/n,r=Math.round(360/n),o=T=>((T+r/2)%r+r)%r-r/2,c=Math.round(s),l=Math.round(a),h=[];for(let T=-Br;T<=Br;T++)for(let P=-Br;P<=Br;P++){if(Math.abs((c+T)*Oa)>90)continue;const k=this.cells.get(this.key(o(l+P),c+T,n));(!k||e-k.at>kd)&&h.push([o(l+P),c+T])}!this.busy&&e>=this.again&&h.length&&(h.length>=Br*2+1||h.some(([T,P])=>Math.abs(P-s)<1.2&&Math.abs(o(T-l))<2))&&this.ask(h,n,e);const u={};let f=0,d=0,g=0,v=null,m=0;const p=Math.floor(a),w=Math.floor(s),x=[];for(let T=0;T<2;T++)for(let P=0;P<2;P++){const k=this.cells.get(this.key(o(p+P),w+T,n))?.r;if(!k)continue;const N=Math.max(1e-4,(P?a-p:1-a+p)*(T?s-w:1-s+w)),H=Xb(k),F=(k.from+180)*Math.PI/180;for(const z of Object.keys(H))u[z]=(u[z]??0)+H[z]*N;d+=Math.sin(F)*H.wind*N,g-=Math.cos(F)*H.wind*N,f+=N,x.push({c:H.cover,x:P,y:T}),N>m&&(m=N,v=k)}if(!v)return null;for(const T of Object.keys(u))u[T]=u[T]/f;const y=T=>{const P=x.filter(T);return P.length?P.reduce((k,N)=>k+N.c,0)/P.length:null},b=y(T=>T.x===1),S=y(T=>T.x===0),E=y(T=>T.y===1),R=y(T=>T.y===0),_=111320,M=n*_*Math.max(.05,Math.cos(t.lat*Math.PI/180));return{w:u,way:[d/f,g/f],lean:[b!==null&&S!==null?(b-S)/M:0,E!==null&&R!==null?(R-E)/(Oa*_):0],near:v}}round(t,e){const n=[],s=Id(e),a=Math.round(360/s),r=u=>((u+a/2)%a+a)%a-a/2,o=t/s,c=e/Oa,l=Math.floor(o),h=Math.floor(c);for(let u=0;u<2;u++)for(let f=0;f<2;f++){const d=this.cells.get(this.key(r(l+f),h+u,s))?.r;d&&n.push({r:d,near:(f?o-l:1-o+l)*(u?c-h:1-c+h)})}return n}told=0;async ask(t,e,n){this.busy=!0,this.again=n+4;const s=a=>{const r=a*e;return r>180?r-360:r<-180?r+360:r};try{const a=await this.get(`https://api.open-meteo.com/v1/forecast?latitude=${t.map(([,o])=>+(o*Oa).toFixed(2)).join(",")}&longitude=${t.map(([o])=>+s(o).toFixed(2)).join(",")}&current=${Wb}&timezone=UTC`),r=Array.isArray(a)?a:[a];if(t.forEach(([o,c],l)=>{r[l]?.current&&this.cells.set(this.key(o,c,e),{r:qb(r[l]),at:n})}),this.told++,this.failed=!r[0]?.current,this.failed&&(this.again=n+60),this.cells.size>900)for(const[o,c]of this.cells)n-c.at>kd&&this.cells.delete(o)}catch{this.failed=!0,this.again=n+60}finally{this.busy=!1}}}const Zb="Snow: a line by month from NASA’s MODIS cover",Dd=[{id:"now",name:"As it is now"},{id:"winter",name:"Winter"},{id:"spring",name:"Spring"},{id:"summer",name:"Summer"},{id:"autumn",name:"Autumn"}],Rs=720,lo=360,Du=(i,t,e)=>Math.max(t,Math.min(e,i));function Rm(i,t,e){return i==="now"?e.getUTCMonth()+(e.getUTCDate()-1)/31:({winter:.6,spring:3.7,summer:7.2,autumn:9.9}[i]+(t<0?6:0))%12}function Jb(i,t){return t.lying>=.02?Math.min(i,t.ground-60-900*Du(t.lying,0,.4)):Math.max(i,t.ground+120+90*Du(t.temp,0,25))}class Qb{constructor(t){this.get=t}maps=new Map;season="now";said=null;turn=0;set(t){this.season=t,this.turn++}read(t,e,n){const s=this.maps.get(t);if(!s)return this.maps.set(t,"asked"),this.get(t).then(h=>{this.maps.set(t,h),this.turn++},()=>{setTimeout(()=>this.maps.delete(t),2e4)}),null;if(s==="asked")return null;const a=Math.floor(e),r=Math.floor(n),o=e-a,c=n-r,l=(h,u)=>s[Du(u,0,lo-1)*Rs+(h%Rs+Rs)%Rs];return((l(a,r)*(1-o)+l(a+1,r)*o)*(1-c)+(l(a,r+1)*(1-o)+l(a+1,r+1)*o)*c)*30-600}at(t,e,n=new Date){const s=Rm(this.season,e,n)-.5,a=Math.floor(s),r=s-a,o=(t+180)/360*Rs-.5,c=(90-e)/180*lo-.5,l=this.read((a+12)%12,o,c),h=this.read((a+13)%12,o,c);if(l===null||h===null)return 9e3;let u=l*(1-r)+h*r;if(this.season!=="now"||!this.said)return u;let f=0,d=0;for(const{r:g,near:v}of this.said(t,e))f+=Jb(u,g)*v,d+=v;return d>0&&(u=u*(1-Math.min(1,d))+f/d*Math.min(1,d)),u}}async function t3(i){const t=await fetch(`./snow/${String(i+1).padStart(2,"0")}.png`);if(!t.ok)throw new Error(String(t.status));const e=await createImageBitmap(await t.blob(),{colorSpaceConversion:"none"}),n=document.createElement("canvas");n.width=Rs,n.height=lo;const s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0),e.close();const a=s.getImageData(0,0,Rs,lo).data,r=new Uint8Array(Rs*lo);for(let o=0;o<r.length;o++)r[o]=a[o*4];return r}const Ud=[{id:"there",name:"As it is there"},...Iu],e3=[["now","As it is there"],["dawn","Dawn"],["day","Day"],["gold","Golden hour"],["dusk","Dusk"],["night","Night"]],Hr=(i,t)=>{const e=Date.now();return i==="now"?null:i==="dawn"?ll(2.5,t,e,!1):i==="day"?ll(34,t,e,!0):i==="gold"?ll(6,t,e,!0):i==="dusk"?ll(-4,t,e,!0):i==="night"?23:Number(i)};class n3{constructor(t,e){this.earth=t,this.when=e.get("hour")??qt.get("hour","day"),this.weather=e.get("weather")??qt.get("weather","fair"),Ud.some(s=>s.id===this.weather)||(this.weather="fair");const n=e.get("season")??qt.get("season","now");t.snow.set(Dd.some(s=>s.id===n)?n:"now"),this.grade=e.get("look")??(e.get("test")?"0":qt.get("look","auto")),this.gov=new zb(Math.min(As.length-1,Number(qt.get("held",matchMedia("(pointer: coarse)").matches?"1":"3"))||0)),t.heavens.become(this.weather,!0),t.heavens.soft=matchMedia("(prefers-reduced-motion: reduce)").matches,this.apply()}when;weather;grade;gov;lat=40;lon=0;level=-1;apply(){const t=this.grade==="auto"?this.gov.level:Math.max(0,Math.min(As.length-1,Number(this.grade)||0));t!==this.level&&(this.level=t,this.earth.set(As[t]))}arrive(t,e){this.lat=t,this.lon=e,this.earth.heavens.hour=Hr(this.when,t),this.earth.heavens.fresh()}show(t,e,n){this.when=t,this.weather=e,n&&(this.grade=n,this.apply()),this.earth.heavens.become(e,!0),this.arrive(this.lat,this.lon)}frame(t){if(this.grade!=="auto")return;const e=this.gov.level;this.gov.frame(t)!==e&&(qt.set("held",String(this.gov.level)),this.apply())}words(){return Ob(this.when==="now"?Al(Date.now(),this.lat,this.lon):oo(Hr(this.when,this.lat),this.lat,Date.now()))}html(){const t=(s,a,r,o)=>`<button data-${s}="${a}" aria-pressed="${r}">${o}</button>`,e=Hr(this.when,this.lat)??Al(Date.now(),this.lat,this.lon).hour,n=(s,a,r,o="")=>`<section><h3>${s}</h3><div class="tiles ${a}" role="group" aria-label="${s}">${r}</div>${o}</section>`;return`<div class="skies">${n("Time of day","hours",e3.map(([s,a])=>t("hour",s,s===this.when,a)).join(""),`<label class="clock"><span>Any hour</span><input id="hour" type="range" min="0" max="24" step="0.1" value="${e.toFixed(1)}" aria-label="The sun's hour"><output>${this.words()}</output></label>`)}${n("Weather","odd",Ud.map(s=>t("weather",s.id,s.id===this.weather,s.name)).join(""),`<p class="said" role="status">${this.said()}</p>`)}${n("Season","odd",Dd.map(s=>t("season",s.id,s.id===this.earth.snow.season,s.name)).join(""))}</div>`}said(){const t=this.earth.heavens;return this.weather!=="there"?"":t.here?`${jb(t.here.near)} <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>`:t.skies?.failed?"No word of the weather there: it stays as it was, and is asked for again.":"Asking about the weather there."}wire(t){const e=t.querySelector(".skies");if(!e)return;const n=(h,u)=>e.querySelectorAll(`[data-${h}]`).forEach(f=>f.setAttribute("aria-pressed",String(f.dataset[h]===u))),s=e.querySelector("#hour"),a=e.querySelector("output"),r=h=>{this.when=h,qt.set("hour",h),this.earth.heavens.hour=Hr(h,this.lat),n("hour",h),a.textContent=this.words()};e.querySelectorAll("[data-hour]").forEach(h=>{h.onclick=()=>{r(h.dataset.hour),s.value=String(Hr(this.when,this.lat)??Al(Date.now(),this.lat,this.lon).hour)}}),s.oninput=()=>r(s.value),e.querySelectorAll("[data-weather]").forEach(h=>{h.onclick=()=>{this.weather=h.dataset.weather,qt.set("weather",this.weather),this.earth.heavens.become(this.weather),n("weather",this.weather),c()}}),e.querySelectorAll("[data-season]").forEach(h=>{h.onclick=()=>{const u=h.dataset.season;this.earth.snow.set(u),qt.set("season",u),n("season",u)}});const o=e.querySelector(".said"),c=()=>{const h=this.said();o.innerHTML!==h&&(o.innerHTML=h)},l=setInterval(()=>{o.isConnected?c():clearInterval(l)},400)}grades(){return`<h3>Picture</h3><div class="tiles thirds" id="grades" role="group" aria-label="How much is drawn"><button data-look="auto" aria-pressed="${this.grade==="auto"}">Automatic</button>${As.map((t,e)=>`<button data-look="${e}" aria-pressed="${this.grade===String(e)}">${t.name}</button>`).join("")}</div><p id="gradenow">${this.now()}</p>`}now(){return`Now: ${As[this.level].name}.${this.grade==="auto"?" It goes up and down by itself to keep the picture moving.":""}`}wireGrades(t){t.querySelectorAll("[data-look]").forEach(e=>{e.onclick=()=>{this.grade=e.dataset.look,qt.set("look",this.grade),this.apply(),t.querySelectorAll("[data-look]").forEach(n=>n.setAttribute("aria-pressed",String(n===e))),t.querySelector("#gradenow").textContent=this.now()}})}}const i3=900,s3=500,a3=Gt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,r3=Gt+ln+rc+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = (1.0 - smoothstep(0.25, 1.0, r + (n - 0.5) * 0.7)) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n); stand(vP, vec3(0.0, 1.0, 0.0)); c *= SUNLIGHT * (0.34 + 0.09 * vQ.y) + (uSkyUp + uSkyDown) * 0.62; o = film(veil(air(c, vP), vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,o3=Gt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,l3=Gt+ln+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); stand(vP, n); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class Nd{constructor(t,e,n){this.most=t,this.g=new Os,this.g.index=e.index;for(const s of["position","normal"])e.getAttribute(s)&&this.g.setAttribute(s,e.getAttribute(s));this.a=new Rn(new Float32Array(t*4),4),this.h=new Rn(new Float32Array(t*3),3),this.a.setUsage(or),this.h.setUsage(or),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new Zt(this.g,n),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,e,n){const s=this.bits.map(a=>({b:a,p:t.see(a.at)}));n&&s.sort((a,r)=>Math.hypot(...r.p)-Math.hypot(...a.p)),s.forEach(({b:a,p:r},o)=>{this.a.setXYZW(o,r[0],r[1],r[2],a.r),this.h.setXYZ(o,e(a),a.seed,a.spin*a.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class c3{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new fn;motes=new Nd(i3,new _r(2,2),new We({glslVersion:ze,vertexShader:a3,fragmentShader:r3,transparent:!0,...ls,depthWrite:!1,uniforms:{...Nt}}));chips=new Nd(s3,new Mr(1,1,1),new We({glslVersion:ze,vertexShader:o3,fragmentShader:l3,uniforms:{...Nt}}));burst(t){const e=Math.random,n=a=>(e()-.5)*2*a,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let a=0;a<s;a++)this.motes.add({at:ce(t.at,n(t.r*.6),n(t.r*.4),n(t.r*.6)),v:[t.v[0]+n(5),t.v[1]+1.5+e()*2.5,t.v[2]+n(5)],r:t.r*(.5+e()*.4),grow:t.r*(.35+e()*.35),age:0,life:3.5+e()*4+t.r*.22,seed:e(),spin:n(.25),a:.8});if(t.kind==="chips")for(let a=0;a<46;a++)this.chips.add({at:ce(t.at,n(t.r*.6),n(t.r*.6),n(t.r*.6)),v:[t.v[0]*.4+n(16),t.v[1]*.3+n(10)+6,t.v[2]*.4+n(16)],r:.25+e()*e()*1.5,grow:0,age:0,life:5+e()*4,seed:e(),spin:3+e()*9,a:1})}warm(){return[this.motes.mesh,this.chips.mesh].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Zt(e,t.material)})}update(t,e){e=Math.min(e,.1);for(const n of[this.motes,this.chips])n.bits=n.bits.filter(s=>(s.age+=e)<s.life);for(const n of this.motes.bits){const s=Math.exp(-e*1.4);n.v=[n.v[0]*s+.4*e,n.v[1]*s,n.v[2]*s],n.at=ce(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e),n.r+=n.grow*e*Math.exp(-n.age*.5)}for(const n of this.chips.bits){if(!n.spin)continue;n.v[1]-=9.81*e,n.at=ce(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e);const s=this.ground(n.at.lon,n.at.lat);n.at.alt<s+.2&&(n.at.alt=s+.2,n.v=[n.v[0]*.5,-n.v[1]*.25,n.v[2]*.5],Math.hypot(...n.v)<1&&(n.spin=0))}this.motes.put(t,n=>n.a*Math.min(1,n.age*8)*(1-n.age/n.life)**1.3,!0),this.chips.put(t,n=>Math.min(1,(n.life-n.age)*1.5),!1)}}const h3="precision mediump float; out vec4 o; void main() { o = vec4(1.0); }",Fd=new WeakMap;function Uu(i){let t=Fd.get(i);return t||Fd.set(i,t=new We({glslVersion:ze,vertexShader:i.vertexShader,fragmentShader:h3,uniforms:i.uniforms,side:Ne,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2})),t}function Yl(i,t,e,n){const s=[];for(const a of t)a.traverseVisible(r=>{const o=r;o.isMesh&&o.material.isRawShaderMaterial&&(s.push([o,o.material]),o.material=n(o.material))});for(const a of t)a.visible&&i.render(a,e);for(const[a,r]of s)a.material=r}const Od=[170,800,3600],u3=[1,3,12],Gr=.24,fh=1.5,f3=(i,t,e)=>{const n=Math.max(i,t*1.3);if(e>=i&&n<=e&&n*fh*fh>e)return e;let s=i;for(;s<n;)s*=fh;return s},Vr=new B,cl=new B,Wr=new B,vn=new B,zd=new Se,Bd=new Se;class d3{constructor(t){this.renderer=t,this.cam.matrixAutoUpdate=!1;const e=this.picture(1,2);this.none=e.depthTexture;const n=t.getRenderTarget();t.setRenderTarget(e),t.clear(!0,!0,!1),t.setRenderTarget(n),Nt.uShadowMap.value=this.none}map=null;cam=new o0;held=Array.from({length:Gl},()=>({m:new Se,x:0,y:0,z:0,half:0,there:!1}));count=0;size=0;frame=0;strong=0;from=new B(0,1,0);none;picture(t,e){const n=new ic(e*t,e,hs);return n.compareFunction=Qu,n.minFilter=n.magFilter=Re,new Bn(e*t,e,{depthTexture:n,format:ra,type:_i,minFilter:Mn,magFilter:Mn,generateMipmaps:!1})}set(t,e){if(!(t===this.count&&e===this.size)){this.count=t,this.size=e,this.map?.dispose(),this.map?.depthTexture?.dispose(),this.map=null;for(const n of this.held)n.there=!1;Nt.uShadowMap.value=this.none,t&&(this.map=this.picture(t,e),this.map.scissorTest=!0)}}update(t,e,n,s,a,r){const o=this.count>0&&a>.004&&Nt.uSun.value.y>.01;if(this.strong+=((o?1:0)-this.strong)*(1-Math.exp(-s*2.5)),Nt.uShadowIs.value.set(this.count&&this.strong>.01?this.strong:0,this.count,1/Math.max(1,this.size),1/Math.max(1,this.count)),!o||!this.map)return;if(this.frame++,vn.copy(Nt.uSun.value),vn.y<Gr){const f=Math.sqrt((1-Gr*Gr)/Math.max(1e-9,vn.x*vn.x+vn.z*vn.z));vn.set(vn.x*f,Gr,vn.z*f)}this.from.angleTo(vn)>9e-4&&this.from.copy(vn),Wr.copy(this.from),Vr.set(0,1,0).cross(Wr).normalize(),cl.copy(Wr).cross(Vr);const c=this.renderer,l=c.getRenderTarget(),h=c.autoClear;let u=!1;for(let f=0;f<this.count;f++){const d=this.held[f],g=f===this.count-1;if(!d.there||(this.frame+f)%(g&&f===1?6:u3[f])===0){const v=d.half=f?f3(Od[f]*(g&&f===1?1.7:1),r,d.half):Od[0],m=2*v/this.size,p=f?v/Gr+1500:2500;Nt.uShadowWide.value.setComponent(f,m),vn.set(e.x,0,e.z).multiplyScalar(v*.72);const w=t[0]+vn.x,x=t[1]-(f?r:Math.min(v*.5,r*.5)),y=t[2]+vn.z,b=k=>{const N=w*k.x+x*k.y+y*k.z;return Math.round(N/m)*m-N},S=w-t[0],E=x-t[1],R=y-t[2],_=b(Vr),M=b(cl);vn.set(S,E,R).addScaledVector(Vr,_).addScaledVector(cl,M).addScaledVector(Wr,p);const T=this.cam;T.left=T.bottom=-v,T.right=T.top=v,T.near=0,T.far=p*2,T.updateProjectionMatrix(),T.matrix.makeBasis(Vr,cl,Wr).setPosition(vn),T.matrixWorld.copy(T.matrix),T.matrixWorldInverse.copy(T.matrix).invert(),T.matrixWorldAutoUpdate=!1,u||(u=!0,c.autoClear=!1),this.map.viewport.set(f*this.size,0,this.size,this.size),this.map.scissor.copy(this.map.viewport),c.setRenderTarget(this.map),c.clear(!0,!0,!1),Yl(c,n,T,Uu);const P=this.count;Bd.set(.5/P,0,0,(f+.5)/P,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.m.multiplyMatrices(Bd,zd.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)),[d.x,d.y,d.z]=t,d.there=!0}Nt.uShadowOf.value[f].copy(d.m).multiply(zd.makeTranslation(t[0]-d.x,t[1]-d.y,t[2]-d.z))}u&&(c.setRenderTarget(l),c.autoClear=h),Nt.uShadowMap.value=this.map.depthTexture}}const Ti=900,p3=256,Qr=128,hl=2*Ti/Qr,m3=Gt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",g3=Gt+`in vec2 vUv; out vec4 o; uniform sampler2D uFrom; uniform vec2 uWay;
void main() { vec4 s = vec4(0.0); float w = 0.0; for (int i = -5; i <= 5; i++) { float g = exp(-float(i * i) / 9.0); s += g * texture(uFrom, vUv + uWay * float(i)); w += g; } o = s / w; }`,v3=new B;class x3{constructor(t,e){this.renderer=t,this.able=e;const n=new ge;n.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Zt(n,new We({glslVersion:ze,vertexShader:m3,fragmentShader:g3,depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:null},uWay:{value:new Ht}}})),this.quad.frustumCulled=!1,this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1}plan=null;mid=null;soft=null;cam=new o0(-Ti,Ti,Ti,-Ti,0,9e3);quad;every=0;since=1e9;strong=0;x=0;y=0;z=0;there=!1;warm(){const t=this.renderer,e=t.getRenderTarget(),n=new Bn(4,4);t.setRenderTarget(n),t.render(this.quad,this.cam),t.setRenderTarget(e),n.dispose()}set(t){this.every=this.able?t:0}make(){const t=(e,n)=>new Bn(e,e,{type:ma,depthBuffer:n,minFilter:Re,magFilter:Re,generateMipmaps:!1});this.plan=t(p3,!0),this.mid=t(Qr,!1),this.soft=t(Qr,!1)}update(t,e,n,s){const a=this.every>0&&s;if(this.since+=n,this.strong+=((a&&this.there?1:0)-this.strong)*(1-Math.exp(-n*1.6)),a&&(this.since>this.every||Math.hypot(t[0]-this.x,t[2]-this.z)>Ti*.4)){this.plan||this.make(),this.since=0,Math.hypot(t[0]-this.x,t[2]-this.z)>Ti&&(this.strong=0);const o=this.renderer,c=o.getRenderTarget(),l=o.autoClear,h=Math.round(t[0]/hl)*hl,u=Math.round(t[2]/hl)*hl,f=this.cam;f.matrix.makeBasis(v3.set(1,0,0),new B(0,0,-1),new B(0,1,0)).setPosition(h-t[0],4500,u-t[2]),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),Nt.uPlan.value=1,o.autoClear=!1,o.setRenderTarget(this.plan),o.clear(!0,!0,!1),Yl(o,e,f,v=>v),Nt.uPlan.value=0;const d=this.quad.material.uniforms,g=(v,m,p,w)=>{d.uFrom.value=v.texture,d.uWay.value.set(p,w),o.setRenderTarget(m),o.render(this.quad,f)};g(this.plan,this.mid,1/Qr,0),g(this.mid,this.soft,0,1/Qr),o.setRenderTarget(c),o.autoClear=l,this.x=h,this.z=u,this.y=t[1],this.there=!0}Nt.uBounce.value=this.soft?.texture??null,Nt.uBounceUp.value=this.y-t[1],Nt.uBounceAt.value.set(.5+(t[0]-this.x)/(2*Ti),.5-(t[2]-this.z)/(2*Ti),1/(2*Ti),this.there&&this.strong>.01?this.strong:0)}}const y3=256,w3=48,ul=[[-16,[.085,.115,.19],[.026,.036,.068],[.014,.017,.026],[.004,.008,.026],[.018,.026,.055],[.022,.028,.056],0,1.45],[-9,[.05,.07,.12],[.05,.07,.135],[.026,.03,.045],[.012,.026,.085],[.06,.08,.155],[.23,.13,.12],.05,1.38],[-5,[0,0,0],[.088,.115,.215],[.045,.048,.066],[.026,.055,.165],[.125,.135,.235],[.7,.3,.17],.16,1.28],[-1.5,[.05,.015,.005],[.15,.18,.31],[.085,.08,.092],[.048,.1,.265],[.27,.235,.33],[1.08,.46,.19],.42,1.16],[2,[1.3,.5,.16],[.215,.245,.38],[.14,.122,.118],[.07,.145,.37],[.44,.375,.43],[1.22,.58,.24],.8,1.07],[7,[2.15,1.18,.52],[.29,.345,.505],[.205,.18,.16],[.09,.205,.505],[.61,.58,.61],[1.14,.72,.4],1,1],[16,[2.5,1.82,1.12],[.37,.465,.65],[.265,.238,.21],[.112,.262,.605],[.7,.725,.77],[1.02,.8,.56],1,1],[32,[2.52,2.15,1.62],[.42,.54,.74],[.3,.272,.242],[.125,.298,.665],[.735,.8,.865],[.98,.86,.7],.95,1],[60,[2.66,2.46,2.14],[.44,.57,.78],[.32,.3,.275],[.12,.3,.71],[.71,.805,.9],[.9,.88,.86],.85,.96]],co=(i,t,e)=>i+(t-i)*e,qr=(i,t,e)=>[co(i[0],t[0],e),co(i[1],t[1],e),co(i[2],t[2],e)],fl=i=>i[0]*.3+i[1]*.55+i[2]*.15,Cl=i=>Math.max(0,Math.min(1,i)),dl=(i,t,e)=>{const n=Cl((e-i)/(t-i));return n*n*(3-2*n)};function Hd(i,t,e=1){const n=i*180/Math.PI;let s=1;for(;s<ul.length-1&&ul[s][0]<n;)s++;const a=ul[s-1],r=ul[s],o=Cl((n-a[0])/(r[0]-a[0])),c=x=>qr(a[x],r[x],o),l=dl(.6,.97,t.cover)*e,h=1-.42*l-.22*l*Cl((t.top-t.base-1800)/4e3+t.rain*.3),u=(x,y)=>{const b=fl(x);return qr(x,[b*.94,b*.99,b*1.07],y)},f=u(c(2),.8*l),d=u(c(5),.85*l),g=c(4),v=Cl((t.haze-1)/9)*e,m=qr(qr(g,[fl(d)*.72,fl(d)*.76,fl(d)*.82],.88*l),d,.35*v),p=(x,y)=>[x[0]*y,x[1]*y,x[2]*y],w=Math.max(dl(4,-3,n),.75*l*dl(16,6,n));return{sun:c(1),moon:n<-5,up:p(f,h*(1+.35*t.white)),down:p(u(c(3),.5*l),h*(1+.9*t.white)),zenith:p(m,h),rim:p(d,h),warm:p(qr(c(6),d,.9*l),h),glow:co(a[7],r[7],o)*(1-.92*l),lamps:w,stars:dl(-4,-11,n)*(1-l),exposure:co(a[8],r[8],o)*(1+.22*l)}}const Cm=8,Ki=2**Cm,Ei=256,M3="Night lights: NASA Earth Observatory / GIBS",_3=(i,t)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${Cm}/${t}/${i}.png`;class b3{key="";at=[0,0];ready=!1;again=0;update(t,e,n){const s=Math.floor(t.mx*Ki),a=Math.floor(t.my*Ki),r=`${s}/${a}`;e>0&&r!==this.key&&n>this.again&&(this.key=r,this.load(s,a,r).catch(()=>{this.again=n+20,this.key===r&&(this.key="")}));const o=Nt.uNightAt.value;if(!this.ready){o.set(-1,-1,0);return}o.set((t.mx*Ki-this.at[0])/3,(t.my*Ki-this.at[1])/3,Ki/3/t.k)}async load(t,e,n){const s=new OffscreenCanvas(Ei*3,Ei*3),a=s.getContext("2d",{willReadFrequently:!0});let r=0;if(await Promise.all(Array.from({length:9},async(h,u)=>{const f=t-1+u%3,d=e-1+Math.floor(u/3);if(d<0||d>=Ki)return;const g=await fetch(_3((f%Ki+Ki)%Ki,d));g.ok&&(a.drawImage(await createImageBitmap(await g.blob()),u%3*Ei,Math.floor(u/3)*Ei),r++)})),!r)throw new Error("no night");if(this.key!==n)return;const o=a.getImageData(0,0,Ei*3,Ei*3).data,c=new Uint8Array(Ei*Ei*9);for(let h=0;h<c.length;h++)c[h]=o[h*4];const l=new rs(c,Ei*3,Ei*3,ra);l.minFilter=l.magFilter=Re,l.needsUpdate=!0,Nt.uNight.value?.dispose(),Nt.uNight.value=l,this.at=[t-1,e-1],this.ready=!0}}const Pm=`
uniform sampler2D uScene;
vec3 open_(vec3 c) { return c / (1.0 - min(max(c.r, max(c.g, c.b)), 0.965)); }`,S3=Gt+Er+Pm+rm+`in vec2 vUv; out vec4 o; uniform vec2 uTexel; uniform float uFirst; uniform float uExpose;
vec3 look(vec2 uv) { if (uFirst < 0.5) return texture(uScene, uv).rgb; vec4 f = texture(uScene, uv), a = over(uv, f.a, false); vec3 c = open_(f.rgb) * a.a + a.rgb; c = min(c * uExpose, vec3(16.0)); float m = max(c.r, max(c.g, c.b)); return c * smoothstep(1.1, 3.2, m) / (1.0 + 0.07 * m); }
void main() { vec3 c = look(vUv) * 4.0; for (int i = 0; i < 4; i++) c += look(vUv + uTexel * vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0)); o = vec4(c / 8.0, 1.0); }`,E3=Gt+`in vec2 vUv; out vec4 o; uniform sampler2D uScene, uUnder; uniform vec2 uTexel;
void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 s = vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0); c += texture(uUnder, vUv + s * uTexel).rgb * 2.0; c += texture(uUnder, vUv + vec2(i < 2 ? s.x * 2.0 : 0.0, i < 2 ? 0.0 : s.x * 2.0) * uTexel).rgb; } o = vec4(texture(uScene, vUv).rgb + c / 12.0 * 0.92, 1.0); }`,T3=Gt+Er+Pm+rm+`in vec2 vUv; out vec4 o; uniform sampler2D uBloom; uniform float uPlain, uExpose, uSpill;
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
}`,$r=5,Gd=(i,t)=>{let e=1,n=0;for(;i>0;i=Math.floor(i/t))e/=t,n+=e*(i%t);return n},dh=16,A3=.6180339887;class R3{constructor(t){this.renderer=t,this.able=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),this.deep=this.able?ma:_i;const e=new ge;e.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3));const n=new du(new Uint8Array(1),1,1,1),s={uDepth:{value:null},uUnview:{value:new Se},uLens:{value:new Kt}},a={uHaze:{value:null},uHazy:{value:new Ht},uSkyKept:Nt.uSkyKept,uSkyFar:Nt.uSkyFar,uExpose:{value:1},uScene:{value:null}};n.format=ra,n.needsUpdate=!0;const r=(c,l)=>new We({glslVersion:ze,vertexShader:DM,fragmentShader:c,depthTest:!1,depthWrite:!1,uniforms:l}),o={uTurn:{value:new Kt}};this.p={cloud:r(UM,{...Nt,...s,...o,uVol:{value:n},uSteps:{value:0},uGusts:{value:new Ht}}),keep:r(NM,{...s,...o,uNow:{value:null},uNowAt:{value:null},uOld:{value:null},uOldAt:{value:null},uWas:{value:this.was.lens},uBack:{value:new Se},uGone:{value:new B},uShare:{value:1},uSoft:{value:1}}),shaft:r(FM,{...Nt,...s,uShafts:{value:0},uShaft:{value:0}}),settle:r(OM,{...s,uFrom:{value:null}}),down:r(S3,{...s,...a,uTexel:{value:new Ht},uFirst:{value:0}}),up:r(E3,{uScene:{value:null},uUnder:{value:null},uTexel:{value:new Ht}}),last:r(T3,{...s,...a,uScene:{value:null},uBloom:{value:null},uPlain:{value:0},uSpill:{value:.5}})},this.p.down.uniforms.uScene={value:null},this.quad=new Zt(e,this.p.last),this.quad.frustumCulled=!1}scene=null;haze=[];now=null;kept=[];turn=0;held=0;was={turn:new Se,lens:new Kt};down=[];up=[];quad;flat=new e0;deep;able;p;begun=!1;w=0;h=0;key="";q=null;eased={shaft:0};exposure=1;clouds(t,e,n,s){const a=new rs(t,e,e,ra);a.wrapS=a.wrapT=rr,a.minFilter=a.magFilter=Re,a.needsUpdate=!0,Nt.uCloudMap.value=a;const r=new du(n,s,s,s);r.format=ra,r.wrapS=r.wrapT=r.wrapR=rr,r.minFilter=r.magFilter=Re,r.needsUpdate=!0,this.p.cloud.uniforms.uVol.value=r,this.held=0}set(t){this.q=t,this.key=""}size(){const t=this.renderer.domElement,e=this.renderer.getPixelRatio(),n=this.q,s=Math.min(1,n.sharp/e),a=Math.max(16,Math.round(t.width*s)),r=Math.max(16,Math.round(t.height*s)),o=`${a} ${r} ${n.msaa} ${n.cloud}`;if(o===this.key)return;this.key=o,this.w=a,this.h=r;for(const d of[this.scene,this.now,...this.kept,...this.haze,...this.down,...this.up])d?.depthTexture?.dispose(),d?.dispose();this.down.length=this.up.length=0;const c=(d,g)=>new Bn(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{type:this.deep,depthBuffer:!1,minFilter:Re,magFilter:Re,generateMipmaps:!1}),l=new ic(a,r,hs);l.minFilter=l.magFilter=Mn,this.scene=new Bn(a,r,{type:this.deep,depthTexture:l,samples:n.msaa,minFilter:Re,magFilter:Re,generateMipmaps:!1});const h=(d,g)=>new Bn(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{count:2,type:this.deep,depthBuffer:!1,minFilter:Re,magFilter:Re,generateMipmaps:!1});this.now=h(a/n.cloud,r/n.cloud),this.kept=[h(2*a/n.cloud,2*r/n.cloud),h(2*a/n.cloud,2*r/n.cloud)],this.held=0,Nt.uSkyIs.value.set(1/a,1/r,0),this.haze=[c(a/6,r/6),c(a/6,r/6)];let u=a/2,f=r/2;for(let d=0;d<$r;d++)this.down.push(c(u,f)),d<$r-1&&this.up.push(c(u,f)),u/=2,f/=2}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.flat)}plain(t,e){this.size(),this.held=0,Nt.uSkyIs.value.z=0;const n=this.renderer;n.setRenderTarget(this.scene),n.render(t,e);const s=this.p.last.uniforms;s.uPlain.value=1,s.uScene.value=this.scene.texture,s.uBloom.value=null,s.uDepth.value=null,s.uHaze.value=null,this.pass(this.p.last,null)}render(t,e,n,s=null){this.size();const a=this.renderer,r=this.q,o=this.p,c=!this.begun;this.begun=!0,a.setRenderTarget(this.scene),a.render(t,e);const l=Math.tan(e.fov*Math.PI/360),h=o.cloud.uniforms,u=c||Nt.uCloudIs.value.z>.01,f=c||r.shafts>0;this.eased.shaft+=((r.shafts>0?1:0)-this.eased.shaft)*(1-Math.exp(-n*2));const d=h.uUnview.value,g=h.uLens.value;if(d.copy(e.matrixWorld).setPosition(0,0,0),g.set(l*e.aspect,l,e.near,e.far),h.uDepth.value=this.scene.depthTexture,u){const x=this.now,[y,b]=this.kept,S=o.keep.uniforms,E=this.turn=(this.turn+1)%(dh*64);h.uTurn.value.set((Gd(E%dh+1,2)-.5)/x.width,(Gd(E%dh+1,3)-.5)/x.height,E*A3%1,0),h.uSteps.value=r.steps,this.pass(o.cloud,x),S.uNow.value=x.textures[0],S.uNowAt.value=x.textures[1],S.uOld.value=y.textures[0],S.uOldAt.value=y.textures[1],S.uBack.value.copy(this.was.turn).transpose(),s&&S.uGone.value.fromArray(s),s||(this.held=0);const R=1/(this.held+1);S.uShare.value=Math.max(R,.045,Math.min(.3,1-Math.exp(-n*3.4))),S.uSoft.value=Math.min(1,R*2),this.pass(o.keep,b),this.kept=[b,y],this.held++,Nt.uSkyKept.value=b.textures[0],Nt.uSkyFar.value=b.textures[1]}else this.held=0;if(Nt.uSkyIs.value.z=this.held?1:0,this.was.turn.copy(d),this.was.lens.copy(g),f){const x=o.shaft.uniforms;x.uShafts.value=r.shafts,x.uShaft.value=this.eased.shaft,this.pass(o.shaft,this.haze[0]),o.settle.uniforms.uFrom.value=this.haze[0].texture,this.pass(o.settle,this.haze[1])}const v=o.last.uniforms;v.uHaze.value=this.haze[1].texture,v.uHazy.value.set(u?1:0,f?1:0),v.uExpose.value=this.exposure;let m=this.scene;const p=o.down.uniforms;for(let x=0;x<$r;x++)p.uFirst.value=x?0:1,p.uScene.value=m.texture,p.uTexel.value.set(1/m.width,1/m.height),this.pass(o.down,this.down[x]),m=this.down[x];const w=o.up.uniforms;for(let x=$r-2;x>=0;x--){const y=x===$r-2?this.down[x+1]:this.up[x+1];w.uScene.value=this.down[x].texture,w.uUnder.value=y.texture,w.uTexel.value.set(.5/y.width,.5/y.height),this.pass(o.up,this.up[x])}v.uPlain.value=0,v.uScene.value=this.scene.texture,v.uBloom.value=this.up[0].texture,v.uSpill.value=.16,this.pass(o.last,null)}get sized(){return[this.w,this.h]}}const ph=4e3,Cs=46,C3=Gt+`
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uGone, uPast; uniform float uSnow, uWide; in vec3 position; in vec4 at; out vec2 vC; out float vA;
void main() {
  vec3 p = mod(at.xyz * ${Cs}.0 - uGone, ${Cs}.0) - ${Cs/2}.0; if (uSnow > 0.5) p += 0.5 * vec3(sin(uWide + at.w * 40.0), 0.0, cos(uWide * 0.8 + at.w * 70.0));
  vec3 s = uPast * (uSnow > 0.5 ? 0.35 : 1.0); float l = length(s), thin = uSnow > 0.5 ? 0.022 + 0.018 * at.w : 0.007; vec3 way = l > 1e-4 ? s / l : vec3(0, 1, 0), side = normalize(cross(way, p) + 1e-6);
  float d = length(p), w = max(thin, d * 0.0011), long_ = max(l, 2.0 * w); vec3 q = p + side * position.x * w + way * position.y * long_ * 0.5; vC = position.xy;
  // a drop smeared long or drawn wider than it is, is that much fainter
  vA = (uSnow > 0.5 ? 1.0 : 0.75) * thin / w * min(1.0, 0.6 / long_ + 0.25) * (1.0 - smoothstep(${(Cs*.3).toFixed(1)}, ${(Cs*.5).toFixed(1)}, d)) * smoothstep(0.8, 3.0, d);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}`,P3=Gt+`in vec2 vC; in float vA; out vec4 o; uniform vec3 uSkyUp, uSunlight; uniform vec4 uHour; uniform float uSnow;
void main() { float a = vA * (1.0 - vC.x * vC.x) * (uSnow > 0.5 ? max(0.0, 1.0 - vC.y * vC.y) : 1.0 - abs(vC.y)); vec3 c = uSkyUp * 2.2 + uSunlight * 0.05 + uHour.y * vec3(1.0, 0.63, 0.29) * 0.06 + uHour.z; o = vec4(c / (1.0 + max(c.r, max(c.g, c.b))), min(a, 1.0)); }`;class L3{mesh;most=ph;gone=[0,0,0];wide=0;constructor(){const t=new Os,e=new Float32Array(ph*4);let n=9;for(let s=0;s<e.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,e[s]=n/4294967296;t.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("at",new Rn(e,4)),t.instanceCount=0,this.mesh=new Zt(t,new We({glslVersion:ze,vertexShader:C3,fragmentShader:P3,transparent:!0,...ls,depthWrite:!1,side:Ne,uniforms:{...Nt,uGone:{value:new B},uPast:{value:new B},uSnow:{value:0},uWide:{value:0}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}update(t,e,n,s,a){const r=n.snow>n.rain,o=Math.max(n.rain,n.snow)*s;if(this.mesh.geometry.instanceCount=Math.min(ph,Math.round(this.most*o)),this.mesh.visible=o>.02,!this.mesh.visible)return;const c=r?1.6:8.5,l=this.gone,h=this.mesh.material.uniforms,u=f=>(f%Cs+Cs)%Cs;l[0]=u(l[0]-n.wind*.7*a),l[1]=u(l[1]+c*a),l[2]=u(l[2]-n.wind*.3*a),this.wide=(this.wide+a*1.6)%628,h.uGone.value.set(u(t[0])+l[0],u(t[1])+l[1],u(t[2])+l[2]),h.uSnow.value=r?1:0,h.uWide.value=this.wide,h.uPast.value.set(e[0]-n.wind*.7,e[1]+c,e[2]-n.wind*.3).multiplyScalar(.02)}}const Xr=16e3;class k3{constructor(t,e){this.sky=e,this.picture=new R3(t),this.shadows=new d3(t),this.bounce=new x3(t,this.picture.able),this.look=Hd(.5,this.weather),this.set(this.quality)}picture;shadows;bounce;drops=new L3;night=new b3;bolt=new Gb(11);weather=Rl("fair");to=Rl("fair");hour=15.6;soft=!1;sun={alt:.5,az:4,hour:15};look;shown=null;quality=As[2];roam=[0,0,0];last=null;low=0;settled=!1;gone=[0,0];vel=[0,0,0];since=null;struck=null;noise(t){this.picture.clouds(t.map,y3,t.vol,w3)}set(t){this.quality=t,this.picture.set(t),this.shadows.set(t.shades,t.shade),this.bounce.set(t.bounce),this.drops.most=t.drops}become(t,e=!1){if(this.real=t==="there",this.real){if(this.skies??=new Kb,this.found=!1,!e)return;t="fair"}this.to=Rl(t),this.lean=[0,0],this.away=[.9*this.to.wind,.35*this.to.wind],e&&(this.weather={...this.to},this.way=[...this.away])}real=!1;skies=null;here=null;found=!1;new_=0;way=[5.4,2.1];away=[5.4,2.1];lean=[0,0];ask(t,e){this.new_+=e;const n=this.here=this.skies.at(t,performance.now()/1e3);n&&(this.to=n.w,this.away=n.way,this.lean=n.lean,this.found||(this.found=!0,this.new_<1.2&&(this.weather={...n.w},this.way=[...n.way],Nt.uCloudLean.value.set(...n.lean))))}lying=0;fresh(){this.settled=!1}update(t,e,n){const s=t.at,a=this.roam,r=this.last?Pe(this.last,s):[0,0,0],o=Math.hypot(r[0],r[2])>4e3,c=this.way;if(this.last={...s},o||!this.settled?this.since=null:this.since&&(this.since[0]+=r[0]-c[0]*n,this.since[1]+=s.alt-a[1],this.since[2]+=r[2]-c[1]*n),!o){a[0]+=r[0],a[2]+=r[2];const y=n>0?1/n:0,b=1-Math.exp(-n*8);for(let S=0;S<3;S++)this.vel[S]+=(Math.max(-900,Math.min(900,r[S]*y))-this.vel[S])*b}a[1]=s.alt,(o||!this.settled)&&(this.new_=0,this.found=!1),this.real&&this.ask(s,n),Hb(this.weather,this.to,n);const l=this.weather,h=1-Math.exp(-n/6),u=Nt.uCloudLean.value;for(const y of[0,1])c[y]+=(this.away[y]-c[y])*h;u.x+=(this.lean[0]-u.x)*h,u.y+=(this.lean[1]-u.y)*h,!this.settled||o?this.low=e:this.low+=(e-this.low)*(1-Math.exp(-n/12));const f=this.hour===null?null:this.hour;if(f!==null)if(this.shown===null||!this.settled)this.shown=f;else{let y=f-this.shown;y>12&&(y-=24),y<-12&&(y+=24),this.shown=(this.shown+y*(1-Math.exp(-n*1.4))+24)%24}this.sun=f===null?Al(Date.now(),s.lat,s.lon):oo(this.shown,s.lat,Date.now()),this.settled=!0;const d=this.low+l.base,g=this.low+l.top,v=1-Math.max(0,Math.min(1,(s.alt-d)/Math.max(200,g-d))),m=this.look=Hd(this.sun.alt,this.lying>l.white?{...l,white:this.lying}:l,v),p=Nt;p.uSunAt.value.set(...Ld(this.sun)),m.moon?p.uSun.value.set(...Ld({alt:.72,az:this.sun.az+2.4})):p.uSun.value.copy(p.uSunAt.value).setY(Math.max(p.uSunAt.value.y,.012)).normalize(),p.uSunlight.value.set(...m.sun),p.uSkyUp.value.set(...m.up),p.uSkyDown.value.set(...m.down),p.uZenith.value.set(...m.zenith),p.uRim.value.set(...m.rim),p.uWarm.value.set(...m.warm),this.bolt.step(l.storm,n,this.soft)&&(this.struck={far:this.bolt.far,az:this.bolt.az}),p.uHour.value.set(m.glow,m.lamps,this.bolt.flash*1.6*(m.moon?.5:1),m.stars),p.uAir.value.set(1+(l.haze-1)*(.25+.75*v),l.fog,l.deep,this.low),p.uGround.value.set(l.wet,l.white),this.gone[0]=(this.gone[0]+c[0]*n)%(Xr*100),this.gone[1]=(this.gone[1]+c[1]*n)%(Xr*100),p.uCloudIs.value.set(d,g,Math.abs(u.x)+Math.abs(u.y)>3e-6?Math.max(.011,l.cover):l.cover,l.thick),p.uCloudAt.value.set((a[0]-this.gone[0])/Xr%1e3,(a[2]-this.gone[1])/Xr%1e3,1/Xr,0);const w=1450*390*2;this.picture.p.cloud.uniforms.uGusts.value.set((a[0]-this.gone[0]*1.15)%w,(a[2]-this.gone[1]*1.15)%w);const x=this.sky.material.uniforms;x.uDrift.value.set(a[0]%52e5,a[2]%52e5),x.uCirrus.value=l.cirrus,x.uMoon.value=m.moon?Math.min(1,(-.09-this.sun.alt)*12)*(1-Math.min(1,l.cover*v)):0,this.night.update(t,m.lamps,performance.now()/1e3),this.picture.exposure=m.exposure,this.drops.update(this.roam,this.vel,l,s.alt<d+300?1:0,n)}show(t,e,n,s,a,r){const o=new B(0,0,-1).applyQuaternion(e.quaternion);o.y=0,o.normalize();const c=this.look.sun;this.shadows.update(this.roam,o,[...n,...s],a,Math.max(c[0],c[2]),Math.max(0,r)),this.bounce.update(this.roam,[...s,...n],a,r<1300),this.picture.render(t,e,a,this.since),this.since=[0,0,0]}}const I3=Gt+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,D3=Gt+ln+`in vec3 vD; out vec4 o; uniform vec2 uDrift; uniform float uCirrus, uMoon;
float cloud(vec2 p) { float a = 0.0, s = 0.5; for (int i = 0; i < 5; i++) { a += s * noise(p); p = p * 2.07 + vec2(1.7, 9.2); s *= 0.5; } return a; }
// stars on the faces of a cube, a chance of one to a square
vec3 stars(vec3 d) {
  vec3 a = abs(d); vec2 p = a.x > a.y && a.x > a.z ? d.yz / a.x + 3.0 * sign(d.x) : a.y > a.z ? d.xz / a.y + 9.0 * sign(d.y) : d.xy / a.z + 15.0 * sign(d.z);
  p *= 92.0; vec2 i = floor(p), f = fract(p); float r = h21(i), w = max(length(fwidth(p)), 0.05), s = r > 0.90 ? 1.0 : 0.0; vec2 at = 0.25 + 0.5 * vec2(h21(i + 71.0), h21(i + 137.0));
  float l = pow(h21(i + 211.0), 5.0), big = 0.05 + 0.5 * w; vec3 c = mix(vec3(1.0, 0.82, 0.66), vec3(0.72, 0.84, 1.0), h21(i + 17.0));
  return c * s * (0.10 + 1.5 * l) * exp(-dot(f - at, f - at) / (big * big)) * min(1.0, 0.02 / (w * w)) * (0.85 + 0.15 * sin(uTime * (2.0 + 4.0 * r) + r * 60.0));
}
void main() {
  vec3 d = normalize(vD), c = skyAt(d); float hide = 0.0, n = airs(d.y);
  // where there is next to no air the brightest stars are there by day too. A camera set for the sun would not catch them: a licence, and a small one
  float out_ = max(uHour.w * (1.0 - smoothstep(3.0, 35.0, n)), 0.30 * (1.0 - smoothstep(0.002, 0.05, n)) * (1.0 - smoothstep(0.5, 0.96, dot(d, uSunAt)))); if (out_ > 0.0) c += stars(d) * out_;
  // cirrus at nine kilometres, laid on the world and not on the eye
  float up = (9000.0 - uEye) / max(d.y, 1e-3), s = max(dot(d, uSunAt), 0.0);
  if (d.y > 0.02 && uEye < 8800.0 && uCirrus > 0.0) {
    vec2 p = (uDrift + d.xz * up) / 5200.0; float t = uTime * 0.0015;
    float n = cloud(vec2(p.x * 0.45 + t, p.y * 1.5 + 0.6 * noise(p * 0.7))); hide = smoothstep(0.62 - 0.30 * uCirrus, 0.98 - 0.30 * uCirrus, n) * smoothstep(0.03, 0.20, d.y) * 0.6;
    c = mix(c, uSkyUp * 0.75 + uSunlight * (0.20 + 0.34 * pow(s, 8.0)) + uWarm * 0.30 * uHour.x, hide);
  }
  // the sun is half a degree wide and brighter than all of it together; the moon as wide, and one can look at it
  float lie = smoothstep(-0.03, 0.01, uSunAt.y); c += uSunlight * 9.0 * lie * (1.0 - uMoon) * smoothstep(0.999940, 0.999975, dot(d, uSunAt)) * (1.0 - hide);
  if (uMoon > 0.0) { float m = dot(d, uSun); vec3 x = normalize(cross(vec3(0, 1, 0), uSun)), y = cross(uSun, x); vec2 q = vec2(dot(d, x), dot(d, y)) * 150.0;
    c += uMoon * (vec3(0.9, 0.92, 0.88) * smoothstep(0.999950, 0.999958, m) * (0.62 + 0.38 * smoothstep(0.30, 0.62, noise(q * 1.7 + 4.0) * 0.6 + noise(q * 4.0) * 0.4)) * 1.5 + vec3(0.30, 0.38, 0.55) * 0.10 * pow(max(m, 0.0), 900.0)) * (1.0 - hide); }
  o = film(c);
}`;function U3(){const i=new ge;i.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Zt(i,new We({glslVersion:ze,vertexShader:I3,fragmentShader:D3,depthWrite:!1,depthFunc:ha,uniforms:{...Nt,uDrift:{value:new Ht},uCirrus:{value:.4},uMoon:{value:0}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const Lo=`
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
`;function sa(i,t){this.x=i,this.y=t}sa.prototype={clone(){return new sa(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){const t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){const t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){const i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){const t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){const e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),a=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:sa};sa.convert=function(i){if(i instanceof sa)return i;if(Array.isArray(i))return new sa(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new sa(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const N3=14,Ai=16384,$n=8;class Es{constructor(t){this.city=t;const{ring:e,corner:n}=t;for(let s=0;s+1<e.length;s++){let a=1/0,r=-1/0,o=1/0,c=-1/0;for(let l=e[s];l<e[s+1];l++){const h=n[l*2],u=n[l*2+1];a=Math.min(a,h),r=Math.max(r,h),o=Math.min(o,u),c=Math.max(c,u)}for(let l=Math.floor(o/Es.B);l<=Math.floor(c/Es.B);l++)for(let h=Math.floor(a/Es.B);h<=Math.floor(r/Es.B);h++){const u=(l+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(s)}}}bins=new Map;static B=Ai/64;ringOf(t){const{ring:e,corner:n}=this.city,s=[];for(let a=e[t];a<e[t+1];a++)s.push([n[a*2],n[a*2+1]]);return s}at(t,e,n){for(const s of this.bins.get((Math.floor(e/Es.B)+64)*256+Math.floor(t/Es.B)+64)??[]){if(n>this.city.rows[s*$n+1]||n<this.city.rows[s*$n])continue;const{ring:a,corner:r}=this.city;let o=!1;for(let c=a[s],l=a[s+1]-1;c<a[s+1];l=c++){const h=r[c*2],u=r[c*2+1],f=r[l*2],d=r[l*2+1];u>e!=d>e&&t<(f-h)*(e-u)/(d-u)+h&&(o=!o)}if(o)return s}return-1}}const jt=2**N3,ho=256,Xa=8,mh=i=>Math.max(0,Math.min(Xa-1,Math.floor(i/Ai*Xa))),Lm=1500,km=260,F3=i=>Lm+km*i,O3=Gt+Qn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${ho}, b / ${ho});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${Lm.toFixed(1)} + ${km.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) + (vert.z - 1.0) * 0.1 * up : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,z3=Gt+ln+Lo+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  vec3 look = n;
  if (n.y > 0.98) look = n = vec3(0.0, 1.0, 0.0); else if (n.y > 0.3) n = vec3(0.0, 1.0, 0.0); else look = n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  stand(vP, look); float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  // from far off its lit rooms and the street at its foot are in the same pixel as its roof
  o = film(air(facade(vW, n, look, normalize(vP), vCol, vKind, px) + LAMP * uHour.y * 0.018 * smoothstep(1200.0, 6000.0, length(vP)), vP));
}`;class B3{constructor(t,e,n=5600){this.jobs=t,this.regions=e,this.far=n}group=new fn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,e,n){this.wanting=0,this.triangles=0;const s=[];for(const[a,r]of[[t.at,this.far],[n,this.far*.7]]){const o=Je(a.lon),c=Ye(a.lat),l=r/t.k;for(let h=Math.max(0,Math.floor((c-l)*jt));h<=Math.min(jt-1,Math.floor((c+l)*jt));h++)for(let u=Math.floor((o-l)*jt);u<=Math.floor((o+l)*jt);u++){const f=(u%jt+jt)%jt,d=`${f}/${h}`;let g=this.tiles.get(d);const v=tr*Math.cos(yn((h+.5)/jt)*Math.PI/180)/jt;g??={x:f,y:h,key:d,city:null,plans:null,mesh:null,rows:null,own:new Map,bins:[],first:null,reach:new Float32Array(0),born:0,unit:v/Ai,width:v,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&a===t.at)&&(this.tiles.set(d,g),g.city||(this.wanting++,!g.asked&&e>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((a,r)=>a.dist-r.dist);for(const a of s){if(this.asking>=4)break;this.load(a,e)}for(const a of this.tiles.values()){if(a.dist=this.distance(a,t),!a.asked&&a.dist>this.far+a.width*1.6){this.drop(a);continue}const r=a.mesh;if(!r||!a.city)continue;a.born||(a.born=e);let o=0,c=a.reach.length;for(;o<c;){const f=o+c>>1;a.reach[f]>a.dist?o=f+1:c=f}const l=o?a.city.ends[o-1]:0;if(r.visible=l>0&&a.dist<this.far,!r.visible)continue;r.geometry.setDrawRange(0,l),this.triangles+=l/3,t.place(r,{mx:a.x/jt,my:a.y/jt,alt:0,k:a.width*jt});const h=r.material.uniforms,u=Math.min(1,(e-a.born)/1.4);h.uFar.value=Nt.uCity.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,e){const n=e.k/jt,s=ci((t.x+.5)/jt-e.mx)*e.k,a=((t.y+.5)/jt-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(a)-n/2))}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.regions(t.x/jt,t.y/jt,(t.x+1)/jt,(t.y+1)/jt),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:n})).city;t.city=s,t.plans=new Es(s),t.first=s.rows.slice(),s.own.forEach((a,r)=>{const o=t.own.get(a);o?o.push(r):t.own.set(a,[r])}),t.bins=Array.from({length:Xa*Xa},()=>[]);for(const[a,r]of t.own)t.bins[mh(s.rows[r[0]*$n+3])*Xa+mh(s.rows[r[0]*$n+2])].push(a);if(t.reach=Float32Array.from(s.ids,(a,r)=>F3(s.rows[r*$n+1]-s.rows[r*$n])),s.ids.length){const a=new ge,r=Math.max(1,Math.ceil(s.ids.length*2/ho)),o=new Float32Array(ho*r*4);o.set(s.rows),s.rows=o,a.setAttribute("vert",new ee(s.vert,4)),a.setIndex(new ee(s.idx,1));let c=1/0,l=-1/0;for(let h=0;h<s.ids.length;h++)c=Math.min(c,s.rows[h*$n]),l=Math.max(l,s.rows[h*$n+1]);a.boundingSphere=new ga(new B(t.width/2,(c+l)/2,t.width/2),Math.hypot(t.width*.8,(l-c)/2+20)),t.rows=new rs(o,ho,r,li,ki),t.rows.needsUpdate=!0,t.mesh=new Zt(a,new We({glslVersion:ze,vertexShader:O3,fragmentShader:z3,uniforms:{...Nt,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+o.byteLength}this.onTile(t.key)}catch(n){t.failed=e+5,console.warn(`city ${t.key}:`,n.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(Je(t.lon)*jt)}/${Math.floor(Ye(t.lat)*jt)}`}at(t){const e=Je(t.lon)*jt,n=Ye(t.lat)*jt,s=Math.floor(e),a=Math.floor(n),r=e-s,o=n-a,c=.06;for(const l of o<c?[0,-1]:o>1-c?[0,1]:[0])for(const h of r<c?[0,-1]:r>1-c?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%jt+jt)%jt}/${a+l}`),f=u?.plans?.at((r-h)*Ai,(o-l)*Ai,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,e,n,s){const a=[];for(let r=Math.floor(e*jt);r<=Math.floor(s*jt);r++)for(let o=Math.floor(t*jt);o<=Math.floor(n*jt);o++){const c=this.tiles.get(`${(o%jt+jt)%jt}/${r}`),l=c?.city;if(!c||!l)continue;const h=(u,f)=>mh((u*jt-f)*Ai);for(let u=h(e,r);u<=h(s,r);u++)for(let f=h(t,o);f<=h(n,o);f++)for(const d of c.bins[u*Xa+f]){const g=c.own.get(d),v=g[0]*$n,m=(c.x+l.rows[v+2]/Ai)/jt,p=(c.y+l.rows[v+3]/Ai)/jt;if(m<t||m>=n||p<e||p>=s)continue;const w=Math.min(...g.map(y=>l.base[y])),x=g.map(y=>({ring:c.plans.ringOf(y).map(([b,S])=>[(c.x+b/Ai)/jt,(c.y+S/Ai)/jt]),foot:l.rows[y*$n],top:l.rows[y*$n+1]})).filter(y=>y.top>w+1&&y.top>y.foot);x.length&&a.push({id:`${c.key}#${d}`,parts:x,ground:w})}}return a}paint(t,e){const n=this.tiles.get(t),s=n?.own.get(e)?.[0];if(!n?.city||s===void 0)return null;const a=n.city.rows,r=s*$n,o=a[r+4];return{col:[(o>>16)/255,(o>>8&255)/255,(o&255)/255],kind:a[r+7],x:n.x/jt,y:n.y/jt,unit:n.width*jt,base:a[r+5]}}write(t,e,n){const s=t.city;for(const a of t.own.get(e)??[]){const r=a*$n,[o,c]=n(t.first[r],t.first[r+1],s.base[a]);s.rows[r]=o,s.rows[r+1]=c}t.rows&&(t.rows.needsUpdate=!0)}hide(t,e){const n=this.tiles.get(t);n?.city&&(n.hidden.add(e),this.write(n,e,(s,a,r)=>[r-40,r-40]))}cut(t,e,n){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(e),this.write(s,e,(a,r,o)=>n<o+1||n<=a?[o-40,o-40]:[a,Math.min(r,n)]))}isHidden(t,e){return!!this.tiles.get(t)?.hidden.has(e)}static geo(t,e,n){return{lon:vi(t),lat:yn(e),alt:n}}}const Nu=256,Pl=(i,t,e)=>{let n=Math.imul(i,1597334677)^Math.imul(t,-482951495)^Math.imul(e,668265263);return n=Math.imul(n^n>>>15,-2048144777),n=Math.imul(n^n>>>13,-1028477379),((n^n>>>16)>>>0)/4294967296},fr=(i,t)=>(i%t+t)%t;function Vd(i,t,e,n){const s=Math.floor(i),a=Math.floor(t),r=i-s,o=t-a,c=r*r*r*(r*(r*6-15)+10),l=o*o*o*(o*(o*6-15)+10),h=(u,f)=>Pl(fr(s+u,e),fr(a+f,e),n);return(h(0,0)*(1-c)+h(1,0)*c)*(1-l)+(h(0,1)*(1-c)+h(1,1)*c)*l}function Wd(i,t,e,n){const s=Math.floor(i),a=Math.floor(t);let r=9;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){const l=fr(s+c,e),h=fr(a+o,e),u=s+c+.1+.8*Pl(l,h,n)-i,f=a+o+.1+.8*Pl(l,h,n+1)-t,d=.45+.55*Pl(l,h,n+2);r=Math.min(r,Math.hypot(u,f)/d)}return Math.max(0,1-r)}function H3(){const i=Nu,t=new Float32Array(i*i),e=new Uint8Array(i*i*4),n=new Float32Array(i*i),s=new Float32Array(i*i);for(let u=0;u<i;u++)for(let f=0;f<i;f++){const d=f/i,g=u/i;let v=0,m=1,p=0,w=1;for(const x of[5,11,23,47,95]){const y=1-Math.abs(2*Vd(d*x+.3,g*x+.7,x,x)-1),b=y*y*w;v+=b*m,w=Math.min(1,.35+1.1*y),m*=.52}m=.5;for(const x of[4,9,19,41,83])p+=m*Vd(d*x,g*x,x,x+200),m*=.62;t[u*i+f]=v,n[u*i+f]=p,s[u*i+f]=Math.max(Wd(d*19,g*19,19,7),.75*Wd(d*37,g*37,37,17))}const a=u=>{let f=0,d=0;for(const g of u)f+=g;f/=u.length;for(const g of u)d+=(g-f)**2;return[f,Math.sqrt(d/u.length)]},[r,o]=a(n),[c,l]=a(s),h=u=>Math.max(0,Math.min(255,Math.round(u)));for(let u=0;u<i;u++)for(let f=0;f<i;f++){const d=u*i+f,g=(v,m)=>t[fr(u+m,i)*i+fr(f+v,i)];e[d*4]=h(128+(g(1,0)-g(-1,0))*330),e[d*4+1]=h(128+(g(0,1)-g(0,-1))*330),e[d*4+2]=h(128+(n[d]-r)/o*46),e[d*4+3]=h(128+(s[d]-c)/l*46)}return e}const Im={spruce:{h:17,r:2.7,y:"fall",c:3033648},fir:{h:34,r:4,y:"fall",c:2902572},pine:{h:18,r:3.1,y:"fall",c:4612154},ponderosa:{h:24,r:3.5,y:"fall",c:5005880},larch:{h:18,r:2.7,y:"fall",c:7176256},birch:{h:14,r:2.6,y:"fall",c:7178818},aspen:{h:15,r:2.3,y:"fall",c:7639626},oak:{h:14,r:5,y:"fall",c:5073711},beech:{h:21,r:4.4,y:"fall",c:5403700},cypress:{h:14,r:1.2,y:"fall",c:2834472},stonepine:{h:14,r:4.8,y:"fall",c:4678970},olive:{h:5.5,r:2.7,y:"fall",c:7766876},acacia:{h:8,r:5.2,y:"fall",c:7306303},baobab:{h:15,r:5.4,y:"fall",c:6845500},jungle:{h:25,r:4.8,y:"fall",c:3495978},emergent:{h:43,r:9,y:"fall",c:4154160},junglepalm:{h:15,r:3.4,y:"fall",c:5075508},datepalm:{h:13,r:3.6,y:"fall",c:6650440},mangrove:{h:8,r:3.6,y:"fall",c:4153134},eucalypt:{h:19,r:4.2,y:"fall",c:6846284},saguaro:{h:8,r:1.1,y:"fall",c:5795912},joshua:{h:5.5,r:2.2,y:"fall",c:7107656},juniper:{h:4.6,r:2.1,y:"fall",c:5004346},krummholz:{h:1.9,r:2.2,y:"flat",c:3426607},baldcypress:{h:21,r:3.2,y:"fall",c:6123584},bamboo:{h:10,r:2.4,y:"fall",c:7178810},treefern:{h:6,r:2.8,y:"fall",c:4943918},thorn:{h:4.6,r:2.4,y:"fall",c:7041092},snag:{h:10,r:.9,y:"fall",c:8747628},sage:{h:1.1,r:.9,y:"flat",c:8751728},creosote:{h:1.8,r:1.1,y:"flat",c:6713404},shrub:{h:2.4,r:1.6,y:"flat",c:5071668},ocotillo:{h:4,r:1.3,y:"flat",c:7043652},cholla:{h:1.6,r:.8,y:"flat",c:9869922},agave:{h:1,r:.8,y:"flat",c:8031340},fern:{h:.9,r:.9,y:"flat",c:5537850},palmetto:{h:1.6,r:1.3,y:"flat",c:6258242},heather:{h:.5,r:.8,y:"flat",c:7232092},spinifex:{h:.9,r:.9,y:"flat",c:10525274},vine:{h:1.7,r:1,y:"flat",c:6258744},boulder:{h:1.5,r:1.3,y:"kick",c:9275002},slab:{h:2.2,r:1.9,y:"kick",c:9732974},scree:{h:.7,r:1.6,y:"kick",c:9077624},termite:{h:2.6,r:.9,y:"kick",c:10119748},log:{h:.6,r:2.6,y:"kick",c:7628634},tuft:{h:.6,r:.45,y:"flat",c:9211984},tallgrass:{h:1.3,r:.6,y:"flat",c:10130770},reeds:{h:2.3,r:.6,y:"flat",c:8358474},flowers:{h:.45,r:.45,y:"flat",c:8228936},wheat:{h:.9,r:.8,y:"flat",c:12626016},corn:{h:2.4,r:.7,y:"flat",c:7178812},rice:{h:.8,r:.7,y:"flat",c:8823626}},Qs=Object.keys(Im);Object.fromEntries(Qs.map((i,t)=>[i,t]));const G3="What grows: RESOLVE Ecoregions 2017, CC BY 4.0",V3=0,Na=1,gh=2,qd=3,pl=4,Dn=5,W3={spruce:Na,fir:Na,pine:Na,ponderosa:Na,larch:Na,baldcypress:Na,junglepalm:gh,datepalm:gh,treefern:gh,cypress:qd,saguaro:qd,acacia:pl,stonepine:pl,baobab:pl,emergent:pl,juniper:Dn,joshua:Dn,krummholz:Dn,sage:Dn,creosote:Dn,shrub:Dn,ocotillo:Dn,cholla:Dn,agave:Dn,palmetto:Dn,heather:Dn,mangrove:Dn,bamboo:Dn,spinifex:Dn},q3=new Set(["larch","birch","aspen","oak","beech","baldcypress"]),$3=i=>{const t=i/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},X3=`
// its leaves' colour, and how wide it is to its height
const vec4 PLANT[${Qs.length}] = vec4[${Qs.length}](${Qs.map(i=>{const t=Im[i];return`vec4(${[16,8,0].map(e=>($3(t.c>>e&255)*.72).toFixed(4)).join(", ")}, ${(t.r/t.h).toFixed(3)})`}).join(", ")});
// its form, and 8 more if it is bare in winter
const int FORM[${Qs.length}] = int[${Qs.length}](${Qs.map(i=>(W3[i]??V3)+(q3.has(i)?8:0)).join(", ")});
`;function Y3(i,t){const e=(t+(i<0?6:0))%12,n=Math.abs(i),s=Math.max(0,Math.min(1,(n-29)/9)),a=Math.max(0,Math.min(1,(48-n)/20)),r=(h,u,f)=>Math.max(0,Math.min(1,(h-u)/(f-u))),o=9+a,c=4.4-a,l=e>7?r(e,o+.9,o+1.8):1-r(e,c-.6,c+.3);return[s*(e>7?r(e,o,o+.8):e<c?1:0),s*l]}const j3=1,K3=2,Z3=3,J3=4,$d=5,Q3=10,tS=13,Fu=32,vh=40,Dm=64,xh=3.3,eS=[[.2,.2,.18],[.235,.225,.205],[.072,.118,.034],[.05,.07,.026],[.33,.3,.26],[.06,.15,.038],[.055,.135,.125],[.52,.44,.31],[.27,.205,.14],[.088,.088,.092],[.17,.15,.135],[.26,.235,.2],[.24,.22,.2],[.012,.05,.07],[.3,.16,.1],[.3,.265,.21]],nS=[.066,.067,.071],iS=[.31,.3,.28],Xd=16,yh=i=>`vec3(${i.map(t=>t.toFixed(4)).join(", ")})`,Um=`
const vec3 KINDS[16] = vec3[16](${eS.map(yh).join(", ")});
const vec3 ASPHALT = ${yh(nS)}, WALK = ${yh(iS)};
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
  float hd = float(lanes) * ${(xh/2).toFixed(2)}, lane = (a + hd) / ${xh.toFixed(1)}, soft = 1.0 - smoothstep(0.4, 2.0, px);
  if (abs(a) < hd) c *= 1.0 + soft * (0.10 * cos((lane - 0.5) * 12.566) - 0.02);
  if (px > 1.6) return c;
  float white = 0.0, gold = 0.0, i = floor(lane + 0.5), x = (lane - i) * ${xh.toFixed(1)}, fade = 1.0 - smoothstep(0.7, 1.6, px);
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
`,Ya=1024,ml=512,Zi=4,Nm=14,be=2**Nm,Ji=32,sS=2300,aS=900,Fa=1e3,Ss=1100,Fm=`
uniform float uFront;
float grown(vec3 at, float rank, float near, float far) {
  float d = length(at), to = near + (far - near) * pow(1.0 - rank, 2.2);
  float g = clamp((to - d) / (0.16 * to + 25.0), 0.0, 1.0) * clamp((uFront - length(at.xz)) / 220.0, 0.0, 1.0);
  float b = g - 1.0; return g <= 0.0 ? 0.0 : 1.0 + 2.3 * b * b * b + 1.3 * b * b;
}`,wh=Gt+Qn+Fm+X3+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFar, uTime; uniform vec2 uLeaves;
in vec3 position; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow; flat out vec3 vLeaves; out float vLeaf;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; int id = int(how.z * 255.0 + 0.5), form = FORM[id] & 7; vec4 its = PLANT[id]; float g = grown(o, how.x, 420.0, uFar * (form == 5 ? 0.6 : 1.0)), h = at.w, seed = how.w, d = length(o), R = h * its.w * (0.88 + 0.26 * seed);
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
  float sway = 0.012 * h * u * u * sin(uTime * 1.3 + seed * 30.0 + o.x * 0.02);
  vec3 q = vec3(c.x * r + sway, y, c.y * r) * g; vQ = vec3(c.x * r, y, c.y * r) + seed * 60.0; vLeaf = position.z; vHow = vec4(form == 2 ? 1.0 : 0.0, down, seed, h);
  vec3 p = bend(o + q); vP = p; vN = n; gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,Yd=Gt+ln+`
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
}`,Mh=Gt+Qn+Fm+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position, normal; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; float g = grown(o, how.x, 420.0, ${Ss.toFixed(1)}), c = cos(at.w), s = sin(at.w), kind = floor(how.z * 255.0 + 0.5);
  vec3 q = position; if (kind > 0.5 && kind < 1.5) q *= vec3(1.25, 1.45, 1.08); q *= 0.94 + 0.12 * how.w;
  vec3 p = bend(o + vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c) * g); vP = p; vQ = position; vHow = vec4(how.y, kind, how.w, how.x); vN = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,_h=Gt+ln+`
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
}`,jd=Gt+Qn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFront, uFar; in vec3 position; in vec4 road; out vec3 vP, vW; out vec3 vA; flat out int vCode;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float up = clamp((uFront - length(p.xz)) / 500.0, 0.0, 1.0) * (1.0 - smoothstep(0.84, 0.99, length(p) / uFar)); up = up * up * (3.0 - 2.0 * up);
  p.y -= (1.0 - up) * 70.0; p = bend(p); vP = p; vW = position; vA = road.xyw; vCode = int(road.z + 0.5);
  gl_Position = up > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,Kd=Gt+ln+Lo+Um+`
in vec3 vP, vW, vA; flat in int vCode; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy) + 1e-9); if (dot(n, vP) > 0.0) n = -n; float px = max(length(dx), length(dy)); vec3 c; stand(vP, n);
  if (vCode >= ${Dm}) { c = painted(asphalt(vW.xz, px), vA.x, vA.z, vA.y, vCode, px); }
  else if (vCode == ${Fu}) c = rails(vec3(0.15, 0.135, 0.12), vA.x, vA.y, px);
  else { float fine = 1.0 - smoothstep(0.2, 1.4, px); c = vec3(0.29, 0.28, 0.265) * (0.86 + 0.22 * noise(vec2(vA.y * 0.12, vW.y * 0.3)) + 0.16 * fine * (noise(vec2(vA.y * 1.4, vW.y * 2.0)) - 0.5)); c *= 1.0 - 0.3 * fine * band(vA.y / 12.0, 0.0, 0.02, px / 12.0); }
  // its lamps, what they come to between them
  o = film(air(c * (light(n) + LAMP * uHour.y * 3.2 * max(n.y, 0.0)), vP));
}`;function Zd(i,t){const e=[],n=[],s=(r,o)=>{for(let c=0;c+1<o;c++)for(let l=0;l<i;l++){const h=r+c*(i+1)+l,u=h+i+1;n.push(h,u,h+1,h+1,u,u+1)}};for(const[r,o]of[[1,t],[0,2]]){const c=e.length/3;for(let l=0;l<o;l++)for(let h=0;h<=i;h++)e.push(h/i,l/(o-1),r);s(c,o)}const a=new ge;return a.setAttribute("position",new ae(e,3)),a.setIndex(n),a}function rS(){const i=[],t=[],e=[],n=(a,r,o,c,l,h=a,u=r,f=l)=>{const d=[[a,o,-l],[r,o,-l],[r,o,l],[a,o,l],[h,c,-f],[u,c,-f],[u,c,f],[h,c,f]];for(const[g,v,m,p,w]of[[4,7,6,5,[0,1,0]],[0,4,5,1,[0,0,-1]],[2,6,7,3,[0,0,1]],[1,5,6,2,[1,0,0]],[3,7,4,0,[-1,0,0]]]){const x=i.length/3;for(const y of[g,v,m,p])i.push(...d[y]),t.push(...w);e.push(x,x+1,x+2,x,x+2,x+3)}};n(-2.25,2.25,.22,.92,.9),n(-1.7,.95,.92,1.46,.84,-1.2,.3,.7);const s=new ge;return s.setAttribute("position",new ae(i,3)),s.setAttribute("normal",new ae(t,3)),s.setIndex(e),s}const oS=[[-11,49.5,2,61],[122,24,146,46],[112,-44,180,-10],[68,5,90,36],[16,-35,41,-15],[97,1,106,21],[29,-12,42,5]];class lS{constructor(t,e){this.jobs=t,this.regions=e,this.none=new rs(new Uint8Array(4),1,1),this.none.needsUpdate=!0,this.carAt.setUsage(or),this.carHow.setUsage(or),this.cars=new Zt(this.instanced(this.car,this.carAt,this.carHow),this.material(Mh,_h,{value:1e9})),this.cars.frustumCulled=!1,this.group.add(this.cars)}group=new fn;none;gold={value:1};reach={value:2800};tiles=new Map;near=Zd(8,7);far=Zd(5,5);car=rS();cars;carAt=new Rn(new Float32Array(Fa*4),4);carHow=new Rn(new Uint8Array(Fa*4),4,!0);asking=0;left=!1;cabs=!1;wanting=0;bytes=0;moving=0;ms=[];plenty=1;material(t,e,n,s=zi){return new We({glslVersion:ze,vertexShader:t,fragmentShader:e,side:s,uniforms:{...Nt,uFront:n,uFar:this.reach,uGold:this.gold}})}instanced(t,e,n){const s=new Os;s.index=t.index;for(const a of Object.keys(t.attributes))s.setAttribute(a,t.getAttribute(a));return s.setAttribute("at",e),s.setAttribute("how",n),s.instanceCount=0,s}distance(t,e){const n=e.k/be,s=ci((t.x+.5)/be-e.mx)*e.k,a=((t.y+.5)/be-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(a)-n/2))}update(t,e,n,s){this.wanting=0;const a=this.reach.value,r=[],{lon:o,lat:c}=t.at;if(this.gold.value=o<-30?1:0,this.left=oS.some(([l,h,u,f])=>o>l&&o<u&&c>h&&c<f),this.cabs=o>-74.05&&o<-73.85&&c>40.68&&c<40.9,s<sS&&s>-500)for(const[l,h]of[[t.at,a],[n,a*.5]]){const u=Je(l.lon),f=Ye(l.lat),d=h/t.k;for(let g=Math.max(0,Math.floor((f-d)*be));g<=Math.min(be-1,Math.floor((f+d)*be));g++)for(let v=Math.floor((u-d)*be);v<=Math.floor((u+d)*be);v++){const m=(v%be+be)%be,p=`${m}/${g}`;let w=this.tiles.get(p);if(!w){if(w={x:m,y:g,key:p,width:tr*Math.cos(yn((g+.5)/be)*Math.PI/180)/be,s:null,field:null,mean:null,deck:null,chunks:[],bins:new Map,born:0,dist:0,asked:!1,failed:0,mats:[],bytes:0,lines:[],front:{value:0},low:0,high:0},w.dist=this.distance(w,t),l===t.at&&w.dist>a)continue;this.tiles.set(p,w)}w.s||(this.wanting++,!w.asked&&e>w.failed&&!r.includes(w)&&r.push(w))}}r.sort((l,h)=>this.distance(l,t)-this.distance(h,t));for(const l of r){if(this.asking>=2)break;this.load(l,e)}for(const l of this.tiles.values()){if(l.dist=this.distance(l,t),!l.asked&&l.dist>a+l.width){this.drop(l);continue}if(!l.s)continue;l.born||(l.born=e),l.front.value=Math.max(0,l.dist-100)+(e-l.born)*aS;const h={mx:l.x/be,my:l.y/be,alt:0,k:l.width*be};l.deck&&(l.deck.visible=l.dist<a,t.place(l.deck,h));const u=ci(h.mx-t.mx)*t.k,f=(h.my-t.my)*t.k,d=l.width/Zi/2;for(const g of l.chunks){const v=Math.hypot(Math.max(0,Math.abs(u+g.x)-d),Math.max(0,s-40),Math.max(0,Math.abs(f+g.z)-d));if(g.trees){const m=this.count(g.ranks,v,420,a);if(g.trees.visible=m>0,m){const p=g.trees.geometry,w=v<500?this.near:this.far;p.index!==w.index&&(p.index=w.index,p.setAttribute("position",w.getAttribute("position"))),p.instanceCount=m,t.place(g.trees,h)}}if(g.cars){const m=this.count(g.carRanks,v,420,Ss);g.cars.visible=m>0,m&&(g.cars.geometry.instanceCount=m,t.place(g.cars,h))}}}this.drive(t,e,s)}count(t,e,n,s){if(e>=s)return 0;const a=(e<=n?1:1-((e-n)/(s-n))**(1/2.2))*255*this.plenty;let r=0,o=t.length;for(;r<o;){const c=r+o>>1;t[c]<=a?r=c+1:o=c}return r}drive(t,e,n){let s=0;const a=this.carAt.array,r=this.carHow.array;if(n<Ss)for(const o of this.tiles.values()){if(!o.s||o.dist>Ss||s>=Fa)continue;const c=ci(o.x/be-t.mx)*t.k,l=(o.y/be-t.my)*t.k,h=t.k/(o.width*be);for(let u=0;u<o.lines.length&&s<Fa;u++){const{r:f,s:d,box:g}=o.lines[u],v=f.p,m=d.length,p=d[m-1],w=Math.floor(p/f.gap);if(!w)continue;const x=Math.max(0,g[0]*h+c,-(g[2]*h+c)),y=Math.max(0,g[1]*h+l,-(g[3]*h+l)),b=x*x+y*y+n*n;if(b>Ss*Ss)continue;const S=b<=420*420?255:255*(1-((Math.sqrt(b)-420)/(Ss-420))**(1/2.2)),E=p/w;for(let R=0;R<f.lanes&&s<Fa;R++){const _=(R+.5)*3.3-f.hd,M=!f.one&&(f.lanes===1?!1:_<0!==this.left),T=e*f.v*(.85+.3*((u*7+R*13)%10/10))*(M?-1:1)+u*37.3+R*11.9,P=Math.floor(T/E),k=T-P*E;for(let N=0;N<w&&s<Fa;N++){const H=((N-P)%w+w)%w,F=(Math.imul(H+1,2654435761)^Math.imul(u+3,1597334677)^Math.imul(R+5,951274213))>>>0,z=F>>>8&255;if(z>S||(F&255)>235-60*(1-this.plenty))continue;const U=k+N*E;let W=1,X=m-1;for(;W<X;){const mt=W+X>>1;d[mt]<U?W=mt+1:X=mt}const J=Math.max(.01,d[W]-d[W-1]),ut=Math.min(1,(U-d[W-1])/J),ht=W*3-3,Lt=(v[ht+3]-v[ht])/J,yt=(v[ht+5]-v[ht+2])/J,Y=(v[ht]+(v[ht+3]-v[ht])*ut-yt*_)*h+c,Q=(v[ht+2]+(v[ht+5]-v[ht+2])*ut+Lt*_)*h+l,dt=420+(Ss-420)*(1-z/255)**2.2;if(Y*Y+Q*Q+n*n>dt*dt)continue;const At=Math.min(1,Math.min(U,p-U)/14);a[s*4]=Y,a[s*4+1]=v[ht+1]+(v[ht+4]-v[ht+1])*ut-t.alt+.05-(1-At)*2.2,a[s*4+2]=Q,a[s*4+3]=Math.atan2(yt,Lt)+(M?Math.PI:0),r[s*4]=z,r[s*4+1]=F>>>15&255,r[s*4+2]=this.cabs&&(F>>>23&7)<3?2:(F>>>26)%8===0?1:0,r[s*4+3]=F>>>3&255,s++}}}}this.moving=s,this.cars.geometry.instanceCount=s,this.cars.visible=s>0,s&&(this.carAt.needsUpdate=this.carHow.needsUpdate=!0)}async load(t,e){t.asked=!0,this.asking++;let n=0;try{const s=await this.jobs.ask({do:"street",x:t.x,y:t.y,regions:await this.regions(t.x/be,t.y/be,(t.x+1)/be,(t.y+1)/be)}),a=s.street;this.ms.push(s.ms??0),t.field=new rs(a.field,Ya,Ya),t.field.needsUpdate=!0,t.mean=new rs(a.mean,ml,ml),t.mean.generateMipmaps=!0,t.mean.minFilter=gi,t.mean.magFilter=Re,t.mean.anisotropy=4,t.mean.needsUpdate=!0;for(const h of[t.field,t.mean])h.onUpdate=()=>{h.image={data:null,width:h.image.width,height:h.image.height},h.onUpdate=null};n+=Ya*Ya*4+Math.round(ml*ml*16/3);const r=this.material(wh,Yd,t.front,Ne),o=this.material(Mh,_h,t.front),c=this.material(jd,Kd,t.front,Ne);if(t.mats=[r,o,c],a.deck){const h=new ge;h.setAttribute("position",new ee(a.deck.pos,3)),h.setAttribute("road",new ee(a.deck.road,4)),h.setIndex(new ee(a.deck.idx,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=80,t.deck=new Zt(h,c),this.group.add(t.deck),n+=a.deck.pos.byteLength+a.deck.road.byteLength+a.deck.idx.byteLength,t.low=1/0,t.high=-1/0;for(let u=0;u<a.spans.length;u+=7){const f=a.spans,d=f[u+6],g=v=>Math.max(0,Math.min(Ji-1,Math.floor(v/t.width*Ji)));t.low=Math.min(t.low,f[u+1],f[u+4]),t.high=Math.max(t.high,f[u+1],f[u+4]);for(let v=g(Math.min(f[u+2],f[u+5])-d);v<=g(Math.max(f[u+2],f[u+5])+d);v++)for(let m=g(Math.min(f[u],f[u+3])-d);m<=g(Math.max(f[u],f[u+3])+d);m++){const p=t.bins.get(v*Ji+m);p?p.push(u):t.bins.set(v*Ji+m,[u])}}}const l=(h,u,f,d)=>{const g=u?h.ends[u-1]:0,v=h.ends[u];if(v<=g)return[null,new Uint8Array(0)];const m=h.at.slice(g*4,v*4),p=h.how.slice(g*4,v*4),w=this.instanced(f,new Rn(m,4),new Rn(p,4,!0));let x=1/0,y=-1/0;for(let E=1;E<m.length;E+=4)x=Math.min(x,m[E]),y=Math.max(y,m[E]);const b=t.width/Zi;w.boundingSphere=new ga(new B((u%Zi+.5)*b,(x+y)/2+6,(Math.floor(u/Zi)+.5)*b),Math.hypot(b*.71,(y-x)/2+16)+12);const S=new Zt(w,d);return S.visible=!1,this.group.add(S),n+=m.byteLength+p.byteLength,[S,Uint8Array.from({length:v-g},(E,R)=>p[R*4])]};for(let h=0;h<Zi*Zi;h++){const[u,f]=l(a.trees,h,this.far,r),[d,g]=l(a.parked,h,this.car,o),v=t.width/Zi;t.chunks.push({trees:u,cars:d,ranks:f,carRanks:g,x:(h%Zi+.5)*v,z:(Math.floor(h/Zi)+.5)*v})}t.lines=a.runs.map(h=>{const u=h.p.length/3,f=new Float32Array(u),d=[1/0,1/0,-1/0,-1/0];for(let g=0;g<u;g++){const v=h.p[g*3],m=h.p[g*3+2];g&&(f[g]=f[g-1]+Math.hypot(v-h.p[g*3-3],m-h.p[g*3-1])),d[0]=Math.min(d[0],v),d[1]=Math.min(d[1],m),d[2]=Math.max(d[2],v),d[3]=Math.max(d[3],m)}return{r:h,s:f,box:d}}),a.field=a.mean=new Uint8Array(0),a.trees=a.parked={at:new Float32Array(0),how:new Uint8Array(0),ends:new Uint32Array(0)},a.deck=null,t.s=a,t.bytes=n,this.bytes+=n}catch(s){t.failed=e+6,console.warn(`street ${t.key}:`,s.message)}finally{t.asked=!1,this.asking--}}drop(t){for(const e of[t.deck,...t.chunks.flatMap(n=>[n.trees,n.cars])])if(e)if(this.group.remove(e),e===t.deck)e.geometry.dispose();else{const n=e.geometry;for(const s of Object.keys(n.attributes))s!=="at"&&s!=="how"&&n.deleteAttribute(s);n.index=null,n.dispose()}this.bytes-=t.bytes,t.field?.dispose(),t.mean?.dispose();for(const e of t.mats)e.dispose();this.tiles.delete(t.key)}of(t,e,n){const s=2**(t-Nm),a=this.tiles.get(`${Math.floor(e/s)}/${Math.floor(n/s)}`);return a?.s&&a.field?{field:a.field,mean:a.mean,at:[e/s%1,n/s%1,1/s],front:a.front.value}:null}at(t){const e=Je(t.lon)*be,n=Ye(t.lat)*be,s=this.tiles.get(`${Math.floor(e)}/${Math.floor(n)}`);if(!s?.s||!s.deck||t.alt>s.high+1.2||t.alt<s.low-2)return!1;const a=(e-s.x)*s.width,r=(n-s.y)*s.width,o=s.s.spans;for(const c of s.bins.get(Math.min(Ji-1,Math.floor(r/s.width*Ji))*Ji+Math.min(Ji-1,Math.floor(a/s.width*Ji)))??[]){const l=o[c+3]-o[c],h=o[c+5]-o[c+2],u=Math.max(0,Math.min(1,((a-o[c])*l+(r-o[c+2])*h)/Math.max(.01,l*l+h*h)));if(Math.hypot(a-o[c]-l*u,r-o[c+2]-h*u)<o[c+6]&&Math.abs(o[c+1]+(o[c+4]-o[c+1])*u-.3-t.alt)<1.2)return!0}return!1}ready(t){return!!this.tiles.get(`${Math.floor(Je(t.lon)*be)}/${Math.floor(Ye(t.lat)*be)}`)?.s}get count_(){let t=0;for(const e of this.tiles.values())e.s&&t++;return{tiles:t,bytes:this.bytes,moving:this.moving}}warm(){const t=new Rn(new Float32Array([0,0,-50,5]),4),e=new Rn(new Uint8Array(4),4,!0),n=(a,r,o)=>{const c=this.instanced(a,t,e);return c.instanceCount=1,new Zt(c,this.material(r,o,{value:1e9},r===wh?Ne:zi))},s=new ge;return s.setAttribute("position",new ae([0,0,-50,1,0,-50,0,1,-50],3)),s.setAttribute("road",new ae(new Float32Array(12),4)),[n(this.near,wh,Yd),n(this.car,Mh,_h),new Zt(s,this.material(jd,Kd,{value:1e9},Ne))]}}const An=32,Ou=64,uo=Ou+2;function cS(){const i=An+1,t=[];for(let e=0;e<An;e++)t.push(e);for(let e=0;e<An;e++)t.push(e*i+An);for(let e=An;e>0;e--)t.push(An*i+e);for(let e=An;e>0;e--)t.push(e*i);return t}function hS(){const i=An+1,t=[],e=cS();for(let n=0;n<An;n++)for(let s=0;s<An;s++){const a=n*i+s,r=a+1,o=a+i,c=o+1;t.push(a,o,r,r,o,c)}return e.forEach((n,s)=>{const a=e[(s+1)%e.length],r=i*i+s,o=i*i+(s+1)%e.length;t.push(n,a,r,a,o,r)}),Uint16Array.from(t)}function Jd(i,t,e){const n=An+1,s=Math.max(0,Math.min(An-1e-6,t*An)),a=Math.max(0,Math.min(An-1e-6,e*An)),r=Math.floor(s),o=Math.floor(a),c=s-r,l=a-o,h=o*n+r;return c+l<=1?i[h]+(i[h+1]-i[h])*c+(i[h+n]-i[h])*l:i[h+n+1]+(i[h+n]-i[h+n+1])*(1-c)+(i[h+1]-i[h+n+1])*(1-l)}const Yr=6,Qd=16,tp=1.9,ep=24576,uS=Gt+Qn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh;
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vMorph = max(smoothstep(0.72, 0.98, d / uEyeSplit), uFresh);
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fS=Gt+ln+Lo+Um+`
uniform sampler2D uField, uMean; uniform vec4 uStreetAt; uniform float uFront, uStreetFar;
uniform float uCity; uniform sampler2D uNight; uniform vec3 uNightAt; uniform sampler2D uMap, uUp; uniform vec4 uMapAt, uUpAt; uniform vec2 uCorner; uniform float uSpan; uniform sampler2D uRelief, uReliefUp; uniform vec3 uReliefAt; uniform vec4 uLine; uniform float uSide;
in vec3 vP; in vec2 vUv; in vec2 vSlope; in float vMorph; in float vH; out vec4 o;
// a kind of ground, up close: grass is mown or not, paving is laid
vec3 kindOf(int k, vec2 w, float px) {
  vec3 c = KINDS[k]; float fine = 1.0 - smoothstep(0.2, 0.9, px), mid = 1.0 - smoothstep(1.0, 5.0, px);
  if (k == ${K3} || k == ${Z3} || k == ${$d}) { c *= 1.0 + mid * 0.5 * (noise(w * 0.16) - 0.5) + fine * 0.6 * (noise(w * 2.3) - 0.5); if (k == ${$d}) c *= 1.0 + 0.16 * mid * (step(0.5, fract(w.x / 11.0)) - 0.5); }
  else if (k == ${j3} || k == ${J3}) c *= 1.0 + mid * 0.42 * (h21(floor(w / 13.0)) - 0.5) + mid * 0.24 * (noise(w * 0.21) - 0.5) + fine * 0.18 * (noise(w * 2.9) - 0.5);
  else c *= 1.0 + mid * 0.3 * (noise(w * 0.2) - 0.5) + fine * 0.3 * (noise(w * 1.9) - 0.5);
  return c;
}
// Ground nobody has built on. The photograph says what colour it is, a pixel to ten metres or to thirty; what it is made of is told from that colour, from how
// it leans and how it lies, and drawn from one small picture (grain.ts) at three sizes, each gone before it could shimmer.
struct Land { vec3 c; vec3 n; float plant, wood, stone, white, a, b, e; };
Land wild(vec3 c, vec3 n, vec2 w, float h, float hollow) {
  Land l; float lum = dot(c, vec3(0.3, 0.55, 0.15)), top = max(c.r, max(c.g, c.b)), low = min(c.r, min(c.g, c.b)), sat = (top - low) / (top + 0.02), steep = 1.0 - smoothstep(0.64, 0.86, n.y);
  // here and there a picture has a pixel no ground ever was, blue and green as a neon sign: a bright roof the satellite's colours were not laid square on
  if (h > 2.0) { float odd = smoothstep(0.45, 0.70, sat) * smoothstep(0.06, 0.16, lum) * (1.0 - smoothstep(0.5, 0.75, c.r / (max(c.g, c.b) + 0.001))); c = mix(c, vec3(lum), odd); }
  // a desert is brighter than the camera's red goes: what it lost is told from the other two
  c.r += (max(c.r, min(1.6, c.g * pow(c.g / max(c.b, 0.02), 0.45))) - c.r) * smoothstep(0.80, 0.98, c.r);
  l.white = smoothstep(0.36, 0.56, low) * (1.0 - smoothstep(0.16, 0.32, sat)); l.plant = smoothstep(-0.03, 0.10, (c.g * 1.025 - max(c.r, c.b)) / (top + 0.01)) * (1.0 - l.white); l.wood = l.plant * (1.0 - smoothstep(0.035, 0.085, lum)); l.stone = (1.0 - l.plant * (1.0 - 0.75 * steep)) * (1.0 - l.white);
  // a satellite's picture is developed to be looked at: what is dry in it is twice as yellow as it is
  { float t = max(c.r, max(c.g, c.b)), k = (t - min(c.r, min(c.g, c.b))) / (t + 0.001); c = mix(vec3(t), c, mix(1.0, min(1.0, (0.20 + 0.42 * k) / max(k, 0.01)), 1.0 - l.plant)) * mix(vec3(1.0), vec3(0.84, 0.86, 0.74), smoothstep(0.35, 0.8, k) * (1.0 - l.plant)); }
  // bare rock is grey unless its country is red; leaves are not as yellow as a satellite's picture of them
  float red = smoothstep(1.7, 2.8, c.r / max(c.b, 0.01)); c = mix(c, lum * mix(vec3(1.03, 1.0, 0.94), c / max(lum, 0.003), 0.30 + 0.65 * red), l.stone * (0.30 + 0.55 * steep)); c = mix(c, lum * vec3(0.80, 1.18, 0.62), 0.55 * l.plant);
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
vec3 street(vec3 photo, vec2 uv, vec2 w, float px, inout float water, inout float lamp, out float made) {
  vec4 far = texture(uMean, uv); vec3 c = mix(photo, far.rgb * far.rgb, far.a);
  // from far off a street's lamps are what they come to, wherever it is paved
  // but a square is not lit as a street is, and grass and water are not at all
  lamp = far.a * 0.27 * (1.0 - smoothstep(-0.02, 0.03, max(c.g * 1.02, c.b) - max(c.r, min(c.g, c.b) * 1.02))) * (1.0 - 0.82 * smoothstep(0.17, 0.27, c.r));
  float near = 1.0 - smoothstep(1.2, 3.6, px); made = far.a; { vec3 e = far.rgb * far.rgb - vec3(0.012, 0.050, 0.070); water = far.a * (1.0 - smoothstep(0.0004, 0.002, dot(e, e))); }
  if (near <= 0.0) return c; float laid = 0.0; float lit = 0.0;
  vec2 q = uv * ${Ya}.0 - 0.5; ivec2 b = ivec2(floor(q)); vec2 f = q - vec2(b); int at = (f.x > 0.5 ? 1 : 0) + (f.y > 0.5 ? 2 : 0);
  ivec4 t[4]; float share[4];
  for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i & 1, i >> 1); t[i] = ivec4(texelFetch(uField, clamp(b + o, ivec2(0), ivec2(${Ya-1})), 0) * 255.0 + 0.5); share[i] = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y); }
  // the kerb lies between texels; what is along and across is the nearest's, helped by those that speak of the same road
  float edge = 0.0, wet = 0.0, a = 0.0, s = 0.0, sum = 0.0; vec3 g = vec3(0.0); ivec4 m = t[at];
  for (int i = 0; i < 4; i++) {
    int k = t[i].w; edge += share[i] * float(t[i].x);
    g += share[i] * (k == 0 ? photo : k >= ${vh} ? WALK * (1.0 + 0.16 * (1.0 - smoothstep(0.3, 1.4, px)) * (h21(floor(w / 1.5)) - 0.5)) : kindOf(k == ${Fu} ? ${Q3} : k, w, px)); wet += k == ${tS} ? share[i] : 0.0; laid += k == 0 ? 0.0 : share[i];
    int along = t[i].z - m.z; along += along > 128 ? -256 : along < -128 ? 256 : 0;
    if (k == m.w && abs(t[i].y - m.y) < 28 && abs(along) < 28) { a += share[i] * float(t[i].y); s += share[i] * float(m.z + along); sum += share[i]; }
  }
  edge = edge / 8.0 - ${Xd}.0; a = a / max(sum, 0.01) / 8.0 - ${Xd}.0; s = s / max(sum, 0.01) / 8.0;
  if (m.w >= ${vh}) {
    vec3 r = asphalt(w, px);
    if (m.w >= ${Dm}) r = painted(r, a, abs(a) - edge, s, m.w, px); else r = crossing(r, a, s, px);
    float on = clamp(0.5 - edge / max(px, 0.12), 0.0, 1.0), kerb = stroke(edge - 0.1, 0.12, px) * (1.0 - smoothstep(0.4, 1.4, px));
    g = mix(g, r, on); g = mix(g, vec3(0.42, 0.41, 0.39), kerb * 0.6);
  } else if (m.w == ${Fu}) g = rails(g, a, s, px);
  if (uHour.y > 0.01 && m.w >= ${vh}) {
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
void main() {
  vec3 c = mix(texture(uMap, uMapAt.xy + vUv * uMapAt.zw).rgb, texture(uUp, uUpAt.xy + vUv * uUpAt.zw).rgb, vMorph);
  vec3 n = normalize(vec3(-vSlope.x, 1.0, -vSlope.y)); float d = length(vP), made = 0.0; vec2 rv = (vUv * ${Ou}.0 + 1.0) / ${uo}.0;
  // the light's own shape of the ground, finer than the mesh. Where it is all but level a byte is too coarse for it, and the mesh's will do
  vec4 rf = mix(texture(uRelief, rv), texture(uReliefUp, (uReliefAt.xy + vUv * uReliefAt.z) * ${Ou/uo} + ${1/uo}), vMorph); vec2 rs = (rf.rg * 255.0 - 127.5) / 127.0; n = normalize(mix(n, vec3(rs.x, sqrt(max(1.0 - dot(rs, rs), 0.01)), rs.y), smoothstep(0.03, 0.10, length(rs)))); float hollow = rf.b * 2.0 - 1.0;
  vec2 w = uCorner + vUv * uSpan; float px = max(length(dFdx(w)), length(dFdy(w))), town = 0.0, water = 0.0, lamp = 0.0; stand(vP, n);
  vec3 bare = c, n0 = n; Land l = wild(c, n, w, vH, hollow); c = l.c;
  if (uStreetAt.w > 0.5) {
    // it spreads out from under the eye, and goes again before its tile does
    float lie = length(vP.xz); town = smoothstep(0.0, 260.0, uFront - lie + 150.0 * (noise(w * 0.012) - 0.5)) * (1.0 - smoothstep(0.8, 0.98, d / uStreetFar));
    if (town > 0.0) { c = mix(c, street(c, uStreetAt.xy + vUv * uStreetAt.z, w, px, water, lamp, made), town); made *= town; }
  }
  n = normalize(mix(l.n, n0, made)); vec3 seen = mix(bare, c, made);
  // the photograph has its own sun in it: ours is laid on lightly
  float damp = uGround.x * (1.0 - smoothstep(4000.0, 9000.0, d)); c *= 1.0 - 0.42 * damp * (0.5 + 0.5 * town);
  { float g = dot(c, vec3(0.3, 0.55, 0.15)); c = max(mix(vec3(g), c, 1.0 + 0.16 * (1.0 - made)), 0.0) * (1.0 - 0.52 * smoothstep(0.10, 0.60, g)); }
  // Snow above its line, and where the photograph shows it already. It lies longer in the hollows and on the side away from the sun, slides off what is steep, and
  // is let through by a wood. On a lake it needs ice, which is a colder place than its shore
  float line = mix(mix(uLine.x, uLine.y, vUv.x), mix(uLine.z, uLine.w, vUv.x), vUv.y), over = vH - line, still = smoothstep(0.55, 0.95, rf.a), hold = smoothstep(0.44, 0.74, mix(n0.y, n.y, 0.5) + 0.07 * l.b + 0.04 * l.a + 0.12 * smoothstep(700.0, 2500.0, over));
  float blue = smoothstep(-0.004, 0.02, bare.b - bare.r) * (1.0 - smoothstep(0.05, 0.16, max(bare.r, bare.g))), lake = max(still * blue * (1.0 - smoothstep(0.02, 0.05, bare.g - bare.b)), water), sea = 1.0 - smoothstep(0.2, 1.2, vH);
  float snow = smoothstep(-200.0, 260.0, over + 130.0 * l.b + 110.0 * l.e + 420.0 * hollow - 150.0 * n0.z * uSide) * hold * (1.0 - 0.62 * l.wood) * (1.0 - 0.45 * made * (1.0 - smoothstep(-0.01, 0.02, c.g - max(c.r, c.b)))) * mix(1.0, smoothstep(250.0, 700.0, over) * (1.0 - sea), max(lake, water)); snow = max(snow, l.white * (0.35 + 0.65 * hold));
  if (snow > 0.0) { c = mix(c, FIRN * (0.86 + 0.05 * l.b + 0.03 * l.a + 0.10 * clamp(-hollow, 0.0, 0.5)) * mix(vec3(1.0), vec3(0.90, 0.97, 1.04), clamp(hollow, 0.0, 0.6)), snow); n = normalize(mix(n, normalize(n0 + (l.n - n0) * 0.28), snow)); lake *= 1.0 - snow; water *= 1.0 - snow; }
  c = snowed(c, n, w);
  // the sun's light is laid on by how much more or less of it a slope gets than flat ground would, or every hill in a photograph would be lit twice; but snow
  // of ours has never been lit
  float flat_ = max(uSun.y, 0.05), sun = max(dot(n, uSun), 0.0), lean = mix(sun, flat_ * clamp(sun / flat_, 0.0, 1.7), mix(0.30, 0.0, snow));
  vec3 lit = c * (SUNLIGHT * (lean * 0.82 + 0.10) + mix(uSkyDown * 0.5, uSkyUp, 0.5 + 0.5 * n.y) * 1.12 * skyOn + thrown + uHour.z * vec3(1.1, 1.25, 1.6));
  // after dark: the lamps' pools near by, and past them what the towns show from space, a point to a lamp until a pixel holds many
  if (uHour.y > 0.01) {
    lit += c * LAMP * lamp * town * uHour.y * 7.5 + LAMP * smoothstep(0.75, 1.1, lamp) * town * uHour.y * 0.5;
    vec2 v = uNightAt.xy + vP.xz * uNightAt.z; float shine = v.x > 0.0 && v.y > 0.0 && v.x < 1.0 && v.y < 1.0 ? texture(uNight, v).r : 0.0; shine = max(shine - 0.24, 0.0) * 1.3; shine *= shine * 1.6;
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
  wet = max(wet, max(lake, water * town));
  if (wet > 0.01) {
    // four sets of waves, each half the last and running another way, each let go before a pixel is as long as it is
    vec2 r = vec2(0.0); float t = uTime, k = 0.021, a = 0.115 * (0.7 + 0.05 * uAir.x); mat2 turn = mat2(0.80, 0.60, -0.60, 0.80); vec2 q = w; float rough = 0.0;
    for (int i = 0; i < 5; i++) { float keep = 1.0 - smoothstep(0.18, 0.55, px * k); if (keep > 0.0) { vec2 z = q * k + vec2(t * k * 5.0, t * 0.21); r += keep * a * vec2(noise(z) - noise(z + vec2(0.9, 0.0)), noise(z + 41.0) - noise(z + vec2(41.0, 41.9))); } rough += (1.0 - keep) * a; q = turn * q; k *= 2.25; a *= 0.80; }
    vec3 m = normalize(vec3(r.x, 1.0, r.y)), v = normalize(vP), b = reflect(v, m); b.y = abs(b.y);
    float f = 0.02 + 0.98 * pow(1.0 - max(dot(-v, m), 0.0), 5.0), tight = mix(420.0, 46.0, clamp(rough * 3.2, 0.0, 1.0));
    vec3 deep_ = mix(vec3(0.010, 0.045, 0.066), c * 0.7, 0.28), sea = deep_ * (SUNLIGHT * 0.36 * max(uSun.y, 0.0) + uSkyUp * 1.25 * skyOn) + skyAt(normalize(b)) * min(f, 0.72) * (0.35 + 0.65 * skyOn) + SUNLIGHT * (tight * 0.011) * pow(max(dot(normalize(b), uSun), 0.0), tight) * (0.25 + f);
    lit = mix(lit, sea, wet);
  }
  o = film(air(lit, vP));
}`;class dS{constructor(t,e,n,s,a=11e4){this.jobs=t,this.renderer=e,this.streets=n,this.snow=s,this.far=a,this.images=new Sm(e)}group=new fn;tiles=new Map;index=new ee(hS(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,e,n,s){const a=`${t}/${e}/${n}`;let r=this.tiles.get(a);return r||this.tiles.set(a,r={z:t,x:e,y:n,key:a,parent:s,kids:null,mesh:null,data:null,image:null,relief:null,turn:-1,state:"new",failed:0,used:0,born:0,width:tr*Math.cos(yn((n+.5)/2**t)*Math.PI/180)/2**t,dist:0}),r.used=this.frame,r}slide=1;was=0;update(t,e){this.slide=1-Math.exp(-Math.min(1,Math.max(0,e-this.was))/1.4),this.was=e,this.frame++,this.drawn=0,this.wanting=0;const n=[],s=[],a=2**Yr,r=l=>{const h=2**l.z,u=t.k/h,f=ci((l.x+.5)/h-t.mx)*t.k,d=((l.y+.5)/h-t.my)*t.k,g=l.data?Math.max(0,l.data.min-t.alt,t.alt-l.data.max):0;return Math.hypot(Math.max(0,Math.abs(f)-u/2),g,Math.max(0,Math.abs(d)-u/2))},o=l=>{if(l.dist=r(l),l.state!=="here"){l.state==="new"&&e>l.failed&&n.push(l),this.wanting++;return}if(l.z<Qd&&l.dist<l.width*tp){l.kids=[0,1,2,3].map(u=>this.tile(l.z+1,l.x*2+(u&1),l.y*2+(u>>1),l));const h=l.kids.every(u=>u.state==="here");for(const u of l.kids)h?o(u):(u.dist=r(u),u.state==="new"&&e>u.failed&&n.push(u),u.state!=="here"&&this.wanting++);if(h)return}s.push(l)},c=Math.max(this.far,5e4+Math.sqrt(1276e4*Math.max(0,t.alt)))/t.k;for(let l=Math.max(0,Math.floor((t.my-c)*a));l<=Math.min(a-1,Math.floor((t.my+c)*a));l++)for(let h=Math.floor((t.mx-c)*a);h<=Math.floor((t.mx+c)*a);h++)o(this.tile(Yr,(h%a+a)%a,l,null));n.sort((l,h)=>l.z-h.z||l.dist-h.dist);for(const l of n){if(this.asking>=10)break;this.load(l,e)}for(const l of this.tiles.values())l.mesh&&(l.mesh.visible=!1);for(const l of s){const h=l.mesh,u=h.material.uniforms;h.visible=!0,this.drawn++,l.born||(l.born=e),t.place(h,{mx:l.x/2**l.z,my:l.y/2**l.z,alt:0,k:tr*Math.cos(yn((l.y+.5)/2**l.z)*Math.PI/180)}),u.uEyeSplit.value=l.parent?l.parent.width*tp:1e9;const f=l.z>=14?this.streets.of(l.z,l.x,l.y):null;if(f?(u.uField.value=f.field,u.uMean.value=f.mean,u.uStreetAt.value.set(f.at[0],f.at[1],f.at[2],1),u.uFront.value=f.front):u.uStreetAt.value.w=0,l.turn!==this.snow.turn){l.turn=this.snow.turn;const d=2**l.z,g=vi(l.x/d),v=vi((l.x+1)/d),m=yn(l.y/d),p=yn((l.y+1)/d),w=u.uLineTo.value;w.set(this.snow.at(g,m),this.snow.at(v,m),this.snow.at(g,p),this.snow.at(v,p)),u.uSide.value=Math.max(-1,Math.min(1,(m+p)/30)),(!l.born||l.born===e)&&u.uLine.value.copy(w)}u.uLine.value.lerp(u.uLineTo.value,this.slide),u.uFresh.value=l.parent?Math.max(0,1-(e-l.born)/.7):0}if(this.frame%60===0)for(const l of this.tiles.values())l.used<this.frame-400&&l.state!=="asked"&&this.drop(l)}async load(t,e){t.state="asked",this.asking++;try{const[n,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=n.ground,t.image=s;const a=t.relief=new rs(t.data.relief,uo,uo);a.minFilter=gi,a.magFilter=Re,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0;const r=new ge;r.setAttribute("vert",new ee(t.data.vert,4)),r.setAttribute("slope",new ee(t.data.slope,2)),r.setIndex(this.index),r.boundingSphere=new ga(new B(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const o=tr*Math.cos(yn((Math.floor(t.y/2**(t.z-Yr))+.5)/2**Yr)*Math.PI/180),c=t.parent?.image??s,l=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],h=s.at(t.z,t.x,t.y),u=t.parent?c.at(t.parent.z,t.parent.x,t.parent.y):h,f=new We({glslVersion:ze,vertexShader:uS,fragmentShader:fS,uniforms:{...Nt,uGold:this.streets.gold,uStreetFar:this.streets.reach,uField:{value:this.streets.none},uMean:{value:this.streets.none},uStreetAt:{value:new Kt(0,0,1,0)},uFront:{value:0},uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCorner:{value:new Ht(t.x/2**t.z*o%ep,t.y/2**t.z*o%ep)},uSpan:{value:o/2**t.z},uRelief:{value:a},uReliefUp:{value:t.parent?.relief??a},uReliefAt:{value:new B(l[0],l[1],l[2])},uLine:{value:new Kt(9e3,9e3,9e3,9e3)},uLineTo:{value:new Kt(9e3,9e3,9e3,9e3)},uSide:{value:1},uMap:{value:s.tex},uUp:{value:c.tex},uMapAt:{value:new Kt(h[0],h[1],h[2],h[2])},uUpAt:{value:new Kt(u[0]+l[0]*u[2],u[1]+l[1]*u[2],u[2]*l[2],u[2]*l[2])}}});t.mesh=new Zt(r,f),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(n){t.state="new",t.failed=e+4,console.warn(`ground ${t.key}:`,n.message)}finally{this.asking--}}drop(t){for(const e of t.kids??[])if(this.tiles.has(e.key))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.relief?.dispose(),t.image&&this.images.release(t.image),this.tiles.delete(t.key)}heightAt(t,e){const n=Je(t),s=Ye(e),a=this.lately;if(a&&a.frame===this.frame){const r=2**a.t.z,o=n*r-a.t.x,c=s*r-a.t.y;if(o>=0&&c>=0&&o<1&&c<1)return Jd(a.t.data.h,o,c)}for(let r=Qd;r>=Yr;r--){const o=2**r,c=Math.floor(n*o),l=Math.floor(s*o),h=this.tiles.get(`${r}/${c}/${l}`);if(h?.data)return this.lately={t:h,frame:this.frame},Jd(h.data.h,n*o-c,s*o-l)}return-1/0}ready(t,e,n=14){const s=2**n;return!!this.tiles.get(`${n}/${Math.floor(Je(t)*s)}/${Math.floor(Ye(e)*s)}`)?.data}}class pS{n=0;open=new Map;w;constructor(){this.w=[0,1,2].map(()=>{const t=new Worker(new URL(""+new URL("worker-D9lAHaRZ.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=e=>{const n=this.open.get(e.data.n);this.open.delete(e.data.n),e.data.error?n?.no(new Error(e.data.error)):n?.ok(e.data)},t.onerror=e=>console.error("worker:",e.message),t})}ask(t){const e=++this.n;return new Promise((n,s)=>{this.open.set(e,{ok:n,no:s}),this.w[t.do==="ground"?0:t.do==="street"?2:1].postMessage({...t,n:e})})}}const gl=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],mS=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function gS(i){const t=i.p,e=i.n,n=t.length/3/e,s=[],a=[],r=[];for(let l=0;l<t.length;l+=3)s.push([t[l],t[l+1],t[l+2]]),a.push([0,0,0]);const o=(l,h,u)=>{const f=mS(gl(s[h],s[l]),gl(s[u],s[l]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){r.push([l,h,u]);for(const d of[l,h,u])for(let g=0;g<3;g++)a[d][g]+=f[g]}};for(let l=0;l+1<n;l++)for(let h=0;h+1<e;h++){const u=l*e+h,f=u+1,d=u+e+1,g=u+e,v=Math.hypot(...gl(s[u],s[d])),m=Math.hypot(...gl(s[f],s[g]));v<=m?(o(u,f,d),o(u,d,g)):(o(u,f,g),o(f,d,g))}const c=new Map;return s.forEach((l,h)=>{const u=l.map(d=>Math.round(d*1e3)).join(),f=c.get(u);if(f)for(let d=0;d<3;d++)f[d]+=a[h][d];else c.set(u,[...a[h]])}),s.forEach((l,h)=>{const u=c.get(l.map(d=>Math.round(d*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;a[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n:e,m:n,at:s,nr:a,tris:r}}function vS(i,t,e,n,s,a){const r=s[0]-n[0],o=s[1]-n[1],c=s[2]-n[2],l=a[0]-n[0],h=a[1]-n[1],u=a[2]-n[2],f=i-n[0],d=t-n[1],g=e-n[2],v=r*f+o*d+c*g,m=l*f+h*d+u*g,p=(F,z)=>{const U=f-r*F-l*z,W=d-o*F-h*z,X=g-c*F-u*z;return U*U+W*W+X*X};if(v<=0&&m<=0)return p(0,0);const w=i-s[0],x=t-s[1],y=e-s[2],b=r*w+o*x+c*y,S=l*w+h*x+u*y;if(b>=0&&S<=b)return p(1,0);const E=v*S-b*m;if(E<=0&&v>=0&&b<=0)return p(v/(v-b),0);const R=i-a[0],_=t-a[1],M=e-a[2],T=r*R+o*_+c*M,P=l*R+h*_+u*M;if(P>=0&&T<=P)return p(0,1);const k=T*m-v*P;if(k<=0&&m>=0&&P<=0)return p(0,m/(m-P));const N=b*P-T*S;if(N<=0&&S-b>=0&&T-P>=0){const F=(S-b)/(S-b+(T-P));return p(1-F,F)}const H=1/(N+k+E);return p(k*H,E*H)}function xS(i){const t=gS(i),e=i.hz??.2,n=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let a=0;a<t.tris.length;a+=6){const r=t.tris.slice(a,a+6).map(([c,l,h])=>[t.at[c],t.at[l],t.at[h]]),o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const c of r)for(const l of c)for(let h=0;h<3;h++)o[h]=Math.min(o[h],l[h]-e),o[h+3]=Math.max(o[h+3],l[h]+e);for(let c=0;c<3;c++)n[c]=Math.min(n[c],o[c]),n[c+3]=Math.max(n[c+3],o[c+3]);s.push({bb:o,t:r})}return{bb:n,d:(a,r,o)=>{let c=1/0;for(const l of s){const h=l.bb,u=Math.max(h[0]-a,a-h[3],0),f=Math.max(h[1]-r,r-h[4],0),d=Math.max(h[2]-o,o-h[5],0);if(!(u*u+f*f+d*d>c))for(const[g,v,m]of l.t){const p=vS(a,r,o,g,v,m);p<c&&(c=p)}}return Math.sqrt(c)-e}}}const np=new WeakMap;function yS(i){return i.mesh==="prims"?.03:Math.max(.03,i.res/2)}const Om=2;function zu(i,t,e,n){const s=Math.abs(i)-e,a=Math.abs(t)-n,r=s>0?s:0,o=a>0?a:0;return Math.sqrt(r*r+o*o)+Math.min(Math.max(s,a),0)}function zm(i,t,e,n){const s=Math.hypot(i/e,t/n),a=Math.hypot(i/(e*e),t/(n*n));return a<1e-9?-Math.min(e,n):s*(s-1)/a}function wS(i,t,e){const n=Math.sqrt(3);let s=Math.abs(i)-e,a=t+e/n;if(s+n*a>0){const r=(s-n*a)/2,o=(-n*s-a)/2;s=r,a=o}return s-=Math.min(Math.max(s,-2*e),0),-Math.sqrt(s*s+a*a)*Math.sign(a)}function ip(i,t,e,n){let s=1/0,a=!1;for(let r=0,o=t-1;r<t;o=r++){const c=i[o*2],l=i[o*2+1],h=i[r*2],u=i[r*2+1],f=h-c,d=u-l,g=e-c,v=n-l,m=Math.max(0,Math.min(1,(g*f+v*d)/(f*f+d*d||1))),p=g-f*m,w=v-d*m,x=p*p+w*w;x<s&&(s=x),l>n!=u>n&&e<f*(n-l)/(d||1e-12)+c&&(a=!a)}return a?-Math.sqrt(s):Math.sqrt(s)}const MS=i=>{const t=Math.min(1,Math.abs(i));return t*t*Math.sqrt(t)};function sp(i,t,e,n){const s=2*Math.PI/n,a=Math.sqrt(i*i+t*t);let r=Math.atan2(t,i);r-=s*Math.floor(r/s)+s/2;const o=a*Math.sin(r),c=a*Math.cos(r);return{d:c-e*Math.cos(s/2),t:c>1e-6?o/(c*Math.tan(s/2)):0}}function _S(i,t,e,n,s,a){const r=i.yaw??0,o=Math.cos(r),c=Math.sin(r),l=i.lift,h=i.s==="round",u=i.n??0;if(r)for(let m=0;m<e;m++){const p=t[m*5+1],w=t[m*5+2],x=t[m*5+3],y=t[m*5+4],b=h?Math.max(x,y):Math.abs(o)*x+Math.abs(c)*y,S=h?b:Math.abs(c)*x+Math.abs(o)*y;s=m?[Math.min(s[0],p-b),Math.min(s[1],w-S),s[2],Math.max(s[3],p+b),Math.max(s[4],w+S),s[5]]:[p-b,w-S,s[2],p+b,w+S,s[5]]}if(l)for(let m=0;m<e;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+l[m])];const f=t[0],d=t[(e-1)*5],g=m=>{let p=0;for(;p+2<e&&m>t[(p+1)*5];)p++;return[p,Math.min(1,Math.max(0,(m-t[p*5])/Math.max(1e-6,t[(p+1)*5]-t[p*5])))]},v=(m,p)=>{let w=f+p*l[0];if(m<=w)return m-p*l[0];for(let x=0;x+1<e;x++){const y=t[x*5],b=t[(x+1)*5],S=b+p*l[x+1];if(m<=S&&S>w)return y+(b-y)*(m-w)/(S-w);w=S}return m-p*l[e-1]};return{sub:i.sub===1,k:i.k??0,look:i.look??0,bb:a(s),d:(m,p,w)=>{let x=l?v(w,1):w;for(let y=l?0:4;;y++){const[b,S]=g(x),E=F=>t[b*5+F]+(t[(b+1)*5+F]-t[b*5+F])*S,R=m-E(1),_=p-E(2),M=E(3),T=E(4),P=o*R+c*_,k=-c*R+o*_;if(y<4){const F=Math.abs(P)/Math.max(.001,M),z=Math.abs(k)/Math.max(.001,T),U=u?sp(P,k*M/Math.max(.001,T),M,u):null,W=MS(U?U.t:Math.max(F,z)>1e-6?Math.min(F,z)/Math.max(F,z):0),X=U?1+U.d/Math.max(.001,M*Math.cos(Math.PI/u)):Math.max(F,z);x=v(w,W*Math.min(1,Math.max(0,X)));continue}const N=u&&u<16?sp(P,k*M/Math.max(.001,T),M,u).d*Math.min(1,T/Math.max(.001,M)):h?zm(P,k,M,T):zu(P,k,M,T),H=to(N*n[b],Math.max(f-x,x-d));return H>0&&n[b]<.5?Math.max(H,ja(s,m,p,w)):H}}}}function to(i,t){return t>0?i>0?Math.sqrt(i*i+t*t):t:i>t?i:t}function bS(i){const t=SS(i),e=i.cut;if(!e?.length)return t;const n=t.d;let s=t.bb[5];for(const[a,r,o,c]of e)o>.05&&(s=Math.min(s,(c-Math.min(a*t.bb[0],a*t.bb[3])-Math.min(r*t.bb[1],r*t.bb[4]))/o));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(a,r,o)=>{let c=n(a,r,o);for(let l=0;l<e.length;l++){const h=e[l],u=h[0]*a+h[1]*r+h[2]*o-h[3];u>c&&(c=u)}return c}}}function SS(i){const t=i.k??0,e=i.look??0,n=i.sub===1,s=i.round??0,a=x=>[x[0]-t,x[1]-t,x[2]-t,x[3]+t,x[4]+t,x[5]+t];if(i.t==="box"){const[x,y,b]=i.c,[S,E,R]=i.e,_=i.yaw??0,M=Math.cos(_),T=Math.sin(_),P=Math.abs(M)*S+Math.abs(T)*E,k=Math.abs(T)*S+Math.abs(M)*E;return{sub:n,k:t,look:e,bb:a([x-P,y-k,b-R,x+P,y+k,b+R]),d:(N,H,F)=>{const z=N-x,U=H-y,W=M*z+T*U,X=-T*z+M*U,J=Math.abs(W)-S,ut=Math.abs(X)-E,ht=Math.abs(F-b)-R;return Math.hypot(Math.max(J,0),Math.max(ut,0),Math.max(ht,0))+Math.min(Math.max(J,ut,ht),0)}}}if(i.t==="patch"){const x=xS(i);return{sub:n,k:t,look:e,bb:a(x.bb),d:x.d}}if(i.t==="slab"){const[x,y,b]=i.c,[S,E,R]=i.e,_=i.a,M=Math.hypot(_[0],_[1],_[2])||1,T=i.roll??0,P=[_[0]/M,_[1]/M,_[2]/M];let k=[-P[1],P[0],0];const N=Math.hypot(k[0],k[1]);k=N<1e-6?[0,1,0]:[k[0]/N,k[1]/N,0];const H=[P[1]*k[2]-P[2]*k[1],P[2]*k[0]-P[0]*k[2],P[0]*k[1]-P[1]*k[0]],F=Math.cos(T),z=Math.sin(T),U=[0,1,2].map(J=>F*k[J]+z*H[J]),W=[0,1,2].map(J=>-z*k[J]+F*H[J]),X=[0,1,2].map(J=>Math.abs(P[J])*S+Math.abs(U[J])*E+Math.abs(W[J])*R);return{sub:n,k:t,look:e,bb:a([x-X[0],y-X[1],b-X[2],x+X[0],y+X[1],b+X[2]]),d:(J,ut,ht)=>{const Lt=J-x,yt=ut-y,Y=ht-b,Q=Math.abs(Lt*P[0]+yt*P[1]+Y*P[2])-S,dt=Math.abs(Lt*U[0]+yt*U[1]+Y*U[2])-E,At=Math.abs(Lt*W[0]+yt*W[1]+Y*W[2])-R;return Math.hypot(Math.max(Q,0),Math.max(dt,0),Math.max(At,0))+Math.min(Math.max(Q,dt,At),0)}}}if(i.t==="ell"){const[x,y,b]=i.c,[S,E,R]=i.e;return{sub:n,k:t,look:e,bb:a([x-S,y-E,b-R,x+S,y+E,b+R]),d:(_,M,T)=>{const P=_-x,k=M-y,N=T-b,H=Math.hypot(P/S,k/E,N/R),F=Math.hypot(P/(S*S),k/(E*E),N/(R*R));return F<1e-9?-Math.min(S,E,R):H*(H-1)/F}}}if(i.t==="loft"){const x=i.p,y=x.length/5;let b=[1/0,1/0,x[0],-1/0,-1/0,x[(y-1)*5]];for(let _=0;_<y;_++){const M=x[_*5+1],T=x[_*5+2],P=x[_*5+3],k=x[_*5+4];b=[Math.min(b[0],M-P),Math.min(b[1],T-k),b[2],Math.max(b[3],M+P),Math.max(b[4],T+k),b[5]]}const S=[];for(let _=0;_+1<y;_++){const M=Math.max(1e-6,x[(_+1)*5]-x[_*5]);let T=0;for(const[P,k]of[[1,3],[2,4]]){const N=x[_*5+P]-x[_*5+k],H=x[(_+1)*5+P]-x[(_+1)*5+k],F=x[_*5+P]+x[_*5+k],z=x[(_+1)*5+P]+x[(_+1)*5+k];T=Math.max(T,Math.abs(H-N)/M,Math.abs(z-F)/M)}S.push(1/Math.sqrt(1+T*T))}const E=x[0],R=x[(y-1)*5];return i.lift||i.n||i.yaw?_S(i,x,y,S,b,a):{sub:n,k:t,look:e,bb:a(b),d:(_,M,T)=>{let P=0;for(;P+2<y&&T>x[(P+1)*5];)P++;const k=x[P*5],N=x[(P+1)*5],H=Math.min(1,Math.max(0,(T-k)/Math.max(1e-6,N-k))),F=ht=>x[P*5+ht]+(x[(P+1)*5+ht]-x[P*5+ht])*H,z=_-F(1),U=M-F(2),W=F(3),X=F(4),J=(i.s==="round"?zm(z,U,W,X):zu(z,U,W-s,X-s)-s)*S[P],ut=to(J,Math.max(E-T,T-R));return ut>0&&S[P]<.5?Math.max(ut,ja(b,_,M,T)):ut}}}if(i.t==="prism"){const x=i.p,y=x.length/2,[b,S]=i.z;let E=[1/0,1/0,b,-1/0,-1/0,S];for(let _=0;_<y;_++)E=[Math.min(E[0],x[_*2]),Math.min(E[1],x[_*2+1]),b,Math.max(E[3],x[_*2]),Math.max(E[4],x[_*2+1]),S];const R=i.q;if(R){let _=0;for(let P=0;P<y;P++)E=[Math.min(E[0],R[P*2]),Math.min(E[1],R[P*2+1]),b,Math.max(E[3],R[P*2]),Math.max(E[4],R[P*2+1]),S];for(let P=0,k=y-1;P<y;k=P++)for(const N of[x,R]){const H=N[P*2]-N[k*2],F=N[P*2+1]-N[k*2+1],z=Math.hypot(H,F);if(!(z<1e-6))for(const U of[P,k])_=Math.max(_,Math.abs((R[U*2]-x[U*2])*F-(R[U*2+1]-x[U*2+1])*H)/z/Math.max(1e-6,S-b))}const M=1/Math.sqrt(1+_*_),T=new Float64Array(y*2);return{sub:n,k:t,look:e,bb:a(E),d:(P,k,N)=>{const H=Math.min(1,Math.max(0,(N-b)/(S-b)));for(let z=0;z<y*2;z++)T[z]=x[z]+(R[z]-x[z])*H;const F=to(ip(T,y,P,k)*M,Math.max(b-N,N-S));return F>0&&M<.5?Math.max(F,ja(E,P,k,N)):F}}}return{sub:n,k:t,look:e,bb:a(E),d:(_,M,T)=>to(ip(x,y,_,M),Math.max(b-T,T-S))}}const r=i.p,o=r.length/4,c=i.s??"square",l=i.hz??0,h=i.frame==="local",u=x=>c==="rect"?Math.hypot(x,l):x*(c==="square"?1.42:c==="tri"?1.16:1);let f=r[(o-1)*4]-r[0],d=r[(o-1)*4+1]-r[1],g=Math.hypot(f,d);g<1e-6&&(f=1,d=0,g=1);const v=[d/g,-f/g,0],m=[];for(let x=0;x+1<o;x++){const y=r[x*4],b=r[x*4+1],S=r[x*4+2],E=r[x*4+4]-y,R=r[x*4+5]-b,_=r[x*4+6]-S,M=Math.hypot(E,R,_);if(M<1e-6)continue;const T=E/M,P=R/M,k=_/M,N=Math.hypot(T,P),H=h&&N>.001?[P/N,-T/N,0]:v,F=H[0]*T+H[1]*P;let z=[H[0]-F*T,H[1]-F*P,-F*k];const U=Math.hypot(z[0],z[1],z[2])||1;z=z.map(X=>X/U);const W=[z[1]*k-z[2]*P,z[2]*T-z[0]*k,z[0]*P-z[1]*T];m.push({ax:y,ay:b,az:S,tx:T,ty:P,tz:k,len:M,ra:r[x*4+3],rb:r[x*4+7],s1:z,s2:W,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let x=0;x+1<m.length;x++){const y=m[x],b=m[x+1],S=Math.max(-1,Math.min(1,y.tx*b.tx+y.ty*b.ty+y.tz*b.tz)),E=Math.acos(S)/2,R=u(y.rb)*Math.tan(Math.min(E,1.2));y.e1=R,b.e0=R}for(const x of m){const y=u(Math.max(x.ra,x.rb)),b=x.ax+x.tx*(x.len+x.e1),S=x.ay+x.ty*(x.len+x.e1),E=x.az+x.tz*(x.len+x.e1),R=x.ax-x.tx*x.e0,_=x.ay-x.ty*x.e0,M=x.az-x.tz*x.e0;x.bb=[Math.min(R,b)-y,Math.min(_,S)-y,Math.min(M,E)-y,Math.max(R,b)+y,Math.max(_,S)+y,Math.max(M,E)+y]}let p=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let x=0;x<o;x++){const y=u(r[x*4+3]);p=[Math.min(p[0],r[x*4]-y),Math.min(p[1],r[x*4+1]-y),Math.min(p[2],r[x*4+2]-y),Math.max(p[3],r[x*4]+y),Math.max(p[4],r[x*4+1]+y),Math.max(p[5],r[x*4+2]+y)]}for(const x of m)for(let y=0;y<3;y++)p[y]=Math.min(p[y],x.bb[y]),p[y+3]=Math.max(p[y+3],x.bb[y+3]);const w=[];for(let x=0;x<m.length;x+=8){const y=m.slice(x,x+8),b=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const S of y)for(let E=0;E<3;E++)b[E]=Math.min(b[E],S.bb[E]),b[E+3]=Math.max(b[E+3],S.bb[E+3]);w.push({bb:b,segs:y})}return{sub:n,k:t,look:e,bb:a(p),d:(x,y,b)=>{let S=1/0;for(let E=0;E<w.length;E++){const R=w[E];if(!(ja(R.bb,x,y,b)>=S))for(let _=0;_<R.segs.length;_++){const M=R.segs[_];if(S<1e9&&ja(M.bb,x,y,b)>=S)continue;const T=x-M.ax,P=y-M.ay,k=b-M.az,N=T*M.tx+P*M.ty+k*M.tz,H=Math.min(1,Math.max(0,N/M.len)),F=M.ra+(M.rb-M.ra)*H;let z;if(c==="round"){const U=T-M.tx*H*M.len,W=P-M.ty*H*M.len,X=k-M.tz*H*M.len;z=Math.sqrt(U*U+W*W+X*X)-F}else{const U=T*M.s1[0]+P*M.s1[1]+k*M.s1[2],W=T*M.s2[0]+P*M.s2[1]+k*M.s2[2],X=(c==="tri"?wS(U,W,F-s*1.732):zu(U,W,F-s,(c==="rect"?l:F)-s))-s;z=to(X,Math.max(-N-M.e0,N-M.len-M.e1))}z<S&&(S=z)}}return S}}}function Bm(i){let t=np.get(i);if(t)return t;const e=i.prims.map(bS),n=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const o of e)if(!o.sub)for(let c=0;c<3;c++)n[c]=Math.min(n[c],o.bb[c]),n[c+3]=Math.max(n[c+3],o.bb[c+3]);n[2]=Math.max(n[2],-Om);const s=i.clip,a=i.whole?[...i.whole]:[...n];let r;if(s){const o=yS(i);r=[s[0]-o,s[1]-o,s[2]+o,s[3]+o],n[0]=Math.max(n[0],r[0]),n[1]=Math.max(n[1],r[1]),n[3]=Math.min(n[3],r[2]),n[4]=Math.min(n[4],r[3])}return t={prims:e,bb:n,exact:i.prims.every(o=>o.t!=="ell"&&!o.lift&&!(o.t!=="tube"&&o.k)),...s?{clip:s,draw:r,whole:a}:{}},np.set(i,t),t}function ja(i,t,e,n){const s=i[0]-t>0?i[0]-t:t-i[3]>0?t-i[3]:0,a=i[1]-e>0?i[1]-e:e-i[4]>0?e-i[4]:0,r=i[2]-n>0?i[2]-n:n-i[5]>0?n-i[5]:0;return Math.sqrt(s*s+a*a+r*r)}function ES(i,t,e,n,s){const a=TS(i,t,e,n),r=i.draw;return r?Math.max(a,r[0]-t,t-r[2],r[1]-e,e-r[3]):a}function TS(i,t,e,n,s){let a=1e9;for(const r of i.prims){const o=ja(r.bb,t,e,n);if(r.sub){if(o>Math.abs(a)+r.k)continue;const l=-r.d(t,e,n);if(r.k>0){const h=Math.max(r.k-Math.abs(a-l),0)/r.k;a=Math.max(a,l)+h*h*r.k/4}else a=Math.max(a,l);continue}if(o>a+r.k)continue;const c=r.d(t,e,n);if(r.k>0){const l=Math.max(r.k-Math.abs(a-c),0)/r.k;a=Math.min(a,c)-l*l*r.k/4}else a=Math.min(a,c)}return Math.max(a,-(n+Om))}function AS(i,t,e){const n=t-i.x,s=e-i.y,a=Math.cos(i.yaw),r=Math.sin(i.yaw);return[n*a+s*r,-n*r+s*a]}function RS(i,t,e,n){const s=Bm(i),[a,r]=AS(i,t,e);return a<s.bb[0]||r<s.bb[1]||n<0||a>s.bb[3]||r>s.bb[4]||n>s.bb[5]?!1:ES(s,a,r,n)<0}const CS=i=>({...i,x:0,y:0,yaw:i.yaw*Math.PI/180}),PS=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],LS=i=>Math.max(6e3,Math.min(32e3,i?Math.max(i[0],i[1]*.5)*95:9e3)),kS=150,IS=Gt+Qn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color, glow; out vec3 vP, vN, vW; out vec4 vC, vG;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; vG = glow; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,DS=Gt+ln+Lo+`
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
}`;class US{constructor(t,e){this.jobs=t,this.heightAt=e}group=new fn;cells=new Map;stands=new Map;mat=()=>new We({glslVersion:ze,vertexShader:IS,fragmentShader:DS,side:Ne,uniforms:{...Nt,uUp:{value:0},uTall:{value:0},uFoot:{value:0}}});sizes={};list=fetch("./monuments.json").then(t=>t.json()).then(t=>(this.sizes=t.sizes,t.list)).catch(()=>[]);near=[];nearKey="";asking=0;async read(t){for(const e of PS)try{const n=await fetch(e+t);if(n.ok&&n.headers.get("content-type")?.includes("json"))return await n.json()}catch{}return null}cell(t,e){const n=`${t}_${e}`;let s=this.cells.get(n);return s||this.cells.set(n,s=this.read(`near/${n}.json`).then(a=>a??[])),s}around(t,e,n){const s=[];for(let a=Math.floor((e-n)/2);a<=Math.floor((e+n)/2);a++)for(let r=Math.floor((t-n)/2);r<=Math.floor((t+n)/2);r++)s.push(this.cell(r,a));return s}async regions(t,e,n,s){const a=(await Promise.all(this.around(vi((t+n)/2),yn((e+s)/2),.05))).flat(),r=[];for(const o of a){const c=o.region?.map(([l,h])=>[Je(l),Ye(h)]);c?.some(([l,h])=>l>t-2e-5&&l<n+2e-5&&h>e-2e-5&&h<s+2e-5)&&r.push(c)}return r}update(t,e,n){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,Math.min(1.9,.3/Math.cos(t.at.lat*Math.PI/180)))).then(o=>{this.near=o.flat()}));for(const o of this.near){if(this.stands.has(o.id))continue;const c=Math.hypot(ci(Je(o.lon)-t.mx),Ye(o.lat)-t.my)*t.k,l=LS(this.sizes[o.id]);c<l&&this.stands.set(o.id,{e:o,far:l,grown:0,def:null,lm:null,mesh:null,anchor:qa({lon:o.lon,lat:o.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const a=[...this.stands.values()].map(o=>({s:o,d:Math.hypot(ci(o.anchor.mx-t.mx),o.anchor.my-t.my)*t.k})).sort((o,c)=>o.d/o.s.far-c.d/c.s.far);let r=0;for(const{s:o,d:c}of a){const l=r++<kS;if(!o.mesh){c>o.far*1.1&&!o.asked?this.stands.delete(o.e.id):l&&!o.asked&&e>o.failed&&this.asking<3&&this.load(o,e);continue}if(c>o.far*1.1||!l&&o.grown<=0){this.group.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.stands.delete(o.e.id);continue}const h=o.mesh.material.uniforms;if(!o.based){const f=this.heightAt(o.e.lon,o.e.lat);f>-1/0&&(o.base=o.base?o.base+(f-o.base)*Math.min(1,n*3):f,o.anchor.alt=o.base)}o.grown=Math.max(0,Math.min(1,o.grown+(l?n:-n)/1.2));const u=Math.max(0,Math.min(1,(o.far-c)/(.08*o.far)));h.uUp.value=Math.min(o.grown,u*u*(3-2*u)),o.mesh.visible=h.uUp.value>0,t.place(o.mesh,o.anchor)}}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.read(`${t.e.id}.json`);if(!n)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:n})).landmark,a=new ge,r=this.mat();a.setAttribute("position",new ee(s.pos,3)),a.setAttribute("normal",new ee(s.nrm,3,!0)),a.setAttribute("color",new ee(s.col,4,!0)),a.setAttribute("glow",new ee(s.glow,4,!0)),a.setIndex(new ee(s.idx,1)),a.computeBoundingSphere(),r.uniforms.uTall.value=n.h,r.uniforms.uFoot.value=s.based?n.base??0:0,t.def=n,t.based=s.based,t.reach=s.reach,t.base=n.base??0,t.lm=CS(n),Bm(t.lm),t.mesh=new Zt(a,r),t.mesh.visible=!1,this.group.add(t.mesh)}catch(n){t.failed=e+20,console.warn(`landmark ${t.e.id}:`,n.message)}finally{t.asked=!1,this.asking--}}wide(t){const e=this.sizes[t];return e?3.4*Math.max(e[0],e[1]*.6):0}at(t){for(const e of this.stands.values()){if(!e.lm||!e.def)continue;const n=Pe({lon:e.e.lon,lat:e.e.lat,alt:e.base},t);if(!(Math.hypot(...n)>e.reach+5)&&RS(e.lm,n[0],-n[2],n[1]))return{id:e.def.id,name:e.def.name}}return null}get count(){let t=0;for(const e of this.stands.values())e.mesh&&t++;return t}get waiting(){let t=0;for(const e of this.stands.values())e.asked&&t++;return t}}const NS=32,Tn=300,ap=2600,za=31,rp=Tn/(za-1);function FS(i,t,e,n){const s=e*Tn,a=n*Tn,r=l=>t.mx+l/t.k,o=l=>t.my-l/t.k,c=new Float32Array(za*za);for(let l=0;l<za;l++)for(let h=0;h<za;h++)c[l*za+h]=i.ground(r(s+h*rp),o(a+l*rp));return{i:e,j:n,h:c,blocks:i.blocks(r(s),o(a+Tn),r(s+Tn),o(a))}}const op=14,OS=4,zS=Gt+Qn+`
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
}`,BS=Gt+ln+Lo+`
in vec3 vP, vN, vW, vF; flat in float vOut; uniform vec4 uPaint; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  stand(vP, n); vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), uPaint.rgb, uPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,HS=Gt+Qn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; out vec3 vP, vN, vW; out float vOut;
void main() { vP = bend((modelMatrix * vec4(position, 1.0)).xyz); vN = mat3(modelMatrix) * normal; vW = wall.xyz; vOut = wall.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,GS=Gt+ln+`
in vec3 vP, vN, vW; in float vOut; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  stand(vP, n); o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,lp=new ee(new Uint16Array([0,1,2,0,2,3]),1),VS=(()=>{const i=NS+1,t=[];for(let e=0;e<i-1;e++)for(let n=0;n<i-1;n++){const s=e*i+n;t.push(s,s+1,s+i+1,s,s+i+1,s+i)}return new ee(Uint16Array.from(t),1)})();class WS{constructor(t,e){this.site=t,this.cities=e,this.worker.onmessage=n=>{this.out--,n.data.run===this.run&&this.answer(n.data),this.waiting.splice(0).forEach(s=>s())},this.worker.onerror=n=>console.error("wreck:",n.message),this.group.visible=!1}group=new fn;mat=new We({glslVersion:ze,vertexShader:zS,fragmentShader:BS,uniforms:{...Nt,uCell:{value:1},uL:{value:new B},uB:{value:new B},uYaw:{value:new Ht(1,0)},uBYaw:{value:new Ht(1,0)},uWall:{value:new Kt},uPaint:{value:new Kt}}});heap=new We({glslVersion:ze,vertexShader:HS,fragmentShader:GS,uniforms:{...Nt}});grids=new Map;pieces=new Map;heaps=new Map;standing=new Map;poses=new Map;bursts=[];worker=new Worker(new URL(""+new URL("wreck.worker-COkOrWfY.js",import.meta.url).href,import.meta.url),{type:"module"});frame=null;run=0;sent=new Set;queue=[];out=0;owed=0;idle=0;struck=!1;heard={felled:0,landed:[]};busy=!1;ms=0;waiting=[];tell(t){this.worker.postMessage(t)}here(t){const e=this.frame;return[ci(Je(t.lon)-e.mx)*e.k,-(Ye(t.lat)-e.my)*e.k,t.alt]}geo(t,e,n){const s=this.frame;return{lon:vi(s.mx+t/s.k),lat:yn(s.my-e/s.k),alt:n}}left(t){if(!this.frame)return!1;const e=this.here(t);return Math.hypot(e[0],e[1])>ap}open(t){this.frame={mx:Je(t.lon),my:Ye(t.lat),k:Sr(t.lat)},this.run++,this.sent.clear(),this.queue.length=0,this.busy=!1,this.owed=0,this.tell({do:"open",run:this.run,frame:this.frame})}give(t,e){const n=`${t}_${e}`;this.sent.has(n)||(this.sent.add(n),this.tell({do:"patch",patch:FS(this.site,this.frame,t,e)}))}near(t,e){(!this.frame||!this.standing.size&&!this.busy&&!this.struck&&this.left(t))&&this.open(t);const n=this.queue.shift();if(n){this.give(n[0],n[1]);return}const[s,a]=this.here(t),r=Math.floor(s/Tn),o=Math.floor(a/Tn);if(!(Math.hypot(s,a)>ap*1.4)){for(const[c,l]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!this.sent.has(`${r+c}_${o+l}`)&&e(this.geo((r+c+.5)*Tn,(o+l+.5)*Tn,0))){this.give(r+c,o+l);return}}}hit(t){this.frame||this.open(t.at);const[e,n]=this.here(t.at),s=Math.floor(e/Tn),a=Math.floor(n/Tn),r=t.r+40;for(let o=a-1;o<=a+1;o++)for(let c=s-1;c<=s+1;c++)this.sent.has(`${c}_${o}`)||(e>c*Tn-r&&e<(c+1)*Tn+r&&n>o*Tn-r&&n<(o+1)*Tn+r?this.give(c,o):this.queue.some(l=>l[0]===c&&l[1]===o)||this.queue.push([c,o]));this.tell({do:"hit",blow:{at:{...t.at},v:[...t.v],r:t.r}}),this.struck=this.busy=!0,this.idle=0,this.bursts.push({at:{...t.at},r:t.r,v:[0,0,0],kind:"chips"})}tick(){this.frame&&this.struck&&(this.busy||this.idle++<30)&&(this.owed=Math.min(this.owed+1,8),this.out<2&&(this.tell({do:"step",ticks:this.owed}),this.out++,this.owed=0));const t=this.heard;return(t.felled||t.landed.length)&&(this.heard={felled:0,landed:[]}),t}async caught(){for(;this.out>0;)await new Promise(t=>this.waiting.push(t))}solid(t){if(!this.standing.size)return null;const[e,n,s]=this.here(t);for(const[a,{solid:r}]of this.standing){if(!r||s<r.oz)continue;const o=Math.cos(r.yaw),c=Math.sin(r.yaw),l=Math.floor((e*o+n*c-r.ox)/r.cell),h=Math.floor((-e*c+n*o-r.oy)/r.cell),u=Math.floor((s-r.oz)/r.cell);if(l>=0&&h>=0&&l<r.nx&&h<r.ny&&u<r.nz&&r.mat[l+r.nx*(h+r.ny*u)])return a}return null}*tops(){for(const t of this.standing.values())yield[t.id,t.top]}get opened(){return this.standing.size>0}answer(t){this.busy=t.busy,t.busy&&(this.idle=0),this.ms+=(t.ms/t.ticks-this.ms)*.08,this.heard.felled+=t.felled.length;for(const e of t.standing){const n=e.id.indexOf("#"),s=!this.standing.has(e.id);this.standing.set(e.id,e),this.put(this.grids,e.id,e.mesh,e.id),s&&this.cities.hide(e.id.slice(0,n),e.id.slice(n+1))}for(const e of t.pieces)this.put(this.pieces,e.id,e.mesh,e.of);for(let e=0;e<t.poses.length;e+=op)this.poses.set(t.poses[e],t.poses.subarray(e,e+op));for(const e of t.gone)this.put(this.pieces,e,null,""),this.poses.delete(e);for(const e of t.heaps)this.lay(e.key,e.pos,e.nrm,e.wall);for(let e=0;e<t.puffs.length;e+=OS)this.bursts.push({at:this.geo(t.puffs[e],t.puffs[e+1],t.puffs[e+2]),r:t.puffs[e+3],v:[0,0,0],kind:"dust"});for(let e=0;e<t.landed.length;e+=4)this.heard.landed.push({at:this.geo(t.landed[e],t.landed[e+1],t.landed[e+2]),r:t.landed[e+3]})}put(t,e,n,s){const a=t.get(e);if(!n){a&&(this.group.remove(a),a.geometry.dispose(),t.delete(e));return}const r=new Os;if(r.setIndex(lp),r.setAttribute("face",new Rn(n.faces,4)),r.instanceCount=n.faces.length/4,r.boundingSphere=new ga(new B(n.ball[0],n.ball[2],-n.ball[1]),n.ball[3]),a){a.geometry.dispose(),a.geometry=r,Object.assign(a.userData.look,{cell:n.cell}),a.userData.look.l.set(...n.l);return}const o=new Zt(r,this.mat),c=this.look(n,s);o.userData.look=c,o.onBeforeRender=()=>{const l=this.mat.uniforms;l.uCell.value=c.cell,l.uL.value=c.l,l.uB.value=c.b,l.uYaw.value=c.yaw,l.uBYaw.value=c.byaw,l.uWall.value=c.wall,l.uPaint.value=c.paint,this.mat.uniformsNeedUpdate=!0},this.group.add(o),t.set(e,o)}look(t,e){const n=this.frame,s=e.indexOf("#"),a=this.cities.paint(e.slice(0,s),e.slice(s+1))??{col:[.7,.68,.64],kind:1.5,x:n.mx,y:n.my,unit:n.k,base:0};return{cell:t.cell,l:new B(...t.l),b:new B(...t.b),yaw:new Ht(Math.cos(t.yaw),Math.sin(t.yaw)),byaw:new Ht(Math.cos(t.byaw),Math.sin(t.byaw)),wall:new Kt((n.mx-a.x)*a.unit,(n.my-a.y)*a.unit,a.unit/n.k,a.base),paint:new Kt(...a.col,a.kind)}}lay(t,e,n,s){const a=this.heaps.get(t);if(!e){a&&(this.group.remove(a),a.geometry.dispose(),this.heaps.delete(t));return}const r=new ge;if(r.setIndex(VS),r.setAttribute("position",new ee(e,3)),r.setAttribute("normal",new ee(n,3)),r.setAttribute("wall",new ee(s,4)),r.computeBoundingSphere(),a){a.geometry.dispose(),a.geometry=r;return}const o=new Zt(r,this.heap);this.group.add(o),this.heaps.set(t,o)}update(t,e){if(this.group.visible=!!this.frame&&this.standing.size>0,!this.group.visible)return;const n=this.frame;t.place(this.group,{mx:n.mx,my:n.my,alt:0,k:n.k});for(const[s,a]of this.poses){const r=this.pieces.get(s);if(!r)continue;const o=a[13]===1;if(o&&r.userData.still)continue;const c=r.userData.seen?1-Math.exp(-e*22):1;bh.set(a[1],a[3],-a[2]),r.position.lerp(bh,c),cp.set(a[4],a[6],-a[5],a[7]),r.quaternion.slerp(cp,c),r.userData.seen=!0,r.userData.still=o&&r.position.distanceToSquared(bh)<1e-4,!o&&a[11]>20&&Math.hypot(a[8],a[9],a[10])>6&&Math.random()<e*5&&this.bursts.push({at:this.geo(a[1],a[2],a[3]),r:Math.min(26,a[12]*1.1),v:[a[8]*.25,a[10]*.2,-a[9]*.25],kind:"dust"})}}drop(){for(const t of[this.grids,this.pieces,this.heaps]){for(const e of t.values())this.group.remove(e),e.geometry.dispose();t.clear()}this.standing.clear(),this.poses.clear(),this.frame=null,this.run++,this.busy=this.struck=!1,this.owed=0,this.tell({do:"drop"})}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}warm(){const t=new Os;t.setIndex(lp),t.setAttribute("face",new Rn(new Uint16Array(4),4)),t.instanceCount=1;const e=new ge;for(const[n,s]of[["position",3],["normal",3],["wall",4]])e.setAttribute(n,new ee(new Float32Array(3*s),s));return[new Zt(t,this.mat),new Zt(e,this.heap)]}}const cp=new wr,bh=new B;class qS{scene=new pu;eye=new zM;jobs=new pS;snow=new Qb(t3);ground_;streets;marks;cities;wreck;dust;scars=new z_;sky=U3();heavens;changed=new Set;recall=async()=>{};last=null;constructor(t){this.heavens=new k3(t,this.sky),this.jobs.ask({do:"clouds"}).then(n=>this.heavens.noise(n.clouds)),this.streets=new lS(this.jobs,(n,s,a,r)=>this.marks.regions(n,s,a,r)),this.ground_=new dS(this.jobs,t,this.streets,this.snow);{const n=new rs(H3(),Nu,Nu);n.wrapS=n.wrapT=rr,n.minFilter=gi,n.magFilter=Re,n.generateMipmaps=!0,n.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),n.needsUpdate=!0,Nt.uGrain.value=n}this.marks=new US(this.jobs,(n,s)=>this.ground_.heightAt(n,s)),this.cities=new B3(this.jobs,(n,s,a,r)=>this.marks.regions(n,s,a,r));const e=(n,s)=>{const a=this.ground_.heightAt(vi(n),yn(s));return a>-1/0?a:0};this.wreck=new WS({blocks:(n,s,a,r)=>this.cities.blocks(n,s,a,r),ground:e},this.cities),this.dust=new c3((n,s)=>Math.max(-50,this.ground_.heightAt(n,s))),this.cities.onTile=n=>{this.recall(n).then(()=>this.wear(n))},this.scene.add(this.ground_.group,this.streets.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group,this.heavens.drops.mesh)}set(t){this.heavens.set(t),this.streets.reach.value=t.reach,this.streets.plenty=t.plenty,this.cities.far=t.city}wear(t){for(const[e,n]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,e)||this.cities.cut(t,e,n/10)}ground(t,e){const n=this.ground_.heightAt(t,e);return n>-1/0?Math.max(n,0):n}meets(t){const e=this.marks.at(t);if(e)return{kind:"landmark",id:e.id,name:e.name};if(this.streets.at(t))return{kind:"landmark",id:"bridge",name:"a bridge"};const n=this.wreck.solid(t);if(n)return{kind:"building",id:n};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}craft=Ro;turn=0;feel(){const t=this.craft,e=[[0,0]],n=Math.ceil(t.wing/6),s=t.nose>6?Math.ceil(t.nose/8):0,a=t.tail>7?Math.ceil(t.tail/9):0;for(let r=1;r<=n;r++)for(const o of[-1,1])e.push([-t.tail*.3*r/n*(t.wing>10?1:0),o*t.wing*r/n]);for(let r=1;r<=s;r++)e.push([t.nose*r/s,0]);for(let r=1;r<=a;r++)e.push([-t.tail*r/a,0]);return e}touches(t,e,n){return this.feel().some(([s,a])=>this.meets(ce(t,e[0]*a+n[0]*s,e[1]*a+n[1]*s,e[2]*a+n[2]*s))!==null)}strike(t,e,n){const s=this.feel();this.turn++;for(let a=0;a<s.length;a++){const[r,o]=s[s.length>5?(a+this.turn)%s.length:a],c=r||o?ce(t,e[0]*o+n[0]*r,e[1]*o+n[1]*r,e[2]*o+n[2]*r):t,l=this.meets(c);if(l)return l.kind==="landmark"?l:this.last&&Math.hypot(...Pe(this.last,t))<5?null:(this.last={...t},s.length>5?{...l,at:c}:l)}return null}hit(t,e,n){this.wreck.left(t)&&this.settle(!0),this.wreck.hit({at:t,v:e,r:n})}settle(t=!1){for(const[e,n]of this.wreck.tops()){const s=e.indexOf("#"),a=e.slice(0,s),r=e.slice(s+1);this.scars.cut(a,r,n)&&this.changed.add(a),t&&this.cities.cut(a,r,this.scars.topOf(a,r)??n)}t&&this.wreck.drop()}mend(){this.wreck.drop();for(const[t,e]of this.scars.tiles){this.changed.add(t);for(const n of e.keys())this.cities.cut(t,n,1/0)}for(const t of this.cities.tiles.values())for(const e of[...t.hidden])this.cities.cut(t.key,e,1/0);this.scars.clear()}tick(){return this.wreck.tick()}ready(t){t.alt-this.ground(t.lon,t.lat)<900&&this.wreck.near(t,e=>this.cities.ready(e)&&this.ground_.ready(e.lon,e.lat,13))}warm(t,e,n=[]){const s=new pu;for(const a of[...this.wreck.warm(),...this.dust.warm(),...this.streets.warm(),...n])a.frustumCulled=!1,s.add(a);Yl(t,[s],e,Uu),this.heavens.bounce.warm(),this.heavens.picture.render(s,e,.01)}primed=!1;prime(t,e){if(this.primed)return;this.primed=!0;const n=this.heavens.picture.renderer,s=new Bn(4,4),a=n.getRenderTarget();n.setRenderTarget(s);const r=e.visible,o=[];e.visible=!0;for(const c of[this.cities.group,this.marks.group,this.ground_.group,e])c.traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,o.push(l))});Yl(n,[this.cities.group,this.marks.group,this.ground_.group,e],t,Uu),e.visible=r;for(const c of o)c.frustumCulled=!0;n.setRenderTarget(a),s.dispose()}draw(t,e,n,s){this.eye.set(t),Nt.uEye.value=Math.max(0,t.alt),Nt.uTime.value=e%3600;const a=Math.max(0,this.ground_.heightAt(t.lon,t.lat));this.high=t.alt-a,this.lies(t,a,n),this.heavens.update(this.eye,a,n),this.streets.update(this.eye,e,s,this.high),this.ground_.update(this.eye,e),this.cities.update(this.eye,e,s),this.marks.update(this.eye,e,n),this.wreck.update(this.eye,n);for(const r of this.wreck.bursts.splice(0))this.dust.burst(r);this.dust.update(this.eye,n)}lies(t,e,n){const s=this.heavens.real?this.heavens.skies:null,a=s?s.told+1:0;a!==this.heard&&(this.heard=a,this.snow.said=s?(o,c)=>s.round(o,c):null,this.snow.turn++);const r=this.snow.at(t.lon,t.lat);this.line=Math.abs(r-this.line)>4e3||n<=0?r:this.line+(r-this.line)*(1-Math.exp(-n/1.4)),Nt.uSnow.value=this.line-t.alt,Nt.uLeaves.value.set(...Y3(t.lat,Rm(this.snow.season,t.lat,new Date))),this.heavens.lying=Math.max(0,Math.min(1,(e-this.line)/400+.3))}heard=0;line=9e3;high=0;show(t,e,n){this.heavens.show(this.scene,t,[this.cities.group,this.streets.group,this.marks.group,this.wreck.group,...n],[this.ground_.group],e,this.high)}}const Hm="Terrain: Mapterhorn (mapterhorn.com/attribution)";var $S=Object.defineProperty,XS=Math.pow,Me=(i,t)=>$S(i,"name",{value:t,configurable:!0}),sn=(i,t,e)=>new Promise((n,s)=>{var a=c=>{try{o(e.next(c))}catch(l){s(l)}},r=c=>{try{o(e.throw(c))}catch(l){s(l)}},o=c=>c.done?n(c.value):Promise.resolve(c.value).then(a,r);o((e=e.apply(i,t)).next())});Me((i,t)=>{let e=!1,n="",s=L.GridLayer.extend({createTile:Me((a,r)=>{let o=document.createElement("img"),c=new AbortController,l=c.signal;return o.cancel=()=>{c.abort()},e||(i.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?n="image/png":h.tileType===3?n="image/jpeg":h.tileType===4?n="image/webp":h.tileType===5&&(n="image/avif")}),e=!0),i.getZxy(a.z,a.x,a.y,l).then(h=>{if(h){let u=new Blob([h.data],{type:n}),f=window.URL.createObjectURL(u);o.src=f}else o.style.display="none";o.cancel=void 0,r(void 0,o)}).catch(h=>{if(h.name!=="AbortError")throw h}),o},"createTile"),_removeTile:Me(function(a){let r=this._tiles[a];r&&(r.el.cancel&&r.el.cancel(),r.el.src&&window.URL.revokeObjectURL(r.el.src),r.el.width=0,r.el.height=0,r.el.deleted=!0,L.DomUtil.remove(r.el),delete this._tiles[a],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(a)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var YS=Me(i=>(t,e)=>{if(e instanceof AbortController)return i(t,e);let n=new AbortController;return i(t,n).then(s=>e(void 0,s.data,s.cacheControl||"",s.expires||""),s=>e(s)).catch(s=>e(s)),{cancel:Me(()=>n.abort(),"cancel")}},"v3compat"),jS=class{constructor(t){this.tilev4=Me((e,n)=>sn(this,null,function*(){if(e.type==="json"){let d=e.url.substr(10),g=this.tiles.get(d);if(g||(g=new hp(d),this.tiles.set(d,g)),this.metadata){let m=yield g.getTileJson(e.url);return n.signal.throwIfAborted(),{data:m}}let v=yield g.getHeader();return n.signal.throwIfAborted(),(v.minLon>=v.maxLon||v.minLat>=v.maxLat)&&console.error(`Bounds of PMTiles archive ${v.minLon},${v.minLat},${v.maxLon},${v.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:v.minZoom,maxzoom:v.maxZoom,bounds:[v.minLon,v.minLat,v.maxLon,v.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),a=e.url.match(s);if(!a)throw new Error("Invalid PMTiles protocol URL");let r=a[1],o=this.tiles.get(r);o||(o=new hp(r),this.tiles.set(r,o));let c=a[2],l=a[3],h=a[4],u=yield o?.getZxy(+c,+l,+h,n.signal);if(n.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield o.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=YS(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};Me(jS,"Protocol");function Gm(i,t){return(t>>>0)*4294967296+(i>>>0)}Me(Gm,"toNum");function Vm(i,t){let e=t.buf,n=e[t.pos++],s=(n&112)>>4;if(n<128||(n=e[t.pos++],s|=(n&127)<<3,n<128)||(n=e[t.pos++],s|=(n&127)<<10,n<128)||(n=e[t.pos++],s|=(n&127)<<17,n<128)||(n=e[t.pos++],s|=(n&127)<<24,n<128)||(n=e[t.pos++],s|=(n&1)<<31,n<128))return Gm(i,s);throw new Error("Expected varint not more than 10 bytes")}Me(Vm,"readVarintRemainder");function Ba(i){let t=i.buf,e=t[i.pos++],n=e&127;return e<128||(e=t[i.pos++],n|=(e&127)<<7,e<128)||(e=t[i.pos++],n|=(e&127)<<14,e<128)||(e=t[i.pos++],n|=(e&127)<<21,e<128)?n:(e=t[i.pos],n|=(e&15)<<28,Vm(n,i))}Me(Ba,"readVarint");function R0(i,t,e,n,s){return s===0?n!==0?[i-1-e,i-1-t]:[e,t]:[t,e]}Me(R0,"rotate");function Wm(i,t,e){if(i>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<i||e>=1<<i)throw new Error("tile x/y outside zoom level bounds");let n=((1<<i)*(1<<i)-1)/3,s=i-1,[a,r]=[t,e];for(let o=1<<s;o>0;o>>=1){let c=a&o,l=r&o;n+=(3*c^l)*(1<<s),[a,r]=R0(o,a,r,c,l),s--}return n}Me(Wm,"zxyToTileId");function qm(i){let t=3*i+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}Me(qm,"tileIdToZ");function KS(i){let t=qm(i)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let e=((1<<t)*(1<<t)-1)/3,n=i-e,s=0,a=0,r=1<<t;for(let o=1;o<r;o<<=1){let c=o&n/2,l=o&(n^c);[s,a]=R0(o,s,a,c,l),n=n/2,s+=c,a+=l}return[t,s,a]}Me(KS,"tileIdToZxy");var ZS=(i=>(i[i.Unknown=0]="Unknown",i[i.None=1]="None",i[i.Gzip=2]="Gzip",i[i.Brotli=3]="Brotli",i[i.Zstd=4]="Zstd",i))(ZS||{});function mc(i,t){return sn(this,null,function*(){if(t===1||t===0)return i;if(t===2){if(typeof globalThis.DecompressionStream>"u")return N_(new Uint8Array(i));let e=new Response(i).body;if(!e)throw new Error("Failed to read response stream");let n=e.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(n).arrayBuffer()}throw new Error("Compression method not supported")})}Me(mc,"defaultDecompress");var JS=(i=>(i[i.Unknown=0]="Unknown",i[i.Mvt=1]="Mvt",i[i.Png=2]="Png",i[i.Jpeg=3]="Jpeg",i[i.Webp=4]="Webp",i[i.Avif=5]="Avif",i[i.Mlt=6]="Mlt",i))(JS||{});function $m(i){return i===1?".mvt":i===2?".png":i===3?".jpg":i===4?".webp":i===5?".avif":i===6?".mlt":""}Me($m,"tileTypeExt");var QS=127;function Xm(i,t){let e=0,n=i.length-1;for(;e<=n;){let s=n+e>>1,a=t-i[s].tileId;if(a>0)e=s+1;else if(a<0)n=s-1;else return i[s]}return n>=0&&(i[n].runLength===0||t-i[n].tileId<i[n].runLength)?i[n]:null}Me(Xm,"findTile");var t5=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,e){return sn(this,null,function*(){return{data:yield this.file.slice(t,t+e).arrayBuffer()}})}};Me(t5,"FileSource");var Ym=class{constructor(t,e=new Headers,n=void 0){var s,a;this.url=t,this.customHeaders=e,this.credentials=n,this.mustReload=!1;let r="";"navigator"in globalThis&&(r=(a=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?a:"");let o=r.indexOf("Windows")>-1,c=/Chrome|Chromium|Edg|OPR|Brave/.test(r);this.chromeWindowsNoCache=!1,o&&c&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,e,n,s){return sn(this,null,function*(){let a,r;n?r=n:(a=new AbortController,r=a.signal);let o=new Headers(this.customHeaders);o.set("range",`bytes=${t}-${t+e-1}`);let c;this.mustReload?c="reload":this.chromeWindowsNoCache&&(c="no-store");let l=yield fetch(this.url,{signal:r,cache:c,headers:o,credentials:this.credentials});if(t===0&&l.status===416){let f=l.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let d=+f.substr(8);o.set("range",`bytes=0-${d-1}`),l=yield fetch(this.url,{signal:r,cache:"reload",headers:o,credentials:this.credentials})}let h=l.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),l.status===416||s&&h&&h!==s)throw this.mustReload=!0,new Bu(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(l.status>=300)throw new Error(`Bad response code: ${l.status}`);let u=l.headers.get("Content-Length");if(l.status===200&&(!u||+u>e))throw a&&a.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield l.arrayBuffer(),etag:h||void 0,cacheControl:l.headers.get("Cache-Control")||void 0,expires:l.headers.get("Expires")||void 0}})}};Me(Ym,"FetchSource");var e5=Ym;function si(i,t){let e=i.getUint32(t+4,!0),n=i.getUint32(t+0,!0);return e*XS(2,32)+n}Me(si,"getUint64");function jm(i,t){let e=new DataView(i),n=e.getUint8(7);if(n>3)throw new Error(`Archive is spec version ${n} but this library supports up to spec version 3`);return{specVersion:n,rootDirectoryOffset:si(e,8),rootDirectoryLength:si(e,16),jsonMetadataOffset:si(e,24),jsonMetadataLength:si(e,32),leafDirectoryOffset:si(e,40),leafDirectoryLength:si(e,48),tileDataOffset:si(e,56),tileDataLength:si(e,64),numAddressedTiles:si(e,72),numTileEntries:si(e,80),numTileContents:si(e,88),clustered:e.getUint8(96)===1,internalCompression:e.getUint8(97),tileCompression:e.getUint8(98),tileType:e.getUint8(99),minZoom:e.getUint8(100),maxZoom:e.getUint8(101),minLon:e.getInt32(102,!0)/1e7,minLat:e.getInt32(106,!0)/1e7,maxLon:e.getInt32(110,!0)/1e7,maxLat:e.getInt32(114,!0)/1e7,centerZoom:e.getUint8(118),centerLon:e.getInt32(119,!0)/1e7,centerLat:e.getInt32(123,!0)/1e7,etag:t}}Me(jm,"bytesToHeader");function C0(i){let t={buf:new Uint8Array(i),pos:0},e=Ba(t),n=[],s=0;for(let a=0;a<e;a++){let r=Ba(t);n.push({tileId:s+r,offset:0,length:0,runLength:1}),s+=r}for(let a=0;a<e;a++)n[a].runLength=Ba(t);for(let a=0;a<e;a++)n[a].length=Ba(t);for(let a=0;a<e;a++){let r=Ba(t);r===0&&a>0?n[a].offset=n[a-1].offset+n[a-1].length:n[a].offset=r-1}return n}Me(C0,"deserializeIndex");var Km=class extends Error{};Me(Km,"EtagMismatch");var Bu=Km;function P0(i,t){return sn(this,null,function*(){let e=yield i.getBytes(0,16384);if(new DataView(e.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let n=e.data.slice(0,QS),s=jm(n,e.etag),a=e.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),r=`${i.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,o=C0(yield t(a,s.internalCompression));return[s,[r,o.length,o]]})}Me(P0,"getHeaderAndRoot");function L0(i,t,e,n,s,a){return sn(this,null,function*(){let r=yield i.getBytes(e,n,a,s.etag),o=yield t(r.data,s.internalCompression),c=C0(o);if(c.length===0)throw new Error("Empty directory is invalid");return c})}Me(L0,"getDirectory");var n5=class{constructor(t=100,e=!0,n=mc){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return sn(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,n.data;let s=yield P0(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(e,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,e,n,s,a){return sn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(r);if(o)return o.lastUsed=this.counter++,o.data;let c=yield L0(t,this.decompress,e,n,s,a);return this.cache.set(r,{lastUsed:this.counter++,data:c}),this.prune(),c})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return sn(this,null,function*(){this.cache.delete(t.getKey())})}};Me(n5,"ResolvedValueCache");var Zm=class{constructor(t=100,e=!0,n=mc){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return sn(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,yield n.data;let s=new Promise((a,r)=>{P0(t,this.decompress).then(o=>{o[1]&&this.cache.set(o[1][0],{lastUsed:this.counter++,data:Promise.resolve(o[1][2])}),a(o[0]),this.prune()}).catch(o=>{r(o)})});return this.cache.set(e,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,e,n){e.refs++,n.addEventListener("abort",()=>{--e.refs<=0&&this.pendingFetches.get(t)===e&&(e.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,e,n,s,a){return sn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(r);if(o){o.lastUsed=this.counter++;let u=this.pendingFetches.get(r);return u&&this.trackSignal(r,u,a??new AbortController().signal),yield o.data}let c=new AbortController,l={controller:c,refs:0};this.trackSignal(r,l,a??new AbortController().signal),this.pendingFetches.set(r,l);let h=new Promise((u,f)=>{L0(t,this.decompress,e,n,s,c.signal).then(d=>{this.pendingFetches.delete(r),u(d),this.prune()}).catch(d=>{f(d)})});return this.cache.set(r,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return sn(this,null,function*(){let e=t.getKey();if(this.invalidations.get(e))return yield this.invalidations.get(e);this.cache.delete(t.getKey());let n=new Promise((s,a)=>{this.getHeader(t).then(r=>{s(),this.invalidations.delete(e)}).catch(r=>{a(r)})});this.invalidations.set(e,n)})}};Me(Zm,"SharedPromiseCache");var i5=Zm,Jm=class{constructor(t,e,n){typeof t=="string"?this.source=new e5(t):this.source=t,n?this.decompress=n:this.decompress=mc,e?this.cache=e:this.cache=new i5}getHeader(){return sn(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,e,n,s){return sn(this,null,function*(){let a=Wm(t,e,n),r=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<r.minZoom||t>r.maxZoom)return;let o=r.rootDirectoryOffset,c=r.rootDirectoryLength;for(let l=0;l<=3;l++){let h=yield this.cache.getDirectory(this.source,o,c,r,s);s?.throwIfAborted();let u=Xm(h,a);if(u){if(u.runLength>0){let f=yield this.source.getBytes(r.tileDataOffset+u.offset,u.length,s,r.etag);return{data:yield this.decompress(f.data,r.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}o=r.leafDirectoryOffset+u.offset,c=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,e,n,s){return sn(this,null,function*(){try{return yield this.getZxyAttempt(t,e,n,s)}catch(a){if(a instanceof Bu)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,e,n,s);throw a}})}getMetadataAttempt(){return sn(this,null,function*(){let t=yield this.cache.getHeader(this.source),e=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),n=yield this.decompress(e.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(n))})}getMetadata(){return sn(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof Bu)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return sn(this,null,function*(){let e=yield this.getHeader(),n=yield this.getMetadata(),s=$m(e.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:n.vector_layers,attribution:n.attribution,description:n.description,name:n.name,version:n.version,bounds:[e.minLon,e.minLat,e.maxLon,e.maxLat],center:[e.centerLon,e.centerLat,e.centerZoom],minzoom:e.minZoom,maxzoom:e.maxZoom}})}};Me(Jm,"PMTiles");var hp=Jm;const Qm="Buildings and streets: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",$=i=>document.querySelector(i),we=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Tr=new URLSearchParams(location.search),dr=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,wi=new Lw({canvas:$("#view"),antialias:!1,powerPreference:"high-performance"});wi.outputColorSpace=ua;wi.setClearColor(10466502);wi.setPixelRatio(Math.min(devicePixelRatio,Number(Tr.get("dpr"))||2));const Un=new Yn(62,1,1.5,16e5),t1=()=>{wi.setSize(innerWidth,innerHeight,!1),Un.aspect=innerWidth/innerHeight,Un.updateProjectionMatrix()};addEventListener("resize",t1);t1();const ot=new qS(wi),Fe=new kb(document.body),te=new mM,pr=te.chase,fa=new n3(ot,Tr),rn=new dc(Number(qt.get("volume","0.7")),qt.get("loud","0")==="1"),ie=new rM(10);Fe.pull=qt.get("pull","1")==="1";const jl=new Cb($("#six"));let ir=qt.get("six","1")==="1";function e1(i){ir=i,qt.set("six",i?"1":"0"),document.body.classList.toggle("six",i)}let St=Hs(Tr.get("craft")??qt.get("craft","stunt")),ye=(Tr.get("real")??qt.get("real","0"))==="1";const Ge=new er(St.id),Ns=new er("stunt",1,.55),Hn=new Po(S0());Ns.visible=!1;ot.scene.add(Ge,Ns,Hn.group);const k0=new KM,n1=new p_,i1=new g_($("#guide"));ot.scene.add(k0.group,n1.group);let Ka=null,Et="cover",Z=Xp({lon:-122.4935,lat:37.8105,alt:130},Fn(62)),Pn=0,Ke={at:Z.at,q:Z.q,fov:62},s1=0,Kl=0,da=0,na=qt.get("scars","1")==="1";const Fs=[],I0=new QM,Mi=new $w(f0(St.id)),Ll=new Yw((i,t)=>Math.hypot(...Pe(i,t)));ot.scene.add(I0.mesh);let Ci=!0;const hn=new Map;let mr=new Map;function gr(i,t){try{const e=rb(i),n=hn.get(e.id);if(n)return n.mine||=t,n;const s={post:e,bytes:i,mine:t,ribbon:null,course:e.flight&&e.kind!=="note"?new Mu(e.flight,e.kind,e.limits):null,mark:null,found:!1};return hn.set(e.id,s),s}catch(e){return console.warn("a post that will not open:",e.message),null}}async function s5(){try{const i=await fetch("ribbons/index.json");if(!i.ok)return;for(const t of await i.json()){const e=await fetch(`ribbons/${t}`);e.ok&&gr(new Uint8Array(await e.arrayBuffer()),!1)}}catch{}}const a5=i=>`${location.origin}${location.pathname}#r=${lb(i.bytes)}`,a1=()=>Math.floor(Date.now()/864e5);let D0=0;function on(i,t=3){const e=$("#say");e.innerHTML=i,e.classList.add("on"),D0=Pn+t}const Hu=[];function ke(i,t=1){const e=X_(i,t);e.length&&(Hu.push(...e),gc())}function gc(){document.body.classList.toggle("armed",Xe("guns")),Xe("pen")||(Ci=!0),$("#wind").hidden=!Xe("wind"),ko(),v1()}function ko(i){i!==void 0&&(Ci=!0,Oi=i);const t=Ci?Oi:Ls;Hn.paint(t),ie.dye=t;const e=$("#pen");e.hidden=!Xe("pen"),e.classList.toggle("up",!Ci),e.setAttribute("aria-pressed",String(!Ci)),e.querySelector("i").style.background=uc(Oi),e.querySelector("span").textContent=Ci?"Lift pen":"Pen down"}let Oi=S0();function vc(){if(!Xe("pen")){on(`<b>The pen</b><small>${hc("pen")}</small>`,3);return}Ci=!Ci,ko()}function r1(){let i=0,t=0,e=0;for(const[n,s]of mr){const a=hn.get(n)?.course;if(!a)continue;const r=a.medal(s);r!=="done"&&i++,r==="gold"&&(t++,a.kind==="race"&&e++)}ke("ribbons",mr.size),ke("medals",i),ke("golds",t),ke("racegold",e)}function r5(i){const t=Co(Z),e=ot.ground(Z.at.lon,Z.at.lat);ke("far",t*i),ke("high",Z.at.alt),ke("mach",Z.real?.mach??t/340),Z.real&&ke("pull",aa),e>-1/0&&Z.at.alt-Math.max(0,e)<30&&ke("low",i),ps(Z.q)[1]<-.5&&ke("upside",i),Math.abs(Z.at.lat)>66.56&&ke("polar")}function o5(){if(!Hu.length||Pn<D0+.4||Et!=="fly")return;const i=Hu.shift();if(rn.sound?.earned(),typeof i=="number"){on(`New trail: <b>${we(wn[i].name)}</b><small>Write with it from CON.</small>`,4);return}const t=x0(i),e=matchMedia("(pointer:coarse)").matches;on(`Earned: <b>${t.name}</b><small>${i==="guns"?`${e?"FIRE":"Space"} shoots. This one has ${f0(St.id).name}.`:i==="pen"?`${e?"Its button":"P"} lifts it and puts it down.`:i==="wind"?`${e?"Its button":"T"} takes back fifteen seconds. Tap again for more.`:"Start one from the menu, over any city."}</small>`,5)}function bo(i){const t=Pe(Ke.at,i),e=Math.hypot(...t)||1,n=Ln(Ke.q);return[e,(t[0]*n[0]+t[1]*n[1]+t[2]*n[2])/e]}let o1=null,Gu=[0,0,0];function up(i,t){const e=rn.sound;if(!e)return;const n=Et==="watch"?Le:null,s=n?Hs(n.k?.post.plane??St.id):St,a=n?Gu:Z.v,r=Math.hypot(...a),[o,c]=bo(t),l=Pe(Ke.at,t),h=n?null:Z.real,u=s.aero.wet>s.aero.dry,f=h?h.power:n?.7:Za?.boost?1:Za?.brake?.25:.4+.35*(Za?.throttle??.6),d=n?!te.away:te.cam==="ground";e.frame({craft:s.id,power:h&&u?Math.min(1,f/ri):f,burn:u?h?Math.max(0,f-ri)/(1-ri):!n&&Za?.boost?1:0:0,speed:r,brisk:r/pr.cruise,g:h?.g??1,edge:h?Math.max(h.aoa/s.aero.stall,h.stalled):n?0:Math.max(0,1.9-r/s.arcade.stall),mach:h?.mach??r/340,far:o,near:pr.size*20,closing:d?-(a[0]*l[0]+a[1]*l[1]+a[2]*l[2])/Math.max(1,o):0,pan:d?c:0,inside:!n&&te.inside,warn:Et==="fly"&&document.body.classList.contains("warned")?$("#warn").classList.contains("out")?2:1:0,still:Et!=="fly"&&Et!=="watch",gun:Mi.gun,fire:Et==="fly"&&Xe("guns")&&Fe.fire?Mi.turning:0},i)}te.cam=(i=>Sl.includes(i)&&i!=="ground"?i:"chase")(qt.get("cam","chase"));function U0(){te.cam=Sl[(Sl.indexOf(te.cam)+1)%Sl.length],qt.set("cam",te.cam),on(dM[te.cam],1.3)}{const i=$("#view");let t=null,e=0,n=0,s=0,a=0;i.addEventListener("pointerdown",o=>{t=o.pointerId,e=o.clientX,n=o.clientY,s=0,a=performance.now();try{i.setPointerCapture(t)}catch{}}),i.addEventListener("pointermove",o=>{if(o.pointerId!==t)return;const c=2.4/Math.min(innerWidth,innerHeight),l=o.clientX-e,h=o.clientY-n;e=o.clientX,n=o.clientY,s+=Math.hypot(l,h),s>7&&te.look(-l*c,h*c)});const r=o=>{o.pointerId===t&&(t=null,(s<=7&&performance.now()-a<400||Math.abs(te.want.yaw)+Math.abs(te.want.pitch)<.2)&&te.ahead())};for(const o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,r)}$("#ahead").onclick=()=>{te.ahead(),$("#ahead").blur()};Fe.onPad=i=>{i==="cam"?U0():te.ahead()};let de=null,So=null;function l5(i){de={k:i,a:new r_(i.course,Ve)},Ns.become(i.post.plane),So=i.post.id,rn.sound?.begin(),on(`<b>${we(i.post.name)}</b><small>by ${we(i.post.by||"someone")}${h1(i)} · ${i.post.kind==="race"?`beat ${dr(i.course.par)}`:"stay on the line"}</small>${c5(i.course.limits)}`,4)}function c5(i){const t=i.over==="ground"?"above the ground":"above the sea",e=[i.rings.length?`${i.rings.length} rings`:"",i.ceiling!==null?`under ${an(i.ceiling)}${i.deck===null?` ${t}`:""}`:"",i.deck!==null?`over ${an(i.deck)} ${t}`:"",i.line!==null?`within ${an(i.line)} of the line`:""].filter(Boolean);return e.length?`<small>${e.join(" · ")}</small>`:""}function Eo(){de?.k.ribbon&&(de.k.ribbon.mat.uniforms.uDone.value=-1),de=null,Ns.visible=!1,$("#run").hidden=!0}function h5(){for(const i of hn.values())if(!(!i.course||de)){if(So===i.post.id){Math.hypot(...Pe(i.post.at,Z.at))>300&&(So=null);continue}i.course.begins(Z.at,Z.q)&&l5(i)}for(const i of hn.values())i.post.kind==="note"&&!i.found&&Math.hypot(...Pe(i.post.at,Z.at))<70&&(i.found=!0,ke("read"),rn.sound?.ring(!0),on(`<q>${we(i.post.message)}</q><small>${we(i.post.by||"someone")}${i.post.name?`, ${we(i.post.name)}`:""}</small>`,7))}function u5(){if(!de)return;const{k:i,a:t}=de,e=t.passed.length,n=t.step(Z.at,ot.ground(Z.at.lon,Z.at.lat));if(t.passed.length>e){const s=t.passed.at(-1);i1.ring(s),rn.sound?.ring(s),s&&ke("rings"),s||on(`Missed a ring<small>${i.course.kind==="race"?`+${ql.race} s`:`+${an(ql.trace)}`}</small>`,1.6)}if(n){const s=t.done,a=i.course,r=mr.get(i.post.id),o=a.medal(s),c=`${an(s.off)} off the line${s.missed===void 0?"":` · ${a.rings.length-s.missed} of ${a.rings.length} rings`}`;(!r||a.better(s,r))&&(mr.set(i.post.id,s),Fi.keepBest(i.post.id,s)),on(`<b>${o==="done"?"Flown":o[0].toUpperCase()+o.slice(1)}</b> ${dr(s.seconds)} · ${c}${i.post.message?`<q>${we(i.post.message)}</q>`:""}<small>${we(i.post.by||"someone")} flew it in ${dr(a.par)}</small>`,9),i.found=!0,rn.sound?.finish(o),r1(),i.post.message&&ke("read"),Eo();return}t.lost&&(rn.sound?.ring(!1),on(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),Eo())}function vr(i,t,e,n=!1){if(!ye)return Xp(i,t,Math.max(St.arcade.slow,e??St.arcade.cruise));const s=Hw(St,i.alt),a=Math.max(s*.75,Math.min(Math.max(s*1.5,zl(St,i.alt)*.97),e??s));n&&(t=$e(t,Ze([1,0,0],-Kp(St,i.alt,a).aoa)));const r=Zp(St,i,t,a);return Fe.lever=r.real.power,r}function N0(i){pr.suit(i.nose+i.tail,ye?i.start:i.arcade.cruise,ye?i.start*2:i.arcade.boost),te.shape=[i.wing,i.nose,i.tail],Hn.clearOf(pr.size*20)}function l1(){qt.set("craft",St.id),qt.set("real",ye?"1":"0"),qt.set("side",xr?"1":"0"),Fe.real=ye,ot.craft=St,Mi.suit(f0(St.id)),Ge.become(St.id),jl.suit(St,ye),Hn.half=g0(St.wing),Hn.behind=St.tail*.92,N0(St),document.body.classList.toggle("real",ye),document.body.classList.toggle("mirror",xr),$("#pads [data-hold=brake]").hidden=ye&&!St.aero.brake,$("#pads [data-hold=brake]").textContent=ye?"BRAKE":"SLOW"}e1(ir);let xr=qt.get("side","0")==="1",ca=qt.get("high","0")==="1",Zl=!1;function eo(i){if(i.high!==void 0){if(ca=i.high,qt.set("high",ca?"1":"0"),Et==="paused"){const n=Math.max(0,ot.ground(Z.at.lon,Z.at.lat));pa({...Z.at,alt:ca?St.high:n+400+St.room},Fn(va(Z.q))),Zl=!0}return}const t=!!Z.real,e=i.craft!==void 0||i.real!==void 0;if(St=Hs(i.craft??St.id),ye=i.real??ye,xr=i.lefty??xr,e){const n=Co(Z);Z=vr(Z.at,Z.q,n,t),de&&Eo()}l1(),te.reset()}function pa(i,t=Z.q,e){Z=vr(i,t,e),ie.clear(),Hn.clear(),te.reset(),Fs.length=0,Ll.clear(),jn=null,$("#wind").classList.remove("on"),So=null,le=null,Eo()}function F0(i=ye?6:3){const t=Math.max(0,ie.n-1-Math.round(i*ie.hz)),e=ie.n?ie.pose(t):{at:ce(Z.at,0,200,0),q:Z.q},n=t>0?Math.hypot(...Pe(ie.pose(t-1).at,e.at))*ie.hz:void 0;ie.cut(t+1),Z=vr(e.at,e.q,ye?n:void 0,!0),Ga={at:Z.at,q:Z.q},Hn.clear();for(let s=Math.max(0,ie.n-600);s<ie.n;s++)Hn.paint(ie.inkOf(s)),Hn.push(ie.pose(s),ie.hz);ko(),te.reset(),Ge.visible=!0,Et="fly",de&&(on("Rewound. The course begins again at its start."),Eo())}let jn=null;const f5=new eM;let fp=0;function O0(){if(!Xe("wind")){Et==="fly"&&on(`<b>Wind back</b><small>${hc("wind")}</small>`,3);return}if(Et!=="fly"&&Et!=="down"&&Et!=="wind"||ie.n<2)return;jn||(jn=new tM((ie.n-1)/ie.hz),Fs.length=0,Et="wind",$("#wind").classList.add("on")),jn.tap();const i=Math.round(jn.back);on(`<b>${i<60?`${i} s`:`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`} back</b><small>${jn.spent?"That is where it began.":"Tap again for more."}</small>`,2.5)}function d5(){const i=Math.max(0,ie.n-1-jn.shown*ie.hz),t=Math.min(ie.n-2,Math.floor(i)),e=ie.pose(t),n=ie.pose(t+1),s=Pe(e.at,n.at),a=i-t;return{at:ce(e.at,s[0]*a,s[1]*a,s[2]*a),q:ac(e.q,n.q,a),v:[s[0]*ie.hz,s[1]*ie.hz,s[2]*ie.hz]}}function p5(){const i=jn.back;jn=null,$("#wind").classList.remove("on"),F0(i)}function c1(i){ke("crashes"),Et="down",s1=1.5,rn.sound?.crash(),Ge.visible=!1,ot.dust.burst({at:Z.at,r:5+St.wing*.45,v:[Z.v[0]*.2,6,Z.v[2]*.2],kind:"chips"}),on(i)}function z0(i,t){o1={...i},rn.sound?.hit(...bo(i),t)}let dp=0,Sh=null,fo=0;function m5(){const i=Xe("guns")&&Fe.fire&&!Z.down,t=Mi.pull(i,1/Ve,Z.at,Z.q,Z.v),e=Mi.gun;if(i&&ye&&e.kick){const s=Oe(Z.q),a=e.kick*Mi.turning/St.aero.mass/Ve;for(let r=0;r<3;r++)Z.v[r]-=s[r]*a}const n=Math.max(1,Math.ceil(e.rpm/60/40));for(const s of t){const a={r:s,hot:dp%4===0,lead:null,met:1/0};dp++%n===0||!Sh?Sh=a:a.lead=Sh,Fs.push(a)}}let g5=0,no={at:Z.at,q:Z.q};function v5(){const i=Mi.gun;if(Et!=="fly"||!Mi.turning||!Fe.fire||!Xe("guns")||te.inside)return null;const t=i.at[g5++%i.at.length],e=Oe(no.q),n=Ln(no.q),s=ps(no.q);return{at:ce(no.at,n[0]*t[0]+s[0]*t[1]-e[0]*t[2],n[1]*t[0]+s[1]*t[1]-e[1]*t[2],n[2]*t[0]+s[2]*t[1]-e[2]*t[2]),f:e}}function x5(){const i=Mi.gun,t=ds(Z.at.alt).rho/1.225;fo-=1/Ve;let e=0;for(const n of Fs){const{r:s}=n;let a=s.age>qw;if(n.lead)vu(s,1/Ve,i.drag,t),s.age>=n.lead.met&&(a=!0,ot.meets(s.at)?.kind==="building"?Ll.add(s):Math.random()<.3&&pp(s.at));else{const r=Math.max(2,Math.ceil(Math.hypot(...s.v)/Ve/6)),o=s.at.alt<ot.ground(s.at.lon,s.at.lat)+1e3;for(let c=0;c<r&&!a;c++){if(vu(s,1/Ve/r,i.drag,t),le&&om(le,s.at)){ke("saucers"),rn.sound?.pop(...bo(s.at)),ot.dust.burst({at:s.at,r:11,v:[0,2,0],kind:"chips"}),a=!0;break}if(!o)continue;const l=ot.meets(s.at);l?.kind==="building"?(Ll.add(s),a=!0,fo<=0&&(fo=.06,ot.dust.burst({at:s.at,r:2+2*s.bite,v:[-s.v[0]*.015,3,-s.v[2]*.015],kind:"chips"}))):(l||s.at.alt<ot.ground(s.at.lon,s.at.lat))&&(pp(s.at),a=!0)}a&&(n.met=s.age)}a||(Fs[e++]=n)}Fs.length=e;for(const n of Ll.take(1/Ve))ot.hit(n.at,[n.v[0]*.3,n.v[1]*.3,n.v[2]*.3],n.r),z0(n.at,n.r)}function pp(i){fo>0||(fo=.05,ot.dust.burst({at:i,r:3.5,v:[0,5,0],kind:"dust"}))}let le=null,B0=0,mp=0;function H0(i=1,t=0){const e=Oe(Z.q),n=Math.hypot(e[0],e[2])||1,s=ce(Z.at,e[0]/n*1100,0,e[2]/n*1100),a=Math.max(0,ot.ground(s.lon,s.lat)),r=700/ot.eye.k,o=(s.lon+180)/360,c=Ye(s.lat),l=ot.cities.blocks(o-r,c-r,o+r,c+r).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=l[Math.min(5,l.length-1)]??a+30;i===1&&(B0=da),le=$M({...s,alt:Math.max(a+260,h+170)},Math.max(a+60,h*.6+a*.4),Math.floor(Z.at.lon*1e5),i,t),on(`<b>Wave ${i}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function y5(){if(!le)return;if(le.state!=="on"){Pn>mp&&(le.state==="cleared"?H0(le.wave+1,le.score):le=null);return}XM(le);for(let t=le.bombs.length-1;t>=0;t--){const e=le.bombs[t],n=ot.meets(e.at),s=ot.ground(e.at.lon,e.at.lat);if(n?.kind==="building")ot.hit(e.at,[0,-30,0],13),z0(e.at,13);else if(n||e.at.alt<s)ot.dust.burst({at:e.at,r:9,v:[0,6,0],kind:"chips"});else if(e.age<1500)continue;le.bombs.splice(t,1)}Et==="fly"&&om(le,Z.at,13.5+St.wing)&&(ke("saucers"),ot.dust.burst({at:Z.at,r:12,v:[0,0,0],kind:"chips"}),c1("Into a saucer"));const i=le.state;if(i!=="on"){mp=Pn+6,i==="cleared"&&(ke("waves"),rn.sound?.finish("silver"));const t=da-B0;on(i==="cleared"?`<b>Wave ${le.wave} is gone</b><small>${le.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${le.score.toLocaleString()} points, wave ${le.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let aa=1,Vu=0,Jl=null,Za=null;const w5=i=>ye?Ww(Z,i,ot,St):zw(Z,i,ot,St);function M5(){const i=Jl?Jl(Z):Fe.read(1/Ve);if(Za=i,Et==="fly"){for(const e of w5(i))if(e.type==="crash")c1(e.into==="ground"?"Into the ground":e.into==="building"?"Into a building":`Into ${we(e.name??"a landmark")}`);else if(e.type==="smash"){e.strike.id!=="piece"&&Kl++;{const n=Math.max(6.5,4+St.wing*.35);ot.hit(e.strike.at??Z.at,[...Z.v],n),z0(e.strike.at??Z.at,n)}}Z.real&&Z.real.g>aa&&(aa=Z.real.g,Vu=Pn),Z.tick%(Ve/ie.hz)===0&&!Z.down&&(ie.push(Z.at,Z.q),ie.n>9e3&&ie.drop(3e3)),m5(),Z.tick%6===0&&h5(),u5()}x5(),y5();const t=ot.tick();for(let e=0;e<t.felled;e++)da++,ke("felled"),rn.sound?.fall(...bo(o1??Z.at));for(const e of t.landed)rn.sound?.land(...bo(e.at),e.r)}let Le=null;function G0(i,t,e=t?.post.dye??0,n="fly"){const s=Hs(t?.post.plane??St.id);Ge.become(s.id),N0(s),te.reset(),te.ahead(),Le={f:i,t:0,cam:new gM(i,(a,r)=>Math.max(0,ot.ground(a,r)),Math.max(1,(s.nose+s.tail)/14)),k:t,back:n},Et="watch",Hi(!1),$("#stopwatch").hidden=!1,$("#stopwatch").textContent=n==="globe"?"Back to the trails":"Back to flying",$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!0,t&&on(`<b>${we(t.post.name)}</b><small>by ${we(t.post.by||"someone")}${h1(t)}</small>`,4)}function h1(i){return i.post.plane==="stunt"&&!i.post.real?"":`, in the ${Hs(i.post.plane).name}${i.post.real?", for real":""}`}function u1(){Le=null,Ge.become(St.id),N0(St),te.ahead(),$("#stopwatch").hidden=!0,$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!1,Ns.visible=!1,Ge.visible=!0,te.reset()}function f1(){const i=Le;if(i?.back==="globe"&&i.k){Do(i.k.post.id);return}if(u1(),Et="fly",i&&Math.hypot(...Pe(Z.at,Cn(i.f,i.t).at))>8e3){const t=Cn(i.f,0);d1(t.at,t.q)}}$("#stopwatch").onclick=f1;function d1(i,t){const e=Oe(t),n=Math.hypot(e[0],e[2])||1,s=420*Math.max(1,(ye?St.start:St.arcade.cruise)/95),a=ce(i,-e[0]/n*s,12,-e[2]/n*s);pa({...a,alt:Math.max(a.alt,ot.ground(a.lon,a.lat)+30)},Fn(va(t)))}function _5(i,t){const e=420*Math.max(1,(ye?St.start:St.arcade.cruise)/95),n=Oe(Fn(t)),s=St.wing+6,a=Ln(Fn(t)),r=(c,l)=>{for(let h=0;h<=c+20;h+=12)for(const u of[-s,0,s]){const f=ce(i,-n[0]*h+a[0]*u,h*l,-n[2]*h+a[2]*u);if(h>40&&ot.ground(f.lon,f.lat)+St.belly+6>f.alt||ot.meets(f))return!1}return!0};for(const c of[1,.75,.55,.4,.28])for(const l of[.03,.12,.25]){const h=e*c;if(r(h,l)){const u=ce(i,-n[0]*h,h*l,-n[2]*h);Z=vr(u,Fn(t,-Math.atan(l)*57.3));return}}let o=i.alt;for(let c=-e;c<=e*1.5;c+=25)for(const l of[-s,0,s]){const h=ce(i,n[0]*c+a[0]*l,0,n[2]*c+a[2]*l),u=ot.ground(h.lon,h.lat);u>o&&(o=u)}Z=vr({...ce(i,-n[0]*e,0,-n[2]*e),alt:o+St.belly+60},Fn(t))}const ai=$("#sheet");function Io(i){ai.innerHTML=i,$("#panel").hidden=!1,Et==="fly"&&(Et="paused")}let Pi=null,ss=null;function Hi(i=!0){$("#panel").hidden=!0,Pi&&(ot.scene.remove(Pi.group),Pi.dispose(),Pi=null),ss=null,Ka=null,Hn.group.visible=!0,i&&Et==="paused"&&(Et="fly")}function p1(){Io('<h2>Your ribbon</h2><p style="margin:0 0 6px">From here on you write in this. What you have written stays as it is.</p><div id="dyes"></div><div class="row" id="nib"></div><div class="row end"><button class="main" id="no">Keep flying</button><button id="keepit">Keep what you have flown</button></div>');const i=()=>{$("#nib").innerHTML=Xe("pen")?`<button id="up" aria-pressed="${!Ci}">${Ci?"Lift the pen":"The pen is up: put it down"}</button>`:`<p class="earn" style="margin:0;min-height:0"><b>Lift the pen</b>, to leave gaps: not yet. ${hc("pen")}</p>`;const e=ai.querySelector("#up");e&&(e.onclick=()=>{vc(),i()})};j_($("#dyes"),Oi,e=>{ko(e),i()}),i();const t=$("#keepit");t.disabled=ie.seconds<3,t.disabled&&(t.textContent="Nothing flown to keep yet"),t.onclick=()=>{Hi(),b5()},$("#no").onclick=()=>Hi()}function b5(){if(ie.seconds<3){on("Fly a little first.");return}const i=ie.flight(),t=i.n-1;let e=Math.max(0,t-60*i.hz),n=t,s=!1;const a=()=>{const d=th(i,e,n),g=(d.ink??[]).filter(v=>v.dye!==Ls);return s||!g.length?(delete d.ink,{cut:d,dye:Oi}):{cut:d,dye:g[0].dye}};Io(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${e}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${n}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${yi.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${yi.by}" value="${we(qt.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${yi.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,St.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details><div class="row" id="inks"><button data-plain="0" aria-pressed="true">As I wrote it</button><button data-plain="1" aria-pressed="false">All in <i style="display:inline-block;width:34px;height:13px;border-radius:4px;vertical-align:-1px;background:${uc(Oi)}"></i></button></div>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let r="race",o="sea",c=lm;const l=d=>Number($(d).value),h=()=>{const d=th(i,e,n);let g=-1/0,v=1/0;for(let E=0;E<d.n;E+=2){const R=Cn(d,E/d.hz).at,_=o==="ground"?ot.ground(R.lon,R.lat):0;_>-1/0&&(g=Math.max(g,R.alt-_),v=Math.min(v,R.alt-_))}const m=E=>5+E*3+E*E*.4,p=l("#gc"),w=l("#gd"),x=l("#gl"),y=St.belly+2;c={rings:e_(new Mu(d,r).along,l("#gr")),ring:l("#gs"),ceiling:p===40||g===-1/0?null:Math.ceil(g+m(p)),deck:w===0||v===1/0?null:Math.floor(Math.max(o==="ground"?y:-400,v-m(40-w))),over:o,line:x===21?null:x*5},Ka=new Mu(d,r,c);const b=(E,R)=>{$(E).textContent=R},S=c.over==="ground"?"above ground":"above sea";b("#lgr",c.rings.length?String(c.rings.length):"none"),b("#lgs",an(c.ring)),b("#lgc",c.ceiling===null?"none":`${an(c.ceiling)} ${S}`),b("#lgd",c.deck===null?"none":`${an(c.deck)} ${S}`),b("#lgl",c.line===null?"not set":an(c.line))},u=d=>{if(ai.classList.toggle("peek",d),d){const g=(e+(n-e)*.3)/i.hz,v=Cn(i,g),m=new xu;m.suit(St.nose+St.tail,95,250),ss=m.see(v.at,v.q,95,0),Ge.userData.at=v}};for(const d of["#gr","#gs","#gc","#gd","#gl"]){const g=$(d);g.oninput=h,g.onpointerdown=()=>u(!0),g.onpointerup=g.onpointercancel=g.onblur=()=>u(!1),g.onkeydown=v=>{/^Arrow/.test(v.key)&&u(!0)},g.onkeyup=()=>u(!1)}for(const d of ai.querySelectorAll("[data-over]"))d.onclick=()=>{o=d.dataset.over,ai.querySelectorAll("[data-over]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};const f=d=>{n-e<20&&(d===e?e=Math.max(0,n-20):n=Math.min(t,e+20)),$("#say").classList.remove("on"),$("#la").textContent=`${((t-e)/i.hz).toFixed(0)} s ago`,$("#lb").textContent=n===t?"now":`${((t-n)/i.hz).toFixed(0)} s ago`,Pi&&(ot.scene.remove(Pi.group),Pi.dispose());const g=a();Pi=Po.of(g.cut,g.dye,g0(St.wing)),ot.scene.add(Pi.group),Hn.group.visible=!1;const v=Cn(i,d/i.hz),m=new xu;m.suit(St.nose+St.tail,95,250),ss=m.see(v.at,v.q,95,0),Ge.userData.at=v,h()};$("#ra").oninput=d=>{e=Number(d.target.value),f(e)},$("#rb").oninput=d=>{n=Number(d.target.value),f(n)};for(const d of ai.querySelectorAll("[data-kind]"))d.onclick=()=>{r=d.dataset.kind,ai.querySelectorAll("[data-kind]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};$("#inks").hidden=!i.ink||i.ink.length<2&&i.ink[0]?.dye===Oi;for(const d of ai.querySelectorAll("[data-plain]"))d.onclick=()=>{s=d.dataset.plain==="1",ai.querySelectorAll("[data-plain]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),f(n)};$("#no").onclick=()=>Hi(),$("#see").onclick=()=>G0(th(i,e,n),null),$("#keep").onclick=()=>{const d=$("#rw").value;qt.set("by",d);const{cut:g,dye:v}=a(),m=gr(A0({kind:r,name:$("#rn").value.trim()||"A ribbon",by:d,message:$("#rm").value,dye:v,day:a1(),at:Cn(g,0).at,flight:g,plane:St.id,real:ye,limits:c}),!0);Fi.keepPost(m.post.id,m.bytes).catch(()=>on("This browser would not store it. Copy its link to keep it.",5)),So=m.post.id,ke("kept"),V0(m,"Kept")},f(n)}function V0(i,t){const e=a5(i);Io(`<h2>${we(t)}: ${we(i.post.name||"a note")}</h2><p>The whole ${i.post.flight?"flight":"note"} is in its link (${(e.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${i.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),$("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(e),$("#copy").textContent="Copied"}catch{$("#copy").textContent="Could not copy"}};const n=ai.querySelector("#send");n&&(n.onclick=()=>void navigator.share({title:"Air Con See Yell",text:i.post.name,url:e}).catch(()=>{})),$("#no").onclick=()=>Hi(),hi&&($("#no").textContent="Back to the map")}function m1(){const i={...Z.at};Io(`<h2>Yell here</h2><p>It hangs in the air at ${an(i.alt,10)}, for whoever flies within ${an(70,10)} of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${yi.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${yi.by}" value="${we(qt.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),$("#ym").focus(),$("#no").onclick=()=>Hi(),$("#keep").onclick=()=>{const t=$("#ym").value.trim(),e=$("#yw").value;if(qt.set("by",e),!t){$("#ym").focus();return}const n=gr(A0({kind:"note",name:"",by:e,message:t,dye:Oi,day:a1(),at:i,flight:null,plane:St.id,real:ye}),!0);n.found=!0,Fi.keepPost(n.post.id,n.bytes).catch(()=>{}),ke("left"),V0(n,"Left here")}}let hi=null,po=!1;function jr(i){const t=$("#veil");t.classList.contains("on")||(t.hidden=!1,t.offsetWidth,t.classList.add("on"),setTimeout(()=>{i(),requestAnimationFrame(()=>t.classList.remove("on")),setTimeout(()=>{t.classList.contains("on")||(t.hidden=!0)},320)},200))}function Do(i){if(hi)return;const t=Et==="fly"||Et==="paused";po=t||po&&!!i,jr(()=>{hi||(Le&&u1(),Wu++,Et="globe",$("#cover").hidden=$("#hud").hidden=$("#marks").hidden=!0,hi=new Tb($("#globe"),wi,ot.heavens.picture,{all:()=>hn.values(),best:e=>mr.get(e),clock:dr,back:()=>jr(S5),you:()=>po?{at:Z.at,deg:va(Z.q)}:null,fly:e=>jr(()=>{kl(),W0(hn.get(e))}),watch:e=>jr(()=>{const n=hn.get(e);kl(),$("#hud").hidden=$("#marks").hidden=!1,G0(n.post.flight,n,n.post.dye,"globe")}),share:e=>V0(hn.get(e),"Share"),drop:e=>{const n=hn.get(e);hn.delete(e),M1(n),Fi.dropPost(e)},from:e=>jr(()=>{kl(),Ar({label:`${e.lat.toFixed(4)}, ${e.lon.toFixed(4)}`,...e,wide:0})})},i?{to:i}:t?{from:{lon:Z.at.lon,lat:Z.at.lat,h:4e4}}:{}))})}function kl(){hi?.dispose(),hi=null}function S5(){hi&&(kl(),po?ot.ground_.ready(Z.at.lon,Z.at.lat,13)?($("#hud").hidden=$("#marks").hidden=!1,Et="fly"):Bs():y1())}function W0(i){const t=i.post.flight?Cn(i.post.flight,0):{at:i.post.at,q:Z.q};d1(t.at,t.q),Bs({to:t.at,deg:va(t.q)})}function g1(){const i=ot.scars.count,t=`${Kl?`You have struck ${Kl} times and brought down ${da} building${da===1?"":"s"}. `:""}${i?`${i} building${i===1?" is":"s are"} kept broken here.`:""}`;Io(`<h2>Air Con See Yell</h2><h3>In the air</h3><div class="tiles"><button id="pull" aria-pressed="${Fe.pull}">Pull back to climb</button><button id="gauges" aria-pressed="${ir}">Six gauges</button><button id="scars" aria-pressed="${na}">Broken stays broken</button><button id="mend">Mend everything</button><button id="raid" class="wide"${Xe("raid")?"":" disabled"}>${le?"Call off the invasion":Xe("raid")?"Invade this city":"Invade this city: not earned yet"}</button></div>${t?`<p>${t}</p>`:""}<h3>Things to earn</h3><div id="kit">${vd()}</div>${fa.grades()}<h3><label for="vol">Sound</label></h3><input id="vol" type="range" min="0" max="100" value="${Math.round(Number(qt.get("volume","0.7"))*100)}">${dc.hasSwitch?`<div class="tiles"><button id="loud" class="wide" aria-pressed="${qt.get("loud","0")==="1"}">Play even when the phone is on silent</button></div>`:""}<div id="luggage"></div><div class="row end"><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${we(Hm)}. ${we(Qm)}. ${we(bm)}. ${we(Em)}. Build ${we("90fe4a2 · 2026-12-29 08:14Z")}</p>`),Z_($("#luggage"),()=>{Oi=S0(),gc(),$("#kit").innerHTML=vd();const n=$("#raid");n.disabled=!Xe("raid"),le||(n.textContent=Xe("raid")?"Invade this city":"Invade this city: not earned yet"),Xe("raid")||(le=null)}),$("#vol").oninput=n=>{const s=Number(n.target.value)/100;qt.set("volume",String(s)),rn.set(s),rn.sound?.ring(!0)};const e=ai.querySelector("#loud");e&&(e.onclick=()=>{const n=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(n)),qt.set("loud",n?"1":"0"),rn.set(Number(qt.get("volume","0.7")),n)}),fa.wireGrades(ai),$("#no").onclick=()=>Hi(),$("#raid").onclick=()=>{Hi(),le?le=null:H0()},$("#pull").onclick=n=>{Fe.pull=!Fe.pull,qt.set("pull",Fe.pull?"1":"0"),n.target.setAttribute("aria-pressed",String(Fe.pull))},$("#scars").onclick=n=>{na=!na,qt.set("scars",na?"1":"0"),n.target.setAttribute("aria-pressed",String(na))},$("#gauges").onclick=n=>{e1(!ir),n.target.setAttribute("aria-pressed",String(ir))},$("#mend").onclick=()=>{ot.mend(),Fi.dropScars(),$("#mend").textContent="Mended"}}function xc(){const i=(e,n,s,a,r="")=>`<button data-${e}="${n}" aria-pressed="${s}">${a}${r?`<small>${r}</small>`:""}</button>`,t=(e,n,s)=>`<section><h3>${e}</h3><div class="pair" role="group" aria-label="${e}">${n}${s}</div></section>`;return`<div class="choices"><section><h3>Aeroplane</h3><div class="tiles planes" role="group" aria-label="Aeroplane">${c0.map(e=>i("craft",e.id,e===St,e.name,e.what)).join("")}</div></section>
  <div class="pairs">${t("How it flies",i("real","0",!ye,"Arcade"),i("real","1",ye,"Real"))}
  <p class="how">${ye?"The air decides. Let go of the stick and it holds the way it points. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p>
  ${t("Stick",i("side","0",!xr,"Left thumb"),i("side","1",xr,"Right thumb"))}${t("Start",i("high","0",!ca,"Low"),i("high","1",ca,`At ${an(St.high,1e3)}`))}</div></div>${fa.html()}`}function yc(i,t=!0){t&&fa.wire(i);const e=i.querySelector(".choices"),n=(s,a)=>e.querySelectorAll(`[data-${s}]`).forEach(r=>{r.onclick=()=>{a(r.dataset[s]);const o=document.createElement("div");o.innerHTML=xc(),e.replaceWith(o.firstElementChild),yc(i,!1),v1(),i.querySelector(`[data-${s}="${r.dataset[s]}"]`)?.focus({preventScroll:!0})}});n("craft",s=>eo({craft:s})),n("real",s=>eo({real:s==="1"})),n("side",s=>eo({lefty:s==="1"})),n("high",s=>eo({high:s==="1"}))}function v1(){const i=Xe("guns")?"Space fire · ":"",t=`${Xe("pen")?"P lift pen · ":""}${Xe("wind")?"T wind back · ":""}`;$(".keys").textContent=ye?`Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`:`Arrows or WASD steer · Q E roll · Shift boost · X slow · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`}function q0(){if(Et!=="fly")return;Et="paused",Zl=!1,$("#setup").innerHTML=xc(),yc($("#setup")),wc(pc()),$("#wait").textContent="";const i=$("#cover");i.classList.add("fly","aloft"),i.hidden=!1,i.scrollTop=0,$("#hud").hidden=$("#marks").hidden=!0}function $0(){const i=$("#cover");if(!(!i.classList.contains("aloft")||i.hidden)){if(i.hidden=!0,i.classList.remove("aloft"),Zl){Zl=!1,Bs();return}$("#hud").hidden=$("#marks").hidden=!1,Et==="paused"&&(Et="fly")}}$("#stay").onclick=$0;$("#pen").onclick=()=>{vc(),$("#pen").blur()};$("#wind").onclick=()=>{O0(),$("#wind").blur()};const x1={air:q0,con:p1,see:()=>Do(),yell:m1,menu:g1,cam:U0};for(const i of document.querySelectorAll("#tools [data-do]"))i.onclick=()=>{Et==="fly"&&x1[i.dataset.do]()};Fe.onKey=i=>{if(hi&&$("#panel").hidden){hi.key(i);return}if(i==="Escape"){!$("#cover").hidden&&$("#cover").classList.contains("aloft")?$0():Le?f1():$("#panel").hidden?Et==="fly"&&g1():Hi();return}Et==="fly"&&(i==="KeyK"?p1():i==="KeyG"?q0():i==="KeyP"?vc():i==="KeyO"?Do():i==="KeyY"?m1():i==="KeyR"?F0():i==="KeyV"&&U0()),i==="KeyT"&&O0()};function y1(){Et="cover",$("#cover").classList.remove("aloft"),$("#setup").innerHTML=xc(),yc($("#setup")),$("#cover").hidden=!1,$("#hud").hidden=!0,$("#marks").hidden=!0,$("#wait").textContent=""}let Li=null;function w1(){$("#places").innerHTML=(Li?`<button class="go" data-link="1">${we(Li.post.name||"A note")}<small>${Li.post.kind==="note"?"left":"flown"} by ${we(Li.post.by||"someone")}, sent to you</small></button>`:"")+Pd.map((i,t)=>`<button data-i="${t}">${i.name}<small>${i.what}</small></button>`).join("");for(const i of document.querySelectorAll("#places button"))i.onclick=()=>{if(i.dataset.link)W0(Li);else{const t=Pd[Number(i.dataset.i)].at;pa({lon:t[0],lat:t[1],alt:ca?St.high:t[2]+St.room},Fn(t[3])),Bs()}}}function Ar(i){if(Math.abs(i.lat)>Ib){$("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}Fb(i),wc(pc());const t=Math.max(900,Math.min(5e3,i.wide*.7))*Math.max(1,(ye?St.start:St.arcade.cruise)/95),e={lon:i.lon,lat:i.lat,alt:400};if(ca){pa({...ce(e,0,0,t*3),alt:St.high},Fn(0)),Bs();return}pa(ce(e,0,0,t),Fn(0)),Bs({to:e,up:220+St.room*.6})}ot.marks.list.then(i=>{const t=$("#monuments");i.length&&(t.hidden=!1,t.querySelector("small").textContent=`${i.reduce((e,n)=>e+n.of.length,0)} built by hand, from the Pyramids to the Golden Gate`,t.querySelector("div").innerHTML=i.map((e,n)=>`<h3>${we(e.where)}</h3><div class="set">${e.of.map((s,a)=>`<button type="button" data-m="${n}/${a}">${we(s.name)}<small>${we(s.town)}</small></button>`).join("")}</div>`).join(""),t.querySelectorAll("[data-m]").forEach(e=>{e.onclick=()=>{const[n,s]=e.dataset.m.split("/").map(Number),a=i[n].of[s];Ar({label:`${a.name}, ${a.town}`,lon:a.lon,lat:a.lat,wide:ot.marks.wide(a.id)})}}))});function wc(i){$("#found").innerHTML=i.map((t,e)=>{const[n,...s]=t.label.split(", ");return`<button type="button" data-f="${e}"><b>${we(/^-?\d/.test(t.label)&&s.length===1?t.label:n)}</b>${s.length>1?` ${we(s.slice(-3).join(", "))}`:""}</button>`}).join(""),$("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>Ar(i[Number(t.dataset.f)])})}$("#seek").onsubmit=async i=>{i.preventDefault();const t=$("#where").value.trim(),e=$("#seek button");if(!(!t||e.disabled)){e.disabled=!0,$("#wait").textContent="Looking for it";try{const n=await Nb(t);$("#wait").textContent=n.length?n.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,n.length===1?Ar(n[0]):n.length&&(wc(n),$("#found button").focus({preventScroll:!0}))}catch(n){$("#wait").textContent=`The place search did not answer (${n.message}). Coordinates like 36.1, -112.1 work without it.`}finally{e.disabled=!1}}};let Wu=0;async function Bs(i=null){fa.arrive(i?i.to.lat:Z.at.lat,i?i.to.lon:Z.at.lon);const t=++Wu;y1(),$("#cover").classList.add("fly");const e=performance.now(),n=()=>ot.ground_.ready(Z.at.lon,Z.at.lat,13),s=()=>n()&&ot.cities.ready(Z.at)&&ot.cities.wanting<6&&ot.ground_.wanting<12&&ot.marks.waiting===0;for(;!s();){const a=(performance.now()-e)/1e3;if($("#wait").textContent=`${n()?"Ground is here. Buildings coming":"Fetching the ground"} · ${a.toFixed(0)} s`,a>20&&n()||a>60)break;if(await new Promise(r=>setTimeout(r,120)),t!==Wu)return}if(i&&"deg"in i)_5(i.to,i.deg);else if(i){const a=r=>Math.max(0,ot.ground(r.lon,r.lat));Z.at.alt=Math.max(a(Z.at),a(i.to))+i.up}for(;ot.ground(Z.at.lon,Z.at.lat)+25+St.belly>Z.at.alt||ot.touches(Z.at,Ln(Z.q),Oe(Z.q));)Z.at.alt+=25;$("#cover").hidden=!0,$("#hud").hidden=!1,$("#marks").hidden=!1,te.reset(),ot.prime(Un,Ge),Et="fly",Jl=null}const Ql=new Se,xn=new Kt;function E5(){for(const i of hn.values()){const t=Pe(Ke.at,i.post.at),e=Math.hypot(...t),n=e<3e4&&Et!=="cover";if(i.post.flight&&(e<6e4&&!i.ribbon?(i.ribbon=Po.of(i.post.flight,i.post.dye,g0(Hs(i.post.plane).wing)),ot.scene.add(i.ribbon.group)):e>9e4&&i.ribbon&&M1(i)),xn.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(Ql),!(n&&xn.w>0&&Math.abs(xn.x)<xn.w&&Math.abs(xn.y)<xn.w&&de?.k!==i)){i.mark&&(i.mark.hidden=!0);continue}i.mark||(i.mark=document.createElement("div"),i.mark.className="mark",i.mark.style.setProperty("--c",`#${wn[i.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),$("#marks").append(i.mark)),i.mark.hidden=!1;const a=`<b>${we(i.post.kind==="note"?i.found?i.post.message.slice(0,40):"A yell":i.post.name)}</b>${bl(e)}`;i.mark.dataset.t!==a&&(i.mark.dataset.t=a,i.mark.innerHTML=a),i.mark.style.transform=`translate(${(xn.x/xn.w+1)/2*innerWidth}px,${(1-xn.y/xn.w)/2*innerHeight}px)`,i.mark.style.opacity=String(Math.max(.35,1-e/4e4))}}function M1(i){i.ribbon&&(ot.scene.remove(i.ribbon.group),i.ribbon.dispose(),i.ribbon=null),hn.has(i.post.id)||(i.mark?.remove(),i.mark=null)}let io=0,Ha=0,qu=60,_1=!1,tc=!1,vl=0;const Eh=(i,t,e)=>{const n=ot.eye.see(t);i.position.set(...n),i.quaternion.set(...e)};function b1(i){if(requestAnimationFrame(b1),_1)return;Et!=="globe"&&i-io>0&&fa.frame(i-io);const t=Math.min(.25,Math.max(.001,(i-io)/1e3));io=i,S1(t)}let Ga={at:Z.at,q:Z.q},gp=0;function S1(i){if(Fe.draw(),Pn+=i,qu+=(1/i-qu)*.05,Et==="globe"){hi?.frame(i,tc),up(i,Z.at);return}if(Et==="fly"||Et==="down"||Et==="watch")for(Ha=Math.min(Ha+i*Ve,8);Ha>=1;)Ga={at:{...Z.at},q:[...Z.q]},M5(),Ha--;if(Et==="fly"&&(fp+=i),Et==="down"&&(s1-=i)<=0&&F0(f5.back(fp,ye?6:3)),Et==="wind"&&jn){const r=ie.pose(Math.max(0,ie.n-1-Math.round(jn.back*ie.hz))).at;if(jn.step(i,ot.ground_.ready(r.lon,r.lat,12)||(gp+=i)>12))gp=0,p5();else{const c=d5();Z.at=c.at,Z.q=c.q,Z.v=c.v,Ga={at:c.at,q:c.q},te.reset()}}const t=Math.min(1,Ha),e=Pe(Ga.at,Z.at),n=Math.hypot(...e)<120,s=n?ce(Ga.at,e[0]*t,e[1]*t,e[2]*t):Z.at,a=n?ac(Ga.q,Z.q,t):Z.q;if(Et==="watch"&&Le){Le.t+=i;const r=Cn(Le.f,Le.t),o=Math.min(Le.t,ao(Le.f)-.1),c=Pe(Cn(Le.f,o).at,Cn(Le.f,o+.1).at);Gu=[c[0]*10,c[1]*10,c[2]*10];const l=Le.cam.see(Math.min(Le.t,ao(Le.f)),i);Ke=te.away?pr.see(r.at,r.q,Math.hypot(...Gu),i,1,te.turned(i)):l,Le.t>ao(Le.f)+1.5&&(Le.t=0),Th(i,r.at),Eh(Ge,r.at,r.q),Ge.visible=!0,Ns.visible=!1}else if(Et==="cover"){vl+=i*.05;const r=700;Ke={at:{...ce(Z.at,Math.sin(vl)*r,0,Math.cos(vl)*r),alt:Math.max(Z.at.alt+160,ot.ground(Z.at.lon,Z.at.lat)+260)},q:Fn(-vl*180/Math.PI,-14),fov:60},Th(i,Z.at),Ge.visible=!1}else{if(ss?Ke=ss:Et!=="down"&&((Fe.head[0]||Fe.head[1])&&te.look(Fe.head[0]*i*2.2,Fe.head[1]*i*2.2),Ke=te.see(s,a,Z.v,i,(l,h)=>Math.max(0,ot.ground(l,h))),Et==="fly"&&Hn.follow({at:s,q:a},i)),Ge.lights(ot.heavens.look.lamps,Pn),ot.heavens.struck){const l=ot.heavens.struck;ot.heavens.struck=null;const h=Math.sin(l.az)*Ln(Z.q)[0]-Math.cos(l.az)*Ln(Z.q)[2];rn.sound?.thunder(l.far,h*.8)}Ge.engine(ye&&St.aero.wet>St.aero.dry?Math.max(0,(Z.real?.power??0)-ri)/(1-ri):!ye&&Za?.boost?1:0,i,Pn);const r=ot.ground(Ke.at.lon,Ke.at.lat);Ke.at.alt<r+2&&(Ke={...Ke,at:{...Ke.at,alt:r+2}}),no={at:s,q:a};const o=Z.v;Th(i,ce(Z.at,o[0]*14,0,o[2]*14));const c=ss?Ge.userData.at:{at:s,q:a};if(Eh(Ge,c.at,c.q),Ge.visible=Et!=="down"&&(!!ss||!te.inside),de){const l=Cn(de.k.post.flight,de.a.ticks/Ve);if(Eh(Ns,l.at,l.q),Ns.visible=de.a.ticks/Ve<de.k.course.par,de.k.ribbon){const h=de.k.course;let u=0;for(;u<h.along.length-1&&h.along[u]<de.a.along;)u++;de.k.ribbon.mat.uniforms.uDone.value=u/de.k.post.flight.hz,de.k.ribbon.mat.uniforms.uGlow.value=.8}}}Et==="fly"&&ot.ready(Z.at),up(i,Et==="watch"&&Le?Cn(Le.f,Le.t).at:s),E5(),T5(i),tc||ot.show(Un,i,[Ge]),A5(i)}function Th(i,t){Un.quaternion.set(...Ke.q),Math.abs(Un.fov-Ke.fov)>.01&&(Un.fov=Ke.fov*(Un.aspect<.8?1.12:1),Un.updateProjectionMatrix()),Un.updateMatrixWorld(),ot.draw(Ke.at,Pn,i,t),Ql.multiplyMatrices(Un.projectionMatrix,Un.matrixWorldInverse);const e=2*Math.tan(Un.fov*Math.PI/360)/wi.domElement.height,n=!de&&!Ka&&Et==="fly"?[...hn.values()].find(r=>r.post.limits&&Math.hypot(...Pe(Z.at,r.post.at))<2500):null,s=Ka??de?.k.course??n?.course??null,a=Ka&&ss?Ge.userData.at.at:Z.at;n1.update(ot.eye,Et==="watch"?Le?.k?.course??null:s,Ka?null:de?.a??null,a,(r,o)=>ot.ground(r,o),Pn,i,e),i1.update(Et==="fly"?de:null,Z,ot.ground(Z.at.lon,Z.at.lat),Ql,ot.eye,Pn,i),k0.update(le,ot.eye,Pn),Hn.update(ot.eye,e),I0.update(Fs,ot.eye,(Math.min(1,Ha)-1)/Ve,Z.v,v5()),Pi?.update(ot.eye,e);for(const r of hn.values())r.ribbon?.update(ot.eye,e)}let Kr=null,vp=0;function T5(i){const t=$("#sight"),e=Et==="fly"&&te.cam==="nose"&&te.inside&&Xe("guns");if(t.hidden=!e,!e){Kr=null;return}(!Kr||(vp-=i)<=0)&&(vp=.05,Kr=Xw(Mi.gun,Z.at,Z.q,Z.v,s=>s.alt<ot.ground(s.lon,s.lat)||ot.meets(s)!==null,ds(Z.at.alt).rho/1.225));const n=Pe(Ke.at,Kr.at);if(xn.set(n[0],n[1],n[2],1).applyMatrix4(Ql),xn.w<=0){t.hidden=!0;return}t.classList.toggle("on",Kr.hit),t.style.transform=`translate(${(xn.x/xn.w+1)/2*innerWidth}px,${(1-xn.y/xn.w)/2*innerHeight}px)`}let xp=0,Ah=0;function A5(i){Pn>D0&&$("#say").classList.remove("on");{const e=$("#ahead"),n=te.away&&(Et==="fly"||Et==="watch");e.hidden===n&&(e.hidden=!n),n&&e.style.setProperty("--a",`${(-te.swing.yaw*180/Math.PI).toFixed(1)}deg`)}if(ir&&Et!=="watch"&&(jl.read(Z,i),tc||jl.draw()),Ah+=i,(xp-=i)>0)return;xp=.1,Et==="fly"&&r5(Math.min(.5,Ah)),Ah=0,o5(),$("#speed").textContent=String(Math.round(Kw(Co(Z)))),$("#height").textContent=(Math.round(Z.at.alt*Wa/10)*10).toLocaleString(),$("#course").textContent=String(Math.round(va(Z.q))%360).padStart(3,"0"),Fe.show();const t=Z.real;if(t&&($("#power").textContent=String(Math.round(Fe.lever*100)),$("#gee").textContent=t.g.toFixed(1),Pn-Vu>5&&(aa=t.g,Vu=Pn),$("#most").textContent=aa>2&&aa>t.g+.2?` max ${aa.toFixed(1)}`:"",$("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),$("#lever").classList.toggle("burn",St.aero.wet>St.aero.dry&&Fe.lever>ri)),$("#stall").hidden=!(t&&Et==="fly"&&(t.stalled>.35||t.aoa>St.aero.stall*.88)),$("#run").hidden=!de&&!le,le&&!de&&($("#runname").textContent=`Wave ${le.wave} · ${le.score.toLocaleString()}`,$("#bar i").style.width=`${Wl(le)/le.saucers.length*100}%`,$("#run").classList.remove("off"),$("#runline").textContent=`${Wl(le)} saucers · ${da-B0} buildings lost`),de){const{a:e,k:n}=de;$("#runname").textContent=n.post.name,$("#bar i").style.width=`${e.share*100}%`,$("#run").classList.toggle("off",!e.on),$("#runline").textContent=e.on?`${dr(e.ticks/Ve)} of ${dr(n.course.par)} · ${an(e.off)} off`:`Off the ribbon by ${an(e.off)}`}}ot.recall=async i=>{if(!na)return;const t=await Fi.scars(i).catch(()=>null);t&&ot.scars.merge(i,t)};async function X0(){if(na){ot.settle();for(const i of[...ot.changed]){ot.changed.delete(i);const t=ot.scars.tiles.get(i);t&&await Fi.keepScars(i,t).catch(()=>{})}}}setInterval(()=>{X0(),E0()},8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&(X0(),E0())});ot.warm(wi,Un,[I0.mesh.clone(),...k0.warm()]);$("#credit").textContent=`${Hm} · ${Qm} · ${bm} · ${M3} · ${Vb} · ${Zb} · ${G3} · ${Em}`;async function R5(){const i=/[#&]r=([\w-]+)/.exec(location.hash);if(i)try{Li=gr(cb(i[1]),!1),Li||($("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{$("#wait").textContent="That link is damaged."}Li&&Fi.keepPost(Li.post.id,Li.bytes).catch(()=>{}),await Promise.all([s5(),Fi.posts().then(n=>n.forEach(s=>gr(s,!0))).catch(()=>{}),Fi.best().then(n=>{mr=n}).catch(()=>{})]),r1();const t=[...hn.values()].filter(n=>n.mine);t.some(n=>n.post.flight)&&ke("kept"),t.some(n=>!n.post.flight)&&ke("left"),hi?.reload(),w1();const e=Tr.get("at")?.split(",").map(Number);e&&e.length>=2&&e.every(Number.isFinite)&&(e.length===2?Ar({label:`${e[0]}, ${e[1]}`,lat:e[0],lon:e[1],wide:0}):(pa({lat:e[0],lon:e[1],alt:e[2]??300},Fn(e[3]??0)),Bs()))}$("#world").onclick=()=>{po=!1,Do()};l1();Z=vr(Z.at,Z.q);gc();$("#setup").innerHTML=xc();yc($("#setup"));wc(pc());w1();R5();requestAnimationFrame(i=>{io=i,b1(i)});Tr.get("test")&&Object.assign(window,{__acsy:{sky:fa,get plane(){return Z},get mode(){return Et},get fps(){return qu},earth:ot,known:hn,renderer:wi,hands:Fe,rec:ie,trail:Hn,place:(i,t,e,n,s=0)=>(pa({lat:i,lon:t,alt:e},Fn(n,s)),Bs()),pause:i=>{_1=i},blind:i=>{tc=i},advance:S1,setMode:i=>{Et=i},setAuto:i=>{Jl=i},change:eo,get craft(){return St},get real(){return ye},jet:Ge,chase:pr,eyes:te,gauges:jl,speaker:rn,Sound:ia,earn:ke,goTo:Ar,acts:x1,closePanel:Hi,watch:G0,toPost:W0,setView:i=>{ss=i,i&&(Ge.userData.at={at:Z.at,q:Z.q})},heading:Fn,kAt:Sr,offset:Pe,moved:ce,noseOf:Oe,compass:va,pack:A0,known_:gr,get globe(){return hi},see:Do,run:()=>de,raid:()=>le,invade:H0,arm:()=>{K_(),gc()},shots:Fs,trigger:Mi,write:ko,lift:vc,wind:O0,get winding(){return jn},aloft:q0,stay:$0,get ink(){return Oi},placeOf:Mo,saveScars:X0,fall:async i=>{for(let t=0;t<i;t++)ot.tick(),await ot.wreck.caught()},stats:()=>({broken:Kl,felled:da,...ot.wreck.counts,ms:ot.wreck.ms,buildings:ot.cities.buildings,streets:{...ot.streets.count_,ms:ot.streets.ms.map(Math.round)},cityMB:ot.cities.bytes/1e6,triangles:wi.info.render.triangles,calls:wi.info.render.calls,ground:ot.ground_.drawn,marks:ot.marks.count})}});
