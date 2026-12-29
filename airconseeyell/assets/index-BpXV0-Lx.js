(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lu="180",r1=0,z0=1,o1=2,jd=1,l1=2,ji=3,Ni=0,Fn=1,Ne=2,Ls=0,$a=1,B0=2,H0=3,G0=4,Zd=5,js=100,c1=101,h1=102,u1=103,f1=104,Jd=200,Qd=201,d1=202,p1=203,yl=204,to=205,m1=206,g1=207,v1=208,x1=209,y1=210,_1=211,M1=212,w1=213,b1=214,vh=0,xh=1,yh=2,oa=3,_h=4,Mh=5,wh=6,bh=7,tp=0,S1=1,E1=2,ks=0,T1=1,A1=2,R1=3,C1=4,P1=5,L1=6,k1=7,ep=300,Za=301,Ja=302,Sh=303,Eh=304,Gl=306,eo=1e3,As=1001,Th=1002,_n=1003,I1=1004,To=1005,Ue=1006,hc=1007,ts=1008,yi=1009,np=1010,ip=1011,no=1012,ku=1013,ls=1014,Ci=1015,fa=1016,Iu=1017,Du=1018,io=1020,sp=35902,ap=35899,rp=1021,op=1022,oi=1023,so=1026,ao=1027,na=1028,Uu=1029,lp=1030,Nu=1031,Fu=1033,rl=33776,ol=33777,ll=33778,cl=33779,Ah=35840,Rh=35841,Ch=35842,Ph=35843,Lh=36196,kh=37492,Ih=37496,Dh=37808,Uh=37809,Nh=37810,Fh=37811,Oh=37812,zh=37813,Bh=37814,Hh=37815,Gh=37816,Vh=37817,Wh=37818,qh=37819,$h=37820,Xh=37821,Yh=36492,Kh=36494,jh=36495,Zh=36283,Jh=36284,Qh=36285,tu=36286,D1=3200,U1=3201,N1=0,F1=1,Ss="",Dn="srgb",la="srgb-linear",_l="linear",xe="srgb",ga=7680,V0=519,O1=512,z1=513,B1=514,Ou=515,H1=516,G1=517,V1=518,W1=519,W0=35044,Qa=35048,ze="300 es",Pi=2e3,Ml=2001;class hr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uc=Math.PI/180,eu=180/Math.PI;function po(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function q1(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ur{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const b=Math.sqrt(x),S=Math.atan2(b,p*_);m=Math.sin(m*S)/b,o=Math.sin(o*S)/b}const y=o*_;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(a/2),f=c(n/2),d=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(r-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-s)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(q0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(q0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dc=new B,q0=new ur;class Zt{constructor(t,e,n,s,a,r,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],x=s[4],y=s[7],b=s[2],S=s[5],E=s[8];return a[0]=r*v+o*_+c*b,a[3]=r*m+o*x+c*S,a[6]=r*p+o*y+c*E,a[1]=l*v+h*_+u*b,a[4]=l*m+h*x+u*S,a[7]=l*p+h*y+u*E,a[2]=f*v+d*_+g*b,a[5]=f*m+d*x+g*S,a[8]=f*p+d*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,f=o*c-h*a,d=l*a-r*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*r)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*a-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pc.makeScale(t,e)),this}rotate(t){return this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pc=new Zt;function cp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $1(){const i=wl("canvas");return i.style.display="block",i}const $0={};function ro(i){i in $0||($0[i]=!0,console.warn(i))}function X1(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const X0=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y0=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y1(){const i={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xe&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=Xa(s.r),s.g=Xa(s.g),s.b=Xa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?_l:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[la]:{primaries:t,whitePoint:n,transfer:_l,toXYZ:X0,fromXYZ:Y0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:X0,fromXYZ:Y0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}const ue=Y1();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let va;class K1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{va===void 0&&(va=wl("canvas")),va.width=t.width,va.height=t.height;const s=va.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=va}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ss(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let j1=0;class zu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(mc(s[r].image)):a.push(mc(s[r]))}else a=mc(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?K1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Z1=0;const gc=new B;class Mn extends hr{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,n=As,s=As,a=Ue,r=ts,o=oi,c=yi,l=Mn.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=po(),this.name="",this.source=new zu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ep)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case Th:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case Th:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=ep;Mn.DEFAULT_ANISOTROPY=1;class Qt{constructor(t=0,e=0,n=0,s=1){Qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(d+1)/2,b=(p+1)/2,S=(h+f)/4,E=(u+v)/4,A=(g+m)/4;return x>y&&x>b?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=S/n,a=E/n):y>b?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=S/s,a=A/s):b<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(b),n=E/a,s=A/a),this.set(n,s,a,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class J1 extends hr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);const s={width:t,height:e,depth:n.depth},a=new Mn(s);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new zu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends J1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hp extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nu extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,hi):hi.fromBufferAttribute(a,r),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Ro.subVectors(this.max,_r),xa.subVectors(t.a,_r),ya.subVectors(t.b,_r),_a.subVectors(t.c,_r),ds.subVectors(ya,xa),ps.subVectors(_a,ya),Hs.subVectors(xa,_a);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Hs.z,Hs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Hs.z,0,-Hs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Hs.y,Hs.x,0];return!vc(e,xa,ya,_a,Ro)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,xa,ya,_a,Ro))?!1:(Co.crossVectors(ds,ps),e=[Co.x,Co.y,Co.z],vc(e,xa,ya,_a,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bi=[new B,new B,new B,new B,new B,new B,new B,new B],hi=new B,Ao=new mo,xa=new B,ya=new B,_a=new B,ds=new B,ps=new B,Hs=new B,_r=new B,Ro=new B,Co=new B,Gs=new B;function vc(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Gs.fromArray(i,a);const o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),l=e.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Q1=new mo,Mr=new B,xc=new B;class da{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Q1.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);const e=Mr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(xc)),this.expandByPoint(Mr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Hi=new B,yc=new B,Po=new B,ms=new B,_c=new B,Lo=new B,Mc=new B;class tg{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yc.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),ms.copy(this.origin).sub(yc);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Po),o=ms.dot(this.direction),c=-ms.dot(Po),l=ms.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*c-o,f=r*o-c,g=a*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*c)+l}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-a,-c),a),d=f*(f+2*c)+l):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yc).addScaledVector(Po,f),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,a){_c.subVectors(e,t),Lo.subVectors(n,t),Mc.crossVectors(_c,Lo);let r=this.direction.dot(Mc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ms.subVectors(this.origin,t);const c=o*this.direction.dot(Lo.crossVectors(ms,Lo));if(c<0)return null;const l=o*this.direction.dot(_c.cross(ms));if(l<0||c+l>r)return null;const h=-o*ms.dot(Mc);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,a,r,o,c,l,h,u,f,d,g,v,m){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,u,f,d,g,v,m)}set(t,e,n,s,a,r,o,c,l,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ma.setFromMatrixColumn(t,0).length(),a=1/Ma.setFromMatrixColumn(t,1).length(),r=1/Ma.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*c,d=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eg,t,ng)}lookAt(t,e,n){const s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),gs.crossVectors(n,Gn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),gs.crossVectors(n,Gn)),gs.normalize(),ko.crossVectors(Gn,gs),s[0]=gs.x,s[4]=ko.x,s[8]=Gn.x,s[1]=gs.y,s[5]=ko.y,s[9]=Gn.y,s[2]=gs.z,s[6]=ko.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],x=n[7],y=n[11],b=n[15],S=s[0],E=s[4],A=s[8],w=s[12],M=s[1],R=s[5],P=s[9],I=s[13],F=s[2],H=s[6],N=s[10],z=s[14],U=s[3],W=s[7],X=s[11],J=s[15];return a[0]=r*S+o*M+c*F+l*U,a[4]=r*E+o*R+c*H+l*W,a[8]=r*A+o*P+c*N+l*X,a[12]=r*w+o*I+c*z+l*J,a[1]=h*S+u*M+f*F+d*U,a[5]=h*E+u*R+f*H+d*W,a[9]=h*A+u*P+f*N+d*X,a[13]=h*w+u*I+f*z+d*J,a[2]=g*S+v*M+m*F+p*U,a[6]=g*E+v*R+m*H+p*W,a[10]=g*A+v*P+m*N+p*X,a[14]=g*w+v*I+m*z+p*J,a[3]=_*S+x*M+y*F+b*U,a[7]=_*E+x*R+y*H+b*W,a[11]=_*A+x*P+y*N+b*X,a[15]=_*w+x*I+y*z+b*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*c*u-s*l*u-a*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+a*r*f-s*r*d+s*l*h-a*c*h)+m*(+e*l*u-e*o*d-a*r*u+n*r*d+a*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*r*u-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*l-v*f*l+v*c*d-o*m*d-u*c*p+o*f*p,x=g*f*l-h*m*l-g*c*d+r*m*d+h*c*p-r*f*p,y=h*v*l-g*u*l+g*o*d-r*v*d-h*o*p+r*u*p,b=g*u*c-h*v*c-g*o*f+r*v*f+h*o*m-r*u*m,S=e*_+n*x+s*y+a*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=_*E,t[1]=(v*f*a-u*m*a-v*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*a-v*c*a+v*s*l-n*m*l-o*s*p+n*c*p)*E,t[3]=(u*c*a-o*f*a-u*s*l+n*f*l+o*s*d-n*c*d)*E,t[4]=x*E,t[5]=(h*m*a-g*f*a+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*c*a-r*m*a-g*s*l+e*m*l+r*s*p-e*c*p)*E,t[7]=(r*f*a-h*c*a+h*s*l-e*f*l-r*s*d+e*c*d)*E,t[8]=y*E,t[9]=(g*u*a-h*v*a-g*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(r*v*a-g*o*a+g*n*l-e*v*l-r*n*p+e*o*p)*E,t[11]=(h*o*a-r*u*a-h*n*l+e*u*l+r*n*d-e*o*d)*E,t[12]=b*E,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-r*v*s-g*n*c+e*v*c+r*n*m-e*o*m)*E,t[15]=(r*u*s-h*o*s+h*n*c-e*u*c-r*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,f=a*l,d=a*h,g=a*u,v=r*h,m=r*u,p=o*u,_=c*l,x=c*h,y=c*u,b=n.x,S=n.y,E=n.z;return s[0]=(1-(v+p))*b,s[1]=(d+y)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-_)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=Ma.set(s[0],s[1],s[2]).length();const r=Ma.set(s[4],s[5],s[6]).length(),o=Ma.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const l=1/a,h=1/r,u=1/o;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=Pi,c=!1){const l=this.elements,h=2*a/(e-t),u=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(c)g=a/(r-a),v=r*a/(r-a);else if(o===Pi)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Ml)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Pi,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(c)g=1/(r-a),v=r/(r-a);else if(o===Pi)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===Ml)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ma=new B,ui=new be,eg=new B(0,0,0),ng=new B(1,1,1),gs=new B,ko=new B,Gn=new B,K0=new be,j0=new ur;class cs{constructor(t=0,e=0,n=0,s=cs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return K0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(K0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return j0.setFromEuler(this),this.setFromQuaternion(j0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cs.DEFAULT_ORDER="XYZ";class up{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ig=0;const Z0=new B,wa=new ur,Gi=new be,Io=new B,wr=new B,sg=new B,ag=new ur,J0=new B(1,0,0),Q0=new B(0,1,0),tf=new B(0,0,1),ef={type:"added"},rg={type:"removed"},ba={type:"childadded",child:null},wc={type:"childremoved",child:null};class Kn extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const t=new B,e=new cs,n=new ur,s=new B(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Zt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new up,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wa.setFromAxisAngle(t,e),this.quaternion.multiply(wa),this}rotateOnWorldAxis(t,e){return wa.setFromAxisAngle(t,e),this.quaternion.premultiply(wa),this}rotateX(t){return this.rotateOnAxis(J0,t)}rotateY(t){return this.rotateOnAxis(Q0,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Z0.copy(t).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(J0,t)}translateY(t){return this.translateOnAxis(Q0,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(wr,Io,this.up):Gi.lookAt(Io,wr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),wa.setFromRotationMatrix(Gi),this.quaternion.premultiply(wa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),ba.child=t,this.dispatchEvent(ba),ba.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),wc.child=t,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),ba.child=t,this.dispatchEvent(ba),ba.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Kn.DEFAULT_UP=new B(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new B,Vi=new B,bc=new B,Wi=new B,Sa=new B,Ea=new B,nf=new B,Sc=new B,Ec=new B,Tc=new B,Ac=new Qt,Rc=new Qt,Cc=new Qt;class pi{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){fi.subVectors(s,e),Vi.subVectors(n,e),bc.subVectors(t,e);const r=fi.dot(fi),o=fi.dot(Vi),c=fi.dot(bc),l=Vi.dot(Vi),h=Vi.dot(bc),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(r*h-o*c)*f;return a.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Wi.x),c.addScaledVector(r,Wi.y),c.addScaledVector(o,Wi.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ac,a.x),r.addScaledVector(Rc,a.y),r.addScaledVector(Cc,a.z),r}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Vi.subVectors(t,e),fi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),fi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return pi.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Sa.subVectors(s,n),Ea.subVectors(a,n),Sc.subVectors(t,n);const c=Sa.dot(Sc),l=Ea.dot(Sc);if(c<=0&&l<=0)return e.copy(n);Ec.subVectors(t,s);const h=Sa.dot(Ec),u=Ea.dot(Ec);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Sa,r);Tc.subVectors(t,a);const d=Sa.dot(Tc),g=Ea.dot(Tc);if(g>=0&&d<=g)return e.copy(a);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ea,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return nf.subVectors(a,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(nf,o);const p=1/(m+v+f);return r=v*p,o=f*p,e.copy(n).addScaledVector(Sa,r).addScaledVector(Ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=q1(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Pc(r,a,t+1/3),this.g=Pc(r,a,t),this.b=Pc(r,a,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){const n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Xa(t.r),this.g=Xa(t.g),this.b=Xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return ue.workingToColorSpace(pn.copy(this),t),Math.round(ie(pn.r*255,0,255))*65536+Math.round(ie(pn.g*255,0,255))*256+Math.round(ie(pn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,a=pn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Dn){ue.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(Do);const n=fc(vs.h,Do.h,e),s=fc(vs.s,Do.s,e),a=fc(vs.l,Do.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new pe;pe.NAMES=fp;let og=0;class Vl extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=po(),this.name="",this.type="Material",this.blending=$a,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=to,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=V0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$a&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==V0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $r extends Vl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new B,Uo=new Gt;let lg=0;class se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=W0,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=kn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=kn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array),s=kn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=kn(e,this.array),n=kn(n,this.array),s=kn(s,this.array),a=kn(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==W0&&(t.usage=this.usage),t}}class dp extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class pp extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cg=0;const ei=new be,Lc=new Kn,Ta=new B,Vn=new mo,br=new mo,en=new B;class ge extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cp(t)?pp:dp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Zt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Vn.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];br.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Vn.min,br.min),Vn.expandByPoint(en),en.addVectors(Vn.max,br.max),Vn.expandByPoint(en)):(Vn.expandByPoint(br.min),Vn.expandByPoint(br.max))}Vn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)en.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(en));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)en.fromBufferAttribute(o,l),c&&(Ta.fromBufferAttribute(t,l),en.add(Ta)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new B,c[A]=new B;const l=new B,h=new B,u=new B,f=new Gt,d=new Gt,g=new Gt,v=new B,m=new B;function p(A,w,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(a,A),d.fromBufferAttribute(a,w),g.fromBufferAttribute(a,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[A].add(v),o[w].add(v),o[M].add(v),c[A].add(m),c[w].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,w=_.length;A<w;++A){const M=_[A],R=M.start,P=M.count;for(let I=R,F=R+P;I<F;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new B,y=new B,b=new B,S=new B;function E(A){b.fromBufferAttribute(s,A),S.copy(b);const w=o[A];x.copy(w),x.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(S,w);const R=y.dot(c[A])<0?-1:1;r.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,w=_.length;A<w;++A){const M=_[A],R=M.start,P=M.count;for(let I=R,F=R+P;I<F;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,a=new B,r=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sf=new be,Vs=new tg,No=new da,af=new B,Fo=new B,Oo=new B,zo=new B,kc=new B,Bo=new B,rf=new B,Ho=new B;class jt extends Kn{constructor(t=new ge,e=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Bo.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(kc.fromBufferAttribute(u,t),r?Bo.addScaledVector(kc,h):Bo.addScaledVector(kc.sub(e),h))}e.add(Bo)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(a),Vs.copy(t.ray).recast(t.near),!(No.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(No,af)===null||Vs.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(sf.copy(a).invert(),Vs.copy(t.ray).applyMatrix4(sf),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=x;y<b;y+=3){const S=o.getX(y),E=o.getX(y+1),A=o.getX(y+2);s=Go(this,p,t,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=Go(this,r,t,n,l,h,u,_,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=x;y<b;y+=3){const S=y,E=y+1,A=y+2;s=Go(this,p,t,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,x=m+1,y=m+2;s=Go(this,r,t,n,l,h,u,_,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function hg(i,t,e,n,s,a,r,o){let c;if(t.side===Fn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===Ni,o),c===null)return null;Ho.copy(o),Ho.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ho);return l<e.near||l>e.far?null:{distance:l,point:Ho.clone(),object:i}}function Go(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Fo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,zo);const h=hg(i,t,e,n,Fo,Oo,zo,rf);if(h){const u=new B;pi.getBarycoord(rf,Fo,Oo,zo,u),s&&(h.uv=pi.getInterpolatedAttribute(s,o,c,l,u,new Gt)),a&&(h.uv1=pi.getInterpolatedAttribute(a,o,c,l,u,new Gt)),r&&(h.normal=pi.getInterpolatedAttribute(r,o,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new B,materialIndex:0};pi.getNormal(Fo,Oo,zo,f.normal),h.face=f,h.barycoord=u}return h}class fr extends ge{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(v,m,p,_,x,y,b,S,E,A,w){const M=y/E,R=b/A,P=y/2,I=b/2,F=S/2,H=E+1,N=A+1;let z=0,U=0;const W=new B;for(let X=0;X<N;X++){const J=X*R-I;for(let ut=0;ut<H;ut++){const ht=ut*M-P;W[v]=ht*_,W[m]=J*x,W[p]=F,l.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ut/E),u.push(1-X/A),z+=1}}for(let X=0;X<A;X++)for(let J=0;J<E;J++){const ut=f+J+H*X,ht=f+J+H*(X+1),Lt=f+(J+1)+H*(X+1),yt=f+(J+1)+H*X;c.push(ut,ht,yt),c.push(ht,Lt,yt),U+=6}o.addGroup(d,U,w),d+=U,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function tr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){const t={};for(let e=0;e<i.length;e++){const n=tr(i[e]);for(const s in n)t[s]=n[s]}return t}function ug(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mp(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const fg={clone:tr,merge:bn};var dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends Vl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bu extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xs=new B,of=new Gt,lf=new Gt;class $n extends Bu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eu*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,of,lf),e.subVectors(lf,of)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Aa=-90,Ra=1;class mg extends Kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $n(Aa,Ra,t,e);s.layers=this.layers,this.add(s);const a=new $n(Aa,Ra,t,e);a.layers=this.layers,this.add(a);const r=new $n(Aa,Ra,t,e);r.layers=this.layers,this.add(r);const o=new $n(Aa,Ra,t,e);o.layers=this.layers,this.add(o);const c=new $n(Aa,Ra,t,e);c.layers=this.layers,this.add(c);const l=new $n(Aa,Ra,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ml)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gp extends Mn{constructor(t=[],e=Za,n,s,a,r,o,c,l,h){super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gg extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),a=new hs({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Ls});a.uniforms.tEquirect.value=e;const r=new jt(s,a),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=Ue),new mg(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class fn extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vg={type:"move"};class Ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class iu extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ia extends Mn{constructor(t=null,e=1,n=1,s,a,r,o,c,l=_n,h=_n,u,f){super(null,r,o,c,l,h,s,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Dc=new B,xg=new B,yg=new Zt;class Ys{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Dc.subVectors(n,e).cross(xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yg.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ws=new da,_g=new Gt(.5,.5),Vo=new B;class vp{constructor(t=new Ys,e=new Ys,n=new Ys,s=new Ys,a=new Ys,r=new Ys){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],f=a[6],d=a[7],g=a[8],v=a[9],m=a[10],p=a[11],_=a[12],x=a[13],y=a[14],b=a[15];if(s[0].setComponents(l-r,d-h,p-g,b-_).normalize(),s[1].setComponents(l+r,d+h,p+g,b+_).normalize(),s[2].setComponents(l+o,d+u,p+v,b+x).normalize(),s[3].setComponents(l-o,d-u,p-v,b-x).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,b-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-y).normalize(),e===Pi)s[5].setComponents(l+c,d+f,p+m,b+y).normalize();else if(e===Ml)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);const e=_g.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wl extends Mn{constructor(t,e,n=ls,s,a,r,o=_n,c=_n,l,h=so,u=1){if(h!==so&&h!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class xp extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Hu extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new B,h=new Gt;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gu extends ge{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;_(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function _(){const y=new B,b=new B;let S=0;const E=(e-t)/n;for(let A=0;A<=a;A++){const w=[],M=A/a,R=M*(e-t)+t;for(let P=0;P<=s;P++){const I=P/s,F=I*c+o,H=Math.sin(F),N=Math.cos(F);b.x=R*H,b.y=-M*n+m,b.z=R*N,u.push(b.x,b.y,b.z),y.set(H,E,N).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-M),w.push(g++)}v.push(w)}for(let A=0;A<s;A++)for(let w=0;w<a;w++){const M=v[w][A],R=v[w+1][A],P=v[w+1][A+1],I=v[w][A+1];(t>0||w!==0)&&(h.push(M,R,I),S+=3),(e>0||w!==a-1)&&(h.push(R,P,I),S+=3)}l.addGroup(p,S,0),p+=S}function x(y){const b=g,S=new Gt,E=new B;let A=0;const w=y===!0?t:e,M=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const R=g;for(let P=0;P<=s;P++){const F=P/s*c+o,H=Math.cos(F),N=Math.sin(F);E.x=w*N,E.y=m*M,E.z=w*H,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=H*.5+.5,S.y=N*.5*M+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){const I=b+P,F=R+P;y===!0?h.push(F,F+1,I):h.push(F+1,F,I),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vu extends Gu{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Vu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wu extends ge{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new B,f=new Gt,d=new B,g=new B,v=new B;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const x=n+_*h*s,y=Math.sin(x),b=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*b,r.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),o.push(f.x,f.y);const E=c[3*S+0]*y,A=c[3*S+1],w=c[3*S+0]*b;l.push(E,A,w)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const y=x+_*t.length,b=y,S=y+t.length,E=y+t.length+1,A=y+1;a.push(b,S,A),a.push(E,A,S)}this.setIndex(a),this.setAttribute("position",new ae(r,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wu(t.points,t.segments,t.phiStart,t.phiLength)}}class dr extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*f-r;for(let x=0;x<l;x++){const y=x*u-a;g.push(y,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const x=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),S=_+1+l*p;d.push(x,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.width,t.height,t.widthSegments,t.heightSegments)}}class qu extends ge{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new B,f=new B,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){const S=b/e;u.x=-t*Math.cos(s+S*a)*Math.sin(r+x*o),u.y=t*Math.cos(r+x*o),u.z=t*Math.sin(s+S*a)*Math.sin(r+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+y,1-x),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const x=h[p][_+1],y=h[p][_],b=h[p+1][_],S=h[p+1][_+1];(p!==0||r>0)&&d.push(x,y,S),(p!==n-1||c<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class We extends hs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mg extends Vl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wg extends Vl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $u extends Bu{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Us extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class bg extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function cf(i,t,e,n){const s=Sg(n);switch(e){case rp:return i*t;case na:return i*t/s.components*s.byteLength;case Uu:return i*t/s.components*s.byteLength;case lp:return i*t*2/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case op:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case Fu:return i*t*4/s.components*s.byteLength;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:case Ph:return Math.max(i,16)*Math.max(t,8)/4;case Ah:case Ch:return Math.max(i,8)*Math.max(t,8)/2;case Lh:case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $h:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yh:case Kh:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zh:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qh:case tu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sg(i){switch(i){case yi:case np:return{byteLength:1,components:1};case no:case ip:case fa:return{byteLength:2,components:1};case Iu:case Du:return{byteLength:2,components:4};case ls:case ku:case Ci:return{byteLength:4,components:1};case sp:case ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yp(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Eg(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,jg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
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
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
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
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,Sv=`struct PhysicalMaterial {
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
}`,Ev=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,i2=`uniform float rotation;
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
}`,s2=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:kg,aomap_pars_fragment:Ig,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Ng,beginnormal_vertex:Fg,bsdfs:Og,iridescence_fragment:zg,bumpmap_pars_fragment:Bg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:qg,color_pars_fragment:$g,color_pars_vertex:Xg,color_vertex:Yg,common:Kg,cube_uv_reflection_fragment:jg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Qg,emissivemap_fragment:tv,emissivemap_pars_fragment:ev,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:sv,envmap_common_pars_fragment:av,envmap_pars_fragment:rv,envmap_pars_vertex:ov,envmap_physical_pars_fragment:xv,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:hv,fog_fragment:uv,fog_pars_fragment:fv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:vv,lights_toon_fragment:yv,lights_toon_pars_fragment:_v,lights_phong_fragment:Mv,lights_phong_pars_fragment:wv,lights_physical_fragment:bv,lights_physical_pars_fragment:Sv,lights_fragment_begin:Ev,lights_fragment_maps:Tv,lights_fragment_end:Av,logdepthbuf_fragment:Rv,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Lv,map_fragment:kv,map_pars_fragment:Iv,map_particle_fragment:Dv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Ov,morphcolor_vertex:zv,morphnormal_vertex:Bv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Gv,normal_fragment_begin:Vv,normal_fragment_maps:Wv,normal_pars_fragment:qv,normal_pars_vertex:$v,normal_vertex:Xv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:Zv,iridescence_pars_fragment:Jv,opaque_fragment:Qv,packing:tx,premultiplied_alpha_fragment:ex,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:fx,skinning_vertex:dx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:vx,tonemapping_pars_fragment:xx,transmission_fragment:yx,transmission_pars_fragment:_x,uv_pars_fragment:Mx,uv_pars_vertex:wx,uv_vertex:bx,worldpos_vertex:Sx,background_vert:Ex,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Cx,cube_frag:Px,depth_vert:Lx,depth_frag:kx,distanceRGBA_vert:Ix,distanceRGBA_frag:Dx,equirect_vert:Ux,equirect_frag:Nx,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:zx,meshbasic_frag:Bx,meshlambert_vert:Hx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Wx,meshnormal_vert:qx,meshnormal_frag:$x,meshphong_vert:Xx,meshphong_frag:Yx,meshphysical_vert:Kx,meshphysical_frag:jx,meshtoon_vert:Zx,meshtoon_frag:Jx,points_vert:Qx,points_frag:t2,shadow_vert:e2,shadow_frag:n2,sprite_vert:i2,sprite_frag:s2},gt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ei={basic:{uniforms:bn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:bn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:bn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:bn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:bn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:bn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:bn([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:bn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:bn([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:bn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:bn([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:bn([gt.common,gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:bn([gt.lights,gt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ei.physical={uniforms:bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Wo={r:0,b:0,g:0},qs=new cs,a2=new be;function r2(i,t,e,n,s,a,r){const o=new pe(0);let c=a===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const b=g(x);b===null?p(o,c):b&&b.isColor&&(p(b,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===Gl)?(h===void 0&&(h=new jt(new fr(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:tr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(y.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a2.makeRotationFromEuler(qs)),h.material.toneMapped=ue.getTransfer(b.colorSpace)!==xe,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new jt(new dr(2,2),new hs({name:"BackgroundMaterial",uniforms:tr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(Wo,mp(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,y,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:v,addToRenderList:m,dispose:_}}function o2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(M,R,P,I,F){let H=!1;const N=u(I,P,R);a!==N&&(a=N,l(a.object)),H=d(M,I,P,F),H&&g(M,I,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(M,R,P,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,P){const I=P.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let H=F[R.id];H===void 0&&(H={},F[R.id]=H);let N=H[I];return N===void 0&&(N=f(c()),H[I]=N),N}function f(M){const R=[],P=[],I=[];for(let F=0;F<e;F++)R[F]=0,P[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,R,P,I){const F=a.attributes,H=R.attributes;let N=0;const z=P.getAttributes();for(const U in z)if(z[U].location>=0){const X=F[U];let J=H[U];if(J===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;N++}return a.attributesNum!==N||a.index!==I}function g(M,R,P,I){const F={},H=R.attributes;let N=0;const z=P.getAttributes();for(const U in z)if(z[U].location>=0){let X=H[U];X===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));const J={};J.attribute=X,X&&X.data&&(J.data=X.data),F[U]=J,N++}a.attributes=F,a.attributesNum=N,a.index=I}function v(){const M=a.newAttributes;for(let R=0,P=M.length;R<P;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const P=a.newAttributes,I=a.enabledAttributes,F=a.attributeDivisors;P[M]=1,I[M]===0&&(i.enableVertexAttribArray(M),I[M]=1),F[M]!==R&&(i.vertexAttribDivisor(M,R),F[M]=R)}function _(){const M=a.newAttributes,R=a.enabledAttributes;for(let P=0,I=R.length;P<I;P++)R[P]!==M[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function x(M,R,P,I,F,H,N){N===!0?i.vertexAttribIPointer(M,R,P,F,H):i.vertexAttribPointer(M,R,P,I,F,H)}function y(M,R,P,I){v();const F=I.attributes,H=P.getAttributes(),N=R.defaultAttributeValues;for(const z in H){const U=H[z];if(U.location>=0){let W=F[z];if(W===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const X=W.normalized,J=W.itemSize,ut=t.get(W);if(ut===void 0)continue;const ht=ut.buffer,Lt=ut.type,yt=ut.bytesPerElement,Y=Lt===i.INT||Lt===i.UNSIGNED_INT||W.gpuType===ku;if(W.isInterleavedBufferAttribute){const Q=W.data,dt=Q.stride,At=W.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<U.locationSize;mt++)p(U.location+mt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<U.locationSize;mt++)m(U.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let mt=0;mt<U.locationSize;mt++)x(U.location+mt,J/U.locationSize,Lt,X,dt*yt,(At+J/U.locationSize*mt)*yt,Y)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)p(U.location+Q,W.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Q=0;Q<U.locationSize;Q++)x(U.location+Q,J/U.locationSize,Lt,X,J*yt,J/U.locationSize*Q*yt,Y)}}else if(N!==void 0){const X=N[z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}_()}function b(){A();for(const M in n){const R=n[M];for(const P in R){const I=R[P];for(const F in I)h(I[F].object),delete I[F];delete R[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const P in R){const I=R[P];for(const F in I)h(I[F].object),delete I[F];delete R[P]}delete n[M.id]}function E(M){for(const R in n){const P=n[R];if(P[M.id]===void 0)continue;const I=P[M.id];for(const F in I)h(I[F].object),delete I[F];delete P[M.id]}}function A(){w(),r=!0,a!==s&&(a=s,l(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function l2(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function c2(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==oi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const A=E===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==yi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ci&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function h2(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Ys,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):l();else{const _=a?0:n,x=_*4;let y=p.clippingState||null;c.value=y,y=h(g,f,x,d);for(let b=0;b!==x;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)r.copy(u[x]).applyMatrix4(_,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function u2(i){let t=new WeakMap;function e(r,o){return o===Sh?r.mapping=Za:o===Eh&&(r.mapping=Ja),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Sh||o===Eh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new gg(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const Fa=4,hf=[.125,.215,.35,.446,.526,.582],Zs=20,Uc=new $u,uf=new pe;let Nc=null,Fc=0,Oc=0,zc=!1;const Ks=(1+Math.sqrt(5))/2,Ca=1/Ks,ff=[new B(-Ks,Ca,0),new B(Ks,Ca,0),new B(-Ca,0,Ks),new B(Ca,0,Ks),new B(0,Ks,-Ca),new B(0,Ks,Ca),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],f2=new B;class df{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=f2}=a;Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,Fc,Oc),this._renderer.xr.enabled=zc,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Za||t.mapping===Ja?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:fa,format:oi,colorSpace:la,depthBuffer:!1},s=pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d2(a)),this._blurMaterial=p2(a,t,e)}return s}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Uc)}_sceneToCubeUV(t,e,n,s,a){const c=new $n(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(uf),u.toneMapping=ks,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new $r({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new jt(new fr,v);let p=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,p=!0):(v.color.copy(uf),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(c.up.set(0,l[x],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[x],a.y,a.z)):y===1?(c.up.set(0,0,l[x]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[x],a.z)):(c.up.set(0,l[x],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[x]));const b=this._cubeSize;qo(s,y*b,x>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Za||t.mapping===Ja;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new jt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;qo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Uc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=ff[(s-a-1)%ff.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new jt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):Zs;m>Zs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);const p=[];let _=0;for(let E=0;E<Zs;++E){const A=E/v,w=Math.exp(-A*A/2);p.push(w),E===0?_+=w:E<m&&(_+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const y=this._sizeLods[s],b=3*y*(s>x-Fa?s-x+Fa:0),S=4*(this._cubeSize-y);qo(e,b,S,3*y,2*y),c.setRenderTarget(e),c.render(u,Uc)}}function d2(i){const t=[],e=[],n=[];let s=i;const a=i-Fa+1+hf.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-Fa?c=hf[r-i+Fa-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,A=S>2?0:-1,w=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];_.set(w,v*g*S),x.set(f,m*g*S);const M=[S,S,S,S,S,S];y.set(M,p*g*S)}const b=new ge;b.setAttribute("position",new se(_,v)),b.setAttribute("uv",new se(x,m)),b.setAttribute("faceIndex",new se(y,p)),t.push(b),s>Fa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pf(i,t,e){const n=new On(i,t,e);return n.texture.mapping=Gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p2(i,t,e){const n=new Float32Array(Zs),s=new B(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function mf(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function gf(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Xu(){return`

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
	`}function m2(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Sh||c===Eh,h=c===Za||c===Ja;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new df(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new df(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function g2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v2(i,t,e,n){const s={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){const b=_[x+0],S=_[x+1],E=_[x+2];f.push(b,S,S,E,E,b)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const b=x+0,S=x+1,E=x+2;f.push(b,S,S,E,E,b)}}else return;const m=new(cp(f)?pp:dp)(f,1);m.version=v;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function x2(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,a,f*r),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,a,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/r,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,a,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function y2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _2(i,t,e){const n=new WeakMap,s=new Qt;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*b*4*u),E=new hp(S,y,b,u);E.type=Ci,E.needsUpdate=!0;const A=x*4;for(let M=0;M<u;M++){const R=m[M],P=p[M],I=_[M],F=y*b*4*M;for(let H=0;H<R.count;H++){const N=H*A;d===!0&&(s.fromBufferAttribute(R,H),S[F+N+0]=s.x,S[F+N+1]=s.y,S[F+N+2]=s.z,S[F+N+3]=0),g===!0&&(s.fromBufferAttribute(P,H),S[F+N+4]=s.x,S[F+N+5]=s.y,S[F+N+6]=s.z,S[F+N+7]=0),v===!0&&(s.fromBufferAttribute(I,H),S[F+N+8]=s.x,S[F+N+9]=s.y,S[F+N+10]=s.z,S[F+N+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Gt(y,b)},n.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function M2(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}const _p=new Mn,vf=new Wl(1,1),Mp=new hp,wp=new nu,bp=new gp,xf=[],yf=[],_f=new Float32Array(16),Mf=new Float32Array(9),wf=new Float32Array(4);function pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=xf[s];if(a===void 0&&(a=new Float32Array(s),xf[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ql(i,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function S2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function E2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function T2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),tn(e,n)}}function A2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),tn(e,n)}}function R2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),tn(e,n)}}function C2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function L2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function k2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function I2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function U2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function N2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function F2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(vf.compareFunction=Ou,a=vf):a=_p,e.setTexture2D(t||a,s)}function O2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wp,s)}function z2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bp,s)}function B2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mp,s)}function H2(i){switch(i){case 5126:return w2;case 35664:return b2;case 35665:return S2;case 35666:return E2;case 35674:return T2;case 35675:return A2;case 35676:return R2;case 5124:case 35670:return C2;case 35667:case 35671:return P2;case 35668:case 35672:return L2;case 35669:case 35673:return k2;case 5125:return I2;case 36294:return D2;case 36295:return U2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return B2}}function G2(i,t){i.uniform1fv(this.addr,t)}function V2(i,t){const e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function W2(i,t){const e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function q2(i,t){const e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function $2(i,t){const e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X2(i,t){const e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y2(i,t){const e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K2(i,t){i.uniform1iv(this.addr,t)}function j2(i,t){i.uniform2iv(this.addr,t)}function Z2(i,t){i.uniform3iv(this.addr,t)}function J2(i,t){i.uniform4iv(this.addr,t)}function Q2(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){const n=this.cache,s=t.length,a=ql(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||_p,a[r])}function sy(i,t,e){const n=this.cache,s=t.length,a=ql(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||wp,a[r])}function ay(i,t,e){const n=this.cache,s=t.length,a=ql(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||bp,a[r])}function ry(i,t,e){const n=this.cache,s=t.length,a=ql(e,s);Qe(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Mp,a[r])}function oy(i){switch(i){case 5126:return G2;case 35664:return V2;case 35665:return W2;case 35666:return q2;case 35674:return $2;case 35675:return X2;case 35676:return Y2;case 5124:case 35670:return K2;case 35667:case 35671:return j2;case 35668:case 35672:return Z2;case 35669:case 35673:return J2;case 5125:return Q2;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ry}}class ly{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H2(e.type)}}class cy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oy(e.type)}}class hy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Bc=/(\w+)(\])?(\[|\.)?/g;function bf(i,t){i.seq.push(t),i.map[t.id]=t}function uy(i,t,e){const n=i.name,s=n.length;for(Bc.lastIndex=0;;){const a=Bc.exec(n),r=Bc.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){bf(e,l===void 0?new ly(o,i,t):new cy(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new hy(o),bf(e,u)),e=u}}}class hl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);uy(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Sf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const fy=37297;let dy=0;function py(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Ef=new Zt;function my(i){ue._getMatrix(Ef,ue.workingColorSpace,i);const t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case _l:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+py(i.getShaderSource(t),o)}else return a}function gy(i,t){const e=my(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vy(i,t){let e;switch(t){case T1:e="Linear";break;case A1:e="Reinhard";break;case R1:e="Cineon";break;case C1:e="ACESFilmic";break;case L1:e="AgX";break;case k1:e="Neutral";break;case P1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $o=new B;function xy(){ue.getLuminanceCoefficients($o);const i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function _y(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function My(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function zr(i){return i!==""}function Af(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(wy,Sy)}const by=new Map;function Sy(i,t){let e=Jt[t];if(e===void 0){const n=by.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return su(e)}const Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(i){return i.replace(Ey,Ty)}function Ty(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ay(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===l1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Ry(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Za:case Ja:t="ENVMAP_TYPE_CUBE";break;case Gl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ja:t="ENVMAP_MODE_REFRACTION";break}return t}function Py(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tp:t="ENVMAP_BLENDING_MULTIPLY";break;case S1:t="ENVMAP_BLENDING_MIX";break;case E1:t="ENVMAP_BLENDING_ADD";break}return t}function Ly(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ky(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Ay(e),l=Ry(e),h=Cy(e),u=Py(e),f=Ly(e),d=yy(e),g=_y(a),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ks?"#define TONE_MAPPING":"",e.toneMapping!==ks?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ks?vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,gy("linearToOutputTexel",e.outputColorSpace),xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),r=su(r),r=Af(r,e),r=Rf(r,e),o=su(o),o=Af(o,e),o=Rf(o,e),r=Cf(r),o=Cf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ze?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ze?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+m+r,y=_+p+o,b=Sf(s,s.VERTEX_SHADER,x),S=Sf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(R){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(S)||"",H=P.trim(),N=I.trim(),z=F.trim();let U=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,S);else{const X=Tf(s,b,"vertex"),J=Tf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+X+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||z==="")&&(W=!1);W&&(R.diagnostics={runnable:U,programLog:H,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(b),s.deleteShader(S),A=new hl(s,v),w=My(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,fy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}let Iy=0;class Dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Uy(t),e.set(t,n)),n}}class Uy{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}}function Ny(i,t,e,n,s,a,r){const o=new up,c=new Dy,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,R,P,I){const F=P.fog,H=I.geometry,N=w.isMeshStandardMaterial?P.environment:null,z=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),U=z&&z.mapping===Gl?z.image.height:null,W=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=X!==void 0?X.length:0;let ut=0;H.morphAttributes.position!==void 0&&(ut=1),H.morphAttributes.normal!==void 0&&(ut=2),H.morphAttributes.color!==void 0&&(ut=3);let ht,Lt,yt,Y;if(W){const fe=Ei[W];ht=fe.vertexShader,Lt=fe.fragmentShader}else ht=w.vertexShader,Lt=w.fragmentShader,c.update(w),yt=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);const Q=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,mt=I.isBatchedMesh===!0,qt=!!w.map,re=!!w.matcap,D=!!z,oe=!!w.aoMap,Nt=!!w.lightMap,Ft=!!w.bumpMap,bt=!!w.normalMap,me=!!w.displacementMap,Tt=!!w.emissiveMap,Yt=!!w.metalnessMap,Be=!!w.roughnessMap,ke=w.anisotropy>0,k=w.clearcoat>0,T=w.dispersion>0,q=w.iridescence>0,et=w.sheen>0,st=w.transmission>0,tt=ke&&!!w.anisotropyMap,It=k&&!!w.clearcoatMap,ft=k&&!!w.clearcoatNormalMap,Rt=k&&!!w.clearcoatRoughnessMap,Pt=q&&!!w.iridescenceMap,lt=q&&!!w.iridescenceThicknessMap,vt=et&&!!w.sheenColorMap,zt=et&&!!w.sheenRoughnessMap,kt=!!w.specularMap,it=!!w.specularColorMap,Dt=!!w.specularIntensityMap,O=st&&!!w.transmissionMap,at=st&&!!w.thicknessMap,pt=!!w.gradientMap,Mt=!!w.alphaMap,rt=w.alphaTest>0,nt=!!w.alphaHash,_t=!!w.extensions;let Xt=ks;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const Se={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:ht,fragmentShader:Lt,defines:w.defines,customVertexShaderID:yt,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:mt,batchingColor:mt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:la,alphaToCoverage:!!w.alphaToCoverage,map:qt,matcap:re,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:U,aoMap:oe,lightMap:Nt,bumpMap:Ft,normalMap:bt,displacementMap:f&&me,emissiveMap:Tt,normalMapObjectSpace:bt&&w.normalMapType===F1,normalMapTangentSpace:bt&&w.normalMapType===N1,metalnessMap:Yt,roughnessMap:Be,anisotropy:ke,anisotropyMap:tt,clearcoat:k,clearcoatMap:It,clearcoatNormalMap:ft,clearcoatRoughnessMap:Rt,dispersion:T,iridescence:q,iridescenceMap:Pt,iridescenceThicknessMap:lt,sheen:et,sheenColorMap:vt,sheenRoughnessMap:zt,specularMap:kt,specularColorMap:it,specularIntensityMap:Dt,transmission:st,transmissionMap:O,thicknessMap:at,gradientMap:pt,opaque:w.transparent===!1&&w.blending===$a&&w.alphaToCoverage===!1,alphaMap:Mt,alphaTest:rt,alphaHash:nt,combine:w.combine,mapUv:qt&&v(w.map.channel),aoMapUv:oe&&v(w.aoMap.channel),lightMapUv:Nt&&v(w.lightMap.channel),bumpMapUv:Ft&&v(w.bumpMap.channel),normalMapUv:bt&&v(w.normalMap.channel),displacementMapUv:me&&v(w.displacementMap.channel),emissiveMapUv:Tt&&v(w.emissiveMap.channel),metalnessMapUv:Yt&&v(w.metalnessMap.channel),roughnessMapUv:Be&&v(w.roughnessMap.channel),anisotropyMapUv:tt&&v(w.anisotropyMap.channel),clearcoatMapUv:It&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(w.sheenRoughnessMap.channel),specularMapUv:kt&&v(w.specularMap.channel),specularColorMapUv:it&&v(w.specularColorMap.channel),specularIntensityMapUv:Dt&&v(w.specularIntensityMap.channel),transmissionMapUv:O&&v(w.transmissionMap.channel),thicknessMapUv:at&&v(w.thicknessMap.channel),alphaMapUv:Mt&&v(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(bt||ke),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(qt||Mt),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:qt&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===xe,decodeVideoTextureEmissive:Tt&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ne,flipSided:w.side===Fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_t&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&w.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){const M=g[w.type];let R;if(M){const P=Ei[M];R=fg.clone(P.uniforms)}else R=w.uniforms;return R}function b(w,M){let R;for(let P=0,I=h.length;P<I;P++){const F=h[P];if(F.cacheKey===M){R=F,++R.usedTimes;break}}return R===void 0&&(R=new ky(i,M,w,a),h.push(R)),R}function S(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function Fy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Oy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Oy),n.length>1&&n.sort(f||Lf),s.length>1&&s.sort(f||Lf)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function zy(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new kf,i.set(n,[r])):s>=a.length?(r=new kf,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function By(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new pe};break;case"SpotLight":e={position:new B,direction:new B,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Hy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gy=0;function Vy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wy(i){const t=new By,e=Hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,a=new be,r=new be;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,x=0,y=0,b=0,S=0,E=0;l.sort(Vy);for(let w=0,M=l.length;w<M;w++){const R=l[w],P=R.color,I=R.intensity,F=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*I,u+=P.g*I,f+=P.b*I;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],I);E++}else if(R.isDirectionalLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const z=R.shadow,U=e.get(R);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=N,d++}else if(R.isSpotLight){const N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(P).multiplyScalar(I),N.distance=F,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[v]=N;const z=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,z.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[v]=z.matrix,R.castShadow){const U=e.get(R);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=H,y++}v++}else if(R.isRectAreaLight){const N=t.get(R);N.color.copy(P).multiplyScalar(I),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=N,m++}else if(R.isPointLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){const z=R.shadow,U=e.get(R);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=N,g++}else if(R.isHemisphereLight){const N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(I),N.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=E,n.version=Gy++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const x=l[p];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function If(i){const t=new Wy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function qy(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new If(i),t.set(s,[o])):a>=r.length?(o=new If(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const $y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`;function Yy(i,t,e){let n=new vp;const s=new Gt,a=new Gt,r=new Qt,o=new Mg({depthPacking:U1}),c=new wg,l={},h=e.maxTextureSize,u={[Ni]:Fn,[Fn]:Ni,[Ne]:Ne},f=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:$y,fragmentShader:Xy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ls),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=p!==ji&&this.type===ji,F=p===ji&&this.type!==ji;for(let H=0,N=S.length;H<N;H++){const z=S[H],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const W=U.getFrameExtents();if(s.multiply(W),a.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/W.x),s.x=a.x*W.x,U.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/W.y),s.y=a.y*W.y,U.mapSize.y=a.y)),U.map===null||I===!0||F===!0){const J=this.type!==ji?{minFilter:_n,magFilter:_n}:{};U.map!==null&&U.map.dispose(),U.map=new On(s.x,s.y,J),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const X=U.getViewportCount();for(let J=0;J<X;J++){const ut=U.getViewport(J);r.set(a.x*ut.x,a.y*ut.y,a.x*ut.z,a.y*ut.w),P.viewport(r),U.updateMatrices(z,J),n=U.getFrustum(),y(E,A,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===ji&&_(U,A),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,R)};function _(S,E){const A=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new On(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function x(S,E,A,w){let M=null;const R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=M.uuid,I=E.uuid;let F=l[P];F===void 0&&(F={},l[P]=F);let H=F[I];H===void 0&&(H=M.clone(),F[I]=H,E.addEventListener("dispose",b)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,w===ji?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=A}return M}function y(S,E,A,w,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ji)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const I=t.update(S),F=S.material;if(Array.isArray(F)){const H=I.groups;for(let N=0,z=H.length;N<z;N++){const U=H[N],W=F[U.materialIndex];if(W&&W.visible){const X=x(S,W,w,M);S.onBeforeShadow(i,S,E,A,I,X,U),i.renderBufferDirect(A,null,I,X,S,U),S.onAfterShadow(i,S,E,A,I,X,U)}}}else if(F.visible){const H=x(S,F,w,M);S.onBeforeShadow(i,S,E,A,I,H,null),i.renderBufferDirect(A,null,I,H,S,null),S.onAfterShadow(i,S,E,A,I,H,null)}}const P=S.children;for(let I=0,F=P.length;I<F;I++)y(P[I],E,A,w,M)}function b(S){S.target.removeEventListener("dispose",b);for(const A in l){const w=l[A],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Ky={[vh]:xh,[yh]:wh,[_h]:bh,[oa]:Mh,[xh]:vh,[wh]:yh,[bh]:_h,[Mh]:oa};function jy(i,t){function e(){let O=!1;const at=new Qt;let pt=null;const Mt=new Qt(0,0,0,0);return{setMask:function(rt){pt!==rt&&!O&&(i.colorMask(rt,rt,rt,rt),pt=rt)},setLocked:function(rt){O=rt},setClear:function(rt,nt,_t,Xt,Se){Se===!0&&(rt*=Xt,nt*=Xt,_t*=Xt),at.set(rt,nt,_t,Xt),Mt.equals(at)===!1&&(i.clearColor(rt,nt,_t,Xt),Mt.copy(at))},reset:function(){O=!1,pt=null,Mt.set(-1,0,0,0)}}}function n(){let O=!1,at=!1,pt=null,Mt=null,rt=null;return{setReversed:function(nt){if(at!==nt){const _t=t.get("EXT_clip_control");nt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),at=nt;const Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return at},setTest:function(nt){nt?Q(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(nt){pt!==nt&&!O&&(i.depthMask(nt),pt=nt)},setFunc:function(nt){if(at&&(nt=Ky[nt]),Mt!==nt){switch(nt){case vh:i.depthFunc(i.NEVER);break;case xh:i.depthFunc(i.ALWAYS);break;case yh:i.depthFunc(i.LESS);break;case oa:i.depthFunc(i.LEQUAL);break;case _h:i.depthFunc(i.EQUAL);break;case Mh:i.depthFunc(i.GEQUAL);break;case wh:i.depthFunc(i.GREATER);break;case bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=nt}},setLocked:function(nt){O=nt},setClear:function(nt){rt!==nt&&(at&&(nt=1-nt),i.clearDepth(nt),rt=nt)},reset:function(){O=!1,pt=null,Mt=null,rt=null,at=!1}}}function s(){let O=!1,at=null,pt=null,Mt=null,rt=null,nt=null,_t=null,Xt=null,Se=null;return{setTest:function(fe){O||(fe?Q(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(fe){at!==fe&&!O&&(i.stencilMask(fe),at=fe)},setFunc:function(fe,zi,_i){(pt!==fe||Mt!==zi||rt!==_i)&&(i.stencilFunc(fe,zi,_i),pt=fe,Mt=zi,rt=_i)},setOp:function(fe,zi,_i){(nt!==fe||_t!==zi||Xt!==_i)&&(i.stencilOp(fe,zi,_i),nt=fe,_t=zi,Xt=_i)},setLocked:function(fe){O=fe},setClear:function(fe){Se!==fe&&(i.clearStencil(fe),Se=fe)},reset:function(){O=!1,at=null,pt=null,Mt=null,rt=null,nt=null,_t=null,Xt=null,Se=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,x=null,y=null,b=null,S=null,E=new pe(0,0,0),A=0,w=!1,M=null,R=null,P=null,I=null,F=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,z=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=z>=2);let W=null,X={};const J=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),ht=new Qt().fromArray(J),Lt=new Qt().fromArray(ut);function yt(O,at,pt,Mt){const rt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(O,nt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<pt;_t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(at+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return nt}const Y={};Y[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),r.setFunc(oa),Ft(!1),bt(z0),Q(i.CULL_FACE),oe(Ls);function Q(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function dt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function At(O,at){return u[O]!==at?(i.bindFramebuffer(O,at),u[O]=at,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function mt(O,at){let pt=d,Mt=!1;if(O){pt=f.get(at),pt===void 0&&(pt=[],f.set(at,pt));const rt=O.textures;if(pt.length!==rt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,_t=rt.length;nt<_t;nt++)pt[nt]=i.COLOR_ATTACHMENT0+nt;pt.length=rt.length,Mt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(pt)}function qt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const re={[js]:i.FUNC_ADD,[c1]:i.FUNC_SUBTRACT,[h1]:i.FUNC_REVERSE_SUBTRACT};re[u1]=i.MIN,re[f1]=i.MAX;const D={[Jd]:i.ZERO,[Qd]:i.ONE,[d1]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[y1]:i.SRC_ALPHA_SATURATE,[v1]:i.DST_COLOR,[m1]:i.DST_ALPHA,[p1]:i.ONE_MINUS_SRC_COLOR,[to]:i.ONE_MINUS_SRC_ALPHA,[x1]:i.ONE_MINUS_DST_COLOR,[g1]:i.ONE_MINUS_DST_ALPHA,[_1]:i.CONSTANT_COLOR,[M1]:i.ONE_MINUS_CONSTANT_COLOR,[w1]:i.CONSTANT_ALPHA,[b1]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(O,at,pt,Mt,rt,nt,_t,Xt,Se,fe){if(O===Ls){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),O!==Zd){if(O!==m||fe!==w){if((p!==js||y!==js)&&(i.blendEquation(i.FUNC_ADD),p=js,y=js),fe)switch(O){case $a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case B0:i.blendFunc(i.ONE,i.ONE);break;case H0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case G0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case B0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case H0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case G0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,x=null,b=null,S=null,E.set(0,0,0),A=0,m=O,w=fe}return}rt=rt||at,nt=nt||pt,_t=_t||Mt,(at!==p||rt!==y)&&(i.blendEquationSeparate(re[at],re[rt]),p=at,y=rt),(pt!==_||Mt!==x||nt!==b||_t!==S)&&(i.blendFuncSeparate(D[pt],D[Mt],D[nt],D[_t]),_=pt,x=Mt,b=nt,S=_t),(Xt.equals(E)===!1||Se!==A)&&(i.blendColor(Xt.r,Xt.g,Xt.b,Se),E.copy(Xt),A=Se),m=O,w=!1}function Nt(O,at){O.side===Ne?dt(i.CULL_FACE):Q(i.CULL_FACE);let pt=O.side===Fn;at&&(pt=!pt),Ft(pt),O.blending===$a&&O.transparent===!1?oe(Ls):oe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);const Mt=O.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function bt(O){O!==r1?(Q(i.CULL_FACE),O!==R&&(O===z0?i.cullFace(i.BACK):O===o1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=O}function me(O){O!==P&&(N&&i.lineWidth(O),P=O)}function Tt(O,at,pt){O?(Q(i.POLYGON_OFFSET_FILL),(I!==at||F!==pt)&&(i.polygonOffset(at,pt),I=at,F=pt)):dt(i.POLYGON_OFFSET_FILL)}function Yt(O){O?Q(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Be(O){O===void 0&&(O=i.TEXTURE0+H-1),W!==O&&(i.activeTexture(O),W=O)}function ke(O,at,pt){pt===void 0&&(W===null?pt=i.TEXTURE0+H-1:pt=W);let Mt=X[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},X[pt]=Mt),(Mt.type!==O||Mt.texture!==at)&&(W!==pt&&(i.activeTexture(pt),W=pt),i.bindTexture(O,at||Y[O]),Mt.type=O,Mt.texture=at)}function k(){const O=X[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(O){ht.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function zt(O){Lt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Lt.copy(O))}function kt(O,at){let pt=l.get(at);pt===void 0&&(pt=new WeakMap,l.set(at,pt));let Mt=pt.get(O);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,O.name),pt.set(O,Mt))}function it(O,at){const Mt=l.get(at).get(O);c.get(at)!==Mt&&(i.uniformBlockBinding(at,Mt,O.__bindingPointIndex),c.set(at,Mt))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,X={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,x=null,y=null,b=null,S=null,E=new pe(0,0,0),A=0,w=!1,M=null,R=null,P=null,I=null,F=null,ht.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Q,disable:dt,bindFramebuffer:At,drawBuffers:mt,useProgram:qt,setBlending:oe,setMaterial:Nt,setFlipSided:Ft,setCullFace:bt,setLineWidth:me,setPolygonOffset:Tt,setScissorTest:Yt,activeTexture:Be,bindTexture:ke,unbindTexture:k,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:Pt,texImage3D:lt,updateUBOMapping:kt,uniformBlockBinding:it,texStorage2D:ft,texStorage3D:Rt,texSubImage2D:et,texSubImage3D:st,compressedTexSubImage2D:tt,compressedTexSubImage3D:It,scissor:vt,viewport:zt,reset:Dt}}function Zy(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,T){return d?new OffscreenCanvas(k,T):wl("canvas")}function v(k,T,q){let et=1;const st=ke(k);if((st.width>q||st.height>q)&&(et=q/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const tt=Math.floor(et*st.width),It=Math.floor(et*st.height);u===void 0&&(u=g(tt,It));const ft=T?g(tt,It):u;return ft.width=tt,ft.height=It,ft.getContext("2d").drawImage(k,0,0,tt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+It+")."),ft}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function _(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(k,T,q,et,st=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let tt=T;if(T===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),T===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),T===i.RGBA){const It=st?_l:ue.getTransfer(et);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=It===xe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(k,T){let q;return k?T===null||T===ls||T===io?q=i.DEPTH24_STENCIL8:T===Ci?q=i.DEPTH32F_STENCIL8:T===no&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ls||T===io?q=i.DEPTH_COMPONENT24:T===Ci?q=i.DEPTH_COMPONENT32F:T===no&&(q=i.DEPTH_COMPONENT16),q}function b(k,T){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==_n&&k.minFilter!==Ue?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function S(k){const T=k.target;T.removeEventListener("dispose",S),A(T),T.isVideoTexture&&h.delete(T)}function E(k){const T=k.target;T.removeEventListener("dispose",E),M(T)}function A(k){const T=n.get(k);if(T.__webglInit===void 0)return;const q=k.source,et=f.get(q);if(et){const st=et[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(k),Object.keys(et).length===0&&f.delete(q)}n.remove(k)}function w(k){const T=n.get(k);i.deleteTexture(T.__webglTexture);const q=k.source,et=f.get(q);delete et[T.__cacheKey],r.memory.textures--}function M(k){const T=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let st=0;st<T.__webglFramebuffer[et].length;st++)i.deleteFramebuffer(T.__webglFramebuffer[et][st]);else i.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)i.deleteFramebuffer(T.__webglFramebuffer[et]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=k.textures;for(let et=0,st=q.length;et<st;et++){const tt=n.get(q[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),r.memory.textures--),n.remove(q[et])}n.remove(k)}let R=0;function P(){R=0}function I(){const k=R;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),R+=1,k}function F(k){const T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function H(k,T){const q=n.get(k);if(k.isVideoTexture&&Yt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&q.__version!==k.version){const et=k.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,k,T);return}}else k.isExternalTexture&&(q.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function N(k,T){const q=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&q.__version!==k.version){Y(q,k,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function z(k,T){const q=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&q.__version!==k.version){Y(q,k,T);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function U(k,T){const q=n.get(k);if(k.version>0&&q.__version!==k.version){Q(q,k,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}const W={[eo]:i.REPEAT,[As]:i.CLAMP_TO_EDGE,[Th]:i.MIRRORED_REPEAT},X={[_n]:i.NEAREST,[I1]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},J={[O1]:i.NEVER,[W1]:i.ALWAYS,[z1]:i.LESS,[Ou]:i.LEQUAL,[B1]:i.EQUAL,[V1]:i.GEQUAL,[H1]:i.GREATER,[G1]:i.NOTEQUAL};function ut(k,T){if(T.type===Ci&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ue||T.magFilter===hc||T.magFilter===To||T.magFilter===ts||T.minFilter===Ue||T.minFilter===hc||T.minFilter===To||T.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,W[T.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,X[T.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==To&&T.minFilter!==ts||T.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ht(k,T){let q=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",S));const et=T.source;let st=f.get(et);st===void 0&&(st={},f.set(et,st));const tt=F(T);if(tt!==k.__cacheKey){st[tt]===void 0&&(st[tt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),st[tt].usedTimes++;const It=st[k.__cacheKey];It!==void 0&&(st[k.__cacheKey].usedTimes--,It.usedTimes===0&&w(T)),k.__cacheKey=tt,k.__webglTexture=st[tt].texture}return q}function Lt(k,T,q){return Math.floor(Math.floor(k/q)/T)}function yt(k,T,q,et){const tt=k.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,et,T.data);else{tt.sort((lt,vt)=>lt.start-vt.start);let It=0;for(let lt=1;lt<tt.length;lt++){const vt=tt[It],zt=tt[lt],kt=vt.start+vt.count,it=Lt(zt.start,T.width,4),Dt=Lt(vt.start,T.width,4);zt.start<=kt+1&&it===Dt&&Lt(zt.start+zt.count-1,T.width,4)===it?vt.count=Math.max(vt.count,zt.start+zt.count-vt.start):(++It,tt[It]=zt)}tt.length=It+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let lt=0,vt=tt.length;lt<vt;lt++){const zt=tt[lt],kt=Math.floor(zt.start/4),it=Math.ceil(zt.count/4),Dt=kt%T.width,O=Math.floor(kt/T.width),at=it,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Dt,O,at,pt,q,et,T.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function Y(k,T,q){let et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=i.TEXTURE_3D);const st=ht(k,T),tt=T.source;e.bindTexture(et,k.__webglTexture,i.TEXTURE0+q);const It=n.get(tt);if(tt.version!==It.__version||st===!0){e.activeTexture(i.TEXTURE0+q);const ft=ue.getPrimaries(ue.workingColorSpace),Rt=T.colorSpace===Ss?null:ue.getPrimaries(T.colorSpace),Pt=T.colorSpace===Ss||ft===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=v(T.image,!1,s.maxTextureSize);lt=Be(T,lt);const vt=a.convert(T.format,T.colorSpace),zt=a.convert(T.type);let kt=x(T.internalFormat,vt,zt,T.colorSpace,T.isVideoTexture);ut(et,T);let it;const Dt=T.mipmaps,O=T.isVideoTexture!==!0,at=It.__version===void 0||st===!0,pt=tt.dataReady,Mt=b(T,lt);if(T.isDepthTexture)kt=y(T.format===ao,T.type),at&&(O?e.texStorage2D(i.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,kt,lt.width,lt.height,0,vt,zt,null));else if(T.isDataTexture)if(Dt.length>0){O&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,kt,Dt[0].width,Dt[0].height);for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,zt,it.data):e.texImage2D(i.TEXTURE_2D,rt,kt,it.width,it.height,0,vt,zt,it.data);T.generateMipmaps=!1}else O?(at&&e.texStorage2D(i.TEXTURE_2D,Mt,kt,lt.width,lt.height),pt&&yt(T,lt,vt,zt)):e.texImage2D(i.TEXTURE_2D,0,kt,lt.width,lt.height,0,vt,zt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,kt,Dt[0].width,Dt[0].height,lt.depth);for(let rt=0,nt=Dt.length;rt<nt;rt++)if(it=Dt[rt],T.format!==oi)if(vt!==null)if(O){if(pt)if(T.layerUpdates.size>0){const _t=cf(it.width,it.height,T.format,T.type);for(const Xt of T.layerUpdates){const Se=it.data.subarray(Xt*_t/it.data.BYTES_PER_ELEMENT,(Xt+1)*_t/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Xt,it.width,it.height,1,vt,Se)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,it.width,it.height,lt.depth,vt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,kt,it.width,it.height,lt.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,it.width,it.height,lt.depth,vt,zt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,kt,it.width,it.height,lt.depth,0,vt,zt,it.data)}else{O&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,kt,Dt[0].width,Dt[0].height);for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],T.format!==oi?vt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,kt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,it.width,it.height,vt,zt,it.data):e.texImage2D(i.TEXTURE_2D,rt,kt,it.width,it.height,0,vt,zt,it.data)}else if(T.isDataArrayTexture)if(O){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,kt,lt.width,lt.height,lt.depth),pt)if(T.layerUpdates.size>0){const rt=cf(lt.width,lt.height,T.format,T.type);for(const nt of T.layerUpdates){const _t=lt.data.subarray(nt*rt/lt.data.BYTES_PER_ELEMENT,(nt+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,vt,zt,_t)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,zt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,vt,zt,lt.data);else if(T.isData3DTexture)O?(at&&e.texStorage3D(i.TEXTURE_3D,Mt,kt,lt.width,lt.height,lt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,zt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,vt,zt,lt.data);else if(T.isFramebufferTexture){if(at)if(O)e.texStorage2D(i.TEXTURE_2D,Mt,kt,lt.width,lt.height);else{let rt=lt.width,nt=lt.height;for(let _t=0;_t<Mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,kt,rt,nt,0,vt,zt,null),rt>>=1,nt>>=1}}else if(Dt.length>0){if(O&&at){const rt=ke(Dt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,kt,rt.width,rt.height)}for(let rt=0,nt=Dt.length;rt<nt;rt++)it=Dt[rt],O?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,vt,zt,it):e.texImage2D(i.TEXTURE_2D,rt,kt,vt,zt,it);T.generateMipmaps=!1}else if(O){if(at){const rt=ke(lt);e.texStorage2D(i.TEXTURE_2D,Mt,kt,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,zt,lt)}else e.texImage2D(i.TEXTURE_2D,0,kt,vt,zt,lt);m(T)&&p(et),It.__version=tt.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Q(k,T,q){if(T.image.length!==6)return;const et=ht(k,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+q);const tt=n.get(st);if(st.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+q);const It=ue.getPrimaries(ue.workingColorSpace),ft=T.colorSpace===Ss?null:ue.getPrimaries(T.colorSpace),Rt=T.colorSpace===Ss||It===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,lt=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!Pt&&!lt?vt[nt]=v(T.image[nt],!0,s.maxCubemapSize):vt[nt]=lt?T.image[nt].image:T.image[nt],vt[nt]=Be(T,vt[nt]);const zt=vt[0],kt=a.convert(T.format,T.colorSpace),it=a.convert(T.type),Dt=x(T.internalFormat,kt,it,T.colorSpace),O=T.isVideoTexture!==!0,at=tt.__version===void 0||et===!0,pt=st.dataReady;let Mt=b(T,zt);ut(i.TEXTURE_CUBE_MAP,T);let rt;if(Pt){O&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Dt,zt.width,zt.height);for(let nt=0;nt<6;nt++){rt=vt[nt].mipmaps;for(let _t=0;_t<rt.length;_t++){const Xt=rt[_t];T.format!==oi?kt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,Xt.width,Xt.height,kt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Dt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,Xt.width,Xt.height,kt,it,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Dt,Xt.width,Xt.height,0,kt,it,Xt.data)}}}else{if(rt=T.mipmaps,O&&at){rt.length>0&&Mt++;const nt=ke(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Dt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,kt,it,vt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Dt,vt[nt].width,vt[nt].height,0,kt,it,vt[nt].data);for(let _t=0;_t<rt.length;_t++){const Se=rt[_t].image[nt].image;O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,Se.width,Se.height,kt,it,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Dt,Se.width,Se.height,0,kt,it,Se.data)}}else{O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,kt,it,vt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Dt,kt,it,vt[nt]);for(let _t=0;_t<rt.length;_t++){const Xt=rt[_t];O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,kt,it,Xt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Dt,kt,it,Xt.image[nt])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),tt.__version=st.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function dt(k,T,q,et,st,tt){const It=a.convert(q.format,q.colorSpace),ft=a.convert(q.type),Rt=x(q.internalFormat,It,ft,q.colorSpace),Pt=n.get(T),lt=n.get(q);if(lt.__renderTarget=T,!Pt.__hasExternalTextures){const vt=Math.max(1,T.width>>tt),zt=Math.max(1,T.height>>tt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,Rt,vt,zt,T.depth,0,It,ft,null):e.texImage2D(st,tt,Rt,vt,zt,0,It,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Tt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,st,lt.__webglTexture,0,me(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,st,lt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(k,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,k),T.depthBuffer){const et=T.depthTexture,st=et&&et.isDepthTexture?et.type:null,tt=y(T.stencilBuffer,st),It=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=me(T);Tt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,tt,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,k)}else{const et=T.textures;for(let st=0;st<et.length;st++){const tt=et[st],It=a.convert(tt.format,tt.colorSpace),ft=a.convert(tt.type),Rt=x(tt.internalFormat,It,ft,tt.colorSpace),Pt=me(T);q&&Tt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Rt,T.width,T.height):Tt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(k,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(T.depthTexture);et.__renderTarget=T,(!et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const st=et.__webglTexture,tt=me(T);if(T.depthTexture.format===so)Tt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(T.depthTexture.format===ao)Tt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function qt(k){const T=n.get(k),q=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){const et=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){const st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=et}if(k.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const et=k.texture.mipmaps;et&&et.length>0?mt(T.__webglFramebuffer[0],k):mt(T.__webglFramebuffer,k)}else if(q){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=i.createRenderbuffer(),At(T.__webglDepthbuffer[et],k,!1);else{const st=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}else{const et=k.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),At(T.__webglDepthbuffer,k,!1);else{const st=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(k,T,q){const et=n.get(k);T!==void 0&&dt(et.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&qt(k)}function D(k){const T=k.texture,q=n.get(k),et=n.get(T);k.addEventListener("dispose",E);const st=k.textures,tt=k.isWebGLCubeRenderTarget===!0,It=st.length>1;if(It||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=T.version,r.memory.textures++),tt){q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[ft]=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)q.__webglFramebuffer[ft][Rt]=i.createFramebuffer()}else q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)q.__webglFramebuffer[ft]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(It)for(let ft=0,Rt=st.length;ft<Rt;ft++){const Pt=n.get(st[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&Tt(k)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){const Rt=st[ft];q.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ft]);const Pt=a.convert(Rt.format,Rt.colorSpace),lt=a.convert(Rt.type),vt=x(Rt.internalFormat,Pt,lt,Rt.colorSpace,k.isXRRenderTarget===!0),zt=me(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,vt,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,q.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),At(q.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ut(i.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)dt(q.__webglFramebuffer[ft][Rt],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt);else dt(q.__webglFramebuffer[ft],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ft=0,Rt=st.length;ft<Rt;ft++){const Pt=st[ft],lt=n.get(Pt);let vt=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(vt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),ut(vt,Pt),dt(q.__webglFramebuffer,k,Pt,i.COLOR_ATTACHMENT0+ft,vt,0),m(Pt)&&p(vt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ft=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),ut(ft,T),T.mipmaps&&T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)dt(q.__webglFramebuffer[Rt],k,T,i.COLOR_ATTACHMENT0,ft,Rt);else dt(q.__webglFramebuffer,k,T,i.COLOR_ATTACHMENT0,ft,0);m(T)&&p(ft),e.unbindTexture()}k.depthBuffer&&qt(k)}function oe(k){const T=k.textures;for(let q=0,et=T.length;q<et;q++){const st=T[q];if(m(st)){const tt=_(k),It=n.get(st).__webglTexture;e.bindTexture(tt,It),p(tt),e.unbindTexture()}}}const Nt=[],Ft=[];function bt(k){if(k.samples>0){if(Tt(k)===!1){const T=k.textures,q=k.width,et=k.height;let st=i.COLOR_BUFFER_BIT;const tt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(k),ft=T.length>1;if(ft)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Rt=k.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const lt=n.get(T[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,q,et,0,0,q,et,st,i.NEAREST),c===!0&&(Nt.length=0,Ft.length=0,Nt.push(i.COLOR_ATTACHMENT0+Pt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Nt.push(tt),Ft.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ft)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const lt=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const T=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function me(k){return Math.min(s.maxSamples,k.samples)}function Tt(k){const T=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Yt(k){const T=r.render.frame;h.get(k)!==T&&(h.set(k,T),k.update())}function Be(k,T){const q=k.colorSpace,et=k.format,st=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||q!==la&&q!==Ss&&(ue.getTransfer(q)===xe?(et!==oi||st!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function ke(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=re,this.setupRenderTarget=D,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Tt}function Jy(i,t){function e(n,s=Ss){let a;const r=ue.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Iu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Du)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ap)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===np)return i.BYTE;if(n===ip)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===ku)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===fa)return i.HALF_FLOAT;if(n===rp)return i.ALPHA;if(n===op)return i.RGB;if(n===oi)return i.RGBA;if(n===so)return i.DEPTH_COMPONENT;if(n===ao)return i.DEPTH_STENCIL;if(n===na)return i.RED;if(n===Uu)return i.RED_INTEGER;if(n===lp)return i.RG;if(n===Nu)return i.RG_INTEGER;if(n===Fu)return i.RGBA_INTEGER;if(n===rl||n===ol||n===ll||n===cl)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===rl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===rl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ah||n===Rh||n===Ch||n===Ph)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ah)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ch)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ph)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lh||n===kh||n===Ih)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Lh||n===kh)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ih)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dh||n===Uh||n===Nh||n===Fh||n===Oh||n===zh||n===Bh||n===Hh||n===Gh||n===Vh||n===Wh||n===qh||n===$h||n===Xh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Dh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$h)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xh)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yh||n===Kh||n===jh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Yh)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===Jh||n===Qh||n===tu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Zh)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new xp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hs({vertexShader:Qy,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends hr{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new e_,p={},_=e.getContextAttributes();let x=null,y=null;const b=[],S=[],E=new Gt;let A=null;const w=new $n;w.viewport=new Qt;const M=new $n;M.viewport=new Qt;const R=[w,M],P=new bg;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=b[Y];return Q===void 0&&(Q=new Ic,b[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=b[Y];return Q===void 0&&(Q=new Ic,b[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=b[Y];return Q===void 0&&(Q=new Ic,b[Y]=Q),Q.getHandSpace()};function H(Y){const Q=S.indexOf(Y.inputSource);if(Q===-1)return;const dt=b[Q];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,l||r),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<b.length;Y++){const Q=S[Y];Q!==null&&(S[Y]=null,b[Y].disconnect(Q))}I=null,F=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,At=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?ao:so,At=_.stencil?io:ls);const qt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new On(f.textureWidth,f.textureHeight,{format:oi,type:yi,depthTexture:new Wl(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new On(d.framebufferWidth,d.framebufferHeight,{format:oi,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Y){for(let Q=0;Q<Y.removed.length;Q++){const dt=Y.removed[Q],At=S.indexOf(dt);At>=0&&(S[At]=null,b[At].disconnect(dt))}for(let Q=0;Q<Y.added.length;Q++){const dt=Y.added[Q];let At=S.indexOf(dt);if(At===-1){for(let qt=0;qt<b.length;qt++)if(qt>=S.length){S.push(dt),At=qt;break}else if(S[qt]===null){S[qt]=dt,At=qt;break}if(At===-1)break}const mt=b[At];mt&&mt.connect(dt)}}const U=new B,W=new B;function X(Y,Q,dt){U.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const At=U.distanceTo(W),mt=Q.projectionMatrix.elements,qt=dt.projectionMatrix.elements,re=mt[14]/(mt[10]-1),D=mt[14]/(mt[10]+1),oe=(mt[9]+1)/mt[5],Nt=(mt[9]-1)/mt[5],Ft=(mt[8]-1)/mt[0],bt=(qt[8]+1)/qt[0],me=re*Ft,Tt=re*bt,Yt=At/(-Ft+bt),Be=Yt*-Ft;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Be),Y.translateZ(Yt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ke=re+Yt,k=D+Yt,T=me-Be,q=Tt+(At-Be),et=oe*D/k*ke,st=Nt*D/k*ke;Y.projectionMatrix.makePerspective(T,q,et,st,ke,k),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),P.near=M.near=w.near=Q,P.far=M.far=w.far=dt,(I!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,F=P.far),P.layers.mask=Y.layers.mask|6,w.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const At=Y.parent,mt=P.cameras;J(P,At);for(let qt=0;qt<mt.length;qt++)J(mt[qt],At);mt.length===2?X(P,w,M):P.projectionMatrix.copy(w.projectionMatrix),ut(Y,P,At)};function ut(Y,Q,dt){dt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=eu*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let ht=null;function Lt(Y,Q){if(h=Q.getViewerPose(l||r),g=Q,h!==null){const dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let At=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let D=0;D<dt.length;D++){const oe=dt[D];let Nt=null;if(d!==null)Nt=d.getViewport(oe);else{const bt=u.getViewSubImage(f,oe);Nt=bt.viewport,D===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let Ft=R[D];Ft===void 0&&(Ft=new $n,Ft.layers.enable(D),Ft.viewport=new Qt,R[D]=Ft),Ft.matrix.fromArray(oe.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(oe.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),D===0&&(P.matrix.copy(Ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(Ft)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<dt.length;D++){const oe=dt[D].camera;if(oe){let Nt=p[oe];Nt||(Nt=new xp,p[oe]=Nt);const Ft=u.getCameraImage(oe);Nt.sourceTexture=Ft}}}}for(let dt=0;dt<b.length;dt++){const At=S[dt],mt=b[dt];At!==null&&mt!==void 0&&mt.update(At,Q,l||r)}ht&&ht(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const yt=new yp;yt.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}}const $s=new cs,i_=new be;function s_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,$s.copy(y),$s.x*=-1,$s.y*=-1,$s.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler($s)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function l(_,x){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));const b=x.program;n.updateUBOMapping(_,b);const S=t.render.frame;a[_.id]!==S&&(f(_),a[_.id]=S)}function h(_){const x=u();_.__bindingPointIndex=x;const y=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){const A=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,M=A.length;w<M;w++){const R=A[w];if(d(R,S,w,b)===!0){const P=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let F=0;for(let H=0;H<I.length;H++){const N=I[H],z=v(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,P+F,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,F),F+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,y,b){const S=_.value,E=x+"_"+y;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{const A=b[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(_){const x=_.uniforms;let y=0;const b=16;for(let E=0,A=x.length;E<A;E++){const w=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,R=w.length;M<R;M++){const P=w[M],I=Array.isArray(P.value)?P.value:[P.value];for(let F=0,H=I.length;F<H;F++){const N=I[F],z=v(N),U=y%b,W=U%z.boundary,X=U+W;y+=W,X!==0&&b-X<z.storage&&(y+=b-X),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=z.storage}}}const S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}class r_{constructor(t={}){const{canvas:e=$1(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let b=!1;this._outputColorSpace=Dn;let S=0,E=0,A=null,w=-1,M=null;const R=new Qt,P=new Qt;let I=null;const F=new pe(0);let H=0,N=e.width,z=e.height,U=1,W=null,X=null;const J=new Qt(0,0,N,z),ut=new Qt(0,0,N,z);let ht=!1;const Lt=new vp;let yt=!1,Y=!1;const Q=new be,dt=new B,At=new Qt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function re(){return A===null?U:1}let D=n;function oe(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lu}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),D===null){const G="webgl2";if(D=oe(G,C),D===null)throw oe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Nt,Ft,bt,me,Tt,Yt,Be,ke,k,T,q,et,st,tt,It,ft,Rt,Pt,lt,vt,zt,kt,it,Dt;function O(){Nt=new g2(D),Nt.init(),kt=new Jy(D,Nt),Ft=new c2(D,Nt,t,kt),bt=new jy(D,Nt),Ft.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),me=new y2(D),Tt=new Fy,Yt=new Zy(D,Nt,bt,Tt,Ft,kt,me),Be=new u2(y),ke=new m2(y),k=new Eg(D),it=new o2(D,k),T=new v2(D,k,me,it),q=new M2(D,T,k,me),lt=new _2(D,Ft,Yt),ft=new h2(Tt),et=new Ny(y,Be,ke,Nt,Ft,it,ft),st=new s_(y,Tt),tt=new zy,It=new qy(Nt),Pt=new r2(y,Be,ke,bt,q,d,c),Rt=new Yy(y,q,Ft),Dt=new a_(D,me,Ft,bt),vt=new l2(D,Nt,me),zt=new x2(D,Nt,me),me.programs=et.programs,y.capabilities=Ft,y.extensions=Nt,y.properties=Tt,y.renderLists=tt,y.shadowMap=Rt,y.state=bt,y.info=me}O();const at=new n_(y,D);this.xr=at,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(N,z,!1))},this.getSize=function(C){return C.set(N,z)},this.setSize=function(C,G,K=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,z=G,e.width=Math.floor(C*U),e.height=Math.floor(G*U),K===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(N*U,z*U).floor()},this.setDrawingBufferSize=function(C,G,K){N=C,z=G,U=K,e.width=Math.floor(C*K),e.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,G,K,j){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,G,K,j),bt.viewport(R.copy(J).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,G,K,j){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,G,K,j),bt.scissor(P.copy(ut).multiplyScalar(U).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){bt.setScissorTest(ht=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let j=0;if(C){let V=!1;if(A!==null){const ct=A.texture.format;V=ct===Fu||ct===Nu||ct===Uu}if(V){const ct=A.texture.type,xt=ct===yi||ct===ls||ct===no||ct===io||ct===Iu||ct===Du,Ct=Pt.getClearColor(),wt=Pt.getClearAlpha(),Ht=Ct.r,Vt=Ct.g,Ut=Ct.b;xt?(g[0]=Ht,g[1]=Vt,g[2]=Ut,g[3]=wt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Ht,v[1]=Vt,v[2]=Ut,v[3]=wt,D.clearBufferiv(D.COLOR,0,v))}else j|=D.COLOR_BUFFER_BIT}G&&(j|=D.DEPTH_BUFFER_BIT),K&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Pt.dispose(),tt.dispose(),It.dispose(),Tt.dispose(),Be.dispose(),ke.dispose(),q.dispose(),it.dispose(),Dt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",_i),at.removeEventListener("sessionend",I0),zs.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=me.autoReset,G=Rt.enabled,K=Rt.autoUpdate,j=Rt.needsUpdate,V=Rt.type;O(),me.autoReset=C,Rt.enabled=G,Rt.autoUpdate=K,Rt.needsUpdate=j,Rt.type=V}function rt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function nt(C){const G=C.target;G.removeEventListener("dispose",nt),_t(G)}function _t(C){Xt(C),Tt.remove(C)}function Xt(C){const G=Tt.get(C).programs;G!==void 0&&(G.forEach(function(K){et.releaseProgram(K)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,j,V,ct){G===null&&(G=mt);const xt=V.isMesh&&V.matrixWorld.determinant()<0,Ct=t1(C,G,K,j,V);bt.setMaterial(j,xt);let wt=K.index,Ht=1;if(j.wireframe===!0){if(wt=T.getWireframeAttribute(K),wt===void 0)return;Ht=2}const Vt=K.drawRange,Ut=K.attributes.position;let ee=Vt.start*Ht,ve=(Vt.start+Vt.count)*Ht;ct!==null&&(ee=Math.max(ee,ct.start*Ht),ve=Math.min(ve,(ct.start+ct.count)*Ht)),wt!==null?(ee=Math.max(ee,0),ve=Math.min(ve,wt.count)):Ut!=null&&(ee=Math.max(ee,0),ve=Math.min(ve,Ut.count));const He=ve-ee;if(He<0||He===1/0)return;it.setup(V,j,Ct,K,wt);let Te,Me=vt;if(wt!==null&&(Te=k.get(wt),Me=zt,Me.setIndex(Te)),V.isMesh)j.wireframe===!0?(bt.setLineWidth(j.wireframeLinewidth*re()),Me.setMode(D.LINES)):Me.setMode(D.TRIANGLES);else if(V.isLine){let Ot=j.linewidth;Ot===void 0&&(Ot=1),bt.setLineWidth(Ot*re()),V.isLineSegments?Me.setMode(D.LINES):V.isLineLoop?Me.setMode(D.LINE_LOOP):Me.setMode(D.LINE_STRIP)}else V.isPoints?Me.setMode(D.POINTS):V.isSprite&&Me.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ot=V._multiDrawStarts,Ie=V._multiDrawCounts,he=V._multiDrawCount,Bn=wt?k.get(wt).bytesPerElement:1,ma=Tt.get(j).currentProgram.getUniforms();for(let Hn=0;Hn<he;Hn++)ma.setValue(D,"_gl_DrawID",Hn),Me.render(Ot[Hn]/Bn,Ie[Hn])}else if(V.isInstancedMesh)Me.renderInstances(ee,He,V.count);else if(K.isInstancedBufferGeometry){const Ot=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,Ot);Me.renderInstances(ee,He,Ie)}else Me.render(ee,He)};function Se(C,G,K){C.transparent===!0&&C.side===Ne&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,Eo(C,G,K),C.side=Ni,C.needsUpdate=!0,Eo(C,G,K),C.side=Ne):Eo(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),p=It.get(K),p.init(G),x.push(p),K.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==K&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const j=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ct=V.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const Ct=ct[xt];Se(Ct,K,V),j.add(Ct)}else Se(ct,K,V),j.add(ct)}),p=x.pop(),j},this.compileAsync=function(C,G,K=null){const j=this.compile(C,G,K);return new Promise(V=>{function ct(){if(j.forEach(function(xt){Tt.get(xt).currentProgram.isReady()&&j.delete(xt)}),j.size===0){V(C);return}setTimeout(ct,10)}Nt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let fe=null;function zi(C){fe&&fe(C)}function _i(){zs.stop()}function I0(){zs.start()}const zs=new yp;zs.setAnimationLoop(zi),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(C){fe=C,at.setAnimationLoop(C),C===null?zs.stop():zs.start()},at.addEventListener("sessionstart",_i),at.addEventListener("sessionend",I0),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(G),G=at.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,G,A),p=It.get(C,x.length),p.init(G),x.push(p),Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Lt.setFromProjectionMatrix(Q,Pi,G.reversedDepth),Y=this.localClippingEnabled,yt=ft.init(this.clippingPlanes,Y),m=tt.get(C,_.length),m.init(),_.push(m),at.enabled===!0&&at.isPresenting===!0){const ct=y.xr.getDepthSensingMesh();ct!==null&&lc(ct,G,-1/0,y.sortObjects)}lc(C,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,X),qt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,qt&&Pt.addToRenderList(m,C),this.info.render.frame++,yt===!0&&ft.beginShadows();const K=p.state.shadowsArray;Rt.render(K,C,G),yt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ct=G.cameras;if(V.length>0)for(let xt=0,Ct=ct.length;xt<Ct;xt++){const wt=ct[xt];U0(j,V,C,wt)}qt&&Pt.render(C);for(let xt=0,Ct=ct.length;xt<Ct;xt++){const wt=ct[xt];D0(m,C,wt,wt.viewport)}}else V.length>0&&U0(j,V,C,G),qt&&Pt.render(C),D0(m,C,G);A!==null&&E===0&&(Yt.updateMultisampleRenderTarget(A),Yt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,G),it.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],yt===!0&&ft.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function lc(C,G,K,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Lt.intersectsSprite(C)){j&&At.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);const xt=q.update(C),Ct=C.material;Ct.visible&&m.push(C,xt,Ct,K,At.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Lt.intersectsObject(C))){const xt=q.update(C),Ct=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),At.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),At.copy(xt.boundingSphere.center)),At.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(Ct)){const wt=xt.groups;for(let Ht=0,Vt=wt.length;Ht<Vt;Ht++){const Ut=wt[Ht],ee=Ct[Ut.materialIndex];ee&&ee.visible&&m.push(C,xt,ee,K,At.z,Ut)}}else Ct.visible&&m.push(C,xt,Ct,K,At.z,null)}}const ct=C.children;for(let xt=0,Ct=ct.length;xt<Ct;xt++)lc(ct[xt],G,K,j)}function D0(C,G,K,j){const V=C.opaque,ct=C.transmissive,xt=C.transparent;p.setupLightsView(K),yt===!0&&ft.setGlobalState(y.clippingPlanes,K),j&&bt.viewport(R.copy(j)),V.length>0&&So(V,G,K),ct.length>0&&So(ct,G,K),xt.length>0&&So(xt,G,K),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function U0(C,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new On(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?fa:yi,minFilter:ts,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ct=p.state.transmissionRenderTarget[j.id],xt=j.viewport||R;ct.setSize(xt.z*y.transmissionResolutionScale,xt.w*y.transmissionResolutionScale);const Ct=y.getRenderTarget(),wt=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(ct),y.getClearColor(F),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),qt&&Pt.render(K);const Vt=y.toneMapping;y.toneMapping=ks;const Ut=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),yt===!0&&ft.setGlobalState(y.clippingPlanes,j),So(C,K,j),Yt.updateMultisampleRenderTarget(ct),Yt.updateRenderTargetMipmap(ct),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ve=0,He=G.length;ve<He;ve++){const Te=G[ve],Me=Te.object,Ot=Te.geometry,Ie=Te.material,he=Te.group;if(Ie.side===Ne&&Me.layers.test(j.layers)){const Bn=Ie.side;Ie.side=Fn,Ie.needsUpdate=!0,N0(Me,K,j,Ot,Ie,he),Ie.side=Bn,Ie.needsUpdate=!0,ee=!0}}ee===!0&&(Yt.updateMultisampleRenderTarget(ct),Yt.updateRenderTargetMipmap(ct))}y.setRenderTarget(Ct,wt,Ht),y.setClearColor(F,H),Ut!==void 0&&(j.viewport=Ut),y.toneMapping=Vt}function So(C,G,K){const j=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ct=C.length;V<ct;V++){const xt=C[V],Ct=xt.object,wt=xt.geometry,Ht=xt.group;let Vt=xt.material;Vt.allowOverride===!0&&j!==null&&(Vt=j),Ct.layers.test(K.layers)&&N0(Ct,G,K,wt,Vt,Ht)}}function N0(C,G,K,j,V,ct){C.onBeforeRender(y,G,K,j,V,ct),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,G,K,j,C,ct),V.transparent===!0&&V.side===Ne&&V.forceSinglePass===!1?(V.side=Fn,V.needsUpdate=!0,y.renderBufferDirect(K,G,j,V,C,ct),V.side=Ni,V.needsUpdate=!0,y.renderBufferDirect(K,G,j,V,C,ct),V.side=Ne):y.renderBufferDirect(K,G,j,V,C,ct),C.onAfterRender(y,G,K,j,V,ct)}function Eo(C,G,K){G.isScene!==!0&&(G=mt);const j=Tt.get(C),V=p.state.lights,ct=p.state.shadowsArray,xt=V.state.version,Ct=et.getParameters(C,V.state,ct,G,K),wt=et.getProgramCacheKey(Ct);let Ht=j.programs;j.environment=C.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(C.isMeshStandardMaterial?ke:Be).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",nt),Ht=new Map,j.programs=Ht);let Vt=Ht.get(wt);if(Vt!==void 0){if(j.currentProgram===Vt&&j.lightsStateVersion===xt)return O0(C,Ct),Vt}else Ct.uniforms=et.getUniforms(C),C.onBeforeCompile(Ct,y),Vt=et.acquireProgram(Ct,wt),Ht.set(wt,Vt),j.uniforms=Ct.uniforms;const Ut=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=ft.uniform),O0(C,Ct),j.needsLights=n1(C),j.lightsStateVersion=xt,j.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=Vt,j.uniformsList=null,Vt}function F0(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=hl.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function O0(C,G){const K=Tt.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function t1(C,G,K,j,V){G.isScene!==!0&&(G=mt),Yt.resetTextureUnits();const ct=G.fog,xt=j.isMeshStandardMaterial?G.environment:null,Ct=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:la,wt=(j.isMeshStandardMaterial?ke:Be).get(j.envMap||xt),Ht=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Vt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ut=!!K.morphAttributes.position,ee=!!K.morphAttributes.normal,ve=!!K.morphAttributes.color;let He=ks;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(He=y.toneMapping);const Te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Me=Te!==void 0?Te.length:0,Ot=Tt.get(j),Ie=p.state.lights;if(yt===!0&&(Y===!0||C!==M)){const wn=C===M&&j.id===w;ft.setState(j,C,wn)}let he=!1;j.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ie.state.version||Ot.outputColorSpace!==Ct||V.isBatchedMesh&&Ot.batching===!1||!V.isBatchedMesh&&Ot.batching===!0||V.isBatchedMesh&&Ot.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ot.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ot.instancing===!1||!V.isInstancedMesh&&Ot.instancing===!0||V.isSkinnedMesh&&Ot.skinning===!1||!V.isSkinnedMesh&&Ot.skinning===!0||V.isInstancedMesh&&Ot.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ot.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ot.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ot.instancingMorph===!1&&V.morphTexture!==null||Ot.envMap!==wt||j.fog===!0&&Ot.fog!==ct||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ft.numPlanes||Ot.numIntersection!==ft.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Vt||Ot.morphTargets!==Ut||Ot.morphNormals!==ee||Ot.morphColors!==ve||Ot.toneMapping!==He||Ot.morphTargetsCount!==Me)&&(he=!0):(he=!0,Ot.__version=j.version);let Bn=Ot.currentProgram;he===!0&&(Bn=Eo(j,G,V));let ma=!1,Hn=!1,xr=!1;const De=Bn.getUniforms(),Qn=Ot.uniforms;if(bt.useProgram(Bn.program)&&(ma=!0,Hn=!0,xr=!0),j.id!==w&&(w=j.id,Hn=!0),ma||M!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),De.setValue(D,"projectionMatrix",C.projectionMatrix),De.setValue(D,"viewMatrix",C.matrixWorldInverse);const Ln=De.map.cameraPosition;Ln!==void 0&&Ln.setValue(D,dt.setFromMatrixPosition(C.matrixWorld)),Ft.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&De.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Hn=!0,xr=!0)}if(V.isSkinnedMesh){De.setOptional(D,V,"bindMatrix"),De.setOptional(D,V,"bindMatrixInverse");const wn=V.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),De.setValue(D,"boneTexture",wn.boneTexture,Yt))}V.isBatchedMesh&&(De.setOptional(D,V,"batchingTexture"),De.setValue(D,"batchingTexture",V._matricesTexture,Yt),De.setOptional(D,V,"batchingIdTexture"),De.setValue(D,"batchingIdTexture",V._indirectTexture,Yt),De.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&De.setValue(D,"batchingColorTexture",V._colorsTexture,Yt));const ti=K.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&lt.update(V,K,Bn),(Hn||Ot.receiveShadow!==V.receiveShadow)&&(Ot.receiveShadow=V.receiveShadow,De.setValue(D,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Qn.envMap.value=wt,Qn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Qn.envMapIntensity.value=G.environmentIntensity),Hn&&(De.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&e1(Qn,xr),ct&&j.fog===!0&&st.refreshFogUniforms(Qn,ct),st.refreshMaterialUniforms(Qn,j,U,z,p.state.transmissionRenderTarget[C.id]),hl.upload(D,F0(Ot),Qn,Yt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(hl.upload(D,F0(Ot),Qn,Yt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&De.setValue(D,"center",V.center),De.setValue(D,"modelViewMatrix",V.modelViewMatrix),De.setValue(D,"normalMatrix",V.normalMatrix),De.setValue(D,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const wn=j.uniformsGroups;for(let Ln=0,cc=wn.length;Ln<cc;Ln++){const Bs=wn[Ln];Dt.update(Bs,Bn),Dt.bind(Bs,Bn)}}return Bn}function e1(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function n1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,G,K){const j=Tt.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Tt.get(C.texture).__webglTexture=G,Tt.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){const K=Tt.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};const i1=D.createFramebuffer();this.setRenderTarget=function(C,G=0,K=0){A=C,S=G,E=K;let j=!0,V=null,ct=!1,xt=!1;if(C){const wt=Tt.get(C);if(wt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(wt.__webglFramebuffer===void 0)Yt.setupRenderTarget(C);else if(wt.__hasExternalTextures)Yt.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ut=C.depthTexture;if(wt.__boundDepthTexture!==Ut){if(Ut!==null&&Tt.has(Ut)&&(C.width!==Ut.image.width||C.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(C)}}const Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);const Vt=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?V=Vt[G][K]:V=Vt[G],ct=!0):C.samples>0&&Yt.useMultisampledRTT(C)===!1?V=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?V=Vt[K]:V=Vt,R.copy(C.viewport),P.copy(C.scissor),I=C.scissorTest}else R.copy(J).multiplyScalar(U).floor(),P.copy(ut).multiplyScalar(U).floor(),I=ht;if(K!==0&&(V=i1),bt.bindFramebuffer(D.FRAMEBUFFER,V)&&j&&bt.drawBuffers(C,V),bt.viewport(R),bt.scissor(P),bt.setScissorTest(I),ct){const wt=Tt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,wt.__webglTexture,K)}else if(xt){const wt=G;for(let Ht=0;Ht<C.textures.length;Ht++){const Vt=Tt.get(C.textures[Ht]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ht,Vt.__webglTexture,K,wt)}}else if(C!==null&&K!==0){const wt=Tt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wt.__webglTexture,K)}w=-1},this.readRenderTargetPixels=function(C,G,K,j,V,ct,xt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){bt.bindFramebuffer(D.FRAMEBUFFER,wt);try{const Ht=C.textures[Ct],Vt=Ht.format,Ut=Ht.type;if(!Ft.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&K>=0&&K<=C.height-V&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(G,K,j,V,kt.convert(Vt),kt.convert(Ut),ct))}finally{const Ht=A!==null?Tt.get(A).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,j,V,ct,xt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt)if(G>=0&&G<=C.width-j&&K>=0&&K<=C.height-V){bt.bindFramebuffer(D.FRAMEBUFFER,wt);const Ht=C.textures[Ct],Vt=Ht.format,Ut=Ht.type;if(!Ft.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(G,K,j,V,kt.convert(Vt),kt.convert(Ut),0);const ve=A!==null?Tt.get(A).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,ve);const He=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await X1(D,He,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(ee),D.deleteSync(He),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){const j=Math.pow(2,-K),V=Math.floor(C.image.width*j),ct=Math.floor(C.image.height*j),xt=G!==null?G.x:0,Ct=G!==null?G.y:0;Yt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,xt,Ct,V,ct),bt.unbindTexture()};const s1=D.createFramebuffer(),a1=D.createFramebuffer();this.copyTextureToTexture=function(C,G,K=null,j=null,V=0,ct=null){ct===null&&(V!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=V,V=0):ct=0);let xt,Ct,wt,Ht,Vt,Ut,ee,ve,He;const Te=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(K!==null)xt=K.max.x-K.min.x,Ct=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Ht=K.min.x,Vt=K.min.y,Ut=K.isBox3?K.min.z:0;else{const ti=Math.pow(2,-V);xt=Math.floor(Te.width*ti),Ct=Math.floor(Te.height*ti),C.isDataArrayTexture?wt=Te.depth:C.isData3DTexture?wt=Math.floor(Te.depth*ti):wt=1,Ht=0,Vt=0,Ut=0}j!==null?(ee=j.x,ve=j.y,He=j.z):(ee=0,ve=0,He=0);const Me=kt.convert(G.format),Ot=kt.convert(G.type);let Ie;G.isData3DTexture?(Yt.setTexture3D(G,0),Ie=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Yt.setTexture2DArray(G,0),Ie=D.TEXTURE_2D_ARRAY):(Yt.setTexture2D(G,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const he=D.getParameter(D.UNPACK_ROW_LENGTH),Bn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ma=D.getParameter(D.UNPACK_SKIP_PIXELS),Hn=D.getParameter(D.UNPACK_SKIP_ROWS),xr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Te.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const De=C.isDataArrayTexture||C.isData3DTexture,Qn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){const ti=Tt.get(C),wn=Tt.get(G),Ln=Tt.get(ti.__renderTarget),cc=Tt.get(wn.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Ln.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,cc.__webglFramebuffer);for(let Bs=0;Bs<wt;Bs++)De&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,V,Ut+Bs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(G).__webglTexture,ct,He+Bs)),D.blitFramebuffer(Ht,Vt,xt,Ct,ee,ve,xt,Ct,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Tt.has(C)){const ti=Tt.get(C),wn=Tt.get(G);bt.bindFramebuffer(D.READ_FRAMEBUFFER,s1),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,a1);for(let Ln=0;Ln<wt;Ln++)De?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ti.__webglTexture,V,Ut+Ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ti.__webglTexture,V),Qn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,ct,He+Ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,ct),V!==0?D.blitFramebuffer(Ht,Vt,xt,Ct,ee,ve,xt,Ct,D.COLOR_BUFFER_BIT,D.NEAREST):Qn?D.copyTexSubImage3D(Ie,ct,ee,ve,He+Ln,Ht,Vt,xt,Ct):D.copyTexSubImage2D(Ie,ct,ee,ve,Ht,Vt,xt,Ct);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ie,ct,ee,ve,He,xt,Ct,wt,Me,Ot,Te.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,ct,ee,ve,He,xt,Ct,wt,Me,Te.data):D.texSubImage3D(Ie,ct,ee,ve,He,xt,Ct,wt,Me,Ot,Te):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,ee,ve,xt,Ct,Me,Ot,Te.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,ee,ve,Te.width,Te.height,Me,Te.data):D.texSubImage2D(D.TEXTURE_2D,ct,ee,ve,xt,Ct,Me,Ot,Te);D.pixelStorei(D.UNPACK_ROW_LENGTH,he),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ma),D.pixelStorei(D.UNPACK_SKIP_ROWS,Hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,xr),ct===0&&G.generateMipmaps&&D.generateMipmap(Ie),bt.unbindTexture()},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&Yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Yt.setTextureCube(C,0):C.isData3DTexture?Yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Yt.setTexture2DArray(C,0):Yt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,bt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Ee=6378137,oo=2*Math.PI*Ee,as=Math.PI/180,Je=i=>(i+180)/360,Ye=i=>(1-Math.asinh(Math.tan(i*as))/Math.PI)/2,es=i=>i*360-180,jn=i=>Math.atan(Math.sinh(Math.PI*(1-2*i)))/as,mr=i=>oo*Math.cos(i*as),li=i=>i-Math.round(i);function Ce(i,t){const e=mr(i.lat);return[li(Je(t.lon)-Je(i.lon))*e,t.alt-i.alt,(Ye(t.lat)-Ye(i.lat))*e]}function ce(i,t,e,n){let s=i.lon+t/(Ee*Math.cos(i.lat*as))/as;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,i.lat-n/Ee/as)),alt:i.alt+e}}const bl=(i,t)=>Math.hypot(...Ce(i,t)),$e=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],Ze=(i,t)=>{const e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},er=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t,i[3]/t]};function sa(i,t){const[e,n,s,a]=i,r=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+a*r+n*c-s*o,t[1]+a*o+s*r-e*c,t[2]+a*c+e*o-n*r]}const Oe=i=>sa(i,[0,0,-1]),Pn=i=>sa(i,[1,0,0]),fs=i=>sa(i,[0,1,0]),Un=(i,t=0)=>$e(Ze([0,1,0],-i*as),Ze([1,0,0],t*as)),pa=i=>{const t=Oe(i);return(Math.atan2(t[0],-t[2])/as+360)%360};function $l(i,t,e){const n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3]<0?-1:1;return er([i[0]+(t[0]*n-i[0])*e,i[1]+(t[1]*n-i[1])*e,i[2]+(t[2]*n-i[2])*e,i[3]+(t[3]*n-i[3])*e])}const Yu=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,high:2500,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,high:2500,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.1,rated:0}},{id:"triplane",name:"Fokker triplane",what:"1917, three wings, turns on a coin",wing:3.6,nose:1.9,tail:3.9,belly:1.6,room:0,high:2500,start:44,arcade:{stall:16,slow:22,cruise:50,full:66,boost:100,pitch:1.35,roll:2.8,turn:.75},aero:{mass:586,area:18.7,span:7.2,chord:1,ix:520,iy:640,iz:950,cl0:.25,cla:4.2,stall:.3,soft:.05,cd0:.036,e:.72,mdd:.5,cdw:.05,brake:0,cma:-.45,cmq:-9,most:.34,gMax:6,gMin:-3,clb:-.03,clp:-.4,clr:.1,helix:.26,pMax:2.8,spin:1.3,cnb:.045,cnr:-.09,cnp:-.03,adverse:-.018,slip:.4,prop:.06,cyb:-.4,wire:!1,damper:!1,watts:82e3*.74,still:2100,lag:.3,fade:1.1,rated:0}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,high:7e3,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"warthog",name:"A-10 Warthog",what:"slow, low, and built round a gun",wing:8.8,nose:8.3,tail:8,belly:2.2,room:30,high:4e3,start:140,arcade:{stall:38,slow:50,cruise:115,full:155,boost:215,pitch:1.1,roll:2.2,turn:.6},aero:{mass:14500,area:47,span:17.5,chord:2.7,ix:11e4,iy:13e4,iz:225e3,cl0:.25,cla:4.9,stall:.33,soft:.04,cd0:.038,e:.8,mdd:.58,cdw:.07,brake:.09,cma:-.7,cmq:-14,most:.36,gMax:7.3,gMin:-3,clb:-.07,clp:-.45,clr:.14,helix:.11,pMax:2.2,spin:1,cnb:.11,cnr:-.2,cnp:-.03,adverse:0,slip:.18,prop:0,cyb:-.8,wire:!1,damper:!0,dry:80600,wet:80600,lag:2.2,fade:.95,rated:0}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,high:12200,start:235,arcade:{stall:45,slow:62,cruise:210,full:440,boost:640,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.0235,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:10,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,dash:.6,lag:1.1,fade:.77,rated:0}},{id:"raptor",name:"F-22 Raptor",what:"points where it likes and is there first",wing:6.8,nose:9.9,tail:9.1,belly:2.1,room:90,high:15200,start:245,arcade:{stall:44,slow:60,cruise:230,full:500,boost:740,pitch:1.35,roll:3.8,turn:.66},aero:{mass:25500,area:78,span:13.56,chord:6.4,ix:62e3,iy:26e4,iz:31e4,cl0:.02,cla:3.5,stall:.72,soft:.09,cd0:.0145,e:.82,mdd:.92,cdw:.0155,brake:.07,cma:-.55,cmq:-5,most:.68,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.12,pMax:4,spin:.55,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.9,wire:!0,damper:!0,dry:232e3,wet:312e3,dash:.75,lag:.9,fade:.64,rated:0}},{id:"lightning",name:"F-35 Lightning",what:"one enormous engine and a great deal of software",wing:5.4,nose:8.3,tail:7.5,belly:2,room:70,high:12200,start:235,arcade:{stall:46,slow:64,cruise:200,full:400,boost:560,pitch:1.15,roll:3.3,turn:.58},aero:{mass:18e3,area:42.7,span:10.67,chord:4.6,ix:36e3,iy:17e4,iz:195e3,cl0:.04,cla:3.5,stall:.6,soft:.07,cd0:.021,e:.8,mdd:.9,cdw:.03,brake:.07,cma:-.65,cmq:-6,most:.56,gMax:9,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.12,pMax:3.7,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:125e3,wet:191e3,dash:.5,lag:1.2,fade:.77,rated:0}},{id:"felon",name:"Su-57 Felon",what:"very wide, very flat, dances",wing:7.05,nose:10.6,tail:9.6,belly:2.1,room:90,high:14e3,start:240,arcade:{stall:42,slow:58,cruise:220,full:470,boost:700,pitch:1.4,roll:3.5,turn:.68},aero:{mass:23500,area:78.8,span:14.1,chord:6.6,ix:75e3,iy:27e4,iz:335e3,cl0:.02,cla:3.5,stall:.78,soft:.1,cd0:.0155,e:.8,mdd:.91,cdw:.0165,brake:.07,cma:-.5,cmq:-4.8,most:.74,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.11,pMax:3.8,spin:.5,cnb:.12,cnr:-.32,cnp:-.02,adverse:0,slip:.18,prop:0,cyb:-.9,wire:!0,damper:!0,dry:176e3,wet:284e3,dash:.7,lag:1,fade:.68,rated:0}},{id:"blackbird",name:"SR-71 Blackbird",what:"three times the speed of sound, sixteen miles up",wing:8.5,nose:19,tail:13.7,belly:2.3,room:900,high:24400,start:300,arcade:{stall:70,slow:110,cruise:380,full:720,boost:1150,pitch:.75,roll:1.9,turn:.38},aero:{mass:5e4,area:167,span:16.9,chord:11.5,ix:33e4,iy:22e5,iz:245e4,cl0:.02,cla:2.5,stall:.42,soft:.06,cd0:.0105,e:.85,mdd:.93,cdw:.02,sleek:.95,brake:0,cma:-.32,cmq:-2.6,most:.33,gMax:3.5,gMin:-1,clb:-.05,clp:-.24,clr:.08,helix:.055,pMax:1.5,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:212e3,wet:302e3,dash:.6,ram:.36,swallow:3.2,lag:1.6,fade:.85,rated:0}},{id:"darkstar",name:"Darkstar",what:"Mach 10. It was only ever in a film",wing:6.1,nose:12.3,tail:9,belly:2.2,room:1200,high:34e3,start:320,arcade:{stall:80,slow:130,cruise:520,full:1300,boost:2600,pitch:.8,roll:2.2,turn:.36},aero:{mass:32e3,area:112,span:12.2,chord:12,ix:13e4,iy:85e4,iz:95e4,cl0:.02,cla:2.3,stall:.42,soft:.06,cd0:.0085,e:.8,mdd:.95,cdw:.017,sleek:1,brake:0,cma:-.3,cmq:-2.6,most:.33,gMax:6,gMin:-2,clb:-.05,clp:-.24,clr:.08,helix:.07,pMax:1.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:2e5,wet:33e4,dash:.6,ram:.09,swallow:10,lag:1.4,fade:.6,rated:0}},{id:"concorde",name:"Concorde",what:"lunch over the Atlantic at Mach 2",wing:12.8,nose:33,tail:28.6,belly:4.4,room:600,high:16500,start:200,arcade:{stall:72,slow:95,cruise:220,full:360,boost:650,pitch:.55,roll:1,turn:.33},aero:{mass:12e4,area:358,span:25.6,chord:18,ix:19e5,iy:135e5,iz:15e6,cl0:0,cla:2.3,stall:.42,soft:.06,cd0:.0105,e:.8,mdd:.94,cdw:.0165,sleek:1.5,brake:0,cma:-.3,cmq:-2.4,most:.34,gMax:2.5,gMin:-.5,clb:-.05,clp:-.22,clr:.08,helix:.05,pMax:.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!1,damper:!0,dry:557e3,wet:677e3,ram:.26,swallow:2.05,lag:2,fade:.85,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,high:10700,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}},{id:"paper",name:"Paper plane",what:"one sheet, five folds, somebody very large",wing:4,nose:5.2,tail:4.8,belly:1.2,room:0,high:3e3,start:34,arcade:{stall:12,slow:17,cruise:46,full:64,boost:120,pitch:1.25,roll:3,turn:.72},aero:{mass:200,area:27,span:8,chord:6,ix:170,iy:520,iz:650,cl0:.02,cla:2.5,stall:.5,soft:.09,cd0:.02,e:.75,mdd:.6,cdw:.1,brake:0,cma:-.2,cmq:-2.2,most:.5,gMax:5,gMin:-3,clb:-.05,clp:-.24,clr:.08,helix:.3,pMax:3.4,spin:.9,cnb:.07,cnr:-.14,cnp:-.02,adverse:0,slip:.3,prop:0,cyb:-.5,wire:!1,damper:!1,dry:640,wet:640,lag:.4,fade:.9,rated:0}}],go=Yu[0],Os=i=>Yu.find(t=>t.id===i)??go,Ve=60,Sn=1/Ve,o_=9.81,l_={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},c_=go.arcade,h_=.5,u_=1.25,Df=.93,f_=.6,Uf=15,d_=5,Sp=(i,t,e=c_.cruise)=>{const n=Oe(t);return{at:{...i},q:[...t],v:[n[0]*e,n[1]*e,n[2]*e],w:[0,0,0],down:!1,tick:0}},vo=i=>Math.hypot(...i.v);function p_(i,t,e,n=go){const s=n.arcade,a=n.arcade.pitch,r=n.arcade.roll,o=n.arcade.turn;if(i.tick++,i.down)return[];const c=[];let l=vo(i),h=Oe(i.q);const u=fs(i.q),f=Pn(i.q),d=Math.max(.15,Math.min(1,(l-s.slow/3)/(s.slow*(2/3)))),g=Math.atan2(-f[1],u[1]);let v;const m=Math.abs(t.roll)>((i.spin??0)>.5?f_:Df);m?v=Math.sign(t.roll)*r:Math.abs(g)<2&&Math.abs(h[1])<.94?v=Math.max(-r*.7647,Math.min(r*.7647,(t.roll*u_/Df*(1-(i.spin??0))-g)*(t.roll?3.2:2.6))):v=t.roll*r;const p=[t.pitch*a,v,t.yaw*h_],_=1-Math.exp(-Sn*9);for(let E=0;E<3;E++)i.w[E]+=(p[E]*d-i.w[E])*_;if(i.q=$e(i.q,$e($e(Ze([1,0,0],i.w[0]*Sn),Ze([0,0,1],-i.w[1]*Sn)),Ze([0,1,0],-i.w[2]*Sn))),i.spin=(i.spin??0)+((m?1:0)-(i.spin??0))*(m?.35:1-Math.exp(-Sn*2)),i.q=er($e(Ze([0,1,0],f[1]*o*(1-i.spin)*d*Sn*Math.sqrt(Math.max(0,1-h[1]*h[1]))),i.q)),l<s.stall){h=Oe(i.q);const E=Math.hypot(h[0],h[2]);E>.05&&(i.q=er($e(Ze([h[2]/E,0,-h[0]/E],(s.stall-l)/s.stall*1.4*Sn*E),i.q)))}h=Oe(i.q);const x=t.brake?s.stall*.93:t.boost?s.boost:s.slow+(s.full-s.slow)*t.throttle;l=Math.max(4,l+((x-l)*(t.brake?.9:t.boost?.55:.32)-o_*h[1])*Sn);const y=1-Math.exp(-Sn*5*d);let b=[i.v[0]/l,i.v[1]/l,i.v[2]/l];b=[b[0]+(h[0]-b[0])*y,b[1]+(h[1]-b[1])*y,b[2]+(h[2]-b[2])*y];const S=Math.hypot(...b)||1;return i.v=[b[0]/S*l,b[1]/S*l,b[2]/S*l],Ep(i,ce(i.at,i.v[0]*Sn,i.v[1]*Sn,i.v[2]*Sn),e,n,c,!1)||Tp(i,e,n,c,!1),c}function Ep(i,t,e,n,s,a){const r=e.ground(i.at.lon,i.at.lat),o=e.ground(t.lon,t.lat),c=Oe(i.q);if(i.at=t,!(o>-1/0&&t.alt<o+n.belly))return!1;const l=r>-1/0?(o-r)/Sn:0,h=l-i.v[1],u=Math.hypot(c[0],c[2])||1,f=Pn(i.q),d=fs(i.q);return h>(a?d_:Uf)||a&&(d[1]<.8||l>12)?(i.down=!0,i.at.alt=Math.max(t.alt,o),s.push({type:"crash",into:"ground"}),!0):(i.at.alt=o+n.belly,i.v[1]=Math.max(i.v[1],Math.min(l,Uf)),a?(i.v[0]*=.9996,i.v[2]*=.9996,i.w[1]=-Math.atan2(-f[1],d[1])*4,c[1]<0&&(i.w[0]=Math.max(i.w[0],0),i.q=er($e(Ze([-c[2]/u,0,c[0]/u],Math.min(1.2*Sn,-c[1])),i.q)))):(i.v[0]*=.998,i.v[2]*=.998,c[1]<.02&&(i.q=er($e(Ze([-c[2]/u,0,c[0]/u],1.2*Sn),i.q)))),s.push({type:"skim"}),!1)}function Tp(i,t,e,n,s){const a=t.strike?.(i.at,Pn(i.q),Oe(i.q));if(a){if(a.kind==="landmark"){i.down=!0,n.push({type:"crash",into:"landmark",name:a.name});return}if(n.push({type:"smash",strike:a}),s){i.down=!0,n.push({type:"crash",into:"building"});return}for(let r=0;r<3;r++)i.v[r]*=.93;i.w[1]+=(i.tick&1?1:-1)*e.arcade.roll*(.7/3.4)}}const Qi=9.81,au=4,nn=1/Ve/au;function us(i){const t=Math.max(-500,Math.min(6e4,i)),e=Math.min(t,11e3),n=288.15-.0065*e;let s=n,a=101325*(n/288.15)**5.2559;if(t>11e3&&(a*=Math.exp(-Qi*(Math.min(t,2e4)-11e3)/(287.05*n))),t>2e4){const r=Math.min(t,32e3);s=n+.001*(r-2e4),a*=(s/n)**-34.163,t>32e3&&(a*=Math.exp(-Qi*(t-32e3)/(287.05*s)))}return{rho:a/(287.05*s),sound:Math.sqrt(1.4*287.05*s)}}const Ke=(i,t,e)=>Math.max(t,Math.min(e,i)),Ku=(i,t)=>1/(1+Math.exp((i.stall-Math.abs(t))/i.soft*2.2)),m_=(i,t)=>{const e=Ku(i,t);return(1-e)*(i.cl0+i.cla*t)+e*1.8*Math.sin(t)*Math.cos(t)};function ju(i,t,e=0){const n=Ku(i,t),s=i.cl0+i.cla*t,a=1/(Math.PI*i.e*(i.span*i.span/i.area)),r=Ke((e-i.mdd)/.16,0,1);return i.cd0+(1-n)*a*s*s+n*1.8*Math.sin(t)**2+i.cdw*r*r*(3-2*r)*(e>1.2?(1.2/e)**(i.sleek??1):1)}const ai=.8;function Sl(i,t,e,n,s){const a=Math.min(1,n/us(i.rated).rho)**i.fade;if(i.watts){const f=i.watts/i.still;return t*a*i.watts/(Math.max(0,e)**4+f**4)**.25}const r=e/s,o=i.dry,c=i.wet,l=c>o,u=(1+(i.dash??0)*Ke((r-.6)/.3,0,1)*Ke((t-ai)/(1-ai),0,1))*(l?t<=ai?t/ai*o:o+(t-ai)/(1-ai)*(c-o):t*o);return i.ram?u*a*(1+i.ram*Math.min(r,i.swallow)**2)*(1-Ke((r-i.swallow)/.25,0,.9)):u*a*(l?(1-.25*r+.22*r*r)*(1-Ke((r-1.75)/.3,0,.9)):Math.max(.35,1-.75*r+.25*r*r))}function Ap(i,t,e){const n=i.aero,{rho:s,sound:a}=us(t),r=.5*s*e*e*n.area,o=Ke((n.mass*Qi/r-n.cl0)/n.cla,-.1,n.stall*.85),c=r*ju(n,o,e/a);let l=0,h=1;for(let u=0;u<24;u++){const f=(l+h)/2;Sl(n,f,e,s,a)<c?l=f:h=f}return{aoa:o,throttle:h}}function El(i,t){const e=i.aero,{rho:n,sound:s}=us(t);let a=0;for(let r=20;r<1400;r+=1){const o=.5*n*r*r*e.area,c=(e.mass*Qi/o-e.cl0)/e.cla;c<e.stall*.9&&Sl(e,1,r,n,s)>=o*ju(e,c,r/s)&&(a=r)}return a}const g_=(i,t)=>t<2e3?i.start:Math.max(i.start*.9,Math.min(El(i,t)*.93,i.start*Math.sqrt(us(0).rho/us(t).rho)));function Rp(i,t,e,n=i.start){const s=Oe(e),a=Ap(i,t.alt,n);return{at:{...t},q:$e(e,Ze([1,0,0],a.aoa)),v:[s[0]*n,s[1]*n,s[2]*n],w:[0,0,0],down:!1,tick:0,real:{power:a.throttle,trim:a.aoa,feet:0,s:[0,0,0],g:1,aoa:a.aoa,slip:0,mach:n/us(t.alt).sound,stalled:0}}}const v_=.12,x_=2;function y_(i,t,e,n=go){if(i.tick++,i.down)return[];const s=n.aero,a=i.real??=Rp(n,i.at,i.q).real,r=s.mass*Qi,o=Ke(t.throttle,0,1);a.power+=(o-a.power)*(1-Math.exp(-1/Ve/s.lag));const c=1-Math.exp(-1/Ve/.09);a.s[0]+=(Ke(t.pitch,-1,1)-a.s[0])*c,a.s[1]+=(Ke(t.roll,-1,1)-a.s[1])*c,a.s[2]+=(Ke(t.yaw,-1,1)-a.s[2])*c;const{rho:l,sound:h}=us(i.at.alt),u=s.span/2;let f=0;const d=t.pitch===0,g=Math.abs(t.pitch)<=.02;s.prop&&!a.feet&&(a.feet=Sl(s,a.power,Math.hypot(...i.v),l,h)/(.5*l*Math.max(400,i.v[0]**2+i.v[1]**2+i.v[2]**2)*s.area));for(let p=0;p<au;p++){const _=Oe(i.q),x=Pn(i.q),y=fs(i.q),b=it=>i.v[0]*it[0]+i.v[1]*it[1]+i.v[2]*it[2],S=b(_),E=b(x),A=-b(y),w=Math.max(6,Math.hypot(...i.v)),M=Math.atan2(A,S),R=Math.asin(Ke(E/w,-1,1)),P=.5*l*w*w,I=P*s.area,F=Ku(s,M),[H,N,z]=i.w,U=u/w,W=Ke(Math.abs(N)/(.35*Math.min(s.pMax,s.helix/U)),0,1),X=x[1]*x[1]+y[1]*y[1],J=y[1]/(Math.sqrt(X)||1),ut=Ke((J-.3)/.25,0,1),ht=y[1]+(1-W)*(J>.3?ut*x[1]*x[1]/y[1]:0);a.trim+=(Ke((ht*r/I-s.cl0)/s.cla,-s.stall*.7,s.stall*.85)-a.trim)*(1-Math.exp(-nn/.07));const Lt=Math.max(a.trim+.02,Math.min(s.most,(s.gMax*r/I-s.cl0)/s.cla)),yt=Math.min(a.trim-.02,Math.max(-s.stall*.8,(s.gMin*r/I-s.cl0)/s.cla));let Y=d?a.trim:a.s[0]>0?a.trim+(Lt-a.trim)*a.s[0]:a.trim+(a.trim-yt)*a.s[0];const Q=[i.v[0]/w,i.v[1]/w,i.v[2]/w],dt=d?1:1-Math.min(1,Math.abs(a.s[0])*25);let At=0;if(!a.to||!g){a.go=H;const it=Math.cos(a.trim),Dt=Math.sin(a.trim);a.to=[_[0]*it-y[0]*Dt,_[1]*it-y[1]*Dt,_[2]*it-y[2]*Dt]}else{const it=(a.go??0)*nn,Dt=a.to;a.go=d?(a.go??0)*Math.exp(-nn/v_):0;const O=Dt;if(Math.abs(it)>1e-7){const rt=Dt[0]*_[0]+Dt[1]*_[1]+Dt[2]*_[2],nt=Dt[0]*y[0]+Dt[1]*y[1]+Dt[2]*y[2];a.to=[Dt[0]+(y[0]*rt-_[0]*nt)*it,Dt[1]+(y[1]*rt-_[1]*nt)*it,Dt[2]+(y[2]*rt-_[2]*nt)*it];const _t=Math.hypot(...a.to);a.to=[a.to[0]/_t,a.to[1]/_t,a.to[2]/_t]}const at=a.to,pt=Math.hypot(at[0],at[2]),Mt=Math.hypot(Q[0],Q[2]);if(pt>.03&&Mt>.03){const rt=Math.atan2(at[2]*Q[0]-at[0]*Q[2],at[0]*Q[0]+at[2]*Q[2])*(1-W)*(1-Math.exp(-nn*12)),nt=Math.cos(rt),_t=Math.sin(rt);a.to=[at[0]*nt+at[2]*_t,at[1],at[2]*nt-at[0]*_t]}d&&(At=x_*(H-((a.to[0]-O[0])*y[0]+(a.to[1]-O[1])*y[1]+(a.to[2]-O[2])*y[2])/nn)/Math.sqrt(-s.cma*I*s.chord/s.iy))}const mt=(a.to[0]-Q[0])*y[0]+(a.to[1]-Q[1])*y[1]+(a.to[2]-Q[2])*y[2]-At,qt=Ke(Y+mt*dt,Math.max(yt,-s.stall*.8),Math.min(Lt,s.stall*.9));if(dt>0){if(dt===1&&Math.abs(Y+mt-qt)>.01){const it=1-Math.exp(-nn*.25);a.to=[a.to[0]+(Q[0]-a.to[0])*it,a.to[1]+(Q[1]-a.to[1])*it,a.to[2]+(Q[2]-a.to[2])*it]}Y=qt}d&&(a.s[0]=Ke(Y>a.trim?(Y-a.trim)/(Lt-a.trim):(Y-a.trim)/(a.trim-yt),-1,1));const re=(s.cl0+s.cla*Y)*I/r-1,D=s.cmq*s.chord/(2*w)*re*Qi/w/s.cma,oe=m_(s,M),Nt=ju(s,M,w/h)+(t.brake?s.brake:0)+.6*Math.sin(R)**2,Ft=Sl(s,a.power,S,l,h);a.feet+=(Ft/I-a.feet)*(1-Math.exp(-nn/2.5));const bt=Math.cos(M),me=Math.sin(M),Tt=I*(oe*me-Nt*bt)+Ft,Yt=I*s.cyb*Math.sin(R),Be=I*(oe*bt+Nt*me);f+=Be/r/au;for(let it=0;it<3;it++)i.v[it]+=(Tt*_[it]+Yt*x[it]+Be*y[it])/s.mass*nn;i.v[1]-=Qi*nn;const ke=s.chord/(2*w),k=1-.75*F,T=Math.min(s.helix,s.pMax*U),q=.7*Math.sqrt(-s.cma*I*s.chord*s.iy)*(1-F),et=I*s.chord*s.cma*(Math.sin(M)-Math.sin(Y+(M>s.stall?0:D)))+q*((Be*bt+Tt*me)/s.mass-Qi*(y[1]*bt+_[1]*me))/w,st=-I*s.chord*s.cmq*ke+q,tt=I*s.span*(s.clb*R-s.clp*T*a.s[1]*k+s.clr*U*z),It=-I*s.span*s.clp*U*(1-s.spin*F),ft=Math.hypot(x[1],y[1])||1,Rt=Qi*-x[1]/ft/w*(Math.abs(_[1])<.9?1-W:0)+N*Math.sin(Ke(M,-.3,.3)),Pt=1.5*Math.sqrt(s.cnb*I*s.span*s.iz)*(1-F*Math.min(1,3*Math.max(d?0:Math.abs(a.s[0]),Math.abs(a.s[2])))),lt=.15+.85*F,vt=Math.min(1,(n.start*1.2)**2/(w*w)),zt=I*s.span*(s.cnb*(Math.sin(R)+s.slip*a.s[2]*vt)+(s.cnp*U*N+s.adverse*a.s[1]*k)*lt-s.cnr*U*Rt)+Pt*Rt-I*s.span*s.prop*lt*Ke(Ft/I-a.feet,-.15,.35),kt=-I*s.span*s.cnr*U+Pt;i.w=[(H+(et+(s.iz-s.ix)*N*z)/s.iy*nn)/(1+st/s.iy*nn),(N+(tt+(s.iy-s.iz)*H*z)/s.ix*nn)/(1+It/s.ix*nn),(z+(zt+(s.ix-s.iy)*N*H)/s.iz*nn)/(1+kt/s.iz*nn)];for(let it=0;it<3;it++)i.w[it]=Ke(i.w[it],-9,9);i.q=er($e(i.q,$e($e(Ze([1,0,0],i.w[0]*nn),Ze([0,0,1],-i.w[1]*nn)),Ze([0,1,0],-i.w[2]*nn)))),a.aoa=M,a.slip=R,a.stalled=F,a.mach=w/h}a.g=f;const v=[],m=ce(i.at,i.v[0]/Ve,i.v[1]/Ve,i.v[2]/Ve);return Ep(i,m,e,n,v,!0)||Tp(i,e,n,v,!0),v}const Xs=(i,t,e,n=1300)=>({name:"a pair of 20 mm cannon it never had",rpm:n,spin:0,speed:860,drag:6e-4,spread:4,bite:.42,kick:0,at:[[i,t,e],[-i,t,e]],meet:350}),Nf={hornet:{name:"M61 Vulcan, 20 mm",rpm:6e3,spin:.3,speed:1050,drag:45e-5,spread:4,bite:.32,kick:17e3,at:[[0,.45,-8.3]]},raptor:{name:"M61A2 Vulcan, 20 mm",rpm:6600,spin:.25,speed:1050,drag:45e-5,spread:4,bite:.32,kick:18500,at:[[1.35,.5,-3.2]]},lightning:{name:"GAU-22 Equalizer, 25 mm",rpm:3300,spin:.4,speed:1040,drag:35e-5,spread:4,bite:.55,kick:15e3,at:[[-1.15,.55,-3.4]]},felon:{name:"GSh-30-1, 30 mm",rpm:1650,spin:0,speed:880,drag:32e-5,spread:4.5,bite:.8,kick:2e4,at:[[1.05,.35,-5.4]]},warthog:{name:"GAU-8 Avenger, 30 mm",rpm:3900,spin:.55,speed:1010,drag:18e-5,spread:5,bite:1,kick:45e3,at:[[-.1,-.5,-8.6]]},spitfire:{name:"two Hispano 20 mm cannon",rpm:1300,spin:0,speed:860,drag:6e-4,spread:4,bite:.32,kick:0,at:[[2.35,-.2,-1.6],[-2.35,-.2,-1.6]],meet:230},triplane:{name:"two LMG 08/15 machine guns, 7.92 mm",rpm:900,spin:0,speed:820,drag:.0011,spread:6,bite:.12,kick:0,at:[[.13,.5,-1.4],[-.13,.5,-1.4]]},stunt:Xs(1.6,-.35,-1.6),cessna:Xs(2.2,.75,-.8),jumbo:Xs(6,-3,-14),concorde:Xs(3,-1.4,-12),blackbird:Xs(1.6,-.3,-14),darkstar:Xs(1.1,-.3,-8),paper:Xs(.8,.1,-3)},Zu=i=>Nf[i]??Nf.stunt,Ff=9.81,__=4;class M_{constructor(t){this.gun=t}turning=0;owed=0;turn=0;rng=625341585;suit(t){this.gun=t,this.turning=this.owed=0}draw(){this.rng=this.rng+1831565813|0;let t=Math.imul(this.rng^this.rng>>>15,1|this.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}pull(t,e,n,s,a){const r=this.gun,o=this.turning;if(this.turning=t?r.spin?Math.min(1,o+e/r.spin):1:r.spin?Math.max(0,o-e/(r.spin*2)):0,!t)return this.owed=0,[];!o&&!r.spin&&(this.owed=1);const c=r.rpm/60*(o+this.turning)*.5;this.owed+=c*e;const l=Oe(s),h=Pn(s),u=fs(s),f=[];for(;this.owed>=1;this.owed--){const d=r.at[this.turn++%r.at.length],g=Math.min(e,(this.owed-1)/Math.max(1,c)),v=this.draw()*Math.PI*2,m=r.spread/1794*Math.sqrt(-2*Math.log(1-this.draw()*.9999)),p=Math.cos(v)*m-(r.meet?d[0]/r.meet:0),_=Math.sin(v)*m,x=[0,0,0],y=[0,0,0];for(let b=0;b<3;b++)x[b]=a[b]+r.speed*(l[b]+h[b]*p+u[b]*_),y[b]=h[b]*d[0]+u[b]*d[1]-l[b]*d[2]+(x[b]-a[b])*g;f.push({at:ce(n,...y),v:x,age:g,bite:r.bite})}return f}}function ru(i,t,e,n=1){const s=Math.hypot(...i.v),a=1/(1+e*n*s*t);i.at=ce(i.at,i.v[0]*t,i.v[1]*t-Ff*t*t/2,i.v[2]*t),i.v=[i.v[0]*a,(i.v[1]-Ff*t)*a,i.v[2]*a],i.age+=t}function w_(i,t,e,n,s,a=1){const r=Oe(e),o={at:ce(t,r[0]*12,r[1]*12,r[2]*12),v:[n[0]+r[0]*i.speed,n[1]+r[1]*i.speed,n[2]+r[2]*i.speed],age:0};let c=null;for(;o.age<3;){if(ru(o,1/90,i.drag,a),s(o.at))return{at:o.at,hit:!0};!c&&o.age>1.5&&(c=o.at)}return{at:c,hit:!1}}class b_{constructor(t){this.apart=t}open=[];since=0;add(t){for(const e of this.open)if(this.apart(e.at,t.at)<7){e.n++,e.bite+=t.bite;const n=1/e.n;e.at={lon:e.at.lon+(t.at.lon-e.at.lon)*n,lat:e.at.lat+(t.at.lat-e.at.lat)*n,alt:e.at.alt+(t.at.alt-e.at.alt)*n};return}this.open.push({at:{...t.at},v:[...t.v],bite:t.bite,n:1})}take(t){if((this.since+=t)<.1)return[];this.since=0;const e=[];for(let n=this.open.length-1;n>=0;n--){const s=this.open[n];if(s.bite<.8&&s.n<9){this.open.length>40&&this.open.splice(n,1);continue}this.open.splice(n,1),e.push({at:s.at,v:s.v,r:S_(s.bite)})}return e}clear(){this.open.length=0}}const S_=i=>Math.max(4.5,Math.min(10,4.8*Math.cbrt(i))),Br=1.943844,Oa=3.28084,nr=1852,E_=i=>i*Br,Cp=i=>i*Oa,Pp=i=>Math.round(i).toLocaleString("en"),an=(i,t=1)=>`${Pp(Math.round(Cp(i)/t)*t)} ft`,ul=i=>i<900?an(i,i<60?1:10):i<18e3?`${(i/nr).toFixed(1)} nm`:`${Pp(i/nr)} nm`,T_=15,A_=1.1,R_=.55;class C_{constructor(t){this.all=t}back=0;shown=0;from=0;t=1;still=0;get spent(){return this.back>=this.all-1e-6}tap(){this.from=this.shown,this.back=Math.min(this.all,this.back+T_),this.t=0,this.still=0}step(t,e=!0){this.t=Math.min(1,this.t+t/R_);const n=this.t*this.t*(3-2*this.t);return this.shown=this.from+(this.back-this.from)*n,this.t>=1&&(this.still+=t),this.t>=1&&this.still>=A_&&e}}class P_{constructor(t=120){this.most=t}last=-1/0;far=0;back(t,e){return this.far=t-this.last<Math.max(12,this.far*1.5)?Math.min(this.most,Math.max(e,this.far*2)):e,this.last=t,this.far}}const Rs=255,L_=5e3;function k_(i){const t=[];for(const e of i)t.length&&t.at(-1).from===e.from&&t.pop(),t.at(-1)?.dye!==e.dye&&t.push({...e});return t[0]&&(t[0].from=0),t.length>1||t[0]?.dye===Rs?t:void 0}function I_(i,t,e){let n=e;for(const s of i.ink??[]){if(s.from>t)break;n=s.dye}return n}const Of=2,D_=864e3,Tl=1e7,Lp=20,kp=1e3;class U_{constructor(t=10){this.hz=t}s=[];ink=[];dye=0;get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,e){this.ink.at(-1)?.dye!==this.dye&&this.ink.push({from:this.n,dye:this.dye}),this.s.push(t.lon,t.lat,t.alt,...e)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7,this.ink=this.ink.filter(e=>e.from<this.n)}drop(t){this.s.splice(0,Math.max(0,t)*7),this.ink=Ip(this.ink,t)}inkOf(t){let e=this.dye;for(const n of this.ink){if(n.from>t)break;e=n.dye}return e}clear(){this.s.length=0,this.ink=[]}pose(t){const e=t*7,n=this.s;return{at:{lon:n[e],lat:n[e+1],alt:n[e+2]},q:[n[e+3],n[e+4],n[e+5],n[e+6]]}}flight(){return N_(Array.from({length:this.n},(t,e)=>this.pose(e)),this.hz,this.ink)}}const Ip=(i,t)=>{const e=[];for(const n of i)n.from<=t?(e.length=0,e.push({from:0,dye:n.dye})):e.push({from:n.from-t,dye:n.dye});return e};function N_(i,t,e=[]){const n=i.length,s={hz:t,n,lon:new Float64Array(n),lat:new Float64Array(n),alt:new Float64Array(n),q:new Float64Array(n*4)};return i.forEach((a,r)=>{s.lon[r]=a.at.lon,s.lat[r]=a.at.lat,s.alt[r]=a.at.alt,s.q.set(a.q,r*4)}),e.length&&(s.ink=e.map(a=>({...a}))),s}const Xr=i=>Math.max(0,i.n-1)/i.hz,Zn=(i,t)=>({at:{lon:i.lon[t],lat:i.lat[t],alt:i.alt[t]},q:[i.q[t*4],i.q[t*4+1],i.q[t*4+2],i.q[t*4+3]]});function Hc(i,t,e){t=Math.max(0,Math.min(i.n-1,Math.round(t))),e=Math.max(t,Math.min(i.n-1,Math.round(e)));const n=i.ink&&Ip(i.ink,t).filter(s=>s.from<=e-t);return{...n?{ink:n}:{},hz:i.hz,n:e-t+1,lon:i.lon.slice(t,e+1),lat:i.lat.slice(t,e+1),alt:i.alt.slice(t,e+1),q:i.q.slice(t*4,(e+1)*4)}}const Ju=(i,t)=>i-360*Math.round((i-t)/360);function Rn(i,t){const e=Math.max(0,Math.min(i.n-1,t*i.hz)),n=Math.min(i.n-2,Math.floor(e));if(i.n<2)return Zn(i,0);const s=e-n,a=l=>{const h=l(n),u=l(n+1);return r(n?l(n-1):2*h-u,h,u,n+2<i.n?l(n+2):2*u-h)},r=(l,h,u,f)=>h+.5*s*(u-l+s*(2*l-5*h+4*u-f+s*(3*(h-u)+f-l))),o=i.lon[n],c=a(l=>Ju(i.lon[l],o));return{at:{lon:c>180?c-360:c<-180?c+360:c,lat:a(l=>i.lat[l]),alt:a(l=>i.alt[l])},q:$l(Zn(i,n).q,Zn(i,n+1).q,s)}}function F_(i){let t=0;for(let e=1;e<i.n;e++)t+=bl(Zn(i,e-1).at,Zn(i,e).at);return t}class O_{b=[];int(t){let e=t<0?-t*2-1:t*2;for(;e>=128;)this.b.push(e%128|128),e=Math.floor(e/128);this.b.push(e)}}class z_{constructor(t,e=0){this.b=t,this.at=e}int(){let t=0,e=1;for(let n=0;n<8;n++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*e,s<128)return t%2?-(t+1)/2:t/2;e*=128}throw new Error("flight: a number too long")}}function B_(i){const t=new O_,e=k_(i.ink??[]);if(t.b.push(65,67,83,89,e?2:1),t.int(i.hz),t.int(i.n),e){t.int(e.length);let r=0;for(const o of e)t.int(o.from-r),t.int(o.dye),r=o.from}const n=(r,o)=>{let c=0,l=0;for(let h=0;h<i.n;h++){const u=Math.round(r[h]*o),f=u-c;t.int(h>1?f-l:f),c=u,l=f}},s=Float64Array.from(i.lon);for(let r=1;r<i.n;r++)s[r]=Ju(s[r],s[r-1]);n(s,Tl),n(i.lat,Tl),n(i.alt,Lp);const a=Float64Array.from(i.q);for(let r=1;r<i.n;r++){let o=0;for(let c=0;c<4;c++)o+=a[r*4+c]*a[r*4-4+c];if(o<0)for(let c=0;c<4;c++)a[r*4+c]*=-1}for(let r=0;r<4;r++){let o=0;for(let c=0;c<i.n;c++){const l=Math.round(a[c*4+r]*kp);t.int(l-o),o=l}}return Uint8Array.from(t.b)}function H_(i){if(i[0]!==65||i[1]!==67||i[2]!==83||i[3]!==89)throw new Error("flight: not one");if(i[4]!==1&&i[4]!==Of)throw new Error(`flight: version ${i[4]}, this game reads ${Of}`);const t=new z_(i,5),e=t.int(),n=t.int();if(e<1||e>60||n<2||n>D_||n*7>i.length)throw new Error("flight: rate or count");let s;if(i[4]===2){const h=t.int();if(h<1||h>L_||h>n)throw new Error("flight: its ink");s=[];let u=0;for(let f=0;f<h;f++){const d=t.int(),g=t.int();if(u+=d,(f?d<1:d!==0)||u>=n||g<0||g>255)throw new Error("flight: its ink");s.push({from:u,dye:g})}}const a=h=>{const u=new Float64Array(n);let f=0,d=0;for(let g=0;g<n;g++){const v=g>1?t.int()+d:t.int();f+=v,d=v,u[g]=f/h}return u},r=a(Tl),o=a(Tl),c=a(Lp),l=new Float64Array(n*4);for(let h=0;h<4;h++){let u=0;for(let f=0;f<n;f++)u+=t.int(),l[f*4+h]=u/kp}for(let h=0;h<n;h++){r[h]=Ju(r[h],0);const u=Math.hypot(l[h*4],l[h*4+1],l[h*4+2],l[h*4+3]);if(!(Math.abs(o[h])<=85.1)||!(c[h]>-1e3&&c[h]<1e5)||!(u>.5&&u<2))throw new Error("flight: leaves the world");for(let f=0;f<4;f++)l[h*4+f]/=u}return{hz:e,n,lon:r,lat:o,alt:c,q:l,...s?{ink:s}:{}}}const Sr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ji=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ri=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]};function Al(i,t){i=ri(i);let e=Ji(i,t);Math.hypot(...e)<1e-4&&(e=Ji(i,[1,0,0])),e=ri(e),t=Ji(e,i);const n=[e[0],t[0],-i[0],e[1],t[1],-i[1],e[2],t[2],-i[2]],s=n[0]+n[4]+n[8];if(s>0){const r=Math.sqrt(s+1)*2;return[(n[7]-n[5])/r,(n[2]-n[6])/r,(n[3]-n[1])/r,r/4]}if(n[0]>n[4]&&n[0]>n[8]){const r=Math.sqrt(1+n[0]-n[4]-n[8])*2;return[r/4,(n[1]+n[3])/r,(n[2]+n[6])/r,(n[7]-n[5])/r]}if(n[4]>n[8]){const r=Math.sqrt(1+n[4]-n[0]-n[8])*2;return[(n[1]+n[3])/r,r/4,(n[5]+n[7])/r,(n[2]-n[6])/r]}const a=Math.sqrt(1+n[8]-n[0]-n[4])*2;return[(n[2]+n[6])/a,(n[5]+n[7])/a,a/4,(n[3]-n[1])/a]}const fl=["chase","far","nose","wing","back","ground"],G_={chase:"Behind",far:"Far behind",nose:"Nose",wing:"Wing tip",back:"Looking back",ground:"Watched go by"},V_={yaw:0,pitch:0};class ou{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;was=null;lean=0;calm=1;right=1;size=1;cruise=95;top=250;suit(t,e,n){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=e,this.top=n}reset(){this.fresh=!0}see(t,e,n,s,a=1,r=V_,o){const c=Oe(e),l=fs(e),h=o&&n>8?ri(o):c,u=z=>this.fresh?1:1-Math.exp(-s*z),f=z=>{const U=Math.max(0,Math.min(1,z));return U*U*(3-2*U)},d=.6*f((Math.acos(Math.max(-1,Math.min(1,Sr(c,h))))-.07)/.25),g=ri([0,1,2].map(z=>h[z]+(c[z]-h[z])*d));let v=0,m=0;if(this.was&&s>0&&!this.fresh){const z=$e([-this.was[0],-this.was[1],-this.was[2],this.was[3]],e),U=z[3]<0?-2:2;m=z[0]*U/s,v=-z[2]*U/s}this.was=[...e];const p=u(5.5);this.f=ri([0,1,2].map(z=>this.f[z]+(g[z]-this.f[z])*p));const _=this.f,x=ri(Ji(_,this.u));this.u=Ji(x,_);const y=Math.hypot(_[0],_[2]),b=y>.001?[-_[2]/y,0,_[0]/y]:x,S=Ji(b,_),E=Math.atan2(Sr(l,b),Sr(l,S));this.calm+=(1-f((Math.abs(v)-.5)/.9)-this.calm)*u(Math.abs(v)>.9?12:3),this.lean+=(Math.max(-1.2,Math.min(1.2,E))*.36*(1-f((Math.abs(E)-1.35)/.6))*this.calm-this.lean)*u(3.2);const A=Math.atan2(Sr(this.u,b),Sr(this.u,S)),w=Math.abs(A)>1.4&&Math.abs(m)>.15;this.right+=((w?0:1)-this.right)*u(w?20:1.6);const M=Math.atan2(Math.sin(this.lean-A),Math.cos(this.lean-A))*u(4.5*this.right*f((y-.2)/.4)),R=this.fresh?9:2.6*s;this.fresh&&y<.2?this.u=l:this.u=sa(Ze(_,Math.max(-R,Math.min(R,M))),this.u),this.fast+=(Math.max(0,Math.min(1,(n-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;let P=this.f,I=ri(Ji(Ji(this.f,this.u),this.f));if(r.yaw||r.pitch){const z=$e(Ze(I,-r.yaw),Ze(ri(Ji(P,I)),r.pitch));P=sa(z,P),I=sa(z,I)}const F=(19+5*this.fast)*this.size*a,H=5.2*this.size*a;return{at:ce(t,-P[0]*F+I[0]*H,-P[1]*F+I[1]*H,-P[2]*F+I[2]*H),q:Al([P[0]-I[0]*.1,P[1]-I[1]*.1,P[2]-I[2]*.1],I),fov:62+16*this.fast}}}class W_{chase=new ou;cam_="chase";from=null;t=1;last=null;spot=null;side=1;held=0;swing={yaw:0,pitch:0};want={yaw:0,pitch:0};shape=[4.5,4.3,4.1];get cam(){return this.cam_}set cam(t){t!==this.cam_&&(this.last&&(this.from={off:Ce(this.last.at,this.last.v.at),q:this.last.v.q,fov:this.last.v.fov},this.t=0),this.cam_=t,this.spot=null,this.ahead())}get away(){return Math.abs(this.want.yaw)+Math.abs(this.want.pitch)>.01}look(t,e){this.want.yaw+=t,this.want.pitch=Math.max(-1.3,Math.min(1.3,this.want.pitch+e))}ahead(){this.want.pitch=0,this.want.yaw=0;const t=Math.PI*2;this.swing.yaw-=Math.round(this.swing.yaw/t)*t}reset(){this.chase.reset(),this.spot=null,this.last=null,this.t=1}get inside(){return this.cam_==="nose"?this.t>.7:!!this.from&&this.t<.3&&Math.hypot(...this.from.off)<this.shape[1]*1.5}turned(t){const e=1-Math.exp(-t*14);return this.swing.yaw+=(this.want.yaw-this.swing.yaw)*e,this.swing.pitch+=(this.want.pitch-this.swing.pitch)*e,this.swing}see(t,e,n,s,a){this.turned(s);const r=Math.hypot(...n),o=this.swing,c=this.cam_,[l,h,u]=this.shape,f=(v,m,p)=>{const _=sa(e,[v,m,p]);return ce(t,_[0],_[1],_[2])};let d=this.chase.see(t,e,r,s,c==="far"?2.3:1,c==="back"?{yaw:o.yaw+Math.PI,pitch:o.pitch}:o,n);const g=$e(Ze([0,1,0],-o.yaw),Ze([1,0,0],o.pitch));if(c==="nose")d={at:f(0,h*.12+.3,-h*.75),q:$e(e,g),fov:74};else if(c==="wing"){const v=[l*1.35+3,1.2+l*.2,u+l*1.1],m=ri([-v[0]*.8,-v[1]*.5,-v[2]-h*1.1]);d={at:f(...v),q:$e($e(e,Al(m,[0,1,0])),g),fov:66}}else if(c==="ground"){if(this.held+=s,!this.spot||bl(this.spot,t)>Math.max(500,r*4.2)+h*12||this.held>9){const _=Math.hypot(n[0],n[2])||1,x=Math.max(90,r*2.3),y=(14+h*3)*(this.side=-this.side);this.spot=ce(t,n[0]/_*x+-n[2]/_*y,n[1]*2.3-4,n[2]/_*x+n[0]/_*y),this.held=0}const v=a(this.spot.lon,this.spot.lat);this.spot.alt<v+3&&(this.spot.alt=v+3);const m=Ce(this.spot,t),p=Math.hypot(...m);d={at:this.spot,q:$e(Al(ri(m),[0,1,0]),g),fov:Math.max(14,Math.min(62,Math.atan((26+h*4)/p)*360/Math.PI))}}if(this.from&&this.t<1){this.t=Math.min(1,this.t+s/.55);const v=this.t*this.t*(3-2*this.t),m=Ce(t,d.at),p=this.from.off;d={at:ce(t,p[0]+(m[0]-p[0])*v,p[1]+(m[1]-p[1])*v,p[2]+(m[2]-p[2])*v),q:$l(this.from.q,d.q,v),fov:this.from.fov+(d.fov-this.from.fov)*v}}return this.last={v:d,at:{...t}},d}}class q_{constructor(t,e,n=1){this.f=t,this.floor=e,this.size=n}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,e){const n=Rn(this.f,t),s=Xr(this.f);if(this.left-=e,!this.spot||this.left<=0||bl(this.spot,n.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const c=Rn(this.f,Math.min(s,t+1.7)),l=Oe(c.q),h=Math.hypot(l[0],l[2])||1,u=[26,60,34,110][this.n%4]*this.size,f=[4,22,-5,40][this.n%4]*this.size;this.spot=ce(c.at,-l[2]/h*u*this.side,f,l[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const a=Math.cos(this.spot.lat*Math.PI/180)*111319.49,r=ri([((n.at.lon-this.spot.lon+540)%360-180)*a,n.at.alt-this.spot.alt,-(n.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?r:ri([0,1,2].map(c=>this.aim[c]+(r[c]-this.aim[c])*(1-Math.exp(-e*14))));const o=bl(this.spot,n.at);return{at:this.spot,q:Al(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/o)*360/Math.PI))}}}const Pa=(i,t,e)=>({value:new B(i,t,e)}),Rl=3,Wt={uSun:{value:new B(-.55,.42,.45).normalize()},uSunAt:{value:new B(-.55,.42,.45).normalize()},uSunlight:Pa(2.5,2.15,1.65),uSkyUp:Pa(.42,.54,.74),uSkyDown:Pa(.3,.27,.24),uZenith:Pa(.13,.3,.66),uRim:Pa(.74,.8,.86),uWarm:Pa(1,.86,.7),uHour:{value:new Qt(1,0,0,0)},uEye:{value:0},uTime:{value:0},uAir:{value:new Qt(1,0,90,0)},uGround:{value:new Gt(0,0)},uShadowMap:{value:null},uShadowOf:{value:Array.from({length:Rl},()=>new be)},uShadowIs:{value:new Qt(0,0,0,0)},uShadowWide:{value:new B(1,1,1)},uCloudMap:{value:null},uCloudAt:{value:new Qt(0,0,1/16e3,0)},uCloudIs:{value:new Qt(1300,2300,0,1)},uBounce:{value:null},uBounceAt:{value:new Qt(0,0,.001,0)},uBounceUp:{value:0},uPlan:{value:0},uSkyKept:{value:null},uSkyFar:{value:null},uSkyIs:{value:new B(1,1,0)},uCity:{value:5600},uNight:{value:null},uNightAt:{value:new B(0,0,0)}},rs={blending:Zd,blendSrc:yl,blendDst:to,blendSrcAlpha:Jd,blendDstAlpha:to},Bt=`precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler3D;
`,Jn=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,ln=`
uniform vec3 uSun, uSunAt, uSunlight, uSkyUp, uSkyDown, uZenith, uRim, uWarm; uniform vec4 uHour, uAir; uniform vec2 uGround; uniform float uEye, uTime, uPlan;
uniform sampler2DShadow uShadowMap; uniform mat4 uShadowOf[${Rl}]; uniform vec4 uShadowIs; uniform vec3 uShadowWide;
uniform sampler2D uCloudMap; uniform vec4 uCloudAt, uCloudIs; uniform sampler2D uBounce; uniform vec4 uBounceAt; uniform float uBounceUp;
// what a program knows of the point it is painting, once it has said where it is: stand(). How much of the sun gets there, how much of the
// sky it sees, and what is thrown at it by what lies round it
float sunOn = 1.0, skyOn = 1.0; vec3 thrown = vec3(0.0), here = vec3(0.0);
#define SUNLIGHT (uSunlight * sunOn)
#define LAMP vec3(1.0, 0.63, 0.29)
vec3 skyAt(vec3 d) {
  float up = clamp(d.y, 0.0, 1.0), s = max(dot(d, uSunAt), 0.0), thin = exp(-uEye / 9000.0);
  // beneath the sun the horizon is warm, and at dusk a long way to either side of it
  float side = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(uSunAt.xz + 1e-5)), low = 1.0 - smoothstep(0.02, 0.45, uSunAt.y);
  vec3 zenith = mix(uZenith * vec3(0.24, 0.24, 0.34), uZenith, thin), rim = mix(uRim, uWarm, uHour.x * max(0.55 * pow(s, 3.0), low * pow(side, 2.6) * 0.85));
  vec3 c = mix(rim, zenith, 1.0 - pow(1.0 - up, mix(3.4, 2.7, low)));
  return c + uWarm * vec3(1.0, 0.84, 0.62) * uHour.x * (0.30 * pow(s, 9.0) + 0.5 * pow(s, 90.0)) + uHour.z * vec3(0.55, 0.62, 0.85) * (0.4 + 0.6 * (1.0 - up));
}
// how much of the light from a point is lost on its way, and how much of that to fog lying on the ground: each the mean of the air along the way
float lost(vec3 p, out float fog) {
  float d = length(p), h0 = max(uEye, 0.0) / 2600.0, h1 = max(uEye + p.y, 0.0) / 2600.0, dh = h1 - h0, mean = abs(dh) < 0.01 ? exp(-h0) : (exp(-h0) - exp(-h1)) / dh;
  float t = d * (2.1e-5 * mean * uAir.x + 3.0e-6); fog = 0.0;
  if (uAir.y > 1e-6) { float a = clamp((uEye - uAir.w) / uAir.z, -1.0, 40.0), b = clamp((uEye + p.y - uAir.w) / uAir.z, -1.0, 40.0), e = b - a; fog = d * uAir.y * (abs(e) < 0.02 ? exp(-0.5 * (a + b)) : (exp(-a) - exp(-b)) / e); }
  return 1.0 - exp(-t - fog);
}
vec3 air(vec3 c, vec3 p) {
  if (uPlan > 0.5) return c;
  float fog, t = lost(p, fog); vec3 dir = normalize(p), sky = skyAt(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z)));
  // fog is lit by all of the sky, and by the sun it lies in
  vec3 mist = uSkyUp * 0.86 + uSkyDown * 0.22 + uSunlight * (0.10 + 0.28 * pow(max(dot(dir, uSun), 0.0), 6.0)) + uHour.y * LAMP * 0.05;
  return mix(c, mix(sky, mist, fog / (fog + 1e-4 + length(p) * 2.4e-5 * uAir.x)), t);
}
// chance by whole numbers. A hash of fractions is not the same number twice: a phone's compiler folds h(i) and h(i + 1) differently, two
// squares of noise then disagree about the corner they share, and the clouds came out in tiles (an Android phone, 2026-12-28)
float h21(vec2 p) { ivec2 i = ivec2(floor(p)); uint n = uint(i.x) * 1597334677u ^ uint(i.y) * 3812015801u; n = (n ^ (n >> 15u)) * 2246822519u; n ^= n >> 13u; n *= 3266489917u; return float(n >> 8u) / 16777216.0; }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
// how thick the clouds are over a place (metres from the eye), 0 to 1: heaps where their map is above what is not covered. Read twice, at sizes that share
// no period, or they would stand in rows to the horizon
float heaps(vec2 p) {
  vec2 q = p * uCloudAt.z + uCloudAt.xy;
  float m = 0.66 * textureLod(uCloudMap, q, 0.0).r + 0.34 * textureLod(uCloudMap, vec2(q.x * 2.0 - q.y, q.x + q.y * 2.0), 0.0).r;
  return smoothstep(0.0, 0.30, m - 0.86 + uCloudIs.z * uCloudIs.z * 1.0);
}
/** how much of the sun a cloud lets through to a point */
float cloudShade(vec3 p) {
  float h = p.y + uEye; if (uCloudIs.z < 0.01 || h > uCloudIs.y) return 1.0;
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
  for (int i = 0; i < ${Rl}; i++) {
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
/** Snow where it can lie. */
vec3 snowed(vec3 c, vec3 n, vec2 w) { return uGround.y > 0.01 ? mix(c, vec3(0.80, 0.84, 0.90), smoothstep(0.35, 0.8, n.y + 0.25 * (noise(w * 0.4) - 0.5)) * smoothstep(0.0, 0.7, uGround.y * 1.4 - 0.6 * noise(w * 0.13)) * 0.94) : c; }
/** What is written down for a point: light squeezed under one, so that an edge between bright and dim is still smooth; picture.ts opens it again. While the plan is taken, light as it is and how high. */
vec4 film(vec3 c) { if (uPlan > 0.5) return vec4(min(c, vec3(6.0)), here.y); c = max(c, vec3(0.0)); return vec4(c / (1.0 + max(c.r, max(c.g, c.b))), 1.0); }
`,$_=Bt+Jn+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,X_=Bt+ln+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n; stand(vP, n);
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,zf=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],Cl=(i,t,e)=>i+(t-i)*e;class Y_{pos=[];col=[];c=new pe;tri(t,e,n,s){this.c.set(s),this.pos.push(...t,...e,...n);for(let a=0;a<3;a++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,e,n,s,a){this.tri(t,e,n,a),this.tri(t,n,s,a)}body(t,e,n=20,s=2){const a=(r,o)=>{const c=o/n*Math.PI*2,l=Math.sin(c),h=Math.cos(c),u=2/s;return[(r[5]??0)+Math.sign(l)*Math.abs(l)**u*r[1],r[4]+Math.sign(h)*Math.abs(h)**u*(h>0?r[2]:r[3]),r[0]]};for(let r=0;r+1<t.length;r++)for(let o=0;o<n;o++){const c=Math.cos((o+.5)/n*Math.PI*2),l=typeof e=="number"?e:e(r,c,o<n/2?1:-1);this.quad(a(t[r],o),a(t[r+1],o),a(t[r+1],o+1),a(t[r],o+1),l)}}wing(t,e,n,s=4){const a=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],r=(t.length-1)*s,o=(c,l,h)=>{const u=Math.min(t.length-2,Math.floor(c/s)),f=c/s-u,d=t[u],g=t[u+1],v=_=>Cl(d[_],g[_],f),m=a[l],p=m[1]*v(3)*v(4)*h/2;return[v(0)+e[0]*p,v(1)+e[1]*p,v(2)+m[0]*v(3)+e[2]*p]};for(let c=0;c<r;c++)for(let l=0;l+1<a.length;l++)for(const h of[1,-1])this.quad(o(c,l,h),o(c,l+1,h),o(c+1,l+1,h),o(c+1,l,h),typeof n=="number"?n:n((c+.5)/r,(a[l][0]+a[l+1][0])/2,h));for(let c=0;c+1<a.length;c++)this.quad(o(r,c,1),o(r,c+1,1),o(r,c+1,-1),o(r,c,-1),typeof n=="number"?n:n(1,.5,1))}rod(t,e,n,s,a=n,r=8){const o=new B(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),c=new B(0,1,0).cross(o);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();const l=c.clone().cross(o),h=(u,f,d)=>{const g=f/r*Math.PI*2,v=Math.cos(g)*d,m=Math.sin(g)*d;return[u[0]+c.x*v+l.x*m,u[1]+c.y*v+l.y*m,u[2]+c.z*v+l.z*m]};for(let u=0;u<r;u++)this.quad(h(t,u,n),h(e,u,a),h(e,u+1,a),h(t,u+1,n),s),this.tri(t,h(t,u,n),h(t,u+1,n),s),this.tri(e,h(e,u+1,a),h(e,u,a),s)}wheel(t,e,n,s,a){this.rod([t-a/2,e,n],[t+a/2,e,n],s,1513756,s,14),this.rod([t-a*.53,e,n],[t+a*.53,e,n],s*.5,12172996,s*.5,10)}target(t,e,n,s,a){s.forEach(([o,c],l)=>{const h=f=>{const d=f/24*Math.PI*2,g=Math.cos(d)*o,v=Math.sin(d)*o,m=l+1;return[t[0]+e[0]*g+n[0]*v+a[0]*m,t[1]+e[1]*g+n[1]*v+a[1]*m,t[2]+e[2]*g+n[2]*v+a[2]*m]},u=[t[0]+a[0]*(l+1),t[1]+a[1]*(l+1),t[2]+a[2]*(l+1)];for(let f=0;f<24;f++)this.tri(u,h(f),h(f+1),c)})}mesh(){const t=new ge,e=this.pos,n=Array.from({length:e.length/3},(o,c)=>c);t.setAttribute("position",new ae(e,3)),t.setAttribute("color",new ae(this.col,3)),t.setIndex(n),t.computeVertexNormals();const s=t.getAttribute("normal"),a=new Map;for(let o=0;o<e.length/3;o++){const c=`${e[o*3].toFixed(3)},${e[o*3+1].toFixed(3)},${e[o*3+2].toFixed(3)}`,l=a.get(c);l?l.push(o):a.set(c,[o])}const r=Float32Array.from(s.array);for(const o of a.values())for(const c of o){let l=0,h=0,u=0;for(const d of o)r[c*3]*r[d*3]+r[c*3+1]*r[d*3+1]+r[c*3+2]*r[d*3+2]>.6&&(l+=r[d*3],h+=r[d*3+1],u+=r[d*3+2]);const f=Math.hypot(l,h,u)||1;s.setXYZ(c,l/f,h/f,u/f)}return t}}const Qu=1054752,t0=10133672,Dp=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function Up(i,t){const{body:e,trim:n,belly:s}=t;i.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(a,r)=>a<2?n:r<-.35?s:Math.abs(r)<.28&&a>2?n:e),i.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],Qu);for(const a of[-1,1])i.wing([[.4*a,-.25,-1.7,1.75,.14],[4.5*a,.05,-1.35,.95,.14]],[0,1,0],(r,o,c)=>r>.66||c<0?n:e,6),i.wing([[.1*a,.3,3,1.05,.1],[1.7*a,.34,3.35,.6,.1]],[0,1,0],(r,o,c)=>c<0?n:e),i.rod([.55*a,-.5,-1.2],[1.05*a,-1.25,-1.35],.05,e),i.wheel(1.05*a,-1.3,-1.35,.24,.16);return i.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],n),{props:[[0,0,-4.12,1]]}}function K_(i,t){const{body:e,trim:n}=t,s=1780280;i.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(a,r)=>a===3&&r>.25||(a===4||a===5)&&r>.28&&r<.93?s:Math.abs(r+.12)<.16?n:e,24,2.7);for(const a of[-1,1])i.wing([[0,.98,-.52,1.63,.13],[2.6*a,1.03,-.52,1.63,.13],[5.5*a,1.12,-.3,1.12,.1]],[0,1,0],(r,o)=>r>.86?n:o>.8?14868440:e,5),i.rod([.5*a,-.42,.05],[2.55*a,.94,.05],.055,e),i.rod([.42*a,-.55,.3],[1.22*a,-1.12,.36],.055,e),i.wheel(1.27*a,-1.17,.36,.22,.16),i.body([[-.1,.03,.03,.03,-1.12,1.27*a],[.12,.13,.14,.16,-1.1,1.27*a],[.5,.12,.13,.15,-1.1,1.27*a],[.95,.02,.02,.02,-1.06,1.27*a]],n,10),i.wing([[.05*a,.34,4.05,1.2,.09],[1.72*a,.34,4.35,.8,.09]],[0,1,0],e);return i.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],a=>a>.75?n:e),i.rod([0,-.4,-1.95],[0,-1.1,-2],.045,t0),i.wheel(0,-1.18,-2,.19,.14),i.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],n,12),{props:[[0,0,-2.58,.95]]}}function j_(i){const s=(l,h)=>Math.sin(l*1.15+h*.7)+Math.sin(h*1.5-l*.55+1.3)>.1?5069370:7034424,a=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],r=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],o=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],c=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];i.body(a.map((l,h)=>[l,r[h],o[h],c[h],.02+h*.012]),(l,h,u)=>h<-.45?11122868:l===8?13226692:s(u*2+h,a[l]+.4),22,2.2),i.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),i.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],Qu,16);for(const l of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(f=>{const d=2.55*Math.sqrt(1-f*f);return[5.6*f*l,-.42+.56*f,-.72+(2.55-d)*.33,Math.max(.12,d),.13-.05*f]});i.wing(h,[0,1,0],(f,d,g)=>g<0?11122868:s(f*5.6*l,d*2.4),2),i.target([3.95*l,.075,.27],[1,.1*l,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),i.target([4*l,-.135,.27],[1,.1*l,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),i.target([.345*l,.1,2.75],[0,1,0],[-.09*l,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*l,0,0]),i.body([[.05,.3,.12,.2,-.44,1.55*l],[.9,.3,.1,.22,-.42,1.55*l],[1.4,.26,.05,.05,-.36,1.55*l]],11122868,12,4),i.rod([2.35*l,-.2,-1.35],[2.35*l,-.2,-.4],.05,t0,.06);for(let f=0;f<6;f++)i.rod([.38*l,.2,-2.1+f*.24],[.5*l,.17,-1.98+f*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(f=>{const d=1.25*Math.sqrt(1-f*f);return[1.6*f*l,.28,4.35+(1.25-d)*.35,Math.max(.08,d),.09]});i.wing(u,[0,1,0],(f,d,g)=>g<0?11122868:s(f*2*l,5+d),2)}return i.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(l,h)=>s(1+l*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function Z_(i,t){const{trim:r}=t,o=(c,l)=>l>.45?8226963:l<-.3?11844803:10003115;i.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(c,l)=>c<2?9081755:o(c,l),20,2.3),i.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const c of[-1,1])i.wing([[.55*c,.32,-5.6,7.2,.012],[.95*c,.31,-4.5,6.1,.014],[1.3*c,.3,-2.7,4.3,.022],[1.6*c,.28,-.9,2.6,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,3),i.wing([[1.25*c,.26,-.5,4.1,.05],[5.65*c,.1,1.2,1.9,.04]],[0,1,0],(h,u,f)=>f<0?11844803:u>.82?7371654:h>.97?r:8226963,6),i.body([[-2.1,.4,.42,.5,-.38,.98*c],[-.6,.5,.5,.55,-.34,.98*c],[2.2,.62,.56,.6,-.22,.86*c],[4.8,.6,.56,.56,-.08,.74*c],[6.1,.52,.5,.5,-.02,.64*c]],o,18,3),i.quad([.62*c,.02,-2.115],[1.34*c,.02,-2.115],[1.34*c,-.84,-2.115],[.62*c,-.84,-2.115],1316634),i.body([[6.1,.5,.5,.5,-.02,.64*c],[6.65,.44,.44,.44,0,.62*c],[7.2,.35,.35,.35,.02,.6*c]],h=>h?4867651:3883336,16),i.body([[7.19,.34,.34,.34,.02,.6*c],[6.65,.02,.02,.02,.02,.6*c]],1380623,14),i.wing([[1.15*c,.35,2.55,3,.05],[(1.15+2.75*.36)*c,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*c,0],(h,u)=>h>.82?r:u>.75?7371654:10003115,5),i.wing([[1.05*c,-.02,4.4,2.5,.045],[3.35*c,-.08,6.75,1.12,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,4),i.body([[-.6,.02,.02,.02,.1,5.74*c],[-.35,.065,.065,.065,.1,5.74*c],[2.2,.065,.065,.065,.1,5.74*c],[2.3,.02,.02,.02,.1,5.74*c]],14277855,8),i.wing([[5.7*c,.1,1.8,.5,.05],[5.98*c,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function J_(i){const a=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];i.body(a,(r,o)=>o<-.45?12172996:o<-.2&&o>-.35?2060241:16053230,36),i.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const r of[-1,1]){for(let o=0;o<3;o++){const c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o],l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o+1],h=.62,u=.62;i.quad([c[0]*r,c[1]-.05,c[2]-.14],[l[0]*r-.04*r,l[1]-.05,l[2]-.14],[(l[0]-.1)*r,l[1]+h,l[2]+u-.22],[c[0]*r,c[1]+h,c[2]+u-.22],1845043)}for(let o=-26;o<25;o+=1.02)if(Math.abs(o+11)>.9&&Math.abs(o-9)>.9){const c=o>14?Cl(3.2,2.62,(o-14)/11):3.25,l=.62+(o>14?(o-14)*.03:0);i.quad([(c+0)*r,l,o],[(c+0)*r,l,o+.4],[(c-.05)*r,l+.52,o+.4],[(c-.05)*r,l+.52,o],1845043)}for(let o=-26.5;o<-9.5;o+=1.02)i.quad([2.37*r,2.35,o],[2.37*r,2.35,o+.4],[2.3*r,2.85,o+.4],[2.3*r,2.85,o],1845043);i.wing([[2.2*r,-2.3,-12.6,16.6,.13],[11.8*r,-1.35,-4.4,10.4,.1],[31.6*r,.95,13.2,4,.08]],[0,1,0],(o,c,l)=>l<0?10923187:c>.8?10133929:12172996,6),i.wing([[31.6*r,.95,13.4,3.6,.06],[32.2*r,2.75,16.2,1.3,.06]],[1,-.3*r,0],2060241,2);for(const[o,c,l]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])i.body([[l,1.2,1.2,1.2,c,o*r],[l+.35,1.36,1.36,1.36,c,o*r],[l+2.6,1.38,1.38,1.38,c,o*r],[l+4.4,1.05,1.05,1.05,c,o*r]],h=>h?16053230:t0,22),i.body([[l+.12,1.16,1.16,1.16,c,o*r],[l+.7,.35,.35,.35,c,o*r],[l+.25,.02,.02,.02,c,o*r]],2369581,22),i.body([[l+4.3,.78,.78,.78,c,o*r],[l+5.9,.42,.42,.42,c,o*r],[l+6.8,.06,.06,.06,c,o*r]],7169887,16),i.wing([[o*r,c+1.2,l+1.2,6.4,.06],[o*r,c+2.35,l+4.2,6.2,.06]],[1,0,0],12172996,1);i.wing([[.6*r,1.3,25.4,9.2,.09],[11.1*r,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return i.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],r=>r<.28?16053230:Dp[6-Math.min(6,Math.floor((r-.28)/.72*7))],14),{}}function Q_(i){i.body([[-1.75,.3,.3,.3,0],[-1.68,.44,.44,.44,0],[-1.05,.46,.46,.46,0],[-1,.42,.44,.46,0],[0,.38,.42,.45,0],[1.2,.3,.3,.36,.02],[2.6,.17,.17,.2,.08],[3.75,.03,.08,.08,.12]],s=>s<2?9212054:11736603,18,2.8),i.body([[-.1,.02,.02,.02,.42],[.1,.2,.06,.02,.42],[.6,.2,.06,.02,.4],[.8,.02,.02,.02,.38]],Qu,12),i.body([[.35,.02,.02,.02,.55],[.45,.12,.14,.1,.58],[.6,.02,.02,.02,.56]],7031343,10);for(const s of[-1,1]){for(const[a,r,o]of[[-.55,2.85,-.75],[.32,3.1,-1.05],[1.28,3.6,-1.35]])i.wing([[0,a,o,1,.13],[r*.94*s,a,o,1,.13],[r*s,a,o+.25,.6,.1]],[0,1,0],(c,l,h)=>h<0?10466493:l>.8?9245719:11736603,3);i.rod([2.35*s,-.55,-.3],[2.35*s,1.28,-.95],.045,14272928);for(const a of[-.9,-.4])i.rod([.38*s,.35,a],[.62*s,1.26,a-.25],.03,9212054);i.rod([.3*s,-.42,-.6],[.78*s,-1.25,-.85],.035,9212054),i.rod([.3*s,-.42,-1],[.78*s,-1.25,-.85],.035,9212054),i.wheel(.84*s,-1.25,-.85,.36,.12),i.rod([.13*s,.5,-1],[.13*s,.5,.05],.045,2237994),i.wing([[.04*s,.16,2.35,1.35,.06],[1.05*s,.16,2.85,.85,.06],[1.4*s,.16,3.2,.4,.05]],[0,1,0],(a,r,o)=>o<0?10466493:11736603,3)}return i.wing([[-.8,-1.25,-1.15,.6,.12],[.8,-1.25,-1.15,.6,.12]],[0,1,0],11736603,2),i.wing([[0,.05,3.3,.55,.06],[0,.5,3.12,.85,.06],[0,.92,3.25,.55,.06],[0,1.04,3.42,.2,.05]],[1,0,0],15789280,3),i.rod([0,-.05,3.3],[0,-.42,3.7],.03,9212054),{props:[[0,0,-1.85,1.3]]}}function tM(i){const s=(o,c)=>c>.2?6845306:9410975;i.body([[-7.75,.12,.1,.16,-.12],[-7.45,.36,.34,.42,-.1],[-6.9,.54,.52,.6,-.06],[-6.2,.62,.62,.7,-.02],[-5.2,.66,.72,.76,0],[-3.2,.68,.8,.8,0],[.5,.66,.76,.76,.02],[3.4,.5,.56,.56,.12],[6,.3,.34,.34,.24],[8,.08,.12,.12,.32]],(o,c)=>o>0&&o<3&&c<-.2&&c>-.62?8264218:s(o,c),26,2.4);const a=-.1,r=-.5;for(let o=0;o<7;o++){const c=o/7*6.283;i.rod([a+Math.cos(c)*.13,r+Math.sin(c)*.13,-8.3],[a+Math.cos(c)*.13,r+Math.sin(c)*.13,-7.1],.035,2764595,.035,6)}i.rod([a,r,-8.05],[a,r,-7.9],.2,2764595,.2,14),i.rod([a,r,-7.5],[a,r,-7],.27,2764595,.3,14);for(const o of[-1,1])for(let c=0;c<6;c++){const l=-7.35+c*.2,h=(.4+Math.min(.24,(l+7.4)*.22))*o,u=(.42+Math.min(.24,(l+7.3)*.22))*o;i.tri([h,-.17,l],[u,-.17,l+.17],[(h+u)/2,-.3,l+.085],15921126),i.tri([h*.97,-.52,l],[u*.97,-.52,l+.17],[(h+u)/2*1.01,-.4,l+.085],15921126)}i.body([[-6.35,.03,.03,.03,.55],[-5.7,.36,.42,.2,.56],[-4.9,.42,.66,.2,.58],[-4.1,.38,.58,.2,.62],[-3.1,.1,.14,.1,.78]],1779248,18);for(const o of[-1,1]){i.wing([[.55*o,-.42,-1.6,3.05,.16],[3.1*o,-.42,-1.6,3.05,.16],[8.3*o,.22,-1.25,2,.13]],[0,1,0],(c,l,h)=>h<0?9410975:l>.78?5989740:6845306,5),i.wing([[8.3*o,.22,-1.25,2,.13],[8.8*o,-.12,-.9,1.4,.1]],[0,1,0],6845306,2);for(const c of[1.5,3.6,4.7,5.9])i.rod([c*o,-.75,-1.5],[c*o,-.75,.7],.08,9410975),c<5&&c>3&&i.body([[-2.2,.02,.02,.02,-1,c*o],[-1.7,.17,.17,.17,-1,c*o],[.4,.17,.17,.17,-1,c*o],[.9,.06,.06,.06,-1,c*o]],5134917,10);i.body([[-2.6,.05,.05,.05,-.85,2.65*o],[-2,.32,.3,.38,-.8,2.65*o],[.4,.32,.3,.38,-.76,2.65*o],[1.6,.05,.05,.05,-.55,2.65*o]],9410975,12),i.wheel(2.65*o,-1.05,-1.3,.36,.22),i.body([[1.35,.72,.72,.72,1.35,1.62*o],[1.7,.82,.82,.82,1.35,1.62*o],[3.4,.82,.82,.82,1.38,1.62*o],[4.5,.68,.68,.68,1.44,1.62*o]],s,22),i.body([[1.45,.7,.7,.7,1.35,1.62*o],[2,.24,.24,.24,1.35,1.62*o],[1.6,.02,.02,.02,1.35,1.62*o]],1382427,20),i.body([[4.4,.52,.52,.52,1.44,1.62*o],[5.2,.4,.4,.4,1.47,1.62*o],[5,.05,.05,.05,1.47,1.62*o]],3815994,16),i.wing([[.4*o,.6,2,2.4,.12],[1.2*o,1,2,2.2,.12]],[0,1,0],6845306,2),i.wing([[0,.26,5.75,2.05,.1],[2.9*o,.26,5.9,1.9,.1]],[0,1,0],(c,l,h)=>h<0?9410975:6845306,3),i.wing([[2.95*o,-.55,5.9,1.9,.09],[2.95*o,.4,5.65,2.2,.09],[2.95*o,2,6.25,1.45,.08]],[1,0,0],c=>c>.85?14201402:6845306,3)}return{}}function eM(i){i.body([[-19,.03,.03,.03,0],[-17.8,.2,.22,.12,.02],[-15.5,.48,.52,.32,.05],[-13,.68,.78,.5,.05],[-10,.78,.86,.64,.03],[-4,.82,.8,.7,0],[5,.82,.74,.7,0],[10,.6,.52,.5,0],[13.7,.05,.05,.05,0]],(s,a)=>a>0?1908774:1382172,22);for(const s of[-1,1]){i.wing([[.05*s,-.02,-18.8,25,.004],[.55*s,-.02,-17.2,23.2,.008],[1.15*s,-.02,-14.2,20.2,.012],[1.6*s,-.02,-9.5,15.5,.014],[1.85*s,-.02,-3.5,10,.02]],[0,1,0],(r,o,c)=>c>0?1908774:1382172,3),i.wing([[1.3*s,0,-2.6,13.6,.035],[6.6*s,-.04,6.4,4.8,.035],[8.2*s,-.1,9.3,1.9,.03],[8.5*s,-.12,10.1,1,.03]],[0,1,0],(r,o,c)=>c>0&&o>.72&&o<.76&&r<.5?10692138:c>0?1908774:1382172,4);const a=4.65*s;i.body([[-2.3,.78,.78,.78,0,a],[-1.2,.9,.9,.9,0,a],[2,.98,.98,.98,0,a],[8.5,.98,.98,.98,0,a],[11.2,.88,.88,.88,0,a],[12.3,.74,.74,.74,0,a]],(r,o)=>o>0?1908774:1382172,24),i.rod([a,0,-4.35],[a,0,-1.9],.02,2303532,.56,20),i.body([[-2.25,.77,.77,.77,0,a],[-1.4,.55,.55,.55,0,a]],723982,20),i.body([[12.2,.72,.72,.72,0,a],[11.4,.02,.02,.02,0,a]],4012084,18),i.wing([[a,.8,6,4.6,.06],[a-.72*s,3.4,8.3,2.2,.05]],[.96,.26*s,0],(r,o)=>r>.55&&r<.6&&o<.9?10692138:1908774,5),i.quad([.12*s,.86,-13.6],[.44*s,.7,-13.2],[.42*s,.9,-12.4],[.1*s,1,-12.6],3360858),i.quad([.56*s,.66,-13],[.66*s,.42,-12.9],[.68*s,.6,-11.9],[.56*s,.82,-11.9],3360858)}return i.body([[-14.2,.02,.02,.02,.5],[-13.2,.34,.3,.1,.55],[-12,.4,.4,.1,.55],[-9,.3,.32,.1,.6],[-4,.06,.06,.06,.74]],1908774,16),{burners:[[4.65,0,12.2,.66,11],[-4.65,0,12.2,.66,11]]}}function nM(i){i.body([[-33,.04,.04,.04,-.75],[-31.6,.3,.26,.26,-.68],[-29,.7,.66,.62,-.5],[-26.5,1.02,1.05,.95,-.28],[-23.5,1.28,1.34,1.3,-.1],[-20,1.42,1.5,1.5,0],[10,1.42,1.5,1.5,0],[17,1.25,1.3,1.2,.1],[23,.75,.8,.7,.35],[28.6,.06,.08,.08,.6]],15987695,30);for(const s of[-1,1]){i.quad([.04*s,.62,-26.9],[.62*s,.42,-26.7],[.66*s,.86,-25.3],[.04*s,1.08,-25.4],1845043),i.quad([.66*s,.4,-26.6],[.98*s,.05,-26.1],[1.02*s,.4,-25],[.7*s,.82,-25.2],1845043);for(let r=-19.5;r<14;r+=.95)i.quad([1.425*s,.36,r],[1.425*s,.36,r+.24],[1.4*s,.62,r+.24],[1.4*s,.62,r],1845043);i.wing([[1.1*s,-1,-15.2,29.5,.022],[2.2*s,-1,-10.6,25.2,.024],[3.6*s,-.98,-6.6,21.4,.026],[6.2*s,-.94,-1.2,16,.028],[9.4*s,-.9,5.3,9.4,.03],[11.6*s,-.86,9.8,4.7,.03],[12.6*s,-.84,12.6,1.8,.03],[12.8*s,-.84,13.7,.7,.03]],[0,1,0],(r,o,c)=>c<0?13094097:o>.88?14343388:15987695,3);const a=5.4*s;i.body([[4.6,1.35,.5,.75,-1.65,a],[5.2,1.42,.6,.85,-1.65,a],[14,1.42,.65,.8,-1.6,a],[16.4,1.3,.55,.6,-1.5,a]],13094097,20,7),i.quad([a-1.25,-1.2,4.58],[a+1.25,-1.2,4.58],[a+1.25,-2.3,4.58],[a-1.25,-2.3,4.58],1316634);for(const r of[-.65,.65])i.body([[16.2,.55,.55,.55,-1.5,a+r],[17.3,.46,.46,.46,-1.45,a+r],[16.4,.02,.02,.02,-1.45,a+r]],5722443,14)}return i.wing([[0,1.1,11.5,13.2,.03],[0,3.6,16.6,8.6,.035],[0,7.2,20.9,4.6,.035],[0,8.6,23.2,2.4,.035]],[1,0,0],(s,a)=>a>.72||s<.2?15987695:Dp[6-Math.min(6,Math.floor((s-.2)/.8*7))],7),{burners:[[4.75,-1.45,17.1,.4,4.5],[6.05,-1.45,17.1,.4,4.5],[-4.75,-1.45,17.1,.4,4.5],[-6.05,-1.45,17.1,.4,4.5]]}}function iM(i){for(const o of[-1,1]){for(let c=0;c<60;c++){const l=c/60,h=(c+1)/60,u=Cl(-5.2,4.8,l),f=Cl(-5.2,4.8,h),d=c%5===4?9418461:16513002,g=(v,m,p)=>[(.05+.18*v+(3.95-.18)*v*m)*o,.05*v+.75*v*m,p];for(const[v,m,p]of[[0,.1,d],[.1,.12,14250618],[.12,1,d]])i.quad(g(l,v,u),g(h,v,f),g(h,m,f),g(l,m,u),p);i.quad([(.05+.18*l)*o,.05*l,u],[(.05+.18*h)*o,.05*h,f],[.02*o,-1.25*h,f],[.02*o,-1.25*l,u],c%5===4?9418461:15657174)}i.tri([.12*o,.03,-5.2+1.4],[.3*o,.12,2.6],[2.3*o,.62,2.9],15657174)}return{}}const dl=(i,t,e)=>{const n=(s,a)=>{const r=Math.sin(s*127.1+a*311.7)*43758.5453;return r-Math.floor(r)};return n(Math.floor(i/e),Math.floor(t/e))*.62+n(Math.floor((i+9)/(e*.5)),Math.floor((t+5)/(e*.5)))*.38};function sM(i){const r=c=>(l,h)=>h<-.25?10462892:dl(l*3,c,2.6)>.5?9081496:8160652,o=[-9.9,-9.2,-8,-6.6,-5,-3,0,4,6.5,7.6];i.body([[-9.9,.03,.03,.03,-.1],[-9.2,.29,.22,.2,-.08],[-8,.58,.42,.36,-.04],[-6.6,.82,.56,.5,0],[-5,1,.66,.6,.02],[-3,1.25,.72,.62,.05],[0,1.5,.72,.62,.05],[4,1.45,.58,.55,.05],[6.5,1.25,.4,.42,.03],[7.6,.95,.24,.28,.02]],(c,l,h)=>c===0?6252398:r(o[c])(h,l),20,1.55),i.body([[-7.3,.04,.03,.04,.4],[-6.7,.36,.38,.2,.42],[-5.8,.46,.62,.2,.44],[-4.8,.46,.6,.2,.46],[-3.7,.34,.36,.2,.55],[-2.6,.08,.1,.1,.72]],4864796,18);for(const c of[-1,1]){i.body([[-3.6,.5,.42,.6,-.12,1.5*c],[-2,.62,.5,.66,-.1,1.55*c],[1.5,.66,.5,.62,-.06,1.45*c],[5,.6,.42,.5,0,1.15*c],[6.6,.55,.36,.4,.02,.85*c]],(h,u)=>u<-.4?10462892:h%2?9081496:8160652,18,5),i.quad([1.02*c,.3,-4.1],[2*c,.3,-3.62],[1.95*c,-.7,-3.3],[1.02*c,-.7,-3.62],1119255),i.quad([1.02*c,.3,-4.1],[2*c,.3,-3.62],[2*c,.32,-3],[1.02*c,.32,-3],9081496),i.quad([2*c,.3,-3.62],[1.95*c,-.7,-3.3],[2*c,-.7,-2.6],[2.05*c,.3,-2.6],8160652),i.wing([[.3*c,-.06,-8.9,6.4,.012],[.95*c,.05,-6.6,5.4,.014],[1.25*c,.14,-4.4,4.4,.016]],[0,1,0],(h,u,f)=>f>0?8160652:10462892,2);const l=(h,u,f)=>u<.05?6252398:f<0?10462892:u>.84?8160652:dl(h*5*c+3,u*5,1.7)>.52?9081496:8160652;i.wing([[1.7*c,.2,-2.6,8.3,.04],[6.3*c,.02,1.75,2.45,.035],[6.78*c,0,2.6,1,.03]],[0,1,0],l,7),i.wing([[1.55*c,.42,1.7,4.3,.045],[2.75*c,2.75,3.25,2.35,.04],[2.95*c,3.1,3.85,1.35,.035]],[.89,-.46*c,0],(h,u)=>u<.05||h>.95?6252398:u>.72?8160652:dl(h*3,u*4+2,1.4)>.5?9081496:8160652,5),i.wing([[1.3*c,.06,4.7,3.7,.035],[3.5*c,.02,6.35,2.75,.03],[4.42*c,0,7.45,.8,.03]],[0,1,0],l,4),i.body([[6.4,.54,.36,.4,.02,.68*c],[7.4,.5,.33,.33,.02,.62*c],[8.2,.44,.14,.14,.02,.6*c]],h=>h?5525579:7170662,16,9),i.quad([.2*c,.14,8.19],[1*c,.14,8.19],[1*c,-.1,8.19],[.2*c,-.1,8.19],1380623)}return{burners:[[.6,.02,8.1,.26,5.5],[-.6,.02,8.1,.26,5.5]]}}function aM(i){const a=(r,o)=>r===1||r===4?9410460:o<-.3?8094601:7305085;i.body([[-8.3,.03,.03,.03,-.16],[-7.6,.3,.25,.24,-.13],[-7.4,.38,.32,.29,-.12],[-6.5,.6,.48,.44,-.06],[-5.2,.8,.62,.62,0],[-4.95,.84,.64,.64,0],[-3.4,1,.84,.78,.02],[-1,1.25,.98,.9,.02],[2.4,1.25,.86,.9,0],[4.8,.95,.66,.72,0],[5.9,.64,.6,.6,0]],a,20,1.75),i.body([[-6.5,.04,.03,.04,.38],[-5.9,.36,.38,.2,.42],[-5,.46,.6,.2,.46],[-4.1,.46,.58,.2,.5],[-3.2,.34,.36,.2,.62]],3813922,18);for(const r of[-1,1]){i.body([[-3.5,.42,.5,.5,-.1,1.2*r],[-1.8,.56,.56,.62,-.1,1.25*r],[1.5,.6,.52,.66,-.12,1.2*r],[4.4,.42,.36,.45,-.05,1.05*r]],(c,l)=>l<-.3?8094601:7305085,18,4),i.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[.84*r,-.58,-3.6],1119255),i.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.68*r,.4,-2.6],[.9*r,.44,-2.6],7305085),i.quad([1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[1.72*r,-.6,-2.4],[1.75*r,.32,-2.4],7305085),r<0&&i.body([[-3.2,.03,.03,.03,.5,-1.15],[-2.5,.16,.17,.1,.5,-1.15],[-1.2,.18,.16,.1,.48,-1.15],[.4,.03,.03,.03,.45,-1.15]],7305085,12);const o=(c,l,h)=>l<.05?6054761:l>.8&&l<.86?9410460:h<0?8094601:7305085;i.wing([[1.2*r,.24,-2.1,6.3,.045],[5.25*r,.08,1,1.8,.04],[5.33*r,.08,1.2,1.5,.03]],[0,1,0],o,6),i.wing([[1.25*r,.42,2.2,3,.05],[2.25*r,2.45,3.7,1.55,.045]],[.9,-.43*r,0],(c,l)=>l<.05||c>.94?6054761:l>.7&&l<.78?9410460:7305085,4),i.wing([[1*r,.02,4.2,2.8,.04],[3.35*r,0,6,1.45,.035]],[0,1,0],o,4),i.body([[2.5,.3,.2,.3,0,1*r],[5.4,.24,.14,.2,0,.95*r],[6.9,.05,.04,.05,0,.92*r]],7305085,12,3)}return i.body([[5.85,.62,.6,.6,0],[6.5,.56,.56,.56,0],[7.2,.46,.46,.46,0]],r=>r?5722700:6973024,20),i.body([[7.19,.45,.45,.45,0],[6.3,.02,.02,.02,0]],1380623,18),{burners:[[0,0,7,.42,6.5]]}}function rM(i){const a=(o,c)=>{const l=dl(o,c,1.5);return l>.62?5003362:l>.4?7635596:11122365},r=[-10.6,-9.8,-8.4,-6.6,-4.4,-1,3,6.5,9.6];i.body([[-10.6,.03,.03,.03,-.16],[-9.8,.3,.24,.24,-.12],[-8.4,.62,.48,.44,-.05],[-6.6,.84,.66,.58,.02],[-4.4,1,.82,.55,.08],[-1,1.15,.72,.4,.1],[3,1,.5,.32,.1],[6.5,.6,.32,.28,.08],[9.6,.12,.1,.1,.05]],(o,c,l)=>o===0?14146782:c<-.35?12174795:c>.4?5003362:a(l*2,r[o]),20,1.9),i.body([[-7.9,.04,.03,.04,.42],[-7.3,.34,.36,.2,.46],[-6.4,.44,.58,.2,.5],[-5.4,.42,.54,.2,.58],[-4.3,.26,.3,.2,.7]],3878684,18),i.wheel(.18,.72,-8.05,.07,.12);for(const o of[-1,1]){const c=(h,u,f)=>f<0?12174795:u<.04?14146782:a(h*5*o+20,u*8),l=(h,u,f)=>u<.05||h>.97?14146782:f<0?12174795:a(h*5*o+7,u*6+3);i.wing([[.7*o,.12,-6.9,13.2,.02],[1.45*o,.12,-5.3,12.4,.026],[2.4*o,.1,-3.1,10.6,.034],[2.9*o,.09,-2.3,9.2,.04]],[0,1,0],c,3),i.wing([[2.8*o,.09,-2.4,8.7,.042],[6.55*o,0,2.75,2.8,.036],[7.05*o,0,3.8,1.2,.03]],[0,1,0],l,6),i.body([[-3.4,.5,.42,.62,-.42,1.75*o],[-1.5,.62,.52,.7,-.4,1.75*o],[3,.66,.56,.68,-.3,1.72*o],[6,.62,.56,.6,-.14,1.7*o],[7.5,.56,.54,.54,-.06,1.68*o]],(h,u)=>u<0?12174795:7635596,18,3.4),i.quad([1.28*o,.02,-4.1],[2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[1.28*o,-1.02,-3.55],1119255),i.quad([2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[2.3*o,-1.05,-2.5],[2.33*o,.02,-2.5],11122365),i.quad([1.28*o,.02,-4.1],[1.28*o,-1.02,-3.55],[1.2*o,-1.05,-2.5],[1.2*o,.02,-2.5],11122365),i.body([[7.45,.55,.53,.53,-.06,1.68*o],[8.1,.5,.5,.5,-.04,1.67*o],[8.8,.4,.4,.4,-.02,1.66*o]],h=>h?6116942:8222059,18),i.body([[8.79,.39,.39,.39,-.02,1.66*o],[8,.02,.02,.02,-.02,1.66*o]],1380623,16),i.wing([[2.5*o,.25,4.3,2.9,.05],[3.45*o,2.3,6,1.45,.045]],[.9,-.42*o,0],(h,u)=>u<.06||h>.95?14146782:a(h*3+30,u*4),4),i.wing([[2.4*o,.05,5.7,3.4,.035],[5*o,0,8.1,1.35,.03]],[0,1,0],l,4)}return{burners:[[1.66,-.02,8.6,.38,6],[-1.66,-.02,8.6,.38,6]]}}function oM(i){i.body([[-12.3,.02,.02,.02,-.12],[-10.6,.42,.2,.17,-.1],[-8.6,.88,.42,.32,-.05],[-6.9,1.28,.72,.42,0],[-5.4,1.62,.98,.5,.02],[-3.4,2.1,1.05,.55,.05],[-1,2.75,.98,.55,.05],[1.5,3.1,.82,.5,.05],[4.5,3.05,.62,.42,.05],[7,2.3,.42,.32,.05],[9,.25,.08,.08,.05]],(s,a)=>a>0?2303791:1316379,28,1.12),i.quad([-.06,1.015,-5],[.06,1.015,-5],[.05,1.09,-2.4],[-.05,1.09,-2.4],1316379);for(const s of[-1,1]){i.quad([.4*s,.5,-7.35],[.72*s,.33,-7.15],[.76*s,.4,-6.45],[.42*s,.66,-6.5],4150630),i.wing([[2.3*s,.09,-.4,8,.026],[6*s,.05,2.5,3.7,.026],[6.1*s,.05,2.9,3,.022]],[0,1,0],(r,o,c)=>c>0?2303791:1316379,5);{const o=[[3.5*s,.215,1.9],[5.5*s,.16,3.4],[5.45*s,.145,5.3],[3.5*s,.16999999999999998,6.3]],c=.035;o.forEach((l,h)=>{const u=o[(h+1)%4],f=u[0]-l[0],d=u[2]-l[2],g=Math.hypot(f,d),v=-d/g*c,m=f/g*c;i.quad([l[0]-v,l[1],l[2]-m],[u[0]-v,u[1],u[2]-m],[u[0]+v,u[1],u[2]+m],[l[0]+v,l[1],l[2]+m],5857645)})}const a=2.15*s;i.body([[-.9,.98,.4,.86,-.32,a],[2,.98,.42,.88,-.3,a],[6,.86,.4,.66,-.2,a],[8.2,.62,.34,.4,-.02,a]],(r,o)=>o>.3?2303791:1316379,20,7),i.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a-.8*s,-1.18,-.92],395018),i.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+1*s,.1,-.8],[a-.98*s,.1,-.8],2303791),i.quad([a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a+.98*s,-1.18,-.5],[a+1.02*s,.05,-.5],1316379),i.quad([a-.98*s,.05,-2],[a-.8*s,-1.18,-.92],[a-.98*s,-1.18,-.5],[a-.98*s,.05,-.5],1316379),i.body([[-.2,.05,.05,.05,.62,a],[1,.6,.42,.4,.62,a],[2.6,.82,.66,.5,.58,a],[5,.84,.66,.5,.5,a],[7.4,.68,.48,.4,.36,a],[8.6,.5,.36,.34,.26,a]],(r,o)=>o>-.2?2303791:1316379,22),i.wing([[a+.05*s,1,3.5,4.2,.05],[a-.12*s,2.95,5.9,1.75,.045]],[.995,.09*s,0],(r,o)=>o>.74?1316379:2303791,4),i.body([[8.55,.52,.36,.42,.18,a],[8,.02,.02,.02,.18,a]],3814189,18,3)}return{burners:[[2.15,.14,8.4,.42,13],[-2.15,.14,8.4,.42,13]]}}const lM={stunt:Up,cessna:K_,spitfire:i=>j_(i),hornet:Z_,jumbo:i=>J_(i),triplane:i=>Q_(i),warthog:i=>tM(i),blackbird:i=>eM(i),concorde:i=>nM(i),raptor:i=>sM(i),lightning:i=>aM(i),felon:i=>rM(i),darkstar:i=>oM(i),paper:i=>iM(i)},Bf=new Map;function Hf(i,t){const e=`${i} ${t}`;let n=Bf.get(e);if(!n){const s=new Y_,a=(lM[i]??Up)(s,zf[t]??zf[0]);Bf.set(e,n={props:[],burners:[],...a,g:s.mesh()})}return n}class Ya extends fn{constructor(t,e=0,n=0){super(),this.paint=e,this.mesh=new jt(Hf("stunt",e).g,new We({glslVersion:ze,vertexShader:$_,fragmentShader:X_,side:Ne,transparent:n>0,...n>0?rs:{},depthWrite:n===0,uniforms:{...Wt,uGhost:{value:n}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:2,this.blur=new $r({color:5857900,transparent:!0,opacity:n?.06:.16,...rs,depthWrite:!1,side:Ne});for(const s of[15738904,1634400,15790320,16053492,16053492]){const a=new jt(Ya.bulb,new $r({color:s}));a.frustumCulled=!1,this.lamps.add(a)}this.lamps.visible=!1,n&&this.lamps.scale.setScalar(0),this.add(this.mesh,this.spin,this.fire,this.lamps),this.become(t)}craft="";mesh;spin=new fn;fire=new fn;burn=0;static disc=new Hu(1,40);static flame=new Vu(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);static bulb=new qu(1,10,8);lamps=new fn;lampR=.05;blur;hot=[16742954,16763024,10470655].map((t,e)=>new $r({color:t,transparent:!0,opacity:[.3,.5,.75][e],...rs,blendDst:Qd,depthWrite:!1,side:Ne}));become(t){if(t=Os(t).id,t===this.craft)return;this.craft=t;const e=Hf(t,this.paint);this.mesh.geometry=e.g,this.spin.clear(),this.fire.clear();{const n=e.g.getAttribute("position"),s=[0,0,0],a=[0,0,0],r=[0,0,0],o=(c,l)=>{c[0]=n.getX(l),c[1]=n.getY(l),c[2]=n.getZ(l)};for(let c=0;c<n.count;c++)n.getX(c)<s[0]&&o(s,c),n.getX(c)>a[0]&&o(a,c),n.getZ(c)>r[2]&&o(r,c);[s,a,r,s,a].forEach((c,l)=>this.lamps.children[l]?.position.set(c[0],c[1],c[2])),this.lampR=Math.max(.06,(a[0]-s[0])*.0065)}for(const[n,s,a,r]of e.props){const o=new jt(Ya.disc,this.blur);o.position.set(n,s,a),o.scale.setScalar(r),o.renderOrder=7,o.frustumCulled=!1,this.spin.add(o)}for(const[n,s,a,r,o]of e.burners)[1,.72,.45].forEach((c,l)=>{const h=new jt(Ya.flame,this.hot[l]);h.position.set(n,s,a),h.scale.set(r*c,r*c,o*c),h.userData.l=o*c,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}lights(t,e){if(this.lamps.visible=t>.02,!this.lamps.visible)return;const n=e%1.3,s=n<.05||n>.16&&n<.21;this.lamps.children.forEach((a,r)=>{a.scale.setScalar(this.lampR*t*(r>2?s?1.7:0:1)+1e-5)})}engine(t,e,n){this.burn+=(t-this.burn)*(1-Math.exp(-e*5)),this.fire.visible=this.burn>.02,this.fire.visible&&this.fire.children.forEach((s,a)=>{s.scale.z=s.userData.l*this.burn*(1+.08*Math.sin(n*61+a*2))})}}const cM=Bt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",gr=`
uniform sampler2D uDepth; uniform mat4 uUnview; uniform vec4 uLens;
vec3 rayOf(vec2 uv) { return mat3(uUnview) * vec3((uv * 2.0 - 1.0) * uLens.xy, -1.0); }
float depthOf(vec2 uv) { float z = texelFetch(uDepth, ivec2(uv * vec2(textureSize(uDepth, 0))), 0).r; return z >= 0.9999999 ? 1e6 : uLens.z * uLens.w / (uLens.w - z * (uLens.w - uLens.z)); }
`,Np=`
float before(vec2 at, float d) { if (d > 9e5) return 1.0; vec2 m = exp2(at * 16.0) - 1.0; float w = max(m.y, m.x * 0.12 + 15.0); return smoothstep(m.x - 1.7 * w, m.x + 1.5 * w, d); }
`,Xl=Np+`
uniform sampler2D uSkyKept, uSkyFar; uniform vec3 uSkyIs;
vec3 veil(vec3 c, vec3 p) { if (uSkyIs.z < 0.5) return c; vec2 uv = gl_FragCoord.xy * uSkyIs.xy; vec4 h = texture(uSkyKept, uv); float t = pow(max(h.a, 1e-4), before(texture(uSkyFar, uv).rg, length(p))); return c * t + h.rgb * (1.0 - t) / max(1.0 - h.a, 1e-3); }
`,hM=Bt+ln+gr+`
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
  vec3 d = normalize(rayOf(vUv + uTurn.xy)); ivec2 c = ivec2(gl_FragCoord.xy) & 3; o = vec4(0.0, 0.0, 0.0, 1.0); oAt = vec4(0.93, 0.6, 0.0, 1.0);
  int b = ((c.x ^ c.y) & 1) * 8 + (c.y & 1) * 4 + (((c.x ^ c.y) >> 1) & 1) * 2 + ((c.y >> 1) & 1); float off = fract((float(b) + 0.5) / 16.0 + uTurn.z), mu = dot(d, uSun);
  if (uCloudIs.z <= 0.01) return;
  float lo = uCloudIs.x - uEye, hi = uCloudIs.y - uEye, y = abs(d.y) < 1e-4 ? 1e-4 : d.y, a = lo / y, e = hi / y, t0 = max(min(a, e), 0.0), t1 = min(max(a, e), 42000.0); if (t1 <= t0) return;
  // the steps are short near the eye and long far off
  float L = t1 - t0, bend_ = mix(1.0, 2.1, smoothstep(2500.0, 16000.0, L)), mean = 0.0, square = 0.0, sum = 0.0, thick = uCloudIs.w * 0.014; float phase = 0.70 * hg(mu, 0.62) + 0.30 * hg(mu, -0.22) + 0.012;
  float last = t0; vec3 col = vec3(0.0); float T = 1.0;
  for (int i = 0; i < 48; i++) {
    if (i >= uSteps || T < 0.02) break;
    float next = t0 + L * pow((float(i) + 1.0) / float(uSteps), bend_), dt = next - last, from = last; last = next; vec3 p = d * (from + dt * off); p.y += dot(p.xz, p.xz) / 12756274.0;
    // nothing about here: on. Something: this step again in four, finer, for its edges
    float h, m = max(body(p, h), body(d * (from + dt * 0.5) + vec3(0.0, dot(p.xz, p.xz) / 12756274.0, 0.0), h)); if (m <= 0.0) continue;
    // how deep toward the sun it lies: three looks, each further
    float up, s = 0.0; vec3 q = p; q += uSun * 90.0; s += body(q, up) * 160.0; q += uSun * 230.0; s += body(q, up) * 330.0; q += uSun * 620.0; s += body(q, up) * 700.0;
    for (int k = 0; k < 4; k++) {
      float t = from + dt * (float(k) + off) * 0.25; p = d * t; p.y += dot(p.xz, p.xz) / 12756274.0; m = body(p, h); if (m <= 0.0) continue; m = eaten(p, m, h); if (m <= 0.01) continue;
      float in_ = eaten(p + uSun * 70.0, body(p + uSun * 70.0, up), up), tau = (s * 0.8 + in_ * 260.0) * thick * 0.62, sun = max(exp(-tau), 0.30 * exp(-tau * 0.20)), g = exp(-m * thick * dt * 0.25), dark = 1.0 - 0.5 * exp(-m * 2.2);
      vec3 l = uSunlight * sun * phase * 9.5 * dark + uSkyUp * (0.34 + 0.66 * h) * (1.0 - 0.35 * m) + uSkyDown * 0.42 * (1.0 - h) + uHour.z * vec3(1.6, 1.8, 2.3) * (0.35 + 0.65 * h) + LAMP * 0.030 * uHour.y * (1.0 - h);
      float w = T * (1.0 - g); col += w * l; mean += w * t; square += w * t * t; sum += w; T *= g;
    }
  }
  if (sum < 0.0005) return; mean /= sum; float deep = sqrt(max(square / sum - mean * mean, 0.0));
  float fog, w = lost(d * mean, fog); w = max(w, smoothstep(24000.0, 41000.0, mean)); o = vec4(mix(col, skyAt(normalize(vec3(d.x, max(d.y, 0.015), d.z))) * sum, w), T); oAt = vec4(log2(1.0 + mean) / 16.0, log2(1.0 + deep) / 16.0, 0.0, 1.0);
}`,uM=Bt+gr+`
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
  vec3 p = normalize(rayOf(vUv)) * (exp2(at.r * 16.0) - 1.0) + uGone, q = (uBack * vec4(p, 0.0)).xyz; vec2 uv = q.xy / max(-q.z, 1e-3) / uWas.xy * 0.5 + 0.5; float share = min(1.0, uShare * mix(0.35 + 0.95 * best, 1.0, uSoft));
  if (q.z > -0.01 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) share = 1.0;
  if (share < 1.0) { vec4 h = clamp(mix(texture(uOld, uv), sharp(uOld, uv), 0.6), m1 - off, m1 + off); s = mix(h, s, share); at = mix(texture(uOldAt, uv), at, share); }
  o = vec4(max(s.rgb, 0.0), clamp(s.a, 0.0, 1.0)); oAt = at;
}`,fM=Bt+ln+gr+`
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
}`,dM=Bt+gr+`
in vec2 vUv; out vec4 o; uniform sampler2D uFrom;
void main() {
  ivec2 n = textureSize(uFrom, 0), at = ivec2(gl_FragCoord.xy); float d = min(depthOf(vUv), 9000.0), w = 0.0; vec4 s = vec4(0.0);
  // a four by four box twice over: the pattern the rays were started in still cancels to nothing, and one ray's luck is a soft blot, not a square
  for (int j = -3; j < 4; j++) for (int i = -3; i < 4; i++) { ivec2 q = clamp(at + ivec2(i, j), ivec2(0), n - 1); float e = min(depthOf((vec2(q) + 0.5) / vec2(n)), 9000.0), k = float((4 - abs(i)) * (4 - abs(j))) * (exp(-4.0 * abs(log(e / d))) + 1e-4); s += k * texelFetch(uFrom, q, 0); w += k; }
  o = s / w;
}`,Fp=Np+`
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
}`,za=i=>({mx:Je(i.lon),my:Ye(i.lat),alt:i.alt,k:mr(i.lat)});class pM{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=Je(t.lon),this.my=Ye(t.lat),this.alt=t.alt,this.k=mr(t.lat)}see(t){return[li(Je(t.lon)-this.mx)*this.k,t.alt-this.alt,(Ye(t.lat)-this.my)*this.k]}place(t,e){const n=this.k/e.k;t.position.set(li(e.mx-this.mx)*this.k,e.alt-this.alt,(e.my-this.my)*this.k),t.scale.set(n,1,n)}}const yn=[{name:"Rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"Sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"Sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"Smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"Candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"Wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"Forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]},{name:"Red",bands:[12785180,14492198,15740976,16071736,15740976,14492198,12785180]},{name:"Orange",bands:[14244864,15757320,16745490,16748576,16745490,15757320,14244864]},{name:"Yellow",bands:[14723072,15908362,16765466,16768060,16765466,15908362,14723072]},{name:"Green",bands:[1542716,2139722,2932826,3985e3,2932826,2139722,1542716]},{name:"Blue",bands:[677304,944854,1736944,3182842,1736944,944854,677304]},{name:"Violet",bands:[5909160,7354566,9063648,10117356,9063648,7354566,5909160]},{name:"Pink",bands:[13904512,15484054,16409260,16742584,16409260,15484054,13904512]},{name:"White",bands:[14212324,15527924,16777215,16777215,16777215,15527924,14212324]},{name:"Ember",bands:[3803652,11017734,16734730,16760896,16734730,11017734,3803652],does:1},{name:"Neon",bands:[16716947,3149884,3149884,58879,3149884,3149884,16716947],does:2},{name:"Aurora",bands:[736604,1212522,3135114,10354608,4638920,5921488,8007582],does:3},{name:"Finish flag",bands:[16777215,16777215,16777215,16777215,16777215,16777215,16777215],does:4},{name:"Gold dust",bands:[9067018,13142552,15250480,16767072,15250480,13142552,9067018],does:5},{name:"Shock wave",bands:[10474751,13166847,15792895,16777215,15792895,13166847,10474751],does:6}],lu=3.2,Gf=48,Vf=96,e0=i=>Math.max(lu,i*.5),mM=Bt+Jn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uHalf;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,gM=Bt+ln+Xl+`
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
}`,Wf=i=>(yn[i]??yn[0]).bands.map(t=>{const e=new pe(t);return new B(e.r,e.g,e.b)});class xo{constructor(t=0,e=lu){this.dye=t,this.mat=new We({glslVersion:ze,vertexShader:mM,fragmentShader:gM,transparent:!0,...rs,depthWrite:!1,side:Ne,uniforms:{...Wt,uLeast:{value:.004},uPixel:{value:.001},uHalf:{value:e},uNear:{value:new Gt(4,26)},uDone:{value:-1},uGlow:{value:0},uDoes:{value:0},uBands:{value:[]}}}),this.solid=this.mat.clone(),this.solid.uniforms={...this.mat.uniforms,uLeast:{value:.88}},this.solid.colorWrite=!1,this.solid.depthWrite=!0,this.solid.polygonOffset=!1,this.mat.uniforms.uDoes.value=yn[t]?.does??0,this.mat.uniforms.uBands.value=Wf(t),this.mats.set(t,this.mat)}group=new fn;mat;solid;lengths=[];mats=new Map;static of(t,e,n=lu){const s=new xo(e,n),a=[],r=3;for(let c=0;c<t.n-1;c++)for(let l=0;l<r;l++)a.push(l?Rn(t,(c+l/r)/t.hz):Zn(t,c));a.push(Zn(t,t.n-1));const o=t.ink??[{from:0,dye:e}];return o.forEach((c,l)=>{const h=Math.min(a.length-1,(o[l+1]?.from??1/0)*r);if(c.dye!==Rs)for(let u=c.from*r;u<h;u+=Gf)s.length(a.slice(u,Math.min(u+Gf,h)+1),u/r/t.hz,1/r/t.hz,c.dye)}),s}set half(t){this.mat.uniforms.uHalf.value=t}ink(t){let e=this.mats.get(t);return e||(e=this.mat.clone(),e.uniforms={...this.mat.uniforms,uDoes:{value:yn[t]?.does??0},uBands:{value:Wf(t)}},this.mats.set(t,e)),e}paint(t){if(t===this.dye)return;this.dye=t;const e=this.open;e&&(e.l.mesh.geometry.setDrawRange(0,(e.n-1)*6),this.open=null),this.joined=t!==Rs&&!!this.last&&!!e}joined=!1;under(t){const e=new jt(t.geometry,this.solid);e.renderOrder=4.5,e.frustumCulled=t.frustumCulled,t.add(e)}length(t,e,n,s){const a=za(t[0].at),r=[],o=[],c=[],l=[],h=new ge;t.forEach((f,d)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*a.k,v=(za(f.at).my-a.my)*a.k,m=f.at.alt-a.alt,p=Pn(f.q);for(const _ of[-1,1])r.push(g,m,v),o.push(...p),c.push(_,e+d*n);if(d){const _=d*2;l.push(_-2,_-1,_,_,_-1,_+1)}}),h.setAttribute("position",new ae(r,3)),h.setAttribute("wing",new ae(o,3)),h.setAttribute("at",new ae(c,2)),h.setIndex(l),h.computeBoundingSphere(),h.boundingSphere.radius+=200;const u={mesh:new jt(h,this.ink(s)),anchor:a};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.under(u.mesh),this.lengths.push(u),u}push(t,e){if(this.dye===Rs){this.t+=1/e,this.last=null;return}this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),this.lay(t,this.t+1/e)}follow(t,e){if(this.dye===Rs){this.t+=e,this.since=0,this.last=null;return}this.since+=e,this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),!this.open||this.since>=.1?this.lay(t,this.t+(this.open?this.since:0)):this.end(t,this.t+this.since)}open=null;t=0;since=0;last=null;lay(t,e){if(this.open&&this.open.n>=Vf){const{l:n,n:s}=this.open;n.mesh.geometry.setDrawRange(0,(s-1)*6),this.open=null,this.last&&this.lay(this.last,this.t)}if(!this.open){const n=new ge,s=(Vf+1)*2,a=[],r=l=>new se(new Float32Array(s*l),l).setUsage(Qa);for(let l=2;l<s;l+=2)a.push(l-2,l-1,l,l,l-1,l+1);n.setAttribute("position",r(3)),n.setAttribute("wing",r(3)),n.setAttribute("at",r(2)),n.setIndex(a);const o=new jt(n,this.ink(this.dye));o.renderOrder=5,o.frustumCulled=!1,this.group.add(o),this.under(o);const c={mesh:o,anchor:za(t.at)};this.lengths.push(c),this.open={l:c,first:{...t.at},n:0}}this.open.n++,this.put(this.open.n-1,t,e),this.end(t,e),this.t=e,this.since=0,this.last={at:{...t.at},q:[...t.q]}}end(t,e){const n=this.open;this.put(n.n,t,e),n.l.mesh.geometry.setDrawRange(0,n.n*6)}put(t,e,n){const{l:s,first:a}=this.open,r=s.anchor,o=s.mesh.geometry,c=Pn(e.q),l=Oe(e.q),h=this.behind?ce(e.at,-l[0]*this.behind,-l[1]*this.behind,-l[2]*this.behind):e.at,u=((h.lon-a.lon+540)%360-180)/360*r.k,f=h.alt-r.alt,d=(za(h).my-r.my)*r.k,g=o.getAttribute("position"),v=o.getAttribute("wing"),m=o.getAttribute("at");for(const p of[0,1])g.setXYZ(t*2+p,u,f,d),v.setXYZ(t*2+p,...c),m.setXY(t*2+p,p*2-1,n);for(const p of[g,v,m])p.addUpdateRange(t*2*p.itemSize,2*p.itemSize),p.needsUpdate=!0}clearOf(t){this.mat.uniforms.uNear.value.set(t*.3,t*1.05)}behind=0;get tip(){if(!this.open)return null;const{l:t,n:e}=this.open,n=t.mesh.geometry.getAttribute("position"),s=e*2;return ce({lon:(t.anchor.mx??0)*360-180,lat:jn(t.anchor.my),alt:t.anchor.alt},n.getX(s),n.getY(s),n.getZ(s))}clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.open=null,this.last=null,this.joined=!1,this.t=this.since=0}update(t,e){this.mat.uniforms.uPixel.value=e;for(const n of this.lengths)t.place(n.mesh,n.anchor)}dispose(){this.clear();for(const t of this.mats.values())t.dispose();this.solid.dispose(),this.mats.clear()}}const Ba=8,Yl=4,cu=62,vM=38,xM=230,yM=16,_M=15,Gc=60,qf=i=>{i.rng=i.rng+1831565813|0;let t=Math.imul(i.rng^i.rng>>>15,1|i.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function MM(i,t,e,n=1,s=0){const a=[];for(let r=0;r<Yl;r++)for(let o=0;o<Ba;o++)a.push({row:r,col:o,alive:!0});return{over:i,floor:t,wave:n,saucers:a,x:0,way:1,down:0,bombs:[],next:60,rng:e|0,score:s,state:"on",tick:0}}const lo=(i,t)=>ce(i.over,(t.col-(Ba-1)/2)*cu+i.x,(Yl-1-t.row)*vM-i.down,0),Pl=i=>i.saucers.reduce((t,e)=>t+(e.alive?1:0),0);function wM(i){if(i.state!=="on")return;i.tick++;const t=Pl(i);if(!t){i.state="cleared";return}const e=(16+8*i.wave)*(1+2.6*(1-t/(Ba*Yl))**2);i.x+=i.way*e/Gc;let n=0,s=1/0;for(const a of i.saucers)a.alive&&(n=Math.max(n,i.way*((a.col-(Ba-1)/2)*cu+i.x)),s=Math.min(s,lo(i,a).alt));if(n>xM+(Ba-1)/2*cu&&(i.way=i.way>0?-1:1,i.down+=yM),s<i.floor){i.state="landed";return}if(--i.next<=0){const a=Math.floor(qf(i)*Ba),r=i.saucers.filter(o=>o.alive&&o.col===a).sort((o,c)=>c.row-o.row)[0];if(r){const o=lo(i,r);i.bombs.push({at:{...o,alt:o.alt-6},v:30,age:0})}i.next=Math.round((40+qf(i)*60)/(1+.25*i.wave))}for(const a of i.bombs)a.v=Math.min(110,a.v+9.81/Gc),a.at={...a.at,alt:a.at.alt-a.v/Gc},a.age++}function Op(i,t,e=_M){for(const n of i.saucers){if(!n.alive)continue;const s=Ce(lo(i,n),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<e)return n.alive=!1,i.score+=10*(Yl-n.row)*i.wave,n}return null}const bM=Bt+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",SM=Bt+ln+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  stand(vP, n); vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = (1.0 - smoothstep(0.08, 0.16, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35)))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function $f(i,t){const e=new Wu(i.map(([a,r])=>new Gt(a,r)),t),n=e.getAttribute("position").count,s=new Float32Array(n*3);for(let a=0;a<n;a++){const r=i[a%i.length][2];s[a*3]=(r>>16&255)/255,s[a*3+1]=(r>>8&255)/255,s[a*3+2]=(r&255)/255}return e.setAttribute("color",new se(s,3)),e.deleteAttribute("uv"),e}class EM{group=new fn;hulls=this.many($f([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many($f([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,e){const n=new Us;n.index=t.index;for(const a of["position","normal","color"])n.setAttribute(a,t.getAttribute(a));n.setAttribute("at",new An(new Float32Array(e*4),4)),n.instanceCount=0;const s=new jt(n,new We({glslVersion:ze,vertexShader:bM,fragmentShader:SM,uniforms:{...Wt}}));return s.frustumCulled=!1,s}warm(){return[this.hulls,this.bombs].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new jt(e,t.material)})}update(t,e,n){if(this.group.visible=!!t&&(Pl(t)>0||t.bombs.length>0),!t)return;const s=(a,r)=>{const o=a.geometry.getAttribute("at"),c=Math.min(r.length,o.count);for(let l=0;l<c;l++){const h=e.see(r[l].at);o.setXYZW(l,h[0],h[1],h[2],r[l].s)}o.needsUpdate=!0,a.geometry.instanceCount=c};s(this.hulls,t.saucers.filter(a=>a.alive).map(a=>{const r=lo(t,a);return r.alt+=Math.sin(n*2+a.col*.9+a.row)*1.6,{at:r,s:1}})),s(this.bombs,t.bombs.map(a=>({at:a.at,s:1.3})))}}const Vc=640,TM=Bt+Jn+`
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
}`,AM=Bt+`in vec2 vC; in float vLong, vHot, vFar; out vec4 o;
void main() { float along = clamp(vC.y, 0.0, vLong), d = length(vec2(vC.x, vC.y - along)), core = (1.0 - smoothstep(0.15, 0.5, d)), glow = max(0.0, 1.0 - d); glow *= glow; float tail = 1.0 - 0.75 * along / max(vLong, 1.0);
  vec3 c = mix(mix(vec3(1.0, 0.82, 0.5), vec3(1.0, 0.36, 0.08), vHot), vec3(1.0, 0.95, 0.8), core * mix(0.5, 0.9, vHot)); o = vec4(c, min(1.0, core + glow * 0.9) * tail * mix(0.6, 1.0, vHot) * smoothstep(3.0, 14.0, vFar) * exp(-vFar / 9000.0)); }`;class RM{mesh;at=new An(new Float32Array(Vc*4),4);back=new An(new Float32Array(Vc*3),3);g=new Us;m;constructor(){this.g.setAttribute("position",new ae([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.g.setIndex([0,1,2,0,2,3]);for(const t of[this.at,this.back])t.setUsage(Qa);this.g.setAttribute("at",this.at),this.g.setAttribute("back",this.back),this.g.instanceCount=0,this.m=new We({glslVersion:ze,vertexShader:TM,fragmentShader:AM,transparent:!0,...rs,depthWrite:!1,side:Ne,uniforms:{...Wt,uPixel:{value:.002},uWide:{value:1}}}),this.mesh=new jt(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,s,a){let r=Math.min(Vc-1,t.length);const o=t.length-r,c=this.at.array,l=this.back.array;this.m.uniforms.uPixel.value=2/innerHeight,this.m.uniforms.uWide.value=innerWidth/innerHeight;for(let h=0;h<r;h++){const{r:u,hot:f}=t[o+h],d=e.see(u.at),g=Math.min(.016,u.age);c[h*4]=d[0]+u.v[0]*n,c[h*4+1]=d[1]+u.v[1]*n,c[h*4+2]=d[2]+u.v[2]*n,c[h*4+3]=f?1:0;for(let v=0;v<3;v++)l[h*3+v]=-(u.v[v]-s[v])*g-.01}if(a){const h=e.see(a.at),u=.8+Math.random()*2.4;c.set([h[0]+a.f[0]*u,h[1]+a.f[1]*u,h[2]+a.f[2]*u,2],r*4),l.set([-a.f[0]*u,-a.f[1]*u,-a.f[2]*u],r*3),r++}if(this.g.instanceCount=r,this.mesh.visible=r>0,!!r)for(const h of[this.at,this.back])h.clearUpdateRanges(),h.addUpdateRange(0,r*h.itemSize),h.needsUpdate=!0}}const zp={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},Bp=i=>!i.rings.length&&i.ceiling===null&&i.deck===null&&i.line===null,Ll={race:5,trace:4},CM=2,Hp=64;function PM(i,t){const e=i.length,n=[];let s=0;for(let a=1;a<=Math.min(t,Hp);a++){const r=i[e-1]*a/t;for(;s<e-1&&i[s]<r;)s++;n.at(-1)!==s&&n.push(s)}return n}function LM(i){return!i||Bp(i)?0:[Math.round(i.ring),i.rings.map((t,e)=>t-(i.rings[e-1]??0)),i.ceiling===null?null:Math.round(i.ceiling),i.deck===null?null:Math.round(i.deck),i.over==="ground"?1:0,i.line===null?null:Math.round(i.line)]}function kM(i,t){if(i===0||i===null||i===void 0)return null;const e=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(i)||!t||!Array.isArray(i[1])||i[1].length>Hp)return e();const n=(c,l,h)=>typeof c=="number"&&c>=l&&c<=h?c:e(),s=(c,l,h)=>c===null?null:n(c,l,h);let a=0;const r=i[1].map(c=>(a+=n(c,1,t.n),Number.isInteger(a)&&a<t.n?a:e())),o={ring:n(i[0],4,400),rings:r,ceiling:s(i[2],-500,4e4),deck:s(i[3],-500,4e4),over:i[4]===1?"ground":"sea",line:s(i[5],4,1e3)};return o.ceiling!==null&&o.deck!==null&&o.ceiling-o.deck<5?e():Bp(o)?null:o}const Xf={race:60,trace:45},IM=250,DM=220,Yf=5;class hu{constructor(t,e,n=null){this.flight=t,this.kind=e,this.limits=n??zp,this.tolerance=this.limits.line??(this.limits.rings.length?IM:Xf[e]);const s=t.n,a=Zn(t,0).at;this.mx=Je(a.lon),this.my=Ye(a.lat),this.k=mr(a.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let r=0;r<s;r++)[this.x[r],this.y[r],this.z[r]]=this.here(Zn(t,r).at),r&&(this.along[r]=this.along[r-1]+Math.hypot(this.x[r]-this.x[r-1],this.y[r]-this.y[r-1],this.z[r]-this.z[r-1]));this.length=this.along[s-1],this.par=Xr(t);for(const r of this.limits.rings){const o=Math.max(0,r-5),c=Math.min(s-1,r+5),l=[this.x[c]-this.x[o],this.y[c]-this.y[o],this.z[c]-this.z[o]],h=Math.hypot(...l)||1;this.rings.push({i:r,along:this.along[r],at:[this.x[r],this.y[r],this.z[r]],way:[l[0]/h,l[1]/h,l[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[li(Je(t.lon)-this.mx)*this.k,t.alt,(Ye(t.lat)-this.my)*this.k]}placeAt(t){const e=this.along;let n=0,s=e.length-1;for(;n<s-1;){const r=n+s>>1;e[r]<=t?n=r:s=r}const a=Math.max(0,Math.min(1,(t-e[n])/(e[s]-e[n]||1)));return[this.x[n]+(this.x[s]-this.x[n])*a,this.y[n]+(this.y[s]-this.y[n])*a,this.z[n]+(this.z[s]-this.z[n])*a]}nearest(t,e,n){const[s,a,r]=this.here(t),o=this.along;let c=0,l=o.length-1;for(;c<l-1;){const u=c+l>>1;o[u]<=e?c=u:l=u}let h={along:e,off:1/0};for(let u=c;u<o.length-1&&o[u]<=n;u++){const f=this.x[u],d=this.y[u],g=this.z[u],v=this.x[u+1]-f,m=this.y[u+1]-d,p=this.z[u+1]-g,_=v*v+m*m+p*p,x=o[u+1]-o[u],y=x?Math.max(0,(e-o[u])/x):0,b=x?Math.min(1,(n-o[u])/x):0,S=Math.max(y,Math.min(b,_?((s-f)*v+(a-d)*m+(r-g)*p)/_:0)),E=Math.hypot(f+v*S-s,d+m*S-a,g+p*S-r);E<h.off&&(h={along:o[u]+x*S,off:E})}return h}begins(t,e){const[n,s,a]=this.here(t);if(Math.hypot(n-this.x[0],s-this.y[0],a-this.z[0])>Xf[this.kind])return!1;const r=Oe(e),o=Math.min(this.flight.n-1,5),c=[this.x[o]-this.x[0],this.y[o]-this.y[0],this.z[o]-this.z[0]],l=Math.hypot(...c)||1;return(r[0]*c[0]+r[1]*c[1]+r[2]*c[2])/l>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,e){return this.kind==="race"?t.seconds<e.seconds:t.off<e.off}}class UM{constructor(t,e){this.course=t,this.hz=e}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const e=this.course.rings[this.next],n=this.was;if(this.was=t,!e||!n)return;const s=o=>(o[0]-e.at[0])*e.way[0]+(o[1]-e.at[1])*e.way[1]+(o[2]-e.at[2])*e.way[2],a=s(n),r=s(t);if(a<0&&r>=0){const o=a/(a-r),c=Math.hypot(n[0]+(t[0]-n[0])*o-e.at[0],n[1]+(t[1]-n[1])*o-e.at[1],n[2]+(t[2]-n[2])*o-e.at[2]),l=this.course.limits.ring;if(c<=l){this.passed.push(!0),this.next++;return}if(c<l*3+60){this.passed.push(!1),this.next++;return}}this.along>e.along+60&&(this.passed.push(!1),this.next++)}level(t,e){const n=this.course.limits,s=n.over==="ground"?t.alt-e:t.alt;return n.over==="ground"&&!(e>-1/0)?null:n.ceiling!==null&&s>n.ceiling?"ceiling":n.deck!==null&&s<n.deck?"deck":null}step(t,e=0){if(this.done||this.lost)return!1;this.ticks++;const n=this.level(t,e);if(this.over=n?this.over+1:0,this.breach=n,this.left=CM-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=n,!1;this.thread(this.course.here(t));const s=this.course,a=s.nearest(t,this.along,Math.min(s.length,this.along+DM+this.away/this.hz*(s.length/Math.max(1,s.par))));if(this.off=a.off,this.on=a.off<=s.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=Yf-this.away/this.hz),this.lost=this.away>Yf*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=a.off*(a.along-this.along),this.along=a.along,this.along<s.length-Math.min(8,s.length*.02))return!1;if(this.next<s.rings.length&&this.was){const c=s.rings[this.next],l=this.was;if((l[0]-c.at[0])*c.way[0]+(l[1]-c.at[1])*c.way[1]+(l[2]-c.at[2])*c.way[2]<0)return!1}for(;this.passed.length<s.rings.length;)this.passed.push(!1);const r=this.missed,o=s.kind==="race";return this.done={seconds:this.ticks/this.hz+(o?r*Ll.race:0),off:this.sum/Math.max(1,this.along)+(o?0:r*Ll.trace),...s.rings.length?{missed:r}:{}},!0}}const NM=Bt+Jn+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,FM=Bt+ln+Xl+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(veil(air(c, vP), vP)); o.a = vDye.a; }`,OM=Bt+Jn+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",zM=Bt+ln+Xl+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * (1.0 - smoothstep(0.0, 3.0, abs(d - gap - 8.0)));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(veil(air(uDye * 1.25, vP), vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,BM=[1,.72,.1],HM=[.85,.93,1],GM=[.2,.95,.45],uu=[1,.2,.14],Gp=[.35,.85,1],Vp=[1,.62,.1],mn=45,La=40,Kf=96;class jf{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new ge,e=[];for(let n=0;n<mn-1;n++)for(let s=0;s<mn-1;s++){const a=n*mn+s;e.push(a,a+1,a+mn,a+1,a+mn+1,a+mn)}t.setAttribute("position",new se(new Float32Array(mn*mn*3),3)),t.setAttribute("where",new se(new Float32Array(mn*mn*2),2)),t.setIndex(e),this.mesh=new jt(t,new We({glslVersion:ze,vertexShader:OM,fragmentShader:zM,transparent:!0,...rs,depthWrite:!1,side:Ne,uniforms:{...Wt,uDye:{value:new B},uNear:{value:0},uOut:{value:0},uReach:{value:mn*La/2},uPlane:{value:new B}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e,n,s,a,r){if(this.shown+=((n===null?0:1)-this.shown)*(1-Math.exp(-r*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||n!==null,n!==null){this.wait-=r;const o=this.from?Ce(this.from,e):null;(!o||Math.hypot(o[0],o[2])>La*4||s&&this.wait<0)&&this.lay(e,n,s);const c=s?s(e.lon,e.lat)+n:n,l=Math.abs(e.alt-c),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-l/90)-h.uNear.value)*(1-Math.exp(-r*6)),h.uOut.value=a?1:0,h.uDye.value.set(...a?uu:l<20?Vp:Gp),h.uPlane.value.set(...t.see(e)),h.uReach.value=(mn-9)*La/2}this.anchor&&t.place(this.mesh,this.anchor),n===null&&this.shown<.02&&(this.from=null)}lay(t,e,n){const s=La/111319.49,a=s/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),r=Math.round(t.lon/a),o=Math.round(t.lat/s),c={lon:r*a,lat:o*s,alt:0},l=this.mesh.geometry,h=l.getAttribute("position"),u=l.getAttribute("where"),f=(mn-1)/2,d=Ce(c,{...c,lon:c.lon+a}),g=Ce(c,{...c,lat:c.lat+s});let v=e+(n?Math.max(0,t.alt-e):0);for(let m=0;m<mn;m++)for(let p=0;p<mn;p++){const _=m*mn+p,x=p-f,y=m-f,b=n?n(c.lon+x*a,c.lat+y*s):0;b>-1/0&&(v=b+e),h.setXYZ(_,x*d[0],v,y*g[2]),u.setXY(_,(r+x)%4e3*La,(o+y)%4e3*La)}h.needsUpdate=u.needsUpdate=!0,this.anchor=za(c),this.from={...t},this.wait=1.2}}class VM{group=new fn;rings;ceiling=new jf;deck=new jf;of=null;places=[];went=[];hoops=0;constructor(){const t=new Us,e=72,n=8,s=[],a=[];for(let r=0;r<=e;r++)for(let o=0;o<=n;o++)s.push(r/e*Math.PI*2,o/n*Math.PI*2,0);for(let r=0;r<e;r++)for(let o=0;o<n;o++){const c=r*(n+1)+o;a.push(c,c+n+1,c+1,c+1,c+n+1,c+n+2)}t.setAttribute("position",new ae(s,3)),t.setIndex(a);for(const r of["at","way","dye"])t.setAttribute(r,new An(new Float32Array(Kf*4),4));t.instanceCount=0,this.rings=new jt(t,new We({glslVersion:ze,vertexShader:NM,fragmentShader:FM,transparent:!0,...rs,depthWrite:!0,side:Ne,uniforms:{...Wt,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,e,n,s,a,r,o,c){e!==this.of&&(this.of=e,this.went=[],this.places=e?e.rings.map(p=>Zn(e.flight,p.i).at):[]);const l=e?.limits,h=l?.over==="ground"?a:null;this.ceiling.update(t,s,l?.ceiling??null,h,n?.breach==="ceiling",o),this.deck.update(t,s,l?.deck??null,h,n?.breach==="deck",o);const u=this.rings.geometry,f=u.getAttribute("at"),d=u.getAttribute("way"),g=u.getAttribute("dye");let v=0;const m=(p,_,x,y,b,S)=>{v>=Kf||S<.01||(f.setXYZW(v,p[0],p[1],p[2],_),d.setXYZW(v,x[0],x[1],x[2],y),g.setXYZW(v,b[0],b[1],b[2],S),v++)};if(e&&l){e.rings.forEach((x,y)=>{const b=t.see(this.places[y]),S=n?n.passed[y]:void 0,E=!n||y===n.next,A=l.ring,w=A*.05;if(S===void 0){const M=y-(n?.next??0);m(b,A,x.way,E&&n?w*(1.45+.35*Math.sin(r*6)):w,E&&n?BM:HM,E?1:Math.max(.3,.85-M*.12))}else{const M=Math.min(1,(this.went[y]=(this.went[y]??0)+o)/.8);M<1&&m(b,S?A*(1+M*.6):A*(1-M*.5),x.way,w*(1.6-M),S?GM:uu,1-M)}});const p=n?n.off/e.tolerance:0,_=l.line!==null?.35+.6*Math.min(1,p):l.rings.length?0:Math.max(0,Math.min(1,(p-.55)*2.5));if(this.hoops+=(_-this.hoops)*(1-Math.exp(-o*5)),this.hoops>.02){const x=Math.max(45,e.tolerance*1.5),y=Math.ceil((n?.along??0)/x)*x,b=t.see(Zn(e.flight,0).at),S=p>1?uu:p>.7?Vp:Gp;for(let E=y;E<y+x*14&&E<e.length;E+=x){const A=e.placeAt(E),w=e.placeAt(Math.min(e.length,E+4)),M=e.placeAt(0),R=[w[0]-A[0],w[1]-A[1],w[2]-A[2]],P=Math.hypot(...R)||1,I=(E-(n?.along??0))/(x*14);m([b[0]+A[0]-M[0],b[1]+A[1]-M[1],b[2]+A[2]-M[2]],e.tolerance,R.map(F=>F/P),.25,S,this.hoops*(1-I)*Math.min(1,(E-(n?.along??0))/20+.1))}}}f.needsUpdate=d.needsUpdate=g.needsUpdate=!0,u.instanceCount=v,this.rings.visible=v>0,this.rings.material.uniforms.uPixel.value=c}}const WM=60;class qM{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=e=>t.querySelector(e)}q;pips="";flash=0;v=new Qt;ring(t){this.flash=t?.45:-.45}update(t,e,n,s,a,r,o){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:c}=t,l=c.course,h=l.limits,u=(W,X,J)=>W.classList.toggle(X,J),f=l.here(e.at),d=l.nearest(e.at,c.along,Math.min(l.length,c.along+60)),g=l.placeAt(d.along),v=Pn(e.q),m=fs(e.q),p=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],_=(p[0]*v[0]+p[1]*v[1]+p[2]*v[2])/l.tolerance,x=(p[0]*m[0]+p[1]*m[1]+p[2]*m[2])/l.tolerance,y=Math.max(1,Math.hypot(_,x)),b=this.q("#dot"),S=this.q("#scope");b.style.transform=`translate(${_/y*31}px,${-x/y*31}px)`,u(S,"near",c.off>l.tolerance*.7),u(S,"out",c.off>l.tolerance);const E=h.over==="ground"&&n>-1/0?e.at.alt-n:e.at.alt,A=this.q("#tape");if(A.hidden=h.ceiling===null&&h.deck===null,!A.hidden){const W=this.q("#tape .c"),X=this.q("#tape .d"),J=ut=>`${50-Math.max(-1,Math.min(1,ut/WM))*50}%`;W.hidden=h.ceiling===null,X.hidden=h.deck===null,h.ceiling!==null&&(W.style.height=J(h.ceiling-E),u(W,"near",h.ceiling-E<20)),h.deck!==null&&(X.style.height=J(E-h.deck),u(X,"near",E-h.deck<20))}const w=l.rings.map((W,X)=>c.passed[X]===void 0?X===c.next?"n":"":c.passed[X]?"y":"x").join(",");w!==this.pips&&(this.pips=w,this.q("#pips").innerHTML=l.rings.map((W,X)=>`<i class="${w.split(",")[X]}"></i>`).join(""));const M=this.q("#point"),R=l.rings[c.next];let P=!1;if(R){const W=a.see(Zn(l.flight,R.i).at),X=this.v.set(W[0],W[1],W[2],1).applyMatrix4(s),J=X.w<=0;let ut=X.x/Math.abs(X.w),ht=X.y/Math.abs(X.w);if(J||Math.abs(ut)>.92||Math.abs(ht)>.88){P=!0,J&&Math.abs(ut)<.3&&Math.abs(ht)<.3&&(ht=-1);const Lt=Math.max(Math.abs(ut)/.84,ht>0?ht/.22:-ht/.34,.001);ut/=Lt,ht/=Lt,M.style.transform=`translate(${(ut+1)/2*innerWidth}px,${(1-ht)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(ut*innerWidth,ht*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...W)/10)*10} m`}}M.hidden=!P;const I=this.q("#warn"),F=Math.max(0,c.left).toFixed(1),H=h.ceiling===null?1/0:h.ceiling-E,N=h.deck===null?1/0:E-h.deck,z=c.breach==="ceiling"?`TOO HIGH · ${F}`:c.breach==="deck"?`TOO LOW · ${F}`:c.breach==="line"?`OFF THE LINE · ${F}`:H<20?`CEILING ${an(Math.max(0,H),5)}`:N<20?`DECK ${an(Math.max(0,N),5)}`:"";I.textContent!==z&&(I.textContent=z),document.body.classList.toggle("warned",!!z),u(I,"out",!!c.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),o);const U=this.q("#edge");u(U,"good",this.flash>0),U.style.opacity=String(c.breach?.65+.35*Math.sin(r*12):Math.min(1,Math.abs(this.flash)*2.5))}}const $M=()=>({far:0,low:0,high:0,upside:0,mach:0,polar:0,pull:0,ribbons:0,medals:0,golds:0,racegold:0,rings:0,kept:0,left:0,read:0,saucers:0,waves:0,felled:0,crashes:0}),XM=new Set(["high","mach","polar","pull","ribbons","medals","golds","racegold"]),kl=7,Zi=i=>String(Math.floor(i)),Zf=i=>`${Math.floor(i)} s`,fu=i=>`${(i/nr).toFixed(i<18520?1:0)} nm`,n0=[{dye:8,feat:"far",need:5*nr,how:"Fly 5 nautical miles",so:fu},{dye:9,feat:"ribbons",need:1,how:"Fly a ribbon to its end"},{dye:10,feat:"kept",need:1,how:"Keep a ribbon of your own"},{dye:11,feat:"high",need:9e3/3.28084,how:"Climb to 9,000 ft",so:i=>`${Math.floor(Cp(i)).toLocaleString("en")} ft`},{dye:12,feat:"left",need:1,how:"Leave a yell"},{dye:13,feat:"medals",need:1,how:"Win any medal"},{dye:14,feat:"pull",need:9,how:"Pull 9 g, flying for real",so:i=>`${i.toFixed(1)} g`},{dye:1,feat:"ribbons",need:3,how:"Fly three ribbons to their ends",so:Zi},{dye:2,feat:"far",need:50*nr,how:"Fly 50 nautical miles",so:fu},{dye:3,feat:"upside",need:20,how:"Fly upside down for 20 seconds in all",so:Zf},{dye:4,feat:"read",need:3,how:"Read three messages",so:Zi},{dye:5,feat:"saucers",need:25,how:"Shoot down 25 saucers",so:Zi},{dye:6,feat:"low",need:60,how:"Fly within 100 ft of the ground for a minute in all",so:Zf},{dye:0,feat:"golds",need:3,how:"Win gold on three ribbons",so:Zi},{dye:15,feat:"felled",need:10,how:"Bring down ten buildings",so:Zi},{dye:16,feat:"waves",need:3,how:"See off three waves",so:Zi},{dye:17,feat:"polar",need:1,how:"Fly inside a polar circle"},{dye:18,feat:"racegold",need:1,how:"Win gold in a race"},{dye:19,feat:"rings",need:25,how:"Go through 25 rings",so:Zi},{dye:20,feat:"mach",need:1,how:"Fly faster than sound",so:i=>`Mach ${i.toFixed(2)}`}],Il=[{gear:"wind",name:"Wind back",what:"take back fifteen seconds a tap, as many as you like",feat:"crashes",need:3,how:"Fly into something three times",so:Zi},{gear:"pen",name:"The pen",what:"stop and start your ribbon, to write in the sky",feat:"far",need:20*nr,how:"Fly 20 nautical miles",so:fu},{gear:"guns",name:"Guns",what:"each plane has its own",feat:"ribbons",need:2,how:"Fly two ribbons to their ends",so:Zi},{gear:"raid",name:"Invasions",what:"saucers over any city you like",feat:"felled",need:1,how:"Bring down a building, with guns to defend the rest"}],i0=i=>Il.find(t=>t.gear===i),ir=(i,t)=>{const e=i0(t);return i[e.feat]>=e.need&&(t!=="raid"||ir(i,"guns"))},Wc=[kl,...n0.map(i=>i.dye)],Wp=i=>n0.find(t=>t.dye===i)??null,s0=(i,t)=>{const e=Wp(t);return t===kl||!!e&&i[e.feat]>=e.need};function YM(i,t,e=1){if(!(e>0))return[];const n=i[t],s=Il.filter(a=>ir(i,a.gear));return i[t]=XM.has(t)?Math.max(n,e):n+e,[...n0.filter(a=>a.feat===t&&n<a.need&&i[t]>=a.need).map(a=>a.dye),...Il.filter(a=>!s.includes(a)&&ir(i,a.gear)).map(a=>a.gear)]}function KM(i){const t=$M();let e=null;try{e=JSON.parse(i)}catch{}if(e&&typeof e=="object")for(const n of Object.keys(t)){const s=e[n];typeof s=="number"&&Number.isFinite(s)&&s>0&&(t[n]=s)}return t}var un=Uint8Array,Yn=Uint16Array,a0=Int32Array,Kl=new un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jl=new un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),du=new un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qp=function(i,t){for(var e=new Yn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new a0(e[30]),n=1;n<30;++n)for(var a=e[n];a<e[n+1];++a)s[a]=a-e[n]<<5|n;return{b:e,r:s}},$p=qp(Kl,2),Xp=$p.b,pu=$p.r;Xp[28]=258,pu[258]=28;var Yp=qp(jl,0),jM=Yp.b,Jf=Yp.r,mu=new Yn(32768);for(var Ae=0;Ae<32768;++Ae){var ys=(Ae&43690)>>1|(Ae&21845)<<1;ys=(ys&52428)>>2|(ys&13107)<<2,ys=(ys&61680)>>4|(ys&3855)<<4,mu[Ae]=((ys&65280)>>8|(ys&255)<<8)>>1}var Ii=(function(i,t,e){for(var n=i.length,s=0,a=new Yn(t);s<n;++s)i[s]&&++a[i[s]-1];var r=new Yn(t);for(s=1;s<t;++s)r[s]=r[s-1]+a[s-1]<<1;var o;if(e){o=new Yn(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],u=r[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[mu[u]>>c]=l}else for(o=new Yn(n),s=0;s<n;++s)i[s]&&(o[s]=mu[r[i[s]-1]++]>>15-i[s]);return o}),Ns=new un(288);for(var Ae=0;Ae<144;++Ae)Ns[Ae]=8;for(var Ae=144;Ae<256;++Ae)Ns[Ae]=9;for(var Ae=256;Ae<280;++Ae)Ns[Ae]=7;for(var Ae=280;Ae<288;++Ae)Ns[Ae]=8;var co=new un(32);for(var Ae=0;Ae<32;++Ae)co[Ae]=5;var ZM=Ii(Ns,9,0),JM=Ii(Ns,9,1),QM=Ii(co,5,0),tw=Ii(co,5,1),qc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},di=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},$c=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},r0=function(i){return(i+7)/8|0},Kp=function(i,t,e){return(e==null||e>i.length)&&(e=i.length),new un(i.subarray(t,e))},ew=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],qn=function(i,t,e){var n=new Error(t||ew[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,qn),!e)throw n;return n},o0=function(i,t,e,n){var s=i.length,a=n?n.length:0,r=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!d)return o?new un(0):e.subarray(0,t.b||0);o&&(e=new un(s*3));var p=function(qt){var re=e.length;if(qt>re){var D=new un(Math.max(re*2,qt));D.set(e),e=D}};do{if(!d){h=di(i,u,1);var _=di(i,u+1,3);if(u+=3,_)if(_==1)d=JM,g=tw,v=9,m=5;else if(_==2){var S=di(i,u,31)+257,E=di(i,u+10,15)+4,A=S+di(i,u+5,31)+1;u+=14;for(var w=new un(A),M=new un(19),R=0;R<E;++R)M[du[R]]=di(i,u+R*3,7);u+=E*3;for(var P=qc(M),I=(1<<P)-1,F=Ii(M,P,1),R=0;R<A;){var H=F[di(i,u,I)];u+=H&15;var x=H>>4;if(x<16)w[R++]=x;else{var N=0,z=0;for(x==16?(z=3+di(i,u,3),u+=2,N=w[R-1]):x==17?(z=3+di(i,u,7),u+=3):x==18&&(z=11+di(i,u,127),u+=7);z--;)w[R++]=N}}var U=w.subarray(0,S),W=w.subarray(S);v=qc(U),m=qc(W),d=Ii(U,v,1),g=Ii(W,m,1)}else qn(1);else{var x=r0(u)+4,y=i[x-4]|i[x-3]<<8,b=x+y;if(b>s){c&&qn(0);break}l&&p(f+y),e.set(i.subarray(x,Math.min(b,x+e.length-f)),f),t.b=f+=y,t.p=u=b*8,t.f=h;continue}if(u>r){c&&qn(0);break}}l&&p(f+131072);for(var X=(1<<v)-1,J=(1<<m)-1,ut=u;;ut=u){var N=d[$c(i,u)&X],ht=N>>4;if(u+=N&15,u>r){c&&qn(0);break}if(N||qn(2),ht<256)e[f++]=ht;else if(ht==256){ut=u,d=null;break}else{var Lt=ht-254;if(ht>264){var R=ht-257,yt=Kl[R];Lt=di(i,u,(1<<yt)-1)+Xp[R],u+=yt}var Y=g[$c(i,u)&J],Q=Y>>4;Y||qn(3),u+=Y&15;var W=jM[Q];if(Q>3){var yt=jl[Q];W+=$c(i,u)&(1<<yt)-1,u+=yt}if(u>r){c&&qn(0);break}l&&p(f+131072);var dt=f+Lt;if(f<W){var At=a-W,mt=Math.min(W,dt);for(At+f<0&&qn(3);f<mt;++f)e[f]=n[At+f]}for(;f<dt;++f)e[f]=e[f-W]}}t.l=d,t.p=ut,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(l||f<e.length));return f!=e.length&&o?Kp(e,0,f):e.subarray(0,f)},qi=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Er=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},Xc=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,a=e.slice();if(s<=1){var r=s&&e[0].s,o=new un(r+1);return o[r]=1,{t:o,l:1}}e.sort(function(S,E){return S.f-E.f}),e.push({s:-1,f:25001});var c=e[0],l=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=s-1;)c=e[e[h].f<e[f].f?h++:f++],l=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var d=a[0].s,n=1;n<s;++n)a[n].s>d&&(d=a[n].s);var g=new Yn(d+1),v=gu(e[u-1],g,0);if(v>t){var n=0,m=0,p=v-t,_=1<<p;for(a.sort(function(E,A){return g[A.s]-g[E.s]||E.f-A.f});n<s;++n){var x=a[n].s;if(g[x]>t)m+=_-(1<<v-g[x]),g[x]=t;else break}for(m>>=p;m>0;){var y=a[n].s;g[y]<t?m-=1<<t-g[y]++-1:++n}for(;n>=0&&m;--n){var b=a[n].s;g[b]==t&&(--g[b],++m)}v=t}return{t:new un(g),l:v}},gu=function(i,t,e){return i.s==-1?Math.max(gu(i.l,t,e+1),gu(i.r,t,e+1)):t[i.s]=e},Qf=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Yn(++t),n=0,s=i[0],a=1,r=function(c){e[n++]=c},o=1;o<=t;++o)if(i[o]==s&&o!=t)++a;else{if(!s&&a>2){for(;a>138;a-=138)r(32754);a>2&&(r(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(r(s),--a;a>6;a-=6)r(8304);a>2&&(r(a-3<<5|8208),a=0)}for(;a--;)r(s);a=1,s=i[o]}return{c:e.subarray(0,n),n:t}},Tr=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},jp=function(i,t,e){var n=e.length,s=r0(t+2);i[s]=n,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var a=0;a<n;++a)i[s+a+4]=e[a];return(s+4+n)*8},td=function(i,t,e,n,s,a,r,o,c,l,h){qi(t,h++,e),++s[256];for(var u=Xc(s,15),f=u.t,d=u.l,g=Xc(a,15),v=g.t,m=g.l,p=Qf(f),_=p.c,x=p.n,y=Qf(v),b=y.c,S=y.n,E=new Yn(19),A=0;A<_.length;++A)++E[_[A]&31];for(var A=0;A<b.length;++A)++E[b[A]&31];for(var w=Xc(E,7),M=w.t,R=w.l,P=19;P>4&&!M[du[P-1]];--P);var I=l+5<<3,F=Tr(s,Ns)+Tr(a,co)+r,H=Tr(s,f)+Tr(a,v)+r+14+3*P+Tr(E,M)+2*E[16]+3*E[17]+7*E[18];if(c>=0&&I<=F&&I<=H)return jp(t,h,i.subarray(c,c+l));var N,z,U,W;if(qi(t,h,1+(H<F)),h+=2,H<F){N=Ii(f,d,0),z=f,U=Ii(v,m,0),W=v;var X=Ii(M,R,0);qi(t,h,x-257),qi(t,h+5,S-1),qi(t,h+10,P-4),h+=14;for(var A=0;A<P;++A)qi(t,h+3*A,M[du[A]]);h+=3*P;for(var J=[_,b],ut=0;ut<2;++ut)for(var ht=J[ut],A=0;A<ht.length;++A){var Lt=ht[A]&31;qi(t,h,X[Lt]),h+=M[Lt],Lt>15&&(qi(t,h,ht[A]>>5&127),h+=ht[A]>>12)}}else N=ZM,z=Ns,U=QM,W=co;for(var A=0;A<o;++A){var yt=n[A];if(yt>255){var Lt=yt>>18&31;Er(t,h,N[Lt+257]),h+=z[Lt+257],Lt>7&&(qi(t,h,yt>>23&31),h+=Kl[Lt]);var Y=yt&31;Er(t,h,U[Y]),h+=W[Y],Y>3&&(Er(t,h,yt>>5&8191),h+=jl[Y])}else Er(t,h,N[yt]),h+=z[yt]}return Er(t,h,N[256]),h+z[256]},nw=new a0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),iw=new un(0),sw=function(i,t,e,n,s,a){var r=a.z==null?i.length:a.z,o=new un(n+r+5*(1+Math.ceil(r/7e3))+s),c=o.subarray(n,o.length-s),l=a.l,h=(a.r||0)&7,u=a.w||0;if(t){h&&(c[0]=a.r>>3);for(var f=nw[t-1],d=f>>13,g=f&8191,v=(1<<e)-1,m=a.p||new Yn(32768),p=a.h||new Yn(v+1),_=Math.ceil(e/3),x=2*_,y=function(Nt){return(i[Nt]^i[Nt+1]<<_^i[Nt+2]<<x)&v},b=new a0(25e3),S=new Yn(288),E=new Yn(32),A=0,w=0,M=a.i||0,R=0,P=u;M+2<r;++M){var I=y(M),F=M&32767,H=p[I];if(m[F]=H,p[I]=F,u<=M){var N=r-M;if((A>7e3||R>24576)&&(N>423||!l)){h=td(i,c,0,b,S,E,w,R,P,M-P,h),R=A=w=0,P=M;for(var z=0;z<286;++z)S[z]=0;for(var z=0;z<30;++z)E[z]=0}var U=2,W=0,X=g,J=F-H&32767;if(N>2&&I==y(M-J))for(var ut=Math.min(d,N)-1,ht=Math.min(32767,M),Lt=Math.min(258,N);J<=ht&&--X&&F!=H;){if(i[M+U]==i[M+U-J]){for(var yt=0;yt<Lt&&i[M+yt]==i[M+yt-J];++yt);if(yt>U){if(U=yt,W=J,yt>ut)break;for(var Y=Math.min(J,yt-2),Q=0,z=0;z<Y;++z){var dt=M-J+z&32767,At=m[dt],mt=dt-At&32767;mt>Q&&(Q=mt,H=dt)}}}F=H,H=m[F],J+=F-H&32767}if(W){b[R++]=268435456|pu[U]<<18|Jf[W];var qt=pu[U]&31,re=Jf[W]&31;w+=Kl[qt]+jl[re],++S[257+qt],++E[re],u=M+U,++A}else b[R++]=i[M],++S[i[M]]}}for(M=Math.max(M,u);M<r;++M)b[R++]=i[M],++S[i[M]];h=td(i,c,l,b,S,E,w,R,P,M-P,h),l||(a.r=h&7|c[h/8|0]<<3,h-=7,a.h=p,a.p=m,a.i=M)}else{for(var D=Math.max(r,u+l),M=u;M<D;M+=65535){var oe=M+65535;oe>=r&&(c[h/8|0]=l,oe=r),h=jp(c,h+1,i.subarray(M,oe))}a.i=r}return Kp(o,0,n+r0(h)+s)},aw=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),r=new un(a.length+i.length);r.set(a),r.set(i,a.length),i=r,s.w=a.length}return sw(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},rw=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&qn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},ow=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0},lw=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&qn(6,"invalid zlib data"),(i[1]>>5&1)==1&&qn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Zp(i,t){return aw(i,t||{},0,0)}function l0(i,t){return o0(i,{i:2},t&&t.out,t&&t.dictionary)}function cw(i,t){var e=rw(i),n=i.length-e-8,s=ow(i);return(n<0||s>n*1032)&&qn(6,"invalid gzip data"),o0(i.subarray(e,-8),{i:2},new un(s),t)}function hw(i,t){return o0(i.subarray(lw(i),-4),{i:2},t,t)}function uw(i,t){return i[0]==31&&i[1]==139&&i[2]==8?cw(i,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?l0(i,t):hw(i,t)}var fw=typeof TextDecoder<"u"&&new TextDecoder,dw=0;try{fw.decode(iw,{stream:!0}),dw=1}catch{}class pw{tiles=new Map;cut(t,e,n){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const a=Math.round(n*10),r=s.get(e);return r!==void 0&&r<=a?!1:(s.set(e,a),!0)}topOf(t,e){const n=this.tiles.get(t)?.get(e);return n===void 0?void 0:n/10}merge(t,e){for(const[n,s]of e)this.cut(t,n,s/10)}get count(){let t=0;for(const e of this.tiles.values())t+=e.size;return t}clear(){this.tiles.clear()}}const mw=i=>Zp(new TextEncoder().encode([...i].sort((t,e)=>t[0]<e[0]?-1:1).map(([t,e])=>`${t} ${e}`).join(`
`)));function gw(i){const t=new Map;for(const e of new TextDecoder().decode(l0(i,{out:new Uint8Array(4<<20)})).split(`
`)){const n=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(e);n&&t.set(n[1],Math.min(t.get(n[1])??1/0,Number(n[2])))}return t}const vw="airconseeyell",xw=["posts","best","scars"];let yw=null;const _w=()=>yw??=new Promise((i,t)=>{const e=indexedDB.open(vw,1);e.onupgradeneeded=()=>{for(const n of xw)e.result.createObjectStore(n)},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}),$i=async(i,t,e)=>{const n=await _w();return new Promise((s,a)=>{const r=e(n.transaction(i,t).objectStore(i));r.onsuccess=()=>s(r.result),r.onerror=()=>a(r.error)})},Di={posts:async()=>await $i("posts","readonly",i=>i.getAll()),keepPost:(i,t)=>$i("posts","readwrite",e=>e.put(t,i)),dropPost:i=>$i("posts","readwrite",t=>t.delete(i)),best:async()=>{const[i,t]=[await $i("best","readonly",e=>e.getAllKeys()),await $i("best","readonly",e=>e.getAll())];return new Map(i.map((e,n)=>[String(e),t[n]]))},keepBest:(i,t)=>$i("best","readwrite",e=>e.put(t,i)),scars:async i=>{const t=await $i("scars","readonly",e=>e.get(i));return t?gw(t):null},keepScars:(i,t)=>$i("scars","readwrite",e=>e.put(mw(t),i)),dropScars:()=>$i("scars","readwrite",i=>i.clear())},ed="acsy.",$t={get:(i,t)=>{try{return localStorage.getItem(ed+i)??t}catch{return t}},set:(i,t)=>{try{localStorage.setItem(ed+i,t)}catch{}}},Fi=KM($t.get("tally",""));let ns=$t.get("luggage","0")==="1",vu=!1;const pl=i=>ns||s0(Fi,i),Xe=i=>ns||ir(Fi,i),Zl=i=>{const t=i0(i);return ir(Fi,i)?`${t.how}: done.`:`${t.how}.${t.so?` So far: ${t.so(Fi[t.feat])}.`:""}`},nd=()=>`<ul class="kit">${Il.map(i=>`<li${Xe(i.gear)?"":' class="no"'}><b>${i.name}</b> ${i.what}.<br><small>${Zl(i.gear)}${ns&&!ir(Fi,i.gear)?" Out of the luggage for now.":""}</small></li>`).join("")}</ul>`,c0=()=>{const i=Number($t.get("dye",String(kl)));return yn[i]&&pl(i)?i:kl},Mw=i=>$t.set("dye",String(i));function ww(i,t=1){const e=YM(Fi,i,t);return vu=!0,e.length&&h0(),e}function h0(){vu&&(vu=!1,$t.set("tally",JSON.stringify(Fi)))}const Jl=i=>yn[i].does===4?"repeating-conic-gradient(#111 0 25%, #fff 0 50%) 0 0/22px 22px":`linear-gradient(90deg,${yn[i].bands.map((e,n)=>`#${e.toString(16).padStart(6,"0")} ${n*100/7}% ${(n+1)*100/7}%`).join(",")})`,bw=i=>{const t=Wp(i),e=`<b>${yn[i].name}</b>`;return t?s0(Fi,i)?`${e}. ${t.how}: done.`:`${e}. ${t.how}${t.so?`. So far: ${t.so(Fi[t.feat])}`:""}.${ns?" Out of the luggage for now.":""}`:`${e}. Everyone starts with it.`};function Sw(i,t,e){const n=Wc.filter(a=>s0(Fi,a)).length;i.innerHTML=`<div class="trails">${Wc.map(a=>`<button class="dye" data-dye="${a}" aria-label="${yn[a].name}${pl(a)?"":", not earned yet"}" aria-pressed="${a===t}" ${pl(a)?"":"data-shut"} style="background:${Jl(a)}"></button>`).join("")}</div><p class="earn" role="status">${n} of ${Wc.length} trails earned. Tap one to see how.</p>`;const s=i.querySelector(".earn");for(const a of i.querySelectorAll("[data-dye]"))a.onclick=()=>{const r=Number(a.dataset.dye);s.innerHTML=bw(r),pl(r)&&(Mw(r),i.querySelectorAll("[data-dye]").forEach(o=>o.setAttribute("aria-pressed",String(o===a))),e(r))}}const Ew=()=>{ns=!0};function Tw(i,t){const e=(n="")=>{i.innerHTML=ns?`<div class="row"><b>Presidential luggage</b><button type="button">Shut it</button></div><p role="status">${n||"Open: every trail, the pen, winding back, the guns and the invasions."}</p>`:`<form class="row"><label for="combo">Presidential luggage</label><input id="combo" type="text" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="combination"><button>Open</button></form><p role="status">${n}</p>`,ns?i.querySelector("button").onclick=()=>{ns=!1,$t.set("luggage","0"),t(),e()}:i.querySelector("form").onsubmit=s=>{s.preventDefault();const a=i.querySelector("input");if(!a.value.trim()){a.focus();return}if(a.value.replace(/[\s\-.,]/g,"")!=="12345"){i.querySelector("p").textContent="It stays shut.",a.select();return}a.blur(),ns=!0,$t.set("luggage","1"),t(),e("1, 2, 3, 4, 5? Amazing. Every trail and every toy is yours to try. Now go and change the combination on your own.")}};e()}function Aw(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function u0(i,t,e,n,s,a,r,o=.002){const c=2*Math.PI*Math.min(n,e*.45)/e,l=Math.exp(-1/(s*e/6.9)),h=2*l*Math.cos(c),u=-l*l,f=(1-l)*2,d=Math.max(1,Math.round(o*e)),g=Math.min(i.length-t,Math.round(s*e)+d);let v=0,m=0;for(let p=0;p<g;p++){const _=p<d?(r()*2-1)*(1-p/d):0,x=f*_+h*v+u*m;m=v,v=x,i[t+p]+=x*a}}function os(i,t,e,n,s,a,r,o=0){const c=Math.min(i.length-t,Math.round(n*e)),l=Math.max(1,Math.round(2e-4*e)),h=1-Math.exp(-2*Math.PI*Math.min(a,e*.45)/e),u=o>0?Math.exp(-2*Math.PI*o/e):0,f=Math.exp(-6.9/Math.max(1,n*e));let d=0,g=0,v=0,m=s;for(let p=0;p<c;p++){d+=h*(r()*2-1-d);let _=d;u&&(v=u*(v+_-g),g=_,_=v),i[t+p]+=_*m*(p<l?p/l:1),m*=f}}function xu(i,t,e,n,s,a,r,o){const c=Math.min(i.length-t,Math.round(a*1.6*e));for(let l=0;l<s.length;l++){const h=n*s[l];if(h>e*.45)continue;const u=2*Math.PI*h/e,f=o()*6.28,d=a/(1+l*.7),g=r/(1+l*.9),v=Math.exp(-1/(d*e)),m=2*v*Math.cos(u),p=v*v;let _=g*Math.sin(f),x=g*v*Math.sin(u+f);c>0&&(i[t]+=_),c>1&&(i[t+1]+=x);for(let y=2;y<c;y++){const b=m*x-p*_;_=x,x=b,i[t+y]+=b}}}function Ql(i,t=.9){let e=0;for(let s=0;s<i.length;s++)e=Math.max(e,Math.abs(i[s]));if(e>0)for(let s=0;s<i.length;s++)i[s]*=t/e;const n=Math.min(i.length>>2,96);for(let s=0;s<n;s++)i[s]*=s/n,i[i.length-1-s]*=s/n;return i}const Nn=(i,t,e)=>t*Math.pow(e/t,i());function*Xo(i,t,e,n,s,a,r,o=!1){const c=new Float32Array(Math.round(i*t));let l=0,h=0;for(;l<t;){++h%60===0&&(yield);const u=o?e:e*Math.exp(-l/n);if(l+=-Math.log(1-r()*.999)/Math.max(u,2),l>=t)break;const f=r(),d=f*f*f,g=Math.round(l*i);r()<.16?u0(c,g,i,Nn(r,s,Math.min(a,3e3)),.004+.006*r(),.3+.5*d,r,8e-4):os(c,g,i,.003+.012*r()+.03*d,.15+.85*d,Nn(r,s,a)*(1-.5*d),r,150),d>.4&&os(c,g,i,.03+.03*r(),.6*d,Nn(r,250,600),r)}if(!o)for(let u=0;u<3+Math.floor(r()*4);u++)os(c,Math.round(r()*.1*i),i,.04+.04*r(),1,Nn(r,300,900),r);return Ql(c)}function Rw(i,t){const e=new Float32Array(Math.round(i*.3)),n=1+Math.floor(t()*3);for(let s=0;s<n;s++){const a=Math.round(t()*.02*i);os(e,a,i,.002+.002*t(),1,14e3,t,300);for(let r=0;r<3+Math.floor(t()*3);r++)os(e,a+Math.round(t()*.006*i),i,.004+.01*t(),.5+.4*t(),Nn(t,2e3,12e3),t,200);u0(e,a,i,Nn(t,160,420),.015,.5,t,.001)}for(let s=0;s<30;s++)os(e,Math.round((.01+t()*.15)*i),i,.002+.004*t(),.25*t(),Nn(t,3e3,14e3),t,500);return Ql(e)}function*Cw(i,t){const e=new Float32Array(Math.round(i*.9));for(let a=0;a<2;a++)os(e,Math.round(t()*.01*i),i,.05+.03*t(),.25,Nn(t,300,700),t);for(let a=0;a<320;a++){a%40===0&&(yield);const r=.08*Math.pow(t(),1.5);os(e,Math.round(r*i),i,.002+.008*t(),(.2+.8*t()**2)*(1-r*6),Nn(t,2e3,16e3),t,600)}let n=.04,s=0;for(;n<.85&&(++s%40===0&&(yield),n+=-Math.log(1-t()*.999)/(300*Math.exp(-n/.2)+15),!(n>=.85));)t()<.07?xu(e,Math.round(n*i),i,Nn(t,2500,9e3),[1,2.32],.006+.01*t(),.1+.15*t(),t):os(e,Math.round(n*i),i,.002+.01*t(),.1+.5*t()**2,Nn(t,1500,14e3),t,400);return Ql(e)}function Pw(i,t){const e=new Float32Array(Math.round(i*.9)),n=Nn(t,160,340),s=.25+.3*t();return xu(e,0,i,n,[1,2.76,5.4,8.93],s,1,t),xu(e,0,i,n*1.007,[1,2.76,5.4],s*.8,.5,t),u0(e,0,i,Nn(t,1500,3e3),.02,.8,t,.001),Ql(e)}function*Lw(i,t){const n=Math.round(i*2.2),s=[new Float32Array(n),new Float32Array(n)],a=Math.exp(-6.9/2/i),r=Math.pow(.1,32/i/2.2);for(const o of s){let c=0,l=1,h=6e3,u=0;for(let g=0;g<n;g++)(g&31)===0&&(u=1-Math.exp(-2*Math.PI*h/i),h*=r,(g&16383)===0&&(yield)),c+=u*(t()*2-1-c),l*=a,o[g]=c*l*Math.min(1,g/(i*.012));for(let g=0;g<7;g++){const v=Math.round(Nn(t,.04,.48)*i);v<n&&(o[v]+=(.25+.35*t())*Math.exp(-v/i/.5)*(t()<.5?-1:1))}let f=0;for(let g=0;g<n;g++)f+=o[g]*o[g];const d=1/Math.sqrt(f||1);for(let g=0;g<n;g++)o[g]*=d}return s}function*kw(i,t=1){const e=Aw(t),n=function*(d,g){const v=[];for(let m=0;m<d;m++){const p=g();v.push(p instanceof Float32Array?p:yield*p),yield}return v},s=yield*Lw(i,e),a=yield*n(6,()=>Xo(i,.7,180,.15,1200,12e3,e)),r=yield*n(8,()=>Rw(i,e)),o=yield*n(6,()=>Xo(i,1.3,240,.3,400,7e3,e)),c=yield*n(4,()=>Cw(i,e)),l=yield*n(3,()=>Pw(i,e)),h=[yield*Xo(i,3.7,45,1,200,3e3,e,!0),yield*Xo(i,5.3,35,1,150,2400,e,!0)],u={rubble:o,gravel:a,crack:r,glass:c,metal:l,trickle:h,reverb:s};let f=0;for(const d of Object.values(u))for(const g of d)f+=g.byteLength;return{...u,bytes:f}}const Yc={stunt:{kind:"piston",cylinders:6,blades:3,turns:45,prop:45,loud:1,bright:2600},cessna:{kind:"piston",cylinders:4,blades:2,turns:42,prop:42,loud:.8,bright:1500},spitfire:{kind:"piston",cylinders:12,blades:4,turns:50,prop:24,loud:1.15,bright:3200},hornet:{kind:"jet",shaft:230,whine:2900,loud:1.1},jumbo:{kind:"fan",shaft:55,whine:2050,loud:1},triplane:{kind:"piston",cylinders:9,blades:2,turns:20,prop:20,loud:.95,bright:2100},warthog:{kind:"fan",shaft:118,whine:3300,loud:.9},blackbird:{kind:"jet",shaft:165,whine:2300,loud:1.2},raptor:{kind:"jet",shaft:205,whine:2700,loud:1.2},lightning:{kind:"jet",shaft:180,whine:2400,loud:1.25},felon:{kind:"jet",shaft:215,whine:2600,loud:1.2},darkstar:{kind:"jet",shaft:120,whine:1900,loud:1.3},concorde:{kind:"jet",shaft:150,whine:2500,loud:1.2},paper:{kind:"piston",cylinders:1,blades:1,turns:3,prop:3,loud:0,bright:100}},Kc=340,Iw=26,Ar=i=>1-i+2*i*Math.random();class Qs{constructor(t){this.ctx=t;const e=t,n=e.sampleRate,s=e.createDynamicsCompressor();s.threshold.value=-11,s.knee.value=8,s.ratio.value=12,s.attack.value=.003,s.release.value=.18,this.bus=e.createGain(),this.volume=this.volume_,this.bus.connect(s),s.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.bus),this.verb=e.createConvolver(),this.verb.normalize=!1,this.wet=e.createGain(),this.wet.gain.value=.55,this.wet.connect(this.verb),this.verb.connect(this.bus);const a=(p,_)=>{const x=e.createBuffer(1,Math.round(n*p),n);return _(x.getChannelData(0)),x};this.white=a(2.7,p=>{for(let _=0;_<p.length;_++)p[_]=Math.random()*2-1}),this.brown=a(4.1,p=>{let _=0,x=0;for(let b=0;b<p.length;b++)_=_*.998+(Math.random()*2-1)*.06,p[b]=_;const y=p[p.length-1]-p[0];for(let b=0;b<p.length;b++)p[b]-=y*b/p.length,x=Math.max(x,Math.abs(p[b]));for(let b=0;b<p.length;b++)p[b]/=x}),this.spit=a(3.3,p=>{let _=0;for(;_<p.length;){_+=Math.round(-Math.log(1-Math.random()*.999)*n*(Math.random()<.7?.004:.03));const x=Math.random()**2.2,y=Math.round(n*(.0012+.003*Math.random()));for(let b=0;b<y&&_+b<p.length;b++)p[_+b]+=x*(1-1.7*b/y)}}),this.curve=new Float32Array(1025);for(let p=0;p<1025;p++){const _=(p/512-1)*3;this.curve[p]=Math.tanh(_+.25)-Math.tanh(.25)}this.hull=e.createGain(),this.mouth=e.createBiquadFilter(),this.mouth.type="lowpass",this.mouth.Q.value=.3,this.side=e.createStereoPanner(),this.hull.gain.value=0,this.hull.connect(this.mouth).connect(this.side).connect(this.bus);const r=(p,_,x,y)=>{const b=this.loop(p),S=e.createBiquadFilter(),E=e.createGain();return S.type=_,S.frequency.value=x,S.Q.value=y,E.gain.value=0,b.connect(S).connect(E).connect(this.bus),{f:S,g:E}},o=r(this.white,"bandpass",500,.5),c=r(this.white,"highpass",3e3,.4);this.wind={...o,hiss:c.f,hg:c.g};const l=r(this.brown,"bandpass",230,.8),h=e.createGain(),u=e.createOscillator(),f=e.createGain();l.g.disconnect(),h.gain.value=.5,f.gain.value=.5,u.frequency.value=12,u.connect(f).connect(h.gain),u.start(),l.g.connect(this.bent(1)).connect(h).connect(this.bus),this.shake={g:l.g,lfo:u};const d=e.createOscillator(),g=e.createOscillator(),v=e.createBiquadFilter(),m=e.createGain();d.type=g.type="sawtooth",v.type="bandpass",v.Q.value=2,m.gain.value=0,d.connect(v),g.connect(v),v.connect(m).connect(this.bus),d.start(),g.start(),this.horn={a:d,b:g,g:m,f:v},this.steps=Qs.made?null:kw(n),Qs.made&&this.took(Qs.made)}bus;fx;verb;wet;white;brown;spit;curve;static made=null;steps;bank=null;mouth;hull;side;engine=null;wind;shake;horn;gun=null;firing=0;ends=[];spool=0;beeped=0;hornAt=0;mach=0;volume_=.7;get volume(){return this.volume_}set volume(t){this.volume_=t,this.bus.gain.setTargetAtTime(t*t*1.45,this.ctx.currentTime,.03)}loop(t){const e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}bent(t){const e=this.ctx.createGain(),n=this.ctx.createWaveShaper(),s=this.ctx.createGain();return e.gain.value=t,n.curve=this.curve,s.gain.value=.6,e.connect(n).connect(s),Object.assign(e,{connect:a=>s.connect(a)})}build(t){const e=this.ctx,n=Yc[t]??Yc.stunt,s=e.createGain(),a=[];s.gain.value=0,s.connect(this.hull);const r=(U=0)=>{const W=e.createGain();return W.gain.value=U,W},o=(U,W,X=.5)=>{const J=e.createBiquadFilter();return J.type=U,J.frequency.value=W,J.Q.value=X,J},c=(U,W)=>{const X=new Float32Array(U+1),J=new Float32Array(U+1);for(let ht=1;ht<=U;ht++){const Lt=W(ht),yt=Math.random()*6.283;X[ht]=Lt*Math.cos(yt),J[ht]=Lt*Math.sin(yt)}const ut=e.createOscillator();return ut.setPeriodicWave(e.createPeriodicWave(X,J)),ut.start(),a.push(ut),ut},l=U=>{const W=this.loop(U);return a.push(W),W},h=e.currentTime,u=(U,W,X,J=.06)=>U.setTargetAtTime(W,X,X<=h?5e-4:J);if(n.kind==="piston"){const U=n.cylinders,W=c(U*9,mt=>mt%U===0?(mt/U)**-.75:.2*Math.random()*(mt/U+.4)**-.6),X=c(U*9,mt=>mt%U===0?.6*(mt/U)**-.8:.16*Math.random()),J=o("lowpass",900),ut=this.bent(1.5),ht=r(.5);W.connect(ut),X.connect(ut),ut.connect(J),J.connect(ht).connect(s);const Lt=c(14,mt=>mt**-.6),yt=r(),Y=r(.35),Q=l(this.white),dt=o("bandpass",700),At=r();return Lt.connect(yt).connect(s),Lt.connect(r(.6)).connect(Y.gain),Q.connect(dt).connect(Y).connect(At).connect(s),{craft:t,out:s,stop:()=>a.forEach(mt=>mt.stop()),set:(mt,qt,re)=>{const D=(.62+.3*this.spool+.08*Math.min(1.5,mt.brisk))*qt,oe=n.turns/2*D,Nt=n.prop*n.blades*D;u(W.frequency,oe,re),u(X.frequency,oe*1.006,re),u(Lt.frequency,Nt,re),u(J.frequency,350+n.bright*this.spool**1.3,re),u(ht.gain,.2+.42*this.spool,re),u(yt.gain,.12+.2*this.spool,re),u(dt.frequency,500+700*this.spool,re),u(At.gain,.1+.3*this.spool,re),u(s.gain,.3*n.loud,re)}}}const f=n.kind==="jet",d=l(this.white),g=o("lowpass",500,.3),v=r(),m=l(this.brown),p=this.bent(2),_=r(),x=l(this.white),y=o("bandpass",2600,.6),b=r();d.connect(g).connect(v).connect(s),m.connect(p),p.connect(_),_.connect(s),x.connect(y).connect(b).connect(s);const S=c(48,U=>(.3+Math.random())*U**(f?-.9:-.45)),E=o("lowpass",f?1400:1100),A=r();S.connect(E).connect(A).connect(s);const w=e.createOscillator(),M=e.createOscillator(),R=r();w.connect(R),M.connect(R),R.connect(s),w.start(),M.start(),a.push(w,M);const P=l(this.brown),I=this.bent(3.2),F=r(),H=l(this.spit),N=o("bandpass",900,.35),z=r();return P.connect(I),I.connect(F),F.connect(s),H.connect(N).connect(z).connect(s),{craft:t,out:s,stop:()=>a.forEach(U=>U.stop()),set:(U,W,X)=>{const J=this.spool,ut=(.55+.45*J)*W;u(g.frequency,(f?420+1500*J*J:260+800*J*J)*W,X),u(v.gain,.08+.55*J*J,X),u(_.gain,.1+.26*J,X),u(y.frequency,2600*W,X),u(b.gain,.02+(f?.12:.05)*J,X),u(S.frequency,n.shaft*ut,X),u(A.gain,f?.035+.03*J:.12+.2*J*J,X),u(w.frequency,n.whine*ut,X),u(M.frequency,n.whine*1.013*ut,X),u(R.gain,(f?.014:.01)*(.5+J),X),u(F.gain,.42*U.burn,X,.12),u(z.gain,2.6*U.burn,X,.12);for(const ht of[d,m,P,H])u(ht.playbackRate,Math.max(.4,Math.min(2.4,W)),X);u(s.gain,.3*n.loud,X)}}}frame(t,e){const n=this.ctx,s=n.currentTime,a=(d,g,v=.06)=>d.setTargetAtTime(g,s,v);if(this.steps){const d=performance.now();do{const g=this.steps.next();if(g.done){this.steps=null,Qs.made=g.value,this.took(g.value);break}}while(performance.now()-d<3)}if(this.engine?.craft!==t.craft){const d=this.engine;d&&(d.out.gain.setTargetAtTime(0,s,.08),setTimeout(()=>{d.stop(),d.out.disconnect()},700)),this.engine=this.build(t.craft),this.spool=t.power,this.mach=t.mach}this.spool+=(t.power-this.spool)*(1-Math.exp(-e/.35));const r=Math.max(.55,Math.min(2,Kc/(Kc-Math.max(-260,Math.min(165,t.closing))))),o=Math.max(1,t.far/Math.max(1,t.near)),c=t.still?0:1;this.engine.set(t,r,s),a(this.hull.gain,c*(t.inside?.7:1.15/(.15+o**1.15*.85)),t.still?.12:.05),a(this.mouth.frequency,t.inside?1100:Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0))),.1),a(this.side.pan,Math.max(-.8,Math.min(.8,t.pan)),.05);const l=Math.min(2,t.brisk),h=o<4?1/o:.1;a(this.wind.f.frequency,260+t.speed*3.6),a(this.wind.g.gain,c*h*(t.inside?.24:.13)*l**1.8),a(this.wind.hiss.frequency,2500+t.speed*6),a(this.wind.hg.gain,c*h*.035*l**2.4);const u=Math.max(0,Math.min(1,(t.edge-.72)/.28)),f=Math.max(0,Math.min(1,(Math.abs(t.g)-3)/6));if(a(this.shake.g.gain,c*h*(.34*u+.24*f)),a(this.shake.lfo.frequency,9+7*u),this.warnings(t,u,c,s),this.shooting(t,c*h,s),c&&this.mach&&(t.mach-1)*(this.mach-1)<0&&Math.abs(t.mach-this.mach)<.2)for(const d of[0,.11])this.thump(s+d,70,26,.5,.9);this.mach=t.mach}shooting(t,e,n){const s=this.ctx,a=t.gun?t.fire??0:0,r=t.gun;if(!a&&!this.gun)return;if(r&&a&&this.gun?.rpm!==r.rpm){this.gun?.s.stop();const c=s.sampleRate,l=Math.max(2,Math.round(r.rpm/60)),h=Math.round(l/(r.rpm/60)*c),u=s.createBuffer(1,h,c),f=u.getChannelData(0),d=Math.cbrt(r.bite);let g=0;for(let y=0;y<l;y++){const b=Math.round((y+(Math.random()-.5)*.06)*h/l),S=Ar(.16),E=150/(.6+d)*Ar(.06),A=Math.round(c*(.03+.05*d));let w=0;for(let M=0;M<A;M++){const R=M/c;w+=(Math.random()*2-1-w)*(.95-.45*d),f[(b+M+h)%h]+=S*Math.min(1,M/12)*(w*Math.exp(-R/(.005+.008*d))+.22*Math.sin(6.283*E*R*(1-R*3))*Math.exp(-R/(.01+.014*d)))}}for(const y of f)g=Math.max(g,Math.abs(y));for(let y=0;y<h;y++)f[y]/=g;const v=s.createBufferSource(),m=this.bent(1.6),p=s.createBiquadFilter(),_=s.createGain(),x=s.createGain();v.buffer=u,v.loop=!0,p.type="lowpass",_.gain.value=0,x.gain.value=.35,v.connect(m),m.connect(p),p.connect(_).connect(this.fx),_.connect(x).connect(this.wet),v.start(),this.gun={rpm:r.rpm,s:v,g:_,f:p}}const o=this.gun;o.s.playbackRate.setTargetAtTime(Math.max(.3,a),n,.02),o.f.frequency.setTargetAtTime(t.inside?2600:9e3,n,.05),o.g.gain.setTargetAtTime(a*e*.95,n,a?.008:.012),this.firing=a?n:this.firing,!a&&n>this.firing+2&&(o.s.stop(),this.gun=null)}warnings(t,e,n,s){const a=Yc[t.craft]?.kind??"piston",r=this.horn,o=(l,h,u)=>{r.a.frequency.setTargetAtTime(l,s,.03),r.b.frequency.setTargetAtTime(h,s,.03),r.f.frequency.setTargetAtTime(u,s,.03)},c=n&&e>.45;if(a==="piston")o(415*(1+.05*e),421,900),r.g.gain.setTargetAtTime(c?.12*e:0,s,.05);else{const l=a==="fan"?.045:.2-.1*e;o(a==="fan"?95:820,a==="fan"?141:826,a==="fan"?700:1300),c&&s>this.hornAt?(this.hornAt=s+l,r.g.gain.cancelScheduledValues(s),r.g.gain.setValueAtTime(a==="fan"?.3:.1,s),r.g.gain.setValueAtTime(0,s+l*.5)):c||r.g.gain.setTargetAtTime(0,s,.02)}n&&t.warn&&s>this.beeped&&(this.beeped=s+(t.warn>1?.24:.8),this.tone(s,t.warn>1?1180:780,.09,t.warn>1?.13:.08,"square"),t.warn===1&&this.tone(s+.13,780,.09,.08,"square"))}took(t){const e=this.ctx,n=a=>{const r=e.createBuffer(1,a.length,e.sampleRate);return r.copyToChannel(a,0),r};this.bank={rubble:t.rubble.map(n),gravel:t.gravel.map(n),crack:t.crack.map(n),glass:t.glass.map(n),metal:t.metal.map(n)};const s=e.createBuffer(2,t.reverb[0].length,e.sampleRate);t.reverb.forEach((a,r)=>s.copyToChannel(a,r)),this.verb.buffer=s}tone(t,e,n,s,a="sine",r=e,o=this.bus){const c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=a,c.frequency.setValueAtTime(e,t),r!==e&&c.frequency.exponentialRampToValueAtTime(r,t+n),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(s,t+.004),l.gain.exponentialRampToValueAtTime(s*.001,t+n),c.connect(l).connect(o),c.start(t),c.stop(t+n+.02)}thump(t,e,n,s,a,r=this.fx){const o=this.ctx.createOscillator(),c=this.ctx.createGain(),l=this.bent(1.6);o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(n,t+s),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+.006),c.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(c).connect(l),l.connect(r),o.start(t),o.stop(t+s+.02)}gust(t,e,n,s,a,r){const o=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();o.buffer=this.white,o.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,t),c.frequency.exponentialRampToValueAtTime(n,t+s),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(a,t+Math.min(.02,s*.1)),l.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(c).connect(l).connect(r),o.start(t,Math.random()*2),o.stop(t+s+.02)}play(t,e,n,s,a){const r=this.bank?.[t];if(!r)return;const o=this.ctx.createBufferSource(),c=this.ctx.createGain();o.buffer=r[Math.floor(Math.random()*r.length)],o.playbackRate.value=s*Ar(.18),c.gain.value=n,o.connect(c).connect(a),o.start(e)}place(t,e,n,s){const a=this.ctx,r=a.currentTime;if(this.ends=this.ends.filter(d=>d>r),this.ends.length>=Iw||t>5e3)return null;const o=r+Math.min(4,t/Kc),c=a.createGain(),l=a.createBiquadFilter(),h=a.createStereoPanner(),u=a.createGain(),f=1/(1+t/220);return this.ends.push(o+n),l.type="lowpass",l.frequency.value=Math.max(350,15e3*f**1.3),h.pan.value=Math.max(-.85,Math.min(.85,e)),c.gain.value=s*f,u.gain.value=Math.min(.9,.25+t/900),c.connect(l).connect(h).connect(this.fx),h.connect(u).connect(this.wet),{out:c,t:o}}hit(t,e,n){const s=Math.min(1.6,n/8),a=this.place(t,e,1.3,.55+.4*s);a&&(this.thump(a.t,120/(.7+s*.5),32,.35+.25*s,.42,a.out),this.gust(a.t,6e3,500,.3+.3*s,.8,a.out),this.play("crack",a.t,1.2,.9,a.out),this.play("glass",a.t+.02,1,.95,a.out),this.play("rubble",a.t+.05,1.5,1/(.8+s*.3),a.out))}land(t,e,n){const s=Math.min(2,n/14),a=this.place(t,e,.9,.3+.4*s);a&&(this.thump(a.t,85/(.8+s*.4),30,.3+.3*s,.4,a.out),this.play(Math.random()<.6?"rubble":"gravel",a.t,1.3,.95/(.8+.4*s),a.out))}fall(t,e){const n=this.place(t,e,5,1.3);if(n){this.tone(n.t,74,1.5,.16,"sawtooth",41,n.out),this.gust(n.t+.5,2600,260,4.4,1,n.out);for(let s=0;s<9;s++){const a=n.t+.3+s*.34*Ar(.4);this.play("rubble",a,1.5,.76,n.out),s%3===0&&this.thump(a,80,30,.7,.45,n.out),s%4===1&&this.play("metal",a,.35,.6,n.out)}}}crash(){const t=this.ctx.currentTime,e=this.place(0,0,2,1.25);e&&(this.thump(t,160,30,.9,.6,e.out),this.gust(t,9e3,160,1.5,.9,e.out),this.play("metal",t,.8,.75,e.out),this.play("glass",t+.03,.7,.9,e.out),this.play("metal",t+.16,.5,1.1,e.out),this.play("rubble",t+.1,.9,.8,e.out))}thunder(t,e){const n=this.place(Math.min(t,6e3)*.25,e,6,1.1);if(!n)return;const s=n.t+t/340*.6,a=Math.max(0,1-t/2500);a>.05&&this.gust(s,7e3,500,.5,.9*a,n.out);for(let r=0;r<7;r++){const o=s+.08+r*.42*Ar(.5);this.gust(o,420-r*30,60,1.5,.75*(1-r*.1),n.out),r%2===0&&this.thump(o,62,26,1.1,.35,n.out)}}pop(t,e){const n=this.place(t,e,.7,.9);n&&(this.tone(n.t,900,.5,.35,"square",90,n.out),this.gust(n.t,7e3,400,.45,.6,n.out),this.thump(n.t,130,40,.4,.8,n.out))}ring(t){const e=this.ctx.currentTime;if(t)for(const[n,s,a]of[[1046.5,.16,0],[2093,.06,0],[1568,.15,.07],[3136,.05,.07]])this.tone(e+a,n,.55,s);else this.tone(e,220,.35,.22,"triangle",140)}finish(t){const e=this.ctx.currentTime,n={gold:5,silver:4,bronze:3}[t]??2;[523.3,659.3,784,1046.5,1318.5].slice(0,n).forEach((s,a)=>{this.tone(e+a*.12,s,.9,.16,"triangle"),this.tone(e+a*.12,s*2,.6,.05)})}begin(){const t=this.ctx.currentTime;this.tone(t,523.3,.25,.14,"triangle"),this.tone(t+.11,784,.45,.14,"triangle")}earned(){const t=this.ctx.currentTime;[784,987.8,1174.7,1568,1975.5].forEach((e,n)=>this.tone(t+n*.06,e,.8,.09))}}class tc{constructor(t,e){this.volume=t,this.loud=e;const n=()=>{if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:"interactive"}),this.sound=new Qs(this.ctx),this.sound.volume=this.volume}catch{return}this.session()}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})};for(const s of["pointerup","touchend","click","keydown"])window.addEventListener(s,n,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}sound=null;ctx=null;static hasSwitch=typeof navigator<"u"&&"audioSession"in navigator;session(){if(tc.hasSwitch)try{navigator.audioSession.type=this.loud?"playback":"ambient"}catch{}}set(t,e=this.loud){this.volume=t,this.loud=e,this.sound&&(this.sound.volume=t),this.session()}get state(){return this.ctx?.state??"none"}}const gi={name:60,by:24,message:280},yu=2,Jp=["race","trace","note"],Dw=1<<20,Cs=(i,t)=>[...String(i??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function f0(i){const t=new TextEncoder().encode(JSON.stringify([Jp.indexOf(i.kind),Cs(i.name,gi.name),Cs(i.by,gi.by),Cs(i.message,gi.message),i.dye,i.day,Cs(i.plane??"stunt",16),i.real?1:0,i.flight?LM(i.limits):0,...i.flight?[]:[i.at.lon,i.at.lat,i.at.alt]])),e=i.flight?B_(i.flight):new Uint8Array(0),n=new Uint8Array(3+t.length+e.length);return n[0]=yu,n[1]=t.length&255,n[2]=t.length>>8,n.set(t,3),n.set(e,3+t.length),Zp(n,{level:9})}function Uw(i){const t=l0(i,{out:new Uint8Array(Dw)}),e=t[0];if(e!==1&&e!==yu)throw new Error(`post: version ${e}, this game reads ${yu}`);const n=t[1]|t[2]<<8,s=JSON.parse(new TextDecoder().decode(t.subarray(3,3+n))),a=Jp[s[0]],r=e===1?6:9;if(!Array.isArray(s)||!a)throw new Error("post: not one");const o=a==="note"?null:H_(t.slice(3+n)),c=(h,u,f)=>{if(typeof h!="number"||!(h>=u&&h<=f))throw new Error("post: a number out of range");return h},l=o?Zn(o,0).at:{lon:c(s[r],-180,180),lat:c(s[r+1],-85,85),alt:c(s[r+2],-1e3,1e5)};return{id:Nw(i),kind:a,name:Cs(s[1],gi.name),by:Cs(s[2],gi.by),message:Cs(s[3],gi.message),dye:c(s[4],0,255),day:c(s[5],0,1e6),at:l,flight:o,plane:e===1?"stunt":Cs(s[6],16)||"stunt",real:e!==1&&s[7]===1,limits:e===1?null:kM(s[8],o)}}function Nw(i){let t=0xcbf29ce484222325n;for(const e of i)t=(t^BigInt(e))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const Qp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function Fw(i){let t="";for(let e=0;e<i.length;e+=3){const n=i[e]<<16|(i[e+1]??0)<<8|(i[e+2]??0),s=Math.min(3,i.length-e);for(let a=0;a<=s;a++)t+=Qp[n>>18-6*a&63]}return t}function Ow(i){const t=new Uint8Array(Math.floor(i.length*3/4));let e=0,n=0,s=0;for(const a of i){const r=Qp.indexOf(a);if(r<0)throw new Error("link: a letter that is not ours");e=(e<<6|r)&16777215,n+=6,n>=8&&(n-=8,t[s++]=e>>n&255)}return t}const tm="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",id=[{name:"usgs",most:16,url:(i,t,e)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${i}/${e}/${t}`},{name:"s2",most:14,url:(i,t,e)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${i}/${e}/${t}.jpg`}],zw=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function Bw(i,t,e){const n=2**i,s=es((t+.5)/n),a=jn((e+.5)/n);return i>=8&&zw.some(([r,o,c,l])=>s>r&&s<c&&a>o&&a<l)}class em{constructor(t,e=0){this.renderer=t,this.from=e;const n=new ia(new Uint8Array([92,98,86,255]),1,1);n.colorSpace=Dn,n.needsUpdate=!0,this.grey={key:"grey",tex:n,users:1,z:0,x:0,y:0,at:()=>[0,0,1]}}had=new Map;grey;async get(t,e,n){for(const s of t>=this.from&&Bw(t,e,n)?id:id.slice(1)){const a=Math.max(0,t-s.most),r=await this.one(s,t-a,e>>a,n>>a);if(r)return r.users++,r}return this.grey}one(t,e,n,s){const a=`${t.name}/${e}/${n}/${s}`;let r=this.had.get(a);return r||this.had.set(a,r=(async()=>{for(let o=0;o<3;o++)try{const c=await fetch(t.url(e,n,s));if(c.status===404||c.status===400)return null;if(!c.ok)throw new Error(String(c.status));const l=await createImageBitmap(await c.blob()),h=new Mn(l);return h.flipY=!1,h.colorSpace=Dn,h.wrapS=h.wrapT=As,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=ts,h.needsUpdate=!0,{key:a,tex:h,users:0,z:e,x:n,y:s,at:(u,f,d)=>{const g=2**(u-e);return[f/g-n,d/g-s,1/g]}}}catch{await new Promise(c=>setTimeout(c,500*(o+1)))}return null})()),r}release(t){t===this.grey||--t.users>0||(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const Li=Math.PI/180,ki=(i,t)=>{const e=Math.cos(t*Li);return[e*Math.sin(i*Li),Math.sin(t*Li),e*Math.cos(i*Li)]},Yr=i=>({lon:Math.atan2(i[0],i[2])/Li,lat:Math.atan2(i[1],Math.hypot(i[0],i[2]))/Li}),Ps=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],aa=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},cn=(i,t)=>2*Math.asin(Math.min(1,Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2])/2)),_u=i=>((i+180)%360+360)%360-180,sd=1200;class Hw{lon=0;lat=0;h=2e7;w=1;tall=1;cx=.5;cy=.5;freeW=1;freeH=1;f=1;east=[1,0,0];north=[0,1,0];up=[0,0,1];size(t,e,n){this.w=t,this.tall=e,this.cx=n.x+n.w/2,this.cy=n.y+n.h/2,this.freeW=n.w,this.freeH=n.h,this.f=Math.max(t,e)*1.15}set(t){this.lon=_u(t.lon),this.lat=Math.max(-86,Math.min(86,t.lat)),this.h=Math.max(sd,Math.min(this.whole*1.15,t.h));const e=this.lon*Li,n=this.lat*Li;this.up=ki(this.lon,this.lat),this.east=[Math.cos(e),0,-Math.sin(e)],this.north=[-Math.sin(n)*Math.sin(e),Math.cos(n),-Math.sin(n)*Math.cos(e)]}get spot(){return{lon:this.lon,lat:this.lat,h:this.h}}get whole(){const t=.45*Math.min(this.freeW,this.freeH);return Ee/(t/Math.hypot(t,this.f))-Ee}get scale(){return this.h/this.f}see(t){const e=this.h/Ee,n=[t[0]-this.up[0],t[1]-this.up[1],t[2]-this.up[2]],s=e-Ps(n,this.up),a=Ps(t,this.up)>1/(1+e);return{x:this.cx+this.f*Ps(n,this.east)/s,y:this.cy-this.f*Ps(n,this.north)/s,front:a}}under(t,e){const n=(t-this.cx)/this.f,s=-(e-this.cy)/this.f,a=this.h/Ee,r=1+n*n+s*s,o=1+a,c=o*o-r*a*(2+a);if(c<0)return null;const l=a*(2+a)/(o+Math.sqrt(c)),h=a-l;return aa([0,1,2].map(u=>this.up[u]+this.up[u]*h+l*(n*this.east[u]+s*this.north[u])))}drag(t,e){const n=this.scale/Ee/Li,s=Math.max(.15,Math.cos(this.lat*Li));this.set({lon:this.lon-(e[0]-t[0])*n/s,lat:this.lat+(e[1]-t[1])*n,h:this.h})}zoom(t,e=this.cx,n=this.cy){const s=this.under(e,n);if(this.set({...this.spot,h:this.h*t}),!!s)for(let a=0;a<2;a++){const r=this.see(s);r.front&&Math.hypot(r.x-e,r.y-n)<this.freeW&&this.drag([r.x,r.y],[e,n])}}fit(t,e=sd*2){const n=t.reduce((c,l)=>[c[0]+l[0],c[1]+l[1],c[2]+l[2]],[0,0,0]);if(!t.length||Math.hypot(...n)<1e-6)return{...this.spot,h:this.whole};let s=aa(n);for(let c=0;c<24;c++){const l=t.reduce((h,u)=>cn(s,u)>cn(s,h)?u:h);s=aa([s[0]+(l[0]-s[0])/(c+2),s[1]+(l[1]-s[1])/(c+2),s[2]+(l[2]-s[2])/(c+2)])}const a=Math.min(1.2,Math.max(...t.map(c=>cn(s,c)))),r=.36*Math.min(this.freeW,this.freeH);return{...Yr(s),h:Math.max(e,Math.min(this.whole,Ee*(this.f*Math.sin(a)/r-(1-Math.cos(a)))))}}}function Gw(i,t,e){const s=ki(i.lon,i.lat),a=ki(t.lon,t.lat),r=cn(s,a),o=r*Ee,c=i.h,l=t.h,h=m=>{if(r<1e-9)return{lon:t.lon,lat:t.lat};if(r>3.1){const y=_u(t.lon-i.lon);return{lon:_u(i.lon+y*m),lat:i.lat+(t.lat-i.lat)*m}}const p=Math.sin(r),_=Math.sin((1-m)*r)/p,x=Math.sin(m*r)/p;return Yr(aa([s[0]*_+a[0]*x,s[1]*_+a[1]*x,s[2]*_+a[2]*x]))},u=m=>m*m*(3-2*m),f=(m,p)=>({secs:Math.max(.45,Math.min(2.4,m*.42)),at:_=>{if(_>=1)return{...t};const[x,y]=p(u(Math.max(0,_))*m);return{...h(x),h:Math.min(Math.max(e,c,l),y)}}});if(o<Math.min(c,l)*.02){const m=Math.abs(Math.log(l/c))/1.4,p=l<c?-1:1;return f(m,_=>[m?_/m:1,c*Math.exp(p*1.4*_)])}const d=1.4**4*o*o,g=-Math.asinh((l*l-c*c+d)/(2*c*1.4*1.4*o)),v=-Math.asinh((l*l-c*c-d)/(2*l*1.4*1.4*o));return f((v-g)/1.4,m=>[Math.max(0,Math.min(1,c/(1.4*1.4)*(Math.cosh(g)*Math.tanh(1.4*m+g)-Math.sinh(g))/o)),c*Math.cosh(g)/Math.cosh(1.4*m+g)])}function Vw(i,t){const e=new Int32Array(i.length),n=new Map,s=Math.max(t,1e-9),a=(r,o,c)=>`${r},${o},${c}`;return i.forEach((r,o)=>{const[c,l,h]=r.map(d=>Math.floor(d/s));let u=-1,f=t;for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(const m of n.get(a(c+d,l+g,h+v))??[]){const p=cn(r,i[m]);p<f&&(f=p,u=m)}if(e[o]=u<0?o:u,u<0){const d=a(c,l,h),g=n.get(d);g?g.push(o):n.set(d,[o])}}),e}function Ww(i,t,e){let n=1/0;for(let s=2;s<e.length;s+=2){const a=e[s-2],r=e[s-1],o=e[s]-a,c=e[s+1]-r,l=Math.max(0,Math.min(1,((i-a)*o+(t-r)*c)/(o*o+c*c||1)));n=Math.min(n,Math.hypot(i-a-o*l,t-r-c*l))}return n}const ad=150,qw=10,$w=16,rd=[.065,.122,.23],Xw=[1,1,1],Yw=Bt+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; in vec2 uv; out vec2 vU; out vec3 vN;
void main() { vU = uv; vN = normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,Kw=Bt+`
uniform sampler2D uMap; uniform vec3 uPart, uFlat, uUp; uniform float uA, uHas, uHigh; in vec2 vU; in vec3 vN; out vec4 o;
void main() {
  vec3 c = uFlat; if (uHas > 0.5) { c = texture(uMap, clamp(uPart.xy + vU * uPart.z, 0.002, 0.998)).rgb; c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  c = pow(c, vec3(0.88)); c *= 1.0 - 0.14 * c * c; vec3 n = normalize(vN), v = normalize(uUp * (1.0 + uHigh) - n); float rim = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, vec3(0.42, 0.66, 0.95), (0.06 + 0.6 * pow(rim, 3.0)) * smoothstep(0.02, 0.6, uHigh));
  o = vec4(c, uA);
}`,jw=Bt+`
uniform vec3 uUp, uEast, uNorth; uniform vec4 uLens; uniform float uHigh; out vec4 o;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main() {
  vec2 a = vec2(gl_FragCoord.x - uLens.x, gl_FragCoord.y - uLens.y) / uLens.z; vec3 d = normalize(a.x * uEast + a.y * uNorth - uUp);
  float off = length(cross(uUp * (1.0 + uHigh), d)); vec3 c = mix(vec3(0.02, 0.035, 0.08), vec3(0.05, 0.1, 0.2), exp(-max(off - 1.0, 0.0) * 2.5));
  c += vec3(0.32, 0.6, 1.0) * 0.75 * exp(-max(off - 1.0, 0.0) * 42.0);
  vec3 g = d * 90.0, n = floor(g); float s = h31(n + 200.0); c += step(0.988, s) * (1.0 - smoothstep(0.0, 0.22, length(fract(g) - 0.5))) * (0.35 + 0.65 * h31(n + 71.0));
  o = vec4(c, 1.0);
}`;class Zw{scene=new iu;camera=new $n;images;pieces=new Map;under=[];sky;asking=0;tick=0;gone=!1;slack=1;busy=!0;constructor(t){this.images=new em(t,13),this.camera.matrixAutoUpdate=!1,this.sky=new We({glslVersion:ze,vertexShader:Bt+"in vec3 position; void main() { gl_Position = vec4(position.xy, 0.5, 1.0); }",fragmentShader:jw,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new B},uEast:{value:new B},uNorth:{value:new B},uLens:{value:new Qt},uHigh:{value:1}}});const e=new jt(new dr(2,2),this.sky);e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e);for(const[n,s,a]of[[-90,-84.9,Xw],[-85.1,90,rd]]){const r=od(-180,180,c=>n+(s-n)*c,64,48,[0,0,0]),o=new jt(r,this.material(a));o.renderOrder=-5,o.frustumCulled=!1,this.under.push(o),this.scene.add(o)}}material(t,e,n=0,s=0,a=0){return new We({glslVersion:ze,vertexShader:Yw,fragmentShader:Kw,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:e?.tex??null},uHas:{value:e?1:0},uPart:{value:new B(...e?.at(n,s,a)??[0,0,1])},uFlat:{value:new B(...t)},uUp:{value:new B},uA:{value:1},uHigh:{value:1}}})}piece(t,e,n){const s=`${t}/${e}/${n}`,a=this.pieces.get(s);if(a)return a;const r=2**t,o=es(e/r),c=es((e+1)/r),l=jn(n/r),h=jn((n+1)/r),u=ki((o+c)/2,(l+h)/2),f={key:s,z:t,x:e,y:n,mid:u,round:t<2?Math.PI:Math.max(...[[o,l],[c,l],[o,h],[c,h]].map(([d,g])=>cn(u,ki(d,g)))),mesh:null,mat:null,image:null,a:0,seen:0,asked:!1};return this.pieces.set(s,f),f}wanted(t,e){const n=[],s=t.h/Ee,a=Math.acos(1/(1+s)),r=[t.up[0]*(1+s),t.up[1]*(1+s),t.up[2]*(1+s)],o=l=>{if(cn(l.mid,t.up)-l.round>a)return!1;if(l.round>.7)return!0;const h=[l.mid[0]-t.up[0],l.mid[1]-t.up[1],l.mid[2]-t.up[2]],u=Ps(h,t.east)*t.f,f=Ps(h,t.north)*t.f,d=s-Ps(h,t.up);return u+t.cx*d>-l.round*Math.hypot(t.f,t.cx)&&(t.w-t.cx)*d-u>-l.round*Math.hypot(t.f,t.w-t.cx)&&t.cy*d-f>-l.round*Math.hypot(t.f,t.cy)&&f+(t.tall-t.cy)*d>-l.round*Math.hypot(t.f,t.tall-t.cy)},c=(l,h,u)=>{const f=this.piece(l,h,u);if(!o(f))return;const d=[r[0]-f.mid[0],r[1]-f.mid[1],r[2]-f.mid[2]],g=Math.hypot(...d),v=l<3?1:Math.max(.3,Math.min(1,Ps(f.mid,d)/g+f.round)),m=2*Math.PI*Math.sqrt(1-Math.min(.999,f.mid[1]**2))/2**l/256,p=t.f*e*m*v/Math.max(s,g-f.round);if(l<2||l<$w&&p>1.9*this.slack)for(let _=0;_<4;_++)c(l+1,h*2+(_&1),u*2+(_>>1));else n.push(f)};return c(0,0,0),n}ask(t){t.asked=!0,this.asking++,this.images.get(t.z,t.x,t.y).then(e=>{if(this.asking--,this.busy=!0,this.gone){this.images.release(e);return}const n=2**t.z,s=Math.max(8,64>>t.z),a=t.y/n,r=t.mat=this.material(rd,e,t.z,t.x,t.y);t.image=e,t.mesh=new jt(od(es(t.x/n),es((t.x+1)/n),o=>jn(a+(1-o)/n),s,s,t.mid),r),t.mesh.renderOrder=t.z,t.mesh.frustumCulled=!1,t.mesh.visible=!1,this.scene.add(t.mesh)})}drop(t){t.mesh&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose(),this.images.release(t.image)),this.pieces.delete(t.key)}update(t,e,n){const s=++this.tick,a=this.wanted(t,e);this.slack=Math.max(1,Math.min(4,this.slack*(a.length>90?1.1:a.length<60?.97:1)));const r=new Set(a),o=new Set,c=(m,p)=>{for(let _=m.z-1,x=m.x>>1,y=m.y>>1;_>=0;_--,x>>=1,y>>=1){const b=this.pieces.get(`${_}/${x}/${y}`);if(b&&p(b))return}};this.busy=!1;const l=a.filter(m=>!m.asked).sort((m,p)=>m.z-p.z||cn(m.mid,t.up)-cn(p.mid,t.up));for(const m of l){if(this.asking>=qw)break;this.ask(m)}this.asking&&(this.busy=!0);for(const m of a)m.seen=s,(!m.mesh||m.a<1)&&c(m,p=>p.mesh?(o.add(p),p.seen=s,p.a>=1):!1);for(const m of this.pieces.values()){if(!m.mesh){!m.asked&&s-m.seen>2&&this.pieces.delete(m.key);continue}let p=r.has(m)||o.has(m)?1:0,_=p===1;if(!_){let x=null;c(m,b=>r.has(b)?(x=b,!0):!1);const y=x;y&&(p=y.mesh&&y.a>=1?0:1,_=m.a>0)}_&&m.a!==p&&(m.a=p>m.a?Math.min(1,m.a+n*4):Math.max(0,m.a-n*4),this.busy=!0),m.mesh.visible!==_&&(m.mesh.visible=_),_&&(m.seen=s,m.mat.uniforms.uA.value=m.a,this.put(m.mesh,m.mid,t))}const h=[...this.pieces.values()].filter(m=>m.mesh);if(h.length>ad){h.sort((m,p)=>m.seen-p.seen);for(const m of h.slice(0,h.length-ad))m.seen<s&&this.drop(m)}for(const m of this.under)this.put(m,[0,0,0],t);const u=this.sky.uniforms;u.uUp.value.set(...t.up),u.uEast.value.set(...t.east),u.uNorth.value.set(...t.north),u.uHigh.value=t.h/Ee,u.uLens.value.set(t.cx*e,(t.tall-t.cy)*e,t.f*e,0);const f=this.camera,d=Math.max(50,t.h*.05),g=t.h+2.2*Ee,v=d/t.f;return f.projectionMatrix.makePerspective(-t.cx*v,(t.w-t.cx)*v,t.cy*v,-(t.tall-t.cy)*v,d,g),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.matrix.makeBasis(jc(t.east),jc(t.north),jc(t.up)),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),this.busy}put(t,e,n){const s=n.h/Ee;t.position.set((e[0]-n.up[0]-n.up[0]*s)*Ee,(e[1]-n.up[1]-n.up[1]*s)*Ee,(e[2]-n.up[2]-n.up[2]*s)*Ee);const a=t.material.uniforms;a.uUp.value.set(...n.up),a.uHigh.value=s}get count(){let t=0;for(const e of this.pieces.values())e.mesh&&t++;return t}dispose(){this.gone=!0;for(const t of[...this.pieces.values()])this.drop(t);for(const t of this.under)t.geometry.dispose(),t.material.dispose();this.sky.dispose()}}const jc=i=>new B(...i);function od(i,t,e,n,s,a){const r=(n+1)*(s+1),o=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*2),h=[];for(let f=0,d=0;f<=s;f++)for(let g=0;g<=n;g++,d++){const v=aa(ki(i+(t-i)*g/n,e(f/s)));for(let m=0;m<3;m++)o[d*3+m]=(v[m]-a[m])*Ee,c[d*3+m]=v[m];l[d*2]=g/n,l[d*2+1]=1-f/s,f<s&&g<n&&h.push(d,d+1,d+n+2,d,d+n+2,d+n+1)}const u=new ge;return u.setAttribute("position",new se(o,3)),u.setAttribute("normal",new se(c,3)),u.setAttribute("uv",new se(l,2)),u.setIndex(h),u}const Yo={all:{name:"All",keep:()=>!0},new:{name:"Not flown",keep:(i,t)=>i.course?!t:!i.found},mine:{name:"Yours",keep:i=>i.mine},notes:{name:"Notes",keep:i=>!i.course}},Zc=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),_s="#0d1b33",Rr="#fffaf0",Cr="#ffc42e",Jw=8,Qw=40,tb='600 13px "Avenir Next","Futura","Century Gothic","Trebuchet MS",system-ui,sans-serif',ld=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ko=i=>i.post.name||(i.found||i.mine?i.post.message:"")||"A note, not found yet";class eb{constructor(t,e,n,s,a={}){this.root=t,this.renderer=e,this.picture=n,this.do_=s,t.innerHTML=`<canvas id="atlas"></canvas><header><h2>Trails</h2><div id="sift" role="group" aria-label="Show"></div><button id="shut" aria-label="Close the map">✕</button></header>
      <div id="zoom"><button data-z="in" aria-label="Nearer">+</button><button data-z="out" aria-label="Further">−</button><button data-z="all" aria-label="The whole Earth"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>${s.you()?'<button data-z="you" aria-label="Where you are"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l7 19-7-4-7 4z"/></svg></button>':""}</div><aside id="seen"></aside>`,t.hidden=!1,this.sky=t.querySelector("#atlas"),this.ctx=this.sky.getContext("2d"),this.list=t.querySelector("#seen"),this.ball=new Zw(e);const r=(h,u,f,d)=>{h.addEventListener(u,f,d),this.off.push(()=>h.removeEventListener(u,f,d))};r(window,"resize",()=>this.size()),r(document,"visibilitychange",()=>this.touch()),r(t.querySelector("#shut"),"click",()=>this.do_.back());for(const h of t.querySelectorAll("[data-z]"))h.onclick=()=>this.press(h.dataset.z);const o=this.sky;r(o,"pointerdown",h=>{try{o.setPointerCapture(h.pointerId)}catch{}this.held.size||(this.went=0),this.held.set(h.pointerId,[h.clientX,h.clientY]),this.trip=null,this.slide=[0,0]}),r(o,"pointermove",h=>this.move(h)),r(o,"pointerup",h=>this.lift(h,!0)),r(o,"pointercancel",h=>this.lift(h,!1)),r(o,"lostpointercapture",h=>this.lift(h,!1)),r(o,"wheel",h=>{h.preventDefault(),this.trip=null,this.orb.zoom(Math.exp(Math.max(-.5,Math.min(.5,h.deltaY*(h.deltaMode?30:1)*(h.ctrlKey?.01:.0016)))),h.clientX,h.clientY),this.touch()},{passive:!1}),this.reload(),this.size();const c=s.you()?.at??null,l=this.marks.find(h=>h.id===a.to);this.orb.set(a.from??{lon:c?.lon??-30,lat:(c?.lat??40)*.75,h:this.orb.whole}),l?(this.chosen=l.id,this.go(this.orb.fit(l.line?ud(l):[l.own],4e3))):a.from&&this.go({lon:a.from.lon,lat:a.from.lat*.75,h:this.orb.whole})}orb=new Hw;ball;ctx;sky;list;marks=[];filter="all";chosen=null;pin=null;level=-99;trip=null;slide=[0,0];dirty=!0;still=0;listed="";closed=!1;held=new Map;went=0;tapped=null;off=[];ratio=2;touch(){this.dirty=!0,this.still=0}reload(){const t=new Map(this.marks.map(e=>[e.id,e]));this.marks=[...this.do_.all()].sort((e,n)=>Number(n.mine)-Number(e.mine)||(e.post.id<n.post.id?-1:1)).map((e,n)=>{const s=e.post.id,a=t.get(s);if(a)return a.t=e,a.lead=n,a;const r=ki(e.post.at.lon,e.post.at.lat),o=e.post.flight;let c=null,l=r,h=0;if(o){const u=Math.min(o.n,700);c=new Float64Array(u*3);for(let d=0;d<u;d++){const g=Math.round(d*(o.n-1)/Math.max(1,u-1));c.set(ki(o.lon[g],o.lat[g]),d*3)}const f=[0,0,0];for(let d=0;d<c.length;d++)f[d%3]+=c[d];l=aa(f);for(let d=0;d<u;d++)h=Math.max(h,cn(l,[c[d*3],c[d*3+1],c[d*3+2]]))}return{id:s,t:e,own:r,now:r,lead:n,line:c,mid:l,wide:h,long:o?F_(o):0,on:0,dot:0,name:0,n:1,px:c&&new Float64Array(c.length/3*2),at:{x:0,y:0,front:!1}}}),this.chosen&&!this.marks.some(e=>e.id===this.chosen)&&(this.chosen=null),this.level=-99,this.listed="",this.sift(),this.touch()}kept(t){return Yo[this.filter].keep(t.t,this.do_.best(t.id))}sift(){const t=this.root.querySelector("#sift");t.innerHTML=Object.keys(Yo).map(e=>{const n=this.marks.filter(s=>Yo[e].keep(s.t,this.do_.best(s.id))).length;return`<button data-f="${e}" aria-pressed="${e===this.filter}">${Yo[e].name} <i>${n}</i></button>`}).join("");for(const e of t.querySelectorAll("button"))e.onclick=()=>{this.filter=e.dataset.f,this.chosen=this.pin=null,this.level=-99,this.listed="",this.sift(),this.touch(),t.querySelector(`[data-f="${this.filter}"]`)?.focus({preventScroll:!0})}}size(){const t=innerWidth,e=innerHeight,n=t>=700,s=this.list.getBoundingClientRect(),a=this.root.querySelector("header").getBoundingClientRect().bottom;this.shut=[...this.root.querySelectorAll("#zoom button, header, #seen")].map(c=>{const l=c.getBoundingClientRect();return[l.left-4,l.top,l.right,l.bottom]}),this.ratio=this.renderer.getPixelRatio();const r=Math.min(devicePixelRatio,3);this.sky.width=Math.round(t*r),this.sky.height=Math.round(e*r);const o=this.orb.h/this.orb.whole;this.orb.size(t,e,n?{x:s.right,y:0,w:t-s.right,h:e}:{x:0,y:a,w:t,h:Math.max(120,s.top-a)}),this.orb.set({...this.orb.spot,h:Number.isFinite(o)&&o>.6?o*this.orb.whole:this.orb.h}),this.touch()}go(t,e=null){this.slide=[0,0],this.trip={v:Gw(this.orb.spot,t,this.orb.whole),t:0,then:e},this.touch()}press(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot;if(t==="in"||t==="out")this.go({...n,h:Math.max(1200,Math.min(e.whole,n.h*(t==="in"?.4:2.5)))});else if(t==="all")this.chosen=this.pin=null,this.listed="",this.go({lon:n.lon,lat:n.lat*.6,h:e.whole});else{const s=this.do_.you();s&&this.go({lon:s.at.lon,lat:s.at.lat,h:12e3})}}key(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot,s=Math.min(e.freeW,e.freeH)*.3*n.h/e.f/Ee/(Math.PI/180),a=Math.max(.15,Math.cos(n.lat*Math.PI/180));if(t==="Escape"||t==="KeyO")this.do_.back();else if(t==="Equal"||t==="NumpadAdd")this.press("in");else if(t==="Minus"||t==="NumpadSubtract")this.press("out");else if(t==="Digit0"||t==="Home")this.press("all");else if(/^Arrow/.test(t))this.go({lon:n.lon+(t==="ArrowRight"?s:t==="ArrowLeft"?-s:0)/a,lat:Math.max(-85,Math.min(85,n.lat+(t==="ArrowUp"?s:t==="ArrowDown"?-s:0))),h:n.h});else return!1;return!0}move(t){const e=this.held.get(t.pointerId);if(!e)return;const n=[t.clientX,t.clientY],s=[n[0]-e[0],n[1]-e[1]];if(this.held.size===1){if(this.went+=Math.hypot(...s),this.went>6){this.orb.drag(e,n);const a=Math.max(.004,(t.timeStamp-(this.moved_??0))/1e3);this.slide=[this.slide[0]*.5+s[0]/a*.5,this.slide[1]*.5+s[1]/a*.5]}}else{const a=[...this.held].find(([c])=>c!==t.pointerId)[1],r=Math.hypot(e[0]-a[0],e[1]-a[1]),o=Math.hypot(n[0]-a[0],n[1]-a[1]);this.went=99,this.orb.drag([(e[0]+a[0])/2,(e[1]+a[1])/2],[(n[0]+a[0])/2,(n[1]+a[1])/2]),this.orb.zoom(Math.max(20,r)/Math.max(20,o),(n[0]+a[0])/2,(n[1]+a[1])/2),this.slide=[0,0]}this.moved_=t.timeStamp,this.held.set(t.pointerId,n),this.touch()}moved_=null;lift(t,e){if(!this.held.delete(t.pointerId)||((t.timeStamp-(this.moved_??0)>60||this.held.size)&&(this.slide=[0,0]),!e||this.held.size||this.went>6))return;const n=t.clientX,s=t.clientY,a=this.tapped;if(this.tapped={t:t.timeStamp,x:n,y:s},a&&t.timeStamp-a.t<320&&Math.hypot(n-a.x,s-a.y)<30){this.tapped=null,this.pin=null,this.listed="";const r=this.orb.under(n,s);r&&this.go({...Yr(r),h:Math.max(1200,this.orb.h*.35)});return}this.tap(n,s)}tap(t,e){let n=null,s=26;this.pin=null;for(const a of this.marks)if(a.on>.5&&a.dot>.5&&a.at.front){const r=Math.hypot(a.at.x-t,a.at.y-e);r<s&&(s=r,n=a)}if(!n){s=16;for(const a of this.marks)if(a.px&&a.on>.5&&this.big(a)>.5){const r=Ww(t,e,a.px);r<s&&(s=r,n=a)}}if(n){const a=this.marks.filter(r=>this.marks[r.lead]===n&&this.kept(r));a.length>1&&this.apart_(a)?(this.chosen=null,this.listed="",this.go(this.orb.fit(a.map(r=>r.own)))):this.pick(n.id);return}this.chosen=null,this.pin=this.orb.under(t,e),this.level=-99,this.listed="",this.still=9,this.dirty=!0}apart_(t){return Math.max(...t.map(e=>cn(t[0].own,e.own)))*Ee>60}pick(t,e=!0){const n=this.marks.find(s=>s.id===t);n&&(this.chosen=t,this.pin=null,this.level=-99,this.listed="",e&&this.go(this.orb.fit(n.line?ud(n):[n.own],4e3)),this.still=9,this.touch(),this.still=9)}write(){const t=this.orb,e=innerWidth>=700,n=this.marks.filter(m=>this.kept(m)),s=this.do_.you(),a=n.filter(m=>{const p=t.see(m.own);return p.front&&Math.abs(p.x-t.cx)<t.freeW/2&&Math.abs(p.y-t.cy)<t.freeH/2}),r=m=>m.id===this.chosen?-1:cn(m.own,t.up);a.sort((m,p)=>r(m)-r(p));const o=this.marks.find(m=>m.id===this.chosen);o&&!a.includes(o)&&a.unshift(o);const c=a.slice(0,40),l=`${this.filter}|${this.chosen}|${this.pin?this.pin.join():""}|${c.map(m=>m.id).join()}|${a.length}|${e}|${a.length?"":n.length}`;if(l===this.listed)return;this.listed=l;const h=m=>{const{post:p,course:_}=m.t,x=this.do_.best(m.id),y=m.id===this.chosen,b=Os(p.plane).name,S=_&&x?_.medal(x):null,E=_?`${ul(m.long)} · ${this.do_.clock(_.par)} · ${p.kind}`:`A note, ${an(p.at.alt,10)} up`,A=p.limits?[p.limits.rings.length?`${p.limits.rings.length} rings`:"",p.limits.ceiling!==null?"a ceiling":"",p.limits.deck!==null?"a hard deck":""].filter(Boolean).join(", "):"";return`<li${y?' class="open"':""}><button class="row_" data-pick="${m.id}" aria-expanded="${y}"><i style="background:${_?Jl(yn[p.dye]?p.dye:0):`radial-gradient(circle at 50%,${_s} 1.7px,#0000 2.2px) 0 0/7px 26px repeat-x,${Cr}`}"></i><span><b>${Zc(Ko(m.t))}</b><small>${Zc(p.by||"someone")} · ${E}${x?` · <em class="${S}">your best ${this.do_.clock(x.seconds)}${S&&S!=="done"?`, ${S}`:""}</em>`:""}</small></span></button>${y?`<p>${[_?`Flown in the ${b}${p.real?", for real":""}`:"",A,s?`${ul(cn(m.own,ki(s.at.lon,s.at.lat))*Ee)} from you`:""].filter(Boolean).join(" · ")}</p><div class="acts"><button class="main" data-fly="${m.id}">${_?"Fly it":"Go there"}</button>${_?`<button data-watch="${m.id}">Watch</button>`:""}<button data-share="${m.id}">Share</button>${m.t.mine?`<button data-drop="${m.id}">Delete</button>`:""}</div>`:""}</li>`},u=m=>{const p=m.filter(x=>!x.t.course).length,_=m.length-p;return[_?`${_} ribbon${_===1?"":"s"}`:"",p?`${p} note${p===1?"":"s"}`:""].filter(Boolean).join(" and ")},f=a.length?null:n.reduce((m,p)=>!m||cn(p.own,t.up)<cn(m.own,t.up)?p:m,null),d=this.pin?Yr(this.pin):null;this.list.innerHTML=`${d?`<div class="spot"><p><b>${Math.abs(d.lat).toFixed(2)}° ${d.lat<0?"S":"N"}, ${Math.abs(d.lon).toFixed(2)}° ${d.lon<0?"W":"E"}</b></p><button class="main" id="there">Fly from here</button></div>`:""}<h3>${a.length?`${u(a)} in view`:n.length?"Nothing in view":"Nothing to show"}</h3>${f?`<p>The nearest is <button class="to" data-pick="${f.id}">${Zc(Ko(f.t))}</button>, ${ul(cn(f.own,t.up)*Ee)} away.</p>`:""}${n.length?"":`<p>${this.filter==="mine"?"You have kept none yet. Fly something, then press CON.":this.filter==="notes"?"No notes yet. Press YELL in the air to leave one.":"You have flown everything there is."}</p>`}<ul>${c.map(h).join("")}</ul>${a.length>40?`<p>And ${a.length-40} more. Go nearer to see them.</p>`:""}<p class="fine">The game’s own, yours, and those sent to you by link. Nobody else’s show up here yet.</p>`,(this.chosen||d)&&(this.list.scrollTop=0);const g=(m,p)=>this.list.querySelectorAll(`[data-${m}]`).forEach(_=>{_.onclick=()=>p(_.dataset[m],_)});g("pick",m=>{m===this.chosen?(this.chosen=null,this.level=-99,this.listed="",this.write(),this.touch()):this.pick(m),this.write(),this.list.querySelector(`[data-pick="${m}"]`)?.focus({preventScroll:!0})}),g("fly",m=>this.dive(m,()=>this.do_.fly(m))),g("watch",m=>this.dive(m,()=>this.do_.watch(m))),g("share",m=>this.do_.share(m)),g("drop",(m,p)=>{p.dataset.sure?(this.do_.drop(m),this.reload(),this.write()):(p.dataset.sure="1",p.textContent="Delete for good")});const v=this.list.querySelector("#there");v&&d&&(v.onclick=()=>this.go({...d,h:Math.min(this.orb.h,9e3)},()=>this.do_.from(d)))}dive(t,e){const n=this.marks.find(a=>a.id===t);if(!n)return;const s=Yr(n.own);this.go({...s,h:Math.min(this.orb.h,5e3)},e)}big(t){return t.line?ld(12,40,t.wide*Ee*2/this.orb.scale):0}frame(t,e=!1){if(this.closed)return;const n=this.orb;if(this.trip){const o=this.trip;if(o.t+=t/o.v.secs,n.set(o.v.at(Math.min(1,o.t))),this.dirty=!0,this.still=0,o.t>=1&&(this.trip=null,this.still=9,o.then?.(),this.closed))return}else if(!this.held.size&&Math.hypot(...this.slide)>6){n.drag([0,0],[this.slide[0]*t,this.slide[1]*t]);const o=Math.exp(-t*4.5);this.slide=[this.slide[0]*o,this.slide[1]*o],this.touch()}if(this.still+=t,this.still>.18&&!this.held.size&&this.write(),!this.dirty&&!this.ball.busy)return;this.dirty=!1;const s=Math.round(Math.log2(n.h)*2);if(s!==this.level){this.level=s;const o=this.marks.map((l,h)=>h).filter(l=>this.kept(this.marks[l])&&this.marks[l].id!==this.chosen),c=Vw(o.map(l=>this.marks[l].own),Math.min(.5,Qw*2**(s/2)/n.f/Ee));this.marks.forEach((l,h)=>{l.lead=h,l.n=1}),c.forEach((l,h)=>{this.marks[o[h]].lead=o[l],h!==l&&this.marks[o[l]].n++})}const a=1-Math.exp(-t*9),r=(o,c)=>{const l=o+(c-o)*a;return Math.abs(c-l)<.004?c:(this.dirty=!0,l)};this.marks.forEach((o,c)=>{const l=this.marks[o.lead],h=cn(o.now,l.own)*Ee/n.scale;o.on=r(o.on,this.kept(o)?1:0),h>.3?(o.now=aa([o.now[0]+(l.own[0]-o.now[0])*a,o.now[1]+(l.own[1]-o.now[1])*a,o.now[2]+(l.own[2]-o.now[2])*a]),this.dirty=!0):o.now=l.own,o.dot=r(o.dot,o.lead===c||h>3?1:0),o.at=n.see(o.now)}),this.ball.update(n,this.ratio,t),!e&&(this.picture.plain(this.ball.scene,this.ball.camera),this.draw(r))}draw(t){const e=this.ctx,n=this.orb,s=this.sky.width/n.w;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,n.w,n.tall),e.lineJoin=e.lineCap="round";for(const l of[...this.marks].sort((h,u)=>+(h.id===this.chosen)-+(u.id===this.chosen)))this.line(e,l);const a=this.do_.you();if(a){const l=n.see(ki(a.at.lon,a.at.lat));l.front&&(e.save(),e.translate(l.x,l.y),e.rotate(a.deg*Math.PI/180),e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fillStyle=Cr,e.strokeStyle=_s,e.lineWidth=2,e.stroke(),e.fill(),e.restore())}if(this.pin){const l=n.see(this.pin);e.strokeStyle=_s,e.lineWidth=6,e.beginPath(),e.arc(l.x,l.y,9,0,7),e.stroke(),e.strokeStyle=Cr,e.lineWidth=3,e.stroke()}const r=this.marks.filter((l,h)=>l.at.front&&l.lead===h&&l.on>.5).map(l=>[l.at.x-11,l.at.y-9,l.at.x+11,l.at.y+9]).concat(this.shut),o=l=>!r.some(h=>h[0]<l[2]&&l[0]<h[2]&&h[1]<l[3]&&l[1]<h[3]);e.font=tb,e.textBaseline="middle";const c=this.marks.map((l,h)=>({m:l,i:h})).sort((l,h)=>+(h.m.id===this.chosen)-+(l.m.id===this.chosen)||h.m.n-l.m.n);for(const{m:l,i:h}of c){if(l.on<.01||!l.at.front){l.name&&(l.name=0);continue}const{x:u,y:f}=l.at,d=l.n>1?14:Jw,g=Ko(l.t),v=l.n>1?`${cd(g)} and ${l.n-1} more`:cd(g);let m=null;if(l.lead===h&&this.kept(l)){const _=e.measureText(v).width,x=[d+6,0],y=[-d-6-_,0],b=[-_/2,-d-13],S=[-_/2,d+13];let E=[x,y,S,b];if(this.big(l)>.3){const A=n.see(l.mid);E=A.x>u?[y,A.y>f?b:S]:[x,A.y>f?b:S]}for(const[A,w]of E){const M=u+A,R=f+w,P=[M-3,R-9,M+_+3,R+9];if(M>6&&M+_<n.w-6&&o(P)){m=[A,w],r.push(P);break}}}l.name=t(l.name,m===null?0:1),m!==null&&this.sat.set(l.id,[...m,v]);const p=this.sat.get(l.id);l.name>.01&&p&&(e.globalAlpha=l.name*l.on,e.lineWidth=4,e.strokeStyle="rgba(13,27,51,.85)",e.strokeText(p[2],u+p[0],f+p[1]),e.fillStyle=Rr,e.fillText(p[2],u+p[0],f+p[1])),e.globalAlpha=l.on*l.dot,this.spot(e,l,u,f,d),e.globalAlpha=1}}shut=[];sat=new Map;spot(t,e,n,s,a){const r=e.id===this.chosen;if(t.beginPath(),t.arc(n,s,a+2,0,7),t.fillStyle=_s,t.fill(),e.n>1){t.beginPath(),t.arc(n,s,a,0,7),t.fillStyle=Rr,t.fill(),t.fillStyle=_s,t.textAlign="center",t.fillText(String(e.n),n,s+.5),t.textAlign="left";return}if(e.t.course){const o=yn[e.t.post.dye]??yn[0];t.save(),t.beginPath(),t.arc(n,s,a,0,7),t.clip(),o.bands.forEach((c,l)=>{t.fillStyle=hd(o.does===4?l%2?1118481:16777215:c),t.fillRect(n-a+l*2*a/7,s-a,2*a/7+.5,2*a)}),t.restore()}else{t.beginPath(),t.arc(n,s,a,0,7),t.fillStyle=Cr,t.fill(),t.fillStyle=_s;for(const o of[-3.5,0,3.5])t.beginPath(),t.arc(n+o,s,1.2,0,7),t.fill()}t.beginPath(),t.arc(n,s,a,0,7),t.lineWidth=r?3:1.6,t.strokeStyle=r?Cr:Rr,t.stroke()}line(t,e){const n=this.orb,s=this.big(e)*e.on,a=e.line,r=e.px;if(!a||!r||s<.01)return;const o=n.see(e.mid),c=e.wide*Ee/n.scale+30;if(!o.front||o.x+c<0||o.x-c>n.w||o.y+c<0||o.y-c>n.tall){r.fill(1e6);return}const l=e.t.post.flight,h=[],u=a.length/3,f=[];for(let A=0;A<a.length;A+=3){const w=n.see([a[A],a[A+1],a[A+2]]);r[A/3*2]=w.x,r[A/3*2+1]=w.y;const M=f.length;(!M||A===a.length-3||Math.hypot(w.x-f[M-2],w.y-f[M-1])>2.5)&&(f.push(w.x,w.y),h.push(l.ink?I_(l,Math.round(A/3*(l.n-1)/Math.max(1,u-1)),e.t.post.dye):e.t.post.dye))}if(f.length<4)return;const d=f.length/2,g=e.id===this.chosen,v=3+4*ld(40,260,c*2)+(g?1.5:0),m=[];for(let A=0;A<d;A++){const w=Math.max(0,A-1),M=Math.min(d-1,A+1),R=f[M*2]-f[w*2],P=f[M*2+1]-f[w*2+1],I=Math.hypot(R,P)||1;m.push(-P/I,R/I)}const p=[];for(let A=0;A+1<d;A++){const w=h[A],M=p.at(-1);M&&M[2]===w?M[1]=A+1:p.push([A,A+1,w])}const _=(A,[w,M])=>{t.beginPath();for(let R=w;R<=M;R++){const P=f[R*2]+m[R*2]*A,I=f[R*2+1]+m[R*2+1]*A;R>w?t.lineTo(P,I):t.moveTo(P,I)}t.stroke()};t.globalAlpha=s,t.lineCap="butt";for(const A of p)if(A[2]!==Rs){t.strokeStyle=g?Rr:_s,t.lineWidth=v+(g?4:3),_(0,A);const w=yn[A[2]]??yn[0];w.does===4?(t.strokeStyle="#fff",t.lineWidth=v,_(0,A),t.strokeStyle="#111",t.setLineDash([v,v]),_(0,A),t.setLineDash([])):w.bands.forEach((M,R)=>{t.strokeStyle=hd(M),t.lineWidth=v/7+.5,_((R-3)*v/7,A)})}const x=f[d*2-2],y=f[d*2-1],b=m[d*2-1],S=-m[d*2-2],E=v+3;t.beginPath(),t.moveTo(x+b*E*1.5,y+S*E*1.5),t.lineTo(x-S*E,y+b*E),t.lineTo(x+S*E,y-b*E),t.closePath(),t.lineWidth=2,t.strokeStyle=_s,t.stroke(),t.fillStyle=Rr,t.fill(),t.globalAlpha=1,t.lineCap="round"}get state(){return{...this.orb.spot,whole:this.orb.whole,pieces:this.ball.count,busy:this.ball.busy||this.dirty||!!this.trip,chosen:this.chosen,dots:this.marks.filter((t,e)=>t.lead===e&&t.on>.5).map(t=>({id:t.id,name:Ko(t.t),n:t.n,...t.at,named:t.name,big:this.big(t)}))}}dispose(){this.closed=!0;for(const t of this.off)t();this.ball.dispose(),this.sky.width=this.sky.height=0,this.root.innerHTML="",this.root.hidden=!0}}const cd=i=>{const t=[...i];return t.length>26?`${t.slice(0,25).join("")}…`:i},hd=i=>`#${i.toString(16).padStart(6,"0")}`,ud=i=>{const t=[];for(let e=0;e<i.line.length;e+=15)t.push([i.line[e],i.line[e+1],i.line[e+2]]);return t},Mi=Math.PI/180,gn="#fffaf0",ni="#ffc42e",fd="#fffaf08c";function nb(i,t){const e=i.aero,n=Math.sqrt(2*e.mass*9.81/(1.225*e.area*(e.cl0+e.cla*e.stall*.93))),s=Math.max(El(i,300),El(i,i.high))*1.08;return t?{stall:n,normal:Math.min(i.start*1.25,s*.86),end:s}:{stall:i.arcade.stall,normal:i.arcade.full,end:i.arcade.boost*1.08}}const ib=i=>{const t=10**Math.floor(Math.log10(i/5)),e=i/5/t;return(e>5?10:e>2?5:e>1?2:1)*t},dd=i=>Math.atan(i/12)*2/Math.PI;class sb{constructor(t){this.canvas=t,this.g=t.getContext("2d")}now={speed:0,bank:0,pitch:0,alt:0,turn:0,ball:0,course:0,climb:0,mach:0};g;was=null;r=0;px=0;speeds={stall:0,normal:1,end:1};suit(t,e){this.speeds=nb(t,e),this.was=null}read(t,e){const n=this.now,s=Oe(t.q),a=Pn(t.q),r=fs(t.q),o=pa(t.q);n.speed=vo(t),n.alt=t.at.alt,n.course=o,n.climb=t.v[1],n.mach=t.real?.mach??n.speed/340,n.pitch=Math.asin(Math.max(-1,Math.min(1,s[1])))/Mi,n.bank=Math.atan2(-a[1],r[1])/Mi;const c=this.was===null||e<=0?n.turn:Math.max(-60,Math.min(60,((o-this.was+540)%360-180)/e)),l=1-Math.exp(-e*6);return this.was=o,n.turn+=(c-n.turn)*l,n.ball+=(Math.max(-1,Math.min(1,(t.real?.slip??0)/.2))-n.ball)*l,n}draw(){const t=this.now,e=this.canvas,n=e.clientWidth,s=Math.min(3,devicePixelRatio||1);if(!n)return;this.px!==n*s&&(this.px=n*s,e.width=Math.round(n*s),e.height=Math.round(e.clientHeight*s));const a=this.g,r=n/3,o=this.r=r/2-2;a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,n,e.clientHeight),a.textAlign="center",a.textBaseline="middle";const c=(l,h)=>{a.save(),a.translate(r*(l%3+.5),r*(Math.floor(l/3)+.5)),a.beginPath(),a.arc(0,0,o,0,7),a.fillStyle="#0d1b33cc",a.fill(),h(),a.beginPath(),a.arc(0,0,o,0,7),a.lineWidth=1.4,a.strokeStyle="#fffaf07a",a.stroke(),a.restore()};c(0,()=>this.speed(t)),c(1,()=>this.horizon(t)),c(2,()=>this.height(t)),c(3,()=>this.turning(t)),c(4,()=>this.heading(t)),c(5,()=>this.climb(t))}line(t,e,n,s,a,r){const o=this.g;o.beginPath(),o.moveTo(t,e),o.lineTo(n,s),o.lineWidth=a,o.lineCap="round",o.strokeStyle=r,o.stroke()}ray(t,e,n,s,a){const r=Math.sin(t*Mi)*this.r,o=-Math.cos(t*Mi)*this.r;this.line(r*e,o*e,r*n,o*n,s,a)}figure(t,e,n,s=""){const a=this.g,r=Math.max(9.5,this.r*.4);a.font=`700 ${r}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;const o=a.measureText(t).width+3;a.fillStyle="#0d1b33d9",a.fillRect(e-o/2,n-r*.52,o,r),a.fillStyle=gn,a.fillText(t,e,n),s&&(a.fillStyle=fd,a.font=`600 ${Math.max(6.5,r*.62)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`,a.fillText(s,e,n+r*.86))}hub(){const t=this.g;t.beginPath(),t.arc(0,0,2,0,7),t.fillStyle=gn,t.fill()}speed(t){const{stall:e,normal:n,end:s}=this.speeds,a=this.g,r=l=>-140+280*Math.min(1,l/s),o=(l,h,u)=>{a.beginPath(),a.arc(0,0,this.r*.9,(r(l)-90)*Mi,(r(h)-90)*Mi),a.lineWidth=this.r*.11,a.lineCap="butt",a.strokeStyle=u,a.stroke()};o(0,e,"#e5352b"),o(e,n,"#34c759"),o(n,s,ni);const c=ib(s*Br);for(let l=0;l<=s*Br;l+=c)this.ray(r(l/Br),.68,.82,1.2,gn);this.ray(r(t.speed),-.12,.76,1.8,gn),this.hub(),this.figure(String(Math.round(t.speed*Br)),0,this.r*.42,t.mach<.75?"kt":`M ${t.mach.toFixed(2)}`)}horizon(t){const e=this.g,n=this.r,s=n/26;e.save(),e.beginPath(),e.arc(0,0,n,0,7),e.clip(),e.rotate(-t.bank*Mi);const a=Math.max(-n*.86,Math.min(n*.86,t.pitch*s));e.fillStyle="#3f8fdc",e.fillRect(-n*2,-n*3,n*4,n*3+a),e.fillStyle="#8a5a34",e.fillRect(-n*2,a,n*4,n*3),this.line(-n*2,a,n*2,a,1.4,gn);for(let r=Math.round(t.pitch/10)-2,o=0;o<5;o++,r++)if(r){const c=r%2?.18:.34,l=(t.pitch-r*10)*s;Math.abs(l)<n*.75&&Math.abs(r)<10&&this.line(-n*c,l,n*c,l,1,"#fffaf0c0")}this.ray(0,.8,1,1.8,gn),e.restore();for(const r of[-60,-30,0,30,60])this.ray(r,.9,1,1.2,r?gn:ni);this.line(-n*.62,0,-n*.24,0,2.4,ni),this.line(n*.24,0,n*.62,0,2.4,ni),e.beginPath(),e.arc(0,0,1.8,0,7),e.fillStyle=ni,e.fill()}height(t){for(let e=0;e<10;e++)e!==5&&this.ray(e*36,.8,.95,e?1:1.8,gn);this.ray(t.alt*Oa/1e4*360,-.1,.46,3,ni),this.ray(t.alt*Oa/1e3*360,-.14,.78,1.7,gn),this.hub(),this.figure((Math.round(t.alt*Oa/10)*10).toLocaleString("en"),0,this.r*.44,"ft")}turning(t){const e=this.g,n=this.r,s=Math.max(-50,Math.min(50,t.turn/3*20));for(const o of[-1,1])this.ray(90*o,.82,.97,1.4,fd),this.ray(90*o+20*o,.82,.97,1.8,gn);e.save(),e.translate(0,-n*.1),e.rotate(s*Mi),this.line(-n*.66,0,n*.66,0,2.2,ni),this.line(0,0,0,-n*.24,2,ni),e.beginPath(),e.arc(0,0,n*.12,0,7),e.fillStyle=ni,e.fill(),e.restore();const a=n*.52;e.beginPath(),e.lineCap="round",e.moveTo(-n*.42,a-n*.05),e.quadraticCurveTo(0,a+n*.1,n*.42,a-n*.05),e.lineWidth=n*.27,e.strokeStyle="#fffaf045",e.stroke();for(const o of[-1,1])this.line(o*n*.14,a-n*.12,o*n*.14,a+n*.16,1,gn);const r=t.ball*.42;e.beginPath(),e.arc(r*n,a+n*(.03-.4*r*r),n*.105,0,7),e.fillStyle=gn,e.fill()}heading(t){const e=this.g,n=this.r;e.save(),e.rotate(-t.course*Mi),e.font=`700 ${Math.max(8,n*.32)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;for(let s=0;s<360;s+=30)s%90?this.ray(s,.78,.94,1,gn):(e.save(),e.rotate(s*Mi),e.fillStyle=s?gn:ni,e.fillText("NESW"[s/90],0,-n*.72),e.restore());e.restore(),e.beginPath(),e.moveTo(0,-n*.5),e.lineTo(-n*.12,-n*.3),e.lineTo(n*.12,-n*.3),e.closePath(),e.fillStyle=ni,e.fill(),this.figure(String(Math.round(t.course)%360).padStart(3,"0"),0,n*.06)}climb(t){for(const n of[-100,-30,-10,0,10,30,100])this.ray(-90+dd(n)*165,.78,.95,n?1.1:2,n?gn:ni);this.ray(-90+dd(t.climb)*165,-.12,.74,1.8,gn),this.hub();const e=Math.round(t.climb*Oa*60/100)/10;this.figure(`${e>0?"+":e<0?"−":""}${Math.abs(e)<10?Math.abs(e).toFixed(1):Math.round(Math.abs(e))}`,this.r*.4,-this.r*.08,"×1000")}}class ab{constructor(t,e,n,s,a={win:window,doc:document}){this.pad=t,this.knob=e,this.button=n,this.onOdd=s,this.win=a.win,this.doc=a.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const r of["touchstart","touchend","touchcancel"])this.doc.addEventListener(r,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),n.addEventListener("pointerdown",this.onStompDown),n.addEventListener("pointerup",this.onStompUp),n.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let e=0;e<t.touches.length;e++){const n=t.touches[e].target;if(n===this.pad||this.pad.contains(n))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const e=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(e)&&this.pad.releasePointerCapture(e)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const e=this.pad.getBoundingClientRect();let n=(t.clientX-(e.left+e.width/2))/this.radius,s=(t.clientY-(e.top+e.height/2))/this.radius;const a=Math.hypot(n,s);a>1&&(n/=a,s/=a),this.x=n,this.y=-s,this.knob.style.transform=`translate(${n*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}function rb(i,t,e){const n=(c,l)=>Math.sign(c)*Math.min(1,Math.abs(c))**l,s=Math.max(Math.abs(i),Math.abs(t)),a=Math.abs(i)>.5?Math.max(0,Math.min(1,(Math.abs(t/i)-.3)/.35)):1,r=Math.min(1,(Math.abs(i)-.5)/.3),o=1-Math.max(0,r)*(1-a);return[n(i*1.12,1.5),n(s?t*Math.hypot(i,t)/s:0,e?1.2:1.5)*o]}class jo{x=0;v=0;hold(t){return this.v=0,this.x=t}free(t,e=0){const n=this.x-e,s=this.v+Jc*n,a=Math.exp(-Jc*t);return this.v=(this.v-Jc*t*s)*a,this.x=e+(n+s*t)*a,Math.abs(this.x-e)<.003&&Math.abs(this.v)<.1&&(this.x=e,this.v=0),this.x}pad(t,e){return t*this.x<0||Math.abs(t)>=Math.abs(this.x)?this.hold(t):this.free(e,t)}}const Jc=16;class ob{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};onPad=()=>{};head=[0,0];pressed=[!1,!1];rolls=new jo;pulls=new jo;knob=[new jo,new jo];drawn="";constructor(t){const e=c=>t.querySelector(c);this.stick=new ab(e("#stick"),document.createElement("i"),document.createElement("button"));const n=e("#stick"),s=e("#knob"),a=(n.clientWidth/2||60)*.6;this.draw=()=>{const c=this.stick.sample(),[l,h]=c.confidence?[c.x,c.y]:[this.knob[0].x,this.knob[1].x],u=l||h?`translate(${(l*a).toFixed(1)}px, ${(-h*a).toFixed(1)}px)`:"";u!==this.drawn&&(s.style.transform=this.drawn=u)},this.slides(e("#rudder"),e("#lever"));const r=c=>/^(INPUT|TEXTAREA|SELECT)$/.test(c.target?.tagName??"");window.addEventListener("keydown",c=>{r(c)||c.metaKey||c.ctrlKey||c.altKey||(/^(Arrow|Space)/.test(c.code)&&c.preventDefault(),c.repeat||this.onKey(c.code),this.keys.add(c.code))}),window.addEventListener("keyup",c=>this.keys.delete(c.code));const o=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});for(const c of t.querySelectorAll("[data-hold]")){const l=c.dataset.hold;c.addEventListener("pointerdown",h=>{h.preventDefault(),this.held.add(l),c.classList.add("on");try{c.setPointerCapture(h.pointerId)}catch{}});for(const h of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(h,()=>{this.held.delete(l),c.classList.remove("on")});c.addEventListener("contextmenu",h=>h.preventDefault())}}slides(t,e){const n=(s,a,r)=>{let o=null;s.addEventListener("pointerdown",l=>{l.preventDefault(),o=l.pointerId,s.classList.add("on");try{s.setPointerCapture(o)}catch{}a(l,s.getBoundingClientRect())}),s.addEventListener("pointermove",l=>{l.pointerId===o&&a(l,s.getBoundingClientRect())});const c=()=>{o!==null&&(o=null,s.classList.remove("on"),r())};for(const l of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(l,h=>{h.pointerId===o&&c()});for(const l of["touchend","touchcancel"])window.addEventListener(l,h=>{[...h.touches].some(u=>s.contains(u.target))||c()});window.addEventListener("blur",c),s.addEventListener("contextmenu",l=>l.preventDefault())};n(t,(s,a)=>{const r=Math.max(-1,Math.min(1,((s.clientX-a.left)/a.width-.5)*2.5));this.foot=Math.sign(r)*Math.abs(r)**1.3},()=>{this.foot=0}),n(e,(s,a)=>{this.lever=Math.max(0,Math.min(1,1-(s.clientY-a.top-16)/(a.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),e.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};draw=()=>{};read(t){const e=(...p)=>p.some(_=>this.keys.has(_)),n=this.stick.sample(),s={...l_};let a=(e("ArrowRight","KeyD")?1:0)-(e("ArrowLeft","KeyA")?1:0),r=(e("ArrowUp","KeyW")?1:0)-(e("ArrowDown","KeyS")?1:0),o=(e("KeyE")?1:0)-(e("KeyQ")?1:0),c=(e("KeyC","Period")?1:0)-(e("KeyZ","Comma")?1:0),l=e("ShiftLeft","ShiftRight")||this.held.has("boost"),h=e("KeyX")||this.held.has("brake"),u=e("Space","KeyF")||this.held.has("fire");e("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),e("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7),d=!!n.confidence;let g=d||!!r;if(d){this.knob[0].hold(n.x),this.knob[1].hold(n.y);const[p,_]=rb(n.x,n.y,this.real);this.rolls.hold(p),this.pulls.hold(_)}else this.knob[0].free(t),this.knob[1].free(t);let v=!1;const m=[...navigator.getGamepads?.()??[]].find(p=>p?.connected);if(m){const p=(y=0)=>Math.abs(y)<.12?0:y,_=p(m.axes[0]),x=p(m.axes[1]);(_||x)&&!d&&(this.rolls.pad(_*.92,t),this.pulls.pad(-x,t),g=!!x,v=!0),c||=p(m.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((m.buttons[7]?.value??0)-(m.buttons[6]?.value??0))*t*.7))),o||=(m.buttons[5]?.pressed?1:0)-(m.buttons[4]?.pressed?1:0),l||=(m.buttons[7]?.value??0)>.3,h||=(m.buttons[6]?.value??0)>.3,u||=!!m.buttons[0]?.pressed}if(m){const p=_=>!!m.buttons[_]?.pressed;this.head=[(p(15)?1:0)-(p(14)?1:0),(p(12)?1:0)-(p(13)?1:0)],[[10,"cam"],[11,"ahead"]].forEach(([_,x],y)=>{p(_)&&!this.pressed[y]&&this.onPad(x),this.pressed[y]=p(_)})}if(!d&&!v)for(const[p,_]of[[this.rolls,a*.9],[this.pulls,r]])_?p.hold(p.x+(_-p.x)*f):p.free(t);if(a=this.rolls.x,r=g||!this.real?this.pulls.x:0,s.roll=o||Math.max(-1,Math.min(1,a)),s.pitch=this.pull?-r:r,s.yaw=c,s.throttle=this.throttle,s.boost=l,s.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((e("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(e("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const p=this.foot||c;this.feet+=(p-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),s.yaw=this.feet,s.throttle=this.lever,s.boost=!1,s.brake=e("KeyB")||this.held.has("brake")||!!m?.buttons[1]?.pressed}return s}}const nm="Place search: Nominatim, © OpenStreetMap contributors",lb=84.5,cb=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function hb(i){const t=cb.exec(i);if(!t)return null;const e=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),n=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(e)<=90&&Math.abs(n)<=180?{label:`${e.toFixed(4)}, ${n.toFixed(4)}`,lat:e,lon:n,wide:0}:null}let pd=0;async function ub(i){const t=hb(i);if(t)return[t];const e=Date.now(),n=Math.max(e,pd+1100);pd=n,n>e&&await new Promise(a=>setTimeout(a,n-e));const s=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`the place search answered ${s.status}`);return(await s.json()).map(a=>{const r=(a.boundingbox??[]).map(Number),o=Number(a.lat),c=r.length===4&&r.every(Number.isFinite)?Math.hypot((r[1]-r[0])*111320,(r[3]-r[2])*111320*Math.cos(o*Math.PI/180)):0;return{label:a.display_name,lat:o,lon:Number(a.lon),wide:c}}).filter(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lon))}function ec(){try{return JSON.parse($t.get("went","[]")).filter(i=>typeof i.label=="string"&&Number.isFinite(i.lat)&&Number.isFinite(i.lon))}catch{return[]}}function fb(i){$t.set("went",JSON.stringify([i,...ec().filter(t=>t.label!==i.label)].slice(0,4)))}const md=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],mi=Math.PI/180,Ka=Math.PI*2,Mu=i=>(i%Ka+Ka)%Ka;function im(i,t,e){const n=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(i),s=-Math.cos(t)*Math.sin(i),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(i);return{alt:Math.asin(Math.max(-1,Math.min(1,n))),az:Mu(Math.atan2(s,a)),hour:Mu(i+Math.PI)/Ka*24}}function sm(i){const t=i/864e5+24405875e-1-2451545,e=(280.46+.9856474*t)*mi,n=(357.528+.9856003*t)*mi,s=e+(1.915*Math.sin(n)+.02*Math.sin(2*n))*mi,a=(23.439-4e-7*t)*mi;return{ra:Math.atan2(Math.cos(a)*Math.sin(s),Math.cos(s)),dec:Math.asin(Math.sin(a)*Math.sin(s)),d:t}}function ml(i,t,e){const{ra:n,dec:s,d:a}=sm(i);return im(Mu((280.46062+360.98564737*a+e)*mi-n+Math.PI)-Math.PI,s,t*mi)}function Kr(i,t,e){return{...im((i-12)/24*Ka,e===void 0?0:sm(e).dec,(Math.abs(t)<5?t<0?-5:5:t)*mi),hour:i}}const gd=i=>[Math.sin(i.az)*Math.cos(i.alt),Math.sin(i.alt),-Math.cos(i.az)*Math.cos(i.alt)];function db(i){const t=Math.round(i.alt/mi),e=["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(i.az/Ka*8)%8];return t<-9?"night":t<=0?i.hour<12?"first light":"dusk":`sun ${t}° up in the ${e}`}function Zo(i,t,e,n){let s=12,a=n?24:0;if(Kr(s,t,e).alt<i*mi)return s;if(Kr(a,t,e).alt>i*mi)return a===24?23.99:a;for(let r=0;r<24;r++){const o=(s+a)/2;Kr(o,t,e).alt>i*mi?s=o:a=o}return(s+a)/2}const Es=[{name:"Lowest",sharp:.85,msaa:0,shades:0,shade:512,cloud:5,steps:10,shafts:0,bounce:0,reach:1700,plenty:.4,city:3800,drops:500},{name:"Low",sharp:1,msaa:2,shades:2,shade:768,cloud:4,steps:12,shafts:6,bounce:0,reach:2100,plenty:.6,city:4600,drops:900},{name:"Medium",sharp:1.25,msaa:4,shades:3,shade:1024,cloud:4,steps:16,shafts:9,bounce:1,reach:2500,plenty:.8,city:5200,drops:1600},{name:"High",sharp:1.6,msaa:4,shades:3,shade:1536,cloud:4,steps:22,shafts:14,bounce:.6,reach:2800,plenty:1,city:5600,drops:2600},{name:"Ultra",sharp:2,msaa:4,shades:3,shade:2048,cloud:3,steps:32,shafts:22,bounce:.35,reach:3200,plenty:1,city:6400,drops:4e3}];class pb{constructor(t,e=Es.length-1){this.level=t,this.most=e}frames=[];span=0;bad=0;good=0;burnt=Es.map(()=>-1e9);now=0;frame(t){if(t>400)return this.frames=[],this.span=0,this.level;if(this.frames.push(t),this.span+=t,this.now+=t/1e3,this.span<1500)return this.level;const e=[...this.frames].sort((s,a)=>s-a),n=e[Math.floor(e.length*.66)];return this.frames=[],this.span=0,n>27?(this.good=0,++this.bad>=(n>45?1:2)&&this.level>0&&(this.burnt[this.level]=this.now,this.level--,this.bad=0)):(this.bad=0,n<18.5?++this.good>=10&&this.level<this.most&&this.now-this.burnt[this.level+1]>180&&(this.level++,this.good=0):this.good=0),this.level}}const Ms=i=>({cover:0,base:1300,top:2300,thick:1,cirrus:.4,haze:1,fog:0,deep:90,rain:0,snow:0,storm:0,wind:6,wet:0,white:0,...i}),Dl=[{id:"clear",name:"Clear",w:Ms({})},{id:"fair",name:"Fair",w:Ms({cover:.4,top:2500,cirrus:.3})},{id:"broken",name:"Broken cloud",w:Ms({cover:.62,base:1100,top:2900,cirrus:.25,haze:1.3,wind:10})},{id:"overcast",name:"Overcast",w:Ms({cover:.96,base:900,top:2100,cirrus:0,haze:2.2,wind:8})},{id:"rain",name:"Rain",w:Ms({cover:1,base:700,top:2900,thick:1.3,cirrus:0,haze:5,rain:.75,wet:1,wind:11})},{id:"storm",name:"Thunderstorm",w:Ms({cover:.98,base:800,top:6500,thick:1.7,cirrus:0,haze:5,rain:1,storm:1,wet:1,wind:17})},{id:"snow",name:"Snow",w:Ms({cover:1,base:700,top:2300,thick:.9,cirrus:0,haze:9,snow:1,white:1,wind:5})},{id:"fog",name:"Low fog",w:Ms({cover:.12,base:1500,cirrus:.6,haze:1.6,fog:.0055,deep:75,wind:2,wet:.25})}],Qc=i=>({...(Dl.find(t=>t.id===i)??Dl[1]).w}),mb={wet:9,white:14,cover:7,base:9,top:9};function gb(i,t,e){for(const n of Object.keys(i)){const s=t[n]-i[n];i[n]=Math.abs(s)<1e-6?t[n]:i[n]+s*(1-Math.exp(-e/(mb[n]??5)))}}class vb{constructor(t=7){this.seed=t}flash=0;az=0;far=3e3;next=4;left=0;last=-9;now=0;target=0;roll(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}step(t,e,n=!1){this.now+=e;let s=!1;t>.3&&(this.next-=e)<=0&&(this.left=1+Math.floor(this.roll()*2),this.next=4+this.roll()*11,this.az=this.roll()*6.283,this.far=900+7e3*this.roll()**2,s=!0),this.left>0&&this.now-this.last>.36&&(this.left--,this.last=this.now,this.target=(.55+.45*this.roll())*t*(n?.3:1));const a=this.now-this.last<.1?this.target:0;return this.flash+=(a-this.flash)*(1-Math.exp(-e/(a>this.flash?.05:.16))),s}}const xb=[["now","As it is there"],["dawn","Dawn"],["day","Day"],["gold","Golden hour"],["dusk","Dusk"],["night","Night"]],Pr=(i,t)=>{const e=Date.now();return i==="now"?null:i==="dawn"?Zo(2.5,t,e,!1):i==="day"?Zo(34,t,e,!0):i==="gold"?Zo(6,t,e,!0):i==="dusk"?Zo(-4,t,e,!0):i==="night"?23:Number(i)};class yb{constructor(t,e){this.earth=t,this.when=e.get("hour")??$t.get("hour","day"),this.weather=e.get("weather")??$t.get("weather","fair"),Dl.some(n=>n.id===this.weather)||(this.weather="fair"),this.grade=e.get("look")??(e.get("test")?"0":$t.get("look","auto")),this.gov=new pb(Math.min(Es.length-1,Number($t.get("held",matchMedia("(pointer: coarse)").matches?"1":"3"))||0)),t.heavens.become(this.weather,!0),t.heavens.soft=matchMedia("(prefers-reduced-motion: reduce)").matches,this.apply()}when;weather;grade;gov;lat=40;lon=0;level=-1;apply(){const t=this.grade==="auto"?this.gov.level:Math.max(0,Math.min(Es.length-1,Number(this.grade)||0));t!==this.level&&(this.level=t,this.earth.set(Es[t]))}arrive(t,e){this.lat=t,this.lon=e,this.earth.heavens.hour=Pr(this.when,t),this.earth.heavens.fresh()}show(t,e,n){this.when=t,this.weather=e,n&&(this.grade=n,this.apply()),this.earth.heavens.become(e,!0),this.arrive(this.lat,this.lon)}frame(t){if(this.grade!=="auto")return;const e=this.gov.level;this.gov.frame(t)!==e&&($t.set("held",String(this.gov.level)),this.apply())}words(){return db(this.when==="now"?ml(Date.now(),this.lat,this.lon):Kr(Pr(this.when,this.lat),this.lat,Date.now()))}html(){const t=(n,s,a,r)=>`<button data-${n}="${s}" aria-pressed="${a}">${r}</button>`,e=Pr(this.when,this.lat)??ml(Date.now(),this.lat,this.lon).hour;return`<div class="skies"><div role="group" aria-label="The hour">${xb.map(([n,s])=>t("hour",n,n===this.when,s)).join("")}</div><label class="clock"><span>Any hour</span><input id="hour" type="range" min="0" max="24" step="0.1" value="${e.toFixed(1)}" aria-label="The sun's hour"><output>${this.words()}</output></label><div role="group" aria-label="The weather">${Dl.map(n=>t("weather",n.id,n.id===this.weather,n.name)).join("")}</div></div>`}wire(t){const e=t.querySelector(".skies");if(!e)return;const n=(o,c)=>e.querySelectorAll(`[data-${o}]`).forEach(l=>l.setAttribute("aria-pressed",String(l.dataset[o]===c))),s=e.querySelector("#hour"),a=e.querySelector("output"),r=o=>{this.when=o,$t.set("hour",o),this.earth.heavens.hour=Pr(o,this.lat),n("hour",o),a.textContent=this.words()};e.querySelectorAll("[data-hour]").forEach(o=>{o.onclick=()=>{r(o.dataset.hour),s.value=String(Pr(this.when,this.lat)??ml(Date.now(),this.lat,this.lon).hour)}}),s.oninput=()=>r(s.value),e.querySelectorAll("[data-weather]").forEach(o=>{o.onclick=()=>{this.weather=o.dataset.weather,$t.set("weather",this.weather),this.earth.heavens.become(this.weather),n("weather",this.weather)}})}grades(){return`<h3>Picture</h3><div class="row" id="grades" role="group" aria-label="How much is drawn"><button data-look="auto" aria-pressed="${this.grade==="auto"}">Whatever runs smoothly</button>${Es.map((t,e)=>`<button data-look="${e}" aria-pressed="${this.grade===String(e)}">${t.name}</button>`).join("")}</div><p id="gradenow">${this.now()}</p>`}now(){return`Now: ${Es[this.level].name}.${this.grade==="auto"?" It goes up and down by itself to keep the picture moving.":""}`}wireGrades(t){t.querySelectorAll("[data-look]").forEach(e=>{e.onclick=()=>{this.grade=e.dataset.look,$t.set("look",this.grade),this.apply(),t.querySelectorAll("[data-look]").forEach(n=>n.setAttribute("aria-pressed",String(n===e))),t.querySelector("#gradenow").textContent=this.now()}})}}const _b=900,Mb=500,wb=Bt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,bb=Bt+ln+Xl+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = (1.0 - smoothstep(0.25, 1.0, r + (n - 0.5) * 0.7)) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n); stand(vP, vec3(0.0, 1.0, 0.0)); c *= SUNLIGHT * (0.34 + 0.09 * vQ.y) + (uSkyUp + uSkyDown) * 0.62; o = film(veil(air(c, vP), vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,Sb=Bt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,Eb=Bt+ln+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); stand(vP, n); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class vd{constructor(t,e,n){this.most=t,this.g=new Us,this.g.index=e.index;for(const s of["position","normal"])e.getAttribute(s)&&this.g.setAttribute(s,e.getAttribute(s));this.a=new An(new Float32Array(t*4),4),this.h=new An(new Float32Array(t*3),3),this.a.setUsage(Qa),this.h.setUsage(Qa),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new jt(this.g,n),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,e,n){const s=this.bits.map(a=>({b:a,p:t.see(a.at)}));n&&s.sort((a,r)=>Math.hypot(...r.p)-Math.hypot(...a.p)),s.forEach(({b:a,p:r},o)=>{this.a.setXYZW(o,r[0],r[1],r[2],a.r),this.h.setXYZ(o,e(a),a.seed,a.spin*a.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class Tb{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new fn;motes=new vd(_b,new dr(2,2),new We({glslVersion:ze,vertexShader:wb,fragmentShader:bb,transparent:!0,...rs,depthWrite:!1,uniforms:{...Wt}}));chips=new vd(Mb,new fr(1,1,1),new We({glslVersion:ze,vertexShader:Sb,fragmentShader:Eb,uniforms:{...Wt}}));burst(t){const e=Math.random,n=a=>(e()-.5)*2*a,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let a=0;a<s;a++)this.motes.add({at:ce(t.at,n(t.r*.6),n(t.r*.4),n(t.r*.6)),v:[t.v[0]+n(5),t.v[1]+1.5+e()*2.5,t.v[2]+n(5)],r:t.r*(.5+e()*.4),grow:t.r*(.35+e()*.35),age:0,life:3.5+e()*4+t.r*.22,seed:e(),spin:n(.25),a:.8});if(t.kind==="chips")for(let a=0;a<46;a++)this.chips.add({at:ce(t.at,n(t.r*.6),n(t.r*.6),n(t.r*.6)),v:[t.v[0]*.4+n(16),t.v[1]*.3+n(10)+6,t.v[2]*.4+n(16)],r:.25+e()*e()*1.5,grow:0,age:0,life:5+e()*4,seed:e(),spin:3+e()*9,a:1})}warm(){return[this.motes.mesh,this.chips.mesh].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new jt(e,t.material)})}update(t,e){e=Math.min(e,.1);for(const n of[this.motes,this.chips])n.bits=n.bits.filter(s=>(s.age+=e)<s.life);for(const n of this.motes.bits){const s=Math.exp(-e*1.4);n.v=[n.v[0]*s+.4*e,n.v[1]*s,n.v[2]*s],n.at=ce(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e),n.r+=n.grow*e*Math.exp(-n.age*.5)}for(const n of this.chips.bits){if(!n.spin)continue;n.v[1]-=9.81*e,n.at=ce(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e);const s=this.ground(n.at.lon,n.at.lat);n.at.alt<s+.2&&(n.at.alt=s+.2,n.v=[n.v[0]*.5,-n.v[1]*.25,n.v[2]*.5],Math.hypot(...n.v)<1&&(n.spin=0))}this.motes.put(t,n=>n.a*Math.min(1,n.age*8)*(1-n.age/n.life)**1.3,!0),this.chips.put(t,n=>Math.min(1,(n.life-n.age)*1.5),!1)}}const Ab="precision mediump float; out vec4 o; void main() { o = vec4(1.0); }",xd=new WeakMap;function wu(i){let t=xd.get(i);return t||xd.set(i,t=new We({glslVersion:ze,vertexShader:i.vertexShader,fragmentShader:Ab,uniforms:i.uniforms,side:Ne,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2})),t}function Ul(i,t,e,n){const s=[];for(const a of t)a.traverseVisible(r=>{const o=r;o.isMesh&&o.material.isRawShaderMaterial&&(s.push([o,o.material]),o.material=n(o.material))});for(const a of t)a.visible&&i.render(a,e);for(const[a,r]of s)a.material=r}const yd=[170,800,3600],Rb=[1,3,12],Lr=.24,th=1.5,Cb=(i,t,e)=>{const n=Math.max(i,t*1.3);if(e>=i&&n<=e&&n*th*th>e)return e;let s=i;for(;s<n;)s*=th;return s},kr=new B,Jo=new B,Ir=new B,vn=new B,_d=new be,Md=new be;class Pb{constructor(t){this.renderer=t,this.cam.matrixAutoUpdate=!1;const e=this.picture(1,2);this.none=e.depthTexture;const n=t.getRenderTarget();t.setRenderTarget(e),t.clear(!0,!0,!1),t.setRenderTarget(n),Wt.uShadowMap.value=this.none}map=null;cam=new $u;held=Array.from({length:Rl},()=>({m:new be,x:0,y:0,z:0,half:0,there:!1}));count=0;size=0;frame=0;strong=0;from=new B(0,1,0);none;picture(t,e){const n=new Wl(e*t,e,ls);return n.compareFunction=Ou,n.minFilter=n.magFilter=Ue,new On(e*t,e,{depthTexture:n,format:na,type:yi,minFilter:_n,magFilter:_n,generateMipmaps:!1})}set(t,e){if(!(t===this.count&&e===this.size)){this.count=t,this.size=e,this.map?.dispose(),this.map?.depthTexture?.dispose(),this.map=null;for(const n of this.held)n.there=!1;Wt.uShadowMap.value=this.none,t&&(this.map=this.picture(t,e),this.map.scissorTest=!0)}}update(t,e,n,s,a,r){const o=this.count>0&&a>.004&&Wt.uSun.value.y>.01;if(this.strong+=((o?1:0)-this.strong)*(1-Math.exp(-s*2.5)),Wt.uShadowIs.value.set(this.count&&this.strong>.01?this.strong:0,this.count,1/Math.max(1,this.size),1/Math.max(1,this.count)),!o||!this.map)return;if(this.frame++,vn.copy(Wt.uSun.value),vn.y<Lr){const f=Math.sqrt((1-Lr*Lr)/Math.max(1e-9,vn.x*vn.x+vn.z*vn.z));vn.set(vn.x*f,Lr,vn.z*f)}this.from.angleTo(vn)>9e-4&&this.from.copy(vn),Ir.copy(this.from),kr.set(0,1,0).cross(Ir).normalize(),Jo.copy(Ir).cross(kr);const c=this.renderer,l=c.getRenderTarget(),h=c.autoClear;let u=!1;for(let f=0;f<this.count;f++){const d=this.held[f],g=f===this.count-1;if(!d.there||(this.frame+f)%(g&&f===1?6:Rb[f])===0){const v=d.half=f?Cb(yd[f]*(g&&f===1?1.7:1),r,d.half):yd[0],m=2*v/this.size,p=f?v/Lr+1500:2500;Wt.uShadowWide.value.setComponent(f,m),vn.set(e.x,0,e.z).multiplyScalar(v*.72);const _=t[0]+vn.x,x=t[1]-(f?r:Math.min(v*.5,r*.5)),y=t[2]+vn.z,b=I=>{const F=_*I.x+x*I.y+y*I.z;return Math.round(F/m)*m-F},S=_-t[0],E=x-t[1],A=y-t[2],w=b(kr),M=b(Jo);vn.set(S,E,A).addScaledVector(kr,w).addScaledVector(Jo,M).addScaledVector(Ir,p);const R=this.cam;R.left=R.bottom=-v,R.right=R.top=v,R.near=0,R.far=p*2,R.updateProjectionMatrix(),R.matrix.makeBasis(kr,Jo,Ir).setPosition(vn),R.matrixWorld.copy(R.matrix),R.matrixWorldInverse.copy(R.matrix).invert(),R.matrixWorldAutoUpdate=!1,u||(u=!0,c.autoClear=!1),this.map.viewport.set(f*this.size,0,this.size,this.size),this.map.scissor.copy(this.map.viewport),c.setRenderTarget(this.map),c.clear(!0,!0,!1),Ul(c,n,R,wu);const P=this.count;Md.set(.5/P,0,0,(f+.5)/P,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.m.multiplyMatrices(Md,_d.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),[d.x,d.y,d.z]=t,d.there=!0}Wt.uShadowOf.value[f].copy(d.m).multiply(_d.makeTranslation(t[0]-d.x,t[1]-d.y,t[2]-d.z))}u&&(c.setRenderTarget(l),c.autoClear=h),Wt.uShadowMap.value=this.map.depthTexture}}const bi=900,Lb=256,Hr=128,Qo=2*bi/Hr,kb=Bt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ib=Bt+`in vec2 vUv; out vec4 o; uniform sampler2D uFrom; uniform vec2 uWay;
void main() { vec4 s = vec4(0.0); float w = 0.0; for (int i = -5; i <= 5; i++) { float g = exp(-float(i * i) / 9.0); s += g * texture(uFrom, vUv + uWay * float(i)); w += g; } o = s / w; }`,Db=new B;class Ub{constructor(t,e){this.renderer=t,this.able=e;const n=new ge;n.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new jt(n,new We({glslVersion:ze,vertexShader:kb,fragmentShader:Ib,depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:null},uWay:{value:new Gt}}})),this.quad.frustumCulled=!1,this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1}plan=null;mid=null;soft=null;cam=new $u(-bi,bi,bi,-bi,0,9e3);quad;every=0;since=1e9;strong=0;x=0;y=0;z=0;there=!1;warm(){const t=this.renderer,e=t.getRenderTarget(),n=new On(4,4);t.setRenderTarget(n),t.render(this.quad,this.cam),t.setRenderTarget(e),n.dispose()}set(t){this.every=this.able?t:0}make(){const t=(e,n)=>new On(e,e,{type:fa,depthBuffer:n,minFilter:Ue,magFilter:Ue,generateMipmaps:!1});this.plan=t(Lb,!0),this.mid=t(Hr,!1),this.soft=t(Hr,!1)}update(t,e,n,s){const a=this.every>0&&s;if(this.since+=n,this.strong+=((a&&this.there?1:0)-this.strong)*(1-Math.exp(-n*1.6)),a&&(this.since>this.every||Math.hypot(t[0]-this.x,t[2]-this.z)>bi*.4)){this.plan||this.make(),this.since=0,Math.hypot(t[0]-this.x,t[2]-this.z)>bi&&(this.strong=0);const o=this.renderer,c=o.getRenderTarget(),l=o.autoClear,h=Math.round(t[0]/Qo)*Qo,u=Math.round(t[2]/Qo)*Qo,f=this.cam;f.matrix.makeBasis(Db.set(1,0,0),new B(0,0,-1),new B(0,1,0)).setPosition(h-t[0],4500,u-t[2]),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),Wt.uPlan.value=1,o.autoClear=!1,o.setRenderTarget(this.plan),o.clear(!0,!0,!1),Ul(o,e,f,v=>v),Wt.uPlan.value=0;const d=this.quad.material.uniforms,g=(v,m,p,_)=>{d.uFrom.value=v.texture,d.uWay.value.set(p,_),o.setRenderTarget(m),o.render(this.quad,f)};g(this.plan,this.mid,1/Hr,0),g(this.mid,this.soft,0,1/Hr),o.setRenderTarget(c),o.autoClear=l,this.x=h,this.z=u,this.y=t[1],this.there=!0}Wt.uBounce.value=this.soft?.texture??null,Wt.uBounceUp.value=this.y-t[1],Wt.uBounceAt.value.set(.5+(t[0]-this.x)/(2*bi),.5-(t[2]-this.z)/(2*bi),1/(2*bi),this.there&&this.strong>.01?this.strong:0)}}const Nb=256,Fb=48,tl=[[-16,[.085,.115,.19],[.026,.036,.068],[.014,.017,.026],[.004,.008,.026],[.018,.026,.055],[.022,.028,.056],0,1.45],[-9,[.05,.07,.12],[.05,.07,.135],[.026,.03,.045],[.012,.026,.085],[.06,.08,.155],[.23,.13,.12],.05,1.38],[-5,[0,0,0],[.088,.115,.215],[.045,.048,.066],[.026,.055,.165],[.125,.135,.235],[.7,.3,.17],.16,1.28],[-1.5,[.05,.015,.005],[.15,.18,.31],[.085,.08,.092],[.048,.1,.265],[.27,.235,.33],[1.08,.46,.19],.42,1.16],[2,[1.3,.5,.16],[.215,.245,.38],[.14,.122,.118],[.07,.145,.37],[.44,.375,.43],[1.22,.58,.24],.8,1.07],[7,[2.15,1.18,.52],[.29,.345,.505],[.205,.18,.16],[.09,.205,.505],[.61,.58,.61],[1.14,.72,.4],1,1],[16,[2.5,1.82,1.12],[.37,.465,.65],[.265,.238,.21],[.112,.262,.605],[.7,.725,.77],[1.02,.8,.56],1,1],[32,[2.52,2.15,1.62],[.42,.54,.74],[.3,.272,.242],[.125,.298,.665],[.735,.8,.865],[.98,.86,.7],.95,1],[60,[2.66,2.46,2.14],[.44,.57,.78],[.32,.3,.275],[.12,.3,.71],[.71,.805,.9],[.9,.88,.86],.85,.96]],jr=(i,t,e)=>i+(t-i)*e,Dr=(i,t,e)=>[jr(i[0],t[0],e),jr(i[1],t[1],e),jr(i[2],t[2],e)],el=i=>i[0]*.3+i[1]*.55+i[2]*.15,gl=i=>Math.max(0,Math.min(1,i)),nl=(i,t,e)=>{const n=gl((e-i)/(t-i));return n*n*(3-2*n)};function wd(i,t,e=1){const n=i*180/Math.PI;let s=1;for(;s<tl.length-1&&tl[s][0]<n;)s++;const a=tl[s-1],r=tl[s],o=gl((n-a[0])/(r[0]-a[0])),c=x=>Dr(a[x],r[x],o),l=nl(.6,.97,t.cover)*e,h=1-.42*l-.22*l*gl((t.top-t.base-1800)/4e3+t.rain*.3),u=(x,y)=>{const b=el(x);return Dr(x,[b*.94,b*.99,b*1.07],y)},f=u(c(2),.8*l),d=u(c(5),.85*l),g=c(4),v=gl((t.haze-1)/9)*e,m=Dr(Dr(g,[el(d)*.72,el(d)*.76,el(d)*.82],.88*l),d,.35*v),p=(x,y)=>[x[0]*y,x[1]*y,x[2]*y],_=Math.max(nl(4,-3,n),.75*l*nl(16,6,n));return{sun:c(1),moon:n<-5,up:p(f,h*(1+.35*t.white)),down:p(u(c(3),.5*l),h*(1+.9*t.white)),zenith:p(m,h),rim:p(d,h),warm:p(Dr(c(6),d,.9*l),h),glow:jr(a[7],r[7],o)*(1-.92*l),lamps:_,stars:nl(-4,-11,n)*(1-l),exposure:jr(a[8],r[8],o)*(1+.22*l)}}const am=8,Xi=2**am,wi=256,Ob="Night lights: NASA Earth Observatory / GIBS",zb=(i,t)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${am}/${t}/${i}.png`;class Bb{key="";at=[0,0];ready=!1;again=0;update(t,e,n){const s=Math.floor(t.mx*Xi),a=Math.floor(t.my*Xi),r=`${s}/${a}`;e>0&&r!==this.key&&n>this.again&&(this.key=r,this.load(s,a,r).catch(()=>{this.again=n+20,this.key===r&&(this.key="")}));const o=Wt.uNightAt.value;if(!this.ready){o.set(-1,-1,0);return}o.set((t.mx*Xi-this.at[0])/3,(t.my*Xi-this.at[1])/3,Xi/3/t.k)}async load(t,e,n){const s=new OffscreenCanvas(wi*3,wi*3),a=s.getContext("2d",{willReadFrequently:!0});let r=0;if(await Promise.all(Array.from({length:9},async(h,u)=>{const f=t-1+u%3,d=e-1+Math.floor(u/3);if(d<0||d>=Xi)return;const g=await fetch(zb((f%Xi+Xi)%Xi,d));g.ok&&(a.drawImage(await createImageBitmap(await g.blob()),u%3*wi,Math.floor(u/3)*wi),r++)})),!r)throw new Error("no night");if(this.key!==n)return;const o=a.getImageData(0,0,wi*3,wi*3).data,c=new Uint8Array(wi*wi*9);for(let h=0;h<c.length;h++)c[h]=o[h*4];const l=new ia(c,wi*3,wi*3,na);l.minFilter=l.magFilter=Ue,l.needsUpdate=!0,Wt.uNight.value?.dispose(),Wt.uNight.value=l,this.at=[t-1,e-1],this.ready=!0}}const rm=`
uniform sampler2D uScene;
vec3 open_(vec3 c) { return c / (1.0 - min(max(c.r, max(c.g, c.b)), 0.965)); }`,Hb=Bt+gr+rm+Fp+`in vec2 vUv; out vec4 o; uniform vec2 uTexel; uniform float uFirst; uniform float uExpose;
vec3 look(vec2 uv) { if (uFirst < 0.5) return texture(uScene, uv).rgb; vec4 f = texture(uScene, uv), a = over(uv, f.a, false); vec3 c = open_(f.rgb) * a.a + a.rgb; c = min(c * uExpose, vec3(16.0)); float m = max(c.r, max(c.g, c.b)); return c * smoothstep(1.1, 3.2, m) / (1.0 + 0.07 * m); }
void main() { vec3 c = look(vUv) * 4.0; for (int i = 0; i < 4; i++) c += look(vUv + uTexel * vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0)); o = vec4(c / 8.0, 1.0); }`,Gb=Bt+`in vec2 vUv; out vec4 o; uniform sampler2D uScene, uUnder; uniform vec2 uTexel;
void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 s = vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0); c += texture(uUnder, vUv + s * uTexel).rgb * 2.0; c += texture(uUnder, vUv + vec2(i < 2 ? s.x * 2.0 : 0.0, i < 2 ? 0.0 : s.x * 2.0) * uTexel).rgb; } o = vec4(texture(uScene, vUv).rgb + c / 12.0 * 0.92, 1.0); }`,Vb=Bt+gr+rm+Fp+`in vec2 vUv; out vec4 o; uniform sampler2D uBloom; uniform float uPlain, uExpose, uSpill;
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
}`,Ur=5,bd=(i,t)=>{let e=1,n=0;for(;i>0;i=Math.floor(i/t))e/=t,n+=e*(i%t);return n},eh=16,Wb=.6180339887;class qb{constructor(t){this.renderer=t,this.able=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),this.deep=this.able?fa:yi;const e=new ge;e.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3));const n=new nu(new Uint8Array(1),1,1,1),s={uDepth:{value:null},uUnview:{value:new be},uLens:{value:new Qt}},a={uHaze:{value:null},uHazy:{value:new Gt},uSkyKept:Wt.uSkyKept,uSkyFar:Wt.uSkyFar,uExpose:{value:1},uScene:{value:null}};n.format=na,n.needsUpdate=!0;const r=(c,l)=>new We({glslVersion:ze,vertexShader:cM,fragmentShader:c,depthTest:!1,depthWrite:!1,uniforms:l}),o={uTurn:{value:new Qt}};this.p={cloud:r(hM,{...Wt,...s,...o,uVol:{value:n},uSteps:{value:0},uGusts:{value:new Gt}}),keep:r(uM,{...s,...o,uNow:{value:null},uNowAt:{value:null},uOld:{value:null},uOldAt:{value:null},uWas:{value:this.was.lens},uBack:{value:new be},uGone:{value:new B},uShare:{value:1},uSoft:{value:1}}),shaft:r(fM,{...Wt,...s,uShafts:{value:0},uShaft:{value:0}}),settle:r(dM,{...s,uFrom:{value:null}}),down:r(Hb,{...s,...a,uTexel:{value:new Gt},uFirst:{value:0}}),up:r(Gb,{uScene:{value:null},uUnder:{value:null},uTexel:{value:new Gt}}),last:r(Vb,{...s,...a,uScene:{value:null},uBloom:{value:null},uPlain:{value:0},uSpill:{value:.5}})},this.p.down.uniforms.uScene={value:null},this.quad=new jt(e,this.p.last),this.quad.frustumCulled=!1}scene=null;haze=[];now=null;kept=[];turn=0;held=0;was={turn:new be,lens:new Qt};down=[];up=[];quad;flat=new Bu;deep;able;p;begun=!1;w=0;h=0;key="";q=null;eased={shaft:0};exposure=1;clouds(t,e,n,s){const a=new ia(t,e,e,na);a.wrapS=a.wrapT=eo,a.minFilter=a.magFilter=Ue,a.needsUpdate=!0,Wt.uCloudMap.value=a;const r=new nu(n,s,s,s);r.format=na,r.wrapS=r.wrapT=r.wrapR=eo,r.minFilter=r.magFilter=Ue,r.needsUpdate=!0,this.p.cloud.uniforms.uVol.value=r,this.held=0}set(t){this.q=t,this.key=""}size(){const t=this.renderer.domElement,e=this.renderer.getPixelRatio(),n=this.q,s=Math.min(1,n.sharp/e),a=Math.max(16,Math.round(t.width*s)),r=Math.max(16,Math.round(t.height*s)),o=`${a} ${r} ${n.msaa} ${n.cloud}`;if(o===this.key)return;this.key=o,this.w=a,this.h=r;for(const d of[this.scene,this.now,...this.kept,...this.haze,...this.down,...this.up])d?.depthTexture?.dispose(),d?.dispose();this.down.length=this.up.length=0;const c=(d,g)=>new On(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{type:this.deep,depthBuffer:!1,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),l=new Wl(a,r,ls);l.minFilter=l.magFilter=_n,this.scene=new On(a,r,{type:this.deep,depthTexture:l,samples:n.msaa,minFilter:Ue,magFilter:Ue,generateMipmaps:!1});const h=(d,g)=>new On(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{count:2,type:this.deep,depthBuffer:!1,minFilter:Ue,magFilter:Ue,generateMipmaps:!1});this.now=h(a/n.cloud,r/n.cloud),this.kept=[h(2*a/n.cloud,2*r/n.cloud),h(2*a/n.cloud,2*r/n.cloud)],this.held=0,Wt.uSkyIs.value.set(1/a,1/r,0),this.haze=[c(a/6,r/6),c(a/6,r/6)];let u=a/2,f=r/2;for(let d=0;d<Ur;d++)this.down.push(c(u,f)),d<Ur-1&&this.up.push(c(u,f)),u/=2,f/=2}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.flat)}plain(t,e){this.size(),this.held=0,Wt.uSkyIs.value.z=0;const n=this.renderer;n.setRenderTarget(this.scene),n.render(t,e);const s=this.p.last.uniforms;s.uPlain.value=1,s.uScene.value=this.scene.texture,s.uBloom.value=null,s.uDepth.value=null,s.uHaze.value=null,this.pass(this.p.last,null)}render(t,e,n,s=null){this.size();const a=this.renderer,r=this.q,o=this.p,c=!this.begun;this.begun=!0,a.setRenderTarget(this.scene),a.render(t,e);const l=Math.tan(e.fov*Math.PI/360),h=o.cloud.uniforms,u=c||Wt.uCloudIs.value.z>.01,f=c||r.shafts>0;this.eased.shaft+=((r.shafts>0?1:0)-this.eased.shaft)*(1-Math.exp(-n*2));const d=h.uUnview.value,g=h.uLens.value;if(d.copy(e.matrixWorld).setPosition(0,0,0),g.set(l*e.aspect,l,e.near,e.far),h.uDepth.value=this.scene.depthTexture,u){const x=this.now,[y,b]=this.kept,S=o.keep.uniforms,E=this.turn=(this.turn+1)%(eh*64);h.uTurn.value.set((bd(E%eh+1,2)-.5)/x.width,(bd(E%eh+1,3)-.5)/x.height,E*Wb%1,0),h.uSteps.value=r.steps,this.pass(o.cloud,x),S.uNow.value=x.textures[0],S.uNowAt.value=x.textures[1],S.uOld.value=y.textures[0],S.uOldAt.value=y.textures[1],S.uBack.value.copy(this.was.turn).transpose(),s&&S.uGone.value.fromArray(s),s||(this.held=0);const A=1/(this.held+1);S.uShare.value=Math.max(A,.045,Math.min(.3,1-Math.exp(-n*3.4))),S.uSoft.value=Math.min(1,A*2),this.pass(o.keep,b),this.kept=[b,y],this.held++,Wt.uSkyKept.value=b.textures[0],Wt.uSkyFar.value=b.textures[1]}else this.held=0;if(Wt.uSkyIs.value.z=this.held?1:0,this.was.turn.copy(d),this.was.lens.copy(g),f){const x=o.shaft.uniforms;x.uShafts.value=r.shafts,x.uShaft.value=this.eased.shaft,this.pass(o.shaft,this.haze[0]),o.settle.uniforms.uFrom.value=this.haze[0].texture,this.pass(o.settle,this.haze[1])}const v=o.last.uniforms;v.uHaze.value=this.haze[1].texture,v.uHazy.value.set(u?1:0,f?1:0),v.uExpose.value=this.exposure;let m=this.scene;const p=o.down.uniforms;for(let x=0;x<Ur;x++)p.uFirst.value=x?0:1,p.uScene.value=m.texture,p.uTexel.value.set(1/m.width,1/m.height),this.pass(o.down,this.down[x]),m=this.down[x];const _=o.up.uniforms;for(let x=Ur-2;x>=0;x--){const y=x===Ur-2?this.down[x+1]:this.up[x+1];_.uScene.value=this.down[x].texture,_.uUnder.value=y.texture,_.uTexel.value.set(.5/y.width,.5/y.height),this.pass(o.up,this.up[x])}v.uPlain.value=0,v.uScene.value=this.scene.texture,v.uBloom.value=this.up[0].texture,v.uSpill.value=.16,this.pass(o.last,null)}get sized(){return[this.w,this.h]}}const nh=4e3,Ts=46,$b=Bt+`
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uGone, uPast; uniform float uSnow, uWide; in vec3 position; in vec4 at; out vec2 vC; out float vA;
void main() {
  vec3 p = mod(at.xyz * ${Ts}.0 - uGone, ${Ts}.0) - ${Ts/2}.0; if (uSnow > 0.5) p += 0.5 * vec3(sin(uWide + at.w * 40.0), 0.0, cos(uWide * 0.8 + at.w * 70.0));
  vec3 s = uPast * (uSnow > 0.5 ? 0.35 : 1.0); float l = length(s), thin = uSnow > 0.5 ? 0.022 + 0.018 * at.w : 0.007; vec3 way = l > 1e-4 ? s / l : vec3(0, 1, 0), side = normalize(cross(way, p) + 1e-6);
  float d = length(p), w = max(thin, d * 0.0011), long_ = max(l, 2.0 * w); vec3 q = p + side * position.x * w + way * position.y * long_ * 0.5; vC = position.xy;
  // a drop smeared long or drawn wider than it is, is that much fainter
  vA = (uSnow > 0.5 ? 1.0 : 0.75) * thin / w * min(1.0, 0.6 / long_ + 0.25) * (1.0 - smoothstep(${(Ts*.3).toFixed(1)}, ${(Ts*.5).toFixed(1)}, d)) * smoothstep(0.8, 3.0, d);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}`,Xb=Bt+`in vec2 vC; in float vA; out vec4 o; uniform vec3 uSkyUp, uSunlight; uniform vec4 uHour; uniform float uSnow;
void main() { float a = vA * (1.0 - vC.x * vC.x) * (uSnow > 0.5 ? max(0.0, 1.0 - vC.y * vC.y) : 1.0 - abs(vC.y)); vec3 c = uSkyUp * 2.2 + uSunlight * 0.05 + uHour.y * vec3(1.0, 0.63, 0.29) * 0.06 + uHour.z; o = vec4(c / (1.0 + max(c.r, max(c.g, c.b))), min(a, 1.0)); }`;class Yb{mesh;most=nh;gone=[0,0,0];wide=0;constructor(){const t=new Us,e=new Float32Array(nh*4);let n=9;for(let s=0;s<e.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,e[s]=n/4294967296;t.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("at",new An(e,4)),t.instanceCount=0,this.mesh=new jt(t,new We({glslVersion:ze,vertexShader:$b,fragmentShader:Xb,transparent:!0,...rs,depthWrite:!1,side:Ne,uniforms:{...Wt,uGone:{value:new B},uPast:{value:new B},uSnow:{value:0},uWide:{value:0}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}update(t,e,n,s,a){const r=n.snow>n.rain,o=Math.max(n.rain,n.snow)*s;if(this.mesh.geometry.instanceCount=Math.min(nh,Math.round(this.most*o)),this.mesh.visible=o>.02,!this.mesh.visible)return;const c=r?1.6:8.5,l=this.gone,h=this.mesh.material.uniforms,u=f=>(f%Ts+Ts)%Ts;l[0]=u(l[0]-n.wind*.7*a),l[1]=u(l[1]+c*a),l[2]=u(l[2]-n.wind*.3*a),this.wide=(this.wide+a*1.6)%628,h.uGone.value.set(u(t[0])+l[0],u(t[1])+l[1],u(t[2])+l[2]),h.uSnow.value=r?1:0,h.uWide.value=this.wide,h.uPast.value.set(e[0]-n.wind*.7,e[1]+c,e[2]-n.wind*.3).multiplyScalar(.02)}}const Nr=16e3;class Kb{constructor(t,e){this.sky=e,this.picture=new qb(t),this.shadows=new Pb(t),this.bounce=new Ub(t,this.picture.able),this.look=wd(.5,this.weather),this.set(this.quality)}picture;shadows;bounce;drops=new Yb;night=new Bb;bolt=new vb(11);weather=Qc("fair");to=Qc("fair");hour=15.6;soft=!1;sun={alt:.5,az:4,hour:15};look;shown=null;quality=Es[2];roam=[0,0,0];last=null;low=0;settled=!1;gone=[0,0];vel=[0,0,0];since=null;struck=null;noise(t){this.picture.clouds(t.map,Nb,t.vol,Fb)}set(t){this.quality=t,this.picture.set(t),this.shadows.set(t.shades,t.shade),this.bounce.set(t.bounce),this.drops.most=t.drops}become(t,e=!1){this.to=Qc(t),e&&(this.weather={...this.to})}fresh(){this.settled=!1}update(t,e,n){const s=t.at,a=this.roam,r=this.last?Ce(this.last,s):[0,0,0],o=Math.hypot(r[0],r[2])>4e3,c=this.weather;if(this.last={...s},o||!this.settled?this.since=null:this.since&&(this.since[0]+=r[0]-c.wind*.9*n,this.since[1]+=s.alt-a[1],this.since[2]+=r[2]-c.wind*.35*n),!o){a[0]+=r[0],a[2]+=r[2];const _=n>0?1/n:0,x=1-Math.exp(-n*8);for(let y=0;y<3;y++)this.vel[y]+=(Math.max(-900,Math.min(900,r[y]*_))-this.vel[y])*x}a[1]=s.alt,gb(this.weather,this.to,n);const l=this.weather;!this.settled||o?this.low=e:this.low+=(e-this.low)*(1-Math.exp(-n/12));const h=this.hour===null?null:this.hour;if(h!==null)if(this.shown===null||!this.settled)this.shown=h;else{let _=h-this.shown;_>12&&(_-=24),_<-12&&(_+=24),this.shown=(this.shown+_*(1-Math.exp(-n*1.4))+24)%24}this.sun=h===null?ml(Date.now(),s.lat,s.lon):Kr(this.shown,s.lat,Date.now()),this.settled=!0;const u=this.low+l.base,f=this.low+l.top,d=1-Math.max(0,Math.min(1,(s.alt-u)/Math.max(200,f-u))),g=this.look=wd(this.sun.alt,l,d),v=Wt;v.uSunAt.value.set(...gd(this.sun)),g.moon?v.uSun.value.set(...gd({alt:.72,az:this.sun.az+2.4})):v.uSun.value.copy(v.uSunAt.value).setY(Math.max(v.uSunAt.value.y,.012)).normalize(),v.uSunlight.value.set(...g.sun),v.uSkyUp.value.set(...g.up),v.uSkyDown.value.set(...g.down),v.uZenith.value.set(...g.zenith),v.uRim.value.set(...g.rim),v.uWarm.value.set(...g.warm),this.bolt.step(l.storm,n,this.soft)&&(this.struck={far:this.bolt.far,az:this.bolt.az}),v.uHour.value.set(g.glow,g.lamps,this.bolt.flash*1.6*(g.moon?.5:1),g.stars),v.uAir.value.set(1+(l.haze-1)*(.25+.75*d),l.fog,l.deep,this.low),v.uGround.value.set(l.wet,l.white),this.gone[0]=(this.gone[0]+l.wind*.9*n)%(Nr*100),this.gone[1]=(this.gone[1]+l.wind*.35*n)%(Nr*100),v.uCloudIs.value.set(u,f,l.cover,l.thick),v.uCloudAt.value.set((a[0]-this.gone[0])/Nr%1e3,(a[2]-this.gone[1])/Nr%1e3,1/Nr,0);const m=1450*390*2;this.picture.p.cloud.uniforms.uGusts.value.set((a[0]-this.gone[0]*1.15)%m,(a[2]-this.gone[1]*1.15)%m);const p=this.sky.material.uniforms;p.uDrift.value.set(a[0]%52e5,a[2]%52e5),p.uCirrus.value=l.cirrus,p.uMoon.value=g.moon?Math.min(1,(-.09-this.sun.alt)*12)*(1-Math.min(1,l.cover*d)):0,this.night.update(t,g.lamps,performance.now()/1e3),this.picture.exposure=g.exposure,this.drops.update(this.roam,this.vel,l,s.alt<u+300?1:0,n)}show(t,e,n,s,a,r){const o=new B(0,0,-1).applyQuaternion(e.quaternion);o.y=0,o.normalize();const c=this.look.sun;this.shadows.update(this.roam,o,[...n,...s],a,Math.max(c[0],c[2]),Math.max(0,r)),this.bounce.update(this.roam,[...s,...n],a,r<1300),this.picture.render(t,e,a,this.since),this.since=[0,0,0]}}const jb=Bt+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,Zb=Bt+ln+`in vec3 vD; out vec4 o; uniform vec2 uDrift; uniform float uCirrus, uMoon;
float cloud(vec2 p) { float a = 0.0, s = 0.5; for (int i = 0; i < 5; i++) { a += s * noise(p); p = p * 2.07 + vec2(1.7, 9.2); s *= 0.5; } return a; }
// stars on the faces of a cube, a chance of one to a square
vec3 stars(vec3 d) {
  vec3 a = abs(d); vec2 p = a.x > a.y && a.x > a.z ? d.yz / a.x + 3.0 * sign(d.x) : a.y > a.z ? d.xz / a.y + 9.0 * sign(d.y) : d.xy / a.z + 15.0 * sign(d.z);
  p *= 92.0; vec2 i = floor(p), f = fract(p); float r = h21(i), w = max(length(fwidth(p)), 0.05), s = r > 0.90 ? 1.0 : 0.0; vec2 at = 0.25 + 0.5 * vec2(h21(i + 71.0), h21(i + 137.0));
  float l = pow(h21(i + 211.0), 5.0), big = 0.05 + 0.5 * w; vec3 c = mix(vec3(1.0, 0.82, 0.66), vec3(0.72, 0.84, 1.0), h21(i + 17.0));
  return c * s * (0.10 + 1.5 * l) * exp(-dot(f - at, f - at) / (big * big)) * min(1.0, 0.02 / (w * w)) * (0.85 + 0.15 * sin(uTime * (2.0 + 4.0 * r) + r * 60.0));
}
void main() {
  vec3 d = normalize(vD), c = skyAt(vec3(d.x, max(d.y, 0.0), d.z)); float hide = 0.0;
  if (uHour.w > 0.0 && d.y > -0.02) c += stars(d) * uHour.w * smoothstep(-0.02, 0.25, d.y);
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
}`;function Jb(){const i=new ge;i.setAttribute("position",new ae([-1,-1,0,3,-1,0,-1,3,0],3));const t=new jt(i,new We({glslVersion:ze,vertexShader:jb,fragmentShader:Zb,depthWrite:!1,depthFunc:oa,uniforms:{...Wt,uDrift:{value:new Gt},uCirrus:{value:.4},uMoon:{value:0}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const yo=`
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
`;function ta(i,t){this.x=i,this.y=t}ta.prototype={clone(){return new ta(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){const t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){const t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){const i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){const t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){const e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),a=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:ta};ta.convert=function(i){if(i instanceof ta)return i;if(Array.isArray(i))return new ta(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new ta(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const Qb=14,Si=16384,Wn=8;class bs{constructor(t){this.city=t;const{ring:e,corner:n}=t;for(let s=0;s+1<e.length;s++){let a=1/0,r=-1/0,o=1/0,c=-1/0;for(let l=e[s];l<e[s+1];l++){const h=n[l*2],u=n[l*2+1];a=Math.min(a,h),r=Math.max(r,h),o=Math.min(o,u),c=Math.max(c,u)}for(let l=Math.floor(o/bs.B);l<=Math.floor(c/bs.B);l++)for(let h=Math.floor(a/bs.B);h<=Math.floor(r/bs.B);h++){const u=(l+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(s)}}}bins=new Map;static B=Si/64;ringOf(t){const{ring:e,corner:n}=this.city,s=[];for(let a=e[t];a<e[t+1];a++)s.push([n[a*2],n[a*2+1]]);return s}at(t,e,n){for(const s of this.bins.get((Math.floor(e/bs.B)+64)*256+Math.floor(t/bs.B)+64)??[]){if(n>this.city.rows[s*Wn+1]||n<this.city.rows[s*Wn])continue;const{ring:a,corner:r}=this.city;let o=!1;for(let c=a[s],l=a[s+1]-1;c<a[s+1];l=c++){const h=r[c*2],u=r[c*2+1],f=r[l*2],d=r[l*2+1];u>e!=d>e&&t<(f-h)*(e-u)/(d-u)+h&&(o=!o)}if(o)return s}return-1}}const Kt=2**Qb,Zr=256,Ha=8,ih=i=>Math.max(0,Math.min(Ha-1,Math.floor(i/Si*Ha))),om=1500,lm=260,t3=i=>om+lm*i,e3=Bt+Jn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${Zr}, b / ${Zr});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${om.toFixed(1)} + ${lm.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) + (vert.z - 1.0) * 0.1 * up : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,n3=Bt+ln+yo+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  vec3 look = n;
  if (n.y > 0.98) look = n = vec3(0.0, 1.0, 0.0); else if (n.y > 0.3) n = vec3(0.0, 1.0, 0.0); else look = n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  stand(vP, look); float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  // from far off its lit rooms and the street at its foot are in the same pixel as its roof
  o = film(air(facade(vW, n, look, normalize(vP), vCol, vKind, px) + LAMP * uHour.y * 0.018 * smoothstep(1200.0, 6000.0, length(vP)), vP));
}`;class i3{constructor(t,e,n=5600){this.jobs=t,this.regions=e,this.far=n}group=new fn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,e,n){this.wanting=0,this.triangles=0;const s=[];for(const[a,r]of[[t.at,this.far],[n,this.far*.7]]){const o=Je(a.lon),c=Ye(a.lat),l=r/t.k;for(let h=Math.max(0,Math.floor((c-l)*Kt));h<=Math.min(Kt-1,Math.floor((c+l)*Kt));h++)for(let u=Math.floor((o-l)*Kt);u<=Math.floor((o+l)*Kt);u++){const f=(u%Kt+Kt)%Kt,d=`${f}/${h}`;let g=this.tiles.get(d);const v=oo*Math.cos(jn((h+.5)/Kt)*Math.PI/180)/Kt;g??={x:f,y:h,key:d,city:null,plans:null,mesh:null,rows:null,own:new Map,bins:[],first:null,reach:new Float32Array(0),born:0,unit:v/Si,width:v,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&a===t.at)&&(this.tiles.set(d,g),g.city||(this.wanting++,!g.asked&&e>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((a,r)=>a.dist-r.dist);for(const a of s){if(this.asking>=4)break;this.load(a,e)}for(const a of this.tiles.values()){if(a.dist=this.distance(a,t),!a.asked&&a.dist>this.far+a.width*1.6){this.drop(a);continue}const r=a.mesh;if(!r||!a.city)continue;a.born||(a.born=e);let o=0,c=a.reach.length;for(;o<c;){const f=o+c>>1;a.reach[f]>a.dist?o=f+1:c=f}const l=o?a.city.ends[o-1]:0;if(r.visible=l>0&&a.dist<this.far,!r.visible)continue;r.geometry.setDrawRange(0,l),this.triangles+=l/3,t.place(r,{mx:a.x/Kt,my:a.y/Kt,alt:0,k:a.width*Kt});const h=r.material.uniforms,u=Math.min(1,(e-a.born)/1.4);h.uFar.value=Wt.uCity.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,e){const n=e.k/Kt,s=li((t.x+.5)/Kt-e.mx)*e.k,a=((t.y+.5)/Kt-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(a)-n/2))}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.regions(t.x/Kt,t.y/Kt,(t.x+1)/Kt,(t.y+1)/Kt),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:n})).city;t.city=s,t.plans=new bs(s),t.first=s.rows.slice(),s.own.forEach((a,r)=>{const o=t.own.get(a);o?o.push(r):t.own.set(a,[r])}),t.bins=Array.from({length:Ha*Ha},()=>[]);for(const[a,r]of t.own)t.bins[ih(s.rows[r[0]*Wn+3])*Ha+ih(s.rows[r[0]*Wn+2])].push(a);if(t.reach=Float32Array.from(s.ids,(a,r)=>t3(s.rows[r*Wn+1]-s.rows[r*Wn])),s.ids.length){const a=new ge,r=Math.max(1,Math.ceil(s.ids.length*2/Zr)),o=new Float32Array(Zr*r*4);o.set(s.rows),s.rows=o,a.setAttribute("vert",new se(s.vert,4)),a.setIndex(new se(s.idx,1));let c=1/0,l=-1/0;for(let h=0;h<s.ids.length;h++)c=Math.min(c,s.rows[h*Wn]),l=Math.max(l,s.rows[h*Wn+1]);a.boundingSphere=new da(new B(t.width/2,(c+l)/2,t.width/2),Math.hypot(t.width*.8,(l-c)/2+20)),t.rows=new ia(o,Zr,r,oi,Ci),t.rows.needsUpdate=!0,t.mesh=new jt(a,new We({glslVersion:ze,vertexShader:e3,fragmentShader:n3,uniforms:{...Wt,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+o.byteLength}this.onTile(t.key)}catch(n){t.failed=e+5,console.warn(`city ${t.key}:`,n.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(Je(t.lon)*Kt)}/${Math.floor(Ye(t.lat)*Kt)}`}at(t){const e=Je(t.lon)*Kt,n=Ye(t.lat)*Kt,s=Math.floor(e),a=Math.floor(n),r=e-s,o=n-a,c=.06;for(const l of o<c?[0,-1]:o>1-c?[0,1]:[0])for(const h of r<c?[0,-1]:r>1-c?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%Kt+Kt)%Kt}/${a+l}`),f=u?.plans?.at((r-h)*Si,(o-l)*Si,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,e,n,s){const a=[];for(let r=Math.floor(e*Kt);r<=Math.floor(s*Kt);r++)for(let o=Math.floor(t*Kt);o<=Math.floor(n*Kt);o++){const c=this.tiles.get(`${(o%Kt+Kt)%Kt}/${r}`),l=c?.city;if(!c||!l)continue;const h=(u,f)=>ih((u*Kt-f)*Si);for(let u=h(e,r);u<=h(s,r);u++)for(let f=h(t,o);f<=h(n,o);f++)for(const d of c.bins[u*Ha+f]){const g=c.own.get(d),v=g[0]*Wn,m=(c.x+l.rows[v+2]/Si)/Kt,p=(c.y+l.rows[v+3]/Si)/Kt;if(m<t||m>=n||p<e||p>=s)continue;const _=Math.min(...g.map(y=>l.base[y])),x=g.map(y=>({ring:c.plans.ringOf(y).map(([b,S])=>[(c.x+b/Si)/Kt,(c.y+S/Si)/Kt]),foot:l.rows[y*Wn],top:l.rows[y*Wn+1]})).filter(y=>y.top>_+1&&y.top>y.foot);x.length&&a.push({id:`${c.key}#${d}`,parts:x,ground:_})}}return a}paint(t,e){const n=this.tiles.get(t),s=n?.own.get(e)?.[0];if(!n?.city||s===void 0)return null;const a=n.city.rows,r=s*Wn,o=a[r+4];return{col:[(o>>16)/255,(o>>8&255)/255,(o&255)/255],kind:a[r+7],x:n.x/Kt,y:n.y/Kt,unit:n.width*Kt,base:a[r+5]}}write(t,e,n){const s=t.city;for(const a of t.own.get(e)??[]){const r=a*Wn,[o,c]=n(t.first[r],t.first[r+1],s.base[a]);s.rows[r]=o,s.rows[r+1]=c}t.rows&&(t.rows.needsUpdate=!0)}hide(t,e){const n=this.tiles.get(t);n?.city&&(n.hidden.add(e),this.write(n,e,(s,a,r)=>[r-40,r-40]))}cut(t,e,n){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(e),this.write(s,e,(a,r,o)=>n<o+1||n<=a?[o-40,o-40]:[a,Math.min(r,n)]))}isHidden(t,e){return!!this.tiles.get(t)?.hidden.has(e)}static geo(t,e,n){return{lon:es(t),lat:jn(e),alt:n}}}const s3=1,a3=2,r3=3,o3=4,Sd=5,l3=10,c3=13,bu=32,sh=40,cm=64,ah=3.3,h3=[[.2,.2,.18],[.235,.225,.205],[.072,.118,.034],[.05,.07,.026],[.33,.3,.26],[.06,.15,.038],[.055,.135,.125],[.52,.44,.31],[.27,.205,.14],[.088,.088,.092],[.17,.15,.135],[.26,.235,.2],[.24,.22,.2],[.012,.05,.07],[.3,.16,.1],[.3,.265,.21]],u3=[.066,.067,.071],f3=[.31,.3,.28],Ed=16,rh=i=>`vec3(${i.map(t=>t.toFixed(4)).join(", ")})`,hm=`
const vec3 KINDS[16] = vec3[16](${h3.map(rh).join(", ")});
const vec3 ASPHALT = ${rh(u3)}, WALK = ${rh(f3)};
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
  float hd = float(lanes) * ${(ah/2).toFixed(2)}, lane = (a + hd) / ${ah.toFixed(1)}, soft = 1.0 - smoothstep(0.4, 2.0, px);
  if (abs(a) < hd) c *= 1.0 + soft * (0.10 * cos((lane - 0.5) * 12.566) - 0.02);
  if (px > 1.6) return c;
  float white = 0.0, gold = 0.0, i = floor(lane + 0.5), x = (lane - i) * ${ah.toFixed(1)}, fade = 1.0 - smoothstep(0.7, 1.6, px);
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
`,Ga=1024,il=512,Yi=4,um=14,we=2**um,Ki=32,d3=2300,p3=900,ka=1e3,ws=1100,fm=`
uniform float uFront;
float grown(vec3 at, float rank, float near, float far) {
  float d = length(at), to = near + (far - near) * pow(1.0 - rank, 2.2);
  float g = clamp((to - d) / (0.16 * to + 25.0), 0.0, 1.0) * clamp((uFront - length(at.xz)) / 220.0, 0.0, 1.0);
  float b = g - 1.0; return g <= 0.0 ? 0.0 : 1.0 + 2.3 * b * b * b + 1.3 * b * b;
}`,oh=Bt+Jn+fm+`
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
}`,Td=Bt+ln+`
in vec3 vP, vN, vQ; flat in vec4 vHow; in float vLeaf; out vec4 o;
void main() {
  float d = length(vP), fine = 1.0 - smoothstep(120.0, 420.0, d); vec3 n = normalize(vN), v = vP / d, c; stand(vP, vec3(n.x * 0.4, 0.8, n.z * 0.4));
  if (vLeaf < 0.5) c = vec3(0.085, 0.065, 0.048) * light(n);
  else {
    float a = noise(vQ.xz * 1.1 + vQ.y * 0.9), b = noise(vQ.xy * 2.7 + vQ.z * 1.9), leaf = mix(0.5, a * 0.6 + b * 0.4, 0.35 + 0.65 * fine);
    // its edge is leaves, not a line
    if (fine > 0.02 && vHow.y < 1.5 && abs(dot(n, v)) < 0.42 * fine && b < 0.52) discard;
    c = vHow.y > 1.5 ? vec3(0.075, 0.125, 0.035) : vHow.y > 0.5 ? mix(vec3(0.020, 0.050, 0.026), vec3(0.034, 0.066, 0.030), vHow.x) : mix(mix(vec3(0.034, 0.078, 0.020), vec3(0.074, 0.118, 0.026), vHow.x), vec3(0.105, 0.110, 0.030), step(0.93, vHow.z));
    c *= 0.55 + 0.95 * leaf;
    n = normalize(n + (vec3(a, b, noise(vQ.zy * 1.6)) - 0.5) * 0.9);
    float through = pow(max(dot(v, uSun), 0.0), 3.0) * 0.8, wrap = max(dot(n, uSun) * 0.72 + 0.28, 0.0);
    c = c * (SUNLIGHT * wrap + mix(uSkyDown * vec3(0.55, 0.62, 0.5), uSkyUp, n.y * 0.5 + 0.5) * skyOn + thrown) + c * vec3(0.64, 0.70, 0.30) * SUNLIGHT * through; c = snowed(c, vec3(n.x, n.y * 0.7 + 0.35, n.z), vQ.xz);
  }
  o = film(air(c, vP));
}`,lh=Bt+Jn+fm+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position, normal; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; float g = grown(o, how.x, 420.0, ${ws.toFixed(1)}), c = cos(at.w), s = sin(at.w), kind = floor(how.z * 255.0 + 0.5);
  vec3 q = position; if (kind > 0.5 && kind < 1.5) q *= vec3(1.25, 1.45, 1.08); q *= 0.94 + 0.12 * how.w;
  vec3 p = bend(o + vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c) * g); vP = p; vQ = position; vHow = vec4(how.y, kind, how.w, how.x); vN = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,ch=Bt+ln+`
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
}`,Ad=Bt+Jn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFront, uFar; in vec3 position; in vec4 road; out vec3 vP, vW; out vec3 vA; flat out int vCode;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float up = clamp((uFront - length(p.xz)) / 500.0, 0.0, 1.0) * (1.0 - smoothstep(0.84, 0.99, length(p) / uFar)); up = up * up * (3.0 - 2.0 * up);
  p.y -= (1.0 - up) * 70.0; p = bend(p); vP = p; vW = position; vA = road.xyw; vCode = int(road.z + 0.5);
  gl_Position = up > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,Rd=Bt+ln+yo+hm+`
in vec3 vP, vW, vA; flat in int vCode; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy) + 1e-9); if (dot(n, vP) > 0.0) n = -n; float px = max(length(dx), length(dy)); vec3 c; stand(vP, n);
  if (vCode >= ${cm}) { c = painted(asphalt(vW.xz, px), vA.x, vA.z, vA.y, vCode, px); }
  else if (vCode == ${bu}) c = rails(vec3(0.15, 0.135, 0.12), vA.x, vA.y, px);
  else { float fine = 1.0 - smoothstep(0.2, 1.4, px); c = vec3(0.29, 0.28, 0.265) * (0.86 + 0.22 * noise(vec2(vA.y * 0.12, vW.y * 0.3)) + 0.16 * fine * (noise(vec2(vA.y * 1.4, vW.y * 2.0)) - 0.5)); c *= 1.0 - 0.3 * fine * band(vA.y / 12.0, 0.0, 0.02, px / 12.0); }
  // its lamps, what they come to between them
  o = film(air(c * (light(n) + LAMP * uHour.y * 3.2 * max(n.y, 0.0)), vP));
}`;function Cd(i,t){const e=[],n=[],s=(r,o)=>{for(let c=0;c+1<o;c++)for(let l=0;l<i;l++){const h=r+c*(i+1)+l,u=h+i+1;n.push(h,u,h+1,h+1,u,u+1)}};for(const[r,o]of[[1,t],[0,2]]){const c=e.length/3;for(let l=0;l<o;l++)for(let h=0;h<=i;h++)e.push(h/i,l/(o-1),r);s(c,o)}const a=new ge;return a.setAttribute("position",new ae(e,3)),a.setIndex(n),a}function m3(){const i=[],t=[],e=[],n=(a,r,o,c,l,h=a,u=r,f=l)=>{const d=[[a,o,-l],[r,o,-l],[r,o,l],[a,o,l],[h,c,-f],[u,c,-f],[u,c,f],[h,c,f]];for(const[g,v,m,p,_]of[[4,7,6,5,[0,1,0]],[0,4,5,1,[0,0,-1]],[2,6,7,3,[0,0,1]],[1,5,6,2,[1,0,0]],[3,7,4,0,[-1,0,0]]]){const x=i.length/3;for(const y of[g,v,m,p])i.push(...d[y]),t.push(..._);e.push(x,x+1,x+2,x,x+2,x+3)}};n(-2.25,2.25,.22,.92,.9),n(-1.7,.95,.92,1.46,.84,-1.2,.3,.7);const s=new ge;return s.setAttribute("position",new ae(i,3)),s.setAttribute("normal",new ae(t,3)),s.setIndex(e),s}const g3=[[-11,49.5,2,61],[122,24,146,46],[112,-44,180,-10],[68,5,90,36],[16,-35,41,-15],[97,1,106,21],[29,-12,42,5]];class v3{constructor(t,e){this.jobs=t,this.regions=e,this.none=new ia(new Uint8Array(4),1,1),this.none.needsUpdate=!0,this.carAt.setUsage(Qa),this.carHow.setUsage(Qa),this.cars=new jt(this.instanced(this.car,this.carAt,this.carHow),this.material(lh,ch,{value:1e9})),this.cars.frustumCulled=!1,this.group.add(this.cars)}group=new fn;none;gold={value:1};reach={value:2800};tiles=new Map;near=Cd(8,7);far=Cd(5,5);car=m3();cars;carAt=new An(new Float32Array(ka*4),4);carHow=new An(new Uint8Array(ka*4),4,!0);asking=0;left=!1;cabs=!1;wanting=0;bytes=0;moving=0;ms=[];plenty=1;material(t,e,n,s=Ni){return new We({glslVersion:ze,vertexShader:t,fragmentShader:e,side:s,uniforms:{...Wt,uFront:n,uFar:this.reach,uGold:this.gold}})}instanced(t,e,n){const s=new Us;s.index=t.index;for(const a of Object.keys(t.attributes))s.setAttribute(a,t.getAttribute(a));return s.setAttribute("at",e),s.setAttribute("how",n),s.instanceCount=0,s}distance(t,e){const n=e.k/we,s=li((t.x+.5)/we-e.mx)*e.k,a=((t.y+.5)/we-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(a)-n/2))}update(t,e,n,s){this.wanting=0;const a=this.reach.value,r=[],{lon:o,lat:c}=t.at;if(this.gold.value=o<-30?1:0,this.left=g3.some(([l,h,u,f])=>o>l&&o<u&&c>h&&c<f),this.cabs=o>-74.05&&o<-73.85&&c>40.68&&c<40.9,s<d3&&s>-500)for(const[l,h]of[[t.at,a],[n,a*.5]]){const u=Je(l.lon),f=Ye(l.lat),d=h/t.k;for(let g=Math.max(0,Math.floor((f-d)*we));g<=Math.min(we-1,Math.floor((f+d)*we));g++)for(let v=Math.floor((u-d)*we);v<=Math.floor((u+d)*we);v++){const m=(v%we+we)%we,p=`${m}/${g}`;let _=this.tiles.get(p);if(!_){if(_={x:m,y:g,key:p,width:oo*Math.cos(jn((g+.5)/we)*Math.PI/180)/we,s:null,field:null,mean:null,deck:null,chunks:[],bins:new Map,born:0,dist:0,asked:!1,failed:0,mats:[],bytes:0,lines:[],front:{value:0},low:0,high:0},_.dist=this.distance(_,t),l===t.at&&_.dist>a)continue;this.tiles.set(p,_)}_.s||(this.wanting++,!_.asked&&e>_.failed&&!r.includes(_)&&r.push(_))}}r.sort((l,h)=>this.distance(l,t)-this.distance(h,t));for(const l of r){if(this.asking>=2)break;this.load(l,e)}for(const l of this.tiles.values()){if(l.dist=this.distance(l,t),!l.asked&&l.dist>a+l.width){this.drop(l);continue}if(!l.s)continue;l.born||(l.born=e),l.front.value=Math.max(0,l.dist-100)+(e-l.born)*p3;const h={mx:l.x/we,my:l.y/we,alt:0,k:l.width*we};l.deck&&(l.deck.visible=l.dist<a,t.place(l.deck,h));const u=li(h.mx-t.mx)*t.k,f=(h.my-t.my)*t.k,d=l.width/Yi/2;for(const g of l.chunks){const v=Math.hypot(Math.max(0,Math.abs(u+g.x)-d),Math.max(0,s-40),Math.max(0,Math.abs(f+g.z)-d));if(g.trees){const m=this.count(g.ranks,v,420,a);if(g.trees.visible=m>0,m){const p=g.trees.geometry,_=v<500?this.near:this.far;p.index!==_.index&&(p.index=_.index,p.setAttribute("position",_.getAttribute("position"))),p.instanceCount=m,t.place(g.trees,h)}}if(g.cars){const m=this.count(g.carRanks,v,420,ws);g.cars.visible=m>0,m&&(g.cars.geometry.instanceCount=m,t.place(g.cars,h))}}}this.drive(t,e,s)}count(t,e,n,s){if(e>=s)return 0;const a=(e<=n?1:1-((e-n)/(s-n))**(1/2.2))*255*this.plenty;let r=0,o=t.length;for(;r<o;){const c=r+o>>1;t[c]<=a?r=c+1:o=c}return r}drive(t,e,n){let s=0;const a=this.carAt.array,r=this.carHow.array;if(n<ws)for(const o of this.tiles.values()){if(!o.s||o.dist>ws||s>=ka)continue;const c=li(o.x/we-t.mx)*t.k,l=(o.y/we-t.my)*t.k,h=t.k/(o.width*we);for(let u=0;u<o.lines.length&&s<ka;u++){const{r:f,s:d,box:g}=o.lines[u],v=f.p,m=d.length,p=d[m-1],_=Math.floor(p/f.gap);if(!_)continue;const x=Math.max(0,g[0]*h+c,-(g[2]*h+c)),y=Math.max(0,g[1]*h+l,-(g[3]*h+l)),b=x*x+y*y+n*n;if(b>ws*ws)continue;const S=b<=420*420?255:255*(1-((Math.sqrt(b)-420)/(ws-420))**(1/2.2)),E=p/_;for(let A=0;A<f.lanes&&s<ka;A++){const w=(A+.5)*3.3-f.hd,M=!f.one&&(f.lanes===1?!1:w<0!==this.left),R=e*f.v*(.85+.3*((u*7+A*13)%10/10))*(M?-1:1)+u*37.3+A*11.9,P=Math.floor(R/E),I=R-P*E;for(let F=0;F<_&&s<ka;F++){const H=((F-P)%_+_)%_,N=(Math.imul(H+1,2654435761)^Math.imul(u+3,1597334677)^Math.imul(A+5,951274213))>>>0,z=N>>>8&255;if(z>S||(N&255)>235-60*(1-this.plenty))continue;const U=I+F*E;let W=1,X=m-1;for(;W<X;){const mt=W+X>>1;d[mt]<U?W=mt+1:X=mt}const J=Math.max(.01,d[W]-d[W-1]),ut=Math.min(1,(U-d[W-1])/J),ht=W*3-3,Lt=(v[ht+3]-v[ht])/J,yt=(v[ht+5]-v[ht+2])/J,Y=(v[ht]+(v[ht+3]-v[ht])*ut-yt*w)*h+c,Q=(v[ht+2]+(v[ht+5]-v[ht+2])*ut+Lt*w)*h+l,dt=420+(ws-420)*(1-z/255)**2.2;if(Y*Y+Q*Q+n*n>dt*dt)continue;const At=Math.min(1,Math.min(U,p-U)/14);a[s*4]=Y,a[s*4+1]=v[ht+1]+(v[ht+4]-v[ht+1])*ut-t.alt+.05-(1-At)*2.2,a[s*4+2]=Q,a[s*4+3]=Math.atan2(yt,Lt)+(M?Math.PI:0),r[s*4]=z,r[s*4+1]=N>>>15&255,r[s*4+2]=this.cabs&&(N>>>23&7)<3?2:(N>>>26)%8===0?1:0,r[s*4+3]=N>>>3&255,s++}}}}this.moving=s,this.cars.geometry.instanceCount=s,this.cars.visible=s>0,s&&(this.carAt.needsUpdate=this.carHow.needsUpdate=!0)}async load(t,e){t.asked=!0,this.asking++;let n=0;try{const s=await this.jobs.ask({do:"street",x:t.x,y:t.y,regions:await this.regions(t.x/we,t.y/we,(t.x+1)/we,(t.y+1)/we)}),a=s.street;this.ms.push(s.ms??0),t.field=new ia(a.field,Ga,Ga),t.field.needsUpdate=!0,t.mean=new ia(a.mean,il,il),t.mean.generateMipmaps=!0,t.mean.minFilter=ts,t.mean.magFilter=Ue,t.mean.anisotropy=4,t.mean.needsUpdate=!0;for(const h of[t.field,t.mean])h.onUpdate=()=>{h.image={data:null,width:h.image.width,height:h.image.height},h.onUpdate=null};n+=Ga*Ga*4+Math.round(il*il*16/3);const r=this.material(oh,Td,t.front,Ne),o=this.material(lh,ch,t.front),c=this.material(Ad,Rd,t.front,Ne);if(t.mats=[r,o,c],a.deck){const h=new ge;h.setAttribute("position",new se(a.deck.pos,3)),h.setAttribute("road",new se(a.deck.road,4)),h.setIndex(new se(a.deck.idx,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=80,t.deck=new jt(h,c),this.group.add(t.deck),n+=a.deck.pos.byteLength+a.deck.road.byteLength+a.deck.idx.byteLength,t.low=1/0,t.high=-1/0;for(let u=0;u<a.spans.length;u+=7){const f=a.spans,d=f[u+6],g=v=>Math.max(0,Math.min(Ki-1,Math.floor(v/t.width*Ki)));t.low=Math.min(t.low,f[u+1],f[u+4]),t.high=Math.max(t.high,f[u+1],f[u+4]);for(let v=g(Math.min(f[u+2],f[u+5])-d);v<=g(Math.max(f[u+2],f[u+5])+d);v++)for(let m=g(Math.min(f[u],f[u+3])-d);m<=g(Math.max(f[u],f[u+3])+d);m++){const p=t.bins.get(v*Ki+m);p?p.push(u):t.bins.set(v*Ki+m,[u])}}}const l=(h,u,f,d)=>{const g=u?h.ends[u-1]:0,v=h.ends[u];if(v<=g)return[null,new Uint8Array(0)];const m=h.at.slice(g*4,v*4),p=h.how.slice(g*4,v*4),_=this.instanced(f,new An(m,4),new An(p,4,!0));let x=1/0,y=-1/0;for(let E=1;E<m.length;E+=4)x=Math.min(x,m[E]),y=Math.max(y,m[E]);const b=t.width/Yi;_.boundingSphere=new da(new B((u%Yi+.5)*b,(x+y)/2+6,(Math.floor(u/Yi)+.5)*b),Math.hypot(b*.71,(y-x)/2+16)+12);const S=new jt(_,d);return S.visible=!1,this.group.add(S),n+=m.byteLength+p.byteLength,[S,Uint8Array.from({length:v-g},(E,A)=>p[A*4])]};for(let h=0;h<Yi*Yi;h++){const[u,f]=l(a.trees,h,this.far,r),[d,g]=l(a.parked,h,this.car,o),v=t.width/Yi;t.chunks.push({trees:u,cars:d,ranks:f,carRanks:g,x:(h%Yi+.5)*v,z:(Math.floor(h/Yi)+.5)*v})}t.lines=a.runs.map(h=>{const u=h.p.length/3,f=new Float32Array(u),d=[1/0,1/0,-1/0,-1/0];for(let g=0;g<u;g++){const v=h.p[g*3],m=h.p[g*3+2];g&&(f[g]=f[g-1]+Math.hypot(v-h.p[g*3-3],m-h.p[g*3-1])),d[0]=Math.min(d[0],v),d[1]=Math.min(d[1],m),d[2]=Math.max(d[2],v),d[3]=Math.max(d[3],m)}return{r:h,s:f,box:d}}),a.field=a.mean=new Uint8Array(0),a.trees=a.parked={at:new Float32Array(0),how:new Uint8Array(0),ends:new Uint32Array(0)},a.deck=null,t.s=a,t.bytes=n,this.bytes+=n}catch(s){t.failed=e+6,console.warn(`street ${t.key}:`,s.message)}finally{t.asked=!1,this.asking--}}drop(t){for(const e of[t.deck,...t.chunks.flatMap(n=>[n.trees,n.cars])])if(e)if(this.group.remove(e),e===t.deck)e.geometry.dispose();else{const n=e.geometry;for(const s of Object.keys(n.attributes))s!=="at"&&s!=="how"&&n.deleteAttribute(s);n.index=null,n.dispose()}this.bytes-=t.bytes,t.field?.dispose(),t.mean?.dispose();for(const e of t.mats)e.dispose();this.tiles.delete(t.key)}of(t,e,n){const s=2**(t-um),a=this.tiles.get(`${Math.floor(e/s)}/${Math.floor(n/s)}`);return a?.s&&a.field?{field:a.field,mean:a.mean,at:[e/s%1,n/s%1,1/s],front:a.front.value}:null}at(t){const e=Je(t.lon)*we,n=Ye(t.lat)*we,s=this.tiles.get(`${Math.floor(e)}/${Math.floor(n)}`);if(!s?.s||!s.deck||t.alt>s.high+1.2||t.alt<s.low-2)return!1;const a=(e-s.x)*s.width,r=(n-s.y)*s.width,o=s.s.spans;for(const c of s.bins.get(Math.min(Ki-1,Math.floor(r/s.width*Ki))*Ki+Math.min(Ki-1,Math.floor(a/s.width*Ki)))??[]){const l=o[c+3]-o[c],h=o[c+5]-o[c+2],u=Math.max(0,Math.min(1,((a-o[c])*l+(r-o[c+2])*h)/Math.max(.01,l*l+h*h)));if(Math.hypot(a-o[c]-l*u,r-o[c+2]-h*u)<o[c+6]&&Math.abs(o[c+1]+(o[c+4]-o[c+1])*u-.3-t.alt)<1.2)return!0}return!1}ready(t){return!!this.tiles.get(`${Math.floor(Je(t.lon)*we)}/${Math.floor(Ye(t.lat)*we)}`)?.s}get count_(){let t=0;for(const e of this.tiles.values())e.s&&t++;return{tiles:t,bytes:this.bytes,moving:this.moving}}warm(){const t=new An(new Float32Array([0,0,-50,5]),4),e=new An(new Uint8Array(4),4,!0),n=(a,r,o)=>{const c=this.instanced(a,t,e);return c.instanceCount=1,new jt(c,this.material(r,o,{value:1e9},r===oh?Ne:Ni))},s=new ge;return s.setAttribute("position",new ae([0,0,-50,1,0,-50,0,1,-50],3)),s.setAttribute("road",new ae(new Float32Array(12),4)),[n(this.near,oh,Td),n(this.car,lh,ch),new jt(s,this.material(Ad,Rd,{value:1e9},Ne))]}}const Tn=32;function x3(){const i=Tn+1,t=[];for(let e=0;e<Tn;e++)t.push(e);for(let e=0;e<Tn;e++)t.push(e*i+Tn);for(let e=Tn;e>0;e--)t.push(Tn*i+e);for(let e=Tn;e>0;e--)t.push(e*i);return t}function y3(){const i=Tn+1,t=[],e=x3();for(let n=0;n<Tn;n++)for(let s=0;s<Tn;s++){const a=n*i+s,r=a+1,o=a+i,c=o+1;t.push(a,o,r,r,o,c)}return e.forEach((n,s)=>{const a=e[(s+1)%e.length],r=i*i+s,o=i*i+(s+1)%e.length;t.push(n,a,r,a,o,r)}),Uint16Array.from(t)}function Pd(i,t,e){const n=Tn+1,s=Math.max(0,Math.min(Tn-1e-6,t*Tn)),a=Math.max(0,Math.min(Tn-1e-6,e*Tn)),r=Math.floor(s),o=Math.floor(a),c=s-r,l=a-o,h=o*n+r;return c+l<=1?i[h]+(i[h+1]-i[h])*c+(i[h+n]-i[h])*l:i[h+n+1]+(i[h+n]-i[h+n+1])*(1-c)+(i[h+1]-i[h+n+1])*(1-l)}const hh=6,Ld=16,kd=1.9,_3=Bt+Jn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh;
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vMorph = max(smoothstep(0.72, 0.98, d / uEyeSplit), uFresh);
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,M3=Bt+ln+yo+hm+`
uniform sampler2D uField, uMean; uniform vec4 uStreetAt; uniform float uFront, uStreetFar;
uniform float uCity; uniform sampler2D uNight; uniform vec3 uNightAt; uniform sampler2D uMap, uUp; uniform vec4 uMapAt, uUpAt; uniform vec2 uCorner; uniform float uWidth;
in vec3 vP; in vec2 vUv; in vec2 vSlope; in float vMorph; in float vH; out vec4 o;
// a kind of ground, up close: grass is mown or not, paving is laid
vec3 kindOf(int k, vec2 w, float px) {
  vec3 c = KINDS[k]; float fine = 1.0 - smoothstep(0.2, 0.9, px), mid = 1.0 - smoothstep(1.0, 5.0, px);
  if (k == ${a3} || k == ${r3} || k == ${Sd}) { c *= 1.0 + mid * 0.5 * (noise(w * 0.16) - 0.5) + fine * 0.6 * (noise(w * 2.3) - 0.5); if (k == ${Sd}) c *= 1.0 + 0.16 * mid * (step(0.5, fract(w.x / 11.0)) - 0.5); }
  else if (k == ${s3} || k == ${o3}) c *= 1.0 + mid * 0.42 * (h21(floor(w / 13.0)) - 0.5) + mid * 0.24 * (noise(w * 0.21) - 0.5) + fine * 0.18 * (noise(w * 2.9) - 0.5);
  else c *= 1.0 + mid * 0.3 * (noise(w * 0.2) - 0.5) + fine * 0.3 * (noise(w * 1.9) - 0.5);
  return c;
}
// the streets of a tile at a point of it: what they make of the photograph's colour, and whether it is water
vec3 street(vec3 photo, vec2 uv, vec2 w, float px, inout float water, inout float lamp) {
  vec4 far = texture(uMean, uv); vec3 c = mix(photo, far.rgb * far.rgb, far.a);
  // from far off a street's lamps are what they come to, wherever it is paved
  // but a square is not lit as a street is, and grass and water are not at all
  lamp = far.a * 0.27 * (1.0 - smoothstep(-0.02, 0.03, max(c.g * 1.02, c.b) - max(c.r, min(c.g, c.b) * 1.02))) * (1.0 - 0.82 * smoothstep(0.17, 0.27, c.r));
  float near = 1.0 - smoothstep(1.2, 3.6, px);
  if (near <= 0.0) return c; float lit = 0.0;
  vec2 q = uv * ${Ga}.0 - 0.5; ivec2 b = ivec2(floor(q)); vec2 f = q - vec2(b); int at = (f.x > 0.5 ? 1 : 0) + (f.y > 0.5 ? 2 : 0);
  ivec4 t[4]; float share[4];
  for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i & 1, i >> 1); t[i] = ivec4(texelFetch(uField, clamp(b + o, ivec2(0), ivec2(${Ga-1})), 0) * 255.0 + 0.5); share[i] = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y); }
  // the kerb lies between texels; what is along and across is the nearest's, helped by those that speak of the same road
  float edge = 0.0, wet = 0.0, a = 0.0, s = 0.0, sum = 0.0; vec3 g = vec3(0.0); ivec4 m = t[at];
  for (int i = 0; i < 4; i++) {
    int k = t[i].w; edge += share[i] * float(t[i].x);
    g += share[i] * (k == 0 ? photo : k >= ${sh} ? WALK * (1.0 + 0.16 * (1.0 - smoothstep(0.3, 1.4, px)) * (h21(floor(w / 1.5)) - 0.5)) : kindOf(k == ${bu} ? ${l3} : k, w, px)); wet += k == ${c3} ? share[i] : 0.0;
    int along = t[i].z - m.z; along += along > 128 ? -256 : along < -128 ? 256 : 0;
    if (k == m.w && abs(t[i].y - m.y) < 28 && abs(along) < 28) { a += share[i] * float(t[i].y); s += share[i] * float(m.z + along); sum += share[i]; }
  }
  edge = edge / 8.0 - ${Ed}.0; a = a / max(sum, 0.01) / 8.0 - ${Ed}.0; s = s / max(sum, 0.01) / 8.0;
  if (m.w >= ${sh}) {
    vec3 r = asphalt(w, px);
    if (m.w >= ${cm}) r = painted(r, a, abs(a) - edge, s, m.w, px); else r = crossing(r, a, s, px);
    float on = clamp(0.5 - edge / max(px, 0.12), 0.0, 1.0), kerb = stroke(edge - 0.1, 0.12, px) * (1.0 - smoothstep(0.4, 1.4, px));
    g = mix(g, r, on); g = mix(g, vec3(0.42, 0.41, 0.39), kerb * 0.6);
  } else if (m.w == ${bu}) g = rails(g, a, s, px);
  if (uHour.y > 0.01 && m.w >= ${sh}) {
    // a lamp every thirty-two metres on one kerb, and between them on the other: a pool of light under each
    float hw = abs(a) - edge, far_ = min(s, 32.0 - s), mid_ = abs(s - 16.0), l = a + hw - 0.5, r = a - hw + 0.5;
    lit = exp(-(far_ * far_ + l * l) / 62.0) + exp(-(mid_ * mid_ + r * r) / 62.0); lit = lit * 1.15 + 0.10 * exp(-max(edge, 0.0) / 6.0);
  }
  lamp = mix(lamp, lit, near); water = max(water, wet * near);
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
  vec3 n = normalize(vec3(-vSlope.x, 1.0, -vSlope.y)); float d = length(vP);
  vec2 w = uCorner + vUv * uWidth; float px = max(length(dFdx(w)), length(dFdy(w))), town = 0.0, water = 0.0, lamp = 0.0; stand(vP, n);
  if (uStreetAt.w > 0.5) {
    // it spreads out from under the eye, and goes again before its tile does
    float lie = length(vP.xz); town = smoothstep(0.0, 260.0, uFront - lie + 150.0 * (noise(w * 0.012) - 0.5)) * (1.0 - smoothstep(0.8, 0.98, d / uStreetFar));
    if (town > 0.0) c = mix(c, street(c, uStreetAt.xy + vUv * uStreetAt.z, w, px, water, lamp), town);
  }
  // near the ground a pixel of the photograph is a metre or ten: grain of about its own size, gone before it could shimmer
  float near = 1.0 - smoothstep(150.0, 1400.0, d), close = 1.0 - smoothstep(30.0, 260.0, d);
  c *= 1.0 + (1.0 - town) * (near * 0.24 * (noise(w * 0.22) - 0.5) + close * 0.28 * (noise(w * 1.7) - 0.5));
  // the photograph has its own sun in it: ours is laid on lightly
  // the sun's light is laid on by how much more or less of it a slope gets than flat ground would, or every hill in a photograph would be lit twice
  float flat_ = max(uSun.y, 0.05), sun = max(dot(n, uSun), 0.0), lean = mix(sun, flat_ * clamp(sun / flat_, 0.0, 1.7), 0.35);
  float damp = uGround.x * (1.0 - smoothstep(4000.0, 9000.0, d)); c *= 1.0 - 0.42 * damp * (0.5 + 0.5 * town); c = snowed(c, n, w);
  { float g = dot(c, vec3(0.3, 0.55, 0.15)); c = max(mix(vec3(g), c, 1.0 + 0.30 * (1.0 - town)), 0.0) * (1.0 - 0.52 * smoothstep(0.10, 0.60, g)); }
  vec3 lit = c * (SUNLIGHT * (lean * 0.82 + 0.10) + mix(uSkyDown * 0.5, uSkyUp, 0.5 + 0.5 * n.y) * 1.12 * skyOn + thrown + uHour.z * vec3(1.1, 1.25, 1.6));
  // after dark: the lamps' pools near by, and past them what the towns show from space, a point to a lamp until a pixel holds many
  if (uHour.y > 0.01) {
    lit += c * LAMP * lamp * town * uHour.y * 7.5 + LAMP * smoothstep(0.75, 1.1, lamp) * town * uHour.y * 0.5;
    vec2 v = uNightAt.xy + vP.xz * uNightAt.z; float shine = v.x > 0.0 && v.y > 0.0 && v.x < 1.0 && v.y < 1.0 ? texture(uNight, v).r : 0.0; shine = max(shine - 0.24, 0.0) * 1.3; shine *= shine * 1.6;
    // none on water, few in parks and woods, as the photograph and the streets tell them
    shine *= (1.0 - 0.94 * smoothstep(0.0, 0.028, max(c.g, c.b) - c.r)) * (1.0 - water);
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
  float wet = (1.0 - smoothstep(0.2, 1.2, vH)) * (1.0 - smoothstep(0.10, 0.26, max(c.r, c.g * 0.8)));
  wet = max(wet, water * town);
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
}`;class w3{constructor(t,e,n,s=11e4){this.jobs=t,this.renderer=e,this.streets=n,this.far=s,this.images=new em(e)}group=new fn;tiles=new Map;index=new se(y3(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,e,n,s){const a=`${t}/${e}/${n}`;let r=this.tiles.get(a);return r||this.tiles.set(a,r={z:t,x:e,y:n,key:a,parent:s,kids:null,mesh:null,data:null,image:null,state:"new",failed:0,used:0,born:0,width:oo*Math.cos(jn((n+.5)/2**t)*Math.PI/180)/2**t,dist:0}),r.used=this.frame,r}update(t,e){this.frame++,this.drawn=0,this.wanting=0;const n=[],s=[],a=2**hh,r=l=>{const h=2**l.z,u=t.k/h,f=li((l.x+.5)/h-t.mx)*t.k,d=((l.y+.5)/h-t.my)*t.k,g=l.data?Math.max(0,l.data.min-t.alt,t.alt-l.data.max):0;return Math.hypot(Math.max(0,Math.abs(f)-u/2),g,Math.max(0,Math.abs(d)-u/2))},o=l=>{if(l.dist=r(l),l.state!=="here"){l.state==="new"&&e>l.failed&&n.push(l),this.wanting++;return}if(l.z<Ld&&l.dist<l.width*kd){l.kids=[0,1,2,3].map(u=>this.tile(l.z+1,l.x*2+(u&1),l.y*2+(u>>1),l));const h=l.kids.every(u=>u.state==="here");for(const u of l.kids)h?o(u):(u.dist=r(u),u.state==="new"&&e>u.failed&&n.push(u),u.state!=="here"&&this.wanting++);if(h)return}s.push(l)},c=this.far/t.k;for(let l=Math.max(0,Math.floor((t.my-c)*a));l<=Math.min(a-1,Math.floor((t.my+c)*a));l++)for(let h=Math.floor((t.mx-c)*a);h<=Math.floor((t.mx+c)*a);h++)o(this.tile(hh,(h%a+a)%a,l,null));n.sort((l,h)=>l.z-h.z||l.dist-h.dist);for(const l of n){if(this.asking>=10)break;this.load(l,e)}for(const l of this.tiles.values())l.mesh&&(l.mesh.visible=!1);for(const l of s){const h=l.mesh,u=h.material.uniforms;h.visible=!0,this.drawn++,l.born||(l.born=e),t.place(h,{mx:l.x/2**l.z,my:l.y/2**l.z,alt:0,k:oo*Math.cos(jn((l.y+.5)/2**l.z)*Math.PI/180)}),u.uEyeSplit.value=l.parent?l.parent.width*kd:1e9;const f=l.z>=14?this.streets.of(l.z,l.x,l.y):null;f?(u.uField.value=f.field,u.uMean.value=f.mean,u.uStreetAt.value.set(f.at[0],f.at[1],f.at[2],1),u.uFront.value=f.front):u.uStreetAt.value.w=0,u.uFresh.value=l.parent?Math.max(0,1-(e-l.born)/.7):0}if(this.frame%60===0)for(const l of this.tiles.values())l.used<this.frame-400&&l.state!=="asked"&&this.drop(l)}async load(t,e){t.state="asked",this.asking++;try{const[n,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=n.ground,t.image=s;const a=new ge;a.setAttribute("vert",new se(t.data.vert,4)),a.setAttribute("slope",new se(t.data.slope,2)),a.setIndex(this.index),a.boundingSphere=new da(new B(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const r=t.parent?.image??s,o=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],c=s.at(t.z,t.x,t.y),l=t.parent?r.at(t.parent.z,t.parent.x,t.parent.y):c,h=new We({glslVersion:ze,vertexShader:_3,fragmentShader:M3,uniforms:{...Wt,uGold:this.streets.gold,uStreetFar:this.streets.reach,uField:{value:this.streets.none},uMean:{value:this.streets.none},uStreetAt:{value:new Qt(0,0,1,0)},uFront:{value:0},uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCorner:{value:new Gt(t.x%64*t.width,t.y%64*t.width)},uMap:{value:s.tex},uUp:{value:r.tex},uMapAt:{value:new Qt(c[0],c[1],c[2],c[2])},uUpAt:{value:new Qt(l[0]+o[0]*l[2],l[1]+o[1]*l[2],l[2]*o[2],l[2]*o[2])}}});t.mesh=new jt(a,h),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(n){t.state="new",t.failed=e+4,console.warn(`ground ${t.key}:`,n.message)}finally{this.asking--}}drop(t){for(const e of t.kids??[])if(this.tiles.has(e.key))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.image&&this.images.release(t.image),this.tiles.delete(t.key)}heightAt(t,e){const n=Je(t),s=Ye(e),a=this.lately;if(a&&a.frame===this.frame){const r=2**a.t.z,o=n*r-a.t.x,c=s*r-a.t.y;if(o>=0&&c>=0&&o<1&&c<1)return Pd(a.t.data.h,o,c)}for(let r=Ld;r>=hh;r--){const o=2**r,c=Math.floor(n*o),l=Math.floor(s*o),h=this.tiles.get(`${r}/${c}/${l}`);if(h?.data)return this.lately={t:h,frame:this.frame},Pd(h.data.h,n*o-c,s*o-l)}return-1/0}ready(t,e,n=14){const s=2**n;return!!this.tiles.get(`${n}/${Math.floor(Je(t)*s)}/${Math.floor(Ye(e)*s)}`)?.data}}class b3{n=0;open=new Map;w;constructor(){this.w=[0,1,2].map(()=>{const t=new Worker(new URL(""+new URL("worker-lK5rpKhr.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=e=>{const n=this.open.get(e.data.n);this.open.delete(e.data.n),e.data.error?n?.no(new Error(e.data.error)):n?.ok(e.data)},t.onerror=e=>console.error("worker:",e.message),t})}ask(t){const e=++this.n;return new Promise((n,s)=>{this.open.set(e,{ok:n,no:s}),this.w[t.do==="ground"?0:t.do==="street"?2:1].postMessage({...t,n:e})})}}const sl=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],S3=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function E3(i){const t=i.p,e=i.n,n=t.length/3/e,s=[],a=[],r=[];for(let l=0;l<t.length;l+=3)s.push([t[l],t[l+1],t[l+2]]),a.push([0,0,0]);const o=(l,h,u)=>{const f=S3(sl(s[h],s[l]),sl(s[u],s[l]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){r.push([l,h,u]);for(const d of[l,h,u])for(let g=0;g<3;g++)a[d][g]+=f[g]}};for(let l=0;l+1<n;l++)for(let h=0;h+1<e;h++){const u=l*e+h,f=u+1,d=u+e+1,g=u+e,v=Math.hypot(...sl(s[u],s[d])),m=Math.hypot(...sl(s[f],s[g]));v<=m?(o(u,f,d),o(u,d,g)):(o(u,f,g),o(f,d,g))}const c=new Map;return s.forEach((l,h)=>{const u=l.map(d=>Math.round(d*1e3)).join(),f=c.get(u);if(f)for(let d=0;d<3;d++)f[d]+=a[h][d];else c.set(u,[...a[h]])}),s.forEach((l,h)=>{const u=c.get(l.map(d=>Math.round(d*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;a[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n:e,m:n,at:s,nr:a,tris:r}}function T3(i,t,e,n,s,a){const r=s[0]-n[0],o=s[1]-n[1],c=s[2]-n[2],l=a[0]-n[0],h=a[1]-n[1],u=a[2]-n[2],f=i-n[0],d=t-n[1],g=e-n[2],v=r*f+o*d+c*g,m=l*f+h*d+u*g,p=(N,z)=>{const U=f-r*N-l*z,W=d-o*N-h*z,X=g-c*N-u*z;return U*U+W*W+X*X};if(v<=0&&m<=0)return p(0,0);const _=i-s[0],x=t-s[1],y=e-s[2],b=r*_+o*x+c*y,S=l*_+h*x+u*y;if(b>=0&&S<=b)return p(1,0);const E=v*S-b*m;if(E<=0&&v>=0&&b<=0)return p(v/(v-b),0);const A=i-a[0],w=t-a[1],M=e-a[2],R=r*A+o*w+c*M,P=l*A+h*w+u*M;if(P>=0&&R<=P)return p(0,1);const I=R*m-v*P;if(I<=0&&m>=0&&P<=0)return p(0,m/(m-P));const F=b*P-R*S;if(F<=0&&S-b>=0&&R-P>=0){const N=(S-b)/(S-b+(R-P));return p(1-N,N)}const H=1/(F+I+E);return p(I*H,E*H)}function A3(i){const t=E3(i),e=i.hz??.2,n=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let a=0;a<t.tris.length;a+=6){const r=t.tris.slice(a,a+6).map(([c,l,h])=>[t.at[c],t.at[l],t.at[h]]),o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const c of r)for(const l of c)for(let h=0;h<3;h++)o[h]=Math.min(o[h],l[h]-e),o[h+3]=Math.max(o[h+3],l[h]+e);for(let c=0;c<3;c++)n[c]=Math.min(n[c],o[c]),n[c+3]=Math.max(n[c+3],o[c+3]);s.push({bb:o,t:r})}return{bb:n,d:(a,r,o)=>{let c=1/0;for(const l of s){const h=l.bb,u=Math.max(h[0]-a,a-h[3],0),f=Math.max(h[1]-r,r-h[4],0),d=Math.max(h[2]-o,o-h[5],0);if(!(u*u+f*f+d*d>c))for(const[g,v,m]of l.t){const p=T3(a,r,o,g,v,m);p<c&&(c=p)}}return Math.sqrt(c)-e}}}const Id=new WeakMap;function R3(i){return i.mesh==="prims"?.03:Math.max(.03,i.res/2)}const dm=2;function Su(i,t,e,n){const s=Math.abs(i)-e,a=Math.abs(t)-n,r=s>0?s:0,o=a>0?a:0;return Math.sqrt(r*r+o*o)+Math.min(Math.max(s,a),0)}function pm(i,t,e,n){const s=Math.hypot(i/e,t/n),a=Math.hypot(i/(e*e),t/(n*n));return a<1e-9?-Math.min(e,n):s*(s-1)/a}function C3(i,t,e){const n=Math.sqrt(3);let s=Math.abs(i)-e,a=t+e/n;if(s+n*a>0){const r=(s-n*a)/2,o=(-n*s-a)/2;s=r,a=o}return s-=Math.min(Math.max(s,-2*e),0),-Math.sqrt(s*s+a*a)*Math.sign(a)}function Dd(i,t,e,n){let s=1/0,a=!1;for(let r=0,o=t-1;r<t;o=r++){const c=i[o*2],l=i[o*2+1],h=i[r*2],u=i[r*2+1],f=h-c,d=u-l,g=e-c,v=n-l,m=Math.max(0,Math.min(1,(g*f+v*d)/(f*f+d*d||1))),p=g-f*m,_=v-d*m,x=p*p+_*_;x<s&&(s=x),l>n!=u>n&&e<f*(n-l)/(d||1e-12)+c&&(a=!a)}return a?-Math.sqrt(s):Math.sqrt(s)}const P3=i=>{const t=Math.min(1,Math.abs(i));return t*t*Math.sqrt(t)};function Ud(i,t,e,n){const s=2*Math.PI/n,a=Math.sqrt(i*i+t*t);let r=Math.atan2(t,i);r-=s*Math.floor(r/s)+s/2;const o=a*Math.sin(r),c=a*Math.cos(r);return{d:c-e*Math.cos(s/2),t:c>1e-6?o/(c*Math.tan(s/2)):0}}function L3(i,t,e,n,s,a){const r=i.yaw??0,o=Math.cos(r),c=Math.sin(r),l=i.lift,h=i.s==="round",u=i.n??0;if(r)for(let m=0;m<e;m++){const p=t[m*5+1],_=t[m*5+2],x=t[m*5+3],y=t[m*5+4],b=h?Math.max(x,y):Math.abs(o)*x+Math.abs(c)*y,S=h?b:Math.abs(c)*x+Math.abs(o)*y;s=m?[Math.min(s[0],p-b),Math.min(s[1],_-S),s[2],Math.max(s[3],p+b),Math.max(s[4],_+S),s[5]]:[p-b,_-S,s[2],p+b,_+S,s[5]]}if(l)for(let m=0;m<e;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+l[m])];const f=t[0],d=t[(e-1)*5],g=m=>{let p=0;for(;p+2<e&&m>t[(p+1)*5];)p++;return[p,Math.min(1,Math.max(0,(m-t[p*5])/Math.max(1e-6,t[(p+1)*5]-t[p*5])))]},v=(m,p)=>{let _=f+p*l[0];if(m<=_)return m-p*l[0];for(let x=0;x+1<e;x++){const y=t[x*5],b=t[(x+1)*5],S=b+p*l[x+1];if(m<=S&&S>_)return y+(b-y)*(m-_)/(S-_);_=S}return m-p*l[e-1]};return{sub:i.sub===1,k:i.k??0,look:i.look??0,bb:a(s),d:(m,p,_)=>{let x=l?v(_,1):_;for(let y=l?0:4;;y++){const[b,S]=g(x),E=N=>t[b*5+N]+(t[(b+1)*5+N]-t[b*5+N])*S,A=m-E(1),w=p-E(2),M=E(3),R=E(4),P=o*A+c*w,I=-c*A+o*w;if(y<4){const N=Math.abs(P)/Math.max(.001,M),z=Math.abs(I)/Math.max(.001,R),U=u?Ud(P,I*M/Math.max(.001,R),M,u):null,W=P3(U?U.t:Math.max(N,z)>1e-6?Math.min(N,z)/Math.max(N,z):0),X=U?1+U.d/Math.max(.001,M*Math.cos(Math.PI/u)):Math.max(N,z);x=v(_,W*Math.min(1,Math.max(0,X)));continue}const F=u&&u<16?Ud(P,I*M/Math.max(.001,R),M,u).d*Math.min(1,R/Math.max(.001,M)):h?pm(P,I,M,R):Su(P,I,M,R),H=Gr(F*n[b],Math.max(f-x,x-d));return H>0&&n[b]<.5?Math.max(H,Va(s,m,p,_)):H}}}}function Gr(i,t){return t>0?i>0?Math.sqrt(i*i+t*t):t:i>t?i:t}function k3(i){const t=I3(i),e=i.cut;if(!e?.length)return t;const n=t.d;let s=t.bb[5];for(const[a,r,o,c]of e)o>.05&&(s=Math.min(s,(c-Math.min(a*t.bb[0],a*t.bb[3])-Math.min(r*t.bb[1],r*t.bb[4]))/o));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(a,r,o)=>{let c=n(a,r,o);for(let l=0;l<e.length;l++){const h=e[l],u=h[0]*a+h[1]*r+h[2]*o-h[3];u>c&&(c=u)}return c}}}function I3(i){const t=i.k??0,e=i.look??0,n=i.sub===1,s=i.round??0,a=x=>[x[0]-t,x[1]-t,x[2]-t,x[3]+t,x[4]+t,x[5]+t];if(i.t==="box"){const[x,y,b]=i.c,[S,E,A]=i.e,w=i.yaw??0,M=Math.cos(w),R=Math.sin(w),P=Math.abs(M)*S+Math.abs(R)*E,I=Math.abs(R)*S+Math.abs(M)*E;return{sub:n,k:t,look:e,bb:a([x-P,y-I,b-A,x+P,y+I,b+A]),d:(F,H,N)=>{const z=F-x,U=H-y,W=M*z+R*U,X=-R*z+M*U,J=Math.abs(W)-S,ut=Math.abs(X)-E,ht=Math.abs(N-b)-A;return Math.hypot(Math.max(J,0),Math.max(ut,0),Math.max(ht,0))+Math.min(Math.max(J,ut,ht),0)}}}if(i.t==="patch"){const x=A3(i);return{sub:n,k:t,look:e,bb:a(x.bb),d:x.d}}if(i.t==="slab"){const[x,y,b]=i.c,[S,E,A]=i.e,w=i.a,M=Math.hypot(w[0],w[1],w[2])||1,R=i.roll??0,P=[w[0]/M,w[1]/M,w[2]/M];let I=[-P[1],P[0],0];const F=Math.hypot(I[0],I[1]);I=F<1e-6?[0,1,0]:[I[0]/F,I[1]/F,0];const H=[P[1]*I[2]-P[2]*I[1],P[2]*I[0]-P[0]*I[2],P[0]*I[1]-P[1]*I[0]],N=Math.cos(R),z=Math.sin(R),U=[0,1,2].map(J=>N*I[J]+z*H[J]),W=[0,1,2].map(J=>-z*I[J]+N*H[J]),X=[0,1,2].map(J=>Math.abs(P[J])*S+Math.abs(U[J])*E+Math.abs(W[J])*A);return{sub:n,k:t,look:e,bb:a([x-X[0],y-X[1],b-X[2],x+X[0],y+X[1],b+X[2]]),d:(J,ut,ht)=>{const Lt=J-x,yt=ut-y,Y=ht-b,Q=Math.abs(Lt*P[0]+yt*P[1]+Y*P[2])-S,dt=Math.abs(Lt*U[0]+yt*U[1]+Y*U[2])-E,At=Math.abs(Lt*W[0]+yt*W[1]+Y*W[2])-A;return Math.hypot(Math.max(Q,0),Math.max(dt,0),Math.max(At,0))+Math.min(Math.max(Q,dt,At),0)}}}if(i.t==="ell"){const[x,y,b]=i.c,[S,E,A]=i.e;return{sub:n,k:t,look:e,bb:a([x-S,y-E,b-A,x+S,y+E,b+A]),d:(w,M,R)=>{const P=w-x,I=M-y,F=R-b,H=Math.hypot(P/S,I/E,F/A),N=Math.hypot(P/(S*S),I/(E*E),F/(A*A));return N<1e-9?-Math.min(S,E,A):H*(H-1)/N}}}if(i.t==="loft"){const x=i.p,y=x.length/5;let b=[1/0,1/0,x[0],-1/0,-1/0,x[(y-1)*5]];for(let w=0;w<y;w++){const M=x[w*5+1],R=x[w*5+2],P=x[w*5+3],I=x[w*5+4];b=[Math.min(b[0],M-P),Math.min(b[1],R-I),b[2],Math.max(b[3],M+P),Math.max(b[4],R+I),b[5]]}const S=[];for(let w=0;w+1<y;w++){const M=Math.max(1e-6,x[(w+1)*5]-x[w*5]);let R=0;for(const[P,I]of[[1,3],[2,4]]){const F=x[w*5+P]-x[w*5+I],H=x[(w+1)*5+P]-x[(w+1)*5+I],N=x[w*5+P]+x[w*5+I],z=x[(w+1)*5+P]+x[(w+1)*5+I];R=Math.max(R,Math.abs(H-F)/M,Math.abs(z-N)/M)}S.push(1/Math.sqrt(1+R*R))}const E=x[0],A=x[(y-1)*5];return i.lift||i.n||i.yaw?L3(i,x,y,S,b,a):{sub:n,k:t,look:e,bb:a(b),d:(w,M,R)=>{let P=0;for(;P+2<y&&R>x[(P+1)*5];)P++;const I=x[P*5],F=x[(P+1)*5],H=Math.min(1,Math.max(0,(R-I)/Math.max(1e-6,F-I))),N=ht=>x[P*5+ht]+(x[(P+1)*5+ht]-x[P*5+ht])*H,z=w-N(1),U=M-N(2),W=N(3),X=N(4),J=(i.s==="round"?pm(z,U,W,X):Su(z,U,W-s,X-s)-s)*S[P],ut=Gr(J,Math.max(E-R,R-A));return ut>0&&S[P]<.5?Math.max(ut,Va(b,w,M,R)):ut}}}if(i.t==="prism"){const x=i.p,y=x.length/2,[b,S]=i.z;let E=[1/0,1/0,b,-1/0,-1/0,S];for(let w=0;w<y;w++)E=[Math.min(E[0],x[w*2]),Math.min(E[1],x[w*2+1]),b,Math.max(E[3],x[w*2]),Math.max(E[4],x[w*2+1]),S];const A=i.q;if(A){let w=0;for(let P=0;P<y;P++)E=[Math.min(E[0],A[P*2]),Math.min(E[1],A[P*2+1]),b,Math.max(E[3],A[P*2]),Math.max(E[4],A[P*2+1]),S];for(let P=0,I=y-1;P<y;I=P++)for(const F of[x,A]){const H=F[P*2]-F[I*2],N=F[P*2+1]-F[I*2+1],z=Math.hypot(H,N);if(!(z<1e-6))for(const U of[P,I])w=Math.max(w,Math.abs((A[U*2]-x[U*2])*N-(A[U*2+1]-x[U*2+1])*H)/z/Math.max(1e-6,S-b))}const M=1/Math.sqrt(1+w*w),R=new Float64Array(y*2);return{sub:n,k:t,look:e,bb:a(E),d:(P,I,F)=>{const H=Math.min(1,Math.max(0,(F-b)/(S-b)));for(let z=0;z<y*2;z++)R[z]=x[z]+(A[z]-x[z])*H;const N=Gr(Dd(R,y,P,I)*M,Math.max(b-F,F-S));return N>0&&M<.5?Math.max(N,Va(E,P,I,F)):N}}}return{sub:n,k:t,look:e,bb:a(E),d:(w,M,R)=>Gr(Dd(x,y,w,M),Math.max(b-R,R-S))}}const r=i.p,o=r.length/4,c=i.s??"square",l=i.hz??0,h=i.frame==="local",u=x=>c==="rect"?Math.hypot(x,l):x*(c==="square"?1.42:c==="tri"?1.16:1);let f=r[(o-1)*4]-r[0],d=r[(o-1)*4+1]-r[1],g=Math.hypot(f,d);g<1e-6&&(f=1,d=0,g=1);const v=[d/g,-f/g,0],m=[];for(let x=0;x+1<o;x++){const y=r[x*4],b=r[x*4+1],S=r[x*4+2],E=r[x*4+4]-y,A=r[x*4+5]-b,w=r[x*4+6]-S,M=Math.hypot(E,A,w);if(M<1e-6)continue;const R=E/M,P=A/M,I=w/M,F=Math.hypot(R,P),H=h&&F>.001?[P/F,-R/F,0]:v,N=H[0]*R+H[1]*P;let z=[H[0]-N*R,H[1]-N*P,-N*I];const U=Math.hypot(z[0],z[1],z[2])||1;z=z.map(X=>X/U);const W=[z[1]*I-z[2]*P,z[2]*R-z[0]*I,z[0]*P-z[1]*R];m.push({ax:y,ay:b,az:S,tx:R,ty:P,tz:I,len:M,ra:r[x*4+3],rb:r[x*4+7],s1:z,s2:W,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let x=0;x+1<m.length;x++){const y=m[x],b=m[x+1],S=Math.max(-1,Math.min(1,y.tx*b.tx+y.ty*b.ty+y.tz*b.tz)),E=Math.acos(S)/2,A=u(y.rb)*Math.tan(Math.min(E,1.2));y.e1=A,b.e0=A}for(const x of m){const y=u(Math.max(x.ra,x.rb)),b=x.ax+x.tx*(x.len+x.e1),S=x.ay+x.ty*(x.len+x.e1),E=x.az+x.tz*(x.len+x.e1),A=x.ax-x.tx*x.e0,w=x.ay-x.ty*x.e0,M=x.az-x.tz*x.e0;x.bb=[Math.min(A,b)-y,Math.min(w,S)-y,Math.min(M,E)-y,Math.max(A,b)+y,Math.max(w,S)+y,Math.max(M,E)+y]}let p=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let x=0;x<o;x++){const y=u(r[x*4+3]);p=[Math.min(p[0],r[x*4]-y),Math.min(p[1],r[x*4+1]-y),Math.min(p[2],r[x*4+2]-y),Math.max(p[3],r[x*4]+y),Math.max(p[4],r[x*4+1]+y),Math.max(p[5],r[x*4+2]+y)]}for(const x of m)for(let y=0;y<3;y++)p[y]=Math.min(p[y],x.bb[y]),p[y+3]=Math.max(p[y+3],x.bb[y+3]);const _=[];for(let x=0;x<m.length;x+=8){const y=m.slice(x,x+8),b=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const S of y)for(let E=0;E<3;E++)b[E]=Math.min(b[E],S.bb[E]),b[E+3]=Math.max(b[E+3],S.bb[E+3]);_.push({bb:b,segs:y})}return{sub:n,k:t,look:e,bb:a(p),d:(x,y,b)=>{let S=1/0;for(let E=0;E<_.length;E++){const A=_[E];if(!(Va(A.bb,x,y,b)>=S))for(let w=0;w<A.segs.length;w++){const M=A.segs[w];if(S<1e9&&Va(M.bb,x,y,b)>=S)continue;const R=x-M.ax,P=y-M.ay,I=b-M.az,F=R*M.tx+P*M.ty+I*M.tz,H=Math.min(1,Math.max(0,F/M.len)),N=M.ra+(M.rb-M.ra)*H;let z;if(c==="round"){const U=R-M.tx*H*M.len,W=P-M.ty*H*M.len,X=I-M.tz*H*M.len;z=Math.sqrt(U*U+W*W+X*X)-N}else{const U=R*M.s1[0]+P*M.s1[1]+I*M.s1[2],W=R*M.s2[0]+P*M.s2[1]+I*M.s2[2],X=(c==="tri"?C3(U,W,N-s*1.732):Su(U,W,N-s,(c==="rect"?l:N)-s))-s;z=Gr(X,Math.max(-F-M.e0,F-M.len-M.e1))}z<S&&(S=z)}}return S}}}function mm(i){let t=Id.get(i);if(t)return t;const e=i.prims.map(k3),n=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const o of e)if(!o.sub)for(let c=0;c<3;c++)n[c]=Math.min(n[c],o.bb[c]),n[c+3]=Math.max(n[c+3],o.bb[c+3]);n[2]=Math.max(n[2],-dm);const s=i.clip,a=i.whole?[...i.whole]:[...n];let r;if(s){const o=R3(i);r=[s[0]-o,s[1]-o,s[2]+o,s[3]+o],n[0]=Math.max(n[0],r[0]),n[1]=Math.max(n[1],r[1]),n[3]=Math.min(n[3],r[2]),n[4]=Math.min(n[4],r[3])}return t={prims:e,bb:n,exact:i.prims.every(o=>o.t!=="ell"&&!o.lift&&!(o.t!=="tube"&&o.k)),...s?{clip:s,draw:r,whole:a}:{}},Id.set(i,t),t}function Va(i,t,e,n){const s=i[0]-t>0?i[0]-t:t-i[3]>0?t-i[3]:0,a=i[1]-e>0?i[1]-e:e-i[4]>0?e-i[4]:0,r=i[2]-n>0?i[2]-n:n-i[5]>0?n-i[5]:0;return Math.sqrt(s*s+a*a+r*r)}function D3(i,t,e,n,s){const a=U3(i,t,e,n),r=i.draw;return r?Math.max(a,r[0]-t,t-r[2],r[1]-e,e-r[3]):a}function U3(i,t,e,n,s){let a=1e9;for(const r of i.prims){const o=Va(r.bb,t,e,n);if(r.sub){if(o>Math.abs(a)+r.k)continue;const l=-r.d(t,e,n);if(r.k>0){const h=Math.max(r.k-Math.abs(a-l),0)/r.k;a=Math.max(a,l)+h*h*r.k/4}else a=Math.max(a,l);continue}if(o>a+r.k)continue;const c=r.d(t,e,n);if(r.k>0){const l=Math.max(r.k-Math.abs(a-c),0)/r.k;a=Math.min(a,c)-l*l*r.k/4}else a=Math.min(a,c)}return Math.max(a,-(n+dm))}function N3(i,t,e){const n=t-i.x,s=e-i.y,a=Math.cos(i.yaw),r=Math.sin(i.yaw);return[n*a+s*r,-n*r+s*a]}function F3(i,t,e,n){const s=mm(i),[a,r]=N3(i,t,e);return a<s.bb[0]||r<s.bb[1]||n<0||a>s.bb[3]||r>s.bb[4]||n>s.bb[5]?!1:D3(s,a,r,n)<0}const O3=i=>({...i,x:0,y:0,yaw:i.yaw*Math.PI/180}),z3=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],uh=9e3,B3=Bt+Jn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color; out vec3 vP, vN, vW; out vec4 vC;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,H3=Bt+ln+yo+`
in vec3 vP, vN, vW; in vec4 vC; out vec4 o;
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
  o = film(air(c, vP));
}`;class G3{constructor(t,e){this.jobs=t,this.heightAt=e}group=new fn;cells=new Map;stands=new Map;mat=()=>new We({glslVersion:ze,vertexShader:B3,fragmentShader:H3,side:Ne,uniforms:{...Wt,uUp:{value:0},uTall:{value:0}}});near=[];nearKey="";asking=0;async read(t){for(const e of z3)try{const n=await fetch(e+t);if(n.ok&&n.headers.get("content-type")?.includes("json"))return await n.json()}catch{}return null}cell(t,e){const n=`${t}_${e}`;let s=this.cells.get(n);return s||this.cells.set(n,s=this.read(`near/${n}.json`).then(a=>a??[])),s}around(t,e,n){const s=[];for(let a=Math.floor((e-n)/2);a<=Math.floor((e+n)/2);a++)for(let r=Math.floor((t-n)/2);r<=Math.floor((t+n)/2);r++)s.push(this.cell(r,a));return s}async regions(t,e,n,s){const a=(await Promise.all(this.around(es((t+n)/2),jn((e+s)/2),.05))).flat(),r=[];for(const o of a){const c=o.region?.map(([l,h])=>[Je(l),Ye(h)]);c?.some(([l,h])=>l>t-2e-5&&l<n+2e-5&&h>e-2e-5&&h<s+2e-5)&&r.push(c)}return r}update(t,e,n){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,.15)).then(r=>{this.near=r.flat()}));for(const r of this.near){if(this.stands.has(r.id))continue;Math.hypot(li(Je(r.lon)-t.mx),Ye(r.lat)-t.my)*t.k<uh&&this.stands.set(r.id,{e:r,def:null,lm:null,mesh:null,anchor:za({lon:r.lon,lat:r.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const a=[...this.stands.values()].map(r=>({s:r,d:Math.hypot(li(r.anchor.mx-t.mx),r.anchor.my-t.my)*t.k})).sort((r,o)=>r.d-o.d);for(const{s:r,d:o}of a){if(!r.mesh){o>uh*1.3?this.stands.delete(r.e.id):!r.asked&&e>r.failed&&this.asking<3&&this.load(r,e);continue}if(o>uh*1.3){this.group.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.stands.delete(r.e.id);continue}const c=r.mesh.material.uniforms;if(!r.based){const l=this.heightAt(r.e.lon,r.e.lat);l>-1/0&&(r.base=r.base?r.base+(l-r.base)*Math.min(1,n*3):l,r.anchor.alt=r.base)}c.uUp.value=Math.min(1,c.uUp.value+n/1.2),r.mesh.visible=!0,t.place(r.mesh,r.anchor)}}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.read(`${t.e.id}.json`);if(!n)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:n})).landmark,a=new ge,r=this.mat();a.setAttribute("position",new se(s.pos,3)),a.setAttribute("normal",new se(s.nrm,3,!0)),a.setAttribute("color",new se(s.col,4,!0)),a.setIndex(new se(s.idx,1)),a.computeBoundingSphere(),r.uniforms.uTall.value=n.h,t.def=n,t.based=s.based,t.reach=s.reach,t.base=n.base??0,t.lm=O3(n),mm(t.lm),t.mesh=new jt(a,r),t.mesh.visible=!1,this.group.add(t.mesh)}catch(n){t.failed=e+20,console.warn(`landmark ${t.e.id}:`,n.message)}finally{t.asked=!1,this.asking--}}at(t){for(const e of this.stands.values()){if(!e.lm||!e.def)continue;const n=Ce({lon:e.e.lon,lat:e.e.lat,alt:e.base},t);if(!(Math.hypot(...n)>e.reach+5)&&F3(e.lm,n[0],-n[2],n[1]))return{id:e.def.id,name:e.def.name}}return null}get count(){let t=0;for(const e of this.stands.values())e.mesh&&t++;return t}get waiting(){let t=0;for(const e of this.stands.values())e.asked&&t++;return t}}const V3=32,En=300,Nd=2600,Ia=31,Fd=En/(Ia-1);function W3(i,t,e,n){const s=e*En,a=n*En,r=l=>t.mx+l/t.k,o=l=>t.my-l/t.k,c=new Float32Array(Ia*Ia);for(let l=0;l<Ia;l++)for(let h=0;h<Ia;h++)c[l*Ia+h]=i.ground(r(s+h*Fd),o(a+l*Fd));return{i:e,j:n,h:c,blocks:i.blocks(r(s),o(a+En),r(s+En),o(a))}}const Od=14,q3=4,$3=Bt+Jn+`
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
}`,X3=Bt+ln+yo+`
in vec3 vP, vN, vW, vF; flat in float vOut; uniform vec4 uPaint; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  stand(vP, n); vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), uPaint.rgb, uPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,Y3=Bt+Jn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; out vec3 vP, vN, vW; out float vOut;
void main() { vP = bend((modelMatrix * vec4(position, 1.0)).xyz); vN = mat3(modelMatrix) * normal; vW = wall.xyz; vOut = wall.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,K3=Bt+ln+`
in vec3 vP, vN, vW; in float vOut; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  stand(vP, n); o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,zd=new se(new Uint16Array([0,1,2,0,2,3]),1),j3=(()=>{const i=V3+1,t=[];for(let e=0;e<i-1;e++)for(let n=0;n<i-1;n++){const s=e*i+n;t.push(s,s+1,s+i+1,s,s+i+1,s+i)}return new se(Uint16Array.from(t),1)})();class Z3{constructor(t,e){this.site=t,this.cities=e,this.worker.onmessage=n=>{this.out--,n.data.run===this.run&&this.answer(n.data),this.waiting.splice(0).forEach(s=>s())},this.worker.onerror=n=>console.error("wreck:",n.message),this.group.visible=!1}group=new fn;mat=new We({glslVersion:ze,vertexShader:$3,fragmentShader:X3,uniforms:{...Wt,uCell:{value:1},uL:{value:new B},uB:{value:new B},uYaw:{value:new Gt(1,0)},uBYaw:{value:new Gt(1,0)},uWall:{value:new Qt},uPaint:{value:new Qt}}});heap=new We({glslVersion:ze,vertexShader:Y3,fragmentShader:K3,uniforms:{...Wt}});grids=new Map;pieces=new Map;heaps=new Map;standing=new Map;poses=new Map;bursts=[];worker=new Worker(new URL(""+new URL("wreck.worker-COkOrWfY.js",import.meta.url).href,import.meta.url),{type:"module"});frame=null;run=0;sent=new Set;queue=[];out=0;owed=0;idle=0;struck=!1;heard={felled:0,landed:[]};busy=!1;ms=0;waiting=[];tell(t){this.worker.postMessage(t)}here(t){const e=this.frame;return[li(Je(t.lon)-e.mx)*e.k,-(Ye(t.lat)-e.my)*e.k,t.alt]}geo(t,e,n){const s=this.frame;return{lon:es(s.mx+t/s.k),lat:jn(s.my-e/s.k),alt:n}}left(t){if(!this.frame)return!1;const e=this.here(t);return Math.hypot(e[0],e[1])>Nd}open(t){this.frame={mx:Je(t.lon),my:Ye(t.lat),k:mr(t.lat)},this.run++,this.sent.clear(),this.queue.length=0,this.busy=!1,this.owed=0,this.tell({do:"open",run:this.run,frame:this.frame})}give(t,e){const n=`${t}_${e}`;this.sent.has(n)||(this.sent.add(n),this.tell({do:"patch",patch:W3(this.site,this.frame,t,e)}))}near(t,e){(!this.frame||!this.standing.size&&!this.busy&&!this.struck&&this.left(t))&&this.open(t);const n=this.queue.shift();if(n){this.give(n[0],n[1]);return}const[s,a]=this.here(t),r=Math.floor(s/En),o=Math.floor(a/En);if(!(Math.hypot(s,a)>Nd*1.4)){for(const[c,l]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!this.sent.has(`${r+c}_${o+l}`)&&e(this.geo((r+c+.5)*En,(o+l+.5)*En,0))){this.give(r+c,o+l);return}}}hit(t){this.frame||this.open(t.at);const[e,n]=this.here(t.at),s=Math.floor(e/En),a=Math.floor(n/En),r=t.r+40;for(let o=a-1;o<=a+1;o++)for(let c=s-1;c<=s+1;c++)this.sent.has(`${c}_${o}`)||(e>c*En-r&&e<(c+1)*En+r&&n>o*En-r&&n<(o+1)*En+r?this.give(c,o):this.queue.some(l=>l[0]===c&&l[1]===o)||this.queue.push([c,o]));this.tell({do:"hit",blow:{at:{...t.at},v:[...t.v],r:t.r}}),this.struck=this.busy=!0,this.idle=0,this.bursts.push({at:{...t.at},r:t.r,v:[0,0,0],kind:"chips"})}tick(){this.frame&&this.struck&&(this.busy||this.idle++<30)&&(this.owed=Math.min(this.owed+1,8),this.out<2&&(this.tell({do:"step",ticks:this.owed}),this.out++,this.owed=0));const t=this.heard;return(t.felled||t.landed.length)&&(this.heard={felled:0,landed:[]}),t}async caught(){for(;this.out>0;)await new Promise(t=>this.waiting.push(t))}solid(t){if(!this.standing.size)return null;const[e,n,s]=this.here(t);for(const[a,{solid:r}]of this.standing){if(!r||s<r.oz)continue;const o=Math.cos(r.yaw),c=Math.sin(r.yaw),l=Math.floor((e*o+n*c-r.ox)/r.cell),h=Math.floor((-e*c+n*o-r.oy)/r.cell),u=Math.floor((s-r.oz)/r.cell);if(l>=0&&h>=0&&l<r.nx&&h<r.ny&&u<r.nz&&r.mat[l+r.nx*(h+r.ny*u)])return a}return null}*tops(){for(const t of this.standing.values())yield[t.id,t.top]}get opened(){return this.standing.size>0}answer(t){this.busy=t.busy,t.busy&&(this.idle=0),this.ms+=(t.ms/t.ticks-this.ms)*.08,this.heard.felled+=t.felled.length;for(const e of t.standing){const n=e.id.indexOf("#"),s=!this.standing.has(e.id);this.standing.set(e.id,e),this.put(this.grids,e.id,e.mesh,e.id),s&&this.cities.hide(e.id.slice(0,n),e.id.slice(n+1))}for(const e of t.pieces)this.put(this.pieces,e.id,e.mesh,e.of);for(let e=0;e<t.poses.length;e+=Od)this.poses.set(t.poses[e],t.poses.subarray(e,e+Od));for(const e of t.gone)this.put(this.pieces,e,null,""),this.poses.delete(e);for(const e of t.heaps)this.lay(e.key,e.pos,e.nrm,e.wall);for(let e=0;e<t.puffs.length;e+=q3)this.bursts.push({at:this.geo(t.puffs[e],t.puffs[e+1],t.puffs[e+2]),r:t.puffs[e+3],v:[0,0,0],kind:"dust"});for(let e=0;e<t.landed.length;e+=4)this.heard.landed.push({at:this.geo(t.landed[e],t.landed[e+1],t.landed[e+2]),r:t.landed[e+3]})}put(t,e,n,s){const a=t.get(e);if(!n){a&&(this.group.remove(a),a.geometry.dispose(),t.delete(e));return}const r=new Us;if(r.setIndex(zd),r.setAttribute("face",new An(n.faces,4)),r.instanceCount=n.faces.length/4,r.boundingSphere=new da(new B(n.ball[0],n.ball[2],-n.ball[1]),n.ball[3]),a){a.geometry.dispose(),a.geometry=r,Object.assign(a.userData.look,{cell:n.cell}),a.userData.look.l.set(...n.l);return}const o=new jt(r,this.mat),c=this.look(n,s);o.userData.look=c,o.onBeforeRender=()=>{const l=this.mat.uniforms;l.uCell.value=c.cell,l.uL.value=c.l,l.uB.value=c.b,l.uYaw.value=c.yaw,l.uBYaw.value=c.byaw,l.uWall.value=c.wall,l.uPaint.value=c.paint,this.mat.uniformsNeedUpdate=!0},this.group.add(o),t.set(e,o)}look(t,e){const n=this.frame,s=e.indexOf("#"),a=this.cities.paint(e.slice(0,s),e.slice(s+1))??{col:[.7,.68,.64],kind:1.5,x:n.mx,y:n.my,unit:n.k,base:0};return{cell:t.cell,l:new B(...t.l),b:new B(...t.b),yaw:new Gt(Math.cos(t.yaw),Math.sin(t.yaw)),byaw:new Gt(Math.cos(t.byaw),Math.sin(t.byaw)),wall:new Qt((n.mx-a.x)*a.unit,(n.my-a.y)*a.unit,a.unit/n.k,a.base),paint:new Qt(...a.col,a.kind)}}lay(t,e,n,s){const a=this.heaps.get(t);if(!e){a&&(this.group.remove(a),a.geometry.dispose(),this.heaps.delete(t));return}const r=new ge;if(r.setIndex(j3),r.setAttribute("position",new se(e,3)),r.setAttribute("normal",new se(n,3)),r.setAttribute("wall",new se(s,4)),r.computeBoundingSphere(),a){a.geometry.dispose(),a.geometry=r;return}const o=new jt(r,this.heap);this.group.add(o),this.heaps.set(t,o)}update(t,e){if(this.group.visible=!!this.frame&&this.standing.size>0,!this.group.visible)return;const n=this.frame;t.place(this.group,{mx:n.mx,my:n.my,alt:0,k:n.k});for(const[s,a]of this.poses){const r=this.pieces.get(s);if(!r)continue;const o=a[13]===1;if(o&&r.userData.still)continue;const c=r.userData.seen?1-Math.exp(-e*22):1;fh.set(a[1],a[3],-a[2]),r.position.lerp(fh,c),Bd.set(a[4],a[6],-a[5],a[7]),r.quaternion.slerp(Bd,c),r.userData.seen=!0,r.userData.still=o&&r.position.distanceToSquared(fh)<1e-4,!o&&a[11]>20&&Math.hypot(a[8],a[9],a[10])>6&&Math.random()<e*5&&this.bursts.push({at:this.geo(a[1],a[2],a[3]),r:Math.min(26,a[12]*1.1),v:[a[8]*.25,a[10]*.2,-a[9]*.25],kind:"dust"})}}drop(){for(const t of[this.grids,this.pieces,this.heaps]){for(const e of t.values())this.group.remove(e),e.geometry.dispose();t.clear()}this.standing.clear(),this.poses.clear(),this.frame=null,this.run++,this.busy=this.struck=!1,this.owed=0,this.tell({do:"drop"})}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}warm(){const t=new Us;t.setIndex(zd),t.setAttribute("face",new An(new Uint16Array(4),4)),t.instanceCount=1;const e=new ge;for(const[n,s]of[["position",3],["normal",3],["wall",4]])e.setAttribute(n,new se(new Float32Array(3*s),s));return[new jt(t,this.mat),new jt(e,this.heap)]}}const Bd=new ur,fh=new B;class J3{scene=new iu;eye=new pM;jobs=new b3;ground_;streets;marks;cities;wreck;dust;scars=new pw;sky=Jb();heavens;changed=new Set;recall=async()=>{};last=null;constructor(t){this.heavens=new Kb(t,this.sky),this.jobs.ask({do:"clouds"}).then(n=>this.heavens.noise(n.clouds)),this.streets=new v3(this.jobs,(n,s,a,r)=>this.marks.regions(n,s,a,r)),this.ground_=new w3(this.jobs,t,this.streets),this.marks=new G3(this.jobs,(n,s)=>this.ground_.heightAt(n,s)),this.cities=new i3(this.jobs,(n,s,a,r)=>this.marks.regions(n,s,a,r));const e=(n,s)=>{const a=this.ground_.heightAt(es(n),jn(s));return a>-1/0?a:0};this.wreck=new Z3({blocks:(n,s,a,r)=>this.cities.blocks(n,s,a,r),ground:e},this.cities),this.dust=new Tb((n,s)=>Math.max(-50,this.ground_.heightAt(n,s))),this.cities.onTile=n=>{this.recall(n).then(()=>this.wear(n))},this.scene.add(this.ground_.group,this.streets.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group,this.heavens.drops.mesh)}set(t){this.heavens.set(t),this.streets.reach.value=t.reach,this.streets.plenty=t.plenty,this.cities.far=t.city}wear(t){for(const[e,n]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,e)||this.cities.cut(t,e,n/10)}ground(t,e){const n=this.ground_.heightAt(t,e);return n>-1/0?Math.max(n,0):n}meets(t){const e=this.marks.at(t);if(e)return{kind:"landmark",id:e.id,name:e.name};if(this.streets.at(t))return{kind:"landmark",id:"bridge",name:"a bridge"};const n=this.wreck.solid(t);if(n)return{kind:"building",id:n};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}craft=go;turn=0;feel(){const t=this.craft,e=[[0,0]],n=Math.ceil(t.wing/6),s=t.nose>6?Math.ceil(t.nose/8):0,a=t.tail>7?Math.ceil(t.tail/9):0;for(let r=1;r<=n;r++)for(const o of[-1,1])e.push([-t.tail*.3*r/n*(t.wing>10?1:0),o*t.wing*r/n]);for(let r=1;r<=s;r++)e.push([t.nose*r/s,0]);for(let r=1;r<=a;r++)e.push([-t.tail*r/a,0]);return e}touches(t,e,n){return this.feel().some(([s,a])=>this.meets(ce(t,e[0]*a+n[0]*s,e[1]*a+n[1]*s,e[2]*a+n[2]*s))!==null)}strike(t,e,n){const s=this.feel();this.turn++;for(let a=0;a<s.length;a++){const[r,o]=s[s.length>5?(a+this.turn)%s.length:a],c=r||o?ce(t,e[0]*o+n[0]*r,e[1]*o+n[1]*r,e[2]*o+n[2]*r):t,l=this.meets(c);if(l)return l.kind==="landmark"?l:this.last&&Math.hypot(...Ce(this.last,t))<5?null:(this.last={...t},s.length>5?{...l,at:c}:l)}return null}hit(t,e,n){this.wreck.left(t)&&this.settle(!0),this.wreck.hit({at:t,v:e,r:n})}settle(t=!1){for(const[e,n]of this.wreck.tops()){const s=e.indexOf("#"),a=e.slice(0,s),r=e.slice(s+1);this.scars.cut(a,r,n)&&this.changed.add(a),t&&this.cities.cut(a,r,this.scars.topOf(a,r)??n)}t&&this.wreck.drop()}mend(){this.wreck.drop();for(const[t,e]of this.scars.tiles){this.changed.add(t);for(const n of e.keys())this.cities.cut(t,n,1/0)}for(const t of this.cities.tiles.values())for(const e of[...t.hidden])this.cities.cut(t.key,e,1/0);this.scars.clear()}tick(){return this.wreck.tick()}ready(t){t.alt-this.ground(t.lon,t.lat)<900&&this.wreck.near(t,e=>this.cities.ready(e)&&this.ground_.ready(e.lon,e.lat,13))}warm(t,e,n=[]){const s=new iu;for(const a of[...this.wreck.warm(),...this.dust.warm(),...this.streets.warm(),...n])a.frustumCulled=!1,s.add(a);Ul(t,[s],e,wu),this.heavens.bounce.warm(),this.heavens.picture.render(s,e,.01)}primed=!1;prime(t,e){if(this.primed)return;this.primed=!0;const n=this.heavens.picture.renderer,s=new On(4,4),a=n.getRenderTarget();n.setRenderTarget(s);const r=e.visible,o=[];e.visible=!0;for(const c of[this.cities.group,this.marks.group,this.ground_.group,e])c.traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,o.push(l))});Ul(n,[this.cities.group,this.marks.group,this.ground_.group,e],t,wu),e.visible=r;for(const c of o)c.frustumCulled=!0;n.setRenderTarget(a),s.dispose()}draw(t,e,n,s){this.eye.set(t),Wt.uEye.value=Math.max(0,t.alt),Wt.uTime.value=e%3600;const a=Math.max(0,this.ground_.heightAt(t.lon,t.lat));this.high=t.alt-a,this.heavens.update(this.eye,a,n),this.streets.update(this.eye,e,s,this.high),this.ground_.update(this.eye,e),this.cities.update(this.eye,e,s),this.marks.update(this.eye,e,n),this.wreck.update(this.eye,n);for(const r of this.wreck.bursts.splice(0))this.dust.burst(r);this.dust.update(this.eye,n)}high=0;show(t,e,n){this.heavens.show(this.scene,t,[this.cities.group,this.streets.group,this.marks.group,this.wreck.group,...n],[this.ground_.group],e,this.high)}}const gm="Terrain: Mapterhorn (mapterhorn.com/attribution)";var Q3=Object.defineProperty,tS=Math.pow,_e=(i,t)=>Q3(i,"name",{value:t,configurable:!0}),sn=(i,t,e)=>new Promise((n,s)=>{var a=c=>{try{o(e.next(c))}catch(l){s(l)}},r=c=>{try{o(e.throw(c))}catch(l){s(l)}},o=c=>c.done?n(c.value):Promise.resolve(c.value).then(a,r);o((e=e.apply(i,t)).next())});_e((i,t)=>{let e=!1,n="",s=L.GridLayer.extend({createTile:_e((a,r)=>{let o=document.createElement("img"),c=new AbortController,l=c.signal;return o.cancel=()=>{c.abort()},e||(i.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?n="image/png":h.tileType===3?n="image/jpeg":h.tileType===4?n="image/webp":h.tileType===5&&(n="image/avif")}),e=!0),i.getZxy(a.z,a.x,a.y,l).then(h=>{if(h){let u=new Blob([h.data],{type:n}),f=window.URL.createObjectURL(u);o.src=f}else o.style.display="none";o.cancel=void 0,r(void 0,o)}).catch(h=>{if(h.name!=="AbortError")throw h}),o},"createTile"),_removeTile:_e(function(a){let r=this._tiles[a];r&&(r.el.cancel&&r.el.cancel(),r.el.src&&window.URL.revokeObjectURL(r.el.src),r.el.width=0,r.el.height=0,r.el.deleted=!0,L.DomUtil.remove(r.el),delete this._tiles[a],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(a)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var eS=_e(i=>(t,e)=>{if(e instanceof AbortController)return i(t,e);let n=new AbortController;return i(t,n).then(s=>e(void 0,s.data,s.cacheControl||"",s.expires||""),s=>e(s)).catch(s=>e(s)),{cancel:_e(()=>n.abort(),"cancel")}},"v3compat"),nS=class{constructor(t){this.tilev4=_e((e,n)=>sn(this,null,function*(){if(e.type==="json"){let d=e.url.substr(10),g=this.tiles.get(d);if(g||(g=new Hd(d),this.tiles.set(d,g)),this.metadata){let m=yield g.getTileJson(e.url);return n.signal.throwIfAborted(),{data:m}}let v=yield g.getHeader();return n.signal.throwIfAborted(),(v.minLon>=v.maxLon||v.minLat>=v.maxLat)&&console.error(`Bounds of PMTiles archive ${v.minLon},${v.minLat},${v.maxLon},${v.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:v.minZoom,maxzoom:v.maxZoom,bounds:[v.minLon,v.minLat,v.maxLon,v.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),a=e.url.match(s);if(!a)throw new Error("Invalid PMTiles protocol URL");let r=a[1],o=this.tiles.get(r);o||(o=new Hd(r),this.tiles.set(r,o));let c=a[2],l=a[3],h=a[4],u=yield o?.getZxy(+c,+l,+h,n.signal);if(n.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield o.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=eS(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};_e(nS,"Protocol");function vm(i,t){return(t>>>0)*4294967296+(i>>>0)}_e(vm,"toNum");function xm(i,t){let e=t.buf,n=e[t.pos++],s=(n&112)>>4;if(n<128||(n=e[t.pos++],s|=(n&127)<<3,n<128)||(n=e[t.pos++],s|=(n&127)<<10,n<128)||(n=e[t.pos++],s|=(n&127)<<17,n<128)||(n=e[t.pos++],s|=(n&127)<<24,n<128)||(n=e[t.pos++],s|=(n&1)<<31,n<128))return vm(i,s);throw new Error("Expected varint not more than 10 bytes")}_e(xm,"readVarintRemainder");function Da(i){let t=i.buf,e=t[i.pos++],n=e&127;return e<128||(e=t[i.pos++],n|=(e&127)<<7,e<128)||(e=t[i.pos++],n|=(e&127)<<14,e<128)||(e=t[i.pos++],n|=(e&127)<<21,e<128)?n:(e=t[i.pos],n|=(e&15)<<28,xm(n,i))}_e(Da,"readVarint");function d0(i,t,e,n,s){return s===0?n!==0?[i-1-e,i-1-t]:[e,t]:[t,e]}_e(d0,"rotate");function ym(i,t,e){if(i>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<i||e>=1<<i)throw new Error("tile x/y outside zoom level bounds");let n=((1<<i)*(1<<i)-1)/3,s=i-1,[a,r]=[t,e];for(let o=1<<s;o>0;o>>=1){let c=a&o,l=r&o;n+=(3*c^l)*(1<<s),[a,r]=d0(o,a,r,c,l),s--}return n}_e(ym,"zxyToTileId");function _m(i){let t=3*i+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}_e(_m,"tileIdToZ");function iS(i){let t=_m(i)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let e=((1<<t)*(1<<t)-1)/3,n=i-e,s=0,a=0,r=1<<t;for(let o=1;o<r;o<<=1){let c=o&n/2,l=o&(n^c);[s,a]=d0(o,s,a,c,l),n=n/2,s+=c,a+=l}return[t,s,a]}_e(iS,"tileIdToZxy");var sS=(i=>(i[i.Unknown=0]="Unknown",i[i.None=1]="None",i[i.Gzip=2]="Gzip",i[i.Brotli=3]="Brotli",i[i.Zstd=4]="Zstd",i))(sS||{});function nc(i,t){return sn(this,null,function*(){if(t===1||t===0)return i;if(t===2){if(typeof globalThis.DecompressionStream>"u")return uw(new Uint8Array(i));let e=new Response(i).body;if(!e)throw new Error("Failed to read response stream");let n=e.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(n).arrayBuffer()}throw new Error("Compression method not supported")})}_e(nc,"defaultDecompress");var aS=(i=>(i[i.Unknown=0]="Unknown",i[i.Mvt=1]="Mvt",i[i.Png=2]="Png",i[i.Jpeg=3]="Jpeg",i[i.Webp=4]="Webp",i[i.Avif=5]="Avif",i[i.Mlt=6]="Mlt",i))(aS||{});function Mm(i){return i===1?".mvt":i===2?".png":i===3?".jpg":i===4?".webp":i===5?".avif":i===6?".mlt":""}_e(Mm,"tileTypeExt");var rS=127;function wm(i,t){let e=0,n=i.length-1;for(;e<=n;){let s=n+e>>1,a=t-i[s].tileId;if(a>0)e=s+1;else if(a<0)n=s-1;else return i[s]}return n>=0&&(i[n].runLength===0||t-i[n].tileId<i[n].runLength)?i[n]:null}_e(wm,"findTile");var oS=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,e){return sn(this,null,function*(){return{data:yield this.file.slice(t,t+e).arrayBuffer()}})}};_e(oS,"FileSource");var bm=class{constructor(t,e=new Headers,n=void 0){var s,a;this.url=t,this.customHeaders=e,this.credentials=n,this.mustReload=!1;let r="";"navigator"in globalThis&&(r=(a=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?a:"");let o=r.indexOf("Windows")>-1,c=/Chrome|Chromium|Edg|OPR|Brave/.test(r);this.chromeWindowsNoCache=!1,o&&c&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,e,n,s){return sn(this,null,function*(){let a,r;n?r=n:(a=new AbortController,r=a.signal);let o=new Headers(this.customHeaders);o.set("range",`bytes=${t}-${t+e-1}`);let c;this.mustReload?c="reload":this.chromeWindowsNoCache&&(c="no-store");let l=yield fetch(this.url,{signal:r,cache:c,headers:o,credentials:this.credentials});if(t===0&&l.status===416){let f=l.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let d=+f.substr(8);o.set("range",`bytes=0-${d-1}`),l=yield fetch(this.url,{signal:r,cache:"reload",headers:o,credentials:this.credentials})}let h=l.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),l.status===416||s&&h&&h!==s)throw this.mustReload=!0,new Eu(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(l.status>=300)throw new Error(`Bad response code: ${l.status}`);let u=l.headers.get("Content-Length");if(l.status===200&&(!u||+u>e))throw a&&a.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield l.arrayBuffer(),etag:h||void 0,cacheControl:l.headers.get("Cache-Control")||void 0,expires:l.headers.get("Expires")||void 0}})}};_e(bm,"FetchSource");var lS=bm;function ii(i,t){let e=i.getUint32(t+4,!0),n=i.getUint32(t+0,!0);return e*tS(2,32)+n}_e(ii,"getUint64");function Sm(i,t){let e=new DataView(i),n=e.getUint8(7);if(n>3)throw new Error(`Archive is spec version ${n} but this library supports up to spec version 3`);return{specVersion:n,rootDirectoryOffset:ii(e,8),rootDirectoryLength:ii(e,16),jsonMetadataOffset:ii(e,24),jsonMetadataLength:ii(e,32),leafDirectoryOffset:ii(e,40),leafDirectoryLength:ii(e,48),tileDataOffset:ii(e,56),tileDataLength:ii(e,64),numAddressedTiles:ii(e,72),numTileEntries:ii(e,80),numTileContents:ii(e,88),clustered:e.getUint8(96)===1,internalCompression:e.getUint8(97),tileCompression:e.getUint8(98),tileType:e.getUint8(99),minZoom:e.getUint8(100),maxZoom:e.getUint8(101),minLon:e.getInt32(102,!0)/1e7,minLat:e.getInt32(106,!0)/1e7,maxLon:e.getInt32(110,!0)/1e7,maxLat:e.getInt32(114,!0)/1e7,centerZoom:e.getUint8(118),centerLon:e.getInt32(119,!0)/1e7,centerLat:e.getInt32(123,!0)/1e7,etag:t}}_e(Sm,"bytesToHeader");function p0(i){let t={buf:new Uint8Array(i),pos:0},e=Da(t),n=[],s=0;for(let a=0;a<e;a++){let r=Da(t);n.push({tileId:s+r,offset:0,length:0,runLength:1}),s+=r}for(let a=0;a<e;a++)n[a].runLength=Da(t);for(let a=0;a<e;a++)n[a].length=Da(t);for(let a=0;a<e;a++){let r=Da(t);r===0&&a>0?n[a].offset=n[a-1].offset+n[a-1].length:n[a].offset=r-1}return n}_e(p0,"deserializeIndex");var Em=class extends Error{};_e(Em,"EtagMismatch");var Eu=Em;function m0(i,t){return sn(this,null,function*(){let e=yield i.getBytes(0,16384);if(new DataView(e.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let n=e.data.slice(0,rS),s=Sm(n,e.etag),a=e.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),r=`${i.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,o=p0(yield t(a,s.internalCompression));return[s,[r,o.length,o]]})}_e(m0,"getHeaderAndRoot");function g0(i,t,e,n,s,a){return sn(this,null,function*(){let r=yield i.getBytes(e,n,a,s.etag),o=yield t(r.data,s.internalCompression),c=p0(o);if(c.length===0)throw new Error("Empty directory is invalid");return c})}_e(g0,"getDirectory");var cS=class{constructor(t=100,e=!0,n=nc){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return sn(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,n.data;let s=yield m0(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(e,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,e,n,s,a){return sn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(r);if(o)return o.lastUsed=this.counter++,o.data;let c=yield g0(t,this.decompress,e,n,s,a);return this.cache.set(r,{lastUsed:this.counter++,data:c}),this.prune(),c})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return sn(this,null,function*(){this.cache.delete(t.getKey())})}};_e(cS,"ResolvedValueCache");var Tm=class{constructor(t=100,e=!0,n=nc){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return sn(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,yield n.data;let s=new Promise((a,r)=>{m0(t,this.decompress).then(o=>{o[1]&&this.cache.set(o[1][0],{lastUsed:this.counter++,data:Promise.resolve(o[1][2])}),a(o[0]),this.prune()}).catch(o=>{r(o)})});return this.cache.set(e,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,e,n){e.refs++,n.addEventListener("abort",()=>{--e.refs<=0&&this.pendingFetches.get(t)===e&&(e.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,e,n,s,a){return sn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(r);if(o){o.lastUsed=this.counter++;let u=this.pendingFetches.get(r);return u&&this.trackSignal(r,u,a??new AbortController().signal),yield o.data}let c=new AbortController,l={controller:c,refs:0};this.trackSignal(r,l,a??new AbortController().signal),this.pendingFetches.set(r,l);let h=new Promise((u,f)=>{g0(t,this.decompress,e,n,s,c.signal).then(d=>{this.pendingFetches.delete(r),u(d),this.prune()}).catch(d=>{f(d)})});return this.cache.set(r,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return sn(this,null,function*(){let e=t.getKey();if(this.invalidations.get(e))return yield this.invalidations.get(e);this.cache.delete(t.getKey());let n=new Promise((s,a)=>{this.getHeader(t).then(r=>{s(),this.invalidations.delete(e)}).catch(r=>{a(r)})});this.invalidations.set(e,n)})}};_e(Tm,"SharedPromiseCache");var hS=Tm,Am=class{constructor(t,e,n){typeof t=="string"?this.source=new lS(t):this.source=t,n?this.decompress=n:this.decompress=nc,e?this.cache=e:this.cache=new hS}getHeader(){return sn(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,e,n,s){return sn(this,null,function*(){let a=ym(t,e,n),r=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<r.minZoom||t>r.maxZoom)return;let o=r.rootDirectoryOffset,c=r.rootDirectoryLength;for(let l=0;l<=3;l++){let h=yield this.cache.getDirectory(this.source,o,c,r,s);s?.throwIfAborted();let u=wm(h,a);if(u){if(u.runLength>0){let f=yield this.source.getBytes(r.tileDataOffset+u.offset,u.length,s,r.etag);return{data:yield this.decompress(f.data,r.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}o=r.leafDirectoryOffset+u.offset,c=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,e,n,s){return sn(this,null,function*(){try{return yield this.getZxyAttempt(t,e,n,s)}catch(a){if(a instanceof Eu)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,e,n,s);throw a}})}getMetadataAttempt(){return sn(this,null,function*(){let t=yield this.cache.getHeader(this.source),e=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),n=yield this.decompress(e.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(n))})}getMetadata(){return sn(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof Eu)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return sn(this,null,function*(){let e=yield this.getHeader(),n=yield this.getMetadata(),s=Mm(e.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:n.vector_layers,attribution:n.attribution,description:n.description,name:n.name,version:n.version,bounds:[e.minLon,e.minLat,e.maxLon,e.maxLat],center:[e.centerLon,e.centerLat,e.centerZoom],minzoom:e.minZoom,maxzoom:e.maxZoom}})}};_e(Am,"PMTiles");var Hd=Am;const Rm="Buildings and streets: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",$=i=>document.querySelector(i),Re=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),vr=new URLSearchParams(location.search),sr=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,vi=new r_({canvas:$("#view"),antialias:!1,powerPreference:"high-performance"});vi.outputColorSpace=la;vi.setClearColor(10466502);vi.setPixelRatio(Math.min(devicePixelRatio,Number(vr.get("dpr"))||2));const In=new $n(62,1,1.5,16e4),Cm=()=>{vi.setSize(innerWidth,innerHeight,!1),In.aspect=innerWidth/innerHeight,In.updateProjectionMatrix()};addEventListener("resize",Cm);Cm();const ot=new J3(vi),Fe=new ob(document.body),te=new W_,ar=te.chase,ca=new yb(ot,vr),rn=new tc(Number($t.get("volume","0.7")),$t.get("loud","0")==="1"),ne=new U_(10);Fe.pull=$t.get("pull","1")==="1";const Nl=new sb($("#six"));let ja=$t.get("six","1")==="1";function Pm(i){ja=i,$t.set("six",i?"1":"0"),document.body.classList.toggle("six",i)}let St=Os(vr.get("craft")??$t.get("craft","stunt")),ye=(vr.get("real")??$t.get("real","0"))==="1";const Ge=new Ya(St.id),Is=new Ya("stunt",1,.55),zn=new xo(c0());Is.visible=!1;ot.scene.add(Ge,Is,zn.group);const v0=new EM,Lm=new VM,km=new qM($("#guide"));ot.scene.add(v0.group,Lm.group);let Wa=null,Et="cover",Z=Sp({lon:-122.4935,lat:37.8105,alt:130},Un(62)),Cn=0,je={at:Z.at,q:Z.q,fov:62},Im=0,Fl=0,ha=0,Js=$t.get("scars","1")==="1";const Ds=[],x0=new RM,xi=new M_(Zu(St.id)),vl=new b_((i,t)=>Math.hypot(...Ce(i,t)));ot.scene.add(x0.mesh);let Ti=!0;const hn=new Map;let rr=new Map;function or(i,t){try{const e=Uw(i),n=hn.get(e.id);if(n)return n.mine||=t,n;const s={post:e,bytes:i,mine:t,ribbon:null,course:e.flight&&e.kind!=="note"?new hu(e.flight,e.kind,e.limits):null,mark:null,found:!1};return hn.set(e.id,s),s}catch(e){return console.warn("a post that will not open:",e.message),null}}async function uS(){try{const i=await fetch("ribbons/index.json");if(!i.ok)return;for(const t of await i.json()){const e=await fetch(`ribbons/${t}`);e.ok&&or(new Uint8Array(await e.arrayBuffer()),!1)}}catch{}}const fS=i=>`${location.origin}${location.pathname}#r=${Fw(i.bytes)}`,Dm=()=>Math.floor(Date.now()/864e5);let y0=0;function on(i,t=3){const e=$("#say");e.innerHTML=i,e.classList.add("on"),y0=Cn+t}const Tu=[];function Le(i,t=1){const e=ww(i,t);e.length&&(Tu.push(...e),ic())}function ic(){document.body.classList.toggle("armed",Xe("guns")),Xe("pen")||(Ti=!0),$("#wind").hidden=!Xe("wind"),_o(),$m()}function _o(i){i!==void 0&&(Ti=!0,Ui=i);const t=Ti?Ui:Rs;zn.paint(t),ne.dye=t;const e=$("#pen");e.hidden=!Xe("pen"),e.classList.toggle("up",!Ti),e.setAttribute("aria-pressed",String(!Ti)),e.querySelector("i").style.background=Jl(Ui),e.querySelector("span").textContent=Ti?"Lift pen":"Pen down"}let Ui=c0();function sc(){if(!Xe("pen")){on(`<b>The pen</b><small>${Zl("pen")}</small>`,3);return}Ti=!Ti,_o()}function Um(){let i=0,t=0,e=0;for(const[n,s]of rr){const a=hn.get(n)?.course;if(!a)continue;const r=a.medal(s);r!=="done"&&i++,r==="gold"&&(t++,a.kind==="race"&&e++)}Le("ribbons",rr.size),Le("medals",i),Le("golds",t),Le("racegold",e)}function dS(i){const t=vo(Z),e=ot.ground(Z.at.lon,Z.at.lat);Le("far",t*i),Le("high",Z.at.alt),Le("mach",Z.real?.mach??t/340),Z.real&&Le("pull",ea),e>-1/0&&Z.at.alt-Math.max(0,e)<30&&Le("low",i),fs(Z.q)[1]<-.5&&Le("upside",i),Math.abs(Z.at.lat)>66.56&&Le("polar")}function pS(){if(!Tu.length||Cn<y0+.4||Et!=="fly")return;const i=Tu.shift();if(rn.sound?.earned(),typeof i=="number"){on(`New trail: <b>${Re(yn[i].name)}</b><small>Write with it from CON.</small>`,4);return}const t=i0(i),e=matchMedia("(pointer:coarse)").matches;on(`Earned: <b>${t.name}</b><small>${i==="guns"?`${e?"FIRE":"Space"} shoots. This one has ${Zu(St.id).name}.`:i==="pen"?`${e?"Its button":"P"} lifts it and puts it down.`:i==="wind"?`${e?"Its button":"T"} takes back fifteen seconds. Tap again for more.`:"Start one from the menu, over any city."}</small>`,5)}function ho(i){const t=Ce(je.at,i),e=Math.hypot(...t)||1,n=Pn(je.q);return[e,(t[0]*n[0]+t[1]*n[1]+t[2]*n[2])/e]}let Nm=null,Au=[0,0,0];function Gd(i,t){const e=rn.sound;if(!e)return;const n=Et==="watch"?Pe:null,s=n?Os(n.k?.post.plane??St.id):St,a=n?Au:Z.v,r=Math.hypot(...a),[o,c]=ho(t),l=Ce(je.at,t),h=n?null:Z.real,u=s.aero.wet>s.aero.dry,f=h?h.power:n?.7:qa?.boost?1:qa?.brake?.25:.4+.35*(qa?.throttle??.6),d=n?!te.away:te.cam==="ground";e.frame({craft:s.id,power:h&&u?Math.min(1,f/ai):f,burn:u?h?Math.max(0,f-ai)/(1-ai):!n&&qa?.boost?1:0:0,speed:r,brisk:r/ar.cruise,g:h?.g??1,edge:h?Math.max(h.aoa/s.aero.stall,h.stalled):n?0:Math.max(0,1.9-r/s.arcade.stall),mach:h?.mach??r/340,far:o,near:ar.size*20,closing:d?-(a[0]*l[0]+a[1]*l[1]+a[2]*l[2])/Math.max(1,o):0,pan:d?c:0,inside:!n&&te.inside,warn:Et==="fly"&&document.body.classList.contains("warned")?$("#warn").classList.contains("out")?2:1:0,still:Et!=="fly"&&Et!=="watch",gun:xi.gun,fire:Et==="fly"&&Xe("guns")&&Fe.fire?xi.turning:0},i)}te.cam=(i=>fl.includes(i)&&i!=="ground"?i:"chase")($t.get("cam","chase"));function _0(){te.cam=fl[(fl.indexOf(te.cam)+1)%fl.length],$t.set("cam",te.cam),on(G_[te.cam],1.3)}{const i=$("#view");let t=null,e=0,n=0,s=0,a=0;i.addEventListener("pointerdown",o=>{t=o.pointerId,e=o.clientX,n=o.clientY,s=0,a=performance.now();try{i.setPointerCapture(t)}catch{}}),i.addEventListener("pointermove",o=>{if(o.pointerId!==t)return;const c=2.4/Math.min(innerWidth,innerHeight),l=o.clientX-e,h=o.clientY-n;e=o.clientX,n=o.clientY,s+=Math.hypot(l,h),s>7&&te.look(-l*c,h*c)});const r=o=>{o.pointerId===t&&(t=null,(s<=7&&performance.now()-a<400||Math.abs(te.want.yaw)+Math.abs(te.want.pitch)<.2)&&te.ahead())};for(const o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,r)}$("#ahead").onclick=()=>{te.ahead(),$("#ahead").blur()};Fe.onPad=i=>{i==="cam"?_0():te.ahead()};let de=null,uo=null;function mS(i){de={k:i,a:new UM(i.course,Ve)},Is.become(i.post.plane),uo=i.post.id,rn.sound?.begin(),on(`<b>${Re(i.post.name)}</b><small>by ${Re(i.post.by||"someone")}${zm(i)} · ${i.post.kind==="race"?`beat ${sr(i.course.par)}`:"stay on the line"}</small>${gS(i.course.limits)}`,4)}function gS(i){const t=i.over==="ground"?"above the ground":"above the sea",e=[i.rings.length?`${i.rings.length} rings`:"",i.ceiling!==null?`under ${an(i.ceiling)}${i.deck===null?` ${t}`:""}`:"",i.deck!==null?`over ${an(i.deck)} ${t}`:"",i.line!==null?`within ${an(i.line)} of the line`:""].filter(Boolean);return e.length?`<small>${e.join(" · ")}</small>`:""}function fo(){de?.k.ribbon&&(de.k.ribbon.mat.uniforms.uDone.value=-1),de=null,Is.visible=!1,$("#run").hidden=!0}function vS(){for(const i of hn.values())if(!(!i.course||de)){if(uo===i.post.id){Math.hypot(...Ce(i.post.at,Z.at))>300&&(uo=null);continue}i.course.begins(Z.at,Z.q)&&mS(i)}for(const i of hn.values())i.post.kind==="note"&&!i.found&&Math.hypot(...Ce(i.post.at,Z.at))<70&&(i.found=!0,Le("read"),rn.sound?.ring(!0),on(`<q>${Re(i.post.message)}</q><small>${Re(i.post.by||"someone")}${i.post.name?`, ${Re(i.post.name)}`:""}</small>`,7))}function xS(){if(!de)return;const{k:i,a:t}=de,e=t.passed.length,n=t.step(Z.at,ot.ground(Z.at.lon,Z.at.lat));if(t.passed.length>e){const s=t.passed.at(-1);km.ring(s),rn.sound?.ring(s),s&&Le("rings"),s||on(`Missed a ring<small>${i.course.kind==="race"?`+${Ll.race} s`:`+${an(Ll.trace)}`}</small>`,1.6)}if(n){const s=t.done,a=i.course,r=rr.get(i.post.id),o=a.medal(s),c=`${an(s.off)} off the line${s.missed===void 0?"":` · ${a.rings.length-s.missed} of ${a.rings.length} rings`}`;(!r||a.better(s,r))&&(rr.set(i.post.id,s),Di.keepBest(i.post.id,s)),on(`<b>${o==="done"?"Flown":o[0].toUpperCase()+o.slice(1)}</b> ${sr(s.seconds)} · ${c}${i.post.message?`<q>${Re(i.post.message)}</q>`:""}<small>${Re(i.post.by||"someone")} flew it in ${sr(a.par)}</small>`,9),i.found=!0,rn.sound?.finish(o),Um(),i.post.message&&Le("read"),fo();return}t.lost&&(rn.sound?.ring(!1),on(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),fo())}function lr(i,t,e,n=!1){if(!ye)return Sp(i,t,Math.max(St.arcade.slow,e??St.arcade.cruise));const s=g_(St,i.alt),a=Math.max(s*.75,Math.min(Math.max(s*1.5,El(St,i.alt)*.97),e??s));n&&(t=$e(t,Ze([1,0,0],-Ap(St,i.alt,a).aoa)));const r=Rp(St,i,t,a);return Fe.lever=r.real.power,r}function M0(i){ar.suit(i.nose+i.tail,ye?i.start:i.arcade.cruise,ye?i.start*2:i.arcade.boost),te.shape=[i.wing,i.nose,i.tail],zn.clearOf(ar.size*20)}function Fm(){$t.set("craft",St.id),$t.set("real",ye?"1":"0"),$t.set("side",cr?"1":"0"),Fe.real=ye,ot.craft=St,xi.suit(Zu(St.id)),Ge.become(St.id),Nl.suit(St,ye),zn.half=e0(St.wing),zn.behind=St.tail*.92,M0(St),document.body.classList.toggle("real",ye),document.body.classList.toggle("mirror",cr),$("#pads [data-hold=brake]").hidden=ye&&!St.aero.brake,$("#pads [data-hold=brake]").textContent=ye?"BRAKE":"SLOW"}Pm(ja);let cr=$t.get("side","0")==="1",ra=$t.get("high","0")==="1",Ol=!1;function Vr(i){if(i.high!==void 0){if(ra=i.high,$t.set("high",ra?"1":"0"),Et==="paused"){const n=Math.max(0,ot.ground(Z.at.lon,Z.at.lat));ua({...Z.at,alt:ra?St.high:n+400+St.room},Un(pa(Z.q))),Ol=!0}return}const t=!!Z.real,e=i.craft!==void 0||i.real!==void 0;if(St=Os(i.craft??St.id),ye=i.real??ye,cr=i.lefty??cr,e){const n=vo(Z);Z=lr(Z.at,Z.q,n,t),de&&fo()}Fm(),te.reset()}function ua(i,t=Z.q,e){Z=lr(i,t,e),ne.clear(),zn.clear(),te.reset(),Ds.length=0,vl.clear(),Xn=null,$("#wind").classList.remove("on"),uo=null,le=null,fo()}function w0(i=ye?6:3){const t=Math.max(0,ne.n-1-Math.round(i*ne.hz)),e=ne.n?ne.pose(t):{at:ce(Z.at,0,200,0),q:Z.q},n=t>0?Math.hypot(...Ce(ne.pose(t-1).at,e.at))*ne.hz:void 0;ne.cut(t+1),Z=lr(e.at,e.q,ye?n:void 0,!0),Na={at:Z.at,q:Z.q},zn.clear();for(let s=Math.max(0,ne.n-600);s<ne.n;s++)zn.paint(ne.inkOf(s)),zn.push(ne.pose(s),ne.hz);_o(),te.reset(),Ge.visible=!0,Et="fly",de&&(on("Rewound. The course begins again at its start."),fo())}let Xn=null;const yS=new P_;let Vd=0;function b0(){if(!Xe("wind")){Et==="fly"&&on(`<b>Wind back</b><small>${Zl("wind")}</small>`,3);return}if(Et!=="fly"&&Et!=="down"&&Et!=="wind"||ne.n<2)return;Xn||(Xn=new C_((ne.n-1)/ne.hz),Ds.length=0,Et="wind",$("#wind").classList.add("on")),Xn.tap();const i=Math.round(Xn.back);on(`<b>${i<60?`${i} s`:`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`} back</b><small>${Xn.spent?"That is where it began.":"Tap again for more."}</small>`,2.5)}function _S(){const i=Math.max(0,ne.n-1-Xn.shown*ne.hz),t=Math.min(ne.n-2,Math.floor(i)),e=ne.pose(t),n=ne.pose(t+1),s=Ce(e.at,n.at),a=i-t;return{at:ce(e.at,s[0]*a,s[1]*a,s[2]*a),q:$l(e.q,n.q,a),v:[s[0]*ne.hz,s[1]*ne.hz,s[2]*ne.hz]}}function MS(){const i=Xn.back;Xn=null,$("#wind").classList.remove("on"),w0(i)}function Om(i){Le("crashes"),Et="down",Im=1.5,rn.sound?.crash(),Ge.visible=!1,ot.dust.burst({at:Z.at,r:5+St.wing*.45,v:[Z.v[0]*.2,6,Z.v[2]*.2],kind:"chips"}),on(i)}function S0(i,t){Nm={...i},rn.sound?.hit(...ho(i),t)}let Wd=0,dh=null,Jr=0;function wS(){const i=Xe("guns")&&Fe.fire&&!Z.down,t=xi.pull(i,1/Ve,Z.at,Z.q,Z.v),e=xi.gun;if(i&&ye&&e.kick){const s=Oe(Z.q),a=e.kick*xi.turning/St.aero.mass/Ve;for(let r=0;r<3;r++)Z.v[r]-=s[r]*a}const n=Math.max(1,Math.ceil(e.rpm/60/40));for(const s of t){const a={r:s,hot:Wd%4===0,lead:null,met:1/0};Wd++%n===0||!dh?dh=a:a.lead=dh,Ds.push(a)}}let bS=0,Wr={at:Z.at,q:Z.q};function SS(){const i=xi.gun;if(Et!=="fly"||!xi.turning||!Fe.fire||!Xe("guns")||te.inside)return null;const t=i.at[bS++%i.at.length],e=Oe(Wr.q),n=Pn(Wr.q),s=fs(Wr.q);return{at:ce(Wr.at,n[0]*t[0]+s[0]*t[1]-e[0]*t[2],n[1]*t[0]+s[1]*t[1]-e[1]*t[2],n[2]*t[0]+s[2]*t[1]-e[2]*t[2]),f:e}}function ES(){const i=xi.gun,t=us(Z.at.alt).rho/1.225;Jr-=1/Ve;let e=0;for(const n of Ds){const{r:s}=n;let a=s.age>__;if(n.lead)ru(s,1/Ve,i.drag,t),s.age>=n.lead.met&&(a=!0,ot.meets(s.at)?.kind==="building"?vl.add(s):Math.random()<.3&&qd(s.at));else{const r=Math.max(2,Math.ceil(Math.hypot(...s.v)/Ve/6)),o=s.at.alt<ot.ground(s.at.lon,s.at.lat)+1e3;for(let c=0;c<r&&!a;c++){if(ru(s,1/Ve/r,i.drag,t),le&&Op(le,s.at)){Le("saucers"),rn.sound?.pop(...ho(s.at)),ot.dust.burst({at:s.at,r:11,v:[0,2,0],kind:"chips"}),a=!0;break}if(!o)continue;const l=ot.meets(s.at);l?.kind==="building"?(vl.add(s),a=!0,Jr<=0&&(Jr=.06,ot.dust.burst({at:s.at,r:2+2*s.bite,v:[-s.v[0]*.015,3,-s.v[2]*.015],kind:"chips"}))):(l||s.at.alt<ot.ground(s.at.lon,s.at.lat))&&(qd(s.at),a=!0)}a&&(n.met=s.age)}a||(Ds[e++]=n)}Ds.length=e;for(const n of vl.take(1/Ve))ot.hit(n.at,[n.v[0]*.3,n.v[1]*.3,n.v[2]*.3],n.r),S0(n.at,n.r)}function qd(i){Jr>0||(Jr=.05,ot.dust.burst({at:i,r:3.5,v:[0,5,0],kind:"dust"}))}let le=null,E0=0,$d=0;function T0(i=1,t=0){const e=Oe(Z.q),n=Math.hypot(e[0],e[2])||1,s=ce(Z.at,e[0]/n*1100,0,e[2]/n*1100),a=Math.max(0,ot.ground(s.lon,s.lat)),r=700/ot.eye.k,o=(s.lon+180)/360,c=Ye(s.lat),l=ot.cities.blocks(o-r,c-r,o+r,c+r).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=l[Math.min(5,l.length-1)]??a+30;i===1&&(E0=ha),le=MM({...s,alt:Math.max(a+260,h+170)},Math.max(a+60,h*.6+a*.4),Math.floor(Z.at.lon*1e5),i,t),on(`<b>Wave ${i}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function TS(){if(!le)return;if(le.state!=="on"){Cn>$d&&(le.state==="cleared"?T0(le.wave+1,le.score):le=null);return}wM(le);for(let t=le.bombs.length-1;t>=0;t--){const e=le.bombs[t],n=ot.meets(e.at),s=ot.ground(e.at.lon,e.at.lat);if(n?.kind==="building")ot.hit(e.at,[0,-30,0],13),S0(e.at,13);else if(n||e.at.alt<s)ot.dust.burst({at:e.at,r:9,v:[0,6,0],kind:"chips"});else if(e.age<1500)continue;le.bombs.splice(t,1)}Et==="fly"&&Op(le,Z.at,13.5+St.wing)&&(Le("saucers"),ot.dust.burst({at:Z.at,r:12,v:[0,0,0],kind:"chips"}),Om("Into a saucer"));const i=le.state;if(i!=="on"){$d=Cn+6,i==="cleared"&&(Le("waves"),rn.sound?.finish("silver"));const t=ha-E0;on(i==="cleared"?`<b>Wave ${le.wave} is gone</b><small>${le.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${le.score.toLocaleString()} points, wave ${le.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let ea=1,Ru=0,zl=null,qa=null;const AS=i=>ye?y_(Z,i,ot,St):p_(Z,i,ot,St);function RS(){const i=zl?zl(Z):Fe.read(1/Ve);if(qa=i,Et==="fly"){for(const e of AS(i))if(e.type==="crash")Om(e.into==="ground"?"Into the ground":e.into==="building"?"Into a building":`Into ${Re(e.name??"a landmark")}`);else if(e.type==="smash"){e.strike.id!=="piece"&&Fl++;{const n=Math.max(6.5,4+St.wing*.35);ot.hit(e.strike.at??Z.at,[...Z.v],n),S0(e.strike.at??Z.at,n)}}Z.real&&Z.real.g>ea&&(ea=Z.real.g,Ru=Cn),Z.tick%(Ve/ne.hz)===0&&!Z.down&&(ne.push(Z.at,Z.q),ne.n>9e3&&ne.drop(3e3)),wS(),Z.tick%6===0&&vS(),xS()}ES(),TS();const t=ot.tick();for(let e=0;e<t.felled;e++)ha++,Le("felled"),rn.sound?.fall(...ho(Nm??Z.at));for(const e of t.landed)rn.sound?.land(...ho(e.at),e.r)}let Pe=null;function A0(i,t,e=t?.post.dye??0,n="fly"){const s=Os(t?.post.plane??St.id);Ge.become(s.id),M0(s),te.reset(),te.ahead(),Pe={f:i,t:0,cam:new q_(i,(a,r)=>Math.max(0,ot.ground(a,r)),Math.max(1,(s.nose+s.tail)/14)),k:t,back:n},Et="watch",Oi(!1),$("#stopwatch").hidden=!1,$("#stopwatch").textContent=n==="globe"?"Back to the trails":"Back to flying",$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!0,t&&on(`<b>${Re(t.post.name)}</b><small>by ${Re(t.post.by||"someone")}${zm(t)}</small>`,4)}function zm(i){return i.post.plane==="stunt"&&!i.post.real?"":`, in the ${Os(i.post.plane).name}${i.post.real?", for real":""}`}function Bm(){Pe=null,Ge.become(St.id),M0(St),te.ahead(),$("#stopwatch").hidden=!0,$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!1,Is.visible=!1,Ge.visible=!0,te.reset()}function Hm(){const i=Pe;if(i?.back==="globe"&&i.k){wo(i.k.post.id);return}if(Bm(),Et="fly",i&&Math.hypot(...Ce(Z.at,Rn(i.f,i.t).at))>8e3){const t=Rn(i.f,0);Gm(t.at,t.q)}}$("#stopwatch").onclick=Hm;function Gm(i,t){const e=Oe(t),n=Math.hypot(e[0],e[2])||1,s=420*Math.max(1,(ye?St.start:St.arcade.cruise)/95),a=ce(i,-e[0]/n*s,12,-e[2]/n*s);ua({...a,alt:Math.max(a.alt,ot.ground(a.lon,a.lat)+30)},Un(pa(t)))}function CS(i,t){const e=420*Math.max(1,(ye?St.start:St.arcade.cruise)/95),n=Oe(Un(t)),s=St.wing+6,a=Pn(Un(t)),r=(c,l)=>{for(let h=0;h<=c+20;h+=12)for(const u of[-s,0,s]){const f=ce(i,-n[0]*h+a[0]*u,h*l,-n[2]*h+a[2]*u);if(h>40&&ot.ground(f.lon,f.lat)+St.belly+6>f.alt||ot.meets(f))return!1}return!0};for(const c of[1,.75,.55,.4,.28])for(const l of[.03,.12,.25]){const h=e*c;if(r(h,l)){const u=ce(i,-n[0]*h,h*l,-n[2]*h);Z=lr(u,Un(t,-Math.atan(l)*57.3));return}}let o=i.alt;for(let c=-e;c<=e*1.5;c+=25)for(const l of[-s,0,s]){const h=ce(i,n[0]*c+a[0]*l,0,n[2]*c+a[2]*l),u=ot.ground(h.lon,h.lat);u>o&&(o=u)}Z=lr({...ce(i,-n[0]*e,0,-n[2]*e),alt:o+St.belly+60},Un(t))}const si=$("#sheet");function Mo(i){si.innerHTML=i,$("#panel").hidden=!1,Et==="fly"&&(Et="paused")}let Ai=null,is=null;function Oi(i=!0){$("#panel").hidden=!0,Ai&&(ot.scene.remove(Ai.group),Ai.dispose(),Ai=null),is=null,Wa=null,zn.group.visible=!0,i&&Et==="paused"&&(Et="fly")}function Vm(){Mo('<h2>Your ribbon</h2><p style="margin:0 0 6px">From here on you write in this. What you have written stays as it is.</p><div id="dyes"></div><div class="row" id="nib"></div><div class="row end"><button class="main" id="no">Keep flying</button><button id="keepit">Keep what you have flown</button></div>');const i=()=>{$("#nib").innerHTML=Xe("pen")?`<button id="up" aria-pressed="${!Ti}">${Ti?"Lift the pen":"The pen is up: put it down"}</button>`:`<p class="earn" style="margin:0;min-height:0"><b>Lift the pen</b>, to leave gaps: not yet. ${Zl("pen")}</p>`;const e=si.querySelector("#up");e&&(e.onclick=()=>{sc(),i()})};Sw($("#dyes"),Ui,e=>{_o(e),i()}),i();const t=$("#keepit");t.disabled=ne.seconds<3,t.disabled&&(t.textContent="Nothing flown to keep yet"),t.onclick=()=>{Oi(),PS()},$("#no").onclick=()=>Oi()}function PS(){if(ne.seconds<3){on("Fly a little first.");return}const i=ne.flight(),t=i.n-1;let e=Math.max(0,t-60*i.hz),n=t,s=!1;const a=()=>{const d=Hc(i,e,n),g=(d.ink??[]).filter(v=>v.dye!==Rs);return s||!g.length?(delete d.ink,{cut:d,dye:Ui}):{cut:d,dye:g[0].dye}};Mo(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${e}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${n}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${gi.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${gi.by}" value="${Re($t.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${gi.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,St.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details><div class="row" id="inks"><button data-plain="0" aria-pressed="true">As I wrote it</button><button data-plain="1" aria-pressed="false">All in <i style="display:inline-block;width:34px;height:13px;border-radius:4px;vertical-align:-1px;background:${Jl(Ui)}"></i></button></div>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let r="race",o="sea",c=zp;const l=d=>Number($(d).value),h=()=>{const d=Hc(i,e,n);let g=-1/0,v=1/0;for(let E=0;E<d.n;E+=2){const A=Rn(d,E/d.hz).at,w=o==="ground"?ot.ground(A.lon,A.lat):0;w>-1/0&&(g=Math.max(g,A.alt-w),v=Math.min(v,A.alt-w))}const m=E=>5+E*3+E*E*.4,p=l("#gc"),_=l("#gd"),x=l("#gl"),y=St.belly+2;c={rings:PM(new hu(d,r).along,l("#gr")),ring:l("#gs"),ceiling:p===40||g===-1/0?null:Math.ceil(g+m(p)),deck:_===0||v===1/0?null:Math.floor(Math.max(o==="ground"?y:-400,v-m(40-_))),over:o,line:x===21?null:x*5},Wa=new hu(d,r,c);const b=(E,A)=>{$(E).textContent=A},S=c.over==="ground"?"above ground":"above sea";b("#lgr",c.rings.length?String(c.rings.length):"none"),b("#lgs",an(c.ring)),b("#lgc",c.ceiling===null?"none":`${an(c.ceiling)} ${S}`),b("#lgd",c.deck===null?"none":`${an(c.deck)} ${S}`),b("#lgl",c.line===null?"not set":an(c.line))},u=d=>{if(si.classList.toggle("peek",d),d){const g=(e+(n-e)*.3)/i.hz,v=Rn(i,g),m=new ou;m.suit(St.nose+St.tail,95,250),is=m.see(v.at,v.q,95,0),Ge.userData.at=v}};for(const d of["#gr","#gs","#gc","#gd","#gl"]){const g=$(d);g.oninput=h,g.onpointerdown=()=>u(!0),g.onpointerup=g.onpointercancel=g.onblur=()=>u(!1),g.onkeydown=v=>{/^Arrow/.test(v.key)&&u(!0)},g.onkeyup=()=>u(!1)}for(const d of si.querySelectorAll("[data-over]"))d.onclick=()=>{o=d.dataset.over,si.querySelectorAll("[data-over]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};const f=d=>{n-e<20&&(d===e?e=Math.max(0,n-20):n=Math.min(t,e+20)),$("#say").classList.remove("on"),$("#la").textContent=`${((t-e)/i.hz).toFixed(0)} s ago`,$("#lb").textContent=n===t?"now":`${((t-n)/i.hz).toFixed(0)} s ago`,Ai&&(ot.scene.remove(Ai.group),Ai.dispose());const g=a();Ai=xo.of(g.cut,g.dye,e0(St.wing)),ot.scene.add(Ai.group),zn.group.visible=!1;const v=Rn(i,d/i.hz),m=new ou;m.suit(St.nose+St.tail,95,250),is=m.see(v.at,v.q,95,0),Ge.userData.at=v,h()};$("#ra").oninput=d=>{e=Number(d.target.value),f(e)},$("#rb").oninput=d=>{n=Number(d.target.value),f(n)};for(const d of si.querySelectorAll("[data-kind]"))d.onclick=()=>{r=d.dataset.kind,si.querySelectorAll("[data-kind]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};$("#inks").hidden=!i.ink||i.ink.length<2&&i.ink[0]?.dye===Ui;for(const d of si.querySelectorAll("[data-plain]"))d.onclick=()=>{s=d.dataset.plain==="1",si.querySelectorAll("[data-plain]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),f(n)};$("#no").onclick=()=>Oi(),$("#see").onclick=()=>A0(Hc(i,e,n),null),$("#keep").onclick=()=>{const d=$("#rw").value;$t.set("by",d);const{cut:g,dye:v}=a(),m=or(f0({kind:r,name:$("#rn").value.trim()||"A ribbon",by:d,message:$("#rm").value,dye:v,day:Dm(),at:Rn(g,0).at,flight:g,plane:St.id,real:ye,limits:c}),!0);Di.keepPost(m.post.id,m.bytes).catch(()=>on("This browser would not store it. Copy its link to keep it.",5)),uo=m.post.id,Le("kept"),R0(m,"Kept")},f(n)}function R0(i,t){const e=fS(i);Mo(`<h2>${Re(t)}: ${Re(i.post.name||"a note")}</h2><p>The whole ${i.post.flight?"flight":"note"} is in its link (${(e.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${i.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),$("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(e),$("#copy").textContent="Copied"}catch{$("#copy").textContent="Could not copy"}};const n=si.querySelector("#send");n&&(n.onclick=()=>void navigator.share({title:"Air Con See Yell",text:i.post.name,url:e}).catch(()=>{})),$("#no").onclick=()=>Oi(),ci&&($("#no").textContent="Back to the map")}function Wm(){const i={...Z.at};Mo(`<h2>Yell here</h2><p>It hangs in the air at ${an(i.alt,10)}, for whoever flies within ${an(70,10)} of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${gi.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${gi.by}" value="${Re($t.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),$("#ym").focus(),$("#no").onclick=()=>Oi(),$("#keep").onclick=()=>{const t=$("#ym").value.trim(),e=$("#yw").value;if($t.set("by",e),!t){$("#ym").focus();return}const n=or(f0({kind:"note",name:"",by:e,message:t,dye:Ui,day:Dm(),at:i,flight:null,plane:St.id,real:ye}),!0);n.found=!0,Di.keepPost(n.post.id,n.bytes).catch(()=>{}),Le("left"),R0(n,"Left here")}}let ci=null,Qr=!1;function Fr(i){const t=$("#veil");t.classList.contains("on")||(t.hidden=!1,t.offsetWidth,t.classList.add("on"),setTimeout(()=>{i(),requestAnimationFrame(()=>t.classList.remove("on")),setTimeout(()=>{t.classList.contains("on")||(t.hidden=!0)},320)},200))}function wo(i){if(ci)return;const t=Et==="fly"||Et==="paused";Qr=t||Qr&&!!i,Fr(()=>{ci||(Pe&&Bm(),Cu++,Et="globe",$("#cover").hidden=$("#hud").hidden=$("#marks").hidden=!0,ci=new eb($("#globe"),vi,ot.heavens.picture,{all:()=>hn.values(),best:e=>rr.get(e),clock:sr,back:()=>Fr(LS),you:()=>Qr?{at:Z.at,deg:pa(Z.q)}:null,fly:e=>Fr(()=>{xl(),C0(hn.get(e))}),watch:e=>Fr(()=>{const n=hn.get(e);xl(),$("#hud").hidden=$("#marks").hidden=!1,A0(n.post.flight,n,n.post.dye,"globe")}),share:e=>R0(hn.get(e),"Share"),drop:e=>{const n=hn.get(e);hn.delete(e),jm(n),Di.dropPost(e)},from:e=>Fr(()=>{xl(),bo({label:`${e.lat.toFixed(4)}, ${e.lon.toFixed(4)}`,...e,wide:0})})},i?{to:i}:t?{from:{lon:Z.at.lon,lat:Z.at.lat,h:4e4}}:{}))})}function xl(){ci?.dispose(),ci=null}function LS(){ci&&(xl(),Qr?ot.ground_.ready(Z.at.lon,Z.at.lat,13)?($("#hud").hidden=$("#marks").hidden=!1,Et="fly"):Fs():Ym())}function C0(i){const t=i.post.flight?Rn(i.post.flight,0):{at:i.post.at,q:Z.q};Gm(t.at,t.q),Fs({to:t.at,deg:pa(t.q)})}function qm(){Mo(`<h2>Air Con See Yell</h2><div class="row"><button id="pull" aria-pressed="${Fe.pull}">Pull back to climb</button><button id="raid"${Xe("raid")?"":" disabled"}>${le?"Call off the invasion":Xe("raid")?"Invade this city":"Invade this city: not earned yet"}</button><button id="scars" aria-pressed="${Js}">Broken stays broken</button><button id="gauges" aria-pressed="${ja}">Six gauges</button></div><p>${Fl?`You have struck ${Fl} times and brought down ${ha} building${ha===1?"":"s"}. `:""}${ot.scars.count?`${ot.scars.count} building${ot.scars.count===1?" is":"s are"} kept broken here.`:""}</p><div class="row"><button id="mend">Mend everything</button></div><h3>Things to earn</h3><div id="kit">${nd()}</div>${ca.grades()}<h3><label for="vol">Sound</label></h3><input id="vol" type="range" min="0" max="100" value="${Math.round(Number($t.get("volume","0.7"))*100)}">${tc.hasSwitch?`<div class="row"><button id="loud" aria-pressed="${$t.get("loud","0")==="1"}">Play even when the phone is on silent</button></div>`:""}<div id="luggage"></div><div class="row end"><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${Re(gm)}. ${Re(Rm)}. ${Re(tm)}. ${Re(nm)}. Build ${Re("77fd136 · 2026-12-29 06:39Z")}</p>`),Tw($("#luggage"),()=>{Ui=c0(),ic(),$("#kit").innerHTML=nd();const t=$("#raid");t.disabled=!Xe("raid"),le||(t.textContent=Xe("raid")?"Invade this city":"Invade this city: not earned yet"),Xe("raid")||(le=null)}),$("#vol").oninput=t=>{const e=Number(t.target.value)/100;$t.set("volume",String(e)),rn.set(e),rn.sound?.ring(!0)};const i=si.querySelector("#loud");i&&(i.onclick=()=>{const t=i.getAttribute("aria-pressed")!=="true";i.setAttribute("aria-pressed",String(t)),$t.set("loud",t?"1":"0"),rn.set(Number($t.get("volume","0.7")),t)}),ca.wireGrades(si),$("#no").onclick=()=>Oi(),$("#raid").onclick=()=>{Oi(),le?le=null:T0()},$("#pull").onclick=t=>{Fe.pull=!Fe.pull,$t.set("pull",Fe.pull?"1":"0"),t.target.setAttribute("aria-pressed",String(Fe.pull))},$("#scars").onclick=t=>{Js=!Js,$t.set("scars",Js?"1":"0"),t.target.setAttribute("aria-pressed",String(Js))},$("#gauges").onclick=t=>{Pm(!ja),t.target.setAttribute("aria-pressed",String(ja))},$("#mend").onclick=()=>{ot.mend(),Di.dropScars(),$("#mend").textContent="Mended"}}function ac(){const i=(t,e,n,s,a="")=>`<button data-${t}="${e}" aria-pressed="${n}">${s}${a?`<small>${a}</small>`:""}</button>`;return`<div class="choices"><div class="planes" role="group" aria-label="Aeroplane">${Yu.map(t=>i("craft",t.id,t===St,t.name,t.what)).join("")}</div>
  <div class="halves"><div role="group" aria-label="How it flies">${i("real","0",!ye,"Arcade")}${i("real","1",ye,"Real")}</div><div role="group" aria-label="Which side the stick is on">${i("side","0",!cr,"Left stick")}${i("side","1",cr,"Right stick")}</div><div role="group" aria-label="How high a flight begins">${i("high","0",!ra,"Start low")}${i("high","1",ra,`At ${an(St.high,1e3)}`)}</div></div>
  <p class="how">${ye?"The air decides. Let go of the stick and it holds the way it points. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p></div>${ca.html()}`}function rc(i,t=!0){t&&ca.wire(i);const e=i.querySelector(".choices"),n=(s,a)=>e.querySelectorAll(`[data-${s}]`).forEach(r=>{r.onclick=()=>{a(r.dataset[s]);const o=document.createElement("div");o.innerHTML=ac(),e.replaceWith(o.firstElementChild),rc(i,!1),$m(),i.querySelector(`[data-${s}="${r.dataset[s]}"]`)?.focus({preventScroll:!0})}});n("craft",s=>Vr({craft:s})),n("real",s=>Vr({real:s==="1"})),n("side",s=>Vr({lefty:s==="1"})),n("high",s=>Vr({high:s==="1"}))}function $m(){const i=Xe("guns")?"Space fire · ":"",t=`${Xe("pen")?"P lift pen · ":""}${Xe("wind")?"T wind back · ":""}`;$(".keys").textContent=ye?`Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`:`Arrows or WASD steer · Q E roll · Shift boost · X slow · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`}function P0(){if(Et!=="fly")return;Et="paused",Ol=!1,$("#setup").innerHTML=ac(),rc($("#setup")),oc(ec()),$("#wait").textContent="";const i=$("#cover");i.classList.add("fly","aloft"),i.hidden=!1,i.scrollTop=0,$("#hud").hidden=$("#marks").hidden=!0}function L0(){const i=$("#cover");if(!(!i.classList.contains("aloft")||i.hidden)){if(i.hidden=!0,i.classList.remove("aloft"),Ol){Ol=!1,Fs();return}$("#hud").hidden=$("#marks").hidden=!1,Et==="paused"&&(Et="fly")}}$("#stay").onclick=L0;$("#pen").onclick=()=>{sc(),$("#pen").blur()};$("#wind").onclick=()=>{b0(),$("#wind").blur()};const Xm={air:P0,con:Vm,see:()=>wo(),yell:Wm,menu:qm,cam:_0};for(const i of document.querySelectorAll("#tools [data-do]"))i.onclick=()=>{Et==="fly"&&Xm[i.dataset.do]()};Fe.onKey=i=>{if(ci&&$("#panel").hidden){ci.key(i);return}if(i==="Escape"){!$("#cover").hidden&&$("#cover").classList.contains("aloft")?L0():Pe?Hm():$("#panel").hidden?Et==="fly"&&qm():Oi();return}Et==="fly"&&(i==="KeyK"?Vm():i==="KeyG"?P0():i==="KeyP"?sc():i==="KeyO"?wo():i==="KeyY"?Wm():i==="KeyR"?w0():i==="KeyV"&&_0()),i==="KeyT"&&b0()};function Ym(){Et="cover",$("#cover").classList.remove("aloft"),$("#setup").innerHTML=ac(),rc($("#setup")),$("#cover").hidden=!1,$("#hud").hidden=!0,$("#marks").hidden=!0,$("#wait").textContent=""}let Ri=null;function Km(){$("#places").innerHTML=(Ri?`<button class="go" data-link="1">${Re(Ri.post.name||"A note")}<small>${Ri.post.kind==="note"?"left":"flown"} by ${Re(Ri.post.by||"someone")}, sent to you</small></button>`:"")+md.map((i,t)=>`<button data-i="${t}">${i.name}<small>${i.what}</small></button>`).join("");for(const i of document.querySelectorAll("#places button"))i.onclick=()=>{if(i.dataset.link)C0(Ri);else{const t=md[Number(i.dataset.i)].at;ua({lon:t[0],lat:t[1],alt:ra?St.high:t[2]+St.room},Un(t[3])),Fs()}}}function bo(i){if(Math.abs(i.lat)>lb){$("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}fb(i),oc(ec());const t=Math.max(900,Math.min(5e3,i.wide*.7))*Math.max(1,(ye?St.start:St.arcade.cruise)/95),e={lon:i.lon,lat:i.lat,alt:400};if(ra){ua({...ce(e,0,0,t*3),alt:St.high},Un(0)),Fs();return}ua(ce(e,0,0,t),Un(0)),Fs({to:e,up:220+St.room*.6})}function oc(i){$("#found").innerHTML=i.map((t,e)=>{const[n,...s]=t.label.split(", ");return`<button type="button" data-f="${e}"><b>${Re(/^-?\d/.test(t.label)&&s.length===1?t.label:n)}</b>${s.length>1?` ${Re(s.slice(-3).join(", "))}`:""}</button>`}).join(""),$("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>bo(i[Number(t.dataset.f)])})}$("#seek").onsubmit=async i=>{i.preventDefault();const t=$("#where").value.trim(),e=$("#seek button");if(!(!t||e.disabled)){e.disabled=!0,$("#wait").textContent="Looking for it";try{const n=await ub(t);$("#wait").textContent=n.length?n.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,n.length===1?bo(n[0]):n.length&&(oc(n),$("#found button").focus({preventScroll:!0}))}catch(n){$("#wait").textContent=`The place search did not answer (${n.message}). Coordinates like 36.1, -112.1 work without it.`}finally{e.disabled=!1}}};let Cu=0;async function Fs(i=null){ca.arrive(i?i.to.lat:Z.at.lat,i?i.to.lon:Z.at.lon);const t=++Cu;Ym(),$("#cover").classList.add("fly");const e=performance.now(),n=()=>ot.ground_.ready(Z.at.lon,Z.at.lat,13),s=()=>n()&&ot.cities.ready(Z.at)&&ot.cities.wanting<6&&ot.ground_.wanting<12&&ot.marks.waiting===0;for(;!s();){const a=(performance.now()-e)/1e3;if($("#wait").textContent=`${n()?"Ground is here. Buildings coming":"Fetching the ground"} · ${a.toFixed(0)} s`,a>20&&n()||a>60)break;if(await new Promise(r=>setTimeout(r,120)),t!==Cu)return}if(i&&"deg"in i)CS(i.to,i.deg);else if(i){const a=r=>Math.max(0,ot.ground(r.lon,r.lat));Z.at.alt=Math.max(a(Z.at),a(i.to))+i.up}for(;ot.ground(Z.at.lon,Z.at.lat)+25+St.belly>Z.at.alt||ot.touches(Z.at,Pn(Z.q),Oe(Z.q));)Z.at.alt+=25;$("#cover").hidden=!0,$("#hud").hidden=!1,$("#marks").hidden=!1,te.reset(),ot.prime(In,Ge),Et="fly",zl=null}const Bl=new be,xn=new Qt;function kS(){for(const i of hn.values()){const t=Ce(je.at,i.post.at),e=Math.hypot(...t),n=e<3e4&&Et!=="cover";if(i.post.flight&&(e<6e4&&!i.ribbon?(i.ribbon=xo.of(i.post.flight,i.post.dye,e0(Os(i.post.plane).wing)),ot.scene.add(i.ribbon.group)):e>9e4&&i.ribbon&&jm(i)),xn.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(Bl),!(n&&xn.w>0&&Math.abs(xn.x)<xn.w&&Math.abs(xn.y)<xn.w&&de?.k!==i)){i.mark&&(i.mark.hidden=!0);continue}i.mark||(i.mark=document.createElement("div"),i.mark.className="mark",i.mark.style.setProperty("--c",`#${yn[i.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),$("#marks").append(i.mark)),i.mark.hidden=!1;const a=`<b>${Re(i.post.kind==="note"?i.found?i.post.message.slice(0,40):"A yell":i.post.name)}</b>${ul(e)}`;i.mark.dataset.t!==a&&(i.mark.dataset.t=a,i.mark.innerHTML=a),i.mark.style.transform=`translate(${(xn.x/xn.w+1)/2*innerWidth}px,${(1-xn.y/xn.w)/2*innerHeight}px)`,i.mark.style.opacity=String(Math.max(.35,1-e/4e4))}}function jm(i){i.ribbon&&(ot.scene.remove(i.ribbon.group),i.ribbon.dispose(),i.ribbon=null),hn.has(i.post.id)||(i.mark?.remove(),i.mark=null)}let qr=0,Ua=0,Pu=60,Zm=!1,Hl=!1,al=0;const ph=(i,t,e)=>{const n=ot.eye.see(t);i.position.set(...n),i.quaternion.set(...e)};function Jm(i){if(requestAnimationFrame(Jm),Zm)return;Et!=="globe"&&i-qr>0&&ca.frame(i-qr);const t=Math.min(.25,Math.max(.001,(i-qr)/1e3));qr=i,Qm(t)}let Na={at:Z.at,q:Z.q},Xd=0;function Qm(i){if(Fe.draw(),Cn+=i,Pu+=(1/i-Pu)*.05,Et==="globe"){ci?.frame(i,Hl),Gd(i,Z.at);return}if(Et==="fly"||Et==="down"||Et==="watch")for(Ua=Math.min(Ua+i*Ve,8);Ua>=1;)Na={at:{...Z.at},q:[...Z.q]},RS(),Ua--;if(Et==="fly"&&(Vd+=i),Et==="down"&&(Im-=i)<=0&&w0(yS.back(Vd,ye?6:3)),Et==="wind"&&Xn){const r=ne.pose(Math.max(0,ne.n-1-Math.round(Xn.back*ne.hz))).at;if(Xn.step(i,ot.ground_.ready(r.lon,r.lat,12)||(Xd+=i)>12))Xd=0,MS();else{const c=_S();Z.at=c.at,Z.q=c.q,Z.v=c.v,Na={at:c.at,q:c.q},te.reset()}}const t=Math.min(1,Ua),e=Ce(Na.at,Z.at),n=Math.hypot(...e)<120,s=n?ce(Na.at,e[0]*t,e[1]*t,e[2]*t):Z.at,a=n?$l(Na.q,Z.q,t):Z.q;if(Et==="watch"&&Pe){Pe.t+=i;const r=Rn(Pe.f,Pe.t),o=Math.min(Pe.t,Xr(Pe.f)-.1),c=Ce(Rn(Pe.f,o).at,Rn(Pe.f,o+.1).at);Au=[c[0]*10,c[1]*10,c[2]*10];const l=Pe.cam.see(Math.min(Pe.t,Xr(Pe.f)),i);je=te.away?ar.see(r.at,r.q,Math.hypot(...Au),i,1,te.turned(i)):l,Pe.t>Xr(Pe.f)+1.5&&(Pe.t=0),mh(i,r.at),ph(Ge,r.at,r.q),Ge.visible=!0,Is.visible=!1}else if(Et==="cover"){al+=i*.05;const r=700;je={at:{...ce(Z.at,Math.sin(al)*r,0,Math.cos(al)*r),alt:Math.max(Z.at.alt+160,ot.ground(Z.at.lon,Z.at.lat)+260)},q:Un(-al*180/Math.PI,-14),fov:60},mh(i,Z.at),Ge.visible=!1}else{if(is?je=is:Et!=="down"&&((Fe.head[0]||Fe.head[1])&&te.look(Fe.head[0]*i*2.2,Fe.head[1]*i*2.2),je=te.see(s,a,Z.v,i,(l,h)=>Math.max(0,ot.ground(l,h))),Et==="fly"&&zn.follow({at:s,q:a},i)),Ge.lights(ot.heavens.look.lamps,Cn),ot.heavens.struck){const l=ot.heavens.struck;ot.heavens.struck=null;const h=Math.sin(l.az)*Pn(Z.q)[0]-Math.cos(l.az)*Pn(Z.q)[2];rn.sound?.thunder(l.far,h*.8)}Ge.engine(ye&&St.aero.wet>St.aero.dry?Math.max(0,(Z.real?.power??0)-ai)/(1-ai):!ye&&qa?.boost?1:0,i,Cn);const r=ot.ground(je.at.lon,je.at.lat);je.at.alt<r+2&&(je={...je,at:{...je.at,alt:r+2}}),Wr={at:s,q:a};const o=Z.v;mh(i,ce(Z.at,o[0]*14,0,o[2]*14));const c=is?Ge.userData.at:{at:s,q:a};if(ph(Ge,c.at,c.q),Ge.visible=Et!=="down"&&(!!is||!te.inside),de){const l=Rn(de.k.post.flight,de.a.ticks/Ve);if(ph(Is,l.at,l.q),Is.visible=de.a.ticks/Ve<de.k.course.par,de.k.ribbon){const h=de.k.course;let u=0;for(;u<h.along.length-1&&h.along[u]<de.a.along;)u++;de.k.ribbon.mat.uniforms.uDone.value=u/de.k.post.flight.hz,de.k.ribbon.mat.uniforms.uGlow.value=.8}}}Et==="fly"&&ot.ready(Z.at),Gd(i,Et==="watch"&&Pe?Rn(Pe.f,Pe.t).at:s),kS(),IS(i),Hl||ot.show(In,i,[Ge]),DS(i)}function mh(i,t){In.quaternion.set(...je.q),Math.abs(In.fov-je.fov)>.01&&(In.fov=je.fov*(In.aspect<.8?1.12:1),In.updateProjectionMatrix()),In.updateMatrixWorld(),ot.draw(je.at,Cn,i,t),Bl.multiplyMatrices(In.projectionMatrix,In.matrixWorldInverse);const e=2*Math.tan(In.fov*Math.PI/360)/vi.domElement.height,n=!de&&!Wa&&Et==="fly"?[...hn.values()].find(r=>r.post.limits&&Math.hypot(...Ce(Z.at,r.post.at))<2500):null,s=Wa??de?.k.course??n?.course??null,a=Wa&&is?Ge.userData.at.at:Z.at;Lm.update(ot.eye,Et==="watch"?Pe?.k?.course??null:s,Wa?null:de?.a??null,a,(r,o)=>ot.ground(r,o),Cn,i,e),km.update(Et==="fly"?de:null,Z,ot.ground(Z.at.lon,Z.at.lat),Bl,ot.eye,Cn,i),v0.update(le,ot.eye,Cn),zn.update(ot.eye,e),x0.update(Ds,ot.eye,(Math.min(1,Ua)-1)/Ve,Z.v,SS()),Ai?.update(ot.eye,e);for(const r of hn.values())r.ribbon?.update(ot.eye,e)}let Or=null,Yd=0;function IS(i){const t=$("#sight"),e=Et==="fly"&&te.cam==="nose"&&te.inside&&Xe("guns");if(t.hidden=!e,!e){Or=null;return}(!Or||(Yd-=i)<=0)&&(Yd=.05,Or=w_(xi.gun,Z.at,Z.q,Z.v,s=>s.alt<ot.ground(s.lon,s.lat)||ot.meets(s)!==null,us(Z.at.alt).rho/1.225));const n=Ce(je.at,Or.at);if(xn.set(n[0],n[1],n[2],1).applyMatrix4(Bl),xn.w<=0){t.hidden=!0;return}t.classList.toggle("on",Or.hit),t.style.transform=`translate(${(xn.x/xn.w+1)/2*innerWidth}px,${(1-xn.y/xn.w)/2*innerHeight}px)`}let Kd=0,gh=0;function DS(i){Cn>y0&&$("#say").classList.remove("on");{const e=$("#ahead"),n=te.away&&(Et==="fly"||Et==="watch");e.hidden===n&&(e.hidden=!n),n&&e.style.setProperty("--a",`${(-te.swing.yaw*180/Math.PI).toFixed(1)}deg`)}if(ja&&Et!=="watch"&&(Nl.read(Z,i),Hl||Nl.draw()),gh+=i,(Kd-=i)>0)return;Kd=.1,Et==="fly"&&dS(Math.min(.5,gh)),gh=0,pS(),$("#speed").textContent=String(Math.round(E_(vo(Z)))),$("#height").textContent=(Math.round(Z.at.alt*Oa/10)*10).toLocaleString(),$("#course").textContent=String(Math.round(pa(Z.q))%360).padStart(3,"0"),Fe.show();const t=Z.real;if(t&&($("#power").textContent=String(Math.round(Fe.lever*100)),$("#gee").textContent=t.g.toFixed(1),Cn-Ru>5&&(ea=t.g,Ru=Cn),$("#most").textContent=ea>2&&ea>t.g+.2?` max ${ea.toFixed(1)}`:"",$("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),$("#lever").classList.toggle("burn",St.aero.wet>St.aero.dry&&Fe.lever>ai)),$("#stall").hidden=!(t&&Et==="fly"&&(t.stalled>.35||t.aoa>St.aero.stall*.88)),$("#run").hidden=!de&&!le,le&&!de&&($("#runname").textContent=`Wave ${le.wave} · ${le.score.toLocaleString()}`,$("#bar i").style.width=`${Pl(le)/le.saucers.length*100}%`,$("#run").classList.remove("off"),$("#runline").textContent=`${Pl(le)} saucers · ${ha-E0} buildings lost`),de){const{a:e,k:n}=de;$("#runname").textContent=n.post.name,$("#bar i").style.width=`${e.share*100}%`,$("#run").classList.toggle("off",!e.on),$("#runline").textContent=e.on?`${sr(e.ticks/Ve)} of ${sr(n.course.par)} · ${an(e.off)} off`:`Off the ribbon by ${an(e.off)}`}}ot.recall=async i=>{if(!Js)return;const t=await Di.scars(i).catch(()=>null);t&&ot.scars.merge(i,t)};async function k0(){if(Js){ot.settle();for(const i of[...ot.changed]){ot.changed.delete(i);const t=ot.scars.tiles.get(i);t&&await Di.keepScars(i,t).catch(()=>{})}}}setInterval(()=>{k0(),h0()},8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&(k0(),h0())});ot.warm(vi,In,[x0.mesh.clone(),...v0.warm()]);$("#credit").textContent=`${gm} · ${Rm} · ${tm} · ${Ob} · ${nm}`;async function US(){const i=/[#&]r=([\w-]+)/.exec(location.hash);if(i)try{Ri=or(Ow(i[1]),!1),Ri||($("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{$("#wait").textContent="That link is damaged."}Ri&&Di.keepPost(Ri.post.id,Ri.bytes).catch(()=>{}),await Promise.all([uS(),Di.posts().then(n=>n.forEach(s=>or(s,!0))).catch(()=>{}),Di.best().then(n=>{rr=n}).catch(()=>{})]),Um();const t=[...hn.values()].filter(n=>n.mine);t.some(n=>n.post.flight)&&Le("kept"),t.some(n=>!n.post.flight)&&Le("left"),ci?.reload(),Km();const e=vr.get("at")?.split(",").map(Number);e&&e.length>=2&&e.every(Number.isFinite)&&(e.length===2?bo({label:`${e[0]}, ${e[1]}`,lat:e[0],lon:e[1],wide:0}):(ua({lat:e[0],lon:e[1],alt:e[2]??300},Un(e[3]??0)),Fs()))}$("#world").onclick=()=>{Qr=!1,wo()};Fm();Z=lr(Z.at,Z.q);ic();$("#setup").innerHTML=ac();rc($("#setup"));oc(ec());Km();US();requestAnimationFrame(i=>{qr=i,Jm(i)});vr.get("test")&&Object.assign(window,{__acsy:{sky:ca,get plane(){return Z},get mode(){return Et},get fps(){return Pu},earth:ot,known:hn,renderer:vi,hands:Fe,rec:ne,trail:zn,place:(i,t,e,n,s=0)=>(ua({lat:i,lon:t,alt:e},Un(n,s)),Fs()),pause:i=>{Zm=i},blind:i=>{Hl=i},advance:Qm,setMode:i=>{Et=i},setAuto:i=>{zl=i},change:Vr,get craft(){return St},get real(){return ye},jet:Ge,chase:ar,eyes:te,gauges:Nl,speaker:rn,Sound:Qs,earn:Le,goTo:bo,acts:Xm,closePanel:Oi,watch:A0,toPost:C0,setView:i=>{is=i,i&&(Ge.userData.at={at:Z.at,q:Z.q})},heading:Un,kAt:mr,offset:Ce,moved:ce,noseOf:Oe,compass:pa,pack:f0,known_:or,get globe(){return ci},see:wo,run:()=>de,raid:()=>le,invade:T0,arm:()=>{Ew(),ic()},shots:Ds,trigger:xi,write:_o,lift:sc,wind:b0,get winding(){return Xn},aloft:P0,stay:L0,get ink(){return Ui},placeOf:lo,saveScars:k0,fall:async i=>{for(let t=0;t<i;t++)ot.tick(),await ot.wreck.caught()},stats:()=>({broken:Fl,felled:ha,...ot.wreck.counts,ms:ot.wreck.ms,buildings:ot.cities.buildings,streets:{...ot.streets.count_,ms:ot.streets.ms.map(Math.round)},cityMB:ot.cities.bytes/1e6,triangles:vi.info.render.triangles,calls:vi.info.render.calls,ground:ot.ground_.drawn,marks:ot.marks.count})}});
