var Au=Object.defineProperty;var Ru=(r,t,e)=>t in r?Au(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var C=(r,t,e)=>Ru(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oa="171",Cu=0,pl=1,Lu=2,Th=1,wh=2,wn=3,Dn=0,Be=1,Ze=2,$n=0,Wi=1,ml=2,gl=3,_l=4,Pu=5,li=100,Iu=101,Du=102,Uu=103,Nu=104,ku=200,Fu=201,Ou=202,Bu=203,Vo=204,Wo=205,zu=206,Hu=207,Gu=208,Vu=209,Wu=210,Xu=211,ju=212,qu=213,$u=214,Xo=0,jo=1,qo=2,Zi=3,$o=4,Yo=5,Ko=6,Zo=7,Eh=0,Yu=1,Ku=2,Yn=0,Zu=1,Ju=2,Qu=3,td=4,ed=5,nd=6,id=7,yl="attached",sd="detached",Ah=300,Ji=301,Qi=302,Jo=303,Qo=304,Gr=306,ts=1e3,Xn=1001,kr=1002,ke=1003,Rh=1004,Ls=1005,We=1006,Cr=1007,Cn=1008,Un=1009,Ch=1010,Lh=1011,Fs=1012,Ba=1013,hi=1014,an=1015,Vs=1016,za=1017,Ha=1018,es=1020,Ph=35902,Ih=1021,Dh=1022,Qe=1023,Uh=1024,Nh=1025,Xi=1026,ns=1027,Ga=1028,Va=1029,kh=1030,Wa=1031,Xa=1033,Lr=33776,Pr=33777,Ir=33778,Dr=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37808,la=37809,ca=37810,ha=37811,ua=37812,da=37813,fa=37814,pa=37815,ma=37816,ga=37817,_a=37818,ya=37819,va=37820,xa=37821,Ur=36492,ba=36494,Ma=36495,Fh=36283,Sa=36284,Ta=36285,wa=36286,Os=2300,Bs=2301,Yr=2302,vl=2400,xl=2401,bl=2402,rd=2500,od=0,Oh=1,Ea=2,ad=3200,ld=3201,Bh=0,cd=1,Wn="",ve="srgb",Fe="srgb-linear",Fr="linear",ee="srgb",fi=7680,Ml=519,hd=512,ud=513,dd=514,zh=515,fd=516,pd=517,md=518,gd=519,Aa=35044,Sl="300 es",Ln=2e3,Or=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tl=1234567;const Ds=Math.PI/180,is=180/Math.PI;function ln(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[r&255]+Ce[r>>8&255]+Ce[r>>16&255]+Ce[r>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Bt(r,t,e){return Math.max(t,Math.min(e,r))}function ja(r,t){return(r%t+t)%t}function _d(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function yd(r,t,e){return r!==t?(e-r)/(t-r):0}function Us(r,t,e){return(1-e)*r+e*t}function vd(r,t,e,n){return Us(r,t,1-Math.exp(-e*n))}function xd(r,t=1){return t-Math.abs(ja(r,t*2)-t)}function bd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Md(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Sd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Td(r,t){return r+Math.random()*(t-r)}function wd(r){return r*(.5-Math.random())}function Ed(r){r!==void 0&&(Tl=r);let t=Tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ad(r){return r*Ds}function Rd(r){return r*is}function Cd(r){return(r&r-1)===0&&r!==0}function Ld(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Pd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Id(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),_=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*_,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*_,a*c);break;case"ZYZ":r.set(l*_,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Qt(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:Ds,RAD2DEG:is,generateUUID:ln,clamp:Bt,euclideanModulo:ja,mapLinear:_d,inverseLerp:yd,lerp:Us,damp:vd,pingpong:xd,smoothstep:bd,smootherstep:Md,randInt:Sd,randFloat:Td,randFloatSpread:wd,seededRandom:Ed,degToRad:Ad,radToDeg:Rd,isPowerOfTwo:Cd,ceilPowerOfTwo:Ld,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Id,normalize:Qt,denormalize:on};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,n,i,s,o,a,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],T=i[1],S=i[4],v=i[7],L=i[2],E=i[5],R=i[8];return s[0]=o*g+a*T+l*L,s[3]=o*m+a*S+l*E,s[6]=o*p+a*v+l*R,s[1]=c*g+h*T+u*L,s[4]=c*m+h*S+u*E,s[7]=c*p+h*v+u*R,s[2]=d*g+f*T+_*L,s[5]=d*m+f*S+_*E,s[8]=d*p+f*v+_*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,_=e*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new Ut;function Hh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Dd(){const r=zs("canvas");return r.style.display="block",r}const wl={};function Hi(r){r in wl||(wl[r]=!0,console.warn(r))}function Ud(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Nd(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const El=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){const r={enabled:!0,workingColorSpace:Fe,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ee&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Fr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Fe]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:El,fromXYZ:Al,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:El,fromXYZ:Al,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),r}const Wt=Fd();function Pn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ji(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let pi;class Od{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pi===void 0&&(pi=zs("canvas")),pi.width=t.width,pi.height=t.height;const n=pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=pi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Pn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bd=0;class Gh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Zr(i[o].image)):s.push(Zr(i[o]))}else s=Zr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Zr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Od.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zd=0;class be extends cs{constructor(t=be.DEFAULT_IMAGE,e=be.DEFAULT_MAPPING,n=Xn,i=Xn,s=We,o=Cn,a=Qe,l=Un,c=be.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ln(),this.name="",this.source=new Gh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=Ah;be.DEFAULT_ANISOTROPY=1;class Yt{constructor(t=0,e=0,n=0,i=1){Yt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(f+1)/2,L=(p+1)/2,E=(h+d)/4,R=(u+g)/4,P=(_+m)/4;return S>v&&S>L?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=E/n,s=R/n):v>L?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=P/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=R/s,i=P/s),this.set(n,i,s,e),this}let T=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(u-g)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this.w=Bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this.w=Bt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hd extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Hd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vh extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gd extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],_=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-a;const p=l*d+c*f+h*_+u*g,T=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),E=Math.atan2(L,p*T);m=Math.sin(m*E)/L,a=Math.sin(a*E)/L}const v=a*T;if(l=l*m+d*v,c=c*m+f*v,h=h*m+_*v,u=u*m+g*v,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],_=s[o+3];return t[e]=a*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-a*f,t[e+2]=c*_+h*f+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),_=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jr.copy(this).projectOnVector(t),this.sub(Jr)}reflect(t){return this.sub(Jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new w,Rl=new Xe;class Nn{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(s,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),Ks.subVectors(this.max,ms),mi.subVectors(t.a,ms),gi.subVectors(t.b,ms),_i.subVectors(t.c,ms),kn.subVectors(gi,mi),Fn.subVectors(_i,gi),Qn.subVectors(mi,_i);let e=[0,-kn.z,kn.y,0,-Fn.z,Fn.y,0,-Qn.z,Qn.y,kn.z,0,-kn.x,Fn.z,0,-Fn.x,Qn.z,0,-Qn.x,-kn.y,kn.x,0,-Fn.y,Fn.x,0,-Qn.y,Qn.x,0];return!Qr(e,mi,gi,_i,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Qr(e,mi,gi,_i,Ks))?!1:(Zs.crossVectors(kn,Fn),e=[Zs.x,Zs.y,Zs.z],Qr(e,mi,gi,_i,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new w,new w,new w,new w,new w,new w,new w,new w],nn=new w,Ys=new Nn,mi=new w,gi=new w,_i=new w,kn=new w,Fn=new w,Qn=new w,ms=new w,Ks=new w,Zs=new w,ti=new w;function Qr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ti.fromArray(r,s);const a=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Vd=new Nn,gs=new w,to=new w;class pn{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(to)),this.expandByPoint(gs.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vn=new w,eo=new w,Js=new w,On=new w,no=new w,Qs=new w,io=new w;class Ws{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){eo.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),On.copy(this.origin).sub(eo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Js),a=On.dot(this.direction),l=-On.dot(Js),c=On.lengthSq(),h=Math.abs(1-o*o);let u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=s*h,u>=0)if(d>=-_)if(d<=_){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(eo).addScaledVector(Js,d),f}intersectSphere(t,e){vn.subVectors(t.center,this.origin);const n=vn.dot(this.direction),i=vn.dot(vn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,i,s){no.subVectors(e,t),Qs.subVectors(n,t),io.crossVectors(no,Qs);let o=this.direction.dot(io),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,t);const l=a*this.direction.dot(Qs.crossVectors(On,Qs));if(l<0)return null;const c=a*this.direction.dot(no.cross(On));if(c<0||l+c>o)return null;const h=-a*On.dot(io);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,_,g,m){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,_,g,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/yi.setFromMatrixColumn(t,0).length(),s=1/yi.setFromMatrixColumn(t,1).length(),o=1/yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,Xd)}lookAt(t,e,n){const i=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Bn.crossVectors(n,He),Bn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Bn.crossVectors(n,He)),Bn.normalize(),tr.crossVectors(He,Bn),i[0]=Bn.x,i[4]=tr.x,i[8]=He.x,i[1]=Bn.y,i[5]=tr.y,i[9]=He.y,i[2]=Bn.z,i[6]=tr.z,i[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],T=n[3],S=n[7],v=n[11],L=n[15],E=i[0],R=i[4],P=i[8],b=i[12],y=i[1],I=i[5],B=i[9],z=i[13],X=i[2],$=i[6],W=i[10],Z=i[14],F=i[3],et=i[7],ht=i[11],gt=i[15];return s[0]=o*E+a*y+l*X+c*F,s[4]=o*R+a*I+l*$+c*et,s[8]=o*P+a*B+l*W+c*ht,s[12]=o*b+a*z+l*Z+c*gt,s[1]=h*E+u*y+d*X+f*F,s[5]=h*R+u*I+d*$+f*et,s[9]=h*P+u*B+d*W+f*ht,s[13]=h*b+u*z+d*Z+f*gt,s[2]=_*E+g*y+m*X+p*F,s[6]=_*R+g*I+m*$+p*et,s[10]=_*P+g*B+m*W+p*ht,s[14]=_*b+g*z+m*Z+p*gt,s[3]=T*E+S*y+v*X+L*F,s[7]=T*R+S*I+v*$+L*et,s[11]=T*P+S*B+v*W+L*ht,s[15]=T*b+S*z+v*Z+L*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],T=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,S=_*d*c-h*m*c-_*l*f+o*m*f+h*l*p-o*d*p,v=h*g*c-_*u*c+_*a*f-o*g*f-h*a*p+o*u*p,L=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,E=e*T+n*S+i*v+s*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=T*R,t[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*R,t[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*R,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*R,t[4]=S*R,t[5]=(h*m*s-_*d*s+_*i*f-e*m*f-h*i*p+e*d*p)*R,t[6]=(_*l*s-o*m*s-_*i*c+e*m*c+o*i*p-e*l*p)*R,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*R,t[8]=v*R,t[9]=(_*u*s-h*g*s-_*n*f+e*g*f+h*n*p-e*u*p)*R,t[10]=(o*g*s-_*a*s+_*n*c-e*g*c-o*n*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=L*R,t[13]=(h*g*i-_*u*i+_*n*d-e*g*d-h*n*m+e*u*m)*R,t[14]=(_*a*i-o*g*i-_*n*l+e*g*l+o*n*m-e*a*m)*R,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,_=s*u,g=o*h,m=o*u,p=a*u,T=l*c,S=l*h,v=l*u,L=n.x,E=n.y,R=n.z;return i[0]=(1-(g+p))*L,i[1]=(f+v)*L,i[2]=(_-S)*L,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(m+T)*E,i[7]=0,i[8]=(_+S)*R,i[9]=(m-T)*R,i[10]=(1-(d+g))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=yi.set(i[0],i[1],i[2]).length();const o=yi.set(i[4],i[5],i[6]).length(),a=yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],sn.copy(this);const c=1/s,h=1/o,u=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Ln){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,_;if(a===Ln)f=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Or)f=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Ln){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h;let _,g;if(a===Ln)_=(o+s)*u,g=-2*u;else if(a===Or)_=s*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const yi=new w,sn=new Et,Wd=new w(0,0,0),Xd=new w(1,1,1),Bn=new w,tr=new w,He=new w,Cl=new Et,Ll=new Xe;class fn{constructor(t=0,e=0,n=0,i=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jd=0;const Pl=new w,vi=new Xe,xn=new Et,er=new w,_s=new w,qd=new w,$d=new Xe,Il=new w(1,0,0),Dl=new w(0,1,0),Ul=new w(0,0,1),Nl={type:"added"},Yd={type:"removed"},xi={type:"childadded",child:null},so={type:"childremoved",child:null};class oe extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oe.DEFAULT_UP.clone();const t=new w,e=new fn,n=new Xe,i=new w(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ut}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(Il,t)}rotateY(t){return this.rotateOnAxis(Dl,t)}rotateZ(t){return this.rotateOnAxis(Ul,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Il,t)}translateY(t){return this.translateOnAxis(Dl,t)}translateZ(t){return this.translateOnAxis(Ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(_s,er,this.up):xn.lookAt(er,_s,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),vi.setFromRotationMatrix(xn),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yd),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,$d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}oe.DEFAULT_UP=new w(0,1,0);oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new w,bn=new w,ro=new w,Mn=new w,bi=new w,Mi=new w,kl=new w,oo=new w,ao=new w,lo=new w,co=new Yt,ho=new Yt,uo=new Yt;class Je{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),rn.subVectors(t,e),i.cross(rn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){rn.subVectors(i,e),bn.subVectors(n,e),ro.subVectors(t,e);const o=rn.dot(rn),a=rn.dot(bn),l=rn.dot(ro),c=bn.dot(bn),h=bn.dot(ro),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mn.x),l.addScaledVector(o,Mn.y),l.addScaledVector(a,Mn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(t,e),ho.fromBufferAttribute(t,n),uo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(co,s.x),o.addScaledVector(ho,s.y),o.addScaledVector(uo,s.z),o}static isFrontFacing(t,e,n,i){return rn.subVectors(n,e),bn.subVectors(t,e),rn.cross(bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),rn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Je.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;bi.subVectors(i,n),Mi.subVectors(s,n),oo.subVectors(t,n);const l=bi.dot(oo),c=Mi.dot(oo);if(l<=0&&c<=0)return e.copy(n);ao.subVectors(t,i);const h=bi.dot(ao),u=Mi.dot(ao);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(bi,o);lo.subVectors(t,s);const f=bi.dot(lo),_=Mi.dot(lo);if(_>=0&&f<=_)return e.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Mi,a);const m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return kl.subVectors(s,i),a=(u-h)/(u-h+(f-_)),e.copy(i).addScaledVector(kl,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(bi,o).addScaledVector(Mi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function fo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=ja(t,1),e=Bt(e,0,1),n=Bt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=fo(o,s,t+1/3),this.g=fo(o,s,t),this.b=fo(o,s,t-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(t,e=ve){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=Wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Wt.fromWorkingColorSpace(Le.copy(this),t),Math.round(Bt(Le.r*255,0,255))*65536+Math.round(Bt(Le.g*255,0,255))*256+Math.round(Bt(Le.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,i=Le.g,s=Le.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=ve){Wt.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,i=Le.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(nr);const n=Us(zn.h,nr.h,e),i=Us(zn.s,nr.s,e),s=Us(zn.l,nr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new vt;vt.NAMES=Wh;let Kd=0;class cn extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=Wi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Wo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new w,ir=new At;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Aa,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Aa&&(t.usage=this.usage),t}}class Xh extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jh extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class we extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zd=0;const Ye=new Et,po=new oe,Si=new w,Ge=new Nn,ys=new Nn,Te=new w;class Ie extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hh(t)?jh:Xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ut().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ge.setFromBufferAttribute(s),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(Ge.min,ys.min),Ge.expandByPoint(Te),Te.addVectors(Ge.max,ys.max),Ge.expandByPoint(Te)):(Ge.expandByPoint(ys.min),Ge.expandByPoint(ys.max))}Ge.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Te.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Te.fromBufferAttribute(a,c),l&&(Si.fromBufferAttribute(t,c),Te.add(Si)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new w,l[P]=new w;const c=new w,h=new w,u=new w,d=new At,f=new At,_=new At,g=new w,m=new w;function p(P,b,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,b),_.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),_.sub(d);const I=1/(f.x*_.y-_.x*f.y);isFinite(I)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(I),a[P].add(g),a[b].add(g),a[y].add(g),l[P].add(m),l[b].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,b=T.length;P<b;++P){const y=T[P],I=y.start,B=y.count;for(let z=I,X=I+B;z<X;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new w,v=new w,L=new w,E=new w;function R(P){L.fromBufferAttribute(i,P),E.copy(L);const b=a[P];S.copy(b),S.sub(L.multiplyScalar(L.dot(b))).normalize(),v.crossVectors(E,b);const I=v.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,b=T.length;P<b;++P){const y=T[P],I=y.start,B=y.count;for(let z=I,X=I+B;z<X;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new w,s=new w,o=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(t)for(let d=0,f=t.count;d<f;d+=3){const _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new Ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fl=new Et,ei=new Ws,sr=new pn,Ol=new w,rr=new w,or=new w,ar=new w,mo=new w,lr=new w,Bl=new w,cr=new w;class xe extends oe{constructor(t=new Ie,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){lr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(mo.fromBufferAttribute(u,t),o?lr.addScaledVector(mo,h):lr.addScaledVector(mo.sub(e),h))}e.add(lr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),ei.copy(t.ray).recast(t.near),!(sr.containsPoint(ei.origin)===!1&&(ei.intersectSphere(sr,Ol)===null||ei.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(s).invert(),ei.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],T=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,L=S;v<L;v+=3){const E=a.getX(v),R=a.getX(v+1),P=a.getX(v+2);i=hr(this,p,t,n,c,h,u,E,R,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const T=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=hr(this,o,t,n,c,h,u,T,S,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],T=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,L=S;v<L;v+=3){const E=v,R=v+1,P=v+2;i=hr(this,p,t,n,c,h,u,E,R,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const T=m,S=m+1,v=m+2;i=hr(this,o,t,n,c,h,u,T,S,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Jd(r,t,e,n,i,s,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Dn,a),l===null)return null;cr.copy(a),cr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:r}}function hr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,rr),r.getVertexPosition(l,or),r.getVertexPosition(c,ar);const h=Jd(r,t,e,n,rr,or,ar,Bl);if(h){const u=new w;Je.getBarycoord(Bl,rr,or,ar,u),i&&(h.uv=Je.getInterpolatedAttribute(i,a,l,c,u,new At)),s&&(h.uv1=Je.getInterpolatedAttribute(s,a,l,c,u,new At)),o&&(h.normal=Je.getInterpolatedAttribute(o,a,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new w,materialIndex:0};Je.getNormal(rr,or,ar,d.normal),h.face=d,h.barycoord=u}return h}class Xs extends Ie{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2));function _(g,m,p,T,S,v,L,E,R,P,b){const y=v/R,I=L/P,B=v/2,z=L/2,X=E/2,$=R+1,W=P+1;let Z=0,F=0;const et=new w;for(let ht=0;ht<W;ht++){const gt=ht*I-z;for(let Ft=0;Ft<$;Ft++){const ie=Ft*y-B;et[g]=ie*T,et[m]=gt*S,et[p]=X,c.push(et.x,et.y,et.z),et[g]=0,et[m]=0,et[p]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(Ft/R),u.push(1-ht/P),Z+=1}}for(let ht=0;ht<P;ht++)for(let gt=0;gt<R;gt++){const Ft=d+gt+$*ht,ie=d+gt+$*(ht+1),q=d+(gt+1)+$*(ht+1),nt=d+(gt+1)+$*ht;l.push(Ft,ie,nt),l.push(ie,q,nt),F+=6}a.addGroup(f,F,b),f+=F,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ne(r){const t={};for(let e=0;e<r.length;e++){const n=ss(r[e]);for(const i in n)t[i]=n[i]}return t}function Qd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function qh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}const tf={clone:ss,merge:Ne};var ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $h extends oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new w,zl=new At,Hl=new At;class Pe extends $h{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,zl,Hl),e.subVectors(Hl,zl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ti=-90,wi=1;class sf extends oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Pe(Ti,wi,t,e);i.layers=this.layers,this.add(i);const s=new Pe(Ti,wi,t,e);s.layers=this.layers,this.add(s);const o=new Pe(Ti,wi,t,e);o.layers=this.layers,this.add(o);const a=new Pe(Ti,wi,t,e);a.layers=this.layers,this.add(a);const l=new Pe(Ti,wi,t,e);l.layers=this.layers,this.add(l);const c=new Pe(Ti,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Yh extends be{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rf extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Yh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xs(5,5,5),s=new Kn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:$n});s.uniforms.tEquirect.value=e;const o=new xe(i,s),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=We),new sf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class $a{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new $a(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kh extends oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Zh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Aa,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new w;class Hs{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jh extends cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ei;const vs=new w,Ai=new w,Ri=new w,Ci=new At,xs=new At,Qh=new Et,ur=new w,bs=new w,dr=new w,Gl=new At,go=new At,Vl=new At;class of extends oe{constructor(t=new Jh){if(super(),this.isSprite=!0,this.type="Sprite",Ei===void 0){Ei=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zh(e,5);Ei.setIndex([0,1,2,0,2,3]),Ei.setAttribute("position",new Hs(n,3,0,!1)),Ei.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=Ei,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ai.setFromMatrixScale(this.matrixWorld),Qh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ri.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ai.multiplyScalar(-Ri.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;fr(ur.set(-.5,-.5,0),Ri,o,Ai,i,s),fr(bs.set(.5,-.5,0),Ri,o,Ai,i,s),fr(dr.set(.5,.5,0),Ri,o,Ai,i,s),Gl.set(0,0),go.set(1,0),Vl.set(1,1);let a=t.ray.intersectTriangle(ur,bs,dr,!1,vs);if(a===null&&(fr(bs.set(-.5,.5,0),Ri,o,Ai,i,s),go.set(0,1),a=t.ray.intersectTriangle(ur,dr,bs,!1,vs),a===null))return;const l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:Je.getInterpolation(vs,ur,bs,dr,Gl,go,Vl,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fr(r,t,e,n,i,s){Ci.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(xs.x=s*Ci.x-i*Ci.y,xs.y=i*Ci.x+s*Ci.y):xs.copy(Ci),r.copy(t),r.x+=xs.x,r.y+=xs.y,r.applyMatrix4(Qh)}const Wl=new w,Xl=new Yt,jl=new Yt,af=new w,ql=new Et,pr=new w,_o=new pn,$l=new Et,yo=new Ws;class lf extends xe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yl,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,pr),this.boundingBox.expandByPoint(pr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,pr),this.boundingSphere.expandByPoint(pr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1&&($l.copy(i).invert(),yo.copy(t.ray).applyMatrix4($l),!(this.boundingBox!==null&&yo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Yt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Xl.fromBufferAttribute(i.attributes.skinIndex,t),jl.fromBufferAttribute(i.attributes.skinWeight,t),Wl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=jl.getComponent(s);if(o!==0){const a=Xl.getComponent(s);ql.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(af.copy(Wl).applyMatrix4(ql),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class tu extends oe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class eu extends be{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ke,h=ke,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yl=new Et,cf=new Et;class Ya{constructor(t=[],e=[]){this.uuid=ln(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Et;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:cf;Yl.multiplyMatrices(a,e[s]),Yl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ya(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new eu(e,t,t,Qe,an);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new tu),this.bones.push(o),this.boneInverses.push(new Et().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ra extends Ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Li=new Et,Kl=new Et,mr=[],Zl=new Nn,hf=new Et,Ms=new xe,Ss=new pn;class nu extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),Zl.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(Zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),Ss.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Li),Kl.multiplyMatrices(n,Li),Ms.matrixWorld=Kl,Ms.raycast(t,mr);for(let o=0,a=mr.length;o<a;o++){const l=mr[o];l.instanceId=s,l.object=this,e.push(l)}mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new eu(new Float32Array(i*this.count),i,this.count,Ga,an));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const vo=new w,uf=new w,df=new Ut;class oi{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=vo.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(vo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||df.getNormalMatrix(t),i=this.coplanarPoint(vo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new pn,gr=new w;class Ka{constructor(t=new oi,e=new oi,n=new oi,i=new oi,s=new oi,o=new oi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],T=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+_,v+T).normalize(),n[3].setComponents(l-o,d-h,m-_,v-T).normalize(),n[4].setComponents(l-a,d-u,m-g,v-S).normalize(),e===Ln)n[5].setComponents(l+a,d+u,m+g,v+S).normalize();else if(e===Or)n[5].setComponents(a,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(gr.x=i.normal.x>0?t.max.x:t.min.x,gr.y=i.normal.y>0?t.max.y:t.min.y,gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class iu extends cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Br=new w,zr=new w,Jl=new Et,Ts=new Ws,_r=new pn,xo=new w,Ql=new w;class Za extends oe{constructor(t=new Ie,e=new iu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Br.fromBufferAttribute(e,i-1),zr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Br.distanceTo(zr);t.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=s,t.ray.intersectsSphere(_r)===!1)return;Jl.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(Jl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=h.getX(g),T=h.getX(g+1),S=yr(this,t,Ts,l,p,T);S&&e.push(S)}if(this.isLineLoop){const g=h.getX(_-1),m=h.getX(f),p=yr(this,t,Ts,l,g,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=yr(this,t,Ts,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=yr(this,t,Ts,l,_-1,f);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Br.fromBufferAttribute(o,i),zr.fromBufferAttribute(o,s),e.distanceSqToSegment(Br,zr,xo,Ql)>n)return;xo.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(xo);if(!(l<t.near||l>t.far))return{distance:l,point:Ql.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const tc=new w,ec=new w;class ff extends Za{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)tc.fromBufferAttribute(e,i),ec.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tc.distanceTo(ec);t.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pf extends Za{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Hr extends cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nc=new Et,Ca=new Ws,vr=new pn,xr=new w;class La extends oe{constructor(t=new Ie,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=s,t.ray.intersectsSphere(vr)===!1)return;nc.copy(i).invert(),Ca.copy(t.ray).applyMatrix4(nc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){const m=c.getX(_);xr.fromBufferAttribute(u,m),ic(xr,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let _=d,g=f;_<g;_++)xr.fromBufferAttribute(u,_),ic(xr,_,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ic(r,t,e,n,i,s,o){const a=Ca.distanceSqToPoint(r);if(a<e){const l=new w;Ca.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class jn extends oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class su extends be{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ru extends be{constructor(t,e,n,i,s,o,a,l,c,h=Xi){if(h!==Xi&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=hi),n===void 0&&h===ns&&(n=es),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ke,this.minFilter=l!==void 0?l:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ja extends Ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new w,h=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rs extends Ie{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let _=0;const g=[],m=n/2;let p=0;T(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(f,2));function T(){const v=new w,L=new w;let E=0;const R=(e-t)/n;for(let P=0;P<=s;P++){const b=[],y=P/s,I=y*(e-t)+t;for(let B=0;B<=i;B++){const z=B/i,X=z*l+a,$=Math.sin(X),W=Math.cos(X);L.x=I*$,L.y=-y*n+m,L.z=I*W,u.push(L.x,L.y,L.z),v.set($,R,W).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-y),b.push(_++)}g.push(b)}for(let P=0;P<i;P++)for(let b=0;b<s;b++){const y=g[b][P],I=g[b+1][P],B=g[b+1][P+1],z=g[b][P+1];(t>0||b!==0)&&(h.push(y,I,z),E+=3),(e>0||b!==s-1)&&(h.push(I,B,z),E+=3)}c.addGroup(p,E,0),p+=E}function S(v){const L=_,E=new At,R=new w;let P=0;const b=v===!0?t:e,y=v===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),_++;const I=_;for(let B=0;B<=i;B++){const X=B/i*l+a,$=Math.cos(X),W=Math.sin(X);R.x=b*W,R.y=m*y,R.z=b*$,u.push(R.x,R.y,R.z),d.push(0,y,0),E.x=$*.5+.5,E.y=W*.5*y+.5,f.push(E.x,E.y),_++}for(let B=0;B<i;B++){const z=L+B,X=I+B;v===!0?h.push(X,X+1,z):h.push(X+1,X,z),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qa extends rs{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Qa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const S=new w,v=new w,L=new w;for(let E=0;E<e.length;E+=3)f(e[E+0],S),f(e[E+1],v),f(e[E+2],L),l(S,v,L,T)}function l(T,S,v,L){const E=L+1,R=[];for(let P=0;P<=E;P++){R[P]=[];const b=T.clone().lerp(v,P/E),y=S.clone().lerp(v,P/E),I=E-P;for(let B=0;B<=I;B++)B===0&&P===E?R[P][B]=b:R[P][B]=b.clone().lerp(y,B/I)}for(let P=0;P<E;P++)for(let b=0;b<2*(E-P)-1;b++){const y=Math.floor(b/2);b%2===0?(d(R[P][y+1]),d(R[P+1][y]),d(R[P][y])):(d(R[P][y+1]),d(R[P+1][y+1]),d(R[P+1][y]))}}function c(T){const S=new w;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(T),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function h(){const T=new w;for(let S=0;S<s.length;S+=3){T.x=s[S+0],T.y=s[S+1],T.z=s[S+2];const v=m(T)/2/Math.PI+.5,L=p(T)/Math.PI+.5;o.push(v,1-L)}_(),u()}function u(){for(let T=0;T<o.length;T+=6){const S=o[T+0],v=o[T+2],L=o[T+4],E=Math.max(S,v,L),R=Math.min(S,v,L);E>.9&&R<.1&&(S<.2&&(o[T+0]+=1),v<.2&&(o[T+2]+=1),L<.2&&(o[T+4]+=1))}}function d(T){s.push(T.x,T.y,T.z)}function f(T,S){const v=T*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function _(){const T=new w,S=new w,v=new w,L=new w,E=new At,R=new At,P=new At;for(let b=0,y=0;b<s.length;b+=9,y+=6){T.set(s[b+0],s[b+1],s[b+2]),S.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),E.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),L.copy(T).add(S).add(v).divideScalar(3);const I=m(L);g(E,y+0,T,I),g(R,y+2,S,I),g(P,y+4,v,I)}}function g(T,S,v,L){L<0&&T.x===1&&(o[S]=T.x-1),v.x===0&&v.z===0&&(o[S]=L/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.vertices,t.indices,t.radius,t.details)}}class el extends tl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new el(t.radius,t.detail)}}class Vr extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){const T=p*d-o;for(let S=0;S<c;S++){const v=S*u-s;_.push(v,-T,0),g.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const S=T+c*p,v=T+c*(p+1),L=T+1+c*(p+1),E=T+1+c*p;f.push(S,v,E),f.push(v,L,E)}this.setIndex(f),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.width,t.height,t.widthSegments,t.heightSegments)}}class qi extends cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mn extends qi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class mf extends cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gf extends cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function br(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function _f(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function yf(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function sc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function ou(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class js{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class vf extends js{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case xl:s=t,a=2*e-n;break;case bl:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:o=t,l=2*n-e;break;case bl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(i-e),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,T=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,S=(-1-f)*m+(1.5+f)*g+.5*_,v=f*m-f*g;for(let L=0;L!==a;++L)s[L]=p*o[h+L]+T*o[c+L]+S*o[l+L]+v*o[u+L];return s}}class xf extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class bf extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class gn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Os:e=this.InterpolantFactoryMethodDiscrete;break;case Bs:e=this.InterpolantFactoryMethodLinear;break;case Yr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&_f(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yr,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){const g=e[u+_];if(g!==e[d+_]||g!==e[f+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Bs;class hs extends gn{constructor(t,e,n){super(t,e,n)}}hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Os;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class au extends gn{}au.prototype.ValueTypeName="color";class os extends gn{}os.prototype.ValueTypeName="number";class Mf extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Xe.slerpFlat(s,0,o,c-a,o,c,l);return s}}class as extends gn{InterpolantFactoryMethodLinear(t){return new Mf(this.times,this.values,this.getValueSize(),t)}}as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends gn{constructor(t,e,n){super(t,e,n)}}us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Os;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class ls extends gn{}ls.prototype.ValueTypeName="vector";class Sf{constructor(t="",e=-1,n=[],i=rd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ln(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(wf(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(gn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=yf(l);l=sc(l,1,h),c=sc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new os(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,_,g){if(f.length!==0){const m=[],p=[];ou(f,m,p,_),m.length!==0&&g.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let _;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let g=0;g<d[_].morphTargets.length;g++)f[d[_].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let T=0;T!==d[_].morphTargets.length;++T){const S=d[_];m.push(S.time),p.push(S.morphTarget===g?1:0)}i.push(new os(".morphTargetInfluence["+g+"]",m,p))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(ls,f+".position",d,"pos",i),n(as,f+".quaternion",d,"rot",i),n(ls,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Tf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return au;case"quaternion":return as;case"bool":case"boolean":return hs;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function wf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Tf(r.type);if(r.times===void 0){const e=[],n=[];ou(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const qn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Ef{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}}const Af=new Ef;class ds{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const Sn={};class Rf extends Error{constructor(t,e){super(t),this.response=e}}class lu extends ds{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=qn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Sn[t]!==void 0){Sn[t].push({onLoad:e,onProgress:n,onError:i});return}Sn[t]=[],Sn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Sn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0;let g=0;const m=new ReadableStream({start(p){T();function T(){u.read().then(({done:S,value:v})=>{if(S)p.close();else{g+=v.byteLength;const L=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:f});for(let E=0,R=h.length;E<R;E++){const P=h[E];P.onProgress&&P.onProgress(L)}p.enqueue(v),T()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Rf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{qn.add(t,c);const h=Sn[t];delete Sn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Sn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Sn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Cf extends ds{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=qn.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=zs("img");function l(){h(),qn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Lf extends ds{constructor(t){super(t)}load(t,e,n,i){const s=new be,o=new Cf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Wr extends oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class cu extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bo=new Et,rc=new w,oc=new w;class nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(rc),oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oc),e.updateMatrixWorld(),bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Pf extends nl{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=is*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class If extends Wr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Pf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ac=new Et,ws=new w,Mo=new w;class Df extends nl{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(ws),Mo.copy(n.position),Mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mo),n.updateMatrixWorld(),i.makeTranslation(-ws.x,-ws.y,-ws.z),ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac)}}class Xr extends Wr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Df}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class il extends $h{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Uf extends nl{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hu extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.shadow=new Uf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ns{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Nf extends ds{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=qn.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return qn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),qn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});qn.add(t,l),s.manager.itemStart(t)}}class kf extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ff{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=lc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function lc(){return performance.now()}const sl="\\[\\]\\.:\\/",Of=new RegExp("["+sl+"]","g"),rl="[^"+sl+"]",Bf="[^"+sl.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",rl),Hf=/(WCOD+)?/.source.replace("WCOD",Bf),Gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rl),Vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rl),Wf=new RegExp("^"+zf+Hf+Gf+Vf+"$"),Xf=["material","materials","bones","map"];class jf{constructor(t,e,n){const i=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class te{constructor(t,e,n){this.path=e,this.parsedPath=n||te.parseTrackName(e),this.node=te.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new te.Composite(t,e,n):new te(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(t){const e=Wf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Xf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=te.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}te.Composite=jf;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const cc=new Et;class qf{constructor(t,e,n=0,i=1/0){this.ray=new Ws(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cc),this}intersectObject(t,e=!0,n=[]){return Pa(t,this,n,e),n.sort(hc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Pa(t[i],this,n,e);return n.sort(hc),n}}function hc(r,t){return r.distance-t.distance}function Pa(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)Pa(s[o],t,e,!0)}}function uc(r,t,e,n){const i=$f(n);switch(e){case Ih:return r*t;case Uh:return r*t;case Nh:return r*t*2;case Ga:return r*t/i.components*i.byteLength;case Va:return r*t/i.components*i.byteLength;case kh:return r*t*2/i.components*i.byteLength;case Wa:return r*t*2/i.components*i.byteLength;case Dh:return r*t*3/i.components*i.byteLength;case Qe:return r*t*4/i.components*i.byteLength;case Xa:return r*t*4/i.components*i.byteLength;case Lr:case Pr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Dr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(r,16)*Math.max(t,8)/4;case ta:case na:return Math.max(r,8)*Math.max(t,8)/2;case sa:case ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case oa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ur:case ba:case Ma:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Fh:case Sa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ta:case wa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $f(r){switch(r){case Un:case Ch:return{byteLength:1,components:1};case Fs:case Lh:case Vs:return{byteLength:2,components:1};case za:case Ha:return{byteLength:2,components:4};case hi:case Ba:case an:return{byteLength:4,components:1};case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Yf(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){const _=u[d],g=u[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){const g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Yp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,vg=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Kf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:_p,color_vertex:yp,common:vp,cube_uv_reflection_fragment:xp,defaultnormal_vertex:bp,displacementmap_pars_vertex:Mp,displacementmap_vertex:Sp,emissivemap_fragment:Tp,emissivemap_pars_fragment:wp,colorspace_fragment:Ep,colorspace_pars_fragment:Ap,envmap_fragment:Rp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Lp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Gp,envmap_vertex:Ip,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:kp,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Op,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:zp,lights_pars_begin:Hp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:jp,lights_physical_fragment:qp,lights_physical_pars_fragment:$p,lights_fragment_begin:Yp,lights_fragment_maps:Kp,lights_fragment_end:Zp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:_m,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Mm,opaque_fragment:Sm,packing:Tm,premultiplied_alpha_fragment:wm,project_vertex:Em,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Dm,shadowmask_pars_fragment:Um,skinbase_vertex:Nm,skinning_pars_vertex:km,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:Bm,specularmap_pars_fragment:zm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Gm,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:jm,uv_vertex:qm,worldpos_vertex:$m,background_vert:Ym,background_frag:Km,backgroundCube_vert:Zm,backgroundCube_frag:Jm,cube_vert:Qm,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:_g,meshphong_frag:yg,meshphysical_vert:vg,meshphysical_frag:xg,meshtoon_vert:bg,meshtoon_frag:Mg,points_vert:Sg,points_frag:Tg,shadow_vert:wg,shadow_frag:Eg,sprite_vert:Ag,sprite_frag:Rg},it={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},un={basic:{uniforms:Ne([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ne([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new vt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ne([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ne([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ne([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new vt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ne([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ne([it.points,it.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ne([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ne([it.common,it.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ne([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ne([it.sprite,it.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ne([it.common,it.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ne([it.lights,it.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};un.physical={uniforms:Ne([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Mr={r:0,b:0,g:0},ii=new fn,Cg=new Et;function Lg(r,t,e,n,i,s,o){const a=new vt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function _(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function g(S){let v=!1;const L=_(S);L===null?p(a,l):L&&L.isColor&&(p(L,1),v=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,v){const L=_(v);L&&(L.isCubeTexture||L.mapping===Gr)?(h===void 0&&(h=new xe(new Xs(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ss(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ii.copy(v.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(ii)),h.material.toneMapped=Wt.getTransfer(L.colorSpace)!==ee,(u!==L||d!==L.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new xe(new Vr(2,2),new Kn({name:"BackgroundMaterial",uniforms:ss(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(L.colorSpace)!==ee,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Mr,qh(r)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,v,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:g,addToRenderList:m,dispose:T}}function Pg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(y,I,B,z,X){let $=!1;const W=u(z,B,I);s!==W&&(s=W,c(s.object)),$=f(y,z,B,X),$&&_(y,z,B,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(y,I,B,z),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,I,B){const z=B.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let $=X[I.id];$===void 0&&($={},X[I.id]=$);let W=$[z];return W===void 0&&(W=d(l()),$[z]=W),W}function d(y){const I=[],B=[],z=[];for(let X=0;X<e;X++)I[X]=0,B[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,I,B,z){const X=s.attributes,$=I.attributes;let W=0;const Z=B.getAttributes();for(const F in Z)if(Z[F].location>=0){const ht=X[F];let gt=$[F];if(gt===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),ht===void 0||ht.attribute!==gt||gt&&ht.data!==gt.data)return!0;W++}return s.attributesNum!==W||s.index!==z}function _(y,I,B,z){const X={},$=I.attributes;let W=0;const Z=B.getAttributes();for(const F in Z)if(Z[F].location>=0){let ht=$[F];ht===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));const gt={};gt.attribute=ht,ht&&ht.data&&(gt.data=ht.data),X[F]=gt,W++}s.attributes=X,s.attributesNum=W,s.index=z}function g(){const y=s.newAttributes;for(let I=0,B=y.length;I<B;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){const B=s.newAttributes,z=s.enabledAttributes,X=s.attributeDivisors;B[y]=1,z[y]===0&&(r.enableVertexAttribArray(y),z[y]=1),X[y]!==I&&(r.vertexAttribDivisor(y,I),X[y]=I)}function T(){const y=s.newAttributes,I=s.enabledAttributes;for(let B=0,z=I.length;B<z;B++)I[B]!==y[B]&&(r.disableVertexAttribArray(B),I[B]=0)}function S(y,I,B,z,X,$,W){W===!0?r.vertexAttribIPointer(y,I,B,X,$):r.vertexAttribPointer(y,I,B,z,X,$)}function v(y,I,B,z){g();const X=z.attributes,$=B.getAttributes(),W=I.defaultAttributeValues;for(const Z in $){const F=$[Z];if(F.location>=0){let et=X[Z];if(et===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const ht=et.normalized,gt=et.itemSize,Ft=t.get(et);if(Ft===void 0)continue;const ie=Ft.buffer,q=Ft.type,nt=Ft.bytesPerElement,_t=q===r.INT||q===r.UNSIGNED_INT||et.gpuType===Ba;if(et.isInterleavedBufferAttribute){const ot=et.data,wt=ot.stride,It=et.offset;if(ot.isInstancedInterleavedBuffer){for(let Ot=0;Ot<F.locationSize;Ot++)p(F.location+Ot,ot.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ot=0;Ot<F.locationSize;Ot++)m(F.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let Ot=0;Ot<F.locationSize;Ot++)S(F.location+Ot,gt/F.locationSize,q,ht,wt*nt,(It+gt/F.locationSize*Ot)*nt,_t)}else{if(et.isInstancedBufferAttribute){for(let ot=0;ot<F.locationSize;ot++)p(F.location+ot,et.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ot=0;ot<F.locationSize;ot++)m(F.location+ot);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let ot=0;ot<F.locationSize;ot++)S(F.location+ot,gt/F.locationSize,q,ht,gt*nt,gt/F.locationSize*ot*nt,_t)}}else if(W!==void 0){const ht=W[Z];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(F.location,ht);break;case 3:r.vertexAttrib3fv(F.location,ht);break;case 4:r.vertexAttrib4fv(F.location,ht);break;default:r.vertexAttrib1fv(F.location,ht)}}}}T()}function L(){P();for(const y in n){const I=n[y];for(const B in I){const z=I[B];for(const X in z)h(z[X].object),delete z[X];delete I[B]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const B in I){const z=I[B];for(const X in z)h(z[X].object),delete z[X];delete I[B]}delete n[y.id]}function R(y){for(const I in n){const B=n[I];if(B[y.id]===void 0)continue;const z=B[y.id];for(const X in z)h(z[X].object),delete z[X];delete B[y.id]}}function P(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:T}}function Ig(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*d[g];e.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Qe&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Un&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==an&&!P)}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),T=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:L,maxSamples:E}}function Ug(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new oi,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||_===null||_.length===0||s&&!m)s?h(null):c();else{const T=s?0:n,S=T*4;let v=p.clippingState||null;l.value=v,v=h(_,d,S,f);for(let L=0;L!==S;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==g;++S,v+=4)o.copy(u[S]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ng(r){let t=new WeakMap;function e(o,a){return a===Jo?o.mapping=Ji:a===Qo&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Jo||a===Qo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rf(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Vi=4,dc=[.125,.215,.35,.446,.526,.582],ci=20,So=new il,fc=new vt;let To=null,wo=0,Eo=0,Ao=!1;const ai=(1+Math.sqrt(5))/2,Pi=1/ai,pc=[new w(-ai,Pi,0),new w(ai,Pi,0),new w(-Pi,0,ai),new w(Pi,0,ai),new w(0,ai,-Pi),new w(0,ai,Pi),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(To,wo,Eo),this._renderer.xr.enabled=Ao,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Vs,format:Qe,colorSpace:Fe,depthBuffer:!1},i=gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kg(s)),this._blurMaterial=Fg(s,t,e)}return i}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,So)}_sceneToCubeUV(t,e,n,i){const a=new Pe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(fc),h.toneMapping=Yn,h.autoClear=!1;const f=new dn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),_=new xe(new Xs,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(fc),g=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;Sr(i,T*S,p>2?S:0,S,S),h.setRenderTarget(i),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ji||t.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,So)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=pc[(i-s-1)%pc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xe(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ci-1),g=s/_,m=isFinite(s)?1+Math.floor(h*g):ci;m>ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const p=[];let T=0;for(let R=0;R<ci;++R){const P=R/g,b=Math.exp(-P*P/2);p.push(b),R===0?T+=b:R<m&&(T+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=_,d.mipInt.value=S-n;const v=this._sizeLods[i],L=3*v*(i>S-Vi?i-S+Vi:0),E=4*(this._cubeSize-v);Sr(e,L,E,3*v,2*v),l.setRenderTarget(e),l.render(u,So)}}function kg(r){const t=[],e=[],n=[];let i=r;const s=r-Vi+1+dc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Vi?l=dc[o-r+Vi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,T=new Float32Array(g*_*f),S=new Float32Array(m*_*f),v=new Float32Array(p*_*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,P=E>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];T.set(b,g*_*E),S.set(d,m*_*E);const y=[E,E,E,E,E,E];v.set(y,p*_*E)}const L=new Ie;L.setAttribute("position",new Ae(T,g)),L.setAttribute("uv",new Ae(S,m)),L.setAttribute("faceIndex",new Ae(v,p)),t.push(L),i>Vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gc(r,t,e){const n=new ui(r,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Fg(r,t,e){const n=new Float32Array(ci),i=new w(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ol(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function _c(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function yc(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function Og(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Jo||l===Qo,h=l===Ji||l===Qi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new mc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new mc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zg(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,_=u.attributes.position;let g=0;if(f!==null){const T=f.array;g=f.version;for(let S=0,v=T.length;S<v;S+=3){const L=T[S+0],E=T[S+1],R=T[S+2];d.push(L,E,E,R,R,L)}}else if(_!==void 0){const T=_.array;g=_.version;for(let S=0,v=T.length/3-1;S<v;S+=3){const L=S+0,E=S+1,R=S+2;d.push(L,E,E,R,R,L)}}else return;const m=new(Hh(d)?jh:Xh)(d,1);m.version=g;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hg(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,_){_!==0&&(r.drawElementsInstanced(n,f,s,d*o,_),e.update(f,n,_))}function h(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];e.update(m,n,1)}function u(d,f,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,_);let p=0;for(let T=0;T<_;T++)p+=f[T]*g[T];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Vg(r,t,e){const n=new WeakMap,i=new Yt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let L=a.attributes.position.count*v,E=1;L>t.maxTextureSize&&(E=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const R=new Float32Array(L*E*4*u),P=new Vh(R,L,E,u);P.type=an,P.needsUpdate=!0;const b=v*4;for(let I=0;I<u;I++){const B=p[I],z=T[I],X=S[I],$=L*E*4*I;for(let W=0;W<B.count;W++){const Z=W*b;_===!0&&(i.fromBufferAttribute(B,W),R[$+Z+0]=i.x,R[$+Z+1]=i.y,R[$+Z+2]=i.z,R[$+Z+3]=0),g===!0&&(i.fromBufferAttribute(z,W),R[$+Z+4]=i.x,R[$+Z+5]=i.y,R[$+Z+6]=i.z,R[$+Z+7]=0),m===!0&&(i.fromBufferAttribute(X,W),R[$+Z+8]=i.x,R[$+Z+9]=i.y,R[$+Z+10]=i.z,R[$+Z+11]=X.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new At(L,E)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Wg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const du=new be,vc=new ru(1,1),fu=new Vh,pu=new Gd,mu=new Yh,xc=[],bc=[],Mc=new Float32Array(16),Sc=new Float32Array(9),Tc=new Float32Array(4);function fs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=xc[i];if(s===void 0&&(s=new Float32Array(i),xc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Me(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Se(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function jr(r,t){let e=bc[t];e===void 0&&(e=new Int32Array(t),bc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Xg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function jg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2fv(this.addr,t),Se(e,t)}}function qg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;r.uniform3fv(this.addr,t),Se(e,t)}}function $g(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4fv(this.addr,t),Se(e,t)}}function Yg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Tc.set(n),r.uniformMatrix2fv(this.addr,!1,Tc),Se(e,n)}}function Kg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Sc.set(n),r.uniformMatrix3fv(this.addr,!1,Sc),Se(e,n)}}function Zg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Mc.set(n),r.uniformMatrix4fv(this.addr,!1,Mc),Se(e,n)}}function Jg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Qg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2iv(this.addr,t),Se(e,t)}}function t0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3iv(this.addr,t),Se(e,t)}}function e0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4iv(this.addr,t),Se(e,t)}}function n0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function i0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2uiv(this.addr,t),Se(e,t)}}function s0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3uiv(this.addr,t),Se(e,t)}}function r0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4uiv(this.addr,t),Se(e,t)}}function o0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(vc.compareFunction=zh,s=vc):s=du,e.setTexture2D(t||s,i)}function a0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||pu,i)}function l0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||mu,i)}function c0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||fu,i)}function h0(r){switch(r){case 5126:return Xg;case 35664:return jg;case 35665:return qg;case 35666:return $g;case 35674:return Yg;case 35675:return Kg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(r,t){r.uniform1fv(this.addr,t)}function d0(r,t){const e=fs(t,this.size,2);r.uniform2fv(this.addr,e)}function f0(r,t){const e=fs(t,this.size,3);r.uniform3fv(this.addr,e)}function p0(r,t){const e=fs(t,this.size,4);r.uniform4fv(this.addr,e)}function m0(r,t){const e=fs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function g0(r,t){const e=fs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function _0(r,t){const e=fs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function y0(r,t){r.uniform1iv(this.addr,t)}function v0(r,t){r.uniform2iv(this.addr,t)}function x0(r,t){r.uniform3iv(this.addr,t)}function b0(r,t){r.uniform4iv(this.addr,t)}function M0(r,t){r.uniform1uiv(this.addr,t)}function S0(r,t){r.uniform2uiv(this.addr,t)}function T0(r,t){r.uniform3uiv(this.addr,t)}function w0(r,t){r.uniform4uiv(this.addr,t)}function E0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||du,s[o])}function A0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||pu,s[o])}function R0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||mu,s[o])}function C0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Me(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||fu,s[o])}function L0(r){switch(r){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return y0;case 35667:case 35671:return v0;case 35668:case 35672:return x0;case 35669:case 35673:return b0;case 5125:return M0;case 36294:return S0;case 36295:return T0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}class P0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}}class I0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L0(e.type)}}class D0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function wc(r,t){r.seq.push(t),r.map[t.id]=t}function U0(r,t,e){const n=r.name,i=n.length;for(Ro.lastIndex=0;;){const s=Ro.exec(n),o=Ro.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){wc(e,c===void 0?new P0(a,r,t):new I0(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new D0(a),wc(e,u)),e=u}}}class Nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);U0(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ec(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const N0=37297;let k0=0;function F0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ac=new Ut;function O0(r){Wt._getMatrix(Ac,Wt.workingColorSpace,r);const t=`mat3( ${Ac.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(r)){case Fr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Rc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+F0(r.getShaderSource(t),o)}else return i}function B0(r,t){const e=O0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z0(r,t){let e;switch(t){case Zu:e="Linear";break;case Ju:e="Reinhard";break;case Qu:e="Cineon";break;case td:e="ACESFilmic";break;case nd:e="AgX";break;case id:e="Neutral";break;case ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new w;function H0(){Wt.getLuminanceCoefficients(Tr);const r=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function V0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ps(r){return r!==""}function Cc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const X0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ia(r){return r.replace(X0,q0)}const j0=new Map;function q0(r,t){let e=kt[t];if(e===void 0){const n=j0.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ia(e)}const $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pc(r){return r.replace($0,Y0)}function Y0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ic(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Z0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Q0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Yu:t="ENVMAP_BLENDING_MIX";break;case Ku:t="ENVMAP_BLENDING_ADD";break}return t}function t_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function e_(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=K0(e),c=Z0(e),h=J0(e),u=Q0(e),d=t_(e),f=G0(e),_=V0(s),g=i.createProgram();let m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,B0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),o=Ia(o),o=Cc(o,e),o=Lc(o,e),a=Ia(a),a=Cc(a,e),a=Lc(a,e),o=Pc(o),a=Pc(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=T+m+o,v=T+p+a,L=Ec(i,i.VERTEX_SHADER,S),E=Ec(i,i.FRAGMENT_SHADER,v);i.attachShader(g,L),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function R(I){if(r.debug.checkShaderErrors){const B=i.getProgramInfoLog(g).trim(),z=i.getShaderInfoLog(L).trim(),X=i.getShaderInfoLog(E).trim();let $=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,L,E);else{const Z=Rc(i,L,"vertex"),F=Rc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+Z+`
`+F)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||X==="")&&(W=!1);W&&(I.diagnostics={runnable:$,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(L),i.deleteShader(E),P=new Nr(i,g),b=W0(i,g)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,N0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=E,this}let n_=0;class i_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new s_(t),e.set(t,n)),n}}class s_{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}}function r_(r,t,e,n,i,s,o){const a=new qa,l=new i_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,B,z){const X=B.fog,$=z.geometry,W=b.isMeshStandardMaterial?B.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),F=Z&&Z.mapping===Gr?Z.image.height:null,et=_[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ht=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,gt=ht!==void 0?ht.length:0;let Ft=0;$.morphAttributes.position!==void 0&&(Ft=1),$.morphAttributes.normal!==void 0&&(Ft=2),$.morphAttributes.color!==void 0&&(Ft=3);let ie,q,nt,_t;if(et){const Jt=un[et];ie=Jt.vertexShader,q=Jt.fragmentShader}else ie=b.vertexShader,q=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),_t=l.getFragmentShaderID(b);const ot=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,Ot=z.isBatchedMesh===!0,he=!!b.map,Xt=!!b.matcap,me=!!Z,D=!!b.aoMap,je=!!b.lightMap,Ht=!!b.bumpMap,Gt=!!b.normalMap,xt=!!b.displacementMap,ae=!!b.emissiveMap,bt=!!b.metalnessMap,A=!!b.roughnessMap,x=b.anisotropy>0,O=b.clearcoat>0,Y=b.dispersion>0,J=b.iridescence>0,j=b.sheen>0,yt=b.transmission>0,at=x&&!!b.anisotropyMap,dt=O&&!!b.clearcoatMap,jt=O&&!!b.clearcoatNormalMap,tt=O&&!!b.clearcoatRoughnessMap,ft=J&&!!b.iridescenceMap,Tt=J&&!!b.iridescenceThicknessMap,Rt=j&&!!b.sheenColorMap,pt=j&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Nt=!!b.specularColorMap,re=!!b.specularIntensityMap,U=yt&&!!b.transmissionMap,st=yt&&!!b.thicknessMap,V=!!b.gradientMap,K=!!b.alphaMap,ct=b.alphaTest>0,lt=!!b.alphaHash,Dt=!!b.extensions;let ue=Yn;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ue=r.toneMapping);const Re={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:q,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:_t,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Fe,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:Xt,envMap:me,envMapMode:me&&Z.mapping,envMapCubeUVHeight:F,aoMap:D,lightMap:je,bumpMap:Ht,normalMap:Gt,displacementMap:d&&xt,emissiveMap:ae,normalMapObjectSpace:Gt&&b.normalMapType===cd,normalMapTangentSpace:Gt&&b.normalMapType===Bh,metalnessMap:bt,roughnessMap:A,anisotropy:x,anisotropyMap:at,clearcoat:O,clearcoatMap:dt,clearcoatNormalMap:jt,clearcoatRoughnessMap:tt,dispersion:Y,iridescence:J,iridescenceMap:ft,iridescenceThicknessMap:Tt,sheen:j,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:Vt,specularColorMap:Nt,specularIntensityMap:re,transmission:yt,transmissionMap:U,thicknessMap:st,gradientMap:V,opaque:b.transparent===!1&&b.blending===Wi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:ct,alphaHash:lt,combine:b.combine,mapUv:he&&g(b.map.channel),aoMapUv:D&&g(b.aoMap.channel),lightMapUv:je&&g(b.lightMap.channel),bumpMapUv:Ht&&g(b.bumpMap.channel),normalMapUv:Gt&&g(b.normalMap.channel),displacementMapUv:xt&&g(b.displacementMap.channel),emissiveMapUv:ae&&g(b.emissiveMap.channel),metalnessMapUv:bt&&g(b.metalnessMap.channel),roughnessMapUv:A&&g(b.roughnessMap.channel),anisotropyMapUv:at&&g(b.anisotropyMap.channel),clearcoatMapUv:dt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&g(b.sheenRoughnessMap.channel),specularMapUv:Vt&&g(b.specularMap.channel),specularColorMapUv:Nt&&g(b.specularColorMap.channel),specularIntensityMapUv:re&&g(b.specularIntensityMap.channel),transmissionMapUv:U&&g(b.transmissionMap.channel),thicknessMapUv:st&&g(b.thicknessMap.channel),alphaMapUv:K&&g(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Gt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(he||K),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:ue,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===ee,decodeVideoTextureEmissive:ae&&b.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(b.emissiveMap.colorSpace)===ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ze,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(T(y,b),S(y,b),y.push(r.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function T(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const y=_[b.type];let I;if(y){const B=un[y];I=tf.clone(B.uniforms)}else I=b.uniforms;return I}function L(b,y){let I;for(let B=0,z=h.length;B<z;B++){const X=h[B];if(X.cacheKey===y){I=X,++I.usedTimes;break}}return I===void 0&&(I=new e_(r,y,b,s),h.push(I)),I}function E(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function o_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function a_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Dc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Uc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,_,g,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,_,g,m){const p=o(u,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,_,g,m){const p=o(u,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||a_),n.length>1&&n.sort(d||Dc),i.length>1&&i.sort(d||Dc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function l_(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Uc,r.set(n,[o])):i>=s.length?(o=new Uc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function c_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new vt};break;case"SpotLight":e={position:new w,direction:new w,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new w,halfWidth:new w,halfHeight:new w};break}return r[t.id]=e,e}}}function h_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let u_=0;function d_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function f_(r){const t=new c_,e=h_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const i=new w,s=new Et,o=new Et;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,T=0,S=0,v=0,L=0,E=0,R=0;c.sort(d_);for(let b=0,y=c.length;b<y;b++){const I=c[b],B=I.color,z=I.intensity,X=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);R++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,F=e.get(I);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=I.shadow.matrix,T++}n.directional[f]=W,f++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(z),W.distance=X,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[g]=W;const Z=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,Z.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[g]=Z.matrix,I.castShadow){const F=e.get(I);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=$,v++}g++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(B).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const Z=I.shadow,F=e.get(I);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,F.shadowCameraNear=Z.camera.near,F.shadowCameraFar=Z.camera.far,n.pointShadow[_]=F,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=I.shadow.matrix,S++}n.point[_]=W,_++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==L||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.directionalLength=f,P.pointLength=_,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=L,P.numLightProbes=R,n.version=u_++)}function l(c,h){let u=0,d=0,f=0,_=0,g=0;const m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const S=c[p];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(S.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Nc(r){const t=new f_(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function p_(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Nc(r),t.set(i,[a])):s>=o.length?(a=new Nc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;function __(r,t,e){let n=new Ka;const i=new At,s=new At,o=new Yt,a=new mf({depthPacking:ld}),l=new gf,c={},h=e.maxTextureSize,u={[Dn]:Be,[Be]:Dn,[Ze]:Ze},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ie;_.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new xe(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let p=this.type;this.render=function(E,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=r.getRenderTarget(),y=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),B=r.state;B.setBlending($n),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const z=p!==wn&&this.type===wn,X=p===wn&&this.type!==wn;for(let $=0,W=E.length;$<W;$++){const Z=E[$],F=Z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const et=F.getFrameExtents();if(i.multiply(et),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/et.x),i.x=s.x*et.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/et.y),i.y=s.y*et.y,F.mapSize.y=s.y)),F.map===null||z===!0||X===!0){const gt=this.type!==wn?{minFilter:ke,magFilter:ke}:{};F.map!==null&&F.map.dispose(),F.map=new ui(i.x,i.y,gt),F.map.texture.name=Z.name+".shadowMap",F.camera.updateProjectionMatrix()}r.setRenderTarget(F.map),r.clear();const ht=F.getViewportCount();for(let gt=0;gt<ht;gt++){const Ft=F.getViewport(gt);o.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),B.viewport(o),F.updateMatrices(Z,gt),n=F.getFrustum(),v(R,P,F.camera,Z,this.type)}F.isPointLightShadow!==!0&&this.type===wn&&T(F,P),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,y,I)};function T(E,R){const P=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ui(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(R,null,P,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(R,null,P,f,g,null)}function S(E,R,P,b){let y=null;const I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)y=I;else if(y=P.isPointLight===!0?l:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=y.uuid,z=R.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let $=X[z];$===void 0&&($=y.clone(),X[z]=$,R.addEventListener("dispose",L)),y=$}if(y.visible=R.visible,y.wireframe=R.wireframe,b===wn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=r.properties.get(y);B.light=P}return y}function v(E,R,P,b,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const z=t.update(E),X=E.material;if(Array.isArray(X)){const $=z.groups;for(let W=0,Z=$.length;W<Z;W++){const F=$[W],et=X[F.materialIndex];if(et&&et.visible){const ht=S(E,et,b,y);E.onBeforeShadow(r,E,R,P,z,ht,F),r.renderBufferDirect(P,null,z,ht,E,F),E.onAfterShadow(r,E,R,P,z,ht,F)}}}else if(X.visible){const $=S(E,X,b,y);E.onBeforeShadow(r,E,R,P,z,$,null),r.renderBufferDirect(P,null,z,$,E,null),E.onAfterShadow(r,E,R,P,z,$,null)}}const B=E.children;for(let z=0,X=B.length;z<X;z++)v(B[z],R,P,b,y)}function L(E){E.target.removeEventListener("dispose",L);for(const P in c){const b=c[P],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const y_={[Xo]:jo,[qo]:Ko,[$o]:Zo,[Zi]:Yo,[jo]:Xo,[Ko]:qo,[Zo]:$o,[Yo]:Zi};function v_(r,t){function e(){let U=!1;const st=new Yt;let V=null;const K=new Yt(0,0,0,0);return{setMask:function(ct){V!==ct&&!U&&(r.colorMask(ct,ct,ct,ct),V=ct)},setLocked:function(ct){U=ct},setClear:function(ct,lt,Dt,ue,Re){Re===!0&&(ct*=ue,lt*=ue,Dt*=ue),st.set(ct,lt,Dt,ue),K.equals(st)===!1&&(r.clearColor(ct,lt,Dt,ue),K.copy(st))},reset:function(){U=!1,V=null,K.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,V=null,K=null,ct=null;return{setReversed:function(lt){if(st!==lt){const Dt=t.get("EXT_clip_control");st?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const ue=ct;ct=null,this.setClear(ue)}st=lt},getReversed:function(){return st},setTest:function(lt){lt?ot(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(lt){V!==lt&&!U&&(r.depthMask(lt),V=lt)},setFunc:function(lt){if(st&&(lt=y_[lt]),K!==lt){switch(lt){case Xo:r.depthFunc(r.NEVER);break;case jo:r.depthFunc(r.ALWAYS);break;case qo:r.depthFunc(r.LESS);break;case Zi:r.depthFunc(r.LEQUAL);break;case $o:r.depthFunc(r.EQUAL);break;case Yo:r.depthFunc(r.GEQUAL);break;case Ko:r.depthFunc(r.GREATER);break;case Zo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}K=lt}},setLocked:function(lt){U=lt},setClear:function(lt){ct!==lt&&(st&&(lt=1-lt),r.clearDepth(lt),ct=lt)},reset:function(){U=!1,V=null,K=null,ct=null,st=!1}}}function i(){let U=!1,st=null,V=null,K=null,ct=null,lt=null,Dt=null,ue=null,Re=null;return{setTest:function(Jt){U||(Jt?ot(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(Jt){st!==Jt&&!U&&(r.stencilMask(Jt),st=Jt)},setFunc:function(Jt,tn,_n){(V!==Jt||K!==tn||ct!==_n)&&(r.stencilFunc(Jt,tn,_n),V=Jt,K=tn,ct=_n)},setOp:function(Jt,tn,_n){(lt!==Jt||Dt!==tn||ue!==_n)&&(r.stencilOp(Jt,tn,_n),lt=Jt,Dt=tn,ue=_n)},setLocked:function(Jt){U=Jt},setClear:function(Jt){Re!==Jt&&(r.clearStencil(Jt),Re=Jt)},reset:function(){U=!1,st=null,V=null,K=null,ct=null,lt=null,Dt=null,ue=null,Re=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,T=null,S=null,v=null,L=null,E=null,R=new vt(0,0,0),P=0,b=!1,y=null,I=null,B=null,z=null,X=null;const $=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=Z>=1):F.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=Z>=2);let et=null,ht={};const gt=r.getParameter(r.SCISSOR_BOX),Ft=r.getParameter(r.VIEWPORT),ie=new Yt().fromArray(gt),q=new Yt().fromArray(Ft);function nt(U,st,V,K){const ct=new Uint8Array(4),lt=r.createTexture();r.bindTexture(U,lt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<V;Dt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,ct):r.texImage2D(st+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ct);return lt}const _t={};_t[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),_t[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_t[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(r.DEPTH_TEST),o.setFunc(Zi),Ht(!1),Gt(pl),ot(r.CULL_FACE),D($n);function ot(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function It(U,st){return u[U]!==st?(r.bindFramebuffer(U,st),u[U]=st,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Ot(U,st){let V=f,K=!1;if(U){V=d.get(st),V===void 0&&(V=[],d.set(st,V));const ct=U.textures;if(V.length!==ct.length||V[0]!==r.COLOR_ATTACHMENT0){for(let lt=0,Dt=ct.length;lt<Dt;lt++)V[lt]=r.COLOR_ATTACHMENT0+lt;V.length=ct.length,K=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,K=!0);K&&r.drawBuffers(V)}function he(U){return _!==U?(r.useProgram(U),_=U,!0):!1}const Xt={[li]:r.FUNC_ADD,[Iu]:r.FUNC_SUBTRACT,[Du]:r.FUNC_REVERSE_SUBTRACT};Xt[Uu]=r.MIN,Xt[Nu]=r.MAX;const me={[ku]:r.ZERO,[Fu]:r.ONE,[Ou]:r.SRC_COLOR,[Vo]:r.SRC_ALPHA,[Wu]:r.SRC_ALPHA_SATURATE,[Gu]:r.DST_COLOR,[zu]:r.DST_ALPHA,[Bu]:r.ONE_MINUS_SRC_COLOR,[Wo]:r.ONE_MINUS_SRC_ALPHA,[Vu]:r.ONE_MINUS_DST_COLOR,[Hu]:r.ONE_MINUS_DST_ALPHA,[Xu]:r.CONSTANT_COLOR,[ju]:r.ONE_MINUS_CONSTANT_COLOR,[qu]:r.CONSTANT_ALPHA,[$u]:r.ONE_MINUS_CONSTANT_ALPHA};function D(U,st,V,K,ct,lt,Dt,ue,Re,Jt){if(U===$n){g===!0&&(wt(r.BLEND),g=!1);return}if(g===!1&&(ot(r.BLEND),g=!0),U!==Pu){if(U!==m||Jt!==b){if((p!==li||v!==li)&&(r.blendEquation(r.FUNC_ADD),p=li,v=li),Jt)switch(U){case Wi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ml:r.blendFunc(r.ONE,r.ONE);break;case gl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _l:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Wi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ml:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case gl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _l:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,S=null,L=null,E=null,R.set(0,0,0),P=0,m=U,b=Jt}return}ct=ct||st,lt=lt||V,Dt=Dt||K,(st!==p||ct!==v)&&(r.blendEquationSeparate(Xt[st],Xt[ct]),p=st,v=ct),(V!==T||K!==S||lt!==L||Dt!==E)&&(r.blendFuncSeparate(me[V],me[K],me[lt],me[Dt]),T=V,S=K,L=lt,E=Dt),(ue.equals(R)===!1||Re!==P)&&(r.blendColor(ue.r,ue.g,ue.b,Re),R.copy(ue),P=Re),m=U,b=!1}function je(U,st){U.side===Ze?wt(r.CULL_FACE):ot(r.CULL_FACE);let V=U.side===Be;st&&(V=!V),Ht(V),U.blending===Wi&&U.transparent===!1?D($n):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function Gt(U){U!==Cu?(ot(r.CULL_FACE),U!==I&&(U===pl?r.cullFace(r.BACK):U===Lu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),I=U}function xt(U){U!==B&&(W&&r.lineWidth(U),B=U)}function ae(U,st,V){U?(ot(r.POLYGON_OFFSET_FILL),(z!==st||X!==V)&&(r.polygonOffset(st,V),z=st,X=V)):wt(r.POLYGON_OFFSET_FILL)}function bt(U){U?ot(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function A(U){U===void 0&&(U=r.TEXTURE0+$-1),et!==U&&(r.activeTexture(U),et=U)}function x(U,st,V){V===void 0&&(et===null?V=r.TEXTURE0+$-1:V=et);let K=ht[V];K===void 0&&(K={type:void 0,texture:void 0},ht[V]=K),(K.type!==U||K.texture!==st)&&(et!==V&&(r.activeTexture(V),et=V),r.bindTexture(U,st||_t[U]),K.type=U,K.texture=st)}function O(){const U=ht[et];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function jt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(U){ie.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function pt(U){q.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function Vt(U,st){let V=c.get(st);V===void 0&&(V=new WeakMap,c.set(st,V));let K=V.get(U);K===void 0&&(K=r.getUniformBlockIndex(st,U.name),V.set(U,K))}function Nt(U,st){const K=c.get(st).get(U);l.get(st)!==K&&(r.uniformBlockBinding(st,K,U.__bindingPointIndex),l.set(st,K))}function re(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},et=null,ht={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,T=null,S=null,v=null,L=null,E=null,R=new vt(0,0,0),P=0,b=!1,y=null,I=null,B=null,z=null,X=null,ie.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ot,disable:wt,bindFramebuffer:It,drawBuffers:Ot,useProgram:he,setBlending:D,setMaterial:je,setFlipSided:Ht,setCullFace:Gt,setLineWidth:xt,setPolygonOffset:ae,setScissorTest:bt,activeTexture:A,bindTexture:x,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:ft,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:Nt,texStorage2D:jt,texStorage3D:tt,texSubImage2D:j,texSubImage3D:yt,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Rt,viewport:pt,reset:re}}function x_(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return f?new OffscreenCanvas(A,x):zs("canvas")}function g(A,x,O){let Y=1;const J=bt(A);if((J.width>O||J.height>O)&&(Y=O/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(Y*J.width),yt=Math.floor(Y*J.height);u===void 0&&(u=_(j,yt));const at=x?_(j,yt):u;return at.width=j,at.height=yt,at.getContext("2d").drawImage(A,0,0,j,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+yt+")."),at}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(A,x,O,Y,J=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=x;if(x===r.RED&&(O===r.FLOAT&&(j=r.R32F),O===r.HALF_FLOAT&&(j=r.R16F),O===r.UNSIGNED_BYTE&&(j=r.R8)),x===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.R8UI),O===r.UNSIGNED_SHORT&&(j=r.R16UI),O===r.UNSIGNED_INT&&(j=r.R32UI),O===r.BYTE&&(j=r.R8I),O===r.SHORT&&(j=r.R16I),O===r.INT&&(j=r.R32I)),x===r.RG&&(O===r.FLOAT&&(j=r.RG32F),O===r.HALF_FLOAT&&(j=r.RG16F),O===r.UNSIGNED_BYTE&&(j=r.RG8)),x===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.RG8UI),O===r.UNSIGNED_SHORT&&(j=r.RG16UI),O===r.UNSIGNED_INT&&(j=r.RG32UI),O===r.BYTE&&(j=r.RG8I),O===r.SHORT&&(j=r.RG16I),O===r.INT&&(j=r.RG32I)),x===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.RGB8UI),O===r.UNSIGNED_SHORT&&(j=r.RGB16UI),O===r.UNSIGNED_INT&&(j=r.RGB32UI),O===r.BYTE&&(j=r.RGB8I),O===r.SHORT&&(j=r.RGB16I),O===r.INT&&(j=r.RGB32I)),x===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),O===r.UNSIGNED_INT&&(j=r.RGBA32UI),O===r.BYTE&&(j=r.RGBA8I),O===r.SHORT&&(j=r.RGBA16I),O===r.INT&&(j=r.RGBA32I)),x===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),x===r.RGBA){const yt=J?Fr:Wt.getTransfer(Y);O===r.FLOAT&&(j=r.RGBA32F),O===r.HALF_FLOAT&&(j=r.RGBA16F),O===r.UNSIGNED_BYTE&&(j=yt===ee?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,x){let O;return A?x===null||x===hi||x===es?O=r.DEPTH24_STENCIL8:x===an?O=r.DEPTH32F_STENCIL8:x===Fs&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hi||x===es?O=r.DEPTH_COMPONENT24:x===an?O=r.DEPTH_COMPONENT32F:x===Fs&&(O=r.DEPTH_COMPONENT16),O}function L(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==ke&&A.minFilter!==We?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function E(A){const x=A.target;x.removeEventListener("dispose",E),P(x),x.isVideoTexture&&h.delete(x)}function R(A){const x=A.target;x.removeEventListener("dispose",R),y(x)}function P(A){const x=n.get(A);if(x.__webglInit===void 0)return;const O=A.source,Y=d.get(O);if(Y){const J=Y[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(A),Object.keys(Y).length===0&&d.delete(O)}n.remove(A)}function b(A){const x=n.get(A);r.deleteTexture(x.__webglTexture);const O=A.source,Y=d.get(O);delete Y[x.__cacheKey],o.memory.textures--}function y(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let J=0;J<x.__webglFramebuffer[Y].length;J++)r.deleteFramebuffer(x.__webglFramebuffer[Y][J]);else r.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)r.deleteFramebuffer(x.__webglFramebuffer[Y]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=A.textures;for(let Y=0,J=O.length;Y<J;Y++){const j=n.get(O[Y]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(O[Y])}n.remove(A)}let I=0;function B(){I=0}function z(){const A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function X(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function $(A,x){const O=n.get(A);if(A.isVideoTexture&&xt(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,A,x);return}}e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+x)}function W(A,x){const O=n.get(A);if(A.version>0&&O.__version!==A.version){q(O,A,x);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+x)}function Z(A,x){const O=n.get(A);if(A.version>0&&O.__version!==A.version){q(O,A,x);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+x)}function F(A,x){const O=n.get(A);if(A.version>0&&O.__version!==A.version){nt(O,A,x);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+x)}const et={[ts]:r.REPEAT,[Xn]:r.CLAMP_TO_EDGE,[kr]:r.MIRRORED_REPEAT},ht={[ke]:r.NEAREST,[Rh]:r.NEAREST_MIPMAP_NEAREST,[Ls]:r.NEAREST_MIPMAP_LINEAR,[We]:r.LINEAR,[Cr]:r.LINEAR_MIPMAP_NEAREST,[Cn]:r.LINEAR_MIPMAP_LINEAR},gt={[hd]:r.NEVER,[gd]:r.ALWAYS,[ud]:r.LESS,[zh]:r.LEQUAL,[dd]:r.EQUAL,[md]:r.GEQUAL,[fd]:r.GREATER,[pd]:r.NOTEQUAL};function Ft(A,x){if(x.type===an&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===We||x.magFilter===Cr||x.magFilter===Ls||x.magFilter===Cn||x.minFilter===We||x.minFilter===Cr||x.minFilter===Ls||x.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,et[x.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,et[x.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,et[x.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,ht[x.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,ht[x.minFilter]),x.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,gt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==Ls&&x.minFilter!==Cn||x.type===an&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ie(A,x){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",E));const Y=x.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const j=X(x);if(j!==A.__cacheKey){J[j]===void 0&&(J[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[j].usedTimes++;const yt=J[A.__cacheKey];yt!==void 0&&(J[A.__cacheKey].usedTimes--,yt.usedTimes===0&&b(x)),A.__cacheKey=j,A.__webglTexture=J[j].texture}return O}function q(A,x,O){let Y=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=r.TEXTURE_3D);const J=ie(A,x),j=x.source;e.bindTexture(Y,A.__webglTexture,r.TEXTURE0+O);const yt=n.get(j);if(j.version!==yt.__version||J===!0){e.activeTexture(r.TEXTURE0+O);const at=Wt.getPrimaries(Wt.workingColorSpace),dt=x.colorSpace===Wn?null:Wt.getPrimaries(x.colorSpace),jt=x.colorSpace===Wn||at===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let tt=g(x.image,!1,i.maxTextureSize);tt=ae(x,tt);const ft=s.convert(x.format,x.colorSpace),Tt=s.convert(x.type);let Rt=S(x.internalFormat,ft,Tt,x.colorSpace,x.isVideoTexture);Ft(Y,x);let pt;const Vt=x.mipmaps,Nt=x.isVideoTexture!==!0,re=yt.__version===void 0||J===!0,U=j.dataReady,st=L(x,tt);if(x.isDepthTexture)Rt=v(x.format===ns,x.type),re&&(Nt?e.texStorage2D(r.TEXTURE_2D,1,Rt,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,Tt,null));else if(x.isDataTexture)if(Vt.length>0){Nt&&re&&e.texStorage2D(r.TEXTURE_2D,st,Rt,Vt[0].width,Vt[0].height);for(let V=0,K=Vt.length;V<K;V++)pt=Vt[V],Nt?U&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(r.TEXTURE_2D,V,Rt,pt.width,pt.height,0,ft,Tt,pt.data);x.generateMipmaps=!1}else Nt?(re&&e.texStorage2D(r.TEXTURE_2D,st,Rt,tt.width,tt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Tt,tt.data)):e.texImage2D(r.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,Tt,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Nt&&re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,st,Rt,Vt[0].width,Vt[0].height,tt.depth);for(let V=0,K=Vt.length;V<K;V++)if(pt=Vt[V],x.format!==Qe)if(ft!==null)if(Nt){if(U)if(x.layerUpdates.size>0){const ct=uc(pt.width,pt.height,x.format,x.type);for(const lt of x.layerUpdates){const Dt=pt.data.subarray(lt*ct/pt.data.BYTES_PER_ELEMENT,(lt+1)*ct/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,lt,pt.width,pt.height,1,ft,Dt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,V,Rt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,tt.depth,ft,Tt,pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,V,Rt,pt.width,pt.height,tt.depth,0,ft,Tt,pt.data)}else{Nt&&re&&e.texStorage2D(r.TEXTURE_2D,st,Rt,Vt[0].width,Vt[0].height);for(let V=0,K=Vt.length;V<K;V++)pt=Vt[V],x.format!==Qe?ft!==null?Nt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(r.TEXTURE_2D,V,Rt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?U&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(r.TEXTURE_2D,V,Rt,pt.width,pt.height,0,ft,Tt,pt.data)}else if(x.isDataArrayTexture)if(Nt){if(re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,st,Rt,tt.width,tt.height,tt.depth),U)if(x.layerUpdates.size>0){const V=uc(tt.width,tt.height,x.format,x.type);for(const K of x.layerUpdates){const ct=tt.data.subarray(K*V/tt.data.BYTES_PER_ELEMENT,(K+1)*V/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,ft,Tt,ct)}x.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Rt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(x.isData3DTexture)Nt?(re&&e.texStorage3D(r.TEXTURE_3D,st,Rt,tt.width,tt.height,tt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)):e.texImage3D(r.TEXTURE_3D,0,Rt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(x.isFramebufferTexture){if(re)if(Nt)e.texStorage2D(r.TEXTURE_2D,st,Rt,tt.width,tt.height);else{let V=tt.width,K=tt.height;for(let ct=0;ct<st;ct++)e.texImage2D(r.TEXTURE_2D,ct,Rt,V,K,0,ft,Tt,null),V>>=1,K>>=1}}else if(Vt.length>0){if(Nt&&re){const V=bt(Vt[0]);e.texStorage2D(r.TEXTURE_2D,st,Rt,V.width,V.height)}for(let V=0,K=Vt.length;V<K;V++)pt=Vt[V],Nt?U&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,ft,Tt,pt):e.texImage2D(r.TEXTURE_2D,V,Rt,ft,Tt,pt);x.generateMipmaps=!1}else if(Nt){if(re){const V=bt(tt);e.texStorage2D(r.TEXTURE_2D,st,Rt,V.width,V.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,Tt,tt)}else e.texImage2D(r.TEXTURE_2D,0,Rt,ft,Tt,tt);m(x)&&p(Y),yt.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function nt(A,x,O){if(x.image.length!==6)return;const Y=ie(A,x),J=x.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+O);const j=n.get(J);if(J.version!==j.__version||Y===!0){e.activeTexture(r.TEXTURE0+O);const yt=Wt.getPrimaries(Wt.workingColorSpace),at=x.colorSpace===Wn?null:Wt.getPrimaries(x.colorSpace),dt=x.colorSpace===Wn||yt===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const jt=x.isCompressedTexture||x.image[0].isCompressedTexture,tt=x.image[0]&&x.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!jt&&!tt?ft[K]=g(x.image[K],!0,i.maxCubemapSize):ft[K]=tt?x.image[K].image:x.image[K],ft[K]=ae(x,ft[K]);const Tt=ft[0],Rt=s.convert(x.format,x.colorSpace),pt=s.convert(x.type),Vt=S(x.internalFormat,Rt,pt,x.colorSpace),Nt=x.isVideoTexture!==!0,re=j.__version===void 0||Y===!0,U=J.dataReady;let st=L(x,Tt);Ft(r.TEXTURE_CUBE_MAP,x);let V;if(jt){Nt&&re&&e.texStorage2D(r.TEXTURE_CUBE_MAP,st,Vt,Tt.width,Tt.height);for(let K=0;K<6;K++){V=ft[K].mipmaps;for(let ct=0;ct<V.length;ct++){const lt=V[ct];x.format!==Qe?Rt!==null?Nt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Vt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,lt.width,lt.height,Rt,pt,lt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Vt,lt.width,lt.height,0,Rt,pt,lt.data)}}}else{if(V=x.mipmaps,Nt&&re){V.length>0&&st++;const K=bt(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,st,Vt,K.width,K.height)}for(let K=0;K<6;K++)if(tt){Nt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Rt,pt,ft[K].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,ft[K].width,ft[K].height,0,Rt,pt,ft[K].data);for(let ct=0;ct<V.length;ct++){const Dt=V[ct].image[K].image;Nt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Dt.width,Dt.height,Rt,pt,Dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Vt,Dt.width,Dt.height,0,Rt,pt,Dt.data)}}else{Nt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Rt,pt,ft[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,Rt,pt,ft[K]);for(let ct=0;ct<V.length;ct++){const lt=V[ct];Nt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Rt,pt,lt.image[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Vt,Rt,pt,lt.image[K])}}}m(x)&&p(r.TEXTURE_CUBE_MAP),j.__version=J.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function _t(A,x,O,Y,J,j){const yt=s.convert(O.format,O.colorSpace),at=s.convert(O.type),dt=S(O.internalFormat,yt,at,O.colorSpace),jt=n.get(x),tt=n.get(O);if(tt.__renderTarget=x,!jt.__hasExternalTextures){const ft=Math.max(1,x.width>>j),Tt=Math.max(1,x.height>>j);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,j,dt,ft,Tt,x.depth,0,yt,at,null):e.texImage2D(J,j,dt,ft,Tt,0,yt,at,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),Gt(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,J,tt.__webglTexture,0,Ht(x)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,J,tt.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(A,x,O){if(r.bindRenderbuffer(r.RENDERBUFFER,A),x.depthBuffer){const Y=x.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,j=v(x.stencilBuffer,J),yt=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=Ht(x);Gt(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at,j,x.width,x.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,at,j,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,j,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,A)}else{const Y=x.textures;for(let J=0;J<Y.length;J++){const j=Y[J],yt=s.convert(j.format,j.colorSpace),at=s.convert(j.type),dt=S(j.internalFormat,yt,at,j.colorSpace),jt=Ht(x);O&&Gt(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,jt,dt,x.width,x.height):Gt(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,jt,dt,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,dt,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function wt(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);const J=Y.__webglTexture,j=Ht(x);if(x.depthTexture.format===Xi)Gt(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(x.depthTexture.format===ns)Gt(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function It(A){const x=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Y}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");wt(x.__webglFramebuffer,A)}else if(O){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=r.createRenderbuffer(),ot(x.__webglDepthbuffer[Y],A,!1);else{const J=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),ot(x.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,J)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(A,x,O){const Y=n.get(A);x!==void 0&&_t(Y.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&It(A)}function he(A){const x=A.texture,O=n.get(A),Y=n.get(x);A.addEventListener("dispose",R);const J=A.textures,j=A.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=x.version,o.memory.textures++),j){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let dt=0;dt<x.mipmaps.length;dt++)O.__webglFramebuffer[at][dt]=r.createFramebuffer()}else O.__webglFramebuffer[at]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<x.mipmaps.length;at++)O.__webglFramebuffer[at]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(yt)for(let at=0,dt=J.length;at<dt;at++){const jt=n.get(J[at]);jt.__webglTexture===void 0&&(jt.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&Gt(A)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){const dt=J[at];O.__webglColorRenderbuffer[at]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[at]);const jt=s.convert(dt.format,dt.colorSpace),tt=s.convert(dt.type),ft=S(dt.internalFormat,jt,tt,dt.colorSpace,A.isXRRenderTarget===!0),Tt=Ht(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,ft,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,O.__webglColorRenderbuffer[at])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Ft(r.TEXTURE_CUBE_MAP,x);for(let at=0;at<6;at++)if(x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)_t(O.__webglFramebuffer[at][dt],A,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else _t(O.__webglFramebuffer[at],A,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(x)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let at=0,dt=J.length;at<dt;at++){const jt=J[at],tt=n.get(jt);e.bindTexture(r.TEXTURE_2D,tt.__webglTexture),Ft(r.TEXTURE_2D,jt),_t(O.__webglFramebuffer,A,jt,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,0),m(jt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let at=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,Y.__webglTexture),Ft(at,x),x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)_t(O.__webglFramebuffer[dt],A,x,r.COLOR_ATTACHMENT0,at,dt);else _t(O.__webglFramebuffer,A,x,r.COLOR_ATTACHMENT0,at,0);m(x)&&p(at),e.unbindTexture()}A.depthBuffer&&It(A)}function Xt(A){const x=A.textures;for(let O=0,Y=x.length;O<Y;O++){const J=x[O];if(m(J)){const j=T(A),yt=n.get(J).__webglTexture;e.bindTexture(j,yt),p(j),e.unbindTexture()}}}const me=[],D=[];function je(A){if(A.samples>0){if(Gt(A)===!1){const x=A.textures,O=A.width,Y=A.height;let J=r.COLOR_BUFFER_BIT;const j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(A),at=x.length>1;if(at)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),at){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const jt=n.get(x[dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,jt,0)}r.blitFramebuffer(0,0,O,Y,0,0,O,Y,J,r.NEAREST),l===!0&&(me.length=0,D.length=0,me.push(r.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(me.push(j),D.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),at)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const jt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function Ht(A){return Math.min(i.maxSamples,A.samples)}function Gt(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xt(A){const x=o.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function ae(A,x){const O=A.colorSpace,Y=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Fe&&O!==Wn&&(Wt.getTransfer(O)===ee?(Y!==Qe||J!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=F,this.rebindTextures=Ot,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Gt}function b_(r,t){function e(n,i=Wn){let s;const o=Wt.getTransfer(i);if(n===Un)return r.UNSIGNED_BYTE;if(n===za)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return r.BYTE;if(n===Lh)return r.SHORT;if(n===Fs)return r.UNSIGNED_SHORT;if(n===Ba)return r.INT;if(n===hi)return r.UNSIGNED_INT;if(n===an)return r.FLOAT;if(n===Vs)return r.HALF_FLOAT;if(n===Ih)return r.ALPHA;if(n===Dh)return r.RGB;if(n===Qe)return r.RGBA;if(n===Uh)return r.LUMINANCE;if(n===Nh)return r.LUMINANCE_ALPHA;if(n===Xi)return r.DEPTH_COMPONENT;if(n===ns)return r.DEPTH_STENCIL;if(n===Ga)return r.RED;if(n===Va)return r.RED_INTEGER;if(n===kh)return r.RG;if(n===Wa)return r.RG_INTEGER;if(n===Xa)return r.RGBA_INTEGER;if(n===Lr||n===Pr||n===Ir||n===Dr)if(o===ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Lr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Lr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sa||n===ra)return o===ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===oa)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===ya||n===va||n===xa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===aa)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return o===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ur||n===ba||n===Ma)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ur)return o===ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ba)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Sa||n===Ta||n===wa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ur)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const M_={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`;class w_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new be,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Kn({vertexShader:S_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E_ extends cs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null;const g=new w_,m=e.getContextAttributes();let p=null,T=null;const S=[],v=[],L=new At;let E=null;const R=new Pe;R.viewport=new Yt;const P=new Pe;P.viewport=new Yt;const b=[R,P],y=new kf;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let nt=S[q];return nt===void 0&&(nt=new Co,S[q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(q){let nt=S[q];return nt===void 0&&(nt=new Co,S[q]=nt),nt.getGripSpace()},this.getHand=function(q){let nt=S[q];return nt===void 0&&(nt=new Co,S[q]=nt),nt.getHandSpace()};function z(q){const nt=v.indexOf(q.inputSource);if(nt===-1)return;const _t=S[nt];_t!==void 0&&(_t.update(q.inputSource,q.frame,c||o),_t.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",$);for(let q=0;q<S.length;q++){const nt=v[q];nt!==null&&(v[q]=null,S[q].disconnect(nt))}I=null,B=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,T=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new ui(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,_t=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?ns:Xi,_t=m.stencil?es:hi);const wt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(wt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new ui(d.textureWidth,d.textureHeight,{format:Qe,type:Un,depthTexture:new ru(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(q){for(let nt=0;nt<q.removed.length;nt++){const _t=q.removed[nt],ot=v.indexOf(_t);ot>=0&&(v[ot]=null,S[ot].disconnect(_t))}for(let nt=0;nt<q.added.length;nt++){const _t=q.added[nt];let ot=v.indexOf(_t);if(ot===-1){for(let It=0;It<S.length;It++)if(It>=v.length){v.push(_t),ot=It;break}else if(v[It]===null){v[It]=_t,ot=It;break}if(ot===-1)break}const wt=S[ot];wt&&wt.connect(_t)}}const W=new w,Z=new w;function F(q,nt,_t){W.setFromMatrixPosition(nt.matrixWorld),Z.setFromMatrixPosition(_t.matrixWorld);const ot=W.distanceTo(Z),wt=nt.projectionMatrix.elements,It=_t.projectionMatrix.elements,Ot=wt[14]/(wt[10]-1),he=wt[14]/(wt[10]+1),Xt=(wt[9]+1)/wt[5],me=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],je=(It[8]+1)/It[0],Ht=Ot*D,Gt=Ot*je,xt=ot/(-D+je),ae=xt*-D;if(nt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ae),q.translateZ(xt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),wt[10]===-1)q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const bt=Ot+xt,A=he+xt,x=Ht-ae,O=Gt+(ot-ae),Y=Xt*he/A*bt,J=me*he/A*bt;q.projectionMatrix.makePerspective(x,O,Y,J,bt,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function et(q,nt){nt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(nt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let nt=q.near,_t=q.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),y.near=P.near=R.near=nt,y.far=P.far=R.far=_t,(I!==y.near||B!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,B=y.far),R.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,y.layers.mask=R.layers.mask|P.layers.mask;const ot=q.parent,wt=y.cameras;et(y,ot);for(let It=0;It<wt.length;It++)et(wt[It],ot);wt.length===2?F(y,R,P):y.projectionMatrix.copy(R.projectionMatrix),ht(q,y,ot)};function ht(q,nt,_t){_t===null?q.matrix.copy(nt.matrixWorld):(q.matrix.copy(_t.matrixWorld),q.matrix.invert(),q.matrix.multiply(nt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=is*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let gt=null;function Ft(q,nt){if(h=nt.getViewerPose(c||o),_=nt,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let ot=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,ot=!0);for(let It=0;It<_t.length;It++){const Ot=_t[It];let he=null;if(f!==null)he=f.getViewport(Ot);else{const me=u.getViewSubImage(d,Ot);he=me.viewport,It===0&&(t.setRenderTargetTextures(T,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(T))}let Xt=b[It];Xt===void 0&&(Xt=new Pe,Xt.layers.enable(It),Xt.viewport=new Yt,b[It]=Xt),Xt.matrix.fromArray(Ot.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Ot.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(he.x,he.y,he.width,he.height),It===0&&(y.matrix.copy(Xt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ot===!0&&y.cameras.push(Xt)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const It=u.getDepthInformation(_t[0]);It&&It.isValid&&It.texture&&g.init(t,It,i.renderState)}}for(let _t=0;_t<S.length;_t++){const ot=v[_t],wt=S[_t];ot!==null&&wt!==void 0&&wt.update(ot,nt,c||o)}gt&&gt(q,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),_=null}const ie=new uu;ie.setAnimationLoop(Ft),this.setAnimationLoop=function(q){gt=q},this.dispose=function(){}}}const si=new fn,A_=new Et;function R_(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,T,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),S=T.envMap,v=T.envMapRotation;S&&(m.envMap.value=S,si.copy(v),si.x*=-1,si.y*=-1,si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(si)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function C_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){const v=S.program;n.uniformBlockBinding(T,v)}function c(T,S){let v=i[T.id];v===void 0&&(_(T),v=h(T),i[T.id]=v,T.addEventListener("dispose",m));const L=S.program;n.updateUBOMapping(T,L);const E=t.render.frame;s[T.id]!==E&&(d(T),s[T.id]=E)}function h(T){const S=u();T.__bindingPointIndex=S;const v=r.createBuffer(),L=T.__size,E=T.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,L,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const S=i[T.id],v=T.uniforms,L=T.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let E=0,R=v.length;E<R;E++){const P=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,y=P.length;b<y;b++){const I=P[b];if(f(I,E,b,L)===!0){const B=I.__offset,z=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let $=0;$<z.length;$++){const W=z[$],Z=g(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,B+X,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(T,S,v,L){const E=T.value,R=S+"_"+v;if(L[R]===void 0)return typeof E=="number"||typeof E=="boolean"?L[R]=E:L[R]=E.clone(),!0;{const P=L[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return L[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function _(T){const S=T.uniforms;let v=0;const L=16;for(let R=0,P=S.length;R<P;R++){const b=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,I=b.length;y<I;y++){const B=b[y],z=Array.isArray(B.value)?B.value:[B.value];for(let X=0,$=z.length;X<$;X++){const W=z[X],Z=g(W),F=v%L,et=F%Z.boundary,ht=F+et;v+=et,ht!==0&&L-ht<Z.storage&&(v+=L-ht),B.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=Z.storage}}}const E=v%L;return E>0&&(v+=L-E),T.__size=v,T.__cache={},this}function g(T){const S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){const S=T.target;S.removeEventListener("dispose",m);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const T in i)r.deleteBuffer(i[T]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class L_{constructor(t={}){const{canvas:e=Dd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Yn,this.toneMappingExposure=1;const v=this;let L=!1,E=0,R=0,P=null,b=-1,y=null;const I=new Yt,B=new Yt;let z=null;const X=new vt(0);let $=0,W=e.width,Z=e.height,F=1,et=null,ht=null;const gt=new Yt(0,0,W,Z),Ft=new Yt(0,0,W,Z);let ie=!1;const q=new Ka;let nt=!1,_t=!1;const ot=new Et,wt=new Et,It=new w,Ot=new Yt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function me(){return P===null?F:1}let D=n;function je(M,N){return e.getContext(M,N)}try{const M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oa}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",lt,!1),D===null){const N="webgl2";if(D=je(N,M),D===null)throw je(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ht,Gt,xt,ae,bt,A,x,O,Y,J,j,yt,at,dt,jt,tt,ft,Tt,Rt,pt,Vt,Nt,re,U;function st(){Ht=new Bg(D),Ht.init(),Nt=new b_(D,Ht),Gt=new Dg(D,Ht,t,Nt),xt=new v_(D,Ht),Gt.reverseDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),ae=new Gg(D),bt=new o_,A=new x_(D,Ht,xt,bt,Gt,Nt,ae),x=new Ng(v),O=new Og(v),Y=new Yf(D),re=new Pg(D,Y),J=new zg(D,Y,ae,re),j=new Wg(D,J,Y,ae),Rt=new Vg(D,Gt,A),tt=new Ug(bt),yt=new r_(v,x,O,Ht,Gt,re,tt),at=new R_(v,bt),dt=new l_,jt=new p_(Ht),Tt=new Lg(v,x,O,xt,j,f,l),ft=new __(v,j,Gt),U=new C_(D,ae,Gt,xt),pt=new Ig(D,Ht,ae),Vt=new Hg(D,Ht,ae),ae.programs=yt.programs,v.capabilities=Gt,v.extensions=Ht,v.properties=bt,v.renderLists=dt,v.shadowMap=ft,v.state=xt,v.info=ae}st();const V=new E_(v,D);this.xr=V,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const M=Ht.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ht.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(M){M!==void 0&&(F=M,this.setSize(W,Z,!1))},this.getSize=function(M){return M.set(W,Z)},this.setSize=function(M,N,H=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,Z=N,e.width=Math.floor(M*F),e.height=Math.floor(N*F),H===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(W*F,Z*F).floor()},this.setDrawingBufferSize=function(M,N,H){W=M,Z=N,F=H,e.width=Math.floor(M*H),e.height=Math.floor(N*H),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(gt)},this.setViewport=function(M,N,H,G){M.isVector4?gt.set(M.x,M.y,M.z,M.w):gt.set(M,N,H,G),xt.viewport(I.copy(gt).multiplyScalar(F).round())},this.getScissor=function(M){return M.copy(Ft)},this.setScissor=function(M,N,H,G){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,N,H,G),xt.scissor(B.copy(Ft).multiplyScalar(F).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){xt.setScissorTest(ie=M)},this.setOpaqueSort=function(M){et=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(M=!0,N=!0,H=!0){let G=0;if(M){let k=!1;if(P!==null){const Q=P.texture.format;k=Q===Xa||Q===Wa||Q===Va}if(k){const Q=P.texture.type,rt=Q===Un||Q===hi||Q===Fs||Q===es||Q===za||Q===Ha,ut=Tt.getClearColor(),mt=Tt.getClearAlpha(),Ct=ut.r,Lt=ut.g,Mt=ut.b;rt?(_[0]=Ct,_[1]=Lt,_[2]=Mt,_[3]=mt,D.clearBufferuiv(D.COLOR,0,_)):(g[0]=Ct,g[1]=Lt,g[2]=Mt,g[3]=mt,D.clearBufferiv(D.COLOR,0,g))}else G|=D.COLOR_BUFFER_BIT}N&&(G|=D.DEPTH_BUFFER_BIT),H&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Tt.dispose(),dt.dispose(),jt.dispose(),bt.dispose(),x.dispose(),O.dispose(),j.dispose(),re.dispose(),U.dispose(),yt.dispose(),V.dispose(),V.removeEventListener("sessionstart",al),V.removeEventListener("sessionend",ll),Zn.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const M=ae.autoReset,N=ft.enabled,H=ft.autoUpdate,G=ft.needsUpdate,k=ft.type;st(),ae.autoReset=M,ft.enabled=N,ft.autoUpdate=H,ft.needsUpdate=G,ft.type=k}function lt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Dt(M){const N=M.target;N.removeEventListener("dispose",Dt),ue(N)}function ue(M){Re(M),bt.remove(M)}function Re(M){const N=bt.get(M).programs;N!==void 0&&(N.forEach(function(H){yt.releaseProgram(H)}),M.isShaderMaterial&&yt.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,H,G,k,Q){N===null&&(N=he);const rt=k.isMesh&&k.matrixWorld.determinant()<0,ut=Mu(M,N,H,G,k);xt.setMaterial(G,rt);let mt=H.index,Ct=1;if(G.wireframe===!0){if(mt=J.getWireframeAttribute(H),mt===void 0)return;Ct=2}const Lt=H.drawRange,Mt=H.attributes.position;let qt=Lt.start*Ct,Kt=(Lt.start+Lt.count)*Ct;Q!==null&&(qt=Math.max(qt,Q.start*Ct),Kt=Math.min(Kt,(Q.start+Q.count)*Ct)),mt!==null?(qt=Math.max(qt,0),Kt=Math.min(Kt,mt.count)):Mt!=null&&(qt=Math.max(qt,0),Kt=Math.min(Kt,Mt.count));const ge=Kt-qt;if(ge<0||ge===1/0)return;re.setup(k,G,ut,H,mt);let de,$t=pt;if(mt!==null&&(de=Y.get(mt),$t=Vt,$t.setIndex(de)),k.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*me()),$t.setMode(D.LINES)):$t.setMode(D.TRIANGLES);else if(k.isLine){let St=G.linewidth;St===void 0&&(St=1),xt.setLineWidth(St*me()),k.isLineSegments?$t.setMode(D.LINES):k.isLineLoop?$t.setMode(D.LINE_LOOP):$t.setMode(D.LINE_STRIP)}else k.isPoints?$t.setMode(D.POINTS):k.isSprite&&$t.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)$t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))$t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const St=k._multiDrawStarts,Ee=k._multiDrawCounts,Zt=k._multiDrawCount,en=mt?Y.get(mt).bytesPerElement:1,di=bt.get(G).currentProgram.getUniforms();for(let ze=0;ze<Zt;ze++)di.setValue(D,"_gl_DrawID",ze),$t.render(St[ze]/en,Ee[ze])}else if(k.isInstancedMesh)$t.renderInstances(qt,ge,k.count);else if(H.isInstancedBufferGeometry){const St=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ee=Math.min(H.instanceCount,St);$t.renderInstances(qt,ge,Ee)}else $t.render(qt,ge)};function Jt(M,N,H){M.transparent===!0&&M.side===Ze&&M.forceSinglePass===!1?(M.side=Be,M.needsUpdate=!0,$s(M,N,H),M.side=Dn,M.needsUpdate=!0,$s(M,N,H),M.side=Ze):$s(M,N,H)}this.compile=function(M,N,H=null){H===null&&(H=M),p=jt.get(H),p.init(N),S.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),M!==H&&M.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const G=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Q=k.material;if(Q)if(Array.isArray(Q))for(let rt=0;rt<Q.length;rt++){const ut=Q[rt];Jt(ut,H,k),G.add(ut)}else Jt(Q,H,k),G.add(Q)}),S.pop(),p=null,G},this.compileAsync=function(M,N,H=null){const G=this.compile(M,N,H);return new Promise(k=>{function Q(){if(G.forEach(function(rt){bt.get(rt).currentProgram.isReady()&&G.delete(rt)}),G.size===0){k(M);return}setTimeout(Q,10)}Ht.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let tn=null;function _n(M){tn&&tn(M)}function al(){Zn.stop()}function ll(){Zn.start()}const Zn=new uu;Zn.setAnimationLoop(_n),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(M){tn=M,V.setAnimationLoop(M),M===null?Zn.stop():Zn.start()},V.addEventListener("sessionstart",al),V.addEventListener("sessionend",ll),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(N),N=V.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,N,P),p=jt.get(M,S.length),p.init(N),S.push(p),wt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(wt),_t=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,_t),m=dt.get(M,T.length),m.init(),T.push(m),V.enabled===!0&&V.isPresenting===!0){const Q=v.xr.getDepthSensingMesh();Q!==null&&qr(Q,N,-1/0,v.sortObjects)}qr(M,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(et,ht),Xt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Xt&&Tt.addToRenderList(m,M),this.info.render.frame++,nt===!0&&tt.beginShadows();const H=p.state.shadowsArray;ft.render(H,M,N),nt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,k=m.transmissive;if(p.setupLights(),N.isArrayCamera){const Q=N.cameras;if(k.length>0)for(let rt=0,ut=Q.length;rt<ut;rt++){const mt=Q[rt];hl(G,k,M,mt)}Xt&&Tt.render(M);for(let rt=0,ut=Q.length;rt<ut;rt++){const mt=Q[rt];cl(m,M,mt,mt.viewport)}}else k.length>0&&hl(G,k,M,N),Xt&&Tt.render(M),cl(m,M,N);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(v,M,N),re.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],nt===!0&&tt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function qr(M,N,H,G){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||q.intersectsSprite(M)){G&&Ot.setFromMatrixPosition(M.matrixWorld).applyMatrix4(wt);const rt=j.update(M),ut=M.material;ut.visible&&m.push(M,rt,ut,H,Ot.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||q.intersectsObject(M))){const rt=j.update(M),ut=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ot.copy(M.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Ot.copy(rt.boundingSphere.center)),Ot.applyMatrix4(M.matrixWorld).applyMatrix4(wt)),Array.isArray(ut)){const mt=rt.groups;for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++){const Mt=mt[Ct],qt=ut[Mt.materialIndex];qt&&qt.visible&&m.push(M,rt,qt,H,Ot.z,Mt)}}else ut.visible&&m.push(M,rt,ut,H,Ot.z,null)}}const Q=M.children;for(let rt=0,ut=Q.length;rt<ut;rt++)qr(Q[rt],N,H,G)}function cl(M,N,H,G){const k=M.opaque,Q=M.transmissive,rt=M.transparent;p.setupLightsView(H),nt===!0&&tt.setGlobalState(v.clippingPlanes,H),G&&xt.viewport(I.copy(G)),k.length>0&&qs(k,N,H),Q.length>0&&qs(Q,N,H),rt.length>0&&qs(rt,N,H),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function hl(M,N,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ui(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Vs:Un,minFilter:Cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const Q=p.state.transmissionRenderTarget[G.id],rt=G.viewport||I;Q.setSize(rt.z,rt.w);const ut=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor(X),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&Tt.render(H);const mt=v.toneMapping;v.toneMapping=Yn;const Ct=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),nt===!0&&tt.setGlobalState(v.clippingPlanes,G),qs(M,H,G),A.updateMultisampleRenderTarget(Q),A.updateRenderTargetMipmap(Q),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Mt=0,qt=N.length;Mt<qt;Mt++){const Kt=N[Mt],ge=Kt.object,de=Kt.geometry,$t=Kt.material,St=Kt.group;if($t.side===Ze&&ge.layers.test(G.layers)){const Ee=$t.side;$t.side=Be,$t.needsUpdate=!0,ul(ge,H,G,de,$t,St),$t.side=Ee,$t.needsUpdate=!0,Lt=!0}}Lt===!0&&(A.updateMultisampleRenderTarget(Q),A.updateRenderTargetMipmap(Q))}v.setRenderTarget(ut),v.setClearColor(X,$),Ct!==void 0&&(G.viewport=Ct),v.toneMapping=mt}function qs(M,N,H){const G=N.isScene===!0?N.overrideMaterial:null;for(let k=0,Q=M.length;k<Q;k++){const rt=M[k],ut=rt.object,mt=rt.geometry,Ct=G===null?rt.material:G,Lt=rt.group;ut.layers.test(H.layers)&&ul(ut,N,H,mt,Ct,Lt)}}function ul(M,N,H,G,k,Q){M.onBeforeRender(v,N,H,G,k,Q),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(v,N,H,G,M,Q),k.transparent===!0&&k.side===Ze&&k.forceSinglePass===!1?(k.side=Be,k.needsUpdate=!0,v.renderBufferDirect(H,N,G,k,M,Q),k.side=Dn,k.needsUpdate=!0,v.renderBufferDirect(H,N,G,k,M,Q),k.side=Ze):v.renderBufferDirect(H,N,G,k,M,Q),M.onAfterRender(v,N,H,G,k,Q)}function $s(M,N,H){N.isScene!==!0&&(N=he);const G=bt.get(M),k=p.state.lights,Q=p.state.shadowsArray,rt=k.state.version,ut=yt.getParameters(M,k.state,Q,N,H),mt=yt.getProgramCacheKey(ut);let Ct=G.programs;G.environment=M.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(M.isMeshStandardMaterial?O:x).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ct===void 0&&(M.addEventListener("dispose",Dt),Ct=new Map,G.programs=Ct);let Lt=Ct.get(mt);if(Lt!==void 0){if(G.currentProgram===Lt&&G.lightsStateVersion===rt)return fl(M,ut),Lt}else ut.uniforms=yt.getUniforms(M),M.onBeforeCompile(ut,v),Lt=yt.acquireProgram(ut,mt),Ct.set(mt,Lt),G.uniforms=ut.uniforms;const Mt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Mt.clippingPlanes=tt.uniform),fl(M,ut),G.needsLights=Tu(M),G.lightsStateVersion=rt,G.needsLights&&(Mt.ambientLightColor.value=k.state.ambient,Mt.lightProbe.value=k.state.probe,Mt.directionalLights.value=k.state.directional,Mt.directionalLightShadows.value=k.state.directionalShadow,Mt.spotLights.value=k.state.spot,Mt.spotLightShadows.value=k.state.spotShadow,Mt.rectAreaLights.value=k.state.rectArea,Mt.ltc_1.value=k.state.rectAreaLTC1,Mt.ltc_2.value=k.state.rectAreaLTC2,Mt.pointLights.value=k.state.point,Mt.pointLightShadows.value=k.state.pointShadow,Mt.hemisphereLights.value=k.state.hemi,Mt.directionalShadowMap.value=k.state.directionalShadowMap,Mt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Mt.spotShadowMap.value=k.state.spotShadowMap,Mt.spotLightMatrix.value=k.state.spotLightMatrix,Mt.spotLightMap.value=k.state.spotLightMap,Mt.pointShadowMap.value=k.state.pointShadowMap,Mt.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Lt,G.uniformsList=null,Lt}function dl(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=Nr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function fl(M,N){const H=bt.get(M);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Mu(M,N,H,G,k){N.isScene!==!0&&(N=he),A.resetTextureUnits();const Q=N.fog,rt=G.isMeshStandardMaterial?N.environment:null,ut=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fe,mt=(G.isMeshStandardMaterial?O:x).get(G.envMap||rt),Ct=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Lt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Mt=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,Kt=!!H.morphAttributes.color;let ge=Yn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ge=v.toneMapping);const de=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$t=de!==void 0?de.length:0,St=bt.get(G),Ee=p.state.lights;if(nt===!0&&(_t===!0||M!==y)){const De=M===y&&G.id===b;tt.setState(G,M,De)}let Zt=!1;G.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Ee.state.version||St.outputColorSpace!==ut||k.isBatchedMesh&&St.batching===!1||!k.isBatchedMesh&&St.batching===!0||k.isBatchedMesh&&St.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&St.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&St.instancing===!1||!k.isInstancedMesh&&St.instancing===!0||k.isSkinnedMesh&&St.skinning===!1||!k.isSkinnedMesh&&St.skinning===!0||k.isInstancedMesh&&St.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&St.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&St.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&St.instancingMorph===!1&&k.morphTexture!==null||St.envMap!==mt||G.fog===!0&&St.fog!==Q||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==tt.numPlanes||St.numIntersection!==tt.numIntersection)||St.vertexAlphas!==Ct||St.vertexTangents!==Lt||St.morphTargets!==Mt||St.morphNormals!==qt||St.morphColors!==Kt||St.toneMapping!==ge||St.morphTargetsCount!==$t)&&(Zt=!0):(Zt=!0,St.__version=G.version);let en=St.currentProgram;Zt===!0&&(en=$s(G,N,k));let di=!1,ze=!1,ps=!1;const le=en.getUniforms(),qe=St.uniforms;if(xt.useProgram(en.program)&&(di=!0,ze=!0,ps=!0),G.id!==b&&(b=G.id,ze=!0),di||y!==M){xt.buffers.depth.getReversed()?(ot.copy(M.projectionMatrix),Nd(ot),kd(ot),le.setValue(D,"projectionMatrix",ot)):le.setValue(D,"projectionMatrix",M.projectionMatrix),le.setValue(D,"viewMatrix",M.matrixWorldInverse);const Oe=le.map.cameraPosition;Oe!==void 0&&Oe.setValue(D,It.setFromMatrixPosition(M.matrixWorld)),Gt.logarithmicDepthBuffer&&le.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,ze=!0,ps=!0)}if(k.isSkinnedMesh){le.setOptional(D,k,"bindMatrix"),le.setOptional(D,k,"bindMatrixInverse");const De=k.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),le.setValue(D,"boneTexture",De.boneTexture,A))}k.isBatchedMesh&&(le.setOptional(D,k,"batchingTexture"),le.setValue(D,"batchingTexture",k._matricesTexture,A),le.setOptional(D,k,"batchingIdTexture"),le.setValue(D,"batchingIdTexture",k._indirectTexture,A),le.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&le.setValue(D,"batchingColorTexture",k._colorsTexture,A));const $e=H.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&Rt.update(k,H,en),(ze||St.receiveShadow!==k.receiveShadow)&&(St.receiveShadow=k.receiveShadow,le.setValue(D,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(qe.envMap.value=mt,qe.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(qe.envMapIntensity.value=N.environmentIntensity),ze&&(le.setValue(D,"toneMappingExposure",v.toneMappingExposure),St.needsLights&&Su(qe,ps),Q&&G.fog===!0&&at.refreshFogUniforms(qe,Q),at.refreshMaterialUniforms(qe,G,F,Z,p.state.transmissionRenderTarget[M.id]),Nr.upload(D,dl(St),qe,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Nr.upload(D,dl(St),qe,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(D,"center",k.center),le.setValue(D,"modelViewMatrix",k.modelViewMatrix),le.setValue(D,"normalMatrix",k.normalMatrix),le.setValue(D,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const De=G.uniformsGroups;for(let Oe=0,$r=De.length;Oe<$r;Oe++){const Jn=De[Oe];U.update(Jn,en),U.bind(Jn,en)}}return en}function Su(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Tu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,N,H){bt.get(M.texture).__webglTexture=N,bt.get(M.depthTexture).__webglTexture=H;const G=bt.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){const H=bt.get(M);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,H=0){P=M,E=N,R=H;let G=!0,k=null,Q=!1,rt=!1;if(M){const mt=bt.get(M);if(mt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(mt.__webglFramebuffer===void 0)A.setupRenderTarget(M);else if(mt.__hasExternalTextures)A.rebindTextures(M,bt.get(M.texture).__webglTexture,bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Mt=M.depthTexture;if(mt.__boundDepthTexture!==Mt){if(Mt!==null&&bt.has(Mt)&&(M.width!==Mt.image.width||M.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(M)}}const Ct=M.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(rt=!0);const Lt=bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?k=Lt[N][H]:k=Lt[N],Q=!0):M.samples>0&&A.useMultisampledRTT(M)===!1?k=bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Lt)?k=Lt[H]:k=Lt,I.copy(M.viewport),B.copy(M.scissor),z=M.scissorTest}else I.copy(gt).multiplyScalar(F).floor(),B.copy(Ft).multiplyScalar(F).floor(),z=ie;if(xt.bindFramebuffer(D.FRAMEBUFFER,k)&&G&&xt.drawBuffers(M,k),xt.viewport(I),xt.scissor(B),xt.setScissorTest(z),Q){const mt=bt.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,H)}else if(rt){const mt=bt.get(M.texture),Ct=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.__webglTexture,H||0,Ct)}b=-1},this.readRenderTargetPixels=function(M,N,H,G,k,Q,rt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&rt!==void 0&&(ut=ut[rt]),ut){xt.bindFramebuffer(D.FRAMEBUFFER,ut);try{const mt=M.texture,Ct=mt.format,Lt=mt.type;if(!Gt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-G&&H>=0&&H<=M.height-k&&D.readPixels(N,H,G,k,Nt.convert(Ct),Nt.convert(Lt),Q)}finally{const mt=P!==null?bt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(M,N,H,G,k,Q,rt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&rt!==void 0&&(ut=ut[rt]),ut){const mt=M.texture,Ct=mt.format,Lt=mt.type;if(!Gt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-G&&H>=0&&H<=M.height-k){xt.bindFramebuffer(D.FRAMEBUFFER,ut);const Mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),D.readPixels(N,H,G,k,Nt.convert(Ct),Nt.convert(Lt),0);const qt=P!==null?bt.get(P).__webglFramebuffer:null;xt.bindFramebuffer(D.FRAMEBUFFER,qt);const Kt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ud(D,Kt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(Mt),D.deleteSync(Kt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,H=0){M.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);const G=Math.pow(2,-H),k=Math.floor(M.image.width*G),Q=Math.floor(M.image.height*G),rt=N!==null?N.x:0,ut=N!==null?N.y:0;A.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,rt,ut,k,Q),xt.unbindTexture()};const wu=D.createFramebuffer(),Eu=D.createFramebuffer();this.copyTextureToTexture=function(M,N,H=null,G=null,k=0,Q=null){M.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],N=arguments[2],Q=arguments[3]||0,H=null),Q===null&&(k!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=k,k=0):Q=0);let rt,ut,mt,Ct,Lt,Mt,qt,Kt,ge;const de=M.isCompressedTexture?M.mipmaps[Q]:M.image;if(H!==null)rt=H.max.x-H.min.x,ut=H.max.y-H.min.y,mt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,Lt=H.min.y,Mt=H.isBox3?H.min.z:0;else{const $e=Math.pow(2,-k);rt=Math.floor(de.width*$e),ut=Math.floor(de.height*$e),M.isDataArrayTexture?mt=de.depth:M.isData3DTexture?mt=Math.floor(de.depth*$e):mt=1,Ct=0,Lt=0,Mt=0}G!==null?(qt=G.x,Kt=G.y,ge=G.z):(qt=0,Kt=0,ge=0);const $t=Nt.convert(N.format),St=Nt.convert(N.type);let Ee;N.isData3DTexture?(A.setTexture3D(N,0),Ee=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Ee=D.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Ee=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const Zt=D.getParameter(D.UNPACK_ROW_LENGTH),en=D.getParameter(D.UNPACK_IMAGE_HEIGHT),di=D.getParameter(D.UNPACK_SKIP_PIXELS),ze=D.getParameter(D.UNPACK_SKIP_ROWS),ps=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ct),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mt);const le=M.isDataArrayTexture||M.isData3DTexture,qe=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const $e=bt.get(M),De=bt.get(N),Oe=bt.get($e.__renderTarget),$r=bt.get(De.__renderTarget);xt.bindFramebuffer(D.READ_FRAMEBUFFER,Oe.__webglFramebuffer),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let Jn=0;Jn<mt;Jn++)le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(M).__webglTexture,k,Mt+Jn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(N).__webglTexture,Q,ge+Jn)),D.blitFramebuffer(Ct,Lt,rt,ut,qt,Kt,rt,ut,D.DEPTH_BUFFER_BIT,D.NEAREST);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||bt.has(M)){const $e=bt.get(M),De=bt.get(N);xt.bindFramebuffer(D.READ_FRAMEBUFFER,wu),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Eu);for(let Oe=0;Oe<mt;Oe++)le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.__webglTexture,k,Mt+Oe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$e.__webglTexture,k),qe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,Q,ge+Oe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,Q),k!==0?D.blitFramebuffer(Ct,Lt,rt,ut,qt,Kt,rt,ut,D.COLOR_BUFFER_BIT,D.NEAREST):qe?D.copyTexSubImage3D(Ee,Q,qt,Kt,ge+Oe,Ct,Lt,rt,ut):D.copyTexSubImage2D(Ee,Q,qt,Kt,Ct,Lt,rt,ut);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qe?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Ee,Q,qt,Kt,ge,rt,ut,mt,$t,St,de.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,Q,qt,Kt,ge,rt,ut,mt,$t,de.data):D.texSubImage3D(Ee,Q,qt,Kt,ge,rt,ut,mt,$t,St,de):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,qt,Kt,rt,ut,$t,St,de.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,qt,Kt,de.width,de.height,$t,de.data):D.texSubImage2D(D.TEXTURE_2D,Q,qt,Kt,rt,ut,$t,St,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,en),D.pixelStorei(D.UNPACK_SKIP_PIXELS,di),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ps),Q===0&&N.generateMipmaps&&D.generateMipmap(Ee),xt.unbindTexture()},this.copyTextureToTexture3D=function(M,N,H=null,G=null,k=0){return M.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,M=arguments[2],N=arguments[3],k=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,H,G,k)},this.initRenderTarget=function(M){bt.get(M).__webglFramebuffer===void 0&&A.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?A.setTextureCube(M,0):M.isData3DTexture?A.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?A.setTexture2DArray(M,0):A.setTexture2D(M,0),xt.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,xt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}function kc(r,t){if(t===od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Ea||t===Oh){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Ea)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class P_ extends ds{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new k_(e)}),this.register(function(e){return new F_(e)}),this.register(function(e){return new j_(e)}),this.register(function(e){return new q_(e)}),this.register(function(e){return new $_(e)}),this.register(function(e){return new B_(e)}),this.register(function(e){return new z_(e)}),this.register(function(e){return new H_(e)}),this.register(function(e){return new G_(e)}),this.register(function(e){return new N_(e)}),this.register(function(e){return new V_(e)}),this.register(function(e){return new O_(e)}),this.register(function(e){return new X_(e)}),this.register(function(e){return new W_(e)}),this.register(function(e){return new D_(e)}),this.register(function(e){return new Y_(e)}),this.register(function(e){return new K_(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Ns.extractUrlBase(t);o=Ns.resolveURL(c,this.path)}else o=Ns.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new lu(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===gu){try{o[zt.KHR_BINARY_GLTF]=new Z_(t)}catch(u){i&&i(u);return}s=JSON.parse(o[zt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new hy(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case zt.KHR_MATERIALS_UNLIT:o[u]=new U_;break;case zt.KHR_DRACO_MESH_COMPRESSION:o[u]=new J_(s,this.dracoLoader);break;case zt.KHR_TEXTURE_TRANSFORM:o[u]=new Q_;break;case zt.KHR_MESH_QUANTIZATION:o[u]=new ty;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function I_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class D_{constructor(t){this.parser=t,this.name=zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new vt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Fe);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xr(h),c.distance=u;break;case"spot":c=new If(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,An(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class U_{constructor(){this.name=zt.KHR_MATERIALS_UNLIT}getMaterialType(){return dn}extendParams(t,e,n){const i=[];t.color=new vt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Fe),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,ve))}return Promise.all(i)}}class N_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class k_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new At(a,a)}return Promise.all(s)}}class F_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class O_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class B_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new vt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Fe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ve)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class z_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class H_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new vt().setRGB(a[0],a[1],a[2],Fe),Promise.all(s)}}class G_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class V_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new vt().setRGB(a[0],a[1],a[2],Fe),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ve)),Promise.all(s)}}class W_{constructor(t){this.parser=t,this.name=zt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class X_{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class j_{constructor(t){this.parser=t,this.name=zt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class q_{constructor(t){this.parser=t,this.name=zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class $_{constructor(t){this.parser=t,this.name=zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Y_{constructor(t){this.name=zt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class K_{constructor(t){this.name=zt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Ke.TRIANGLES&&c.mode!==Ke.TRIANGLE_STRIP&&c.mode!==Ke.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const _ of u){const g=new Et,m=new w,p=new Xe,T=new w(1,1,1),S=new nu(_.geometry,_.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&T.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,g.compose(m,p,T));for(const v in l)if(v==="_COLOR_0"){const L=l[v];S.instanceColor=new Ra(L.array,L.itemSize,L.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&_.geometry.setAttribute(v,l[v]);oe.prototype.copy.call(S,_),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const gu="glTF",Es=12,Fc={JSON:1313821514,BIN:5130562};class Z_{constructor(t){this.name=zt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Es),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==gu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Es,s=new DataView(t,Es);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Fc.JSON){const c=new Uint8Array(t,Es+o,a);this.content=n.decode(c)}else if(l===Fc.BIN){const c=Es+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class J_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=zt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Da[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Da[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=$i[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const _ in f.attributes){const g=f.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}u(f)},a,c,Fe,d)})})}}class Q_{constructor(){this.name=zt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class ty{constructor(){this.name=zt.KHR_MESH_QUANTIZATION}}class _u extends js{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,_=t*c,g=_-c,m=-2*f+3*d,p=f-d,T=1-m,S=p-d+u;for(let v=0;v!==a;v++){const L=o[g+v+a],E=o[g+v+l]*h,R=o[_+v+a],P=o[_+v]*h;s[v]=T*L+S*E+m*R+p*P}return s}}const ey=new Xe;class ny extends _u{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return ey.fromArray(s).normalize().toArray(s),s}}const Ke={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},$i={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Oc={9728:ke,9729:We,9984:Rh,9985:Cr,9986:Ls,9987:Cn},Bc={33071:Xn,33648:kr,10497:ts},Lo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Da={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iy={CUBICSPLINE:void 0,LINEAR:Bs,STEP:Os},Po={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new qi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),r.DefaultMaterial}function ri(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function An(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ry(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function oy(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ay(r){let t;const e=r.extensions&&r.extensions[zt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Io(e.attributes):t=r.indices+":"+Io(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Io(r.targets[n]);return t}function Io(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Ua(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ly(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const cy=new Et;class hy{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new I_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Lf(this.options.manager):this.textureLoader=new Nf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ri(s,a,i),An(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[zt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Ns.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Lo[i.type],a=$i[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ae(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Lo[i.type],c=$i[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0;let g,m;if(f&&f!==u){const p=Math.floor(d/f),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=e.cache.get(T);S||(g=new c(a,p*f,i.count*f/h),S=new Zh(g,f/h),e.cache.add(T,S)),m=new Hs(S,l,d%f/h,_)}else a===null?g=new c(i.count*l):g=new c(a,d,i.count*l),m=new Ae(g,l,_);if(i.sparse!==void 0){const p=Lo.SCALAR,T=$i[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,L=new T(o[1],S,i.sparse.count*p),E=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Ae(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,P=L.length;R<P;R++){const b=L[R];if(m.setX(b,E[R*l]),l>=2&&m.setY(b,E[R*l+1]),l>=3&&m.setZ(b,E[R*l+2]),l>=4&&m.setW(b,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Oc[d.magFilter]||We,h.minFilter=Oc[d.minFilter]||Cn,h.wrapS=Bc[d.wrapS]||ts,h.wrapT=Bc[d.wrapT]||ts,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ke&&h.minFilter!==We,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let _=d;e.isImageBitmapLoader===!0&&(_=function(g){const m=new be(g);m.needsUpdate=!0,d(m)}),e.load(Ns.resolveURL(u,s.path),_,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),An(u,o),u.userData.mimeType=o.mimeType||ly(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[zt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[zt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[zt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Hr,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new iu,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return qi}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[zt.KHR_MATERIALS_UNLIT]){const u=i[zt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new vt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Fe),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,ve)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Ze);const h=s.alphaMode||Po.OPAQUE;if(h===Po.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Po.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==dn&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new At(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==dn&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==dn){const u=s.emissiveFactor;a.emissive=new vt().setRGB(u[0],u[1],u[2],Fe)}return s.emissiveTexture!==void 0&&o!==dn&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,ve)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),An(u,s),e.associations.set(u,{materials:t}),s.extensions&&ri(i,u,s),u})}createUniqueName(t){const e=te.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return zc(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=ay(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[zt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=zc(new Ie,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?sy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,_=h.length;f<_;f++){const g=h[f],m=o[f];let p;const T=c[f];if(m.mode===Ke.TRIANGLES||m.mode===Ke.TRIANGLE_STRIP||m.mode===Ke.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new lf(g,T):new xe(g,T),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ke.TRIANGLE_STRIP?p.geometry=kc(p.geometry,Oh):m.mode===Ke.TRIANGLE_FAN&&(p.geometry=kc(p.geometry,Ea));else if(m.mode===Ke.LINES)p=new ff(g,T);else if(m.mode===Ke.LINE_STRIP)p=new Za(g,T);else if(m.mode===Ke.LINE_LOOP)p=new pf(g,T);else if(m.mode===Ke.POINTS)p=new La(g,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&oy(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),An(p,s),m.extensions&&ri(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,_=u.length;f<_;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&ri(i,u[0],s),u[0];const d=new jn;s.extensions&&ri(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,_=u.length;f<_;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Pe(pe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new il(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),An(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Et;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ya(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],_=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[_.input]:_.input,T=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",T)),c.push(_),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],_=u[2],g=u[3],m=u[4],p=[];for(let T=0,S=d.length;T<S;T++){const v=d[T],L=f[T],E=_[T],R=g[T],P=m[T];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=n._createAnimationTracks(v,L,E,R,P);if(b)for(let y=0;y<b.length;y++)p.push(b[y])}return new Sf(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,cy)});for(let f=0,_=u.length;f<_;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new tu:c.length>1?h=new jn:c.length===1?h=c[0]:h=new oe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),An(h,s),s.extensions&&ri(n,h,s),s.matrix!==void 0){const u=new Et;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new jn;n.name&&(s.name=i.createUniqueName(n.name)),An(s,n),n.extensions&&ri(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof cn||d instanceof be)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];Gn[s.path]===Gn.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Gn[s.path]){case Gn.weights:c=os;break;case Gn.rotation:c=as;break;case Gn.position:case Gn.scale:c=ls;break;default:switch(n.itemSize){case 1:c=os;break;case 2:case 3:default:c=ls;break}break}const h=i.interpolation!==void 0?iy[i.interpolation]:Bs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const _=new c(l[d]+"."+Gn[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Ua(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof as?ny:_u;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uy(r,t,e){const n=t.attributes,i=new Nn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),a.normalized){const h=Ua($i[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new w,l=new w;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){const g=Ua($i[d.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function zc(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Da[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Wt.workingColorSpace!==Fe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),An(r,t),uy(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?ry(r,t.targets,e):r})}const Hc=["planet","santa","santa_hat","reindeer","sleigh","sleeping_bag","box_bed","campfire","sticks","present","bin","tree","rock","bush","snowman","house","cabin","pawn_shop","depot","food_stand","elf","poker_table","clothes_pile","can","townsfolk","mitten","cat","recycler","bench","lamp_post","cup","job_sign","wrap_shed","ice_pond","fishing_rod","poster","litter_paper","litter_peel","litter_wrapper","snow_drift","soggy_flaps"],yu=new Map;async function dy(r){const t=new P_;let e=0;await Promise.all(Hc.map(async n=>{const i=await t.loadAsync(`/goodvibes/ho-ho-hobo/models/${n}.glb`);i.scene.traverse(s=>{const o=s;o.isMesh&&(o.castShadow=n!=="planet",o.receiveShadow=!0)}),yu.set(n,i.scene),r(++e/Hc.length)}))}function ne(r){const t=yu.get(r);if(!t)throw new Error(`model ${r} not loaded`);return t.clone(!0)}function In(r,t,e){const n=new Map;r.traverse(i=>{const s=i;if(!s.isMesh)return;const o=s.material;if(o.name!==t)return;let a=n.get(o);a||(a=o.clone(),a.color.set(e),n.set(o,a)),s.material=a})}const vu={},xu=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];for(let r=2;r<=6;r++)xu.forEach((t,e)=>vu[`${t}${r}`]=12*(r+1)+e);const As=r=>r.trim().split(/\s+/).map(t=>{const[e,n]=t.split(":");return[e==="-"?null:vu[e],Number(n)]}),Ii=[{title:"Jingle Bells",bpm:132,beatsPerBar:4,bells:!0,melody:As(`
      B4:1 B4:1 B4:2  B4:1 B4:1 B4:2  B4:1 D5:1 G4:1.5 A4:0.5  B4:4
      C5:1 C5:1 C5:1.5 C5:0.5  C5:1 B4:1 B4:1 B4:0.5 B4:0.5  B4:1 A4:1 A4:1 B4:1  A4:2 D5:2
      B4:1 B4:1 B4:2  B4:1 B4:1 B4:2  B4:1 D5:1 G4:1.5 A4:0.5  B4:4
      C5:1 C5:1 C5:1.5 C5:0.5  C5:1 B4:1 B4:1 B4:0.5 B4:0.5  D5:1 D5:1 C5:1 A4:1  G4:4`),chords:["G","G","G","G","C","G","A7","D7","G","G","G","G","C","G","D7","G"]},{title:"Deck the Halls",bpm:112,beatsPerBar:4,melody:As(`
      D5:1.5 C5:0.5 B4:1 A4:1  G4:1 A4:1 B4:1 G4:1  A4:0.5 B4:0.5 C5:0.5 A4:0.5 B4:1.5 A4:0.5  G4:1 F#4:1 G4:2
      D5:1.5 C5:0.5 B4:1 A4:1  G4:1 A4:1 B4:1 G4:1  A4:0.5 B4:0.5 C5:0.5 A4:0.5 B4:1.5 A4:0.5  G4:1 F#4:1 G4:2
      A4:1.5 B4:0.5 C5:1 A4:1  B4:1.5 C5:0.5 D5:1 A4:1  B4:0.5 C#5:0.5 D5:1 E5:0.5 F#5:0.5 G5:1  F#5:1 E5:1 D5:2
      D5:1.5 C5:0.5 B4:1 A4:1  G4:1 A4:1 B4:1 G4:1  E5:0.5 E5:0.5 E5:0.5 E5:0.5 D5:1.5 C5:0.5  B4:1 A4:1 G4:2`),chords:["G","G","D","G","G","G","D","G","D","D","D","D","G","G","C","G"]},{title:"We Wish You a Merry Christmas",bpm:150,beatsPerBar:3,pickup:2,melody:As(`
      D4:1
      G4:1 G4:0.5 A4:0.5 G4:0.5 F#4:0.5  E4:1 E4:1 E4:1  A4:1 A4:0.5 B4:0.5 A4:0.5 G4:0.5  F#4:1 D4:1 D4:1
      B4:1 B4:0.5 C5:0.5 B4:0.5 A4:0.5  G4:1 E4:1 D4:0.5 D4:0.5  E4:1 A4:1 F#4:1  G4:2 D4:1
      G4:1 G4:1 G4:1  F#4:2 F#4:1  G4:1 F#4:1 E4:1  D4:2 A4:1
      B4:1 A4:1 G4:1  D5:1 D4:1 D4:0.5 D4:0.5  E4:1 A4:1 F#4:1  G4:3`),chords:["D","G","C","A","D","B","Em","D","G","G","D","Em","D","G","D","D","G"]},{title:"Joy to the World",bpm:100,beatsPerBar:4,melody:As(`
      D5:1 C#5:0.75 B4:0.25 A4:1.5 G4:0.5  F#4:1 E4:1 D4:2
      A4:0.5 B4:1.5 B4:0.5 C#5:1.5  C#5:0.5 D5:3.5
      D5:0.5 D5:0.5 C#5:0.5 B4:0.5 A4:0.5 A4:0.75 G4:0.25 F#4:0.5  D5:0.5 D5:0.5 C#5:0.5 B4:0.5 A4:0.5 A4:0.75 G4:0.25 F#4:0.5
      F#4:0.5 F#4:0.5 F#4:0.5 F#4:0.25 G4:0.25 A4:1.5 G4:0.25 F#4:0.25  E4:0.5 E4:0.5 E4:0.5 E4:0.25 F#4:0.25 G4:1.5 F#4:0.25 E4:0.25
      D4:0.5 D5:1 B4:0.5 A4:0.75 G4:0.25 F#4:0.5 G4:0.5  F#4:1 E4:1 D4:2`),chords:["D","A","G","D","D","D","D","A","G","D"]},{title:"Silent Night",bpm:72,beatsPerBar:3,lullaby:!0,melody:As(`
      G4:1.5 A4:0.5 G4:1  E4:3  G4:1.5 A4:0.5 G4:1  E4:3
      D5:2 D5:1  B4:3  C5:2 C5:1  G4:3
      A4:2 A4:1  C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1  E4:3
      A4:2 A4:1  C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1  E4:3
      D5:2 D5:1  F5:1.5 D5:0.5 B4:1  C5:3  E5:3
      C5:1 G4:1 E4:1  G4:1.5 F4:0.5 D4:1  C4:3  -:3`),chords:["C","C","C","C","G","G","C","C","F","F","C","C","F","F","C","C","G","G","C","C","C","G","C","C"]}];function fy(r){const t=/^([A-G]#?)(m?)(7?)$/.exec(r);if(!t)return[48,52,55];const e=48+xu.indexOf(t[1]),n=[e,e+(t[2]?3:4),e+7];return t[3]&&n.push(e+10),n}const Gc="hohohobo.muted",Do=2.5;function Ve(r){return 440*2**((r-69)/12)}class py{constructor(){C(this,"ctx",null);C(this,"master");C(this,"sfx");C(this,"music");C(this,"noise");C(this,"wind");C(this,"windFilter");C(this,"rumble");C(this,"song",null);C(this,"songIndex",-1);C(this,"events",[]);C(this,"nextEvent",0);C(this,"songStart",0);C(this,"songEnd",0);C(this,"night",0);C(this,"duckUntil",0);C(this,"clips",{hohoho:[],merry:[]});C(this,"lastClip",null);C(this,"onSong");C(this,"crackleAt",0);C(this,"jingleAt",0);C(this,"time",0);C(this,"muted",localStorage.getItem(Gc)==="1")}unlock(){if(this.ctx){this.ctx.resume();return}const t=new AudioContext;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(t.destination),this.sfx=t.createGain(),this.sfx.connect(this.master),this.music=t.createGain(),this.music.gain.value=.18,this.music.connect(this.master),this.loadClips(t),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const e=this.noise.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;this.windFilter=t.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.Q.value=.8,this.wind=t.createGain(),this.wind.gain.value=0,this.loopNoise().connect(this.windFilter).connect(this.wind).connect(this.master);const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=350,this.rumble=t.createGain(),this.rumble.gain.value=0,this.loopNoise().connect(n).connect(this.rumble).connect(this.master),this.songEnd=t.currentTime-Do+.5}toggleMute(){return this.muted=!this.muted,localStorage.setItem(Gc,this.muted?"1":"0"),this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.8,this.ctx.currentTime,.05),this.muted}update(t,e){var l;const n=this.ctx;if(!n)return;this.time+=t;const i=n.currentTime,s=Math.sin(this.time*.37)*250+Math.sin(this.time*.13)*150+e.storm*Math.sin(this.time*1.7)*400;this.wind.gain.setTargetAtTime(.025+.05*e.night+e.storm*(.16+.06*Math.sin(this.time*.9)),i,.5),this.windFilter.frequency.setTargetAtTime(500+e.storm*500+s,i,.3);const o=e.fireDistance<14?1-e.fireDistance/14:0;this.rumble.gain.setTargetAtTime(o*o*.12,i,.2),o>0&&this.time>this.crackleAt&&(this.crackleAt=this.time+.05+Math.random()*.25,this.crackle(o*o)),e.ridingSpeed>1&&this.time>this.jingleAt&&(this.jingleAt=this.time+.18+Math.random()*.12,this.bell(.05+Math.min(e.ridingSpeed/10,1)*.05)),this.night=e.night,this.time>this.duckUntil&&this.music.gain.setTargetAtTime(.17-.08*e.night,i,1),i>this.songEnd+Do-.3&&this.startSong(Math.max(i+.1,this.songEnd+Do));const a=60/(((l=this.song)==null?void 0:l.bpm)??100);for(;this.nextEvent<this.events.length;){const c=this.events[this.nextEvent],h=this.songStart+c.beat*a;if(h>i+.3)break;h>i-.1&&this.playEvent(c,h,a),this.nextEvent++}}playSong(t){if(!this.ctx)return;const e=Ii.findIndex(n=>n.title===t);e>=0&&this.startSong(this.ctx.currentTime+.1,e)}startSong(t,e){var c,h;const n=Ii.findIndex(u=>u.lullaby);let i;if(e!==void 0)i=e;else if(this.night>.6&&!((c=this.song)!=null&&c.lullaby)&&n>=0)i=n;else{i=this.songIndex;do i=(i+1)%Ii.length;while(Ii[i].lullaby)}const s=Ii[i];this.songIndex=i,this.song=s;const o=[];let a=s.pickup??0;for(const[u,d]of s.melody)u!==null&&o.push({beat:a,kind:"melody",notes:[u],len:d}),a+=d;const l=s.beatsPerBar;s.chords.forEach((u,d)=>{const f=fy(u),_=d*l;if(!(d===0&&s.pickup)){o.push({beat:_,kind:"bass",notes:[f[0]-12],len:l}),l===4&&o.push({beat:_+2,kind:"bass",notes:[f[2]-12],len:2});for(const g of l===4?[1,3]:[1,2])o.push({beat:_+g,kind:"pad",notes:f,len:1});if(s.bells)for(let g=0;g<l;g++)o.push({beat:_+g+.5,kind:"shaker",notes:[],len:.25})}}),o.sort((u,d)=>u.beat-d.beat),this.events=o,this.nextEvent=0,this.songStart=t,this.songEnd=t+Math.max(a,s.chords.length*l)*(60/s.bpm),(h=this.onSong)==null||h.call(this,s.title)}playEvent(t,e,n){var s;const i=(s=this.song)!=null&&s.lullaby?.75:1;switch(t.kind){case"melody":{const o=Ve(t.notes[0]);this.pluck(o,e,Math.max(.5,t.len*n*1.4),.22*i,"sine",this.music),this.pluck(o*2,e,.35,.05*i,"sine",this.music);break}case"bass":this.pluck(Ve(t.notes[0]),e,Math.min(2,t.len*n),.3*i,"sine",this.music);break;case"pad":for(const o of t.notes)this.pluck(Ve(o+12),e,.5,.045*i,"triangle",this.music);break;case"shaker":this.burst(e,.05,.05,"highpass",6500,.7,this.music);break}}loopNoise(){const t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t.start(),t}pluck(t,e,n,i,s,o){const a=this.ctx,l=a.createOscillator();l.type=s,l.frequency.value=t;const c=a.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(i,e+.008),c.gain.exponentialRampToValueAtTime(1e-4,e+n),l.connect(c).connect(o),l.start(e),l.stop(e+n+.05)}burst(t,e,n,i,s,o=1,a){const l=this.ctx,c=l.createBufferSource();c.buffer=this.noise;const h=l.createBiquadFilter();h.type=i,h.frequency.value=s,h.Q.value=o;const u=l.createGain();u.gain.setValueAtTime(n,t),u.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(h).connect(u).connect(a??this.sfx),c.start(t,Math.random()*1.5),c.stop(t+e+.02)}crackle(t){this.burst(this.ctx.currentTime,.03+Math.random()*.04,.25*t,"highpass",1500+Math.random()*3e3)}bell(t){const e=this.ctx.currentTime,n=2200+Math.random()*600;for(const i of[1,1.47,2.09])this.pluck(n*i,e,.25,t/i,"sine",this.sfx)}step(){this.ctx&&this.burst(this.ctx.currentTime,.09,.09,"bandpass",1400+Math.random()*1200,.9)}folkStep(t){!this.ctx||t<=.02||this.burst(this.ctx.currentTime,.06,.05*t,"bandpass",2200+Math.random()*1400,1.2)}elfVoice(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=t?[[84,0,.09],[88,.1,.16]]:[[74,0,.12],[67,.12,.22]];for(const[s,o,a]of i){const l=e.createOscillator();l.type="triangle",l.frequency.setValueAtTime(Ve(s),n+o),l.frequency.linearRampToValueAtTime(Ve(s+(t?2:-2)),n+o+a);const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=t?1800:1100,c.Q.value=2;const h=e.createGain();h.gain.setValueAtTime(1e-4,n+o),h.gain.exponentialRampToValueAtTime(.22,n+o+.02),h.gain.exponentialRampToValueAtTime(1e-4,n+o+a),l.connect(c).connect(h).connect(this.sfx),l.start(n+o),l.stop(n+o+a+.02)}}bells(){for(let t=0;t<9;t++)setTimeout(()=>this.bell(.12),t*70+Math.random()*30)}coin(){if(!this.ctx)return;const t=this.ctx.currentTime;this.pluck(Ve(88),t,.15,.12,"square",this.sfx),this.pluck(Ve(93),t+.08,.4,.12,"square",this.sfx)}pickup(){if(!this.ctx)return;const t=this.ctx.currentTime;this.pluck(Ve(72),t,.15,.15,"triangle",this.sfx),this.pluck(Ve(79),t+.06,.25,.15,"triangle",this.sfx)}buy(){if(!this.ctx)return;const t=this.ctx.currentTime;[72,76,79,84].forEach((e,n)=>this.pluck(Ve(e),t+n*.09,.6,.15,"triangle",this.sfx));for(let e=0;e<6;e++)setTimeout(()=>this.bell(.06),e*70)}bad(){if(!this.ctx)return;const t=this.ctx.currentTime;[64,60,55].forEach((e,n)=>this.pluck(Ve(e),t+n*.18,.5,.15,"triangle",this.sfx))}whoosh(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(200,e),i.frequency.exponentialRampToValueAtTime(1800,e+.5);const s=t.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.15),s.gain.exponentialRampToValueAtTime(1e-4,e+.7),n.connect(i).connect(s).connect(this.sfx),n.start(e),n.stop(e+.75)}clank(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const e of[310,787,1430])this.pluck(e,t,.35,.07,"square",this.sfx);this.burst(t+.1,.25,.12,"bandpass",900)}async loadClips(t){const e={hohoho:["hohoho-01","hohoho-02","hohoho-03"],merry:["merry-christmas-01","merry-christmas-02"]};for(const[n,i]of Object.entries(e))for(const s of i)try{const o=await fetch(`/goodvibes/ho-ho-hobo/sfx/${s}.mp3`);this.clips[n].push(await t.decodeAudioData(await o.arrayBuffer()))}catch{}}voice(t,e=1){if(!this.ctx)return;const n=this.clips[t];if(!n.length){t==="hohoho"&&this.hoho();return}const i=n.length>1?n.filter(c=>c!==this.lastClip):n,s=i[Math.floor(Math.random()*i.length)];this.lastClip=s;const o=this.ctx,a=o.createBufferSource();a.buffer=s;const l=o.createGain();l.gain.value=e,a.connect(l).connect(this.sfx),a.start(),this.music.gain.cancelScheduledValues(o.currentTime),this.music.gain.setTargetAtTime(.06,o.currentTime,.1),this.duckUntil=Math.max(this.duckUntil,this.time+s.duration+.3)}hoho(){if(!this.ctx)return;const t=this.ctx;for(let e=0;e<3;e++){const n=t.currentTime+e*.26,i=t.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(150-e*8,n),i.frequency.exponentialRampToValueAtTime(105-e*6,n+.22);const s=t.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(.5,n+.03),s.gain.exponentialRampToValueAtTime(1e-4,n+.24);for(const[o,a]of[[450,1],[800,.5]]){const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=o,l.Q.value=6;const c=t.createGain();c.gain.value=a,i.connect(l).connect(c).connect(s)}s.connect(this.sfx),i.start(n),i.stop(n+.26)}}lullaby(){if(!this.ctx)return;const t=this.ctx.currentTime;[77,72,69,65].forEach((e,n)=>this.pluck(Ve(e),t+n*.3,1.5,.12,"sine",this.sfx))}singPhrase(){const t=Ii.filter(l=>!l.lullaby),e=t[Math.floor(Math.random()*t.length)];if(!this.ctx)return{title:e.title,seconds:3};const n=this.ctx,i=60/(e.bpm*.9);let s=n.currentTime+.15,o=0;for(const[l,c]of e.melody){if(o>=8)break;if(o+=c,l===null){s+=c*i;continue}const h=c*i,u=n.createOscillator();u.type="sawtooth",u.frequency.value=Ve(l-12);const d=n.createOscillator();d.frequency.value=5.5;const f=n.createGain();f.gain.value=4,d.connect(f).connect(u.frequency);const _=n.createGain();_.gain.setValueAtTime(1e-4,s),_.gain.exponentialRampToValueAtTime(.35,s+.04),_.gain.setValueAtTime(.35,s+Math.max(.05,h-.08)),_.gain.exponentialRampToValueAtTime(1e-4,s+h);for(const[g,m]of[[700,1],[1150,.6],[2600,.15]]){const p=n.createBiquadFilter();p.type="bandpass",p.frequency.value=g,p.Q.value=5;const T=n.createGain();T.gain.value=m,u.connect(p).connect(T).connect(_)}_.connect(this.sfx),u.start(s),d.start(s),u.stop(s+h+.02),d.stop(s+h+.02),s+=h}const a=s-n.currentTime;return this.music.gain.cancelScheduledValues(n.currentTime),this.music.gain.setTargetAtTime(.03,n.currentTime,.1),this.duckUntil=this.time+a+.3,{title:e.title,seconds:a}}slam(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.frequency.setValueAtTime(140,e),n.frequency.exponentialRampToValueAtTime(45,e+.25);const i=t.createGain();i.gain.setValueAtTime(.6,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.3),n.connect(i).connect(this.sfx),n.start(e),n.stop(e+.32),this.burst(e,.12,.3,"lowpass",600)}snore(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(220,e),i.frequency.linearRampToValueAtTime(420,e+.6),i.Q.value=4;const s=t.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.35,e+.5),s.gain.exponentialRampToValueAtTime(1e-4,e+1.1),n.connect(i).connect(s).connect(this.sfx),n.start(e,Math.random()),n.stop(e+1.2)}click(){this.ctx&&this.pluck(1200,this.ctx.currentTime,.05,.06,"triangle",this.sfx)}}function Uo(r){const t=25-r;return t>1?`${t} days until Christmas`:t===1?"Christmas Eve!":t===0?"Merry Christmas!":"After Christmas"}function my(r,t){return r>=24||t>=4&&t<10}const ye=r=>document.getElementById(r),wr=r=>r.replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`);class gy{constructor(){C(this,"root",ye("hud"));C(this,"prompt",ye("prompt"));C(this,"missions",ye("missions"));C(this,"lastMissions","");C(this,"toasts",ye("toasts"));C(this,"lastPrompt","")}show(){this.root.classList.remove("hidden")}setStat(t,e,n=25){const i=ye(`stat-${t}`);i.querySelector(".fill").style.width=`${Math.max(0,Math.min(100,e))}%`,i.classList.toggle("low",e<n)}setInfo(t,e,n,i,s){const o=Math.floor(t),a=Math.floor((t-o)*60/10)*10,l=t<6.5||t>=18;ye("date").textContent=`${l?"🌙":"☀️"} ${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}`,e&&(ye("countdown").textContent=`🎄 ${e}`),ye("calendar").classList.toggle("morning",!!e),ye("coins").textContent=`🪙 ${n}`,ye("sticks").textContent=`🪵 ${i}/${s}`}setFireLabel(t,e){const n=ye("fire-label");if(n.classList.toggle("hidden",!t),!t)return;if(n.style.left=`${t.x}px`,n.style.top=`${t.y}px`,!this.prompt.classList.contains("hidden")){const s=n.getBoundingClientRect(),o=this.prompt.getBoundingClientRect();s.left<o.right&&s.right>o.left&&s.top<o.bottom&&s.bottom>o.top&&n.classList.add("hidden")}n.classList.toggle("low",e<35);const i=e>0?`🔥 ${Math.ceil(e)}%`:"🔥 Out";n.dataset.text!==i&&(n.dataset.text=i,n.innerHTML=`<span>${i}</span><div class="fbar"><div style="width:${Math.max(0,Math.min(100,e))}%"></div></div>`)}setDeliveryMarker(t){const e=ye("deliver-mark");if(e.classList.toggle("hidden",!t),!t)return;e.style.left=`${t.x}px`,e.style.top=`${t.y}px`,e.classList.toggle("edge",t.angle!==null);const n=e.querySelector(".dm-arrow");t.angle!==null&&(n.style.transform=`rotate(${t.angle}rad) translateY(-44px)`);const i=e.querySelector(".dm-text");i.textContent!==t.text&&(i.textContent=t.text)}bump(t){const e=ye(t);e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}setPrompt(t){t!==this.lastPrompt&&(this.lastPrompt=t??"",this.prompt.classList.toggle("hidden",!t),t&&(this.prompt.innerHTML=document.body.classList.contains("touch")?`<kbd>👆</kbd>${wr(t)}`:`<kbd>E</kbd>${wr(t)}`))}setMissions(t){const e=t.slice(0,2).map((n,i)=>{i>0&&(n={...n,detail:""});const s=n.progress===void 0?"":`<div class="mbar"><div style="width:${Math.round(n.progress*100)}%"></div></div>`;return`<div class="mission ${n.kind}"><span class="micon">${n.icon}</span><div class="mtext"><div class="mtitle">${wr(n.title)}</div>${n.detail?`<div class="mdetail">${wr(n.detail)}</div>`:""}${s}</div></div>`}).join("");e!==this.lastMissions&&(this.lastMissions=e,this.missions.innerHTML=e)}toast(t,e="info"){var i;const n=document.createElement("div");for(n.className=`toast ${e==="info"?"":e}`,n.textContent=t,this.toasts.appendChild(n),setTimeout(()=>n.remove(),3600);this.toasts.children.length>4;)(i=this.toasts.firstChild)==null||i.remove()}async fade(t,e,n=1600){const i=ye("fade");ye("fade-text").innerHTML=t,i.classList.add("on"),await No(1100),e(),await No(n),i.classList.remove("on"),await No(600)}}function No(r){return new Promise(t=>setTimeout(t,r))}class _y{constructor(){C(this,"el",ye("shop"));C(this,"onBuy",null);C(this,"entries",[]);ye("shop-close").addEventListener("click",()=>this.close())}get isOpen(){return!this.el.classList.contains("hidden")}open(t,e,n,i,s){this.onBuy=s,ye("shop-title").textContent=t,ye("shop-sub").textContent=e,this.render(n,i),this.el.classList.remove("hidden")}render(t,e){this.entries=t;const n=ye("shop-items");n.innerHTML="",t.forEach((i,s)=>{const o=document.createElement("div");o.className=`item ${i.blocked==="Owned"?"owned":""}`,o.innerHTML=`<span class="key">${s+1}</span><div class="info"><div class="name"></div><div class="desc"></div></div>`,o.querySelector(".name").textContent=i.name,o.querySelector(".desc").textContent=i.desc;const a=document.createElement("button");a.className="btn",a.textContent=i.blocked??`🪙 ${i.price}`,a.disabled=!!i.blocked||e<i.price,a.addEventListener("click",()=>{var l;return(l=this.onBuy)==null?void 0:l.call(this,s)}),o.appendChild(a),n.appendChild(o)})}press(t){var e;this.isOpen&&t<this.entries.length&&((e=this.onBuy)==null||e.call(this,t))}close(){this.el.classList.add("hidden"),this.onBuy=null}}const Vc={boots:!0,pants:!0,coat:!0,hat:!0};function Na(r,t){const e=(s,o)=>{for(const a of s){const l=r.getObjectByName(a);l&&(l.visible=o)}};e(["BootL","BootR"],t.boots),e(["PantsL","PantsR"],t.pants),e(["Coat","SleeveL","SleeveR"],t.coat),e(["PaperL","PaperR"],!t.boots&&!!t.paper),e(["SackL","SackR"],!t.pants&&!!t.sack),e(["Poncho"],!t.coat&&!!t.poncho),e(["Cosy"],!t.hat&&!!t.cosy),e(["Underpants"],!t.coat&&!t.poncho);const n=r.getObjectByName("Head");if(!n)return;let i=n.getObjectByName("SantaHat");t.hat&&!i&&(i=ne("santa_hat"),i.name="SantaHat",i.position.y=-1.15,n.add(i)),i&&(i.visible=t.hat)}const yy=[[0,.9,2.6,"Your bet, Santa."],["santa",2.8,4.6,"All in! My sleigh!"],[1,4.8,6.3,"…and the reindeer?"],["santa",6.4,8,"And the reindeer!"],[2,8.1,9.6,"Your clothes too?"],["santa",9.7,11.5,"Ho ho ho! EVERYTHING! I can't lose!"],[1,11.7,13.1,"Royal flush."],["santa",13.3,15,"…Ho. Ho. No."]],ko=15.8,hn=(r,t,e)=>pe.smoothstep(r,t,e);function vy(r,t){const e=Math.min(Math.max((r-t)/.4,0),1),n=2.2;return e===0?0:1+(n+1)*(e-1)**3+n*(e-1)**2}class xy{constructor(t){C(this,"scene",new Kh);C(this,"camera",new Pe(45,innerWidth/innerHeight,.1,50));C(this,"done",!1);C(this,"t",0);C(this,"santa");C(this,"elves",[]);C(this,"pot",[]);C(this,"bubble",document.getElementById("bubble"));C(this,"caption",document.getElementById("caption"));C(this,"canvas",document.getElementById("game"));C(this,"lastLine","");C(this,"hatGone",!1);C(this,"sadPlayed",!1);C(this,"cheered",!1);this.audio=t;const e=this.scene;e.background=new vt("#1e130d"),e.add(new cu("#ffe1b0","#3a2416",.7));const n=new Xr("#ffcf8a",30,9,1.4);n.position.set(0,2.2,0),e.add(n);const i=new xe(new Qa(.45,.35,10,1,!0),new qi({color:"#2e5a3a",side:Ze,flatShading:!0}));i.position.set(0,2.45,0);const s=new xe(new el(.1,0),new dn({color:"#fff2c4"}));s.position.set(0,2.3,0);const o=new xe(new rs(.01,.01,2),new dn({color:"#111"}));o.position.set(0,3.6,0),e.add(i,s,o);const a=new xe(new Ja(7,24),new qi({color:"#5a3a26",flatShading:!0}));a.rotation.x=-Math.PI/2,e.add(a),e.add(ne("poker_table")),this.santa=ne("santa"),Na(this.santa,Vc);const l=(f,_)=>new w(Math.cos(f*Math.PI/180)*_,0,Math.sin(f*Math.PI/180)*_),c=l(165,1.25);this.santa.position.copy(c),this.santa.rotation.y=Math.atan2(-c.x,-c.z),e.add(this.santa);const h=[l(-125,1.2),l(-65,1.2),l(-5,1.2)];for(const f of h){const _=new xe(new rs(.22,.25,.4,8),new qi({color:"#7a4a2e",flatShading:!0}));_.position.set(f.x,.2,f.z),e.add(_);const g=ne("elf");g.position.set(f.x,.4,f.z),g.rotation.y=Math.atan2(-f.x,-f.z),e.add(g),this.elves.push({root:g,head:g.getObjectByName("Head"),armR:g.getObjectByName("ArmR"),armL:g.getObjectByName("ArmL")})}const u=(f,_,g,m,p,T,S=0)=>{const v=ne(f);v.position.set(m,.77+S,p),v.rotation.y=T,v.scale.setScalar(0),e.add(v),this.pot.push({obj:v,scale:g,at:_,clinked:!1})};u("sleigh",3.3,.24,-.15,.05,.6),u("reindeer",6.9,.2,.25,-.05,-.9),u("clothes_pile",10.1,.5,.05,.35,.2),u("santa_hat",10.4,.75,.3,.3,.4,-1.55*.75),this.canvas.style.filter="sepia(0.8) contrast(1.05) brightness(1.08)",document.getElementById("vignette").classList.remove("hidden"),this.caption.textContent="Last night, at the North Pole Poker Club…",this.caption.classList.remove("hidden"),document.getElementById("skip").classList.remove("hidden");const d=document.getElementById("fade");document.getElementById("fade-text").textContent="",d.style.transition="none",d.classList.add("on"),d.offsetWidth,d.style.transition="",setTimeout(()=>d.classList.remove("on"),60),this.update(0)}finish(){this.done||(this.done=!0,this.canvas.style.filter="",document.getElementById("vignette").classList.add("hidden"),this.caption.classList.add("hidden"),this.bubble.classList.add("hidden"))}update(t){if(this.done)return;this.t+=t;const e=this.t;this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix();const n=hn(e,0,ko);this.camera.position.set(.15,2.5-.3*n,4.2-.9*n),this.camera.lookAt(0,.9,-.3),e>3.2&&this.caption.classList.add("hidden");const i=yy.find(([,g,m])=>e>=g&&e<m),s=i==null?void 0:i[0],o=this.santa,a=o.getObjectByName("Head"),l=o.getObjectByName("ArmL"),c=o.getObjectByName("ArmR"),h=Math.max(hn(e,3,3.3)*(1-hn(e,3.8,4.2)),hn(e,6.6,6.9)*(1-hn(e,7.4,7.8))),u=hn(e,9.8,10.1)*(1-hn(e,11.3,11.7)),d=hn(e,12,13.6);c.rotation.x=-1.3*h-2.8*u,l.rotation.x=-2.8*u,a.rotation.x=.45*d-.2*u+(s==="santa"?Math.sin(e*9)*.05:0),o.position.y=Math.abs(Math.sin(e*8))*.05*u,o.rotation.x=.12*d,!this.hatGone&&e>=10.4&&(this.hatGone=!0,Na(o,{...Vc,hat:!1}));const f=hn(e,11.4,11.8);this.elves.forEach((g,m)=>{g.root.position.y=.4+Math.abs(Math.sin(e*2+m))*.02,g.head.rotation.z=Math.sin(e*1.5+m*2)*.08,g.head.rotation.x=s===m?Math.sin(e*10)*.08:0,g.armR.rotation.x=-1.1-1*f,g.armL.rotation.x=-.4+Math.sin(e*2+m)*.05,g.root.position.y+=Math.abs(Math.sin(e*9+m))*.06*hn(e,13.2,13.5)});for(const g of this.pot)g.obj.scale.setScalar(g.scale*vy(e,g.at)),!g.clinked&&e>=g.at&&(g.clinked=!0,this.audio.coin());!this.cheered&&e>=11.7&&(this.cheered=!0,this.audio.buy()),!this.sadPlayed&&e>=13.3&&(this.sadPlayed=!0,this.audio.bad());const _=(i==null?void 0:i[3])??"";if(_!==this.lastLine&&(this.lastLine=_,this.bubble.textContent=_,this.bubble.classList.toggle("hidden",!_)),i){const g=i[0]==="santa"?a:this.elves[i[0]].head;g.updateWorldMatrix(!0,!1);const m=g.localToWorld(new w(0,i[0]==="santa"?.75:.85,0)).project(this.camera);this.bubble.style.left=`${(m.x*.5+.5)*innerWidth}px`,this.bubble.style.top=`${(-m.y*.5+.5)*innerHeight}px`}e>=ko-.8&&document.getElementById("fade").classList.add("on"),e>=ko&&this.finish()}}const se=40,by=new w(0,1,0),Wc=new Et,Xc=new w;function jc(r,t){const e=pe.degToRad(r),n=pe.degToRad(t);return new w(Math.cos(e)*Math.cos(n),Math.sin(e),Math.cos(e)*Math.sin(n))}function Rn(r,t){return r.addScaledVector(t,-r.dot(t)),r.lengthSq()<1e-8&&r.copy(Gs(t)),r.normalize()}function Gs(r){const t=Math.abs(r.y)<.95?by:new w(1,0,0);return new w().crossVectors(t,r).normalize()}function Yi(r,t,e=new Xe){return Xc.crossVectors(r,t).normalize(),Wc.makeBasis(Xc,r,t),e.setFromRotationMatrix(Wc)}function Er(r,t){return r.angleTo(t)*se}class My{constructor(t){C(this,"root");C(this,"ray",new qf);C(this,"hits",[]);C(this,"origin",new w);C(this,"down",new w);this.root=t,t.updateMatrixWorld(!0),this.ray.far=20}radiusAt(t){return this.origin.copy(t).multiplyScalar(se+5),this.down.copy(t).negate(),this.ray.set(this.origin,this.down),this.hits.length=0,this.ray.intersectObject(this.root,!0,this.hits),this.hits.length?this.hits[0].point.length():se}place(t,e,n={}){const i=e.clone().normalize(),s=n.facing?Rn(n.facing.clone().sub(i.clone().multiplyScalar(se)),i):Gs(i).applyAxisAngle(i,n.yaw??0);t.position.copy(i).multiplyScalar(this.radiusAt(i)-(n.sink??.08)),Yi(i,s,t.quaternion)}}const qc=["#4f8fd6","#6fae5a","#9a6fd0","#e0884a","#3fa3a0","#d0607a"],$c=["#d8434e","#2f7d5b","#f2c14e","#4a5fc0"],Yc=["#f2d36b","#f4f1ea","#e86a8a","#8fd1c4"];class Sy{constructor(t,e,n,i){C(this,"walkers",[]);C(this,"onStep");C(this,"time",0);C(this,"target",new w);C(this,"axis",new w);this.planet=t;let s=0;for(const{points:o,count:a}of n)for(let l=0;l<a;l++,s++){const c=l%2?[...o].reverse():o,h=Math.floor(l/a*c.length),u=ne("townsfolk");In(u,"FolkCoat",qc[s%qc.length]),In(u,"FolkHat",$c[s*3%$c.length]),In(u,"FolkScarf",Yc[s*5%Yc.length]),u.scale.setScalar(.95+i()*.2),e.add(u);const d=f=>u.getObjectByName(f);this.walkers.push({obj:u,dir:c[h].clone(),route:c,next:(h+1)%c.length,speed:1.2+i()*.5,pauseUntil:0,lookAt:null,giving:!1,askedAt:-999,remarkAt:0,nightOwl:s===0,phase:i()*6,legL:d("LegL"),legR:d("LegR"),armL:d("ArmL"),armR:d("ArmR"),head:d("Head")})}}get now(){return this.time}near(t,e){return this.walkers.filter(n=>n.obj.visible&&n.obj.position.distanceTo(t)<e)}pause(t,e,n,i){t.pauseUntil=this.time+e,t.lookAt=n.clone(),t.giving=i}update(t,e){var i;this.time+=t;const n=e>.55;for(const s of this.walkers){if(s.obj.visible=!n||s.nightOwl,!s.obj.visible)continue;const o=this.time<s.pauseUntil;if(!o){s.lookAt=null,s.giving=!1;const l=s.route[s.next],c=s.dir.angleTo(l),h=s.speed*t/se;c<=h?(s.dir.copy(l),s.next=(s.next+1)%s.route.length):(this.axis.crossVectors(s.dir,l).normalize(),s.dir.applyAxisAngle(this.axis,h).normalize());const u=Math.sin(s.phase);s.phase+=t*s.speed*5,Math.sign(u)!==Math.sign(Math.sin(s.phase))&&((i=this.onStep)==null||i.call(this,s.obj.position))}this.target.copy(s.lookAt??s.route[s.next].clone().multiplyScalar(se)),this.planet.place(s.obj,s.dir,{facing:this.target,sink:.02});const a=o?0:Math.sin(s.phase)*.6;s.legL.rotation.x=a,s.legR.rotation.x=-a,s.armL.rotation.x=-a*.7,s.armR.rotation.x=s.giving?-1.4:a*.7,s.obj.position.addScaledVector(s.dir,o?0:Math.abs(Math.cos(s.phase))*.05),s.head.rotation.z=Math.sin(this.time*1.7+s.phase)*.08}}}const Kc=["the Frostbottoms","the Puddingtons","Granny Mittens","the Snowcones","the Gingersnaps","Old Man Icicle","the Tinselworths","the Cocoa twins","the Muffletons","little Pip","the Marzipans","Auntie Sleet","the Nutcrackers","the Hollyhocks","Professor Flurry","the Crumpets","the Yuletons","Baby Noelle","the Peppermints","Mr. Mistletoe"],Zc=["#e8a87c","#9fc6e8","#f2d37c","#c3a6e0","#a8d8a0","#f0a3b5","#e8c9a8","#8fd1c4","#f4b183","#b8c4f0"],Jc=["#b5485d","#3f6fb5","#5b8f4a","#8e4f9e","#c46a3a"];function Ty(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class wy{constructor(t,e){C(this,"colliders",[]);C(this,"houses",[]);C(this,"bins",[]);C(this,"sticks",[]);C(this,"cans",[]);C(this,"benches",[]);C(this,"bed");C(this,"fire");C(this,"depot");C(this,"shop");C(this,"food");C(this,"recycler");C(this,"cabin");C(this,"sleepingBag");C(this,"sleigh");C(this,"reindeer");C(this,"folk");C(this,"villages",[]);C(this,"jobs",{posts:[],pond:null});C(this,"spawnDir");C(this,"reserved",[]);C(this,"rand",Ty(1225));this.planet=t,this.scene=e,e.add(t.root);const n=jc(60,0),i=Pt(n,.6,-3),s=Pt(n,-1.6,-2.6);this.reserve(s,1.5);const o=Di(i);this.bed=this.building("box_bed",n,1,{facing:o,interactAt:1.6}),this.sleepingBag=ne("sleeping_bag"),this.sleepingBag.position.set(0,.06,.05),this.sleepingBag.scale.setScalar(.62),this.sleepingBag.visible=!1,this.bed.obj.add(this.sleepingBag);const a=Pt(n,-3.4,.8);this.sleigh=this.add("sleigh",a,{facing:Di(Pt(n,-3.6,4))}),this.reindeer=ne("reindeer"),this.reindeer.scale.setScalar(.9),this.reindeer.position.set(0,0,2),this.sleigh.add(this.reindeer),this.sleigh.visible=this.reindeer.visible=!1,this.reserve(a,2.2);const l=this.add("campfire",i,{yaw:.3});this.colliders.push({pos:l.position.clone(),radius:.6}),this.reserve(i,2);const c=new Xr("#ff9a3c",12,12,1.6);c.position.set(0,1,0),l.add(c);const h=l.getObjectByName("Reflector"),u=l.worldToLocal(this.bed.obj.position.clone());h.rotation.y=Math.atan2(u.x,u.z),h.visible=!1,this.fire={pos:l.position.clone(),flame:l.getObjectByName("Flame"),light:c,reflector:h},this.cabin=this.building("cabin",Pt(n,5,2),2,{facing:o,interactAt:2.2}),this.cabin.obj.visible=!1,this.colliders.pop();const d=[4,-35],f=Pt(n,...d);this.reserve(n,6);for(let E=.2;E<.85;E+=.08)this.reserve(Pt(n,d[0]*E,d[1]*E),2.2);const _=(E,R)=>{const[P,b]=d,y=pe.clamp((E*P+R*b)/(P*P+b*b),0,1);return Math.hypot(E-P*y,R-b*y)},g=E=>()=>{for(let R=0;R<300;R++){const P=this.rand()*Math.PI*2,b=7.5+Math.sqrt(this.rand())*14,y=Math.cos(P)*b,I=Math.sin(P)*b;if(_(y,I)<2.6)continue;const B=Pt(n,y,I);if(this.isFree(B,E))return B}return this.freeDir(E)},m=Di(f);this.depot=this.building("depot",Pt(f,-7,0),2,{facing:m,interactAt:2.2}),this.shop=this.building("pawn_shop",Pt(f,7,1),2,{facing:m,interactAt:2.2}),this.food=this.building("food_stand",Pt(f,2,6),1.3,{facing:m,interactAt:1.4}),this.recycler=this.building("recycler",Pt(f,0,-5),.8,{facing:m,interactAt:1.2}),this.bench(Pt(f,-2.5,3.5),m),this.bench(Pt(f,4,-4),m);for(const[E,R]of[[-4,-3],[4,3.5],[-3.5,4],[.5,9]])this.prop("lamp_post",Pt(f,E,R),.15);for(const[E,R]of[[3.8,6.8],[-4.5,1.8],[2.2,-4.6]])this.bin(Pt(f,E,R));const p=[];p.push({points:[[-3,-1],[-1,2],[2,3],[4.5,0],[2,-2.5],[-1,-3]].map(([E,R])=>Pt(f,E,R)),count:5}),this.reserve(f,6),this.house(Pt(f,-11,-7),m),this.house(Pt(f,11,-8),m);const T=[[8,72,5,"Tinsel Hollow","posters"],[-32,-118,4,"Frostmere","fishing"],[-12,168,5,"Ribbon Row","wrapping"],[-68,25,4,"Puddle-on-Slush","litter"]];for(const[E,R,P,b,y]of T){const I=jc(E,R),B=Di(I),z=this.rand()*Math.PI*2;for(let F=0;F<P;F++){const et=z+F/P*Math.PI*2;this.house(Pt(I,Math.cos(et)*8,Math.sin(et)*8),B)}const X=z+.5/P*Math.PI*2,$=Pt(I,Math.cos(X)*13.5,Math.sin(X)*13.5);let W;if(y==="wrapping"){const F=this.add("wrap_shed",$,{facing:B,sink:.05});for(const et of[-1.1,0,1.1])this.colliders.push({pos:F.localToWorld(new w(et,0,-.45)),radius:.75});this.reserve($,3.2),W={obj:F,pos:F.localToWorld(new w(0,0,1.3))}}else if(y==="fishing"){const F=this.add("ice_pond",$,{facing:B,sink:.04});this.reserve($,3.6),this.jobs.pond={obj:F,seat:F.localToWorld(new w(0,0,-1.55)),hole:F.localToWorld(new w(0,0,.2))},W={obj:F,pos:this.jobs.pond.seat.clone()}}else{const F=Pt(I,-2.8,2.4),et=this.add("job_sign",F,{facing:B,sink:.05});In(et,"SignBoard",y==="posters"?"#f7d9a8":"#cfe8c4"),this.colliders.push({pos:et.position.clone(),radius:.35}),this.reserve(F,1),W={obj:et,pos:et.localToWorld(new w(0,0,1))}}if(y==="posters")for(let F=0;F<P;F++){const et=X+F/P*Math.PI*2,ht=Pt(I,Math.cos(et)*5.6,Math.sin(et)*5.6),gt=this.add("lamp_post",ht,{facing:B,sink:.05});this.colliders.push({pos:gt.position.clone(),radius:.18}),this.reserve(ht,.6),this.jobs.posts.push({obj:gt,pos:gt.localToWorld(new w(0,0,.8)),mount:gt.localToWorld(new w(0,1.45,.075)),facing:gt.localToWorld(new w(0,1.45,2))})}this.villages.push({name:b,center:I,job:y,sign:W}),this.bench(Pt(I,1.5,1.5),Di(Pt(I,6,6))),this.prop("lamp_post",Pt(I,-1.2,.8),.15),this.bin(Pt(I,.2,-2.2));const Z=[];for(let F=0;F<8;F++)Z.push(Pt(I,Math.cos(F/8*Math.PI*2)*4,Math.sin(F/8*Math.PI*2)*4));p.push({points:Z,count:2}),this.reserve(I,5.5)}for(let E=0;E<7;E++){const R=E===0?Pt(n,-6,-4):this.freeDir(1.5),P=this.add("snowman",R,{facing:o});this.colliders.push({pos:P.position.clone(),radius:.45}),this.reserve(R,1)}this.spawnDir=this.clearDir(s,.6);const S=[Pt(n,-3,2),Pt(n,4,-1),Pt(n,1,4)],v=g(.8);for(let E=0;E<8;E++)S.push(v());for(let E=0;E<22;E++)S.push(this.freeDir(.8));for(const E of S)this.sticks.push(this.pickup("sticks",E));const L=[Pt(f,-5,5),Pt(f,6,4),Pt(f,-1,-9),Pt(n,-5,-7),Pt(f,9,-2)];for(let E=0;E<40;E++)L.push(this.freeDir(.6));for(const E of L)this.cans.push(this.pickup("can",E));this.folk=new Sy(t,e,p,this.rand),this.bin(Pt(n,3.4,-13)),this.scatter("tree",120,.55,1.25,()=>.9+this.rand()*.8,g(1.25)),this.scatter("bush",25,0,.9,()=>.7+this.rand()*.5,g(.9)),this.scatter("tree",260,.55,1.6,()=>.8+this.rand()*.7),this.scatter("rock",70,.7,1.2,()=>.6+this.rand()*.9),this.scatter("bush",80,0,1,()=>.7+this.rand()*.5)}parkSleigh(t,e){if(t&&!this.sleigh.visible)for(const n of[-.6,.6])this.colliders.push({pos:this.sleigh.localToWorld(new w(0,0,n)),radius:.75});e&&!this.reindeer.visible&&this.colliders.push({pos:this.sleigh.localToWorld(new w(0,0,2.1)),radius:.55}),this.sleigh.visible=t,this.reindeer.visible=t&&e}showCabin(){this.cabin.obj.visible||(this.cabin.obj.visible=!0,this.colliders.push({pos:this.cabin.obj.position.clone(),radius:2}))}clearDir(t,e){const n=i=>{const s=Di(i);return this.colliders.every(o=>s.distanceTo(o.pos)>o.radius+e+.2)};if(n(t))return t.clone();for(let i=1;i<=12;i++)for(let s=0;s<8;s++){const o=s/8*Math.PI*2,a=Pt(t,Math.cos(o)*i*.5,Math.sin(o)*i*.5);if(n(a))return a}return t.clone()}add(t,e,n){const i=ne(t);return this.planet.place(i,e,n),this.scene.add(i),i.updateMatrixWorld(!0),i}building(t,e,n,i){const s=this.add(t,e,{facing:i.facing,sink:.15});this.colliders.push({pos:s.position.clone(),radius:n}),this.reserve(e,n+2.5);const o=s.localToWorld(new w(0,0,i.interactAt??n+.6));return{obj:s,pos:o}}house(t,e){const n=this.houses.length,i=this.building("house",t,1.8,{facing:e});In(i.obj,"Wall",Zc[n%Zc.length]),In(i.obj,"Roof",Jc[n*3%Jc.length]),this.houses.push({obj:i.obj,pos:i.obj.localToWorld(new w(1,0,2.3)),door:i.obj.localToWorld(new w(0,0,1.9)),family:Kc[n%Kc.length],sungDay:0})}bench(t,e){const n=this.add("bench",t,{facing:e,sink:.05});this.colliders.push({pos:n.localToWorld(new w(0,0,-.1)),radius:.4}),this.reserve(t,1.5),this.benches.push({obj:n,pos:n.localToWorld(new w(0,0,1))})}bin(t){const e=this.add("bin",t,{yaw:this.rand()*6});this.colliders.push({pos:e.position.clone(),radius:.35}),this.reserve(t,.8),this.bins.push({obj:e,pos:e.position.clone(),readyAt:0})}prop(t,e,n){const i=this.add(t,e,{yaw:this.rand()*6,sink:.05});this.colliders.push({pos:i.position.clone(),radius:n}),this.reserve(e,.6)}pickup(t,e){const n=this.add(t,e,{yaw:this.rand()*6,sink:.02});return this.reserve(e,.6),{obj:n,pos:n.position.clone(),respawnAt:0}}reserve(t,e){this.reserved.push({dir:t.clone().normalize(),angle:e/se})}isFree(t,e){const n=e/se;return this.reserved.every(i=>t.angleTo(i.dir)>i.angle+n)}freeDir(t){for(let e=0;e<300;e++){const n=new w(this.rand()*2-1,this.rand()*2-1,this.rand()*2-1);if(!(n.lengthSq()>1||n.lengthSq()<.01)&&(n.normalize(),this.isFree(n,t)))return n}return new w(0,-1,0)}scatter(t,e,n,i,s,o=()=>this.freeDir(i)){const a=[],l=new oe;for(let u=0;u<e;u++){const d=o();this.planet.place(l,d,{yaw:this.rand()*Math.PI*2,sink:.12});const f=s();l.scale.setScalar(f),l.updateMatrix(),a.push(l.matrix.clone()),this.reserve(d,i),n&&this.colliders.push({pos:l.position.clone(),radius:n*f})}const c=ne(t);c.updateMatrixWorld(!0);const h=new Et;c.traverse(u=>{const d=u;if(!d.isMesh)return;const f=new nu(d.geometry,d.material,a.length);a.forEach((_,g)=>f.setMatrixAt(g,h.multiplyMatrices(_,d.matrixWorld))),f.castShadow=!0,f.receiveShadow=!0,f.computeBoundingSphere(),this.scene.add(f)})}}function Di(r){return r.clone().normalize().multiplyScalar(se)}function Pt(r,t,e){const n=r.clone().normalize(),i=Gs(n),s=new w().crossVectors(n,i).normalize();return n.addScaledVector(i,t/se).addScaledVector(s,e/se).normalize()}const Fo=5,Ui={mitten:"🧤",cat:"🐈",snowman:"⛄"},Ey={mitten:"a lost mitten",cat:"a cat up a tree",snowman:"a snowman"};function Ay(r){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.arc(64,58,50,0,Math.PI*2),e.moveTo(50,100),e.lineTo(64,124),e.lineTo(78,100),e.fill(),e.font="64px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(r,64,62);const n=new su(t);n.colorSpace=ve;const i=new of(new Jh({map:n,depthWrite:!1}));return i.scale.setScalar(1.3),i}const Ry={mitten:r=>`${r}: "I lost my mitten somewhere around the house! Could you look?"`,cat:r=>`${r}: "Our cat is stuck up the big tree out back! Please help!"`,snowman:r=>`${r}: "The kids are building a snowman out back. Will you help, Mr. Claus?"`};class Cy{constructor(t,e,n,i,s){C(this,"list",[]);C(this,"day",-1);C(this,"time",0);this.world=t,this.planet=e,this.scene=n,this.host=i,this.kids=s}refresh(t,e){if(t===this.day)return;this.day=t;for(const o of this.list)this.clear(o);if(this.list=[],e||t<2)return;const n=t>=8?2:1,i=["mitten","cat","snowman"],s=[...this.world.houses].sort(()=>Math.random()-.5);for(let o=0;o<n;o++){const a=i[Math.floor(Math.random()*i.length)],l=s[o],c={kind:a,house:l,stage:"ask",spot:new w,objects:[],kids:[],reward:a==="cat"?10:a==="mitten"?8:9};c.bubble=Ay(Ui[a]),this.scene.add(c.bubble),this.list.push(c)}}asking(t){return this.list.some(e=>e.house===t&&e.stage==="ask")}actions(){const t=[];for(const e of this.list){const n=e.house;e.stage==="ask"?t.push({pos:n.door,radius:1.8,label:`${Ui[e.kind]} Knock: ${n.family} need a hand`,run:()=>this.accept(e)}):e.stage==="do"?(e.kind==="mitten"&&t.push({pos:e.spot,radius:1.4,label:"Pick up the lost mitten",run:()=>this.advance(e)}),e.kind==="cat"&&t.push({pos:e.spot,radius:2.2,label:'Coax the cat down: "Here, kitty kitty…"',run:()=>this.advance(e)}),e.kind==="snowman"&&!e.build&&t.push({pos:e.spot,radius:2.6,label:"Help the kids build a snowman",run:()=>this.advance(e)})):t.push({pos:n.door,radius:1.8,label:e.kind==="mitten"?`Return the mitten to ${n.family}`:`Bring the cat home to ${n.family}`,run:()=>this.finish(e)})}return t}missions(){const t=[];for(const e of this.list.filter(n=>n.stage==="ask"))t.push({icon:Ui[e.kind],title:`${e.house.family} need a hand`,detail:`Knock on their door: ${Ey[e.kind]} (🪙 ${e.reward})`,kind:"job",pos:e.house.door});for(const e of this.list)if(e.stage==="do"){const n={mitten:"Search around their house: it's red!",cat:"The big tree out back",snowman:"The kids are waiting near the house"}[e.kind];t.push({icon:Ui[e.kind],title:`Favour for ${e.house.family}`,detail:n,kind:"job",pos:e.kind==="mitten"?void 0:e.spot})}else e.stage==="back"&&t.push({icon:Ui[e.kind],title:`Back to ${e.house.family}`,detail:e.kind==="mitten"?"Return the mitten":"The cat wants to go home",kind:"job",pos:e.house.door});return t}dots(){return this.list.map(t=>({pos:t.stage==="do"&&t.kind!=="mitten"?t.spot:t.house.door,icon:Ui[t.kind]}))}accept(t){this.dropBubble(t),this.host.say(Ry[t.kind](t.house.family));const e=this.freeSpot(t.house,t.kind==="mitten"?[7,15]:t.kind==="cat"?[6,11]:[5,8],t.kind==="cat"?1.8:1.2);if(t.spot.copy(e).multiplyScalar(se),t.kind==="mitten"){const n=ne("mitten");this.planet.place(n,e,{yaw:Math.random()*6,sink:.02}),n.scale.setScalar(1.3),this.add(t,n),t.spot.copy(n.position)}else if(t.kind==="cat"){const n=ne("tree");this.planet.place(n,e,{yaw:Math.random()*6,sink:.12}),n.scale.setScalar(1.35);const i=ne("cat");i.name="StuckCat",i.position.set(.42,1.42,.25),i.rotation.y=.9,n.add(i),this.add(t,n),t.spot.copy(n.position),this.host.collider(n.position,.75,!0)}else{t.spot.copy(e).multiplyScalar(this.planet.radiusAt(e));for(let n=0;n<3;n++){const i=n/3*Math.PI*2+.5,s=this.kids.spawn(Pt(e,Math.cos(i)*1.5,Math.sin(i)*1.5).multiplyScalar(se),t.spot);t.kids.push(s)}}t.stage="do"}advance(t){if(t.kind==="mitten"){for(const e of t.objects)e.visible=!1;t.stage="back",this.host.say("Found it! A little damp, but it's a mitten.")}else if(t.kind==="cat"){const e=t.objects[0].getObjectByName("StuckCat");e&&(e.visible=!1),t.stage="back",this.host.say("The cat leaps down into your arms. Purrr…")}else{const e=ne("snowman");this.planet.place(e,t.spot.clone().normalize(),{facing:t.house.door}),e.scale.setScalar(.01),this.scene.add(e),t.build={obj:e,t:0},this.host.perform(Fo,"Big ball for the bottom… ho ho!",t.spot);for(const n of t.kids)this.kids.act(n,"cheer",Fo,t.spot)}}update(t,e){this.time+=t;for(const n of this.list)if(n.bubble){const i=n.house.door.clone().normalize();n.bubble.position.copy(n.house.door).addScaledVector(i,3.3+Math.sin(this.time*2.5+n.reward)*.15)}for(const n of this.list){if(n.kind!=="snowman"||n.stage!=="do")continue;if(!n.build){if(e.distanceTo(n.spot)<9)for(const l of n.kids)l.mood==="idle"&&this.kids.act(l,"wave",1.5+Math.random(),e);continue}const i=n.build;i.t+=t/Fo;const s=Math.min(3,i.t*3),o=Math.floor(s),a=1-Math.pow(1-Math.min(1,(s-o)*1.6),3);if(i.obj.scale.setScalar(Math.max(.01,Math.min(1,(o+a)/3))),!(i.t<1)){i.obj.scale.setScalar(1),this.host.collider(i.obj.position,.45,!0),this.list=this.list.filter(l=>l!==n);for(const l of n.kids)this.kids.act(l,"cheer",3,n.spot),setTimeout(()=>this.kids.leave(l,n.house.door),3e3+Math.random()*1500);this.host.pay(n.reward,`"Best snowman EVER!" ${n.house.family} pay 🪙 ${n.reward} and hand you a hot cocoa ☕`,{warmth:25})}}}finish(t){this.list=this.list.filter(n=>n!==t),this.clear(t);const e=t.kind==="mitten"?{hunger:20}:{warmth:15};this.host.pay(t.reward,t.kind==="mitten"?`"My mitten! Thank you!" +🪙 ${t.reward} and a cookie 🍪`:`"Whiskers! You saved her!" +🪙 ${t.reward}`,e)}add(t,e){this.scene.add(e),t.objects.push(e)}dropBubble(t){var e;t.bubble&&(this.scene.remove(t.bubble),(e=t.bubble.material.map)==null||e.dispose(),t.bubble.material.dispose(),t.bubble=void 0)}clear(t){this.dropBubble(t),t.kind==="cat"&&t.objects[0]&&t.stage!=="ask"&&this.host.collider(t.objects[0].position,.75,!1);for(const e of t.objects)this.scene.remove(e);t.objects=[];for(const e of t.kids)this.kids.remove(e);t.kids=[]}freeSpot(t,[e,n],i){const s=t.obj.position.clone().normalize();for(let o=0;o<80;o++){const a=Math.random()*Math.PI*2,l=e+Math.random()*(n-e),c=Pt(s,Math.cos(a)*l,Math.sin(a)*l),h=c.clone().multiplyScalar(se);if(this.world.colliders.every(u=>u.pos.distanceTo(h)>u.radius+i))return c}return Pt(s,0,-n)}}const Qc=["#ff7a59","#ffc23d","#59c3ff","#b07cff","#5fd08a","#ff8fc1"],th=["#d8434e","#3f6fb5","#2f7d5b","#f2c14e","#e86a8a"],eh=["#f4f1ea","#8fd1c4","#f2d36b","#d8434e"];class Ly{constructor(t,e){C(this,"list",[]);C(this,"time",0);C(this,"n",0);C(this,"axis",new w);this.planet=t,this.scene=e}spawn(t,e){const n=ne("townsfolk"),i=this.n++;In(n,"FolkCoat",Qc[i%Qc.length]),In(n,"FolkHat",th[i*3%th.length]),In(n,"FolkScarf",eh[i*5%eh.length]),n.scale.setScalar(.58+Math.random()*.1);const s=n.getObjectByName("Head");s.scale.setScalar(1.25),this.scene.add(n);const o={obj:n,dir:t.clone().normalize(),goal:null,lookAt:(e==null?void 0:e.clone())??null,mood:"idle",moodUntil:0,speed:1.9+Math.random()*.6,phase:Math.random()*6,leaving:!1,limbs:{legL:n.getObjectByName("LegL"),legR:n.getObjectByName("LegR"),armL:n.getObjectByName("ArmL"),armR:n.getObjectByName("ArmR"),head:s}};return this.list.push(o),this.place(o),o}walkTo(t,e,n){t.goal=e.clone().normalize(),t.mood="walk",t.onArrive=n,t.leaving=!1}leave(t,e){this.walkTo(t,e),t.leaving=!0}act(t,e,n,i){t.mood!=="walk"&&(t.mood=e,t.moodUntil=this.time+n,i&&(t.lookAt=i.clone()))}remove(t){this.scene.remove(t.obj);const e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}update(t){this.time+=t;for(const e of[...this.list]){const{legL:n,legR:i,armL:s,armR:o,head:a}=e.limbs;let l=0;if(e.mood==="walk"&&e.goal){const c=e.dir.angleTo(e.goal),h=e.speed*t/se;if(c<=h){if(e.dir.copy(e.goal),e.goal=null,e.mood="idle",e.leaving){this.remove(e);continue}const d=e.onArrive;e.onArrive=void 0,d==null||d()}else this.axis.crossVectors(e.dir,e.goal).normalize(),e.dir.applyAxisAngle(this.axis,h).normalize();e.phase+=t*e.speed*6;const u=Math.sin(e.phase)*.7;n.rotation.x=u,i.rotation.x=-u,s.rotation.set(-u*.8,0,0),o.rotation.set(u*.8,0,0),l=Math.abs(Math.cos(e.phase))*.06}else e.mood!=="idle"&&this.time>e.moodUntil&&(e.mood="idle"),e.phase+=t*9,n.rotation.x=i.rotation.x=0,e.mood==="cheer"?(l=Math.abs(Math.sin(e.phase))*.25,s.rotation.set(-2.6+Math.sin(e.phase)*.3,0,.3),o.rotation.set(-2.6-Math.sin(e.phase)*.3,0,-.3)):e.mood==="wave"?(s.rotation.set(0,0,0),o.rotation.set(-2.7,0,-.3+Math.sin(e.phase*.8)*.45),l=Math.abs(Math.sin(e.phase*.5))*.05):(s.rotation.set(0,0,.1),o.rotation.set(0,0,-.1),l=Math.abs(Math.sin(this.time*2+e.phase))*.02);a.rotation.z=Math.sin(this.time*2.3+e.phase)*.12,this.place(e,l)}}place(t,e=0){let n=t.mood==="walk"&&t.goal?t.goal.clone().multiplyScalar(se):t.lookAt??void 0;n&&n.distanceTo(t.obj.position)<.05&&(n=void 0),this.planet.place(t.obj,t.dir,{facing:n,sink:.02}),t.obj.position.addScaledVector(t.dir,e)}}const Ni=[{id:"red",name:"Red",color:"#d8434e"},{id:"green",name:"Green",color:"#3fa34d"},{id:"blue",name:"Blue",color:"#4f8fd6"}],Ar=[{id:"gold",name:"Gold"},{id:"silver",name:"Silver"}],ki=12,Rs={start:["Faster, Claus! These won't wrap themselves.","Nice hat on me, eh? Won it fair and square.","Twelve boxes. Don't mess it up."],right:["Hmph. Acceptable.","Not bad… for an amateur.","Keep it moving!","Fine. FINE."],wrong:["I said the OTHER colour.","Can you even read a tag?","That's coming out of your pay.","Unbelievable."],fell:["It fell off the end! Pick up the pace!","Gone. Into the snow. Wonderful.","Asleep at the belt, Claus?"],end:["Same time tomorrow. Don't be late.","Shift's over. Go on, shoo.","You call that wrapping? …See you tomorrow."]},Fi=r=>r[Math.floor(Math.random()*r.length)];class Py{constructor(){C(this,"isOpen",!1);C(this,"root");C(this,"belt");C(this,"box");C(this,"tag");C(this,"say");C(this,"score");C(this,"papers",[]);C(this,"bows",[]);C(this,"onDone",()=>{});C(this,"n",0);C(this,"right",0);C(this,"want",{paper:"red",bow:"gold"});C(this,"paper",null);C(this,"bow",null);C(this,"t",0);C(this,"crossing",6);C(this,"pause",0);C(this,"over",!1);C(this,"last",0);C(this,"raf",0);this.root=document.createElement("div"),this.root.id="wrap",this.root.className="modal hidden",this.root.innerHTML=`
      <div class="panel wrap-panel">
        <h2>🎁 Ribbon Row Wrapping Shed</h2>
        <div class="wrap-foreman"><span class="wrap-elf">🧝</span><div class="wrap-say"></div></div>
        <div class="wrap-belt"><div class="wrap-box"><div class="wrap-tag"></div></div></div>
        <div class="wrap-controls">
          <div class="wrap-row">${Ni.map((e,n)=>`<button class="btn wrap-paper" data-i="${n}" style="--wp:${e.color}"><kbd>${n+1}</kbd>${e.name} paper</button>`).join("")}</div>
          <div class="wrap-row">${Ar.map((e,n)=>`<button class="btn wrap-bow ${e.id}" data-i="${n}"><kbd>${n+4}</kbd><span class="bow">🎀</span>${e.name} bow</button>`).join("")}</div>
        </div>
        <div class="wrap-score"></div>
        <p class="wrap-hint">Match the tag: pick a paper and a bow before the box falls off the belt. Esc ends the shift.</p>
      </div>`,document.body.appendChild(this.root);const t=e=>this.root.querySelector(e);this.belt=t(".wrap-belt"),this.box=t(".wrap-box"),this.tag=t(".wrap-tag"),this.say=t(".wrap-say"),this.score=t(".wrap-score"),this.root.querySelectorAll(".wrap-paper").forEach(e=>{this.papers.push(e),e.addEventListener("click",()=>this.choosePaper(Number(e.dataset.i)))}),this.root.querySelectorAll(".wrap-bow").forEach(e=>{this.bows.push(e),e.addEventListener("click",()=>this.chooseBow(Number(e.dataset.i)))}),addEventListener("keydown",e=>{if(!this.isOpen||e.repeat)return;if(this.over){["Escape","KeyE","Enter","Space"].includes(e.code)&&this.close();return}const n=Number(e.key);n>=1&&n<=3&&this.choosePaper(n-1),n>=4&&n<=5&&this.chooseBow(n-4),e.code==="Escape"&&this.finish()})}open(t){this.onDone=t,this.isOpen=!0,this.over=!1,this.n=0,this.right=0,this.crossing=6,this.root.classList.remove("hidden"),this.root.querySelector(".wrap-controls").classList.remove("hidden"),this.talk(Fi(Rs.start)),this.nextBox(),this.last=performance.now(),cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(e=>this.frame(e))}nextBox(){this.paper=null,this.bow=null,this.t=0,this.want={paper:Fi(Ni).id,bow:Fi(Ar).id};const t=Ni.find(e=>e.id===this.want.paper);this.tag.innerHTML=`<span class="swatch" style="background:${t.color}"></span>${t.name} · <span class="bow ${this.want.bow}">🎀</span>${this.want.bow==="gold"?"Gold":"Silver"}`,this.box.className="wrap-box",this.box.style.removeProperty("--wp"),this.box.dataset.bow="",this.highlight(),this.updateScore()}choosePaper(t){this.pause>0||this.over||(this.paper=Ni[t].id,this.box.style.setProperty("--wp",Ni[t].color),this.box.classList.add("papered"),this.highlight(),this.check())}chooseBow(t){this.pause>0||this.over||(this.bow=Ar[t].id,this.box.dataset.bow=this.bow,this.highlight(),this.check())}check(){if(!this.paper||!this.bow)return;const t=this.paper===this.want.paper&&this.bow===this.want.bow;t&&this.right++,this.box.classList.add(t?"good":"bad"),this.talk(Fi(t?Rs.right:Rs.wrong)),this.done()}done(){this.n++,this.crossing=Math.max(2.6,this.crossing*.9),this.pause=.7,this.updateScore()}frame(t){if(!this.isOpen)return;const e=Math.min(.1,(t-this.last)/1e3);if(this.last=t,!this.over){this.pause>0?(this.pause-=e,this.pause<=0&&(this.n>=ki?this.finish():this.nextBox())):(this.t+=e/this.crossing,this.t>=1&&(this.box.classList.add("fell"),this.talk(Fi(Rs.fell)),this.done()));const n=this.belt.clientWidth-this.box.offsetWidth;this.box.style.transform=`translateX(${Math.min(1,this.t)*n}px)`}this.raf=requestAnimationFrame(n=>this.frame(n))}finish(){if(this.over)return;this.over=!0,this.root.querySelector(".wrap-controls").classList.add("hidden"),this.talk(Fi(Rs.end));const t=this.right+(this.right===ki?3:0);this.score.innerHTML=`Wrapped right: <b>${this.right}/${ki}</b> · Pay: <b>🪙 ${t}</b><br><small>E or Esc to leave</small>`}close(){this.isOpen=!1,cancelAnimationFrame(this.raf),this.root.classList.add("hidden"),this.onDone(this.right,ki)}talk(t){this.say.textContent=t,this.say.classList.remove("pop"),this.say.offsetWidth,this.say.classList.add("pop")}highlight(){this.papers.forEach((t,e)=>t.classList.toggle("on",Ni[e].id===this.paper)),this.bows.forEach((t,e)=>t.classList.toggle("on",Ar[e].id===this.bow))}updateScore(){this.score.textContent=`Box ${Math.min(this.n+1,ki)} of ${ki} · wrapped right: ${this.right}`}}const bu={posters:"📌",fishing:"🎣",wrapping:"🎁",litter:"🧹"},nh=70,ih=70,Cs=10,Oo=6;class Iy{constructor(t,e,n,i){C(this,"run",null);C(this,"wrap",new Py);C(this,"time",0);C(this,"greeted",new Set);this.world=t,this.planet=e,this.scene=n,this.host=i}get seated(){var t;return((t=this.run)==null?void 0:t.kind)==="fishing"}doneToday(t){const e=this.host.shifts;return e.day!==this.host.day&&(e.day=this.host.day,e.done=[],e.fish=0),t==="fishing"?e.fish>=Oo:e.done.includes(t)}actions(){const t=[],e=this.run;if((e==null?void 0:e.kind)==="posters")return e.village.sign.obj.visible=!0,this.world.jobs.posts.forEach((n,i)=>{e.up[i]||t.push({pos:n.pos,radius:1.5,label:"📌 Staple a LOST CAT poster",run:()=>this.staple(e,i)})}),t;if(e)return t;for(const n of this.world.villages){const i=this.doneToday(n.job),s={posters:i?"📌 No more posters today":'📌 "LOST CAT" posters: staple them up around the village',fishing:i?"🎣 The fish have gone quiet for today":"🎣 Sit down and go ice fishing",wrapping:i?"🎁 Shift's over. Come back tomorrow!":"🎁 Work a shift at the wrapping shed",litter:i?"🧹 The square's spotless. Tomorrow!":this.host.hasTrousers?"🧹 Pick up litter for the park keeper":'🧹 Park keeper: "No trousers, no job."'}[n.job],o=!i&&(n.job!=="litter"||this.host.hasTrousers);t.push({pos:n.sign.pos,radius:n.job==="fishing"?1.6:2,label:s,run:o?()=>this.start(n):void 0})}return t}seatedAction(){const t=this.run;if((t==null?void 0:t.kind)!=="fishing"||t.state==="landed")return null;const e=t.state==="bite"?"❗ Bite! Reel it in!":`🎣 Waiting for a bite… (${this.host.shifts.fish}/${Oo} today)`;return{pos:this.host.player.pos,radius:1,label:e,run:()=>this.reel(t)}}missions(){const t=this.run;if(!t)return[];const e=n=>`0:${String(Math.max(0,Math.ceil(n))).padStart(2,"0")}`;if(t.kind==="posters"){const n=t.up.filter(Boolean).length,i=this.world.jobs.posts.filter((s,o)=>!t.up[o]).map(s=>s.pos);return[{icon:"📌",title:`Posters up: ${n}/${t.up.length}`,detail:`Keep them up! The wind is gusty · ${e(t.left)}`,kind:"job",progress:t.left/nh,pos:this.nearest(i)}]}if(t.kind==="litter"){const n=t.pieces.filter(i=>i.visible).map(i=>i.position);return[{icon:"🧹",title:`Litter: ${t.picked}/${Cs}`,detail:`Walk over it to pick it up · ${e(t.left)}`,kind:"job",progress:t.left/ih,pos:this.nearest(n)}]}return[]}dots(){const t=this.run;return(t==null?void 0:t.kind)==="litter"?t.pieces.filter(e=>e.visible).map(e=>({pos:e.position,color:"#e8a400"})):(t==null?void 0:t.kind)==="posters"?this.world.jobs.posts.filter((e,n)=>!t.up[n]).map(e=>({pos:e.pos,color:"#e8a400"})):[]}update(t){this.time+=t,this.greet();const e=this.run;e&&(e.kind==="posters"?this.updatePosters(e,t):e.kind==="litter"?this.updateLitter(e,t):this.updateFishing(e,t))}standUp(){const t=this.run;(t==null?void 0:t.kind)==="fishing"&&(t.rod.removeFromParent(),this.run=null,this.host.player.pose="none")}start(t){if(t.job==="wrapping"){this.host.releaseMouse(),this.host.shifts.done.push("wrapping"),this.wrap.open((e,n)=>{const i=e+(e===n?3:0);i&&this.host.gain({coins:i}),this.host.toast(e===n?`Perfect shift! 🪙 ${i} (bonus included)`:`Shift done: ${e}/${n} wrapped right. 🪙 ${i}`,i?"good":"bad"),i&&this.host.sound("coin")});return}if(t.job==="fishing")return this.startFishing();if(this.host.shifts.done.push(t.job),t.job==="posters")this.run={kind:"posters",village:t,left:nh,up:this.world.jobs.posts.map(()=>null),nextGust:this.time+10,flying:[]},this.host.say('"LOST: Mr. Whiskers. Grumpy. Bites."',2.6),this.host.toast("Staple a poster on every lamppost, and keep them up until time runs out.");else{const e=[],n=["litter_paper","litter_peel","litter_wrapper","can"];for(let i=0;i<Cs;i++){const s=ne(n[i%n.length]);this.planet.place(s,this.freeAround(t.center,3,12),{yaw:Math.random()*6,sink:.01}),this.scene.add(s),e.push(s)}this.run={kind:"litter",village:t,left:ih,pieces:e,picked:0},this.host.say("Ugh. Who eats a banana in the snow?",2.4),this.host.toast(`Clear the square of litter: 🪙 1 a piece, 🪙 3 extra for all ${Cs}.`)}}staple(t,e){const n=this.world.jobs.posts[e],i=ne("poster");i.position.copy(n.mount);const s=n.mount.clone().normalize(),o=new Et().lookAt(n.facing,n.mount,s);i.quaternion.setFromRotationMatrix(o),this.scene.add(i),t.up[e]=i,this.host.sound("click"),this.host.say(["*ka-chunk*","Stay!","There. Lovely.","*staple staple*"][Math.floor(Math.random()*4)],1.2)}updatePosters(t,e){t.left-=e;const n=t.up.map((a,l)=>a?l:-1).filter(a=>a>=0);if(this.time>t.nextGust&&n.length>=2){const a=n[Math.floor(Math.random()*n.length)],l=t.up[a];t.up[a]=null;const c=l.position.clone().normalize(),h=new w().randomDirection().addScaledVector(c,-new w().randomDirection().dot(c)).normalize();t.flying.push({obj:l,t:0,drift:h}),t.nextGust=this.time+6+Math.random()*5,this.host.sound("whoosh"),this.host.toast("Whoosh! The wind snatched a poster!","bad")}for(const a of t.flying){a.t+=e;const l=a.obj.position.clone().normalize();a.obj.position.addScaledVector(l,e*1.6).addScaledVector(a.drift,e*3),a.obj.rotateX(e*5),a.obj.rotateZ(e*3),a.obj.scale.setScalar(Math.max(.01,1-a.t/2.5))}for(const a of t.flying.filter(l=>l.t>2.5))this.scene.remove(a.obj);if(t.flying=t.flying.filter(a=>a.t<=2.5),t.left>0)return;const i=t.up.filter(Boolean).length,s=i===t.up.length,o=i*2+(s?3:0);for(const a of t.up)a&&this.scene.remove(a);for(const a of t.flying)this.scene.remove(a.obj);this.run=null,o&&this.host.gain({coins:o}),this.host.sound(o?"coin":"bad"),this.host.toast(s?`Every poster still up! The cat's owner pays 🪙 ${o}`:`${i} poster${i===1?"":"s"} still up. 🪙 ${o}`,o?"good":"bad")}updateLitter(t,e){t.left-=e;const n=this.host.player.pos;for(const o of t.pieces)!o.visible||o.position.distanceTo(n)>1.3||(o.visible=!1,t.picked++,this.host.sound("pickup"));if(t.picked<Cs&&t.left>0)return;for(const o of t.pieces)this.scene.remove(o);this.run=null;const i=t.picked===Cs,s=t.picked+(i?3:0);s&&this.host.gain({coins:s}),this.host.sound(s?"coin":"bad"),this.host.toast(i?`Spotless! The park keeper pays 🪙 ${s}`:`Time's up: ${t.picked} picked up. 🪙 ${s}`,s?"good":"bad")}startFishing(){const{seat:t,hole:e}=this.world.jobs.pond,n=this.host.player;n.placeAt(t,e.clone().sub(t)),n.pose="fish";const i=ne("fishing_rod");i.position.set(.12,.58,.22),n.root.add(i);const s=i.getObjectByName("Bobber");this.run={kind:"fishing",rod:i,bobber:s,state:"wait",until:this.time+this.waitTime(),t:0,baseY:s.position.y},this.host.say("Here, fishy fishy…",1.8)}waitTime(){return 3+Math.random()*5}updateFishing(t,e){t.t+=e,this.host.player.pose=t.state==="landed"?this.host.player.pose:"fish";const n=t.bobber;t.state==="wait"?(n.position.y=t.baseY+Math.sin(t.t*2)*.01,this.time>t.until&&(t.state="bite",t.until=this.time+1,this.host.sound("click"))):t.state==="bite"&&(n.position.y=t.baseY-.05-Math.abs(Math.sin(t.t*18))*.05,this.time>t.until&&(t.state="wait",t.until=this.time+this.waitTime(),this.host.say("…it got away.",1.4)))}reel(t){if(t.state==="wait"){this.host.say(["Too soon! Something laughs under the ice.","Nothing. Patience, Claus.","Just a bit of slush."][Math.floor(Math.random()*3)],1.6),t.until=this.time+this.waitTime();return}if(t.state!=="bite")return;t.state="landed",this.host.shifts.fish++,this.host.sound("pickup");const e=this.catchOf(),n=()=>{if(this.run===t){if(this.host.shifts.fish>=Oo){this.standUp(),this.host.toast("The fish have wised up for today. 🎣","info");return}t.state="wait",t.until=this.time+this.waitTime(),this.host.player.pose="fish"}};e.after=n,this.host.offer(e)}catchOf(){const t=Math.random(),e=this.host;if(t<.55){const n=[{icon:"🐟",text:"A fat herring! Still wriggling."},{icon:"🐠",text:"A stripy little fish. Fancy!"},{icon:"🐡",text:"A puffer fish?! In a frozen pond?"}][Math.floor(Math.random()*3)];return{icon:n.icon,text:n.text,take:"Eat it raw",leave:"Sell it (🪙 2)",onTake:()=>e.gain({hunger:25}),onLeave:()=>{e.gain({coins:2}),e.sound("coin")},tookLine:["Crunchy. Scaly. Dinner.","Sushi! …that's what this is, right?","I'm not proud."][Math.floor(Math.random()*3)],leftLine:"Off to the fishmonger with you."}}return t<.72?{icon:"👢",text:"An old boot. Squelchy.",take:"Check inside",leave:"Toss it back",onTake:()=>e.gain({coins:1}),tookLine:"A coin in the toe! Ho ho!",leftLine:"Splash."}:t<.87?{icon:"🥫",text:"A rusty can, full of pond.",take:"Keep it",leave:"Toss it back",onTake:()=>e.gain({cans:1}),tookLine:"One more for the recycler.",leftLine:"Splash."}:t<.95?{icon:"🦐",text:"The tiniest fish you've ever seen.",take:"Throw it back",leave:"Eat it anyway",onTake:()=>{},onLeave:()=>e.gain({hunger:5}),tookLine:"Grow big, little buddy!",leftLine:"…that was a shrimp. A sad shrimp."}:{icon:"👛",text:"A soggy purse! Someone lost it skating.",take:"Keep the coins",leave:"Leave it",onTake:()=>e.gain({coins:5}),tookLine:"Finders keepers! Ho ho!",leftLine:"Honest Santa. Broke, but honest."}}greet(){for(const t of this.world.villages){if(this.greeted.has(t.name)||this.host.player.pos.distanceTo(t.center.clone().multiplyScalar(se))>11)continue;this.greeted.add(t.name);const n={posters:"someone's lost their cat and needs posters up",fishing:"the pond's frozen solid: good fishing",wrapping:"the wrapping shed is hiring",litter:"the park keeper needs a litter picker"}[t.job];this.host.toast(`${bu[t.job]} ${t.name}: ${n}.`)}}nearest(t){const e=this.host.player.pos;let n;for(const i of t)(!n||i.distanceTo(e)<n.distanceTo(e))&&(n=i);return n}freeAround(t,e,n){for(let i=0;i<60;i++){const s=Math.random()*Math.PI*2,o=e+Math.random()*(n-e),a=Pt(t,Math.cos(s)*o,Math.sin(s)*o),l=a.clone().multiplyScalar(se);if(this.world.colliders.every(c=>c.pos.distanceTo(l)>c.radius+.6))return a}return Pt(t,e,0)}}const Dy={buried:0,snow:0,soggy:0,stiff:!1},Uy=5,sh=40;class Ny{constructor(t,e,n){C(this,"drift");C(this,"flaps");C(this,"warmedFor",0);C(this,"lastShove",-10);C(this,"time",0);C(this,"helpers",null);this.world=t,this.kids=e,this.host=n,this.drift=ne("snow_drift"),this.drift.visible=!1,t.bed.obj.add(this.drift),this.flaps=ne("soggy_flaps"),this.flaps.visible=!1}get c(){return this.host.chores}get buried(){return this.c.buried>0}get boxBlocked(){return this.c.snow>0||this.c.buried>0}get speedFactor(){return this.c.stiff?.55:1}morning(t,e){const n=this.c,i=t>=Uy&&!e,s=[];if(this.host.fullSuit)return this.helpedOut(!this.host.owns("tarp"));this.host.owns("tarp")?s.push("the tarp kept the snow off"):(n.buried=3,n.snow=e?8:4),i&&!this.host.owns("lining")?(n.soggy=1,this.host.gainEnergy(-sh)):i&&s.push("the bubble wrap kept the box dry"),i&&!this.host.owns("quilt")&&!this.host.owns("bag")?n.stiff=!0:i&&s.push("the quilt kept you snug"),s.length&&setTimeout(()=>this.host.toast(`🏕️ Good night's sleep: ${s.join(", ")}.`,"good"),2600),n.buried?(this.host.player.root.visible=!1,this.host.say("Mmmf! MMMF! …snowed in!",2.5)):this.wakeLines(),this.sync()}actions(){const t=this.c,e=[],n=this.world.bed.pos,i=this.world.fire.pos;if(t.buried)return e;if(t.snow>0&&e.push({pos:n,radius:2.4,label:`Shovel the snow off your box (${t.snow} left)`,run:()=>this.shovel(),priority:4}),t.soggy===1&&!t.snow&&e.push({pos:n,radius:2,label:"Pull out the soggy cardboard flaps",run:()=>this.takeFlaps(),priority:4}),t.soggy===2){const s=this.host.fireLit;e.push({pos:i,radius:2.4,label:s?"Hold the soggy flaps up to the fire to dry":"The fire's out: light it before drying the flaps",run:s?()=>this.dryFlaps():void 0,priority:12})}return t.soggy===3&&e.push({pos:n,radius:2.2,label:"Put the dry flaps back in the box",run:()=>this.returnFlaps(),priority:12}),e}buriedAction(){return this.buried?{pos:this.host.player.pos,radius:1,label:`Shove your way out of the snow! (${this.c.buried})`,run:()=>this.shoveOut()}:null}missions(){const t=this.c,e=this.world.bed.pos,n=[];return t.buried?n.push({icon:"❄️",title:"Snowed in!",detail:"Mash E to shove your way out. A tarp roof would keep the snow off",kind:"warn"}):t.snow&&n.push({icon:"🧹",title:"Dig out your box",detail:`${t.snow} shovelfuls to go. A tarp roof would keep the snow off`,kind:"warn",pos:e}),t.soggy===1&&n.push({icon:"💧",title:"Soggy box",detail:"Dry the flaps at the fire to get your energy back. Bubble-wrap lining keeps it dry",kind:"warn",pos:e}),t.soggy===2&&n.push({icon:"💧",title:"Dry the flaps",detail:"Hold them up to the campfire",kind:"warn",pos:this.world.fire.pos}),t.soggy===3&&n.push({icon:"💧",title:"Put the flaps back",detail:"Back into the box with them",kind:"warn",pos:e}),t.stiff&&n.push({icon:"🥶",title:"Stiff as a board",detail:"Warm your hands at the fire, or have a hot cocoa. A quilt would keep you snug",kind:"warn",pos:this.world.fire.pos}),n}update(t,e){this.time+=t;const n=this.c;if(this.updateHelpers(),n.stiff&&e&&(this.warmedFor+=t,this.warmedFor>2.5&&this.thaw()),this.host.player.stiff=n.stiff,this.drift.visible&&n.buried){const i=Math.max(0,1-(this.time-this.lastShove)*4);this.drift.rotation.z=Math.sin(this.time*40)*.04*i}}helpedOut(t){const e=this.c;if(Object.assign(e,{buried:0,snow:0,soggy:0,stiff:!1}),!t)return setTimeout(()=>this.host.toast("🏕️ The neighbours dropped off a dry blanket and a cocoa. What a morning!","good"),2400),this.sync();this.drift.visible=!0,this.drift.scale.setScalar(1),this.host.player.root.visible=!1,this.host.say("Mmmf! …is someone digging?",2.2);const n=this.world.bed.obj,i=[];for(let s=0;s<3;s++){const o=n.localToWorld(new w([-1.3,1.3,0][s],0,[.4,-.2,1.9][s])),a=this.kids.spawn(o,n.position);this.kids.act(a,"cheer",5,n.position),i.push(a)}this.helpers={kids:i,until:this.time+4.5},this.host.toast(`"Santa's stuck! Dig, everyone, dig!"`)}updateHelpers(){const t=this.helpers;if(!t)return;const e=(t.until-this.time)/4.5;if(this.drift.scale.setScalar(Math.max(.05,e)),e>0)return;this.helpers=null,this.drift.visible=!1,this.host.player.root.visible=!0,this.host.say("Ho ho ho! Thank you, little ones!",2.4),this.host.toast("🏕️ The kids dug you out, and the neighbours brought a dry blanket and a cocoa.","good"),this.host.sound("pickup");const n=this.world.bed.obj.localToWorld(new w(0,0,9));for(const i of t.kids)this.kids.act(i,"wave",1.5,this.host.player.pos),setTimeout(()=>this.kids.leave(i,n),1500+Math.random()*800)}get beingDugOut(){return!!this.helpers}thaw(){this.c.stiff&&(this.c.stiff=!1,this.warmedFor=0,this.host.say("Ahh… I can feel my toes again!",2),this.host.sound("pickup"))}shoveOut(){const t=this.c;t.buried--,this.lastShove=this.time,this.host.sound("whoosh"),this.host.say(["Mmmf!","*shove*","Hnngh!","Out of my WAY, snow!"][Math.floor(Math.random()*4)],.8),!(t.buried>0)&&(this.host.player.root.visible=!0,this.host.say("Ugh. Snow in my beard. Again.",2.2),this.sync())}shovel(){this.host.perform(.45,"*scoop*",this.world.bed.obj.position,"dig",()=>{const t=this.c;t.snow=Math.max(0,t.snow-1),this.host.passTime(.05),this.host.sound("whoosh"),t.snow||(this.host.say("There. Home sweet box.",1.8),this.wakeLines()),this.sync()})}takeFlaps(){this.c.soggy=2,this.host.sound("click"),this.host.say("Ew. Squelchy.",1.5),this.sync()}dryFlaps(){this.host.perform(2,"*steam* Drying nicely…",this.world.fire.pos,"warm",()=>{this.c.soggy=3,this.host.say("Crispy! Well, crispy-ish.",1.6),this.sync()})}returnFlaps(){this.c.soggy=0,this.host.gainEnergy(sh),this.host.sound("pickup"),this.host.toast("A dry box again! Santa feels like himself. (+energy)","good"),this.sync()}wakeLines(){const t=this.c;t.stiff?setTimeout(()=>this.host.say("Ooh, my back… stiff as a board. Need the fire.",2.4),2500):t.soggy===1&&setTimeout(()=>this.host.say("Everything's soggy. Even the box.",2.2),2500)}sync(){const t=this.c;this.drift.visible=t.buried>0||t.snow>0,this.drift.scale.setScalar(t.buried>0?1:Math.max(.35,Math.min(1,t.snow/8)));const e=this.host.player;t.soggy===2||t.soggy===3?(this.flaps.parent||e.root.add(this.flaps),this.flaps.visible=!0,this.flaps.position.set(0,.75,.35),this.flaps.scale.setScalar(.8)):this.flaps.removeFromParent(),e.holding=t.soggy===2||t.soggy===3,e.root.visible=!t.buried}}const rh=10,ky=2,oh=1.6,ah=["A pony! A real one!","A sledge that goes really fast!","Snow that never melts!","A puppy, please, please, PLEASE!","A book about dragons!","That Grandma comes for Christmas!","A drum! Mum says no but I say yes!","A rocket to the moon!","Mittens that match!","That you're happy too, Santa.","A robot that does my homework!","Lots of cocoa. LOTS."],lh=["Ho ho ho! I'll see what the elves can do!","Have you been good? Ho ho! I thought so.","Write it down and pop it up the chimney!","Ho ho! What a splendid wish!","I'll ask the reindeer. They're very wise."];class Fy{constructor(t,e,n){C(this,"riding",!1);C(this,"stop",null);C(this,"time",0);C(this,"lineSide",1);this.world=t,this.kids=e,this.host=n}get open(){return!!this.stop}get today(){const t=this.host.tours;return t.day!==this.host.day&&(t.day=this.host.day,t.done=[]),t}left(){const t=this.today.done;return this.world.villages.filter(e=>!t.includes(e.name))}square(t){return t.center.clone().multiplyScalar(se)}actions(){const t=[],e=this.world.sleigh.position;if(!this.riding)return this.world.sleigh.visible&&(this.world.reindeer.visible?this.host.ready?t.push({pos:e,radius:2.4,label:"🛷 Hitch up the reindeer: take the grotto on tour",run:()=>this.hitch(),priority:3}):t.push({pos:e,radius:2.2,label:"Your sleigh (the kids want the real Santa: get the full suit back)"}):t.push({pos:e,radius:2.2,label:"Your sleigh (it needs a reindeer to pull it)"})),t;t.push({pos:e,radius:2.6,label:"Park the sleigh",run:()=>this.park(),priority:3});for(const n of this.left())t.push({pos:this.square(n),radius:5.5,label:this.host.kidsAbout?`🔔 Ring the sleigh bells: open the grotto in ${n.name}`:`${n.name}: the kids are all tucked up in bed`,run:this.host.kidsAbout?()=>this.openStop(n):void 0});return t}missions(){if(!this.host.ready||!this.world.sleigh.visible&&!this.riding)return[];const t=this.left();if(this.stop)return[{icon:"🎅",title:`Grotto in ${this.stop.village.name}`,detail:`${this.stop.served} wishes heard · 🪙 ${this.stop.earned}`,kind:"job"}];if(!this.riding)return!t.length||!this.host.kidsAbout?[]:[{icon:"🛷",title:"Grotto tour",detail:`Hitch up the reindeer: the kids in ${t.length} villages want to see Santa`,kind:"job",pos:this.world.sleigh.position}];if(!t.length)return[{icon:"🛷",title:"Tour done for today!",detail:"Park the sleigh back at camp",kind:"job",pos:this.world.sleigh.position}];const e=t.map(n=>({v:n,d:this.square(n).distanceTo(this.host.player.pos)})).sort((n,i)=>n.d-i.d)[0].v;return[{icon:"🔔",title:`Grotto tour: ${e.name}`,detail:`Ring the bells in the square (${t.length} villages left today)`,kind:"job",pos:this.square(e)}]}marks(){return this.riding?this.left().map(t=>({pos:this.square(t),icon:"🔔"})):[]}hitch(){const t=this.host.player,e=this.world.sleigh,n=e.localToWorld(new w(0,0,1)).sub(e.position);this.world.parkSleigh(!1,!1),t.setSleigh(!0),t.setReindeer(!0),t.placeAt(e.position,n),this.riding=!0,this.host.bells(),this.host.say("Ho ho ho! On, my friend: to the children!",2.4)}park(){const t=this.host.player,e=this.world.sleigh;this.close(),t.setSleigh(!1),t.setReindeer(!1),this.world.parkSleigh(!0,!0);const n=e.localToWorld(new w(1.6,0,-.4));t.placeAt(n,this.world.bed.pos.clone().sub(n)),this.riding=!1}openStop(t){const e=this.host.player;e.placeAt(this.square(t),e.fwd.clone()),e.speed=0,this.lineSide=1;const n=l=>{this.lineSide=l;let c=0;for(let h=0;h<rh;h++){const u=this.slot(h);for(const d of this.world.colliders)d.pos.distanceTo(u)<d.radius+.5&&c++}return c};this.lineSide=n(1)<=n(-1)?1:-1,this.today.done.push(t.name),this.host.save(),this.host.bells(),this.host.say("🔔 Ho ho ho! Who's been GOOD this year?",2.4);const i=this.square(t),s=this.world.houses.filter(l=>l.door.distanceTo(i)<18),o=[],a=new Map;for(let l=0;l<rh;l++){const c=s.length?s[l%s.length].door.clone():i.clone().add(new w().randomDirection().multiplyScalar(9)),h=this.kids.spawn(c,e.pos);h.speed*=1.5,o.push(h),a.set(h,c)}this.stop={village:t,queue:o,homes:a,front:null,stage:"waiting",until:0,wish:"",earned:0,served:0},this.shuffleUp()}slot(t){const e=this.host.player,n=e.pos.clone().normalize(),i=new w().crossVectors(e.fwd,n).normalize().multiplyScalar(this.lineSide);return e.pos.clone().addScaledVector(i,1.4+t*.75).addScaledVector(e.fwd,-.2-t*.12)}shuffleUp(){const t=this.stop;t.queue.forEach((e,n)=>{this.kids.walkTo(e,this.slot(n),()=>{e.lookAt=this.host.player.pos.clone(),n===0&&this.stop===t&&t.queue[0]===e&&t.stage==="waiting"?(t.front=e,t.stage="wish",t.wish=ah[Math.floor(Math.random()*ah.length)],t.until=this.time+ky,this.host.kidVoice()):this.kids.act(e,Math.random()<.5?"cheer":"wave",1+Math.random()*2,this.host.player.pos)})})}update(t){this.time+=t;const e=this.stop;if(!e)return;const n=this.host.player;if(e.stage==="wish"&&e.front){if(this.host.wishBubble(e.front,e.wish),this.time<e.until)return;this.host.wishBubble(null,""),e.stage="reply",e.until=this.time+oh,n.waving=!0,this.host.say(lh[Math.floor(Math.random()*lh.length)],oh),Math.random()<.15&&this.host.merry()}else if(e.stage==="reply"&&e.front&&this.time>=e.until){n.waving=!1;const i=5+Math.floor(Math.random()*4);e.earned+=i,e.served++,this.host.pay(i);const s=e.front;e.queue.shift(),e.front=null,e.stage="waiting";const o=e.homes.get(s),a=n.pos.clone().normalize(),l=new w().crossVectors(n.fwd,a).normalize().multiplyScalar(this.lineSide),c=n.pos.clone().addScaledVector(n.fwd,2.6+Math.random()*.8).addScaledVector(l,1.6+Math.random());this.kids.walkTo(s,c,()=>{this.kids.act(s,"cheer",1.4,n.pos),setTimeout(()=>this.kids.leave(s,o),1400)}),e.queue.length?this.shuffleUp():this.close()}}close(){const t=this.stop;if(t){this.stop=null,this.host.wishBubble(null,""),this.host.player.waving=!1;for(const e of t.queue)this.kids.act(e,"wave",1,this.host.player.pos),this.kids.leave(e,t.homes.get(e));t.served&&(this.host.toast(`🎅 ${t.village.name} loved it! ${t.served} wishes heard, 🪙 ${t.earned} from grateful parents.`,"good"),this.host.save()),this.left().length||setTimeout(()=>this.host.say("What a day! Back to camp, old friend.",2.4),1500)}}}const ch=9,Oy=30,Tn=3.5,hh=3.5,By=1.1;class zy{constructor(t,e,n,i,s){C(this,"done",!1);C(this,"delivered",0);C(this,"total");C(this,"time",0);C(this,"route",[]);C(this,"houses",[]);C(this,"at",[0]);C(this,"flight");C(this,"drops",[]);C(this,"nextDrop",1);C(this,"heading",new w);C(this,"camPos",new w);C(this,"glow");C(this,"glowUntil",0);C(this,"caption",document.getElementById("caption"));C(this,"hud",document.getElementById("hud"));C(this,"landed",[]);this.player=t,this.world=e,this.camera=n,this.audio=i,this.scene=s;const o=e.bed.obj.position.clone().normalize();this.route.push(o);const a=[...e.houses];let l=o;for(;a.length;){a.sort((f,_)=>l.angleTo(f.obj.position)-l.angleTo(_.obj.position));const d=a.shift();this.houses.push(d),l=d.obj.position.clone().normalize(),this.route.push(l)}this.route.push(o);for(let d=1;d<this.route.length;d++)this.at.push(this.at[d-1]+this.route[d-1].angleTo(this.route[d]));this.total=this.houses.length,this.flight=this.at[this.at.length-1]*(se+ch)/Oy,this.glow=new Xr("#ffd27a",0,14,1.5),s.add(this.glow),this.hud.style.visibility="hidden",this.caption.textContent="Christmas Eve. Ho ho… GO!",this.caption.classList.remove("hidden"),this.audio.playSong("Jingle Bells"),this.audio.voice("hohoho");const c=o.clone(),h=this.route[1].clone().sub(o);h.addScaledVector(c,-h.dot(c)).normalize();const u=new w().crossVectors(h,c);this.camPos.copy(e.bed.obj.position).addScaledVector(u,9).addScaledVector(h,2).addScaledVector(c,2.2)}get length(){return Tn+this.flight+hh}update(t){if(this.done)return;this.time+=t;const e=this.time,i=pe.clamp(e-Tn,0,this.flight)/this.flight*this.at[this.at.length-1],s=e<Tn?Bo(e/Tn):e>Tn+this.flight?1-Bo((e-Tn-this.flight)/hh):1,o=this.dirAt(i),l=this.dirAt(Math.min(i+.08,this.at[this.at.length-1])).clone().sub(o);l.addScaledVector(o,-l.dot(o)),l.lengthSq()>1e-8?(l.normalize(),this.heading.lengthSq()===0&&this.heading.copy(l),this.heading.lerp(l,1-Math.exp(-t*3))):this.heading.lengthSq()===0&&this.heading.copy(this.player.fwd),this.heading.addScaledVector(o,-this.heading.dot(o)).normalize();const c=se+.2,h=o.clone().multiplyScalar(c+ch*s),u=this.player.root;u.position.copy(h),Yi(o,this.heading,u.quaternion);const d=this.heading.clone().cross(l).dot(o);for(u.rotateZ(pe.clamp(-d*4,-.35,.35)*s),u.rotateX(-.15*s*(e<Tn?1:.3)),this.player.flyFrame(t);this.nextDrop<=this.houses.length&&i>=this.at[this.nextDrop]-.01;){const g=this.houses[this.nextDrop-1],m=ne("present");m.scale.setScalar(.9),this.scene.add(m);const p=g.obj.position.clone().normalize();this.drops.push({obj:m,from:h.clone(),to:g.obj.position.clone().addScaledVector(p,2.55),t:0,house:g}),this.audio.whoosh(),this.nextDrop++}for(const g of this.drops){if(g.t>=1)continue;g.t=Math.min(1,g.t+t/By);const m=g.to.clone().normalize();g.obj.position.lerpVectors(g.from,g.to,g.t*g.t).addScaledVector(m,Math.sin(g.t*Math.PI)*1.5),Yi(m,this.heading,g.obj.quaternion),g.obj.rotateY(g.t*6),g.t>=1&&(this.delivered++,this.landed.push(g.obj),this.audio.coin(),this.delivered%6===0&&this.audio.voice("merry",.8),this.glow.position.copy(g.to).addScaledVector(m,1.5),this.glowUntil=e+1.2,this.caption.textContent=`🎁 ${this.delivered} / ${this.total}: Merry Christmas, ${g.house.family}!`)}this.glow.intensity=e<this.glowUntil?30*(this.glowUntil-e):0;const f=this.heading.clone().cross(o),_=h.clone().addScaledVector(this.heading,-6).addScaledVector(f,4.5).addScaledVector(o,3.2);this.camera.position.lerpVectors(this.camPos,_,Bo((e-1)/(Tn-.5))),this.camera.up.copy(o),this.camera.lookAt(h.clone().addScaledVector(this.heading,1.5).addScaledVector(o,-1.8*s+.5*(1-s))),e>Tn+this.flight&&this.delivered===this.total&&(this.caption.textContent="Home again…"),e>=this.length&&(this.done=!0)}finish(){this.done=!0,this.scene.remove(this.glow),this.caption.classList.add("hidden"),this.hud.style.visibility="";for(const t of this.drops)t.t<1&&t.obj.position.copy(t.to);for(let t=this.nextDrop;t<=this.houses.length;t++){const e=this.houses[t-1],n=ne("present");n.scale.setScalar(.9);const i=e.obj.position.clone().normalize();n.position.copy(e.obj.position).addScaledVector(i,2.55),Yi(i,this.heading.lengthSq()?this.heading:this.player.fwd,n.quaternion),this.scene.add(n)}this.delivered=this.total,this.player.placeAt(this.world.spawnDir.clone().multiplyScalar(se),this.world.depot.pos.clone().sub(this.world.bed.pos))}dirAt(t){let e=1;for(;e<this.at.length-1&&this.at[e]<t;)e++;const n=this.route[e-1],i=this.route[e],s=this.at[e]-this.at[e-1],o=s>0?pe.clamp((t-this.at[e-1])/s,0,1):1,a=new w().crossVectors(n,i);return a.lengthSq()<1e-10?n.clone():n.clone().applyAxisAngle(a.normalize(),s*o).normalize()}}function Bo(r){const t=pe.clamp(r,0,1);return t*t*(3-2*t)}const Oi=42;class Hy{constructor(t,e){C(this,"ctx");C(this,"landmarks",[]);C(this,"size");C(this,"tmp",new w);C(this,"right",new w);C(this,"time",0);this.world=e;const n=Math.min(devicePixelRatio||1,2);this.size=t.clientWidth||160,t.width=this.size*n,t.height=this.size*n,this.ctx=t.getContext("2d"),this.ctx.scale(n,n);const i=(s,o,a=15)=>this.landmarks.push({pos:s,icon:o,size:a});for(const s of e.houses)i(s.obj.position,"🏠",14);i(e.depot.obj.position,"📦",17),i(e.shop.obj.position,"💰",17),i(e.food.obj.position,"☕",17),i(e.recycler.obj.position,"♻️",15);for(const s of e.benches)i(s.obj.position,"🪑",12);i(e.bed.obj.position,"🛏️",13);for(const s of e.villages)i(s.sign.obj.position,bu[s.job],15)}draw(t,e,n,i,s,o=0,a=[],l=[]){this.time+=t;const c=this.ctx,h=this.size,u=h/2,d=u-3,f=d/Oi;this.right.crossVectors(i,n).normalize(),c.clearRect(0,0,h,h),c.save(),c.beginPath(),c.arc(u,u,d,0,Math.PI*2),c.fillStyle="rgba(236, 244, 250, 0.88)",c.fill(),c.clip();const _=L=>{const E=n.angleTo(this.tmp.copy(L).normalize())*se;this.tmp.copy(L).sub(e),this.tmp.addScaledVector(n,-this.tmp.dot(n));const R=this.tmp.length()||1,P=this.tmp.dot(this.right)/R*E,b=this.tmp.dot(i)/R*E;return[u+P*f,u-b*f,E]},[g,m,p]=_(this.world.bed.obj.position);p<Oi+25&&(c.beginPath(),c.arc(g,m,21*f,0,Math.PI*2),c.arc(g,m,7*f,0,Math.PI*2,!0),c.fillStyle="rgba(76, 140, 92, 0.28)",c.fill());const T=(L,E,R)=>{const[P,b,y]=_(L);y>Oi||(c.beginPath(),c.arc(P,b,R,0,Math.PI*2),c.fillStyle=E,c.fill())};for(const L of this.world.sticks)L.obj.visible&&T(L.pos,"#8a5a2b",2.4);for(const L of this.world.cans)L.obj.visible&&T(L.pos,"#d8434e",2.2);for(const L of this.world.bins)T(L.pos,"#6b7685",2.6);for(const L of this.world.folk.walkers)L.obj.visible&&T(L.obj.position,"#3f6fb5",2.4);for(const L of a)T(L.pos,L.color,3.2);c.textAlign="center",c.textBaseline="middle";const S=this.world.fire,v=[...this.landmarks];this.world.cabin.obj.visible&&v.push({pos:this.world.cabin.obj.position,icon:"🏡",size:17});for(const L of l)v.push({pos:L.pos,icon:L.icon,size:14});for(const L of v){const[E,R,P]=_(L.pos);P>Oi+2||(c.font=`${L.size}px sans-serif`,c.fillText(L.icon,E,R))}{const[L,E,R]=_(S.pos),P=R>Oi-6,b=Math.atan2(E-u,L-u),y=P?u+Math.cos(b)*(d-11):L,I=P?u+Math.sin(b)*(d-11):E,B=.5+.5*Math.sin(this.time*4);if(o>0){const z=c.createRadialGradient(y,I,0,y,I,10+o*(8+B*6));z.addColorStop(0,`rgba(255, 150, 40, ${.35+o*.45})`),z.addColorStop(1,"rgba(255, 150, 40, 0)"),c.fillStyle=z,c.beginPath(),c.arc(y,I,30,0,Math.PI*2),c.fill()}c.font=`${Math.round(14+o*6)}px sans-serif`,c.fillText(S.flame.visible?"🔥":"🪵",y,I)}if(s){const[L,E,R]=_(s),P=.5+.5*Math.sin(this.time*5);if(c.lineWidth=2.5,c.strokeStyle="#e8a400",R<Oi-4)c.beginPath(),c.arc(L,E,7+P*4,0,Math.PI*2),c.stroke();else{const b=Math.atan2(E-u,L-u);c.save(),c.translate(u+Math.cos(b)*(d-9),u+Math.sin(b)*(d-9)),c.rotate(b),c.beginPath(),c.moveTo(8,0),c.lineTo(-5,-7),c.lineTo(-5,7),c.closePath(),c.fillStyle=`rgba(232, 164, 0, ${.75+P*.25})`,c.fill(),c.restore()}}c.restore(),c.font="16px sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("🎅",u,u),c.beginPath(),c.moveTo(u,u-15),c.lineTo(u-4,u-10),c.lineTo(u+4,u-10),c.closePath(),c.fillStyle="#d62f3a",c.fill(),c.beginPath(),c.arc(u,u,d,0,Math.PI*2),c.lineWidth=3,c.strokeStyle="rgba(255, 248, 239, 0.95)",c.stroke()}}const Gy=[[1,2.6,"Zzz…"],[2.8,4,"Hm…? Huh?"],[5.8,7.2,"Ugh… my head."],[7.3,9,"Brrr! Where are my CLOTHES?!"],[9.1,10.9,"Oh no… I bet everything…"],[11,12.4,"Ho ho… hobo."]],Vy=12.8,Wy=new Xe().setFromRotationMatrix(new Et().makeBasis(new w(-1,0,0),new w(0,0,1),new w(0,1,0))),Xy=new w(0,.3,-.8),jy=new w(0,.3,1),Ki=new w(0,0,1.75),uh={pos:new w(-2,1,2.4),look:new w(0,.4,.8)},dh={pos:new w(2.4,2,5.4),look:new w(0,1.1,1.75)};function fe(r,t,e){return pe.smoothstep(r,t,e)}class qy{constructor(t,e,n,i){C(this,"t",0);C(this,"snoreAt",.6);C(this,"bubble",document.getElementById("bubble"));C(this,"skip",document.getElementById("skip"));C(this,"box");C(this,"boxQuat",new Xe);C(this,"boxUp",new w);C(this,"endQuat",new Xe);C(this,"lastLine","");C(this,"done",!1);this.player=t,this.camera=n,this.audio=i,this.box=e.bed.obj,this.box.updateMatrixWorld(!0),this.box.getWorldQuaternion(this.boxQuat),this.boxUp.set(0,1,0).applyQuaternion(this.boxQuat);const s=this.box.localToWorld(Ki.clone()),o=s.clone().normalize();Yi(o,Rn(e.depot.pos.clone().sub(s),o),this.endQuat);const a=document.getElementById("fade");document.getElementById("fade-text").textContent="",a.style.transition="none",a.classList.add("on"),a.offsetWidth,a.style.transition="",setTimeout(()=>a.classList.remove("on"),60),this.skip.classList.remove("hidden"),this.update(0)}get standWorld(){return this.box.localToWorld(Ki.clone())}finish(){if(this.done)return;this.done=!0,this.bubble.classList.add("hidden"),this.skip.classList.add("hidden");const t=this.player;t.santa.rotation.set(0,0,0),t.head.rotation.set(0,0,0),t.armR.rotation.set(0,0,0),t.armL.rotation.set(0,0,0)}update(t){var L;if(this.done)return;this.t+=t;const e=this.t,n=this.player,i=Xy.clone().lerp(jy,fe(e,4,4.9)).lerp(Ki,fe(e,4.9,5.7)),s=Wy.clone().slerp(new Xe,fe(e,4.9,5.7));n.root.position.copy(this.box.localToWorld(i)),n.root.quaternion.copy(this.boxQuat).multiply(s),e>11&&n.root.quaternion.slerp(this.endQuat,fe(e,11,12.4));const o=1-fe(e,2.6,2.9);n.santa.position.set(0,Math.sin(e*2.2)*.02*o,0);const a=fe(e,4,4.2)*(1-fe(e,4.8,5)),l=fe(e,5.7,6)*(1-fe(e,7,7.4));n.santa.rotation.set(0,Math.sin(e*16)*.18*a,Math.sin(e*3.2)*.1*l);const c=fe(e,4.9,5.3)*(1-fe(e,5.3,5.8));n.legL.rotation.x=-.9*c,n.legR.rotation.x=-.7*c;const h=Math.exp(-((e-2.85)**2)/.01),u=Math.sin((e-3)*3.5)*.6*fe(e,3,3.2)*(1-fe(e,3.8,4)),d=Math.sin((e-7.3)*2.4)*.7*fe(e,7.3,7.6)*(1-fe(e,8.6,9)),f=fe(e,9.1,9.6)*(1-fe(e,10.9,11.3));n.head.rotation.set(-.35*h+.45*f,u+d,Math.sin(e*3.2)*.12*l);const _=fe(e,7.3,7.6)*(1-fe(e,10.8,11.2)),g=fe(e,5.8,6.1)*(1-fe(e,7,7.3)),m=Math.sin(e*40)*.06*_;n.armR.rotation.set(-1.25*_,0,-.55*_+m),n.armL.rotation.set(-2.5*g-1.25*_,0,Math.sin(e*9)*.1*g+.55*_-m),n.santa.rotation.z+=Math.sin(e*37)*.025*_;const p=fe(e,4,6),T=uh.pos.clone().lerp(dh.pos,p),S=uh.look.clone().lerp(dh.look,p);this.camera.position.copy(this.box.localToWorld(T)),this.camera.up.copy(this.boxUp),this.camera.lookAt(this.box.localToWorld(S)),e>this.snoreAt&&e<2.6&&(this.audio.snore(),this.snoreAt=e+1.6);const v=((L=Gy.find(([E,R])=>e>=E&&e<R))==null?void 0:L[2])??"";v!==this.lastLine&&(this.lastLine=v,this.bubble.textContent=v,this.bubble.classList.toggle("hidden",!v),v.startsWith("Oh no")&&this.audio.bad()),v&&this.placeBubble(),e>=Vy&&this.finish()}placeBubble(){this.player.root.updateMatrixWorld(!0);const t=this.player.head.localToWorld(new w(0,.75,0)).project(this.camera),e=(t.x*.5+.5)*innerWidth,n=(-t.y*.5+.5)*innerHeight;this.bubble.style.left=`${e}px`,this.bubble.style.top=`${n}px`}}const $y=new vt("#d4dce6"),fh=new vt("#8fd0f2"),ph=new vt("#f4a58a"),Yy=new vt("#141a3a"),mh=new vt("#fff1dc"),Ky=new vt("#9fb4ff"),zo=900,Ho=22;class Zy{constructor(t){C(this,"night",0);C(this,"storm",0);C(this,"sun",new hu(mh,2));C(this,"hemi",new cu("#dff2ff","#6d7aa8",1));C(this,"stars");C(this,"snow");C(this,"snowPos");C(this,"color",new vt);C(this,"fog");C(this,"snowSeeded");C(this,"gust",new w);this.scene=t,this.fog=new $a(fh.clone(),35,95),t.fog=this.fog,t.background=new vt,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=e.bottom=-18,e.right=e.top=18,e.near=1,e.far=70,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.03,t.add(this.sun,this.sun.target,this.hemi);const n=new Float32Array(700*3);for(let o=0;o<700;o++){const a=new w().randomDirection().multiplyScalar(260);n.set([a.x,a.y,a.z],o*3)}const i=new Ie;i.setAttribute("position",new Ae(n,3)),this.stars=new La(i,new Hr({color:"#fff6d8",size:1.6,sizeAttenuation:!0,transparent:!0,fog:!1,depthWrite:!1})),this.stars.frustumCulled=!1,t.add(this.stars),this.snowPos=new Float32Array(zo*3);const s=new Ie;s.setAttribute("position",new Ae(this.snowPos,3)),this.snow=new La(s,new Hr({color:"#ffffff",size:.16,map:Jy(),transparent:!0,opacity:.9,depthWrite:!1})),this.snow.frustumCulled=!1,t.add(this.snow),this.snowSeeded=!1}update(t,e,n,i){const s=n.clone().normalize(),o=Gs(s),a=(e-6)/12*Math.PI,l=Math.sin(a),c=pe.smoothstep(l,-.12,.3);this.night=1-c;const h=Math.exp(-((l/.22)**2))*.75;this.color.copy(Yy).lerp(fh,c).lerp(ph,h);const u=this.storm;this.color.lerp($y.clone().multiplyScalar(.35+.65*c),u*.8),this.scene.background.copy(this.color),this.fog.color.copy(this.color),this.fog.near=pe.lerp(35,4,u),this.fog.far=pe.lerp(95,28,u);const d=new w;c>.05?(d.copy(s).multiplyScalar(Math.max(l,.2)).addScaledVector(o,Math.cos(a)).normalize(),this.sun.color.copy(mh).lerp(ph,h*.6),this.sun.intensity=2.4*c*(1-.65*u)):(d.copy(s).multiplyScalar(.8).addScaledVector(o,-.4).normalize(),this.sun.color.copy(Ky),this.sun.intensity=.45),this.sun.position.copy(n).addScaledVector(d,30),this.sun.target.position.copy(n),this.sun.target.updateMatrixWorld(),this.hemi.position.copy(s),this.hemi.intensity=.55+1*c,this.hemi.color.set(c>.5?"#dff2ff":"#6f7fc4"),this.stars.position.copy(i.position),this.stars.material.opacity=this.night,this.updateSnow(t,n)}respawnFlake(t,e,n){const i=new w().randomDirection().multiplyScalar(Math.random()*Ho).add(e),s=i.clone().normalize(),o=n?Math.random()*14:10+Math.random()*6;i.copy(s).multiplyScalar(se+o),this.snowPos.set([i.x,i.y,i.z],t*3)}updateSnow(t,e){if(this.gust.copy(Gs(e.clone().normalize())),this.snow.material.size=.16+.08*this.storm,!this.snowSeeded){for(let s=0;s<zo;s++)this.respawnFlake(s,e,!0);this.snowSeeded=!0}const n=this.snowPos,i=new w;for(let s=0;s<zo;s++){i.set(n[s*3],n[s*3+1],n[s*3+2]);const o=i.length();i.multiplyScalar((o-(1.4+4*this.storm)*t)/o),i.x+=Math.sin(s*12.9+o)*.25*t,i.z+=Math.cos(s*7.3+o)*.25*t,this.storm>0&&i.addScaledVector(this.gust,this.storm*9*t),o<se-.5||i.distanceToSquared(e)>Ho*Ho*1.3?this.respawnFlake(s,e,o>=se-.5):n.set([i.x,i.y,i.z],s*3)}this.snow.geometry.attributes.position.needsUpdate=!0}}function Jy(){const r=document.createElement("canvas");r.width=r.height=32;const t=r.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,0.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32);const n=new su(r);return n.colorSpace=ve,n}class Qy{constructor(t){C(this,"throttle",0);C(this,"turn",0);C(this,"run",!1);C(this,"enabled");C(this,"root",document.getElementById("touch"));C(this,"base",document.getElementById("stick-base"));C(this,"knob",document.getElementById("stick-knob"));C(this,"stickId",null);C(this,"lookId",null);C(this,"lookX",0);C(this,"lookY",0);C(this,"lookDelta",{x:0,y:0});C(this,"ox",0);C(this,"oy",0);if(this.enabled="ontouchstart"in window||matchMedia("(pointer: coarse)").matches,!this.enabled)return;document.body.classList.add("touch");const e=document.getElementById("stick-zone");e.addEventListener("pointerdown",o=>{this.stickId===null&&(this.stickId=o.pointerId,e.setPointerCapture(o.pointerId),this.ox=o.clientX,this.oy=o.clientY,this.base.style.left=`${o.clientX}px`,this.base.style.top=`${o.clientY}px`,this.base.classList.add("on"),this.move(o.clientX,o.clientY))}),e.addEventListener("pointermove",o=>{o.pointerId===this.stickId&&this.move(o.clientX,o.clientY)});const n=o=>{o.pointerId===this.stickId&&(this.stickId=null,this.throttle=this.turn=0,this.run=!1,this.base.classList.remove("on"),this.knob.style.transform="translate(-50%, -50%)")};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n);const i=document.getElementById("look-zone");i.addEventListener("pointerdown",o=>{this.lookId===null&&(this.lookId=o.pointerId,i.setPointerCapture(o.pointerId),this.lookX=o.clientX,this.lookY=o.clientY)}),i.addEventListener("pointermove",o=>{o.pointerId===this.lookId&&(this.lookDelta.x+=o.clientX-this.lookX,this.lookDelta.y+=o.clientY-this.lookY,this.lookX=o.clientX,this.lookY=o.clientY)});const s=o=>{o.pointerId===this.lookId&&(this.lookId=null)};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),document.getElementById("prompt").addEventListener("pointerdown",o=>{o.preventDefault(),t()})}takeLook(){const t={...this.lookDelta};return this.lookDelta.x=this.lookDelta.y=0,t}show(t){this.enabled&&this.root.classList.toggle("hidden",!t)}move(t,e){let i=t-this.ox,s=e-this.oy;const o=Math.hypot(i,s);this.run=o>55*1.35,this.base.classList.toggle("running",this.run),o>55&&(i*=55/o,s*=55/o),this.knob.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${s}px))`;const a=l=>Math.abs(l)<.18?0:l;this.throttle=a(-s/55),this.turn=a(i/55)}}const tv=360,ev=24/tv,Bi=5,nv=30,Vn=12,ka="hohohobo.save.v2",Gi=[{id:"paper",name:"🧻 Paper-Bag Boots",price:3,desc:"Two grocery bags and some twine. Toes slightly less frozen."},{id:"sack",name:"🧻 Potato-Sack Trousers",price:8,desc:"Itchy, but they count as trousers. Barely."},{id:"poncho",name:"🧻 Bin-Bag Poncho",price:12,desc:"Keeps the wind off. Counts as a coat… if nobody looks closely."},{id:"cosy",name:"🧻 Tea-Cosy Hat",price:5,desc:"Knitted, stripy, has a spout hole. Warm ears!"},{id:"boots",name:"Boots",price:20,desc:"Your real boots. Warm, dry toes.",replaces:"paper"},{id:"pants",name:"Trousers",price:30,desc:"The red ones. Much less breezy.",replaces:"sack"},{id:"coat",name:"Red Coat",price:60,desc:"The famous coat (patched). Much warmer, and people tip a proper Santa.",replaces:"poncho"},{id:"hat",name:"Santa Hat",price:40,desc:"Your iconic hat. Warm, and carols pay more.",replaces:"cosy"},{id:"bag",name:"Sleeping Bag",price:80,desc:"Sleep snug even if the campfire dies overnight."},{id:"sleigh",name:"Sleigh",price:150,desc:"Parked at camp, ready for Christmas Eve. Its magic puts a spring in your step: you walk faster."},{id:"reindeer",name:"Reindeer",price:260,desc:"Your old friend, back at camp: you walk faster still, and deliveries pay 50% more.",needs:"sleigh"},{id:"cabin",name:"Cozy Cabin",price:500,desc:"Home sweet home. No more cold nights, and once everything's back you can sleep right through to Christmas Eve."}],gh=[{id:"lining",name:"Bubble-Wrap Lining",price:5,desc:"No more soggy box (and lost energy) in the morning. Cold nights cost less belly."},{id:"reflector",name:"Tin-Foil Fire Reflector",price:8,desc:"The fire burns a third slower, and its embers survive the night."},{id:"quilt",name:"Patchwork Quilt",price:12,desc:"Wake up snug, not stiff as a board. Even less belly lost at night."},{id:"tarp",name:"Tarp Roof",price:20,desc:"No more digging yourself out of the snow every morning. Blizzards too."}];function Rr(r){return Gi.some(t=>t.replaces===r.id)}function iv(r){return Math.min(14,3+Math.floor(r/2))}const Is=[5,9,13,17,21],ks=11,Fa=19;function sv(r,t){if(!Is.includes(r))return 0;const e=pe.smoothstep(t,ks-1,ks),n=1-pe.smoothstep(t,Fa,Fa+1);return Math.min(e,n)}const Go=15,zi=90,_h=[{name:"Gingerbread Cookie",price:3,desc:"+30 food",hunger:30,warmth:0,energy:0},{name:"Hot Cocoa",price:4,desc:"+15 food, +35 warmth",hunger:15,warmth:35,energy:0},{name:"Elf Espresso",price:5,desc:"+35 energy",hunger:0,warmth:5,energy:35},{name:"Turnip Soup",price:8,desc:"+60 food, +20 warmth, +10 energy",hunger:60,warmth:20,energy:10},{name:"Christmas Pudding",price:10,desc:"+40 food, +10 warmth, and a rounder belly",hunger:40,warmth:10,energy:0,weight:6},{name:"🎄 Gingerbread House",price:18,desc:"Eat the whole thing. +50 food, much rounder belly",hunger:50,warmth:0,energy:10,weight:9,feast:!0},{name:"🎄 Roast Goose",price:30,desc:"With all the trimmings. +80 food, +25 warmth, MUCH rounder",hunger:80,warmth:25,energy:10,weight:15,feast:!0}],yh=60,rv=[{icon:"🍬",text:"Half a candy cane. Only slightly licked.",line:"Minty. Mostly."},{icon:"🍰",text:"A cold fruitcake. It's always fruitcake.",line:"Indestructible. Like me."},{icon:"🥬",text:"Someone's leftover sprouts.",line:"Why do I do this to myself?"},{icon:"🍞",text:"A crust of stollen. Festive!",line:"Tastes like Christmas. And bin."},{icon:"🥒",text:"Three soggy chips and a pickle.",line:"The pickle was the good part."},{icon:"🍕",text:"A slice of pizza, frozen solid.",line:"Pizza-sicle! Crunchy."}],ov=[{icon:"🧦",text:"A single stripy sock.",take:"Sniff it",line:"…I regret everything."},{icon:"🐟",text:"A fish skeleton, grinning at you.",take:"Grin back",line:"We understand each other."},{icon:"💌",text:'A letter to Santa: "Please get your life together."',take:"Read it again",line:"Fair point, little one."},{icon:"🃏",text:"A playing card. The ace of spades.",take:"Stare at it",line:"If only I'd had you that night…"}],av={"Jingle Bells":"♪ Jingle bells, jingle bells… ♪","Deck the Halls":"♪ Deck the halls with boughs of holly… ♪","We Wish You a Merry Christmas":"♪ We wish you a merry Christmas… ♪","Joy to the World":"♪ Joy to the world… ♪"},vh=["A kind elf drops a coin in your cup.",'"Merry Christmas, mister!"',"Someone tosses you a coin. Bless them!","A little girl gives you a coin and a pat on the head.",'"Here you go, old timer."',"A snowman-shaped coin! Still counts."],xh=["A pony! A real one!","A sled that goes REALLY fast.","Can my brother be a cat?","A dinosaur. Just a small one.","Snow that tastes like ice cream!","A telescope, to see your workshop!","A drum kit. Mum said ask you.","That you get your sleigh back!","A puppy that never grows up.","Socks. …Just kidding! A robot!"],bh=["Ho ho ho! I'll see what I can do.","Have you been good this year?","Ho ho! Write it down for the elves!","Ooh, a fine wish!"],lv={underpants:["Sir! It's minus twenty!","Mummy, why is that man in his pants?","Nice knees, grandpa!","I'm calling someone. I don't know who.","Put. It. Away.","Is this an art thing?"],barefoot:["No shoes? In THIS snow?","Your toes are blue, mister.","Hope you like frostbite!"],paper:["Are those… shopping bags? On your feet?","Lovely shoes. Very… crinkly.","Rustle rustle, here comes Mr. Bags.","Paper boots? Bold choice in a blizzard.","My groceries came in those!"],sack:["Is he wearing a potato sack?","Itchy trousers, mate?","Nice sack. Very… roomy."],poncho:["Is that a bin bag?!","Taking yourself out with the rubbish?","Rubbish day is Tuesday, pal."],cosy:["Is that a TEA COSY on his head?","Someone's missing their teapot.","Cosy hat! …is that a tea cosy?"],suit:["Is that… SANTA?!","Looking sharp, Mr. Claus!","Ooh, someone's back on his feet!","Love the suit, Santa!"]},Mh=['An elf walks by: "Get a job, Claus!"',"A reindeer stares at you. Awkward.",`"Aren't you… no, can't be."`];function Sh(){return{coins:0,owned:[],warmth:80,hunger:70,energy:90,hours:8,day:1,sticks:0,fuel:60,won:!1,christmas:!1,weight:75,cans:0,jobsDone:0,jobsDay:1,foundBags:!1,eve:!1,shifts:{day:0,done:[],fish:0},chores:{...Dy},tours:{day:0,done:[]}}}function cv(){return!!localStorage.getItem(ka)}class hv{constructor(t,e,n,i,s){C(this,"s",Sh());C(this,"delivery",null);C(this,"busy",!1);C(this,"started",!1);C(this,"keys",new Set);C(this,"hud",new gy);C(this,"shopMenu",new _y);C(this,"audio",new py);C(this,"touch",new Qy(()=>this.interact()));C(this,"sky");C(this,"minimap");C(this,"favours");C(this,"beacon");C(this,"camDistance",8);C(this,"camUp",new w(0,1,0));C(this,"camFwd",new w(0,0,1));C(this,"camPitch",.42);C(this,"canvas",document.getElementById("game"));C(this,"elapsed",0);C(this,"current",null);C(this,"intro",null);C(this,"finale",null);C(this,"activity",null);C(this,"sayUntil",0);C(this,"findCard",document.getElementById("find"));C(this,"bubble",document.getElementById("bubble"));C(this,"kidBubble",document.getElementById("kid-bubble"));C(this,"folkBubble",document.getElementById("folk-bubble"));C(this,"remark",null);C(this,"nextRemark",20);C(this,"kids");C(this,"jobs");C(this,"chores");C(this,"tour");C(this,"carolKids",[]);C(this,"flashback",null);C(this,"mainScene");C(this,"toggleMute",()=>{});C(this,"driveOffFor",0);C(this,"tooHungryAt",0);C(this,"guideDt",0);this.camera=e,this.planet=n,this.world=i,this.player=s,this.mainScene=t,this.sky=new Zy(t),t.add(s.root),this.minimap=new Hy(document.getElementById("minimap"),i),this.kids=new Ly(n,t),this.favours=new Cy(i,n,t,{pay:(c,h,u)=>{this.s.coins+=c,u!=null&&u.hunger&&(this.s.hunger=ce(this.s.hunger+u.hunger)),u!=null&&u.warmth&&(this.s.warmth=ce(this.s.warmth+u.warmth)),this.audio.coin(),this.audio.elfVoice(!0),this.hud.toast(h,"good"),this.save()},say:c=>this.hud.toast(c),perform:(c,h,u)=>this.perform(c,h,u,"dig"),collider:(c,h,u)=>{if(u)this.world.colliders.push({pos:c.clone(),radius:h});else{const d=this.world.colliders.findIndex(f=>f.pos.distanceTo(c)<.01);d>=0&&this.world.colliders.splice(d,1)}}},this.kids);const o=this;this.jobs=new Iy(i,n,t,{get player(){return o.player},get day(){return o.s.day},get shifts(){return o.s.shifts},get hasTrousers(){return o.owns("pants")||o.owns("sack")},gain:c=>{c.coins&&(this.s.coins+=c.coins,this.hud.bump("coins")),c.hunger&&(this.s.hunger=ce(this.s.hunger+c.hunger)),c.cans&&(this.s.cans=Math.min(Vn,this.s.cans+c.cans)),this.save()},toast:(c,h)=>this.hud.toast(c,h),say:(c,h)=>this.say(c,h),offer:c=>{this.activity={kind:"rummage",until:this.elapsed,find:c,choosing:!1}},releaseMouse:()=>this.releaseMouse(),sound:c=>this.audio[c]()}),this.tour=new Fy(i,this.kids,{get player(){return o.player},get tours(){return o.s.tours},get day(){return o.s.day},get ready(){return o.owns("sleigh")&&o.owns("reindeer")&&o.fullSuit&&!o.christmasEve},get kidsAbout(){return o.kidsAbout},pay:c=>{this.s.coins+=c,this.audio.coin(),this.hud.bump("coins")},say:(c,h)=>this.say(c,h),toast:(c,h)=>this.hud.toast(c,h),bells:()=>this.audio.bells(),kidVoice:()=>this.audio.elfVoice(!0),merry:()=>this.audio.voice("merry",.8),wishBubble:(c,h)=>{if(!c)return this.kidBubble.classList.add("hidden");this.kidBubble.textContent=`"${h}"`,this.kidBubble.classList.remove("hidden"),this.placeOver(this.kidBubble,c.limbs.head,.6)},save:()=>this.save()}),this.chores=new Ny(i,this.kids,{get player(){return o.player},get chores(){return o.s.chores},owns:c=>this.owns(c),get fireLit(){return o.s.fuel>0},get fullSuit(){return o.fullSuit},gainEnergy:c=>this.s.energy=ce(this.s.energy+c),passTime:c=>this.s.hours+=c,say:(c,h)=>this.say(c,h),toast:(c,h)=>this.hud.toast(c,h),sound:c=>this.audio[c](),perform:(c,h,u,d,f)=>this.perform(c,h,u,d,f)}),i.folk.onStep=c=>this.audio.folkStep(1-this.player.pos.distanceTo(c)/12),this.beacon=new xe(new rs(.45,.45,yh,8,1,!0),new dn({color:"#ffd34e",transparent:!0,opacity:.35,depthWrite:!1,side:Ze,fog:!1})),this.beacon.visible=!1,t.add(this.beacon),this.bindInput(),this.findCard.addEventListener("pointerdown",()=>this.chooseFind(!0)),this.player.onStep=()=>this.audio.step();const a=document.getElementById("btn-mute"),l=()=>a.textContent=this.audio.muted?"🔇":"🔊";l(),a.addEventListener("click",()=>{this.audio.toggleMute(),l()}),this.toggleMute=()=>{this.audio.toggleMute(),l()},this.player.spawn(i.spawnDir,i.depot.pos),this.applyOwned(),this.resetCamera()}start(t){if(this.audio.unlock(),this.s=Sh(),t)try{Object.assign(this.s,JSON.parse(localStorage.getItem(ka)??"{}"))}catch{}this.delivery=null,this.player.setCarrying(!1),this.player.spawn(this.world.spawnDir,this.world.depot.pos),this.applyOwned(),t?(this.resetCamera(),this.begin(!0)):(this.s.hours=7.4,this.s.fuel=12,this.flashback=new xy(this.audio))}begin(t){this.started=!0,this.hud.show(),this.touch.show(!0),this.chores.sync(),t?this.hud.toast(`Welcome back! ${Uo(this.s.day)}.`):this.hud.toast("Rock bottom. Time to earn it all back before Christmas.")}get view(){return this.flashback?{scene:this.flashback.scene,camera:this.flashback.camera}:{scene:this.mainScene,camera:this.camera}}endIntro(){var e,n;if(!this.intro&&!this.flashback)return;(e=this.flashback)==null||e.finish(),this.flashback=null,(n=this.intro)==null||n.finish(),this.intro=null,document.getElementById("fade").classList.remove("on"),document.getElementById("skip").classList.add("hidden");const t=this.world.bed.obj.localToWorld(Ki.clone());this.player.spawn(t.normalize(),this.world.depot.pos),this.resetCamera(),this.begin(!1)}save(){localStorage.setItem(ka,JSON.stringify(this.s))}get dressed(){return(this.owns("pants")||this.owns("sack"))&&(this.owns("coat")||this.owns("poncho"))}get fullSuit(){return["boots","pants","coat","hat"].every(t=>this.owns(t))}get kidsAbout(){return this.sky.night<.55&&this.storm<.4}get covered(){return this.owns("coat")||this.owns("poncho")}christmasMissing(){const t=[];return["boots","pants","coat","hat"].every(e=>this.owns(e))||t.push("the full suit"),this.owns("sleigh")||t.push("the sleigh"),this.owns("reindeer")||t.push("the reindeer"),this.s.weight<zi&&t.push(`a round belly (${Math.round(this.s.weight)}/${zi})`),t}get christmasEve(){return this.s.day===24&&this.s.hours>=17&&!this.s.eve}startFinale(){this.busy||(this.busy=!0,this.stopActivity(),this.delivery&&(this.delivery=null,this.player.setCarrying(!1)),this.s.hours=Math.max(this.s.hours,22),this.tour.close(),this.tour.riding=!1,this.world.parkSleigh(!1,!1),this.player.setSleigh(!0),this.player.setReindeer(this.owns("reindeer")),this.finale=new zy(this.player,this.world,this.camera,this.audio,this.mainScene))}async endFinale(){const t=this.finale;if(!t)return;this.finale=null,t.finish(),this.player.setSleigh(!1),this.player.setReindeer(!1),this.world.parkSleigh(this.owns("sleigh"),this.owns("reindeer")),this.resetCamera();const e=this.s;e.eve=!0,e.christmas=!0,e.day=25,e.hours=9,this.save(),this.audio.voice("hohoho");const n=Gi.filter(i=>!Rr(i)&&!this.owns(i.id)).length;await this.hud.fade(`🎄 Merry Christmas! 🎄<br><small>Santa delivered a present to all ${t.total} homes.<br>From a cardboard box to Christmas Eve, the hard way. Ho ho ho!${n?"":"<br>And everything is back where it belongs."}<br><br>Thanks for playing Ho Ho Hobo</small>`,()=>{},6500),this.busy=!1}parcelsLeft(){return this.s.jobsDay!==this.s.day&&(this.s.jobsDay=this.s.day,this.s.jobsDone=0),iv(this.s.day)-this.s.jobsDone}owns(t){return this.s.owned.includes(t)}setWeight(t){this.s.weight=ce(t),this.player.setWeight(this.s.weight)}applyOwned(){this.player.setOutfit({boots:this.owns("boots"),pants:this.owns("pants"),coat:this.owns("coat"),hat:this.owns("hat"),paper:this.owns("paper"),sack:this.owns("sack"),poncho:this.owns("poncho"),cosy:this.owns("cosy")});const t=this.world.bed.obj;t.getObjectByName("Lining").visible=this.owns("lining"),t.getObjectByName("Quilt").visible=this.owns("quilt")&&!this.owns("bag"),t.getObjectByName("Tarp").visible=this.owns("tarp"),this.world.fire.reflector.visible=this.owns("reflector"),this.player.setWeight(this.s.weight),this.world.parkSleigh(this.owns("sleigh"),this.owns("reindeer")),this.world.sleepingBag.visible=this.owns("bag"),this.owns("cabin")&&this.world.showCabin()}bindInput(){addEventListener("keydown",t=>{var e;if(this.keys.add(t.code),this.intro||this.flashback){t.repeat||this.endIntro();return}if(this.finale){t.code==="Escape"&&!t.repeat&&this.endFinale();return}if(!(!this.started||t.repeat)&&!this.jobs.wrap.isOpen){if(this.shopMenu.isOpen){(t.code==="Escape"||t.code==="KeyE")&&this.shopMenu.close();const n=Number(t.key);n>=1&&n<=9&&this.shopMenu.press(n-1);return}(t.code==="KeyQ"||t.code==="Escape")&&((e=this.activity)==null?void 0:e.kind)==="rummage"&&this.activity.choosing&&this.chooseFind(!1),(t.code==="KeyE"||t.code==="Space")&&this.interact(),t.code==="KeyM"&&this.toggleMute()}}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("pointerdown",()=>(this.intro||this.flashback)&&this.endIntro()),addEventListener("blur",()=>this.keys.clear()),this.canvas.addEventListener("click",()=>{this.started&&!this.busy&&!this.shopMenu.isOpen&&!this.touch.enabled&&!document.pointerLockElement&&this.canvas.requestPointerLock()}),addEventListener("mousemove",t=>{document.pointerLockElement===this.canvas&&this.look(t.movementX,t.movementY)}),addEventListener("wheel",t=>{this.camDistance=pe.clamp(this.camDistance+Math.sign(t.deltaY)*.8,4.5,16)})}axis(t,e){return(e.some(n=>this.keys.has(n))?1:0)-(t.some(n=>this.keys.has(n))?1:0)}update(t){var n,i,s,o,a;this.elapsed+=t;const e=!this.started||this.busy||this.shopMenu.isOpen||this.jobs.wrap.isOpen;if(e)this.finale?(this.finale.update(t),this.finale.done&&this.endFinale()):this.flashback?(this.flashback.update(t),this.flashback.done&&(this.flashback=null,this.intro=new qy(this.player,this.world,this.camera,this.audio))):this.intro?(this.intro.update(t),this.intro.done&&this.endIntro()):this.player.update(t,null,0,[]);else{const l=this.player,c=this.axis(["ArrowRight"],["ArrowLeft"]);c&&this.camFwd.applyAxisAngle(l.up,c*2.2*t);const h=this.touch.takeLook();(h.x||h.y)&&this.look(h.x*1.6,h.y*1.6),Rn(this.camFwd,l.up);let u=pe.clamp(this.axis(["KeyS","ArrowDown"],["KeyW","ArrowUp"])+this.touch.throttle,-1,1);const d=this.tour.riding&&(this.keys.has("KeyS")||this.keys.has("ArrowDown"));d&&(u=Math.max(u,0)),l.braking=d;const f=pe.clamp(this.axis(["KeyA"],["KeyD"])+this.touch.turn,-1,1),_=new w().crossVectors(this.camFwd,l.up),g=this.camFwd.clone().multiplyScalar(u).addScaledVector(_,f);g.lengthSq()>1&&g.normalize();let m=g.lengthSq()>.0025;m&&(((n=this.activity)==null?void 0:n.kind)==="beg"||((i=this.activity)==null?void 0:i.kind)==="wishes"||((s=this.activity)==null?void 0:s.kind)==="warm")&&this.stopActivity(),m&&!this.activity&&this.jobs.seated&&this.jobs.standUp(),m&&((o=this.activity)==null?void 0:o.kind)==="rummage"&&this.activity.choosing&&this.chooseFind(!1),this.activity&&(m=!1);const p=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touch.run,T=this.s.hunger<10;p&&m&&T&&!this.player.riding&&this.elapsed>this.tooHungryAt&&(this.tooHungryAt=this.elapsed+12,this.say("Too hungry to run… need a bite.",1.8));const S=!this.player.riding&&m&&p&&this.s.energy>5&&!T;(this.chores.buried||this.chores.beingDugOut)&&(m=!1);const v=this.owns("reindeer")?1.35:this.owns("sleigh")?1.2:1;this.tour.open&&(this.driveOffFor=m?this.driveOffFor+t:0,this.driveOffFor>.7&&this.tour.close(),m=!1);const L=this.tour.riding?9.5:(S?7:4.2)*v*this.chores.speedFactor;this.player.update(t,m?g:null,L,this.world.colliders),this.s.hours+=t*ev,this.s.hours>=24&&(this.s.hours-=24,this.s.day++,this.s.day===25&&this.christmasMorning()),this.favours.refresh(this.s.day,this.s.day>=24),this.jobs.update(t),this.tour.update(t),this.tour.riding&&this.sleighPickup(),this.chores.update(t,((a=this.activity)==null?void 0:a.kind)==="warm"),this.tickSurvival(t,S&&Math.abs(this.player.speed)>1),this.updateActivity(),this.delivery&&(this.delivery.timeLeft-=t),this.respawnThings()}this.updateFire(t),this.audio.update(t,{night:this.sky.night,fireDistance:this.s.fuel>0?this.player.pos.distanceTo(this.world.fire.pos):1/0,ridingSpeed:this.player.riding&&!e?Math.abs(this.player.speed):0,storm:this.storm}),this.sky.storm=this.storm,this.sky.update(t,this.s.hours,this.player.pos,this.camera),this.world.folk.update(t,this.storm>.4?1:this.sky.night),this.kids.update(t),this.started&&this.updateRemarks(),this.started&&this.favours.update(t,this.player.pos),!this.intro&&!this.flashback&&!this.finale&&this.placeCamera(1-Math.exp(-t*14)),this.started&&(this.updateInteraction(),this.guideDt=t,this.updateGuide(),this.updateHud())}get storm(){return this.finale?0:sv(this.s.day,this.s.hours)}nearFire(){return this.s.fuel>0&&this.player.pos.distanceTo(this.world.fire.pos)<4.2}nearCabin(){return this.owns("cabin")&&this.player.pos.distanceTo(this.world.cabin.obj.position)<4.5}tickSurvival(t,e){var d,f;const n=this.s,i=this.sky.night,s=(_,g,m)=>this.owns(_)?m:this.owns(g)?m*.5:0,o=1.45-s("boots","paper",.12)-s("pants","sack",.15)-s("coat","poncho",.3)-s("hat","cosy",.13),a=1+(1-n.weight/100)*.5,l=((d=this.activity)==null?void 0:d.kind)==="beg"?1.3:1,c=1+1.3*this.storm;let h=(.6+1*i)*o*a*l*c;this.tour.riding&&(h*=.5),((f=this.activity)==null?void 0:f.kind)==="warm"?h=-18:this.nearFire()?h=-6:this.nearCabin()?h=-3:this.player.pos.distanceTo(this.world.food.obj.position)<3.5&&(h=-1.5),e&&h>0&&(h-=.7),n.warmth=ce(n.warmth-h*t),n.hunger=ce(n.hunger-(e?.5:.16)*t),n.energy=ce(n.energy-(e?.5:.22)*t);const u=1+this.storm*(this.owns("reflector")?.4:.8);n.fuel=ce(n.fuel-(this.owns("reflector")?.2:.3)*u*t),n.hunger<15&&this.setWeight(n.weight-.05*t),n.warmth<=0?this.collapse("Santa froze stiff"):n.hunger<=0?this.collapse("Santa fainted from hunger"):n.energy<=0&&this.collapse("Santa fell asleep in a snowdrift")}updateFire(t){const{flame:e,light:n}=this.world.fire,i=this.s.fuel>0;e.visible=i;const s=i?.45+this.s.fuel/100*.75:0,o=1+Math.sin(this.elapsed*13)*.06+Math.sin(this.elapsed*23.7)*.05;e.scale.set(s*(2-o),s*o,s*(2-o)),e.rotation.y+=t*1.5,n.intensity=i?(6+10*this.sky.night)*s*o:0}sleighPickup(){const t=this.player.pos;if(this.s.sticks<Bi)for(const e of this.world.sticks)e.obj.visible&&e.pos.distanceTo(t)<2.2&&this.pickSticks(e);if(this.s.cans<Vn)for(const e of this.world.cans)e.obj.visible&&e.pos.distanceTo(t)<2.2&&this.pickCan(e)}respawnThings(){for(const t of[...this.world.sticks,...this.world.cans])!t.obj.visible&&this.elapsed>=t.respawnAt&&(t.obj.visible=!0)}placeCamera(t){const e=this.player;Rn(this.camFwd,e.up);const n=this.camDistance,i=e.pos.clone().addScaledVector(e.up,1.4),s=i.clone().addScaledVector(this.camFwd,-Math.cos(this.camPitch)*n).addScaledVector(e.up,Math.sin(this.camPitch)*n);this.camera.position.lerp(s,t),this.camUp.lerp(e.up,t).normalize(),this.camera.up.copy(this.camUp),this.camera.lookAt(i)}resetCamera(){this.camFwd.copy(this.player.fwd),this.camPitch=.42,this.camUp.copy(this.player.up),this.placeCamera(1)}look(t,e){this.camFwd.applyAxisAngle(this.player.up,-t*.0025),this.camPitch=pe.clamp(this.camPitch+e*.0025,-.12,1.25)}releaseMouse(){document.pointerLockElement&&document.exitPointerLock()}actions(){var a;const t=this.world,e=this.s,n=[];if(this.tour.riding)return this.tour.open?[]:this.tour.actions();n.push(...this.tour.actions());const i=this.christmasEve&&this.christmasMissing().length===0,s=(e.hours>=19||e.hours<5||e.energy<35)&&!i,o=s?this.owns("bag")?"Crawl into your sleeping bag":"Sleep in your cardboard box":"Not sleepy yet (after 19:00)";if(this.chores.boxBlocked||n.push(i?{pos:t.bed.pos,radius:1.8,label:"Not tonight! It's Christmas Eve. To the Gift Depot!"}:s?{pos:t.bed.pos,radius:1.8,label:o,run:()=>this.sleep(!1),priority:2.5}:this.storm>.3?{pos:t.bed.pos,radius:1.8,label:"Crawl into the box and wait out the blizzard",run:()=>this.waitOutStorm(),priority:2.5}:{pos:t.bed.pos,radius:1.8,label:"Fix up your shelter",run:()=>this.openShelter()}),this.owns("cabin")&&(this.readyForEve?n.push({pos:t.cabin.pos,radius:2.2,label:"🎄 Sleep until Christmas Eve, then fly!",run:()=>this.skipToEve(),priority:1}):n.push({pos:t.cabin.pos,radius:2.2,label:s?"Sleep in your cozy cabin":"Your cabin (sleep after 19:00)",run:s?()=>this.sleep(!0):void 0})),e.sticks>0?n.push({pos:t.fire.pos,radius:2.4,label:`Add firewood (${e.sticks}) · 🔥 ${Math.ceil(e.fuel)}%`,run:()=>this.feedFire(),priority:10}):e.fuel>0?n.push({pos:t.fire.pos,radius:2.4,label:e.warmth<98?"Warm your hands by the fire":"Toasty warm already",run:e.warmth<98?()=>this.startWarming():void 0,priority:1}):n.push({pos:t.fire.pos,radius:2.4,label:"The fire is out. Find sticks!",priority:1}),e.sticks<Bi)for(const l of t.sticks)l.obj.visible&&n.push({pos:l.pos,radius:1.6,label:"Pick up sticks",run:()=>this.pickSticks(l)});if(e.cans<Vn)for(const l of t.cans)l.obj.visible&&n.push({pos:l.pos,radius:1.4,label:"Pick up the can",run:()=>this.pickCan(l)});e.cans>0&&n.push({pos:t.recycler.pos,radius:2,label:`Recycle ${e.cans} can${e.cans>1?"s":""} for 🪙 ${e.cans}`,run:()=>this.recycle()});for(const l of t.benches)this.fullSuit?n.push({pos:l.pos,radius:1.8,label:"🎅 Sit down and hear children's wishes",run:()=>this.startWishes(l)}):n.push({pos:l.pos,radius:1.8,label:"Sit down and beg for coins",run:()=>this.startBegging(l)});this.christmasEve||n.push(...this.favours.actions()),n.push(...this.jobs.actions()),n.push(...this.chores.actions());for(const l of t.houses)l.sungDay===e.day||((a=this.delivery)==null?void 0:a.house)===l||this.favours.asking(l)||n.push({pos:l.door,radius:1.8,label:`Sing a carol for ${l.family}`,run:()=>this.startSinging(l)});if(this.christmasEve){const l=this.christmasMissing();n.push(l.length?{pos:t.depot.pos,radius:2.4,label:`Christmas Eve! Still missing ${l.join(", ")}`}:{pos:t.depot.pos,radius:2.4,label:"Load every present: deliver Christmas! 🎅",run:()=>this.startFinale()})}else if(!this.delivery){const l=this.parcelsLeft();n.push(this.dressed?l<=0?{pos:t.depot.pos,radius:2.4,label:"No parcels left today. Come back tomorrow!"}:{pos:t.depot.pos,radius:2.4,label:`Pick up a delivery job (${l} left today)`,run:()=>this.takeDelivery()}:{pos:t.depot.pos,radius:2.4,label:'"Not in your underpants, mister!" (need trousers + a coat)'})}if(this.delivery){const l=this.delivery.house;n.push({pos:l.pos,radius:2.4,label:`Deliver the present to ${l.family}`,run:()=>this.deliver()})}n.push({pos:t.shop.pos,radius:2.4,label:"Browse the pawn shop",run:()=>this.openPawnShop()}),n.push({pos:t.food.pos,radius:2.2,label:"Buy something warm",run:()=>this.openFoodStand()});for(const l of t.bins){const c=this.elapsed>=l.readyAt;n.push({pos:l.pos,radius:1.6,label:c?"Rummage through the bin":"Picked clean, for now",run:c?()=>this.rummage(l):void 0})}return n}updateInteraction(){let t=null,e=1/0;const n=this.activity;if(this.chores.beingDugOut)t=null;else if(!n&&this.chores.buried)t=this.chores.buriedAction();else if((n==null?void 0:n.kind)==="beg"){const i=this.sky.night>.55?" · nobody's about at night":"";t={pos:this.player.pos,radius:1,label:`Begging… 🪙 ${n.earned} so far${i} (E to get up)`,run:()=>this.stopActivity()}}else if((n==null?void 0:n.kind)==="wishes"){const i=this.kidsAbout?"":" · the kids are home now";t={pos:this.player.pos,radius:1,label:`Hearing wishes… 🪙 ${n.earned}${i} (E to get up)`,run:()=>this.stopActivity()}}else if((n==null?void 0:n.kind)==="warm")t={pos:this.player.pos,radius:1,label:`Warming up… 🌡️ ${Math.round(this.s.warmth)}% (E or move to stop)`,run:()=>this.stopActivity()};else if(!n&&this.jobs.seated)t=this.jobs.seatedAction();else if(n)t=null;else if(!this.busy&&!this.shopMenu.isOpen)for(const i of this.actions()){if(this.sayUntil&&!i.run)continue;const s=this.player.pos.distanceTo(i.pos),o=s-(i.priority??0);s<i.radius&&o<e&&(t=i,e=o)}this.current=t,this.hud.setPrompt(t?t.label:null),t&&this.sayUntil&&!this.activity&&(this.sayUntil=this.elapsed)}interact(){var t,e,n;if(!this.busy){if(((t=this.activity)==null?void 0:t.kind)==="rummage"){this.activity.choosing&&this.chooseFind(!0);return}(n=(e=this.current)==null?void 0:e.run)==null||n.call(e)}}pickSticks(t){const e=Math.min(2+Math.floor(Math.random()*2),Bi-this.s.sticks);this.s.sticks+=e,t.obj.visible=!1,t.respawnAt=this.elapsed+70+Math.random()*40,this.hud.bump("sticks"),this.audio.pickup()}pickCan(t){this.s.cans++,t.obj.visible=!1,t.respawnAt=this.elapsed+180+Math.random()*120,this.audio.clank(),this.hud.bump("cans")}recycle(){const t=this.s.cans;this.s.cans=0,this.s.coins+=t,this.audio.clank(),setTimeout(()=>this.audio.coin(),300),this.hud.toast(`Clunk clunk… the Recycle-o-matic pays 🪙 ${t}!`,"good"),this.save()}startBegging(t){const e=t.obj.localToWorld(new w(0,0,.1)),n=t.obj.localToWorld(new w(0,0,2)).sub(e);this.player.placeAt(e,n),this.player.pose="sit",this.activity={kind:"beg",bench:t,nextRoll:this.elapsed+1,earned:0},this.hud.toast("You hold out your cup and look hopeful…")}perform(t,e,n,i,s){this.stopActivity(),this.player.placeAt(this.player.pos,n.clone().sub(this.player.pos)),this.player.pose=i,this.activity={kind:"perform",until:this.elapsed+t,text:e,then:s}}startWarming(){const t=this.world.fire.pos;this.player.placeAt(this.player.pos,t.clone().sub(this.player.pos)),this.player.pose="warm",this.activity={kind:"warm"},this.say(["Ahh… that's the stuff.","Toasty toes. Well, toes.","Ooh, warm warm warm."][Math.floor(Math.random()*3)],2)}startWishes(t){const e=t.obj.localToWorld(new w(0,0,.1)),n=t.obj.localToWorld(new w(0,0,2)).sub(e);this.player.placeAt(e,n),this.player.pose="grotto",this.activity={kind:"wishes",bench:t,nextKid:this.elapsed+1.5,earned:0,kid:null,from:new w,stage:"coming",stageUntil:0,wish:""},this.hud.toast(this.kidsAbout?"Santa's open for wishes! Ho ho ho!":"Ho ho… hmm. The kids are all in bed.")}updateWishes(t){const e=this.player.pos;if(!t.kid){if(this.elapsed<t.nextKid||!this.kidsAbout)return;const i=t.bench.obj.localToWorld(new w((Math.random()-.5)*10,0,7+Math.random()*3));t.from.copy(i);const s=this.kids.spawn(i,e);t.kid=s,t.stage="coming";const o=t.bench.obj.localToWorld(new w(0,0,1.05));this.kids.walkTo(s,o,()=>{t===this.activity&&(s.lookAt=e.clone(),this.kids.act(s,"wave",.8,e),t.stage="wish",t.wish=xh[Math.floor(Math.random()*xh.length)],t.stageUntil=this.elapsed+2.8,this.audio.elfVoice(!0))});return}const n=t.kid;if(t.stage==="wish"){if(this.kidBubble.textContent=`"${t.wish}"`,this.kidBubble.classList.remove("hidden"),this.placeOver(this.kidBubble,n.limbs.head,.6),this.elapsed<t.stageUntil)return;this.kidBubble.classList.add("hidden"),t.stage="reply",t.stageUntil=this.elapsed+2.4,this.player.waving=!0,this.say(bh[Math.floor(Math.random()*bh.length)],2.2),Math.random()<.25&&this.audio.voice("merry",.8)}else if(t.stage==="reply"&&this.elapsed>=t.stageUntil){this.player.waving=!1;const i=2+Math.floor(Math.random()*3);this.s.coins+=i,t.earned+=i,this.audio.coin(),this.hud.bump("coins"),this.hud.toast(`A grateful parent slips you 🪙 ${i}`,"good"),this.kids.act(n,"cheer",1.2,e),setTimeout(()=>this.kids.leave(n,t.from),1200),t.kid=null,t.nextKid=this.elapsed+4+Math.random()*4}}startSinging(t){const e=t.obj.position.clone().sub(t.door);if(this.player.placeAt(t.door,e),this.player.pose="sing",this.fullSuit&&this.kidsAbout){const s=new w().crossVectors(e,t.door.clone().normalize()).normalize();for(const o of[-1,1]){const a=this.kids.spawn(t.door.clone().addScaledVector(e.clone().normalize(),.6),t.door);this.carolKids.push(a),this.kids.walkTo(a,t.door.clone().addScaledVector(s,o*1.3).addScaledVector(e.clone().normalize(),-.9),()=>this.kids.act(a,"cheer",30,this.player.pos))}}const{title:n,seconds:i}=this.audio.singPhrase();this.activity={kind:"sing",house:t,until:this.elapsed+i+.4,title:n}}stopActivity(){const t=this.activity;if(t){if(this.activity=null,this.player.pose="none",this.bubble.classList.add("hidden"),this.findCard.classList.add("hidden"),this.kidBubble.classList.add("hidden"),this.player.waving=!1,(t.kind==="beg"||t.kind==="wishes")&&(this.player.placeAt(t.bench.pos,t.bench.obj.localToWorld(new w(0,0,3)).sub(t.bench.pos)),t.earned&&this.save()),t.kind==="wishes"&&t.kid){const e=t.kid;this.kids.act(e,"idle",0),this.kids.leave(e,t.from)}if(t.kind==="sing"){for(const e of this.carolKids)this.kids.act(e,"wave",1.5,this.player.pos),setTimeout(()=>this.kids.leave(e,t.house.obj.position),1500);this.carolKids=[]}}}updateActivity(){var o;const t=this.activity;if(!t){this.sayUntil&&(this.elapsed<this.sayUntil?this.placeOverHead(this.bubble):(this.sayUntil=0,this.bubble.classList.add("hidden")));return}if(t.kind==="wishes")return this.updateWishes(t);if(t.kind==="warm"){this.s.fuel<=0?(this.stopActivity(),this.say("The fire's gone out!")):this.s.warmth>=100&&(this.stopActivity(),this.say("Toasty! Ho ho."));return}if(t.kind==="perform"){this.bubble.textContent=t.text,this.bubble.classList.remove("hidden"),this.placeOverHead(this.bubble),this.elapsed>=t.until&&(this.stopActivity(),(o=t.then)==null||o.call(t));return}if(t.kind==="rummage"){if(!t.choosing){if(this.elapsed<t.until){this.bubble.textContent="*rummage rummage*",this.bubble.classList.remove("hidden"),this.placeOverHead(this.bubble);return}t.choosing=!0,this.player.pose==="dig"&&(this.player.pose="none"),this.bubble.classList.add("hidden");const a=t.find,l=c=>c.replace(/[&<>"]/g,h=>`&#${h.charCodeAt(0)};`);this.findCard.innerHTML=`<div class="find-icon">${a.icon}</div><div class="find-text">${l(a.text)}</div><div class="find-choices"><span><kbd>E</kbd>${l(a.take)}</span><span><kbd>Q</kbd>${l(a.leave)}</span></div>`,this.findCard.classList.remove("hidden"),this.audio.pickup()}this.placeOverHead(this.findCard);return}if(t.kind==="beg"){if(this.elapsed<t.nextRoll)return;t.nextRoll=this.elapsed+.5;const a=this.world.folk;for(const l of a.near(this.player.pos,4.5)){if(a.now-l.askedAt<25)continue;l.askedAt=a.now;const c=Math.random();if(c<.5*(this.covered?1:1.35)){a.pause(l,1.8,this.player.pos,!0),this.audio.elfVoice(!0);const h=Math.random()<.15?2:1;setTimeout(()=>{this.s.coins+=h,t.earned+=h,this.audio.coin(),this.hud.toast(`${vh[Math.floor(Math.random()*vh.length)]} +🪙 ${h}`,"good")},700)}else c>.85&&(a.pause(l,1.2,this.player.pos,!1),this.audio.elfVoice(!1),this.hud.toast(Mh[Math.floor(Math.random()*Mh.length)]))}return}if(this.bubble.textContent=av[t.title]??"♪ La la la… ♪",this.bubble.classList.remove("hidden"),this.placeOverHead(this.bubble),this.elapsed<t.until)return;const e=t.house;e.sungDay=this.s.day;const n=this.carolKids.length>0;if(this.stopActivity(),!this.covered&&Math.random()<.5){this.audio.slam(),this.hud.toast(`${e.family}: "Eek! Put some clothes on!" *SLAM*`,"bad");return}const i=this.s.hours>=16&&this.s.hours<21,s=1+Math.floor(Math.random()*3)+(this.owns("hat")?1:0)+(i?1:0)+(n?3:0);this.s.coins+=s,this.audio.coin(),n?(this.s.hunger=ce(this.s.hunger+15),this.hud.toast(`The kids won't stop dancing! ${e.family} give 🪙 ${s} and a cookie 🍪`,"good")):Math.random()<.3?(this.s.hunger=ce(this.s.hunger+15),this.hud.toast(`${e.family} loved it! +🪙 ${s} and a cookie 🍪`,"good")):this.hud.toast(`${e.family} loved it! +🪙 ${s}`,"good"),this.save()}feedFire(){const t=this.s.sticks,e=this.s.fuel;this.s.fuel=ce(this.s.fuel+t*nv),this.s.sticks=0,this.audio.whoosh(),this.hud.toast(e<=0?"The fire crackles back to life!":`Added ${t} sticks to the fire`,"good")}takeDelivery(){const t=this.world.houses.filter(s=>Er(s.pos,this.player.pos)>12),e=t[Math.floor(Math.random()*t.length)],n=Er(e.pos,this.player.pos);let i=Math.round(3+n*.1);this.owns("reindeer")&&(i=Math.round(i*1.5)),this.delivery={house:e,pay:i,timeLeft:n/4+6},this.s.jobsDone++,this.player.setCarrying(!0),this.audio.pickup(),this.hud.toast(`Deliver to ${e.family}: 🪙 ${i}.${this.owns("coat")?" Hurry for a tip!":""}`)}deliver(){const t=this.delivery;if(!t)return;const e=t.timeLeft>0&&this.owns("coat")?Math.max(1,Math.round(t.pay*.25)):0;this.s.coins+=t.pay+e,this.delivery=null,this.player.setCarrying(!1),Math.random()<.3&&this.audio.voice("merry"),setTimeout(()=>this.audio.coin(),750),this.hud.toast(e?`Ho ho ho! +🪙 ${t.pay} and a 🪙 ${e} tip for speed!`:`Delivered! +🪙 ${t.pay}`,"good"),this.save()}rummage(t){t.readyAt=this.elapsed+120,this.player.placeAt(this.player.pos,t.pos.clone().sub(this.player.pos)),this.player.pose="dig",this.audio.clank();const e=this.binFind();e.icon==="🧻"&&(e.onLeave=()=>t.readyAt=0),this.activity={kind:"rummage",until:this.elapsed+1.4,find:e,choosing:!1}}binFind(){const t=i=>i[Math.floor(Math.random()*i.length)];if(!this.s.foundBags&&!this.owns("paper")&&!this.owns("boots"))return{icon:"🧻",text:"Two paper bags and a bit of twine.",take:"Wear them as boots",leave:"Leave them",onTake:()=>{this.s.foundBags=!0,this.s.owned.push("paper"),this.applyOwned(),this.audio.pickup()},tookLine:"Snug as a bug in a… bag.",leftLine:"I'm Santa. I have standards. For now."};const e=Math.random();if(e<.45){const i=t(rv);return{icon:i.icon,text:i.text,take:"Eat it",leave:"Put it back",onTake:()=>{this.s.hunger=ce(this.s.hunger+18),this.audio.pickup()},tookLine:i.line,leftLine:"Not that hungry. Yet."}}if(e<.7&&this.s.cans<Vn){const i=Math.min(Vn-this.s.cans,1+Math.floor(Math.random()*2));return{icon:"🥫",text:`${i===1?"An empty can":"Two empty cans"}. Still a bit sticky.`,take:i===1?"Take it":"Take them",leave:"Leave it",onTake:()=>{this.s.cans+=i,this.hud.bump("cans"),this.audio.clank()},tookLine:"Every can counts!",leftLine:"Someone else's lucky day."}}if(e<.9){const i=1+Math.floor(Math.random()*3);return{icon:"🪙",text:`${i===1?"A coin":`${i} coins`} under a banana peel!`,take:"Grab it",leave:"Leave it",onTake:()=>{this.s.coins+=i,this.hud.bump("coins"),this.audio.coin()},tookLine:"Ho ho ho! Ka-ching!",leftLine:"Who leaves money in a bin?! …Me, apparently."}}const n=t(ov);return{icon:n.icon,text:n.text,take:n.take,leave:"Put it back",onTake:()=>{},tookLine:n.line,leftLine:"Back you go."}}chooseFind(t){var n,i,s,o;const e=this.activity;(e==null?void 0:e.kind)!=="rummage"||!e.choosing||(this.stopActivity(),t?e.find.onTake():(i=(n=e.find).onLeave)==null||i.call(n),(o=(s=e.find).after)==null||o.call(s),this.say(t?e.find.tookLine:e.find.leftLine),this.save())}say(t,e=2.6){this.sayUntil=this.elapsed+e,this.bubble.textContent=t,this.bubble.classList.remove("hidden"),this.placeOverHead(this.bubble)}placeOverHead(t){this.placeOver(t,this.player.head,.8)}placeOver(t,e,n){const i=e.localToWorld(new w(0,n,0)).project(this.camera);t.style.left=`${(i.x*.5+.5)*innerWidth}px`,t.style.top=`${(-i.y*.5+.5)*innerHeight}px`}pawnShelf(){return Gi.filter(t=>!Gi.some(e=>e.replaces===t.id&&this.owns(e.id)))}pawnEntries(){return this.pawnShelf().map(t=>({name:t.name,desc:t.desc,price:t.price,blocked:this.owns(t.id)?"Owned":t.needs&&!this.owns(t.needs)?`Needs ${Gi.find(e=>e.id===t.needs).name}`:null}))}openPawnShop(){this.releaseMouse(),this.shopMenu.open("Pawn Shop",'"Ah, Mr. Claus. Your things are all still here... for a price."',this.pawnEntries(),this.s.coins,t=>{const e=this.pawnShelf()[t];this.pawnEntries()[t].blocked||this.s.coins<e.price||(this.s.coins-=e.price,this.s.owned.push(e.id),this.applyOwned(),this.save(),this.audio.buy(),this.shopMenu.render(this.pawnEntries(),this.s.coins),e.id==="cabin"?(this.shopMenu.close(),this.win()):(this.hud.toast(Rr(e)?`Bought: ${e.name}`:`Got your ${e.name} back!`,"good"),this.fullSuit&&["boots","pants","coat","hat"].includes(e.id)&&(setTimeout(()=>this.hud.toast("You look like Santa again! The kids will want to meet you: try a bench, or a carol.","good"),1200),this.audio.voice("hohoho"))))})}openShelter(){this.releaseMouse();const t=()=>gh.map(n=>({name:n.name,desc:n.desc,price:n.price,blocked:this.owns(n.id)?"Done":null})),e=["lining","quilt","tarp"].filter(n=>this.owns(n)).length;this.shopMenu.open("Your Shelter",`"Home is where the box is." Box upgrades: ${e}/3. Sleep here after 19:00.`,t(),this.s.coins,n=>{const i=gh[n];t()[n].blocked||this.s.coins<i.price||(this.s.coins-=i.price,this.s.owned.push(i.id),this.applyOwned(),this.save(),this.audio.buy(),this.shopMenu.render(t(),this.s.coins),this.hud.toast(`${i.name} fitted. Cosy!`,"good"))})}openFoodStand(){this.releaseMouse();const t=()=>_h.map(e=>({name:e.name,desc:e.desc,price:e.price,blocked:"feast"in e&&this.s.day<Go?`Christmas menu from ${25-Go} days before Christmas`:null}));this.shopMenu.open("Cocoa & Cookies","Warm treats for cold paws.",t(),this.s.coins,e=>{const n=_h[e];if(this.s.coins<n.price||t()[e].blocked)return;this.s.coins-=n.price;const s=Math.max(0,this.s.hunger+n.hunger-100)*.2+(n.weight??0);this.s.hunger=ce(this.s.hunger+n.hunger),this.s.warmth=ce(this.s.warmth+n.warmth),n.warmth>0&&this.chores.thaw(),this.s.energy=ce(this.s.energy+n.energy),s>0&&this.setWeight(this.s.weight+s),this.hud.toast(s>=1?`Mmm, ${n.name.toLowerCase()}! Belly +${Math.round(s)} 🎅`:`Mmm, ${n.name.toLowerCase()}!`,"good"),this.audio.pickup(),this.shopMenu.render(t(),this.s.coins)})}async sleep(t){if(this.busy)return;this.busy=!0;const e=this.s,n=e.hours>=19||e.hours<5,i=n?e.hours>=19?24-e.hours+7:7-e.hours:4,s=e.fuel-i*(this.owns("reflector")?4:6),o=t||this.owns("bag")||s>0,a=["lining","quilt","tarp"].filter(u=>this.owns(u)).length,l=n?t?0:this.owns("bag")?1:Math.max(1,(o?4:9)-a*(o?1:2)):0;this.audio.lullaby();const c=Uo(e.hours>=19?e.day+1:e.day),h=n?`Zzz…<br><small>${c}</small>`:"A quick nap… Zzz";if(await this.hud.fade(h,()=>{e.hours+=i,e.hours>=24&&(e.hours-=24,e.day++),e.fuel=ce(this.owns("reflector")?Math.max(s,10):s),e.hunger=ce(e.hunger-i*2.5,5),e.energy=n?100:ce(e.energy+50),e.warmth=o?Math.max(e.warmth,t||this.owns("bag")?100:75+a*7):ce(e.warmth-30+a*8,10),this.setWeight(e.weight-l),this.save()}),this.busy=!1,e.day===25&&!e.christmas){await this.christmasMorning();return}n&&!t&&(this.owns("tarp")||this.player.spawn(this.world.bed.obj.localToWorld(Ki.clone()).normalize(),this.world.fire.pos),this.chores.morning(e.day,Is.includes(e.day-1)),this.save()),o||(this.hud.toast(this.owns("reflector")?"The fire burned low, but the reflector kept the embers glowing.":"Brr! The fire went out in the night.","bad"),this.audio.bad()),l>=3?setTimeout(()=>this.hud.toast(`A cold night… Santa got a bit thinner (belly -${l}). Must eat up before Christmas!`,"bad"),900):n&&this.hud.toast(t?"What a lovely night's sleep.":"Rise and shine, Santa!","good"),n&&Is.includes(e.day+1)&&setTimeout(()=>this.hud.toast('🌨️ An elf shouts: "Blizzard tomorrow afternoon! Stock up on firewood!"',"bad"),1800),n&&Is.includes(e.day)&&setTimeout(()=>this.hud.toast(`🌨️ Blizzard today from ${ks}:00. Find shelter!`,"bad"),1800)}async waitOutStorm(){if(this.busy)return;this.busy=!0;const t=this.s,e=Fa+1,n=Math.max(0,e-t.hours),i=["lining","quilt","tarp"].filter(o=>this.owns(o)).length+(this.owns("bag")?2:0),s=Math.max(0,3-i);this.audio.snore(),await this.hud.fade("The wind howls…<br><small>Huddled in the box until the storm passes</small>",()=>{t.hours=e,t.hunger=ce(t.hunger-n*2.5,5),t.energy=ce(t.energy+n*6),t.fuel=ce(t.fuel-n*8),t.warmth=ce(35+i*13),this.setWeight(t.weight-s),this.save()}),this.busy=!1,this.owns("tarp")||(this.player.spawn(this.world.bed.obj.localToWorld(Ki.clone()).normalize(),this.world.fire.pos),this.chores.morning(t.day,!0),this.save()),this.hud.toast(s?`The storm passed. A chilly wait… (belly -${s})`:"The storm passed. Snug as a bug in that box!",s?"bad":"good")}async collapse(t){if(this.busy)return;this.busy=!0;const e=Math.ceil(this.s.coins/2);this.stopActivity(),this.tour.riding&&this.tour.park(),this.audio.bad(),await this.hud.fade(`${t}…<br><small>A passing elf dragged him back to camp.</small>`,()=>{this.s.coins-=e,this.setWeight(this.s.weight-5),this.s.warmth=Math.max(this.s.warmth,50),this.s.hunger=Math.max(this.s.hunger,50),this.s.energy=Math.max(this.s.energy,50),this.s.hours=(this.s.hours+3)%24,this.delivery=null,this.player.setCarrying(!1),this.player.spawn(this.world.spawnDir,this.world.depot.pos),this.resetCamera(),this.save()}),this.busy=!1,e&&this.hud.toast(`Your pockets feel lighter. Lost 🪙 ${e}.`,"bad")}async christmasMorning(){if(this.s.christmas)return;for(;this.busy;)await new Promise(a=>setTimeout(a,200));this.busy=!0,this.s.christmas=!0,this.save();const t=Gi.filter(a=>!Rr(a)),e=t.filter(a=>this.owns(a.id)),n=t.filter(a=>!this.owns(a.id));this.audio.voice("hohoho");const i=this.s.weight,s=i>=zi?"And he's perfectly round. Ho ho ho!":i>=70?"The suit hangs a little loose this year.":"He's far too skinny… he'll fall right down the chimney!",o=n.length===0?`🎄 Merry Christmas! 🎄<br><small>Santa is home with everything back.<br>${s}</small>`:`🎄 Christmas morning 🎄<br><small>You got back ${e.length} of ${t.length}${e.length?": "+e.map(a=>a.name).join(", "):""}.<br>Still at the pawn shop: ${n.map(a=>a.name).join(", ")}.<br>${s}<br>Keep going, it's never too late!</small>`;await this.hud.fade(o,()=>{},4500),this.busy=!1}async win(){this.busy=!0,this.s.won=!0,this.save(),this.audio.voice("hohoho"),await this.hud.fade("🏠 You bought back your cabin! 🏠<br><small>Ho ho home!</small>",()=>{}),this.busy=!1;const t=this.christmasMissing();this.hud.toast(this.readyForEve?"Everything's back where it belongs! Sleep in the cabin to skip ahead to Christmas Eve. 🎄":`Your cabin is by the old campfire. Before Christmas Eve: ${t.join(", ")}.`,"good")}get readyForEve(){return!this.s.eve&&this.s.day<=24&&!this.christmasEve&&this.christmasMissing().length===0}async skipToEve(){if(this.busy)return;this.busy=!0,this.stopActivity(),this.audio.lullaby();const t=this.s;await this.hud.fade("Zzz… zzz…<br><small>Christmas Eve!</small>",()=>{t.day=24,t.hours=22,t.warmth=t.energy=100,t.hunger=Math.max(t.hunger,80),this.save()}),this.busy=!1,this.startFinale()}missions(){var f,_;const t=this.s,e=this.world,n=[...this.chores.missions()],i=this.owns("cabin")?e.cabin.pos:e.bed.pos,s=this.owns("bag")||this.owns("cabin");if(t.warmth<40){const g=this.player.pos,m=g.distanceTo(e.food.obj.position),p=t.fuel>0&&g.distanceTo(e.fire.pos)<=m;n.push({icon:"🥶",title:"Freezing!",detail:p?"Warm up by the campfire":t.fuel>0?"Warm up by the cocoa stand's urn, or have a hot cocoa":"Warm up at the cocoa stand, then bring sticks to relight the campfire",kind:"warn",pos:p?e.fire.pos:e.food.pos})}if(t.hunger<30&&n.push({icon:"🍪",title:"Hungry",detail:"Buy food at the stand or rummage in a bin",kind:"warn",pos:e.food.pos}),t.energy<25?n.push({icon:"🥱",title:"Exhausted",detail:"Get some sleep",kind:"warn",pos:i}):t.hours>=18&&t.fuel<40&&!s?n.push({icon:"🪵",title:"Night is coming",detail:`Stock the campfire with sticks (${t.sticks}/${Bi})`,kind:"warn",pos:t.sticks>0?e.fire.pos:void 0}):(t.hours>=21||t.hours<5)&&n.push({icon:"🌙",title:"Bedtime",detail:this.owns("cabin")?"Sleep in your cabin":"Sleep in your box by the fire",kind:"warn",pos:i}),t.day>=20&&!t.eve&&t.day<=24){const g=this.christmasMissing();n.push(this.christmasEve&&!g.length?{icon:"🛷",title:"Deliver Christmas!",detail:"Load every present at the Gift Depot",kind:"warn",pos:e.depot.pos}:{icon:"🛷",title:t.day===24?"Christmas Eve!":`Christmas Eve in ${24-t.day} day${24-t.day>1?"s":""}`,detail:g.length?`Still need: ${g.join(", ")}`:"Ready! Go to the Gift Depot after 17:00 on Christmas Eve",kind:"goal",progress:1-g.length/4})}this.storm>.05?n.unshift({icon:"🌨️",title:"Blizzard!",detail:"Bitter cold and the fire burns fast. Wait it out in your box, or stay by the fire",kind:"warn",pos:t.warmth<60?e.bed.pos:void 0}):Is.includes(t.day)&&t.hours<ks&&n.push({icon:"🌨️",title:`Blizzard at ${ks}:00`,detail:"Stock up on firewood and food, and be near camp",kind:"warn"});const a=this.player.pos,l=g=>g.reduce((m,p)=>!m||a.distanceTo(p.pos)<a.distanceTo(m.pos)?p:m,null);if(t.fuel<35&&!s&&!n.some(g=>g.icon==="🪵")){const g=l(e.sticks.filter(p=>p.obj.visible)),m=t.sticks>=2||!g;n.push({icon:"🔥",title:t.fuel>0?"The fire is dying!":"The fire is out!",detail:m?`Add your sticks (${t.sticks}) to the campfire`:`Gather sticks in the woods (${t.sticks}/${Bi})`,kind:"warn",pos:m?e.fire.pos:g.pos})}!this.owns("paper")&&!this.owns("boots")&&n.push({icon:"🦶",title:"Find something for your feet",detail:"Bare feet in the snow! Rummage through the old bin where the trail leaves the woods",kind:"job",pos:(f=l(e.bins))==null?void 0:f.pos});const c=this.dressed;if(t.cans>0){const g=t.cans>=Vn;n.push({icon:"🥫",title:`Cans: ${t.cans}/${Vn}`,detail:g?"Bag's full! Take them to the Recycle-o-matic":"🪙 1 each at the Recycle-o-matic in town",kind:"job",pos:g||!c&&t.cans>=6?e.recycler.pos:void 0})}if(!this.christmasEve)if(!c&&!this.delivery){const g=l(e.cans.filter(m=>m.obj.visible&&a.distanceTo(m.pos)<30));n.push({icon:"🪙",title:"Scrape together some coins",detail:"The depot wants trousers + a coat. Sing at doors, beg on a bench, collect cans, rummage bins",kind:"job",pos:(g==null?void 0:g.pos)??((_=l(e.benches))==null?void 0:_.pos)})}else if(this.delivery){const g=this.delivery,m=g.timeLeft>0?` · ⏱ ${Math.ceil(g.timeLeft)}s for a tip`:"",p=Math.round(Er(this.player.pos,g.house.pos));n.push({icon:"🎁",title:`Deliver to ${g.house.family}`,detail:`🪙 ${g.pay} · ${p} m${m}`,kind:"job",pos:g.house.pos})}else{const g=this.parcelsLeft();n.push(g>0?{icon:"📦",title:"Find work",detail:`Pick up a delivery at the Gift Depot (${g} left today)`,kind:"job",pos:e.depot.pos}:{icon:"📦",title:"Depot's out of parcels",detail:"Sing, beg or collect cans until tomorrow",kind:"job"})}this.christmasEve||n.push(...this.favours.missions());const h=this.pawnShelf().find(g=>!this.owns(g.id)&&(!g.needs||this.owns(g.needs)));if(h){const g=t.coins>=h.price;n.push({icon:"🎯",title:Rr(h)?`Buy: ${h.name}`:`Buy back: ${h.name}`,detail:g?"You can afford it! Visit the pawn shop":`🪙 ${t.coins} / ${h.price}`,kind:"goal",progress:Math.min(1,t.coins/h.price),pos:g?e.shop.pos:void 0})}else n.push({icon:"🏠",title:"Everything is back!",detail:"Ho ho ho! Enjoy the rest of December",kind:"goal"});t.day>=Go&&t.weight<zi?n.push({icon:"🎅",title:"Fatten up for Christmas!",detail:`Belly ${Math.round(t.weight)} / ${zi} by Christmas Eve · feast at the food stand, sleep warm`,kind:"goal",progress:t.weight/zi,pos:t.hunger<70?e.food.pos:void 0}):t.weight<45&&n.push({icon:"🦴",title:"Wasting away",detail:`Belly ${Math.round(t.weight)}% · skinny Santas freeze faster. Eat up, insulate the box`,kind:"warn"});const u=n.find(g=>g.kind==="goal"&&g.pos);u&&!this.delivery&&(n.splice(n.indexOf(u),1),n.splice(n.findIndex(g=>g.kind==="job"),0,u));const d=[...this.tour.missions(),...this.jobs.missions()];if(d.length){const g=n.findIndex(m=>m.kind!=="warn");n.splice(g<0?n.length:g,0,...d)}return n}updateGuide(){var s;const t=this.missions();this.hud.setMissions(t);const e=((s=t.find(o=>o.pos))==null?void 0:s.pos)??null,n=this.player,i=pe.clamp((60-this.s.warmth)/40,0,1);if(this.minimap.draw(this.guideDt,n.pos,n.up,this.camFwd,e,i,this.jobs.dots(),this.christmasEve?[]:[...this.favours.dots(),...this.tour.marks()]),this.beacon.visible=!!this.delivery,this.delivery){const o=this.delivery.house.pos.clone().normalize();this.beacon.position.copy(this.delivery.house.pos).addScaledVector(o,yh/2),this.beacon.quaternion.setFromUnitVectors(new w(0,1,0),o),this.beacon.material.opacity=.25+Math.sin(this.elapsed*3)*.1}}updateHud(){const t=this.s;this.hud.setStat("warmth",t.warmth),this.hud.setStat("hunger",t.hunger),this.hud.setStat("energy",t.energy),this.hud.setStat("belly",t.weight,50);const e=!this.touch.enabled&&!document.pointerLockElement&&!this.shopMenu.isOpen&&!this.busy;document.getElementById("look-hint").classList.toggle("hidden",!e),this.hud.setInfo(t.hours,my(t.day,t.hours)?Uo(t.day):null,t.coins,t.sticks,Bi),this.updateFireLabel(),this.updateDeliveryMarker();const n=document.getElementById("cans");n.textContent=`🥫 ${t.cans}/${Vn}`,n.classList.toggle("hidden",t.cans===0),document.getElementById("sticks").classList.toggle("hidden",t.sticks===0),document.getElementById("help").classList.toggle("hidden",this.elapsed>60)}updateDeliveryMarker(){const t=this.delivery;if(!t||this.busy)return this.hud.setDeliveryMarker(null);const e=t.house.pos,n=e.clone().normalize(),i=Math.round(Er(e,this.player.pos)),s=e.clone().addScaledVector(n,3.2),o=this.camera.position,a=s.clone().sub(o),l=pe.clamp(-o.dot(a)/a.lengthSq(),0,1),c=o.clone().addScaledVector(a,l).length()<se-.3,h=s.clone().project(this.camera);if(!c&&h.z<1&&Math.abs(h.x)<.92&&Math.abs(h.y)<.88)return this.hud.setDeliveryMarker({x:(h.x*.5+.5)*innerWidth,y:(-h.y*.5+.5)*innerHeight,angle:null,text:`${t.house.family} · ${i} m`});const u=this.player.up,d=e.clone().sub(this.player.pos);d.addScaledVector(u,-d.dot(u));const f=new w().crossVectors(this.camFwd,u),_=Math.atan2(d.dot(f),d.dot(this.camFwd)),g=innerWidth/2-90,m=innerHeight/2-95;this.hud.setDeliveryMarker({x:innerWidth/2+Math.sin(_)*g,y:innerHeight/2-Math.cos(_)*m,angle:_,text:`${i} m`})}outfitJokes(){if(this.fullSuit)return["suit"];const t=[];return!this.owns("pants")&&!this.owns("sack")&&!this.covered&&t.push("underpants"),this.owns("paper")&&!this.owns("boots")?t.push("paper"):this.owns("boots")||t.push("barefoot"),this.owns("sack")&&!this.owns("pants")&&t.push("sack"),this.owns("poncho")&&!this.owns("coat")&&t.push("poncho"),this.owns("cosy")&&!this.owns("hat")&&t.push("cosy"),t}updateRemarks(){const t=this.remark;if(t){if(this.elapsed<t.until&&t.walker.obj.visible){this.placeOver(this.folkBubble,t.walker.head,.55);return}this.folkBubble.classList.add("hidden"),this.remark=null}if(this.elapsed<this.nextRemark||this.activity||this.busy)return;this.nextRemark=this.elapsed+2;const e=this.world.folk,n=e.near(this.player.pos,4).find(a=>this.elapsed>a.remarkAt);if(!n||(n.remarkAt=this.elapsed+90,Math.random()>.35))return;const i=this.outfitJokes();if(!i.length)return;const s=Math.random()<.6?i[0]:i[Math.floor(Math.random()*i.length)],o=lv[s];e.pause(n,2.8,this.player.pos,!1),this.audio.elfVoice(s==="suit"),this.folkBubble.textContent=o[Math.floor(Math.random()*o.length)],this.folkBubble.classList.remove("hidden"),this.remark={walker:n,until:this.elapsed+2.8},this.placeOver(this.folkBubble,n.head,.55),this.nextRemark=this.elapsed+25+Math.random()*20}updateFireLabel(){const t=this.world.fire.pos;let e=null;if(!this.busy&&this.player.pos.distanceTo(t)<22){const n=t.clone().addScaledVector(t.clone().normalize(),1.6).project(this.camera);n.z<1&&Math.abs(n.x)<1.05&&Math.abs(n.y)<1.05&&(e={x:(n.x*.5+.5)*innerWidth,y:(-n.y*.5+.5)*innerHeight})}this.hud.setFireLabel(e,this.s.fuel)}get state(){return this.s}get planetRef(){return this.planet}}function ce(r,t=0){return Math.max(t,Math.min(100,r))}class uv{constructor(t){C(this,"root",new jn);C(this,"pos",new w);C(this,"up",new w(0,1,0));C(this,"fwd",new w(0,0,1));C(this,"speed",0);C(this,"onStep");C(this,"santa");C(this,"legL");C(this,"legR");C(this,"armL");C(this,"armR");C(this,"head");C(this,"body");C(this,"carried");C(this,"pose","none");C(this,"braking",!1);C(this,"holding",!1);C(this,"stiff",!1);C(this,"waving",!1);C(this,"cup");C(this,"girth",1);C(this,"heading",new w(0,0,1));C(this,"tmp",new w);C(this,"armBaseX");C(this,"sleigh");C(this,"reindeer");C(this,"phase",0);C(this,"lastSwing",0);C(this,"time",0);this.planet=t,this.santa=ne("santa");const e=n=>{const i=this.santa.getObjectByName(n);if(!i)throw new Error(`santa.glb is missing ${n}`);return i};this.legL=e("LegL"),this.legR=e("LegR"),this.armL=e("ArmL"),this.armR=e("ArmR"),this.head=e("Head"),this.body=e("Body"),this.armBaseX=this.armL.position.x,this.root.add(this.santa),this.carried=ne("present"),this.carried.scale.setScalar(.75),this.carried.position.set(0,.72,.42),this.carried.visible=!1,this.santa.add(this.carried),this.cup=ne("cup"),this.cup.position.set(.09,-.55,.02),this.cup.rotation.x=1,this.cup.visible=!1,this.armR.add(this.cup)}get riding(){return!!this.sleigh}get radius(){return this.sleigh?.9:.45}spawn(t,e){this.up.copy(t).normalize(),this.pos.copy(this.up).multiplyScalar(this.planet.radiusAt(this.up)),this.fwd.copy(e).sub(this.pos),Rn(this.fwd,this.up),this.heading.copy(this.fwd),this.speed=0,this.syncTransform()}placeAt(t,e){this.up.copy(t).normalize(),this.pos.copy(this.up).multiplyScalar(this.planet.radiusAt(this.up)),this.fwd.copy(e),Rn(this.fwd,this.up),this.heading.copy(this.fwd),this.speed=0,this.syncTransform()}flyFrame(t){this.time+=t,this.speed=8,this.animate(t)}setCarrying(t){this.carried.visible=t}setOutfit(t){Na(this.santa,t)}setWeight(t){this.girth=.8+.3*Math.max(0,Math.min(100,t))/100,this.armL.position.x=this.armBaseX*this.girth,this.armR.position.x=-this.armBaseX*this.girth}setSleigh(t){t&&!this.sleigh?(this.sleigh=ne("sleigh"),this.root.add(this.sleigh)):!t&&this.sleigh&&(this.root.remove(this.sleigh),this.sleigh=void 0)}setReindeer(t){t&&!this.reindeer?(this.reindeer=ne("reindeer"),this.reindeer.scale.setScalar(.9),this.reindeer.position.set(0,0,2),this.root.add(this.reindeer)):!t&&this.reindeer&&(this.root.remove(this.reindeer),this.reindeer=void 0)}update(t,e,n,i){this.time+=t;const s=e?Math.min(e.length(),1):0,o=this.sleigh&&this.braking,a=o?22:this.sleigh?s>.05?12:6:14;if(this.speed+=pe.clamp((o?0:s*n)-this.speed,-a*t,a*t),e&&s>.05){const l=Rn(e.clone(),this.up),c=this.fwd.angleTo(l);if(c>1e-4){const h=Math.sign(this.up.dot(this.tmp.crossVectors(this.fwd,l)))||1,u=this.sleigh?9:14;this.fwd.applyAxisAngle(this.up,h*Math.min(c,u*t))}this.heading.copy(l)}this.speed>.001&&(this.pos.addScaledVector(this.heading,this.speed*t),this.collide(i),this.up.copy(this.pos).normalize(),this.pos.copy(this.up).multiplyScalar(this.planet.radiusAt(this.up)),Rn(this.fwd,this.up),Rn(this.heading,this.up)),this.syncTransform(),this.animate(t)}collide(t){const e=new w;for(let n=0;n<4;n++){let i=!1;for(const s of t){e.copy(this.pos).sub(s.pos);const o=s.radius+this.radius;if(e.lengthSq()>(o+1)*(o+1))continue;e.addScaledVector(this.up,-e.dot(this.up));const a=e.length();a<o&&a>1e-4&&(this.pos.addScaledVector(e,(o-a)/a),i=!0)}if(!i)break}}syncTransform(){this.root.position.copy(this.pos),Yi(this.up,this.fwd,this.root.quaternion)}animate(t){var o;const e=Math.min(Math.abs(this.speed)/3,1);this.phase+=t*(4+Math.abs(this.speed)*2.2);const n=this.time,i=this.pose==="sit"||this.pose==="grotto"&&!this.sleigh||this.pose==="fish";if(this.sleigh&&(this.sleigh.visible=!i),this.reindeer&&(this.reindeer.visible=!i),this.cup.visible=this.pose==="sit",this.head.rotation.y=0,this.santa.rotation.x=0,this.pose==="dig")this.santa.position.set(0,0,0),this.santa.rotation.set(.55+Math.sin(n*7)*.05,0,Math.sin(n*5)*.06),this.legL.rotation.x=this.legR.rotation.x=-.25,this.armL.rotation.set(-1.5+Math.sin(n*12)*.45,0,.15),this.armR.rotation.set(-1.5-Math.sin(n*12)*.45,0,-.15);else if(i)this.santa.position.set(0,-.08,-.12),this.santa.rotation.z=0,this.legL.rotation.x=this.legR.rotation.x=-1.45,this.armL.rotation.set(-.35,0,0),this.armR.rotation.set(-1+Math.sin(n*1.7)*.06,0,0),this.head.rotation.y=Math.sin(n*.5)*.45,this.pose==="fish"&&(this.armL.rotation.set(-1.2,0,.12),this.armR.rotation.set(-1.2,0,-.12),this.head.rotation.y=0,this.santa.rotation.x=.12),this.pose==="grotto"&&(this.armL.rotation.set(-.9,0,.1),this.armR.rotation.set(this.waving?-2.6:-.9,0,this.waving?-.3+Math.sin(n*8)*.35:-.1),this.head.rotation.y=Math.sin(n*.7)*.2,this.santa.position.y+=Math.abs(Math.sin(n*2.5))*.015);else if(this.sleigh)this.santa.position.set(0,.12,-.3),this.legL.rotation.x=this.legR.rotation.x=-1.35,this.armL.rotation.set(-.6,0,0),this.armR.rotation.set(this.waving?-2.6:-.6,0,this.waving?-.3+Math.sin(n*8)*.35:0),this.santa.rotation.z=Math.sin(n*3)*.04*e,this.reindeer&&(this.reindeer.position.y=Math.abs(Math.sin(this.phase*.8))*.18*e,this.reindeer.rotation.x=Math.sin(this.phase*.8)*.06*e);else if(this.pose==="warm"){this.santa.position.set(0,0,0),this.santa.rotation.set(.12,0,0),this.legL.rotation.x=this.legR.rotation.x=0;const a=Math.sin(n*9)*.12*(Math.sin(n*.8)>.3?1:0);this.armL.rotation.set(-1.35,0,-.25+a),this.armR.rotation.set(-1.35,0,.25-a),this.santa.position.y=Math.abs(Math.sin(n*1.5))*.01}else if(this.pose==="sing")this.santa.position.set(0,Math.abs(Math.sin(n*4))*.04,0),this.santa.rotation.z=Math.sin(n*3)*.08,this.legL.rotation.x=this.legR.rotation.x=0,this.armL.rotation.set(-2.3+Math.sin(n*6)*.25,0,.35),this.armR.rotation.set(-2.3-Math.sin(n*6)*.25,0,-.35);else{const a=Math.sin(this.phase);e>.25&&Math.sign(a)!==Math.sign(this.lastSwing)&&((o=this.onStep)==null||o.call(this)),this.lastSwing=a;const l=a*(this.stiff?.25:.7)*e;this.legL.rotation.x=l,this.legR.rotation.x=-l;const c=this.carried.visible||this.holding;this.armL.rotation.set(c?-1.1:-l*.8,0,0),this.armR.rotation.set(c?-1.1:l*.8,0,0),this.santa.rotation.z=this.stiff?Math.sin(n*38)*.025:0,this.santa.position.set(0,Math.abs(Math.cos(this.phase))*.06*e,0)}const s=Math.sin(n*2)*.015;this.body.scale.set(this.girth+s,1-s*.5,this.girth+s),this.head.rotation.z=Math.sin(n*(this.pose==="sing"?3:1.3))*(this.pose==="sing"?.15:.05),this.head.rotation.x=Math.sin(n*.9)*.04}}const En=r=>document.getElementById(r);async function dv(){const r=En("game"),t=new L_({canvas:r,antialias:!0});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=wh,t.outputColorSpace=ve;const e=new Kh,n=new Pe(55,innerWidth/innerHeight,.1,600);addEventListener("resize",()=>{n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight)}),await dy(h=>En("loading-pct").textContent=`${Math.round(h*100)}%`);const i=new My(ne("planet")),s=new wy(i,e),o=new uv(i),a=new hv(e,n,i,s,o);Object.assign(window,{game:a,renderer:t}),En("loading").classList.add("hidden"),En("title-buttons").classList.remove("hidden"),cv()&&En("btn-continue").classList.remove("hidden");const l=h=>{En("title").classList.add("hidden"),a.start(h)};En("btn-continue").addEventListener("click",()=>l(!0)),En("btn-new").addEventListener("click",()=>l(!1));const c=new Ff;t.setAnimationLoop(()=>{const h=Math.min(c.getDelta(),.05);a.update(h);const u=a.view;t.render(u.scene,u.camera)})}dv().catch(r=>{console.error(r),En("loading").textContent=`Failed to load: ${r}`});
