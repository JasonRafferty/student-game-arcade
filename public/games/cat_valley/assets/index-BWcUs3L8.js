(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oa="170",iu=0,dc=1,su=2,Vl=1,Hl=2,Un=3,ei=0,qt=1,zt=2,Kn=0,Yi=1,fc=2,pc=3,mc=4,ru=5,ui=100,ou=101,au=102,cu=103,lu=104,hu=200,uu=201,du=202,fu=203,Io=204,Do=205,pu=206,mu=207,gu=208,xu=209,vu=210,_u=211,yu=212,Mu=213,wu=214,Uo=0,No=1,Fo=2,Ji=3,Oo=4,zo=5,ko=6,Bo=7,Wl=0,Su=1,bu=2,Qn=0,Tu=1,Eu=2,Au=3,Cu=4,Ru=5,Pu=6,ql=7,Xl=300,Ki=301,Qi=302,Go=303,Vo=304,Ir=306,es=1e3,mi=1001,Ho=1002,Qt=1003,Lu=1004,Bs=1005,wn=1006,Hr=1007,gi=1008,kn=1009,Yl=1010,$l=1011,Rs=1012,za=1013,vi=1014,Sn=1015,Us=1016,ka=1017,Ba=1018,ts=1020,Zl=35902,jl=1021,Jl=1022,gn=1023,Kl=1024,Ql=1025,$i=1026,ns=1027,Ga=1028,Va=1029,eh=1030,Ha=1031,Wa=1033,xr=33776,vr=33777,_r=33778,yr=33779,Wo=35840,qo=35841,Xo=35842,Yo=35843,$o=36196,Zo=37492,jo=37496,Jo=37808,Ko=37809,Qo=37810,ea=37811,ta=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,ca=37819,la=37820,ha=37821,Mr=36492,ua=36494,da=36495,th=36283,fa=36284,pa=36285,ma=36286,Iu=3200,Du=3201,nh=0,Uu=1,jn="",Dt="srgb",rs="srgb-linear",Dr="linear",lt="srgb",Ti=7680,gc=519,Nu=512,Fu=513,Ou=514,ih=515,zu=516,ku=517,Bu=518,Gu=519,ga=35044,xc="300 es",Fn=2e3,Sr=2001;class os{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wr=Math.PI/180,xa=180/Math.PI;function On(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Vu(i,e){return(i%e+e)%e}function qr(i,e,t){return(1-t)*i+t*e}function yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,s,r,o,a,c,l){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],_=s[1],y=s[4],v=s[7],I=s[2],E=s[5],P=s[8];return r[0]=o*x+a*_+c*I,r[3]=o*m+a*y+c*E,r[6]=o*d+a*v+c*P,r[1]=l*x+h*_+u*I,r[4]=l*m+h*y+u*E,r[7]=l*d+h*v+u*P,r[2]=f*x+p*_+g*I,r[5]=f*m+p*y+g*E,r[8]=f*d+p*v+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xr.makeScale(e,t)),this}rotate(e){return this.premultiply(Xr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new We;function sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){const i=br("canvas");return i.style.display="block",i}const vc={};function Ss(i){i in vc||(vc[i]=!0,console.warn(i))}function Wu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function qu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?Dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const _c=[.64,.33,.3,.6,.15,.06],yc=[.2126,.7152,.0722],Mc=[.3127,.329],wc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[rs]:{primaries:_c,whitePoint:Mc,transfer:Dr,toXYZ:wc,fromXYZ:Sc,luminanceCoefficients:yc,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:_c,whitePoint:Mc,transfer:lt,toXYZ:wc,fromXYZ:Sc,luminanceCoefficients:yc,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});let Ei;class Yu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=br("canvas")),Ei.width=e.width,Ei.height=e.height;const n=Ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $u=0;class rh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yr(s[o].image)):r.push(Yr(s[o]))}else r=Yr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zu=0;class kt extends os{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=mi,s=mi,r=wn,o=gi,a=gn,c=kn,l=kt.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=On(),this.name="",this.source=new rh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Xl;kt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,n=0,s=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,v=(p+1)/2,I=(d+1)/2,E=(h+f)/4,P=(u+x)/4,C=(g+m)/4;return y>v&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=P/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=C/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ju extends os{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new rh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends ju{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class oh extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ju extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a;const d=c*f+l*p+h*g+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const I=Math.sqrt(y),E=Math.atan2(I,d*_);m=Math.sin(m*E)/I,a=Math.sin(a*E)/I}const v=a*_;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){const I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $r.copy(this).projectOnVector(e),this.sub($r)}reflect(e){return this.sub($r.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new D,bc=new Ns;class wi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Vs.subVectors(this.max,us),Ai.subVectors(e.a,us),Ci.subVectors(e.b,us),Ri.subVectors(e.c,us),Hn.subVectors(Ci,Ai),Wn.subVectors(Ri,Ci),ii.subVectors(Ai,Ri);let t=[0,-Hn.z,Hn.y,0,-Wn.z,Wn.y,0,-ii.z,ii.y,Hn.z,0,-Hn.x,Wn.z,0,-Wn.x,ii.z,0,-ii.x,-Hn.y,Hn.x,0,-Wn.y,Wn.x,0,-ii.y,ii.x,0];return!Zr(t,Ai,Ci,Ri,Vs)||(t=[1,0,0,0,1,0,0,0,1],!Zr(t,Ai,Ci,Ri,Vs))?!1:(Hs.crossVectors(Hn,Wn),t=[Hs.x,Hs.y,Hs.z],Zr(t,Ai,Ci,Ri,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Cn=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,Gs=new wi,Ai=new D,Ci=new D,Ri=new D,Hn=new D,Wn=new D,ii=new D,us=new D,Vs=new D,Hs=new D,si=new D;function Zr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);const a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=e.dot(si),l=t.dot(si),h=n.dot(si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ku=new wi,ds=new D,jr=new D;class as{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ku.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(jr)),this.expandByPoint(ds.copy(e.center).sub(jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new D,Jr=new D,Ws=new D,qn=new D,Kr=new D,qs=new D,Qr=new D;class ah{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jr.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Jr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ws),a=qn.dot(this.direction),c=-qn.dot(Ws),l=qn.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jr).addScaledVector(Ws,f),p}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);const n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,s,r){Kr.subVectors(t,e),qs.subVectors(n,e),Qr.crossVectors(Kr,qs);let o=this.direction.dot(Qr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,e);const c=a*this.direction.dot(qs.crossVectors(qn,qs));if(c<0)return null;const l=a*this.direction.dot(Kr.cross(qn));if(l<0||c+l>o)return null;const h=-a*qn.dot(Qr);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class at{constructor(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),o=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qu,e,ed)}lookAt(e,t,n){const s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Xn.crossVectors(n,Zt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Xn.crossVectors(n,Zt)),Xn.normalize(),Xs.crossVectors(Zt,Xn),s[0]=Xn.x,s[4]=Xs.x,s[8]=Zt.x,s[1]=Xn.y,s[5]=Xs.y,s[9]=Zt.y,s[2]=Xn.z,s[6]=Xs.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],v=n[11],I=n[15],E=s[0],P=s[4],C=s[8],S=s[12],M=s[1],R=s[5],z=s[9],F=s[13],V=s[2],J=s[6],Y=s[10],W=s[14],G=s[3],oe=s[7],ce=s[11],ue=s[15];return r[0]=o*E+a*M+c*V+l*G,r[4]=o*P+a*R+c*J+l*oe,r[8]=o*C+a*z+c*Y+l*ce,r[12]=o*S+a*F+c*W+l*ue,r[1]=h*E+u*M+f*V+p*G,r[5]=h*P+u*R+f*J+p*oe,r[9]=h*C+u*z+f*Y+p*ce,r[13]=h*S+u*F+f*W+p*ue,r[2]=g*E+x*M+m*V+d*G,r[6]=g*P+x*R+m*J+d*oe,r[10]=g*C+x*z+m*Y+d*ce,r[14]=g*S+x*F+m*W+d*ue,r[3]=_*E+y*M+v*V+I*G,r[7]=_*P+y*R+v*J+I*oe,r[11]=_*C+y*z+v*Y+I*ce,r[15]=_*S+y*F+v*W+I*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+x*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,y=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,I=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,E=t*_+n*y+s*v+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return e[0]=_*P,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*P,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*P,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*P,e[4]=y*P,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*P,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*P,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*P,e[8]=v*P,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*P,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*d+t*a*d)*P,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*P,e[12]=I*P,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*P,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*P,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,_=c*l,y=c*h,v=c*u,I=n.x,E=n.y,P=n.z;return s[0]=(1-(x+d))*I,s[1]=(p+v)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+d))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+y)*P,s[9]=(m-_)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),a=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);const l=1/r,h=1/o,u=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Fn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let p,g;if(a===Fn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Sr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fn){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,p=(n+s)*h;let g,x;if(a===Fn)g=(o+r)*u,x=-2*u;else if(a===Sr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Pi=new D,pn=new at,Qu=new D(0,0,0),ed=new D(1,1,1),Xn=new D,Xs=new D,Zt=new D,Tc=new at,Ec=new Ns;class bn{constructor(e=0,t=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let td=0;const Ac=new D,Li=new Ns,Pn=new at,Ys=new D,fs=new D,nd=new D,id=new Ns,Cc=new D(1,0,0),Rc=new D(0,1,0),Pc=new D(0,0,1),Lc={type:"added"},sd={type:"removed"},Ii={type:"childadded",child:null},eo={type:"childremoved",child:null};class At extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new D,t=new bn,n=new Ns,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new We}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Rc,e)}rotateZ(e){return this.rotateOnAxis(Pc,e)}translateOnAxis(e,t){return Ac.copy(e).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Rc,e)}translateZ(e){return this.translateOnAxis(Pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(fs,Ys,this.up):Pn.lookAt(Ys,fs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Pn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}At.DEFAULT_UP=new D(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new D,Ln=new D,to=new D,In=new D,Di=new D,Ui=new D,Ic=new D,no=new D,io=new D,so=new D,ro=new yt,oo=new yt,ao=new yt;class cn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),Ln.subVectors(n,t),to.subVectors(e,t);const o=mn.dot(mn),a=mn.dot(Ln),c=mn.dot(to),l=Ln.dot(Ln),h=Ln.dot(to),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,In)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,In.x),c.addScaledVector(o,In.y),c.addScaledVector(a,In.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ro.setScalar(0),oo.setScalar(0),ao.setScalar(0),ro.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,n),ao.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ro,r.x),o.addScaledVector(oo,r.y),o.addScaledVector(ao,r.z),o}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),Ln.subVectors(e,t),mn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),mn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Di.subVectors(s,n),Ui.subVectors(r,n),no.subVectors(e,n);const c=Di.dot(no),l=Ui.dot(no);if(c<=0&&l<=0)return t.copy(n);io.subVectors(e,s);const h=Di.dot(io),u=Ui.dot(io);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Di,o);so.subVectors(e,r);const p=Di.dot(so),g=Ui.dot(so);if(g>=0&&p<=g)return t.copy(r);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ui,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ic.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Ic,a);const d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(Di,o).addScaledVector(Ui,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Vu(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=co(o,r,e+1/3),this.g=co(o,r,e),this.b=co(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=lh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Ke.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ut(Ot.r*255,0,255))*65536+Math.round(Ut(Ot.g*255,0,255))*256+Math.round(Ut(Ot.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Ot.copy(this),t);const n=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Dt){Ke.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,s=Ot.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL($s);const n=qr(Yn.h,$s.h,t),s=qr(Yn.s,$s.s,t),r=qr(Yn.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new qe;qe.NAMES=lh;let rd=0;class Si extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=On(),this.name="",this.blending=Yi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Do,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Do&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class on extends Si{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new D,Zs=new he;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ga,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ga&&(e.usage=this.usage),e}}class hh extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uh extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}let od=0;const tn=new at,lo=new At,Ni=new D,jt=new wi,ps=new wi,Pt=new D;class Lt extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sh(e)?uh:hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(jt.min,ps.min),jt.expandByPoint(Pt),Pt.addVectors(jt.max,ps.max),jt.expandByPoint(Pt)):(jt.expandByPoint(ps.min),jt.expandByPoint(ps.max))}jt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pt.fromBufferAttribute(a,l),c&&(Ni.fromBufferAttribute(e,l),Pt.add(Ni)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new D,c[C]=new D;const l=new D,h=new D,u=new D,f=new he,p=new he,g=new he,x=new D,m=new D;function d(C,S,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[S].add(x),a[M].add(x),c[C].add(m),c[S].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,S=_.length;C<S;++C){const M=_[C],R=M.start,z=M.count;for(let F=R,V=R+z;F<V;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const y=new D,v=new D,I=new D,E=new D;function P(C){I.fromBufferAttribute(s,C),E.copy(I);const S=a[C];y.copy(S),y.sub(I.multiplyScalar(I.dot(S))).normalize(),v.crossVectors(E,S);const R=v.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,S=_.length;C<S;++C){const M=_[C],R=M.start,z=M.count;for(let F=R,V=R+z;F<V;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dc=new at,ri=new ah,js=new as,Uc=new D,Js=new D,Ks=new D,Qs=new D,ho=new D,er=new D,Nc=new D,tr=new D;class Fe extends At{constructor(e=new Lt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ho.fromBufferAttribute(u,e),o?er.addScaledVector(ho,h):er.addScaledVector(ho.sub(t),h))}t.add(er)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(js.containsPoint(ri.origin)===!1&&(ri.intersectSphere(js,Uc)===null||ri.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Dc.copy(r).invert(),ri.copy(e.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,I=y;v<I;v+=3){const E=a.getX(v),P=a.getX(v+1),C=a.getX(v+2);s=nr(this,d,e,n,l,h,u,E,P,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=nr(this,o,e,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,I=y;v<I;v+=3){const E=v,P=v+1,C=v+2;s=nr(this,d,e,n,l,h,u,E,P,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=m,y=m+1,v=m+2;s=nr(this,o,e,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function ad(i,e,t,n,s,r,o,a){let c;if(e.side===qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ei,a),c===null)return null;tr.copy(a),tr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(tr);return l<t.near||l>t.far?null:{distance:l,point:tr.clone(),object:i}}function nr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Js),i.getVertexPosition(c,Ks),i.getVertexPosition(l,Qs);const h=ad(i,e,t,n,Js,Ks,Qs,Nc);if(h){const u=new D;cn.getBarycoord(Nc,Js,Ks,Qs,u),s&&(h.uv=cn.getInterpolatedAttribute(s,a,c,l,u,new he)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,c,l,u,new he)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};cn.getNormal(Js,Ks,Qs,f.normal),h.face=f,h.barycoord=u}return h}class Kt extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(x,m,d,_,y,v,I,E,P,C,S){const M=v/P,R=I/C,z=v/2,F=I/2,V=E/2,J=P+1,Y=C+1;let W=0,G=0;const oe=new D;for(let ce=0;ce<Y;ce++){const ue=ce*R-F;for(let Oe=0;Oe<J;Oe++){const Pe=Oe*M-z;oe[x]=Pe*_,oe[m]=ue*y,oe[d]=V,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[d]=E>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Oe/P),u.push(1-ce/C),W+=1}}for(let ce=0;ce<C;ce++)for(let ue=0;ue<P;ue++){const Oe=f+ue+J*ce,Pe=f+ue+J*(ce+1),B=f+(ue+1)+J*(ce+1),ie=f+(ue+1)+J*ce;c.push(Oe,Pe,ie),c.push(Pe,B,ie),G+=6}a.addGroup(p,G,S),p+=G,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function is(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){const e={};for(let t=0;t<i.length;t++){const n=is(i[t]);for(const s in n)e[s]=n[s]}return e}function cd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const ld={clone:is,merge:Vt};var hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Si{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=cd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fh extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new D,Fc=new he,Oc=new he;class an extends fh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Fc,Oc),t.subVectors(Oc,Fc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fi=-90,Oi=1;class dd extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Fi,Oi,e,t);s.layers=this.layers,this.add(s);const r=new an(Fi,Oi,e,t);r.layers=this.layers,this.add(r);const o=new an(Fi,Oi,e,t);o.layers=this.layers,this.add(o);const a=new an(Fi,Oi,e,t);a.layers=this.layers,this.add(a);const c=new an(Fi,Oi,e,t);c.layers=this.layers,this.add(c);const l=new an(Fi,Oi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ph extends kt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fd extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ph(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Kn});r.uniforms.tEquirect.value=t;const o=new Fe(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=wn),new dd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const uo=new D,pd=new D,md=new We;class li{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=uo.subVectors(n,t).cross(pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(uo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||md.getNormalMatrix(e),s=this.coplanarPoint(uo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new as,ir=new D;class qa{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-p,v-d).normalize(),n[1].setComponents(c+r,f+l,m+p,v+d).normalize(),n[2].setComponents(c+o,f+h,m+g,v+_).normalize(),n[3].setComponents(c-o,f-h,m-g,v-_).normalize(),n[4].setComponents(c-a,f-u,m-x,v-y).normalize(),t===Fn)n[5].setComponents(c+a,f+u,m+x,v+y).normalize();else if(t===Sr)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ir.x=s.normal.x>0?e.max.x:e.min.x,ir.y=s.normal.y>0?e.max.y:e.min.y,ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gd(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Jt extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const _=d*f-o;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const y=_+l*d,v=_+l*(d+1),I=_+1+l*(d+1),E=_+1+l*d;p.push(y,v,E),p.push(v,I,E)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.widthSegments,e.heightSegments)}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,_d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sd=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ld=`#ifdef USE_BUMPMAP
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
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
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mf=`PhysicalMaterial material;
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
#endif`,gf=`struct PhysicalMaterial {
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
}`,xf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Af=`#if defined( USE_POINTS_UV )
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
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,Uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,np=`float getShadowMask() {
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
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,up=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`#include <common>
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
}`,bp=`#if DEPTH_PACKING == 3200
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
}`,Tp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Dp=`#define LAMBERT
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
}`,Up=`#define LAMBERT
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
}`,Np=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,Op=`#define NORMAL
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
}`,zp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Wp=`#define TOON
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
}`,qp=`uniform float size;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:xd,alphahash_pars_fragment:vd,alphamap_fragment:_d,alphamap_pars_fragment:yd,alphatest_fragment:Md,alphatest_pars_fragment:wd,aomap_fragment:Sd,aomap_pars_fragment:bd,batching_pars_vertex:Td,batching_vertex:Ed,begin_vertex:Ad,beginnormal_vertex:Cd,bsdfs:Rd,iridescence_fragment:Pd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Nd,color_fragment:Fd,color_pars_fragment:Od,color_pars_vertex:zd,color_vertex:kd,common:Bd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Hd,displacementmap_vertex:Wd,emissivemap_fragment:qd,emissivemap_pars_fragment:Xd,colorspace_fragment:Yd,colorspace_pars_fragment:$d,envmap_fragment:Zd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:hf,envmap_vertex:Qd,fog_vertex:ef,fog_pars_vertex:tf,fog_fragment:nf,fog_pars_fragment:sf,gradientmap_pars_fragment:rf,lightmap_pars_fragment:of,lights_lambert_fragment:af,lights_lambert_pars_fragment:cf,lights_pars_begin:lf,lights_toon_fragment:uf,lights_toon_pars_fragment:df,lights_phong_fragment:ff,lights_phong_pars_fragment:pf,lights_physical_fragment:mf,lights_physical_pars_fragment:gf,lights_fragment_begin:xf,lights_fragment_maps:vf,lights_fragment_end:_f,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:wf,logdepthbuf_vertex:Sf,map_fragment:bf,map_pars_fragment:Tf,map_particle_fragment:Ef,map_particle_pars_fragment:Af,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Pf,morphcolor_vertex:Lf,morphnormal_vertex:If,morphtarget_pars_vertex:Df,morphtarget_vertex:Uf,normal_fragment_begin:Nf,normal_fragment_maps:Ff,normal_pars_fragment:Of,normal_pars_vertex:zf,normal_vertex:kf,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Wf,opaque_fragment:qf,packing:Xf,premultiplied_alpha_fragment:Yf,project_vertex:$f,dithering_fragment:Zf,dithering_pars_fragment:jf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:Qf,shadowmap_pars_vertex:ep,shadowmap_vertex:tp,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:sp,skinning_vertex:rp,skinnormal_vertex:op,specularmap_fragment:ap,specularmap_pars_fragment:cp,tonemapping_fragment:lp,tonemapping_pars_fragment:hp,transmission_fragment:up,transmission_pars_fragment:dp,uv_pars_fragment:fp,uv_pars_vertex:pp,uv_vertex:mp,worldpos_vertex:gp,background_vert:xp,background_frag:vp,backgroundCube_vert:_p,backgroundCube_frag:yp,cube_vert:Mp,cube_frag:wp,depth_vert:Sp,depth_frag:bp,distanceRGBA_vert:Tp,distanceRGBA_frag:Ep,equirect_vert:Ap,equirect_frag:Cp,linedashed_vert:Rp,linedashed_frag:Pp,meshbasic_vert:Lp,meshbasic_frag:Ip,meshlambert_vert:Dp,meshlambert_frag:Up,meshmatcap_vert:Np,meshmatcap_frag:Fp,meshnormal_vert:Op,meshnormal_frag:zp,meshphong_vert:kp,meshphong_frag:Bp,meshphysical_vert:Gp,meshphysical_frag:Vp,meshtoon_vert:Hp,meshtoon_frag:Wp,points_vert:qp,points_frag:Xp,shadow_vert:Yp,shadow_frag:$p,sprite_vert:Zp,sprite_frag:jp},me={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},_n={basic:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Vt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Vt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Vt([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Vt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Vt([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Vt([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Vt([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Vt([me.lights,me.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};_n.physical={uniforms:Vt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const sr={r:0,b:0,g:0},ai=new bn,Jp=new at;function Kp(i,e,t,n,s,r,o){const a=new qe(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1;const v=g(_);v===null?d(a,c):v&&v.isColor&&(d(v,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===Ir)?(h===void 0&&(h=new Fe(new Kt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:is(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(y.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(ai)),h.material.toneMapped=Ke.getTransfer(v.colorSpace)!==lt,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Fe(new Jt(2,2),new Bn({name:"BackgroundMaterial",uniforms:is(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,y){_.getRGB(sr,dh(i)),n.buffers.color.setClear(sr.r,sr.g,sr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:x,addToRenderList:m}}function Qp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(M,R,z,F,V){let J=!1;const Y=u(F,z,R);r!==Y&&(r=Y,l(r.object)),J=p(M,F,z,V),J&&g(M,F,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(M,R,z,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,z){const F=z.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let J=V[R.id];J===void 0&&(J={},V[R.id]=J);let Y=J[F];return Y===void 0&&(Y=f(c()),J[F]=Y),Y}function f(M){const R=[],z=[],F=[];for(let V=0;V<t;V++)R[V]=0,z[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:F,object:M,attributes:{},index:null}}function p(M,R,z,F){const V=r.attributes,J=R.attributes;let Y=0;const W=z.getAttributes();for(const G in W)if(W[G].location>=0){const ce=V[G];let ue=J[G];if(ue===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ce===void 0||ce.attribute!==ue||ue&&ce.data!==ue.data)return!0;Y++}return r.attributesNum!==Y||r.index!==F}function g(M,R,z,F){const V={},J=R.attributes;let Y=0;const W=z.getAttributes();for(const G in W)if(W[G].location>=0){let ce=J[G];ce===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor));const ue={};ue.attribute=ce,ce&&ce.data&&(ue.data=ce.data),V[G]=ue,Y++}r.attributes=V,r.attributesNum=Y,r.index=F}function x(){const M=r.newAttributes;for(let R=0,z=M.length;R<z;R++)M[R]=0}function m(M){d(M,0)}function d(M,R){const z=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),V[M]!==R&&(i.vertexAttribDivisor(M,R),V[M]=R)}function _(){const M=r.newAttributes,R=r.enabledAttributes;for(let z=0,F=R.length;z<F;z++)R[z]!==M[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function y(M,R,z,F,V,J,Y){Y===!0?i.vertexAttribIPointer(M,R,z,V,J):i.vertexAttribPointer(M,R,z,F,V,J)}function v(M,R,z,F){x();const V=F.attributes,J=z.getAttributes(),Y=R.defaultAttributeValues;for(const W in J){const G=J[W];if(G.location>=0){let oe=V[W];if(oe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){const ce=oe.normalized,ue=oe.itemSize,Oe=e.get(oe);if(Oe===void 0)continue;const Pe=Oe.buffer,B=Oe.type,ie=Oe.bytesPerElement,be=B===i.INT||B===i.UNSIGNED_INT||oe.gpuType===za;if(oe.isInterleavedBufferAttribute){const L=oe.data,$=L.stride,ee=oe.offset;if(L.isInstancedInterleavedBuffer){for(let te=0;te<G.locationSize;te++)d(G.location+te,L.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let te=0;te<G.locationSize;te++)y(G.location+te,ue/G.locationSize,B,ce,$*ie,(ee+ue/G.locationSize*te)*ie,be)}else{if(oe.isInstancedBufferAttribute){for(let L=0;L<G.locationSize;L++)d(G.location+L,oe.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let L=0;L<G.locationSize;L++)m(G.location+L);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let L=0;L<G.locationSize;L++)y(G.location+L,ue/G.locationSize,B,ce,ue*ie,ue/G.locationSize*L*ie,be)}}else if(Y!==void 0){const ce=Y[W];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(G.location,ce);break;case 3:i.vertexAttrib3fv(G.location,ce);break;case 4:i.vertexAttrib4fv(G.location,ce);break;default:i.vertexAttrib1fv(G.location,ce)}}}}_()}function I(){C();for(const M in n){const R=n[M];for(const z in R){const F=R[z];for(const V in F)h(F[V].object),delete F[V];delete R[z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const z in R){const F=R[z];for(const V in F)h(F[V].object),delete F[V];delete R[z]}delete n[M.id]}function P(M){for(const R in n){const z=n[R];if(z[M.id]===void 0)continue;const F=z[M.id];for(const V in F)h(F[V].object),delete F[V];delete z[M.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function em(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==gn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const C=P===Us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==kn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Sn&&!C)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:I,maxSamples:E}}function nm(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new li,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const _=r?0:n,y=_*4;let v=d.clippingState||null;c.value=v,v=h(g,f,y,p);for(let I=0;I!==y;++I)v[I]=t[I];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function im(i){let e=new WeakMap;function t(o,a){return a===Go?o.mapping=Ki:a===Vo&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Go||a===Vo)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new fd(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class gh extends fh{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qi=4,zc=[.125,.215,.35,.446,.526,.582],di=20,fo=new gh,kc=new qe;let po=null,mo=0,go=0,xo=!1;const hi=(1+Math.sqrt(5))/2,zi=1/hi,Bc=[new D(-hi,zi,0),new D(hi,zi,0),new D(-zi,0,hi),new D(zi,0,hi),new D(0,hi,-zi),new D(0,hi,zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Gc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(po,mo,go),this._renderer.xr.enabled=xo,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Us,format:gn,colorSpace:rs,depthBuffer:!1},s=Vc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sm(r)),this._blurMaterial=rm(r,e,t)}return s}_compileMaterial(e){const t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,n,s){const a=new an(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(kc),h.toneMapping=Qn,h.autoClear=!1;const p=new on({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new Fe(new Kt,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(kc),x=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const y=this._cubeSize;rr(s,_*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ki||e.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;rr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,fo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bc[(s-r-1)%Bc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Fe(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const d=[];let _=0;for(let P=0;P<di;++P){const C=P/x,S=Math.exp(-C*C/2);d.push(S),P===0?_+=S:P<m&&(_+=2*S)}for(let P=0;P<d.length;P++)d[P]=d[P]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const v=this._sizeLods[s],I=3*v*(s>y-qi?s-y+qi:0),E=4*(this._cubeSize-v);rr(t,I,E,3*v,2*v),c.setRenderTarget(t),c.render(u,fo)}}function sm(i){const e=[],t=[],n=[];let s=i;const r=i-qi+1+zc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-qi?c=zc[o-i+qi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let E=0;E<p;E++){const P=E%3*2/3-1,C=E>2?0:-1,S=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];_.set(S,x*g*E),y.set(f,m*g*E);const M=[E,E,E,E,E,E];v.set(M,d*g*E)}const I=new Lt;I.setAttribute("position",new ln(_,x)),I.setAttribute("uv",new ln(y,m)),I.setAttribute("faceIndex",new ln(v,d)),e.push(I),s>qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vc(i,e,t){const n=new _i(i,e,t);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function rm(i,e,t){const n=new Float32Array(di),s=new D(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Hc(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Wc(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Xa(){return`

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
	`}function om(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Go||c===Vo,h=c===Ki||c===Qi;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Gc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Gc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function am(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){const f=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){const I=_[y+0],E=_[y+1],P=_[y+2];f.push(I,E,E,P,P,I)}}else if(g!==void 0){const _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const I=y+0,E=y+1,P=y+2;f.push(I,E,E,P,P,I)}}else return;const m=new(sh(f)?uh:hh)(f,1);m.version=x;const d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function lm(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*x[_];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function um(i,e,t){const n=new WeakMap,s=new yt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let I=a.attributes.position.count*v,E=1;I>e.maxTextureSize&&(E=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const P=new Float32Array(I*E*4*u),C=new oh(P,I,E,u);C.type=Sn,C.needsUpdate=!0;const S=v*4;for(let R=0;R<u;R++){const z=d[R],F=_[R],V=y[R],J=I*E*4*R;for(let Y=0;Y<z.count;Y++){const W=Y*S;g===!0&&(s.fromBufferAttribute(z,Y),P[J+W+0]=s.x,P[J+W+1]=s.y,P[J+W+2]=s.z,P[J+W+3]=0),x===!0&&(s.fromBufferAttribute(F,Y),P[J+W+4]=s.x,P[J+W+5]=s.y,P[J+W+6]=s.z,P[J+W+7]=0),m===!0&&(s.fromBufferAttribute(V,Y),P[J+W+8]=s.x,P[J+W+9]=s.y,P[J+W+10]=s.z,P[J+W+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new he(I,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dm(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class xh extends kt{constructor(e,t,n,s,r,o,a,c,l,h=$i){if(h!==$i&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=vi),n===void 0&&h===ns&&(n=ts),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qt,this.minFilter=c!==void 0?c:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const vh=new kt,qc=new xh(1,1),_h=new oh,yh=new Ju,Mh=new ph,Xc=[],Yc=[],$c=new Float32Array(16),Zc=new Float32Array(9),jc=new Float32Array(4);function cs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Xc[s];if(r===void 0&&(r=new Float32Array(s),Xc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ur(i,e){let t=Yc[e];t===void 0&&(t=new Int32Array(e),Yc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function xm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Rt(t,n)}}function vm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Zc.set(n),i.uniformMatrix3fv(this.addr,!1,Zc),Rt(t,n)}}function _m(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),Rt(t,n)}}function ym(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function bm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Cm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=ih,r=qc):r=vh,t.setTexture2D(e||r,s)}function Rm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yh,s)}function Pm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mh,s)}function Lm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_h,s)}function Im(i){switch(i){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return xm;case 35675:return vm;case 35676:return _m;case 5124:case 35670:return ym;case 35667:case 35671:return Mm;case 35668:case 35672:return wm;case 35669:case 35673:return Sm;case 5125:return bm;case 36294:return Tm;case 36295:return Em;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Dm(i,e){i.uniform1fv(this.addr,e)}function Um(i,e){const t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Nm(i,e){const t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Fm(i,e){const t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Om(i,e){const t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zm(i,e){const t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function km(i,e){const t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bm(i,e){i.uniform1iv(this.addr,e)}function Gm(i,e){i.uniform2iv(this.addr,e)}function Vm(i,e){i.uniform3iv(this.addr,e)}function Hm(i,e){i.uniform4iv(this.addr,e)}function Wm(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function Xm(i,e){i.uniform3uiv(this.addr,e)}function Ym(i,e){i.uniform4uiv(this.addr,e)}function $m(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vh,r[o])}function Zm(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yh,r[o])}function jm(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Mh,r[o])}function Jm(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_h,r[o])}function Km(i){switch(i){case 5126:return Dm;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return Om;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Bm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Wm;case 36294:return qm;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Jm}}class Qm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Im(t.type)}}class e0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Km(t.type)}}class t0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const vo=/(\w+)(\])?(\[|\.)?/g;function Jc(i,e){i.seq.push(e),i.map[e.id]=e}function n0(i,e,t){const n=i.name,s=n.length;for(vo.lastIndex=0;;){const r=vo.exec(n),o=vo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jc(t,l===void 0?new Qm(a,i,e):new e0(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new t0(a),Jc(t,u)),t=u}}}class wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);n0(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Kc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const i0=37297;let s0=0;function r0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Qc=new We;function o0(i){Ke._getMatrix(Qc,Ke.workingColorSpace,i);const e=`mat3( ${Qc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Dr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function el(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+r0(i.getShaderSource(e),o)}else return s}function a0(i,e){const t=o0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c0(i,e){let t;switch(e){case Tu:t="Linear";break;case Eu:t="Reinhard";break;case Au:t="Cineon";break;case Cu:t="ACESFilmic";break;case Pu:t="AgX";break;case ql:t="Neutral";break;case Ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const or=new D;function l0(){Ke.getLuminanceCoefficients(or);const i=or.x.toFixed(4),e=or.y.toFixed(4),t=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function u0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function bs(i){return i!==""}function tl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(i){return i.replace(f0,m0)}const p0=new Map;function m0(i,e){let t=Ye[e];if(t===void 0){const n=p0.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return va(t)}const g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(i){return i.replace(g0,x0)}function x0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sl(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function v0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function _0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Qi:e="ENVMAP_TYPE_CUBE";break;case Ir:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qi:e="ENVMAP_MODE_REFRACTION";break}return e}function M0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wl:e="ENVMAP_BLENDING_MULTIPLY";break;case Su:e="ENVMAP_BLENDING_MIX";break;case bu:e="ENVMAP_BLENDING_ADD";break}return e}function w0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function S0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=v0(t),l=_0(t),h=y0(t),u=M0(t),f=w0(t),p=h0(t),g=u0(r),x=s.createProgram();let m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),d.length>0&&(d+=`
`)):(m=[sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),d=[sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Qn?c0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,a0("linearToOutputTexel",t.outputColorSpace),l0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),o=va(o),o=tl(o,t),o=nl(o,t),a=va(a),a=tl(a,t),a=nl(a,t),o=il(o),a=il(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=_+m+o,v=_+d+a,I=Kc(s,s.VERTEX_SHADER,y),E=Kc(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(R){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(I).trim(),V=s.getShaderInfoLog(E).trim();let J=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,E);else{const W=el(s,I,"vertex"),G=el(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||V==="")&&(Y=!1);Y&&(R.diagnostics={runnable:J,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:d}})}s.deleteShader(I),s.deleteShader(E),C=new wr(s,x),S=d0(s,x)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,i0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}let b0=0;class T0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new E0(e),t.set(e,n)),n}}class E0{constructor(e){this.id=b0++,this.code=e,this.usedTimes=0}}function A0(i,e,t,n,s,r,o){const a=new ch,c=new T0,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,z,F){const V=z.fog,J=F.geometry,Y=S.isMeshStandardMaterial?z.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),G=W&&W.mapping===Ir?W.image.height:null,oe=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ue=ce!==void 0?ce.length:0;let Oe=0;J.morphAttributes.position!==void 0&&(Oe=1),J.morphAttributes.normal!==void 0&&(Oe=2),J.morphAttributes.color!==void 0&&(Oe=3);let Pe,B,ie,be;if(oe){const rt=_n[oe];Pe=rt.vertexShader,B=rt.fragmentShader}else Pe=S.vertexShader,B=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),be=c.getFragmentShaderID(S);const L=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ee=F.isInstancedMesh===!0,te=F.isBatchedMesh===!0,Te=!!S.map,H=!!S.matcap,K=!!W,A=!!S.aoMap,pe=!!S.lightMap,ne=!!S.bumpMap,de=!!S.normalMap,ae=!!S.displacementMap,Le=!!S.emissiveMap,_e=!!S.metalnessMap,T=!!S.roughnessMap,w=S.anisotropy>0,k=S.clearcoat>0,Z=S.dispersion>0,se=S.iridescence>0,Q=S.sheen>0,Ae=S.transmission>0,xe=w&&!!S.anisotropyMap,Ee=k&&!!S.clearcoatMap,Ze=k&&!!S.clearcoatNormalMap,le=k&&!!S.clearcoatRoughnessMap,Ce=se&&!!S.iridescenceMap,ze=se&&!!S.iridescenceThicknessMap,Be=Q&&!!S.sheenColorMap,Re=Q&&!!S.sheenRoughnessMap,Je=!!S.specularMap,Xe=!!S.specularColorMap,dt=!!S.specularIntensityMap,U=Ae&&!!S.transmissionMap,ye=Ae&&!!S.thicknessMap,j=!!S.gradientMap,re=!!S.alphaMap,Se=S.alphaTest>0,Me=!!S.alphaHash,Ve=!!S.extensions;let _t=Qn;S.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_t=i.toneMapping);const Nt={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:Pe,fragmentShader:B,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:be,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:te,batchingColor:te&&F._colorsTexture!==null,instancing:ee,instancingColor:ee&&F.instanceColor!==null,instancingMorph:ee&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:Te,matcap:H,envMap:K,envMapMode:K&&W.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:pe,bumpMap:ne,normalMap:de,displacementMap:f&&ae,emissiveMap:Le,normalMapObjectSpace:de&&S.normalMapType===Uu,normalMapTangentSpace:de&&S.normalMapType===nh,metalnessMap:_e,roughnessMap:T,anisotropy:w,anisotropyMap:xe,clearcoat:k,clearcoatMap:Ee,clearcoatNormalMap:Ze,clearcoatRoughnessMap:le,dispersion:Z,iridescence:se,iridescenceMap:Ce,iridescenceThicknessMap:ze,sheen:Q,sheenColorMap:Be,sheenRoughnessMap:Re,specularMap:Je,specularColorMap:Xe,specularIntensityMap:dt,transmission:Ae,transmissionMap:U,thicknessMap:ye,gradientMap:j,opaque:S.transparent===!1&&S.blending===Yi&&S.alphaToCoverage===!1,alphaMap:re,alphaTest:Se,alphaHash:Me,combine:S.combine,mapUv:Te&&x(S.map.channel),aoMapUv:A&&x(S.aoMap.channel),lightMapUv:pe&&x(S.lightMap.channel),bumpMapUv:ne&&x(S.bumpMap.channel),normalMapUv:de&&x(S.normalMap.channel),displacementMapUv:ae&&x(S.displacementMap.channel),emissiveMapUv:Le&&x(S.emissiveMap.channel),metalnessMapUv:_e&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:xe&&x(S.anisotropyMap.channel),clearcoatMapUv:Ee&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&x(S.sheenRoughnessMap.channel),specularMapUv:Je&&x(S.specularMap.channel),specularColorMapUv:Xe&&x(S.specularColorMap.channel),specularIntensityMapUv:dt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ye&&x(S.thicknessMap.channel),alphaMapUv:re&&x(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(de||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(Te||re),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:$,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Oe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Te&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===lt,decodeVideoTextureEmissive:Le&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===zt,flipSided:S.side===qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ve&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&S.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function d(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=g[S.type];let R;if(M){const z=_n[M];R=ld.clone(z.uniforms)}else R=S.uniforms;return R}function I(S,M){let R;for(let z=0,F=h.length;z<F;z++){const V=h[z];if(V.cacheKey===M){R=V,++R.usedTimes;break}}return R===void 0&&(R=new S0(i,M,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:I,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:C}}function C0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function R0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ol(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||R0),n.length>1&&n.sort(f||rl),s.length>1&&s.sort(f||rl)}function h(){for(let u=e,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function P0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new ol,i.set(n,[o])):s>=r.length?(o=new ol,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function L0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function I0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let D0=0;function U0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N0(i){const e=new L0,t=I0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new at,o=new at;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,_=0,y=0,v=0,I=0,E=0,P=0;l.sort(U0);for(let S=0,M=l.length;S<M;S++){const R=l[S],z=R.color,F=R.intensity,V=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*F,u+=z.g*F,f+=z.b*F;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(R.sh.coefficients[Y],F);P++}else if(R.isDirectionalLight){const Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const W=R.shadow,G=t.get(R);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=R.shadow.matrix,_++}n.directional[p]=Y,p++}else if(R.isSpotLight){const Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(z).multiplyScalar(F),Y.distance=V,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[x]=Y;const W=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,W.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=W.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=J,v++}x++}else if(R.isRectAreaLight){const Y=e.get(R);Y.color.copy(z).multiplyScalar(F),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=Y,m++}else if(R.isPointLight){const Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){const W=R.shadow,G=t.get(R);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=Y,g++}else if(R.isHemisphereLight){const Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(F),Y.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[d]=Y,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==I||C.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=I,C.numLightProbes=P,n.version=D0++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){const y=l[d];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function al(i){const e=new N0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function F0(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new al(i),e.set(s,[a])):r>=o.length?(a=new al(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class O0 extends Si{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class z0 extends Si{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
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
}`;function G0(i,e,t){let n=new qa;const s=new he,r=new he,o=new yt,a=new O0({depthPacking:Du}),c=new z0,l={},h=t.maxTextureSize,u={[ei]:qt,[qt]:ei,[zt]:zt},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:k0,fragmentShader:B0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let d=this.type;this.render=function(E,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Kn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=d!==Un&&this.type===Un,V=d===Un&&this.type!==Un;for(let J=0,Y=E.length;J<Y;J++){const W=E[J],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const oe=G.getFrameExtents();if(s.multiply(oe),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,G.mapSize.y=r.y)),G.map===null||F===!0||V===!0){const ue=this.type!==Un?{minFilter:Qt,magFilter:Qt}:{};G.map!==null&&G.map.dispose(),G.map=new _i(s.x,s.y,ue),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ce=G.getViewportCount();for(let ue=0;ue<ce;ue++){const Oe=G.getViewport(ue);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),z.viewport(o),G.updateMatrices(W,ue),n=G.getFrustum(),v(P,C,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Un&&_(G,C),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function _(E,P){const C=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _i(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,C,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,C,p,x,null)}function y(E,P,C,S){let M=null;const R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const z=M.uuid,F=P.uuid;let V=l[z];V===void 0&&(V={},l[z]=V);let J=V[F];J===void 0&&(J=M.clone(),V[F]=J,P.addEventListener("dispose",I)),M=J}if(M.visible=P.visible,M.wireframe=P.wireframe,S===Un?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=i.properties.get(M);z.light=C}return M}function v(E,P,C,S,M){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Un)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const F=e.update(E),V=E.material;if(Array.isArray(V)){const J=F.groups;for(let Y=0,W=J.length;Y<W;Y++){const G=J[Y],oe=V[G.materialIndex];if(oe&&oe.visible){const ce=y(E,oe,S,M);E.onBeforeShadow(i,E,P,C,F,ce,G),i.renderBufferDirect(C,null,F,ce,E,G),E.onAfterShadow(i,E,P,C,F,ce,G)}}}else if(V.visible){const J=y(E,V,S,M);E.onBeforeShadow(i,E,P,C,F,J,null),i.renderBufferDirect(C,null,F,J,E,null),E.onAfterShadow(i,E,P,C,F,J,null)}}const z=E.children;for(let F=0,V=z.length;F<V;F++)v(z[F],P,C,S,M)}function I(E){E.target.removeEventListener("dispose",I);for(const C in l){const S=l[C],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const V0={[Uo]:No,[Fo]:ko,[Oo]:Bo,[Ji]:zo,[No]:Uo,[ko]:Fo,[Bo]:Oo,[zo]:Ji};function H0(i,e){function t(){let U=!1;const ye=new yt;let j=null;const re=new yt(0,0,0,0);return{setMask:function(Se){j!==Se&&!U&&(i.colorMask(Se,Se,Se,Se),j=Se)},setLocked:function(Se){U=Se},setClear:function(Se,Me,Ve,_t,Nt){Nt===!0&&(Se*=_t,Me*=_t,Ve*=_t),ye.set(Se,Me,Ve,_t),re.equals(ye)===!1&&(i.clearColor(Se,Me,Ve,_t),re.copy(ye))},reset:function(){U=!1,j=null,re.set(-1,0,0,0)}}}function n(){let U=!1,ye=!1,j=null,re=null,Se=null;return{setReversed:function(Me){if(ye!==Me){const Ve=e.get("EXT_clip_control");ye?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);const _t=Se;Se=null,this.setClear(_t)}ye=Me},getReversed:function(){return ye},setTest:function(Me){Me?L(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Me){j!==Me&&!U&&(i.depthMask(Me),j=Me)},setFunc:function(Me){if(ye&&(Me=V0[Me]),re!==Me){switch(Me){case Uo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=Me}},setLocked:function(Me){U=Me},setClear:function(Me){Se!==Me&&(ye&&(Me=1-Me),i.clearDepth(Me),Se=Me)},reset:function(){U=!1,j=null,re=null,Se=null,ye=!1}}}function s(){let U=!1,ye=null,j=null,re=null,Se=null,Me=null,Ve=null,_t=null,Nt=null;return{setTest:function(rt){U||(rt?L(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(rt){ye!==rt&&!U&&(i.stencilMask(rt),ye=rt)},setFunc:function(rt,un,En){(j!==rt||re!==un||Se!==En)&&(i.stencilFunc(rt,un,En),j=rt,re=un,Se=En)},setOp:function(rt,un,En){(Me!==rt||Ve!==un||_t!==En)&&(i.stencilOp(rt,un,En),Me=rt,Ve=un,_t=En)},setLocked:function(rt){U=rt},setClear:function(rt){Nt!==rt&&(i.clearStencil(rt),Nt=rt)},reset:function(){U=!1,ye=null,j=null,re=null,Se=null,Me=null,Ve=null,_t=null,Nt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,I=null,E=null,P=new qe(0,0,0),C=0,S=!1,M=null,R=null,z=null,F=null,V=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,W=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=W>=2);let oe=null,ce={};const ue=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Pe=new yt().fromArray(ue),B=new yt().fromArray(Oe);function ie(U,ye,j,re){const Se=new Uint8Array(4),Me=i.createTexture();i.bindTexture(U,Me),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<j;Ve++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ye+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Me}const be={};be[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(Ji),ne(!1),de(dc),L(i.CULL_FACE),A(Kn);function L(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function $(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ee(U,ye){return u[U]!==ye?(i.bindFramebuffer(U,ye),u[U]=ye,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function te(U,ye){let j=p,re=!1;if(U){j=f.get(ye),j===void 0&&(j=[],f.set(ye,j));const Se=U.textures;if(j.length!==Se.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Ve=Se.length;Me<Ve;Me++)j[Me]=i.COLOR_ATTACHMENT0+Me;j.length=Se.length,re=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,re=!0);re&&i.drawBuffers(j)}function Te(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const H={[ui]:i.FUNC_ADD,[ou]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};H[cu]=i.MIN,H[lu]=i.MAX;const K={[hu]:i.ZERO,[uu]:i.ONE,[du]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[fu]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[xu]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[yu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function A(U,ye,j,re,Se,Me,Ve,_t,Nt,rt){if(U===Kn){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(L(i.BLEND),x=!0),U!==ru){if(U!==m||rt!==S){if((d!==ui||v!==ui)&&(i.blendEquation(i.FUNC_ADD),d=ui,v=ui),rt)switch(U){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,I=null,E=null,P.set(0,0,0),C=0,m=U,S=rt}return}Se=Se||ye,Me=Me||j,Ve=Ve||re,(ye!==d||Se!==v)&&(i.blendEquationSeparate(H[ye],H[Se]),d=ye,v=Se),(j!==_||re!==y||Me!==I||Ve!==E)&&(i.blendFuncSeparate(K[j],K[re],K[Me],K[Ve]),_=j,y=re,I=Me,E=Ve),(_t.equals(P)===!1||Nt!==C)&&(i.blendColor(_t.r,_t.g,_t.b,Nt),P.copy(_t),C=Nt),m=U,S=!1}function pe(U,ye){U.side===zt?$(i.CULL_FACE):L(i.CULL_FACE);let j=U.side===qt;ye&&(j=!j),ne(j),U.blending===Yi&&U.transparent===!1?A(Kn):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const re=U.stencilWrite;a.setTest(re),re&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function de(U){U!==iu?(L(i.CULL_FACE),U!==R&&(U===dc?i.cullFace(i.BACK):U===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),R=U}function ae(U){U!==z&&(Y&&i.lineWidth(U),z=U)}function Le(U,ye,j){U?(L(i.POLYGON_OFFSET_FILL),(F!==ye||V!==j)&&(i.polygonOffset(ye,j),F=ye,V=j)):$(i.POLYGON_OFFSET_FILL)}function _e(U){U?L(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+J-1),oe!==U&&(i.activeTexture(U),oe=U)}function w(U,ye,j){j===void 0&&(oe===null?j=i.TEXTURE0+J-1:j=oe);let re=ce[j];re===void 0&&(re={type:void 0,texture:void 0},ce[j]=re),(re.type!==U||re.texture!==ye)&&(oe!==j&&(i.activeTexture(j),oe=j),i.bindTexture(U,ye||be[U]),re.type=U,re.texture=ye)}function k(){const U=ce[oe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){Pe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Pe.copy(U))}function Re(U){B.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),B.copy(U))}function Je(U,ye){let j=l.get(ye);j===void 0&&(j=new WeakMap,l.set(ye,j));let re=j.get(U);re===void 0&&(re=i.getUniformBlockIndex(ye,U.name),j.set(U,re))}function Xe(U,ye){const re=l.get(ye).get(U);c.get(ye)!==re&&(i.uniformBlockBinding(ye,re,U.__bindingPointIndex),c.set(ye,re))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,ce={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,I=null,E=null,P=new qe(0,0,0),C=0,S=!1,M=null,R=null,z=null,F=null,V=null,Pe.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:$,bindFramebuffer:ee,drawBuffers:te,useProgram:Te,setBlending:A,setMaterial:pe,setFlipSided:ne,setCullFace:de,setLineWidth:ae,setPolygonOffset:Le,setScissorTest:_e,activeTexture:T,bindTexture:w,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:se,texImage2D:Ce,texImage3D:ze,updateUBOMapping:Je,uniformBlockBinding:Xe,texStorage2D:Ze,texStorage3D:le,texSubImage2D:Q,texSubImage3D:Ae,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ee,scissor:Be,viewport:Re,reset:dt}}function cl(i,e,t,n){const s=W0(n);switch(t){case jl:return i*e;case Kl:return i*e;case Ql:return i*e*2;case Ga:return i*e/s.components*s.byteLength;case Va:return i*e/s.components*s.byteLength;case eh:return i*e*2/s.components*s.byteLength;case Ha:return i*e*2/s.components*s.byteLength;case Jl:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Wa:return i*e*4/s.components*s.byteLength;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _r:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case Xo:return Math.max(i,8)*Math.max(e,8)/2;case $o:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mr:case ua:case da:return Math.ceil(i/4)*Math.ceil(e/4)*16;case th:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case ma:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W0(i){switch(i){case kn:case Yl:return{byteLength:1,components:1};case Rs:case $l:case Us:return{byteLength:2,components:1};case ka:case Ba:return{byteLength:2,components:4};case vi:case za:case Sn:return{byteLength:4,components:1};case Zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function q0(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return p?new OffscreenCanvas(T,w):br("canvas")}function x(T,w,k){let Z=1;const se=_e(T);if((se.width>k||se.height>k)&&(Z=k/Math.max(se.width,se.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Q=Math.floor(Z*se.width),Ae=Math.floor(Z*se.height);u===void 0&&(u=g(Q,Ae));const xe=w?g(Q,Ae):u;return xe.width=Q,xe.height=Ae,xe.getContext("2d").drawImage(T,0,0,Q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Ae+")."),xe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,w,k,Z,se=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=w;if(w===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),w===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){const Ae=se?Dr:Ke.getTransfer(Z);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=Ae===lt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(T,w){let k;return T?w===null||w===vi||w===ts?k=i.DEPTH24_STENCIL8:w===Sn?k=i.DEPTH32F_STENCIL8:w===Rs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===vi||w===ts?k=i.DEPTH_COMPONENT24:w===Sn?k=i.DEPTH_COMPONENT32F:w===Rs&&(k=i.DEPTH_COMPONENT16),k}function I(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Qt&&T.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function E(T){const w=T.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function P(T){const w=T.target;w.removeEventListener("dispose",P),M(w)}function C(T){const w=n.get(T);if(w.__webglInit===void 0)return;const k=T.source,Z=f.get(k);if(Z){const se=Z[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(T),Object.keys(Z).length===0&&f.delete(k)}n.remove(T)}function S(T){const w=n.get(T);i.deleteTexture(w.__webglTexture);const k=T.source,Z=f.get(k);delete Z[w.__cacheKey],o.memory.textures--}function M(T){const w=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let se=0;se<w.__webglFramebuffer[Z].length;se++)i.deleteFramebuffer(w.__webglFramebuffer[Z][se]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=T.textures;for(let Z=0,se=k.length;Z<se;Z++){const Q=n.get(k[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(T)}let R=0;function z(){R=0}function F(){const T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function V(T){const w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function J(T,w){const k=n.get(T);if(T.isVideoTexture&&ae(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(k,T,w);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function Y(T,w){const k=n.get(T);if(T.version>0&&k.__version!==T.version){B(k,T,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function W(T,w){const k=n.get(T);if(T.version>0&&k.__version!==T.version){B(k,T,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function G(T,w){const k=n.get(T);if(T.version>0&&k.__version!==T.version){ie(k,T,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}const oe={[es]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},ce={[Qt]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},ue={[Nu]:i.NEVER,[Gu]:i.ALWAYS,[Fu]:i.LESS,[ih]:i.LEQUAL,[Ou]:i.EQUAL,[Bu]:i.GEQUAL,[zu]:i.GREATER,[ku]:i.NOTEQUAL};function Oe(T,w){if(w.type===Sn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===wn||w.magFilter===Hr||w.magFilter===Bs||w.magFilter===gi||w.minFilter===wn||w.minFilter===Hr||w.minFilter===Bs||w.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[w.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[w.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[w.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ce[w.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ce[w.minFilter]),w.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qt||w.minFilter!==Bs&&w.minFilter!==gi||w.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pe(T,w){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",E));const Z=w.source;let se=f.get(Z);se===void 0&&(se={},f.set(Z,se));const Q=V(w);if(Q!==T.__cacheKey){se[Q]===void 0&&(se[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),se[Q].usedTimes++;const Ae=se[T.__cacheKey];Ae!==void 0&&(se[T.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(w)),T.__cacheKey=Q,T.__webglTexture=se[Q].texture}return k}function B(T,w,k){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);const se=Pe(T,w),Q=w.source;t.bindTexture(Z,T.__webglTexture,i.TEXTURE0+k);const Ae=n.get(Q);if(Q.version!==Ae.__version||se===!0){t.activeTexture(i.TEXTURE0+k);const xe=Ke.getPrimaries(Ke.workingColorSpace),Ee=w.colorSpace===jn?null:Ke.getPrimaries(w.colorSpace),Ze=w.colorSpace===jn||xe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let le=x(w.image,!1,s.maxTextureSize);le=Le(w,le);const Ce=r.convert(w.format,w.colorSpace),ze=r.convert(w.type);let Be=y(w.internalFormat,Ce,ze,w.colorSpace,w.isVideoTexture);Oe(Z,w);let Re;const Je=w.mipmaps,Xe=w.isVideoTexture!==!0,dt=Ae.__version===void 0||se===!0,U=Q.dataReady,ye=I(w,le);if(w.isDepthTexture)Be=v(w.format===ns,w.type),dt&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,Be,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Be,le.width,le.height,0,Ce,ze,null));else if(w.isDataTexture)if(Je.length>0){Xe&&dt&&t.texStorage2D(i.TEXTURE_2D,ye,Be,Je[0].width,Je[0].height);for(let j=0,re=Je.length;j<re;j++)Re=Je[j],Xe?U&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Re.width,Re.height,Ce,ze,Re.data):t.texImage2D(i.TEXTURE_2D,j,Be,Re.width,Re.height,0,Ce,ze,Re.data);w.generateMipmaps=!1}else Xe?(dt&&t.texStorage2D(i.TEXTURE_2D,ye,Be,le.width,le.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Ce,ze,le.data)):t.texImage2D(i.TEXTURE_2D,0,Be,le.width,le.height,0,Ce,ze,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xe&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Be,Je[0].width,Je[0].height,le.depth);for(let j=0,re=Je.length;j<re;j++)if(Re=Je[j],w.format!==gn)if(Ce!==null)if(Xe){if(U)if(w.layerUpdates.size>0){const Se=cl(Re.width,Re.height,w.format,w.type);for(const Me of w.layerUpdates){const Ve=Re.data.subarray(Me*Se/Re.data.BYTES_PER_ELEMENT,(Me+1)*Se/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Me,Re.width,Re.height,1,Ce,Ve)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,le.depth,Ce,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Be,Re.width,Re.height,le.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,le.depth,Ce,ze,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Be,Re.width,Re.height,le.depth,0,Ce,ze,Re.data)}else{Xe&&dt&&t.texStorage2D(i.TEXTURE_2D,ye,Be,Je[0].width,Je[0].height);for(let j=0,re=Je.length;j<re;j++)Re=Je[j],w.format!==gn?Ce!==null?Xe?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Be,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?U&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Re.width,Re.height,Ce,ze,Re.data):t.texImage2D(i.TEXTURE_2D,j,Be,Re.width,Re.height,0,Ce,ze,Re.data)}else if(w.isDataArrayTexture)if(Xe){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Be,le.width,le.height,le.depth),U)if(w.layerUpdates.size>0){const j=cl(le.width,le.height,w.format,w.type);for(const re of w.layerUpdates){const Se=le.data.subarray(re*j/le.data.BYTES_PER_ELEMENT,(re+1)*j/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,le.width,le.height,1,Ce,ze,Se)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ce,ze,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,le.width,le.height,le.depth,0,Ce,ze,le.data);else if(w.isData3DTexture)Xe?(dt&&t.texStorage3D(i.TEXTURE_3D,ye,Be,le.width,le.height,le.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ce,ze,le.data)):t.texImage3D(i.TEXTURE_3D,0,Be,le.width,le.height,le.depth,0,Ce,ze,le.data);else if(w.isFramebufferTexture){if(dt)if(Xe)t.texStorage2D(i.TEXTURE_2D,ye,Be,le.width,le.height);else{let j=le.width,re=le.height;for(let Se=0;Se<ye;Se++)t.texImage2D(i.TEXTURE_2D,Se,Be,j,re,0,Ce,ze,null),j>>=1,re>>=1}}else if(Je.length>0){if(Xe&&dt){const j=_e(Je[0]);t.texStorage2D(i.TEXTURE_2D,ye,Be,j.width,j.height)}for(let j=0,re=Je.length;j<re;j++)Re=Je[j],Xe?U&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ce,ze,Re):t.texImage2D(i.TEXTURE_2D,j,Be,Ce,ze,Re);w.generateMipmaps=!1}else if(Xe){if(dt){const j=_e(le);t.texStorage2D(i.TEXTURE_2D,ye,Be,j.width,j.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,ze,le)}else t.texImage2D(i.TEXTURE_2D,0,Be,Ce,ze,le);m(w)&&d(Z),Ae.__version=Q.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function ie(T,w,k){if(w.image.length!==6)return;const Z=Pe(T,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);const Q=n.get(se);if(se.version!==Q.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);const Ae=Ke.getPrimaries(Ke.workingColorSpace),xe=w.colorSpace===jn?null:Ke.getPrimaries(w.colorSpace),Ee=w.colorSpace===jn||Ae===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Ze=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let re=0;re<6;re++)!Ze&&!le?Ce[re]=x(w.image[re],!0,s.maxCubemapSize):Ce[re]=le?w.image[re].image:w.image[re],Ce[re]=Le(w,Ce[re]);const ze=Ce[0],Be=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),Je=y(w.internalFormat,Be,Re,w.colorSpace),Xe=w.isVideoTexture!==!0,dt=Q.__version===void 0||Z===!0,U=se.dataReady;let ye=I(w,ze);Oe(i.TEXTURE_CUBE_MAP,w);let j;if(Ze){Xe&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,ze.width,ze.height);for(let re=0;re<6;re++){j=Ce[re].mipmaps;for(let Se=0;Se<j.length;Se++){const Me=j[Se];w.format!==gn?Be!==null?Xe?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,Me.width,Me.height,Be,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,Je,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,Me.width,Me.height,Be,Re,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,Je,Me.width,Me.height,0,Be,Re,Me.data)}}}else{if(j=w.mipmaps,Xe&&dt){j.length>0&&ye++;const re=_e(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,re.width,re.height)}for(let re=0;re<6;re++)if(le){Xe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ce[re].width,Ce[re].height,Be,Re,Ce[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Ce[re].width,Ce[re].height,0,Be,Re,Ce[re].data);for(let Se=0;Se<j.length;Se++){const Ve=j[Se].image[re].image;Xe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,Ve.width,Ve.height,Be,Re,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,Je,Ve.width,Ve.height,0,Be,Re,Ve.data)}}else{Xe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Be,Re,Ce[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Be,Re,Ce[re]);for(let Se=0;Se<j.length;Se++){const Me=j[Se];Xe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,Be,Re,Me.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,Je,Be,Re,Me.image[re])}}}m(w)&&d(i.TEXTURE_CUBE_MAP),Q.__version=se.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function be(T,w,k,Z,se,Q){const Ae=r.convert(k.format,k.colorSpace),xe=r.convert(k.type),Ee=y(k.internalFormat,Ae,xe,k.colorSpace),Ze=n.get(w),le=n.get(k);if(le.__renderTarget=w,!Ze.__hasExternalTextures){const Ce=Math.max(1,w.width>>Q),ze=Math.max(1,w.height>>Q);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Ee,Ce,ze,w.depth,0,Ae,xe,null):t.texImage2D(se,Q,Ee,Ce,ze,0,Ae,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),de(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,se,le.__webglTexture,0,ne(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,se,le.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(T,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),w.depthBuffer){const Z=w.depthTexture,se=Z&&Z.isDepthTexture?Z.type:null,Q=v(w.stencilBuffer,se),Ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=ne(w);de(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,Q,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,T)}else{const Z=w.textures;for(let se=0;se<Z.length;se++){const Q=Z[se],Ae=r.convert(Q.format,Q.colorSpace),xe=r.convert(Q.type),Ee=y(Q.internalFormat,Ae,xe,Q.colorSpace),Ze=ne(w);k&&de(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ee,w.width,w.height):de(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J(w.depthTexture,0);const se=Z.__webglTexture,Q=ne(w);if(w.depthTexture.format===$i)de(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(w.depthTexture.format===ns)de(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ee(T){const w=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",se)};Z.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=Z}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");$(w.__webglFramebuffer,T)}else if(k){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),L(w.__webglDepthbuffer[Z],T,!1);else{const se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),L(w.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(T,w,k){const Z=n.get(T);w!==void 0&&be(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ee(T)}function Te(T){const w=T.texture,k=n.get(T),Z=n.get(w);T.addEventListener("dispose",P);const se=T.textures,Q=T.isWebGLCubeRenderTarget===!0,Ae=se.length>1;if(Ae||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,o.memory.textures++),Q){k.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)k.__webglFramebuffer[xe][Ee]=i.createFramebuffer()}else k.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let xe=0;xe<w.mipmaps.length;xe++)k.__webglFramebuffer[xe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let xe=0,Ee=se.length;xe<Ee;xe++){const Ze=n.get(se[xe]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&de(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xe=0;xe<se.length;xe++){const Ee=se[xe];k.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[xe]);const Ze=r.convert(Ee.format,Ee.colorSpace),le=r.convert(Ee.type),Ce=y(Ee.internalFormat,Ze,le,Ee.colorSpace,T.isXRRenderTarget===!0),ze=ne(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,k.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),L(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,w);for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)be(k.__webglFramebuffer[xe][Ee],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else be(k.__webglFramebuffer[xe],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(w)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let xe=0,Ee=se.length;xe<Ee;xe++){const Ze=se[xe],le=n.get(Ze);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),Oe(i.TEXTURE_2D,Ze),be(k.__webglFramebuffer,T,Ze,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Ze)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Z.__webglTexture),Oe(xe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)be(k.__webglFramebuffer[Ee],T,w,i.COLOR_ATTACHMENT0,xe,Ee);else be(k.__webglFramebuffer,T,w,i.COLOR_ATTACHMENT0,xe,0);m(w)&&d(xe),t.unbindTexture()}T.depthBuffer&&ee(T)}function H(T){const w=T.textures;for(let k=0,Z=w.length;k<Z;k++){const se=w[k];if(m(se)){const Q=_(T),Ae=n.get(se).__webglTexture;t.bindTexture(Q,Ae),d(Q),t.unbindTexture()}}}const K=[],A=[];function pe(T){if(T.samples>0){if(de(T)===!1){const w=T.textures,k=T.width,Z=T.height;let se=i.COLOR_BUFFER_BIT;const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(T),xe=w.length>1;if(xe)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const Ze=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,se,i.NEAREST),c===!0&&(K.length=0,A.length=0,K.push(i.COLOR_ATTACHMENT0+Ee),T.depthBuffer&&T.resolveDepthBuffer===!1&&(K.push(Q),A.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const Ze=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ne(T){return Math.min(s.maxSamples,T.samples)}function de(T){const w=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ae(T){const w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function Le(T,w){const k=T.colorSpace,Z=T.format,se=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==rs&&k!==jn&&(Ke.getTransfer(k)===lt?(Z!==gn||se!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function _e(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=te,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=be,this.useMultisampledRTT=de}function X0(i,e){function t(n,s=jn){let r;const o=Ke.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===gn)return i.RGBA;if(n===Kl)return i.LUMINANCE;if(n===Ql)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===eh)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===xr||n===vr||n===_r||n===yr)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===qo||n===Xo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Zo||n===jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Zo)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Ko||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mr||n===ua||n===da)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mr)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===fa||n===pa||n===ma)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Y0 extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class gt extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $0={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bn({vertexShader:Z0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K0 extends os{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const x=new J0,m=t.getContextAttributes();let d=null,_=null;const y=[],v=[],I=new he;let E=null;const P=new an;P.viewport=new yt;const C=new an;C.viewport=new yt;const S=[P,C],M=new Y0;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ie=y[B];return ie===void 0&&(ie=new _o,y[B]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(B){let ie=y[B];return ie===void 0&&(ie=new _o,y[B]=ie),ie.getGripSpace()},this.getHand=function(B){let ie=y[B];return ie===void 0&&(ie=new _o,y[B]=ie),ie.getHandSpace()};function F(B){const ie=v.indexOf(B.inputSource);if(ie===-1)return;const be=y[ie];be!==void 0&&(be.update(B.inputSource,B.frame,l||o),be.dispatchEvent({type:B.type,data:B.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let B=0;B<y.length;B++){const ie=v[B];ie!==null&&(v[B]=null,y[B].disconnect(ie))}R=null,z=null,x.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new _i(p.framebufferWidth,p.framebufferHeight,{format:gn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,be=null,L=null;m.depth&&(L=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?ns:$i,be=m.stencil?ts:vi);const $={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer($),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new _i(f.textureWidth,f.textureHeight,{format:gn,type:kn,depthTexture:new xh(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(B){for(let ie=0;ie<B.removed.length;ie++){const be=B.removed[ie],L=v.indexOf(be);L>=0&&(v[L]=null,y[L].disconnect(be))}for(let ie=0;ie<B.added.length;ie++){const be=B.added[ie];let L=v.indexOf(be);if(L===-1){for(let ee=0;ee<y.length;ee++)if(ee>=v.length){v.push(be),L=ee;break}else if(v[ee]===null){v[ee]=be,L=ee;break}if(L===-1)break}const $=y[L];$&&$.connect(be)}}const Y=new D,W=new D;function G(B,ie,be){Y.setFromMatrixPosition(ie.matrixWorld),W.setFromMatrixPosition(be.matrixWorld);const L=Y.distanceTo(W),$=ie.projectionMatrix.elements,ee=be.projectionMatrix.elements,te=$[14]/($[10]-1),Te=$[14]/($[10]+1),H=($[9]+1)/$[5],K=($[9]-1)/$[5],A=($[8]-1)/$[0],pe=(ee[8]+1)/ee[0],ne=te*A,de=te*pe,ae=L/(-A+pe),Le=ae*-A;if(ie.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Le),B.translateZ(ae),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),$[10]===-1)B.projectionMatrix.copy(ie.projectionMatrix),B.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const _e=te+ae,T=Te+ae,w=ne-Le,k=de+(L-Le),Z=H*Te/T*_e,se=K*Te/T*_e;B.projectionMatrix.makePerspective(w,k,Z,se,_e,T),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function oe(B,ie){ie===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ie.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let ie=B.near,be=B.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(be=x.depthFar)),M.near=C.near=P.near=ie,M.far=C.far=P.far=be,(R!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,z=M.far),P.layers.mask=B.layers.mask|2,C.layers.mask=B.layers.mask|4,M.layers.mask=P.layers.mask|C.layers.mask;const L=B.parent,$=M.cameras;oe(M,L);for(let ee=0;ee<$.length;ee++)oe($[ee],L);$.length===2?G(M,P,C):M.projectionMatrix.copy(P.projectionMatrix),ce(B,M,L)};function ce(B,ie,be){be===null?B.matrix.copy(ie.matrixWorld):(B.matrix.copy(be.matrixWorld),B.matrix.invert(),B.matrix.multiply(ie.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ie.projectionMatrix),B.projectionMatrixInverse.copy(ie.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=xa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ue=null;function Oe(B,ie){if(h=ie.getViewerPose(l||o),g=ie,h!==null){const be=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let L=!1;be.length!==M.cameras.length&&(M.cameras.length=0,L=!0);for(let ee=0;ee<be.length;ee++){const te=be[ee];let Te=null;if(p!==null)Te=p.getViewport(te);else{const K=u.getViewSubImage(f,te);Te=K.viewport,ee===0&&(e.setRenderTargetTextures(_,K.colorTexture,f.ignoreDepthValues?void 0:K.depthStencilTexture),e.setRenderTarget(_))}let H=S[ee];H===void 0&&(H=new an,H.layers.enable(ee),H.viewport=new yt,S[ee]=H),H.matrix.fromArray(te.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(te.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Te.x,Te.y,Te.width,Te.height),ee===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),L===!0&&M.cameras.push(H)}const $=s.enabledFeatures;if($&&$.includes("depth-sensing")){const ee=u.getDepthInformation(be[0]);ee&&ee.isValid&&ee.texture&&x.init(e,ee,s.renderState)}}for(let be=0;be<y.length;be++){const L=v[be],$=y[be];L!==null&&$!==void 0&&$.update(L,ie,l||o)}ue&&ue(B,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Pe=new mh;Pe.setAnimationLoop(Oe),this.setAnimationLoop=function(B){ue=B},this.dispose=function(){}}}const ci=new bn,Q0=new at;function eg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,dh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===qt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===qt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=e.get(d),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,ci.copy(v),ci.x*=-1,ci.y*=-1,ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(ci)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tg(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));const I=y.program;n.updateUBOMapping(_,I);const E=e.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){const y=u();_.__bindingPointIndex=y;const v=i.createBuffer(),I=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],v=_.uniforms,I=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,P=v.length;E<P;E++){const C=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,M=C.length;S<M;S++){const R=C[S];if(p(R,E,S,I)===!0){const z=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let J=0;J<F.length;J++){const Y=F[J],W=x(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,z+V,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,V),V+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,v,I){const E=_.value,P=y+"_"+v;if(I[P]===void 0)return typeof E=="number"||typeof E=="boolean"?I[P]=E:I[P]=E.clone(),!0;{const C=I[P];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return I[P]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(_){const y=_.uniforms;let v=0;const I=16;for(let P=0,C=y.length;P<C;P++){const S=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,R=S.length;M<R;M++){const z=S[M],F=Array.isArray(z.value)?z.value:[z.value];for(let V=0,J=F.length;V<J;V++){const Y=F[V],W=x(Y),G=v%I,oe=G%W.boundary,ce=G+oe;v+=oe,ce!==0&&I-ce<W.storage&&(v+=I-ce),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=W.storage}}}const E=v%I;return E>0&&(v+=I-E),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class ng{constructor(e={}){const{canvas:t=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=Qn,this.toneMappingExposure=1;const v=this;let I=!1,E=0,P=0,C=null,S=-1,M=null;const R=new yt,z=new yt;let F=null;const V=new qe(0);let J=0,Y=t.width,W=t.height,G=1,oe=null,ce=null;const ue=new yt(0,0,Y,W),Oe=new yt(0,0,Y,W);let Pe=!1;const B=new qa;let ie=!1,be=!1;const L=new at,$=new at,ee=new D,te=new yt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function K(){return C===null?G:1}let A=n;function pe(b,N){return t.getContext(b,N)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oa}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Me,!1),A===null){const N="webgl2";if(A=pe(N,b),A===null)throw pe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ne,de,ae,Le,_e,T,w,k,Z,se,Q,Ae,xe,Ee,Ze,le,Ce,ze,Be,Re,Je,Xe,dt,U;function ye(){ne=new am(A),ne.init(),Xe=new X0(A,ne),de=new tm(A,ne,e,Xe),ae=new H0(A,ne),de.reverseDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Le=new hm(A),_e=new C0,T=new q0(A,ne,ae,_e,de,Xe,Le),w=new im(v),k=new om(v),Z=new gd(A),dt=new Qp(A,Z),se=new cm(A,Z,Le,dt),Q=new dm(A,se,Z,Le),Be=new um(A,de,T),le=new nm(_e),Ae=new A0(v,w,k,ne,de,dt,le),xe=new eg(v,_e),Ee=new P0,Ze=new F0(ne),ze=new Kp(v,w,k,ae,Q,p,c),Ce=new G0(v,Q,de),U=new tg(A,Le,de,ae),Re=new em(A,ne,Le),Je=new lm(A,ne,Le),Le.programs=Ae.programs,v.capabilities=de,v.extensions=ne,v.properties=_e,v.renderLists=Ee,v.shadowMap=Ce,v.state=ae,v.info=Le}ye();const j=new K0(v,A);this.xr=j,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const b=ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(Y,W,!1))},this.getSize=function(b){return b.set(Y,W)},this.setSize=function(b,N,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,W=N,t.width=Math.floor(b*G),t.height=Math.floor(N*G),q===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Y*G,W*G).floor()},this.setDrawingBufferSize=function(b,N,q){Y=b,W=N,G=q,t.width=Math.floor(b*q),t.height=Math.floor(N*q),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(ue)},this.setViewport=function(b,N,q,X){b.isVector4?ue.set(b.x,b.y,b.z,b.w):ue.set(b,N,q,X),ae.viewport(R.copy(ue).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(Oe)},this.setScissor=function(b,N,q,X){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,N,q,X),ae.scissor(z.copy(Oe).multiplyScalar(G).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(b){ae.setScissorTest(Pe=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){ce=b},this.getClearColor=function(b){return b.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(b=!0,N=!0,q=!0){let X=0;if(b){let O=!1;if(C!==null){const fe=C.texture.format;O=fe===Wa||fe===Ha||fe===Va}if(O){const fe=C.texture.type,we=fe===kn||fe===vi||fe===Rs||fe===ts||fe===ka||fe===Ba,Ie=ze.getClearColor(),De=ze.getClearAlpha(),Ge=Ie.r,He=Ie.g,Ue=Ie.b;we?(g[0]=Ge,g[1]=He,g[2]=Ue,g[3]=De,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Ge,x[1]=He,x[2]=Ue,x[3]=De,A.clearBufferiv(A.COLOR,0,x))}else X|=A.COLOR_BUFFER_BIT}N&&(X|=A.DEPTH_BUFFER_BIT),q&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ee.dispose(),Ze.dispose(),_e.dispose(),w.dispose(),k.dispose(),Q.dispose(),dt.dispose(),U.dispose(),Ae.dispose(),j.dispose(),j.removeEventListener("sessionstart",sc),j.removeEventListener("sessionend",rc),ni.stop()};function re(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const b=Le.autoReset,N=Ce.enabled,q=Ce.autoUpdate,X=Ce.needsUpdate,O=Ce.type;ye(),Le.autoReset=b,Ce.enabled=N,Ce.autoUpdate=q,Ce.needsUpdate=X,Ce.type=O}function Me(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ve(b){const N=b.target;N.removeEventListener("dispose",Ve),_t(N)}function _t(b){Nt(b),_e.remove(b)}function Nt(b){const N=_e.get(b).programs;N!==void 0&&(N.forEach(function(q){Ae.releaseProgram(q)}),b.isShaderMaterial&&Ae.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,q,X,O,fe){N===null&&(N=Te);const we=O.isMesh&&O.matrixWorld.determinant()<0,Ie=eu(b,N,q,X,O);ae.setMaterial(X,we);let De=q.index,Ge=1;if(X.wireframe===!0){if(De=se.getWireframeAttribute(q),De===void 0)return;Ge=2}const He=q.drawRange,Ue=q.attributes.position;let et=He.start*Ge,ft=(He.start+He.count)*Ge;fe!==null&&(et=Math.max(et,fe.start*Ge),ft=Math.min(ft,(fe.start+fe.count)*Ge)),De!==null?(et=Math.max(et,0),ft=Math.min(ft,De.count)):Ue!=null&&(et=Math.max(et,0),ft=Math.min(ft,Ue.count));const pt=ft-et;if(pt<0||pt===1/0)return;dt.setup(O,X,Ie,q,De);let Xt,nt=Re;if(De!==null&&(Xt=Z.get(De),nt=Je,nt.setIndex(Xt)),O.isMesh)X.wireframe===!0?(ae.setLineWidth(X.wireframeLinewidth*K()),nt.setMode(A.LINES)):nt.setMode(A.TRIANGLES);else if(O.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),ae.setLineWidth(Ne*K()),O.isLineSegments?nt.setMode(A.LINES):O.isLineLoop?nt.setMode(A.LINE_LOOP):nt.setMode(A.LINE_STRIP)}else O.isPoints?nt.setMode(A.POINTS):O.isSprite&&nt.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)nt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))nt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ne=O._multiDrawStarts,An=O._multiDrawCounts,it=O._multiDrawCount,dn=De?Z.get(De).bytesPerElement:1,bi=_e.get(X).currentProgram.getUniforms();for(let $t=0;$t<it;$t++)bi.setValue(A,"_gl_DrawID",$t),nt.render(Ne[$t]/dn,An[$t])}else if(O.isInstancedMesh)nt.renderInstances(et,pt,O.count);else if(q.isInstancedBufferGeometry){const Ne=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,An=Math.min(q.instanceCount,Ne);nt.renderInstances(et,pt,An)}else nt.render(et,pt)};function rt(b,N,q){b.transparent===!0&&b.side===zt&&b.forceSinglePass===!1?(b.side=qt,b.needsUpdate=!0,ks(b,N,q),b.side=ei,b.needsUpdate=!0,ks(b,N,q),b.side=zt):ks(b,N,q)}this.compile=function(b,N,q=null){q===null&&(q=b),d=Ze.get(q),d.init(N),y.push(d),q.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),b!==q&&b.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();const X=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const fe=O.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){const Ie=fe[we];rt(Ie,q,O),X.add(Ie)}else rt(fe,q,O),X.add(fe)}),y.pop(),d=null,X},this.compileAsync=function(b,N,q=null){const X=this.compile(b,N,q);return new Promise(O=>{function fe(){if(X.forEach(function(we){_e.get(we).currentProgram.isReady()&&X.delete(we)}),X.size===0){O(b);return}setTimeout(fe,10)}ne.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let un=null;function En(b){un&&un(b)}function sc(){ni.stop()}function rc(){ni.start()}const ni=new mh;ni.setAnimationLoop(En),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(b){un=b,j.setAnimationLoop(b),b===null?ni.stop():ni.start()},j.addEventListener("sessionstart",sc),j.addEventListener("sessionend",rc),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,C),d=Ze.get(b,y.length),d.init(N),y.push(d),$.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),B.setFromProjectionMatrix($),be=this.localClippingEnabled,ie=le.init(this.clippingPlanes,be),m=Ee.get(b,_.length),m.init(),_.push(m),j.enabled===!0&&j.isPresenting===!0){const fe=v.xr.getDepthSensingMesh();fe!==null&&Vr(fe,N,-1/0,v.sortObjects)}Vr(b,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,ce),H=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,H&&ze.addToRenderList(m,b),this.info.render.frame++,ie===!0&&le.beginShadows();const q=d.state.shadowsArray;Ce.render(q,b,N),ie===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(d.setupLights(),N.isArrayCamera){const fe=N.cameras;if(O.length>0)for(let we=0,Ie=fe.length;we<Ie;we++){const De=fe[we];ac(X,O,b,De)}H&&ze.render(b);for(let we=0,Ie=fe.length;we<Ie;we++){const De=fe[we];oc(m,b,De,De.viewport)}}else O.length>0&&ac(X,O,b,N),H&&ze.render(b),oc(m,b,N);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(v,b,N),dt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],ie===!0&&le.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Vr(b,N,q,X){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||B.intersectsSprite(b)){X&&te.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);const we=Q.update(b),Ie=b.material;Ie.visible&&m.push(b,we,Ie,q,te.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||B.intersectsObject(b))){const we=Q.update(b),Ie=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),te.copy(b.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),te.copy(we.boundingSphere.center)),te.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(Ie)){const De=we.groups;for(let Ge=0,He=De.length;Ge<He;Ge++){const Ue=De[Ge],et=Ie[Ue.materialIndex];et&&et.visible&&m.push(b,we,et,q,te.z,Ue)}}else Ie.visible&&m.push(b,we,Ie,q,te.z,null)}}const fe=b.children;for(let we=0,Ie=fe.length;we<Ie;we++)Vr(fe[we],N,q,X)}function oc(b,N,q,X){const O=b.opaque,fe=b.transmissive,we=b.transparent;d.setupLightsView(q),ie===!0&&le.setGlobalState(v.clippingPlanes,q),X&&ae.viewport(R.copy(X)),O.length>0&&zs(O,N,q),fe.length>0&&zs(fe,N,q),we.length>0&&zs(we,N,q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ac(b,N,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new _i(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Us:kn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const fe=d.state.transmissionRenderTarget[X.id],we=X.viewport||R;fe.setSize(we.z,we.w);const Ie=v.getRenderTarget();v.setRenderTarget(fe),v.getClearColor(V),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),H&&ze.render(q);const De=v.toneMapping;v.toneMapping=Qn;const Ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),ie===!0&&le.setGlobalState(v.clippingPlanes,X),zs(b,q,X),T.updateMultisampleRenderTarget(fe),T.updateRenderTargetMipmap(fe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ue=0,et=N.length;Ue<et;Ue++){const ft=N[Ue],pt=ft.object,Xt=ft.geometry,nt=ft.material,Ne=ft.group;if(nt.side===zt&&pt.layers.test(X.layers)){const An=nt.side;nt.side=qt,nt.needsUpdate=!0,cc(pt,q,X,Xt,nt,Ne),nt.side=An,nt.needsUpdate=!0,He=!0}}He===!0&&(T.updateMultisampleRenderTarget(fe),T.updateRenderTargetMipmap(fe))}v.setRenderTarget(Ie),v.setClearColor(V,J),Ge!==void 0&&(X.viewport=Ge),v.toneMapping=De}function zs(b,N,q){const X=N.isScene===!0?N.overrideMaterial:null;for(let O=0,fe=b.length;O<fe;O++){const we=b[O],Ie=we.object,De=we.geometry,Ge=X===null?we.material:X,He=we.group;Ie.layers.test(q.layers)&&cc(Ie,N,q,De,Ge,He)}}function cc(b,N,q,X,O,fe){b.onBeforeRender(v,N,q,X,O,fe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,N,q,X,b,fe),O.transparent===!0&&O.side===zt&&O.forceSinglePass===!1?(O.side=qt,O.needsUpdate=!0,v.renderBufferDirect(q,N,X,O,b,fe),O.side=ei,O.needsUpdate=!0,v.renderBufferDirect(q,N,X,O,b,fe),O.side=zt):v.renderBufferDirect(q,N,X,O,b,fe),b.onAfterRender(v,N,q,X,O,fe)}function ks(b,N,q){N.isScene!==!0&&(N=Te);const X=_e.get(b),O=d.state.lights,fe=d.state.shadowsArray,we=O.state.version,Ie=Ae.getParameters(b,O.state,fe,N,q),De=Ae.getProgramCacheKey(Ie);let Ge=X.programs;X.environment=b.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(b.isMeshStandardMaterial?k:w).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",Ve),Ge=new Map,X.programs=Ge);let He=Ge.get(De);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===we)return hc(b,Ie),He}else Ie.uniforms=Ae.getUniforms(b),b.onBeforeCompile(Ie,v),He=Ae.acquireProgram(Ie,De),Ge.set(De,He),X.uniforms=Ie.uniforms;const Ue=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ue.clippingPlanes=le.uniform),hc(b,Ie),X.needsLights=nu(b),X.lightsStateVersion=we,X.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function lc(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=wr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function hc(b,N){const q=_e.get(b);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function eu(b,N,q,X,O){N.isScene!==!0&&(N=Te),T.resetTextureUnits();const fe=N.fog,we=X.isMeshStandardMaterial?N.environment:null,Ie=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rs,De=(X.isMeshStandardMaterial?k:w).get(X.envMap||we),Ge=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,ft=!!q.morphAttributes.color;let pt=Qn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pt=v.toneMapping);const Xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nt=Xt!==void 0?Xt.length:0,Ne=_e.get(X),An=d.state.lights;if(ie===!0&&(be===!0||b!==M)){const en=b===M&&X.id===S;le.setState(X,b,en)}let it=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==An.state.version||Ne.outputColorSpace!==Ie||O.isBatchedMesh&&Ne.batching===!1||!O.isBatchedMesh&&Ne.batching===!0||O.isBatchedMesh&&Ne.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ne.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ne.instancing===!1||!O.isInstancedMesh&&Ne.instancing===!0||O.isSkinnedMesh&&Ne.skinning===!1||!O.isSkinnedMesh&&Ne.skinning===!0||O.isInstancedMesh&&Ne.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ne.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ne.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ne.instancingMorph===!1&&O.morphTexture!==null||Ne.envMap!==De||X.fog===!0&&Ne.fog!==fe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==le.numPlanes||Ne.numIntersection!==le.numIntersection)||Ne.vertexAlphas!==Ge||Ne.vertexTangents!==He||Ne.morphTargets!==Ue||Ne.morphNormals!==et||Ne.morphColors!==ft||Ne.toneMapping!==pt||Ne.morphTargetsCount!==nt)&&(it=!0):(it=!0,Ne.__version=X.version);let dn=Ne.currentProgram;it===!0&&(dn=ks(X,N,O));let bi=!1,$t=!1,ls=!1;const mt=dn.getUniforms(),vn=Ne.uniforms;if(ae.useProgram(dn.program)&&(bi=!0,$t=!0,ls=!0),X.id!==S&&(S=X.id,$t=!0),bi||M!==b){ae.buffers.depth.getReversed()?(L.copy(b.projectionMatrix),qu(L),Xu(L),mt.setValue(A,"projectionMatrix",L)):mt.setValue(A,"projectionMatrix",b.projectionMatrix),mt.setValue(A,"viewMatrix",b.matrixWorldInverse);const Gn=mt.map.cameraPosition;Gn!==void 0&&Gn.setValue(A,ee.setFromMatrixPosition(b.matrixWorld)),de.logarithmicDepthBuffer&&mt.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,$t=!0,ls=!0)}if(O.isSkinnedMesh){mt.setOptional(A,O,"bindMatrix"),mt.setOptional(A,O,"bindMatrixInverse");const en=O.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),mt.setValue(A,"boneTexture",en.boneTexture,T))}O.isBatchedMesh&&(mt.setOptional(A,O,"batchingTexture"),mt.setValue(A,"batchingTexture",O._matricesTexture,T),mt.setOptional(A,O,"batchingIdTexture"),mt.setValue(A,"batchingIdTexture",O._indirectTexture,T),mt.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&mt.setValue(A,"batchingColorTexture",O._colorsTexture,T));const hs=q.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&Be.update(O,q,dn),($t||Ne.receiveShadow!==O.receiveShadow)&&(Ne.receiveShadow=O.receiveShadow,mt.setValue(A,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=De,vn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(vn.envMapIntensity.value=N.environmentIntensity),$t&&(mt.setValue(A,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&tu(vn,ls),fe&&X.fog===!0&&xe.refreshFogUniforms(vn,fe),xe.refreshMaterialUniforms(vn,X,G,W,d.state.transmissionRenderTarget[b.id]),wr.upload(A,lc(Ne),vn,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(wr.upload(A,lc(Ne),vn,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(A,"center",O.center),mt.setValue(A,"modelViewMatrix",O.modelViewMatrix),mt.setValue(A,"normalMatrix",O.normalMatrix),mt.setValue(A,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const en=X.uniformsGroups;for(let Gn=0,Vn=en.length;Gn<Vn;Gn++){const uc=en[Gn];U.update(uc,dn),U.bind(uc,dn)}}return dn}function tu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function nu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,N,q){_e.get(b.texture).__webglTexture=N,_e.get(b.depthTexture).__webglTexture=q;const X=_e.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const q=_e.get(b);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,q=0){C=b,E=N,P=q;let X=!0,O=null,fe=!1,we=!1;if(b){const De=_e.get(b);if(De.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(De.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(De.__hasExternalTextures)T.rebindTextures(b,_e.get(b.texture).__webglTexture,_e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ue=b.depthTexture;if(De.__boundDepthTexture!==Ue){if(Ue!==null&&_e.has(Ue)&&(b.width!==Ue.image.width||b.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(we=!0);const He=_e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[N])?O=He[N][q]:O=He[N],fe=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?O=_e.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?O=He[q]:O=He,R.copy(b.viewport),z.copy(b.scissor),F=b.scissorTest}else R.copy(ue).multiplyScalar(G).floor(),z.copy(Oe).multiplyScalar(G).floor(),F=Pe;if(ae.bindFramebuffer(A.FRAMEBUFFER,O)&&X&&ae.drawBuffers(b,O),ae.viewport(R),ae.scissor(z),ae.setScissorTest(F),fe){const De=_e.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,De.__webglTexture,q)}else if(we){const De=_e.get(b.texture),Ge=N||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,De.__webglTexture,q||0,Ge)}S=-1},this.readRenderTargetPixels=function(b,N,q,X,O,fe,we){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){ae.bindFramebuffer(A.FRAMEBUFFER,Ie);try{const De=b.texture,Ge=De.format,He=De.type;if(!de.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-X&&q>=0&&q<=b.height-O&&A.readPixels(N,q,X,O,Xe.convert(Ge),Xe.convert(He),fe)}finally{const De=C!==null?_e.get(C).__webglFramebuffer:null;ae.bindFramebuffer(A.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,N,q,X,O,fe,we){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){const De=b.texture,Ge=De.format,He=De.type;if(!de.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-X&&q>=0&&q<=b.height-O){ae.bindFramebuffer(A.FRAMEBUFFER,Ie);const Ue=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ue),A.bufferData(A.PIXEL_PACK_BUFFER,fe.byteLength,A.STREAM_READ),A.readPixels(N,q,X,O,Xe.convert(Ge),Xe.convert(He),0);const et=C!==null?_e.get(C).__webglFramebuffer:null;ae.bindFramebuffer(A.FRAMEBUFFER,et);const ft=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Wu(A,ft,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ue),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,fe),A.deleteBuffer(Ue),A.deleteSync(ft),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,q=0){b.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-q),O=Math.floor(b.image.width*X),fe=Math.floor(b.image.height*X),we=N!==null?N.x:0,Ie=N!==null?N.y:0;T.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,q,0,0,we,Ie,O,fe),ae.unbindTexture()},this.copyTextureToTexture=function(b,N,q=null,X=null,O=0){b.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],N=arguments[2],O=arguments[3]||0,q=null);let fe,we,Ie,De,Ge,He,Ue,et,ft;const pt=b.isCompressedTexture?b.mipmaps[O]:b.image;q!==null?(fe=q.max.x-q.min.x,we=q.max.y-q.min.y,Ie=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,Ge=q.min.y,He=q.isBox3?q.min.z:0):(fe=pt.width,we=pt.height,Ie=pt.depth||1,De=0,Ge=0,He=0),X!==null?(Ue=X.x,et=X.y,ft=X.z):(Ue=0,et=0,ft=0);const Xt=Xe.convert(N.format),nt=Xe.convert(N.type);let Ne;N.isData3DTexture?(T.setTexture3D(N,0),Ne=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Ne=A.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Ne=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const An=A.getParameter(A.UNPACK_ROW_LENGTH),it=A.getParameter(A.UNPACK_IMAGE_HEIGHT),dn=A.getParameter(A.UNPACK_SKIP_PIXELS),bi=A.getParameter(A.UNPACK_SKIP_ROWS),$t=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,pt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,De),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,He);const ls=b.isDataArrayTexture||b.isData3DTexture,mt=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const vn=_e.get(b),hs=_e.get(N),en=_e.get(vn.__renderTarget),Gn=_e.get(hs.__renderTarget);ae.bindFramebuffer(A.READ_FRAMEBUFFER,en.__webglFramebuffer),ae.bindFramebuffer(A.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Vn=0;Vn<Ie;Vn++)ls&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(b).__webglTexture,O,He+Vn),b.isDepthTexture?(mt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(N).__webglTexture,O,ft+Vn),A.blitFramebuffer(De,Ge,fe,we,Ue,et,fe,we,A.DEPTH_BUFFER_BIT,A.NEAREST)):mt?A.copyTexSubImage3D(Ne,O,Ue,et,ft+Vn,De,Ge,fe,we):A.copyTexSubImage2D(Ne,O,Ue,et,ft+Vn,De,Ge,fe,we);ae.bindFramebuffer(A.READ_FRAMEBUFFER,null),ae.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else mt?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(Ne,O,Ue,et,ft,fe,we,Ie,Xt,nt,pt.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Ne,O,Ue,et,ft,fe,we,Ie,Xt,pt.data):A.texSubImage3D(Ne,O,Ue,et,ft,fe,we,Ie,Xt,nt,pt):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,O,Ue,et,fe,we,Xt,nt,pt.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,O,Ue,et,pt.width,pt.height,Xt,pt.data):A.texSubImage2D(A.TEXTURE_2D,O,Ue,et,fe,we,Xt,nt,pt);A.pixelStorei(A.UNPACK_ROW_LENGTH,An),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,it),A.pixelStorei(A.UNPACK_SKIP_PIXELS,dn),A.pixelStorei(A.UNPACK_SKIP_ROWS,bi),A.pixelStorei(A.UNPACK_SKIP_IMAGES,$t),O===0&&N.generateMipmaps&&A.generateMipmap(Ne),ae.unbindTexture()},this.copyTextureToTexture3D=function(b,N,q=null,X=null,O=0){return b.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,b=arguments[2],N=arguments[3],O=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,q,X,O)},this.initRenderTarget=function(b){_e.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),ae.unbindTexture()},this.resetState=function(){E=0,P=0,C=null,ae.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class Ya{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new Ya(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ig extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ga,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new D;class Tr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wh extends Si{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ki;const ms=new D,Bi=new D,Gi=new D,Vi=new he,gs=new he,Sh=new at,ar=new D,xs=new D,cr=new D,ll=new he,yo=new he,hl=new he;class rg extends At{constructor(e=new wh){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new Lt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sg(t,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Tr(n,3,0,!1)),ki.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=ki,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),Sh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-Gi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;lr(ar.set(-.5,-.5,0),Gi,o,Bi,s,r),lr(xs.set(.5,-.5,0),Gi,o,Bi,s,r),lr(cr.set(.5,.5,0),Gi,o,Bi,s,r),ll.set(0,0),yo.set(1,0),hl.set(1,1);let a=e.ray.intersectTriangle(ar,xs,cr,!1,ms);if(a===null&&(lr(xs.set(-.5,.5,0),Gi,o,Bi,s,r),yo.set(0,1),a=e.ray.intersectTriangle(ar,cr,xs,!1,ms),a===null))return;const c=e.ray.origin.distanceTo(ms);c<e.near||c>e.far||t.push({distance:c,point:ms.clone(),uv:cn.getInterpolation(ms,ar,xs,cr,ll,yo,hl,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function lr(i,e,t,n,s,r){Vi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(gs.x=r*Vi.x-s*Vi.y,gs.y=s*Vi.x+r*Vi.y):gs.copy(Vi),i.copy(e),i.x+=gs.x,i.y+=gs.y,i.applyMatrix4(Sh)}class og extends kt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Qt,h=Qt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ul extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hi=new at,dl=new at,hr=[],fl=new wi,ag=new at,vs=new Fe,_s=new as;class pl extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ul(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),fl.copy(e.boundingBox).applyMatrix4(Hi),this.boundingBox.union(fl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),_s.copy(e.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),dl.multiplyMatrices(n,Hi),vs.matrixWorld=dl,vs.raycast(e,hr);for(let o=0,a=hr.length;o<a;o++){const c=hr[o];c.instanceId=r,c.object=this,t.push(c)}hr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new og(new Float32Array(s*this.count),s,this.count,Ga,Sn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class bh extends Si{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Er=new D,Ar=new D,ml=new at,ys=new ah,ur=new as,Mo=new D,gl=new D;class cg extends At{constructor(e=new Lt,t=new bh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Er.fromBufferAttribute(t,s-1),Ar.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Er.distanceTo(Ar);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),ur.radius+=r,e.ray.intersectsSphere(ur)===!1)return;ml.copy(s).invert(),ys.copy(e.ray).applyMatrix4(ml);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){const d=h.getX(x),_=h.getX(x+1),y=dr(this,e,ys,c,d,_);y&&t.push(y)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),d=dr(this,e,ys,c,x,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){const d=dr(this,e,ys,c,x,x+1);d&&t.push(d)}if(this.isLineLoop){const x=dr(this,e,ys,c,g-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dr(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(Er.fromBufferAttribute(o,s),Ar.fromBufferAttribute(o,r),t.distanceSqToSegment(Er,Ar,Mo,gl)>n)return;Mo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Mo);if(!(c<e.near||c>e.far))return{distance:c,point:gl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const xl=new D,vl=new D;class lg extends cg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xl.fromBufferAttribute(t,s),vl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xl.distanceTo(vl);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nr extends kt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],r=[],o=[],a=new D,c=new at;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $a extends Tn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class hg extends $a{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Za(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const fr=new D,wo=new Za,So=new Za,bo=new Za;class ug extends Tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(fr.subVectors(s[0],s[1]).add(s[0]),l=fr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),wo.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),So.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),bo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),So.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),bo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(wo.calc(c),So.calc(c),bo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _l(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function dg(i,e){const t=1-i;return t*t*e}function fg(i,e){return 2*(1-i)*i*e}function pg(i,e){return i*i*e}function Ts(i,e,t,n){return dg(i,e)+fg(i,t)+pg(i,n)}function mg(i,e){const t=1-i;return t*t*t*e}function gg(i,e){const t=1-i;return 3*t*t*i*e}function xg(i,e){return 3*(1-i)*i*i*e}function vg(i,e){return i*i*i*e}function Es(i,e,t,n,s){return mg(i,e)+gg(i,t)+xg(i,n)+vg(i,s)}class Th extends Tn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(e,s.x,r.x,o.x,a.x),Es(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _g extends Tn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(e,s.x,r.x,o.x,a.x),Es(e,s.y,r.y,o.y,a.y),Es(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Eh extends Tn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yg extends Tn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ah extends Tn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ts(e,s.x,r.x,o.x),Ts(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mg extends Tn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ts(e,s.x,r.x,o.x),Ts(e,s.y,r.y,o.y),Ts(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ch extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_l(a,c.x,l.x,h.x,u.x),_l(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var _a=Object.freeze({__proto__:null,ArcCurve:hg,CatmullRomCurve3:ug,CubicBezierCurve:Th,CubicBezierCurve3:_g,EllipseCurve:$a,LineCurve:Eh,LineCurve3:yg,QuadraticBezierCurve:Ah,QuadraticBezierCurve3:Mg,SplineCurve:Ch});class wg extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new _a[s.type]().fromJSON(s))}return this}}class ya extends wg{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Eh(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ah(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Th(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ch(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new $a(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ja extends Lt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,f=new he,p=new D,g=new D,x=new D;let m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=t;_++){const y=n+_*h*s,v=Math.sin(y),I=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*I,o.push(u.x,u.y,u.z),f.x=_/t,f.y=E/(e.length-1),a.push(f.x,f.y);const P=c[3*E+0]*v,C=c[3*E+1],S=c[3*E+0]*I;l.push(P,C,S)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const v=y+_*e.length,I=v,E=v+e.length,P=v+e.length+1,C=v+1;r.push(I,E,C),r.push(P,C,E)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.points,e.segments,e.phiStart,e.phiLength)}}class As extends ja{constructor(e=1,t=1,n=4,s=8){const r=new ya;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new As(e.radius,e.length,e.capSegments,e.radialSegments)}}class fi extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new D,h=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=n+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sn extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const x=[],m=n/2;let d=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(p,2));function _(){const v=new D,I=new D;let E=0;const P=(t-e)/n;for(let C=0;C<=r;C++){const S=[],M=C/r,R=M*(t-e)+e;for(let z=0;z<=s;z++){const F=z/s,V=F*c+a,J=Math.sin(V),Y=Math.cos(V);I.x=R*J,I.y=-M*n+m,I.z=R*Y,u.push(I.x,I.y,I.z),v.set(J,P,Y).normalize(),f.push(v.x,v.y,v.z),p.push(F,1-M),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const M=x[S][C],R=x[S+1][C],z=x[S+1][C+1],F=x[S][C+1];(e>0||S!==0)&&(h.push(M,R,F),E+=3),(t>0||S!==r-1)&&(h.push(R,z,F),E+=3)}l.addGroup(d,E,0),d+=E}function y(v){const I=g,E=new he,P=new D;let C=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;const R=g;for(let z=0;z<=s;z++){const V=z/s*c+a,J=Math.cos(V),Y=Math.sin(V);P.x=S*Y,P.y=m*M,P.z=S*J,u.push(P.x,P.y,P.z),f.push(0,M,0),E.x=J*.5+.5,E.y=Y*.5*M+.5,p.push(E.x,E.y),g++}for(let z=0;z<s;z++){const F=I+z,V=R+z;v===!0?h.push(V,V+1,F):h.push(V+1,V,F),C+=3}l.addGroup(d,C,v===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yi extends sn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new yi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fs extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new D,v=new D,I=new D;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],v),p(t[E+2],I),c(y,v,I,_)}function c(_,y,v,I){const E=I+1,P=[];for(let C=0;C<=E;C++){P[C]=[];const S=_.clone().lerp(v,C/E),M=y.clone().lerp(v,C/E),R=E-C;for(let z=0;z<=R;z++)z===0&&C===E?P[C][z]=S:P[C][z]=S.clone().lerp(M,z/R)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){const M=Math.floor(S/2);S%2===0?(f(P[C][M+1]),f(P[C+1][M]),f(P[C][M])):(f(P[C][M+1]),f(P[C+1][M+1]),f(P[C+1][M]))}}function l(_){const y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const _=new D;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const v=m(_)/2/Math.PI+.5,I=d(_)/Math.PI+.5;o.push(v,1-I)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const y=o[_+0],v=o[_+2],I=o[_+4],E=Math.max(y,v,I),P=Math.min(y,v,I);E>.9&&P<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),I<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){const v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){const _=new D,y=new D,v=new D,I=new D,E=new he,P=new he,C=new he;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),I.copy(_).add(y).add(v).divideScalar(3);const R=m(I);x(E,M+0,_,R),x(P,M+2,y,R),x(C,M+4,v,R)}}function x(_,y,v,I){I<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=I/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.vertices,e.indices,e.radius,e.details)}}class Cr extends Fs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cr(e.radius,e.detail)}}class Rh extends ya{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ya().fromJSON(s))}return this}}const Sg={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Ph(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,p;if(n&&(r=Cg(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Ps(r,o,t,a,c,p,0),o}};function Ph(i,e,t,n,s){let r,o;if(s===kg(i,e,t,n)>0)for(r=e;r<t;r+=n)o=yl(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=yl(r,i[r],i[r+1],o);return o&&Fr(o,o.next)&&(Is(o),o=o.next),o}function Mi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||vt(t.prev,t,t.next)===0)){if(Is(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ps(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Dg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Tg(i,n,s,r):bg(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Is(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Eg(Mi(i),e,t),Ps(i,e,t,n,s,r,2)):o===2&&Ag(i,e,t,n,s,r):Ps(Mi(i),e,t,n,s,r,1);break}}}function bg(i){const e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Xi(s,a,r,c,o,l,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tg(i,e,t,n){const s=i.prev,r=i,o=i.next;if(vt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=Ma(p,g,e,t,n),_=Ma(x,m,e,t,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=d&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xi(a,h,c,u,l,f,y.x,y.y)&&vt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xi(a,h,c,u,l,f,v.x,v.y)&&vt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xi(a,h,c,u,l,f,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xi(a,h,c,u,l,f,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Eg(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Fr(s,r)&&Lh(s,n,n.next,r)&&Ls(s,r)&&Ls(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Is(n),Is(n.next),n=i=r),n=n.next}while(n!==i);return Mi(n)}function Ag(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fg(o,a)){let c=Ih(o,a);o=Mi(o,o.next),c=Mi(c,c.next),Ps(o,e,t,n,s,r,0),Ps(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cg(i,e,t,n){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Ph(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ng(l));for(s.sort(Rg),r=0;r<s.length;r++)t=Pg(s[r],t);return t}function Rg(i,e){return i.x-e.x}function Pg(i,e){const t=Lg(i,e);if(!t)return e;const n=Ih(t,i);return Mi(n,n.next),Mi(t,t.next)}function Lg(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Xi(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ls(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Ig(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Ig(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function Dg(i,e,t,n){let s=i;do s.z===0&&(s.z=Ma(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ug(s)}function Ug(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Ma(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ng(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Og(i,e)&&(Ls(i,e)&&Ls(e,i)&&zg(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||Fr(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function Lh(i,e,t,n){const s=mr(vt(i,e,t)),r=mr(vt(i,e,n)),o=mr(vt(t,n,i)),a=mr(vt(t,n,e));return!!(s!==r&&o!==a||s===0&&pr(i,t,e)||r===0&&pr(i,n,e)||o===0&&pr(t,i,n)||a===0&&pr(t,e,n))}function pr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function mr(i){return i>0?1:i<0?-1:0}function Og(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ls(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function zg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ih(i,e){const t=new wa(i.i,i.x,i.y),n=new wa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yl(i,e,t,n){const s=new wa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Is(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wa(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Cs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Cs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Ml(e),wl(n,e);let o=e.length;t.forEach(Ml);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,wl(n,t[c]);const a=Sg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ml(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ja extends Lt{constructor(e=new Rh([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Bg;let y,v=!1,I,E,P,C;d&&(y=d.getSpacedPoints(h),v=!0,f=!1,I=d.computeFrenetFrames(h,!1),E=new D,P=new D,C=new D),f||(m=0,p=0,g=0,x=0);const S=a.extractPoints(l);let M=S.shape;const R=S.holes;if(!Cs.isClockWise(M)){M=M.reverse();for(let H=0,K=R.length;H<K;H++){const A=R[H];Cs.isClockWise(A)&&(R[H]=A.reverse())}}const F=Cs.triangulateShape(M,R),V=M;for(let H=0,K=R.length;H<K;H++){const A=R[H];M=M.concat(A)}function J(H,K,A){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(K,A)}const Y=M.length,W=F.length;function G(H,K,A){let pe,ne,de;const ae=H.x-K.x,Le=H.y-K.y,_e=A.x-H.x,T=A.y-H.y,w=ae*ae+Le*Le,k=ae*T-Le*_e;if(Math.abs(k)>Number.EPSILON){const Z=Math.sqrt(w),se=Math.sqrt(_e*_e+T*T),Q=K.x-Le/Z,Ae=K.y+ae/Z,xe=A.x-T/se,Ee=A.y+_e/se,Ze=((xe-Q)*T-(Ee-Ae)*_e)/(ae*T-Le*_e);pe=Q+ae*Ze-H.x,ne=Ae+Le*Ze-H.y;const le=pe*pe+ne*ne;if(le<=2)return new he(pe,ne);de=Math.sqrt(le/2)}else{let Z=!1;ae>Number.EPSILON?_e>Number.EPSILON&&(Z=!0):ae<-Number.EPSILON?_e<-Number.EPSILON&&(Z=!0):Math.sign(Le)===Math.sign(T)&&(Z=!0),Z?(pe=-Le,ne=ae,de=Math.sqrt(w)):(pe=ae,ne=Le,de=Math.sqrt(w/2))}return new he(pe/de,ne/de)}const oe=[];for(let H=0,K=V.length,A=K-1,pe=H+1;H<K;H++,A++,pe++)A===K&&(A=0),pe===K&&(pe=0),oe[H]=G(V[H],V[A],V[pe]);const ce=[];let ue,Oe=oe.concat();for(let H=0,K=R.length;H<K;H++){const A=R[H];ue=[];for(let pe=0,ne=A.length,de=ne-1,ae=pe+1;pe<ne;pe++,de++,ae++)de===ne&&(de=0),ae===ne&&(ae=0),ue[pe]=G(A[pe],A[de],A[ae]);ce.push(ue),Oe=Oe.concat(ue)}for(let H=0;H<m;H++){const K=H/m,A=p*Math.cos(K*Math.PI/2),pe=g*Math.sin(K*Math.PI/2)+x;for(let ne=0,de=V.length;ne<de;ne++){const ae=J(V[ne],oe[ne],pe);L(ae.x,ae.y,-A)}for(let ne=0,de=R.length;ne<de;ne++){const ae=R[ne];ue=ce[ne];for(let Le=0,_e=ae.length;Le<_e;Le++){const T=J(ae[Le],ue[Le],pe);L(T.x,T.y,-A)}}}const Pe=g+x;for(let H=0;H<Y;H++){const K=f?J(M[H],Oe[H],Pe):M[H];v?(P.copy(I.normals[0]).multiplyScalar(K.x),E.copy(I.binormals[0]).multiplyScalar(K.y),C.copy(y[0]).add(P).add(E),L(C.x,C.y,C.z)):L(K.x,K.y,0)}for(let H=1;H<=h;H++)for(let K=0;K<Y;K++){const A=f?J(M[K],Oe[K],Pe):M[K];v?(P.copy(I.normals[H]).multiplyScalar(A.x),E.copy(I.binormals[H]).multiplyScalar(A.y),C.copy(y[H]).add(P).add(E),L(C.x,C.y,C.z)):L(A.x,A.y,u/h*H)}for(let H=m-1;H>=0;H--){const K=H/m,A=p*Math.cos(K*Math.PI/2),pe=g*Math.sin(K*Math.PI/2)+x;for(let ne=0,de=V.length;ne<de;ne++){const ae=J(V[ne],oe[ne],pe);L(ae.x,ae.y,u+A)}for(let ne=0,de=R.length;ne<de;ne++){const ae=R[ne];ue=ce[ne];for(let Le=0,_e=ae.length;Le<_e;Le++){const T=J(ae[Le],ue[Le],pe);v?L(T.x,T.y+y[h-1].y,y[h-1].x+A):L(T.x,T.y,u+A)}}}B(),ie();function B(){const H=s.length/3;if(f){let K=0,A=Y*K;for(let pe=0;pe<W;pe++){const ne=F[pe];$(ne[2]+A,ne[1]+A,ne[0]+A)}K=h+m*2,A=Y*K;for(let pe=0;pe<W;pe++){const ne=F[pe];$(ne[0]+A,ne[1]+A,ne[2]+A)}}else{for(let K=0;K<W;K++){const A=F[K];$(A[2],A[1],A[0])}for(let K=0;K<W;K++){const A=F[K];$(A[0]+Y*h,A[1]+Y*h,A[2]+Y*h)}}n.addGroup(H,s.length/3-H,0)}function ie(){const H=s.length/3;let K=0;be(V,K),K+=V.length;for(let A=0,pe=R.length;A<pe;A++){const ne=R[A];be(ne,K),K+=ne.length}n.addGroup(H,s.length/3-H,1)}function be(H,K){let A=H.length;for(;--A>=0;){const pe=A;let ne=A-1;ne<0&&(ne=H.length-1);for(let de=0,ae=h+m*2;de<ae;de++){const Le=Y*de,_e=Y*(de+1),T=K+pe+Le,w=K+ne+Le,k=K+ne+_e,Z=K+pe+_e;ee(T,w,k,Z)}}}function L(H,K,A){c.push(H),c.push(K),c.push(A)}function $(H,K,A){te(H),te(K),te(A);const pe=s.length/3,ne=_.generateTopUV(n,s,pe-3,pe-2,pe-1);Te(ne[0]),Te(ne[1]),Te(ne[2])}function ee(H,K,A,pe){te(H),te(K),te(pe),te(K),te(A),te(pe);const ne=s.length/3,de=_.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Te(de[0]),Te(de[1]),Te(de[3]),Te(de[1]),Te(de[2]),Te(de[3])}function te(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Te(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _a[s.type]().fromJSON(s)),new Ja(n,e.options)}}const Bg={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-u),new he(f,1-g),new he(x,1-d)]:[new he(a,1-c),new he(h,1-u),new he(p,1-g),new he(m,1-d)]}};function Gg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pi extends Fs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pi(e.radius,e.detail)}}class Or extends Fs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Or(e.radius,e.detail)}}class Ka extends Lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,p=new D,g=new he;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let d=0;d<n;d++){const _=d+m,y=_,v=_+n+1,I=_+n+2,E=_+1;a.push(y,v,E),a.push(v,I,E)}}this.setIndex(a),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ht extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const _=[],y=d/n;let v=0;d===0&&o===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){const E=I/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-y),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){const y=h[d][_+1],v=h[d][_],I=h[d+1][_],E=h[d+1][_+1];(d!==0||o>0)&&p.push(y,v,E),(d!==n-1||c<Math.PI)&&p.push(v,I,E)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ji extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class xt extends Si{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dh extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Vg extends Dh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const To=new at,Sl=new D,bl=new D;class Hg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sl),bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bl),t.updateMatrixWorld(),To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Wg extends Hg{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qg extends Dh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Wg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Tl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Tl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oa);const Yg=1,$g={"word-classes":{name:"Word classes",category:"Grammar"},pronouns:{name:"Pronouns",category:"Grammar"},"relative-pronouns":{name:"Relative pronouns",category:"Grammar"},clauses:{name:"Main & subordinate clauses",category:"Grammar"},"relative-clauses":{name:"Relative clauses",category:"Grammar"},conjunctions:{name:"Conjunctions",category:"Grammar"},determiners:{name:"Determiners",category:"Grammar"},prepositions:{name:"Prepositions",category:"Grammar"},"active-passive":{name:"Active & passive voice",category:"Grammar"},"modal-verbs":{name:"Modal verbs",category:"Grammar"},"present-perfect":{name:"Present perfect tense",category:"Grammar"},"past-progressive":{name:"Past progressive tense",category:"Grammar"},formality:{name:"Formal & informal language",category:"Grammar"},"subject-object":{name:"Subject & object",category:"Grammar"},apostrophes:{name:"Apostrophes",category:"Punctuation"},commas:{name:"Commas",category:"Punctuation"},"colons-semicolons":{name:"Colons & semicolons",category:"Punctuation"},"direct-speech":{name:"Direct speech",category:"Punctuation"},"inverted-commas":{name:"Inverted commas",category:"Punctuation"},parenthesis:{name:"Parenthesis",category:"Punctuation"},hyphens:{name:"Hyphens",category:"Punctuation"},"bullet-points":{name:"Bullet points",category:"Punctuation"},"statutory-spellings":{name:"Year 5/6 spellings",category:"Spelling"},homophones:{name:"Homophones",category:"Spelling"},"prefixes-suffixes":{name:"Prefixes & suffixes",category:"Spelling"},"confused-words":{name:"Commonly confused words",category:"Spelling"},"synonyms-antonyms":{name:"Synonyms & antonyms",category:"Vocabulary"},"standard-english":{name:"Standard English",category:"Vocabulary"},"word-meanings":{name:"Prefix & suffix meanings",category:"Vocabulary"}},Zg=[{id:"G001",category:"Grammar",topic:"word-classes",difficulty:1,question:"Which word is a noun?",options:["garden","jump","happy"],answer:"garden",explanation:'A noun names a person, place, thing or idea. "Garden" names a place.'},{id:"G002",category:"Grammar",topic:"word-classes",difficulty:1,question:"Which word is an adjective?",options:["fluffy","quickly","purr"],answer:"fluffy",explanation:'An adjective describes a noun. "Fluffy" describes what something is like.'},{id:"G003",category:"Grammar",topic:"word-classes",difficulty:1,question:"Which word is a verb?",options:["pounced","soft","under"],answer:"pounced",explanation:'A verb is a doing or being word. "Pounced" is an action.'},{id:"G004",category:"Grammar",topic:"word-classes",difficulty:1,question:"Which word is an adverb?",options:["silently","silent","silence"],answer:"silently",explanation:'"Silently" tells us how something is done, so it is an adverb. "Silent" is an adjective and "silence" is a noun.'},{id:"G005",category:"Grammar",topic:"word-classes",difficulty:1,question:"Which word is a proper noun?",options:["London","city","river"],answer:"London",explanation:"Proper nouns name a particular person, place or thing and start with a capital letter."},{id:"G006",category:"Grammar",topic:"word-classes",difficulty:2,question:'Which word is an adverb in: "The cat slept peacefully."?',options:["peacefully","cat","slept"],answer:"peacefully",explanation:'"Peacefully" tells us how the cat slept, so it is an adverb.'},{id:"G007",category:"Grammar",topic:"word-classes",difficulty:2,question:'Which word is an adjective in: "The hungry kitten mewed loudly."?',options:["hungry","mewed","loudly"],answer:"hungry",explanation:'"Hungry" describes the noun "kitten", so it is an adjective. "Loudly" is an adverb.'},{id:"G008",category:"Grammar",topic:"word-classes",difficulty:2,question:"Which word is an abstract noun?",options:["happiness","happily","happy"],answer:"happiness",explanation:'"Happiness" names a feeling, so it is an abstract noun. "Happily" is an adverb and "happy" is an adjective.'},{id:"G009",category:"Grammar",topic:"word-classes",difficulty:3,question:'What word class is "fast" in: "The cat ran fast."?',options:["adverb","adjective","noun"],answer:"adverb",explanation:'Here "fast" tells us how the cat ran, so it is an adverb. In "a fast cat" it would be an adjective.'},{id:"G010",category:"Grammar",topic:"word-classes",difficulty:3,question:'What word class is "light" in: "Please light the candle."?',options:["verb","noun","adjective"],answer:"verb",explanation:'"Light" is the action being done to the candle, so it is a verb here.'},{id:"G011",category:"Grammar",topic:"word-classes",difficulty:3,question:'What word class is "after" in: "We played after lunch."?',options:["preposition","conjunction","verb"],answer:"preposition",explanation:'"After" is followed by a noun ("lunch"), not a clause, so it is a preposition.'},{id:"G012",category:"Grammar",topic:"word-classes",difficulty:2,question:'Which word is a verb in: "The kittens tumble across the rug."?',options:["tumble","kittens","across"],answer:"tumble",explanation:'"Tumble" is what the kittens do, so it is the verb.'},{id:"G013",category:"Grammar",topic:"pronouns",difficulty:1,question:"Which word is a pronoun?",options:["she","cat","sat"],answer:"she",explanation:`A pronoun replaces a noun. "She" can stand in for a girl or woman's name.`},{id:"G014",category:"Grammar",topic:"pronouns",difficulty:2,question:'Which pronoun can replace "Mia and I" in: "Mia and I fed the cat."?',options:["We","Us","They"],answer:"We",explanation:'"Mia and I" is the subject and includes the speaker, so the pronoun is "We".'},{id:"G015",category:"Grammar",topic:"pronouns",difficulty:2,question:"Which sentence uses a possessive pronoun?",options:["The ball is mine.","The ball is red.","I kicked the ball."],answer:"The ball is mine.",explanation:'"Mine" is a possessive pronoun: it shows who owns the ball.'},{id:"G016",category:"Grammar",topic:"pronouns",difficulty:2,question:'Which word is a pronoun in: "The kittens chased them around the garden."?',options:["them","kittens","garden"],answer:"them",explanation:'"Them" replaces a noun (whatever was being chased), so it is a pronoun.'},{id:"G017",category:"Grammar",topic:"pronouns",difficulty:3,question:'Which pronoun completes: "The prize was shared between Sam and ___."?',options:["me","I","myself"],answer:"me",explanation:'After a preposition such as "between" we use the object pronoun "me".'},{id:"G018",category:"Grammar",topic:"relative-pronouns",difficulty:2,question:'Which word completes: "The girl ___ owns the cat is my friend."?',options:["who","which","whose"],answer:"who",explanation:'We use "who" for people. "Which" is for things and "whose" shows possession.'},{id:"G019",category:"Grammar",topic:"relative-pronouns",difficulty:2,question:'Which word completes: "The boy ___ bike was stolen called the police."?',options:["whose","who","which"],answer:"whose",explanation:`"Whose" shows possession: it was the boy's bike.`},{id:"G020",category:"Grammar",topic:"relative-pronouns",difficulty:2,question:'Which word completes: "The book, ___ was on the table, belonged to Ali."?',options:["which","who","whose"],answer:"which",explanation:'"Which" is the relative pronoun for things, such as a book.'},{id:"G021",category:"Grammar",topic:"relative-pronouns",difficulty:3,question:'Which word is the relative pronoun in: "The cake that Gran baked was delicious."?',options:["that","cake","baked"],answer:"that",explanation:'"That" introduces the relative clause "that Gran baked", which tells us more about the cake.'},{id:"G022",category:"Grammar",topic:"relative-pronouns",difficulty:3,question:"Which sentence uses a relative pronoun correctly?",options:["The man who fixed the roof was kind.","The man which fixed the roof was kind.","The man whose fixed the roof was kind."],answer:"The man who fixed the roof was kind.",explanation:'"Who" is used for people. "Which" is for things and "whose" shows possession.'},{id:"G023",category:"Grammar",topic:"clauses",difficulty:2,question:"Which sentence contains a subordinate clause?",options:["The cat slept because it was tired.","The cat ran quickly.","The cat jumped and ran."],answer:"The cat slept because it was tired.",explanation:'"Because it was tired" is a subordinate clause: it adds information but cannot stand alone.'},{id:"G024",category:"Grammar",topic:"clauses",difficulty:2,question:'What is the main clause in: "Although it was raining, the cats played outside."?',options:["the cats played outside","Although it was raining","Although it was"],answer:"the cats played outside",explanation:'"The cats played outside" makes sense on its own, so it is the main clause.'},{id:"G025",category:"Grammar",topic:"clauses",difficulty:1,question:"Which of these is a main clause?",options:["The kitten purred.","when the sun set","because she was hungry"],answer:"The kitten purred.",explanation:"A main clause makes sense on its own. The others start with conjunctions and need more information."},{id:"G026",category:"Grammar",topic:"clauses",difficulty:3,question:'Which part is the subordinate clause in: "The cat hid until the storm passed."?',options:["until the storm passed","The cat hid","the storm"],answer:"until the storm passed",explanation:'"Until the storm passed" depends on the main clause "The cat hid" and cannot stand alone.'},{id:"G027",category:"Grammar",topic:"clauses",difficulty:2,question:"Which sentence has a subordinate clause at the start?",options:["If you finish early, you can read.","I like cats and I like dogs.","The rain fell all day."],answer:"If you finish early, you can read.",explanation:'"If you finish early" is a subordinate clause that begins the sentence, followed by a comma.'},{id:"G028",category:"Grammar",topic:"clauses",difficulty:3,question:"Which sentence contains two main clauses?",options:["I wanted to play, but it was too late.","When I woke up, it was snowing.","The dog that barked was mine."],answer:"I wanted to play, but it was too late.",explanation:'"I wanted to play" and "it was too late" both make sense alone. They are joined by "but".'},{id:"G029",category:"Grammar",topic:"relative-clauses",difficulty:2,question:"Which sentence contains a relative clause?",options:["The cat, which was black, sat on the wall.","The cat sat on the wall because it was warm.","The black cat sat on the wall."],answer:"The cat, which was black, sat on the wall.",explanation:'"Which was black" is a relative clause: it starts with a relative pronoun and tells us more about the cat.'},{id:"G030",category:"Grammar",topic:"relative-clauses",difficulty:2,question:'What is the relative clause in: "My aunt, who lives in Leeds, has three cats."?',options:["who lives in Leeds","My aunt has three cats","has three cats"],answer:"who lives in Leeds",explanation:'"Who lives in Leeds" starts with the relative pronoun "who" and adds information about my aunt.'},{id:"G031",category:"Grammar",topic:"relative-clauses",difficulty:3,question:"Which sentence contains a relative clause?",options:["The house that Jack built is old.","Jack said that the house was old.","Jack was so tired that he slept."],answer:"The house that Jack built is old.",explanation:'In "the house that Jack built", "that" refers back to the house, so it starts a relative clause.'},{id:"G032",category:"Grammar",topic:"relative-clauses",difficulty:3,question:'Which word completes the relative clause: "The pencil ___ I borrowed was broken."?',options:["which","who","whose"],answer:"which",explanation:'A pencil is a thing, so the relative pronoun is "which".'},{id:"G033",category:"Grammar",topic:"conjunctions",difficulty:1,question:"Which word is a coordinating conjunction?",options:["and","because","although"],answer:"and",explanation:'"And" joins two equal parts. "Because" and "although" are subordinating conjunctions.'},{id:"G034",category:"Grammar",topic:"conjunctions",difficulty:2,question:"Which word is a subordinating conjunction?",options:["because","but","or"],answer:"because",explanation:'"Because" introduces a subordinate clause. "But" and "or" are coordinating conjunctions.'},{id:"G035",category:"Grammar",topic:"conjunctions",difficulty:2,question:'Which conjunction best completes: "Sam was tired, ___ he went to bed early."?',options:["so","but","or"],answer:"so",explanation:'"So" shows the result: he went to bed early because he was tired.'},{id:"G036",category:"Grammar",topic:"conjunctions",difficulty:2,question:'Which conjunction best completes: "We stayed indoors ___ it was raining."?',options:["because","but","or"],answer:"because",explanation:'"Because" gives the reason why we stayed indoors.'},{id:"G037",category:"Grammar",topic:"conjunctions",difficulty:3,question:"Which sentence uses a subordinating conjunction?",options:["Unless you hurry, we will miss the bus.","Hurry, or we will miss the bus.","Hurry and catch the bus."],answer:"Unless you hurry, we will miss the bus.",explanation:'"Unless" introduces the subordinate clause "Unless you hurry".'},{id:"G038",category:"Grammar",topic:"conjunctions",difficulty:1,question:'Which word joins the two ideas: "I like milk and I like fish."?',options:["and","like","milk"],answer:"and",explanation:'"And" is a conjunction joining two main clauses.'},{id:"G039",category:"Grammar",topic:"conjunctions",difficulty:3,question:'What word class is "before" in: "Wash your paws before you eat."?',options:["subordinating conjunction","preposition","adjective"],answer:"subordinating conjunction",explanation:'"Before" introduces the clause "you eat" (it has a verb), so it is a subordinating conjunction.'},{id:"G040",category:"Grammar",topic:"determiners",difficulty:1,question:"Which word is a determiner?",options:["the","cat","sat"],answer:"the",explanation:'"The" is a determiner: it comes before a noun and tells us which one.'},{id:"G041",category:"Grammar",topic:"determiners",difficulty:1,question:'Which determiner completes: "I saw ___ elephant at the zoo."?',options:["an","a","many"],answer:"an",explanation:'We use "an" before a vowel sound, like "elephant".'},{id:"G042",category:"Grammar",topic:"determiners",difficulty:2,question:'Which determiner completes: "She ate ___ orange."?',options:["an","a","many"],answer:"an",explanation:'"Orange" starts with a vowel sound, so we use "an".'},{id:"G043",category:"Grammar",topic:"determiners",difficulty:3,question:'Which word is a determiner in: "Those kittens are playful."?',options:["Those","kittens","playful"],answer:"Those",explanation:'"Those" comes before the noun "kittens" and tells us which kittens.'},{id:"G044",category:"Grammar",topic:"determiners",difficulty:3,question:'What word class is "some" in: "Some cats like water."?',options:["determiner","adjective","adverb"],answer:"determiner",explanation:'"Some" comes before the noun "cats" and tells us how many, so it is a determiner.'},{id:"G045",category:"Grammar",topic:"prepositions",difficulty:1,question:"Which word is a preposition?",options:["under","run","blue"],answer:"under",explanation:'A preposition shows position, direction or time. "Under" shows position.'},{id:"G046",category:"Grammar",topic:"prepositions",difficulty:2,question:'Which word completes: "The cat hid ___ the sofa."?',options:["behind","quickly","and"],answer:"behind",explanation:'"Behind" is a preposition showing where the cat hid.'},{id:"G047",category:"Grammar",topic:"prepositions",difficulty:2,question:'Which word is a preposition in: "We walked through the forest."?',options:["through","walked","forest"],answer:"through",explanation:'"Through" shows direction: where we walked.'},{id:"G048",category:"Grammar",topic:"prepositions",difficulty:3,question:'In which sentence is "since" a preposition?',options:["I have lived here since 2019.","Since it was late, we left.","We left since it was late."],answer:"I have lived here since 2019.",explanation:'In the first sentence "since" is followed by a noun (2019), so it is a preposition. In the others it starts a clause.'},{id:"G049",category:"Grammar",topic:"active-passive",difficulty:2,question:"Which sentence is in the passive voice?",options:["The mouse was chased by the cat.","The cat chased the mouse.","The cat is chasing the mouse."],answer:"The mouse was chased by the cat.",explanation:"In the passive voice, the thing the action is done to (the mouse) becomes the subject."},{id:"G050",category:"Grammar",topic:"active-passive",difficulty:2,question:"Which sentence is in the active voice?",options:["Tom broke the window.","The window was broken by Tom.","The window has been broken."],answer:"Tom broke the window.",explanation:"In the active voice, the person doing the action (Tom) is the subject."},{id:"G051",category:"Grammar",topic:"active-passive",difficulty:3,question:'Which is the passive version of: "The children painted the fence."?',options:["The fence was painted by the children.","The children were painting the fence.","The children have painted the fence."],answer:"The fence was painted by the children.",explanation:'The object (the fence) becomes the subject, and the verb becomes "was painted".'},{id:"G052",category:"Grammar",topic:"active-passive",difficulty:3,question:"Which sentence is in the passive voice?",options:["The letters were delivered this morning.","The postman delivered the letters.","The postman was delivering letters."],answer:"The letters were delivered this morning.",explanation:'"Were delivered" is passive. The passive does not always say who did the action.'},{id:"G053",category:"Grammar",topic:"active-passive",difficulty:3,question:"Which sentence is in the passive voice?",options:["The cake was eaten.","The cake was delicious.","The cake was baking."],answer:"The cake was eaten.",explanation:'"Was eaten" is passive: something was done to the cake. "Was delicious" just describes it.'},{id:"G054",category:"Grammar",topic:"modal-verbs",difficulty:1,question:"Which word is a modal verb?",options:["might","quickly","running"],answer:"might",explanation:"Modal verbs such as might, could, will and must show how likely or necessary something is."},{id:"G055",category:"Grammar",topic:"modal-verbs",difficulty:2,question:"Which modal verb shows the most certainty?",options:["will","might","could"],answer:"will",explanation:'"Will" shows that something is certain. "Might" and "could" show possibility.'},{id:"G056",category:"Grammar",topic:"modal-verbs",difficulty:2,question:'Which word is a modal verb in: "You should brush your teeth."?',options:["should","brush","teeth"],answer:"should",explanation:'"Should" is a modal verb that shows advice or obligation.'},{id:"G057",category:"Grammar",topic:"modal-verbs",difficulty:3,question:"Which sentence shows the least certainty?",options:["It might rain later.","It will rain later.","It must be raining."],answer:"It might rain later.",explanation:'"Might" shows only a possibility. "Will" and "must" show certainty.'},{id:"G058",category:"Grammar",topic:"modal-verbs",difficulty:2,question:"Which modal verb shows that something is necessary?",options:["must","might","could"],answer:"must",explanation:'"Must" shows that something is necessary or required.'},{id:"G059",category:"Grammar",topic:"present-perfect",difficulty:2,question:"Which sentence is in the present perfect tense?",options:["I have finished my homework.","I finished my homework.","I am finishing my homework."],answer:"I have finished my homework.",explanation:'The present perfect uses "have" or "has" with a past participle: "have finished".'},{id:"G060",category:"Grammar",topic:"present-perfect",difficulty:2,question:'Which words put this in the present perfect: "She ___ to Spain twice."?',options:["has been","was going","is going"],answer:"has been",explanation:'"Has been" is the present perfect: "has" plus the past participle "been".'},{id:"G061",category:"Grammar",topic:"present-perfect",difficulty:3,question:'Which completes: "They ___ their lunch already."?',options:["have eaten","have ate","has eaten"],answer:"have eaten",explanation:'"They" takes "have", and the past participle of "eat" is "eaten".'},{id:"G062",category:"Grammar",topic:"present-perfect",difficulty:3,question:"Which sentence uses the present perfect correctly?",options:["He has written a letter.","He has wrote a letter.","He have written a letter."],answer:"He has written a letter.",explanation:'"He" takes "has", and the past participle of "write" is "written".'},{id:"G063",category:"Grammar",topic:"past-progressive",difficulty:2,question:"Which sentence is in the past progressive tense?",options:["The cat was sleeping.","The cat slept.","The cat has slept."],answer:"The cat was sleeping.",explanation:'The past progressive uses "was" or "were" with an -ing verb: "was sleeping".'},{id:"G064",category:"Grammar",topic:"past-progressive",difficulty:2,question:'Which words put this in the past progressive: "We ___ when the phone rang."?',options:["were eating","ate","have eaten"],answer:"were eating",explanation:'"Were eating" is past progressive: an action that was in progress in the past.'},{id:"G065",category:"Grammar",topic:"past-progressive",difficulty:3,question:"Which sentence uses the past progressive correctly?",options:["They were playing outside.","They was playing outside.","They were play outside."],answer:"They were playing outside.",explanation:'"They" takes "were", followed by the -ing form "playing".'},{id:"G066",category:"Grammar",topic:"formality",difficulty:1,question:"Which greeting is the most formal for a letter?",options:["Dear Sir or Madam,","Hiya!","Hey there,"],answer:"Dear Sir or Madam,",explanation:'"Dear Sir or Madam" is formal. The others are informal greetings for friends.'},{id:"G067",category:"Grammar",topic:"formality",difficulty:2,question:"Which sentence is the most formal?",options:["I would be grateful if you could reply.","Get back to me soon, OK?","Can you, like, reply?"],answer:"I would be grateful if you could reply.",explanation:'Formal writing is polite and avoids chatty words such as "OK" and "like".'},{id:"G068",category:"Grammar",topic:"formality",difficulty:2,question:'Which phrase is a formal way to say "loads of"?',options:["a great deal of","tons of","lots and lots of"],answer:"a great deal of",explanation:'"A great deal of" is formal. The others are informal.'},{id:"G069",category:"Grammar",topic:"formality",difficulty:3,question:'Which is the most formal word to replace "find out"?',options:["discover","see","get"],answer:"discover",explanation:'"Discover" is a single, more formal verb with the same meaning as "find out".'},{id:"G070",category:"Grammar",topic:"formality",difficulty:3,question:"Which sentence uses the subjunctive form?",options:["If I were you, I would apologise.","If I was you, I'd say sorry.","If I am you, I apologise."],answer:"If I were you, I would apologise.",explanation:'"If I were you" uses the subjunctive, which is found in formal writing.'},{id:"G071",category:"Grammar",topic:"subject-object",difficulty:2,question:'What is the subject of: "The ginger cat chased a butterfly."?',options:["The ginger cat","a butterfly","chased"],answer:"The ginger cat",explanation:"The subject is who or what does the action: the ginger cat."},{id:"G072",category:"Grammar",topic:"subject-object",difficulty:2,question:'What is the object of: "Priya kicked the ball."?',options:["the ball","Priya","kicked"],answer:"the ball",explanation:"The object has the action done to it: the ball was kicked."},{id:"G073",category:"Grammar",topic:"subject-object",difficulty:3,question:'What is the subject of: "Across the field ran the frightened rabbit."?',options:["the frightened rabbit","the field","Across"],answer:"the frightened rabbit",explanation:"The rabbit is doing the running, so it is the subject, even though it comes at the end."},{id:"G074",category:"Grammar",topic:"subject-object",difficulty:3,question:'What is the subject of: "The parcel was delivered by the postman."?',options:["The parcel","the postman","delivered"],answer:"The parcel",explanation:"In a passive sentence, the subject is the thing the action happens to: the parcel."},{id:"P001",category:"Punctuation",topic:"apostrophes",difficulty:1,question:"Which sentence uses the apostrophe correctly for ONE cat?",options:["The cat's tail was fluffy.","The cats tail was fluffy.","The cats' tail was fluffy."],answer:"The cat's tail was fluffy.",explanation:"For one owner, add an apostrophe then s: the cat's tail."},{id:"P002",category:"Punctuation",topic:"apostrophes",difficulty:1,question:'Which is the correct contraction of "do not"?',options:["don't","dont'","do'nt"],answer:"don't",explanation:"The apostrophe goes where the missing letter (o) was: don't."},{id:"P003",category:"Punctuation",topic:"apostrophes",difficulty:1,question:'Which is the correct contraction of "they are"?',options:["they're","their","there"],answer:"they're",explanation:`"They're" is short for "they are". The apostrophe replaces the letter a.`},{id:"P004",category:"Punctuation",topic:"apostrophes",difficulty:2,question:"Which shows toys belonging to several children?",options:["the children's toys","the childrens' toys","the childrens toys"],answer:"the children's toys",explanation:`"Children" is already plural without an s, so add apostrophe + s: children's.`},{id:"P005",category:"Punctuation",topic:"apostrophes",difficulty:2,question:"The bowls belong to three dogs. Which is correct?",options:["the dogs' bowls","the dog's bowls","the dogs bowls'"],answer:"the dogs' bowls",explanation:"For a plural ending in s, put the apostrophe after the s: dogs'."},{id:"P006",category:"Punctuation",topic:"apostrophes",difficulty:2,question:"Which sentence is correct?",options:["It's raining today.","Its raining today.","It's' raining today."],answer:"It's raining today.",explanation:`"It's" means "it is", so it needs an apostrophe.`},{id:"P007",category:"Punctuation",topic:"apostrophes",difficulty:2,question:`What does "we'll" stand for?`,options:["we will","we would","we all"],answer:"we will",explanation:`"We'll" is the contraction of "we will". "We would" becomes "we'd".`},{id:"P008",category:"Punctuation",topic:"apostrophes",difficulty:3,question:"Which sentence is correct?",options:["The cat licked its paw.","The cat licked it's paw.","The cat licked its' paw."],answer:"The cat licked its paw.",explanation:`Possessive "its" has no apostrophe. "It's" always means "it is" or "it has".`},{id:"P009",category:"Punctuation",topic:"apostrophes",difficulty:3,question:"Which sentence is punctuated correctly?",options:["James's bike is new.","James bike's is new.","Jame's bike is new."],answer:"James's bike is new.",explanation:"The name is James, so the possessive adds apostrophe + s after the full name: James's."},{id:"P010",category:"Punctuation",topic:"commas",difficulty:1,question:"Which list is punctuated correctly?",options:["I bought apples, pears and plums.","I bought apples pears and plums.","I bought, apples, pears and plums."],answer:"I bought apples, pears and plums.",explanation:'Commas separate items in a list. No comma is needed straight after "bought".'},{id:"P011",category:"Punctuation",topic:"commas",difficulty:2,question:"Which sentence uses a comma correctly after a fronted adverbial?",options:["After lunch, we played football.","After, lunch we played football.","After lunch we, played football."],answer:"After lunch, we played football.",explanation:'The comma goes after the whole fronted adverbial "After lunch".'},{id:"P012",category:"Punctuation",topic:"commas",difficulty:2,question:"Which sentence invites Grandma to come and eat?",options:["Let's eat, Grandma!","Let's eat Grandma!","Lets eat Grandma!"],answer:"Let's eat, Grandma!",explanation:"The comma shows we are talking to Grandma, not planning to eat her!"},{id:"P013",category:"Punctuation",topic:"commas",difficulty:3,question:"Which sentence uses a comma correctly?",options:["When the bell rang, the children lined up.","When the bell rang the children, lined up.","When, the bell rang the children lined up."],answer:"When the bell rang, the children lined up.",explanation:'The comma goes after the subordinate clause "When the bell rang", before the main clause.'},{id:"P014",category:"Punctuation",topic:"commas",difficulty:3,question:"Which sentence uses commas correctly?",options:["Sadly, the shop was closed.","Sadly the shop, was closed.","Sadly the, shop was closed."],answer:"Sadly, the shop was closed.",explanation:'A comma follows a fronted adverb such as "Sadly".'},{id:"P015",category:"Punctuation",topic:"colons-semicolons",difficulty:2,question:"Which sentence uses a colon correctly?",options:["Pack three things: a hat, a coat and gloves.","Pack: three things a hat, a coat and gloves.","Pack three: things a hat, a coat and gloves."],answer:"Pack three things: a hat, a coat and gloves.",explanation:"A colon can introduce a list after a complete main clause."},{id:"P016",category:"Punctuation",topic:"colons-semicolons",difficulty:2,question:"Which sentence uses a semicolon correctly?",options:["The cat was asleep; the dog was awake.","The cat; was asleep the dog was awake.","The cat was; asleep the dog was awake."],answer:"The cat was asleep; the dog was awake.",explanation:"A semicolon joins two closely linked main clauses."},{id:"P017",category:"Punctuation",topic:"colons-semicolons",difficulty:3,question:"Which sentence uses a colon correctly?",options:["There was one problem: the door was locked.","There was: one problem the door was locked.","There was one: problem the door was locked."],answer:"There was one problem: the door was locked.",explanation:"The colon introduces an explanation of the problem after a complete clause."},{id:"P018",category:"Punctuation",topic:"colons-semicolons",difficulty:3,question:'What best completes: "It was getting late ___ we hurried home."?',options:["a semicolon","a comma","a question mark"],answer:"a semicolon",explanation:"Two main clauses need a semicolon (or a full stop). A comma alone would make a comma splice."},{id:"P019",category:"Punctuation",topic:"colons-semicolons",difficulty:2,question:"What punctuation mark usually introduces a list after a full clause?",options:["a colon","a semicolon","a hyphen"],answer:"a colon",explanation:'A colon introduces a list, e.g. "You need three things: ..."'},{id:"P020",category:"Punctuation",topic:"direct-speech",difficulty:1,question:"Which sentence punctuates the speech correctly?",options:["“Come here,” said Mum.","“Come here” said Mum.","Come here, “said Mum.”"],answer:"“Come here,” said Mum.",explanation:"The spoken words go inside the inverted commas, with a comma before the closing inverted comma."},{id:"P021",category:"Punctuation",topic:"direct-speech",difficulty:2,question:"Which sentence punctuates the question correctly?",options:["“Where are you going?” asked Tom.","“Where are you going,” asked Tom?","“Where are you going”? asked Tom."],answer:"“Where are you going?” asked Tom.",explanation:"The question mark belongs to the spoken words, so it goes inside the inverted commas."},{id:"P022",category:"Punctuation",topic:"direct-speech",difficulty:2,question:"Which sentence is punctuated correctly?",options:["Mia shouted, “Watch out!”","Mia shouted, “Watch out”!","Mia shouted, “watch out”!"],answer:"Mia shouted, “Watch out!”",explanation:"Speech starts with a capital letter and the exclamation mark goes inside the inverted commas."},{id:"P023",category:"Punctuation",topic:"direct-speech",difficulty:3,question:"Which sentence is punctuated correctly?",options:["“I know,” said Sam, “that you took it.”","“I know,” said Sam, “That you took it.”","“I know” said Sam “that you took it.”"],answer:"“I know,” said Sam, “that you took it.”",explanation:"When one spoken sentence is split, the second part continues with a lower-case letter, and commas mark the break."},{id:"P024",category:"Punctuation",topic:"inverted-commas",difficulty:1,question:"What are inverted commas used for?",options:["to show the words someone says","to show possession","to separate items in a list"],answer:"to show the words someone says",explanation:"Inverted commas (speech marks) go around the exact words someone says."},{id:"P025",category:"Punctuation",topic:"inverted-commas",difficulty:2,question:"In: I love cats said Ella. Which words go inside inverted commas?",options:["I love cats","said Ella","I love cats said Ella"],answer:"I love cats",explanation:'Only the spoken words, "I love cats", go inside the inverted commas.'},{id:"P026",category:"Punctuation",topic:"inverted-commas",difficulty:3,question:"Which sentence is reported speech, so needs no inverted commas?",options:["Ali said that he was hungry.","Ali said, “I am hungry.”","“I'm hungry,” said Ali."],answer:"Ali said that he was hungry.",explanation:"Reported speech tells us what someone said without using their exact words."},{id:"P027",category:"Punctuation",topic:"parenthesis",difficulty:2,question:"Which sentence uses brackets correctly?",options:["My cat (a fluffy tabby) loves fish.","My cat (a fluffy) tabby loves fish.","My (cat a fluffy tabby) loves fish."],answer:"My cat (a fluffy tabby) loves fish.",explanation:"Brackets go around the extra information. The sentence still makes sense without it."},{id:"P028",category:"Punctuation",topic:"parenthesis",difficulty:2,question:"Which sentence uses dashes correctly for parenthesis?",options:["Our teacher – Mrs Khan – is very kind.","Our – teacher Mrs Khan is – very kind.","Our teacher Mrs – Khan is very – kind."],answer:"Our teacher – Mrs Khan – is very kind.",explanation:'The dashes surround the extra information "Mrs Khan".'},{id:"P029",category:"Punctuation",topic:"parenthesis",difficulty:3,question:"Which sentence uses commas correctly for parenthesis?",options:["The Thames, which flows through London, is long.","The Thames which flows, through London, is long.","The Thames, which flows through London is long."],answer:"The Thames, which flows through London, is long.",explanation:'A pair of commas surrounds the whole extra information "which flows through London".'},{id:"P030",category:"Punctuation",topic:"parenthesis",difficulty:3,question:'What could replace the brackets: "The puppy (only six weeks old) was tiny."?',options:["a pair of dashes","a pair of colons","a pair of semicolons"],answer:"a pair of dashes",explanation:"Brackets, dashes or commas can all mark parenthesis. Colons and semicolons cannot."},{id:"P031",category:"Punctuation",topic:"hyphens",difficulty:1,question:"Which number is written correctly?",options:["twenty-one","twenty one-","twen-tyone"],answer:"twenty-one",explanation:"Compound numbers from 21 to 99 are joined with a hyphen."},{id:"P032",category:"Punctuation",topic:"hyphens",difficulty:2,question:"Which phrase uses a hyphen correctly?",options:["a well-known author","a well known-author","a-well known author"],answer:"a well-known author",explanation:'"Well-known" works as a single adjective, so the two words are joined by a hyphen.'},{id:"P033",category:"Punctuation",topic:"hyphens",difficulty:2,question:"Which sentence describes a dangerous shark?",options:["I saw a man-eating shark.","I saw a man eating-shark.","I saw a-man eating shark."],answer:"I saw a man-eating shark.",explanation:'"Man-eating" describes the shark. Without the hyphen it could mean a man eating shark!'},{id:"P034",category:"Punctuation",topic:"hyphens",difficulty:3,question:'Why does "re-cover" in "I need to re-cover the chair" need a hyphen?',options:['to avoid confusion with "recover"','because "re" is a word',"to show a contraction"],answer:'to avoid confusion with "recover"',explanation:'"Re-cover" means to cover again. The hyphen stops it being confused with "recover" (get better).'},{id:"P035",category:"Punctuation",topic:"bullet-points",difficulty:2,question:"Which rule should you follow when punctuating bullet points?",options:["Be consistent throughout the list","Put a full stop after the first bullet only","End every bullet with a question mark"],answer:"Be consistent throughout the list",explanation:"Bullet points can be punctuated in different ways, but the punctuation must be consistent."},{id:"P036",category:"Punctuation",topic:"bullet-points",difficulty:3,question:"Which bullet list is punctuated consistently?",options:["• bread  • butter  • jam","• Bread.  • butter  • Jam!","• bread,  • Butter.  • jam?"],answer:"• bread  • butter  • jam",explanation:"In a consistent list each bullet follows the same pattern. Here: lower case, no punctuation."},{id:"P037",category:"Punctuation",topic:"bullet-points",difficulty:2,question:"What punctuation mark usually introduces a list of bullet points?",options:["a colon","a question mark","an apostrophe"],answer:"a colon",explanation:"The sentence before a bulleted list usually ends with a colon."},{id:"S001",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["accommodate","accomodate","acommodate"],answer:"accommodate",explanation:'"Accommodate" has a double c and a double m.'},{id:"S002",category:"Spelling",topic:"statutory-spellings",difficulty:1,question:"Which word is spelt correctly?",options:["necessary","neccessary","necesary"],answer:"necessary",explanation:'"Necessary" has one c and a double s: one collar, two sleeves.'},{id:"S003",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["definite","definate","defenite"],answer:"definite",explanation:'Remember "finite" inside "definite".'},{id:"S004",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["rhythm","rythm","rhythym"],answer:"rhythm",explanation:"Rhythm Helps Your Two Hips Move: r-h-y-t-h-m."},{id:"S005",category:"Spelling",topic:"statutory-spellings",difficulty:3,question:"Which word is spelt correctly?",options:["embarrass","embarass","embbarass"],answer:"embarrass",explanation:'"Embarrass" has a double r and a double s.'},{id:"S006",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["government","goverment","govermant"],answer:"government",explanation:"There is an n before the m: govern + ment."},{id:"S007",category:"Spelling",topic:"statutory-spellings",difficulty:3,question:"Which word is spelt correctly?",options:["conscience","consience","conshience"],answer:"conscience",explanation:'"Conscience" contains the word "science": con + science.'},{id:"S008",category:"Spelling",topic:"statutory-spellings",difficulty:1,question:"Which word is spelt correctly?",options:["because","becuase","becos"],answer:"because",explanation:"Big Elephants Can Always Understand Small Elephants: because."},{id:"S009",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["environment","enviroment","enviromment"],answer:"environment",explanation:"There is an n before the m: environ + ment."},{id:"S010",category:"Spelling",topic:"statutory-spellings",difficulty:3,question:"Which word is spelt correctly?",options:["parliament","parliment","parlament"],answer:"parliament",explanation:'"Parliament" has an "ia" in the middle: parl-ia-ment.'},{id:"S011",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["secretary","secretery","secratary"],answer:"secretary",explanation:'Remember the word "secret" at the start: secret + ary.'},{id:"S012",category:"Spelling",topic:"statutory-spellings",difficulty:3,question:"Which word is spelt correctly?",options:["occurred","occured","ocurred"],answer:"occurred",explanation:'"Occur" has a double c, and the r doubles when adding -ed: occurred.'},{id:"S013",category:"Spelling",topic:"statutory-spellings",difficulty:1,question:"Which word is spelt correctly?",options:["friend","freind","frend"],answer:"friend",explanation:"I will be your friend to the end: fri-end."},{id:"S014",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["restaurant","restaraunt","resturant"],answer:"restaurant",explanation:"Rest + aur + ant: r-e-s-t-a-u-r-a-n-t."},{id:"S015",category:"Spelling",topic:"statutory-spellings",difficulty:3,question:"Which word is spelt correctly?",options:["mischievous","mischievious","mischevous"],answer:"mischievous",explanation:"There is no i before -ous: mischief + ous = mischievous."},{id:"S016",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["sincerely","sincerly","sinserely"],answer:"sincerely",explanation:'Keep the e of "sincere" and add -ly: sincerely.'},{id:"S017",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["vegetable","vegtable","vegetabel"],answer:"vegetable",explanation:"Say it slowly: veg-e-ta-ble."},{id:"S018",category:"Spelling",topic:"statutory-spellings",difficulty:1,question:"Which word is spelt correctly?",options:["temperature","temprature","temperture"],answer:"temperature",explanation:"Tem-per-a-ture: there are four syllables."},{id:"S019",category:"Spelling",topic:"statutory-spellings",difficulty:3,question:"Which word is spelt correctly?",options:["privilege","privelege","priviledge"],answer:"privilege",explanation:'"Privilege" has no d, and it is spelt p-r-i-v-i-l-e-g-e.'},{id:"S020",category:"Spelling",topic:"statutory-spellings",difficulty:2,question:"Which word is spelt correctly?",options:["separate","seperate","seprate"],answer:"separate",explanation:`There's "a rat" in separate.`},{id:"S021",category:"Spelling",topic:"homophones",difficulty:1,question:'Which word completes: "The cats ate ___ dinner."?',options:["their","there","they're"],answer:"their",explanation:'"Their" shows belonging: the dinner belongs to the cats.'},{id:"S022",category:"Spelling",topic:"homophones",difficulty:1,question:'Which word completes: "I would like ___ biscuits."?',options:["two","to","too"],answer:"two",explanation:'"Two" is the number 2.'},{id:"S023",category:"Spelling",topic:"homophones",difficulty:2,question:'Which word completes: "The wind ___ the leaves away."?',options:["blew","blue","blow"],answer:"blew",explanation:'"Blew" is the past tense of "blow". "Blue" is a colour.'},{id:"S024",category:"Spelling",topic:"homophones",difficulty:2,question:'Which word completes: "Please ___ quiet in the library."?',options:["be","bee","by"],answer:"be",explanation:'"Be" is a verb. A "bee" is an insect.'},{id:"S025",category:"Spelling",topic:"homophones",difficulty:2,question:'Which word completes: "We walked ___ the old gate."?',options:["past","passed","pass"],answer:"past",explanation:'"Past" is a preposition meaning "beyond". "Passed" is a verb.'},{id:"S026",category:"Spelling",topic:"homophones",difficulty:3,question:'Which word completes: "The medicine had a strong ___ on her."?',options:["effect","affect","affection"],answer:"effect",explanation:'"Effect" is usually a noun (a result). "Affect" is usually a verb.'},{id:"S027",category:"Spelling",topic:"homophones",difficulty:3,question:'Which word completes: "The ___ of the story was to be kind."?',options:["moral","morale","mortal"],answer:"moral",explanation:'"Moral" is the lesson of a story. "Morale" means confidence or spirit.'},{id:"S028",category:"Spelling",topic:"homophones",difficulty:2,question:`Which word completes: "I can't ___ the noise!"?`,options:["bear","bare","bore"],answer:"bear",explanation:'"Bear" can mean to put up with something. "Bare" means uncovered.'},{id:"S029",category:"Spelling",topic:"homophones",difficulty:3,question:'Which word completes: "The bride walked down the ___."?',options:["aisle","isle","I'll"],answer:"aisle",explanation:`An "aisle" is a walkway. An "isle" is an island and "I'll" means "I will".`},{id:"S030",category:"Spelling",topic:"homophones",difficulty:2,question:'Which word completes: "Can you ___ the bell?"?',options:["hear","here","hair"],answer:"hear",explanation:'"Hear" is what you do with your ears. "Here" is a place.'},{id:"S031",category:"Spelling",topic:"homophones",difficulty:2,question:'Which word completes: "Turn ___ at the crossroads."?',options:["right","write","rite"],answer:"right",explanation:'"Right" is a direction. "Write" means to put words on paper.'},{id:"S032",category:"Spelling",topic:"prefixes-suffixes",difficulty:1,question:'Which prefix makes "happy" mean "not happy"?',options:["un","dis","mis"],answer:"un",explanation:"Un + happy = unhappy."},{id:"S033",category:"Spelling",topic:"prefixes-suffixes",difficulty:2,question:'Which prefix makes the opposite of "appear"?',options:["dis","un","im"],answer:"dis",explanation:"Dis + appear = disappear."},{id:"S034",category:"Spelling",topic:"prefixes-suffixes",difficulty:2,question:'Which prefix makes the opposite of "possible"?',options:["im","un","dis"],answer:"im",explanation:'Before words starting with p, "in" becomes "im": impossible.'},{id:"S035",category:"Spelling",topic:"prefixes-suffixes",difficulty:2,question:'What is "fame" with the suffix -ous?',options:["famous","fameous","famus"],answer:"famous",explanation:"Drop the final e before adding -ous: famous."},{id:"S036",category:"Spelling",topic:"prefixes-suffixes",difficulty:3,question:"Which word is spelt correctly?",options:["responsible","responsable","responcible"],answer:"responsible",explanation:'"Responsible" ends in -ible.'},{id:"S037",category:"Spelling",topic:"prefixes-suffixes",difficulty:3,question:'What is "begin" with the suffix -ing?',options:["beginning","begining","beginnning"],answer:"beginning",explanation:'The stress is on "-gin", so double the n before adding -ing: beginning.'},{id:"S038",category:"Spelling",topic:"prefixes-suffixes",difficulty:2,question:'What is "happy" with the suffix -ly?',options:["happily","happyly","happly"],answer:"happily",explanation:"Change the y to i before adding -ly: happily."},{id:"S039",category:"Spelling",topic:"prefixes-suffixes",difficulty:3,question:"Which word is spelt correctly?",options:["noticeable","noticable","noticeible"],answer:"noticeable",explanation:'Keep the e of "notice" so the c still sounds soft: noticeable.'},{id:"S040",category:"Spelling",topic:"prefixes-suffixes",difficulty:3,question:"Which word is spelt correctly?",options:["official","offitial","offishal"],answer:"official",explanation:'"Office" becomes "official", so it ends -cial.'},{id:"S041",category:"Spelling",topic:"prefixes-suffixes",difficulty:1,question:'What is "enjoy" with the suffix -ment?',options:["enjoyment","enjoiment","enjoyement"],answer:"enjoyment",explanation:"Just add -ment: enjoy + ment = enjoyment."},{id:"S042",category:"Spelling",topic:"confused-words",difficulty:2,question:'Which word completes: "Can I ___ your pencil, please?"?',options:["borrow","lend","loan"],answer:"borrow",explanation:"You borrow something from someone. You lend something to someone."},{id:"S043",category:"Spelling",topic:"confused-words",difficulty:3,question:'Which word completes: "Please ___ your bag on the floor."?',options:["lay","lie","lain"],answer:"lay",explanation:'You "lay" an object down. People and animals "lie" down.'},{id:"S044",category:"Spelling",topic:"confused-words",difficulty:2,question:'Which word completes: "She is taller ___ her brother."?',options:["than","then","that"],answer:"than",explanation:'"Than" is used for comparing. "Then" is about time.'},{id:"S045",category:"Spelling",topic:"confused-words",difficulty:2,question:'Which word completes: "Will you ___ me how to swim?"?',options:["teach","learn","learnt"],answer:"teach",explanation:"A teacher teaches; a learner learns."},{id:"S046",category:"Spelling",topic:"confused-words",difficulty:3,question:'Which word completes: "There were ___ cats than dogs at the show."?',options:["fewer","less","lesser"],answer:"fewer",explanation:'Use "fewer" for things you can count, like cats. Use "less" for amounts, like water.'},{id:"S047",category:"Spelling",topic:"confused-words",difficulty:2,question:'Which word completes: "Be careful not to ___ your keys."?',options:["lose","loose","lost"],answer:"lose",explanation:'"Lose" means to misplace. "Loose" means not tight.'},{id:"S048",category:"Spelling",topic:"confused-words",difficulty:3,question:'Which word completes: "I ___ the instructions carefully."?',options:["followed","fallowed","fellowed"],answer:"followed",explanation:'"Followed" is the past tense of "follow". "Fallow" describes unused farmland.'},{id:"V001",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:1,question:'Which word is a synonym for "big"?',options:["large","tiny","slow"],answer:"large",explanation:'Synonyms have the same or similar meaning. "Large" means big.'},{id:"V002",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:1,question:'Which word is an antonym of "hot"?',options:["cold","warm","sunny"],answer:"cold",explanation:'Antonyms have opposite meanings. "Cold" is the opposite of "hot".'},{id:"V003",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:2,question:'Which word is a synonym for "furious"?',options:["angry","calm","curious"],answer:"angry",explanation:'"Furious" means extremely angry.'},{id:"V004",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:2,question:'Which word is an antonym of "generous"?',options:["mean","kind","giving"],answer:"mean",explanation:"A generous person shares; a mean person does not."},{id:"V005",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:3,question:'Which word is a synonym for "reluctant"?',options:["unwilling","eager","relieved"],answer:"unwilling",explanation:'"Reluctant" means not wanting to do something: unwilling.'},{id:"V006",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:3,question:'Which word is an antonym of "ancient"?',options:["modern","old","antique"],answer:"modern",explanation:'"Ancient" means very old, so the opposite is "modern".'},{id:"V007",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:2,question:'Which word is a synonym for "exhausted"?',options:["worn out","excited","expensive"],answer:"worn out",explanation:'"Exhausted" means extremely tired: worn out.'},{id:"V008",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:3,question:'Which word is a synonym for "scarce"?',options:["rare","frightened","plentiful"],answer:"rare",explanation:`"Scarce" means hard to find: rare. Don't confuse it with "scared"!`},{id:"V009",category:"Vocabulary",topic:"synonyms-antonyms",difficulty:1,question:'Which word is an antonym of "noisy"?',options:["quiet","loud","busy"],answer:"quiet",explanation:'The opposite of "noisy" is "quiet".'},{id:"V010",category:"Vocabulary",topic:"standard-english",difficulty:1,question:"Which sentence is written in Standard English?",options:["We were playing outside.","We was playing outside.","We is playing outside."],answer:"We were playing outside.",explanation:'"We" takes "were" in the past tense.'},{id:"V011",category:"Vocabulary",topic:"standard-english",difficulty:2,question:"Which sentence is written in Standard English?",options:["I haven't got any sweets.","I haven't got no sweets.","I ain't got no sweets."],answer:"I haven't got any sweets.",explanation:`Standard English avoids double negatives such as "haven't got no".`},{id:"V012",category:"Vocabulary",topic:"standard-english",difficulty:2,question:"Which sentence is written in Standard English?",options:["Those books are mine.","Them books are mine.","That books are mine."],answer:"Those books are mine.",explanation:'"Those" is the determiner for plural things. "Them" is a pronoun, not a determiner.'},{id:"V013",category:"Vocabulary",topic:"standard-english",difficulty:3,question:"Which sentence is written in Standard English?",options:["She did it really well.","She done it really good.","She did it real good."],answer:"She did it really well.",explanation:'Use "did" (not "done") and the adverb "well" (not "good") to describe how she did it.'},{id:"V014",category:"Vocabulary",topic:"standard-english",difficulty:2,question:'Which word completes: "I ___ my homework yesterday."?',options:["did","done","doed"],answer:"did",explanation:'The simple past of "do" is "did". "Done" needs "have": "I have done".'},{id:"V015",category:"Vocabulary",topic:"standard-english",difficulty:3,question:"Which sentence is written in Standard English?",options:["He should have known.","He should of known.","He should've of known."],answer:"He should have known.",explanation:`It is "should have" (short form "should've"). "Should of" is a common mistake.`},{id:"V016",category:"Vocabulary",topic:"standard-english",difficulty:3,question:"Which sentence is written in Standard English?",options:["Sam and I went home.","Me and Sam went home.","Sam and me went home."],answer:"Sam and I went home.",explanation:'This is the subject of the sentence, so use "I": Sam and I went home.'},{id:"V017",category:"Vocabulary",topic:"word-meanings",difficulty:2,question:'What does "sub" mean in "submarine"?',options:["under","over","again"],answer:"under",explanation:'"Sub" means under: a submarine goes under the sea.'},{id:"V018",category:"Vocabulary",topic:"word-meanings",difficulty:2,question:'What does "auto" mean in "autobiography"?',options:["self","many","far"],answer:"self",explanation:'"Auto" means self: an autobiography is the story of your own life.'},{id:"V019",category:"Vocabulary",topic:"word-meanings",difficulty:1,question:'What does "re" mean in "replay"?',options:["again","not","before"],answer:"again",explanation:'"Re" means again: replay means play again.'},{id:"V020",category:"Vocabulary",topic:"word-meanings",difficulty:3,question:'What does "anti" mean in "antiseptic"?',options:["against","before","after"],answer:"against",explanation:'"Anti" means against: antiseptic works against germs.'},{id:"V021",category:"Vocabulary",topic:"word-meanings",difficulty:2,question:'What does the suffix "-less" mean in "fearless"?',options:["without","full of","able to"],answer:"without",explanation:'"-less" means without: fearless means without fear.'},{id:"V022",category:"Vocabulary",topic:"word-meanings",difficulty:2,question:'What does "tele" mean in "telescope"?',options:["far","small","light"],answer:"far",explanation:'"Tele" means far: a telescope helps you see things far away.'},{id:"V023",category:"Vocabulary",topic:"word-meanings",difficulty:3,question:'What does "super" mean in "superhuman"?',options:["above or beyond","below","against"],answer:"above or beyond",explanation:'"Super" means above or beyond: superhuman means beyond normal human ability.'},{id:"V024",category:"Vocabulary",topic:"word-meanings",difficulty:1,question:'What does the suffix "-ful" mean in "hopeful"?',options:["full of","without","again"],answer:"full of",explanation:'"-ful" means full of: hopeful means full of hope.'},{id:"V025",category:"Vocabulary",topic:"word-meanings",difficulty:3,question:'What does "mis" mean in "misunderstand"?',options:["wrongly","again","under"],answer:"wrongly",explanation:'"Mis" means wrongly: to misunderstand is to understand wrongly.'}],Qa={version:Yg,topics:$g,questions:Zg},ge={minX:-62,maxX:62,minZ:-36,maxZ:36,safeWestX:-50,safeEastX:50,hedgeX:0,gateZs:[-22,0,22],gateHalf:3.2},zr=.5,jg=1.25,Jg=2.4,Kg=24,Qg=7.8,Sa={easy:{label:"Easy · Year 4–5",weights:{1:4,2:1,3:0}},normal:{label:"Normal · Year 6",weights:{1:1,2:4,3:1}},hard:{label:"Hard · Year 6 Challenge",weights:{1:0,2:1,3:3}}},ba={easy:{label:"Easy",crossTime:60,catcherSpeed:.86,catcherReaction:[.45,.7],prediction:.35,coordination:.2,catcherLunge:0,runnerSkill:[.35,.7]},normal:{label:"Normal",crossTime:45,catcherSpeed:.88,catcherReaction:[.32,.5],prediction:.5,coordination:.5,catcherLunge:.05,runnerSkill:[.45,.85]},hard:{label:"Hard",crossTime:36,catcherSpeed:.97,catcherReaction:[.22,.36],prediction:.85,coordination:.85,catcherLunge:.35,runnerSkill:[.55,.95]}},El={classic:{label:"Classic",desc:"Survive the crossings set by your teacher (default 3)."},practice:{label:"Practice",desc:"Unlimited crossings: keep running and answering until everyone is caught."},sats:{label:"SATs Challenge",desc:"Three crossings of Year 6 SATs-style questions only."}},Al=["relative-pronouns","clauses","relative-clauses","conjunctions","determiners","active-passive","modal-verbs","present-perfect","past-progressive","formality","subject-object","apostrophes","colons-semicolons","direct-speech","parenthesis","hyphens","bullet-points","statutory-spellings","homophones","prefixes-suffixes","standard-english"],Cl={gate:2.5,exit:1.5},Wi={correct:10,crossing:5,catch:5,streakBonus:15,streakLen:3},ex={eduLevel:"normal",aiLevel:"normal",mode:"classic",topics:null,aiCats:19,catcherSpeedMult:1,penalties:!0,crossings:3,sensitivity:1,volume:.7,invertY:!1,cat:{name:"Whiskers",fur:"#f08a24",pattern:"tabby",eyes:"#5fd16a",hat:"none"}},Ta=[["Ginger","#f08a24"],["Midnight","#2b2b33"],["Snow","#f4f1ea"],["Smoke","#8d939c"],["Cream","#ecd3a5"],["Cocoa","#7a4a2a"],["Blue","#6f86a8"],["Lilac","#b8a4c9"]],Ea=[["Tabby","tabby"],["Solid","solid"],["Tuxedo","tuxedo"],["Calico","calico"],["Siamese","siamese"]],Aa=[["Green","#5fd16a"],["Amber","#f2b630"],["Blue","#4fb3ff"],["Copper","#d9692b"]],Ds=[{id:"none",label:"No hat",cost:0},{id:"bow",label:"Bow",cost:0},{id:"party",label:"Party hat",cost:50},{id:"flower",label:"Flower crown",cost:150},{id:"beanie",label:"Bobble hat",cost:300},{id:"tophat",label:"Top hat",cost:500},{id:"wizard",label:"Wizard hat",cost:800},{id:"crown",label:"Crown",cost:1200}],tx=[{stars:1,answered:3,pct:.5},{stars:2,answered:6,pct:.7},{stars:3,answered:10,pct:.85}],nx=["Biscuit","Pickle","Mochi","Nugget","Pepper","Socks","Tofu","Waffles","Ziggy","Bean","Clover","Domino","Fudge","Gizmo","Hazel","Jinx","Kiwi","Luna","Marmalade","Noodle","Olive","Pumpkin","Quill","Rascal","Sprout","Tiger","Velvet","Wasabi","Yuzu","Zorro"];function ec(i){let e=i>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const bt=(i,e,t)=>e+i()*(t-e);function Uh(i,e){for(let t=e.length-1;t>0;t--){const n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function ix(i=7){const e=ec(i),t=[],n=[],s=[],{gateZs:r,gateHalf:o,hedgeX:a,minZ:c,maxZ:l}=ge,h=[c,...r.flatMap(_=>[_-o,_+o]),l];for(let _=0;_<h.length;_+=2)n.push({minX:a-.7,maxX:a+.7,minZ:h[_],maxZ:h[_+1],h:2.6,kind:"hedge"});const u=(_,y,v)=>{if(Math.abs(_)<8+v){for(const I of r)if(Math.abs(y-I)<o+2.5+v)return!0}return Math.abs(_)<2.5+v||Math.abs(_)>45-v||y<c+2.5+v||y>l-2.5-v},f=[],p=(_,y,v)=>{if(u(_,y,v))return!1;for(const I of f){const E=I.x-_,P=I.z-y;if(E*E+P*P<(I.r+v+2.4)**2)return!1}return!0},g=_=>({..._,x:-_.x,z:-_.z}),x=(_,y,v)=>{_.push(y,g(y)),f.push({x:y.x,z:y.z,r:v},{x:-y.x,z:-y.z,r:v})},m=[{type:"shed",x:-24,z:-11,w:4.2,d:3.4,rot:0},{type:"shed",x:-32,z:26,w:3.6,d:3.6,rot:0},{type:"tower",x:-14,z:30,r:1.5},{type:"pond",x:-36,z:3,r:3.2}];for(const _ of m)if(_.type==="shed"){const y={minX:_.x-_.w/2,maxX:_.x+_.w/2,minZ:_.z-_.d/2,maxZ:_.z+_.d/2,h:2.8,kind:"shed"};n.push(y,{minX:-y.maxX,maxX:-y.minX,minZ:-y.maxZ,maxZ:-y.minZ,h:2.8,kind:"shed"}),f.push({x:_.x,z:_.z,r:Math.max(_.w,_.d)/2+.5},{x:-_.x,z:-_.z,r:Math.max(_.w,_.d)/2+.5})}else _.type==="tower"?x(t,{x:_.x,z:_.z,r:_.r,h:4.5,kind:"tower"},_.r):_.type==="pond"&&x(t,{x:_.x,z:_.z,r:_.r,h:.4,kind:"pond",solid:!0},_.r);const d=(_,y,v,I,E=400)=>{let P=0;for(let C=0;C<E&&P<_;C++){const S=bt(e,-44,-4),M=bt(e,c+3,l-3),R=bt(e,y,v);p(S,M,R)&&(I(S,M,R),P++)}};return d(11,.55,.75,(_,y,v)=>x(t,{x:_,z:y,r:v,h:9,kind:"tree",scale:bt(e,.85,1.3)},v+.6)),d(5,1.2,1.9,(_,y,v)=>x(t,{x:_,z:y,r:v,h:1.9,kind:"rock",seed:e()},v)),d(5,.6,.85,(_,y,v)=>x(t,{x:_,z:y,r:v,h:.75,kind:"pebble",seed:e()},v)),d(6,.8,1,(_,y,v)=>{const I=e()<.5,E=I?1.8:.7,P=I?.45:.7,C=e()<.5,S={minX:_-(C?P:E),maxX:_+(C?P:E),minZ:y-(C?E:P),maxZ:y+(C?E:P),h:I?.8:.95,kind:I?"log":"crate"};n.push(S,{...S,minX:-S.maxX,maxX:-S.minX,minZ:-S.maxZ,maxZ:-S.minZ}),f.push({x:_,z:y,r:E},{x:-_,z:-y,r:E})}),d(9,1.4,2,(_,y,v)=>x(s,{x:_,z:y,r:v},v*.6)),{circles:t,boxes:n,bushes:s}}function sx(i,e,t,n=0,s=!1){for(const r of i.circles){if(s&&r.h<1&&!r.solid)continue;const o=e-r.x,a=t-r.z;if(o*o+a*a<(r.r+n)**2)return!0}for(const r of i.boxes)if(!(s&&r.h<1)&&e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n)return!0;return!1}function rx(i,e,t){for(const n of i.bushes){const s=e-n.x,r=t-n.z;if(s*s+r*r<(n.r*.85)**2)return!0}return!1}const Zn=1;class ox{constructor(e){this.world=e,this.ox=ge.minX,this.oz=ge.minZ,this.w=Math.ceil((ge.maxX-ge.minX)/Zn),this.h=Math.ceil((ge.maxZ-ge.minZ)/Zn),this.blocked=new Uint8Array(this.w*this.h);for(let n=0;n<this.h;n++)for(let s=0;s<this.w;s++){const r=this.ox+(s+.5)*Zn,o=this.oz+(n+.5)*Zn,a=s===0||n===0||s===this.w-1||n===this.h-1;this.blocked[n*this.w+s]=a||sx(e,r,o,zr+.25)?1:0}const t=this.w*this.h;this.g=new Float32Array(t),this.f=new Float32Array(t),this.parent=new Int32Array(t),this.stamp=new Uint32Array(t),this.closed=new Uint32Array(t),this.run=1,this.heap=new Int32Array(t*4)}cellOf(e,t){const n=Math.max(0,Math.min(this.w-1,Math.floor((e-this.ox)/Zn))),s=Math.max(0,Math.min(this.h-1,Math.floor((t-this.oz)/Zn)));return[n,s]}isBlockedWorld(e,t){const[n,s]=this.cellOf(e,t);return this.blocked[s*this.w+n]===1}center(e){const t=e%this.w,n=e/this.w|0;return{x:this.ox+(t+.5)*Zn,z:this.oz+(n+.5)*Zn}}lineClear(e,t,n,s){const r=n-e,o=s-t,a=Math.hypot(r,o),c=Math.ceil(a/.45);for(let l=1;l<=c;l++){const h=l/c;if(this.isBlockedWorld(e+r*h,t+o*h))return!1}return!0}nearestOpen(e,t){if(!this.blocked[t*this.w+e])return t*this.w+e;for(let n=1;n<8;n++)for(let s=-n;s<=n;s++)for(let r=-n;r<=n;r++){const o=e+r,a=t+s;if(!(o<0||a<0||o>=this.w||a>=this.h)&&!this.blocked[a*this.w+o])return a*this.w+o}return-1}findPath(e,t,n,s){if(this.lineClear(e,t,n,s))return[{x:n,z:s}];const[r,o]=this.cellOf(e,t),[a,c]=this.cellOf(n,s),l=this.nearestOpen(r,o),h=this.nearestOpen(a,c);if(l<0||h<0)return null;const u=++this.run,{g:f,f:p,parent:g,stamp:x,closed:m,heap:d,w:_}=this,y=h%_,v=h/_|0,I=W=>{const G=Math.abs(W%_-y),oe=Math.abs((W/_|0)-v);return Math.max(G,oe)+.414*Math.min(G,oe)};let E=0;const P=W=>{let G=E++;for(d[G]=W;G>0;){const oe=G-1>>1;if(p[d[oe]]<=p[d[G]])break;[d[oe],d[G]]=[d[G],d[oe]],G=oe}},C=()=>{const W=d[0];d[0]=d[--E];let G=0;for(;;){const oe=2*G+1,ce=oe+1;let ue=G;if(oe<E&&p[d[oe]]<p[d[ue]]&&(ue=oe),ce<E&&p[d[ce]]<p[d[ue]]&&(ue=ce),ue===G)break;[d[ue],d[G]]=[d[G],d[ue]],G=ue}return W};x[l]=u,f[l]=0,p[l]=I(l),g[l]=-1,P(l);let S=!1,M=0;for(;E>0&&M++<2e4;){const W=C();if(m[W]===u)continue;if(m[W]=u,W===h){S=!0;break}const G=W%_,oe=W/_|0;for(let ce=-1;ce<=1;ce++)for(let ue=-1;ue<=1;ue++){if(!ue&&!ce)continue;const Oe=G+ue,Pe=oe+ce;if(Oe<0||Pe<0||Oe>=_||Pe>=this.h)continue;const B=Pe*_+Oe;if(this.blocked[B]||m[B]===u||ue&&ce&&(this.blocked[oe*_+Oe]||this.blocked[Pe*_+G]))continue;const ie=f[W]+(ue&&ce?1.414:1);(x[B]!==u||ie<f[B])&&(x[B]=u,f[B]=ie,p[B]=ie+I(B),g[B]=W,P(B))}}if(!S)return null;const R=[];for(let W=h;W!==-1;W=g[W])R.push(W);R.reverse();const z=R.map(W=>this.center(W));z[z.length-1]={x:n,z:s};const F=[];let V=e,J=t,Y=0;for(;Y<z.length-1;){let W=Y+1;for(let G=z.length-1;G>Y+1;G--)if(this.lineClear(V,J,z[G].x,z[G].z)){W=G;break}F.push(z[W]),V=z[W].x,J=z[W].z,Y=W}return F.length||F.push({x:n,z:s}),F}}class Rl{constructor(e,{name:t,isPlayer:n=!1,appearance:s,baseSpeed:r=7,skill:o=.6}){this.id=e,this.name=t,this.isPlayer=n,this.appearance=s,this.role="runner",this.baseSpeed=r,this.skill=o,this.pos={x:0,y:0,z:0},this.prev={x:0,z:0},this.vel={x:0,y:0,z:0},this.yaw=0,this.onGround=!0,this.stamina=1,this.sprinting=!1,this.boostT=0,this.slowT=0,this.shieldT=0,this.exited=!1,this.slideT=0,this.slideCd=0,this.slideDir={x:0,z:0},this.jumpCd=0,this.stunT=0,this.tagCd=0,this.lungeT=0,this.landT=0,this.safe=!1,this.answered=!1,this.hidden=!1,this.input={mx:0,mz:0,sprint:!1,jump:!1,slide:!1},this.stats={crossings:0,catches:0,correct:0,answered:0},this.caughtAt=null,this.speedMult=1,this.brain=null,this.events=[]}get speed(){return Math.hypot(this.vel.x,this.vel.z)}setInput(e,t,n=!1,s=!1,r=!1){const o=Math.hypot(e,t);o>1&&(e/=o,t/=o);const a=this.input;a.mx=e,a.mz=t,a.sprint=n,a.jump=s,a.slide=r}}const ax=1.42,cx=1.32,lx=.6,hx=2.1,ux=.24,dx=.17;function Pl(i){let e=i.baseSpeed*i.speedMult;return i.boostT>0&&(e*=cx),i.slowT>0&&(e*=lx),e}function Ll(i,e,t,n){i.events.length=0;const s=i.input;if(i.boostT=Math.max(0,i.boostT-e),i.slowT=Math.max(0,i.slowT-e),i.shieldT=Math.max(0,i.shieldT-e),i.slideCd=Math.max(0,i.slideCd-e),i.jumpCd=Math.max(0,i.jumpCd-e),i.tagCd=Math.max(0,i.tagCd-e),i.lungeT=Math.max(0,i.lungeT-e),i.landT=Math.max(0,i.landT-e),i.prev.x=i.pos.x,i.prev.z=i.pos.z,i.stunT>0)i.stunT-=e,i.vel.x*=Math.exp(-8*e),i.vel.z*=Math.exp(-8*e);else{const l=Math.abs(s.mx)+Math.abs(s.mz)>.05;s.sprint&&l&&i.onGround!==null&&i.stamina>(i.sprinting?0:.12)?(i.sprinting=!0,i.stamina=Math.max(0,i.stamina-ux*e)):(i.sprinting=!1,i.stamina=Math.min(1,i.stamina+dx*e*(l?1:1.6)));let u=Pl(i)*(i.sprinting?ax:1);if(i.hidden&&(u*=.82),s.slide&&i.slideCd<=0&&i.onGround&&l){const f=Math.hypot(s.mx,s.mz);i.slideDir.x=s.mx/f,i.slideDir.z=s.mz/f,i.slideT=.34,i.slideCd=1.4,i.events.push("slide")}if(i.slideT>0){i.slideT-=e;const f=Pl(i)*hx;i.vel.x=i.slideDir.x*f,i.vel.z=i.slideDir.z*f}else{const f=s.mx*u,p=s.mz*u,g=i.onGround?11:3.5,x=1-Math.exp(-g*e);i.vel.x+=(f-i.vel.x)*x,i.vel.z+=(p-i.vel.z)*x}s.jump&&i.onGround&&i.jumpCd<=0&&(i.vel.y=Qg,i.onGround=!1,i.jumpCd=.45,i.events.push("jump"))}i.onGround||(i.vel.y-=Kg*e,i.pos.y+=i.vel.y*e,i.pos.y<=0&&(i.pos.y=0,i.vel.y=0,i.onGround=!0,i.landT=.18,i.events.push("land"))),i.pos.x+=i.vel.x*e,i.pos.z+=i.vel.z*e,Nh(i,t);const r=zr;let o=ge.minX+r,a=ge.maxX-r;if(n&&(o=Math.max(o,n.minX),a=Math.min(a,n.maxX)),i.pos.x<o&&(i.pos.x=o,i.vel.x<0&&(i.vel.x=0)),i.pos.x>a&&(i.pos.x=a,i.vel.x>0&&(i.vel.x=0)),i.pos.z<ge.minZ+r&&(i.pos.z=ge.minZ+r,i.vel.z<0&&(i.vel.z=0)),i.pos.z>ge.maxZ-r&&(i.pos.z=ge.maxZ-r,i.vel.z>0&&(i.vel.z=0)),i.hidden=rx(t,i.pos.x,i.pos.z),Math.hypot(i.vel.x,i.vel.z)>.4){let h=Math.atan2(i.vel.x,i.vel.z)-i.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;i.yaw+=h*(1-Math.exp(-14*e))}}function Nh(i,e){const t=zr,n=i.pos;for(const s of e.circles){if(!s.solid&&n.y>s.h-.05)continue;const r=n.x-s.x,o=n.z-s.z,a=s.r+t,c=r*r+o*o;if(c<a*a){const l=Math.sqrt(c)||1e-4,h=r/l,u=o/l;n.x=s.x+h*a,n.z=s.z+u*a;const f=i.vel.x*h+i.vel.z*u;f<0&&(i.vel.x-=f*h,i.vel.z-=f*u)}}for(const s of e.boxes){if(n.y>s.h-.05)continue;const r=Math.max(s.minX,Math.min(n.x,s.maxX)),o=Math.max(s.minZ,Math.min(n.z,s.maxZ));let a=n.x-r,c=n.z-o;const l=a*a+c*c;if(l<t*t)if(l>1e-8){const h=Math.sqrt(l),u=a/h,f=c/h;n.x=r+u*t,n.z=o+f*t;const p=i.vel.x*u+i.vel.z*f;p<0&&(i.vel.x-=p*u,i.vel.z-=p*f)}else{const h=[[s.minX-t-n.x,0],[s.maxX+t-n.x,0],[0,s.minZ-t-n.z],[0,s.maxZ+t-n.z]];h.sort((u,f)=>Math.abs(u[0]+u[1])-Math.abs(f[0]+f[1])),n.x+=h[0][0],n.z+=h[0][1]}}}function fx(i){const e=zr*2;for(let t=0;t<i.length;t++){const n=i[t];for(let s=t+1;s<i.length;s++){const r=i[s],o=r.pos.x-n.pos.x,a=r.pos.z-n.pos.z,c=o*o+a*a;if(c>=e*e||Math.abs(n.pos.y-r.pos.y)>.8)continue;const l=Math.sqrt(c)||.001,h=(e-l)*.5,u=c>0?o/l:1,f=c>0?a/l:0;n.pos.x-=u*h,n.pos.z-=f*h,r.pos.x+=u*h,r.pos.z+=f*h}}}const px=Math.PI*2,Mn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Nn=(i,e)=>{const t=Math.hypot(i,e);return t>1e-6?{x:i/t,z:e/t}:{x:0,z:0}};function mx(i,e,t=1){return i>ge.minX+t&&i<ge.maxX-t&&e>ge.minZ+t&&e<ge.maxZ-t}class Fh{constructor(e=Math.random){this.rng=e,this.path=null,this.idx=0,this.timer=0,this.goal=null}setGoal(e,t,n,s,r=!1){const o=!this.goal||Math.hypot(this.goal.x-n,this.goal.z-s)>2.5;(r||o||this.timer<=0||!this.path)&&(this.goal={x:n,z:s},this.path=e.nav.findPath(t.pos.x,t.pos.z,n,s)||[{x:n,z:s}],this.idx=0,this.timer=1+this.rng()*.4)}dir(e,t,n){if(this.timer-=n,!this.path)return{x:0,z:0};let s=this.path[this.idx];for(;s&&this.idx<this.path.length-1&&Mn(t.pos,s)<1.4;)s=this.path[++this.idx];return s?Nn(s.x-t.pos.x,s.z-t.pos.z):{x:0,z:0}}}function Oh(i,e,t){if(!t.x&&!t.z)return t;const n=1.3;if(!i.nav.isBlockedWorld(e.pos.x+t.x*n,e.pos.z+t.z*n))return t;const s=Math.atan2(t.x,t.z);for(const r of[.45,-.45,.9,-.9,1.35,-1.35]){const o=s+r,a=Math.sin(o),c=Math.cos(o);if(!i.nav.isBlockedWorld(e.pos.x+a*n,e.pos.z+c*n))return{x:a,z:c}}return t}function Rr(i,e,t,n){let s=0,r=0;for(const o of i.cats){if(o===e||n&&o.role!==e.role)continue;const a=e.pos.x-o.pos.x,c=e.pos.z-o.pos.z,l=a*a+c*c;if(l<t*t&&l>1e-6){const h=Math.sqrt(l);s+=a/h*(t-h)/t,r+=c/h*(t-h)/t}}return{x:s,z:r}}class Il{constructor(e,t){this.cat=e,this.rng=t,this.steer=new Fh(t),this.think=t()*.3,this.reaction=.14+(1-e.skill)*.32,this.desired={x:0,z:0},this.sprint=!1,this.evading=!1,this.dodgeSide=t()<.5?1:-1,this.pauseT=0,this.wander=null,this.wanderT=0,this.gate=1,this.readT=0,this.destZ=0,this.burstT=0}onCrossingStart(e){const{rng:t,cat:n}=this,s=e.question,r=s?(s.q.difficulty-1)*.08:0,o=Math.min(.95,Math.max(.15,.3+n.skill*.62-r));if(s&&t()<o)this.gate=s.correctIndex;else if(s){const a=[0,1,2].filter(c=>c!==s.correctIndex);this.gate=a[Math.floor(t()*2)]}else this.gate=Math.floor(t()*3);this.intendedGate=this.gate,this.readT=.5+(1-n.skill)*1.8+t()*.8,this.destZ=ge.gateZs[this.gate]*.6+(t()-.5)*40,this.destZ=Math.max(ge.minZ+3,Math.min(ge.maxZ-3,this.destZ)),this.steer.path=null}idle(e,t){const{cat:n,rng:s}=this;this.wanderT-=t;const r=e.zoneBoundsForCat(n);if(!this.wander||this.wanderT<=0||Mn(n.pos,this.wander)<.8){let u;const f=e.phase==="countdown";r.side>0?u=f?ge.safeEastX+1.5+s()*4:ge.safeEastX+2+s()*9:u=f?ge.safeWestX-1.5-s()*4:ge.safeWestX-2-s()*9,this.wander={x:u,z:(s()-.5)*(ge.maxZ-ge.minZ-6)},this.wanderT=2+s()*4}const o=Mn(n.pos,this.wander),a=o>.6?Nn(this.wander.x-n.pos.x,this.wander.z-n.pos.z):{x:0,z:0},c=Rr(e,n,1.6,!1),l=Nn(a.x*.5+c.x,a.z*.5+c.z),h=o>.6||Math.hypot(c.x,c.z)>.05?.45:0;n.setInput(l.x*h,l.z*h,!1,!1,!1)}update(e,t){const{cat:n,rng:s}=this;if(e.phase!=="crossing"||n.safe)return this.idle(e,t);const r=e.dir,o=ge.hedgeX,a=(n.pos.x-o)*r>.9;this.readT-=t,this.think-=t,this.burstT-=t;let c,l;const h=ge.gateZs[this.gate];if(a)c=r*57,l=this.destZ;else{const d=(o-n.pos.x)*r;this.readT>0?(c=o-r*10,l=n.pos.z*.7):d>3.5||Math.abs(n.pos.z-h)>ge.gateHalf-.8?(c=o-r*2.5,l=h):(c=o+r*4,l=h)}this.steer.setGoal(e,n,c,l);const u=this.steer.dir(e,n,t);if(this.pauseT>0){this.pauseT-=t,n.setInput(0,0,!1,!1,!1);return}let f=!1,p=!1;if(this.think<=0){this.think=this.reaction*(.7+s()*.6);const d=9+n.skill*7;let _=null,y=1/0;const v=[];for(const E of e.cats){if(E.role!=="catcher")continue;const P=Mn(E.pos,n.pos);P<d&&(v.push(E),P<y&&E.stunT<=.3&&(y=P,_=E))}const I=4.5+n.skill*4.5;if(this.evading=!1,_&&y<I){this.evading=!0,s()<.22&&(this.dodgeSide*=-1);const E=Nn(_.pos.x-n.pos.x,_.pos.z-n.pos.z),P={x:-E.z*this.dodgeSide,z:E.x*this.dodgeSide},C=Nn(u.x||r,u.z),S=[];for(let R=0;R<16;R++){const z=R/16*px,F={x:Math.sin(z),z:Math.cos(z)},V=n.pos.x+F.x*2.6,J=n.pos.z+F.z*2.6;if(!mx(V,J,1.2)||e.nav.isBlockedWorld(V,J))continue;let Y=1/0;for(const G of v){const oe=G.pos.x+G.vel.x*.35,ce=G.pos.z+G.vel.z*.35;Y=Math.min(Y,Math.hypot(V-oe,J-ce))}let W=1.1*(F.x*C.x+F.z*C.z);W+=2.4*Math.min(Y,7)/7,W-=1.2*Math.max(0,F.x*E.x+F.z*E.z),W+=.45*(F.x*P.x+F.z*P.z),(V-ge.safeEastX*r)*r>0&&Math.abs(V)>50&&(W+=2),S.push({u:F,s:W})}if(S.sort((R,z)=>z.s-R.s),S.length){const z=s()<(1-n.skill)*.28?S[Math.min(S.length-1,1+Math.floor(s()*4))]:S[0];this.desired=z.u}this.sprint=!0;const M=_.vel.x*-E.x+_.vel.z*-E.z>1;y<2&&M&&s()<.18+n.skill*.25?f=!0:y<3&&M&&s()<.12+n.skill*.3&&(p=!0),s()<(1-n.skill)*.03&&(this.pauseT=.25+s()*.3)}else{if(!a&&this.readT<=0){const S=R=>{let z=0;const F={x:o,z:ge.gateZs[R]};for(const V of e.cats)V.role==="catcher"&&Mn(V.pos,F)<7&&z++;return z},M=S(this.gate);if(M>0&&s()<.12+(1-n.skill)*.08){const R=[0,1,2].filter(z=>z!==this.gate).sort((z,F)=>S(z)-S(F));S(R[0])<M&&(this.gate=R[0],this.steer.path=null)}else this.gate!==this.intendedGate&&M===0&&S(this.intendedGate)===0&&(this.gate=this.intendedGate,this.steer.path=null)}const C=(Math.abs(r*51-n.pos.x)+Math.abs(l-n.pos.z)*.3)/(n.baseSpeed*n.speedMult)>e.timeLeft*.75;this.burstT<=0&&(this.burstT=1+s()*2,this.sprint=s()<.35+n.skill*.2&&n.stamina>.5),v.length&&n.stamina>.35&&(this.sprint=!0),C&&(this.sprint=!0),n.stamina<.15&&!C&&(this.sprint=!1)}}let g=this.evading?this.desired:u;const x=Rr(e,n,1.4,!0);g=Nn(g.x+x.x*.6,g.z+x.z*.6),this.evading||(g=Oh(e,n,g));const m=this.readT>0&&!this.evading?.75:1;n.setInput(g.x*m,g.z*m,this.sprint&&m===1,f,p)}}class Dl{constructor(e,t,n,s=0){this.cat=e,this.rng=t,this.level=n,this.steer=new Fh(t);const[r,o]=n.catcherReaction;this.reaction=r+(o-r)*(1-e.skill*.6)*t(),this.think=0,this.target=null,this.aim=null,this.sprint=!1,this.lungeCd=0,this.post=null,this.index=s}pickPost(e){const t=this.index%3,n=this.index%2===0?-1:1;this.post={x:ge.hedgeX+e.dir*n*(5+this.rng()*8),z:ge.gateZs[t]+(this.rng()-.5)*8}}update(e,t){const{cat:n,rng:s,level:r}=this;if(n.stunT>0){n.setInput(0,0);return}this.think-=t,this.lungeCd-=t;let o=!1;if(e.phase!=="crossing"){(!this.post||this.rng()<t*.15)&&this.pickPost(e),this.steer.setGoal(e,n,this.post.x,this.post.z);const p=Mn(n.pos,this.post);let g=p>1?this.steer.dir(e,n,t):{x:0,z:0};const x=Rr(e,n,2.2,!0);g=Nn(g.x+x.x,g.z+x.z),n.setInput(g.x*(p>1?.55:0),g.z*(p>1?.55:0));return}const a=Math.max(1,n.baseSpeed*n.speedMult);if(this.think<=0){this.think=this.reaction;const p=e.dir>0?ge.safeEastX:ge.safeWestX;let g=null,x=1/0,m=null;for(const d of e.cats){if(d.role!=="runner"||d.safe)continue;const _=Mn(n.pos,d.pos);if(d.hidden&&_>4.5&&d!==this.target)continue;const y=Math.min(1.6,_/a)*r.prediction;let v=d.pos.x+d.vel.x*y,I=d.pos.z+d.vel.z*y;(v-p)*e.dir>-.8&&(v=p-e.dir*.8);const E=Math.hypot(v-n.pos.x,I-n.pos.z)/a,P=Math.max(0,(p-d.pos.x)*e.dir)/Math.max(4,d.baseSpeed*d.speedMult);let C=E;E>P+.6&&(C+=6);let S=0;for(const M of e.cats)M!==n&&M.role==="catcher"&&M.brain&&M.brain.target===d&&S++;C+=S*1.3*r.coordination,d===this.target&&(C-=.8),d.slowT>0&&(C-=.6),d.shieldT>0&&(C+=1+d.shieldT*1.5),C-=(1-d.stamina)*.6,e.nav.lineClear(n.pos.x,n.pos.z,d.pos.x,d.pos.z)||(C+=1.2),C<x&&(x=C,g=d,m={x:v,z:I,chasers:S})}if(this.target=g,g){let d=m.x,_=m.z;m.chasers>0&&s()<r.coordination&&(d=g.pos.x+e.dir*5,_=g.pos.z+g.vel.z*.5,(d-p)*e.dir>-.8&&(d=p-e.dir*.8)),this.aim={x:d,z:_};const y=Mn(n.pos,g.pos),v=Math.max(0,(p-g.pos.x)*e.dir)/7;this.sprint=y<11&&n.stamina>.05||v<2.5&&y<16||n.stamina>.92,y<2.4&&this.lungeCd<=0&&s()<r.catcherLunge&&(o=!0,this.lungeCd=2.5)}else(!this.post||s()<.1)&&this.pickPost(e),this.aim=this.post,this.sprint=!1}const c=this.aim||n.pos;let l;this.target&&Mn(n.pos,this.target.pos)<3&&e.nav.lineClear(n.pos.x,n.pos.z,this.target.pos.x,this.target.pos.z)?l=Nn(this.target.pos.x-n.pos.x,this.target.pos.z-n.pos.z):(this.steer.setGoal(e,n,c.x,c.z),l=this.steer.dir(e,n,t));const h=Rr(e,n,1.8,!0);l=Nn(l.x+h.x*.5,l.z+h.z*.5),l=Oh(e,n,l);const f=!this.target&&Mn(n.pos,c)<1.2?0:this.target?1:.6;n.setInput(l.x*f,l.z*f,this.sprint,!1,o)}}class gx{constructor(e,{eduLevel:t="normal",topics:n=null,rng:s=Math.random}={}){this.bank=e,this.rng=s,this.weights=(Sa[t]||Sa.normal).weights;const r=n&&n.length?new Set(n):null;this.pool=e.questions.filter(o=>(!r||r.has(o.topic))&&(this.weights[o.difficulty]||0)>0),this.pool.length||(this.pool=e.questions.filter(o=>!r||r.has(o.topic))),this.pool.length||(this.pool=e.questions.slice()),this.used=new Set}next(){let e=this.pool.filter(o=>!this.used.has(o.id));e.length||(this.used.clear(),e=this.pool.slice());let t=0;for(const o of e)t+=this.weights[o.difficulty]||.2;let n=this.rng()*t,s=e[e.length-1];for(const o of e)if(n-=this.weights[o.difficulty]||.2,n<=0){s=o;break}this.used.add(s.id);const r=Uh(this.rng,s.options.slice());return{q:s,options:r,correctIndex:r.indexOf(s.answer)}}}const xx=4.5,vx=2.8,_x=5,yx=3.5,gr=.6;class Mx{constructor({settings:e,bank:t,world:n,nav:s,seed:r=Date.now(),playerBot:o=!1}){this.settings=e,this.world=n,this.nav=s,this.rng=ec(r),this.playerBot=o,this.level=ba[e.aiLevel]||ba.normal,this.mode=e.mode,this.totalCrossings=e.mode==="practice"?1/0:e.mode==="sats"?3:Math.max(1,e.crossings|0);const a=e.mode==="sats"?Al.filter(c=>!e.topics||e.topics.includes(c)):e.topics;this.deck=new gx(t,{eduLevel:e.mode==="sats"&&e.eduLevel==="easy"?"normal":e.eduLevel,topics:a&&a.length?a:e.mode==="sats"?Al:null,rng:this.rng}),this.events=[],this.phase="lobby",this.phaseT=xx,this.crossing=1,this.dir=1,this.timeLeft=this.level.crossTime,this.question=null,this.bonus=null,this.winner=null,this.elapsed=0,this.score={spag:0,survival:0,streak:0,bestStreak:0,answered:0,correct:0,byTopic:{},bonusAnswered:0,bonusCorrect:0,history:[]},this.cats=[],this.spawnCats()}emit(e,t={}){this.events.push({type:e,...t})}spawnCats(){const{settings:e,rng:t}=this,n=Math.max(3,Math.min(29,e.aiCats|0)),s=Uh(t,nx.filter(a=>a!==e.cat.name)),r=new Rl(0,{name:e.cat.name||"You",isPlayer:!0,appearance:{...e.cat},baseSpeed:7.55,skill:.75});this.player=r,this.cats.push(r);for(let a=0;a<n;a++){const[c,l]=this.level.runnerSkill,h=bt(t,c,l),u=Ta[Math.floor(t()*Ta.length)][1],f=Ea[Math.floor(t()*Ea.length)][1],p=Aa[Math.floor(t()*Aa.length)][1],g=new Rl(a+1,{name:s[a%s.length]+(a>=s.length?" II":""),appearance:{fur:u,pattern:f,eyes:p,size:bt(t,.9,1.08)},baseSpeed:6.25+h*.95+bt(t,-.15,.15),skill:h});g.brain=new Il(g,t),this.cats.push(g)}this.playerBot&&(r.brain=new Il(r,t));const o=5;this.cats.forEach((a,c)=>{const l=Math.floor(c/o),h=c%o;a.pos.x=ge.safeWestX-2.5-l*1.9+bt(t,-.3,.3),a.pos.z=(h-(o-1)/2)*5+bt(t,-1,1),a.yaw=Math.PI/2}),r.pos.z=0,r.pos.x=ge.safeWestX-4}get runners(){return this.cats.filter(e=>e.role==="runner")}get catchers(){return this.cats.filter(e=>e.role==="catcher")}zoneBoundsForCat(e){let t;return this.phase==="lobby"||this.phase==="reveal"?t=-1:this.phase==="countdown"?t=-this.dir:t=this.dir,{side:t}}boundsFor(e){const t=ge.safeWestX,n=ge.safeEastX;if(e.role==="runner"){const{side:s}=this.zoneBoundsForCat(e);return this.phase==="crossing"&&!e.safe||this.phase==="ended"?null:s>0?{minX:n+gr,maxX:1/0}:{minX:-1/0,maxX:t-gr}}return this.phase==="ended"?null:{minX:t+gr,maxX:n-gr}}setPhase(e,t){this.phase=e,this.phaseT=t,this.emit("phase",{phase:e})}update(e){if(this.phase==="ended"){for(const t of this.cats)t.setInput(0,0),Ll(t,e,this.world,null);return}switch(this.elapsed+=e,this.phaseT-=e,this.phase){case"lobby":this.phaseT<=0&&this.revealCatcher();break;case"reveal":this.phaseT<=0&&this.beginCountdown();break;case"countdown":{const t=Math.ceil(this.phaseT+e),n=Math.ceil(this.phaseT);n!==t&&n<=3&&n>0&&this.emit("tick",{n}),this.phaseT<=0&&this.beginCrossing();break}case"crossing":this.timeLeft-=e;break;case"intermission":this.phaseT<=0&&this.nextCrossing();break}for(const t of this.cats)t.brain&&(!t.isPlayer||this.playerBot)&&t.brain.update(this,e);for(const t of this.cats)Ll(t,e,this.world,this.boundsFor(t));fx(this.cats);for(const t of this.cats){Nh(t,this.world);const n=this.boundsFor(t);n&&(t.pos.x=Math.max(n.minX,Math.min(n.maxX,t.pos.x))),t.pos.x=Math.max(ge.minX+.5,Math.min(ge.maxX-.5,t.pos.x)),t.pos.z=Math.max(ge.minZ+.5,Math.min(ge.maxZ-.5,t.pos.z))}this.phase==="crossing"&&(this.checkExits(),this.checkGates(),this.checkSafe(),this.checkCatches(),this.phase==="crossing"&&this.checkCrossingEnd())}revealCatcher(){const e=this.cats.filter(n=>!n.isPlayer),t=e[Math.floor(this.rng()*e.length)];this.makeCatcher(t),this.placeCatchers(),this.setPhase("reveal",vx),this.emit("initialCatcher",{cat:t})}makeCatcher(e){e.role="catcher";const t=this.level;if(e.isPlayer)e.speedMult=1.06,this.playerBot&&(e.brain=new Dl(e,this.rng,t,this.catchers.length));else{const n=(6.75+e.skill*.6)*t.catcherSpeed*(this.settings.catcherSpeedMult||1);e.speedMult=n/e.baseSpeed,e.brain=new Dl(e,this.rng,t,this.catchers.length)}e.safe=!1,e.boostT=0,e.slowT=0}placeCatchers(){const e=this.catchers;e.forEach((t,n)=>{let s,r,o=0;do s=e.length===1?-this.dir*bt(this.rng,8,16):bt(this.rng,-32,32),r=bt(this.rng,ge.minZ+4,ge.maxZ-4),o++;while((Math.abs(s)<3||this.nav.isBlockedWorld(s,r))&&o<60);t.pos.x=s,t.pos.z=r,t.pos.y=0,t.vel.x=t.vel.z=t.vel.y=0,t.onGround=!0,t.yaw=this.dir>0?-Math.PI/2:Math.PI/2,t.brain&&t.brain.pickPost&&(t.brain.index=n,t.brain.pickPost(this))}),this.emit("regroup",{cats:e})}beginCountdown(){this.question=this.deck.next(),this.timeLeft=this.level.crossTime;for(const e of this.runners)e.safe=!1,e.answered=!1,e.exited=!1,e.shieldT=0;this.setPhase("countdown",_x),this.emit("question",{presented:this.question}),this.player.role==="catcher"&&!this.bonus&&this.offerBonus()}beginCrossing(){this.timeLeft=this.level.crossTime;for(const e of this.runners)e.brain&&e.brain.onCrossingStart&&e.brain.onCrossingStart(this);this.setPhase("crossing",1/0),this.emit("go",{crossing:this.crossing,dir:this.dir}),this.bonus=null}nextCrossing(){this.crossing++,this.dir=-this.dir,this.placeCatchers(),this.beginCountdown()}offerBonus(){this.bonus={presented:this.deck.next(),answered:!1,correct:!1},this.emit("bonus",{bonus:this.bonus})}checkExits(){for(const e of this.cats)e.role!=="runner"||e.exited||e.safe||!(this.dir>0?e.pos.x>ge.safeWestX:e.pos.x<ge.safeEastX)||(e.exited=!0,e.shieldT=Math.max(e.shieldT,Cl.exit),e.isPlayer&&this.emit("shield",{cat:e,reason:"exit"}))}checkGates(){const e=ge.hedgeX,t=this.question;for(const n of this.cats){if(n.role!=="runner"||n.answered||n.safe)continue;const s=n.prev.x-e,r=n.pos.x-e;if(s*r>0||s===r||(n.pos.x-n.prev.x)*this.dir<=0)continue;let o=-1;if(ge.gateZs.forEach((c,l)=>{Math.abs(n.pos.z-c)<ge.gateHalf+.6&&(o=l)}),o<0||!t)continue;n.answered=!0;const a=o===t.correctIndex;n.stats.answered++,a?(n.stats.correct++,n.boostT=3,n.shieldT=Math.max(n.shieldT,Cl.gate)):this.settings.penalties&&(n.slowT=2),n.isPlayer&&this.recordAnswer(t,a,o,"gate"),this.emit("answer",{cat:n,correct:a,gate:o,presented:t})}}recordAnswer(e,t,n,s){var a,c;const r=this.score;r.answered++;const o=(a=r.byTopic)[c=e.q.topic]||(a[c]={answered:0,correct:0});o.answered++,r.history.push({id:e.q.id,topic:e.q.topic,correct:t,kind:s}),t?(r.correct++,o.correct++,r.spag+=Wi.correct,r.streak++,r.bestStreak=Math.max(r.bestStreak,r.streak),r.streak%Wi.streakLen===0&&(r.spag+=Wi.streakBonus,this.emit("streak",{streak:r.streak,bonus:Wi.streakBonus}))):r.streak=0}answerBonus(e){const t=this.bonus;!t||t.answered||(t.answered=!0,t.correct=e===t.presented.correctIndex,t.chosen=e,this.score.bonusAnswered++,t.correct&&this.score.bonusCorrect++,this.recordAnswer(t.presented,t.correct,e,"bonus"),this.emit("bonusAnswer",{bonus:t}))}checkSafe(){for(const e of this.cats){if(e.role!=="runner"||e.safe)continue;(this.dir>0?e.pos.x>ge.safeEastX:e.pos.x<ge.safeWestX)&&(e.safe=!0,e.stats.crossings++,e.isPlayer&&(this.score.survival+=Wi.crossing),this.emit("safe",{cat:e}))}}checkCatches(){const e=this.cats.filter(t=>t.role==="runner"&&!t.safe&&t.shieldT<=0);for(const t of this.cats)if(!(t.role!=="catcher"||t.stunT>0||t.tagCd>0)&&!(t.isPlayer&&!this.playerBot))for(const n of e){if(n.role!=="runner")continue;if(Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<jg&&Math.abs(n.pos.y-t.pos.y)<.9){this.convert(n,t),t.tagCd=.5;break}}}playerTag(){const e=this.player;if(e.role!=="catcher"||this.phase!=="crossing"||e.tagCd>0||e.stunT>0)return!1;e.tagCd=.45,e.lungeT=.25;const t=Math.sin(e.yaw),n=Math.cos(e.yaw);let s=null,r=1/0;for(const o of this.cats){if(o.role!=="runner"||o.safe||o.shieldT>0)continue;const a=o.pos.x-e.pos.x,c=o.pos.z-e.pos.z,l=Math.hypot(a,c);if(l>Jg||Math.abs(o.pos.y-e.pos.y)>1.1)continue;const h=l>.01?(a*t+c*n)/l:1;l>1.2&&h<.3||l<r&&(r=l,s=o)}return s?(this.convert(s,e),!0):(this.emit("tagMiss",{cat:e}),!1)}convert(e,t,n="tag"){e.role==="runner"&&(this.makeCatcher(e),e.stunT=n==="tag"?1.1:.4,e.caughtAt=this.crossing,t&&(t.stats.catches++,t.isPlayer&&(this.score.survival+=Wi.catch)),this.emit("caught",{cat:e,by:t,reason:n}),e.isPlayer&&this.emit("playerCaught",{by:t,reason:n}),this.runners.length===0&&this.end("catchers"))}checkCrossingEnd(){const e=this.runners;if(!e.length)return this.end("catchers");if(this.timeLeft<=0){for(const t of e)t.safe||this.convert(t,null,"timeout");if(this.phase==="ended")return}if(this.runners.every(t=>t.safe)){if(this.emit("crossingComplete",{crossing:this.crossing,survivors:this.runners.length,presented:this.question}),this.crossing>=this.totalCrossings)return this.end("runners");this.setPhase("intermission",yx),this.player.role==="catcher"&&this.offerBonus()}}end(e){this.phase!=="ended"&&(this.winner=e,this.setPhase("ended",1/0),this.emit("matchEnd",{winner:e,playerRole:this.player.role,summary:this.summary()}))}quit(){this.end("quit")}summary(){const e=this.score,t=Object.entries(e.byTopic).map(([o,a])=>({topic:o,...a,pct:a.answered?a.correct/a.answered:0})),n=t.filter(o=>o.correct>0).sort((o,a)=>a.pct-o.pct||a.correct-o.correct).slice(0,3),s=t.filter(o=>o.pct<1).sort((o,a)=>o.pct-a.pct||a.answered-o.answered).slice(0,3),r=this.player;return{winner:this.winner,mode:this.mode,eduLevel:this.settings.eduLevel,aiLevel:this.settings.aiLevel,crossingsReached:this.crossing,totalCrossings:this.totalCrossings,playerRole:r.role,playerSurvived:r.role==="runner"&&this.winner==="runners",caughtAt:r.caughtAt,crossings:r.stats.crossings,catches:r.stats.catches,survivalPoints:e.survival,spagPoints:e.spag,answered:e.answered,correct:e.correct,accuracy:e.answered?Math.round(e.correct/e.answered*100):0,bestStreak:e.bestStreak,topics:t,strongest:n,weakest:s,survivors:this.runners.length,totalCats:this.cats.length,duration:Math.round(this.elapsed),leaderboard:this.cats.map(o=>({name:o.name,isPlayer:o.isPlayer,role:o.role,crossings:o.stats.crossings,catches:o.stats.catches,correct:o.stats.correct})).sort((o,a)=>a.crossings*2+a.catches*2+a.correct-(o.crossings*2+o.catches*2+o.correct))}}}const tc="catValley.results.v1",zh="catValley.settings.v1",Ca="catValley.profiles.v1",ti={get(i,e){try{const t=globalThis.localStorage&&localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{globalThis.localStorage&&localStorage.setItem(i,JSON.stringify(e))}catch{}}};function wx(i){const e=ti.get(zh,{});return{...i,...e,cat:{...i.cat,...e.cat||{}}}}function Sx(i){ti.set(zh,i)}function kr(){return ti.get(tc,[])}function bx(i,e){const t=kr();for(t.push({date:new Date().toISOString(),pupil:e,mode:i.mode,eduLevel:i.eduLevel,aiLevel:i.aiLevel,winner:i.winner,survived:i.playerSurvived,crossings:i.crossings,catches:i.catches,answered:i.answered,correct:i.correct,accuracy:i.accuracy,spagPoints:i.spagPoints,survivalPoints:i.survivalPoints,bestStreak:i.bestStreak,topics:Object.fromEntries(i.topics.map(n=>[n.topic,{answered:n.answered,correct:n.correct}]))});t.length>200;)t.shift();return ti.set(tc,t),t}function Tx(){ti.set(tc,[])}function Ex(i=kr()){const e={};for(const t of i)for(const[n,s]of Object.entries(t.topics||{})){const r=e[n]||(e[n]={answered:0,correct:0});r.answered+=s.answered,r.correct+=s.correct}return e}const Ra=i=>String(i||"Whiskers").trim().toLowerCase(),Ul=()=>({spag:0,total:0,streak:0,crossings:0,accuracy:0});function kh(i){return{spag:i.spagPoints||0,total:(i.spagPoints||0)+(i.survivalPoints||0),streak:i.bestStreak||0,crossings:i.crossings||0,accuracy:i.answered>=3&&i.accuracy||0}}function Pa(i){const e=ti.get(Ca,{}),t=Ra(i);if(e[t])return{...e[t],best:{...Ul(),...e[t].best}};const n={name:i,lifetimeSpag:0,matches:0,best:Ul()};for(const s of kr()){if(Ra(s.pupil)!==t||s.winner==="quit")continue;n.lifetimeSpag+=s.spagPoints||0,n.matches++;const r=kh(s);for(const o of Object.keys(r))n.best[o]=Math.max(n.best[o],r[o])}return n}const Nl={total:"Total score",spag:"SPaG points",streak:"SPaG streak",crossings:"Crossings survived",accuracy:"Accuracy"};function Ax(i,e){const t=Pa(e),n=t.lifetimeSpag,s=[];if(i.winner!=="quit"){const a=kh({...i});for(const c of Object.keys(Nl))a[c]>t.best[c]&&t.matches>0&&s.push({key:c,label:Nl[c],value:a[c],prev:t.best[c]}),t.best[c]=Math.max(t.best[c],a[c]);t.matches++}t.lifetimeSpag+=i.spagPoints||0,t.name=e;const r=ti.get(Ca,{});r[Ra(e)]=t,ti.set(Ca,r);const o=Ds.filter(a=>a.cost>n&&a.cost<=t.lifetimeSpag);return{profile:t,newBests:s,unlocked:o,next:La(t.lifetimeSpag)}}const Cx=(i,e)=>{const t=Ds.find(n=>n.id===i);return!!t&&t.cost<=e},La=i=>Ds.find(e=>e.cost>i)||null;function Eo(i){if(!i||!i.answered)return 0;const e=i.correct/i.answered;let t=0;for(const n of tx)i.answered>=n.answered&&e>=n.pct&&(t=n.stars);return t}const Rx=i=>"★".repeat(i)+"☆".repeat(3-i);function Px(i){const e=new ng({canvas:i,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=Hl,e.toneMapping=ql,e.toneMappingExposure=1.05,e.outputColorSpace=Dt;const t=new ig;t.fog=new Ya(12576511,120,330);const n=new Ht(400,32,16),s=new Bn({side:qt,depthWrite:!1,fog:!1,uniforms:{top:{value:new qe(4037631)},bottom:{value:new qe(14086655)}},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y*1.6+0.1,0.,1.); gl_FragColor = vec4(mix(bottom, top, h),1.);}"});t.add(new Fe(n,s));const r=new Vg(14676991,5934906,1.25);t.add(r);const o=new qg(16773590,2.4);o.position.set(-40,70,30),o.castShadow=!0,o.shadow.mapSize.set(4096,4096);const a=o.shadow.camera;a.left=-70,a.right=70,a.top=45,a.bottom=-45,a.near=10,a.far=200,o.shadow.bias=-4e-4,o.shadow.normalBias=.03,t.add(o),t.add(o.target);const c=new an(62,window.innerWidth/window.innerHeight,.1,900);c.position.set(-60,8,0);const l=()=>{e.setSize(window.innerWidth,window.innerHeight),c.aspect=window.innerWidth/window.innerHeight,c.updateProjectionMatrix()};return window.addEventListener("resize",l),{renderer:e,scene:t,camera:c,sun:o}}const Ao=["#2f7bff","#ff9f1c","#b14dff"],Fl=["A","B","C"],wt=(i,e={})=>new xt({color:i,roughness:.85,...e}),Yt=(i,e={})=>new xt({color:i,roughness:.9,flatShading:!0,...e});function Ms(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Nr(n);return s.colorSpace=Dt,s.anisotropy=8,s}function Lx(i,e,t){const n=e.split(" "),s=[];let r="";for(const o of n){const a=r?r+" "+o:o;i.measureText(a).width>t&&r?(s.push(r),r=o):r=a}return r&&s.push(r),s}function nc(i,e,t,n,s="normal"){const r=i.getContext("2d"),o=i.width,a=i.height;r.clearRect(0,0,o,a);const c=s==="correct"?"#1fbf5b":s==="wrong"?"#555b66":t;r.fillStyle="#ffffff",Pr(r,0,0,o,a,36),r.fill(),r.fillStyle=c,Pr(r,10,10,o-20,a-20,30),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.arc(110,a/2,78,0,Math.PI*2),r.fill(),r.fillStyle=c,r.font='900 110px "Baloo 2", "Arial Rounded MT Bold", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(s==="correct"?"✓":s==="wrong"?"✗":e,110,a/2+6),r.fillStyle="#ffffff",r.textAlign="left";let l=84,h;const u=o-240;for(;r.font=`800 ${l}px "Baloo 2", "Arial Rounded MT Bold", sans-serif`,h=Lx(r,n,u),!(h.length*l*1.08<=a-50&&h.every(p=>r.measureText(p).width<=u)||l<=34);)l-=4;const f=h.length*l*1.08;r.shadowColor="rgba(0,0,0,0.35)",r.shadowBlur=8,r.shadowOffsetY=3,h.forEach((p,g)=>r.fillText(p,210,a/2-f/2+l*.54+g*l*1.08)),r.shadowColor="transparent"}function Pr(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Ix(i,e){const t=ec(42),n=new gt;i.add(n);const s=ge.maxX-ge.minX,r=ge.maxZ-ge.minZ,o=Ms(512,512,L=>{for(let $=0;$<16;$++)L.fillStyle=$%2?"#5cc23e":"#52b636",L.fillRect($*32,0,32,512);for(let $=0;$<5e3;$++)L.fillStyle=`rgba(${Math.random()<.5?"255,255,180":"20,80,10"},${Math.random()*.12})`,L.fillRect(Math.random()*512,Math.random()*512,1.5,3)});o.wrapS=o.wrapT=es,o.repeat.set(s/16,r/16);const a=new Fe(new Jt(s,r),wt(16777215,{map:o}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,n.add(a);const c=new Fe(new fi(260,48),wt(8376143));c.rotation.x=-Math.PI/2,c.position.y=-.03,c.receiveShadow=!0,n.add(c);const l=[];for(const L of[-1,1]){const $=L<0?ge.minX:ge.safeEastX,ee=L<0?ge.safeWestX:ge.maxX,te=ee-$,Te=Ms(256,512,(T,w,k)=>{T.fillStyle="#ffd84a",T.fillRect(0,0,w,k),T.fillStyle="#ffcb1f";for(let Z=-k;Z<k*2;Z+=48)T.beginPath(),T.moveTo(0,Z),T.lineTo(w,Z+w*.6),T.lineTo(w,Z+w*.6+22),T.lineTo(0,Z+22),T.fill();T.fillStyle="rgba(255,255,255,0.55)";for(let Z=0;Z<10;Z++){const se=40+Z%2*150+Math.random()*30,Q=30+Z*48;T.beginPath(),T.ellipse(se,Q,16,13,0,0,7),T.fill();for(let Ae=-1.5;Ae<=1.5;Ae++)T.beginPath(),T.ellipse(se+Ae*11,Q-20+Math.abs(Ae)*4,5.5,7,0,0,7),T.fill()}}),H=wt(16777215,{map:Te,emissive:3351040,emissiveIntensity:.3}),K=new Fe(new Jt(te,r),H);K.rotation.x=-Math.PI/2,K.position.set(($+ee)/2,.02,0),K.receiveShadow=!0,n.add(K);const A=new on({color:16777215,transparent:!0,opacity:.9}),pe=new Fe(new Kt(.5,.08,r),A);pe.position.set(L<0?ge.safeWestX:ge.safeEastX,.04,0),n.add(pe);const ne=new on({color:16773754,transparent:!0,opacity:0,side:zt,depthWrite:!1}),de=new Fe(new Jt(r,3),ne);de.rotation.y=Math.PI/2,de.position.set(pe.position.x,1.5,0),n.add(de);const ae=Ms(1024,256,(T,w,k)=>{T.fillStyle="#ffffff",Pr(T,0,0,w,k,60),T.fill(),T.fillStyle="#ff6b9a",Pr(T,12,12,w-24,k-24,50),T.fill(),T.fillStyle="#ffffff",T.font='900 150px "Baloo 2", "Arial Rounded MT Bold", sans-serif',T.textAlign="center",T.textBaseline="middle",T.fillText("SAFE ZONE",w/2,k/2+10)}),Le=new Fe(new Jt(16,4),new on({map:ae,side:zt,transparent:!0}));Le.position.set(ee*0+(L<0?ge.minX+2:ge.maxX-2),7.5,0),Le.rotation.y=L<0?Math.PI/2:-Math.PI/2,n.add(Le);const _e=wt(16739226);for(const T of[-8.5,8.5]){const w=new Fe(new sn(.35,.45,9.5,12),_e);w.position.set(Le.position.x,4.75,T),w.castShadow=!0,n.add(w)}for(let T=ge.minZ+3;T<=ge.maxZ-3;T+=8){const w=new Fe(new sn(.05,.05,2.6,6),wt(16777215));w.position.set(pe.position.x,1.3,T),n.add(w);const k=new Fe(new Jt(.9,.55),new xt({color:L<0?16739226:5032432,side:zt}));k.position.set(pe.position.x,2.3,T+.45),k.rotation.y=Math.PI/2,n.add(k),l.push({flag:k})}l[L<0?"west":"east"]={pad:K,mat:H,wall:de,wallMat:ne,line:pe,lineMat:A}}const h=Ms(256,128,(L,$,ee)=>{L.fillStyle="#2f8a2a",L.fillRect(0,0,$,ee);for(let te=0;te<500;te++)L.fillStyle=["#3fa336","#256f22","#4cb842","#1f5e1c"][te%4],L.beginPath(),L.ellipse(Math.random()*$,Math.random()*ee,6+Math.random()*6,4+Math.random()*4,Math.random()*3,0,7),L.fill()});h.wrapS=h.wrapT=es;for(const L of e.boxes.filter($=>$.kind==="hedge")){const $=L.maxZ-L.minZ,ee=h.clone();ee.needsUpdate=!0,ee.repeat.set($/4,1);const te=new Fe(new Kt(L.maxX-L.minX+.2,L.h,$),wt(16777215,{map:ee}));te.position.set((L.minX+L.maxX)/2,L.h/2,(L.minZ+L.maxZ)/2),te.castShadow=te.receiveShadow=!0,n.add(te);for(let Te=L.minZ+.6;Te<L.maxZ-.3;Te+=1.2){const H=new Fe(new pi(.75+t()*.2,0),Yt(3842099));H.position.set(te.position.x,L.h-.05,Te),n.add(H)}}const u=ge.gateZs.map((L,$)=>{const ee=new qe(Ao[$]),te=new gt;te.position.set(ge.hedgeX,0,L),n.add(te);const Te=wt(ee,{emissive:ee,emissiveIntensity:.25});for(const k of[-1,1]){const Z=new Fe(new sn(.35,.4,8.6,14),Te);Z.position.set(0,4.3,k*(ge.gateHalf+.25)),Z.castShadow=!0,te.add(Z);const se=new Fe(new Ht(.55,16,12),Te);se.position.set(0,8.7,k*(ge.gateHalf+.25)),te.add(se)}const H=document.createElement("canvas");H.width=1024,H.height=384,nc(H,Fl[$],Ao[$],"…");const K=new Nr(H);K.colorSpace=Dt,K.anisotropy=8;const A=new on({map:K,transparent:!0}),pe=ge.gateHalf*2+2.2,ne=pe*(384/1024);for(const k of[1,-1]){const Z=new Fe(new Jt(pe,ne),A);Z.position.set(k*.43,6.7,0),Z.rotation.y=k>0?Math.PI/2:-Math.PI/2,te.add(Z)}const de=wt(16777215,{transparent:!0}),ae=new Fe(new Kt(.82,ne+.1,pe+.1),de);ae.position.set(0,6.7,0),te.add(ae);const Le=new on({color:ee,transparent:!0,opacity:.45}),_e=new Fe(new Jt(4,ge.gateHalf*2),Le);_e.rotation.x=-Math.PI/2,_e.position.y=.04,te.add(_e);const T=new on({color:ee,transparent:!0,opacity:.12,side:zt,depthWrite:!1}),w=new Fe(new Jt(ge.gateHalf*2,4.2),T);return w.rotation.y=Math.PI/2,w.position.y=2.1,te.add(w),{group:te,canvas:H,tex:K,signMat:A,backMat:de,curtainMat:T,floorMat:Le,colour:Ao[$],letter:Fl[$],flash:0,text:""}}),f=Yt(9067059),p=[Yt(4045642),Yt(3121219),Yt(5819471),Yt(8377166)],g=Yt(10134445),x=Ms(128,128,(L,$,ee)=>{L.fillStyle="#c98a4b",L.fillRect(0,0,$,ee),L.strokeStyle="#8a5a2b",L.lineWidth=10,L.strokeRect(5,5,$-10,ee-10),L.beginPath(),L.moveTo(5,5),L.lineTo($-5,ee-5),L.stroke(),L.lineWidth=2;for(let te=32;te<ee;te+=32)L.beginPath(),L.moveTo(0,te),L.lineTo($,te),L.stroke()}),m=wt(16777215,{map:x}),d=Yt(10183991),_=Yt(14727034),y=(L,$,ee)=>{const te=new gt;te.position.set(L,0,$);const Te=new Fe(new sn(.4*ee,.6*ee,3.4*ee,7),f);Te.position.y=1.7*ee,Te.castShadow=!0,te.add(Te);const H=p[Math.floor(t()*p.length)],K=[[0,4.3,0,2.1],[.9,3.7,.4,1.4],[-.8,3.8,-.5,1.5],[.1,5.4,.1,1.4]];for(const[A,pe,ne,de]of K){const ae=new Fe(new pi(de*ee,1),H);ae.position.set(A*ee,pe*ee,ne*ee),ae.castShadow=!0,te.add(ae)}n.add(te)};for(const L of e.circles)if(L.kind==="tree")y(L.x,L.z,L.scale||1);else if(L.kind==="rock"||L.kind==="pebble"){const $=new Fe(new Cr(L.r*1.05,0),g);$.position.set(L.x,L.h*.42,L.z),$.scale.set(1,L.h/(L.r*1.6),1),$.rotation.set(t(),t()*6,t()),$.castShadow=$.receiveShadow=!0,n.add($)}else if(L.kind==="tower"){const $=new gt;$.position.set(L.x,0,L.z);const ee=new Fe(new sn(.45,.45,4.4,12),wt(14268810));ee.position.y=2.2,ee.castShadow=!0,$.add(ee);const te=wt(8084735);for(const[H,K]of[[.15,L.r+.2],[1.6,L.r],[3,L.r*.9],[4.4,L.r*1.1]]){const A=new Fe(new sn(K,K,.3,20),te);A.position.y=H,A.castShadow=A.receiveShadow=!0,$.add(A)}const Te=new Fe(new Ht(.3,14,10),wt(16732067));Te.position.set(L.r*.7,2.6,0),$.add(Te),n.add($)}else if(L.kind==="pond"){const $=new Fe(new fi(L.r,32),new xt({color:4176127,roughness:.1,metalness:.1,emissive:670310,emissiveIntensity:.4}));$.rotation.x=-Math.PI/2,$.position.set(L.x,.06,L.z),n.add($);for(let ee=0;ee<Math.PI*2;ee+=.45){const te=new Fe(new Cr(.4+t()*.2,0),g);te.position.set(L.x+Math.cos(ee)*(L.r+.1),.15,L.z+Math.sin(ee)*(L.r+.1)),te.castShadow=!0,n.add(te)}for(let ee=0;ee<4;ee++){const te=new Fe(new fi(.4,12,.3,5.8),wt(3055172,{side:zt}));te.rotation.x=-Math.PI/2,te.position.set(L.x+bt(t,-L.r*.6,L.r*.6),.08,L.z+bt(t,-L.r*.6,L.r*.6)),n.add(te)}}const v=[15087942,4415982,16032353,2792847];let I=0;for(const L of e.boxes){const $=L.maxX-L.minX,ee=L.maxZ-L.minZ,te=(L.minX+L.maxX)/2,Te=(L.minZ+L.maxZ)/2;if(L.kind==="crate"){const H=new Fe(new Kt($,L.h,ee),m);H.position.set(te,L.h/2,Te),H.castShadow=H.receiveShadow=!0,n.add(H)}else if(L.kind==="log"){const H=$>ee?"x":"z",K=Math.max($,ee),A=L.h/2,pe=new Fe(new sn(A,A,K,12),d);pe.position.set(te,A,Te),H==="x"?pe.rotation.z=Math.PI/2:pe.rotation.x=Math.PI/2,pe.castShadow=pe.receiveShadow=!0,n.add(pe);for(const ne of[-1,1]){const de=new Fe(new fi(A*.92,12),_);H==="x"?(de.position.set(te+ne*(K/2+.01),A,Te),de.rotation.y=ne*Math.PI/2):(de.position.set(te,A,Te+ne*(K/2+.01)),de.rotation.y=ne>0?0:Math.PI),n.add(de)}}else if(L.kind==="shed"){const H=new gt;H.position.set(te,0,Te);const K=v[I++%v.length],A=new Fe(new Kt($,L.h,ee),wt(K));A.position.y=L.h/2,A.castShadow=A.receiveShadow=!0,H.add(A);const pe=new Rh;pe.moveTo(-$/2-.4,0),pe.lineTo(0,1.5),pe.lineTo($/2+.4,0),pe.lineTo(-$/2-.4,0);const ne=new Fe(new Ja(pe,{depth:ee+.6,bevelEnabled:!1}),Yt(5978665));ne.position.set(0,L.h,-ee/2-.3),ne.castShadow=!0,H.add(ne);for(const de of[-1,1]){const ae=new Fe(new fi(.45,20),wt(2236962));ae.position.set(0,.55,de*(ee/2+.01)),ae.rotation.y=de>0?0:Math.PI,H.add(ae);const Le=new Fe(new Jt(.9,.7),wt(12577279,{emissive:3364198}));Le.position.set($*.25,1.9,de*(ee/2+.01)),Le.rotation.y=de>0?0:Math.PI,H.add(Le)}n.add(H)}}const E=Yt(3124810,{transparent:!0,opacity:1}),P=e.bushes.map(L=>{const $=new gt;$.position.set(L.x,0,L.z);const ee=E.clone();for(let Te=0;Te<6;Te++){const H=Te/6*Math.PI*2+t(),K=L.r*(.45+t()*.2),A=new Fe(new pi(K,1),ee);A.position.set(Math.cos(H)*L.r*.45,K*.75,Math.sin(H)*L.r*.45),A.castShadow=!0,$.add(A)}const te=new Fe(new pi(L.r*.6,1),ee);te.position.y=L.r*.85,$.add(te);for(let Te=0;Te<5;Te++){const H=new Fe(new Ht(.1,6,5),wt([16735631,16769126,16777215][Te%3])),K=t()*Math.PI*2;H.position.set(Math.cos(K)*L.r*.7,.6+t()*L.r*.6,Math.sin(K)*L.r*.7),$.add(H)}return n.add($),{group:$,data:L,mat:ee}}),C=wt(16777215),S=new gt,M=(L,$,ee,te)=>{const Te=Math.hypot(ee-L,te-$);for(const K of[.5,1]){const A=new Fe(new Kt(Te,.12,.08),C);A.position.set((L+ee)/2,K,($+te)/2),A.rotation.y=-Math.atan2(te-$,ee-L),S.add(A)}const H=Math.floor(Te/3);for(let K=0;K<=H;K++){const A=new Fe(new Kt(.16,1.35,.16),C);A.position.set(L+(ee-L)*K/H,.67,$+(te-$)*K/H),S.add(A)}},{minX:R,maxX:z,minZ:F,maxZ:V}=ge;M(R,F,z,F),M(R,V,z,V),M(R,F,R,V),M(z,F,z,V),n.add(S);for(let L=0;L<70;L++){const $=t()*Math.PI*2,ee=85+t()*60;y(Math.cos($)*ee*1.1,Math.sin($)*ee*.75,1+t()*.8)}const J=[Yt(7127114),Yt(5942846),Yt(9426010)];for(let L=0;L<16;L++){const $=L/16*Math.PI*2,ee=180+t()*40,te=new Fe(new Ht(30+t()*25,16,10),J[L%3]);te.position.set(Math.cos($)*ee,-12,Math.sin($)*ee),te.scale.y=.6+t()*.5,n.add(te)}const Y=new yi(.08,.35,4),W=wt(4169260),G=new pl(Y,W,2600),oe=new Ht(.09,6,5),ce=new pl(oe,wt(16777215),500),ue=new at,Oe=[16735631,16769126,16777215,10182117,16749132];let Pe=0,B=0;for(;Pe<2600;){const L=bt(t,-48,48),$=bt(t,F+.5,V-.5);Math.abs(L)<1.5||(ue.makeRotationY(t()*3),ue.setPosition(L,.17,$),G.setMatrixAt(Pe++,ue))}for(;B<500;){const L=t()*Math.PI*2,$=70+t()*60,ee=B<200?bt(t,-48,48):Math.cos(L)*$,te=B<200?bt(t,F+1,V-1):Math.sin(L)*$;B<200&&Math.abs(ee)<1.5||(ue.makeTranslation(ee,.12,te),ce.setMatrixAt(B,ue),ce.setColorAt(B,new qe(Oe[B%Oe.length])),B++)}n.add(G,ce);const ie=new gt,be=new xt({color:16777215,roughness:1,flatShading:!0});for(let L=0;L<14;L++){const $=new gt;for(let ee=0;ee<5;ee++){const te=new Fe(new pi(3+t()*3,1),be);te.position.set(ee*3.5-7,t()*2,t()*3),$.add(te)}$.position.set(bt(t,-200,200),45+t()*25,bt(t,-200,200)),ie.add($)}return n.add(ie),{root:n,gates:u,zones:l,bushes:P,clouds:ie}}const ut={sphere:new Ht(1,20,14),sphereLo:new Ht(1,12,8),torso:new Ht(1,24,16).rotateX(Math.PI/2),leg:new As(.075,.24,4,8).translate(0,-.12,0),legLow:new As(.065,.2,4,8).translate(0,-.1,0),paw:new Ht(.085,10,8).scale(1,.6,1.25),ear:new yi(.12,.24,3),earInner:new yi(.07,.15,3),tail:new As(1,1.4,4,8).translate(0,.7,0),collar:new ji(.2,.035,8,20),bell:new Ht(.05,10,8),marker:new Or(.16,0),ring:new ji(.22,.03,6,24),brow:new Kt(.11,.025,.03),mouth:new ji(.035,.008,6,10,Math.PI),bubble:new Ht(1,24,16)},Et={white:new xt({color:16777215,roughness:.3}),black:new xt({color:1118481,roughness:.3}),pink:new xt({color:16748456,roughness:.6}),dark:new xt({color:2759188,roughness:.8}),whisker:new bh({color:16777215,transparent:!0,opacity:.8}),runnerCollar:new xt({color:3065014,roughness:.5}),catcherCollar:new xt({color:14688300,roughness:.4,emissive:5570560}),gold:new xt({color:16765503,metalness:.7,roughness:.3}),runnerMarker:new xt({color:4054148,emissive:2001484,emissiveIntensity:1.2}),catcherMarker:new xt({color:16724804,emissive:13369361,emissiveIntensity:1.5}),playerRing:new on({color:16769357}),catcherEye:new xt({color:16719904,emissive:16711680,emissiveIntensity:2.2}),shield:new on({color:9428223,transparent:!0,opacity:.34,depthWrite:!1})},Ia=(i,e)=>{const t=new qe(i),n={};return t.getHSL(n),t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l*e))),t},Co=new Map;function Dx(i,e){const t=i+e;if(Co.has(t))return Co.get(t);const n=document.createElement("canvas");n.width=256,n.height=128;const s=n.getContext("2d"),r=e==="calico"?"#f6f1e7":e==="siamese"?"#efe2c8":i;s.fillStyle=r,s.fillRect(0,0,256,128);for(let a=0;a<900;a++)s.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,s.fillRect(Math.random()*256,Math.random()*128,2,4+Math.random()*6);if(e==="tabby"){s.fillStyle="#"+Ia(i,.55).getHexString();for(let a=8;a<128;a+=14){s.beginPath(),s.moveTo(0,a);for(let c=0;c<=256;c+=16)s.lineTo(c,a+Math.sin(c*.07+a)*3);for(let c=256;c>=0;c-=16)s.lineTo(c,a+5+Math.sin(c*.05+a*2)*2);s.fill()}}else if(e==="calico"){const a=[["#e8862a",7],["#2b2420",6]];for(const[c,l]of a){s.fillStyle=c;for(let h=0;h<l;h++){const u=Math.random()*256,f=Math.random()*128,p=14+Math.random()*22;s.beginPath(),s.ellipse(u,f,p,p*.7,Math.random()*3,0,7),s.fill()}}}const o=new Nr(n);return o.colorSpace=Dt,o.wrapS=es,Co.set(t,o),o}function ct(i,e,t,{x:n=0,y:s=0,z:r=0,sx:o=1,sy:a=1,sz:c=1,shadow:l=!1}={}){const h=new Fe(i,e);return h.position.set(n,s,r),h.scale.set(o,a,c),l&&(h.castShadow=!0),t.add(h),h}const nn=(i,e={})=>new xt({color:i,roughness:.55,...e}),ot={pink:nn(16736162),red:nn(15087942),blue:nn(3835647),yellow:nn(16765503),purple:nn(6963125),black:nn(1908004,{roughness:.4}),white:nn(16447472),green:nn(5419075),orange:nn(16752412),gold:nn(16763187,{metalness:.75,roughness:.28}),gem:nn(3065087,{emissive:674406,roughness:.15}),star:nn(16774048,{emissive:8415744})},St={cone:new yi(1,1,20),cyl:new sn(1,1,1,24),ringOpen:new sn(1,1,1,24,1,!0),ball:new Ht(1,14,10),torus:new ji(1,.12,8,28),point:new yi(1,1,4)};for(const i of[ot.gold])i.side=zt;function Ux(i,e){if(!i||i==="none")return null;const t=new gt;e.add(t);const n=(s,r,o)=>ct(s,r,t,o);if(i==="bow")t.position.set(.11,.2,.06),t.rotation.z=-.5,n(St.ball,ot.pink,{x:-.06,sx:.065,sy:.045,sz:.03}),n(St.ball,ot.pink,{x:.06,sx:.065,sy:.045,sz:.03}),n(St.ball,ot.red,{sx:.03,sy:.03,sz:.03});else if(i==="party"){t.position.set(-.02,.22,0),t.rotation.z=.18,n(St.cone,ot.blue,{y:.14,sx:.1,sy:.28,sz:.1,shadow:!0});for(let s=0;s<3;s++)n(St.ball,[ot.yellow,ot.pink,ot.green][s],{x:Math.sin(s*2.1)*.065,y:.05+s*.05,z:Math.cos(s*2.1)*.065,sx:.018,sy:.018,sz:.018});n(St.ball,ot.yellow,{y:.3,sx:.04,sy:.04,sz:.04})}else if(i==="flower"){t.position.set(0,.17,-.01),t.rotation.x=-.12,n(St.torus,ot.green,{sx:.2,sy:.2,sz:.2}).rotation.x=Math.PI/2;const s=[ot.pink,ot.yellow,ot.white,ot.orange,ot.purple,ot.pink,ot.yellow];for(let r=0;r<7;r++){const o=r/7*Math.PI*2;n(St.ball,s[r],{x:Math.sin(o)*.2,y:.02,z:Math.cos(o)*.2,sx:.04,sy:.03,sz:.04})}}else if(i==="beanie")t.position.set(0,.1,-.02),n(St.ball,ot.red,{y:.04,sx:.27,sy:.17,sz:.25,shadow:!0}),n(St.torus,ot.white,{y:0,sx:.25,sy:.25,sz:.4}).rotation.x=Math.PI/2,n(St.ball,ot.white,{y:.24,sx:.06,sy:.06,sz:.06});else if(i==="tophat")t.position.set(0,.22,-.02),t.rotation.z=-.08,n(St.cyl,ot.black,{y:0,sx:.2,sy:.02,sz:.2}),n(St.cyl,ot.black,{y:.12,sx:.12,sy:.22,sz:.12,shadow:!0}),n(St.cyl,ot.red,{y:.04,sx:.125,sy:.04,sz:.125});else if(i==="wizard"){t.position.set(0,.2,-.03),t.rotation.set(-.15,0,.12),n(St.cyl,ot.purple,{sx:.24,sy:.02,sz:.24}),n(St.cone,ot.purple,{y:.22,sx:.15,sy:.44,sz:.15,shadow:!0});for(const[s,r,o]of[[.08,.12,.08],[-.06,.22,.06],[.02,.32,.05]])n(St.point,ot.star,{x:s,y:r,z:o,sx:.025,sy:.04,sz:.025})}else if(i==="crown"){t.position.set(0,.21,-.01),n(St.ringOpen,ot.gold,{y:.04,sx:.14,sy:.08,sz:.14});for(let s=0;s<6;s++){const r=s/6*Math.PI*2;n(St.point,ot.gold,{x:Math.sin(r)*.13,y:.11,z:Math.cos(r)*.13,sx:.035,sy:.07,sz:.035}),s%2===0&&n(St.ball,ot.gem,{x:Math.sin(r)*.145,y:.04,z:Math.cos(r)*.145,sx:.022,sy:.022,sz:.022})}}return t}function Bh(i,{isPlayer:e=!1}={}){const{fur:t="#f08a24",pattern:n="tabby",eyes:s="#5fd16a",size:r=1,hat:o="none"}=i,a=new gt,c=new gt;c.scale.setScalar(r*1.15),a.add(c);const l=new gt;c.add(l);const h=[],u=new xt({color:16777215,map:Dx(t,n),roughness:.85});h.push(u);const f=new xt({color:n==="calico"?"#f6f1e7":n==="siamese"?"#efe2c8":t,roughness:.85});h.push(f);const p=n==="siamese"?"#4a3326":n==="tuxedo"?"#f7f5f0":n==="calico"?"#e8862a":null,g=p?new xt({color:p,roughness:.85}):f;p&&h.push(g);const x=new xt({color:n==="siamese"?"#efe2c8":"#fbf8f2",roughness:.85});h.push(x);const m=n==="tuxedo"||n==="calico"?x:n==="siamese"?g:new xt({color:Ia(t,1.25),roughness:.85});h.includes(m)||h.push(m);const d=n==="tuxedo"?x:n==="siamese"?g:f,_=n==="siamese"?g:n==="tuxedo"?f:n==="tabby"?new xt({color:Ia(t,.55),roughness:.85}):f;h.includes(_)||h.push(_);const y=new xt({color:s,roughness:.2,emissive:new qe(s).multiplyScalar(.25)});h.push(y);const v=ct(ut.torso,u,l,{y:.6,sx:.3,sy:.28,sz:.52,shadow:!0});(n==="tuxedo"||n==="calico"||n==="siamese")&&ct(ut.sphere,x,l,{y:.52,z:.22,sx:.22,sy:.22,sz:.28}),ct(ut.sphere,u,l,{x:.14,y:.56,z:-.3,sx:.15,sy:.2,sz:.2}),ct(ut.sphere,u,l,{x:-.14,y:.56,z:-.3,sx:.15,sy:.2,sz:.2});const I=new gt;I.position.set(0,.9,.48),l.add(I),ct(ut.sphere,u,I,{sx:.29,sy:.26,sz:.26,shadow:!0}),ct(ut.sphere,m,I,{x:.075,y:-.08,z:.19,sx:.1,sy:.08,sz:.09}),ct(ut.sphere,m,I,{x:-.075,y:-.08,z:.19,sx:.1,sy:.08,sz:.09}),ct(ut.sphere,m,I,{y:-.12,z:.17,sx:.07,sy:.05,sz:.06}),ct(ut.sphere,Et.pink,I,{y:-.03,z:.265,sx:.04,sy:.028,sz:.03});const E=new gt;E.position.set(0,-.085,.27),I.add(E);const P=ct(ut.mouth,Et.dark,E,{x:.034});P.rotation.z=Math.PI;const C=ct(ut.mouth,Et.dark,E,{x:-.034});C.rotation.z=Math.PI;const S=[];for(const Pe of[1,-1]){const B=new gt;B.position.set(.11*Pe,.035,.2),B.rotation.y=.32*Pe,I.add(B),ct(ut.sphere,Et.white,B,{sx:.075,sy:.085,sz:.05});const ie=ct(ut.sphere,y,B,{z:.03,sx:.058,sy:.07,sz:.035}),be=ct(ut.sphere,Et.black,B,{z:.05,sx:.022,sy:.055,sz:.02});ct(ut.sphereLo,Et.white,B,{x:.02,y:.03,z:.06,sx:.016,sy:.016,sz:.01});const L=ct(ut.brow,Et.dark,B,{y:.1,z:.03});L.visible=!1,S.push({g:B,iris:ie,pupil:be,brow:L,side:Pe})}const M=[];for(const Pe of[1,-1]){const B=new gt;B.position.set(.15*Pe,.2,-.02),B.rotation.set(-.15,0,-.35*Pe),I.add(B),ct(ut.ear,n==="siamese"?g:u,B,{y:.08});const ie=ct(ut.earInner,Et.pink,B,{y:.06,z:.04});ie.rotation.x=0,M.push(B)}Ux(o,I);const R=new Lt,z=[];for(const Pe of[1,-1])for(let B=0;B<3;B++)z.push(.09*Pe,-.07,.24,.34*Pe,-.04+(B-1)*.045,.2+(B-1)*.02);R.setAttribute("position",new Qe(z,3)),I.add(new lg(R,Et.whisker));const F=ct(ut.collar,Et.runnerCollar,l,{y:.78,z:.4});F.rotation.x=Math.PI/2-.5,ct(ut.bell,Et.gold,F,{y:-.21});const V=[],J=[{x:.15,z:.3,front:!0,side:1},{x:-.15,z:.3,front:!0,side:-1},{x:.15,z:-.3,front:!1,side:1},{x:-.15,z:-.3,front:!1,side:-1}];for(const Pe of J){const B=new gt;B.position.set(Pe.x,.52,Pe.z),l.add(B),ct(ut.leg,Pe.front?f:u,B,{shadow:!0});const ie=new gt;ie.position.y=-.25,B.add(ie),ct(ut.legLow,d===f?f:d,ie,{shadow:!0}),ct(ut.paw,d,ie,{y:-.23,z:.03}),V.push({hip:B,knee:ie,...Pe})}const Y=[];let W=new gt;W.position.set(0,.68,-.48),l.add(W);const G=W,oe=7;for(let Pe=0;Pe<oe;Pe++){const B=new gt;Pe>0&&(B.position.y=.11),W.add(B);const ie=.06-Pe*.004,be=ct(ut.tail,Pe>=oe-2?_:u,B,{sx:ie,sy:.055,sz:ie});Pe===0&&(be.castShadow=!0),B.userData.mesh=be,B.userData.r=ie,Y.push(B),W=B}const ce=ct(ut.bubble,Et.shield,a,{y:.7,sx:.62,sy:.62,sz:.85});ce.visible=!1,ce.renderOrder=2;const ue=ct(ut.marker,Et.runnerMarker,a,{y:2.05});ue.scale.set(1,1.4,1);let Oe=null;return e&&(Oe=ct(ut.ring,Et.playerRing,a,{y:2.05}),Oe.rotation.x=Math.PI/2),{root:a,body:l,scaleG:c,torso:v,head:I,eyes:S,ears:M,legs:V,tail:Y,tailRoot:G,collar:F,marker:ue,ring:Oe,mouth:E,shield:ce,irisMat:y,owned:h,phase:Math.random()*10,blinkT:2+Math.random()*3,blink:0,role:"runner",popT:0,lastYaw:0,lean:0,size:r}}function Da(i,e){if(i.role===e)return;i.role=e;const t=e==="catcher";i.collar.material=t?Et.catcherCollar:Et.runnerCollar,i.marker.material=t?Et.catcherMarker:Et.runnerMarker;for(const n of i.eyes)n.iris.material=t?Et.catcherEye:i.irisMat,n.brow.visible=t,n.brow.rotation.z=t?-.45*n.side:0;i.popT=t?.6:0}function Gh(i){i.root.removeFromParent();for(const e of i.owned)e.dispose()}const Dn=(i,e,t)=>i+(e-i)*t;function Vh(i,e,t,n){const{root:s,body:r,legs:o,tail:a,head:c,eyes:l}=i;s.position.set(e.pos.x,e.pos.y,e.pos.z),s.rotation.y=e.yaw;const h=e.speed,u=!e.onGround,f=e.slideT>0,p=e.sprinting||h>8.5;i.phase+=t*(h*(p?1.55:1.9)+1e-4);const g=i.phase,x=Math.min(1,h/4.5);let m=e.yaw-i.lastYaw;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;i.lastYaw=e.yaw,i.lean=Dn(i.lean,Math.max(-.35,Math.min(.35,-m/Math.max(t,.001)*.05*x)),1-Math.exp(-8*t));let d=0,_=0,y=1;for(const C of o){let S,M;if(f)S=C.front?-1.2:1.2,M=.2;else if(u){const R=e.vel.y>0;S=C.front?R?-.9:-.5:R?.9:.4,M=R?.6:.3}else if(p){const R=(C.front?0:Math.PI)+(C.side>0?0:.35);S=Math.sin(g+R)*.95*x,M=Math.max(0,-Math.cos(g+R))*1*x}else{const R=(C.front?1:-1)*C.side>0?0:Math.PI;S=Math.sin(g+R)*.7*x,M=Math.max(0,-Math.cos(g+R))*.8*x}C.hip.rotation.x=Dn(C.hip.rotation.x,S,1-Math.exp(-22*t)),C.knee.rotation.x=Dn(C.knee.rotation.x,C.front?-M*.4+M*.9:-M,1-Math.exp(-22*t))}f?(d=-.18,_=.05):u?_=-Math.max(-.4,Math.min(.4,e.vel.y*.05)):(d=Math.abs(Math.sin(g))*(p?.09:.05)*x,_=p?Math.sin(g*1)*.12*x:0),e.landT>0&&(y=1-e.landT*.8),e.lungeT>0&&(_+=.25),r.position.y=Dn(r.position.y,d,1-Math.exp(-20*t)),r.rotation.x=Dn(r.rotation.x,_,1-Math.exp(-14*t)),r.rotation.z=i.lean,i.popT>0&&(i.popT=Math.max(0,i.popT-t));const v=i.popT>0?1+Math.sin(i.popT*20)*.12*i.popT:1;r.scale.set(v*(2-y),v*y,v),e.stunT>0?r.rotation.y=Math.sin(n*18)*.25:r.rotation.y=0,c.rotation.x=Dn(c.rotation.x,-d*1.2+(h<.5?Math.sin(n*.7+i.phase)*.08:.05),1-Math.exp(-10*t)),c.rotation.z=h<.5?Math.sin(n*.5+e.id)*.12:0,c.rotation.y=h<.5?Math.sin(n*.33+e.id*2)*.35:-i.lean*.6;for(const C of i.ears)C.rotation.x=-.15-(e.role==="catcher"?.35:0)-x*.2;i.blinkT-=t,i.blinkT<=0&&(i.blink=.14,i.blinkT=2+Math.random()*4),i.blink=Math.max(0,i.blink-t);const I=i.blink>0?.12:e.slowT>0?.55:1;for(const C of l)C.g.scale.y=Dn(C.g.scale.y,I,1-Math.exp(-40*t));i.mouth.scale.setScalar(e.boostT>0?1.6:1);const E=e.role==="catcher";i.tailRoot.rotation.x=Dn(i.tailRoot.rotation.x,-1+(E?.55:0)-x*.45,1-Math.exp(-8*t));for(let C=0;C<a.length;C++){const S=a[C],M=Math.sin(n*(2.4+x*4)-C*.6+e.id)*(.18+x*.12);S.rotation.z=M,S.rotation.x=C===0?0:(E?.05:.22)-x*.08;const R=S.userData.mesh,z=S.userData.r*(E?1.45:1);R.scale.x=Dn(R.scale.x,z,1-Math.exp(-6*t)),R.scale.z=R.scale.x}const P=e.shieldT||0;if(i.shield.visible=P>0&&(P>.6||Math.sin(n*40)>0),i.shield.visible){const C=1+Math.sin(n*8)*.04;i.shield.scale.set(.62*C,.62*C,.85*C)}i.marker.position.y=2.05+Math.sin(n*3+e.id)*.08,i.marker.rotation.y=n*2,i.ring&&(i.ring.position.y=i.marker.position.y,i.ring.rotation.z=n)}class Nx{constructor(e){this.camera=e,this.yaw=-Math.PI/2,this.pitch=.32,this.distance=7,this.targetDistance=7,this.focus=new D,this.shake=0,this.autoYaw=null}forward(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}right(){return{x:Math.cos(this.yaw),z:-Math.sin(this.yaw)}}look(e,t,n,s){const r=.0024*n;this.yaw-=e*r,this.pitch+=(s?-t:t)*r,this.pitch=Math.max(-.15,Math.min(1.15,this.pitch)),Math.abs(e)>2&&(this.autoYaw=null)}zoom(e){this.targetDistance=Math.max(3.5,Math.min(13,this.targetDistance+e*.006))}faceDirection(e){this.autoYaw=e>0?-Math.PI/2:Math.PI/2}snap(e){this.focus.set(e.x,e.y+1.2,e.z),this.update(e,1,!0)}update(e,t,n=!1){if(this.autoYaw!==null){let c=this.autoYaw-this.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.yaw+=c*(1-Math.exp(-4*t)),Math.abs(c)<.01&&(this.autoYaw=null)}this.distance+=(this.targetDistance-this.distance)*(1-Math.exp(-8*t));const s=n?1:1-Math.exp(-12*t);this.focus.x+=(e.x-this.focus.x)*s,this.focus.z+=(e.z-this.focus.z)*s,this.focus.y+=(e.y*.6+1.2-this.focus.y)*(n?1:1-Math.exp(-6*t));const r=Math.cos(this.pitch),o=Math.sin(this.pitch),a=this.camera;if(a.position.set(this.focus.x+Math.sin(this.yaw)*r*this.distance,this.focus.y+o*this.distance+.6,this.focus.z+Math.cos(this.yaw)*r*this.distance),a.position.y<.4&&(a.position.y=.4),this.shake>0){this.shake=Math.max(0,this.shake-t*2.5);const c=this.shake*.35;a.position.x+=(Math.random()-.5)*c,a.position.y+=(Math.random()-.5)*c,a.position.z+=(Math.random()-.5)*c}a.lookAt(this.focus.x,this.focus.y+.4,this.focus.z)}}const Fx=new Or(.12,0),Ox=new Ka(.8,1,40);class zx{constructor(e){this.scene=e,this.parts=[],this.rings=[],this.texts=[],this.matCache=new Map}mat(e){return this.matCache.has(e)||this.matCache.set(e,new on({color:e,transparent:!0})),this.matCache.get(e).clone()}burst(e,t,n=24,{speed:s=6,up:r=5,life:o=.9,size:a=1,gravity:c=12}={}){for(let l=0;l<n;l++){const h=new Fe(Fx,this.mat(t[l%t.length]));h.position.set(e.x,e.y+.8,e.z);const u=Math.random()*Math.PI*2,f=s*(.4+Math.random()*.8);h.userData={vx:Math.cos(u)*f,vy:r*(.5+Math.random()),vz:Math.sin(u)*f,life:o,max:o,g:c,spin:Math.random()*10},h.scale.setScalar(a*(.7+Math.random()*.8)),this.scene.add(h),this.parts.push(h)}}ring(e,t,{max:n=5,life:s=.6}={}){const r=new Fe(Ox,new on({color:t,transparent:!0,side:zt,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e.x,.1,e.z),r.userData={life:s,max:s,size:n},this.scene.add(r),this.rings.push(r)}text(e,t,n="#ffffff",{size:s=1,life:r=1.3,outline:o="#000000"}={}){const a=document.createElement("canvas");a.width=512,a.height=128;const c=a.getContext("2d");c.font='900 84px "Baloo 2", "Arial Rounded MT Bold", sans-serif',c.textAlign="center",c.textBaseline="middle",c.lineWidth=14,c.strokeStyle=o,c.lineJoin="round",c.strokeText(t,256,68),c.fillStyle=n,c.fillText(t,256,68);const l=new Nr(a);l.colorSpace=Dt;const h=new rg(new wh({map:l,transparent:!0,depthTest:!1}));h.scale.set(3.2*s,.8*s,1),h.position.set(e.x,(e.y||0)+2.6,e.z),h.renderOrder=10,h.userData={life:r,max:r},this.scene.add(h),this.texts.push(h)}caught(e){this.burst(e,[16720452,16742912,10165759,16777215],36,{speed:7,up:6}),this.ring(e,16724821,{max:6}),this.ring(e,16777215,{max:3.5,life:.45})}confetti(e){this.burst(e,[16735631,16769126,5032432,4054148,10182117],80,{speed:9,up:11,life:2.2,gravity:7})}update(e){for(let t=this.parts.length-1;t>=0;t--){const n=this.parts[t],s=n.userData;s.life-=e,s.vy-=s.g*e,n.position.x+=s.vx*e,n.position.y+=s.vy*e,n.position.z+=s.vz*e,n.position.y<.05&&(n.position.y=.05,s.vy*=-.3,s.vx*=.7,s.vz*=.7),n.rotation.x+=s.spin*e,n.rotation.y+=s.spin*e,n.material.opacity=Math.min(1,s.life/(s.max*.4)),s.life<=0&&(this.scene.remove(n),n.material.dispose(),this.parts.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const n=this.rings[t],s=n.userData;s.life-=e;const r=1-s.life/s.max;n.scale.setScalar(.3+r*s.size),n.material.opacity=1-r,s.life<=0&&(this.scene.remove(n),n.material.dispose(),this.rings.splice(t,1))}for(let t=this.texts.length-1;t>=0;t--){const n=this.texts[t],s=n.userData;s.life-=e,n.position.y+=e*1.2,n.material.opacity=Math.min(1,s.life/.35),s.life<=0&&(this.scene.remove(n),n.material.map.dispose(),n.material.dispose(),this.texts.splice(t,1))}}clear(){for(const e of[...this.parts,...this.rings,...this.texts])this.scene.remove(e),e.material.dispose();this.parts=[],this.rings=[],this.texts=[]}}class kx{constructor(e){this.canvas=e,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.clicked=!1,this.locked=!1,this.onUnlock=null,this.enabled=!1,addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT")||(this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code),this.enabled&&["Space","Tab","ArrowUp","ArrowDown"].includes(t.code)&&t.preventDefault())}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("mousemove",t=>{this.locked&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)}),e.addEventListener("mousedown",t=>{if(this.enabled){if(!this.locked){this.lock();return}t.button===0&&(this.clicked=!0)}}),addEventListener("wheel",t=>{this.enabled&&(this.wheel+=t.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{const t=this.locked;this.locked=document.pointerLockElement===e,t&&!this.locked&&this.onUnlock&&this.onUnlock()})}lock(){try{const e=this.canvas.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(()=>{try{this.canvas.requestPointerLock()}catch{}})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(e){return this.keys.has(e)}hit(e){return this.pressed.has(e)}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.clicked=!1}}class Bx{constructor(){this.ctx=null,this.master=null,this.volume=.7,this.musicOn=!0,this.music=null}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate*1;this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e)}tone({type:e="sine",f0:t=440,f1:n=null,t:s=0,dur:r=.2,vol:o=.3,attack:a=.01,filter:c=null,q:l=1,pan:h=0}){if(!this.ctx)return;const u=this.ctx,f=u.currentTime+s,p=u.createOscillator();p.type=e,p.frequency.setValueAtTime(t,f),n&&p.frequency.exponentialRampToValueAtTime(Math.max(1,n),f+r);const g=u.createGain();g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(o,f+a),g.gain.exponentialRampToValueAtTime(1e-4,f+r);let x=p;if(c){const d=u.createBiquadFilter();d.type=c.type||"bandpass",d.frequency.value=c.f,d.Q.value=l,x.connect(d),x=d}let m=g;if(x.connect(g),h&&u.createStereoPanner){const d=u.createStereoPanner();d.pan.value=h,g.connect(d),m=d}m.connect(this.master),p.start(f),p.stop(f+r+.05)}noise({t:e=0,dur:t=.1,vol:n=.2,f:s=1200,q:r=1,type:o="bandpass"}){if(!this.ctx)return;const a=this.ctx,c=a.currentTime+e,l=a.createBufferSource();l.buffer=this.noiseBuf;const h=a.createBiquadFilter();h.type=o,h.frequency.value=s,h.Q.value=r;const u=a.createGain();u.gain.setValueAtTime(n,c),u.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h),h.connect(u),u.connect(this.master),l.start(c,Math.random()*.5),l.stop(c+t+.05)}meow(e=1,t=.22,n=0){if(!this.ctx)return;const s=this.ctx,r=s.currentTime,o=s.createOscillator();o.type="sawtooth";const a=520*e;o.frequency.setValueAtTime(a*.8,r),o.frequency.linearRampToValueAtTime(a*1.35,r+.12),o.frequency.linearRampToValueAtTime(a*.75,r+.45);const c=s.createBiquadFilter();c.type="bandpass",c.Q.value=3,c.frequency.setValueAtTime(900,r),c.frequency.linearRampToValueAtTime(2200,r+.15),c.frequency.linearRampToValueAtTime(700,r+.45);const l=s.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(t,r+.05),l.gain.setValueAtTime(t,r+.25),l.gain.exponentialRampToValueAtTime(1e-4,r+.5),o.connect(c),c.connect(l);let h=l;if(n&&s.createStereoPanner){const u=s.createStereoPanner();u.pan.value=n,l.connect(u),h=u}h.connect(this.master),o.start(r),o.stop(r+.55)}jump(){this.tone({type:"sine",f0:320,f1:720,dur:.18,vol:.18})}land(){this.noise({dur:.08,vol:.12,f:400,q:.7,type:"lowpass"})}slide(){this.noise({dur:.3,vol:.18,f:2200,q:.6})}step(e){this.noise({dur:.05,vol:e?.07:.045,f:e?1800:1200,q:1.2})}tick(e){this.tone({type:"square",f0:e>0?660:990,dur:e>0?.14:.45,vol:.12,filter:{type:"lowpass",f:2500}})}go(){this.tone({type:"square",f0:990,dur:.4,vol:.12,filter:{type:"lowpass",f:3e3}}),this.tone({type:"square",f0:1320,t:.08,dur:.4,vol:.08,filter:{type:"lowpass",f:3e3}})}tag(){this.noise({dur:.2,vol:.35,f:900,q:.8}),this.tone({type:"sawtooth",f0:900,f1:120,dur:.35,vol:.18,filter:{type:"lowpass",f:2e3}}),this.tone({type:"triangle",f0:1568,t:.08,dur:.3,vol:.12})}whoosh(){this.noise({dur:.15,vol:.15,f:3e3,q:.5})}correct(){[784,988,1319].forEach((e,t)=>this.tone({type:"triangle",f0:e,t:t*.08,dur:.25,vol:.2}))}wrong(){this.tone({type:"sawtooth",f0:220,f1:150,dur:.35,vol:.15,filter:{type:"lowpass",f:900}})}streak(){[523,659,784,1047,1319].forEach((e,t)=>this.tone({type:"triangle",f0:e,t:t*.06,dur:.2,vol:.16}))}safe(){this.tone({type:"sine",f0:660,t:0,dur:.15,vol:.18}),this.tone({type:"sine",f0:880,t:.1,dur:.3,vol:.18})}victory(){[523,659,784,1047,784,1047,1319].forEach((t,n)=>this.tone({type:"triangle",f0:t,t:n*.13,dur:.3,vol:.2})),this.meow(1.2,.2)}defeat(){[523,466,415,349].forEach((e,t)=>this.tone({type:"triangle",f0:e,t:t*.22,dur:.4,vol:.18})),setTimeout(()=>this.meow(.7,.2),900)}hiss(){this.noise({dur:.5,vol:.25,f:4e3,q:.4,type:"highpass"})}click(){this.tone({type:"sine",f0:880,dur:.06,vol:.12})}startMusic(){if(!this.ctx||this.music)return;const e=this.ctx,t=e.createGain();t.gain.value=.05,t.connect(this.master);const n=[0,2,4,7,9,12,14,16],s=[261.63,220,174.61,196];let r=0;const o=.2;let a=e.currentTime+.1;const l=setInterval(()=>{for(;a<e.currentTime+.5;){const h=Math.floor(r/16)%s.length,u=s[h],f=n[(r*5+h*3)%n.length],p=e.createOscillator();p.type="triangle",p.frequency.value=u*2*Math.pow(2,f/12);const g=e.createGain();if(g.gain.setValueAtTime(1e-4,a),g.gain.exponentialRampToValueAtTime(.5,a+.01),g.gain.exponentialRampToValueAtTime(1e-4,a+o*.9),p.connect(g),g.connect(t),p.start(a),p.stop(a+o),r%4===0){const x=e.createOscillator();x.type="sine",x.frequency.value=u/2;const m=e.createGain();m.gain.setValueAtTime(1e-4,a),m.gain.exponentialRampToValueAtTime(.9,a+.02),m.gain.exponentialRampToValueAtTime(1e-4,a+o*3.5),x.connect(m),m.connect(t),x.start(a),x.stop(a+o*4)}r++,a+=o}},100);this.music={id:l,gain:t}}stopMusic(){if(!this.music)return;clearInterval(this.music.id);const e=this.music.gain;this.ctx&&e.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.4),setTimeout(()=>e.disconnect(),600),this.music=null}}const st=i=>document.getElementById(i),ws=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Gx=["A","B","C"],Ol=["a","b","c"];class Vx{constructor(e){this.topicNames=e,this.cache={},this.feedbackT=0,this.bannerT=0,this.hintT=0}set(e,t,n="textContent"){const s=e+n;return this.cache[s]===t?!1:(this.cache[s]=t,st(e)[n]=t,!0)}reset(){this.cache={},st("feed").innerHTML="",st("feedback").classList.add("hidden"),st("qpanel").classList.add("hidden"),st("bonus").classList.add("hidden"),st("banner").innerHTML="",st("hint").textContent=""}show(e){st("hud").classList.toggle("hidden",!e)}setQuestion(e,{reveal:t=!1,chosen:n=-1,small:s=!1}={}){const r=st("qpanel");if(!e){r.classList.add("hidden");return}r.classList.remove("hidden"),r.classList.toggle("small",s);const o=e.q;st("q-topic").textContent=`${o.category} · ${this.topicNames[o.topic]||o.topic}`,st("q-text").textContent=o.question,st("q-opts").innerHTML=e.options.map((a,c)=>{let l=`opt ${Ol[c]}`;return t?l+=c===e.correctIndex?" correct":" dim":n>=0&&c!==n&&(l+=" dim"),`<div class="${l}"><b>${Gx[c]}</b><span>${ws(a)}</span></div>`}).join("")}feedback(e,t,n,s=4.5){const r=st("feedback");r.className=e,r.innerHTML=`<strong>${ws(t)}</strong>${ws(n)}`,this.feedbackT=s}banner(e,t=1.2){const n=st("banner");n.innerHTML=e,n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop"),this.bannerT=t}hint(e,t=3){st("hint").textContent=e,this.hintT=t}feed(e){const t=st("feed"),n=document.createElement("div");for(n.innerHTML=e,t.prepend(n);t.children.length>6;)t.lastChild.remove();setTimeout(()=>n.remove(),6e3)}bump(e){const t=st(e).parentElement;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}showBonus(e){const t=st("bonus");if(!e){t.classList.add("hidden");return}t.classList.remove("hidden");const n=e.presented;st("b-text").textContent=n.q.question,st("b-opts").innerHTML=n.options.map((s,r)=>{let o=`opt ${Ol[r]}`;return e.answered&&(o+=r===n.correctIndex?" correct":r===e.chosen?"":" dim"),`<div class="${o}"><b>${r+1}</b><span>${ws(s)}</span></div>`}).join("")}scoreboard(e,t){if(st("scoreboard").classList.toggle("hidden",!e),!e)return;const n=t.slice().sort((s,r)=>r.stats.crossings*2+r.stats.catches*2-(s.stats.crossings*2+s.stats.catches*2)).map(s=>`<tr class="${s.isPlayer?"me":""}"><td>${ws(s.name)}</td><td class="${s.role==="catcher"?"r":"g"}">${s.role==="catcher"?"Catcher":s.safe?"Safe":"Runner"}</td><td>${s.stats.crossings}</td><td>${s.stats.catches}</td></tr>`).join("");st("sb-table").innerHTML=`<tr><th>Cat</th><th>Role</th><th>Crossings</th><th>Catches</th></tr>${n}`}update(e,t,n){const s=n.role==="catcher";this.set("role",s?"CATCHER":n.safe?"RUNNER · SAFE":"RUNNER")&&(st("role").className="role "+(s?"catcher":"runner"));const r=t.totalCrossings;this.set("cross-text",r===1/0?`Crossing ${t.crossing} · Practice`:`Crossing ${t.crossing}/${r}`);const o=`${t.crossing}/${r}/${t.phase}`;if(this.cache.pips!==o){this.cache.pips=o;const p=r===1/0?0:r;let g="";for(let x=1;x<=p;x++){const m=x<t.crossing||x===t.crossing&&(t.phase==="intermission"||t.phase==="ended"&&t.winner==="runners");g+=`<i class="${m?"done":x===t.crossing?"now":""}"></i>`}st("pips").innerHTML=g}let a;t.phase==="crossing"?a=Math.max(0,t.timeLeft):t.phase==="countdown"?a=t.level.crossTime:a=null;const c=a===null?"—":`${Math.floor(a/60)}:${String(Math.floor(a%60)).padStart(2,"0")}`;this.set("timer",c)&&st("timer").classList.toggle("low",a!==null&&a<10&&t.phase==="crossing");const l=t.score;this.set("s-spag",String(l.spag))&&this.bump("s-spag"),this.set("s-surv",String(l.survival))&&this.bump("s-surv"),this.set("s-acc",l.answered?`${Math.round(l.correct/l.answered*100)}%`:"–"),this.set("s-streak",l.streak>=2?`🔥${l.streak}`:String(l.streak));let h=0,u=0;for(const p of t.cats)p.role==="runner"?h++:u++;this.set("c-run",String(h)),this.set("c-catch",String(u)),this.set("c-run-l",h===1?"runner":"runners"),this.set("c-catch-l",u===1?"catcher":"catchers"),st("stamina-fill").style.width=`${Math.round(n.stamina*100)}%`;const f=[];n.boostT>0&&f.push('<span style="color:#15a34a">⚡ Speed boost</span>'),n.shieldT>0&&f.push('<span style="color:#1c7ed6">🛡 Shielded</span>'),n.slowT>0&&f.push('<span style="color:#e03131">🐌 Slowed</span>'),n.hidden&&f.push('<span style="color:#2f8a2a">🌿 Hidden</span>'),this.set("status-effects",f.join(""),"innerHTML"),this.feedbackT>0&&(this.feedbackT-=e)<=0?st("feedback").classList.add("hidden"):this.feedbackT>0&&st("feedback").classList.remove("hidden"),this.bannerT>0&&(this.bannerT-=e)<=0&&(st("banner").innerHTML=""),this.hintT>0&&(this.hintT-=e)<=0&&(st("hint").textContent="")}}const ve=i=>document.getElementById(i),Gt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);class Hx{constructor({settings:e,topics:t,onSettings:n,onPlay:s,onAppearance:r,sound:o}){this.settings=e,this.topics=t,this.onSettings=n,this.onAppearance=r,this.sound=o,this.stack=[],this.current="menu",document.querySelectorAll(".btn").forEach(c=>c.addEventListener("click",()=>o.click())),document.querySelectorAll("[data-back]").forEach(c=>c.addEventListener("click",()=>this.back())),ve("btn-play").addEventListener("click",()=>s()),ve("btn-custom").addEventListener("click",()=>{this.renderHats(),this.open("customise")}),ve("btn-teacher").addEventListener("click",()=>{this.fillTeacher(),this.open("teacher")}),ve("btn-progress").addEventListener("click",()=>{this.fillProgress(),this.open("progress")}),ve("btn-howto").addEventListener("click",()=>this.open("howto")),ve("t-review").addEventListener("click",()=>{this.saveTeacher(),this.fillProgress(),this.open("progress")}),ve("p-clear").addEventListener("click",()=>{confirm("Delete all saved results on this computer?")&&(Tx(),this.fillProgress())});const a=this.settings;this.segment("seg-diff",()=>a.eduLevel===a.aiLevel?a.eduLevel:null,c=>{a.eduLevel=c,a.aiLevel=c}),this.segment("seg-mode",()=>a.mode,c=>{a.mode=c}),this.buildCustomise(),this.refreshMenu()}segment(e,t,n){const s=ve(e),r=()=>s.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o.dataset.v===t()));s.querySelectorAll("button").forEach(o=>o.addEventListener("click",()=>{this.sound.click(),n(o.dataset.v),r(),this.changed()})),r(),(this.syncers||(this.syncers=[])).push(r)}changed(){this.onSettings(this.settings),this.refreshMenu()}refreshMenu(){const e=this.settings;(this.syncers||[]).forEach(r=>r()),ve("mode-desc").textContent=El[e.mode].desc;const t=e.eduLevel!==e.aiLevel;ve("menu-diff-note").textContent=t?`Teacher setting: questions ${Sa[e.eduLevel].label}, catchers ${ba[e.aiLevel].label}.`:"";const n=Pa(e.cat.name);if(!n.matches){ve("menu-profile").textContent="";return}const s=La(n.lifetimeSpag);ve("menu-profile").textContent=`🏅 Best score: ${n.best.total} · ⭐ ${n.lifetimeSpag} SPaG earned`+(s?` · 🎩 ${s.label} at ${s.cost}`:" · 👑 every hat unlocked!")}show(e){document.querySelectorAll(".screen").forEach(t=>t.classList.toggle("visible",t.id===e)),this.current=e}hideAll(){document.querySelectorAll(".screen").forEach(e=>e.classList.remove("visible")),this.current=null}open(e){this.stack.push(this.current||"menu"),this.show(e)}back(){this.current==="teacher"&&this.saveTeacher(),this.show(this.stack.pop()||"menu"),this.refreshMenu()}buildCustomise(){const e=this.settings,t=ve("cat-name");t.value=e.cat.name,t.addEventListener("input",()=>{e.cat.name=t.value.trim()||"Whiskers",this.renderHats(),this.changed()});const n=(r,o,a)=>{const c=ve(r);c.innerHTML=o.map(([h,u])=>`<div class="swatch" title="${h}" data-c="${u}" style="background:${u}"></div>`).join("");const l=()=>c.querySelectorAll(".swatch").forEach(h=>h.classList.toggle("on",h.dataset.c===e.cat[a]));c.querySelectorAll(".swatch").forEach(h=>h.addEventListener("click",()=>{e.cat[a]=h.dataset.c,l(),this.sound.click(),this.changed(),this.onAppearance()})),l()};n("sw-fur",Ta,"fur"),n("sw-eyes",Aa,"eyes");const s=ve("seg-pattern");s.innerHTML=Ea.map(([r,o])=>`<button data-v="${o}">${r}</button>`).join(""),this.segment("seg-pattern",()=>e.cat.pattern,r=>{e.cat.pattern=r,this.onAppearance()}),this.renderHats()}renderHats(){const e=this.settings,t=Pa(e.cat.name).lifetimeSpag;Cx(e.cat.hat,t)||(e.cat.hat="none",this.onSettings(e),this.onAppearance()),ve("hat-pts").textContent=`⭐ ${t} SPaG points earned`;const n=La(t);ve("hat-next").textContent=n?`Earn ${n.cost-t} more SPaG points to unlock the ${n.label}.`:"You have unlocked every hat!";const s=ve("seg-hat");s.innerHTML=Ds.map(r=>{const o=r.cost<=t;return`<button data-v="${r.id}" class="${o?"":"locked"} ${e.cat.hat===r.id?"on":""}" ${o?"":"disabled"} title="${Gt(r.label)}">${o?"":"🔒 "}${Gt(r.label)}${o?"":`<small>${r.cost} pts</small>`}</button>`}).join(""),s.querySelectorAll("button:not([disabled])").forEach(r=>r.addEventListener("click",()=>{this.sound.click(),e.cat.hat=r.dataset.v,s.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o===r)),this.changed(),this.onAppearance()}))}fillTeacher(){var r;const e=this.settings;ve("t-edu").value=e.eduLevel,ve("t-ai").value=e.aiLevel,ve("t-mode").value=e.mode,ve("t-cross").value=e.crossings,ve("t-cats").value=e.aiCats,ve("t-speed").value=e.catcherSpeedMult,ve("t-pen").checked=e.penalties;const t=()=>{ve("t-cross-v").textContent=ve("t-cross").value,ve("t-cats-v").textContent=ve("t-cats").value,ve("t-speed-v").textContent=`${Math.round(ve("t-speed").value*100)}%`};["t-cross","t-cats","t-speed"].forEach(o=>ve(o).oninput=t),t();const n={};for(const[o,a]of Object.entries(this.topics))(n[r=a.category]||(n[r]=[])).push([o,a.name]);const s=e.topics?new Set(e.topics):null;ve("t-topics").innerHTML=Object.entries(n).map(([o,a])=>`<h5>${o}</h5>`+a.map(([c,l])=>`<label><input type="checkbox" value="${c}" ${!s||s.has(c)?"checked":""}/> ${Gt(l)}</label>`).join("")).join(""),ve("t-all").onclick=()=>ve("t-topics").querySelectorAll("input").forEach(o=>o.checked=!0),ve("t-none").onclick=()=>ve("t-topics").querySelectorAll("input").forEach(o=>o.checked=!1)}saveTeacher(){const e=this.settings;e.eduLevel=ve("t-edu").value,e.aiLevel=ve("t-ai").value,e.mode=ve("t-mode").value,e.crossings=+ve("t-cross").value,e.aiCats=+ve("t-cats").value,e.catcherSpeedMult=+ve("t-speed").value,e.penalties=ve("t-pen").checked;const t=[...ve("t-topics").querySelectorAll("input")],n=t.filter(s=>s.checked).map(s=>s.value);e.topics=n.length===t.length||n.length===0?null:n,this.changed()}fillProgress(){const e=kr(),t=Ex(e),n=Object.entries(t).map(([c,l])=>({k:c,...l,pct:l.answered?l.correct/l.answered:0})).sort((c,l)=>l.answered-c.answered),s=Object.keys(this.topics).length,r=n.filter(c=>Eo(c)===3).length,o=n.filter(c=>Eo(c)>0).length;ve("p-mastery").textContent=n.length?`★★★ mastered: ${r} of ${s} topics · ★ or more: ${o}. Stars need enough answers: ★ 3 at 50%, ★★ 6 at 70%, ★★★ 10 at 85%.`:"",ve("p-topics").innerHTML=n.length?n.map(c=>{var u;const l=Math.round(c.pct*100),h=l>=80?"#22c55e":l>=50?"#ffb020":"#ef233c";return`<div class="bar">${Gt(((u=this.topics[c.k])==null?void 0:u.name)||c.k)}<span class="stars" title="Mastery">${Rx(Eo(c))}</span> · ${c.correct}/${c.answered} (${l}%)<div class="track"><div class="fill" style="width:${l}%;background:${h}"></div></div></div>`}).join(""):'<p class="hint">No results yet. Play a match to start tracking progress!</p>';const a=e.slice().sort((c,l)=>l.spagPoints+l.survivalPoints-(c.spagPoints+c.survivalPoints)).slice(0,5);ve("p-fame").innerHTML=a.length?"<tr><th>#</th><th>Cat</th><th>Total</th><th>SPaG</th><th>Survival</th><th>Accuracy</th></tr>"+a.map((c,l)=>`<tr><td>${["🥇","🥈","🥉","4","5"][l]}</td><td>${Gt(c.pupil||"")}</td><td><b>${c.spagPoints+c.survivalPoints}</b></td><td>${c.spagPoints}</td><td>${c.survivalPoints}</td><td>${c.accuracy}%</td></tr>`).join(""):'<tr><td class="hint">No matches yet.</td></tr>',ve("p-recent").innerHTML="<tr><th>Date</th><th>Mode</th><th>Level</th><th>Result</th><th>SPaG</th><th>Crossings</th><th>Catches</th></tr>"+e.slice().reverse().slice(0,30).map(c=>{var u;const l=new Date(c.date),h=c.winner==="quit"?"Ended early":c.survived?'<span class="g">Survived</span>':c.winner==="catchers"?"Catchers won":"Caught";return`<tr><td>${l.toLocaleDateString("en-GB")} ${l.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}</td><td>${Gt(((u=El[c.mode])==null?void 0:u.label)||c.mode)}</td><td>${Gt(c.eduLevel)}/${Gt(c.aiLevel)}</td><td>${h}</td><td>${c.correct}/${c.answered} (${c.accuracy}%)</td><td>${c.crossings}</td><td>${c.catches}</td></tr>`}).join("")}fillResults(e,t,n=null){const s=e;this.fillRewards(n);const r=ve("r-title");s.winner==="quit"?r.textContent="Match ended":s.winner==="runners"?r.textContent=s.playerSurvived?"🎉 You survived the valley!":"🏃 The runners escaped!":r.textContent=s.playerRole==="catcher"?"😼 Catchers win! Every cat was caught!":"😿 Caught!",r.style.color=t?"#16a34a":s.winner==="quit"?"":"#e03131";let o;s.winner==="runners"&&s.playerSurvived?o=`You made all ${s.totalCrossings} crossings with ${s.survivors-1} other survivor${s.survivors-1===1?"":"s"}. Victory!`:s.winner==="runners"?o=`${s.survivors} runner${s.survivors===1?"":"s"} survived. You were caught on crossing ${s.caughtAt}, then tagged ${s.catches} cat${s.catches===1?"":"s"} as a catcher.`:s.winner==="catchers"?o=s.caughtAt?`You were caught on crossing ${s.caughtAt}, then helped the catchers win by tagging ${s.catches}.`:"The catchers caught everyone.":o=`You reached crossing ${s.crossingsReached}.`,ve("r-sub").textContent=o,ve("r-acc").textContent=s.answered?`${s.accuracy}%`:"–",ve("r-correct").textContent=`${s.correct}/${s.answered}`,ve("r-spag").textContent=s.spagPoints;const a=l=>{var h;return((h=this.topics[l])==null?void 0:h.name)||l};ve("r-strong").innerHTML=s.strongest.length?s.strongest.map(l=>`<li>${Gt(a(l.topic))} (${l.correct}/${l.answered})</li>`).join(""):'<li class="hint">Answer some gates to find out!</li>',ve("r-weak").innerHTML=s.weakest.length?s.weakest.map(l=>`<li>${Gt(a(l.topic))} (${l.correct}/${l.answered})</li>`).join(""):'<li class="hint">Nothing yet. Brilliant!</li>',ve("r-cross").textContent=s.crossings,ve("r-catches").textContent=s.catches,ve("r-surv").textContent=s.survivalPoints,ve("r-survtext").textContent=s.caughtAt?`Survived ${s.caughtAt-1} full crossing${s.caughtAt-1===1?"":"s"} before being caught.`:s.winner==="runners"?"Never caught. A true valley legend!":"",ve("r-streak").textContent=s.bestStreak>=2?`Best SPaG streak: 🔥 ${s.bestStreak} in a row`:"",ve("r-board").innerHTML="<tr><th>#</th><th>Cat</th><th>Crossings</th><th>Catches</th><th>Correct</th></tr>"+s.leaderboard.slice(0,10).map((l,h)=>`<tr class="${l.isPlayer?"me":""}"><td>${h+1}</td><td class="${l.role==="catcher"?"r":"g"}">${Gt(l.name)}</td><td>${l.crossings}</td><td>${l.catches}</td><td>${l.correct}</td></tr>`).join("");const c=s.leaderboard.findIndex(l=>l.isPlayer);c>=10&&(ve("r-board").innerHTML+=`<tr class="me"><td>${c+1}</td><td>${Gt(s.leaderboard[c].name)}</td><td>${s.leaderboard[c].crossings}</td><td>${s.leaderboard[c].catches}</td><td>${s.leaderboard[c].correct}</td></tr>`)}fillRewards(e){var o;const t=ve("r-rewards");if(!e){t.innerHTML="";return}const n=[];for(const a of e.newBests){const c=a.key==="accuracy"?"%":"";n.push(`<div class="reward">🎉 New best ${Gt(a.label.toLowerCase())}: ${a.value}${c} <small>(was ${a.prev}${c})</small></div>`)}for(const a of e.unlocked)n.push(`<div class="reward unlock">🔓 Unlocked: ${Gt(a.label)}! <small>Wear it in 🎨 My Cat</small></div>`);const s=e.profile.lifetimeSpag,r=e.next;if(r){const a=((o=[...Ds].reverse().find(l=>l.cost<=s))==null?void 0:o.cost)||0,c=Math.round((s-a)/(r.cost-a)*100);n.push(`<div class="reward next">🎩 ${Gt(r.label)}: ${s}/${r.cost} SPaG<div class="track"><i style="width:${c}%"></i></div></div>`)}t.innerHTML=n.join("")}bindPause({onResume:e,onRestart:t,onEnd:n,onMenu:s,onSensitivity:r,onVolume:o}){const a=this.settings;ve("btn-resume").addEventListener("click",e),ve("btn-restart").addEventListener("click",t),ve("btn-end").addEventListener("click",n),ve("btn-menu").addEventListener("click",s);const c=ve("sens"),l=ve("vol"),h=ve("invert");c.value=a.sensitivity,l.value=a.volume,h.checked=a.invertY;const u=()=>{ve("sens-v").textContent=Number(c.value).toFixed(1),ve("vol-v").textContent=`${Math.round(l.value*100)}%`};c.addEventListener("input",()=>{a.sensitivity=+c.value,u(),r(),this.onSettings(a)}),l.addEventListener("input",()=>{a.volume=+l.value,u(),o(),this.onSettings(a)}),h.addEventListener("change",()=>{a.invertY=h.checked,this.onSettings(a)}),u()}}const Br=i=>document.getElementById(i),Hh=new URLSearchParams(location.search),Wx=Hh.has("autopilot"),qx=Math.max(1,Math.min(8,+Hh.get("speed")||1)),hn=wx(ex),Xx=Object.fromEntries(Object.entries(Qa.topics).map(([i,e])=>[i,e.name])),Wh=Br("game"),{renderer:Yx,scene:Os,camera:xi}=Px(Wh),ic=ix(),$x=new ox(ic),Jn=Ix(Os,ic),Wt=new Nx(xi),je=new kx(Wh),tt=new Bx;tt.setVolume(hn.volume);const It=new zx(Os),$e=new Vx(Xx);let Tt="menu",ke=null,ss=new Map,Lr=0,qh=null,Xh=null,Ro=3,Po=0,rn=null;function Yh(){rn&&Gh(rn),rn=Bh({...hn.cat,size:1},{isPlayer:!0}),rn.marker.visible=!1,rn.ring&&(rn.ring.visible=!1),Os.add(rn.root)}const Lo={id:0,pos:{x:ge.safeWestX-6,y:0,z:0},vel:{x:0,y:0,z:0},yaw:Math.PI/2,onGround:!0,speed:0,sprinting:!1,slideT:0,landT:0,lungeT:0,stunT:0,slowT:0,boostT:0,role:"runner"};Yh();const xn=new Hx({settings:hn,topics:Qa.topics,sound:tt,onSettings:i=>Sx(i),onAppearance:()=>Yh(),onPlay:()=>Gr()});xn.bindPause({onResume:()=>Ua(),onRestart:()=>Gr(),onEnd:()=>{ke&&ke.quit(),Ua(!1)},onMenu:()=>Kh(),onSensitivity:()=>{},onVolume:()=>tt.setVolume(hn.volume)});Br("btn-again").addEventListener("click",()=>Gr());Br("btn-results-menu").addEventListener("click",()=>Kh());document.addEventListener("pointerdown",()=>tt.unlock(),{once:!1});je.onUnlock=()=>{Tt==="playing"&&jh()};function $h(){for(const i of ss.values())Gh(i);ss.clear()}function Gr(){tt.unlock(),$h(),It.clear(),rn&&(rn.root.visible=!1),ke=new Mx({settings:structuredClone(hn),bank:Qa,world:ic,nav:$x,seed:Math.random()*1e9|0,playerBot:Wx});for(const i of ke.cats){const e=Bh(i.appearance,{isPlayer:i.isPlayer});Os.add(e.root),ss.set(i.id,e)}for(const i of Jn.gates)i.text="",nc(i.canvas,i.letter,i.colour,"Get ready…"),i.tex.needsUpdate=!0;$e.reset(),$e.show(!0),xn.hideAll(),Jh(),Wt.yaw=-Math.PI/2,Wt.pitch=.3,Wt.snap(ke.player.pos),Tt="playing",je.enabled=!0,je.lock(),tt.startMusic(),$e.banner("Waiting for cats…<small>Stay in the safe zone</small>",3.5),$e.hint("WASD move · Mouse look · Shift sprint · Space jump · C slide",6)}let Zh=0;function jh(){Tt==="playing"&&(Tt="paused",Zh=performance.now(),je.enabled=!1,xn.show("pause"))}function Ua(i=!0){Tt==="paused"&&(xn.hideAll(),Tt=ke&&ke.phase==="ended"?"ending":"playing",je.enabled=!0,je.endFrame(),Jh(),i&&je.lock())}function Jh(){document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur()}addEventListener("keydown",i=>{i.code==="Escape"&&Tt==="paused"&&performance.now()-Zh>350&&xn.current==="pause"&&Ua()});function Kh(){Tt="menu",je.enabled=!1,je.unlock(),$h(),It.clear(),ke=null,$e.show(!1),tt.stopMusic(),rn&&(rn.root.visible=!0),xn.stack=[],xn.show("menu"),xn.refreshMenu()}function Zx(){Tt="results",je.enabled=!1,je.unlock(),$e.show(!1),tt.stopMusic();const i=qh,e=i.winner==="runners"&&i.playerRole==="runner"||i.winner==="catchers"&&i.playerRole==="catcher";xn.fillResults(i,e,Xh),xn.stack=[],xn.show("results")}function zl(i,e="question"){Jn.gates.forEach((t,n)=>{let s="normal";e==="reveal"&&(s=n===i.correctIndex?"correct":"wrong"),nc(t.canvas,t.letter,t.colour,i.options[n],s),t.tex.needsUpdate=!0})}function Na(i,e=22){const t=ke.player.pos;return Math.hypot(i.pos.x-t.x,i.pos.z-t.z)<e}function Fa(i){const e=Wt.right(),t=i.pos.x-ke.player.pos.x,n=i.pos.z-ke.player.pos.z,s=Math.hypot(t,n)||1;return Math.max(-.9,Math.min(.9,(t*e.x+n*e.z)/s))}function jx(i){var t;const e=ke.player;switch(i.type){case"initialCatcher":{Da(ss.get(i.cat.id),"catcher"),It.caught(i.cat.pos),$e.banner(`😼 ${i.cat.name} is the CATCHER!<small>Runners: get across without being tagged</small>`,2.8),$e.feed(`<span class="r">${i.cat.name}</span> was chosen as the first catcher`),tt.hiss();break}case"regroup":for(const n of i.cats)It.burst(n.pos,[16724804,16777215],10,{speed:3,up:3,life:.6});e.role==="catcher"&&Wt.snap(e.pos);break;case"question":{zl(i.presented);const n=e.role==="catcher";$e.setQuestion(i.presented,{small:n}),n?$e.feedback("info","Runners' question","The runners must choose a gate. Guard the gates and tag them!",3.5):$e.feedback("info","Read the question!","Run through the gate with the correct answer: A, B or C.",3.5),Wt.faceDirection(ke.dir),tt.tone({type:"triangle",f0:660,dur:.15,vol:.12});break}case"tick":$e.banner(String(i.n),.9),tt.tick(i.n);break;case"go":$e.banner(e.role==="catcher"?"HUNT! 😼":"GO! 🐾",1),tt.go(),e.role==="runner"&&$e.hint(`Run to the ${ke.dir>0?"far":"other"} safe zone, through the right gate!`,4);for(const n of ke.cats)!n.isPlayer&&Math.random()<.25&&setTimeout(()=>tt.meow(.9+Math.random()*.5,.06,Fa(n)),Math.random()*600);break;case"answer":{const n=Jn.gates[i.gate];if(n.flash=1,i.cat.isPlayer){const s=i.presented.q;i.correct?(tt.correct(),$e.feedback("good","✓ Correct! +10 · Speed boost + shield!",s.explanation,5),It.text(i.cat.pos,"+10 ⚡","#7dfcae"),It.burst(i.cat.pos,[4054148,16769126,16777215],22,{speed:4,up:5})):(tt.wrong(),$e.feedback("bad",`✗ Not quite. The answer is "${s.answer}"`,s.explanation,6),It.text(i.cat.pos,ke.settings.penalties?"Slowed!":"Oops!","#ff8a9a"),It.burst(i.cat.pos,[8952234,5596791],12,{speed:2,up:2})),$e.setQuestion(i.presented,{reveal:!0})}else Na(i.cat,18)&&It.burst(i.cat.pos,i.correct?[4054148,16769126]:[8952234],6,{speed:2,up:3,life:.5,size:.7});break}case"shield":i.reason==="exit"&&It.text(i.cat.pos,"Shield!","#9be3ff",{size:.55,life:1});break;case"streak":$e.banner(`🔥 ${i.streak} in a row!<small>+${i.bonus} bonus SPaG points</small>`,1.8),tt.streak();break;case"safe":i.cat.isPlayer&&(tt.safe(),$e.banner("SAFE! 🎉<small>+5 survival points</small>",1.4),It.confetti(i.cat.pos),tt.meow(1.25,.18));break;case"caught":{const n=ss.get(i.cat.id);Da(n,"catcher"),It.caught(i.cat.pos),(Na(i.cat,30)||(t=i.by)!=null&&t.isPlayer||i.cat.isPlayer)&&(tt.tag(),tt.meow(.75+Math.random()*.2,.18,i.cat.isPlayer?0:Fa(i.cat))),i.reason==="timeout"?$e.feed(`⏰ <span class="r">${i.cat.name}</span> ran out of time`):$e.feed(`<span class="r">${i.by?i.by.name:"?"}</span> caught <span class="g">${i.cat.name}</span>`),i.by&&i.by.isPlayer&&($e.banner("TAGGED! 😼<small>+5 survival points</small>",1.2),It.text(i.cat.pos,"+5","#ffe066"),Wt.shake=.4);break}case"playerCaught":Wt.shake=1,tt.hiss(),$e.banner(`${i.reason==="timeout"?"⏰ Time's up!":"😱 You've been caught!"}<small>Now you're a CATCHER: left-click to tag the runners!</small>`,3.2),$e.hint("Left-click to tag runners near you · Shift to sprint",6),$e.setQuestion(ke.question,{small:!0,reveal:!1});break;case"tagMiss":tt.whoosh();break;case"crossingComplete":zl(i.presented,"reveal"),$e.setQuestion(i.presented,{reveal:!0,small:e.role==="catcher"}),ke.crossing<ke.totalCrossings&&$e.banner(`Crossing ${i.crossing} complete!<small>${i.survivors} runner${i.survivors===1?"":"s"} still in the game</small>`,2.5);break;case"bonus":$e.showBonus(i.bonus),tt.tone({type:"triangle",f0:1046,dur:.2,vol:.12});break;case"bonusAnswer":{$e.showBonus(i.bonus);const n=i.bonus.presented.q;i.bonus.correct?(tt.correct(),$e.feedback("good","⭐ Bonus correct! +10",n.explanation,4)):(tt.wrong(),$e.feedback("bad",`Not quite: "${n.answer}"`,n.explanation,5));break}case"phase":i.phase==="crossing"&&$e.showBonus(null),i.phase==="intermission"&&$e.hint("Get ready to cross back the other way!",3);break;case"matchEnd":{qh=i.summary,bx(i.summary,hn.cat.name),Xh=Ax(i.summary,hn.cat.name),Tt="ending",Lr=3.2;const n=i.winner==="runners"&&e.role==="runner"||i.winner==="catchers"&&e.role==="catcher";if(i.winner==="quit"){Lr=.3;break}$e.banner(i.winner==="runners"?"🏆 RUNNERS WIN!":"😼 CATCHERS WIN!",3),n?(tt.victory(),It.confetti(e.pos)):tt.defeat();for(const s of ke.cats)i.winner==="runners"==(s.role==="runner")&&It.confetti(s.pos);break}}}function Jx(i){const e=ke.player;Wt.look(je.mouseDX,je.mouseDY,hn.sensitivity,hn.invertY),je.wheel&&Wt.zoom(je.wheel);let t=0,n=0;(je.down("KeyW")||je.down("ArrowUp"))&&(t+=1),(je.down("KeyS")||je.down("ArrowDown"))&&(t-=1),(je.down("KeyD")||je.down("ArrowRight"))&&(n+=1),(je.down("KeyA")||je.down("ArrowLeft"))&&(n-=1);const s=Wt.forward(),r=Wt.right(),o=s.x*t+r.x*n,a=s.z*t+r.z*n;if(e.setInput(o,a,je.down("ShiftLeft")||je.down("ShiftRight"),je.hit("Space"),je.hit("KeyC")),je.clicked&&e.role==="catcher"&&ke.playerTag(),ke.bonus&&!ke.bonus.answered)for(const[c,l]of[["Digit1",0],["Digit2",1],["Digit3",2],["Numpad1",0],["Numpad2",1],["Numpad3",2]])je.hit(c)&&ke.answerBonus(l);$e.scoreboard(je.down("Tab"),ke.cats),je.hit("Escape")&&(je.unlock(),jh()),Br("click-resume").classList.toggle("hidden",je.locked||Tt!=="playing")}function Kx(i,e){for(const n of ke.cats){const s=ss.get(n.id);s&&(s.role!==n.role&&Da(s,n.role),Vh(s,n,i,e))}const t=ke.player;for(const n of t.events)n==="jump"?tt.jump():n==="land"?tt.land():n==="slide"&&tt.slide();if(t.onGround&&t.speed>1){const n=Math.floor(Po/Math.PI);Po+=i*t.speed*(t.sprinting?1.55:1.9),Math.floor(Po/Math.PI)!==n&&tt.step(t.sprinting)}if(t.boostT>0&&Math.random()<i*30&&It.burst(t.pos,[16769126,8256686],1,{speed:.5,up:1,life:.5,size:.6,gravity:0}),Ro-=i,Ro<=0){Ro=3+Math.random()*5;const n=ke.cats.filter(s=>!s.isPlayer&&Na(s,15));if(n.length){const s=n[Math.floor(Math.random()*n.length)];tt.meow(.85+Math.random()*.6,.07,Fa(s))}}}function kl(i,e){for(const s of Jn.gates){s.flash=Math.max(0,s.flash-i*2.5),s.curtainMat.opacity=.1+s.flash*.5+(ke&&ke.phase==="crossing"?Math.sin(e*4)*.04:0),s.floorMat.opacity=.4+s.flash*.5;const r=Math.abs(xi.position.x-s.group.position.x)<9&&Math.abs(xi.position.z-s.group.position.z)<7&&xi.position.y>3.6,o=s.signMat.opacity+((r?.12:1)-s.signMat.opacity)*Math.min(1,(i||.016)*10);s.signMat.opacity=o,s.backMat.opacity=o,s.backMat.depthWrite=o>.95}const t=ke&&(ke.phase==="crossing"||ke.phase==="countdown")?ke.dir:0;for(const[s,r]of[[-1,Jn.zones.west],[1,Jn.zones.east]]){const o=t===s;r.wallMat.opacity=o?.18+Math.sin(e*5)*.08:0,r.lineMat.color.setHex(o?16773754:16777215)}const n=ke&&ke.player;for(const s of Jn.bushes){const r=n&&n.hidden&&Math.hypot(n.pos.x-s.data.x,n.pos.z-s.data.z)<s.data.r*1.1;s.mat.opacity+=((r?.35:1)-s.mat.opacity)*Math.min(1,i*8),s.mat.depthWrite=s.mat.opacity>.9}Jn.clouds.children.forEach((s,r)=>{s.position.x+=i*(.6+r%3*.2),s.position.x>220&&(s.position.x=-220)})}let Bl=0;function Qx(i,e){Bl+=i*.12;const t=Lo.pos,n=Math.PI/2+Math.sin(Bl)*.6,s=4.2;xi.position.set(t.x+Math.sin(n)*s,1.9,t.z+Math.cos(n)*s);const r=Math.cos(n),o=-Math.sin(n);xi.lookAt(t.x-r*1.7,.9,t.z-o*1.7),Lo.yaw=Math.PI/2+Math.sin(e*.4)*.5,Vh(rn,Lo,i,e)}const Gl=new Xg;function Qh(){requestAnimationFrame(Qh);const i=Math.min(.05,Gl.getDelta()),e=Gl.elapsedTime;if(Tt==="menu"||!ke&&Tt!=="results")Qx(i,e),kl(i,e);else if(ke){if(Tt==="playing"||Tt==="ending"){Tt==="playing"?Jx():(ke.player.setInput(0,0),Wt.look(je.mouseDX,je.mouseDY,hn.sensitivity,hn.invertY));for(let t=0;t<qx;t++){ke.update(i);for(const n of ke.events)jx(n);ke.events.length=0}Tt==="ending"&&(Lr-=i,Lr<=0&&Zx())}if(Tt!=="results"){const t=Tt==="paused"?0:i;Kx(t,e),Wt.update(ke.player.pos,t),It.update(t),kl(t,e),$e.update(t,ke,ke.player)}}je.endFrame(),Yx.render(Os,xi)}Qh();window.catValley={get match(){return ke},get rig(){return Wt},get state(){return Tt},hud:$e,startMatch:Gr,settings:hn};
