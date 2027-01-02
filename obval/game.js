(()=>{var Mg=Object.defineProperty;var xl=(n,t)=>{for(var e in t)Mg(n,e,{get:t[e],enumerable:!0})};var Cp=0,Ru=1,Rp=2;var ur=1,Ip=2,mo=3,Gs=0,vn=1,fi=2,fr=0,Hs=1,Ma=2,Iu=3,Pu=4,Pp=5;var dr=100,Lp=101,Dp=102,Np=103,Up=104,Fp=200,Op=201,Bp=202,kp=203,Lu=204,Du=205,zp=206,Vp=207,Gp=208,Hp=209,Wp=210,Xp=211,qp=212,$p=213,Yp=214,ql=0,$l=1,Yl=2,io=3,Zl=4,Jl=5,jl=6,Ql=7,bc=0,Zp=1,Jp=2,qi=0,Nu=1,Uu=2,Fu=3,ba=4,Ou=5,Bu=6,ku=7;var zu=300,ps=301,Ws=302,Sa=303,wa=304,Is=1e3,zi=1001,Kl=1002,Re=1003,Sc=1004;var Vu=1005;var tn=1006,jp=1007;var Ei=1008;var Vn=1009,Gu=1010,Hu=1011,go=1012,wc=1013,Ci=1014,Qn=1015,Ri=1016,Tc=1017,Ac=1018,pr=1020,Wu=35902,Xu=35899,qu=1021,$u=1022,Ln=1023,Gi=1026,$i=1027,Ec=1028,Cc=1029,Xs=1030,Rc=1031;var Ic=1033,Ta=33776,Aa=33777,Ea=33778,Ca=33779,Pc=35840,Lc=35841,Dc=35842,Nc=35843,Uc=36196,Fc=37492,Oc=37496,Bc=37488,kc=37489,Ra=37490,zc=37491,Vc=37808,Gc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,$c=37814,Yc=37815,Zc=37816,Jc=37817,jc=37818,Qc=37819,Kc=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,Ia=36285,oh=36286;var jo=2300,tc=2301,Wl=2302,yu=2303,Mu=2400,bu=2401,Su=2402;var Qp=3200;var ah=0,Kp=1,ms="",Zn="srgb",Qo="srgb-linear",Ko="linear",fe="srgb";var Xl=7680;var t0=519,e0=512,n0=513,i0=514,Yu=515,s0=516,r0=517,Zu=518,Ju=519,o0=35044,xo=35048;var ju="300 es",hi=2e3,so=2001;function bg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sg.Float16Array=Float16Array);function wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function a0(){let n=ta("canvas");return n.style.display="block",n}var Qd={},ro=null;function Qu(...n){let t="THREE."+n.shift();ro?ro("log",t,...n):console.log(t,...n)}function l0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=l0(n);let t="THREE."+n.shift();if(ro)ro("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=l0(n);let t="THREE."+n.shift();if(ro)ro("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Vi(...n){let t=n.join(" ");t in Qd||(Qd[t]=!0,Wt(...n))}function c0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var h0={[ql]:ql,[Yl]:jl,[Zl]:Zl,[io]:Jl,[$l]:$l,[jl]:Yl,[Ql]:Ql,[Jl]:io},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jh=Math.PI/180,ec=180/Math.PI;function Pa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Tg(n,t){return(n%t+t)%t}function jh(n,t,e){return(1-e)*n+e*t}function lh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ag(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Eg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var rf=class rf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rf.prototype.isVector2=!0;var Ut=rf,cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*x;p<0&&(u=-u,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);m=Math.sin(m*_)/M,a=Math.sin(a*_)/M,l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+x*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},of=class of{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qh.copy(this).projectOnVector(t),this.sub(Qh)}reflect(t){return this.sub(Qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};of.prototype.isVector3=!0;var P=of,Qh=new P,Kd=new cn,af=class af{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],_=s[1],M=s[4],y=s[7],A=s[2],b=s[5],v=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*p+a*M+l*b,r[6]=o*m+a*y+l*v,r[1]=c*x+h*_+f*A,r[4]=c*p+h*M+f*b,r[7]=c*m+h*y+f*v,r[2]=u*x+d*_+g*A,r[5]=u*p+d*M+g*b,r[8]=u*m+d*y+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};af.prototype.isMatrix3=!0;var Xt=af,Kh=new Xt,tp=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ep=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let n={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qo]:{primaries:t,whitePoint:i,transfer:Ko,toXYZ:tp,fromXYZ:ep,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:tp,fromXYZ:ep,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),n}var oe=Cg();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function no(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=ta("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hs(e[i]/255)*255):e[i]=hs(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rg=0,oo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tu(s[o].image)):r.push(tu(s[o]))}else r=tu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Ig=0,eu=new P,zn=class n extends Hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=tn,o=Ei,a=Ln,l=Vn,c=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Pa(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=zu;zn.DEFAULT_ANISOTROPY=1;var lf=class lf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,A=(m+1)/2,b=(h+u)/4,v=(f+x)/4,w=(g+p)/4;return M>y&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=v/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lf.prototype.isVector4=!0;var ge=lf,ic=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends ic{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Mc=class Mc{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Hr.setFromMatrixColumn(t,0).length(),r=1/Hr.setFromMatrixColumn(t,1).length(),o=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pg,t,Lg)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),As.crossVectors(i,$n),As.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),As.crossVectors(i,$n)),As.normalize(),_l.crossVectors($n,As),s[0]=As.x,s[4]=_l.x,s[8]=$n.x,s[1]=As.y,s[5]=_l.y,s[9]=$n.y,s[2]=As.z,s[6]=_l.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],M=i[7],y=i[11],A=i[15],b=s[0],v=s[4],w=s[8],I=s[12],R=s[1],D=s[5],O=s[9],N=s[13],B=s[2],V=s[6],Z=s[10],q=s[14],et=s[3],Y=s[7],nt=s[11],xt=s[15];return r[0]=o*b+a*R+l*B+c*et,r[4]=o*v+a*D+l*V+c*Y,r[8]=o*w+a*O+l*Z+c*nt,r[12]=o*I+a*N+l*q+c*xt,r[1]=h*b+f*R+u*B+d*et,r[5]=h*v+f*D+u*V+d*Y,r[9]=h*w+f*O+u*Z+d*nt,r[13]=h*I+f*N+u*q+d*xt,r[2]=g*b+x*R+p*B+m*et,r[6]=g*v+x*D+p*V+m*Y,r[10]=g*w+x*O+p*Z+m*nt,r[14]=g*I+x*N+p*q+m*xt,r[3]=_*b+M*R+y*B+A*et,r[7]=_*v+M*D+y*V+A*Y,r[11]=_*w+M*O+y*Z+A*nt,r[15]=_*I+M*N+y*q+A*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],_=l*d-c*u,M=a*d-c*f,y=a*u-l*f,A=o*d-c*h,b=o*u-l*h,v=o*f-a*h;return e*(x*_-p*M+m*y)-i*(g*_-p*A+m*b)+s*(g*M-x*A+m*v)-r*(g*y-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=e*a-i*o,M=e*l-s*o,y=e*c-r*o,A=i*l-s*a,b=i*c-r*a,v=s*c-r*l,w=h*x-f*g,I=h*p-u*g,R=h*m-d*g,D=f*p-u*x,O=f*m-d*x,N=u*m-d*p,B=_*N-M*O+y*D+A*R-b*I+v*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return t[0]=(a*N-l*O+c*D)*V,t[1]=(s*O-i*N-r*D)*V,t[2]=(x*v-p*b+m*A)*V,t[3]=(u*b-f*v-d*A)*V,t[4]=(l*R-o*N-c*I)*V,t[5]=(e*N-s*R+r*I)*V,t[6]=(p*y-g*v-m*M)*V,t[7]=(h*v-u*y+d*M)*V,t[8]=(o*O-a*R+c*w)*V,t[9]=(i*R-e*O-r*w)*V,t[10]=(g*b-x*y+m*_)*V,t[11]=(f*y-h*b-d*_)*V,t[12]=(a*I-o*D-l*w)*V,t[13]=(e*D-i*I+s*w)*V,t[14]=(x*M-g*A-p*_)*V,t[15]=(h*A-f*M+u*_)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,p=o*f,m=a*f,_=l*c,M=l*h,y=l*f,A=i.x,b=i.y,v=i.z;return s[0]=(1-(x+m))*A,s[1]=(d+y)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(u+m))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(g+M)*v,s[9]=(p-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Hr.set(s[0],s[1],s[2]).length(),a=Hr.set(s[4],s[5],s[6]).length(),l=Hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,f=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,e.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===so)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===hi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===so)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Mc.prototype.isMatrix4=!0;var te=Mc,Hr=new P,Mi=new te,Pg=new P(0,0,0),Lg=new P(1,1,1),As=new P,_l=new P,$n=new P,np=new te,ip=new cn,hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return np.makeRotationFromQuaternion(t),this.setFromRotationMatrix(np,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ip.setFromEuler(this),this.setFromQuaternion(ip,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dg=0,sp=new P,Wr=new cn,rs=new te,vl=new P,Xo=new P,Ng=new P,Ug=new cn,rp=new P(1,0,0),op=new P(0,1,0),ap=new P(0,0,1),lp={type:"added"},Fg={type:"removed"},Xr={type:"childadded",child:null},nu={type:"childremoved",child:null},iu=!0,su=!0,un=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new hn,i=new cn,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Xt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=iu,this.matrixWorldAutoUpdate=su,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(rp,t)}rotateY(t){return this.rotateOnAxis(op,t)}rotateZ(t){return this.rotateOnAxis(ap,t)}translateOnAxis(t,e){return sp.copy(t).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rp,t)}translateY(t){return this.translateOnAxis(op,t)}translateZ(t){return this.translateOnAxis(ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Xo,vl,this.up):rs.lookAt(vl,Xo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(rs),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lp),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fg),nu.child=t,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lp),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,t,Ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,Ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su=t}};un.DEFAULT_UP=new P(0,1,0);var ln=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},or={h:0,s:0,l:0};function ru(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Tg(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ru(o,r,t+1/3),this.g=ru(o,r,t),this.b=ru(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Zn){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let i=u0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return oe.workingToColorSpace(An.copy(this),t),Math.round(ne(An.r*255,0,255))*65536+Math.round(ne(An.g*255,0,255))*256+Math.round(ne(An.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(An.copy(this),e);let i=An.r,s=An.g,r=An.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Zn){oe.workingToColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(or),bi.s===0&&(bi.h=or.h),or.s===0&&(or.h=bi.h);let i=jh(bi.h,or.h,e),s=jh(bi.s,or.s,e),r=jh(bi.l,or.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Rt;Rt.NAMES=u0;var na=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ia=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new P,os=new P,ou=new P,as=new P,qr=new P,$r=new P,cp=new P,au=new P,lu=new P,cu=new P,hu=new ge,uu=new ge,fu=new ge,sa=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Si.subVectors(s,e),os.subVectors(i,e),ou.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(os),l=Si.dot(ou),c=os.dot(os),h=os.dot(ou),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return hu.setScalar(0),uu.setScalar(0),fu.setScalar(0),hu.fromBufferAttribute(t,e),uu.fromBufferAttribute(t,i),fu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hu,r.x),o.addScaledVector(uu,r.y),o.addScaledVector(fu,r.z),o}static isFrontFacing(t,e,i,s){return Si.subVectors(i,e),os.subVectors(t,e),Si.cross(os).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Si.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,i),$r.subVectors(r,i),au.subVectors(t,i);let l=qr.dot(au),c=$r.dot(au);if(l<=0&&c<=0)return e.copy(i);lu.subVectors(t,s);let h=qr.dot(lu),f=$r.dot(lu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(qr,o);cu.subVectors(t,r);let d=qr.dot(cu),g=$r.dot(cu);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector($r,a);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return cp.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(cp,a);let m=1/(p+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(qr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yl.copy(i.boundingBox)),yl.applyMatrix4(t.matrixWorld),this.union(yl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qo),Ml.subVectors(this.max,qo),Yr.subVectors(t.a,qo),Zr.subVectors(t.b,qo),Jr.subVectors(t.c,qo),!du(Bg,Yr,Zr,Jr,Ml)))return!1;Es.subVectors(Zr,Yr),Cs.subVectors(Jr,Zr),ar.subVectors(Yr,Jr);let e=[0,-Es.z,Es.y,0,-Cs.z,Cs.y,0,-ar.z,ar.y,Es.z,0,-Es.x,Cs.z,0,-Cs.x,ar.z,0,-ar.x,-Es.y,Es.x,0,-Cs.y,Cs.x,0,-ar.y,ar.x,0];return du(e,Yr,Zr,Jr,Ml)?(bl.crossVectors(Es,Cs),e=[bl.x,bl.y,bl.z],du(e,Yr,Zr,Jr,Ml)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new P,new P,new P,new P,new P,new P,new P,new P],wi=new P,yl=new Wi,Yr=new P,Zr=new P,Jr=new P,Es=new P,Cs=new P,ar=new P,qo=new P,Ml=new P,bl=new P,lr=new P,Bg=[1,0,0,0,1,0,0,0,1];function du(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){lr.fromArray(n,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=t.dot(lr),c=e.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new P,Sl=new Ut,kg=0,Pn=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=o0,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?Ku(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sl.fromBufferAttribute(this,e),Sl.applyMatrix3(t),this.setXY(e,Sl.x,Sl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ag(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eg(t,this.array)}};var ra=class extends Pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oa=class extends Pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends Pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},zg=new Wi,$o=new P,pu=new P,Ps=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(pu)),this.expandByPoint($o.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vg=0,ci=new te,mu=new un,jr=new P,Yn=new Wi,Yo=new Wi,Bi=new P,wl=new P,Tl=new P,ze=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bg(t)?oa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return mu.lookAt(t),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(wl.addVectors(this.boundingBox.min,Yn.min),Tl.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(wl),this.boundingBox.expandByPoint(Tl)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(wl.addVectors(Yn.min,Yo.min),Tl.addVectors(Yn.max,Yo.max),Yn.expandByPoint(wl),Yn.expandByPoint(Tl)):(Yn.expandByPoint(Yo.min),Yn.expandByPoint(Yo.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bi.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),Bi.add(jr)),s=Math.max(s,i.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new P,l[I]=new P;let h=new P,f=new P,u=new P,d=new Ut,g=new Ut,x=new Ut,p=new P,m=new P;function _(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),x.sub(d);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(O),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(O),a[I].add(p),a[R].add(p),a[D].add(p),l[I].add(m),l[R].add(m),l[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,R=M.length;I<R;++I){let D=M[I],O=D.start,N=D.count;for(let B=O,V=Math.min(t.count,O+N);B<V;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new P,A=new P,b=new P,v=new P;function w(I){b.fromBufferAttribute(s,I),v.copy(b);let R=a[I];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,R);let O=A.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,R=i.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Pn(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gu=new P,Gg=new P,Hg=new Xt,Ti=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gu.subVectors(i,e).cross(Gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Hg.getNormalMatrix(t),s=this.coplanarPoint(gu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wg=0,Ls=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Pa(),this.name="",this.type="Material",this.blending=Hs,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lu,this.blendDst=Du,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cs=new P,xu=new P,Al=new P,El=new P,aa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xu.copy(t).add(e).multiplyScalar(.5),Al.copy(e).sub(t).normalize(),El.copy(this.origin).sub(xu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Al),a=El.dot(this.direction),l=-El.dot(Al),c=El.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xu).addScaledVector(Al,u),d}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=i.x-o.x,_=i.y-o.y,M=i.z-o.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(h),v,w,I,R,D,O,N,B,V,Z,q,et;if(y>=A&&y>=b?(I=l,O=f,V=g,et=m,l>=0?(v=c,w=h,R=u,D=d,N=x,B=p,Z=_,q=M):(v=h,w=c,R=d,D=u,N=p,B=x,Z=M,q=_)):A>=b?(I=c,O=u,V=x,et=_,c>=0?(v=h,w=l,R=d,D=f,N=p,B=g,Z=M,q=m):(v=l,w=h,R=f,D=d,N=g,B=p,Z=m,q=M)):(I=h,O=d,V=p,et=M,h>=0?(v=l,w=c,R=f,D=u,N=g,B=x,Z=m,q=_):(v=c,w=l,R=u,D=f,N=x,B=g,Z=_,q=m)),I===0)return null;let Y=v/I,nt=w/I,xt=1/I,wt=R-Y*O,at=D-nt*O,X=N-Y*V,lt=B-nt*V,St=Z-Y*et,Ft=q-nt*et,_t=St*lt-Ft*X,$t=wt*Ft-at*St,Xe=X*at-lt*wt;if(s){if(_t<0||$t<0||Xe<0)return null}else if((_t<0||$t<0||Xe<0)&&(_t>0||$t>0||Xe>0))return null;let kt=_t+$t+Xe;if(kt===0)return null;let pe=xt*(_t*O+$t*V+Xe*et);return(kt>0?pe<0:pe>0)?null:this.at(pe/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hp=new te,cr=new aa,Cl=new Ps,up=new P,Rl=new P,Il=new P,Pl=new P,fp=new P,dp=new P,pp=new P,Ll=new Ut,Dl=new Ut,Nl=new Ut,_u=new ge,Ul=new ge,mp=new P,Fl=new P,Ae=class extends un{constructor(t=new ze,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ul.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(_u.fromBufferAttribute(o[c],e),a?Ul.addScaledVector(_u,f):Ul.addScaledVector(_u.sub(i),f))}i.add(Ul)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(Cl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Cl,up)===null||cr.origin.distanceToSquared(up)>(t.far-t.near)**2))&&(hp.copy(r).invert(),cr.copy(t.ray).applyMatrix4(hp),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,A=M;y<A;y+=3){let b=a.getX(y),v=a.getX(y+1),w=a.getX(y+2);s=Ol(this,m,t,i,c,h,f,b,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=Ol(this,o,t,i,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,A=M;y<A;y+=3){let b=y,v=y+1,w=y+2;s=Ol(this,m,t,i,c,h,f,b,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,M=p+1,y=p+2;s=Ol(this,o,t,i,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Xg(n,t,e,i,s,r,o,a){let l;if(t.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Gs,a),l===null)return null;Fl.copy(a),Fl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fl);return c<e.near||c>e.far?null:{distance:c,point:Fl.clone(),object:n}}function Ol(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Rl),n.getVertexAttribute("position",l,Il),n.getVertexAttribute("position",c,Pl);let h=Xg(n,t,e,i,Rl,Il,Pl,mp);if(h){let f=new P;sa.getBarycoord(mp,Rl,Il,Pl,f),s&&(n.getVertexAttribute("uv",a,Ll),n.getVertexAttribute("uv",l,Dl),n.getVertexAttribute("uv",c,Nl),h.uv=new Ut().addScaledVector(Ll,f.x).addScaledVector(Dl,f.y).addScaledVector(Nl,f.z)),r&&(n.getVertexAttribute("uv1",a,Ll),n.getVertexAttribute("uv1",l,Dl),n.getVertexAttribute("uv1",c,Nl),h.uv1=new Ut().addScaledVector(Ll,f.x).addScaledVector(Dl,f.y).addScaledVector(Nl,f.z)),o&&(n.getVertexAttribute("normal",a,fp),n.getVertexAttribute("normal",l,dp),n.getVertexAttribute("normal",c,pp),h.normal=new P().addScaledVector(fp,f.x).addScaledVector(dp,f.y).addScaledVector(pp,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};sa.getNormal(Rl,Il,Pl,u.normal),h.face=u,h.barycoord=f}return h}var us=class extends zn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Re,h=Re,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends Pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new te,gp=new te,Bl=[],xp=new Wi,qg=new te,Zo=new Ae,Jo=new Ps,fs=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),xp.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(xp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),Jo.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),gp.multiplyMatrices(i,Qr),Zo.matrixWorld=gp,Zo.raycast(t,Bl);for(let o=0,a=Bl.length;o<a;o++){let l=Bl[o];l.instanceId=r,l.object=this,e.push(l)}Bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(s*this.count),s,this.count,Ec,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hr=new Ps,$g=new Ut(.5,.5),kl=new P,Ns=class{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,m-g,A-_).normalize(),s[1].setComponents(c+o,d+h,m+g,A+_).normalize(),s[2].setComponents(c+a,d+f,m+x,A+M).normalize(),s[3].setComponents(c-a,d-f,m-x,A-M).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,m-p,A-y).normalize();else if(s[4].setComponents(c-l,d-u,m-p,A-y).normalize(),e===hi)s[5].setComponents(c+l,d+u,m+p,A+y).normalize();else if(e===so)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=$g.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(kl.x=s.normal.x>0?t.max.x:t.min.x,kl.y=s.normal.y>0?t.max.y:t.min.y,kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new te,rc=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ns),i[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var la=class extends zn{constructor(t=[],e=ps,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ds=class extends zn{constructor(t,e,i=Ci,s,r,o,a=Re,l=Re,c,h=Gi,f=1){if(h!==Gi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends ds{constructor(t,e=Ci,i=ps,s,r,o=Re,a=Re,l,c=Gi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},co=class n extends ze{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function g(x,p,m,_,M,y,A,b,v,w,I){let R=y/v,D=A/w,O=y/2,N=A/2,B=b/2,V=v+1,Z=w+1,q=0,et=0,Y=new P;for(let nt=0;nt<Z;nt++){let xt=nt*D-N;for(let wt=0;wt<V;wt++){let at=wt*R-O;Y[x]=at*_,Y[p]=xt*M,Y[m]=B,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(wt/v),f.push(1-nt/w),q+=1}}for(let nt=0;nt<w;nt++)for(let xt=0;xt<v;xt++){let wt=u+xt+V*nt,at=u+xt+V*(nt+1),X=u+(xt+1)+V*(nt+1),lt=u+(xt+1)+V*nt;l.push(wt,at,lt),l.push(at,X,lt),et+=6}a.addGroup(d,et,I),d+=et,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ai=class n extends ze{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],p=i/2,m=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function _(){let y=new P,A=new P,b=0,v=(e-t)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let N=O/s,B=N*l+a,V=Math.sin(B),Z=Math.cos(B);A.x=D*V,A.y=-R*i+p,A.z=D*Z,f.push(A.x,A.y,A.z),y.set(V,v,Z).normalize(),u.push(y.x,y.y,y.z),d.push(N,1-R),I.push(g++)}x.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=x[I][w],D=x[I+1][w],O=x[I+1][w+1],N=x[I][w+1];(t>0||I!==0)&&(h.push(R,D,N),b+=3),(e>0||I!==r-1)&&(h.push(D,O,N),b+=3)}c.addGroup(m,b,0),m+=b}function M(y){let A=g,b=new Ut,v=new P,w=0,I=y===!0?t:e,R=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let B=O/s*l+a,V=Math.cos(B),Z=Math.sin(B);v.x=I*Z,v.y=p*R,v.z=I*V,f.push(v.x,v.y,v.z),u.push(0,R,0),b.x=V*.5+.5,b.y=Z*.5*R+.5,d.push(b.x,b.y),g++}for(let O=0;O<s;O++){let N=A+O,B=D+O;y===!0?h.push(B,B+1,N):h.push(B+1,B,N),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ho=class n extends Ai{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oc=class n extends ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new P,y=new P,A=new P;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],y),d(e[b+2],A),l(M,y,A,_)}function l(_,M,y,A){let b=A+1,v=[];for(let w=0;w<=b;w++){v[w]=[];let I=_.clone().lerp(y,w/b),R=M.clone().lerp(y,w/b),D=b-w;for(let O=0;O<=D;O++)O===0&&w===b?v[w][O]=I:v[w][O]=I.clone().lerp(R,O/D)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let R=Math.floor(I/2);I%2===0?(u(v[w][R+1]),u(v[w+1][R]),u(v[w][R])):(u(v[w][R+1]),u(v[w+1][R+1]),u(v[w+1][R]))}}function c(_){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(y,1-A)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],A=o[_+4],b=Math.max(M,y,A),v=Math.min(M,y,A);b>.9&&v<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let _=new P,M=new P,y=new P,A=new P,b=new Ut,v=new Ut,w=new Ut;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),b.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),A.copy(_).add(M).add(y).divideScalar(3);let D=p(A);x(b,R+0,_,D),x(v,R+2,M,D),x(w,R+4,y,D)}}function x(_,M,y,A){A<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Us=class n extends oc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Fs=class n extends ze{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new P,u=new Ut,d=new P,g=new P,x=new P,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let M=i+_*h*s,y=Math.sin(M),A=Math.cos(M);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*A,o.push(f.x,f.y,f.z),u.x=_/e,u.y=b/(t.length-1),a.push(u.x,u.y);let v=l[3*b+0]*y,w=l[3*b+1],I=l[3*b+0]*A;c.push(v,w,I)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,A=y,b=y+t.length,v=y+t.length+1,w=y+1;r.push(A,b,w),r.push(v,w,b)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Xi=class n extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*u-o;for(let M=0;M<c;M++){let y=M*f-r;g.push(y,-_,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let M=_+c*m,y=_+c*(m+1),A=_+1+c*(m+1),b=_+1+c*m;d.push(M,y,b),d.push(y,A,b)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ua=class n extends ze{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new P,g=new Ut;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let _=m+p,M=_,y=_+i+1,A=_+i+2,b=_+1;a.push(M,y,b),a.push(y,A,b)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Os=class n extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,u=new P,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],M=m/i,y=o+M*a,A=t*Math.cos(y),b=Math.sqrt(t*t-A*A),v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;f.x=-b*Math.cos(R),f.y=A,f.z=b*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(I+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let M=h[m][_+1],y=h[m][_],A=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&d.push(M,y,b),(m!==i-1||l<Math.PI)&&d.push(y,A,b)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fa=class n extends ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,g=new P;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,M=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vp(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=mr(n[e]);for(let s in i)t[s]=i[s]}return t}function vp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Yg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var ch={clone:mr,merge:Cn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ac=class extends en{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uo=class extends Ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-i;break;case Su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,l=2*i-e;break;case Su:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[c+A]+M*o[l+A]+y*o[f+A];return r}},uc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},fc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dc=class extends Bs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=d*u+g*2,_=f[m],M=f[m+1],y=t*u+g*2,A=h[y],b=h[y+1],v=Qg(i,e,_,A,s);r[g]=f0(v,x,M,b,p)}return r}};function f0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function jg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Qg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=f0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=jg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zl(t.settings)&&(i.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Wl:e=this.InterpolantFactoryMethodSmooth;break;case yu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zl(this.settings)&&(yp(this.settings.inTangents,t),yp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zl(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Mp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=tc;var ks=class extends jn{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=jo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};pc.prototype.ValueTypeName="color";var mc=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};mc.prototype.ValueTypeName="number";var gc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},da=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends jn{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=jo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends jn{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="vector";var _c=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new _c,vc=class{constructor(t){this.manager=t!==void 0?t:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pa=class extends fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vu=new te,bp=new P,Sp=new P,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(bp),Sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(vu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===so||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vl=new P,Gl=new cn,ki=new P,ga=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vl,Gl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Gl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Vl,Gl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Gl,ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new P,wp=new Ut,Tp=new Ut,En=class extends ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,wp,Tp),e.subVectors(Tp,wp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wu=class extends ma{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends fo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_a=class extends ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tu=class extends ma{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var to=-90,eo=1,po=class extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(to,eo,t,e);s.layers=this.layers,this.add(s);let r=new En(to,eo,t,e);r.layers=this.layers,this.add(r);let o=new En(to,eo,t,e);o.layers=this.layers,this.add(o);let a=new En(to,eo,t,e);a.layers=this.layers,this.add(a);let l=new En(to,eo,t,e);l.layers=this.layers,this.add(l);let c=new En(to,eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yc=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ef="\\[\\]\\.:\\/",Kg=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",tx="[^"+ef.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",nf),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ox=["material","materials","bones","map"],Hl=["__proto__","constructor","prototype"],Au=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ox.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hl.includes(i)||Hl.includes(e.objectIndex)||Hl.includes(s)||Hl.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Au;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);var Ap=new te,ya=class{constructor(t,e,i=0,s=1/0){this.ray=new aa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Bt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ap.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ap),this}intersectObject(t,e=!0,i=[]){return Eu(t,this,i,e),i.sort(Ep),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Eu(t[s],this,i,e);return i.sort(Ep),i}};function Ep(n,t){return n.distance-t.distance}function Eu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Eu(r[o],t,e,!0)}}var cf=class cf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};cf.prototype.isMatrix2=!0;var Cu=cf;function sf(n,t,e,i){let s=ax(i);switch(e){case qu:return n*t;case Ec:return n*t/s.components*s.byteLength;case Cc:return n*t/s.components*s.byteLength;case Xs:return n*t*2/s.components*s.byteLength;case Rc:return n*t*2/s.components*s.byteLength;case $u:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case Ic:return n*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Nc:return Math.max(n,16)*Math.max(t,8)/4;case Pc:case Dc:return Math.max(n,8)*Math.max(t,8)/2;case Uc:case Fc:case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Ra:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ia:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(n){switch(n){case Vn:case Gu:return{byteLength:1,components:1};case go:case Hu:case Ri:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case Ci:case wc:case Qn:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function U0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function cx(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let x=u[d],p=u[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let g=0,x=u.length;g<x;g++){let p=u[g];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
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
#endif`,fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,e1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,a1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,l1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Y1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,__=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,E_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,I_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P_=`#define PHONG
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
}`,L_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,D_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,U_=`#define TOON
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
}`,F_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,O_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,z_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,V_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:hx,alphahash_pars_fragment:ux,alphamap_fragment:fx,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:_x,batching_vertex:vx,begin_vertex:yx,beginnormal_vertex:Mx,bsdfs:bx,iridescence_fragment:Sx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Cx,color_fragment:Rx,color_pars_fragment:Ix,color_pars_vertex:Px,color_vertex:Lx,common:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Fx,emissivemap_fragment:Ox,emissivemap_pars_fragment:Bx,colorspace_fragment:kx,colorspace_pars_fragment:zx,envmap_fragment:Vx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Hx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:e1,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:$x,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:jx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:Kx,lights_pars_begin:t1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:o1,lights_physical_pars_fragment:a1,lights_fragment_begin:l1,lights_fragment_maps:c1,lights_fragment_end:h1,lightprobes_pars_fragment:u1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:x1,map_particle_fragment:_1,map_particle_pars_fragment:v1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:M1,morphinstance_vertex:b1,morphcolor_vertex:S1,morphnormal_vertex:w1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:E1,normal_fragment_maps:C1,normal_pars_fragment:R1,normal_pars_vertex:I1,normal_vertex:P1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:U1,iridescence_pars_fragment:F1,opaque_fragment:O1,packing:B1,premultiplied_alpha_fragment:k1,project_vertex:z1,dithering_fragment:V1,dithering_pars_fragment:G1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:$1,shadowmask_pars_fragment:Y1,skinbase_vertex:Z1,skinning_pars_vertex:J1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:K1,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:f_,cube_vert:d_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:x_,distance_frag:__,equirect_vert:v_,equirect_frag:y_,linedashed_vert:M_,linedashed_frag:b_,meshbasic_vert:S_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:E_,meshmatcap_frag:C_,meshnormal_vert:R_,meshnormal_frag:I_,meshphong_vert:P_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:O_,points_frag:B_,shadow_vert:k_,shadow_frag:z_,sprite_vert:V_,sprite_frag:G_},Na=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new co(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:fr});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=tn),new po(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},fh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new po(1,10,null),this._boxMesh=new Ae(new co(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ps||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dh(n,t,e){return new Na(n,{minFilter:Ei,generateMipmaps:t,type:Ri,colorSpace:Qo,depthBuffer:e})}function vo(n,t,e){return new en({name:n,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:vn,blending:fr,depthTest:!1,depthWrite:!1})}function p0(n){return vo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function m0(n){return vo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H_=256,g0=256,W_=512,ff=class{constructor(t){this._cubeMapGenerator=new fh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(lh(6/r),16),H_),a=Math.min(2*o,g0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=dh(o,!1,!1),i.texture.minFilter=tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ps||t.mapping===Ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lh(s),g0),W_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function X_(){return vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Zi={basic:{uniforms:Cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Cn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Cn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Cn([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Cn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Cn([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Cn([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Cn([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Cn([vt.lights,vt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Zi.physical={uniforms:Cn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var hh={r:0,b:0,g:0},q_=new te,F0=new Xt;F0.set(-1,0,0,0,1,0,0,0,1);function $_(n,t,e,i,s,r){let o=new Rt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,g=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let v=b.mapping;(v===ps||v===Ws||v===Sa||v===wa)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){let b=A.background,v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));let w=A.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new ff(n)),v.renderTarget=g.fromTexture(b,w,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function m(A){let b=!1,v=x(A);v===null?M(o,a):v&&v.isColor&&(M(v,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ae(new co(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:mr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(F0),c.material.toneMapped=oe.getTransfer(v.colorSpace)!==fe,(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new Xi(2,2),new en({name:"BackgroundMaterial",uniforms:mr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,b){A.getRGB(hh,tf(n)),e.buffers.color.setClear(hh.r,hh.g,hh.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,M(o,a)},render:m,addToRenderList:_,dispose:y}}function Y_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,O,N,B,V){let Z=!1,q=f(D,B,N,O);r!==q&&(r=q,c(r.object)),Z=d(D,B,N,V),Z&&g(D,B,N,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(D,O,N,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,O,N,B){let V=B.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let q=D.isInstancedMesh===!0?D.id:0,et=Z[q];et===void 0&&(et={},Z[q]=et);let Y=et[N.id];Y===void 0&&(Y={},et[N.id]=Y);let nt=Y[V];return nt===void 0&&(nt=u(l()),Y[V]=nt),nt}function u(D){let O=[],N=[],B=[];for(let V=0;V<e;V++)O[V]=0,N[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,O,N,B){let V=r.attributes,Z=O.attributes,q=0,et=N.getAttributes();for(let Y in et)if(et[Y].location>=0){let xt=V[Y],wt=Z[Y];if(wt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(D,O,N,B){let V={},Z=O.attributes,q=0,et=N.getAttributes();for(let Y in et)if(et[Y].location>=0){let xt=Z[Y];xt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor));let wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),V[Y]=wt,q++}r.attributes=V,r.attributesNum=q,r.index=B}function x(){let D=r.newAttributes;for(let O=0,N=D.length;O<N;O++)D[O]=0}function p(D){m(D,0)}function m(D,O){let N=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;N[D]=1,B[D]===0&&(n.enableVertexAttribArray(D),B[D]=1),V[D]!==O&&(n.vertexAttribDivisor(D,O),V[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let N=0,B=O.length;N<B;N++)O[N]!==D[N]&&(n.disableVertexAttribArray(N),O[N]=0)}function M(D,O,N,B,V,Z,q){q===!0?n.vertexAttribIPointer(D,O,N,V,Z):n.vertexAttribPointer(D,O,N,B,V,Z)}function y(D,O,N,B){x();let V=B.attributes,Z=N.getAttributes(),q=O.defaultAttributeValues;for(let et in Z){let Y=Z[et];if(Y.location>=0){let nt=V[et];if(nt===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),nt!==void 0){let xt=nt.normalized,wt=nt.itemSize,at=t.get(nt);if(at===void 0)continue;let X=at.buffer,lt=at.type,St=at.bytesPerElement,Ft=lt===n.INT||lt===n.UNSIGNED_INT||nt.gpuType===wc;if(nt.isInterleavedBufferAttribute){let _t=nt.data,$t=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Xe=nt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let kt=0;kt<Y.locationSize;kt++)m(Y.location+kt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let kt=0;kt<Y.locationSize;kt++)p(Y.location+kt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let kt=0;kt<Y.locationSize;kt++)M(Y.location+kt,wt/Y.locationSize,lt,xt,$t*St,(Xe+wt/Y.locationSize*kt)*St,Ft)}else{if(nt.isInstancedBufferAttribute){for(let _t=0;_t<Y.locationSize;_t++)m(Y.location+_t,nt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let _t=0;_t<Y.locationSize;_t++)p(Y.location+_t);n.bindBuffer(n.ARRAY_BUFFER,X);for(let _t=0;_t<Y.locationSize;_t++)M(Y.location+_t,wt/Y.locationSize,lt,xt,wt*St,wt/Y.locationSize*_t*St,Ft)}}else if(q!==void 0){let xt=q[et];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(Y.location,xt);break;case 3:n.vertexAttrib3fv(Y.location,xt);break;case 4:n.vertexAttrib4fv(Y.location,xt);break;default:n.vertexAttrib1fv(Y.location,xt)}}}}_()}function A(){I();for(let D in i){let O=i[D];for(let N in O){let B=O[N];for(let V in B){let Z=B[V];for(let q in Z)h(Z[q].object),delete Z[q];delete B[V]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let N in O){let B=O[N];for(let V in B){let Z=B[V];for(let q in Z)h(Z[q].object),delete Z[q];delete B[V]}}delete i[D.id]}function v(D){for(let O in i){let N=i[O];for(let B in N){let V=N[B];if(V[D.id]===void 0)continue;let Z=V[D.id];for(let q in Z)h(Z[q].object),delete Z[q];delete V[D.id]}}}function w(D){for(let O in i){let N=i[O],B=D.isInstancedMesh===!0?D.id:0,V=N[B];if(V!==void 0){for(let Z in V){let q=V[Z];for(let et in q)h(q[et].object),delete q[et];delete V[Z]}delete N[B],Object.keys(N).length===0&&delete i[O]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Z_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function J_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ln&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Vn&&v!==Qn&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:b}}function j_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ti,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,M=_*4,y=m.clippingState||null;l.value=y,y=h(g,u,M,d);for(let A=0;A!==M;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var x0=256,Q_=3,K_=20,O0=256,B0=16,tv=3,ev=new P,nv=new Rt,ph=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ev}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(nv));let p=new po(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(x0,lh(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Ws?this._setSize(t.image.length===0?x0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=dh(t,!1,!1),i=Math.log2(t)-Q_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iv(),this._integrationMaterial=sv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/B0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(O0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function iv(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${O0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sv(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rv(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ov(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Sa||d===wa)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Na(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Sa||d===wa,x=d===ps||d===Ws;if(g||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ph(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new ph(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Sa?u.mapping=ps:d===wa&&(u.mapping=Ws),u}function l(u){let d=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function av(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vi("WebGLRenderer: "+i+" extension not supported."),s}}}function lv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function f(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,M=p.count>=65535?oa:ra,y=new M(Math.ceil(_/3)*6,1),A=y.array;if(x!==null){let v=x.array;m=x.version;for(let w=0,I=0;w<_;w+=3){let R=v[w+0],D=v[w+1],O=v[w+2];A[I++]=R,A[I++]=D,A[I++]=D,A[I++]=O,A[I++]=O,A[I++]=R}}else{m=p.version;for(let v=0,w=0;v<_;v+=3){let I=v+0,R=v+1,D=v+2;A[w++]=I,A[w++]=R,A[w++]=R,A[w++]=D,A[w++]=D,A[w++]=I}}y.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,y)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function cv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function uv(n,t,e){let i=new WeakMap,s=new ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*A*4*f),v=new ea(b,y,A,f);v.type=Qn,v.needsUpdate=!0;let w=M*4;for(let R=0;R<f;R++){let D=p[R],O=m[R],N=_[R],B=y*A*4*R;for(let V=0;V<D.count;V++){let Z=V*w;d===!0&&(s.fromBufferAttribute(D,V),b[B+Z+0]=s.x,b[B+Z+1]=s.y,b[B+Z+2]=s.z,b[B+Z+3]=0),g===!0&&(s.fromBufferAttribute(O,V),b[B+Z+4]=s.x,b[B+Z+5]=s.y,b[B+Z+6]=s.z,b[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(N,V),b[B+Z+8]=s.x,b[B+Z+9]=s.y,b[B+Z+10]=s.z,b[B+Z+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Ut(y,A)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function fv(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var dv={[Nu]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Fu]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function pv(n,t,e,i,s,r){let o=new Jn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ze;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let f=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(h,f),d=new _a(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,M=[],y=!1,A=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(b,v)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let v=o.width,w=o.height;M.length>0&&a===null&&(a=new Jn(v,w,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(v,w,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new ds(v,w),r===!0&&(c.format=$i,c.type=pr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<M.length;R++){let D=M[R];D.setSize&&D.setSize(v,w),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===qi&&M.length===0)return!1;if(_=v,v!==null){let w=v.width,I=v.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=qi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,p=!0;let v=performance.now(),w=(v-A)/1e3;A=v;let I=o,R=a;for(let D=0;D<M.length;D++){let O=M[D];O.enabled!==!1&&(O.render(b,R,I,w),O.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,f.defines={},oe.getTransfer(g)===fe&&(f.defines.SRGB_TRANSFER="");let D=dv[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var k0=new zn,z0=new ds(1,1),V0=new ca(1),G0=new ea,H0=new sc,W0=new la,_0=[],v0=[],y0=new Float32Array(16),M0=new Float32Array(9),b0=new Float32Array(4);function yo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_0[s];if(r===void 0&&(r=new Float32Array(s),_0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gh(n,t){let e=v0[t];e===void 0&&(e=new Int32Array(t),v0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;b0.set(i),n.uniformMatrix2fv(this.addr,!1,b0),sn(e,i)}}function yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;M0.set(i),n.uniformMatrix3fv(this.addr,!1,M0),sn(e,i)}}function Mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;y0.set(i),n.uniformMatrix4fv(this.addr,!1,y0),sn(e,i)}}function bv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function Av(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function xh(n){return n.version===0&&(n.compareFunction=Ju,n.needsUpdate=!0),n}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xh(z0):r=k0,e.setTexture2D(t||r,s)}function Pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||H0,s)}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xh(V0):r=W0,e.setTextureCube(t||r,s)}function Dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||G0,s)}function Nv(n){switch(n){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return _v;case 35674:return vv;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return bv;case 35667:case 35671:return Sv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Ev;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Uv(n,t){n.uniform1fv(this.addr,t)}function Fv(n,t){let e=yo(t,this.size,2);n.uniform2fv(this.addr,e)}function Ov(n,t){let e=yo(t,this.size,3);n.uniform3fv(this.addr,e)}function Bv(n,t){let e=yo(t,this.size,4);n.uniform4fv(this.addr,e)}function kv(n,t){let e=yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zv(n,t){let e=yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vv(n,t){let e=yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Gv(n,t){n.uniform1iv(this.addr,t)}function Hv(n,t){n.uniform2iv(this.addr,t)}function Wv(n,t){n.uniform3iv(this.addr,t)}function Xv(n,t){n.uniform4iv(this.addr,t)}function qv(n,t){n.uniform1uiv(this.addr,t)}function $v(n,t){n.uniform2uiv(this.addr,t)}function Yv(n,t){n.uniform3uiv(this.addr,t)}function Zv(n,t){n.uniform4uiv(this.addr,t)}function Jv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=xh(z0):o=k0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function jv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||H0,r[o])}function Qv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xh(V0):o=W0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Kv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||G0,r[o])}function ty(n){switch(n){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return kv;case 35675:return zv;case 35676:return Vv;case 5124:case 35670:return Gv;case 35667:case 35671:return Hv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return $v;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return Kv}}var df=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nv(e.type)}},pf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ty(e.type)}},mf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},hf=/(\w+)(\])?(\[|\.)?/g;function S0(n,t){n.seq.push(t),n.map[t.id]=t}function ey(n,t,e){let i=n.name,s=i.length;for(hf.lastIndex=0;;){let r=hf.exec(i),o=hf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){S0(e,c===void 0?new df(a,n,t):new pf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new mf(a),S0(e,f)),e=f}}}var _o=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ey(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function w0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ny=37297,iy=0;function sy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var T0=new Xt;function ry(n){oe._getMatrix(T0,oe.workingColorSpace,n);let t=`mat3( ${T0.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Ko:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function A0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+sy(n.getShaderSource(t),a)}else return r}function oy(n,t){let e=ry(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ay={[Nu]:"Linear",[Uu]:"Reinhard",[Fu]:"Cineon",[ba]:"ACESFilmic",[Bu]:"AgX",[ku]:"Neutral",[Ou]:"Custom"};function ly(n,t){let e=ay[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uh=new P;function cy(){oe.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),t=uh.y.toFixed(4),e=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function uy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Da(n){return n!==""}function E0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(n){return n.replace(dy,py)}function py(n,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gf(e)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(n){return n.replace(my,gy)}function gy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var xy={[ur]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function _y(n){return xy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vy={[Ws]:"ENVMAP_MODE_REFRACTION"};function yy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var My={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function by(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":My[n.combine]||"ENVMAP_BLENDING_NONE"}function Sy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_y(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yy(e),f=by(e),u=hy(e),d=uy(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Da).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(x=[I0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[I0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==qi?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,oy("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=gf(o),o=E0(o,e),o=C0(o,e),a=gf(a),a=E0(a,e),a=C0(a,e),o=R0(o),a=R0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+o,M=m+p+a,y=w0(s,s.VERTEX_SHADER,_),A=w0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(A)||"",B=D.trim(),V=O.trim(),Z=N.trim(),q=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,A);else{let Y=A0(s,y,"vertex"),nt=A0(s,A,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Y+`
`+nt)}else B!==""?Wt("WebGLProgram: Program Info Log:",B):(V===""||Z==="")&&(et=!1);et&&(R.diagnostics={runnable:q,programLog:B,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(y),s.deleteShader(A),v=new _o(s,g),w=fy(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,ny)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var wy=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _f(t),e.set(t,i)),i}},_f=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ty(n){return n===Xs||n===Ra||n===Ia}function Ay(n,t,e,i,s,r){let o=new ao,a=new xf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,I,R,D,O){let N=R.fog,B=D.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||V,Z),et=u[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let nt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xt=nt!==void 0?nt.length:0,wt=0;B.morphAttributes.position!==void 0&&(wt=1),B.morphAttributes.normal!==void 0&&(wt=2),B.morphAttributes.color!==void 0&&(wt=3);let at,X,lt,St;if(et){let Mt=Zi[et];at=Mt.vertexShader,X=Mt.fragmentShader}else{at=v.vertexShader,X=v.fragmentShader;let Mt=a.getVertexShaderStage(v),Jt=a.getFragmentShaderStage(v);a.update(v,Mt,Jt),lt=Mt.id,St=Jt.id}let Ft=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),$t=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,kt=!!v.map,pe=!!v.matcap,be=!!q,se=be&&q.isPMREMTexture===!0,xn=!!v.aoMap,De=!!v.lightMap,ri=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,_i=!!v.displacementMap,_n=!!v.emissiveMap,qn=!!v.metalnessMap,oi=!!v.roughnessMap,ai=v.anisotropy>0,k=v.clearcoat>0,li=v.diffuseRoughness>0,we=v.dispersion>0,Te=v.retroreflectivity>0,ft=v.iridescence>0,Qe=v.sheen>0,zt=v.transmission>0,qt=ai&&!!v.anisotropyMap,C=k&&!!v.clearcoatMap,S=k&&!!v.clearcoatNormalMap,G=k&&!!v.clearcoatRoughnessMap,it=li&&!!v.diffuseRoughnessMap,tt=ft&&!!v.iridescenceMap,ht=ft&&!!v.iridescenceThicknessMap,dt=Qe&&!!v.sheenColorMap,Q=Qe&&!!v.sheenRoughnessMap,K=!!v.specularMap,ut=!!v.specularColorMap,Tt=!!v.specularIntensityMap,L=zt&&!!v.transmissionMap,J=zt&&!!v.thicknessMap,st=!!v.gradientMap,ct=!!v.alphaMap,gt=v.alphaTest>0,yt=!!v.alphaHash,Vt=!!v.extensions,rt=qi;v.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Yt=se?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Pt={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:X,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:$t,instancingColor:$t&&D.instanceColor!==null,instancingMorph:$t&&D.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:pe,envMap:be,envMapMode:be&&q.mapping,envMapPMREM:se,envMapMaxLod:se?Yt.length-1:null,envMapSize:se?Yt[0].width:null,aoMap:xn,lightMap:De,bumpMap:ri,normalMap:Se,displacementMap:_i,emissiveMap:_n,normalMapObjectSpace:Se&&v.normalMapType===Kp,normalMapTangentSpace:Se&&v.normalMapType===ah,packedNormalMap:Se&&v.normalMapType===ah&&Ty(v.normalMap.format),metalnessMap:qn,roughnessMap:oi,anisotropy:ai,anisotropyMap:qt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:li,diffuseRoughnessMap:it,dispersion:we,retroreflection:Te,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:Qe,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:K,specularColorMap:ut,specularIntensityMap:Tt,transmission:zt,transmissionMap:L,thicknessMap:J,gradientMap:st,opaque:v.transparent===!1&&v.blending===Hs&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:yt,combine:v.combine,mapUv:kt&&d(v.map.channel),aoMapUv:xn&&d(v.aoMap.channel),lightMapUv:De&&d(v.lightMap.channel),bumpMapUv:ri&&d(v.bumpMap.channel),normalMapUv:Se&&d(v.normalMap.channel),displacementMapUv:_i&&d(v.displacementMap.channel),emissiveMapUv:_n&&d(v.emissiveMap.channel),metalnessMapUv:qn&&d(v.metalnessMap.channel),roughnessMapUv:oi&&d(v.roughnessMap.channel),anisotropyMapUv:qt&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:ut&&d(v.specularColorMap.channel),specularIntensityMapUv:Tt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:ct&&d(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Se||ai),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(kt||ct),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===fe,decodeVideoTextureEmissive:_n&&v.emissiveMap.isVideoTexture===!0&&oe.getTransfer(v.emissiveMap.colorSpace)===fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fi,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(w,v),m(w,v)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let w=u[v.type],I;if(w){let R=Zi[w];I=ch.clone(R.uniforms)}else I=v.uniforms;return I}function M(v,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Sy(n,w,v,s),c.push(I),h.set(w,I)),I}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function Ey(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function P0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function L0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,x,p,m){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=m),t++,_}function l(u,d,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let M=a(u,d,g,x,p,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(u,d,g,x,p,m){let _=a(u,d,g,x,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Cy),i.length>1&&i.sort(d||P0),s.length>1&&s.sort(d||P0)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ry(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new L0,n.set(i,[o])):s>=r.length?(o=new L0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Rt};break;case"SpotLight":e={position:new P,direction:new P,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ly=0;function Dy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ny(n){let t=new Iy,e=Py(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new te,o=new te;function a(c){let h=0,f=0,u=0,d=0,g=0,x=0,p=0,m=0,_=0,M=0,y=0,A=0,b=0,v=0,w=0,I=0;c.sort(Dy);for(let D=0,O=c.length;D<O;D++){let N=c[D],B=N.color,V=N.intensity,Z=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Xs?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*V,f+=B.g*V,u+=B.b*V;else if(N.isSunLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,nt=e.get(N);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=nt,i.sunShadowMap[g]=q;let xt=Y.getViewportCount();for(let wt=0;wt<xt;wt++)i.sunShadowMatrix[x+wt]=Y.getMatrix(wt),i.sunShadowCascade[x+wt]=Y._cascadeData[wt];x+=xt,g++}i.sun[d]=et,d++}else if(N.isDirectionalLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,nt=e.get(N);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,i.directionalShadow[p]=nt,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=N.shadow.matrix,A++}i.directional[p]=et,p++}else if(N.isSpotLight){let et=t.get(N);et.position.setFromMatrixPosition(N.matrixWorld),et.color.copy(B).multiplyScalar(V),et.distance=Z,et.coneCos=Math.cos(N.angle),et.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),et.decay=N.decay,i.spot[_]=et;let Y=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,Y.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[_]=Y.matrix,N.castShadow){let nt=e.get(N);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,i.spotShadow[_]=nt,i.spotShadowMap[_]=q,v++}_++}else if(N.isRectAreaLight){let et=t.get(N);et.color.copy(B).multiplyScalar(V),et.halfWidth.set(N.width*.5,0,0),et.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=et,M++}else if(N.isPointLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),et.distance=N.distance,et.decay=N.decay,N.castShadow){let Y=N.shadow,nt=e.get(N);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,nt.shadowCameraNear=Y.camera.near,nt.shadowCameraFar=Y.camera.far,i.pointShadow[m]=nt,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=N.shadow.matrix,b++}i.point[m]=et,m++}else if(N.isHemisphereLight){let et=t.get(N);et.skyColor.copy(N.color).multiplyScalar(V),et.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[y]=et,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=p,R.pointLength=m,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=w,i.version=Ly++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(y.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function D0(n){let t=new Ny(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Uy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new D0(n),t.set(s,[a])):r>=o.length?(a=new D0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,By=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],ky=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],N0=new te,La=new P,uf=new P;function zy(n,t,e){let i=new Ns,s=new Ut,r=new Ut,o=new ge,a=new lc,l=new cc,c={},h=e.maxTextureSize,f={[Gs]:vn,[vn]:Gs,[fi]:fi},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Fy,fragmentShader:Oy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let m=this.type;this.render=function(b,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Ip&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(fr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=b.length;B<V;B++){let Z=b[B],q=Z.shadow;if(q===void 0){Wt("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let et=q.getFrameExtents();s.multiply(et),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,q.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||N===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===mo){if(Z.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Jn(s.x,s.y,{format:Xs,type:Ri,minFilter:tn,magFilter:tn,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new ds(s.x,s.y,Qn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=Gi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Re,q.map.depthTexture.magFilter=Re}else Z.isPointLight?(q.map=new Na(s.x),q.map.depthTexture=new ca(s.x,Ci)):(q.map=new Jn(s.x,s.y),q.map.depthTexture=new ds(s.x,s.y,Ci)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=Gi,this.type===ur?(q.map.depthTexture.compareFunction=Y?Zu:Yu,q.map.depthTexture.minFilter=tn,q.map.depthTexture.magFilter=tn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Re,q.map.depthTexture.magFilter=Re);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let nt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,w);let xt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let wt=0;wt<nt;wt++){let at=q.getCamera(wt);if(Z.isPointLight){let X=q.camera,lt=q.matrix,St=Z.distance||X.far;St!==X.far&&(X.far=St,X.updateProjectionMatrix()),La.setFromMatrixPosition(Z.matrixWorld),X.position.copy(La),uf.copy(X.position),uf.add(By[wt]),X.up.copy(ky[wt]),X.lookAt(uf),X.updateMatrixWorld(),lt.makeTranslation(-La.x,-La.y,-La.z),N0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),q._frustum.setFromProjectionMatrix(N0,X.coordinateSystem,X.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(q.map),n.clear());let X=q.getViewport(wt);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(o)}i=q.getFrustum(wt),y(v,w,at,Z,xt,this.type)}q.isPointLightShadow!==!0&&this.type===mo&&_(q,w),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(I,R,D)};function _(b,v){let w=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Jn(s.x,s.y,{format:Xs,type:Ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,w,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,w,d,x,null)}function M(b,v,w,I){let R=null,D=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,N=v.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let V=B[N];V===void 0&&(V=R.clone(),B[N]=V,v.addEventListener("dispose",A)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,I===mo?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=w}return R}function y(b,v,w,I,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===mo)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let B=t.update(b),V=b.material;if(Array.isArray(V)){let Z=B.groups;for(let q=0,et=Z.length;q<et;q++){let Y=Z[q],nt=V[Y.materialIndex];if(nt&&nt.visible){let xt=M(b,nt,I,D);b.onBeforeShadow(n,b,v,w,B,xt,Y),n.renderBufferDirect(w,null,B,xt,b,Y),b.onAfterShadow(n,b,v,w,B,xt,Y)}}}else if(V.visible){let Z=M(b,V,I,D);b.onBeforeShadow(n,b,v,w,B,Z,null),n.renderBufferDirect(w,null,B,Z,b,null),b.onAfterShadow(n,b,v,w,B,Z,null)}}let N=b.children;for(let B=0,V=N.length;B<V;B++)y(N[B],v,w,I,R,D)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let I=c[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Vy(n,t){function e(){let L=!1,J=new ge,st=null,ct=new ge(0,0,0,0);return{setMask:function(gt){st!==gt&&!L&&(n.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){L=gt},setClear:function(gt,yt,Vt,rt,Yt){Yt===!0&&(gt*=rt,yt*=rt,Vt*=rt),J.set(gt,yt,Vt,rt),ct.equals(J)===!1&&(n.clearColor(gt,yt,Vt,rt),ct.copy(J))},reset:function(){L=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let L=!1,J=!1,st=null,ct=null,gt=null;return{setReversed:function(yt){if(J!==yt){let Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),J=yt;let rt=gt;gt=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(yt){yt?_t(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(yt){st!==yt&&!L&&(n.depthMask(yt),st=yt)},setFunc:function(yt){if(J&&(yt=h0[yt]),ct!==yt){switch(yt){case ql:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case io:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=yt}},setLocked:function(yt){L=yt},setClear:function(yt){gt!==yt&&(gt=yt,J&&(yt=1-yt),n.clearDepth(yt))},reset:function(){L=!1,st=null,ct=null,gt=null,J=!1}}}function s(){let L=!1,J=null,st=null,ct=null,gt=null,yt=null,Vt=null,rt=null,Yt=null;return{setTest:function(Pt){L||(Pt?_t(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Pt){J!==Pt&&!L&&(n.stencilMask(Pt),J=Pt)},setFunc:function(Pt,Mt,Jt){(st!==Pt||ct!==Mt||gt!==Jt)&&(n.stencilFunc(Pt,Mt,Jt),st=Pt,ct=Mt,gt=Jt)},setOp:function(Pt,Mt,Jt){(yt!==Pt||Vt!==Mt||rt!==Jt)&&(n.stencilOp(Pt,Mt,Jt),yt=Pt,Vt=Mt,rt=Jt)},setLocked:function(Pt){L=Pt},setClear:function(Pt){Yt!==Pt&&(n.clearStencil(Pt),Yt=Pt)},reset:function(){L=!1,J=null,st=null,ct=null,gt=null,yt=null,Vt=null,rt=null,Yt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,M=null,y=null,A=null,b=null,v=null,w=new Rt(0,0,0),I=0,R=!1,D=null,O=null,N=null,B=null,V=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,et=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=et>=2);let nt=null,xt={},wt=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),X=new ge().fromArray(wt),lt=new ge().fromArray(at);function St(L,J,st,ct){let gt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(L,yt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<st;Vt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(J+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return yt}let Ft={};Ft[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(n.DEPTH_TEST),o.setFunc(io),Se(!1),_i(Ru),_t(n.CULL_FACE),De(fr);function _t(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function $t(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Xe(L,J){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[L]===J?!1:(n.bindFramebuffer(L,J),u[L]=J,!0)}function kt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function pe(L,J){let st=g,ct=!1;if(L){st=d.get(J),st===void 0&&(st=[],d.set(J,st));let gt=L.textures;if(st.length!==gt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Vt=gt.length;yt<Vt;yt++)st[yt]=n.COLOR_ATTACHMENT0+yt;st.length=gt.length,ct=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ct=!0);ct&&n.drawBuffers(st)}function be(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let se={[dr]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};se[Np]=n.MIN,se[Up]=n.MAX;let xn={[Fp]:n.ZERO,[Op]:n.ONE,[Bp]:n.SRC_COLOR,[Lu]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[zp]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[Du]:n.ONE_MINUS_SRC_ALPHA,[Hp]:n.ONE_MINUS_DST_COLOR,[Vp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[qp]:n.ONE_MINUS_CONSTANT_COLOR,[$p]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function De(L,J,st,ct,gt,yt,Vt,rt,Yt,Pt){if(L===fr){p===!0&&($t(n.BLEND),p=!1);return}if(p===!1&&(_t(n.BLEND),p=!0),L!==Pp){if(L!==m||Pt!==R){if((_!==dr||A!==dr)&&(n.blendEquation(n.FUNC_ADD),_=dr,A=dr),Pt)switch(L){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ma:n.blendFunc(n.ONE,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",L);break}else switch(L){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Iu:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",L);break}M=null,y=null,b=null,v=null,w.set(0,0,0),I=0,m=L,R=Pt}return}gt=gt||J,yt=yt||st,Vt=Vt||ct,(J!==_||gt!==A)&&(n.blendEquationSeparate(se[J],se[gt]),_=J,A=gt),(st!==M||ct!==y||yt!==b||Vt!==v)&&(n.blendFuncSeparate(xn[st],xn[ct],xn[yt],xn[Vt]),M=st,y=ct,b=yt,v=Vt),(rt.equals(w)===!1||Yt!==I)&&(n.blendColor(rt.r,rt.g,rt.b,Yt),w.copy(rt),I=Yt),m=L,R=!1}function ri(L,J){L.side===fi?$t(n.CULL_FACE):_t(n.CULL_FACE);let st=L.side===vn;J&&(st=!st),Se(st),L.blending===Hs&&L.transparent===!1?De(fr):De(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ct=L.stencilWrite;a.setTest(ct),ct&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),qn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function _i(L){L!==Cp?(_t(n.CULL_FACE),L!==O&&(L===Ru?n.cullFace(n.BACK):L===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),O=L}function _n(L){L!==N&&(q&&n.lineWidth(L),N=L)}function qn(L,J,st){L?(_t(n.POLYGON_OFFSET_FILL),(B!==J||V!==st)&&(B=J,V=st,o.getReversed()&&(J=-J,st=-st),n.polygonOffset(J,st))):$t(n.POLYGON_OFFSET_FILL)}function oi(L){L?_t(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function ai(L){L===void 0&&(L=n.TEXTURE0+Z-1),nt!==L&&(n.activeTexture(L),nt=L)}function k(L,J,st){st===void 0&&(nt===null?st=n.TEXTURE0+Z-1:st=nt);let ct=xt[st];ct===void 0&&(ct={type:void 0,texture:void 0},xt[st]=ct),(ct.type!==L||ct.texture!==J)&&(nt!==st&&(n.activeTexture(st),nt=st),n.bindTexture(L,J||Ft[L]),ct.type=L,ct.texture=J)}function li(){let L=xt[nt];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function ft(){try{n.texSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Qe(){try{n.texSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function S(){try{n.texStorage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function G(){try{n.texImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function it(){try{n.texImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function tt(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function ht(L,J){f[L]!==J&&(n.pixelStorei(L,J),f[L]=J)}function dt(L){X.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function Q(L){lt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function K(L,J){let st=c.get(J);st===void 0&&(st=new WeakMap,c.set(J,st));let ct=st.get(L);ct===void 0&&(ct=n.getUniformBlockIndex(J,L.name),n.uniformBlockBinding(J,ct,ct),st.set(L,ct))}function ut(L,J,st){let gt=c.get(J).get(L);l[gt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,st),l[gt]=st)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},nt=null,xt={},u={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,M=null,y=null,A=null,b=null,v=null,w=new Rt(0,0,0),I=0,R=!1,D=null,O=null,N=null,B=null,V=null,X.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:$t,bindFramebuffer:Xe,getBoundFramebuffer:kt,drawBuffers:pe,useProgram:be,setBlending:De,setMaterial:ri,setFlipSided:Se,setCullFace:_i,setLineWidth:_n,setPolygonOffset:qn,setScissorTest:oi,activeTexture:ai,bindTexture:k,unbindTexture:li,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:G,texImage3D:it,pixelStorei:ht,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:ut,texStorage2D:C,texStorage3D:S,texSubImage2D:ft,texSubImage3D:Qe,compressedTexSubImage2D:zt,compressedTexSubImage3D:qt,scissor:dt,viewport:Q,reset:Tt}}function Gy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return p?new OffscreenCanvas(C,S):ta("canvas")}function _(C,S,G){let it=1,tt=qt(C);if((tt.width>G||tt.height>G)&&(it=G/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(it*tt.width),dt=Math.floor(it*tt.height);u===void 0&&(u=m(ht,dt));let Q=S?m(ht,dt):u;return Q.width=ht,Q.height=dt,Q.getContext("2d").drawImage(C,0,0,ht,dt),Wt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+dt+")."),Q}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function M(C){return C.type===Qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,S,G,it,tt,ht=!1){if(C!==null){if(n[C]!==void 0)return n[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),G===n.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),G===n.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),G===n.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){let K=ht?Ko:oe.getTransfer(tt);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=K===fe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),G===n.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(C,S){let G;return C?S===null||S===Ci||S===pr?G=n.DEPTH24_STENCIL8:S===Qn?G=n.DEPTH32F_STENCIL8:S===go&&(G=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===pr?G=n.DEPTH_COMPONENT24:S===Qn?G=n.DEPTH_COMPONENT32F:S===go&&(G=n.DEPTH_COMPONENT16),G}function w(C,S){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Re&&C.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){let S=new WeakRef(C);i.get(C).__ref=S,g.add(S),x.register(C,S,S)}function R(C){let S=i.get(C).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function D(C){N(C.target)}function O(C){B(C.target)}function N(C){C.removeEventListener("dispose",D),R(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",O),R(C),et(C)}function V(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?B(S):N(S))}g.clear(),f.clear()}function Z(C){let S=i.get(C);if(S.__webglInit===void 0)return;let G=C.source,it=d.get(G);if(it){let tt=it[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&q(C),Object.keys(it).length===0&&d.delete(G)}i.remove(C)}function q(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let G=C.source,it=d.get(G);delete it[S.__cacheKey],o.memory.textures--}function et(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&N(G),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let ht=0;ht<S.__webglFramebuffer[tt].length;ht++)n.deleteFramebuffer(S.__webglFramebuffer[tt][ht]);else n.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[tt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let it=C.textures;for(let tt=0,ht=it.length;tt<ht;tt++){let dt=i.get(it[tt]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(it[tt])}i.remove(C)}let Y=0;function nt(){Y=0}function xt(){return Y}function wt(C){Y=C}function at(){let C=Y;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function X(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function lt(C,S){let G=i.get(C);if(C.isVideoTexture&&Qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let it=C.image;if(it===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(G,C,S);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function St(C,S){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){De(G,C,S);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function Ft(C,S){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){De(G,C,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function _t(C,S){let G=i.get(C);if(C.version>0&&G.__version!==C.version){ri(G,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let $t={[Is]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},Xe={[Re]:n.NEAREST,[Sc]:n.NEAREST_MIPMAP_NEAREST,[Vu]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[jp]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},kt={[e0]:n.NEVER,[Ju]:n.ALWAYS,[n0]:n.LESS,[Yu]:n.LEQUAL,[i0]:n.EQUAL,[Zu]:n.GEQUAL,[s0]:n.GREATER,[r0]:n.NOTEQUAL};function pe(C,S){let G=S.magFilter,it=S.minFilter;if(S.type===Qn&&S.format!==Gi&&S.format!==$i&&t.has("OES_texture_float_linear")===!1&&((G!==Re||it!==Re&&it!==Sc)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Re,it=it!==Re&&it!==tn&&S.mipmaps.length>0?Sc:Re),n.texParameteri(C,n.TEXTURE_WRAP_S,$t[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,$t[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,$t[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Xe[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Xe[it]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Re||S.minFilter!==Vu&&S.minFilter!==Ei||S.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function be(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D),I(S));let it=S.source,tt=d.get(it);tt===void 0&&(tt={},d.set(it,tt));let ht=X(S);if(ht!==C.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[ht].usedTimes++;let dt=tt[C.__cacheKey];dt!==void 0&&(tt[C.__cacheKey].usedTimes--,dt.usedTimes===0&&q(S)),C.__cacheKey=ht,C.__webglTexture=tt[ht].texture}return G}function se(C,S,G){return Math.floor(Math.floor(C/G)/S)}function xn(C,S,G,it){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,it,S.data);else{ht.sort((Tt,L)=>Tt.start-L.start);let dt=0;for(let Tt=1;Tt<ht.length;Tt++){let L=ht[dt],J=ht[Tt],st=L.start+L.count,ct=se(J.start,S.width,4),gt=se(L.start,S.width,4);J.start<=st+1&&ct===gt&&se(J.start+J.count-1,S.width,4)===ct?L.count=Math.max(L.count,J.start+J.count-L.start):(++dt,ht[dt]=J)}ht.length=dt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Tt=0,L=ht.length;Tt<L;Tt++){let J=ht[Tt],st=Math.floor(J.start/4),ct=Math.ceil(J.count/4),gt=st%S.width,yt=Math.floor(st/S.width),Vt=ct,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,gt,yt,Vt,rt,G,it,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut)}}function De(C,S,G){let it=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(it=n.TEXTURE_3D);let tt=be(C,S),ht=S.source;e.bindTexture(it,C.__webglTexture,n.TEXTURE0+G);let dt=i.get(ht);if(ht.version!==dt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let rt=oe.getPrimaries(oe.workingColorSpace),Yt=S.colorSpace===ms?null:oe.getPrimaries(S.colorSpace),Pt=S.colorSpace===ms||rt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let K=_(S.image,!1,s.maxTextureSize);K=zt(S,K);let ut=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),L=b(S.internalFormat,ut,Tt,S.normalized,S.colorSpace,S.isVideoTexture);pe(it,S);let J,st=S.mipmaps,ct=S.isVideoTexture!==!0,gt=dt.__version===void 0||tt===!0,yt=ht.dataReady,Vt=w(S,K);if(S.isDepthTexture)L=v(S.format===$i,S.type),gt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,L,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,L,K.width,K.height,0,ut,Tt,null));else if(S.isDataTexture)if(st.length>0){ct&&gt&&e.texStorage2D(n.TEXTURE_2D,Vt,L,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)J=st[rt],ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ut,Tt,J.data):e.texImage2D(n.TEXTURE_2D,rt,L,J.width,J.height,0,ut,Tt,J.data);S.generateMipmaps=!1}else ct?(gt&&e.texStorage2D(n.TEXTURE_2D,Vt,L,K.width,K.height),yt&&xn(S,K,ut,Tt)):e.texImage2D(n.TEXTURE_2D,0,L,K.width,K.height,0,ut,Tt,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ct&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,L,st[0].width,st[0].height,K.depth);for(let rt=0,Yt=st.length;rt<Yt;rt++)if(J=st[rt],S.format!==Ln)if(ut!==null)if(ct){if(yt)if(S.layerUpdates.size>0){let Pt=sf(J.width,J.height,S.format,S.type);for(let Mt of S.layerUpdates){let Jt=J.data.subarray(Mt*Pt/J.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Mt,J.width,J.height,1,ut,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,K.depth,ut,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,L,J.width,J.height,K.depth,0,J.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,K.depth,ut,Tt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,L,J.width,J.height,K.depth,0,ut,Tt,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ct&&gt&&e.texStorage2D(n.TEXTURE_2D,Vt,L,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)J=st[rt],S.format!==Ln?ut!==null?ct?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ut,J.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,L,J.width,J.height,0,J.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ut,Tt,J.data):e.texImage2D(n.TEXTURE_2D,rt,L,J.width,J.height,0,ut,Tt,J.data)}else if(S.isDataArrayTexture)if(ct){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,L,K.width,K.height,K.depth),yt)if(S.layerUpdates.size>0){let rt=sf(K.width,K.height,S.format,S.type);for(let Yt of S.layerUpdates){let Pt=K.data.subarray(Yt*rt/K.data.BYTES_PER_ELEMENT,(Yt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,ut,Tt,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,Tt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,ut,Tt,K.data);else if(S.isData3DTexture)ct?(gt&&e.texStorage3D(n.TEXTURE_3D,Vt,L,K.width,K.height,K.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,Tt,K.data)):e.texImage3D(n.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,ut,Tt,K.data);else if(S.isFramebufferTexture){if(gt)if(ct)e.texStorage2D(n.TEXTURE_2D,Vt,L,K.width,K.height);else{let rt=K.width,Yt=K.height;for(let Pt=0;Pt<Vt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,L,rt,Yt,0,ut,Tt,null),rt>>=1,Yt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),f.add(S),rt.onpaint=Jt=>{let qe=Jt.changedElements;for(let vi of f)qe.includes(vi.image)&&(vi.needsUpdate=!0)},rt.requestPaint();return}let Yt;try{Yt=rt.getElementImageDefaultSize(K)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;rt.requestPaint();return}let Pt=Math.ceil(Yt.width),Mt=Math.ceil(Yt.height);if(Pt===0||Mt===0)return;(gt||C.__width!==Pt||C.__height!==Mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,Mt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Pt,C.__height=Mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Pt,height:Mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&gt){let rt=qt(st[0]);e.texStorage2D(n.TEXTURE_2D,Vt,L,rt.width,rt.height)}for(let rt=0,Yt=st.length;rt<Yt;rt++)J=st[rt],ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut,Tt,J):e.texImage2D(n.TEXTURE_2D,rt,L,ut,Tt,J);S.generateMipmaps=!1}else if(ct){if(gt){let rt=qt(K);e.texStorage2D(n.TEXTURE_2D,Vt,L,rt.width,rt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,Tt,K)}else e.texImage2D(n.TEXTURE_2D,0,L,ut,Tt,K);M(S)&&S.mipmapsAutoUpdate===!0&&y(it),dt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ri(C,S,G){if(S.image.length!==6)return;let it=be(C,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ht=i.get(tt);if(tt.version!==ht.__version||it===!0){e.activeTexture(n.TEXTURE0+G);let dt=oe.getPrimaries(oe.workingColorSpace),Q=S.colorSpace===ms?null:oe.getPrimaries(S.colorSpace),K=S.colorSpace===ms||dt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=S.isCompressedTexture||S.image[0].isCompressedTexture,Tt=S.image[0]&&S.image[0].isDataTexture,L=[];for(let Mt=0;Mt<6;Mt++)!ut&&!Tt?L[Mt]=_(S.image[Mt],!0,s.maxCubemapSize):L[Mt]=Tt?S.image[Mt].image:S.image[Mt],L[Mt]=zt(S,L[Mt]);let J=L[0],st=r.convert(S.format,S.colorSpace),ct=r.convert(S.type),gt=b(S.internalFormat,st,ct,S.normalized,S.colorSpace),yt=S.isVideoTexture!==!0,Vt=ht.__version===void 0||it===!0,rt=tt.dataReady,Yt=w(S,J);pe(n.TEXTURE_CUBE_MAP,S);let Pt;if(S.isDepthTexture){if(gt=v(S.format===$i,S.type),Vt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,J.width,J.height,0,st,ct,null)}else if(ut){yt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,gt,J.width,J.height);for(let Mt=0;Mt<6;Mt++){Pt=L[Mt].mipmaps;for(let Jt=0;Jt<Pt.length;Jt++){let qe=Pt[Jt];S.format!==Ln?st!==null?yt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,0,0,qe.width,qe.height,st,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,gt,qe.width,qe.height,0,qe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,0,0,qe.width,qe.height,st,ct,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,gt,qe.width,qe.height,0,st,ct,qe.data)}}}else{if(Pt=S.mipmaps,yt&&Vt){Pt.length>0&&Yt++;let Mt=qt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,gt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Tt){yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,L[Mt].width,L[Mt].height,st,ct,L[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,L[Mt].width,L[Mt].height,0,st,ct,L[Mt].data);for(let Jt=0;Jt<Pt.length;Jt++){let vi=Pt[Jt].image[Mt].image;yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,0,0,vi.width,vi.height,st,ct,vi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,gt,vi.width,vi.height,0,st,ct,vi.data)}}else{yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,st,ct,L[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,st,ct,L[Mt]);for(let Jt=0;Jt<Pt.length;Jt++){let qe=Pt[Jt];yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,0,0,st,ct,qe.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,gt,st,ct,qe.image[Mt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ht.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Se(C,S,G,it,tt,ht){let dt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),K=b(G.internalFormat,dt,Q,G.normalized,G.colorSpace),ut=i.get(S),Tt=i.get(G);if(Tt.__renderTarget=S,!ut.__hasExternalTextures){let L=Math.max(1,S.width>>ht),J=Math.max(1,S.height>>ht);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,K,L,J,S.depth,0,dt,Q,null):e.texImage2D(tt,ht,K,L,J,0,dt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ft(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,tt,Tt.__webglTexture,0,Te(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,tt,Tt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _i(C,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let it=S.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ht=v(S.stencilBuffer,tt),dt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),ht,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),ht,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ht,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,C)}else{let it=S.textures;for(let tt=0;tt<it.length;tt++){let ht=it[tt],dt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),K=b(ht.internalFormat,dt,Q,ht.normalized,ht.colorSpace);ft(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),K,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),K,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,K,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _n(C,S,G){let it=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(S.depthTexture);tt.__renderTarget=S;let ht=it?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||ht.width!==S.width||ht.height!==S.height)&&(ht.width=S.width,ht.height=S.height,S.depthTexture.needsUpdate=!0),it?_t(S.depthTexture,0):lt(S.depthTexture,0);let dt=tt.__webglTexture,Q=Te(S),K=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ut=S.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Gi)ft(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,K,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ut,K,dt,0);else if(S.depthTexture.format===$i)ft(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,K,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ut,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qn(C){let S=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),it){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=it}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)_n(S.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?_n(S.__webglFramebuffer[0],C,0):_n(S.__webglFramebuffer,C,0);else if(G){S.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[it]),S.__webglDepthbuffer[it]===void 0)S.__webglDepthbuffer[it]=n.createRenderbuffer(),_i(S.__webglDepthbuffer[it],C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),_i(S.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oi(C,S,G){let it=i.get(C);S!==void 0&&Se(it.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&qn(C)}function ai(C){let S=C.texture,G=i.get(C),it=i.get(S);C.addEventListener("dispose",O),I(C);let tt=C.textures,ht=C.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=S.version,o.memory.textures++),ht){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let K=0;K<S.mipmaps.length;K++)G.__webglFramebuffer[Q][K]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Q=0,K=tt.length;Q<K;Q++){let ut=i.get(tt[Q]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ft(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){let K=tt[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let ut=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),L=b(K.internalFormat,ut,Tt,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),J=Te(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),_i(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),pe(n.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Se(G.__webglFramebuffer[Q][K],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,K);else Se(G.__webglFramebuffer[Q],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,K=tt.length;Q<K;Q++){let ut=tt[Q],Tt=i.get(ut),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,Tt.__webglTexture),pe(L,ut),Se(G.__webglFramebuffer,C,ut,n.COLOR_ATTACHMENT0+Q,L,0),M(ut)&&y(L)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,it.__webglTexture),pe(Q,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Se(G.__webglFramebuffer[K],C,S,n.COLOR_ATTACHMENT0,Q,K);else Se(G.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,Q,0);M(S)?y(Q):S.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&qn(C)}function k(C){let S=C.textures;for(let G=0,it=S.length;G<it;G++){let tt=S[G];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let ht=A(C),dt=i.get(tt).__webglTexture;e.bindTexture(ht,dt),y(ht),e.unbindTexture()}}}let li=[];function we(C){if(C.samples>0){if(ft(C)===!1){let S=C.textures,G=C.width,it=C.height,tt=n.COLOR_BUFFER_BIT,ht=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(C),Q=S.length>1;if(Q)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let Tt=i.get(S[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,G,it,0,0,G,it,tt,n.NEAREST),l===!0&&(li.length=0,li.push(n.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&li.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,li))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let Tt=i.get(S[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function zt(C,S){let G=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Qo&&G!==ms&&(oe.getTransfer(G)===fe?(it!==Ln||tt!==Vn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",G)),S}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=nt,this.getTextureUnits=xt,this.setTextureUnits=wt,this.setTexture2D=lt,this.setTexture2DArray=St,this.setTexture3D=Ft,this.setTextureCube=_t,this.rebindTextures=oi,this.setupRenderTarget=ai,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=qn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ft,this.dispose=V}function Hy(n,t){function e(i,s=ms){let r,o=oe.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===$u)return n.RGB;if(i===Ln)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===Ec)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===Ta||i===Aa||i===Ea||i===Ca)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Lc||i===Dc||i===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uc||i===Fc||i===Oc||i===Bc||i===kc||i===Ra||i===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uc||i===Fc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ra)return r.COMPRESSED_RG11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vc||i===Gc||i===Hc||i===Wc||i===Xc||i===qc||i===$c||i===Yc||i===Zc||i===Jc||i===jc||i===Qc||i===Kc||i===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$c)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===nh||i===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===Ia||i===oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new en({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Hi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new vf,m={},_=e.getContextAttributes(),M=null,y=null,A=[],b=[],v=new Ut,w=null,I=null,R=new En;R.viewport=new ge;let D=new En;D.viewport=new ge;let O=[R,D],N=new yc,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let lt=A[X];return lt===void 0&&(lt=new lo,A[X]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(X){let lt=A[X];return lt===void 0&&(lt=new lo,A[X]=lt),lt.getGripSpace()},this.getHand=function(X){let lt=A[X];return lt===void 0&&(lt=new lo,A[X]=lt),lt.getHandSpace()};function Z(X){let lt=b.indexOf(X.inputSource);if(lt===-1)return;let St=A[lt];St!==void 0&&(St.update(X.inputSource,X.frame,c||o),St.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",et);for(let X=0;X<A.length;X++){let lt=b[X];lt!==null&&(b[X]=null,A[X].disconnect(lt))}B=null,V=null,p.reset();for(let X in m)delete m[X];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,y=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ft=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?$i:Gi,Ft=_.stencil?pr:Ci);let $t={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Jn(u.textureWidth,u.textureHeight,{format:Ln,type:Vn,depthTexture:new ds(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Jn(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(X){for(let lt=0;lt<X.removed.length;lt++){let St=X.removed[lt],Ft=b.indexOf(St);Ft>=0&&(b[Ft]=null,A[Ft].disconnect(St))}for(let lt=0;lt<X.added.length;lt++){let St=X.added[lt],Ft=b.indexOf(St);if(Ft===-1){for(let $t=0;$t<A.length;$t++)if($t>=b.length){b.push(St),Ft=$t;break}else if(b[$t]===null){b[$t]=St,Ft=$t;break}if(Ft===-1)break}let _t=A[Ft];_t&&_t.connect(St)}}function Y(X,lt){lt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(lt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let lt=X.near,St=X.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),N.near=D.near=R.near=lt,N.far=D.far=R.far=St,(B!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,V=N.far),N.layers.mask=X.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ft=X.parent,_t=N.cameras;Y(N,Ft);for(let $t=0;$t<_t.length;$t++)Y(_t[$t],Ft);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),nt(X,N,Ft)};function nt(X,lt,St){St===null?X.matrix.copy(lt.matrixWorld):(X.matrix.copy(St.matrixWorld),X.matrix.invert(),X.matrix.multiply(lt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(lt.projectionMatrix),X.projectionMatrixInverse.copy(lt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ec*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(X){return m[X]};let xt=null;function wt(X,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ft=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Ft=!0);for(let kt=0;kt<St.length;kt++){let pe=St[kt],be=null;if(d!==null)be=d.getViewport(pe);else{let xn=f.getViewSubImage(u,pe);be=xn.viewport,kt===0&&(t.setRenderTargetTextures(y,xn.colorTexture,xn.depthStencilTexture),t.setRenderTarget(y))}let se=O[kt];se===void 0&&(se=new En,se.layers.enable(kt),se.viewport=new ge,O[kt]=se),se.matrix.fromArray(pe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(pe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(be.x,be.y,be.width,be.height),kt===0&&(N.matrix.copy(se.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ft===!0&&N.cameras.push(se)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let kt=f.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let kt=0;kt<St.length;kt++){let pe=St[kt].camera;if(pe){let be=m[pe];be||(be=new ha,m[pe]=be);let se=f.getCameraImage(pe);be.sourceTexture=se}}}}for(let St=0;St<A.length;St++){let Ft=b[St],_t=A[St];Ft!==null&&_t!==void 0&&_t.update(Ft,lt,c||o)}xt&&xt(X,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let at=new U0;at.setAnimationLoop(wt),this.setAnimationLoop=function(X){xt=X},this.dispose=function(){}}},qy=new te,X0=new Xt;X0.set(-1,0,0,0,1,0,0,0,1);function $y(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,tf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(X0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yy(n,t,e,i){let s={},r={};function o(_,M){let y=M.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let A=M.program;i.updateUBOMapping(_,A);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=n.createBuffer(),y=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,v=y.length;b<v;b++){let w=y[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],b,I,A);else h(w,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,y,A){if(u(_,M,y,A)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let I=0;I<v.length;I++){let R=v[I],D=x(R,!0);f(R,_.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function u(_,M,y,A){let b=_.value,v=M+"_"+y;if(Array.isArray(b)){A[v]===void 0&&(A[v]=[]);let w=A[v],I=!1;for(let R=0;R<b.length;R++)d(b[R],w,R)===!0&&(I=!0);return I}return d(b,A,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let A=M[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let M=_.uniforms,y=0,A=16;for(let v=0,w=M.length;v<w;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,D=I.length;R<D;R++){let O=I[R],N=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(M[v])||Array.isArray(O.value),V=y;for(let q=0,et=N.length;q<et;q++){let Y=N[q],nt=x(Y,B),xt=y%A,wt=xt%nt.boundary,at=xt+wt;y+=wt,at!==0&&A-at<nt.storage&&(y+=A-at),q===0&&(V=y),y+=nt.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((y-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let b=y%A;return b>0&&(y+=A-b),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var Zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function Jy(){return Yi===null&&(Yi=new us(Zy,16,16,Xs,Ri),Yi.name="DFG_LUT",Yi.minFilter=tn,Yi.magFilter=tn,Yi.wrapS=zi,Yi.wrapT=zi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var mh=class{constructor(t={}){let{canvas:e=a0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Vn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=d,p=new Set([Ic,Rc,Cc]),m=new Set([Vn,Ci,go,pr,Tc,Ac]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,v=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,N=null,B=null,V=null;this._outputColorSpace=Zn;let Z=0,q=0,et=null,Y=-1,nt=null,xt=new ge,wt=new ge,at=null,X=new Rt(0),lt=0,St=e.width,Ft=e.height,_t=1,$t=null,Xe=null,kt=new ge(0,0,St,Ft),pe=new ge(0,0,St,Ft),be=!1,se=new Ns,xn=new rc,De=!1,ri=!1,Se=new te,_i=new P,_n=new ge,qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oi=!1;function ai(){return et===null?_t:1}let k=i;function li(T,F){return e.getContext(T,F)}let we,Te,ft,Qe,zt,qt,C,S,G,it,tt,ht,dt,Q,K,ut,Tt,L,J,st,ct,gt,yt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){let F="webgl2";if(k=li(F,T),k===null)throw li(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Bt("WebGLRenderer: "+T.message),T}function Vt(){we=new av(k),we.init(),ct=new Hy(k,we),Te=new J_(k,we,t,ct),ft=new Vy(k,we),Te.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),N=k.createFramebuffer(),B=k.createFramebuffer(),V=k.createFramebuffer(),Qe=new hv(k),zt=new Ey,qt=new Gy(k,we,ft,zt,Te,ct,Qe),C=new ov(R),S=new cx(k),gt=new Y_(k,S),G=new lv(k,S,Qe,gt),it=new fv(k,G,S,gt,Qe),L=new uv(k,Te,qt),K=new j_(zt),tt=new Ay(R,C,we,Te,gt,K),ht=new $y(R,zt),dt=new Ry,Q=new Uy(we),Tt=new $_(R,C,ft,it,g,l),ut=new zy(R,it,Te),yt=new Yy(k,Qe,Te,ft),J=new Z_(k,we,Qe),st=new cv(k,we,Qe),Qe.programs=tt.programs,R.capabilities=Te,R.extensions=we,R.properties=zt,R.renderLists=dt,R.shadowMap=ut,R.state=ft,R.info=Qe}x!==Vn&&(I=new pv(x,e.width,e.height,a,s,r));let rt=new yf(R,k);this.xr=rt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T===void 0||T===_t||(_t=T,this.setSize(St,Ft,!1))},this.getSize=function(T){return T.set(St,Ft)},this.setSize=function(T,F,$=!0){if(rt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Ft=F,e.width=Math.floor(T*_t),e.height=Math.floor(F*_t),$===!0&&(e.style.width=T+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(St*_t,Ft*_t).floor()},this.setDrawingBufferSize=function(T,F,$){St=T,Ft=F,_t=$,e.width=Math.floor(T*$),e.height=Math.floor(F*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===Vn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(xt)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,F,$,H){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,F,$,H),ft.viewport(xt.copy(kt).multiplyScalar(ai()).round())},this.getScissor=function(T){return T.copy(pe)},this.setScissor=function(T,F,$,H){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,F,$,H),ft.scissor(wt.copy(pe).multiplyScalar(ai()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(T){ft.setScissorTest(be=T)},this.setOpaqueSort=function(T){$t=T},this.setTransparentSort=function(T){Xe=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,$=!0){let H=0;if(T){let W=!1;if(et!==null){let pt=et.texture.format;W=p.has(pt)}if(W){let pt=et.texture.type,At=m.has(pt),mt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Nt=mt.r,Ht=mt.g,re=mt.b;At?(_[0]=Nt,_[1]=Ht,_[2]=re,_[3]=bt,k.clearBufferuiv(k.COLOR,0,_)):(M[0]=Nt,M[1]=Ht,M[2]=re,M[3]=bt,k.clearBufferiv(k.COLOR,0,M))}else H|=k.COLOR_BUFFER_BIT}F&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),I!==null&&I.dispose(),Tt.dispose(),dt.dispose(),Q.dispose(),qt.dispose(),zt.dispose(),C.dispose(),it.dispose(),G.dispose(),gt.dispose(),yt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Gd),rt.removeEventListener("sessionend",Hd),ir.stop()};function Yt(T){T.preventDefault(),Qu("WebGLRenderer: Context Lost."),D=!0}function Pt(){Qu("WebGLRenderer: Context Restored."),D=!1;let T=Qe.autoReset,F=ut.enabled,$=ut.autoUpdate,H=ut.needsUpdate,W=ut.type;Vt(),Qe.autoReset=T,ut.enabled=F,ut.autoUpdate=$,ut.needsUpdate=H,ut.type=W}function Mt(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){let F=T.target;F.removeEventListener("dispose",Jt),qe(F)}function qe(T){vi(T),zt.remove(T)}function vi(T){let F=zt.get(T).programs;F!==void 0&&(F.forEach(function($){tt.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,$,H,W,pt){F===null&&(F=qn);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,mt=_g(T,F,$,H,W);ft.setMaterial(H,At);let bt=$.index,Nt=1;if(H.wireframe===!0){if(bt=G.getWireframeAttribute($),bt===void 0)return;Nt=2}let Ht=$.drawRange,re=$.attributes.position,Ct=Ht.start*Nt,ee=(Ht.start+Ht.count)*Nt;pt!==null&&(Ct=Math.max(Ct,pt.start*Nt),ee=Math.min(ee,(pt.start+pt.count)*Nt)),bt!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,bt.count)):re!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,re.count));let Ne=ee-Ct;if(Ne<0||Ne===1/0)return;gt.setup(W,H,mt,$,bt);let _e,xe=J;if(bt!==null&&(_e=S.get(bt),xe=st,xe.setIndex(_e)),W.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*ai()),xe.setMode(k.LINES)):xe.setMode(k.TRIANGLES);else if(W.isLine){let Sn=H.linewidth;Sn===void 0&&(Sn=1),ft.setLineWidth(Sn*ai()),W.isLineSegments?xe.setMode(k.LINES):W.isLineLoop?xe.setMode(k.LINE_LOOP):xe.setMode(k.LINE_STRIP)}else W.isPoints?xe.setMode(k.POINTS):W.isSprite&&xe.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(we.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Sn=W._multiDrawStarts,Et=W._multiDrawCounts,In=W._multiDrawCount,ue=bt?S.get(bt).bytesPerElement:1,sr=zt.get(H).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)sr.setValue(k,"_gl_DrawID",wn),xe.render(Sn[wn]/ue,Et[wn])}else if(W.isInstancedMesh)xe.renderInstances(Ct,Ne,W.count);else if($.isInstancedBufferGeometry){let Sn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Et=Math.min($.instanceCount,Sn);xe.renderInstances(Ct,Ne,Et)}else xe.render(Ct,Ne)};function Vd(T,F,$,H){O!==null&&T.isNodeMaterial&&O.setObject(H,T),De===!0&&K.setState(T,$,!1),T.transparent===!0&&T.side===fi&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Wo(T,F,H),T.side=Gs,T.needsUpdate=!0,Wo(T,F,H),T.side=fi):Wo(T,F,H)}this.compile=function(T,F,$=null){$===null&&($=T),O!==null&&O.renderStart(T,F,$),b=Q.get($),b.init(F),w.push(b),$.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),ri=this.localClippingEnabled,De=K.init(this.clippingPlanes,ri),De===!0&&K.setGlobalState(this.clippingPlanes,F),O!==null&&ut.render(b.state.shadowsArray,$,F);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let mt=pt[At];Vd(mt,$,F,W),H.add(mt)}else Vd(pt,$,F,W),H.add(pt)}),b=w.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(T,F,$=null){let H=this.compile(T,F,$);return new Promise(W=>{function pt(){if(H.forEach(function(At){let bt=zt.get(At).currentProgram;(bt===void 0||bt.isReady())&&H.delete(At)}),H.size===0){W(T);return}setTimeout(pt,10)}we.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Yh=null;function gg(T){Yh&&Yh(T)}function Gd(){ir.stop()}function Hd(){ir.start()}let ir=new U0;ir.setAnimationLoop(gg),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(T){Yh=T,rt.setAnimationLoop(T),T===null?ir.stop():ir.start()},rt.addEventListener("sessionstart",Gd),rt.addEventListener("sessionend",Hd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(T,F);let $=rt.enabled===!0&&rt.isPresenting===!0,H=I!==null&&(et===null||$)&&I.begin(R,et);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,et),b=Q.get(T,w.length),b.init(F),b.state.textureUnits=qt.getTextureUnits(),w.push(b),Se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?xn.setFromArrayCamera(F):se.setFromProjectionMatrix(Se,hi,F.reversedDepth),ri=this.localClippingEnabled,De=K.init(this.clippingPlanes,ri),A=dt.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Zh(At,F,-1/0,R.sortObjects)}Zh(T,F,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort($t,Xe),oi=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,oi&&Tt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),De===!0&&K.beginShadows();let W=b.state.shadowsArray;if(ut.render(W,T,F),De===!0&&K.endShadows(),(H&&I.hasRenderPass())===!1){let At=A.opaque,mt=A.transmissive;if(b.setupLights(),F.isArrayCamera){let bt=F.cameras;if(mt.length>0)for(let Nt=0,Ht=bt.length;Nt<Ht;Nt++){let re=bt[Nt];Xd(At,mt,T,re)}oi&&Tt.render(T);for(let Nt=0,Ht=bt.length;Nt<Ht;Nt++){let re=bt[Nt];Wd(A,T,re,re.viewport)}}else mt.length>0&&Xd(At,mt,T,F),oi&&Tt.render(T),Wd(A,T,F)}et!==null&&q===0&&(qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et)),H&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),gt.resetDefaultState(),Y=-1,nt=null,w.pop(),w.length>0?(b=w[w.length-1],qt.setTextureUnits(b.state.textureUnits),De===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,O!==null&&O.renderEnd()};function Zh(T,F,$,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let At=F.isArrayCamera?xn:se;if(!T.frustumCulled||T.intersectsFrustum(At)){H&&_n.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let mt=it.update(T),bt=T.material;bt.visible&&A.push(T,mt,bt,$,_n.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let At=F.isArrayCamera?xn:se;if(!T.frustumCulled||T.intersectsFrustum(At)){let mt=it.update(T),bt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_n.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),_n.copy(mt.boundingSphere.center)),_n.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(bt)){let Nt=mt.groups;for(let Ht=0,re=Nt.length;Ht<re;Ht++){let Ct=Nt[Ht],ee=bt[Ct.materialIndex];ee&&ee.visible&&A.push(T,mt,ee,$,_n.z,Ct,F)}}else bt.visible&&A.push(T,mt,bt,$,_n.z,null,F)}}}let pt=T.children;for(let At=0,mt=pt.length;At<mt;At++)Zh(pt[At],F,$,H)}function Wd(T,F,$,H){let{opaque:W,transmissive:pt,transparent:At}=T;b.setupLightsView($),De===!0&&K.setGlobalState(R.clippingPlanes,$),H&&ft.viewport(xt.copy(H)),W.length>0&&ml(W,F,$),pt.length>0&&ml(pt,F,$),At.length>0&&ml(At,F,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Xd(T,F,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ct=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Jn(1,1,{generateMipmaps:!0,type:Ct?Ri:Vn,minFilter:Ei,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let pt=b.state.transmissionRenderTarget[H.id],At=H.viewport||xt;pt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),bt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(X),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),oi&&Tt.render($);let Ht=R.toneMapping;R.toneMapping=qi;let re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),De===!0&&K.setGlobalState(R.clippingPlanes,H),ml(T,$,H),qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt),we.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,Ne=F.length;ee<Ne;ee++){let _e=F[ee],{object:xe,geometry:Sn,material:Et,group:In}=_e;if(Et.side===fi&&xe.layers.test(H.layers)){let ue=Et.side;Et.side=vn,Et.needsUpdate=!0,qd(xe,$,H,Sn,Et,In),Et.side=ue,Et.needsUpdate=!0,Ct=!0}}Ct===!0&&(qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,bt,Nt),R.setClearColor(X,lt),re!==void 0&&(H.viewport=re),R.toneMapping=Ht}function ml(T,F,$){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,pt=T.length;W<pt;W++){let At=T[W],{object:mt,geometry:bt,group:Nt}=At,Ht=At.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),mt.layers.test($.layers)&&qd(mt,F,$,bt,Ht,Nt)}}function qd(T,F,$,H,W,pt){O!==null&&W.isNodeMaterial&&O.setObject(T,W),T.onBeforeRender(R,F,$,H,W,pt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,F,$,H,T,pt),W.transparent===!0&&W.side===fi&&W.forceSinglePass===!1?(W.side=vn,W.needsUpdate=!0,R.renderBufferDirect($,F,H,W,T,pt),W.side=Gs,W.needsUpdate=!0,R.renderBufferDirect($,F,H,W,T,pt),W.side=fi):R.renderBufferDirect($,F,H,W,T,pt),T.onAfterRender(R,F,$,H,W,pt)}function $d(T){let F=0;for(let $ of T)$.texture!==null&&F++;return F}function Wo(T,F,$){F.isScene!==!0&&(F=qn);let H=zt.get(T),W=b.state.lights,pt=b.state.shadowsArray,At=W.state.version,mt=tt.getParameters(T,W.state,pt,F,$,b.state.lightProbeGridArray),bt=tt.getProgramCacheKey(mt),Nt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Jt),Nt=new Map,H.programs=Nt,H.programVariants=new Map);let re=Nt.get(bt);if(re!==void 0){if(H.currentProgram===re&&H.lightsStateVersion===At)return Zd(T,mt),re}else mt.uniforms=tt.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,$,mt),T.onBeforeCompile(mt,R),re=tt.acquireProgram(mt,bt),Nt.set(bt,re),H.uniforms=mt.uniforms;let Ct=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=K.uniform),Zd(T,mt),H.needsLights=yg(T),H.lightsStateVersion=At,H.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=$d(b.state.lightProbeGridArray),H.currentProgram=re,H.uniformsList=null,re}function xg(T,F,$,H,W){let pt=zt.get(T),At=pt.currentProgram.id+","+H+","+W,mt=pt.programVariants.get(At);return mt===void 0?(mt=Wo(T,F,$),pt.programVariants.set(At,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=H,pt.toneMapping=W),mt}function Yd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=_o.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Zd(T,F){let $=zt.get(T);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function _g(T,F,$,H,W){F.isScene!==!0&&(F=qn),qt.resetTextureUnits();let pt=F.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,mt=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:oe.workingColorSpace,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Nt=C.get(H.envMap||At,bt),Ht=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,re=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!$.morphAttributes.position,ee=!!$.morphAttributes.normal,Ne=!!$.morphAttributes.color,_e=qi;H.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(_e=R.toneMapping);let xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Sn=xe!==void 0?xe.length:0,Et=zt.get(H),In=b.state.lights;if(De===!0&&(ri===!0||T!==nt)){let ve=T===nt&&H.id===Y;K.setState(H,T,ve)}let ue=!1,sr=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==In.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==Nt||H.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==Ht||Et.vertexTangents!==re||Et.morphTargets!==Ct||Et.morphNormals!==ee||Et.morphColors!==Ne||Et.morphTargetsCount!==Sn||Et.numLightProbeGrids!==$d(b.state.lightProbeGridArray)?ue=!0:(Et.outputColorSpace!==mt||Et.toneMapping!==_e)&&(sr=!0):(ue=!0,Et.__version=H.version);let wn=Et.currentProgram;(ue===!0||sr===!0)&&(wn=sr===!0?xg(H,F,W,mt,_e):Wo(H,F,W),O&&H.isNodeMaterial&&O.onUpdateProgram(H,wn,Et));let gl=!1,Ts=!1,rr=!1,ce=wn.getUniforms(),an=Et.uniforms;if(ft.useProgram(wn.program)&&(gl=!0,Ts=!0,rr=!0),H.id!==Y&&(Y=H.id,Ts=!0),gl||nt!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(k,"projectionMatrix",T.projectionMatrix),ce.setValue(k,"viewMatrix",T.matrixWorldInverse);let Ke=ce.map.cameraPosition;Ke!==void 0&&Ke.setValue(k,_i.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&ce.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,Ts=!0,rr=!0)}if(Et.needsLights&&(In.state.sunShadowMap.length>0&&ce.setValue(k,"sunShadowMap",In.state.sunShadowMap,qt),In.state.directionalShadowMap.length>0&&ce.setValue(k,"directionalShadowMap",In.state.directionalShadowMap,qt),In.state.spotShadowMap.length>0&&ce.setValue(k,"spotShadowMap",In.state.spotShadowMap,qt),In.state.pointShadowMap.length>0&&ce.setValue(k,"pointShadowMap",In.state.pointShadowMap,qt)),W.isSkinnedMesh){ce.setOptional(k,W,"bindMatrix"),ce.setOptional(k,W,"bindMatrixInverse");let ve=W.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ce.setValue(k,"boneTexture",ve.boneTexture,qt))}W.isBatchedMesh&&(ce.setOptional(k,W,"batchingTexture"),ce.setValue(k,"batchingTexture",W._matricesTexture,qt),ce.setOptional(k,W,"batchingIdTexture"),ce.setValue(k,"batchingIdTexture",W._indirectTexture,qt),ce.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&ce.setValue(k,"batchingColorTexture",W._colorsTexture,qt));let yi=$.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&L.update(W,$,wn),(Ts||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,ce.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Jy()),Ts){if(ce.setValue(k,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&vg(an,rr),pt&&H.fog===!0&&ht.refreshFogUniforms(an,pt),ht.refreshMaterialUniforms(an,H,_t,Ft,b.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ve=y,Ke=0;for(let Oi of b.state.lightProbeGridArray)Oi.texture!==null&&(ve.textures[Ke]=Oi.texture,ve.min[Ke]=Oi.boundingBox.min,ve.max[Ke]=Oi.boundingBox.max,ve.resolution[Ke]=Oi.resolution,ve.intensity[Ke]=Oi.intensity,Ke++);for(let Oi in ve)ve[Oi].length=Ke;an.probesSH.value=ve.textures,an.probesMin.value=ve.min,an.probesMax.value=ve.max,an.probesResolution.value=ve.resolution,an.probesIntensity.value=ve.intensity}_o.upload(k,Yd(Et),an,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_o.upload(k,Yd(Et),an,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(k,"center",W.center),ce.setValue(k,"modelViewMatrix",W.modelViewMatrix),ce.setValue(k,"normalMatrix",W.normalMatrix),ce.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let ve=H.uniformsGroups;for(let Ke=0,Oi=ve.length;Ke<Oi;Ke++){let jd=ve[Ke];yt.update(jd,wn),yt.bind(jd,wn)}}return wn}function vg(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function yg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(T,F,$){let H=zt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=F,zt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let $=zt.get(T);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,$=0){et=T,Z=F,q=$;let H=null,W=!1,pt=!1;if(T){let mt=zt.get(T);if(mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(k.FRAMEBUFFER,mt.__webglFramebuffer),xt.copy(T.viewport),wt.copy(T.scissor),at=T.scissorTest,ft.viewport(xt),ft.scissor(wt),ft.setScissorTest(at),Y=-1;return}else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(T);else if(mt.__hasExternalTextures)qt.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(mt.__boundDepthTexture!==Ht){if(Ht!==null&&zt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(T)}}let bt=T.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let Nt=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?H=Nt[F][$]:H=Nt[F],W=!0):T.samples>0&&qt.useMultisampledRTT(T)===!1?H=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[$]:H=Nt,xt.copy(T.viewport),wt.copy(T.scissor),at=T.scissorTest}else xt.copy(kt).multiplyScalar(_t).round(),wt.copy(pe).multiplyScalar(_t).round(),at=be;if($!==0&&(H=N),ft.bindFramebuffer(k.FRAMEBUFFER,H)&&ft.drawBuffers(T,H),ft.viewport(xt),ft.scissor(wt),ft.setScissorTest(at),W){let mt=zt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,mt.__webglTexture,$)}else if(pt){let mt=F;for(let bt=0;bt<T.textures.length;bt++){let Nt=zt.get(T.textures[bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+bt,Nt.__webglTexture,$,mt)}}else if(T!==null&&$!==0){let mt=zt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,$)}Y=-1};function Jd(T){let F=zt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Te.textureFormatReadable(T.format),F.__typeReadable=Te.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,$,H,W,pt,At,mt=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt){let Nt=ft.getBoundFramebuffer(k.READ_FRAMEBUFFER);ft.bindFramebuffer(k.READ_FRAMEBUFFER,bt);try{let Ht=T.textures[mt],re=Ht.format,Ct=Ht.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);let ee=Jd(Ht);if(ee.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&$>=0&&$<=T.height-W&&k.readPixels(F,$,H,W,ct.convert(re),ct.convert(Ct),pt)}finally{ft.bindFramebuffer(k.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,F,$,H,W,pt,At,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt)if(F>=0&&F<=T.width-H&&$>=0&&$<=T.height-W){let Nt=ft.getBoundFramebuffer(k.READ_FRAMEBUFFER);ft.bindFramebuffer(k.READ_FRAMEBUFFER,bt);let Ht=T.textures[mt],re=Ht.format,Ct=Ht.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);let ee=Jd(Ht);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.bufferData(k.PIXEL_PACK_BUFFER,pt.byteLength,k.STREAM_READ),k.readPixels(F,$,H,W,ct.convert(re),ct.convert(Ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(k.READ_FRAMEBUFFER,Nt);let _e=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await c0(k,_e,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ne),k.deleteSync(_e),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,$=0){let H=Math.pow(2,-$),W=Math.floor(T.image.width*H),pt=Math.floor(T.image.height*H),At=F!==null?F.x:0,mt=F!==null?F.y:0;qt.setTexture2D(T,0),ft.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,At,mt,W,pt),ft.unbindTexture()},this.copyTextureToTexture=function(T,F,$=null,H=null,W=0,pt=0){let At,mt,bt,Nt,Ht,re,Ct,ee,Ne,_e=T.isCompressedTexture?T.mipmaps[pt]:T.image;if($!==null)At=$.max.x-$.min.x,mt=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Nt=$.min.x,Ht=$.min.y,re=$.isBox3?$.min.z:0;else{let ce=Math.pow(2,-W);At=Math.floor(T.width*ce),mt=Math.floor(T.height*ce),T.isDataArrayTexture?bt=_e.depth:T.isData3DTexture?bt=Math.floor(_e.depth*ce):bt=1,Nt=0,Ht=0,re=0}H!==null?(Ct=H.x,ee=H.y,Ne=H.z):(Ct=0,ee=0,Ne=0);let xe=ct.convert(F.format),Sn=ct.convert(F.type),Et;F.isData3DTexture?(qt.setTexture3D(F,0),Et=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qt.setTexture2DArray(F,0),Et=k.TEXTURE_2D_ARRAY):(qt.setTexture2D(F,0),Et=k.TEXTURE_2D),ft.activeTexture(k.TEXTURE0),ft.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),ft.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ft.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let In=ft.getParameter(k.UNPACK_ROW_LENGTH),ue=ft.getParameter(k.UNPACK_IMAGE_HEIGHT),sr=ft.getParameter(k.UNPACK_SKIP_PIXELS),wn=ft.getParameter(k.UNPACK_SKIP_ROWS),gl=ft.getParameter(k.UNPACK_SKIP_IMAGES);ft.pixelStorei(k.UNPACK_ROW_LENGTH,_e.width),ft.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e.height),ft.pixelStorei(k.UNPACK_SKIP_PIXELS,Nt),ft.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),ft.pixelStorei(k.UNPACK_SKIP_IMAGES,re);let Ts=T.isDataArrayTexture||T.isData3DTexture,rr=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let ce=zt.get(T),an=zt.get(F),yi=zt.get(ce.__renderTarget),ve=zt.get(an.__renderTarget);ft.bindFramebuffer(k.READ_FRAMEBUFFER,yi.__webglFramebuffer),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ke=0;Ke<bt;Ke++)Ts&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,W,re+Ke),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,pt,Ne+Ke)),k.blitFramebuffer(Nt,Ht,Nt+At,Ht+mt,Ct,ee,Ct+At,ee+mt,k.DEPTH_BUFFER_BIT,k.NEAREST);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||zt.has(T)){let ce=zt.get(T),an=zt.get(F);ft.bindFramebuffer(k.READ_FRAMEBUFFER,B),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let yi=0;yi<bt;yi++)Ts?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.__webglTexture,W,re+yi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ce.__webglTexture,W),rr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,pt,Ne+yi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,pt),W!==0?k.blitFramebuffer(Nt,Ht,Nt+At,Ht+mt,Ct,ee,Ct+At,ee+mt,k.COLOR_BUFFER_BIT,k.NEAREST):rr?k.copyTexSubImage3D(Et,pt,Ct,ee,Ne+yi,Nt,Ht,At,mt):k.copyTexSubImage2D(Et,pt,Ct,ee,Nt,Ht,At,mt);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else rr?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Et,pt,Ct,ee,Ne,At,mt,bt,xe,Sn,_e.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,pt,Ct,ee,Ne,_e.width,_e.height,bt,xe,_e.data):k.texSubImage3D(Et,pt,Ct,ee,Ne,At,mt,bt,xe,Sn,_e):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pt,Ct,ee,At,mt,xe,Sn,_e.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pt,Ct,ee,_e.width,_e.height,xe,_e.data):k.texSubImage2D(k.TEXTURE_2D,pt,Ct,ee,At,mt,xe,Sn,_e);ft.pixelStorei(k.UNPACK_ROW_LENGTH,In),ft.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue),ft.pixelStorei(k.UNPACK_SKIP_PIXELS,sr),ft.pixelStorei(k.UNPACK_SKIP_ROWS,wn),ft.pixelStorei(k.UNPACK_SKIP_IMAGES,gl),pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Et),ft.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qt.setTextureCube(T,0):T.isData3DTexture?qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qt.setTexture2DArray(T,0):qt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){Z=0,q=0,et=null,ft.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ji=Math.PI*2,Z0={wood:0,clay:1,stone:2,metal:3,crystal:4,cloth:5,lamp:6,thatch:7};function gs(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var gr=class{constructor(){this.p=[],this.n=[],this.b=[],this.x=[]}tri(t,e,i,s,r=[0,1,0,0]){if(!s){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];s=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]]}let o=Math.hypot(...s)||1;for(let a of[t,e,i])this.p.push(a[0],a[1],a[2]),this.b.push(a[3]||0,a[4]||0,a[5]||0),this.n.push(s[0]/o,s[1]/o,s[2]/o),this.x.push(...r)}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}geo(){let t=new ze,e=(i,s,r)=>t.setAttribute(i,new jt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("aB",this.b,3),e("aX",this.x,4),t}};function bf(n){let t=new gr,e=[n,1,0,0],i=[n,1.22,0,0],s=.5,r=(o,a)=>[o[0]*s,o[1]*s,o[2]*s,...[0,1,2].map(l=>l===a?0:-o[l])];for(let o=0;o<3;o++)for(let a of[-1,1]){let l=(o+1)%3,c=(o+2)%3,h=(d,g)=>{let x=[0,0,0];return x[o]=a,x[l]=d,x[c]=g,r(x,o)},f=[0,0,0];f[o]=a;let u=[h(-1,-1),h(1,-1),h(1,1),h(-1,1)];a<0&&u.reverse(),t.quad(...u,f,e);for(let d of[-1,1]){let g=(m,_)=>{let M=[0,0,0];return M[o]=a,M[l]=d,M[c]=m,r(M,_)},x=[0,0,0];x[o]=a,x[l]=d;let p=[g(-1,o),g(-1,l),g(1,l),g(1,o)];a*d<0&&p.reverse(),t.quad(...p,x,i)}}for(let o of[-1,1])for(let a of[-1,1])for(let l of[-1,1]){let c=[o,a,l],h=[r(c,0),r(c,1),r(c,2)];o*a*l<0&&h.reverse(),t.tri(...h,c,i)}return t.geo()}function di(n,t,{smooth:e=!1,off:i=0,wob:s=0,seed:r=3}={}){let o=new gr,a=gs(r),l=Array.from({length:t},()=>1+(a()-.5)*s),c=(h,f)=>{let u=(f+i)/t*Ji,d=n[h][0]*l[f%t];return[Math.sin(u)*d,n[h][1],Math.cos(u)*d]};for(let h=0;h<n.length-1;h++)for(let f=0;f<t;f++){let u=c(h,f),d=c(h,f+1),g=c(h+1,f+1),x=c(h+1,f),p=[0,n[h][2]??1,n[h][3]||0,0];n[h][0]>1e-4&&o.tri(u,d,g,null,p),n[h+1][0]>1e-4&&o.tri(u,g,x,null,p)}return o.geo()}function q0(n,t=.24,e=1){let i=new Us(.5,e),s=i.attributes.position,r=gs(n),o={},a=new gr,l=[];for(let c=0;c<s.count;c++){let h=[s.getX(c),s.getY(c),s.getZ(c)].map(u=>u.toFixed(2)).join(),f=o[h]||(o[h]=1-r()*t);l.push([s.getX(c)*f,s.getY(c)*f,s.getZ(c)*f])}for(let c=0;c<l.length;c+=3)a.tri(l[c],l[c+1],l[c+2]);return a.geo()}function jy(){let n=new gr,t=7;for(let e=0;e<t;e++){let i=e/t-.5,s=(e+1)/t-.5,r=[0,1,0,1];for(let o of[1,-1]){let a=[[i,-.5,0],[s,-.5,0],[s,.5,0],[i,.5,0]];o<0&&a.reverse(),n.quad(...a,[0,0,o],r)}}return n.geo()}var J0={box:()=>bf(.016),block:()=>bf(.05),log:()=>di([[0,-.5,1.45],[.44,-.5,1.3],[.5,-.485],[.5,.485],[.44,.5,1.3],[0,.5]].map((n,t)=>t===3?[.5,.485,1.3]:n),10,{wob:.07}),stake:()=>di([[0,-.5,1.3],[.5,-.5],[.48,.34,1.45],[0,.5]],9,{wob:.08}),barrel:()=>di([[0,-.5,.8],[.4,-.5],[.47,-.27,.45],[.49,-.2],[.5,0],[.49,.2,.45],[.47,.27],[.4,.5,.55],[.36,.5,.55],[.35,.46,1.15],[0,.46]],12),keg:()=>di([[0,-.5,.3],[.42,-.5,.3],[.47,-.34,.5],[.48,-.3,1.5,1],[.49,-.18,1.5,1],[.5,-.15,.55],[.5,.12,.5],[.49,.15,1.5,1],[.48,.27,1.5,1],[.46,.31,.45],[.4,.42,.3],[.12,.42,.3],[.1,.5,2.2,1],[0,.5]],12),jar:()=>di([[0,-.5,.8],[.26,-.5],[.43,-.26],[.5,0,1.18],[.46,.16,.8],[.36,.27],[.23,.36],[.25,.46,1.2],[.29,.5,.5],[.19,.46,.3],[0,.3]],13),cone:()=>di([[0,-.5,.7],[.5,-.5],[.48,-.42],[.02,.5],[0,.5]],10,{wob:.03}),dome:()=>di([[0,-.5,.8],[.5,-.5],[.49,-.2],[.43,.12],[.31,.35],[.15,.47],[0,.5]],14),drum:()=>di([[0,-.5,.8],[.5,-.5,1.2],[.5,-.4,.7],[.47,-.38],[.47,.38,.7],[.5,.4,1.2],[.5,.5,1.1],[0,.5]],18),hex:()=>di([[0,-.5,.85],[.54,-.5],[.577,-.42],[.577,.4,1.2],[.53,.5],[0,.5]],6,{off:.5}),crystal:()=>di([[0,-.5,.8],[.3,-.44,.8],[.5,.1,1.1],[.36,.3,1.35],[0,.5]],6,{wob:.22}),stone:()=>q0(5),ball:()=>di([[0,-.5,.8],[.19,-.462,.9],[.354,-.354],[.462,-.19],[.497,-.07,.55],[.497,.07,.55],[.462,.19],[.354,.354],[.19,.462,1.15],[.09,.5,1.3],[0,.5]],14),lamp:()=>di([[0,-.5,.25],[.42,-.5,.25],[.42,-.4,.25],[.34,-.38,1.5,1],[.4,.1,1.5,1],[.34,.24,.25],[.5,.26,.25],[.12,.46,.25],[.1,.5,.25],[0,.5]],8),flag:jy,shard:()=>q0(11,.45,0),splint:()=>{let n=new gr,t=[-.5,-.42,-.4],e=[.5,-.5,-.3],i=[.35,-.3,.5],s=[-.4,.5,.1],r=[.3,.42,-.05];return n.tri(t,i,e),n.tri(t,e,r),n.tri(t,r,s),n.tri(e,i,r),n.tri(i,t,s),n.tri(i,s,r),n.geo()}};function j0(n=256){let t=gs(77),e=new Uint8Array(n*n*4),i=d=>{let g=Float32Array.from({length:d*d},()=>t());return(x,p)=>{x*=d,p*=d;let m=Math.floor(x),_=Math.floor(p),M=x-m,y=p-_;M=M*M*(3-2*M),y=y*y*(3-2*y);let A=(b,v)=>g[(v%d+d)%d*d+(b%d+d)%d];return(A(m,_)*(1-M)+A(m+1,_)*M)*(1-y)+(A(m,_+1)*(1-M)+A(m+1,_+1)*M)*y}},s=i(4),r=i(8),o=i(16),a=i(32),l=i(64),c=i(128),h=5,f=Array.from({length:h*h},()=>[t(),t()]);for(let d=0;d<n;d++)for(let g=0;g<n;g++){let x=g/n,p=d/n,m=(d*n+g)*4,_=s(x,p)*.09,M=.55*l(x*.125,p+_)+.3*c(x*.125+.3,p+_)+.25*o(x*.25,p+_),y=.4*r(x,p)+.3*a(x,p)+.35*c(x,p),A=9,b=9,v=x*h+(o(x,p)-.5)*.42,w=p*h+(o(p,x)-.5)*.42,I=Math.floor(v),R=Math.floor(w);for(let D=-1;D<2;D++)for(let O=-1;O<2;O++){let N=f[(R+D+h)%h*h+(I+O+h)%h],B=Math.hypot(I+O+N[0]-v,R+D+N[1]-w);B<A?(b=A,A=B):B<b&&(b=B)}e[m]=M/1.1*255,e[m+1]=y/1.05*255,e[m+2]=Math.min(1,(b-A)*1.6)*255,e[m+3]=(.6*s(x+.2,p)+.4*r(p,x))*255}let u=new us(e,n,n,Ln);return u.wrapS=u.wrapT=Is,u.magFilter=tn,u.minFilter=Ei,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}var de={uTime:{value:0},uDet:{value:null},uSkyT:{value:new Rt},uSkyH:{value:new Rt},uGrd:{value:new Rt},uSunV:{value:new P},uSunC:{value:new Rt},uPulse:{value:0},uHot:{value:new Rt(16752688)},uGlow:{value:1},uWind:{value:1},uPaint:{value:new ge(0,0,0,0)},uGilt:{value:0}},Q0=`
vec3 oVd = normalize(vViewPosition); float oNv = saturate(dot(normal, oVd));
vec3 oRf = reflect(-oVd, normal); vec3 oRw = (vec4(oRf, 0.) * viewMatrix).xyz;
vec3 oEnv = mix(uGrd, mix(uSkyH, uSkyT, saturate(oRw.y * 1.3)), smoothstep(-.25, .15, oRw.y));
float oSp = pow(saturate(dot(oRf, uSunV)), 26.);`;function K0(){let n=new uo({color:16777215});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,de),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aB; attribute vec4 aX; attribute vec4 iA; uniform float uTime; varying vec4 vA; varying vec4 vX; varying vec2 vQ; varying float vAo;
vec3 oH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }`).replace("#include <begin_vertex>",`
vec3 oS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)) + 1e-4;
vec3 transformed = position + aB * min(vec3(.028), oS * .22) / oS;
transformed += (oH(sign(position) * 17.3 + iA.z * 91.7 + 40.) - .5) * aX.x * step(.05, min(oS.x, min(oS.y, oS.z))) / oS;
transformed.z += aX.w * sin(position.x * 7. - uTime * 6. + iA.z * 9.) * (position.x + .5) * .09 / oS.z;
vec3 oL = position * oS, oN = abs(normal); vec2 q; float lx = step(oS.y, oS.x) * step(oS.z, oS.x), ly = step(oS.x, oS.y) * step(oS.z, oS.y);
if (oN.y > oN.x && oN.y > oN.z) q = lx > .5 ? oL.xz : oL.zx; else if (oN.x > oN.z) q = ly > .5 ? oL.yz : oL.zy; else q = lx > .5 ? oL.xy : (ly > .5 ? oL.yx : oL.xy);
vQ = q + iA.z * vec2(7.31, 3.17); vA = iA; vX = aX;`).replace("#include <project_vertex>",`#include <project_vertex>
vAo = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDet; uniform vec3 uSkyT, uSkyH, uGrd, uSunV, uSunC, uHot; uniform float uPulse, uTime, uGlow; varying vec4 vA; varying vec4 vX; varying vec2 vQ; varying float vAo;`).replace("#include <color_fragment>",`#include <color_fragment>
float M = vA.w; vec4 dt = texture2D(uDet, vQ * .62); vec4 dc = vA.x > .005 ? texture2D(uDet, vQ * .85 + .37) : vec4(1.);
float wood = step(M, .5) + step(6.5, M), stn = step(.5, M) * step(M, 2.5), cry = step(3.5, M) * step(M, 4.5), met = step(2.5, M) * step(M, 3.5);
float k = mix(1., mix(.62, 1.3, dt.r), wood) * mix(1., mix(.74, 1.24, dt.g), stn) * mix(1., mix(.86, 1.12, dt.a), met);
diffuseColor.rgb *= k * vX.y * mix(.86, 1.1, dt.a);
diffuseColor.rgb *= mix(.68, 1., smoothstep(-.02, .45, vAo));
float dm = vA.x, zone = smoothstep(1.02 - dm, 1.22 - dm, dc.a + .25), cr = (1. - smoothstep(.03 + .05 * dm, .07 + .14 * dm, dc.b)) * zone * step(.01, dm);
diffuseColor.rgb *= mix(1., .9, dm * (1. - cry));
diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * .24, vec3(1.), cry * .75), cr);`).replace("#include <opaque_fragment>",Q0+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .42 + base * oEnv * 1.25 + uSunC * oSp * (.55 + base) * .8, met);
outgoingLight = mix(outgoingLight, outgoingLight * .5 + base * (.2 + .5 * uGlow) + oEnv * pow(1. - oNv, 2.2) * .8 + uSunC * oSp * .7, cry);
outgoingLight += oEnv * pow(1. - oNv, 4.) * .16 * (1. - cry - met);
outgoingLight = mix(outgoingLight, base * (1.5 + .25 * sin(uTime * 3. + vA.z * 40.)) * mix(1., 2., uGlow), vX.z * step(5.5, M));
outgoingLight += uHot * vA.y * (.16 + .3 * uPulse) * (.6 + .9 * pow(1. - oNv, 1.5)) + base * uHot * vA.y * .4;
#include <opaque_fragment>`)},n}function xr(n,t,e){let i=new uo({vertexColors:!0});return i.onBeforeCompile=s=>{if(Object.assign(s.uniforms,de),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aM; varying vec3 vM; uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM = aM;`+(n?`
vec3 oO = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.)).xyz; float oW = sin(uTime * 1.7 + oO.x * .7 + oO.z * .5) + .5 * sin(uTime * 3.1 + oO.x * 1.9);
transformed.x += oW * aM.z * .05 * uWind; transformed.z += oW * aM.z * .025 * uWind;`:"")),t&&(s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uPaint; uniform float uGilt, uTime;`).replace("#include <color_fragment>",`#include <color_fragment>
float pl = dot(diffuseColor.rgb, vec3(.3, .55, .15)); vec3 pc = uGilt > 1.5 ? .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + uTime * .12 - vViewPosition.y * .35)) : uPaint.rgb;
diffuseColor.rgb = mix(diffuseColor.rgb, pc * (.25 + pl * 1.7), uPaint.a * (1. - vM.y));`)),e){s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkyH;`).replace("#include <opaque_fragment>",`outgoingLight += uSkyH * .045;
#include <opaque_fragment>`);return}s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkyT, uSkyH, uGrd, uSunV, uSunC; varying vec3 vM;`).replace("#include <opaque_fragment>",Q0+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .6 + (base + .05) * oEnv * 1.35 + uSunC * oSp * (.5 + base) * .9, ${t?"max(vM.x, uPaint.a * min(uGilt, 1.) * .8)":"vM.x"});
outgoingLight += oEnv * pow(1. - oNv, 4.) * .14 * (1. - vM.x);
outgoingLight = mix(outgoingLight, base * 1.7, vM.y);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"model"+(n?1:0)+(t?1:0)+(e?1:0),i}var bo=n=>new P(n[0],n[1],n[2]),$0=new P(0,1,0),Ye=class{constructor(t=1){this.p=[],this.n=[],this.c=[],this.m=[],this.R=gs(t),this.M=new te}put(t,e,i,s={}){t.index&&(t=t.toNonIndexed());let{metal:r=0,glow:o=0,wind:a=null,flat:l=!1,vary:c=.06,tint:h=null}=s;l&&(t=t.clone(),t.computeVertexNormals());let f=t.attributes.position,u=t.attributes.normal,d=new Xt().getNormalMatrix(e),g=new P,x=new P,p=new Rt(i),m=new Rt,_=e.determinant()<0;for(let M=0;M<f.count;M+=3){let y=1+(this.R()-.5)*c*2;for(let A of _?[0,2,1]:[0,1,2]){g.fromBufferAttribute(f,M+A);let b=g.y;g.applyMatrix4(e),x.fromBufferAttribute(u,M+A).applyMatrix3(d).normalize(),this.p.push(g.x,g.y,g.z),this.n.push(x.x,x.y,x.z),m.copy(p).multiplyScalar(y*(h?h(b):1)),this.c.push(m.r,m.g,m.b),this.m.push(r,o,a?a(g):0)}}return this}at(t,e=[1,1,1],i=[0,0,0]){return new te().compose(bo(t),new cn().setFromEuler(new hn(...i)),bo(e))}box(t,e,i,s={}){let r=Math.min(.022,Math.min(...e)*.25);return this.put(Y0(e,r),this.at(t,[1,1,1],s.r||[0,0,0]),i,s)}ball(t,e,i,s={}){return this.put(new Os(.5,s.n||16,s.k||10),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,s)}rock(t,e,i,s={}){return this.put(new Us(.5,s.d??1),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,{flat:!0,vary:.1,...s})}rod(t,e,i,s,r={}){let o=bo(t),a=bo(e),l=a.clone().sub(o),c=l.length(),h=r.top??i,f=new Ai(h,i,c,r.n||12,1,!1);return this.put(f,new te().compose(o.add(a).multiplyScalar(.5),new cn().setFromUnitVectors($0,l.normalize()),new P(1,1,1)),s,r)}beam(t,e,i,s,r={}){let o=bo(t),a=bo(e),l=a.clone().sub(o),c=l.length();return this.put(Y0([i,c,r.d||i],Math.min(.018,i*.2)),new te().compose(o.add(a).multiplyScalar(.5),new cn().setFromUnitVectors($0,l.normalize()),new P(1,1,1)),s,r)}ring(t,e,i,s,r={}){return this.put(new fa(e,i,r.k||8,r.n||26),this.at(t,r.s||[1,1,1],r.r||[Math.PI/2,0,0]),s,r)}turn(t,e,i,s={}){return this.put(new Fs(e.map(r=>new Ut(r[0],r[1])),s.n||18),this.at(t,s.s||[1,1,1],s.r||[0,0,0]),i,s)}wheel(t,e,i,s,r={}){this.ring(t,e,r.w||.045,s,{r:[0,Math.PI/2,0],s:[1,1,1.5],metal:r.metal||0}),this.ring(t,e+(r.w||.045)*.7,.018,7305852,{r:[0,Math.PI/2,0],s:[1,1,3.6],metal:1,k:5});for(let o=0;o<10;o++){let a=o/10*Ji;this.rod([t[0],t[1],t[2]],[t[0],t[1]+Math.cos(a)*e,t[2]+Math.sin(a)*e],.024,i,{n:6,top:.019})}this.rod([t[0]-.085,t[1],t[2]],[t[0]+.085,t[1],t[2]],.062,9214102,{metal:1})}geo(){let t=new ze,e=(i,s,r)=>t.setAttribute(i,new jt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aM",this.m,3),t}},Mf={};function Y0(n,t){let e=n.map(o=>o.toFixed(3)).join()+t.toFixed(3);if(Mf[e])return Mf[e];let i=bf(0),s=i.attributes.position,r=i.attributes.aB;for(let o=0;o<s.count;o++)s.setXYZ(o,s.getX(o)*n[0]+r.getX(o)*t,s.getY(o)*n[1]+r.getY(o)*t,s.getZ(o)*n[2]+r.getZ(o)*t);return Mf[e]=i}var Pf={};xl(Pf,{ARC:()=>fm,BLAST:()=>wf,BLOW:()=>lm,CRUMBS:()=>am,CURVE:()=>dm,FLIGHT:()=>pm,GEARS:()=>Af,GOALS:()=>Mh,HALF:()=>rm,HOPS:()=>om,HP:()=>nm,LAST:()=>Ua,LIMIT:()=>qs,MEGA:()=>Kn,POWER:()=>em,PTS:()=>_h,SCALE:()=>Sf,SMASH:()=>Tf,SPEC:()=>yr,SPEC_FROM:()=>Ef,STAR:()=>ka,aabb:()=>vr,arc:()=>bh,cost:()=>Fa,falling:()=>_s,first:()=>Va,flightTime:()=>Sh,force:()=>Gn,forecast:()=>Ys,goalDone:()=>If,hit:()=>sm,newBoard:()=>Oa,nextTier:()=>xs,parcel:()=>im,ranks:()=>_r,resistance:()=>yh,reward:()=>za,share:()=>Ba,shoot:()=>wo,specCost:()=>$s,spread:()=>vh,stars:()=>Rf,starsFor:()=>um,supports:()=>So,track:()=>fn,trial:()=>Cf});var qs=6,Ua=12,em=[3,10,17,24,31,38,45,52,59,66,73,80],nm=[3,6,8,10,13],_h=[1,2,3,4,5],Af=["\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F"],Gn=(n,t)=>em[n-1]+t,_r=(n,t)=>n[t]||[0,0,0];function xs(n){for(let t=1;t<12;t++)if(Math.min(..._r(n,t))<6)return t;return 12}function vh(n,t,e=0){let i;return n===12?i=6:n<=6?i=Math.min(4,1+Math.floor((t-1)/5)):i={\u0424\u043E\u043A\u0443\u0441:3,\u0425\u0432\u0438\u043B\u044F:4,\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:5}[Af[n-1]],i+Math.floor(e/3)}var Qy={\u0425\u0432\u0438\u043B\u044F:[1,.84,.76,.63],\u0424\u043E\u043A\u0443\u0441:[1,1,.79],\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:[1,.72,.64,.52,.39]};function im(n,t,e,i=0){if(e===0)return t;let s=i*.03,r=o=>(o[e]??o[o.length-1]*.75)+s;return n===12?Math.max(1,Math.round(t*Math.min(1,r([1,.92,.85,.78,.68,.56])))):n<=6?Math.max(1,t-e*4+Math.floor(i/2)):Math.max(1,Math.round(t*Math.min(1,r(Qy[Af[n-1]]))))}var Fa=(n,t)=>Math.round(4+t*2+(n-1)*2.4);function sm(n,t,e,i){if(n<=0||e<=0)return{hp:n,stage:0,points:0,style:""};let s=Math.max(0,n-e);if(s>0){let a=s*2>t;return{hp:s,stage:a?1:2,points:0,style:a?"\u0441\u043B\u0456\u0434":"\u0442\u0440\u0456\u0449\u0438\u043D\u0430"}}let r=Math.max(0,e-n),o=i>=3?r>=3?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0437\u0441\u0443\u0432":i===2?r>=2?"\u0440\u043E\u0437\u043A\u043E\u043B":"\u0437\u0441\u0443\u0432":r>=2?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0432\u0456\u0434\u0440\u0438\u0432";return{hp:0,stage:3,points:_h[i],style:o}}var Sf=[1,3.6,7.8,12,14,21,18,22,34,34,38,38,38,36,38,40,50,50,44,46],yh=(n,t)=>Math.max(1,Math.round(nm[n]*t)),rm=.5,om=1,tm=.045;function vr(n){let[t,e,i]=n.r||[0,0,0],[s,r,o]=n.s.map(x=>x/2),a=Math.cos(t),l=Math.sin(t),c=Math.cos(e),h=Math.sin(e),f=Math.cos(i),u=Math.sin(i),d=[c*f,-c*u,h,a*u+l*h*f,a*f-l*h*u,-l*c,l*u-a*h*f,l*f+a*h*u,a*c],g=[0,1,2].map(x=>Math.abs(d[x*3])*s+Math.abs(d[x*3+1])*r+Math.abs(d[x*3+2])*o);return{min:n.p.map((x,p)=>x-g[p]),max:n.p.map((x,p)=>x+g[p]),m:d}}function So(n){let t=n.map(vr),e=n.length,i=n.map(()=>[]),s=n.map(()=>[]),r=t.map(c=>c.min[1]<.12);for(let c=0;c<e;c++)for(let h=c+1;h<e;h++){let f=t[c],u=t[h],d=!0;for(let v=0;v<3;v++)if(f.min[v]>u.max[v]+tm||u.min[v]>f.max[v]+tm){d=!1;break}if(!d)continue;let g=n[c].p[1]>n[h].p[1]?c:h,x=g===c?h:c,p=t[g],m=t[x],_=Math.max(p.min[0],m.min[0]),M=Math.min(p.max[0],m.max[0]),y=Math.max(p.min[2],m.min[2]),A=Math.min(p.max[2],m.max[2]);p.min[1]-m.max[1]>-.4*Math.min(p.max[1]-p.min[1],m.max[1]-m.min[1])&&M>_+.01&&A>y+.01&&i[g].push([x,_,M,y,A]),s[c].push(h),s[h].push(c)}let o={};n.forEach((c,h)=>{var f;c.arch&&(o[f=c.arch]||(o[f]=[])).push(h)});let a={};n.forEach((c,h)=>{var f;c.sec&&(a[f=c.sec]||(a[f]=[])).push(h)});let l=[];for(let c of Object.values(a)){let h=Math.max(...c.map(f=>t[f].max[1]));for(let f=.14;f<h-.5;f+=.16){let u=c.filter(g=>t[g].min[1]<f&&t[g].max[1]>f).map(g=>[g,(t[g].max[0]-t[g].min[0])*(t[g].max[2]-t[g].min[2])]),d=c.filter(g=>n[g].p[1]>f&&!u.some(x=>x[0]===g));u.length>1&&d.length&&l.push({at:u,up:d,sum:u.reduce((g,x)=>g+x[1],0)})}}return{box:t,below:i,side:s,ground:r,cuts:l,arches:Object.values(o),archOf:n.map(c=>c.arch||0),n:e,parts:n}}function _s(n,t){let e=t.slice();for(let g of n.cuts){let x=0;for(let[p,m]of g.at)e[p]&&(x+=m);if(x<g.sum*rm)for(let p of g.up)e[p]=!1}let{n:i,below:s,side:r,ground:o,arches:a,archOf:l,parts:c}=n,h=new Array(i).fill(9);for(let g=0;g<i;g++)e[g]&&o[g]&&(h[g]=0);let f=a.map(g=>g.every(x=>e[x])),u=!0;for(;u;){u=!1;for(let g=0;g<i;g++){if(!e[g]||h[g]===0)continue;let x=h[g],p=9e9,m=-9e9,_=9e9,M=-9e9,y=9;for(let[v,w,I,R,D]of s[g])e[v]&&h[v]<9&&(p=Math.min(p,w),m=Math.max(m,I),_=Math.min(_,R),M=Math.max(M,D),y=Math.min(y,h[v]));let A=c[g].p;y<9&&A[0]>p-.04&&A[0]<m+.04&&A[2]>_-.04&&A[2]<M+.04&&(x=Math.min(x,y));let b=c[g].tie;if(!l[g])for(let v of r[g])e[v]&&h[v]<(b?9:om)&&(x=Math.min(x,h[v]+(b?0:1)));x<h[g]&&(h[g]=x,u=!0)}a.forEach((g,x)=>{if(!f[x])return;let p=m=>h[m]<9||s[m].some(([_])=>e[_]&&h[_]<9&&l[_]!==l[m])||r[m].some(_=>e[_]&&h[_]<2&&l[_]!==l[m]);if(p(g[0])&&p(g[g.length-1]))for(let m of g)h[m]>1&&(h[m]=1,u=!0)})}let d=[];for(let g=0;g<i;g++)t[g]&&(!e[g]||h[g]>=9)&&d.push(g);return d}var am=.06,Kn={need:45,power:2.5,wide:3},Oa=(n,t,e=Sf[t],i=e===Sf[t])=>{let s=n.map(r=>yh(r.k,e));return{parts:n,stage:t,scale:e,auto:i,max:s,hp:s.slice(),sup:So(n),left:n.length,fell:0,broke:0,shots:0,chain:0,booms:0,top:0}},wf=[.42,.95],lm=[1.1,.65],Tf=9;function cm(n,t,e,i=[]){let s=n.parts,r=n.sup.box,o=yh(4,n.scale),a=[],l=e,c=i,h=(f,u,d)=>{t[u]=Math.max(0,t[u]-Math.round(o*d)),t[u]?f.hurt.push(u):(f.broke.push(u),s[u].boom&&l.push(u),s[u].heavy&&c.push(u))};for(;;){if(l.length){let u=l;l=[];for(let d of u){let g={boom:d,broke:[],hurt:[]},x=s[d].p;for(let p=0;p<s.length;p++){if(t[p]<=0)continue;let m=0;for(let _=0;_<3;_++)m+=Math.max(0,r[p].min[_]-x[_],x[_]-r[p].max[_])**2;m=Math.sqrt(m),m<=wf[1]&&h(g,p,lm[m<wf[0]?0:1])}a.push(g)}continue}if(c.length){let u=c.shift(),d=r[u],g={smash:u,broke:[],hurt:[]},x=s[u].p[1],p=.1;s.map((m,_)=>_).filter(m=>t[m]>0&&s[m].p[1]<x&&r[m].max[0]>d.min[0]-p&&r[m].min[0]<d.max[0]+p&&r[m].max[2]>d.min[2]-p&&r[m].min[2]<d.max[2]+p).sort((m,_)=>r[_].max[1]-r[m].max[1]).forEach((m,_)=>{_<Tf?h(g,m,1.1):_<Tf+5&&h(g,m,.65)}),a.push(g);continue}let f=_s(n.sup,t.map(u=>u>0));if(!f.length)return a;for(let u of f)t[u]=0,s[u].boom&&l.push(u),s[u].heavy&&c.push(u);a.push({fall:f})}}var hm=n=>n.flatMap(t=>t.fall||t.broke),yr=[null,{n:"\u041C\u043E\u0440\u043E\u0437",k:1,r:1.15},{n:"\u0421\u0432\u0435\u0440\u0434\u043B\u043E",k:1.4,r:.1},{n:"\u041C\u0435\u0442\u0435\u043E\u0440",k:1.8,r:.3}],Ef=3,$s=(n,t)=>Math.round((25+14*t)*yr[n].k/5)*5;function Ky(n,t,e,i){let s=n.sup.box,r=yr[e].r,o=e===2?1:2,a=n.parts.map((l,c)=>c).filter(l=>n.hp[l]>0&&[0,o].every(c=>s[l].min[c]<t[c]+r&&s[l].max[c]>t[c]-r)).sort((l,c)=>e===2?s[c].max[2]-s[l].max[2]:s[c].max[1]-s[l].max[1]);return[i,...a.filter(l=>l!==i).slice(0,11)]}function Cf(n,...t){return wo({...n,hp:n.hp.slice(),auto:!1},...t)}function wo(n,t,e,i,s,r,o){let a={broken:[],hurt:[],fallen:[],rest:[],steps:[],booms:0,points:0};if(n.shots++,n.top=Math.max(n.top,i),t<0||n.hp[t]<=0)return a;let l=n.parts,c=Gn(i,s[0]),h=Math.round(c*(r?Kn.power:1)),f=vh(i,c,s[1])+(r?Kn.wide:0),u=p=>{let m=l[p].p;return(m[0]-e[0])**2+(m[1]-e[1])**2+(m[2]-e[2])**2},d=l.map((p,m)=>m).filter(p=>n.hp[p]>0&&p!==t&&u(p)<1.7).sort((p,m)=>u(p)-u(m));if(d.unshift(t),o===1){let p=n.sup.box,m=yr[1].r;a.froze=d.concat(l.map((_,M)=>M).filter(_=>n.hp[_]>0&&!d.includes(_))).filter(_=>{let M=0;for(let y=0;y<3;y++)M+=Math.max(0,p[_].min[y]-e[y],e[y]-p[_].max[y])**2;return M<m*m});for(let _ of a.froze)n.hp[_]=Math.ceil(n.hp[_]/2)}n.pure&&(d.length=1,n.hp[t]=1);let g=o>1?Ky(n,e,o,t):d,x=o>1?Math.max(h,Math.round(yh(4,n.scale)*1.05)):0;for(let p=0;p<(x?g.length:Math.min(f,g.length));p++){let m=g[p],_=sm(n.hp[m],n.max[m],x||im(i,h,p,s[1]),l[m].k);n.hp[m]=_.hp,_.points?(a.broken.push([m,_.style]),a.points+=_.points,n.left--,n.broke++):a.hurt.push([m,_.stage])}if(a.broken.length){a.steps=cm(n,n.hp,a.broken.map(p=>p[0]).filter(p=>l[p].boom),a.broken.map(p=>p[0]).filter(p=>l[p].heavy)),a.fallen=hm(a.steps),a.booms=a.steps.filter(p=>p.boom!==void 0).length,a.smash=a.steps.filter(p=>p.smash!==void 0&&p.broke.length).length,n.chain=Math.max(n.chain,a.fallen.length),n.booms=Math.max(n.booms,a.booms);for(let p of a.fallen)a.points+=_h[l[p].k],n.left--,n.fell++;n.auto&&n.left&&n.left<=n.parts.length*(n.crumbs||am)&&n.hp.forEach((p,m)=>{p>0&&(n.hp[m]=0,n.left--,a.rest.push(m),a.points+=_h[l[m].k])})}return a}function Ys(n,t){let e=n.hp.slice();return e[t]=0,hm(cm(n,e,n.parts[t].boom?[t]:[],n.parts[t].heavy?[t]:[]))}var Ba=n=>n.fell/Math.max(1,n.parts.length),ka=[[.6,.76],[.66,.78],[.62,.74],[.6,.72],[.66,.82],[.63,.75],[.62,.72],[.52,.64],[.66,.82],[.58,.72],[.68,.84],[.68,.82],[.62,.76],[.58,.7],[.6,.76],[.7,.79],[.7,.82],[.72,.84],[.7,.83],[.68,.75]],um=(n,t)=>1+ka[n].filter(e=>t>=e).length,Rf=n=>um(n.stage,Ba(n)),Mh=[[{n:12},{c:50},{k:1}],[{n:12},{c:50},{k:2}],[{n:18},{b:2},{k:3}],[{n:28},{c:40},{k:4}],[{n:20},{c:70},{k:4}],[{n:22},{c:36},{k:5}],[{n:42},{c:45},{k:6}],[{n:26},{b:3},{k:6}],[{n:26},{c:32},{k:7}],[{n:26},{c:60},{k:8}],[{n:16},{c:70},{k:8}],[{n:18},{c:70},{k:9}],[{n:22},{b:2},{k:9}],[{n:38},{c:50},{k:10}],[{n:28},{c:40},{k:10}],[{n:22},{c:40},{k:10}],[{n:12},{c:28},{k:10}],[{n:14},{c:45},{k:11}],[{n:20},{c:45},{k:11}],[{n:30},{c:40},{k:11}]],za=n=>30+15*n,If=(n,t,e)=>n.n?e&&t.shots<=n.n:n.k?e&&t.top<=n.k:n.c?t.chain>=n.c:t.booms>=n.b,fn=n=>Math.min(12,Math.floor(n*12/30)+1),Va=n=>{for(let t=0;t<30;t++)if(fn(t)===n)return t;return 0},fm=[.83,.4,1.24,.51,1.06,1.44,.77,.33,1.1,1.27,.66,.96],dm=[0,.02,-.21,.24,0,.3,-.3,-.05,.13,-.21,.16,.23],pm=[.94,.64,.93,.79,1.18,.72,.72,.69,.87,.89,.61,.76];function bh(n,t,e,i,s,r){let o=Math.sin(Math.PI*e),a=i-1,l=fm[a]*o;return a===4&&(l=1.63*o+.23*Math.sin(2*Math.PI*e)*o),a===5&&(l=.68*o+.63*Math.sin(Math.PI*e*e)),r[0]=n[0]+(t[0]-n[0])*e+dm[a]*o*(1-.13*s),r[1]=n[1]+(t[1]-n[1])*e+l*1.35*(1-.05*s),r[2]=n[2]+(t[2]-n[2])*e,r}var Sh=(n,t)=>pm[n-1]*(1-.074*t);var rn=Math.PI,Hn=rn*2,Ze=["\u0417\u0430\u0441\u0442\u0430\u0432\u0430 \u043D\u0430\u0434 \u043F\u043E\u043B\u043E\u043D\u0438\u043D\u043E\u044E","\u0413\u043E\u043D\u0447\u0430\u0440\u043D\u0438\u0439 \u0434\u0432\u0456\u0440","\u0411\u0440\u0430\u043C\u0430 \u0443 \u0441\u043A\u0435\u043B\u044F\u0445","\u041C\u0456\u0441\u0442 \u0443 \u0442\u0443\u043C\u0430\u043D\u0456","\u041F\u0456\u0449\u0430\u043D\u0430 \u043E\u0431\u0441\u0435\u0440\u0432\u0430\u0442\u043E\u0440\u0456\u044F","\u041E\u0441\u0442\u0440\u0456\u0432 \u043B\u0456\u0445\u0442\u0430\u0440\u0456\u0432","\u0412\u0435\u0436\u0456 \u0431\u0443\u0440\u0456","\u041A\u0440\u0438\u0448\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0441\u0430\u0434","\u041C\u0456\u0434\u043D\u0438\u0439 \u0432\u043E\u0434\u043E\u0441\u043F\u0430\u0434","\u041E\u0431\u0440\u0456\u0439 \u0441\u0432\u0456\u0442\u043B\u0430","\u041C\u043B\u0438\u043D \u043D\u0430 \u0443\u0437\u0432\u043E\u0437\u0456","\u041C\u0430\u044F\u043A \u0443 \u0448\u0442\u043E\u0440\u043C","\u041A\u0443\u0437\u043D\u044F \u043F\u0456\u0434 \u0433\u043E\u0440\u043E\u044E","\u041F\u0430\u0433\u043E\u0434\u0430 \u0432 \u0446\u0432\u0456\u0442\u0443","\u0413\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0432\u0456\u043A\u0456\u0432","\u041A\u0440\u0438\u0436\u0430\u043D\u0438\u0439 \u043F\u0430\u043B\u0430\u0446","\u0426\u0438\u0440\u043A \u043F\u0456\u0434 \u0437\u043E\u0440\u044F\u043C\u0438","\u0411\u043E\u043B\u043E\u0442\u043E \u0430\u043B\u0445\u0456\u043C\u0456\u043A\u0430","\u041F\u043E\u0440\u0442 \u0434\u0438\u0440\u0438\u0436\u0430\u0431\u043B\u0456\u0432","\u041C\u0456\u0441\u044F\u0447\u043D\u0430 \u0431\u0430\u0437\u0430"];var tM=(n,t,e)=>{let i=0;for(let s of[16,8,0]){let r=n>>s&255,o=t>>s&255;i|=Math.round(r+(o-r)*e)<<s}return i};function Ga(n){let t=n,e=()=>{t=t+1831565813|0;let c=Math.imul(t^t>>>15,1|t);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},i=[],s=0,r=0,o=0,a=(c,h,f,u,d,g,x,p,m,_,M=0,y=0,A=0,b)=>{Array.isArray(f)&&(f=tM(f[0],f[1],e()));let v={g:c,m:h,c:f,k:u,p:[d,g,x],s:[p,m,_],r:[M,y,A]};return b&&Object.assign(v,b),(c==="flag"||c==="lamp")&&(v.tie=1),r&&(v.sec=r),i.push(v),v};return{R:e,list:i,add:a,arch:()=>++s,sec:c=>{r=c?++o:0},logX:(c,h,f,u,d,g,x=2,p="wood")=>a("log",p,c,x,h,f,u,g,d,g,0,0,rn/2),logZ:(c,h,f,u,d,g,x=2,p="wood")=>a("log",p,c,x,h,f,u,g,d,g,rn/2,0,0),post:(c,h,f,u,d,g,x=2,p="wood")=>a("log",p,c,x,h,f+d/2,u,g,d,g),box:(c,h,f,u,d,g,x,p,m,_=0)=>a("box",c,h,f,u,d,g,x,p,m,0,_,0),block:(c,h,f,u,d,g,x,p=0,m=4)=>a("block","stone",c,m,h,f,u,d,g,x,0,p,0),ring:(c,h,f,u,d,g,x,p,m,_,M,y=0,A=0,b)=>{for(let v=0;v<p;v++){let w=(v+y)/p*Hn;b&&b(w%Hn)||a(c,h,f,u,d+Math.sin(w)*m,g+_/2,x+Math.cos(w)*m,2*(m+M/2)*Math.tan(rn/p)*(.985-A),_,M,0,w,0)}},archX:(c,h,f,u,d,g,x,p,m,_,M,y=0)=>{let A=(rn-2*y)/p;for(let b=0;b<p;b++){let v=rn-y-(b+.5)*A;a("block",c,h,f,u+Math.cos(v)*x,d+Math.sin(v)*x,g,2*x*Math.tan(A/2)*1.12,m,_,0,0,v-rn/2,{arch:M})}},gable:(c,h,f,u,d,g,x,p,m,_,M=.12)=>{let y=p/2+M,A=Math.hypot(y,m),b=Math.atan2(m,y),v=x/_;for(let w of[-1,1])for(let I=0;I<_;I++)a("box",c,h,f,u+(I+.5-_/2)*v,d+m/2,g+w*y/2,v*.97,.07,A,w*b,0,0)},jar:(c,h,f,u,d,g=1)=>a("jar","clay",c,g,h,f+d*.95,u,d*2,d*1.9,d*2,0,e()*6,0),barrel:(c,h,f,u,d,g)=>a("barrel","wood",c,0,h,f+g/2,u,d*2,g,d*2,0,e()*6,0),keg:(c,h,f,u=.17,d=.42)=>a("keg","lamp",16738850,0,c,h+d/2,f,u*2,d,u*2,0,0,0,{boom:1}),weight:(c,h,f,u,d=.62,g=5002596)=>{for(let x=0;x<u;x++)a("box","metal",9082020,1,c,h-.09-x*.17,f,.15,.18,.09,0,x%2*rn/2,0,{tie:1});a("ball","metal",g,4,c,h-u*.17-d/2+.02,f,d,d,d,0,0,0,{tie:1,heavy:1})},slope:(c,h,f,u,d,g,x,p,m,_,M,y,A)=>{let b=Math.sin(M),v=Math.cos(M),w=Math.sin(y),I=Math.cos(y);a(c,h,f,u,d,g,x,p,m,_,Math.atan2(w,v*I),Math.asin(b*I),Math.atan2(-b*w,v),A)},flag:(c,h,f,u,d,g)=>a("flag","cloth",c,0,h+d/2,f,u,d,g,.03)}}var Ve=[];Ve[0]=n=>{let t=[10119746,12158290],e=[6964782,8148022],i=[9274998,10853514],s=[5851196,7166025];for(let r of[-1,1]){let o=r*1.92,a=-1.5;n.sec(1);for(let[l,c]of[[-1,1],[0,1],[1,1],[-1,-1],[0,-1],[1,-1]])n.block(i,o+l*.52,.15,a+c*.55,.5,.3,.46);for(let l=0;l<6;l++){let c=.41+l*.22;for(let h of[-1,1])n.logX(t,o,c,a+h*.56,1.62,.22),n.logZ(t,o+h*.62,c+.11,a,1.46,.22)}for(let l of[-1,1])n.logX(t,o,1.73,a+l*.56,1.62,.22);for(let l=0;l<4;l++)n.box("wood",t,1,o+(l-1.5)*.46,1.88,a,.44,.09,1.7);for(let l of[-1,1])for(let c of[-1,1])n.post(e,o+l*.68,1.925,a+c*.66,.76,.14,1);for(let l of[-1,1])n.logX(e,o,2.2,a+l*.66,1.4,.08,1);for(let l of[-1,1])n.logX(e,o,2.74,a+l*.66,1.8,.13,2);n.gable("wood",s,3,o,2.76,a,1.9,1.5,.62,4,.2),n.logX(e,o,3.47,a,2,.13,2)}n.sec(0),n.post(e,-1.92,3.53,-1.5,.66,.07,0),n.flag(14173242,-1.89,4.02,-1.5,.58,.34);for(let r=0;r<9;r++){if(r===4||r===3||r===5)continue;let o=1.5+r%3*.1;n.add("stake","wood",t,2,(r-4)*.245,o/2,-.72,.235,o,.235)}n.sec(1);for(let r of[-1,1])n.post(e,r*.4,0,-.95,1.95,.2);for(let r=0;r<4;r++)n.box("wood",[11039814,12815960],1,(r-1.5)*.165,.72,-.74,.155,1.42,.09);n.logX(e,0,2.03,-.95,1.25,.17),n.box("wood",e,0,0,1.78,-.8,.66,.26,.06),n.sec(0);for(let r of[.62,1.12])for(let o of[-1,1])n.logX(e,o*.74,r,-.56,.78,.1,1);n.box("wood",t,0,1.18,.19,.1,.42,.38,.38,.4),n.box("wood",t,0,1.62,.17,.25,.36,.34,.36,-.2),n.box("wood",e,0,1.24,.53,.12,.32,.3,.3,.9),n.barrel(e,-1.25,0,.12,.2,.48),n.barrel(t,-1.68,0,.22,.2,.48),n.barrel(e,-1.45,0,.55,.18,.42)};Ve[1]=n=>{let t=[11888191,13598802],e=[13208158,14328436],i=[9068351,10712398],s=[12610114,14721136],r=[13214554,14334064];n.sec(1),[[11,.82],[11,.82],[11,.78],[10,.68],[8,.54],[6,.36]].forEach(([o,a],l)=>n.ring("block","clay",t,3,0,l*.27,-1.75,o,a,.26,.28,l%2*.5,0,l<2?c=>c<.3||c>5.98:null));for(let o=0;o<3;o++)n.add("hex","clay",t,3,0,1.75+o*.24,-1.75,.52-o*.05,.24,.52-o*.05,0,o,0);n.sec(1);for(let o of[-2.75,-1.95,-1.15])for(let a of[-2.1,-1.05])n.post(i,o,0,a,1.72,.13);for(let o of[.62,1.2])for(let a of[-1.86,-1.29])n.box("wood",i,1,-1.95,o,a,1.76,.06,.52);for(let o of[-2.1,-1.05])n.logX(i,-1.95,.55,o,1.8,.08,1);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.12,o,1.8,.08,1);for(let o=0;o<4;o++)n.jar(s,-2.55+o*.4,.65,-1.25-o%2*.4,.15+o%3*.02);for(let o=0;o<4;o++)n.jar(s,-2.5+o*.37,1.23,-1.25-o%2*.4,.14+o%2*.03);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.78,o,2.05,.13);n.gable("thatch",r,1,-1.95,1.8,-1.575,2.1,1.05,.55,5,.2),n.sec(1);for(let o=0;o<5;o++)for(let a=0;a<4;a++){let l=o%2*.1;o<3&&a===1||n.block(e,1.32+a*.42+l-.05,.15+o*.29,-1.1,.41,.285,.34,0,3)}n.box("wood",i,1,1.75,.92,-1,.62,.09,.3);for(let o=0;o<5;o++)for(let a of[0,1])for(let l=0;l<2;l++)n.block(e,1.22+a*1.38,.15+o*.29,-1.49-l*.43,.34,.285,.42,0,3);for(let o=0;o<5;o++)for(let a=0;a<4;a++)n.block(e,1.28+a*.42+o%2*.06,.15+o*.29,-2.28,.41,.285,.34,0,3);for(let o=0;o<3;o++)n.logX(i,1.92,1.51,-1.1-o*.59,1.95,.12);n.gable("clay",[11818042,13199946],1,1.92,1.56,-1.69,1.95,1.25,.6,5,.16),n.sec(0);for(let o=0;o<7;o++)n.jar(s,-1.2+o*.42+(o>3?.1:0),0,-.25+Math.sin(o*2)*.22,.16+o%3*.035)};Ve[2]=n=>{let t=[8358528,10134425],e=[7309916,8822892],i=[6450280,7832188];for(let r of[-1,1]){n.sec(1);for(let o=0;o<6;o++)for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=o%2?[.62,.42]:[.42,.62],h=.72,f=l?h+c[0]+c[1]/2:h+c[0]/2;n.block(o===0?i:t,r*f,.17+o*.335,-1.95+a*.56,c[l]*.98,.33,.545)}n.sec(1);for(let o=0;o<3;o++)for(let a=0;a<3-(o>1?1:0);a++)n.block(o===2?e:t,r*(2.04+a*.5+(o%2?.06:0)),.17+o*.335,-1.75,.48,.33,.5);n.sec(0),n.add("stone","stone",e,4,r*2.75,.22,-.95,.6,.5,.52,0,1,0),n.post(i,r*1.24,0,-.95,1.2,.1,0),n.add("flag","cloth",4160858,0,r*1.24,.86,-.9,.42,.62,.03)}let s=n.arch();n.archX("stone",i,4,0,1.02,-1.67,.87,9,.34,1.02,s);for(let r=0;r<5;r++)n.block(t,(r-2)*.68,2.2,-1.67,.66,.3,1.12);for(let r=0;r<7;r++)n.block(r%2?e:t,(r-3)*.5,2.49,-1.28,.34,.28,.3);for(let r=0;r<5;r++)n.block(t,(r-2)*.66,2.49,-2.06,.4,.28,.3);n.block(i,0,2.5,-1.68,.9,.28,.42),n.block(e,0,2.76,-1.68,.56,.24,.38);for(let r=0;r<4;r++)n.add("stone","stone",i,4,-.62+r*.42,.14,-.3+r%2*.22,.36,.3,.34,0,r,0)};Ve[3]=n=>{let t=[9071180,10846816],e=[6179128,7494213],i=[8228244,10004654],s=[12115174,14217460],r=[-2.55,-.95,.95,2.55];n.sec(0);for(let o of r)for(let a of[-2.05,-1.05])n.block(i,o,.16,a,.62,.32,.58),n.block(i,o,.47,a,.5,.3,.48);for(let o of r){for(let a of[-2.05,-1.05])n.post(e,o,.62,a,.62,.19);n.logZ(e,o,1.33,-1.55,1.5,.18),n.add("log","wood",e,1,o,.92,-1.55,.1,1.05,.1,1.05,0,0)}for(let o of[-2.05,-1.55,-1.05])for(let[a,l]of[[-2.55,-.95],[-.95,.95],[.95,2.55]])n.logX(e,(a+l)/2,1.5,o,l-a-.02+.2,.17);for(let o=0;o<17;o++)n.box("wood",t,1,(o-8)*.345,1.625,-1.55,.325,.08,1.42);for(let o of[-2.16,-.94]){for(let a of[-2.6,-1.75,1.75,2.6])n.post(e,a,1.665,o,.48,.11,1);for(let a of[-1,1])n.logX(t,a*2.12,2.18,o,1.35,.1,1)}n.sec(1);for(let o of[-.72,.72])for(let a of[-2.05,-1.05])n.post(e,o,1.665,a,1.05,.16);for(let o of[-2.05,-1.05])n.logX(e,0,2.79,o,1.75,.15),n.logX(t,0,2,o,1.6,.1,1);for(let o of[-.72,.72])n.logZ(e,o,2.93,-1.55,1.4,.14);n.gable("wood",[5203056,6584966],3,0,2.89,-1.55,1.95,1.35,.6,4,.2),n.logX(e,0,3.53,-1.55,2.05,.12);for(let o of[-1,1])n.add("lamp","lamp",16761962,0,o*.5,2.56,-.9,.2,.3,.2);n.sec(0);for(let o=0;o<6;o++)n.add("stone","crystal",s,1,(o-2.5)*.78,.12,-.2+o%3*.2,.46,.24,.38,0,o,0);for(let o=0;o<3;o++)n.logX(t,1.6,.1+(o>1?.18:0),-.35+o%2*.22+(o>1?.11:0),1,.2)};Ve[4]=n=>{let t=[14264416,15385221],e=[12881228,13999964],i=[15784624,16312520],s=[14260788,15775824];n.sec(1);for(let r=0;r<5;r++)n.ring("block","stone",r===0||r===4?e:t,4,0,r*.3,-1.75,12,1.02,.295,.32,r%2*.5,0,r<3?o=>o<.3||o>5.98:null);n.ring("block","stone",i,3,0,1.5,-1.75,12,1.02,.16,.42),[[11,.9],[9,.74],[7,.52]].forEach(([r,o],a)=>n.ring("block","stone",i,3,0,1.66+a*.25,-1.75,r,o,.25,.3,a*.5)),n.add("dome","metal",s,3,0,2.54,-1.75,.92,.32,.92),n.add("log","metal",s,2,0,2.86,-1.6,.2,.74,.2,.9,0,0);for(let r of[-1,1]){let o=r*2.25,a=-1.35;n.sec(1);for(let l=0;l<7;l++)for(let[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.block(l%3?t:e,o+c*.24,.15+l*.295,a+h*.24,.47,.29,.47);n.block(i,o,2.13,a,1.1,.12,1.1,0,3),n.add("dome","clay",[4165526,5745328],3,o,2.4,a,.9,.42,.9),n.add("cone","metal",s,0,o,2.78,a,.14,.36,.14)}n.sec(0);for(let r=0;r<3;r++)n.block(i,0,.08+r*.16,-.3-r*.24,1.1-r*.12,.16,.26+0,0,3);for(let r of[-1,1])n.jar([4165526,14725232],r*1.05,0,-.15,.22),n.jar(s,r*1.5,0,.1,.17)};Ve[5]=n=>{let t=[9066052,10906192],e=[5061192,6244950],i=[12077118,13656136],s=[15258804,16115404],r=16757575,o=(a,l,c,h,f,u,d)=>{n.sec(1);for(let g of[-1,0,1])for(let x of[-1,1])n.post(e,a+g*h*.42,0,l+x*f*.4,c,.15);for(let g of[-1,1])n.logX(e,a,c+.06,l+g*f*.4,h*1.04,.13);for(let g=0;g<4;g++)n.box("wood",t,1,a+(g-1.5)*h*.27,c+.16,l,h*.26,.08,f*1.12);for(let g of[-1,1])for(let x of[-1,1])n.post(e,a+g*h*.42,c+.2,l+x*f*.38,u,.11,2);for(let g of[-1,0,1])(g||u>.6)&&n.box("cloth",s,1,a+g*h*.27,c+.2+u/2,l+f*.38,h*.24,u*.92,.05);for(let g of[-1,1])n.box("cloth",s,1,a+g*h*.42,c+.2+u/2,l,.05,u*.92,f*.56);for(let g of[-1,1])n.logX(e,a,c+u+.26,l+g*f*.38,h*1.12,.12);n.gable("clay",d,3,a,c+u+.3,l,h*1.2,f*.8,.46,4,.24),n.logX(e,a,c+u+.82,l,h*1.3,.1,2);for(let g of[-1,1])n.add("lamp","lamp",r,0,a+g*h*.48,c+u+.13,l+f*.5,.19,.26,.19)};o(-1.95,-1.6,.55,1.45,1.2,.72,i),o(.05,-2,1,1.5,1.2,.8,i),o(2.05,-1.5,.5,1.4,1.15,.66,i),n.sec(0);for(let a of[-1,1])for(let l=0;l<3;l++)n.box("wood",t,1,a*.95+(l-1)*0,.74+0,-1.35-l*.3+.15,.62,.07,.27);for(let a of[-1,1])for(let l of[-1.2,-1.85])n.post(e,a*.95,0,l,.7,.13);for(let a of[-1.1,0,1.1])n.post(e,a,0,-.45,1.15,.1,1),n.add("lamp","lamp",r,0,a,1.32,-.45,.24,.32,.24);n.barrel(t,-2.5,0,-.35,.2,.46),n.barrel(e,2.3,0,-.3,.2,.46),n.box("wood",t,0,1.75,.17,-.2,.36,.34,.36,.5),n.barrel(t,-1.8,0,-.2,.17,.4)};Ve[6]=n=>{let t=[7303312,9145515],e=[5592698,6645386],i=[11119812,12895962],s=[14856266,15911016],r=[5917266,7101026],o=(a,l,c,h,f)=>{n.sec(1);for(let d=0;d<c;d++)n.ring("block","stone",d%4===0?e:t,4,a,d*.33,l,f,h*(1-d*.012),.325,.32,d%2*.5);let u=c*.33;n.ring("block","stone",i,3,a,u,l,f,h*1.1,.15,.46,.5),n.add("cone","clay",[4868728,6053006],3,a,u+.15+.16,l,h*2.7,.32,h*2.7),n.add("cone","clay",[5526666,6579360],3,a,u+.15+.56,l,h*1.75,.72,h*1.75),n.post(r,a,u+.95,l,.55,.06,0,"metal");for(let d=0;d<3;d++)n.add("box","metal",s,0,a,u+1.32,l+.02,.54,.08,.05,0,0,d*rn/3)};o(-1.95,-1.5,6,.52,6),o(0,-2,8,.56,6),o(1.95,-1.4,5,.52,6),n.sec(0);for(let a of[-1,1]){for(let l of[-1.62,-1.92])n.box("wood",r,1,a*1,1.38,l,1.3,.08,.28,a*.1);for(let l of[-1.77])n.post(e,a*1,0,l,1.34,.2,4,"stone")}for(let a=0;a<6;a++)n.block(a%2?i:t,(a-2.5)*.62+(a>2?.15:-.15),.17,-.55,.56,.34,.4);for(let a=0;a<4;a++)n.block(e,(a<2?-1:1)*(a%2?1.05:1.65),.47,-.55,.5,.26,.36);for(let a of[-1,1])n.add("lamp","lamp",12570879,0,a*.55,.5,-.55,.2,.3,.2)};Ve[7]=n=>{let t=[10463487,12892415],e=[8378598,11071728],i=[11958504,14064886],s=[6970502,8549020],r=[13155548,14735086],o=(l,c,h,f,u,d)=>{n.sec(1);for(let p=0;p<h;p++)n.add("hex","stone",p%2?r:s,4,l,.16+p*.32,c,f*(2-p*.16),.32,f*(2-p*.16));let g=h*.32,x=f*.62;n.add("crystal","crystal",d,3,l,g+u*.48,c,x,u,x,0,.3,0);for(let p=0;p<3;p++){let m=p/3*Hn+.5;n.add("crystal","crystal",d,1,l+Math.sin(m)*f*.5,g+u*.24,c+Math.cos(m)*f*.5,x*.55,u*.52,x*.55,Math.cos(m)*.24,0,-Math.sin(m)*.24)}};o(-2.3,-1.2,2,.46,1,t),o(2.3,-1.2,2,.46,1.05,e),o(-1.45,-2.3,4,.48,1.2,i),o(1.45,-2.3,4,.48,1.25,i),o(0,-2.7,5,.5,1.5,t),n.sec(0);for(let l of[-1,1])for(let c=0;c<3;c++)n.add("hex","stone",c%2?r:s,4,l*1.06,.15+c*.3,-1.15,.62-c*.04,.3,.62-c*.04);let a=n.arch();n.archX("crystal",e,3,0,.95,-1.15,1.04,11,.3,.36,a);for(let l=0;l<5;l++){let c=rn*(.2+l*.15);n.add("crystal","crystal",i,1,Math.cos(c)*1.32,.95+Math.sin(c)*1.36,-1.15,.17,.5,.17,0,0,c-rn/2)}for(let l=0;l<9;l++)n.add("hex","stone",s,4,(l-4)*.62,.13,-.35+l%2*.28,.52,.26,.52);for(let l=0;l<9;l+=2)n.add("crystal","crystal",l%4?t:e,1,(l-4)*.62,.48,-.35+l%2*.28,.22,.5,.22,0,l,.1);for(let l=0;l<6;l++){let c=[-2.85,-1.9,-.75,.75,1.9,2.85][l];n.add("hex","stone",r,4,c,.3,-1.85,.5,.6,.5),n.add("crystal","crystal",l%2?i:e,1,c,.93,-1.85,.24,.7,.24,0,l,0)}for(let l of[-1,1])for(let c=0;c<4;c++)n.add("crystal","crystal",c%2?t:i,1,l*(1.7+c*.3),.3,-.75+c%2*.2,.2,.6,.2,0,c,l*-.12)};Ve[8]=n=>{let t=[10119764,11566694],e=[8016708,9200208],i=[13135930,14715468],s=[6267020,7911586],r=[6965816,8280645],o=[-2.55,-.85,.85,2.55];o.forEach((a,l)=>{n.sec(1);for(let c=0;c<5;c++)for(let h of[-2.2,-1.75])n.block(c===0?e:t,a,.16+c*.32,h,c===0?.6:.5,.315,.44);for(let c of[-2.2,-1.75])n.block(t,a,1.76,c,.32,.315,.44),n.block(t,a,2,c,.32,.16,.44)}),n.sec(0);for(let a=0;a<3;a++){let l=n.arch();n.archX("stone",e,4,o[a]+.85,1.24,-1.975,.7,7,.26,.84,l,.28)}for(let a=0;a<9;a++)n.block(t,(a-4)*.66,2.18,-1.975,.64,.2,.96);for(let a=0;a<8;a++){let l=(a-3.5)*.73;n.box("metal",i,3,l,2.32,-1.975,.71,.07,.66);for(let c of[-2.31,-1.64])n.box("metal",a%3?i:s,1,l,2.47,c,.71,.24,.06)}for(let a of[-1,1]){let l=a*1.72;for(let c=0;c<2;c++)n.block(e,l+(c-.5)*.6,.12,-.75,.5,.24,.7);for(let c=0;c<3;c++)n.add("drum","metal",c===1?s:i,3,l,.42+c*.36,-.75,.98,.35,.98);n.add("dome","metal",i,3,l,1.44,-.75,.96,.24,.96),n.add("log","metal",s,1,l,1.68,-.75,.16,.3,.16);for(let c=0;c<2;c++)n.add("log","metal",i,1,l,.98,-1.4-c*0,.16,.55,.16,rn/2,0,0)}for(let a of[-1.02,-.5])for(let l of[-1,1])n.add("log","wood",r,2,l*.3,.5,a,.13,1.1,.13,0,0,l*.4);n.logZ(r,0,1,-.76,.85,.15);for(let a=0;a<8;a++){let l=a/8*Hn;n.add("box","wood",r,1,Math.cos(l)*.33,1+Math.sin(l)*.33,-.76,.5,.08,.1,0,0,l,{tie:1})}for(let a=0;a<10;a++){let l=a/10*Hn;n.add("box","metal",i,1,Math.cos(l)*.64,1+Math.sin(l)*.64,-.76,.12,.42,.3,0,0,l,{tie:1})}for(let a=0;a<4;a++)n.barrel(r,[-2.75,-2.4,2.45,2.8][a],0,[-.2,.12,.1,-.25][a],.18,.42)};Ve[9]=n=>{let t=[15131374,16315642],e=[11843282,13159138],i=[15775818,16765034],s=[8315629,11597048],r=[9081018,10265290];for(let o=0;o<2;o++)n.ring("block","stone",o?t:e,4,0,o*.3,-1.75,13,1.5-o*.2,.295,.5,o*.5);n.sec(1),n.ring("block","stone",t,4,0,0,-1.75,8,.82,.6,.62),n.add("hex","stone",e,4,0,.3,-1.75,1.1,.6,1.1);for(let o=0;o<8;o++){let a=(o+.5)/8*Hn,l=Math.sin(a)*1.12,c=-1.75+Math.cos(a)*1.12;for(let h=0;h<3;h++)n.add("hex","stone",h===1?e:t,4,l,.8+h*.4,c,.3,.4,.3)}n.ring("block","stone",t,3,0,1.8,-1.75,8,1.12,.2,.46),n.ring("block","metal",i,3,0,2,-1.75,8,1.02,.16,.4,.5),n.ring("block","stone",e,3,0,2.16,-1.75,8,.82,.24,.4),n.ring("block","stone",t,3,0,2.4,-1.75,6,.56,.22,.42,.5),n.add("dome","crystal",s,3,0,2.84,-1.75,1.3,.44,1.3),n.add("crystal","crystal",i,1,0,3.4,-1.75,.3,.8,.3);for(let o=0;o<3;o++)n.add("hex","crystal",s,2,0,.78+o*.36,-1.75,.44,.36,.44);for(let o of[-1,1]){n.sec(1);for(let a=0;a<5;a++)n.add("hex","stone",a%2?e:r,4,o*2.6,.17+a*.34,-1.5,.62-a*.03,.34,.62-a*.03);n.block(t,o*2.6,1.78,-1.5,.78,.14,.78,0,3),n.add("crystal","crystal",s,2,o*2.6,2.3,-1.5,.4,.95,.4);for(let a=0;a<3;a++){let l=a/3*Hn+.5;n.add("box","metal",i,1,o*2.6+Math.sin(l)*.3,2.12,-1.5+Math.cos(l)*.3,.08,.56,.08,Math.cos(l)*.25,0,-Math.sin(l)*.25)}}n.sec(0);for(let o=0;o<4;o++)n.block(t,0,.07+o*.14,.35-o*.22,1.2-o*.06,.14,.24,0,3);for(let o of[-1,1])n.add("hex","stone",r,4,o*1.2,.2,.15,.42,.4,.42),n.add("lamp","lamp",16773304,0,o*1.2,.58,.15,.24,.34,.24)};Ve[10]=n=>{let t=[15721160,16511710],e=[9405556,11050122],i=[9724990,11566160],s=[6177328,7492156],r=[13146704,14463080],o=16050900,a=-1.05,l=-2;n.sec(1);for(let u=0;u<8;u++)n.ring("block",u<2?"stone":"clay",u<2?e:t,u<2?4:3,a,u*.32,l,9,.98-u*.05,.315,.3,u%2*.5,0,u>0&&u<3?d=>d<.3||d>5.98:null);n.ring("log","wood",s,2,a,2.56,l,9,.6,.1,.3),n.add("cone","thatch",r,3,a,2.66+.2,l,1.62,.4,1.62),n.add("cone","thatch",r,3,a,3.06+.34,l,1.05,.7,1.05),n.logZ(s,a,2.36,l+.78,1,.16);let c=l+1.22;n.add("hex","wood",s,2,a,2.36,c,.34,.16,.34,rn/2,0,0,{tie:1});for(let u=0;u<4;u++){let d=u*rn/2+.45,g=Math.cos(d),x=Math.sin(d);n.add("box","wood",i,1,a+g*.82,2.36+x*.82,c+.02,1.4,.09,.08,0,0,d,{tie:1});for(let p of[.55,1])n.add("box","cloth",o,0,a+g*(p+.05)-x*.2,2.36+x*(p+.05)+g*.2,c+.02,.42,.32,.04,0,0,d,{tie:1})}let h=1.75,f=-1.65;n.sec(1);for(let u of[-1,0,1])for(let d of[-1,1])n.block(e,h+u*.68,.1,f+d*.5,.34,.2,.34),n.post(s,h+u*.68,.2,f+d*.5,.42,.17);for(let u of[-1,1])n.logX(s,h,.7,f+u*.5,1.9,.16);for(let u=0;u<5;u++)n.box("wood",i,1,h+(u-2)*.37,.82,f,.36,.08,1.4);for(let u=0;u<5;u++){let d=.97+u*.21;for(let g of[-1,1])n.logX(i,h,d,f+g*.56,1.84,.21);for(let g of[-1,1])n.logZ(i,h+g*.74,d+.105,f,1.3,.21)}for(let u of[-1,1])n.logX(s,h,2.02,f+u*.56,1.95,.21);n.gable("thatch",r,2,h,2.12,f,2.05,1.25,.66,5,.2),n.logX(s,h,2.86,f,2.1,.12),n.sec(0),n.ring("block","stone",e,4,.35,0,-.5,7,.3,.34,.18);for(let u of[-1,1])n.post(s,.35+u*.44,0,-.5,1.02,.1);n.logX(s,.35,1.07,-.5,1.05,.1),n.gable("wood",i,1,.35,1.1,-.5,1.05,.5,.28,2,.1);for(let[u,d,g]of[[-2.5,-.75,.8],[-1.75,-.3,.6],[2.5,-.25,.62]])n.add("drum","thatch",r,1,u,.2,d,g,.4,g),n.add("dome","thatch",r,1,u,.4+g*.24,d,g,g*.48,g);for(let u=0;u<3;u++)n.add("stone","cloth",[14206106,15259828],0,1.35+u*.36,.15,-.35+u%2*.2,.34,.32,.3,0,u,0)};Ve[11]=n=>{let t=[15921126,16776694],e=[12728884,13913666],i=[6253176,7898260],s=[4865596,6049354],r=[8152144,9862244],o=[4161400,5544592],a=16765040,l=.95,c=-1.95;n.sec(1);for(let u=0;u<2;u++)n.ring("block","stone",i,4,l,u*.28,c,10,1.05-u*.1,.275,.46,u*.5);n.add("hex","stone",i,4,l,.28,c,1.05,.56,1.05);for(let u=0;u<9;u++)n.ring("block","clay",(u>>1)%2?e:t,3,l,.56+u*.29,c,8,.76-u*.032,.285,.28,u%2*.5);n.ring("block","stone",i,3,l,3.17,c,8,.62,.12,.5),n.add("hex","stone",i,3,l,3.23,c,.62,.12,.62);for(let u=0;u<6;u++){let d=(u+.5)/6*Hn;n.add("log","metal",s,1,l+Math.sin(d)*.42,3.29+.3,c+Math.cos(d)*.42,.07,.6,.07)}n.add("lamp","lamp",a,0,l,3.29+.24,c,.42,.48,.42),n.add("hex","metal",s,2,l,3.93,c,.96,.08,.96),n.add("dome","metal",e,3,l,4.13,c,.9,.32,.9),n.add("cone","metal",a,0,l,4.4,c,.1,.24,.1),n.sec(1);let h=-1.85,f=-1.6;for(let u=0;u<4;u++)for(let d of[-1,1])for(let g=0;g<4;g++)d>0&&g===2&&u<3||n.block(u?t:i,h+(g-1.5)*.44+(u%2?.04:-.04),.15+u*.29,f+d*.52,.43,.285,.3,0,3);for(let u=0;u<4;u++)for(let d of[-1,1])n.block(u?t:i,h+d*.78,.15+u*.29,f,.28,.285,.72,0,3);for(let u of[-1,0,1])n.logX(s,h,1.22,f+u*.52,2.05,.13);n.gable("clay",o,2,h,1.28,f,2.05,1.3,.66,5,.16),n.logX(s,h,2,f,2.1,.11),n.block(i,h-.5,1.95,f-.3,.3,.6,.3,0,3),n.sec(0);for(let u of[-2.75,-1.75,-.75])for(let d of[-.55,.1])n.post(s,u,0,d,.5,.16);for(let u of[-.55,.1])n.logX(s,-1.75,.57,u,2.3,.13);for(let u=0;u<7;u++)n.box("wood",r,1,-2.7+u*.32,.67,-.22,.3,.07,.95);n.box("wood",r,0,-2.4,.88,-.3,.36,.34,.36,.3),n.barrel(r,-1.2,.71,-.3,.17,.4),n.post(s,-.72,.71,-.55,.7,.08,1),n.add("lamp","lamp",a,0,-.72,1.56,-.55,.22,.3,.22);for(let u=0;u<7;u++)n.add("stone","stone",i,4,.15+u*.44,.2,-.35+u%2*.35,.55,.42,.46,0,u*1.3,0)};Ve[12]=n=>{let t=[9341592,11183796],e=[11033668,12874842],i=[11056324,12898524],s=[13663300,15243868],r=16742946,o=[9070160,10648160];n.sec(1);for(let a=0;a<5;a++){let l=4-(a>2?1:0),c=.5;for(let h=0;h<l;h++)for(let f=0;f<2;f++){let u=(h-(l-1)/2)*c;if(a<2&&f&&Math.abs(u)<.3){a||n.add("stone","lamp",r,0,u,.2,-1.62,.42,.4,.4,0,h,0);continue}n.block(a%2?t:e,u,.17+a*.33,-2.25+f*.5,c-.01,.325,.49)}}n.add("drum","metal",s,3,0,1.66+.24,-2,1.1,.48,1.1),n.add("dome","lamp",r,0,0,2.2,-2,.86,.12,.86);for(let a of[-1,1]){n.sec(1);for(let l=0;l<9;l++)n.ring("block","clay",l%3?e:t,3,a*1.75,l*.31,-2.25,6,.44-l*.012,.305,.26,l%2*.5);n.ring("block","stone",t,3,a*1.75,2.79,-2.25,6,.42,.2,.4),n.add("stone","lamp",r,0,a*1.75,2.9,-2.25,.36,.3,.36,0,a,0)}n.sec(1);for(let a of[-1,1]){n.block(t,a*2.55,.14,-1.05,.6,.28,.6);for(let l of[-1,1])n.add("log","metal",i,2,a*2.55+l*.14,.28+.7,-1.05,.15,1.4,.15);n.box("metal",i,3,a*2.55,1.74,-1.05,.6,.12,.5),n.add("log","metal",i,2,a*2.55,1.8+.4,-1.05,.2,.8,.2)}for(let a=0;a<3;a++)n.box("metal",a%2?s:i,3,(a-1)*1.86,2.68,-1.05,1.84,.16,.3).tie=1;for(let a=0;a<3;a++)n.add("box","metal",i,1,0,2.5-a*.22,-1.05,.1,.2,.1,0,a*.8,0,{tie:1});n.add("drum","metal",s,2,0,1.76,-1.05,.7,.44,.7,0,0,0,{tie:1,heavy:1}),n.add("dome","lamp",r,0,0,2,-1.05,.5,.08,.5,0,0,0,{tie:1}),n.sec(0),n.block(t,1.1,.16,-.35,.5,.32,.4),n.box("metal",i,3,1.1,.44,-.35,.78,.22,.3);for(let a=0;a<3;a++)n.logX(o,-1.25,.1+(a>1?.18:0),-.5+a%2*.22+(a>1?.11:0),1,.2);for(let a=0;a<5;a++)n.box("metal",s,2,-2.35+a%3*.1,.07+a*.13,-.35,.6,.12,.3,a*.2);for(let a of[-1,1])n.post(o,a*.55,0,-.1,.7,.11,1),n.add("lamp","lamp",r,0,a*.55,.87,-.1,.26,.34,.26);n.post(i,2.2,0,-.3,.6,.34,2,"metal")};Ve[13]=n=>{let t=[12071980,13387834],e=[15918802,16774886],i=[3107432,4227710],s=[9078928,10789546],r=[4993584,6176828],o=[14723132,15777880],a=16764792,l=(h,f,u,d,g,x,p)=>{for(let y=0;y<p;y++)for(let A of[-1,1])n.post(t,h+(y/(p-1)-.5)*d,u,f+A*g/2,x,.13);for(let y=0;y<p-1;y++){let A=h+((y+.5)/(p-1)-.5)*d,b=d/(p-1)-.15;n.box("cloth",e,1,A,u+x*.45,f-g/2,b,x*.9,.05),(p%2||y!==(p-2)/2)&&n.box("cloth",e,1,A,u+x*.45,f+g/2,b,x*.9,.05)}for(let y of[-1,1])n.logX(r,h,u+x+.06,f+y*g/2,d*1.16,.12);let m=.34,_=u+x+.1,M=n.list.length;n.gable("clay",i,2,h,_,f,d*1.34,g,m,4,.34);for(let y=M;y<n.list.length;y++)n.list[y].tie=1;for(let y of[-1,1])n.box("wood",o,0,h,_-.06,f+y*(g/2+.31),d*1.4,.05,.07).tie=1;return n.logX(o,h,_+m+.06,f,d*1.42,.1,2),_+m+.11};n.sec(0);for(let h=0;h<5;h++)for(let f of[0,1])n.block(s,(h-2)*.62,.12,-2.45+f*.75,.61,.24,.74);n.block(s,0,.07,-1.14,1,.14,.3),n.sec(1);let c=l(0,-2.07,.24,1.9,1.05,.74,4);n.box("wood",r,3,0,c+.05,-2.07,1.6,.1,1),c=l(0,-2.07,c+.1,1.35,.8,.6,4),n.box("wood",r,3,0,c+.05,-2.07,1.1,.1,.74),c=l(0,-2.07,c+.1,.85,.58,.5,2),n.add("cone","metal",o,1,0,c+.28,-2.07,.2,.56,.2);for(let h of[-1,1]){n.sec(1),n.block(s,h*2.4,.1,-1.75,1.15,.2,1.1);let f=l(h*2.4,-1.75,.2,.84,.74,.72,2);n.add("dome","metal",o,0,h*2.4,f+.08,-1.75,.2,.18,.2)}n.sec(1);for(let h of[-1,1])n.block(s,h*.85,.09,-.5,.34,.18,.34),n.post(t,h*.85,.18,-.5,1.42,.17,3);n.logX(t,0,1.3,-.5,2,.1),n.box("wood",t,3,0,1.68,-.5,2.35,.15,.2),n.box("wood",r,2,0,1.8,-.5,2.6,.09,.3),n.box("wood",o,0,0,1.49,-.5,.2,.24,.12),n.sec(0);for(let h of[-1,1])for(let[f,u]of[[1.55,-.3],[2.55,-.55]])n.add("hex","stone",s,4,h*f,.1,u,.36,.2,.36),n.post(s,h*f,.2,u,.4,.16,3,"stone"),n.add("lamp","lamp",a,0,h*f,.78,u,.28,.36,.28),n.add("cone","stone",s,2,h*f,1.03,u,.46,.16,.46)};Ve[14]=n=>{let t=[7107216,8817836],e=[12895962,14474992],i=[10127986,11838084],s=[14195764,15775820],r=[3686510,4870790],o=[4078160,5261924],a=16768144,l=[9099500,11857144],c=-2.05;n.sec(1);for(let f=0;f<6;f++)for(let u=0;u<3;u++)for(let d=0;d<3;d++){if(u===1&&d===1||u===1&&d===2&&f<3)continue;let g=u!==1&&d!==1;n.block(f===0||f%2&&g?e:t,(u-1)*.5,.165+f*.33,c+(d-1)*.5,.49,.325,.49)}n.block(e,0,2.04,c,1.75,.12,1.7,0,3);for(let f of[-1,1])for(let u of[-1,1])for(let d=0;d<3;d++)n.block(d%2?t:e,f*.6,2.1+.165+d*.33,c+u*.56,.36,.325,.36);n.add("drum","metal",s,3,0,2.62,c+.58,1.02,.2,1.02,rn/2,0,0,{tie:1}),n.add("drum","clay",[16774880,16774880],1,0,2.62,c+.7,.84,.06,.84,rn/2,0,0,{tie:1}),n.add("box","metal",o,0,0,2.62+.14,c+.75,.06,.34,.03,0,0,0,{tie:1}),n.add("box","metal",o,0,.09,2.62-.04,c+.75,.05,.24,.03,0,0,1.15,{tie:1}),n.block(e,0,3.15,c,1.72,.12,1.6,0,3);for(let f of[-1,1])for(let u of[-1,1])n.post(o,f*.55,3.21,c+u*.5,.55,.13);for(let f of[-1,1])n.logX(o,0,3.82,c+f*.5,1.4,.12);n.logZ(o,0,3.94,c,1.3,.12),n.add("log","metal",o,1,0,3.8,c,.07,.2,.07,0,0,0,{tie:1}),n.add("dome","metal",s,2,0,3.55,c,.5,.4,.5,0,0,0,{tie:1}),n.gable("clay",r,3,0,3.96,c,1.5,1.1,.52,4,.16),n.list.slice(-8).forEach(f=>{f.tie=1}),n.add("cone","metal",s,0,0,4.64,c,.12,.36,.12);let h=(f,u,d,g,x,p,m)=>{for(let _ of[-1,1])n.block(t,f,.1,d+_*.36,.5,.2,.24),n.post(o,f,.2,d+_*.36,u-.27,.15,2,"metal");n.logZ(i,f,u,d,1,.16,2,"metal"),n.add("drum","metal",p,3,f,u,d,g*2,.22,g*2,rn/2,0,0,{tie:1});for(let _=0;_<x;_++){let M=_/x*Hn+m;n.add("box","metal",p,1,f+Math.cos(M)*(g+.07),u+Math.sin(M)*(g+.07),d,.2,.17,.2,0,0,M,{tie:1})}};n.sec(0),h(-1.95,1.08,-1.35,.64,12,s,0),h(1.95,1.08,-1.35,.64,12,i,.13),h(-.98,.55,-.75,.3,8,i,.2),h(.98,.55,-.75,.3,8,s,0);for(let f of[-1,1]){n.sec(1);for(let u=0;u<6;u++)n.add("hex","stone",u%2?t:e,4,f*2.65,.16+u*.32,-2.5,.66-u*.03,.32,.66-u*.03);n.add("crystal","crystal",l,2,f*2.65,2.4,-2.5,.42,1,.42)}n.sec(0);for(let f=0;f<7;f++)n.block(f%2?e:t,(f-3)*.72,.13,-.1+f%2*.1,.68,.26,.36);for(let f of[-1,1])n.add("lamp","lamp",a,0,f*1.44,.26+.17,-.1,.24,.34,.24)};Ve[15]=n=>{let t=[10476784,12906746],e=[7321824,9425134],i=[15267066,16777215],s=[9085112,10795212],r=[14202096,15519994],o=[6969960,8153720];for(let a of[-1,1]){let l=a*2.15,c=-1.95;n.sec(1);for(let h=0;h<7;h++)n.ring("block",h%3?"crystal":"stone",h%3?h%2?t:e:i,h%3?3:4,l,h*.33,c,7,.52-h*.012,.325,.3,h%2*.5);n.ring("block","stone",i,3,l,2.31,c,7,.56,.14,.44,.5),n.add("cone","crystal",r,3,l,2.45+.5,c,1.3,1,1.3),n.add("crystal","crystal",t,0,l,3.16,c,.16,.5,.16)}for(let a of[-1,1]){n.sec(1);for(let l=0;l<9;l++)for(let c of[-1,1])n.block(l%2?e:t,a*.98,.165+l*.33,-1.75+c*.27,.46-l%2*.04,.325,.52,0,3).m=l%4?"crystal":"stone"}n.sec(0);for(let a of[-1,1])n.box("stone",i,3,0,3.07,-1.75+a*.27,2.5,.2,.5);for(let a of[-1,0,1])n.add("crystal","crystal",r,1,a*.8,3.17+.32,-1.75,.26,.7,.26);n.weight(0,2.97,-1.62,4,.7,5926022),n.sec(1);for(let a=0;a<3;a++)n.ring("block","crystal",a%2?t:e,3,0,a*.28,-1.75,8,.6-a*.1,.275,.24,a%2*.5,0,a<2?l=>l<.3||l>5.98:null);n.add("dome","crystal",r,3,0,.96,-1.75,.95,.26,.95),n.sec(0);for(let a of[-1,1]){let l=a*1.25,c=-.25;n.add("ball","clay",i,1,l,.24,c,.52,.5,.52),n.add("ball","clay",i,1,l,.62,c,.38,.38,.38),n.add("ball","clay",i,0,l,.9,c,.27,.27,.27),n.add("drum","wood",o,0,l,1.09,c,.24,.16,.24)}for(let a=0;a<7;a++){if(a===3)continue;let l=(a-3)*.82;Math.abs(Math.abs(l)-1.25)<.5&&Math.abs(l)>1||(n.add("hex","stone",s,4,l,.14,-.55,.46,.28,.46),n.add("crystal","crystal",a%2?t:r,1,l,.6,-.55,.26,.7,.26,0,a,0))}};Ve[16]=n=>{let t=[14170172,15092808],e=[16773852,16775920],i=[3108800,4491480],s=[15774768,16435280],r=[6964790,8279620],o=[3711096,5290128],a=16765040,l=10,c=-1.95,h=1.42,f=1.25;n.sec(0),n.post(r,0,0,c,3,.17),n.sec(1);for(let p=0;p<l;p++){let m=(p+.5)/l*Hn,_=Math.sin(m)*h,M=c+Math.cos(m)*h;M<-3.25||n.post(p%2?t:s,_,0,M,f,.12)}for(let p=0;p<l;p++){let m=p/l*Hn,_=Math.sin(m)*h*.96,M=c+Math.cos(m)*h*.96;p!==0&&M>-3.1&&n.add("box","cloth",p%2?e:t,1,_,f*.48,M,.74,f*.92,.05,0,m,0);let y=f+.02,A=2.62,b=h+.16,v=.1,w=Math.hypot(b-v,A-y),I=Math.atan2(A-y,b-v),R=(b+v)/2;for(let[D,O]of[[.25,.9],[.75,.42]]){let N=b+(v-b)*D,B=y+(A-y)*D;n.slope("box","cloth",p%2?t:e,1,Math.sin(m)*N,B,c+Math.cos(m)*N,O,.05,w*.51,m,I,{tie:1})}}n.add("ball","metal",s,0,0,3.1,c,.24,.24,.24),n.flag(t[0],.03,3.34,c,.5,.28),n.post(r,0,3.18,c,.34,.05,0);let u=-2.35,d=-.9;n.sec(1),n.add("drum","wood",i,3,u,.1,d,1.35,.2,1.35),n.post(s,u,.2,d,1.15,.16);for(let p=0;p<5;p++){let m=p/5*Hn+.3,_=u+Math.sin(m)*.5,M=d+Math.cos(m)*.5;n.post(e,_,.2,M,1.15,.06,1,"metal"),n.add("ball","clay",[t,i,o,s,e][p],0,_,.68,M,.27,.22,.34,0,m+1.57,0)}n.add("drum","wood",t,2,u,1.41,d,1.4,.12,1.4),n.add("cone","cloth",s,2,u,1.72,d,1.36,.5,1.36),n.add("ball","metal",t,0,u,2,d,.16,.16,.16);let g=2.25,x=-1.05;n.sec(1);for(let p of[-1,1]){n.block([9078416,10525864],g+p*.52,.1,x,.34,.2,.5);for(let m=0;m<2;m++)n.post(m?t:e,g+p*.52,.2+m*1.15,x,1.15,.15)}n.sec(0),n.logX(r,g,2.57,x,1.4,.17),n.add("lamp","lamp",a,0,g-.52,2.8,x,.2,.3,.2),n.add("lamp","lamp",a,0,g+.52,2.8,x,.2,.3,.2),n.weight(g,2.49,x,4,.58);for(let p=0;p<3;p++)for(let m=0;m<2;m++)n.box("wood",[t,e,i,s][(p+m)%4],1,g+(p<3?(m-.5)*.4:0),.18+p*.36,x,.38,.35,.4,0);n.sec(0);for(let p=0;p<6;p++)n.add("ball","clay",[t,s,i,o,e,t][p],0,-.95+p*.38,.16,-.1+p%2*.2,.32,.32,.32);for(let p of[-1,1])n.post(r,p*1.35,0,.1,.9,.09,1),n.add("lamp","lamp",a,0,p*1.35,1.07,.1,.24,.32,.24)};Ve[17]=n=>{let t=[6969920,8417358],e=[4208686,5260856],i=[6056536,7635564],s=[10501212,12079212],r=[14735544,15788236],o=[4870232,6186608],a=9236576,l=12611839,c=[4867176,6051456],h=-1.35,f=-1.9;n.sec(1);for(let p of[-1,0,1])for(let m of[-1,1])for(let _=0;_<3;_++)n.block(i,h+p*.52,.135+_*.267,f+m*.46,.42-_*.03,.265,.42-_*.03);for(let p of[-1,1])n.logX(e,h,.87,f+p*.48,1.6,.15);for(let p=0;p<4;p++)n.box("wood",t,1,h+(p-1.5)*.4,.98,f,.39,.08,1.35);for(let p=0;p<9;p++){let m=h+p*.045,_=1.13+p*.22;for(let M of[-1,1])n.logX(p%2?t:e,m,_,f+M*.44,1.3,.22);for(let M of[-1,1])n.logZ(p%2?e:t,m+M*.5,_+.02,f,.72,.2)}let u=h+.4,d=3;for(let p of[-1,1])n.logX(e,u,d+.11,f+p*.44,1.45,.2);n.box("wood",t,2,u,d+.25,f,1.5,.08,1.2),n.add("cone","thatch",c,3,u,d+.29+.24,f,1.7,.48,1.5),n.add("cone","thatch",c,3,u+.05,d+.77+.34,f,1,.68,.9),n.add("lamp","lamp",a,0,h+.72,1.33,f+.56,.2,.3,.2).tie=1;let g=1.5,x=-1.55;n.sec(1);for(let p of[-1,1]){for(let m of[-1,1])n.post(e,g+p*.98,0,x+m*.3,2.5,.16);n.logZ(e,g+p*.98,2.57,x,.9,.15)}n.sec(0),n.logX(t,g,2.72,x,2.4,.19),n.weight(g,2.63,x,3,.6,5918792);for(let p=0;p<5;p++){let m=p/5*Hn;n.add("stone","stone",i,4,g+Math.sin(m)*.42,.15,x+Math.cos(m)*.42,.34,.3,.34,0,p,0)}n.add("drum","metal",o,3,g,.5,x,1.1,.44,1.1),n.add("drum","metal",o,3,g,.84,x,1.24,.24,1.24),n.add("dome","lamp",a,0,g,1.01,x,1,.12,1),n.sec(0);for(let p of[-1,1])n.post(e,.1+p*.5,0,-.75,1.05,.1,1);for(let p of[.42,.92]){n.box("wood",t,1,.1,p,-.75,1.2,.06,.36);for(let m=0;m<3;m++)n.add("jar",m%2?"lamp":"clay",[l,[4165526,5745328],a,[13656136,14711388]][(m*2+(p>.5?1:0))%4],0,.1+(m-1)*.36,p+.18,-.75,.24,.3,.24)}for(let[p,m,_,M]of[[-2.6,-.6,1,s],[-2.1,-.05,.7,[14719548,15774804]],[2.65,-.45,.95,s],[1.25,-.1,.65,[6969520,8417480]],[-.85,-.25,.55,s]])n.post(r,p,0,m,.62*_,.24*_,2,"clay"),n.add("dome","clay",M,2,p,(.62+.17)*_,m,.86*_,.36*_,.86*_)};Ve[18]=n=>{let t=[10135736,12109008],e=[5134952,6319742],i=[15230012,16022608],s=[16773336,16775402],r=[10120260,11830360],o=[13155496,14471872],a=[14723132,15777880],l=[3112842,4496036],c=-1.95,h=3.32;for(let u of[-1,1]){let d=u*2.1;n.sec(1),n.block(o,d,.12,c,1.1,.24,1.1);for(let g=0;g<3;g++){let x=.24+g*.92;for(let p of[-1,1])for(let m of[-1,1])n.post(e,d+p*.36,x,c+m*.36,.84,.12,2,"metal");n.box("metal",t,3,d,x+.88,c,.98,.08,.98);for(let p of[-1,1])n.add("log","metal",t,1,d,x+.42,c+p*.4,.07,1.05,.07,0,0,(g%2?1:-1)*.75)}n.add("cone","metal",i,2,d,3+.16,c,.5,.32,.5),n.add("lamp","lamp",16769184,0,d-u*.3,3.1,c+.42,.17,.24,.17)}let f=[[-1.72,.5,.5],[-1.22,.84,.5],[-.62,1.08,.7],[.08,1.14,.7],[.73,1.02,.6],[1.26,.78,.46],[1.7,.46,.42]];n.sec(0),f.forEach(([u,d,g],x)=>n.add("drum","cloth",x%2?s:i,2,u,h,c,d,g,d,0,0,rn/2,x===3?{tie:1,heavy:1}:{tie:1})),n.add("box","cloth",l,1,1.72,h+.42,c,.42,.46,.06,0,0,0,{tie:1}),n.add("box","cloth",l,1,1.72,h,c+.34,.42,.06,.4,0,0,0,{tie:1});for(let u of[-1,1])n.add("log","metal",e,1,u*.42+.05,h-.68,c,.06,.4,.06,0,0,0,{tie:1});n.add("box","wood",r,2,.05,h-1,c,1.25,.3,.46,0,0,0,{tie:1}),n.add("ball","metal",a,0,-.68,h-1,c,.2,.2,.2,0,0,0,{tie:1}),n.sec(1);for(let u=0;u<4;u++)for(let d of[-1,1])for(let g=0;g<5;g++)d>0&&g===2&&u<3||n.block(u%2?o:s,(g-2)*.5+(u%2?.04:-.04),.15+u*.29,c+.1+d*.62,.49,.285,.3,0,3);for(let u=0;u<4;u++)for(let d of[-1,1])for(let g of[-1,1])n.block(u%2?s:o,d*1.1,.15+u*.29,c+.1+g*.23,.28,.285,.46,0,3);for(let u of[-1,0,1])n.logX(r,0,1.22,c+.1+u*.6,2.5,.12);n.gable("metal",l,3,0,1.28,c+.1,2.45,1.45,.46,5,.14),n.sec(0);for(let u=0;u<9;u++)n.box("wood",u%2?r:a,1,-2.35+u%3*.46+(u>5?.23:0),.2+(u/3|0)*.39,-.25,.42,.38,.42,u*.15%.2);for(let u=0;u<3;u++)n.box("wood",r,1,1.65+u*.5,.17,-.3,.42,.34,.4,u*.3);n.add("drum","metal",t,2,.5,.22,-.2,.46,.44,.46),n.post(e,0,0,-.2,1.1,.08,1,"metal"),n.flag(i[0],.03,.92,-.2,.5,.3)};Ve[19]=n=>{let t=[15265010,16448767],e=[10134708,11845326],i=[4607584,5791860],s=[14698556,15622224],r=[2903200,3956922],o=[8315629,11597048],a=[15773756,16304224],l=11464959,c=-2;n.sec(0),n.ring("block","stone",e,4,0,0,c,9,.78,.22,.5),n.add("hex","metal",i,4,0,.15,c,.92,.3,.92),n.sec(1);for(let f=0;f<4;f++){let u=f/4*Hn+rn/4;n.add("box","metal",s,2,Math.sin(u)*.46,.3+.34,c+Math.cos(u)*.46,.09,.68,.4,0,u,0)}n.add("cone","metal",i,2,0,.44,c,.62,.28,.62);for(let f=0;f<6;f++)n.add("drum","metal",f===2||f===5?s:t,3,0,.58+.2+f*.4,c,.74-(f>3?(f-3)*.07:0),.4,.74-(f>3?(f-3)*.07:0));n.add("cone","metal",s,3,0,2.98+.33,c,.58,.66,.58),n.add("ball","crystal",o,0,0,2.2,c+.36,.26,.26,.12).tie=1;let h=1.35;n.sec(1);for(let f=0;f<4;f++){for(let u of[-1,1])for(let d of[-1,1])n.post(i,h+u*.26,f*.8,c+d*.26,.74,.1,2,"metal");n.box("metal",a,3,h,f*.8+.77,c,.74,.06,.74)}n.sec(0),n.box("metal",a,3,h+.25,3.3,c,2.1,.14,.24),n.weight(h+1,3.23,c,3,.56,5397616);for(let f of[1.5,2.3])n.box("metal",e,1,h-.62,f+.1,c,.62,.07,.2).tie=1;for(let[f,u,d,g]of[[-2.2,-1.75,1.45,o],[2.35,-1.95,1.05,a]]){n.sec(1);for(let x=0;x<2;x++)n.ring("block","metal",x?t:e,3,f,x*.28,u,9,d*.44,.275,.2,x*.5,0,d>1.2?p=>p<.3||p>5.98:null);n.add("hex","stone",e,3,f,.25,u,d*.46,.5,d*.46),n.add("dome",d>1.2?"crystal":"metal",g,3,f,.56+d*.24,u,d,d*.48,d),n.add("lamp","lamp",l,0,f,.56+d*.48+.12,u,.17,.26,.17)}n.sec(0);for(let[f,u]of[[-1.25,-.55],[-2.35,-.35]]){n.post(e,f,0,u,.62,.1,2,"metal"),n.add("box","metal",i,2,f,.66,u,.2,.1,.5,.45,0,0);for(let d of[-1,1])n.add("box","crystal",r,1,f+d*.28,.72,u,.5,.05,.62,.45,0,0,{tie:1})}for(let f=0;f<4;f++)n.box("metal",f%2?t:a,2,1.5+f%3*.48-(f>2?-.24:0),.18+(f>2?.36:0),-.5,.44,.35,.42);for(let f=0;f<5;f++)n.add("stone","stone",[9079958,10790576],4,-.6+f*.52,.14,.05+f%2*.2,.36,.28,.34,0,f*1.7,0);n.post(e,.1,0,-.6,1.15,.06,1,"metal"),n.add("box","cloth",3108816,0,.36,1.06,-.6,.5,.15,.03).tie=1,n.add("box","cloth",16306224,0,.36,.91,-.6,.5,.15,.03).tie=1};var eM=[[[-1.92,0,-.5],[1.92,1.925,-1.3],[0,0,-1.6]],[[-.3,0,-1.72],[-1.75,.65,-1.9,.13,.36],[1.745,0,-1.1,.15]],[[.5,0,-1.5],[-2.2,0,-1.25],[1,2.35,-1.67],[-1,2.35,-1.67]],[[-1.75,1.665,-1.55],[1.75,1.665,-1.55],[.95,0,-1.55]],[[-.44,0,-1.72],[1.48,0,-1.7],[-2.25,0,-.65]],[[.05,1.2,-2],[-1.95,0,-1.6],[.55,0,-.45]],[[0,0,-.93,.14,.38],[-1,1.42,-1.77],[1,1.42,-1.77]],[[.55,0,-1.15],[-1.4,0,-1.66,.14],[1.4,0,-1.66,.14],[0,0,-1.97]],[[-.34,0,-1.975],[1.7,2.355,-1.975],[.95,0,-.75],[-.95,0,-.75]],[[0,.6,-1.13],[-2.05,0,-1.5],[2.05,0,-1.5]],[[-1.4,0,-2,.15],[1.4,0,-1.65,.15,.38],[.33,0,-1.15,.15]],[[1.53,.56,-.95,.13,.28],[-1.63,0,-1.6],[-2.25,0,-.22],[-.72,0,-1.5]],[[0,0,-1.13,.15],[-1.75,0,-1.45,.14],[1.75,0,-1.45,.14],[2.35,1.8,-1.05,.12,.3]],[[0,1.63,-2.07,.14,.34],[-2.62,.2,-1.75,.14],[2.62,.2,-1.75,.14],[0,0,-.28,.14]],[[0,2.1,-2.2],[-2.3,0,-2.05,.13],[1.45,0,-1.9,.15],[0,0,-.9,.14]],[[0,0,-1.72,.14,.36],[-1.3,0,-1.05,.14],[2.15,0,-1.05,.15],[0,0,-.3,.15]],[[-.5,0,-1.95],[-1.45,0,-.55,.14],[1.3,0,-.75,.15],[2.25,0,-.62,.14]],[[-2.35,0,-1.55,.15],[.45,0,-1.55,.15],[2.12,0,-.76,.14],[-1.35,0,-.9,.14]],[[0,0,-1.85],[-2.1,.24,-1.95,.15],[2.1,1.16,-1.95,.15],[1.25,0,-.75,.14]],[[.02,0,-.8,.14],[1.35,0,-2,.13],[-1.22,0,-1.3,.14],[2.35,0,-1.15,.14]]];function wh(n){let t=Ga(7120+121*n);return Ve[n](t),t.sec(0),eM[n].forEach(e=>t.keg(...e)),t.list}var dn=n=>new Rt(n),Df=(n,t=0,e=1)=>n<t?t:n>e?e:n,Ii=(n,t,e)=>n+(t-n)*e,ji=(n,t,e)=>(e=Df((e-n)/(t-n)),e*e*(3-2*e)),Pi=(n,t)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Ha=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i;return s=s*s*(3-2*s),r=r*r*(3-2*r),Ii(Ii(Pi(e,i),Pi(e+1,i),s),Ii(Pi(e,i+1),Pi(e+1,i+1),s),r)},Nf=(n,t)=>Ha(n,t)*.5+Ha(n*2.1+9,t*2.1)*.3+Ha(n*4.3,t*4.3+5)*.2,Ki=[{top:4159672,hor:16768174,glow:16756832,gd:[-.3,.2,-1],sun:[-.72,.62,.62],sc:16768170,si:2.7,sky:11455986,gr:9075280,hi:1.25,fog:15259320,fd:.0115,g1:8824904,g2:12039765,r1:9140840,r2:11048316,dirt:12032618,hill:2.6,deep:3.4,wy:-2.7,water:4034458,mt:[7311242,9085092,11579566],cloud:.5,flora:{fir:44,tree:14,tuft:260,flower:90,rock:26},fl:[16048204,16184042,14702414],fly:"mote"},{top:3903440,hor:16770744,glow:16766602,gd:[.5,.3,-1],sun:[.7,.8,.55],sc:16771776,si:2.9,sky:12377332,gr:10516560,hi:1.25,fog:15916212,fd:.011,g1:11120716,g2:13810524,r1:11561544,r2:13602142,dirt:13869681,hill:1.6,deep:2.6,wy:-9,water:0,mt:[11572328,12888704,14469284],cloud:.35,flora:{poplar:16,tree:18,sun:80,tuft:240,flower:40,rock:20},fl:[16164924,16184042],fly:"mote"},{top:4882319,hor:13625048,glow:16052940,gd:[-.25,.35,-1],sun:[-.6,.85,.5],sc:15398618,si:2.3,sky:11851468,gr:5597258,hi:1.35,fog:12114124,fd:.02,g1:6261324,g2:8824922,r1:6253672,r2:8885386,dirt:9409656,hill:6.5,deep:4.2,wy:-3.4,water:4164218,mt:[6258808,8691866,11059898],cloud:.6,flora:{fir:30,tree:16,fern:60,tuft:220,rock:46},fly:"mote"},{top:6262708,hor:14872306,glow:16773856,gd:[.35,.16,-1],sun:[.66,.6,.6],sc:16182492,si:2.2,sky:12901616,gr:7373450,hi:1.45,fog:13689578,fd:.03,g1:14674670,g2:16186107,r1:6715530,r2:9084076,dirt:12766416,hill:3.6,deep:3.2,wy:-1.9,water:5215150,mt:[9414840,11584720,13688550],cloud:.7,flora:{fir:62,snowy:1,rock:34},fly:"snow"},{top:3114696,hor:16769712,glow:16770720,gd:[-.3,.5,-1],sun:[-.62,.9,.5],sc:16773320,si:3.1,sky:12901616,gr:12618316,hi:1.2,fog:16178868,fd:.0105,g1:15120232,g2:15912068,r1:12615238,r2:14458978,dirt:15517059,hill:2.2,dune:1,deep:2.8,wy:-9,water:0,mt:[13802078,14725756,15781792],cloud:.12,flora:{palm:12,cactus:14,tuft:60,rock:26},fly:"mote"},{top:1847144,hor:15764074,glow:16742986,gd:[.3,.05,-1],sun:[.55,.5,.7],sc:16757900,si:2.3,sky:8685768,gr:5916256,hi:1.5,fog:11038860,fd:.0135,g1:6258792,g2:8362604,r1:6706796,r2:8810634,dirt:11703166,hill:-4,deep:4,wy:-1.1,water:3103376,sea:1,mt:[6246272,8807566,11565712],cloud:.55,star:.5,flora:{palm:9,tree:6,tuft:110,flower:50,rock:26},fl:[15900864,16773328],fly:"spark",night:.8},{top:2765916,hor:10199740,glow:11186392,gd:[-.4,.25,-1],sun:[-.55,.8,.6],sc:15131380,si:2.7,sky:10792144,gr:6052454,hi:1.9,fog:8358054,fd:.019,g1:5665379,g2:8164468,r1:6054526,r2:8291484,dirt:9605016,hill:5.5,deep:4.6,wy:-2.6,water:3428476,mt:[4146792,5660292,7370912],cloud:1.1,flora:{fir:26,tuft:190,rock:50},fly:"rain",storm:1,night:.5},{top:1777496,hor:10123472,glow:8380640,gd:[.2,.4,-1],sun:[.5,.8,.6],sc:16770784,si:2.4,sky:10525936,gr:6968464,hi:1.7,fog:8155324,fd:.0165,g1:5214344,g2:8829084,r1:6640780,r2:9338036,dirt:10654908,hill:3.4,deep:4,wy:-2.4,water:4154032,mt:[4998280,6773414,9205956],cloud:.3,star:1,aurora:1,flora:{crys:46,tree:12,tuft:190,flower:70,rock:24},leaf:10648272,fl:[9498864,14725375],fly:"spark",night:.9},{top:3964832,hor:16765088,glow:16759932,gd:[-.5,.2,-1],sun:[-.7,.7,.55],sc:16766630,si:2.6,sky:11850976,gr:9067072,hi:1.3,fog:15251604,fd:.0165,g1:9083472,g2:11577948,r1:10115648,r2:12746328,dirt:12618854,hill:8,canyon:1,deep:4,wy:-2.5,water:4168856,mt:[11038810,12618866,14463124],cloud:.4,fall:1,flora:{tree:16,palm:0,fern:40,tuft:190,rock:40},fly:"mote"},{top:4154048,hor:16763060,glow:16769184,gd:[0,.16,-1],sun:[.6,.62,.65],sc:16770240,si:2.6,sky:13158644,gr:11571356,hi:1.4,fog:15779020,fd:.0095,g1:9416844,g2:12634266,r1:10129070,r2:12629196,dirt:14208212,hill:-7,deep:7,wy:-9,water:0,clouds:1,mt:[11048128,13019332,14991556],cloud:.5,star:.15,flora:{poplar:6,tree:8,tuft:170,flower:90,rock:18},fl:[16777215,16766576,13150452],fly:"spark",fc:16773312},{top:5212856,hor:16767400,glow:16757866,gd:[.35,.18,-1],sun:[.74,.6,.58],sc:16765594,si:2.8,sky:12374248,gr:9857084,hi:1.25,fog:15781796,fd:.0115,g1:11573822,g2:13674568,r1:9071188,r2:11307626,dirt:12884582,hill:3,deep:3,wy:-2.3,water:4883604,mt:[11042908,12885112,14204576],cloud:.65,leaf:14186540,flora:{tree:34,poplar:10,fir:8,tuft:250,flower:30,rock:22},fl:[15245360,16184042],fly:"petal",fc:14715440},{top:2637914,hor:12630184,glow:16767136,gd:[-.45,.1,-1],sun:[-.6,.62,.66],sc:16770756,si:2.6,sky:10137800,gr:5134944,hi:1.7,fog:8689316,fd:.0155,g1:6257244,g2:8821354,r1:5134952,r2:7635084,dirt:9079942,hill:-4,deep:4,wy:-1,water:3104628,sea:1,mt:[5531772,7373978,9610420],cloud:1.1,flora:{fir:12,tuft:170,fern:20,rock:60},fly:"rain",storm:1,night:.45},{top:1840160,hor:9058852,glow:16742956,gd:[.1,.02,-1],sun:[-.5,.75,.75],sc:16768192,si:2.9,sky:10525888,gr:12610108,hi:2,fog:6961724,fd:.0145,g1:5919848,g2:7629952,r1:4867160,r2:7103092,dirt:9208456,hill:7.5,deep:4,wy:-2.1,water:16738844,lava:1,mt:[4864592,6440024,8409178],cloud:.8,flora:{rock:74,tuft:30,crys:0},fly:"spark",fc:16747056,night:.8},{top:5937872,hor:16769252,glow:16773340,gd:[-.3,.3,-1],sun:[-.68,.8,.6],sc:16773340,si:2.7,sky:13688052,gr:9076840,hi:1.35,fog:15783132,fd:.0125,g1:8366170,g2:10797168,r1:8025216,r2:10525348,dirt:13680808,hill:3.6,deep:3,wy:-1.9,water:5216928,mt:[9216180,11581644,14210272],cloud:.45,leaf:16033988,flora:{tree:40,fir:8,tuft:220,flower:90,fern:20,rock:26},fl:[16777215,16298188],fly:"petal",fc:16762072},{top:1054780,hor:6057136,glow:16767120,gd:[.25,.22,-1],sun:[.52,.78,.66],sc:16772296,si:2.6,sky:9215200,gr:4868720,hi:1.75,fog:5135512,fd:.0145,g1:12898534,g2:14871286,r1:5002880,r2:7371942,dirt:11055308,hill:4.4,deep:4.4,wy:-2.4,water:3957928,mt:[3687548,5661852,8425664],cloud:.25,star:1,aurora:1,flora:{fir:54,snowy:1,rock:30},fly:"snow",night:.7},{top:4886744,hor:16766172,glow:16763048,gd:[.3,.14,-1],sun:[.64,.62,.62],sc:16771292,si:2.6,sky:12377338,gr:7901360,hi:1.45,fog:14212336,fd:.015,g1:13625074,g2:16055295,r1:5935288,r2:8830168,dirt:12375268,hill:4.2,deep:4,wy:-1.9,water:4168904,mt:[9483476,11848932,14738672],cloud:.35,flora:{crys:30,fir:30,snowy:1,rock:20},fly:"spark",fc:16777215},{top:2892902,hor:15767664,glow:16747098,gd:[-.35,.06,-1],sun:[-.58,.6,.68],sc:16763040,si:2.6,sky:9734352,gr:6967368,hi:1.55,fog:11040912,fd:.0125,g1:6261322,g2:8824920,r1:6967392,r2:9202808,dirt:12622452,hill:2.2,deep:3,wy:-2.2,water:3824284,mt:[6047872,8281232,11039884],cloud:.4,star:.7,flora:{poplar:18,tree:14,tuft:210,flower:80,rock:14},fl:[16769136,16747164,16777215],fly:"spark",fc:16765040,night:.8},{top:2902596,hor:12636280,glow:14741648,gd:[.25,.12,-1],sun:[.56,.74,.6],sc:15398072,si:2.4,sky:10008720,gr:4871220,hi:1.55,fog:9085032,fd:.0235,g1:5664828,g2:8163400,r1:4869180,r2:6842446,dirt:8156752,hill:2.4,deep:2.4,wy:-.9,water:5208628,mt:[5533772,7375450,9742444],cloud:.8,leaf:6978612,flora:{tree:30,fern:90,tuft:260,flower:30,rock:24},fl:[13148400,15265952],fly:"spark",fc:12124016,night:.6},{top:2783424,hor:16773328,glow:16771248,gd:[-.25,.28,-1],sun:[-.66,.78,.58],sc:16773332,si:2.9,sky:12377336,gr:10524808,hi:1.35,fog:15002352,fd:.009,g1:9221210,g2:11848816,r1:11569768,r2:13675652,dirt:14469284,hill:-7,deep:7,wy:-9,water:0,clouds:1,mt:[10796244,12899556,15265008],cloud:.65,flora:{tree:12,poplar:6,tuft:190,flower:70,rock:18},fl:[16777215,16031804,15227468],fly:"mote"},{top:329230,hor:1843768,glow:2372182,gd:[-.3,.3,-1],sun:[.68,.66,.6],sc:16774890,si:3.3,sky:9214136,gr:5921896,hi:1.15,fog:2764872,fd:.0085,g1:9079960,g2:11448506,r1:6053484,r2:8553615,dirt:12105918,hill:3.4,crater:1,deep:4.4,wy:-9,water:0,mt:[6053486,7829896,9606304],cloud:0,star:1,earth:1,flora:{rock:60},fly:"mote",fc:8425664,night:.5}],Qi={x:3.35,z0:-3.75,z1:1.35},pi=6.35;function nM(n,t){return(e,i)=>{let s=Nf(e*.22+t,i*.22)-.5,r=Ha(e*.9+t*3,i*.9)-.5,o=Math.max(0,Math.abs(e)-Qi.x+r*.3),a=Math.max(0,i<0?Qi.z0-i:0),l=1-ji(0,2.6,Math.hypot(o,a)),c=s*1.1+r*.25,h=ji(3.6,13,Math.hypot(e*1.1,Math.min(0,i+3)*.8));if(n.hill>0){if(c+=h*n.hill*(.35+Nf(e*.11+t,i*.11)*1.3)-ji(4,14,-i)*(n.canyon?0:1.6),n.crater){let x=Math.floor(e/5),p=Math.floor(i/5),m=(x+.3+Pi(x,p)*.4)*5,_=(p+.3+Pi(p,x+7)*.4)*5,M=1+Pi(x+3,p+5)*1.3,y=Math.hypot(e-m,i-_)/M;c+=h*(y<1?-.9*(1-y*y)+.45*y*y:.45*Math.max(0,1-(y-1)*2.2))*M*.8}n.dune&&(c+=Math.sin(e*.55+i*.32+s*4)*.5*h),n.canyon&&(c=Ii(c,Math.floor(c/1.5)*1.5+ji(.72,1,c/1.5-Math.floor(c/1.5))*1.5,.8))}else c+=h*n.hill*(.7+s);c*=1-l;let f=3.45+Math.sin(e*.42+t)*.25+r*.5,u=1.55,d=1-ji(u*.62,u*1.3,Math.abs(i-f));c=Ii(c,-n.deep+r*.5,d);let g=ji(4.6,5.3,i+r*.25)*(1-ji(1.7,4.2,Math.abs(e)));return c=Ii(c,0,g),i>5&&(c=Ii(c,Math.min(c,.1+Math.abs(e)*.12),.8)),c}}function iM(n,t,e){let i=[],s=[];for(let D=-46;D<=46;D++)i.push(Math.sign(D)*(Math.abs(D)*.2+Math.pow(Math.abs(D)/46,3)*26));for(let D=0;D<=84;D++){let O=D-58;s.push(O>=0?O*.25+5-1:4+O*.2-Math.pow(-O/58,3)*26)}let r=i.length,o=s.length,a=new Float32Array(r*o*3),l=gs(e+5);for(let D=0;D<o;D++)for(let O=0;O<r;O++){let N=i[O]+(l()-.5)*.09,B=s[D]+(l()-.5)*.09,V=(D*r+O)*3;a[V]=N,a[V+1]=t(N,B),a[V+2]=B}let c=(r-1)*(o-1)*6,h=new Float32Array(c*3),f=new Float32Array(c*3),u=new Float32Array(c*3),d=dn(n.g1),g=dn(n.g2),x=dn(n.r1),p=dn(n.r2),m=dn(n.dirt),_=new Rt,M=new P,y=new P,A=new P,b=new P,v=new P,w=0,I=(D,O,N)=>{M.fromArray(a,D*3),y.fromArray(a,O*3),A.fromArray(a,N*3),b.subVectors(y,M),v.subVectors(A,M),b.cross(v).normalize();let B=(M.x+y.x+A.x)/3,V=(M.y+y.y+A.y)/3,Z=(M.z+y.z+A.z)/3,q=Ha(B*.8+3,Z*.8),et=Pi(w,7);if(b.y>.8){_.copy(d).lerp(g,Df(q*1.2-.1+(et-.5)*.3));let Y=1-ji(.2,1.1,Math.max(Math.abs(B)-Qi.x+.5,Z<0?Qi.z0+.5-Z:0)),nt=Z>4.7?1-ji(.7,1.7,Math.hypot(B,Z-pi-.1)):0;_.lerp(m,Math.max(Y*(.62+q*.35),nt*.8)*(V<.4&&V>-.4?1:0))}else{let Y=.5+.5*Math.sin(V*4.2+q*2.2);_.copy(x).lerp(p,Df(Y*.8+(et-.5)*.4)),b.y>.55&&_.lerp(d,.35)}_.multiplyScalar(.94+et*.12),V<-.5&&_.multiplyScalar(Ii(1,.62,ji(-.5,-n.deep,V)));for(let Y of[M,y,A])h.set([Y.x,Y.y,Y.z],w*3),f.set([_.r,_.g,_.b],w*3),w++};for(let D=0;D<o-1;D++)for(let O=0;O<r-1;O++){let N=D*r+O,B=N+1,V=N+r,Z=V+1;(O+D)%2?(I(N,V,B),I(B,V,Z)):(I(N,V,Z),I(N,Z,B))}let R=new ze;return R.setAttribute("position",new Pn(h,3)),R.setAttribute("color",new Pn(f,3)),R.setAttribute("aM",new Pn(u,3)),R.computeVertexNormals(),R}function sM(n,t){let e=[],i=[],s=new Rt;n.mt.forEach((o,a)=>{let l=-44-a*15,c=60+a*22,h=34,f=[],u=[],d=[];for(let x=0;x<=h;x++){let p=(x/h-.5)*c*2,m=(1.6+a*2.9)*(.35+Nf(p*.035+t+a*7,a*3)*1.35)+(x%2?1.1:0)*(n.dune?.2:1);n.canyon&&(m=Math.round(m/2.4)*2.4+1),n.sea&&(m=m*.7-1),f.push([p,m,l]),u.push([p+(Pi(x,a)-.5)*3,m*.45,l+5+Pi(x,a+9)*2]),d.push([p,-16,l+13])}let g=(x,p,m)=>{s.set(o).multiplyScalar(.92+Pi(e.length,a)*.16),(n===Ki[3]||a===2&&n===Ki[0])&&(x[1]+p[1]+m[1])/3>6&&s.lerp(dn(16777215),.35);for(let _ of[x,p,m])e.push(..._),i.push(s.r,s.g,s.b)};for(let x=0;x<h;x++)for(let[p,m]of[[f,u],[u,d]])g(p[x],m[x],m[x+1]),g(p[x],m[x+1],p[x+1])});let r=new ze;return r.setAttribute("position",new jt(e,3)),r.setAttribute("color",new jt(i,3)),r.setAttribute("aM",new jt(new Float32Array(e.length),3)),r.computeVertexNormals(),r}var Mr={value:null};function rM(){let e=gs(41),i=Float32Array.from({length:256},()=>e()),s=new Uint8Array(16384*4),r=a=>a*a*(3-2*a);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c=l/128*16,h=a/128*16,f=Math.floor(c),u=Math.floor(h),d=r(c-f),g=r(h-u),x=(p,m)=>i[m%16*16+p%16];s.fill(Math.round(Ii(Ii(x(f,u),x(f+1,u),d),Ii(x(f,u+1),x(f+1,u+1),d),g)*255),(a*128+l)*4,(a*128+l)*4+4)}let o=new us(s,128,128,Ln);return o.wrapS=o.wrapT=Is,o.magFilter=tn,o.minFilter=Ei,o.generateMipmaps=!0,o.needsUpdate=!0,o}var Ah=`uniform sampler2D uNz; float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ return texture2D(uNz, p * .0625).r; }`;function oM(n){return new en({side:vn,depthWrite:!1,fog:!1,uniforms:{uNz:Mr,uTime:de.uTime,a:{value:dn(n.top)},b:{value:dn(n.hor)},g:{value:dn(n.glow)},d:{value:new P(...n.gd).normalize()},cl:{value:n.cloud},st:{value:n.star||0},au:{value:n.aurora||0},fl:de.uFlash,lit:{value:dn(n.sc)},dk:{value:n.storm?.45:1}},vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 v; uniform vec3 a, b, g, d, lit; uniform float cl, st, au, uTime, fl, dk; ${Ah}
void main(){ vec3 r = normalize(v); float y = max(r.y, 0.); vec3 c = mix(b, a, pow(smoothstep(-.02, .25, y), .8));
 float s = max(dot(r, d), 0.); c += g * (pow(s, 5.) * .34 + pow(s, 42.) * .5); c += vec3(1.1, .95, .7) * smoothstep(.9975, .9991, s) * step(st, .4) * step(.9, dk);
 vec2 p = r.xz / (y + .16) * 1.15 + uTime * .006; float n = vn(p) * .5 + vn(p * 2.1 + 4.) * .3 + vn(p * 4.4) * .2;
 float k = smoothstep(.62 - cl * .28, .86 - cl * .2, n) * smoothstep(.02, .16, y) * min(1., cl + .35); vec3 cc = mix(mix(b, a, .55) * .82, mix(vec3(1.), lit, .55), smoothstep(.45, .85, vn(p * 2.1 + d.xz * .22 + 4.)) * dk); c = mix(c, cc, k * .78);
 vec2 q = r.xz / (y + .35) * 46.; float t = h21(floor(q)); vec2 o = fract(q) - .5; c += st * (1. - k) * step(.93, t) * smoothstep(.2, .02, length(o)) * (.55 + .45 * sin(uTime * 2. + t * 90.)) * smoothstep(.05, .3, y);
 if (au > 0.) { float x = r.x * 3.2 + .6 * sin(r.x * 4. + uTime * .16); float e = .32 + .08 * sin(x * 1.6 + uTime * .11); float w = smoothstep(e - .02, e + .03, y) * smoothstep(e + .42, e + .06, y); w *= .5 + .5 * vn(vec2(x * 5.5, uTime * .3)); c += w * mix(vec3(.12, .95, .72), vec3(.62, .25, .95), smoothstep(e, e + .34, y)) * .62; }
 c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.18) * 1.16; c += fl * vec3(.55, .58, .8) * (.4 + k); gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}function aM(n){return new en({fog:!0,uniforms:ch.merge([vt.fog,{w:{value:dn(n.water)},a:{value:dn(n.top)},b:{value:dn(n.hor)},s:{value:new P(...n.gd).normalize()},g:{value:dn(n.glow)},sea:{value:n.sea||0},lava:{value:n.lava||0}}]),vertexShader:`varying vec3 p; #include <fog_pars_vertex>
void main(){ p = (modelMatrix * vec4(position, 1.)).xyz; vec4 mvPosition = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mvPosition; #include <fog_vertex>
}`.replace(/ #include/g,`
#include`).replace(/> *\n?void/,`>
void`),fragmentShader:`varying vec3 p; uniform vec3 w, a, b, s, g; uniform float uTime, sea, lava; ${Ah}
#include <common>
#include <fog_pars_fragment>
void main(){ vec2 q = p.xz * vec2(1., 1.5); float t = uTime; float n1 = vn(q * 1.3 + vec2(t * .5, t * .2)), n2 = vn(q * 2.7 - vec2(t * .35, -t * .3)), n3 = vn(q * 6. + t * .6);
 float fr = 1. / (1. + distance(cameraPosition, p) * .06); vec3 n = normalize(vec3((n1 - .5) * .5 + (n2 - .5) * .35, 1. / fr * .55, (n2 - .5) * .5 + (n3 - .5) * .25)); vec3 v = normalize(cameraPosition - p); float f = pow(1. - max(dot(n, v), 0.), 3.); vec3 r = reflect(-v, n);
 vec3 c = mix(w * (.62 + .5 * n1), mix(b, a, smoothstep(0., .5, abs(r.y))), f * .75 + .08); c += g * pow(max(dot(r, s), 0.), 60.) * 1.6;
 c = mix(c, vec3(.93, .97, 1.), smoothstep(.8, .94, n2 * .6 + n3 * .5) * mix(.4, .16, sea) * smoothstep(40., 8., distance(cameraPosition, p)));
 if (lava > .5) { float k = vn(q * .8 + vec2(t * .05, t * .03)) * .6 + vn(q * 2.2 - t * .06) * .4; c = mix(w * 1.5 + vec3(.5, .22, .02) * n1, vec3(.16, .05, .04), smoothstep(.46, .6, k)); c += w * .9 * smoothstep(.07, 0., abs(k - .5)); }
 gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
 }`})}var Lf={fir(n){let t=new Ye(n.seed),e=n.snowy,i=s=>Math.max(0,s.y)*.5;t.rod([0,0,0],[0,.5,0],.07,7031348,{n:6});for(let s=0;s<4;s++)t.put(new ho(.46-s*.09,.62,7,1),t.at([0,.5+s*.33,0],[1,1,1],[.05*(s%2),s*1.3,0]),e?[14083818,15003634,15660792,16777215][s]:[3959360,4684106,5671506,7052380][s],{flat:!0,vary:.12,wind:i,tint:r=>e&&r<-.25?.5:1});return t.geo()},tree(n){let t=new Ye(n.seed),e=n.leaf||7313992,i=r=>Math.max(0,r.y-.3)*.5,s=dn(e);return t.rod([0,0,0],[.04,.75,0],.075,8017464,{n:6,top:.05}),[[0,1.12,0,.95],[.32,.88,.1,.6],[-.3,.95,-.12,.62],[.05,1.42,.05,.58]].forEach((r,o)=>t.rock(r.slice(0,3),[r[3],r[3]*.82,r[3]],s.clone().multiplyScalar(.86+o*.1).getHex(),{wind:i,vary:.13})),t.geo()},poplar(n){let t=new Ye(n.seed),e=i=>Math.max(0,i.y-.3)*.45;return t.rod([0,0,0],[0,.5,0],.06,8017464,{n:6}),t.rock([0,1.25,0],[.55,1.9,.55],7245374,{wind:e,d:1,vary:.14}),t.rock([.03,1.75,0],[.36,1.4,.36],8823882,{wind:e,vary:.12}),t.geo()},palm(n){let t=new Ye(n.seed),e=s=>s.y*.5,i=[0,0,0];for(let s=0;s<5;s++){let r=[s*s*.014+.02,(s+1)*.32,0];t.rod(i,r,.075-s*.006,10121544,{n:7,wind:e,vary:.12}),i=r}for(let s=0;s<8;s++){let r=s/8*Ji,o=[Math.sin(r),Math.cos(r)];t.beam(i,[i[0]+o[0]*.42,i[1]+.13,o[1]*.42],.13,6131524,{d:.025,wind:e}),t.beam([i[0]+o[0]*.4,i[1]+.13,o[1]*.4],[i[0]+o[0]*.82,i[1]-.2,o[1]*.82],.1,7841874,{d:.02,wind:e})}for(let s=0;s<3;s++)t.ball([i[0]+Math.sin(s*2.1)*.09,i[1]-.06,Math.cos(s*2.1)*.09],.1,8014888,{n:7,k:5});return t.geo()},cactus(n){let t=new Ye(n.seed),e=6262614;return t.rod([0,0,0],[0,.9,0],.11,e,{n:8,top:.1}),t.ball([0,.9,0],.2,e,{n:8,k:5}),t.rod([.08,.4,0],[.28,.46,0],.06,e,{n:7}),t.rod([.28,.44,0],[.28,.74,0],.06,e,{n:7}),t.rod([-.08,.55,0],[-.25,.6,0],.05,e,{n:7}),t.rod([-.25,.58,0],[-.25,.82,0],.05,e,{n:7}),t.ball([0,1.01,0],.09,15227514,{n:6,k:4}),t.geo()},tuft(n){let t=new Ye(n.seed);for(let e=0;e<5;e++){let i=e*1.26+.3,s=Math.sin(i)*.06,r=Math.cos(i)*.06;t.put(new ho(.026,.3,3,1),t.at([s*1.5,.13,r*1.5],[1,.8+e%3*.2,1],[r*3.4,i,-s*3.4]),n.tuft,{flat:!0,vary:.14,wind:o=>o.y*2.2,tint:o=>o>0?1.25:.75})}return t.geo()},fern(n){let t=new Ye(n.seed);for(let e=0;e<6;e++){let i=e/6*Ji;t.beam([0,.04,0],[Math.sin(i)*.24,.2,Math.cos(i)*.24],.07,5605960,{d:.015,wind:s=>s.y}),t.beam([Math.sin(i)*.23,.2,Math.cos(i)*.23],[Math.sin(i)*.42,.1,Math.cos(i)*.42],.05,7316314,{d:.012,wind:s=>s.y})}return t.geo()},sun(n){let t=new Ye(n.seed),e=i=>i.y*.7;return t.rod([0,0,0],[0,.72,0],.018,7179322,{n:5,wind:e}),t.box([.08,.36,0],[.15,.015,.08],8034882,{wind:e}),t.put(new Ai(.15,.15,.025,10),t.at([0,.76,.03],[1,1,1],[1.25,0,0]),16168992,{flat:!0,wind:e}),t.put(new Ai(.075,.08,.045,8),t.at([0,.765,.045],[1,1,1],[1.25,0,0]),5912608,{flat:!0,wind:e}),t.geo()},flower(n){let t=new Ye(n.seed);for(let e=0;e<3;e++){let i=Math.sin(e*2.1)*.09,s=Math.cos(e*2.1)*.09,r=.13+e*.04,o=a=>a.y*2;t.rod([i,0,s],[i,r,s],.007,6261312,{n:4,wind:o}),t.rock([i,r,s],[.07,.045,.07],16777215,{d:0,wind:o})}return t.geo()},rock(n){let t=new Ye(n.seed);return t.rock([0,.12,0],[.6,.42,.5],n.rock),t.rock([.3,.06,.16],[.28,.22,.26],n.rock),t.geo()},crys(n){let t=new Ye(n.seed);for(let e=0;e<4;e++){let i=e*1.7,s=[.9,.6,.5,.42][e],r=e?Math.sin(i)*.16:0,o=e?Math.cos(i)*.16:0;t.put(new Ai(0,.1*s+.04,.5*s,5),t.at([r,s*.72,o],[1,1,1],[o*1.6,0,-r*1.6]),[10475775,12623103,9433312,14723327][e],{flat:!0,metal:.35,glow:.35,vary:.1}),t.put(new Ai(.1*s+.04,.06*s,.5*s,5),t.at([r*.7,s*.24,o*.7],[1,1,1],[o*1.6,0,-r*1.6]),[8368368,10517216,7327944,12617960][e],{flat:!0,metal:.35,glow:.25,vary:.1})}return t.geo()},puff(n){let t=new Ye(n.seed);return[[0,0,0,2],[1.1,-.1,.2,1.4],[-1.1,-.15,-.1,1.5],[.4,.4,-.3,1.2],[-.5,.3,.4,1.1]].forEach(e=>t.rock(e.slice(0,3),[e[3],e[3]*.62,e[3]],16774384,{vary:.03,d:2})),t.geo()}},lM={fir:[1,2.1],tree:[.9,1.6],poplar:[1,1.7],palm:[1,1.6],cactus:[.7,1.3],tuft:[.7,1.5],fern:[.7,1.3],sun:[.8,1.3],flower:[.8,1.4],rock:[.4,1.5],crys:[.5,1.9]},cM={fir:1,tree:1,poplar:1,palm:1,crys:1,rock:1,cactus:1,sun:1};function hM(n){let t=n.fly,e={mote:70,snow:320,rain:420,spark:90,petal:150}[t],i=new Vs,s=gs(3),r=t==="rain";i.setAttribute("position",new jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=e,i.setAttribute("o",new ui(Float32Array.from({length:e*4},s),4));let o=n.fc||{mote:n.sc,snow:16777215,rain:11845860,spark:n===Ki[5]?16762976:11072767}[t],a=new en({transparent:!0,depthWrite:!1,blending:t==="spark"||t==="mote"?Ma:Hs,uniforms:{uTime:de.uTime,c:{value:dn(o)}},vertexShader:"attribute vec4 o; varying vec2 u; varying float a; uniform float uTime; void main(){ u = position.xy; vec3 p = vec3(o.x * 14. - 7., o.y * 8., o.z * 15. - 7.); float t = uTime;"+{rain:"p.y = mod(p.y - t * (9. + o.w * 3.), 8.) - 1.5; p.x -= p.y * .12;",snow:"p.y = mod(p.y - t * (.5 + o.w * .4), 8.) - 1.; p.x += sin(t * .8 + o.w * 40.) * .4;",petal:"p.y = mod(p.y - t * (.35 + o.w * .3), 7.) - .6; p.x = mod(p.x + 7. + t * .5 + sin(t * .9 + o.w * 40.) * .5, 14.) - 7.; p.z += cos(t * .7 + o.w * 30.) * .4;",spark:"p.y = .2 + mod(p.y * .6 + t * .12 * (.4 + o.w), 4.2); p.x += sin(t * .6 + o.w * 40.) * .6; p.z += cos(t * .5 + o.w * 30.) * .5;",mote:"p.y = .2 + mod(p.y + t * .1, 5.); p.x = mod(p.x + 7. + t * .25, 14.) - 7.;"}[t]+`vec4 v = viewMatrix * vec4(p, 1.); a = ${t==="spark"?".45 + .55 * sin(t * 2.4 + o.w * 60.)":t==="mote"?".28 * (.5 + .5 * sin(t + o.w * 60.))":t==="rain"?".34":".85"}; a *= smoothstep(1., 3., -v.z); ${t==="petal"?"float w = t * (1.5 + o.w * 2.) + o.w * 60.; vec2 e = position.xy * vec2(.055, .034 * (.35 + .65 * abs(sin(w)))); v.xy += mat2(cos(w), sin(w), -sin(w), cos(w)) * e;":""} v.xy += position.xy * ${t==="petal"?"0.":r?"vec2(.011, .22)":t==="snow"?"(.022 + .026 * o.w)":"(.03 + .035 * o.w)"}; ${r?"v.x += position.y * .026;":""} gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 u; varying float a; uniform vec3 c; void main(){ float d = ${r?"1. - abs(u.x)":t==="petal"?"smoothstep(1., .8, length(u))":"smoothstep(1., .15, length(u))"}; gl_FragColor = vec4(c, d * a);
#include <colorspace_fragment>
}`}),l=new Ae(i,a);return l.frustumCulled=!1,l.renderOrder=5,l}function uM(n){let t=new Xi(1.7,8,1,12),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getY(s);e.setZ(s,r>3?-(r-3)*1.2:0)}let i=new en({transparent:!0,side:fi,uniforms:{uNz:Mr,uTime:de.uTime,w:{value:dn(9426128)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 u; uniform float uTime; uniform vec3 w; ${Ah} void main(){ float n = vn(vec2(u.x * 9., u.y * 5. + uTime * 2.6)) * .6 + vn(vec2(u.x * 22., u.y * 9. + uTime * 4.)) * .4; vec3 c = mix(w, vec3(1.), smoothstep(.42, .72, n) + smoothstep(.16, 0., u.y)); float a = smoothstep(0., .1, u.x + (n - .5) * .1) * smoothstep(1., .9, u.x + (n - .5) * .1); gl_FragColor = vec4(c, a * .94);
#include <colorspace_fragment>
}`});return new Ae(t,i)}de.uFlash={value:0};var Th=class{constructor(t,e=1){this.scene=t,this.density=e,Mr.value||(Mr.value=rM()),this.wm=xr(!0),this.tm=xr(!1),this.fm=xr(!0,0,!0),this.gm=xr(!1,0,!0),this.root=null,this.flash=0,this.next=4}dispose(){this.root&&(this.scene.remove(this.root),this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&![this.wm,this.tm,this.fm,this.gm].includes(t.material)&&t.material.dispose(),t.isInstancedMesh&&t.dispose(),t.isLight&&t.shadow&&t.shadow.dispose()}),this.root=null)}build(t){if(this.root&&this.i===t)return;this.dispose();let e=this.L=Ki[t],i=t*13.7+2,s=this.H=nM(e,i),r=gs(t*97+11),o=this.root=new ln;this.scene.add(o),this.i=t,this.scene.fog=new na(e.fog,e.fd);let a=this.sun=new va(e.sc,e.si);a.position.set(...e.sun).multiplyScalar(16),a.target.position.set(0,0,0),a.castShadow=!0;let l=a.shadow;l.camera.left=-7.5,l.camera.right=7.5,l.camera.top=8.5,l.camera.bottom=-8.5,l.camera.near=1,l.camera.far=34,l.bias=-6e-4,l.normalBias=.035,l.radius=2.5,l.intensity=.88,o.add(a,a.target),this.hemi=new pa(e.sky,e.gr,e.hi),o.add(this.hemi),this.si=e.si,this.hiI=e.hi,de.uSkyT.value.set(e.top),de.uSkyH.value.set(e.hor),de.uGrd.value.set(e.gr),de.uSunC.value.set(e.sc).multiplyScalar(e.si*.5),de.uGlow.value=e.night?.7:.25,de.uWind.value=e.storm?2.4:1,de.uFlash.value=0;let c=(x,p,m=1,_=0)=>{let M=new Ae(x,p);return M.receiveShadow=!!m,M.castShadow=!!_,o.add(M),M},h=c(new Os(140,24,16),oM(e),0);if(h.renderOrder=2,h.frustumCulled=!1,this.sky=h,c(iM(e,s,t+1),this.gm),c(sM(e,i),this.gm,0).renderOrder=1,e.water){let x=aM(e);x.uniforms.uTime=de.uTime,x.uniforms.uNz=Mr;let p=c(new Xi(130,90).rotateX(-Math.PI/2),x,0);p.position.set(0,e.wy,-26),p.renderOrder=1}if(e.earth){let x=new en({fog:!1,uniforms:{uNz:Mr,uTime:de.uTime},vertexShader:"varying vec3 n, p; void main(){ n = normalize(normalMatrix * normal); p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n, p; uniform float uTime; ${Ah} void main(){ vec3 q = normalize(p); vec2 u = vec2(atan(q.x, q.z) * 2.4 + uTime * .01, q.y * 3.); float l = vn(u) * .6 + vn(u * 2.3 + 3.) * .4, c = vn(u * 1.7 + vec2(uTime * .02, 9.)) * .55 + vn(u * 4.2) * .45; vec3 k = mix(vec3(.05, .2, .55), vec3(.18, .42, .16), smoothstep(.5, .56, l)); k = mix(k, vec3(.95), smoothstep(.54, .7, c)); float d = smoothstep(-.15, .6, dot(n, normalize(vec3(.7, .45, .55)))); gl_FragColor = vec4(k * (.04 + d) + vec3(.25, .5, 1.) * pow(1. - max(n.z, 0.), 2.5) * (.2 + d * .8), 1.);
#include <colorspace_fragment>
}`}),p=c(new Os(7.5,28,20),x,0);p.position.set(-15,23,-92),p.rotation.set(.3,0,.35),p.renderOrder=1}if(e.fall){let x=uM(e),p=2.35;x.position.set(3.1,1.6,-7.4),x.scale.set(1.15,.92,1),o.add(x)}let f=new un,u=new Rt,d={seed:t+3,snowy:e.flora.snowy,leaf:e.leaf,tuft:dn(e.g2).multiplyScalar(.95).getHex(),rock:e.r2};for(let[x,p]of Object.entries(e.flora)){if(!Lf[x]||!p)continue;let m=cM[x],_=Math.round(p*(m?1:this.density)),M=new fs(Lf[x](d),x==="crys"?this.wm:this.fm,_),y=0,A=0,[b,v]=lM[x];for(;y<_&&A++<_*40;){let w=!m&&r()<.5,I=w?(r()-.5)*9:(r()-.5)*(m?30:16),R=w?r()<.3?5.2+r()*2.6:-6+r()*8:m?-26+r()*27.5:-11+r()*13,D=s(I,R);if(Math.abs(s(I+.25,R)-s(I-.25,R))+Math.abs(s(I,R+.25)-s(I,R-.25))>(x==="rock"?.9:.42)||D<e.wy+.15||D<-1.6||Math.abs(I)<Qi.x+(m?.5:-.2)&&R>Qi.z0-(m?.9:.1)&&R<1.6||R>4.6&&(Math.hypot(I,R-pi)<1.15||m)||m&&x!=="rock"&&Math.abs(I)<5.2&&R>.6)continue;let B=(b+r()*(v-b))*(m&&x!=="rock"&&R<-12?1.35:1);f.position.set(I,D-.03,R),f.rotation.set(0,r()*Ji,0),f.scale.set(B,B*(.9+r()*.25),B),f.updateMatrix(),M.setMatrixAt(y,f.matrix),x==="flower"?u.set(e.fl[r()*e.fl.length|0]):u.setScalar(.86+r()*.28),M.setColorAt(y,u),y++}M.count=y,M.userData.n=m?0:y,M.castShadow=!!m,M.receiveShadow=!0,M.frustumCulled=!1,o.add(M)}let g=new Ye(t+70);for(let x=0;x<7;x++){let p=x%2?1:-1,m=p*(1.35+(x>>1)*.28+r()*.2),_=pi-.9+(x>>1)*.5;g.rock([m,s(m,_)+.08,_],[.4+r()*.3,.3+r()*.3,.4+r()*.3],e.r2,{r:[0,r()*6,0]})}if(c(g.geo(),this.tm,1,1),e.clouds){let x=new fs(Lf.puff(d),this.wm,90);for(let p=0;p<90;p++){let m=p/90,_=3.4-m*44,M=5+m*34;f.position.set((r()-.5)*2*M,-4.2-r()*1.2+(p<14?.8:0),p<14?3.4+(r()-.5):_);let y=1+m*2.4+r()*.6;f.scale.set(y*1.3,y,y),f.rotation.set(0,r()*6,0),f.updateMatrix(),x.setMatrixAt(p,f.matrix)}x.frustumCulled=!1,o.add(x)}this.fly=hM(e),o.add(this.fly),this.fly.userData.n=this.fly.geometry.instanceCount,this.detail(this.lod),this.next=3}detail(t=1){if(this.lod=t,!!this.root){for(let e of this.root.children)e.isInstancedMesh&&e.userData.n&&(e.count=Math.round(e.userData.n*t));this.fly.geometry.instanceCount=Math.round(this.fly.userData.n*t)}}ground(t,e){return Math.abs(t)<Qi.x-.1&&e>Qi.z0&&e<1.3?Math.max(0,this.H(t,e)):this.H(t,e)}update(t){if(this.L.storm){this.next-=t,this.next<0&&(this.next=5+Math.random()*7,this.flash=1,this.onFlash&&this.onFlash()),this.flash=Math.max(0,this.flash-t*2.6);let e=this.flash>0?this.flash*(Math.sin(this.flash*26)*.35+.65):0;de.uFlash.value=e,this.hemi.intensity=this.hiI+e*2.6}}};var Eo=[["\u0420\u0443\u0447\u043D\u0438\u0439 \u043A\u0438\u0434\u043E\u043A","\u041D\u0435\u0440\u0456\u0432\u043D\u0438\u0439 \u0441\u0456\u0440\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041F\u0440\u0430\u0449\u0430","\u041E\u0432\u0430\u043B\u044C\u043D\u0430 \u0440\u0456\u0447\u043A\u043E\u0432\u0430 \u0433\u0430\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u043E\u0433\u0430\u0442\u043A\u0430","\u0422\u0435\u043C\u043D\u0430 \u0433\u043B\u0438\u043D\u044F\u043D\u0430 \u043A\u0443\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041C\u0435\u0442\u0430\u043B\u044C\u043D\u0430 \u043F\u0430\u043B\u0438\u0446\u044F","\u0412\u0438\u0433\u043D\u0443\u0442\u0430 \u043F\u0430\u043B\u0438\u0446\u044F \u0437\u0456 \u0441\u0432\u0456\u0442\u043B\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u0443\u0447\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A \xAB\u0421\u0442\u0440\u0456\u043B\u0430\xBB","\u0414\u0440\u043E\u0442\u0438\u043A \u0456\u0437 \u0431\u0456\u043B\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0410\u0440\u0431\u0430\u043B\u0435\u0442","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u0447\u0435\u0440\u0432\u043E\u043D\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0421\u0442\u0430\u043D\u043A\u043E\u0432\u0438\u0439 \u0430\u0440\u0431\u0430\u043B\u0435\u0442","\u0414\u043E\u0432\u0433\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u043C\u0435\u0442\u0430\u043B\u0435\u0432\u0438\u043C \u043D\u0430\u043A\u043E\u043D\u0435\u0447\u043D\u0438\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u0430\u043B\u0456\u0441\u0442\u0430","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0441\u043F\u0438\u0441 \u0456\u0437 \u0442\u0435\u043C\u043D\u0438\u043C \u0434\u0440\u0435\u0432\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u041E\u043D\u0430\u0433\u0440","\u0421\u0432\u0456\u0442\u043B\u0435 \u043A\u0430\u043C\u2019\u044F\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0422\u0440\u0435\u0431\u0443\u0448\u0435\u0442","\u0422\u0435\u0441\u0430\u043D\u0435 \u0433\u0440\u0430\u043D\u0456\u0442\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u043E\u043C\u0431\u0430\u0440\u0434\u0430","\u0412\u0435\u043B\u0438\u043A\u0435 \u0441\u0432\u0456\u0442\u043B\u043E-\u0441\u0456\u0440\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u0427\u0430\u0432\u0443\u043D\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0427\u043E\u0440\u043D\u0435 \u043B\u0438\u0442\u0435 \u044F\u0434\u0440\u043E \u0437\u0456 \u0448\u0432\u043E\u043C","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041C\u043E\u0440\u0442\u0438\u0440\u0430","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u043C\u0456\u0434\u043D\u043E\u044E \u043A\u0440\u0438\u0448\u043A\u043E\u044E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u043B\u044C\u043E\u0432\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u041D\u0435\u0432\u0435\u043B\u0438\u043A\u0435 \u0431\u0440\u043E\u043D\u0437\u043E\u0432\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0422\u0435\u043C\u043D\u0435 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\xAB\u041C\u043E\u043B\u043E\u0442\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0441\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0446\u0438\u043B\u0456\u043D\u0434\u0440","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0411\u0443\u0440\xBB","\u0420\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u0439 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u0439 \u043A\u043E\u043D\u0443\u0441","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u041A\u043E\u0432\u0430\u043B\u044C\xBB","\u041A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u043E\u0431\u0456\u0434\u043A\u043E\u043C","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0456\u0437\xBB","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u0431\u0456\u043B\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0435\u0436\u0430\xBB","\u041C\u0430\u0442\u043E\u0432\u0430 \u0448\u0435\u0441\u0442\u0438\u0433\u0440\u0430\u043D\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0422\u0440\u0456\u0430\u0434\u0430\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u043E\u0445\u0440\u0438\u0441\u0442\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041A\u0430\u0441\u043A\u0430\u0434\xBB","\u041F\u043B\u0430\u0441\u043A\u0438\u0439 \u0433\u0440\u0430\u0444\u0456\u0442\u043E\u0432\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u0436\u043E\u0432\u0442\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0412\u0456\u044F\u043B\u043E\xBB","\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0443 \u0444\u043E\u0440\u043C\u0456 \u043A\u0440\u0430\u043F\u043B\u0456","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0413\u0440\u0435\u0431\u0456\u043D\u044C\xBB","\u0412\u0443\u0437\u044C\u043A\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u043C \u043A\u043E\u0436\u0443\u0445\u043E\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0420\u0456\u0439\xBB","\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430 \u043C\u0430\u0442\u043E\u0432\u0430 \u0433\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0430 \u0441\u0444\u0435\u0440\u0430","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0421\u0442\u0440\u0438\u0436\xBB","\u0412\u0438\u0434\u043E\u0432\u0436\u0435\u043D\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0431\u0443\u0440\u0448\u0442\u0438\u043D\u043E\u0432\u0438\u043C \u043A\u0456\u043B\u044C\u0446\u0435\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0431\u0440\u0456\u0439\xBB","\u041F\u043B\u0430\u0441\u043A\u0430 \u0441\u0440\u0456\u0431\u043B\u044F\u0441\u0442\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041C\u0430\u044F\u043A\xBB","\u041A\u0435\u0440\u0430\u043C\u0456\u0447\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0431\u0456\u0440\u044E\u0437\u043E\u0432\u043E\u044E \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u044E","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0440\u0431\u0456\u0442\u0430\xBB","\u0422\u0435\u043C\u043D\u0438\u0439 \u0434\u0438\u0441\u043A \u0456\u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u0446\u0435\u043D\u0442\u0440\u043E\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0417\u0435\u043D\u0456\u0442\xBB","\u0414\u043E\u0432\u0433\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0434\u0432\u043E\u043C\u0430 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u043C\u0438 \u043A\u0456\u043B\u044C\u0446\u044F\u043C\u0438","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"]].map(([n,t,e])=>({name:n,payload:t,era:e})),Ue=11696712,Ie=7686704,Pe=5661548,ae=10003878,mi=15918278,ie=13208142,ti=8228968,Wa=6276285,br=14262391,Sr=12071486,It={metal:1},yn=Math.PI;function fM(n,t,e){let i=[16050902,16050902,15134448,16050902,15786692][e],s=[3103882,Sr,4025162,5914478,Sr][e],r=[4867152,0,12071486,4867152,4025162][e];for(let[a,l,c]of[[-.17,-.2,1],[.19,.24,-1]])n.box([a,.06,l-.05],[.17,.12,.3],5910050),n.rod([a,.1,l],[a,.3,l],.085,7026214,{top:.095}),n.rod([a,.28,l],[a*.8,.5,l*.6],.12,s,{top:.155,n:9}),n.rod([a*.8,.5,l*.6],[a*.5,.74,0],.155,s,{top:.13,n:9});n.turn([0,.7,0],[[0,0],[.2,0],[.225,.06],[.21,.16],[.25,.36],[.24,.5],[.13,.57],[0,.58]],i,{n:14,s:[1,1,.8]}),n.ring([0,.76,0],.205,.042,[Sr,3103882,Sr,14721072,3103882][e],{s:[1,.82,1.4]}),n.beam([.17,.74,.1],[.23,.48,.16],.07,[Sr,3103882,Sr,14721072,3103882][e],{d:.025}),n.box([0,1.1,-.182],[.075,.3,.02],Sr),n.box([0,1.1,-.188],[.025,.28,.02],2500142),n.rod([0,1.24,0],[0,1.34,-.01],.07,br),n.ball([0,1.45,-.01],[.28,.32,.29],br),n.ball([0,1.44,-.155],[.055,.07,.07],br),n.ball([-.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,.25]}),n.ball([.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,-.25]}),r?(n.turn([0,1.52,0],[[.165,0],[.17,.06],[.15,.1],[.12,.2],[.03,.26],[0,.26]],r,{n:12}),n.ring([0,1.54,0],.152,.035,3352095)):(n.ball([0,1.6,.02],[.12,.07,.14],3941912),n.rod([0,1.61,.02],[.13,1.5,.16],.03,3941912,{top:.012})),n.rod([-.24,1.17,0],[-.38,.95,-.08],.075,i,{top:.085}),n.rod([-.38,.95,-.08],[-.3,.86,-.28],.06,br,{top:.045}),n.ball([-.29,.85,-.31],.095,br),t.ball([0,0,0],.16,i),t.rod([0,0,0],[.1,.16,.13],.075,i,{top:.085}),t.rod([.1,.16,.13],[.15,.38,.04],.056,br,{top:.045}),t.ball([.155,.42,.02],.105,br);let o=[.16,.53,0];return e===1&&(t.rod([.155,.42,0],[.2,.74,.16],.012,Ie,{n:5}),t.rod([.155,.42,.03],[.24,.74,.2],.012,Ie,{n:5}),t.ball([.22,.77,.18],[.17,.06,.13],Ie),o=[.22,.84,.18]),e===2&&(t.rod([.155,.42,0],[.155,.6,-.02],.032,Ue),t.rod([.155,.6,-.02],[.05,.78,-.03],.028,Ue),t.rod([.155,.6,-.02],[.26,.78,-.03],.028,Ue),t.rod([.05,.77,-.03],[.155,.74,.14],.009,Pe,{n:5}),t.rod([.26,.77,-.03],[.155,.74,.14],.009,Pe,{n:5}),o=[.155,.74,.1]),e===4&&(t.rod([.155,.36,.16],[.155,.54,-.3],.024,Ue),o=[.155,.62,-.05]),{pivot:[.24,1.17,0],socket:o,from:0,to:-1.75,lead:.35}}function Ao(n,t,e,i=Ie,s=0){for(let r of[-1,1])n.box([r*t*.4,.1,0],[t*.18,.18,e],i,{metal:s});for(let r of[-.36,0,.36])n.box([0,.22,r*e],[t,.1,e*.2],s?i:9198906,{metal:s});for(let r of[-1,1])for(let o of[-.36,.36])n.ball([r*t*.4,.285,o*e],.05,s?ie:4869970,It)}function dM(n,t,e){if(e<=7){let s=[.95,1.3,1.5][e-5],r=[.6,.72,.86][e-5],o=[.8,1,1.2][e-5];Ao(n,s*.82,1.35,Ie);for(let a of[-.3,.3])n.beam([a*s,.25,.5],[a*.35,r,.1],.1,Ue),n.beam([a*s,.25,-.42],[a*.35,r,-.05],.1,Ue);n.beam([0,r+.02,.72],[0,r+.1,-.78],.17,Ie,{d:.13}),n.beam([0,r+.1,.6],[0,r+.18,-.74],.09,Ue);for(let a of[-.5,.1,.5])n.box([0,r+.1-a*.06,a],[.2,.07,.06],ae,It);n.box([0,r+.16,-.62],[.34*o,.2*o,.13],Ie);for(let a of[-1,1]){let l=[[.12,.16,-.62],[.42*o,.19,-.66],[.66*o,.2,-.56],[.8*o,.2,-.4]].map(c=>[a*c[0],r+c[1],c[2]]);for(let c=0;c<3;c++)n.rod(l[c],l[c+1],(.062-c*.012)*o,e===7?Ie:Ue,{top:(.052-c*.012)*o});n.rod(l[3],[0,r+.17,.18],.009,mi,{n:5}),n.ring(l[1],.06*o,.014,ie,{r:[0,yn/2,0],metal:1}),e===7&&(n.rod([a*.16,r+.02,-.62],[a*.16,r+.42,-.62],.07,14206106),n.wheel([a*.66,.31,.3],.27,Ue,Ie))}return e>5&&(n.wheel([.2,r+.08,.66],.13,ie,ae,{metal:1,w:.025}),n.rod([.1,r+.08,.66],[-.2,r+.08,.66],.035,ae,It)),{socket:[0,r+.27,-.32],recoil:.1}}let i=e===8?.78:1.5;Ao(n,1.2,1.5,Ie);for(let s of[-.44,.44])n.beam([s,.22,.6],[s,i,0],.13,Ue),n.beam([s,.22,-.56],[s,i,0],.13,Ue),n.beam([s,.22,0],[s,i,0],.11,Ie),n.box([s,i,0],[.18,.18,.22],ae,It),e===9?(n.beam([s,.8,.32],[s,.8,-.3],.09,Ie),n.beam([s*1.35,.2,0],[s,.95,0],.08,Ie)):n.wheel([s*1.55,.24,.52],.2,Ue,Ie);if(n.rod([-.56,i,0],[.56,i,0],.06,ie,It),e===8){n.beam([-.44,i+.28,-.16],[.44,i+.28,-.16],.13,Ie),n.ball([0,i+.28,-.1],[.3,.2,.16],13215864);for(let s of[-.44,.44])n.beam([s,i,-.1],[s,i+.32,-.16],.1,Ue);return t.beam([0,0,0],[0,.1,.86],.12,Ie),t.ring([0,0,.02],.1,.05,14206106,{r:[0,yn/2,0]}),t.turn([0,.1,.92],[[0,-.05],[.15,-.03],[.2,.05],[.17,.05],[.12,0],[0,-.01]],ie,{metal:1}),{pivot:[0,i-.06,0],socket:[0,.25,.92],from:0,to:1.45,lead:.5}}t.beam([0,-.18,-.5],[0,.42,1.15],.12,Ie),t.rod([0,-.17,-.46],[0,-.36,-.46],.03,ae,It),t.box([0,-.5,-.46],[.52,.36,.42],7166538);for(let s of[-.62,-.3])t.box([0,-.5,s],[.55,.39,.04],ae,It);for(let s of[.2,.55,.9])t.ring([0,-.18+(s+.5)*.364,s],.09,.02,14206106,{r:[.35,0,0]});return t.rod([0,.42,1.15],[0,.05,1],.012,mi,{n:5}),{pivot:[0,i,0],socket:[0,.02,.98],from:-.95,to:1.25,lead:.55}}function pM(n,t,e){let i=[ae,4739930,ie,ie,4739930][e-10],s=[.95,1.2,.66,1.5,1][e-10],r=[.27,.175,.3,.14,.13][e-10],o=[.5,.66,.46,.74,.98][e-10],a=[.24,.16,.78,.18,.12][e-10],l=[0,o,.1];if(e===10){Ao(n,1.05,1.35,Ie);for(let d of[-.3,.3])n.box([0,.36,d],[.82,.2,.2],Ue);for(let d of[-.36,.36])n.beam([d,.3,.55],[d,.52,.2],.12,Ie)}if(e===12){n.box([0,.1,0],[1.1,.2,1.1],Ie),n.box([0,.25,0],[.92,.12,.92],Ue);for(let d of[-.36,.36])n.box([d,.46,.06],[.13,.42,.5],Pe,It),n.ball([d*1.2,.5,.06],.13,ie,It);for(let d of[-.42,.42])for(let g of[-.42,.42])n.ball([d,.32,g],.07,ie,It)}if(e===11||e===13){let d=e===11?.32:.46;for(let g of[-1,1])n.wheel([g*.5,d+.03,.1],d,Ue,Ie),n.beam([g*.2,o-.06,-.12],[g*.15,.12,1],.1,e===11?5143122:10107700,{d:.16});n.rod([-.5,d+.03,.1],[.5,d+.03,.1],.05,ae,It),n.box([0,.5*o,.5],[.42,.07,.3],Ue),n.rod([-.2,.13,.98],[.2,.13,.98],.045,ae,It)}if(e===14){n.turn([0,0,.1],[[0,0],[.42,0],[.42,.06],[.2,.14],[.1,.3],[.085,.72],[.14,.82],[0,.84]],ae,It);for(let d=0;d<6;d++)n.ball([Math.sin(d*1.05)*.34,.08,.1+Math.cos(d*1.05)*.34],.06,ie,It);for(let d of[-.17,.17])n.beam([d,.78,.1],[d,1.02,.1],.06,ae,It)}let c={...It,n:22},h=[[0,-.52],[.45,-.52],[.8,-.46],[1,-.36],[1.06,-.34],[1.06,-.28],[.97,-.26],[.9,.1],[.95,.12],[.95,.17],[.86,.2],[.72,.8],[.78,.84],[.92,.92],[.92,1],[.62,1],[.58,.9],[.55,.7],[0,.7]].map(d=>[d[0]*r,d[1]*s*.72]),f=new Fs(h.map(d=>new Ut(...d)),22);t.put(f,t.at([0,0,0],[1,1,1],[-yn/2+a,0,0]),i,{metal:1,vary:.02}),t.rod([-r*1.35,0,0],[r*1.35,0,0],r*.22,i,It);let u=[0,-Math.sin(a)*-s*-.4,Math.cos(a)*s*.4];return t.ball([0,-Math.sin(a)*s*.41,Math.cos(a)*s*.41],r*.5,i,It),e===14&&t.rod([0,0,s*.35],[0,-.12,s*.75],.03,Ue),{pivot:l,socket:[0,Math.sin(a)*s*.74,-Math.cos(a)*s*.74],kick:e===12?.05:.22,boom:1}}function mM(n,t,e){let i=[0,0,0];e!==18&&Ao(n,1.3,1.35,Pe,.6);let s=(o,a,l,c,h)=>{for(let f of[-1,1])for(let u=0;u<c;u++)n.ball([f*o,a,l+u*h],.05,ie,It)},r=(o,a,l,c,h=2)=>{o.turn(i,[[0,.3*l],[a*.8,.32*l],[a*1.15,.24*l],[a*1.15,-.12*l],[a,-.16*l],[a*.92,-.62*l],[a*1.08,-.64*l],[a*1.08,-.72*l],[a*.72,-.72*l],[a*.7,-.5*l],[0,-.5*l]].reverse(),c,{metal:1,n:20,r:[yn/2-.16,0,0]});for(let f=0;f<h;f++)o.ring([0,Math.sin(.16)*(.1+f*.22)*l,-(.1+f*.22)*l],a*1.06,.022,ie,{r:[-.16,0,0],metal:1})};if(e===15){n.box([0,.5,.1],[1,.4,1],ae,{metal:.8}),n.box([0,.74,.16],[.76,.14,.7],Pe,It);for(let o of[-.52,.52])n.box([o,.5,.1],[.05,.3,.8],ie,It);return s(.55,.62,-.25,5,.17),n.rod([.3,.8,.35],[.3,1.2,.35],.055,Pe,It),n.ring([.3,1.2,.35],.055,.02,ie,It),r(t,.23,.95,Pe),{pivot:[0,.82,-.14],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===16){n.box([0,.42,.1],[1.1,.3,.95],ti),n.box([0,.42,.1],[1.14,.06,.99],ie,It),n.ball([0,.66,.3],[.66,.5,.6],ti);for(let o of[-.4,.4])n.beam([o,.5,.2],[o*.7,.72,-.34],.1,Pe,It);t.ring(i,.36,.07,ae,{r:[0,0,0],metal:1}),t.ring([0,0,-.06],.25,.035,ie,{r:[0,0,0],metal:1});for(let o=0;o<8;o++){let a=o*yn/4;t.ball([Math.sin(a)*.36,Math.cos(a)*.36,-.06],.07,ie,It)}return t.rod([0,0,.3],[0,0,-.12],.24,Pe,{...It,n:18}),{pivot:[0,.72,-.36],socket:[0,.02,-.3],kick:.14,boom:1}}if(e===17){n.box([0,.52,.12],[.86,.46,.95],ti),n.box([0,.78,.2],[.6,.1,.6],Pe,It),n.wheel([.56,.56,.2],.33,ie,Pe,{metal:1,w:.05});for(let o of[-.2,.45])n.box([0,.53,o],[.92,.5,.06],ie,It);return s(.46,.34,-.2,4,.2),r(t,.22,.95,ti),{pivot:[0,.88,-.12],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===18){n.box([0,.44,.05],[1.02,.28,1.35],ae,{metal:.8}),n.box([0,.6,.28],[.8,.08,.7],Pe,It);for(let o of[-1,1]){for(let a of[-.42,.06,.54])n.wheel([o*.6,.24,a],.2,ae,Pe,{metal:1,w:.05});n.box([o*.6,.5,.06],[.2,.05,1.4],ti)}return n.box([0,.46,.76],[.7,.16,.1],ie,It),r(t,.2,1.05,Pe),t.ring([0,.03,-.2],.225,.03,mi,{r:[-.16,0,0]}),{pivot:[0,.74,-.08],socket:[0,.12,-.78],kick:.22,boom:1}}for(let o of[-1,1]){for(let a of[-1,1])n.beam([o*.5,.24,a*.5],[o*.24,1.2,a*.2-.05],.085,ae,It);for(let a of[.5,.85]){let l=.5-(a-.24)*.27;n.beam([o*l,a,-l+.02],[o*l,a,l-.06],.05,ie,It)}n.beam([o*.44,.45,-.42],[-o*.3,.98,-.3],.04,Pe,It)}n.box([0,1.22,-.02],[.66,.1,.66],Pe,It);for(let o of[-.27,.27])n.box([o,1.36,.02],[.08,.26,.3],ae,It);return r(t,.17,.9,ae),{pivot:[0,1.46,0],socket:[0,.1,-.66],kick:.18,boom:1}}var To=(n,t,e,i,s,r,o,a)=>{let l=[yn/2-r,o,0],c=new hn(-(yn/2-r),o,0,"YXZ"),h=new te().compose(new P(...t),new cn().setFromEuler(c),new P(1,1,1)),f=u=>new Fs(u.map(d=>new Ut(d[0]*i,d[1]*s)),18);return n.put(f([[0,-.5],[.7,-.5],[.95,-.44],[1,-.36],[1,.36],[.95,.42],[1.05,.44],[1.05,.5],[.78,.5],[.72,.4],[0,.4]]),h,e,{metal:.35,vary:.02}),n.put(f([[1.01,-.2],[1.06,-.18],[1.06,-.12],[1.01,-.1]]),h,a,It),n.put(f([[1.01,.1],[1.06,.12],[1.06,.18],[1.01,.2]]),h,a,It),new P(0,s*.52,0).applyMatrix4(h).toArray()};function gM(n,t,e){if(Ao(n,1.4,1.3,ti,0),e===20){n.turn([0,.26,.1],[[0,0],[.34,0],[.34,.08],[.17,.14],[.15,.4],[0,.42]],ae,It),t.box([0,-.12,.08],[1.12,.1,.5],Pe,It);let i;for(let s of[-.37,0,.37]){let r=To(t,[s,.08,0],mi,.165,1.05,.32,0,ie);s||(i=r)}return{pivot:[0,.78,-.02],socket:i,kick:.1,boom:1}}if(e===21){for(let i=0;i<2;i++)for(let s=0;s<3;s++){let r=(s-1)*.42,o=.06+i*.38;t.box([r,o,0],[.39,.35,.85],4871258,{metal:.5}),t.box([r,o,-.43],[.3,.26,.03],15249472),t.box([r,o,-.44],[.2,.16,.03],Pe,It);for(let a of[-1,1])t.box([r+a*.17,o,0],[.03,.37,.7],ae,It)}for(let i of[-.62,.62])n.beam([i,.24,.35],[i,.8,0],.1,ti);return{pivot:[0,.5,-.02],socket:[0,.25,-.55],kick:.1,boom:1}}if(e===22){n.turn([0,.26,.1],[[0,0],[.4,0],[.4,.08],[.2,.16],[.16,.34],[0,.36]],ae,It);let i;for(let s=0;s<5;s++){let r=s-2,o=To(t,[r*.24,.1+Math.abs(r)*-.03,Math.abs(r)*.06],mi,.125,.92,.42,-r*.24,ie);r||(i=o)}return t.ring([0,-.02,.16],.3,.05,ti,{s:[1.7,1,1]}),{pivot:[0,.7,0],socket:i,kick:.1,boom:1}}if(e===23){let i;t.box([0,-.05,0],[1.36,.12,.42],Pe,It);for(let s=0;s<5;s++){let r=To(t,[(s-2)*.265,.42,0],ae,.115,1,1.28,0,ie);s===2&&(i=r)}return n.box([0,.36,.1],[1.1,.18,.6],ti),{pivot:[0,.5,0],socket:i,kick:.08,boom:1}}n.turn([0,.26,0],[[0,0],[.66,0],[.7,.06],[.68,.18],[.58,.26],[0,.27]],ti,{n:26}),n.ring([0,.48,0],.62,.035,ie,It);for(let[i,s]of[[10,.46],[5,.22]])for(let r=0;r<i;r++){let o=r/i*yn*2;n.turn([Math.sin(o)*s,.5,Math.cos(o)*s],[[.105,0],[.115,.09],[.08,.09],[.075,.02],[0,.02]],Pe,{metal:1,n:12}),r&&n.rock([Math.sin(o)*s,.57,Math.cos(o)*s],.13,ti)}return{socket:[0,.66,-.46],recoil:.08,boom:1}}function xM(n,t,e){if(e!==27&&Ao(n,1.2,1.2,Pe,.6),e===25){for(let r of[-1,1])n.beam([r*.4,.25,.4],[r*.15,1.45,-.05],.08,ae,It),n.beam([r*.4,.25,-.4],[r*.15,1.45,-.1],.08,ae,It),n.box([r*.27,.8,-.03],[.06,.07,.55],ie,It);let s=To(t,[0,0,0],ae,.15,1.15,1.32,0,16756800);return{pivot:[0,1,-.08],socket:s,kick:.08,boom:1}}if(e===26){for(let r=0;r<9;r++){let o=.1+r*.17,a=o+.17;for(let l of[-.24,.24])n.beam([l,.24+Math.sin(o)*.72,.62-Math.cos(o)*.1-o*.55],[l,.24+Math.sin(a)*.72,.62-Math.cos(a)*.1-a*.55],.1,ae,It);r%2&&n.rod([-.24,.24+Math.sin(o)*.72,.52-o*.55],[.24,.24+Math.sin(o)*.72,.52-o*.55],.035,ie,It)}let s=To(t,[0,0,0],mi,.2,.95,.5,0,Wa);return{pivot:[0,1.02,-.18],socket:s,kick:.1,boom:1}}if(e===27){n.turn([0,0,0],[[0,0],[.62,0],[.62,.1],[.48,.18],[.34,.26],[.26,.5],[.22,1.1],[.3,1.16],[.3,1.24],[.2,1.26],[.18,1.24],[0,1.22]],mi,{n:8,flat:!0,metal:.15});for(let s=0;s<4;s++){let r=s*yn/2+yn/4;n.beam([Math.sin(r)*.5,.12,Math.cos(r)*.5],[Math.sin(r)*.25,1.05,Math.cos(r)*.25],.07,ae,It)}return n.ring([0,.72,0],.27,.035,Wa,{glow:.7}),n.ring([0,1.2,0],.3,.03,ie,It),{socket:[0,1.5,0],recoil:.05,boom:1}}if(e===28){for(let s=0;s<3;s++){let r=s*yn*2/3;n.beam([Math.sin(r)*.5,.25,Math.cos(r)*.5],[Math.sin(r)*.34,.95,Math.cos(r)*.34],.08,ae,It)}t.ring([0,0,0],.58,.075,Wa,{r:[1.15,0,.2],metal:.6,n:34}),t.ring([0,0,0],.43,.035,ie,{r:[1.15,0,.2],metal:1,n:30});for(let s=0;s<12;s++){let r=s*yn/6,o=new P(Math.cos(r)*.58,Math.sin(r)*.58,-.07).applyEuler(new hn(1.15,0,.2));t.ball(o.toArray(),.05,16773296,{glow:1})}return{pivot:[0,1.06,0],socket:[0,.12,0],kick:.04,spin:1,boom:1}}n.beam([-.45,.25,.42],[-.2,1.5,-.12],.13,ae,It),n.beam([.48,.25,.3],[.22,1.1,-.1],.1,Pe,It),n.beam([-.36,.65,.24],[.33,.74,.1],.06,ie,It),n.box([-.1,1.05,-.05],[.4,.08,.3],Pe,It);let i=To(t,[0,0,0],mi,.2,1.3,1.12,0,15245360);return{pivot:[.03,1.18,-.12],socket:i,kick:.1,boom:1}}function mm(n,t){let e=new Ye(n+1),i=new Ye(n+40),s=new ln,r=n<5?fM(e,i,n):n<10?dM(e,i,n):n<15?pM(e,i,n):n<20?mM(e,i,n):n<25?gM(e,i,n):xM(e,i,n),o=(h,f)=>{let u=new Ae(h.geo(),t);return u.castShadow=u.receiveShadow=!0,f.add(u),u},a=new ln;s.add(a),o(e,a);let l=new ln;a.add(l),r.pivot&&l.position.set(...r.pivot),i.p.length&&o(i,l);let c=new un;return c.position.set(...r.socket),(r.pivot?l:a).add(c),r.from&&(l.rotation.x=r.from),{group:s,body:a,arm:l,socket:c,d:r,dispose(){s.traverse(h=>h.geometry&&h.geometry.dispose())}}}function Uf(n,t){let e=new Ye(n+90),i=[0,0,0],s=(o,a,l,c,h,f=.5)=>{e.turn(i,[[0,-.5],[.6,-.5],[.92,-.42],[1,-.3],[1,.1],[.85,.1+.4*f],[.45,.46],[0,.5]].map(u=>[u[0]*a,u[1]*l]),o,{metal:.4,n:18,r:[-yn/2,0,0]});for(let u=0;u<c;u++)e.ring([0,0,(u-(c-1)/2)*l*.24+.04],a*1.02,.022,h,{r:[0,0,0],metal:1})};if(n>=4&&n<=7){let o=[.72,.6,.84,1][n-4],a=[Ue,Ie,Ue,Ie][n-4];e.rod([0,0,o*.5],[0,0,-o*.45],[.024,.026,.028,.04][n-4],a),e.rod([0,0,-o*.42],[0,0,-o*.6],.058,ae,{metal:1,top:.004,n:6});for(let l=0;l<3;l++){let c=l*yn*2/3;e.box([Math.sin(c)*.055,Math.cos(c)*.055,o*.38],[.012,.1,.2],n===5?13649982:16183520,{r:[0,0,-c]})}}else if(n===3)e.rod([-.2,0,.24],[.02,0,0],.045,Ue,{top:.05}),e.rod([.02,0,0],[.2,0,-.26],.05,Ue,{top:.06}),e.ball([.2,0,-.27],.13,15785144);else if(n<3||n>=8&&n<=14||n===24){let o={0:10134432,1:11122868,2:10245958,8:15260864,9:9411732,10:13225414,11:3423040,12:ae,13:ie,14:3423040,24:ti}[n],a={0:[.36,.3,.33],1:[.38,.22,.28],2:.24,8:.38,9:.42,10:.5,11:.34,12:.42,13:.28,14:.28,24:.26}[n];if([0,8,9,24].includes(n)?e.rock(i,a,o):e.ball(i,a,o,{metal:n>10?1:0,n:20,k:14}),(n===11||n===14)&&e.ring(i,a*.5,.012,ae,It),n===12&&(e.ring(i,a*.5,.02,ie,It),e.turn([0,.15,0],[[.1,0],[.1,.06],[.05,.09],[0,.09]],ie,It)),n===14)for(let l of[.5,-.5])e.ring(i,a*.5,.014,5924460,{r:[yn/2+l,0,0],metal:1})}else if(n===15)s(ae,.14,.44,1,ie,1);else if(n===16){e.rod([0,0,.24],[0,0,-.3],.16,ie,{metal:1,top:.015,n:16});for(let o of[.14,.02,-.1])e.ring([0,0,o],.15-(.2-o)*.22+.02,.018,9067056,{r:[0,0,0],metal:1})}else n===17?s(ti,.15,.5,1,ie):n===18?s(ae,.16,.48,1,16183520):n===19?e.turn(i,[[0,-.24],[.12,-.22],[.15,-.12],[.15,.14],[.1,.24],[0,.25]],4871258,{n:6,flat:!0,metal:.5,r:[-yn/2,0,0]}):n===20?s(mi,.13,.46,1,14260788):n===21?(e.box(i,[.4,.15,.42],4871258,{metal:.5}),e.box([0,0,-.21],[.32,.1,.03],15249472)):n===22?e.turn(i,[[0,.3],[.05,.2],[.13,-.02],[.14,-.12],[.1,-.22],[0,-.26]].reverse(),mi,{n:18,r:[yn/2,0,0],metal:.3}):n===23?s(ae,.1,.56,3,9082266):n===25?s(ae,.1,.68,1,16756800,1):n===26||n===28?(e.ball(i,n===26?[.5,.17,.36]:[.46,.13,.46],n===26?13030102:3423040,{metal:1,n:22}),e.ball([0,.06,0],[.17,.08,.17],n===26?Wa:ie,{metal:1})):n===27?s(mi,.13,.5,1,Wa):s(mi,.11,.72,2,15245360,1);let r=new Ae(e.geo(),t);return r.castShadow=!0,r}var Rn=P,Eh=cn,_M=new Rn(1,0,0),vM=new Rn(0,1,0),yM=new Rn(0,0,1),Ch=new te,wr=new Rt,Dn=new Rn,Ff=new Rn,Of=new Rn,gm=new Eh,xm=new te().makeScale(0,0,0),MM=n=>Math.min(.5,Math.max(.3,n)),pn=(n,t)=>n+Math.random()*(t-n),Bf={},bM=n=>Bf[n]||(Bf[n]=J0[n]()),Zs=class{constructor(t,e,i,s){let r=new Vs().copy(bM(t));this.a=new ui(new Float32Array(e*4),4),this.a.setUsage(xo),r.setAttribute("iA",this.a),this.m=new fs(r,i,e),this.m.instanceColor=new ui(new Float32Array(e*3).fill(1),3),this.m.instanceMatrix.setUsage(xo),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.m.renderOrder=-1,this.cap=e,this.n=0,this.own=new Array(e).fill(null);for(let o=0;o<e;o++)this.m.setMatrixAt(o,xm);s.add(this.m)}set(t,e,i,s){Ch.compose(e,i,s),this.m.setMatrixAt(t,Ch),this.m.instanceMatrix.needsUpdate=!0}hide(t){this.m.setMatrixAt(t,xm),this.m.instanceMatrix.needsUpdate=!0}color(t,e){this.m.setColorAt(t,e),this.m.instanceColor.needsUpdate=!0}attr(t,e,i,s,r){this.a.setXYZW(t,e,i,s,r),this.a.needsUpdate=!0}},SM={wood:["splint","box"],thatch:["splint","splint"],clay:["splint","shard"],stone:["shard","block"],metal:["splint","box"],crystal:["shard","crystal"],cloth:["splint","splint"],lamp:["splint","splint"]},Rh=class{constructor(t){this.scene=t,this.mat=K0(),de.uDet.value=j0(),this.root=new ln,t.add(this.root),this.bodies=[],this.rub=new Float32Array(832),this.lim=1}clear(){this.scene.remove(this.root),this.root.traverse(t=>{t.isInstancedMesh&&(t.geometry.dispose(),t.dispose())}),this.root=new ln,this.scene.add(this.root),this.bodies=[],this.revs=[],this.rub.fill(0),this.active=0}load(t,e){this.clear(),this.parts=t,this.world=e;let i={};t.forEach(s=>i[s.g]=(i[s.g]||0)+1),this.pool={};for(let s in i)this.pool[s]=new Zs(s,i[s],this.mat,this.root);this.ch={splint:new Zs("splint",170,this.mat,this.root),shard:new Zs("shard",170,this.mat,this.root),box:new Zs("box",90,this.mat,this.root),block:new Zs("block",90,this.mat,this.root),crystal:new Zs("crystal",70,this.mat,this.root)};for(let s in this.ch)this.ch[s].m.count=0;this.P=t.map((s,r)=>{let o=this.pool[s.g],a=o.n++,l={pool:o,s:a,p:new Rn(...s.p),q:new Eh().setFromEuler(new hn(...s.r)),sc:new Rn(...s.s),col:new Rt(s.c),mat:s.m,dmg:0,hot:0,box:vr(s),seed:r*.618%1,live:!0};return o.set(a,l.p,l.q,l.sc),o.color(a,l.col),this.sync(l),l.inv=new te().compose(l.p,l.q,new Rn(1,1,1)).invert(),l})}sync(t){t.pool.attr(t.s,t.dmg,t.hot,t.seed,Z0[t.mat])}damage(t,e){let i=this.P[t];i.dmg!==e&&(i.dmg=e,this.sync(i))}frost(t){let e=this.P[t];e.ice||!e.live||(e.ice=1,e.col.lerp(wr.set(12577535),.62),e.pool.color(e.s,e.col))}hot(t,e){let i=this.P[t];i.hot!==e&&(i.hot=e,this.sync(i))}pick(t,e){let i=-1,s=1e9,r=new Rn,o=new Rn;for(let a=0;a<this.P.length;a++){let l=this.P[a];if(!l.live)continue;r.copy(t).applyMatrix4(l.inv),o.copy(e).transformDirection(l.inv);let c=0,h=1e9;for(let f of["x","y","z"]){let u=l.sc[f]/2,d=(-u-r[f])/o[f],g=(u-r[f])/o[f];c=Math.max(c,Math.min(d,g)),h=Math.min(h,Math.max(d,g))}c<=h&&c<s&&(s=c,i=a)}return i<0?null:{i,t:s,at:t.clone().addScaledVector(e,s)}}jolt(t,e=1){let i=this.P[t];i.live&&(i.jolt=.16*e),this.jolts=!0}drop(t,e,i,s=0){let r=this.P[t];r.live=!1,r.hot=0,r.dmg=MM(r.dmg),this.sync(r),r.v=e.clone(),r.w=i.clone(),r.delay=s,r.rest=0,r.whole=!0,r.hits=0,this.bodies.push(r),this.wake()}revive(t,e){let i=this.P[t],s=this.parts[t],r=this.bodies.indexOf(i),o=new Rn(...s.p),a=new Eh().setFromEuler(new hn(...s.r));r>=0&&this.bodies.splice(r,1);let l=r>=0&&i.p.y>-3,c=l?i.p.clone():new Rn(o.x+pn(-.8,.8),.15,1);l||i.q.copy(a),i.p.copy(c),i.live=!0,i.sleep=i.wet=!1,i.hot=0,i.jolt=0,i.dmg=e,this.sync(i),i.rev={t:0,a:c,q:i.q.clone(),b:o,qb:a},this.revs.push(i),this.wake()}hideNow(t){let e=this.P[t];e.live=!1,e.pool.hide(e.s)}chunk(t,e,i,s,r,o,a=.3){let l=this.ch[e],c=l.n;l.m.count<=c&&(l.m.count=c+1),l.n=(l.n+1)%l.cap;let h=l.own[c];h&&(h.dead=!0);let f={pool:l,s:c,p:i.clone(),q:new Eh().setFromEuler(new hn(pn(0,6),pn(0,6),pn(0,6))),sc:s,col:t.col,mat:t.mat,dmg:a,hot:0,seed:Math.random(),v:r.clone(),w:o,rest:0,delay:0,hits:0,chunk:!0};return l.own[c]=f,wr.copy(t.col).multiplyScalar(pn(.72,1.02)),l.color(c,wr),this.sync(f),l.set(c,f.p,f.q,f.sc),this.bodies.push(f),this.wake(),f}shatter(t,e,i,s){let r=SM[t.mat],o=Math.cbrt(t.sc.x*t.sc.y*t.sc.z),a=Math.max(t.sc.x,t.sc.y,t.sc.z)/o;s=Math.max(2,Math.round((s||3+Math.min(4,o*7))*this.lim));for(let l=0;l<s;l++){Dn.set(pn(-.42,.42)*t.sc.x,pn(-.42,.42)*t.sc.y,pn(-.42,.42)*t.sc.z).applyQuaternion(t.q);let c=Dn.clone().add(t.p),h=o*pn(.32,.62),f=Math.random()<.45?r[1]:r[0],u=t.mat==="wood"||t.mat==="thatch"?new Rn(h*.42,h*.42,h*1.7*Math.min(1.6,a*.7)):new Rn(h*pn(.8,1.25),h*pn(.55,1),h*pn(.8,1.25)),d=Dn.normalize().multiplyScalar(pn(.5,1.6)).addScaledVector(e,i*pn(.35,1));d.y+=pn(.8,2.4),this.chunk(t,f,c,u,d,new Rn(pn(-9,9),pn(-9,9),pn(-9,9)))}t.pool&&!t.chunk&&t.pool.hide(t.s)}wake(){this.active=Math.max(this.active||0,1)}rubble(t,e){let i=Math.floor((t+3.6)/.23),s=Math.floor((e+4.1)/.23);return i<0||s<0||i>31||s>25?0:this.rub[s*32+i]}addRub(t,e,i){let s=Math.floor((t+3.6)/.23),r=Math.floor((e+4.1)/.23);if(s<0||r<0||s>31||r>25)return;let o=r*32+s;this.rub[o]=Math.min(.5,this.rub[o]+i)}step(t,e){let i=0,s=this.bodies,r=-11.5;if(this.revs.length&&(i++,this.revs=this.revs.filter(o=>{let a=o.rev;if(!o.live)return!1;a.t=Math.min(1,a.t+t/.62);let l=a.t*a.t*(3-2*a.t);return o.p.lerpVectors(a.a,a.b,l),o.p.y+=Math.sin(Math.PI*l)*.55,o.q.copy(a.q).slerp(a.qb,l),a.t>=1&&(o.p.copy(a.b),o.q.copy(a.qb)),o.pool.set(o.s,o.p,o.q,o.sc),a.t>=1&&e.built(o),a.t<1})),this.jolts){let o=!1;for(let a of this.P)if(a.jolt>0&&a.live){a.jolt-=t;let l=Math.max(0,a.jolt)*.22;Dn.copy(a.p),Dn.x+=Math.sin(a.jolt*90)*l,Dn.y+=Math.cos(a.jolt*77)*l*.5,a.pool.set(a.s,a.jolt>0?Dn:a.p,a.q,a.sc),o=!0}this.jolts=o,i+=o?1:0}for(let o=s.length-1;o>=0;o--){let a=s[o];if(a.dead){s.splice(o,1);continue}if(a.sleep)continue;if(i++,a.delay>0){a.delay-=t;let d=.018;Dn.copy(a.p),Dn.x+=Math.sin(a.delay*70+a.seed*9)*d,a.pool.set(a.s,Dn,a.q,a.sc);continue}a.v.y+=r*t,a.p.addScaledVector(a.v,t);let l=a.w.length();l>.01&&(gm.setFromAxisAngle(Dn.copy(a.w).divideScalar(l),l*t),a.q.premultiply(gm)),Dn.copy(_M).applyQuaternion(a.q),Ff.copy(vM).applyQuaternion(a.q),Of.copy(yM).applyQuaternion(a.q);let c=(Math.abs(Dn.y)*a.sc.x+Math.abs(Ff.y)*a.sc.y+Math.abs(Of.y)*a.sc.z)/2*(a.chunk?.8:1),h=this.world.ground(a.p.x,a.p.z),f=h>-.4,u=h+(f?this.rubble(a.p.x,a.p.z):0);if(this.world.L.water&&h<this.world.L.wy&&a.p.y<this.world.L.wy){if(a.wet||(a.wet=1,e.splash(a.p,c)),a.v.multiplyScalar(.9),a.p.y<this.world.L.wy-1){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}}else if(a.p.y-c<u){let d=-a.v.y;if(a.p.y=u+c,a.hits++,d>1.6&&(e.land(a,d),a.whole&&d>3&&(a.mat!=="wood"?Math.random()<.62:Math.random()<.22)&&a.mat!=="cloth")){this.shatter(a,Dn.set(a.v.x,0,a.v.z).normalize(),1.4,3),s.splice(o,1);continue}a.v.y=d>.7?d*(a.chunk?.3:.2):0,a.v.x*=.72,a.v.z*=.72,a.w.multiplyScalar(.62);let g=Math.min(a.sc.x,a.sc.y,a.sc.z)*1.7,x=[[Dn,a.sc.x],[Ff,a.sc.y],[Of,a.sc.z]].filter(m=>m[1]<=g),p=x.reduce((m,_)=>Math.abs(_[0].y)>Math.abs(m[0].y)?_:m)[0];if(!f||Math.abs(a.p.x)>Qi.x-.2||a.p.z>1.1){let _=this.world.ground(a.p.x-.15,a.p.z)-this.world.ground(a.p.x+.15,a.p.z),M=this.world.ground(a.p.x,a.p.z-.15)-this.world.ground(a.p.x,a.p.z+.15);a.v.x+=_*7*t*5,a.v.z+=M*7*t*5}a.v.lengthSq()<.06&&a.w.lengthSq()<.5?++a.rest>8&&(a.sleep=!0,f&&this.addRub(a.p.x,a.p.z,Math.min(.12,c*.75))):a.rest=Math.max(0,a.rest-1)}else if(a.v.lengthSq()>.3){let d=Math.min(a.sc.x,a.sc.y,a.sc.z)*.4;for(let g of this.P){if(!g.live)continue;let x=g.box;if(a.p.x<x.min[0]-d||a.p.x>x.max[0]+d||a.p.y<x.min[1]-d||a.p.y>x.max[1]+d||a.p.z<x.min[2]-d||a.p.z>x.max[2]+d)continue;let p=[a.p.x-x.min[0]+d,x.max[0]+d-a.p.x,9,x.max[1]+d-a.p.y,a.p.z-x.min[2]+d,x.max[2]+d-a.p.z],m=p.indexOf(Math.min(...p));m===0?(a.p.x-=p[0],a.v.x=-Math.abs(a.v.x)*.4-.3):m===1?(a.p.x+=p[1],a.v.x=Math.abs(a.v.x)*.4+.3):m===3?(a.p.y+=p[3],a.v.y=Math.abs(a.v.y)*.22,a.v.z+=.8,a.v.x+=(a.p.x-g.p.x)*1.4):m===4?(a.p.z-=p[4],a.v.z=-Math.abs(a.v.z)*.4):(a.p.z+=p[5],a.v.z=Math.abs(a.v.z)*.4+.4),a.w.multiplyScalar(.9);break}}if(a.p.y<-14){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}a.pool.set(a.s,a.p,a.q,a.sc)}return this.active=i,i}},Ih=class{constructor(t,e=180){let i=new Vs;i.setAttribute("position",new jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.p=new ui(new Float32Array(e*4),4),this.c=new ui(new Float32Array(e*4),4),this.p.setUsage(xo),this.c.setUsage(xo),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.instanceCount=e;let s=new en({transparent:!0,depthWrite:!1,uniforms:{s:de.uSunC},vertexShader:"attribute vec4 ip, ic; varying vec2 u; varying vec4 c; void main(){ u = position.xy; c = ic; vec4 v = viewMatrix * vec4(ip.xyz, 1.); v.xy += position.xy * ip.w; gl_Position = projectionMatrix * v; }",fragmentShader:`varying vec2 u; varying vec4 c; uniform vec3 s; void main(){ float d = length(u), hard = step(1.5, c.a), a = hard > .5 ? smoothstep(1., .3, d) * (c.a - 2.) : smoothstep(1., .1, d) * c.a; if (a < .004) discard; vec3 k = hard > .5 ? c.rgb * 1.6 : c.rgb * (.7 + .3 * smoothstep(-.7, .7, u.y + u.x * .4)); gl_FragColor = vec4(k, a);
#include <colorspace_fragment>
}`});this.m=new Ae(i,s),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m),this.L=Array.from({length:e},()=>({t:9,l:1})),this.i=0,this.live=0}add(t,e,i,s,r,o,a=.5,l=0,c=0,h=0){let f=this.L[this.i];this.i=(this.i+1)%this.L.length,Object.assign(f,{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,s:i,grow:s,l:r,t:-h,a,hard:l,g:c}),wr.set(o),f.r=wr.r,f.gr=wr.g,f.b=wr.b,this.live=1}clear(){for(let t of this.L)t.t=99;this.live=1}update(t){if(!this.live)return;let e=0;this.L.forEach((i,s)=>{if(i.t+=t,i.t>=i.l||i.t<0){this.p.setXYZW(s,0,0,0,0),i.t<0&&e++;return}e++;let r=i.t/i.l,o=i.hard?1:Math.exp(-t*2.4);i.vx*=o,i.vz*=o,i.vy=i.vy*o-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,this.p.setXYZW(s,i.x,i.y,i.z,i.s+i.grow*(1-(1-r)*(1-r)));let a=i.hard?2+i.a*(1-r):i.a*Math.min(1,r*7)*(1-r)*(1-r*.3);this.c.setXYZW(s,i.r,i.gr,i.b,a)}),this.p.needsUpdate=this.c.needsUpdate=!0,this.live=e,this.m.visible=e>0}},Ph=class{constructor(t){this.n=26,this.dots=new fs(new Us(.032,1),new Ds({color:16777215,fog:!1,transparent:!0,opacity:.92,depthWrite:!1}),this.n),this.dots.frustumCulled=!1,this.dots.renderOrder=7,t.add(this.dots),this.ring=new Ae(new Xi(1,1),new en({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:de.uTime,c:{value:new Rt(16777215)}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 v = modelViewMatrix * vec4(0., 0., 0., 1.); v.xy += position.xy * .72; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r = length(u), a = atan(u.y, u.x) + t * .6; float w = fwidth(r) * 1.2; float ring = smoothstep(.07 + w, .07, abs(r - .74)) * step(.28, abs(sin(a * 2.))); float dot1 = smoothstep(.12 + w, .12, r); float sh = smoothstep(.16, .06, abs(r - .74)) * .4 + smoothstep(.26, .1, r) * .4; float k = max(ring, dot1); gl_FragColor = vec4(mix(vec3(.08, .06, .05), c, k), max(k, sh)); }"})),this.ring.renderOrder=9,this.ring.frustumCulled=!1,t.add(this.ring)}show(t){this.dots.visible=this.ring.visible=t}set(t,e,i){let s=[0,0,0];for(let r=0;r<this.n;r++){let o=(r+i*1.3%1)/this.n;t(o,s);let a=.55+.75*o;Ch.makeScale(a,a,a).setPosition(s[0],s[1],s[2]),this.dots.setMatrixAt(r,Ch)}this.dots.instanceMatrix.needsUpdate=!0,this.ring.position.copy(e)}};var wM=["wood_tap_0","wood_tap_1","wood_break_0","wood_break_1","clay_tap_0","clay_tap_1","clay_break_0","clay_break_1","stone_tap_0","stone_tap_1","stone_break_0","stone_break_1","collapse","soil"],Lt,es,js={},ts,Ar=!0,_m={};function Di(){if(Lt){Lt.state==="suspended"&&Lt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n}catch{return}let t=Lt.createDynamicsCompressor();es=Lt.createGain(),es.gain.value=Ar?1:0,es.connect(t),t.connect(Lt.destination);for(let s of wM)fetch("sfx/"+s+".mp3").then(r=>r.arrayBuffer()).then(r=>Lt.decodeAudioData(r)).then(r=>{js[s]=r}).catch(()=>{});let e=Lt.createBuffer(1,Lt.sampleRate*2,Lt.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;js.noise=e,ts&&Xf(ts.kind),AM()}function Gf(n){Ar=!n,es&&es.gain.setTargetAtTime(Ar?1:0,Lt.currentTime,.05)}var bm=n=>{Lt&&(n?Lt.suspend():Lt.resume())},kf=n=>n+"_"+(Math.random()<.5?0:1);function Li(n,t=1,e=1,i=0){if(!Lt||!Ar)return;let s=js[n];if(!s)return;let r=Lt.currentTime+i;if(_m[n]>r-.035)return;_m[n]=r;let o=Lt.createBufferSource(),a=Lt.createGain();o.buffer=s,o.playbackRate.value=e*(.95+Math.random()*.1),a.gain.value=t,o.connect(a),a.connect(es),o.start(r)}var TM={wood:"wood",thatch:"wood",cloth:"wood",clay:"clay",lamp:"clay",stone:"stone",metal:"metal",crystal:"glass"};function vs(n,t,e=.7){let i=TM[n]||"stone",s=t?"_break":"_tap";i==="metal"?(Li(kf("stone"+s),e*.5,1.35),Un(t?320:520,.5,e*.16,"triangle",[1,2.76,5.4])):i==="glass"?(Li(kf("clay"+s),e*.55,1.7),Un(1400+Math.random()*900,.6,e*.09,"sine",[1,1.5,2.67])):Li(kf(i+s),e)}function Un(n,t,e,i="sine",s=[1],r=0){if(!Lt||!Ar)return;let o=Lt.currentTime+r;s.forEach((a,l)=>{let c=Lt.createOscillator(),h=Lt.createGain();c.type=i,c.frequency.value=n*a,h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(e/(l+1),o+.006),h.gain.exponentialRampToValueAtTime(1e-4,o+t/(1+l*.5)),c.connect(h),h.connect(es),c.start(o),c.stop(o+t)})}function Nn(n,t,e,i,s=1,r=0,o="bandpass"){if(!Lt||!Ar||!js.noise)return;let a=Lt.currentTime+r,l=Lt.createBufferSource(),c=Lt.createBiquadFilter(),h=Lt.createGain();l.buffer=js.noise,c.type=o,c.Q.value=s,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(i,a+n),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(t,a+.012),h.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c),c.connect(h),h.connect(es),l.start(a,Math.random()),l.stop(a+n)}function Sm(n){n===0?Nn(.28,.3,700,2200,1.4):n===1?(Li("wood_tap_1",.8,.7),Nn(.35,.32,400,1700,1.2),Un(95,.22,.3,"triangle")):(Nn(.5,n===2?.8:.55,900,90,.6,0,"lowpass"),Un(n===2?62:84,.38,.55,"sine",[1,1.5]),n>2&&Nn(.5,.16,1500,3200,2,.04),n===5&&Un(660,.5,.05,"sine",[1,1.5]))}var wm=()=>{Nn(2.6,.55,340,46,.5,.5,"lowpass"),Nn(1.2,.3,900,80,.6,.35,"lowpass")},Hf=()=>{Nn(.75,.75,1500,55,.5,0,"lowpass"),Nn(.35,.3,3200,500,.8),Un(74,.5,.6,"sine",[1,1.5]),Li("collapse",.45,1.35,.03)},Tm=()=>[392,523,784].forEach((n,t)=>Un(n,.7,.12,"triangle",[1,2,3],t*.07)),Am=()=>{Nn(.7,.6,300,2600,.9),Un(55,.6,.6,"sine",[1,1.5,2])},Em=()=>{Nn(.9,.3,5200,1400,2.2),[1320,1760,2349,2960].forEach((n,t)=>Un(n,.8,.05,"sine",[1,2.76],t*.05)),Li("stone_tap_1",.4,1.9,.1)},Cm=()=>{Nn(.5,.4,700,2600,3),Un(110,.45,.22,"sawtooth",[1,2.01,3.02])},Rm=()=>{Nn(1.1,.5,2600,180,.8),Un(190,1,.16,"sawtooth",[1,.5])},Im=()=>{Nn(.55,.9,420,40,.5,0,"lowpass"),Un(48,.5,.8,"sine",[1,2]),Li("stone_break_0",.9,.7),Li("collapse",.6,.8,.05)},Pm=()=>Nn(.4,.22,1800,500,.8),Wf=()=>Un(520,.16,.12,"triangle",[1,1.5]),Xa=()=>[523,659,784].forEach((n,t)=>Un(n,.5,.13,"triangle",[1,2],t*.09)),Ro=n=>Un([587,740,988][n],.8,.16,"triangle",[1,2,3.01],n*.34+.3);function Lm(n){Li("collapse",Math.min(1.1,.55+n*.03),n>14?.82:1,.1),Nn(.9+Math.min(1,n*.04),Math.min(.6,.16+n*.02),220,45,.5,.05,"lowpass")}function Xf(n){if(ts&&ts.s)try{ts.s.stop(),ts.l&&ts.l.stop()}catch{}if(ts={kind:n},!Lt||!js.noise)return;let t=Lt.createBufferSource(),e=Lt.createBiquadFilter(),i=Lt.createGain(),s=Lt.createOscillator(),r=Lt.createGain();t.buffer=js.noise,t.loop=!0,e.type=n==="rain"?"highpass":"lowpass";let o={rain:[1400,.035,.1],sea:[480,.06,.12],fall:[900,.055,.3],wind:[320,.05,.16]}[n]||[320,.05,.16];e.frequency.value=o[0],i.gain.value=o[1],s.frequency.value=o[2],r.gain.value=o[1]*.55,s.connect(r),r.connect(i.gain),t.connect(e),e.connect(i),i.connect(es),t.start(),s.start(),ts.s=t,ts.l=s}var vm={dor:[0,2,3,6,7,9,10],min:[0,3,5,7,10],maj:[0,2,4,7,9],phr:[0,1,4,5,7,8,10],lyd:[0,2,4,6,7,9,11],hir:[0,2,3,7,8],aeo:[0,2,3,5,7,8,10]},ym=[[50,"dor",84,0,1],[53,"maj",92,0,1],[48,"aeo",72,1,0],[52,"min",70,2,0],[50,"phr",88,0,1],[55,"maj",76,2,0],[45,"aeo",66,1,1],[52,"lyd",72,2,0],[50,"min",86,0,1],[53,"lyd",74,2,0],[55,"dor",96,0,1],[47,"min",74,1,0],[45,"phr",80,1,1],[57,"hir",78,0,0],[48,"dor",80,2,1],[57,"lyd",76,2,0],[55,"maj",112,0,1],[46,"phr",72,1,1],[53,"maj",88,0,1],[45,"lyd",60,2,0]],ei=null,Lh=!0,Mn=null,Tr=null,Co=null,zf=n=>440*Math.pow(2,(n-69)/12);function Dm(n){let t=ym[n%ym.length];if(ei&&ei.loc===n)return;let e=n*977+13,i=()=>(e=e*16807%2147483647)/2147483647,s=vm[t[1]].length,r=()=>{let c=s+(i()*3|0);return Array.from({length:16},(h,f)=>(c+=[-2,-1,-1,0,1,1,2,3][i()*8|0],c=Math.max(s-2,Math.min(s*2+3,c)),f%4===0||i()<.46?c:null))},o=r(),a=r(),l=o.slice(0,10).concat(r().slice(0,6));l[15]=null,ei={loc:n,q:t,s:vm[t[1]],bars:[o,l,a,l],ch:[[0,0,3,4],[0,4,3,0],[0,2,3,4]][i()*3|0],step:0,t:0,rest:0},Mn&&(Mn.gain.cancelScheduledValues(Lt.currentTime),Mn.gain.setTargetAtTime(0,Lt.currentTime,.25),ei.t=Lt.currentTime+1.4,Mn.gain.setTargetAtTime(Lh?.5:0,Lt.currentTime+1.3,.6))}function qf(n){Lh=n,Mn&&Mn.gain.setTargetAtTime(n?.5:0,Lt.currentTime,.2)}var Vf=n=>{let t=ei.s,e=t.length;return ei.q[0]+12*Math.floor(n/e)+t[(n%e+e)%e]};function Js(n,t,e,i,s,r,o=0,a=.006){let l=Lt.createOscillator(),c=Lt.createGain();l.type=s,l.frequency.value=n,l.detune.value=o,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(i,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(r),l.start(t),l.stop(t+e+.02)}function AM(){if(Mn)return;Mn=Lt.createGain(),Mn.gain.value=0,Mn.connect(es),Tr=Lt.createDelay(1),Tr.delayTime.value=.36;let n=Lt.createGain(),t=Lt.createBiquadFilter(),e=Lt.createGain();n.gain.value=.34,e.gain.value=.42,t.type="lowpass",t.frequency.value=2200,Tr.connect(t),t.connect(n),n.connect(Tr),t.connect(e),e.connect(Mn),Co=Lt.createBiquadFilter(),Co.type="lowpass",Co.frequency.value=620,Co.connect(Mn),Co.connect(Tr),Mn.gain.setTargetAtTime(Lh?.5:0,Lt.currentTime+.3,1.2),ei&&(ei.t=Lt.currentTime+.4),setInterval(EM,220)}function EM(){if(!ei||!Lh||!Ar||Lt.state!=="running"){ei&&Lt&&(ei.t=Math.max(ei.t,Lt.currentTime+.1));return}let n=ei,[,,t,e,i]=n.q,s=30/t;for(n.t<Lt.currentTime-.3&&(n.t=Lt.currentTime+.05);n.t<Lt.currentTime+.7;){let r=n.step%16,o=(n.step>>4)%4,a=(n.step>>6)%4,l=n.t,c=n.ch[o]??0;if(r%8===0){let f=r?c+2:c;Js(zf(Vf(c)-12),l,s*7,.16,"sine",Mn,0,.02);for(let[u,d]of[[0,-5],[2,5],[4,0]])Js(zf(Vf(f+u)),l,s*10,.035,"sawtooth",Co,d,s*2.2)}let h=a===3&&o<2?null:n.bars[o][r];if(h!=null){let f=zf(Vf(h)),u=r%4?.085:.12;for(let d of[Mn,Tr]){let g=d===Tr?.5:1;e===0?(Js(f,l,1.1,u*g,"triangle",d),Js(f*2,l,.35,u*.35*g,"sine",d)):e===1?Js(f/2,l,1.5,u*1.1*g,"triangle",d,0,.05):(Js(f,l,1.9,u*.8*g,"sine",d),Js(f*3,l,.5,u*.16*g,"sine",d))}}i&&r%4===2&&Mm(l,.05,.035),i&&r%16===10&&Mm(l,.09,.05),i&&r%8===0&&Js(70,l,.2,.2,"sine",Mn),n.step++,n.t+=s*(r%2?.97:1.03)}}function Mm(n,t,e){let i=Lt.createBufferSource(),s=Lt.createBiquadFilter(),r=Lt.createGain();i.buffer=js.noise,s.type="highpass",s.frequency.value=5200,r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+t),i.connect(s),s.connect(r),r.connect(Mn),i.start(n,Math.random()),i.stop(n+t)}var ed={};xl(ed,{ARMS:()=>Qf,CELLS:()=>Ya,COLORS:()=>Dh,KINDS:()=>jf,MAXP:()=>$a,SAMPLE:()=>td,TOPS:()=>Kf,decode:()=>Cr,encode:()=>Za,make:()=>ys,parts:()=>Po,random:()=>Rr});var Zw=Math.PI*2,Er=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,$f=(n,t=1)=>{let[e,i,s]=n.split("-").map(Number);return Er(new Date(e,i-1,s-t,12))};var qa=[[[9274998,10853514],[13221284,14537402],[10119746,12158290],[6964782,8148022],[11027759,12606014],[15775824,16174192]],[[11888191,13598802],[14328436,15251852],[9068351,10712398],[6176816,7360572],[4161414,5544608],[15782032,16179372]],[[7303312,9145515],[11119812,12895962],[8018512,9596512],[5193026,6310222],[4868728,6053006],[14856266,15911016]],[[14264416,15385221],[15784624,16312520],[9659967,11304016],[6965294,8149050],[3115666,4629674],[14260788,15775824]],[[8358528,10134425],[11845296,13423814],[9071180,10846816],[6179128,7494213],[5930826,7510622],[14725232,15778954]],[[11843282,13159138],[15131374,16315642],[9202310,10780828],[6047332,7231094],[6970544,8417992],[8315629,11597048]]];function Yf(n,[t,e,i,s,r,o],a,l){let c=(...m)=>n.keg(...m),h=(m,_,M,y,A=a(0,4))=>{if(!(A<0))if(n.block(e,m,M+.07,_,y*1.14,.14,y*1.14,0,3),M+=.14,A===0)n.add("cone","clay",r,3,m,M+.42,_,y*1.35,.84,y*1.35),n.post(s,m,M+.8,_,.5,.06,0),n.flag(o[0],m+.03,M+1.16,_,.4,.24);else if(A===1)n.add("dome","metal",o,3,m,M+.26,_,y*1.05,.52,y*1.05),n.add("cone","metal",o,0,m,M+.62,_,.13,.34,.13);else if(A===2){for(let b of[-1,1])for(let v of[-1,1])n.post(s,m+b*y*.38,M,_+v*y*.38,.52,.11,1);for(let b of[-1,1])n.logX(s,m,M+.58,_+b*y*.38,y*1.1,.12);n.gable("wood",r,3,m,M+.62,_,y*1.15,y*.8,.42,3,.16),c(m,M,_,.14,.36)}else if(A===3){for(let b of[-1,1])for(let v of[-1,1])n.block(t,m+b*y*.36,M+.13,_+v*y*.36,y*.34,.26,y*.34);n.add("crystal","crystal",o,2,m,M+.5,_,y*.5,1,y*.5)}else n.add("hex","stone",e,3,m,M+.13,_,y*.8,.26,y*.8),n.add("lamp","lamp",16761962,0,m,M+.44,_,.3,.38,.3)};return{keg:c,cap:h,square:(m,_,M,y=.94,A)=>{n.sec(1);for(let b=0;b<M;b++)for(let v of[-1,1])for(let w of[-1,1])n.block(b%3?t:e,m+v*y/4,.15+b*.295,_+w*y/4,y/2-.01,.29,y/2-.01);return h(m,_,.005+M*.295,y,A),M*.295},round:(m,_,M,y=.5,A)=>{n.sec(1);for(let b=0;b<M;b++)n.ring("block","stone",b%4===0?e:t,4,m,b*.31,_,7,y,.305,.3,b%2*.5);return h(m,_,M*.31,y*1.9,A),M*.31},logs:(m,_,M,y=1.24,A)=>{n.sec(1);for(let b=0;b<M;b++){let v=.11+b*.22;for(let w of[-1,1])n.logX(i,m,v,_+w*.42,y,.22),n.logZ(i,m+w*.44,v+.11,_,1.1,.22)}for(let b of[-1,1])n.logX(i,m,.11+M*.22,_+b*.42,y,.22);return h(m,_,.215+M*.22,.95*y/1.24,A),M*.22+.22},column:(m,_,M,y)=>{n.sec(1);for(let A=0;A<M;A++)n.add("hex","stone",A%2?e:t,4,m,.16+A*.32,_,.8-A*.03,.32,.8-A*.03);return h(m,_,M*.32,.66,y),M*.32},frame:(m,_,M,y)=>{n.sec(1);for(let A=0;A<M;A++){let b=A*.78;for(let v of[-1,1])for(let w of[-1,1])n.post(s,m+v*.42,b,_+w*.36,.6,.13);for(let v of[-1,1])n.logX(s,m,b+.66,_+v*.36,1.1,.12);for(let v=0;v<3;v++)n.box("wood",i,1,m+(v-1)*.36,b+.75,_,.34,.06,1);A<M-1&&l(.6)&&n.jar(o,m+.18,b+.78,_,.13)}return h(m,_,M*.78,.82,y),M*.78},crane:(m,_,M,y,A,b)=>{let v=m+y*b,w=_+A*b,I=Math.max(0,...n.list.map(vr).filter(V=>V.min[0]<v+.3&&V.max[0]>v-.3&&V.min[2]<w+.3&&V.max[2]>w-.3).map(V=>V.max[1])),R=Math.min(5.3,Math.max(M,I+.72)),D=Math.round(R/.85),O=R/D;n.sec(1);for(let V=0;V<D;V++){for(let Z of[-1,1])for(let q of[-1,1])n.post(s,m+Z*.17,V*O,_+q*.17,O-.07,.1,2,"metal");n.box("metal",o,3,m,(V+1)*O-.035,_,.5,.07,.5)}n.sec(0);let N=b+.6,B=b/2-.18;return n.box("metal",o,3,m+y*B,R+.07,_+A*B,y?N:.2,.14,A?N:.2),n.block(t,m-y*.32,R+.27,_-A*.32,.3,.26,.3),n.weight(v,R,w,1,.5),R}}}function Nm(n){let t=2166136261;for(let at of n+"\u043E\u0431\u0432\u0430\u043B")t=Math.imul(t^at.charCodeAt(0),16777619)>>>0;let e=Ga(t),i=e.R,s=at=>at[i()*at.length|0],r=at=>i()<at,o=(at,X)=>at+(i()*(X-at+1)|0);for(let at=0;at<5;at++)i();let a=i()*(n<"2027-01-02"?10:n<"2027-01-03"?15:20)|0,l=i()*30|0,[c,h,f,u,d,g]=s(qa),{keg:x,square:p,round:m,logs:_,column:M,frame:y,crane:A}=Yf(e,[c,h,f,u,d,g],o,r),b=[p,m,_,M,y],v={0:[5,7],1:[4,7],2:[5,8],3:[5,7],4:[2,3]},w=(at,X,lt)=>{let St=o(0,4),[Ft,_t]=v[St];return b[St](at,X,Math.max(2,lt?_t:o(Ft,_t-1)))},I=o(0,3),R=r(.6)?o(0,4):-1,D=[],O=(at,X)=>{let lt=R<0?o(0,4):R;return(O.h===void 0||R<0)&&(O.h=o(...v[lt])),b[lt](at,X,O.h)};if(I===0)O(-2.05,-1.5),O(2.05,-1.5),w(0,-2,!0);else if(I===1){O(-1.3,-1.9),O(1.3,-1.9),e.sec(0),D=[-2.6,2.6];for(let at of D)M(at,-1.1,o(2,4))}else if(I===2)for(let at of[-2.25,-.75,.75,2.25])w(at,-1.6-(Math.abs(at)<1?.5:0));else{e.sec(1);for(let X of[-1,1]){e.sec(1);for(let lt=0;lt<4;lt++)for(let St of[0,1])e.block(lt%2?c:h,X*1.06,.165+lt*.33,-1.85+St*.46,.62,.325,.45)}e.sec(0);let at=e.arch();e.archX("stone",c,4,0,1.3,-1.62,.92,9,.3,.86,at);for(let X=0;X<5;X++)e.block(h,(X-2)*.6,2.44,-1.62,.59,.24,.9);for(let X=0;X<5;X+=2)e.block(c,(X-2)*.6,2.69,-1.62,.4,.26,.4);x(.6,2.56,-1.62),x(.58,0,-1.6,.15),O(-2.35,-1.5),O(2.35,-1.5)}if(n>="2027-01-03"&&I<2&&r(.75)){let at=r(.5)?1:-1;I?A(0,-1.9,2.4,at,0,1.3):A(at*1.03,-1.75,2.4,-at,0,1.03)}e.sec(0);let N=o(0,2),B=-.35;if(N===0)for(let at=0;at<8;at++){let X=.7+at%3*.08;at===3||at===4||e.add("stake","wood",f,2,(at-3.5)*.3,X/2,B,.28,X,.28)}else if(N===1)for(let at=0;at<7;at++)e.block(at%2?h:c,(at-3)*.6,.16,B,.56,.32,.36),at%2&&e.jar(g,(at-3)*.6,.32,B,.14);else for(let at of[-1,1]){for(let X=0;X<3;X++)e.logX(f,at*1.3,.1+(X>1?.18:0),B-.11+X%2*.22+(X>1?.11:0),.9,.2);e.box("wood",u,0,at*.45,.18,B,.36,.36,.36,.3),e.post(u,at*2.3,0,B,.8,.1,1),e.add("lamp","lamp",16761962,0,at*2.3,.97,B,.24,.32,.24)}let V=e.list.map(vr),Z=at=>V.some(X=>X.min[1]<.45&&at[0]+.17>X.min[0]&&at[0]-.17<X.max[0]&&at[1]+.17>X.min[2]&&at[1]-.17<X.max[2]);for(let at=0,X=0;at<3&&X<60;X++){let lt=[-2.7+i()*5.4,-1.2+i()*.55];Z(lt)||(x(lt[0],0,lt[1]),V.push({min:[lt[0]-.3,0,lt[1]-.3],max:[lt[0]+.3,1,lt[1]+.3]}),at++)}let q=e.list;for(;;){let at=new Set(_s(So(q),q.map(()=>!0)));if(!at.size)break;q=q.filter((X,lt)=>!at.has(lt))}let et=fn(l),Y=[3,3,3],nt=Gn(et,3),xt={key:n,parts:q,look:a,item:l,ranks:Y,scale:nt/8,shots:99},wt;for(;(wt=Io(xt,.95))>12;)xt.scale*=.85;return xt.shots=Math.max(6,wt+3),xt}function Io(n,t,e){let i=Oa(n.parts,0,n.scale),s=fn(n.item),r=Gn(s,n.ranks[0]),o=n.parts.length;for(;i.left>o*(1-t)&&i.shots<40;){let a=-1,l=0;for(let c=0;c<o;c++)if(i.hp[c]>0&&(!e||n.parts[c].boom||n.parts[c].p[1]<.7&&(c+i.shots)%3===0||(c+i.shots)%17===0)){let h=(Ys(i,c).length+1)/Math.ceil(i.hp[c]/r);h>a&&(a=h,l=c)}wo(i,l,n.parts[l].p,s,n.ranks)}return i.shots}var Zf=[.5,.75,.95],Jf=n=>Zf.filter(t=>n>=t-1e-6).length;var jf=["\u041F\u043E\u0440\u043E\u0436\u043D\u044C\u043E","\u0412\u0435\u0436\u0430","\u0411\u0430\u0448\u0442\u0430","\u0417\u0440\u0443\u0431","\u0421\u0442\u043E\u0432\u043F","\u0420\u0438\u0448\u0442\u0443\u043D\u043E\u043A","\u0410\u0440\u043A\u0430","\u041C\u0443\u0440","\u0411\u0430\u0440\u0438\u043B\u0430","\u041A\u0440\u0430\u043D"],Qf=["\u0423\u0433\u043B\u0438\u0431","\u041B\u0456\u0432\u043E\u0440\u0443\u0447","\u041F\u0440\u0430\u0432\u043E\u0440\u0443\u0447"],Kf=["\u0411\u0435\u0437 \u0432\u0435\u0440\u0445\u0443","\u0428\u043F\u0438\u043B\u044C","\u041A\u0443\u043F\u043E\u043B","\u0410\u043B\u044C\u0442\u0430\u043D\u043A\u0430","\u041A\u0440\u0438\u0441\u0442\u0430\u043B","\u041B\u0456\u0445\u0442\u0430\u0440"],Dh=["\u0417\u0430\u0441\u0442\u0430\u0432\u0430","\u0413\u043B\u0438\u043D\u0430","\u0421\u043B\u0430\u043D\u0435\u0446\u044C","\u041F\u0456\u0441\u043E\u043A","\u041B\u0456\u0441","\u041F\u0435\u0440\u043B\u0438"],$a=330,Ya=Array.from({length:10},(n,t)=>[(t%5-2)*1.2,t<5?-2.3:-.95]),Um={1:[3,4,6,8],2:[3,4,6,8],3:[3,5,7,9],4:[3,4,6,8],5:[1,2,3,4]},Za=n=>"1"+n.look.toString(36)+n.pal+n.item.toString(36)+n.cells.map(([t,e,i])=>(t===9?216+e+i%3*4:t+e*9+i*36).toString(36).padStart(2,"0")).join("");function Cr(n){if(typeof n!="string"||!/^1[0-9a-z]{23}$/.test(n))return null;let t=(i,s)=>parseInt(n.slice(i,s),36),e={look:t(1,2),pal:t(2,3),item:t(3,4),cells:[]};if(e.look>=Ze.length||e.pal>=qa.length||e.item>29)return null;for(let i=0;i<10;i++){let s=t(4+i*2,6+i*2);if(s>227)return null;e.cells.push(s>215?[9,(s-216)%4,s-216>>2]:[s%9,Math.floor(s/9)%4,Math.floor(s/36)])}return e}function Po(n){let t=Ga(4021+n.pal*97),e=t.R,i=(h,f)=>h+(e()*(f-h+1)|0),s=qa[n.pal],[r,o,,,,a]=s,l=Yf(t,s,i,()=>!1);n.cells.map((h,f)=>[...h,f]).sort((h,f)=>(h[0]===9)-(f[0]===9)).forEach(([h,f,u,d])=>{if(!h)return;let[g,x]=Ya[d],p=t.list.length,m=Um[h]&&Um[h][f];if(u--,h===1)l.square(g,x,m,.84,u);else if(h===2)l.round(g,x,m,.4,u);else if(h===3)l.logs(g,x,m,1.1,u);else if(h===4)l.column(g,x,m,u);else if(h===5)l.frame(g,x,m,u);else if(h===6){t.sec(1);for(let y of[-1,1])for(let A=0;A<=f+1;A++)t.block(A%2?r:o,g+y*.45,.15+A*.3,x,.27,.295,.6);let _=.3*(f+2);t.sec(0);let M=t.arch();t.archX("stone",r,4,g,_+.04,x,.43,7,.2,.58,M),t.block(o,g,_+.66,x,1.14,.16,.66),t.sec(0),l.cap(g,x,_+.74,.7,u)}else if(h===7){t.sec(0);for(let _=0;_<=f;_++)for(let M of _%2?[-1,0,1]:[-1,1])t.block(_%2?r:o,g+(_%2?M*.385:M*.29),.15+_*.3,x,_%2?.38:.575,.295,.4);if(u>=0)for(let _ of[-1,1])t.block(a,g+_*.36,.15+(f+1)*.3-.03,x,.3,.24,.4,0,3)}else if(h===8){t.sec(0);for(let _=0;_<=f;_++)l.keg(g+(_%2?.26:-.26),0,x+(_>1?.26:-.26),.17)}else if(h===9){let _=d%5,M=u<0?0:u===0?_?-1:1:_<4?1:-1;M?l.crane(g,x,2+f*.5,M,0,1.2):l.crane(g,x,2+f*.5,0,d<5?1:-1,1.35)}t.sec(0);for(let _=p;_<t.list.length;_++)t.list[_].cell=d});let c=t.list;for(;c.length;){let h=new Set(_s(So(c),c.map(()=>!0)));if(!h.size)break;c=c.filter((f,u)=>!h.has(u))}return c}function ys(n,t=!0){let e=fn(n.item),i={custom:!0,key:"",code:Za(n),cfg:n,parts:Po(n),look:n.look,item:n.item,ranks:[3,3,3],scale:Gn(e,3)/8,shots:99};if(t&&i.parts.length){let s;for(let r=0;r<4&&(s=Io(i,.95,!0))>13;r++)i.scale=Math.max(.25,i.scale*Math.max(.5,11/s));i.shots=Math.max(5,Math.min(20,s+3))}return i}function Rr(n=Math.random,t=60,e=$a){let i=r=>n()*r|0,s;do{if(s={look:i(Ze.length),pal:i(qa.length),item:i(30),cells:Array.from({length:10},(r,o)=>n()<(o<5?.85:.5)?[o<5?1+i(6):[7,8,7,4,5,6][i(6)],o<5?1+i(3):i(2),i(6)]:[0,0,0])},n()<.6)for(let r=0;r<2;r++)s.cells[4-r]=s.cells[r].slice(),s.cells[9-r]=s.cells[5+r].slice();if(n()<.45){let r=i(5);s.cells[r][0]&&(s.cells[5+r]=[9,i(3),0])}}while(Po(s).length>e||Po(s).length<t);return s}var td={look:0,pal:0,item:5,cells:[[2,2,1],[7,2,1],[1,3,3],[7,2,1],[2,2,1],[8,0,0],[0,0,0],[6,0,5],[0,0,0],[8,0,0]]};var RM=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Fm=9,nd=.1,Nh=[3,6,10];function Om(n,t){let e=RM(n*7919+t*104729),i=Math.min(150,55+t*9),s=ys(Rr(e,i,i+70),!1);s.custom=!1,s.code="",s.scale*=1+Math.min(.6,(t-1)*.05);let r=Io(s,.88,!0);return r>12&&(s.scale*=Math.max(.5,9/r),r=Io(s,.88,!0)),s.give=Math.max(3,Math.round(Math.min(14,r)*Math.max(.72,1.45-t*.045))+(t<3?1:0)),s}var Wn=[["\u041F\u0435\u0440\u0448\u0438\u0439 \u043E\u0431\u0432\u0430\u043B","\u0421\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u043F\u0435\u0440\u0448\u0443 \u0441\u043F\u043E\u0440\u0443\u0434\u0443","won",1,40],["\u041C\u0430\u043D\u0434\u0440\u0456\u0432\u043D\u0438\u043A","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C 5 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",5,100],["\u0417\u043D\u0430\u0432\u0435\u0446\u044C \u043E\u043F\u043E\u0440","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C 10 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",10,200],["\u041C\u0430\u0439\u0441\u0442\u0435\u0440 \u043E\u0431\u0432\u0430\u043B\u0443","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C 15 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",15,500],["\u0417\u043E\u0440\u044F\u043D\u0438\u0439","\u0417\u0431\u0435\u0440\u0456\u0442\u044C 15 \u0437\u0456\u0440\u043E\u043A","stars",15,150],["\u0421\u0443\u0437\u0456\u0440\u2019\u044F","\u0417\u0431\u0435\u0440\u0456\u0442\u044C 45 \u0437\u0456\u0440\u043E\u043A","stars",45,800],["\u0421\u0442\u0430\u0440\u0430\u043D\u043D\u0438\u0439","\u0412\u0438\u043A\u043E\u043D\u0430\u0439\u0442\u0435 15 \u0437\u0430\u0432\u0434\u0430\u043D\u044C","goals",15,250],["\u0411\u0435\u0437\u0434\u043E\u0433\u0430\u043D\u043D\u0438\u0439","\u0412\u0438\u043A\u043E\u043D\u0430\u0439\u0442\u0435 45 \u0437\u0430\u0432\u0434\u0430\u043D\u044C","goals",45,1e3],["\u041F\u0456\u0440\u043E\u0442\u0435\u0445\u043D\u0456\u043A","\u041F\u0456\u0434\u0456\u0440\u0432\u0456\u0442\u044C 25 \u0431\u0430\u0440\u0438\u043B","booms",25,120],["\u0413\u0440\u043E\u043C\u043E\u0432\u0435\u0440\u0436\u0435\u0446\u044C","\u041F\u0456\u0434\u0456\u0440\u0432\u0456\u0442\u044C 150 \u0431\u0430\u0440\u0438\u043B","booms",150,400],["\u041B\u0430\u043D\u0446\u044E\u0433\u043E\u0432\u0430 \u0441\u043F\u0440\u0430\u0432\u0430","4 \u0431\u0430\u0440\u0438\u043B\u0430 \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C","bigBoom",4,250],["\u041B\u0430\u0432\u0438\u043D\u043E\u0432\u0438\u0439","100 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043E\u0434\u043D\u0438\u043C \u043E\u0431\u0432\u0430\u043B\u043E\u043C","chain",100,300],["\u0422\u0438\u0441\u044F\u0447\u0430","\u0417\u0432\u0430\u043B\u0456\u0442\u044C 1000 \u0434\u0435\u0442\u0430\u043B\u0435\u0439","fell",1e3,150],["\u0413\u043E\u0440\u0430 \u0443\u043B\u0430\u043C\u043A\u0456\u0432","\u0417\u0432\u0430\u043B\u0456\u0442\u044C 10000 \u0434\u0435\u0442\u0430\u043B\u0435\u0439","fell",1e4,900],["\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439","20 \u043C\u043E\u0433\u0443\u0442\u043D\u0456\u0445 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432","mega",20,200],["\u0421\u0456\u043C \u0434\u043D\u0456\u0432","\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F 7 \u0434\u043D\u0456\u0432 \u043F\u043E\u0441\u043F\u0456\u043B\u044C","streak",7,500],["\u0412\u0438\u0442\u0440\u0438\u0432\u0430\u043B\u0438\u0439","6 \u0441\u043F\u043E\u0440\u0443\u0434 \u0443 \xAB\u041B\u0430\u0432\u0438\u043D\u0456\xBB","run",6,300],["\u041D\u0435\u0432\u043F\u0438\u043D\u043D\u0438\u0439","12 \u0441\u043F\u043E\u0440\u0443\u0434 \u0443 \xAB\u041B\u0430\u0432\u0438\u043D\u0456\xBB","run",12,900],["\u0417\u043E\u0434\u0447\u0438\u0439","\u0417\u0456\u0433\u0440\u0430\u0439\u0442\u0435 \u0443 \u0441\u0432\u043E\u044E \u0441\u043F\u043E\u0440\u0443\u0434\u0443","built",1,80],["\u0427\u0435\u043F\u0443\u0440\u0443\u043D","\u041A\u0443\u043F\u0456\u0442\u044C 5 \u0441\u043B\u0456\u0434\u0456\u0432 \u0430\u0431\u043E \u0444\u0430\u0440\u0431","wear",5,250],["\u0417\u0430 \u043E\u0431\u0440\u0456\u0439","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u0443\u0441\u0456 20 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",20,800],["\u0427\u0430\u043A\u043B\u0443\u043D","\u0417\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C 20 \u043E\u0441\u043E\u0431\u043B\u0438\u0432\u0438\u0445 \u0441\u043D\u0430\u0440\u044F\u0434\u0456\u0432","spec",20,300],["\u0412\u0430\u0436\u043A\u043E\u0432\u0430\u0433\u043E\u0432\u0438\u043A","\u0421\u043A\u0438\u043D\u044C\u0442\u0435 15 \u0432\u0430\u0436\u043A\u0456\u0432 \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0438","smash",15,300],["\u041A\u043C\u0456\u0442\u043B\u0438\u0432\u0438\u0439","\u0420\u043E\u0437\u0432\u2019\u044F\u0436\u0456\u0442\u044C 10 \u0433\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043E\u043A","puz",10,300],["\u0406\u043D\u0436\u0435\u043D\u0435\u0440","\u0420\u043E\u0437\u0432\u2019\u044F\u0436\u0456\u0442\u044C \u0443\u0441\u0456 35 \u0433\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043E\u043A","puz",35,1500],["\u041F\u0440\u043E\u0442\u0438 \u043C\u0443\u043B\u044F\u0440\u0456\u0432","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0456\u0442\u044C \u043C\u0443\u043B\u044F\u0440\u0456\u0432 \u043D\u0430 5 \u043B\u043E\u043A\u0430\u0446\u0456\u044F\u0445","sg",5,400],["\u0412\u043E\u043B\u043E\u0434\u0430\u0440 \u043E\u0431\u0432\u0430\u043B\u0443","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0456\u0442\u044C \u043C\u0443\u043B\u044F\u0440\u0456\u0432 \u043D\u0430 \u0432\u0441\u0456\u0445 20 \u043B\u043E\u043A\u0430\u0446\u0456\u044F\u0445","sg",20,2e3],["\u0414\u0443\u0435\u043B\u044F\u043D\u0442","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0456\u0442\u044C \u043C\u0430\u0439\u0441\u0442\u0440\u0430 \u0432 5 \u0434\u0443\u0435\u043B\u044F\u0445","duel",5,500]];var Fn=[["1d3n00002n00002h2e342e2h",1,71,[53]],["1325001n3e1n000000000000",1,66,[49]],["134e005v3c5v000000340000",1,77,[58]],["10543x3v00000061002f0000",1,62,[75]],["1h00001n3j1n000000000000",1,61,[55]],["1j55001b1x1b00003h643h00",1,95,[88]],["111k00004w00003700000037",2,74,[0,5]],["1f4i003d3m3d000061006a00",1,57,[60]],["122l00001u00001g0000001g",2,69,[1,2]],["1j5c00002u00000g2700270g",2,64,[1,2]],["181h5d5b0d5b5d00281h286a",1,54,[88]],["110j1e0w0000000007000000",2,51,[24,27]],["1b2g0u001d000u000h4h0h65",1,93,[84]],["191600004w00002700680027",2,52,[6,8]],["1j36000v2w0v000000000000",3,76,[9,12,0]],["1g0c00003j00004h2860284h",2,87,[24,41]],["110e0f005o000f163h693h62",1,90,[63]],["1c2n000d5t0d000000000000",3,80,[5,10,7]],["132c2d5d3k5d2d005h075h00",2,90,[84,88]],["1h1k001d5w1d000000070000",3,73,[9,12,0]],["161b1m3d4b3d1m00651h0000",1,90,[90]],["1g194d4v3b4v4d000h000h00",2,92,[90,92]],["1b0r00002t00005h0805085h",3,84,[71,2,3]],["13530d002w000d6a00000000",3,75,[7,8,51]],["180c002v00003u0000580061",2,75,[28,68]],["164j00002t0000153h663h15",1,89,[74]],["194400005u00000004620400",3,83,[3,2,51]],["1d1b001e3b1e00483h4g3h48",2,85,[96,87]],["111200005u0000004g664g00",3,81,[1,2,59]],["160r005m5u5m000000006200",3,79,[10,11,63]],["1j1o3v5d005d3v6266000000",2,60,[91,62]],["1e5r4k0v000000360h3h0007",3,90,[82,2,3]],["1b0d5w003x000014252h0000",3,80,[90,6,8]],["122k000d4l0d000g6165000g",3,74,[77,5,6]],["1h0s005e000s4o0060000048",3,83,[80,75,21]]],Bm=.01,id=n=>Fn.filter(([,,t],e)=>(n[e]||0)>=t).length+2,km=n=>40+8*n;var cd={};xl(cd,{EVERY:()=>Ja,GOAL:()=>zm,RANKS:()=>sd,TUNED:()=>Gm,crew:()=>rd,itemOf:()=>Vm,mend:()=>ld,pay:()=>ad,stage:()=>od});var zm=85,sd=[4,4,4],Vm=n=>Math.min(29,2+Math.round(n*1.42)),rd=n=>n<4?2:n<11?3:4,Ja=3,Gm=[[.14,13],[.6,12],[.19,15],[.1,15],[.14,14],[.33,14],[.1,23],[.19,15],[.25,18],[.25,17],[.6,10],[.25,17],[.25,12],[.1,18],[.19,17],[.33,15],[.5,12],[.36,15],[.3,15],[.25,16]],od=n=>{let t=Vm(n),e=Gn(fn(t),sd[0]),[i,s]=Gm[n];return{parts:wh(n),look:n,item:t,ranks:sd,scale:e*i,shots:s,goal:zm,siege:n}},ad=n=>80+20*n;function ld(n,t){let e=n.parts,i=[],s=n.sup.box,r=e.map((o,a)=>a).filter(o=>n.hp[o]<=0&&!e[o].boom&&!e[o].heavy&&!e[o].arch).sort((o,a)=>s[o].min[1]-s[a].min[1]);for(let o of r){if(i.length>=t)break;if(!n.sup.ground[o]&&!n.sup.below[o].some(([c])=>n.hp[c]>0))continue;let a=n.hp.map(c=>c>0),l=_s(n.sup,a).length;a[o]=!0,!(_s(n.sup,a).length>l)&&(n.hp[o]=Math.max(1,Math.ceil(n.max[o]*.5)),n.left++,i.push(o))}return i}var pd={};xl(pd,{EACH:()=>ja,KINDS:()=>hd,names:()=>Ir,pick:()=>dd,shotsLeft:()=>fd,stage:()=>ud});var ja=5,hd=[["\u0423\u0434\u0432\u043E\u0445","\u041D\u0430 \u043E\u0434\u043D\u043E\u043C\u0443 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456, \u043F\u043E \u0447\u0435\u0440\u0437\u0456"],["\u041F\u0440\u043E\u0442\u0438 \u043A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440\u0430","\u0421\u0443\u043F\u0435\u0440\u043D\u0438\u043A \u0447\u0430\u0441\u0442\u043E \u043F\u043E\u043C\u0438\u043B\u044F\u0454\u0442\u044C\u0441\u044F"],["\u041F\u0440\u043E\u0442\u0438 \u043C\u0430\u0439\u0441\u0442\u0440\u0430","\u0411\u0430\u0447\u0438\u0442\u044C \u043B\u0456\u043D\u0456\u0457 \u043E\u0431\u0432\u0430\u043B\u0443, \u043D\u0430\u0433\u043E\u0440\u043E\u0434\u0430 \u0431\u0456\u043B\u044C\u0448\u0430"]],Ir=n=>n?["\u0412\u0438",n===2?"\u041C\u0430\u0439\u0441\u0442\u0435\u0440":"\u041A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440"]:["\u0413\u0440\u0430\u0432\u0435\u0446\u044C 1","\u0413\u0440\u0430\u0432\u0435\u0446\u044C 2"];function ud(n,t,e=Math.random){let i=ys(Rr(e,90,170));return i.custom=!1,i.code="",i.shots=ja*2,i.scale*=.8,i.duel={kind:n,first:t,turn:t,pts:[0,0]},i}var fd=(n,t)=>ja-(n.turn===n.first?Math.ceil(t/2):Math.floor(t/2));function dd(n,t,e=Math.random){let i=n.parts.map((c,h)=>h).filter(c=>n.hp[c]>0),s=Gn(fn(t.item),t.ranks[0]),r=t.duel.kind===2,o=r?i:i.filter(()=>e()<.22),a=i[e()*i.length|0],l=-1;if(e()<(r?.93:.7))for(let c of o){let h=n.hp[c]<=s?Ys(n,c).length+1:.1/n.hp[c];h>l&&(l=h,a=c)}return a}var he=(n,t)=>n+Math.random()*(t-n),Ni=new P,Qa=new Rt,Uh=n=>n[Math.random()*n.length|0],Fh=(n,t=.6)=>Qa.setHSL((n%1+1)%1,.95,t).getHex(),PM=n=>Fh(n*.8),Qs=[{n:"\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0438\u0439",p:0,f:(n,t,e,i)=>{i>1&&n.add(t,Ni.set(0,.1,0),.06,.14,.5,i===5?11071220:15262424,.28)}},{n:"\u0406\u0441\u043A\u0440\u0438",p:150,f:(n,t)=>{for(let e=0;e<2;e++)n.add(t,Ni.set(he(-.5,.5),he(-.3,.6),he(-.3,.5)),he(.018,.036),0,he(.3,.6),Uh([16765024,16752688,16773296]),1,1,2.5)}},{n:"\u041B\u0438\u0441\u0442\u044F",p:300,f:(n,t)=>n.add(t,Ni.set(he(-.5,.5),he(-.1,.5),he(-.3,.4)),he(.035,.06),0,he(.7,1.1),Uh([9420874,14716976,14178348,15777856]),.7,1,1.4)},{n:"\u0411\u0443\u043B\u044C\u043A\u0438",p:450,f:(n,t)=>{Math.random()<.7&&n.add(t,Ni.set(he(-.3,.3),he(.1,.6),he(-.2,.3)),he(.03,.09),.03,he(.6,1.1),Uh([11071743,14207231,13172712]),.35,1,-.5)}},{n:"\u0425\u0443\u0440\u0442\u043E\u0432\u0438\u043D\u0430",p:600,f:(n,t)=>{n.add(t,Ni.set(he(-.2,.2),.05,he(-.1,.2)),.08,.2,.6,14677247,.4);for(let e=0;e<2;e++)n.add(t,Ni.set(he(-.7,.7),he(-.5,.5),he(-.5,.5)),he(.014,.03),0,he(.5,.9),16777215,.9,1,.7)}},{n:"\u041F\u043E\u043B\u0443\u043C\u2019\u044F",p:900,f:(n,t)=>{n.add(t,Ni.set(he(-.2,.2),he(.1,.5),he(-.1,.2)),.13,-.1,.34,Uh([16747040,16756784,16734744]),.8,1),n.add(t,Ni.set(0,.3,0),.08,.22,.7,5915712,.3)}},{n:"\u0412\u0435\u0441\u0435\u043B\u043A\u0430",p:1300,burst:16,f:(n,t,e)=>{for(let i=0;i<2;i++)n.add(t,Ni.set(0,.02,0),.085,-.05,.75,PM(e+i*.03),.65,1)}},{n:"\u0424\u0435\u0454\u0440\u0432\u0435\u0440\u043A",p:2e3,burst:42,f:(n,t,e)=>{for(let i=0;i<2;i++)n.add(t,Ni.set(he(-.9,.9),he(-.6,.9),he(-.6,.6)),he(.018,.034),0,he(.35,.7),Fh(Math.random()),1,1,1.6)}}];function Hm(n,t,e){let i=Qs[e].burst||0,s=Math.random();for(let r=0;r<i;r++){let o=Math.random()*6.283,a=he(-1,1),l=Math.sqrt(1-a*a),c=e===7?3.6:2.4;n.add(t,Ni.set(Math.cos(o)*l*c,a*c+1,Math.sin(o)*l*c),he(.022,.036),0,he(.5,.95),e===7?Fh(s+r%3*.12,.62):Fh(r/i),1,1,3)}}var Ka=[{n:"\u0420\u0456\u0434\u043D\u0430",p:0},{n:"\u0412\u0438\u0448\u043D\u044F",p:200,c:10231864},{n:"\u0421\u043C\u0430\u0440\u0430\u0433\u0434",p:300,c:1212506},{n:"\u041D\u0456\u0447",p:400,c:2371694},{n:"\u041F\u0435\u0440\u043B\u0438\u043D\u0430",p:700,c:15261936,g:.35},{n:"\u0420\u043E\u0436\u0435\u0432\u0430",p:900,c:15231644},{n:"\u0417\u043E\u043B\u043E\u0442\u043E",p:1800,c:15771680,g:1},{n:"\u041C\u0456\u043D\u043B\u0438\u0432\u0430",p:3e3,c:16777215,g:2}];function tl(n,t){let e=Ka[n];Qa.set(e.c||0),de.uPaint.value.set(Qa.r,Qa.g,Qa.b,e.c===void 0||t?0:.86),de.uGilt.value=t?0:e.g||0}var z=n=>document.getElementById(n),Km="obval.save.v1",ke=(n,t,e)=>n<t?t:n>e?e:n,gi=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),ot=(n,t)=>n+Math.random()*(t-n),wd='<svg class="star" viewBox="0 0 24 24"><path d="m12 2.500 2.900 6.100 6.700.800-4.900 4.600 1.300 6.600L12 17.300l-6 3.300 1.300-6.600-4.900-4.600 6.700-.8z"/></svg>'.replace(/00\b/g,""),Me=(n,t,e,i)=>{let s=n%10,r=n%100;return s===1&&r!==11?t:s>1&&s<5&&(r<12||r>14)?e:i},E={coins:0,buy:{},model:0,loc:0,open:0,best:[],sound:!0,seen:0,board:null,goals:[],day:null,streak:null,boom:0,music:!0,megaSeen:0,trail:0,paint:0,own:[1,1],mine:"",charge:0,arm:!0,stat:{},medals:0,run:null,runBest:0,puz:[],sg:[],mv:1,tut:0};function LM(){let n;try{n=JSON.parse(localStorage.getItem(Km))}catch{}if(!n||typeof n!="object")return;let t=(i,s,r)=>ke(Math.floor(+i)||0,s,r);if(E.coins=t(n.coins,0,1e7),n.buy&&typeof n.buy=="object")for(let i=1;i<=12;i++)Array.isArray(n.buy[i])&&n.buy[i].length===3&&(E.buy[i]=n.buy[i].map(s=>t(s,0,6)));E.open=t(Math.max(+n.open||0,Array.isArray(n.best)?n.best.reduce((i,s,r)=>s?r+1:i,0):0),0,Ze.length-1),E.loc=t(n.loc,0,E.open),E.model=t(n.model,0,29),fn(E.model)>xs(E.buy)&&(E.model=0),E.best=Array.isArray(n.best)?Ze.map((i,s)=>n.best[s]&&typeof n.best[s]=="object"?{s:t(n.best[s].s,0,3),f:t(n.best[s].f,0,100)}:null):[],E.sound=n.sound!==!1,E.seen=t(n.seen,0,9),E.board=n.board&&n.board.loc===E.loc&&Array.isArray(n.board.hp)?n.board:null,E.goals=Ze.map((i,s)=>t(n.goals&&n.goals[s],0,7)),E.boom=t(n.boom,0,1),E.music=n.music!==!1,E.mine=Cr(n.mine)?n.mine:"",E.charge=t(n.charge,0,Kn.need),E.megaSeen=t(n.megaSeen,0,1),E.specSeen=t(n.specSeen,0,1),E.tut=t(n.tut??(E.seen>1||E.best.some(i=>i)?3:0),0,3),E.medals=t(n.medals,0,2**Wn.length-1),E.runBest=t(n.runBest,0,999),E.sg=Ze.map((i,s)=>t(n.sg&&n.sg[s],0,99)),E.puz=Fn.map((i,s)=>t(n.puz&&n.puz[s],0,100));for(let i of["booms","fell","chain","bigBoom","mega","built","streak","smash","spec","duel"])E.stat[i]=t(n.stat&&n.stat[i],0,1e7);n.run&&typeof n.run=="object"&&(E.run={seed:t(n.run.seed,1,1e6),k:t(n.run.k,1,999),stock:t(n.run.stock,0,99),score:t(n.run.score,0,1e6)}),E.own=[0,1].map(i=>t(n.own&&n.own[i],0,255)|1),E.trail=t(n.trail,0,7),E.paint=t(n.paint,0,7),E.own[0]>>E.trail&1||(E.trail=0),E.own[1]>>E.paint&1||(E.paint=0);let e=/^\d{4}-\d\d-\d\d$/;if(n.day&&e.test(n.day.k)&&(E.day={k:n.day.k,f:t(n.day.f,0,100),s:t(n.day.s,0,3)}),n.streak&&e.test(n.streak.last)&&(E.streak={n:t(n.streak.n,0,9999),last:n.streak.last}),!n.mv)for(let i=19;i<Wn.length;i++)Od(Wn[i][2])<Wn[i][3]&&(E.medals&=~(1<<i))}function je(){j&&!U&&(E.board=j.left?{loc:E.loc,hp:j.hp.slice(),shots:j.shots,fell:j.fell,broke:j.broke,chain:j.chain,booms:j.booms,top:j.top}:null);try{localStorage.setItem(Km,JSON.stringify(E))}catch{}}var We;try{We=new mh({canvas:z("c"),antialias:!0,powerPreference:"high-performance"})}catch(n){throw z("msg").textContent="\u0426\u0435\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0437\u043C\u0456\u0433 \u0443\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 3D. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443 \u0430\u0431\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0439\u0442\u0435 \u0433\u0440\u0443 \u0432 Chrome.",n}We.toneMapping=ba;We.toneMappingExposure=1.02;We.shadowMap.enabled=!0;We.shadowMap.type=ur;We.shadowMap.autoUpdate=!1;var ii=new ia,Oe=new En(50,.5,.3,320),Be=new Th(ii),Dt=new Rh(ii),Ce=new Ih(ii),ko=new Ph(ii),md=xr(!1,!0),mn=new xa(16756832,0,7,1.6);ii.add(mn);var Md=[[2,2048,1],[1.6,1024,1],[1.3,1024,.8],[1.1,512,.6],[.9,512,.45],[.75,0,.3]],kn=0,ol=!1,gd=0,xd=0,nl=0;function al(n,t){kn=ke(n,0,Md.length-1);let[e,i,s]=Md[kn];if(Be.detail(s),We.setPixelRatio(Math.min(e,devicePixelRatio||1)),We.shadowMap.enabled=i>0,Be.sun&&(Be.sun.castShadow=i>0,i&&Be.sun.shadow.mapSize.x!==i&&(Be.sun.shadow.mapSize.set(i,i),Be.sun.shadow.map&&(Be.sun.shadow.map.dispose(),Be.sun.shadow.map=null))),We.shadowMap.needsUpdate=!0,Dt.lim=kn>2?.6:1,t)try{localStorage.setItem("obval.q2",kn)}catch{}Td()}function Td(){let n=innerWidth,t=innerHeight;We.setSize(n,t,!1),Oe.aspect=n/t;let e=3.42/13.9;Oe.fov=ke(2*Math.atan(e/Oe.aspect)*180/Math.PI,33,58),Oe.updateProjectionMatrix()}var U=null,Dr=[],j=null,Kt=null,bn=null,No=null,le="title",Xn=0,me=-1,Ee=new P,Gt=null,Uo=0,kr=!1,Fi=0,Le=0,On=0,gn=!1,Nr=[];var Ot={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1,shop:0,punch:0},Ms=new P,el=new P,Wm=new P,Xm=new P,He=0,DM={1:'<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.5 4 12 6.5 14.500 4M9.500 20l2.5-2.5 2.5 2.5"/>',2:'<path d="M3 9h8v6H3zM11 7.5 21 12l-10 4.5zM14 9l1 5M17 10.300l.6 3"/>',3:'<circle cx="8.500" cy="15.500" r="5"/><path d="M12.500 11 20 3.500M14.500 14.500 20.500 8.500M9 9.500 14.500 4"/>',0:'<path d="M12 3l2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z"/>'},tg=()=>!U&&E.open>=Ef,Ad=()=>!U&&!He&&E.arm&&E.charge>=Kn.need,Fo=()=>U?U.item:E.model,Or=()=>fn(Fo()),ll=()=>U?U.ranks:_r(E.buy,Or()),Ks=(n,t)=>n>0?Dr.push({t:n,fn:t}):t(),ni=[];function si(n){Kt&&(ii.remove(Kt.group),Kt.dispose()),Kt=mm(n,md),Kt.id=n,Kt.group.position.set(0,Be.ground(0,pi)-.01,pi),Kt.group.scale.setScalar(n===9?.9:1.12),Kt.group.rotation.y=-.08,ii.add(Kt.group),tl(ni[1]??E.paint,n<5),bn&&(ii.remove(bn),bn.geometry.dispose()),No=Uf(n,md),No.scale.setScalar(.92),Kt.socket.add(No),bn=Uf(n,md),bn.visible=!1,bn.scale.setScalar(1.2),Gt&&(Gt=null),ii.add(bn),Kt.ammo=bn,Kt.t=9,We.shadowMap.needsUpdate=!0}function er(n,t,e){He=0,Br=Gh=0,Fr=null,gn=!1,Gt=null,me=-1,Nr=[],kr=!1,Fi=0,Dr=[],Be.build(t),al(kn),j=Oa(n,U?0:E.loc,e),Dt.load(n,Be),Ce.clear(),z("pops").textContent="",Kt&&(Kt.group.position.y=Be.ground(0,pi)-.01),Xf(Ki[t].fly==="rain"?"rain":Ki[t].sea?"sea":Ki[t].fall?"fall":"wind"),Dm(t)}function zr(){let n=j.parts,t=n.map((e,i)=>i).filter(e=>j.hp[e]>0&&n[e].p[1]<1.4&&!n[e].boom).sort((e,i)=>n[i].p[2]-Math.abs(n[i].p[0])*.4-(n[e].p[2]-Math.abs(n[e].p[0])*.4));Ss(t[0]??Pd(Ee)),We.shadowMap.needsUpdate=!0,ss(),je()}function Ed(n){let t=Cr(n);return t?(U=ys(t),U.parts.length?(U.friend=n!==E.mine,er(U.parts,U.look,U.scale),si(U.item),zr(),!0):(U=null,!1)):!1}var Je=null;function eg(){E.run={...Je},U=Om(Je.seed,Je.k),U.run=!0,Je.stock+=U.give,U.shots=Je.stock,er(U.parts,U.look,U.scale),j.auto=!0,j.crumbs=nd,si(U.item),zr(),je()}function Cd(n){Je=!n&&E.run?{...E.run}:{seed:1+Math.random()*1e6|0,k:1,stock:Fm,score:0},eg()}function ng(){if(!U||!U.run||!gn)return;if(le!=="play")return setTimeout(ng,400);Je.score+=j.parts.length,Je.stock=U.shots-j.shots,Je.k++;let n=Je.stock;eg(),on(`\u0421\u043F\u043E\u0440\u0443\u0434\u0430 ${Je.k}: +${U.give} ${Me(U.give,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}`),Ro(Math.min(2,n>>2))}var kh=0;function dl(n,t){let[e,i,s,r]=Fn[n];U=ys(Cr(e),!1),U.custom=!1,U.puz=n,U.goal=s,U.shots=i,er(U.parts,U.look,Bm),j.pure=!0,j.auto=!1,si(U.item),zr(),t&&(Ss(r[0]),on("\u041F\u043E\u0447\u043D\u0456\u0442\u044C \u0437\u0432\u0456\u0434\u0441\u0438"))}var zo=()=>Fn.filter((n,t)=>(E.puz[t]||0)>=n[2]).length,NM=()=>{let n=id(E.puz);for(let t=0;t<Fn.length;t++)if((E.puz[t]||0)<Fn[t][2]&&t<=n)return t;return 0};function UM(){let n=id(E.puz);z("pzN").textContent=`${zo()} \u0437 ${Fn.length}`,z("pzL").textContent="",Fn.forEach((t,e)=>{let i=document.createElement("button"),s=(E.puz[e]||0)>=t[2];i.innerHTML=`${e+1}<small>${"\u25CF".repeat(t[1])}</small>`,i.className=s?"ok":U&&U.puz===e?"sel":"",i.disabled=e>n,i.setAttribute("aria-label",`\u0413\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043A\u0430 ${e+1}, ${s?"\u0440\u043E\u0437\u0432\u2019\u044F\u0437\u0430\u043D\u0430":e>n?"\u0437\u0430\u043A\u0440\u0438\u0442\u0430":"\u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0430"}`),i.onclick=()=>{kh=0,dl(e),Zt("play")},z("pzL").append(i)})}function FM(){let n=U.puz,t=Math.floor((1-j.left/j.parts.length)*100+1e-6),e=t>=U.goal,i=(E.puz[n]||0)>=U.goal,s=zo();E.puz[n]=Math.max(E.puz[n]||0,t);let r=0;e&&!i&&(r=km(n),E.coins+=r),kh=e?0:kh+1,je(),Zt("win"),nr(),z("winS").innerHTML="",e&&Ro(2);let o=e&&zo()===Fn.length;z("winH").textContent=o&&s<Fn.length?"\u0423\u0441\u0456 \u0433\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043A\u0438 \u0440\u043E\u0437\u0432\u2019\u044F\u0437\u0430\u043D\u043E!":e?"\u0420\u043E\u0437\u0432\u2019\u044F\u0437\u0430\u043D\u043E!":"\u0429\u0435 \u043D\u0456",z("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${t}%, \u0442\u0440\u0435\u0431\u0430 ${U.goal}%.`+(r?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${r}.`:"")+(e?"":t>U.goal-12?" \u0417\u043E\u0432\u0441\u0456\u043C \u0431\u043B\u0438\u0437\u044C\u043A\u043E: \u0441\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0456\u043D\u0448\u0443 \u043F\u0435\u0440\u0448\u0443 \u0434\u0435\u0442\u0430\u043B\u044C.":" \u041E\u0433\u043B\u044F\u043D\u044C\u0442\u0435 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0437 \u0431\u043E\u043A\u0456\u0432: \u0441\u043B\u0430\u0431\u043A\u0435 \u043C\u0456\u0441\u0446\u0435 \u043D\u0435 \u0437\u0430\u0432\u0436\u0434\u0438 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443."),z("winG").textContent="",z("wNext").textContent=e?"\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0430":"\u0414\u043E \u0441\u043F\u0438\u0441\u043A\u0443",z("share").hidden=e||kh<2,z("share").textContent="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u043F\u0435\u0440\u0448\u0438\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B"}var zh=()=>E.sg.filter(n=>n).length,cl="puz";function Xh(n){U=od(n),er(U.parts,U.look,U.scale),j.auto=!1,si(U.item),zr()}function OM(){z("pzN").textContent=`${zh()} \u0437 ${Ze.length}`,z("pzL").textContent="",Ze.forEach((n,t)=>{let e=document.createElement("button"),i=E.sg[t],s=E.best[t];e.innerHTML=`${t+1}<small class="w">${i?i+" "+Me(i,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432"):s?"\u0413\u0440\u0430\u0442\u0438":"\u0417\u0430\u043A\u0440\u0438\u0442\u043E"}</small>`,e.className=i?"ok":U&&U.siege===t?"sel":"",e.disabled=!s,e.setAttribute("aria-label",`${n}, ${i?"\u043C\u0443\u043B\u044F\u0440\u0456\u0432 \u043F\u0435\u0440\u0435\u043C\u043E\u0436\u0435\u043D\u043E":s?"\u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E":"\u0437\u0430\u043A\u0440\u0438\u0442\u043E"}`),e.onclick=()=>{Xh(t),Zt("play"),zh()||on("\u041C\u0443\u043B\u044F\u0440\u0438 \u0432\u0456\u0434\u0431\u0443\u0434\u043E\u0432\u0443\u044E\u0442\u044C \u0449\u043E \u0442\u0440\u0438 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438")},z("pzL").append(e)})}function BM(n){let t=0;n.forEach((e,i)=>Ks(i*.15,()=>{j.hp[e]<=0||(t++||Lo(`\u041C\u0443\u043B\u044F\u0440\u0438: +${n.length}`,new P(0,2.3,0),"big"),Dt.revive(e,.35),vs("wood",!1,.5))}))}function kM(){let n=U.siege,t=1-j.left/j.parts.length,e=Math.floor(t*100+1e-6),i=e>=U.goal,s=E.sg[n],r=0;i&&(s||(r=ad(n),E.coins+=r),E.sg[n]=Math.min(s||99,j.shots)),je(),Zt("win"),nr(),z("winS").innerHTML="",i&&Ro(2),z("winH").textContent=i?"\u041C\u0443\u043B\u044F\u0440\u0438 \u0437\u0434\u0430\u043B\u0438\u0441\u044F!":"\u041C\u0443\u043B\u044F\u0440\u0438 \u0432\u0441\u0442\u043E\u044F\u043B\u0438",z("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${e}%, \u0442\u0440\u0435\u0431\u0430 ${U.goal}%.`+(r?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${r}.`:"")+(i?` \u041F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432: ${j.shots}`+(s&&s<=j.shots?`, \u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0435 ${s}.`:"."):" \u0411\u0438\u0439\u0442\u0435 \u0442\u0443\u0434\u0438, \u0434\u0435 \u0432\u043F\u0430\u0434\u0435 \u043D\u0430\u0439\u0431\u0456\u043B\u044C\u0448\u0435, \u043E\u0434\u0440\u0430\u0437\u0443 \u043F\u0456\u0441\u043B\u044F \u0442\u043E\u0433\u043E, \u044F\u043A \u043C\u0443\u043B\u044F\u0440\u0438 \u043F\u0456\u0448\u043B\u0438."),z("winG").textContent="";let o=E.best.findIndex((a,l)=>a&&!E.sg[l]);z("wNext").textContent=i&&o>=0?"\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0430":"\u0414\u043E \u0441\u043F\u0438\u0441\u043A\u0443",z("share").hidden=!0}var Vr=()=>U&&U.duel&&U.duel.kind&&U.duel.turn===1,Pr=0,il=!1;function Rd(n,t){U=ud(n,t),er(U.parts,U.look,U.scale),j.auto=!1,si(U.item),zr(),Pr=1.4}function zM(){z("pzN").textContent="",z("pzL").textContent="",hd.forEach(([n,t],e)=>{let i=document.createElement("button");i.className="wide",i.innerHTML=`${n}<small class="w">${t}</small>`,i.onclick=()=>{Rd(e,Math.random()<.5?0:1),Zt("play"),on(e&&!U.duel.first?"\u041F\u043E\u0447\u0438\u043D\u0430\u0454\u0442\u0435 \u0432\u0438":`\u041F\u043E\u0447\u0438\u043D\u0430\u0454 ${Ir(e)[U.duel.first]}`)},z("pzL").append(i)})}function VM(n){if(!(!Vr()||le!=="play"||Gt||gn||Uo>0||Dr.length)){if(Dt.active&&Pr>-4){Pr-=n*.3;return}if(!((Pr-=n)>0)){if(!il){let t=dd(j,U);Ss(t),il=!0,Pr=.75;return}Ho(),il=!1,Pr=.9}}}function GM(){let n=U.duel,[t,e]=n.pts,i=Ir(n.kind),s=t===e?-1:t>e?0:1,r=0;n.kind&&s===0&&(r=n.kind===2?60+10*E.open:25+4*E.open,E.coins+=r,n.kind===2&&(E.stat.duel=(E.stat.duel||0)+1)),je(),Zt("win"),nr(),z("winS").innerHTML="",(s===0||!n.kind&&s>0)&&Ro(2),z("winH").textContent=s<0?"\u041D\u0456\u0447\u0438\u044F":n.kind?s?`${i[1]} \u043F\u0435\u0440\u0435\u043C\u0456\u0433`:"\u0412\u0438 \u043F\u0435\u0440\u0435\u043C\u043E\u0433\u043B\u0438!":`\u041F\u0435\u0440\u0435\u043C\u043E\u0433\u0430: ${i[s]}`,z("winT").textContent=`${i[0]}: ${t}, ${i[1]}: ${e}.`+(r?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${r}.`:n.kind&&s>0?" \u041D\u0435 \u043B\u0438\u0448\u0430\u0439\u0442\u0435 \u0441\u0443\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u0432\u0456 \u043F\u0456\u0434\u043F\u0438\u043B\u044F\u043D\u0438\u0445 \u0432\u0435\u0436: \u0437\u0430\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u043E\u0431\u0432\u0430\u043B \u043F\u0435\u0440\u0448\u0438\u043C\u0438.":""),z("winG").textContent="",z("wNext").textContent="\u0414\u043E \u043A\u0430\u043C\u043F\u0430\u043D\u0456\u0457",z("share").hidden=!0}var ig=()=>U.duel?Rd(U.duel.kind,1-U.duel.first):U.siege!==void 0?Xh(U.siege):U.puz!==void 0?dl(U.puz):U.run?Cd(!0):U.custom?Ed(U.code):Id();function Id(){U=Nm(Er()),er(U.parts,U.look,U.scale),si(U.item),zr()}function is(n,t){U=null,E.loc=n,t&&(E.board=null);let e=wh(n);er(e,n);let i=E.board;if(i&&i.loc===n&&i.hp.length===e.length){i.hp.forEach((s,r)=>{s=ke(Math.floor(+s)||0,0,j.max[r]),j.hp[r]=s,s?s<j.max[r]&&Dt.damage(r,1-s/j.max[r]):(Dt.hideNow(r),j.left--)}),j.shots=+i.shots||0,j.fell=+i.fell||0,j.broke=+i.broke||0;for(let s of["chain","booms","top"])j[s]=+i[s]||0;if(!j.left){is(n,!0);return}}if(zr(),hl()&&!E.tut){let s=-1,r=0;j.parts.forEach((o,a)=>{let l=o.boom&&j.hp[a]>0?Ys(j,a).length:0;l>r&&(r=l,s=a)}),s>=0&&Ss(s)}tg()&&!E.specSeen&&E.coins>=$s(1,n)&&(E.specSeen=1,setTimeout(()=>on("\u041D\u043E\u0432\u0435: \u043E\u0441\u043E\u0431\u043B\u0438\u0432\u0456 \u0441\u043D\u0430\u0440\u044F\u0434\u0438 \u0437\u0430 \u043C\u043E\u043D\u0435\u0442\u0438, \u043A\u043D\u043E\u043F\u043A\u0430 \u0456\u0437 \u0437\u0456\u0440\u043A\u043E\u044E"),900))}var hl=()=>!U&&E.loc===0&&!E.best[0]&&E.tut<3;function Pd(n){let t=-1,e=1e9;return j.parts.forEach((i,s)=>{if(j.hp[s]<=0)return;let r=(i.p[0]-n.x)**2+(i.p[1]-n.y)**2*.8+(i.p[2]-n.z)**2*.6;r<e&&(e=r,t=s)}),t}function Ss(n,t){if(me=n,n>=0){let e=Dt.P[n];if(t)Ee.copy(t);else{Ee.copy(e.p);let i=Oe.position.clone().sub(e.p).normalize(),s=Dt.pick(e.p.clone().addScaledVector(i,6),i.negate());s&&s.i===n&&Ee.copy(s.at)}}Go()}function Go(){for(let t of Nr)Dt.P[t].live&&Dt.hot(t,0);Nr=[];let n=0;if(me>=0&&j.hp[me]>0){let t;if(He){let e=Cf(j,me,[Ee.x,Ee.y,Ee.z],Or(),ll(),!1,He);t=[...new Set(e.broken.map(i=>i[0]).concat(e.fallen))].filter(i=>i!==me)}else t=Ys(j,me);n=t.length;for(let e of t)Dt.hot(e,.75);Dt.hot(me,.45),Nr=t.concat(me)}j.next=n,qh()}function qh(n){let t=z("tip");if(n){t.className="",t.textContent=n;return}if(!j||gn){t.textContent="";return}let e=j.next||0;t.className=e?"hot":"";let i=me>=0?Math.ceil(j.hp[me]/(Gn(Or(),ll()[0])*(Ad()?Kn.power:1))):0;if(j.pure){if(me<0){t.textContent="\u0422\u0443\u0442 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443.";return}let r=Math.floor((1-(j.left-1-e)/j.parts.length)*100+1e-6);t.className=r>=U.goal?"hot":"",t.textContent=`\u0426\u0435\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B: ${e+1} ${Me(e+1,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}, \u0440\u0430\u0437\u043E\u043C ${r}%`;return}let s=me>=0&&j.parts[me].boom;if(hl()){let r=E.tut===0&&s&&e>20?"\u0422\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438\xBB: \u0446\u0435 \u0431\u0430\u0440\u0438\u043B\u043E \u0442\u0440\u0438\u043C\u0430\u0454 \u0432\u0441\u044E \u0432\u0435\u0436\u0443":E.tut===1&&e<2?"\u0412\u0435\u0434\u0456\u0442\u044C \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u0441\u043F\u043E\u0440\u0443\u0434\u0456: \u0436\u043E\u0432\u0442\u043E\u0433\u0430\u0440\u044F\u0447\u0438\u043C \u0441\u0432\u0456\u0442\u0438\u0442\u044C\u0441\u044F \u0442\u0435, \u0449\u043E \u0432\u043F\u0430\u0434\u0435":E.tut===2&&bd()&&e<2?"\u0404 \u043C\u043E\u043D\u0435\u0442\u0438: \u043F\u043E\u0441\u0438\u043B\u044C\u0442\u0435 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0430 \u0432 \xAB\u041C\u0430\u0439\u0441\u0442\u0435\u0440\u043D\u0456\xBB":"";if(r){t.className="hot",t.textContent=r;return}}t.textContent=He&&me>=0?`${yr[He].n}: ${["","\u043C\u0456\u0446\u043D\u0456\u0441\u0442\u044C \u0434\u043E\u0432\u043A\u043E\u043B\u0430 \u0432\u0434\u0432\u0456\u0447\u0456 \u043C\u0435\u043D\u0448\u0430","\u043F\u0440\u043E\u0431\u0438\u0432\u0430\u0454 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u043D\u0430\u0441\u043A\u0440\u0456\u0437\u044C","\u043F\u0430\u0434\u0430\u0454 \u0437\u0433\u043E\u0440\u0438 \u0439 \u0442\u0440\u043E\u0449\u0438\u0442\u044C \u0441\u0442\u043E\u0432\u043F\u043E\u043C"][He]}`+(e?`, ${e+1} ${Me(e+1,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`:""):me>=0&&j.parts[me].heavy?"\u0412\u0430\u0436\u043E\u043A \u0440\u043E\u0437\u0442\u0440\u043E\u0449\u0438\u0442\u044C \u0443\u0441\u0435 \u043F\u0456\u0434 \u0441\u043E\u0431\u043E\u044E"+(e?`: \u0449\u0435 ${e} ${Me(e,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`:""):s?e?`\u0406\u0441\u043A\u0440\u0438\u0441\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u043E \u0437\u0430\u0431\u0435\u0440\u0435 \u0449\u0435 ${e} ${Me(e,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`:"\u0406\u0441\u043A\u0440\u0438\u0441\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u043E \u0440\u043E\u0437\u043A\u0438\u0434\u0430\u0454 \u0432\u0441\u0435 \u043F\u043E\u0440\u0443\u0447":!E.boom&&E.seen>1&&j.parts.some((r,o)=>r.boom&&j.hp[o]>0)&&!e?"\u0412\u043B\u0443\u0447\u0442\u0435 \u0432 \u0436\u043E\u0432\u0442\u043E\u0433\u0430\u0440\u044F\u0447\u0435 \u0431\u0430\u0440\u0438\u043B\u043E: \u0432\u043E\u043D\u043E \u0456\u0441\u043A\u0440\u0438\u0441\u0442\u0435":e?`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443: ${e} ${Me(e,"\u0434\u0435\u0442\u0430\u043B\u044C \u0443\u043F\u0430\u0434\u0435","\u0434\u0435\u0442\u0430\u043B\u0456 \u0432\u043F\u0430\u0434\u0443\u0442\u044C","\u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0443\u043F\u0430\u0434\u0435")} \u0441\u043B\u0456\u0434\u043E\u043C`:me<0?"\u0422\u0443\u0442 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443.":E.seen<2?"\u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0439 \u0442\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438\xBB":i>1?`\u041C\u0456\u0446\u043D\u0456\u0441\u0442\u044C: \u0449\u0435 ${i} ${Me(i,"\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u044C")}`:""}function ss(){let n=U?1-j.left/j.parts.length:Ba(j),t=U?U.duel?[0,0,0]:U.goal?[0,0,U.goal/100]:U.run?[0,0,1-nd]:Zf:[0,...ka[E.loc]],e=U?1:1.12*t[2];z("num").textContent=U?U.duel?"\u0414\u0443\u0435\u043B\u044C":U.siege!==void 0?"\u041F\u0440\u043E\u0442\u0438 \u043C\u0443\u043B\u044F\u0440\u0456\u0432":U.puz!==void 0?`\u0413\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043A\u0430 ${U.puz+1} \u0437 ${Fn.length}`:U.run?"\u041B\u0430\u0432\u0438\u043D\u0430":U.custom?"\u0421\u0432\u043E\u044F \u0441\u043F\u043E\u0440\u0443\u0434\u0430":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F":`\u041B\u043E\u043A\u0430\u0446\u0456\u044F ${E.loc+1} \u0437 ${Ze.length}`,z("name").className=U&&U.duel?"p"+U.duel.turn:"",z("name").textContent=U?U.duel?U.duel.kind?U.duel.turn?"\u0425\u0456\u0434 \u0441\u0443\u043F\u0435\u0440\u043D\u0438\u043A\u0430":"\u0412\u0430\u0448 \u0445\u0456\u0434":Ir(0)[U.duel.turn]:U.siege!==void 0?Ze[U.siege]:U.puz!==void 0?`\u0417\u0432\u0430\u043B\u0456\u0442\u044C ${U.goal}%`:U.run?`\u0421\u043F\u043E\u0440\u0443\u0434\u0430 ${Je.k}`:U.custom?U.friend?"\u0412\u0456\u0434 \u0434\u0440\u0443\u0433\u0430":"\u041C\u043E\u044F \u0441\u043F\u043E\u0440\u0443\u0434\u0430":Ld(U.key):Ze[E.loc],z("bar").firstElementChild.style.transform=`scaleX(${Math.min(1,n/e)})`,["s1","s2","s3"].forEach((r,o)=>{let a=z(r);a.innerHTML||(a.innerHTML=wd),a.hidden=!t[o],a.style.left=t[o]/e*100+"%",a.className=n>=t[o]-1e-6?"on":""}),z("cnt").textContent=U&&U.duel?`${Ir(U.duel.kind)[0]}: ${U.duel.pts[0]} \xB7 ${Ir(U.duel.kind)[1]}: ${U.duel.pts[1]}`:U?(U.siege!==void 0?"":"\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ")+`${Math.floor(n*100)}%`+(U.siege!==void 0?` \u0437 ${U.goal}% \xB7 \u043C\u0443\u043B\u044F\u0440\u0438 \u0437\u0430 ${Ja-j.shots%Ja}`:U.run?` \xB7 \u0440\u0435\u043A\u043E\u0440\u0434 ${E.runBest}`:""):`\u041E\u0431\u0432\u0430\u043B\u043E\u043C ${Math.round(n*100)}% \xB7 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C ${j.left}`,z("shopB").hidden=!!U,z("left").hidden=!U,U&&(z("leftN").textContent=U.duel?`${fd(U.duel,j.shots)} \u0437 ${ja}`:`${U.shots-j.shots} \u0437 ${U.shots}`),z("fire").disabled=!!(U&&Vr()),z("coins").textContent="\u25C8 "+E.coins,z("shopB").classList.toggle("can",bd()),z("shopB").classList.toggle("puls",hl()&&E.tut===2&&bd()),z("fire").classList.toggle("puls",hl()&&E.tut===0);{let r=z("spec");r.hidden=!tg(),r.className=He?"on":"",r.innerHTML=`<svg viewBox="0 0 24 24">${DM[He]}</svg>`+(He?`<span>${yr[He].n}<small>\u25C8 ${$s(He,E.loc)}</small></span>`:"")}z("fire").textContent=Ad()?"\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439!":"\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438";let i=Math.min(1,E.charge/Kn.need),s=z("mega");s.hidden=!!U,s.style.setProperty("--c",i*100+"%"),s.className="ico"+(i>=1?E.arm?" rdy":" off":""),z("snd").className="ico"+(E.sound?E.music?" mus":"":" off")}var Ld=n=>{let[t,e,i]=n.split("-").map(Number);return new Date(t,e-1,i,12).toLocaleDateString("uk-UA",{day:"numeric",month:"long"})},Dd=()=>E.streak&&(E.streak.last===Er()||E.streak.last===$f(Er()))?E.streak.n:0,bd=()=>{let n=xs(E.buy);return _r(E.buy,n).some(e=>e<6&&Fa(n,e)<=E.coins)};function Lo(n,t,e){let i=t.clone().project(Oe),s=document.createElement("b"),r=z("pops").getBoundingClientRect().left||z("ui").getBoundingClientRect().left;s.textContent=n,s.className=e||"",[...z("pops").children].forEach(l=>{l.className==="big"==(e==="big")&&l.remove()}),z("pops").append(s);let o=(i.x+1)/2*innerWidth-r,a=(1-i.y)/2*innerHeight;s.style.left=ke(o-s.offsetWidth/2,8,z("ui").clientWidth-s.offsetWidth-8)+"px",s.style.top=ke(a-20,130,innerHeight-220)+"px",setTimeout(()=>s.remove(),1800)}var qm;function on(n){let t=z("toast");t.textContent=n,t.classList.add("on"),clearTimeout(qm),qm=setTimeout(()=>t.classList.remove("on"),2200)}function Zt(n){n!=="play"&&(z("pops").textContent=""),le=n,pl.visible=n==="build";for(let t of["play","title","shop","maps","win","build","medals","puzz","modes"])z(t).hidden=t!==n;if(z("ui").hidden=!1,kr=!1,ni=[],Kt&&tl(E.paint,Fo()<5),n==="shop"?(E.tut===2&&(E.tut=3),Xn=E.model,Fd(0)):Kt&&Kt.id!==Fo()&&si(Fo()),n==="win"&&a2(),n==="maps"&&qM(),n==="build"&&Bd(),n==="medals"&&ZM(),n==="puzz"&&cl==="duel")z("pzH").textContent="\u0414\u0443\u0435\u043B\u044C",z("pzT").textContent="\u041E\u0434\u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0430, \u043F\u043E \u043F\u2019\u044F\u0442\u044C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432, \u0441\u0442\u0440\u0456\u043B\u044F\u0454\u0442\u0435 \u043F\u043E \u0447\u0435\u0440\u0437\u0456. \u041E\u0447\u043A\u043E \u0437\u0430 \u043A\u043E\u0436\u043D\u0443 \u0434\u0435\u0442\u0430\u043B\u044C, \u0449\u043E \u0432\u043F\u0430\u043B\u0430 \u043F\u0456\u0441\u043B\u044F \u0432\u0430\u0448\u043E\u0433\u043E \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0443.",zM();else if(n==="puzz"){let t=cl==="sg";z("pzH").textContent=t?"\u041F\u0440\u043E\u0442\u0438 \u043C\u0443\u043B\u044F\u0440\u0456\u0432":"\u0413\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043A\u0438",z("pzT").textContent=t?"\u0429\u043E \u0442\u0440\u0438 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438 \u043C\u0443\u043B\u044F\u0440\u0438 \u043F\u043E\u0432\u0435\u0440\u0442\u0430\u044E\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0456 \u043D\u0430 \u043C\u0456\u0441\u0446\u0435. \u0417\u0432\u0430\u043B\u0456\u0442\u044C 85%, \u0434\u043E\u043A\u0438 \u0454 \u0441\u043D\u0430\u0440\u044F\u0434\u0438. \u0412\u0456\u0434\u043A\u0440\u0438\u0442\u043E \u043B\u043E\u043A\u0430\u0446\u0456\u0457, \u044F\u043A\u0456 \u0432\u0438 \u0432\u0436\u0435 \u043F\u0440\u043E\u0439\u0448\u043B\u0438.":"\u041E\u0434\u0438\u043D \u043F\u043E\u0441\u0442\u0440\u0456\u043B \u0437\u0430\u0431\u0438\u0440\u0430\u0454 \u043E\u0434\u043D\u0443 \u0434\u0435\u0442\u0430\u043B\u044C. \u0417\u043D\u0430\u0439\u0434\u0456\u0442\u044C \u0442\u0443, \u0431\u0435\u0437 \u044F\u043A\u043E\u0457 \u0432\u043F\u0430\u0434\u0435 \u0432\u0441\u0435. \u041A\u0440\u0430\u043F\u043A\u0438 \u043F\u043E\u043A\u0430\u0437\u0443\u044E\u0442\u044C, \u0441\u043A\u0456\u043B\u044C\u043A\u0438 \u0454 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432.",t?OM():UM()}if((n==="title"||n==="modes")&&ag(),n==="title"){for(let t of Nr)Dt.P[t]&&Dt.P[t].live&&Dt.hot(t,0);Nr=[]}n==="play"&&(ss(),Go()),n!=="play"&&n!=="title"&&Di(),Vh()}var Ge={x:0,y:0,f:1,tx:0,ty:0,tf:1};function Vh(){let n=["shop","maps","win","build","medals","puzz","modes"].includes(le)?z(le):null;if(Ge.tx=Ge.ty=0,Ge.tf=1,!n)return;let t=innerWidth,e=innerHeight,i=n.getBoundingClientRect(),s=e-n.offsetHeight;i.width>t*.8?(Ge.ty=(e-s)/2,Ge.tf=Math.max(.16,s/e)):i.left>t*.3&&(Ge.tx=(t-i.left)/2)}var Nd=0,$m=0,ns="play",Ud=n=>{ns=le==="title"?"title":"play",Zt(n)};function HM(){[["trails",Qs,0],["paints",Ka,1]].forEach(([s,r,o])=>{let a=o?E.paint:E.trail,l=ni[o]??a;z(s).children.length||r.forEach((c,h)=>{let f=document.createElement("button");f.onclick=()=>{let u=E.own[o]>>h&1;ni=[],u?(E[o?"paint":"trail"]=h,je()):ni[o]=h,o&&tl(ni[1]??E.paint,Kt.id<5),Vo()},z(s).append(f)}),[...z(s).children].forEach((c,h)=>{let f=E.own[o]>>h&1;c.className=(h===l?"sel ":"")+(h===a?"use":""),c.innerHTML=`${r[h].n}<small>${f?h===a?"\u0443 \u0433\u0440\u0456":"\u0432\u0430\u0448":"\u25C8 "+r[h].p}</small>`})});let n=ni[1]!==void 0?1:0,t=ni[n],e=t===void 0?null:(n?Ka:Qs)[t],i=z("buyW");i.hidden=!e,e&&(i.disabled=e.p>E.coins,i.textContent=e.p>E.coins?`\u0411\u0440\u0430\u043A\u0443\u0454 \u25C8 ${e.p-E.coins}`:`\u041A\u0443\u043F\u0438\u0442\u0438 \u0437\u0430 \u25C8 ${e.p}`),z("wearP").textContent=Kt.id<5?"\u0424\u0430\u0440\u0431\u0430 \u0434\u0456\u0454 \u043D\u0430 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0438 \u0432\u0456\u0434 \u0448\u043E\u0441\u0442\u043E\u0433\u043E: \u043B\u044E\u0434\u0435\u0439 \u043D\u0435 \u0444\u0430\u0440\u0431\u0443\u0454\u043C\u043E.":"\u0412\u0438\u0433\u043B\u044F\u0434 \u043D\u0435 \u0437\u043C\u0456\u043D\u044E\u0454 \u0441\u0438\u043B\u0438 \u0443\u0434\u0430\u0440\u0443."}z("buyW").onclick=()=>{let n=ni[1]!==void 0?1:0,t=ni[n],e=(n?Ka:Qs)[t];!e||e.p>E.coins||(E.coins-=e.p,E.own[n]|=1<<t,E[n?"paint":"trail"]=t,ni=[],Xa(),je(),Vo(),nr())};function Fd(n){Nd=n,ni=[],Kt&&tl(E.paint,Kt.id<5),z("tabA").className=n?"":"sel",z("tabB").className=n?"sel":"",z("guns").hidden=!!n,z("wear").hidden=!n,Vo(!0)}z("tabA").onclick=()=>Fd(0);z("tabB").onclick=()=>Fd(1);function Vo(n){if(z("sc").textContent="\u25C8 "+E.coins,Nd){HM(),Vh();return}let t=xs(E.buy),e=fn(Xn),i=Eo[Xn],s=e<=t;z("sc").textContent="\u25C8 "+E.coins,z("strip").children.length||Eo.forEach((c,h)=>{let f=document.createElement("button");f.textContent=h+1,f.setAttribute("aria-label",Eo[h].name),f.onclick=()=>{Xn=h,si(h),Vo()},z("strip").append(f)}),[...z("strip").children].forEach((c,h)=>{c.className=(h===Xn?"sel ":"")+(fn(h)>t?"lock ":"")+(h===E.model?"use":"")}),n&&z("strip").children[Xn].scrollIntoView({inline:"center",block:"nearest"}),z("mName").textContent=i.name,z("mInfo").textContent=`${i.era}, \u0440\u0430\u043D\u0433 ${e}. \u0421\u043D\u0430\u0440\u044F\u0434: ${i.payload[0].toLowerCase()+i.payload.slice(1)}.`,z("take").textContent=s?Xn===E.model?"\u0423\u0436\u0435 \u0432 \u0433\u0440\u0456":"\u0412\u0437\u044F\u0442\u0438 \u0432 \u0433\u0440\u0443":`\u0412\u0456\u0434\u043A\u0440\u0438\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0440\u0430\u043D\u0437\u0456 ${e}`,z("take").disabled=!s,z("take").hidden=Xn===E.model,Vh();let r=_r(E.buy,t),o=t===12&&r.every(c=>c>=6);if(z("upT").textContent=o?"\u0423\u0441\u0435 \u0432\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u0435\u043D\u043E \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.":t<12?`\u0417\u0430\u043F\u043E\u0432\u043D\u0456\u0442\u044C \u0443\u0441\u0456 \u0442\u0440\u0438, \u0449\u043E\u0431 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0440\u0430\u043D\u0433 ${t+1}: \xAB${Eo[Va(t+1)].name}\xBB`:"\u041E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0440\u0430\u043D\u0433: \u0443\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u044E\u0439\u0442\u0435 \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.",!z("ups").children.length)for(let c=0;c<3;c++){let h=document.createElement("button");h.className="up",z("ups").append(h),XM(h,()=>WM(c),170)}let a=Gn(t,r[0]),l=[["\u0406\u043C\u043F\u0443\u043B\u044C\u0441",`\u0421\u0438\u043B\u0430 \u0443\u0434\u0430\u0440\u0443 ${a}`],["\u041A\u0435\u0440\u043E\u0432\u0430\u043D\u0456\u0441\u0442\u044C",`\u0417\u0430\u0447\u0456\u043F\u0430\u0454 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: ${vh(t,a,r[1])}`],["\u0422\u0435\u043C\u043F",`\u041F\u043E\u043B\u0456\u0442 ${Sh(t,r[2]).toFixed(1).replace(".",",")} \u0441`]];[...z("ups").children].forEach((c,h)=>{let f=Fa(t,r[h]),u=r[h]>=6;c.innerHTML=`<span>${l[h][0]} ${Array.from({length:6},(d,g)=>`<i class="${g<r[h]?"f":""}"></i>`).join("")}</span><small>${l[h][1]}</small><em>${u?"\u043C\u0430\u043A\u0441.":"\u25C8 "+f}</em>`,c.disabled=u||f>E.coins})}function WM(n){let t=xs(E.buy),e=_r(E.buy,t).slice(),i=Fa(t,e[n]);if(e[n]>=6||i>E.coins)return!1;E.coins-=i,e[n]++,E.buy[t]=e,Wf();let s=xs(E.buy);return s>t?(Xa(),E.model=Xn=Va(s),si(Xn),on("\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u043E: "+Eo[Xn].name),Vo(!0),je(),!1):(Or()<t&&(E.model=Xn=Va(t),si(Xn)),je(),Vo(),!0)}function XM(n,t,e){let i,s=()=>{clearInterval(i),i=0};n.addEventListener("pointerdown",()=>{if(s(),n.disabled)return;t();let r=0,o=de.uTime.value;i=setInterval(()=>{++r>3&&de.uTime.value-o>.45&&We.info.render.frame-a>12&&!t()&&s()},e);let a=We.info.render.frame});for(let r of["pointerup","pointercancel","pointerleave"])n.addEventListener(r,s),addEventListener(r,s,!0);n.addEventListener("click",r=>{r.detail===0&&t()})}function qM(){rg("mapG",E.loc),z("mapT").textContent=`\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F: ${Ze[E.loc]}`,ag(),z("list").textContent="",Ze.forEach((n,t)=>{let e=document.createElement("button");e.disabled=t>E.open,e.className=t===E.loc&&!U?"cur":"",e.style.background=YM(t);let i=E.best[t]?E.best[t].s:0;e.innerHTML=`<span>${t+1}. ${n}</span><span class="stars">${[0,1,2].map(s=>`<span class="${s<i?"on":""}">${wd}</span>`).join("")}<em>${t>E.open?"":sg(E.goals[t])+"/3"}</em></span>`,e.onclick=()=>{(t!==E.loc||U)&&is(t,t!==E.loc),Zt("play")},z("list").append(e)}),z("again").hidden=!j||!j.shots,fg()}var sg=n=>(n&1)+(n>>1&1)+(n>>2&1);function $M(n){return n.n?`\u0421\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u0437\u0430 ${n.n} ${Me(n.n,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}`:n.c?`\u0417\u0432\u0430\u043B\u0456\u0442\u044C ${n.c} ${Me(n.c,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")} \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C`:n.b?`\u041F\u0456\u0434\u0456\u0440\u0432\u0456\u0442\u044C ${n.b} \u0431\u0430\u0440\u0438\u043B\u0430 \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C`:n.k>1?`\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0430\u043C\u0438 \u043D\u0435 \u0432\u0438\u0449\u0435 \u0440\u0430\u043D\u0433\u0443 ${n.k}`:"\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0430\u043C\u0438 \u043F\u0435\u0440\u0448\u043E\u0433\u043E \u0440\u0430\u043D\u0433\u0443"}function rg(n,t,e=[]){z(n).innerHTML=Mh[t].map((i,s)=>{let r=E.goals[t]>>s&1;return`<li class="${r?"ok":""}${e.includes(s)?" new":""}"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.500 4.500L19 7.500"/></svg><span>${$M(i)}</span><b>${r?"":"\u25C8 "+za(t)}</b></li>`}).join("")}function og(n){let t=[];return Mh[E.loc].forEach((e,i)=>{!(E.goals[E.loc]>>i&1)&&If(e,j,n)&&(E.goals[E.loc]|=1<<i,E.coins+=za(E.loc),t.push(i))}),t.length&&!n&&(on(`\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0432\u0438\u043A\u043E\u043D\u0430\u043D\u043E: \u25C8 ${za(E.loc)*t.length}`),Xa()),t}function ag(){let n=Er(),t=E.day&&E.day.k===n?E.day:null,e=Dd(),i=t?`\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 ${t.f}%`:"\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u0449\u0435 \u043D\u0435 \u0433\u0440\u0430\u043B\u0438",s=e>1?` \xB7 ${e} ${Me(e,"\u0434\u0435\u043D\u044C","\u0434\u043D\u0456","\u0434\u043D\u0456\u0432")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C`:"";z("day1").textContent=t?i:"\u041D\u043E\u0432\u0430 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456",z("dayMT").textContent=Ld(n)+(s||", \u043E\u0434\u043D\u0430 \u0434\u043B\u044F \u0432\u0441\u0456\u0445"),z("day2").textContent=t?`${t.f}% ${"\u2605".repeat(t.s)}`:"\u041D\u043E\u0432\u0430",z("run2").textContent=E.run&&E.run.k>1?`\u0414\u0430\u043B\u0456 ${E.run.k}-\u0442\u0430`:E.runBest?`\u0420\u0435\u043A\u043E\u0440\u0434 ${E.runBest}`:"",z("sg1").textContent=E.best.some(r=>r)?`${zh()} \u0437 ${Ze.length}`:"\u041F\u0456\u0441\u043B\u044F 1-\u0457 \u043B\u043E\u043A\u0430\u0446\u0456\u0457",z("puz2").textContent=`${zo()} \u0437 ${Fn.length}`,z("du1").textContent=E.stat.duel?`\u041F\u0435\u0440\u0435\u043C\u043E\u0433: ${E.stat.duel}`:"",z("med1").textContent=`${Wn.filter((r,o)=>E.medals>>o&1).length} \u0437 ${Wn.length}`}var Lr=n=>"#"+n.toString(16).padStart(6,"0"),YM=n=>{let t=Ki[n];return`linear-gradient(170deg,${Lr(t.top)} 0%,${Lr(t.fog)} 62%,${Lr(t.r1)} 63%,${Lr(t.g1)} 100%)`};Object.entries({dayM:2,duM:16,puzM:9,sgM:12,runM:6,mineM:1}).forEach(([n,t])=>{let e=Ki[t];z(n).style.background=`linear-gradient(100deg,${Lr(e.r1)} 0%,${Lr(e.top)} 70%,${Lr(e.fog)} 130%)`});var Od=n=>n==="won"||n==="loc"?E.best.filter(t=>t).length:n==="stars"?E.best.reduce((t,e)=>t+(e?e.s:0),0):n==="goals"?E.goals.reduce((t,e)=>t+sg(e),0):n==="run"?E.runBest:n==="puz"?zo():n==="sg"?zh():n==="wear"?[0,1].reduce((t,e)=>t+E.own[e].toString(2).replace(/0/g,"").length-1,0):n==="streak"?Math.max(E.stat.streak||0,Dd()):E.stat[n]||0;function nr(){let n=Wn.map((t,e)=>e).filter(t=>!(E.medals>>t&1)&&Od(Wn[t][2])>=Wn[t][3]);n.forEach((t,e)=>{E.medals|=1<<t,E.coins+=Wn[t][4],setTimeout(()=>{on(`\u041C\u0435\u0434\u0430\u043B\u044C \xAB${Wn[t][0]}\xBB: \u25C8 ${Wn[t][4]}`),Xa()},2300*e+600)}),n.length&&je()}var Ym=n=>n.toLocaleString("uk-UA");function ZM(){z("mList").innerHTML=Wn.map(([n,t,e,i,s],r)=>{let o=E.medals>>r&1,a=Math.min(i,Od(e));return`<li class="${o?"on":""}"><svg viewBox="0 0 24 24"><path class="r" d="M7 2h10l-3 7h-4z"/><circle cx="12" cy="15" r="6.500"/><path class="t" d="m12 11.500 1.100 2.300 2.500.300-1.800 1.700.500 2.500-2.300-1.200-2.300 1.200.500-2.500-1.800-1.700 2.500-.300z"/></svg><div><b>${n}</b><span>${t}</span>${o?"":`<i><u style="width:${a/i*100}%"></u></i>`}</div><em>${o?"":`${Ym(a)}/${Ym(i)}<br>\u25C8 ${s}`}</em></li>`.replace(/(\.\d)00\b/g,"$1")}).join("")}var $h=n=>{z("winS").innerHTML=[0,1,2].map(t=>`<span class="${t<n?"on":""}" style="animation-delay:${t*.34+.25}s">${wd}</span>`).join("");for(let t=0;t<n;t++)Ro(t)};function JM(){nr();let n=1-j.left/j.parts.length,t=Jf(n),e=U.best=Math.max(U.best||0,Math.floor(n*100+1e-6));Zt("win"),z("winH").textContent=j.left?t===3?"\u041C\u0430\u0439\u0436\u0435 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C":t?"\u0414\u043E\u0431\u0440\u0438\u0439 \u043E\u0431\u0432\u0430\u043B":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430":"\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0434\u043E \u0446\u0435\u0433\u043B\u0438\u043D\u0438!",$h(t),z("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${Math.floor(n*100+1e-6)}% \u0437\u0430 ${j.shots} ${Me(j.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. `+(U.friend?"\u041D\u0430\u0434\u0456\u0448\u043B\u0456\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0432\u0456 \u0441\u0432\u0456\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0430\u0431\u043E \u0441\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0443 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u044C.":"\u041D\u0430\u0434\u0456\u0448\u043B\u0456\u0442\u044C \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F, \u0456 \u0434\u0440\u0443\u0433 \u0441\u043F\u0440\u043E\u0431\u0443\u0454 \u0437\u0440\u0443\u0439\u043D\u0443\u0432\u0430\u0442\u0438 \u0432\u0430\u0448\u0443 \u0441\u043F\u043E\u0440\u0443\u0434\u0443."),z("winG").textContent="",z("wNext").textContent=U.friend?"\u0421\u043A\u043B\u0430\u0441\u0442\u0438 \u0441\u0432\u043E\u044E":"\u0417\u043C\u0456\u043D\u0438\u0442\u0438",z("share").hidden=!1,z("share").textContent="\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0434\u0440\u0443\u0433\u043E\u0432\u0456"}var Bn=null,Ui=2,pl=new ln;ii.add(pl);pl.visible=!1;{let n=new ua(.72,.8,4,1,Math.PI/4).rotateX(-Math.PI/2);Ya.forEach(([t,e])=>{let i=new Ae(n,new Ds({color:16777215,transparent:!0,opacity:.5,depthTest:!1,fog:!1}));i.position.set(t,.05,e),i.renderOrder=4,pl.add(i)})}function Bd(){U=ys(Bn,!1),er(U.parts,U.look,1),Kt.id!==Bn.item&&si(Bn.item),We.shadowMap.needsUpdate=!0,pl.children.forEach((s,r)=>{s.material.opacity=r===Ui?1:.42,s.material.color.set(r===Ui?16753198:16777215)});let[n,t,e]=Bn.cells[Ui];z("kinds").children.length||jf.slice(1).forEach((s,r)=>{let o=document.createElement("button");o.textContent=s,o.onclick=()=>ws(a=>{let l=a.cells[Ui];a.cells[Ui]=l[0]===r+1?[0,0,0]:[r+1,l[0]?l[1]:1,l[0]&&r<8&&l[0]<9?l[2]:0]}),z("kinds").append(o)}),[...z("kinds").children].forEach((s,r)=>s.className=r+1===n?"sel":"");let i=(s,r,o,a)=>{z(s).innerHTML=`<small>${r}</small>${o}`,z(s).disabled=!!a};i("bH","\u0412\u0438\u0441\u043E\u0442\u0430",n?t+1:"\u2013",!n),i("bT",n===9?"\u0421\u0442\u0440\u0456\u043B\u0430":"\u0412\u0435\u0440\u0445",n===9?Qf[e]:n&&n<7?Kf[e]:n===7?e?"\u0417\u0443\u0431\u0446\u0456":"\u0420\u0456\u0432\u043D\u0438\u0439":"\u2013",!n||n===8),i("bP","\u041A\u043E\u043B\u044C\u043E\u0440\u0438",Dh[Bn.pal]),i("bL","\u041A\u0440\u0430\u0454\u0432\u0438\u0434",Bn.look+1),i("bG","\u041C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A",Bn.item+1),i("bX","\u041C\u0456\u0441\u0446\u0435",n?"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438":"\u041F\u043E\u0440\u043E\u0436\u043D\u0454",!n),z("bN").textContent=`${j.parts.length} \u0437 ${$a}`,z("bGo").disabled=j.parts.length<10,E.mine=Za(Bn),je()}function ws(n){let t=structuredClone(Bn);if(n(t),Po(t).length>$a){on("\u0417\u0430\u0431\u0430\u0433\u0430\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0435\u0439");return}Bn=t,vs("stone",!1,.5),Bd()}function kd(n){Di(),Bn=Cr(n||E.mine)||structuredClone(td),fn(Bn.item)>xs(E.buy)&&(Bn.item=E.model),Ot.ty=0,Ot.tp=.22,Ot.tz=1,Zt("build")}var jM=(n,t,e=()=>1)=>{do t=(t+1)%n;while(!e(t));return t};z("spec").onclick=()=>{if(Gt||gn)return;let n=He;do n=(n+1)%4;while(n&&$s(n,E.loc)>E.coins);if(!n&&!He){on(`\u041E\u0441\u043E\u0431\u043B\u0438\u0432\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u043A\u043E\u0448\u0442\u0443\u0454 \u0432\u0456\u0434 \u25C8 ${$s(1,E.loc)}`);return}He=n,vs("metal",!1,.4),ss(),me>=0?Go():qh()};z("mega").onclick=()=>{if(E.charge<Kn.need){on(`\u0417\u0430\u0440\u044F\u0434 ${Math.round(E.charge/Kn.need*100)}%: \u0439\u043E\u0433\u043E \u0434\u0430\u044E\u0442\u044C \u043E\u0431\u0432\u0430\u043B\u0438`);return}E.arm=!E.arm,on(E.arm?"\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B \u0443\u0432\u0456\u043C\u043A\u043D\u0435\u043D\u043E":"\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B \u043F\u0440\u0438\u0442\u0440\u0438\u043C\u0430\u043D\u043E"),ss(),qh(),je()};z("bH").onclick=()=>ws(n=>{let t=n.cells[Ui];t[1]=(t[1]+1)%4});z("bT").onclick=()=>ws(n=>{let t=n.cells[Ui];t[2]=t[0]===9?(t[2]+1)%3:t[0]===7?+!t[2]:(t[2]+1)%6});z("bX").onclick=()=>ws(n=>{n.cells[Ui]=[0,0,0]});z("bP").onclick=()=>ws(n=>{n.pal=(n.pal+1)%Dh.length});z("bL").onclick=()=>ws(n=>{n.look=(n.look+1)%Ze.length});z("bG").onclick=()=>ws(n=>{n.item=jM(30,n.item,t=>fn(t)<=xs(E.buy))});z("bR").onclick=()=>ws(n=>{let t=Rr();n.cells=t.cells,n.pal=t.pal});z("bC").onclick=()=>ws(n=>{n.cells=n.cells.map(()=>[0,0,0])});z("bGo").onclick=()=>{Ot.tp=0,Ed(Za(Bn))&&Zt("play")};z("bQ").onclick=()=>{Ot.tp=0,is(E.loc),Zt(ns)};z("runM").onclick=()=>{Di(),Cd(),Zt("play"),on(`${Je.stock} ${Me(Je.stock,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")} \u043D\u0430 \u0441\u0442\u0430\u0440\u0442`)};for(let n of["puzM","sgM","duM"])z(n).onclick=()=>{Di(),cl=n==="sgM"?"sg":n==="duM"?"duel":"puz",Zt("puzz")};z("pzX").onclick=()=>Zt("modes");z("medM").onclick=()=>Zt("medals");z("medX").onclick=()=>Zt("maps");z("mineM").onclick=()=>kd();for(let n of["goModes","modB"])z(n).onclick=()=>{Di(),ns=le==="title"?"title":"play",Zt("modes")};z("modX").onclick=()=>Zt(ns);function QM(n,t){Wh.set(n/innerWidth*2-1,1-t/innerHeight*2),Oo.setFromCamera(Wh,Oe);let e=Oo.ray.origin,i=Oo.ray.direction,s=Dt.pick(e,i),r=s?j.parts[s.i].cell:-1;if(r<0&&i.y<0){let o=-e.y/i.y,a=e.x+i.x*o,l=e.z+i.z*o,c=1.2;Ya.forEach((h,f)=>{let u=Math.max(Math.abs(h[0]-a),Math.abs(h[1]-l));u<c&&(c=u,r=f)})}r>=0&&r!==Ui&&(Ui=r,Wf(),Bd())}function KM(){let n=Je.k-1,t=E.runBest,e=Nh.filter(s=>n>=s).length,i=Math.round(n*14*(1+.1*E.open));E.runBest=Math.max(t,n),E.run=null,E.coins+=i,je(),Zt("win"),nr(),$h(e),z("winH").textContent=n>t&&t?"\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":n?"\u041B\u0430\u0432\u0438\u043D\u0430 \u0441\u043F\u0438\u043D\u0438\u043B\u0430\u0441\u044C":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430",z("winT").textContent=`\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E ${n} ${Me(n,"\u0441\u043F\u043E\u0440\u0443\u0434\u0443","\u0441\u043F\u043E\u0440\u0443\u0434\u0438","\u0441\u043F\u043E\u0440\u0443\u0434")}, ${Je.score} ${Me(Je.score,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}.`+(i?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${i}.`:"")+` \u0420\u0435\u043A\u043E\u0440\u0434: ${E.runBest}.`+(e<3?` ${["\u041F\u0435\u0440\u0448\u0443","\u0414\u0440\u0443\u0433\u0443","\u0422\u0440\u0435\u0442\u044E"][e]} \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 ${Nh[e]} ${Me(Nh[e],"\u0441\u043F\u043E\u0440\u0443\u0434\u0443","\u0441\u043F\u043E\u0440\u0443\u0434\u0438","\u0441\u043F\u043E\u0440\u0443\u0434")}.`:""),z("winG").textContent="",z("wNext").textContent="\u0414\u043E \u043A\u0430\u043C\u043F\u0430\u043D\u0456\u0457",z("share").hidden=!1,z("share").textContent="\u041F\u043E\u0434\u0456\u043B\u0438\u0442\u0438\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C"}function t2(){if(U.duel)return GM();if(U.siege!==void 0)return kM();if(U.puz!==void 0)return FM();if(U.run)return KM();if(U.custom)return JM();let n=1-j.left/j.parts.length,t=Jf(n),e=Math.floor(n*100+1e-6),i=U.key,s=E.day&&E.day.k===i?E.day:{f:0,s:0},r=Math.round(Math.max(0,e-s.f)*(1+.12*E.open));E.day={k:i,f:Math.max(e,s.f),s:Math.max(t,s.s)},E.coins+=r,t&&!(E.streak&&E.streak.last===i)&&(E.streak={n:E.streak&&E.streak.last===$f(i)?E.streak.n+1:1,last:i});let o=Dd();E.stat.streak=Math.max(E.stat.streak||0,o),je(),Zt("win"),nr(),z("winH").textContent=j.left?t===3?"\u041C\u0430\u0439\u0436\u0435 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C":t?"\u0414\u043E\u0431\u0440\u0438\u0439 \u043E\u0431\u0432\u0430\u043B":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430":"\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0434\u043E \u0446\u0435\u0433\u043B\u0438\u043D\u0438!",$h(t),z("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${e}% \u0437\u0430 ${j.shots} ${Me(j.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}.`+(r?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${r}.`:s.f?` \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0435 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456: ${E.day.f}%.`:"")+(o>1?` ${o} ${Me(o,"\u0434\u0435\u043D\u044C","\u0434\u043D\u0456","\u0434\u043D\u0456\u0432")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C.`:"")+(t<3?` ${["\u041F\u0435\u0440\u0448\u0443 \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 50%.","\u0414\u0440\u0443\u0433\u0443 \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 75%.","\u0422\u0440\u0435\u0442\u044E \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 95%."][t]}`:" \u0417\u0430\u0432\u0442\u0440\u0430 \u0431\u0443\u0434\u0435 \u043D\u043E\u0432\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0430."),z("winG").textContent="",z("wNext").textContent="\u0414\u043E \u043A\u0430\u043C\u043F\u0430\u043D\u0456\u0457",z("share").hidden=!1,z("share").textContent="\u041F\u043E\u0434\u0456\u043B\u0438\u0442\u0438\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C"}function lg(){if(le!=="play")return setTimeout(lg,400);if(!gn)return;if(U)return t2();let n=Rf(j),t=Math.round(Ba(j)*100),e=E.best[E.loc];(!e||n>e.s||n===e.s&&t>e.f)&&(E.best[E.loc]={s:Math.max(n,e?e.s:0),f:t});let i=E.loc+1<Ze.length,s=!i&&E.best.filter(o=>o).length===Ze.length;i&&(E.open=Math.max(E.open,E.loc+1));let r=og(!0);je(),Zt("win"),nr(),z("winH").textContent=s?"\u0423\u0441\u0456 \u043B\u043E\u043A\u0430\u0446\u0456\u0457 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E!":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0441\u043A\u043B\u0430\u043B\u0430\u0441\u044F",$h(n),rg("winG",E.loc,r),z("share").hidden=!0,z("winT").textContent=`\u041E\u0431\u0432\u0430\u043B\u043E\u043C \u0443\u043F\u0430\u043B\u043E ${t}% \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0437\u0430 ${j.shots} ${Me(j.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. `+(n<3?`\u0422\u0440\u0435\u0442\u044E \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 ${Math.round(ka[E.loc][1]*100)}%: \u0448\u0443\u043A\u0430\u0439\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u0430 \u0439 \u0431\u0438\u0439\u0442\u0435 \u0432 \u043D\u0438\u0437, \u0434\u043E\u043A\u0438 \u0432\u0435\u0440\u0445 \u043D\u0435 \u0432\u0442\u0440\u0430\u0442\u0438\u0442\u044C \u043E\u043F\u043E\u0440\u0443.`:"\u0427\u0438\u0441\u0442\u0430 \u0440\u043E\u0431\u043E\u0442\u0430!"),z("wNext").textContent=i?"\u0414\u0430\u043B\u0456":"\u0414\u043E \u043B\u043E\u043A\u0430\u0446\u0456\u0439"}function Ho(){if(Vr()&&!il||le!=="play"||Gt||Uo>0||gn||!j.left||U&&j.shots>=U.shots)return;Di(),me>=0&&j.hp[me]<=0&&Ss(Pd(Ee)),E.seen<2&&E.seen++,He&&$s(He,E.loc)>E.coins&&(He=0,ss(),Go()),Kt.t=0;let n=Kt.d,t=n.from!==void 0&&n.to?.13:0;Gt={t:-t,a:null,b:Ee.clone(),i:me,tier:Or(),r:ll().slice(),T:Sh(Or(),ll()[2]),lead:t,mega:Ad()&&me>=0,spec:me>=0?He:0},Gt.spec&&(E.coins-=$s(He,E.loc),E.stat.spec=(E.stat.spec||0)+1,He=0,ss(),Gt.spec===3&&(Gt.T=1.15)),Gt.mega?(E.charge=0,bn.scale.setScalar(2.1),Am()):bn.scale.setScalar(1.2),t||cg(),ko.show(!1)}var xi=[0,0,0],Fe=new P;function Zm(n,t){if(Gt.spec!==3)return bh(Gt.a,t,n,Gt.tier,Gt.r[1],xi);let e=Gt.a,i=10;if(n<.5){let s=n*2,r=s*s*(3-2*s);xi[0]=e[0]+(t[0]-e[0])*r,xi[2]=e[2]+(t[2]-e[2])*r,xi[1]=e[1]+(i-e[1])*(1-(1-s)**2)}else{let s=n*2-1;xi[0]=t[0],xi[2]=t[2],xi[1]=i+(t[1]-i)*s*s}return xi}function cg(){Kt.socket.getWorldPosition(Fe),Gt.a=[Fe.x,Fe.y,Fe.z],No.visible=!1,bn.visible=!0;let n=Math.floor(Fo()/5);if(Sm(n),Gt.spec===3&&Rm(),Kt.d.boom){let t=new P().subVectors(Gt.b,Fe).normalize();mn.position.copy(Fe),mn.color.set(n===5?10479871:16756832),mn.intensity=26;for(let e=0;e<6;e++)Ce.add(Fe,t.clone().multiplyScalar(ot(.6,3.2)).add(new P(ot(-.4,.4),ot(.1,.7),ot(-.3,.3))),ot(.08,.16),ot(.35,.7),ot(.6,1.2),n===5?14217460:15327958,.5);for(let e=0;e<7;e++)Ce.add(Fe,t.clone().multiplyScalar(ot(3,7)).add(new P(ot(-1,1),ot(-.5,1.3),ot(-1,1))),.025,0,ot(.15,.32),n===5?10481919:16760912,1,1,5);Le=Math.max(Le,.05)}else for(let t=0;t<3;t++)Ce.add(new P(ot(-.4,.4),.08,pi+ot(-.3,.3)),new P(ot(-.4,.4),.25,ot(-.2,.4)),.1,.3,.6,Be.L.dirt,.3)}var e2={wood:14204308,thatch:14731400,clay:14195316,stone:12894906,metal:13156532,crystal:13623551,cloth:14734528,lamp:16767120};function Ur(n,t,e,i=1){let s=t==="stone"?new Rt(Be.L.r2).lerp(new Rt(14736594),.5).getHex():e2[t];for(let r=0;r<e;r++)Ce.add(new P(n.x+ot(-.2,.2),n.y+ot(-.1,.15),n.z+ot(-.1,.2)),new P(ot(-1,1)*i,ot(.15,.8)*i,ot(-.3,1)*i),ot(.1,.2),ot(.3,.75)*i,ot(.7,1.6),s,.55)}var Oh=(n,t,e)=>{for(let i=0;i<e;i++)Ce.add(n,new P(ot(-3,3),ot(0,4),ot(-1,3.5)),ot(.015,.03),0,ot(.25,.5),t,1,1,9)};function n2(n,t,e){let i=n.length,s=0,r=0;n.forEach(a=>{s+=Dt.P[a].p.x,r+=Dt.P[a].p.z}),s/=i,r/=i;let o=new P(t.x-s,0,t.z-r+.35);o.length()>1&&o.normalize(),n.forEach(a=>{let l=Dt.P[a],c=l.p.y;if(j.parts[a].heavy)return Dt.drop(a,new P(0,-1,0),new P);Dt.drop(a,new P(o.x*c*.55+ot(-.35,.35),ot(-.4,.1),o.z*c*.6+ot(-.25,.45)),new P(o.z*1.6+ot(-1.4,1.4),ot(-1,1),-o.x*1.6+ot(-1.4,1.4)),Math.max(0,.05+(c-t.y)*.07+ot(0,.06)))});for(let a=0;a<Math.min(16,3+i*.4);a++){let l=Dt.P[n[Math.random()*i|0]];Ur(new P(l.p.x,ot(.1,.5),l.p.z+.3),l.mat,1,1.5),Ce.L[(Ce.i+Ce.L.length-1)%Ce.L.length].t=-ot(.1,.6)}if(Lm(i),Le=Math.max(Le,Math.min(.34,.08+i*.009)),i>9&&e>i&&(Fi=.55),Ot.punch=Math.max(Ot.punch,Math.min(1,i/22)),navigator.vibrate)try{navigator.vibrate(Math.min(90,20+i*3))}catch{}}function i2(n){let t=Dt.P[n.smash],e=new P(t.p.x,.4,t.p.z);if(Im(),Le=Math.max(Le,.3),Fi=Math.max(Fi,.3),Ot.punch=1,Ur(new P(e.x,.2,e.z+.3),"stone",12,2.2),navigator.vibrate)try{navigator.vibrate(80)}catch{}for(let i of n.hurt)Dt.damage(i,ke(1-j.hp[i]/j.max[i],.18,.95)),Dt.jolt(i,1.6);for(let i of n.broke){if(j.parts[i].boom)continue;let s=Dt.P[i],r=s.p.clone().sub(e).setY(0);r.length()<.05&&r.set(ot(-1,1),0,ot(-1,1)),r.setLength(ot(1.6,3.4)),r.y=ot(.8,2.4),Math.random()<.45?Dt.drop(i,r,new P(ot(-7,7),ot(-4,4),ot(-7,7))):Dt.shatter(s,r.clone().normalize(),2.2)}}function Jm(n){let t=Dt.P[n.boom],e=t.p.clone(),i=new P(0,1,.3);t.dead=!0,t.live=!1,Dt.shatter(t,i,2.6,6),Hf(),mn.position.copy(e).add(i.multiplyScalar(.35)),mn.color.set(16751168),mn.intensity=95,Le=Math.max(Le,.2),Ce.add(e,new P(0,.3,.2),.35,1.5,.28,16769184,1,1);for(let s=0;s<5;s++)Ce.add(e,new P(ot(-1.4,1.4),ot(.2,1.8),ot(-.4,1.4)),.18,.5,ot(.25,.45),s%2?16747050:16760906,.9,1);for(let s=0;s<6;s++)Ce.add(e,new P(ot(-1.3,1.3),ot(.5,2),ot(-.3,1.2)),.2,ot(.6,1.1),ot(.9,1.7),5917768,.5,0,0,ot(.04,.14));for(let s=0;s<16;s++)Ce.add(e,new P(ot(-5,5),ot(0,6),ot(-2,5)),ot(.02,.04),0,ot(.3,.7),s%3?16756800:16773312,1,1,9);for(let s of n.hurt)Dt.damage(s,ke(1-j.hp[s]/j.max[s],.18,.95)),Dt.jolt(s,1.6);for(let s of n.broke){if(j.parts[s].boom)continue;let r=Dt.P[s],o=r.p.clone().sub(e),a=o.length();o.y+=.25,o.setLength(ot(2.6,4.6)/(.55+a)),o.y+=ot(1.2,2.8),Math.random()<.55||r.mat==="cloth"?Dt.drop(s,o,new P(ot(-8,8),ot(-5,5),ot(-8,8))):Dt.shatter(r,o.clone().normalize(),2.6)}if(navigator.vibrate)try{navigator.vibrate(55)}catch{}}function s2(n,t,e){if(Ot.punch=1,Le=Math.max(Le,[0,.06,.14,.32][n]),n===1){Em();for(let i of e.froze)Dt.frost(i);mn.position.copy(t),mn.color.set(10478847),mn.intensity=40;for(let i=0;i<26;i++){let s=new P(ot(-1,1),ot(-.7,1),ot(-1,1)).setLength(ot(1.2,3.2));Ce.add(t,s,i%3?ot(.03,.06):.16,i%3?0:.5,ot(.5,1),i%3?16777215:12577535,i%3?1:.5,i%3?1:0,1.2)}for(let i of e.froze)j.hp[i]>0&&Dt.damage(i,Math.max(Dt.P[i].dmg,.2))}if(n===2){Cm();for(let i=0;i<26;i++){let s=t.z+.3-i*.11;Ce.add(new P(t.x+ot(-.06,.06),t.y+ot(-.06,.06),s),new P(ot(-1.6,1.6),ot(-1,2),ot(-1,.5)),i%2?.03:.1,i%2?0:.25,ot(.25,.6),i%2?16765024:15261904,i%2?1:.6,i%2,4)}}if(n===3){Hf(),Fi=Math.max(Fi,.25),mn.position.copy(t),mn.color.set(16744496),mn.intensity=70;for(let i=0;i<24;i++)Ce.add(new P(t.x+ot(-.2,.2),ot(.1,Math.max(.3,t.y)),t.z+ot(-.2,.2)),new P(ot(-2.4,2.4),ot(.3,2.6),ot(-1.5,2.4)),i%2?.035:.16,i%2?0:.5,ot(.4,1),i%2?16760912:6968400,i%2?1:.5,i%2,2.5);if(navigator.vibrate)try{navigator.vibrate(70)}catch{}}}function r2(){let n=Gt,t=n.b.clone(),e=t.clone().sub(new P(...n.a)).setY(0).normalize();Gt=null,bn.visible=!1,Uo=.26;let i=j.left,s=0,r=wo(j,n.i,[t.x,t.y,t.z],n.tier,n.r,n.mega,n.spec);if(n.spec&&n.i>=0&&s2(n.spec,t,r),!U&&E.charge<Kn.need&&(E.charge=Math.min(Kn.need,E.charge+r.fallen.length),E.charge>=Kn.need&&(Tm(),E.megaSeen||(E.megaSeen=1,on("\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B \u0433\u043E\u0442\u043E\u0432\u0438\u0439: \u0446\u0456\u043B\u044C\u0442\u0435\u0441\u044F \u0432 \u043D\u0430\u0439\u043C\u0456\u0446\u043D\u0456\u0448\u0435")))),n.mega&&n.i>=0&&(Le=Math.max(Le,.22),Fi=Math.max(Fi,.25),Ot.punch=1,mn.position.copy(t),mn.color.set(16760928),mn.intensity=60,Oh(t,16765024,18)),Hm(Ce,t,E.trail),n.i<0)Li("soil",.7),Ur(t,"clay",4,.7),Le=Math.max(Le,.04);else{let o=j.parts[n.i].m;vs(o,r.broken.length>0,.75),Ur(t,o,r.broken.length?6:3,r.broken.length?1.1:.6),o==="metal"&&Oh(t,16765024,12),o==="crystal"&&Oh(t,13169919,14),o==="lamp"&&Oh(t,16752688,14);let a=1.2+n.tier*.16;r.broken.forEach(([c,h],f)=>{let u=Dt.P[c];if(j.parts[c].boom){u.live=!1;return}if(j.parts[c].heavy){Dt.drop(c,new P(0,-1,0),new P);return}let d=u.p.clone().sub(t).setLength(.8).addScaledVector(e,a);h==="\u0437\u0441\u0443\u0432"||u.mat==="wood"&&Math.random()<.5||u.mat==="cloth"?(d.y+=ot(1,2.4),d.x+=ot(-.8,.8),Dt.drop(c,d,new P(ot(-6,2),ot(-4,4),ot(-5,5)))):(u.live=!1,Dt.shatter(u,e,a)),f&&f<4&&vs(u.mat,!0,.4)}),r.hurt.forEach(([c])=>{Dt.damage(c,ke(1-j.hp[c]/j.max[c],.18,.95)),Dt.jolt(c)});for(let c of r.steps)for(let h of c.fall||c.broke)Dt.P[h].live=!1;let l=r.fallen.length;for(let c of r.steps)if(c.smash!==void 0){let h=j.parts[c.smash].p[1];s+=Math.min(.5,Math.sqrt(h/5.75)*.55),Ks(s,()=>i2(c)),s+=.2}else c.fall?(Ks(s,()=>n2(c.fall,t,i)),s+=.22):(Ks(s,()=>Jm(c)),s+=.15);if(r.rest.length&&(r.rest.forEach(c=>{Dt.P[c].live=!1}),s+=.3,Ks(s,()=>Lo("\u0420\u0435\u0448\u0442\u0430 \u0441\u0438\u043F\u043B\u0435\u0442\u044C\u0441\u044F",new P(0,1.6,t.z),"big")),r.rest.forEach(c=>{Ks(s,()=>{if(j.parts[c].boom)return Jm({boom:c,broke:[],hurt:[]});let h=Dt.P[c];vs(h.mat,!0,.6),Ur(h.p,h.mat,2,.9),Dt.shatter(h,new P(ot(-.4,.4),1,.3),1.8)}),s+=.07})),l>9&&l>Br&&(Br=l,Gh=s+.42),l>2&&Ks(Math.max(0,s-(r.rest.length?.5:.2)),()=>Lo(`\u041E\u0431\u0432\u0430\u043B \xD7${l}`,new P(t.x*.5,2.6,t.z),"big")),r.booms&&(E.boom=1),!(U&&(U.custom||U.goal||U.duel))){E.coins+=r.points;let c=E.stat;c.fell=(c.fell||0)+r.fallen.length,c.booms=(c.booms||0)+r.booms,c.smash=(c.smash||0)+(r.smash||0),c.chain=Math.max(c.chain||0,r.fallen.length),c.bigBoom=Math.max(c.bigBoom||0,r.booms),n.mega&&(c.mega=(c.mega||0)+1)}if(U&&U.duel){let c=r.broken.length+r.fallen.length;U.duel.pts[U.duel.turn]+=c,U.duel.turn=1-U.duel.turn,Pr=1,il=!1,c&&Lo("+"+c,t)}else r.points&&!(U&&U.goal)&&Lo("+"+r.points,t);r.points||Lo("\u0422\u0440\u0456\u0449\u0438\u043D\u0430",t,"cr"),Le=Math.max(Le,r.broken.length?.07:.03)}if(U||og(!1),hl()&&!E.tut&&(r.fallen.length>2||j.shots>3)&&(E.tut=1),!j.left||U&&j.shots>=U.shots||U&&U.goal&&1-j.left/j.parts.length>=U.goal/100-1e-9){gn=!0,ko.show(!1),ss(),Nr=[],qh(" "),U&&U.custom&&(E.stat.built=1),je();let o=j;if(U&&U.run&&!j.left){setTimeout(()=>j===o&&ng(),1500+s*1500);return}setTimeout(()=>j===o&&lg(),1900+s*1500);return}if(U&&U.siege!==void 0&&j.shots%Ja===0){let o=ld(j,rd(U.siege));o.length&&Ks(s+.95,()=>BM(o))}n.i>=0&&j.hp[n.i]<=0&&me===n.i?Ss(Pd(t)):Go(),ss(),je()}var Br=0,Gh=0,Fr=null;function o2(){ko.show(!1),We.render(ii,Oe),ko.show(le==="play"&&!gn&&me>=0);let n=We.domElement,t=720,e=540,i=document.createElement("canvas"),s=i.getContext("2d");if(i.width=t,i.height=e,!s)return;let r=(x,p,m)=>{let _=new P(x,p,m).project(Oe);return[(_.x+1)/2*n.width,(1-_.y)/2*n.height]},o=r(-3.5,1.5,-1.5)[0],a=r(3.5,1.5,-1.5)[0],l=r(0,1.55,-1.5)[1],c=Math.min(n.width,Math.max(60,(a-o)*1.08)),h=c*e/t;h>n.height&&(h=n.height,c=h*t/e);let f=ke((o+a)/2-c/2,0,n.width-c),u=ke(l-h*.52,0,n.height-h);s.drawImage(n,f,u,c,h,0,0,t,e);let d=s.createLinearGradient(0,e-150,0,e);d.addColorStop(0,"rgba(16,20,28,0)"),d.addColorStop(1,"rgba(16,20,28,.82)"),s.fillStyle=d,s.fillRect(0,e-150,t,150),s.lineJoin="round";let g=(x,p,m,_,M,y)=>{s.font=`400 ${p}px Dela, sans-serif`,s.textAlign=y,s.strokeStyle="#1d140c",s.lineWidth=p*.22,s.strokeText(x,m,_),s.fillStyle=M,s.fillText(x,m,_)};g(`\u041E\u0431\u0432\u0430\u043B \xD7${Br}`,54,28,e-32,"#ffc24a","left"),g("\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443",26,t-28,e-34,"#fff6e6","right"),Fr=i}function a2(){let n=z("pic");n.hidden=!Fr,Fr&&(z("picI").src=Fr.toDataURL("image/jpeg",.82),z("picT").textContent=`\u041D\u0430\u0439\u0431\u0456\u043B\u044C\u0448\u0438\u0439 \u043E\u0431\u0432\u0430\u043B: ${Br} ${Me(Br,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`)}var l2={built(n){vs(n.mat,!1,.6),Ur(n.p,n.mat,2,.6)},land(n,t){if(t>2.2&&(n.whole||Math.random()<.3)){let e=Math.min(1,t/7);vs(n.mat,e>.5,.28*e+.06),Ur(new P(n.p.x,.1,n.p.z),n.mat,n.whole?2:1,.8),n.whole&&t>4&&(Le=Math.max(Le,.05))}},splash(n,t){Pm();for(let e=0;e<7;e++)Ce.add(new P(n.x,Be.L.wy+.05,n.z),new P(ot(-1,1),ot(1.4,3.4),ot(-1,1)),.04+t*.1,.05,ot(.4,.7),15398650,.8,1,8)}};Be.onFlash=()=>wm();function zd(n){On+=n,de.uTime.value=On,de.uPulse.value=.5+.5*Math.sin(On*5),Fi=Math.max(0,Fi-n);let t=n*(Fi>0?.38:1);Uo=Math.max(0,Uo-n),Le=gi(Le,0,5,n),Ot.punch=gi(Ot.punch,0,1.6,n),mn.intensity=gi(mn.intensity,0,16,n),Kt.t+=n;let e=Kt.d,i=Kt.t,s=i<1.2;if(e.to){let g=i<.13?Math.pow(i/.13,1.6):i<.4?1:1-ke((i-.4)/.55,0,1);Kt.arm.rotation.x=e.from+(e.to-e.from)*g*g*(3-2*g)}else{let g=i<.05?i/.05:Math.exp(-(i-.05)*7),x=(e.kick||e.recoil||.1)*g;e.pivot?Kt.arm.position.z=e.pivot[2]+x:Kt.body.position.z=x,Kt.body.rotation.x=g*.03,e.spin&&(Kt.arm.rotation.z=On*.5)}if(!Gt&&!No.visible&&i>.42&&(No.visible=!0),le==="shop"){if(Nd&&On-$m>.02){$m=On;let g=On*2.6,x=ni[0]??E.trail;Fe.set(Math.cos(g)*.95,1.25+Math.sin(g*1.5)*.45,pi+Math.sin(g)*.95),Qs[x].f(Ce,Fe,On,3)}Kt.group.rotation.y+=n*.5,s=s||kn<2}else{let g=-Math.atan2(Ee.x,pi-Ee.z)-.05;Kt.group.rotation.y=gi(((Kt.group.rotation.y+Math.PI)%Ji+Ji)%Ji-Math.PI,g,7,n),Math.abs(Kt.group.rotation.y-g)>.004&&(s=!0)}if(Gt){if(Gt.t+=n,!Gt.a&&Gt.t>=0&&(Kt.group.updateMatrixWorld(!0),cg()),Gt.a){let g=Math.min(1,Gt.t/Gt.T);Gt.tier===5&&(g=g*g*(3-2*g)),Gt.tier===6&&(g=g*g);let x=[Gt.b.x,Gt.b.y,Gt.b.z];Zm(g,x),Fe.set(...xi),Zm(Math.min(1,g+.02),x),Gt.spec&&(Qs[[0,4,1,5][Gt.spec]].f(Ce,Fe,On,3),bn.scale.setScalar([0,1.5,1.2,g>.5?3:1.4][Gt.spec])),bn.position.copy(Fe);let p=Fo(),m=Math.floor(p/5);if(p>3&&p<8||m>2?(g<.98&&bn.lookAt(Fe.x*2-xi[0],Fe.y*2-xi[1],Fe.z*2-xi[2]),m>2&&bn.rotateZ(On*6)):bn.rotation.set(Gt.t*7,Gt.t*4,Gt.t*3),Gt.mega)for(let _=0;_<2;_++)Ce.add(Fe,new P(ot(-.4,.4),ot(-.3,.4),ot(-.3,.4)),_?.03:.16,_?0:-.1,ot(.3,.55),_?16773312:16756800,.9,1,1);(kn<4||E.trail)&&Qs[E.trail].f(Ce,Fe,On,m),s=!0,g>=1&&r2()}}else kr&&le==="play"&&Uo<=0&&!Vr()&&Ho();if(U&&U.duel&&VM(n),Dr.length){let g=[];Dr=Dr.filter(x=>(x.t-=t)>0||(g.push(x),!1)),g.forEach(x=>x.fn()),s=!0}let r=Math.min(3,Math.ceil(t/.017));if(Dt.active||Dt.jolts)for(let g=0;g<r;g++)Dt.step(t/r,l2);(Dt.active||s)&&(_d=!0),_d&&(kn<1||++c2%2===0)&&(We.shadowMap.needsUpdate=!0,_d=!1),Ce.update(t),Be.update(n),Ot.yaw=gi(Ot.yaw,Ot.ty,7,n),Ot.pitch=gi(Ot.pitch,Ot.tp,7,n),Ot.zoom=gi(Ot.zoom,Ot.tz,7,n),Ot.shop=gi(Ot.shop,le==="shop"?1:0,5,n);let o=le==="title"?Math.sin(On*.22)*.2:0;Bh=gi(Bh,gn&&le==="play"?1:0,gn?.9:4,n);let a=Ot.yaw>0?-1:1,l=Ot.yaw+o+.06+Bh*.42*a,c=ke(.235+Ot.pitch,.06,1.15),h=(Oe.aspect<1?13.7:15)*Ot.zoom*(1-Bh*.14)*(1-Ot.punch*.06)*(le==="build"&&Oe.aspect<1?1+1.1*(1-Ge.f):1),f=Oe.aspect<1;if(el.set(0,f?1.12:.95,f?-.55:-.2),le==="title"&&(el.y=f?1.9:1.2),Ms.set(Math.sin(l)*Math.cos(c)*h,Math.sin(c)*h,Math.cos(l)*Math.cos(c)*h).add(el),Ge.x=gi(Ge.x,Ge.tx,6,n),Ge.y=gi(Ge.y,Ge.ty,6,n),Ge.f=gi(Ge.f,Ge.tf,6,n),Math.abs(Ge.x)+Math.abs(Ge.y)>.5?Oe.setViewOffset(innerWidth,innerHeight,Ge.x,Ge.y,innerWidth,innerHeight):Oe.view&&Oe.clearViewOffset(),Ot.shop>.002){let g=Ot.shop,x=ke(1.25/(Math.tan(Oe.fov*Math.PI/360)*Ge.f),4,11);Wm.set(.36*x,.95+.3*x,pi+.88*x),Xm.set(0,.86,pi),Ms.lerp(Wm,g),el.lerp(Xm,g)}let u=Be.ground(ke(Ms.x,-20,20),Ms.z)+.7;Ms.y<u&&(Ms.y=u),Le>.002&&(Ms.x+=Math.sin(On*71)*Le*.5,Ms.y+=Math.sin(On*83+1)*Le*.5),Oe.position.copy(Ms),Oe.lookAt(el);let d=le==="play"&&!Gt&&!gn&&Ot.shop<.1;if(ko.show(d),d){Kt.socket.getWorldPosition(Fe);let g=[Fe.x,Fe.y,Fe.z],x=[Ee.x,Ee.y,Ee.z],p=ll()[1],m=Or();ko.set((_,M)=>bh(g,x,_,m,p,M),Ee,On)}Be.sky.position.copy(Oe.position),We.render(ii,Oe),Gh>0&&(Gh-=t)<=0&&o2()}var Bh=0,Hh=0,_d=!1,c2=0,jm=0;function hg(n){if(requestAnimationFrame(hg),window.__manual)return;let t=n-Hh,e=Gt||Dt.active||Dr.length||bs.size||kr||gn||Math.abs(Ot.yaw-Ot.ty)+Math.abs(Ot.pitch-Ot.tp)+Math.abs(Ot.zoom-Ot.tz)>.004,i=Do>1&&vd>700;if(e&&(vd=0),t<(le==="play"&&(e||!i)||le==="build"||Dt.active?9.5:24))return;vd+=t,Hh=n;let s=Math.min(.05,t/1e3);if(zd(s),le!=="play"||t>300||document.hidden||i&&!e||(gd+=t,++xd<(Do?70:45)))return;let r=gd/xd;if(gd=xd=0,sl=Math.round(1e3/r),!ol){if(r<21){Sd=0,Do++;return}Do=0,!(++Sd<(nl?1:2))&&(nl||(nl=r,jm=kn),kn<Md.length-1?al(kn+(r>42&&kn<3?2:1),1):(Do=9,r>nl*.9&&al(Math.max(jm,2),1),ol=!0))}}function ug(){if(!matchMedia("(pointer:coarse)").matches)return 0;let n="";try{let t=We.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER))}catch{}return/Mali-(T|4|G3|G5[127])|PowerVR|Adreno \(TM\) ([345]\d\d|6[01]\d)/.test(n)||navigator.deviceMemory<=3?3:1}var Do=0,vd=0,Sd=0,sl=0,ul=0,fl=[["\u0430\u0432\u0442\u043E",-1],["\u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0430",0],["\u0441\u0435\u0440\u0435\u0434\u043D\u044F",2],["\u043B\u0435\u0433\u043A\u0430",4]];function fg(){z("gfx").textContent=`\u0413\u0440\u0430\u0444\u0456\u043A\u0430: ${fl[ul][0]}`+(sl?`, \u0437\u0430\u0440\u0430\u0437 ${sl} ${Me(sl,"\u043A\u0430\u0434\u0440","\u043A\u0430\u0434\u0440\u0438","\u043A\u0430\u0434\u0440\u0456\u0432")} \u0437\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443`:"")}function h2(n){ul=n;let t=fl[n][1];ol=t>=0,nl=Sd=Do=0,al(t<0?ug():t,1)}z("gfx").onclick=()=>{h2((ul+1)%fl.length),sl=0;try{localStorage.setItem("obval.gfx",ul)}catch{}fg()};var bs=new Map,Oo=new ya,Wh=new Ut,rl=null;function dg(n,t){Wh.set(n/innerWidth*2-1,1-t/innerHeight*2),Oo.setFromCamera(Wh,Oe);let e=Oo.ray.origin,i=Oo.ray.direction,s=Dt.pick(e,i);if(s){s.i!==me?(Ss(s.i,s.at),E.tut===1&&j.next>1&&(E.tut=2,ss())):Ee.copy(s.at);return}let r=2;for(;r<60;r+=.15){let o=e.x+i.x*r,a=e.y+i.y*r,l=e.z+i.z*r;if(a<Be.ground(o,l)+.02)break}r<40&&(Ee.copy(e).addScaledVector(i,r),Ee.x=ke(Ee.x,-4.5,4.5),Ee.z=ke(Ee.z,-5,1.6),Ee.y=Be.ground(Ee.x,Ee.z)+.04,me=-1,Go())}var tr=z("c");tr.addEventListener("pointerdown",n=>{le==="build"&&!bs.size&&!n.button&&QM(n.clientX,n.clientY),!(le!=="play"&&le!=="build")&&(tr.setPointerCapture&&tr.setPointerCapture(n.pointerId),bs.set(n.pointerId,[n.clientX,n.clientY,n.button]),rl=null,le==="play"&&bs.size===1&&!n.button&&!Gt&&!gn&&!Vr()&&dg(n.clientX,n.clientY))});tr.addEventListener("pointermove",n=>{let t=bs.get(n.pointerId);if(!t||le!=="play"&&le!=="build")return;let e=n.clientX-t[0],i=n.clientY-t[1];if(t[0]=n.clientX,t[1]=n.clientY,bs.size>1||t[2]){let s=bs.size;if(Ot.ty=ke(Ot.ty-e*.006/s,-1.1,1.1),Ot.tp=ke(Ot.tp+i*.004/s,-.12,.8),s>1){let[r,o]=[...bs.values()],a=Math.hypot(r[0]-o[0],r[1]-o[1]);rl&&(Ot.tz=ke(Ot.tz*rl/a,.55,1.25)),rl=a}}else le==="build"?Ot.ty=ke(Ot.ty-e*.006,-1.1,1.1):!Gt&&!gn&&!Vr()&&dg(n.clientX,n.clientY)});for(let n of["pointerup","pointercancel"])tr.addEventListener(n,t=>{bs.delete(t.pointerId),rl=null});tr.addEventListener("contextmenu",n=>n.preventDefault());tr.addEventListener("wheel",n=>{le==="play"&&(Ot.tz=ke(Ot.tz*(1+n.deltaY*8e-4),.55,1.25))},{passive:!0});var Bo=z("fire");Bo.addEventListener("pointerdown",n=>{n.preventDefault(),Bo.setPointerCapture&&Bo.setPointerCapture(n.pointerId),kr=!0,Ho()});for(let n of["pointerup","pointercancel","lostpointercapture"])Bo.addEventListener(n,()=>{kr=!1});Bo.addEventListener("click",n=>{n.detail===0&&Ho()});var Qm=-1;z("find").onclick=()=>{if(Gt||gn||Vr())return;let n=j.parts.length;for(let t=1;t<=n;t++){let e=(Qm+t+n)%n;if(j.hp[e]>0){Qm=e,Ss(e);return}}};var yd=0;z("cam").onclick=()=>{yd=(yd+1)%4,[Ot.ty,Ot.tp,Ot.tz]=[[0,0,1],[.75,.12,.92],[-.75,.12,.92],[0,.62,.9]][yd]};z("shopB").onclick=()=>{Gt||Ud("shop")};z("mapB").onclick=()=>{Gt||Ud("maps")};z("snd").onclick=()=>{E.sound?E.music?(E.music=!1,on("\u0411\u0435\u0437 \u043C\u0443\u0437\u0438\u043A\u0438")):(E.sound=!1,on("\u0422\u0438\u0448\u0430")):(E.sound=E.music=!0,on("\u0417\u0432\u0443\u043A \u0456 \u043C\u0443\u0437\u0438\u043A\u0430")),Di(),Gf(!E.sound),qf(E.music),ss(),je()};document.querySelectorAll("[data-close]").forEach(n=>n.onclick=()=>Zt(ns));z("take").onclick=()=>{E.model=Xn,je(),Zt("play")};z("go").onclick=()=>{Di(),Zt("play")};z("go2").onclick=()=>{Di(),Ud("maps")};z("again").onclick=()=>{U?ig():is(E.loc,!0),Zt("play")};for(let n of["goDay","dayM"])z(n).onclick=()=>{Di(),(!U||gn||U.key!==Er()||U.custom||U.goal||U.duel)&&Id(),Zt("play")};z("pic").onclick=()=>{let n=Br;Fr&&Fr.toBlob(async t=>{let e=new File([t],"obval.jpg",{type:"image/jpeg"}),i={files:[e],text:`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443: \u043E\u0431\u0432\u0430\u043B \u043D\u0430 ${n} ${Me(n,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}. ${location.origin+location.pathname}`};try{if(navigator.canShare&&navigator.canShare(i))await navigator.share(i);else{let s=document.createElement("a"),r=URL.createObjectURL(t);s.href=r,s.download="obval.jpg",s.click(),setTimeout(()=>URL.revokeObjectURL(r),5e3),on("\u0417\u043D\u0456\u043C\u043E\u043A \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E")}}catch{}},"image/jpeg",.9)};z("share").onclick=async()=>{if(U.puz!==void 0){dl(U.puz,!0),Zt("play");return}let n=U.custom,t=U.run?`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443, \xAB\u041B\u0430\u0432\u0438\u043D\u0430\xBB: ${Je.k-1} ${Me(Je.k-1,"\u0441\u043F\u043E\u0440\u0443\u0434\u0430","\u0441\u043F\u043E\u0440\u0443\u0434\u0438","\u0441\u043F\u043E\u0440\u0443\u0434")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C. \u0410 \u0441\u043A\u0456\u043B\u044C\u043A\u0438 \u0441\u043A\u043B\u0430\u0434\u0435\u0442\u0435 \u0432\u0438?`:n?`\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432 \xAB\u041B\u0456\u043D\u0456\u0457 \u043E\u0431\u0432\u0430\u043B\u0443\xBB: \u043C\u0456\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 ${U.best}% \u0437\u0430 ${U.shots} ${Me(U.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. \u0410 \u0432\u0430\u0448?`:`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443, \u0441\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F ${Ld(U.key)}: ${E.day.f}% ${"\u2605".repeat(E.day.s)}`,e=location.origin+location.pathname+(n?"#s="+U.code:"");try{navigator.share?await navigator.share({text:t,url:e}):(await navigator.clipboard.writeText(`${t} ${e}`),on("\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E"))}catch{}};z("wAgain").onclick=()=>{U?ig():is(E.loc,!0),Zt("play")};z("wNext").onclick=()=>{if(U&&U.siege!==void 0){let n=E.best.findIndex((t,e)=>t&&!E.sg[e]);n>=0&&1-j.left/j.parts.length>=U.goal/100-1e-9?(Xh(n),Zt("play")):(cl="sg",ns="play",Zt("puzz"));return}if(U&&U.puz!==void 0){j&&Math.floor((1-j.left/j.parts.length)*100+1e-6)>=U.goal&&zo()<Fn.length?(dl(NM()),Zt("play")):(cl="puz",ns="play",Zt("puzz"));return}if(U&&U.custom){let n=U.friend;ns="play",kd(n?"":U.code);return}if(U){is(E.loc),Zt("play");return}E.loc+1<Ze.length?(is(E.loc+1,!0),Zt("play")):(ns="play",is(E.loc,!0),Zt("maps"))};addEventListener("keydown",n=>{n.key==="Escape"&&(le==="shop"||le==="maps"||le==="puzz"||le==="modes")&&Zt(ns),n.key==="Escape"&&le==="medals"&&Zt("maps"),n.code==="Space"&&le==="play"&&document.activeElement!==Bo&&(n.preventDefault(),Ho())});addEventListener("resize",()=>{Td(),Vh()});document.addEventListener("visibilitychange",()=>{bm(document.hidden),kr=!1,Hh=performance.now(),document.hidden&&je()});tr.addEventListener("webglcontextlost",n=>{n.preventDefault(),z("msg").textContent="\u0415\u043A\u0440\u0430\u043D \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0432\u0441\u044F. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443, \u043F\u043E\u0441\u0442\u0443\u043F \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E.",document.body.classList.remove("ready"),z("ui").hidden=!0});LM();Gf(!E.sound);qf(E.music);var pg=new URLSearchParams(location.search);kn=+(pg.get("q")??localStorage.getItem("obval.q2")??ug())||0;if(pg.has("q"))ol=!0;else{let n=+localStorage.getItem("obval.gfx")||0;n>0&&n<fl.length&&(ul=n,ol=!0,kn=fl[n][1])}is(E.loc);si(E.model);z("go").textContent=E.best.some(n=>n)||j.shots?"\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438":"\u0413\u0440\u0430\u0442\u0438";Zt("title");function mg(){let n=/^#s=(\w{24})$/.exec(location.hash);n&&Cr(n[1])&&(history.replaceState(null,"",location.pathname+location.search),Ed(n[1])&&(U.friend=!0,Zt("title"),z("go").textContent="\u041F\u0440\u0438\u0439\u043D\u044F\u0442\u0438 \u0432\u0438\u043A\u043B\u0438\u043A",z("tText").textContent=`\u0412\u0430\u043C \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043B\u0438 \u0441\u043F\u043E\u0440\u0443\u0434\u0443: ${j.parts.length} \u0434\u0435\u0442\u0430\u043B\u0435\u0439, ${U.shots} ${Me(U.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. \u0417\u043C\u043E\u0436\u0435\u0442\u0435 \u0441\u043A\u043B\u0430\u0441\u0442\u0438 \u0457\u0457 \u0432\u0441\u044E?`))}document.fonts&&document.fonts.load("400 20px Dela","\xD70123456789").catch(()=>{});mg();addEventListener("hashchange",mg);Td();zd(.016);document.body.classList.add("ready");requestAnimationFrame(n=>{Hh=n,hg(n)});window.OBVAL={st:E,openDuel:Rd,DU:pd,openSiege:Xh,SG:cd,openPuz:dl,PUZ:Fn,openRun:Cd,get run(){return Je},openDay:Id,openBuilder:kd,C:ed,get cfg(){return Bn},get cell(){return Ui},get day(){return U},R:Pf,frame:zd,openLoc:is,setGun:si,go:Zt,fire:Ho,aimPart:Ss,view:Ot,stage:Dt,setQ:al,ren:We,scene:ii,cam:Oe,world:Be,get B(){return j},get fly(){return Gt},get done(){return gn},get mode(){return le},get target(){return me},get q(){return kn}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
