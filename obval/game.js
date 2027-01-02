(()=>{var Xm=Object.defineProperty;var bd=(n,t)=>{for(var e in t)Xm(n,e,{get:t[e],enumerable:!0})};var tp=0,du=1,ep=2;var ir=1,np=2,Kr=3,Bs=0,pn=1,ci=2,sr=0,ks=1,oa=2,pu=3,mu=4,ip=5;var rr=100,sp=101,rp=102,op=103,ap=104,lp=200,cp=201,hp=202,up=203,gu=204,xu=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,_p=212,vp=213,yp=214,Pl=0,Ll=1,Dl=2,Gr=3,Nl=4,Ul=5,Fl=6,Ol=7,ac=0,Mp=1,Sp=2,Wi=0,_u=1,vu=2,yu=3,aa=4,Mu=5,Su=6,bu=7;var wu=300,fs=301,zs=302,la=303,ca=304,As=1e3,Bi=1001,Bl=1002,Re=1003,lc=1004;var Tu=1005;var je=1006,bp=1007;var Ti=1008;var kn=1009,Au=1010,Eu=1011,to=1012,cc=1013,Ai=1014,jn=1015,Ei=1016,hc=1017,uc=1018,or=1020,Ru=35902,Cu=35899,Iu=1021,Pu=1022,Cn=1023,zi=1026,Xi=1027,fc=1028,dc=1029,Vs=1030,pc=1031;var mc=1033,ha=33776,ua=33777,fa=33778,da=33779,gc=35840,xc=35841,_c=35842,vc=35843,yc=36196,Mc=37492,Sc=37496,bc=37488,wc=37489,pa=37490,Tc=37491,Ac=37808,Ec=37809,Rc=37810,Cc=37811,Ic=37812,Pc=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,Oc=37819,Bc=37820,kc=37821,zc=36492,Vc=36494,Gc=36495,Hc=36283,Wc=36284,ma=36285,Xc=36286;var Fo=2300,kl=2301,Cl=2302,su=2303,ru=2400,ou=2401,au=2402;var wp=3200;var qc=0,Tp=1,ds="",$n="srgb",Oo="srgb-linear",Bo="linear",fe="srgb";var Il=7680;var Ap=519,Ep=512,Rp=513,Cp=514,Lu=515,Ip=516,Pp=517,Du=518,Nu=519,Lp=35044,eo=35048;var Uu="300 es",ai=2e3,Hr=2001;function qm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ym.Float16Array=Float16Array);function $m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dp(){let n=ko("canvas");return n.style.display="block",n}var wd={},Wr=null;function Fu(...n){let t="THREE."+n.shift();Wr?Wr("log",t,...n):console.log(t,...n)}function Np(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=Np(n);let t="THREE."+n.shift();if(Wr)Wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=Np(n);let t="THREE."+n.shift();if(Wr)Wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ki(...n){let t=n.join(" ");t in wd||(wd[t]=!0,Ht(...n))}function Up(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Fp={[Pl]:Pl,[Dl]:Fl,[Nl]:Nl,[Gr]:Ul,[Ll]:Ll,[Fl]:Dl,[Ol]:Ol,[Ul]:Gr},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nh=Math.PI/180,zl=180/Math.PI;function ga(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Zm(n,t){return(n%t+t)%t}function Uh(n,t,e){return(1-e)*n+e*t}function Yc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ou(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Gu=class Gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var Nt=Gu,on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*x;p<0&&(u=-u,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);m=Math.sin(m*_)/M,a=Math.sin(a*_)/M,l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+x*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var P=Hu,Fh=new P,Td=new on,Wu=class Wu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],_=s[1],M=s[4],y=s[7],A=s[2],S=s[5],v=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*p+a*M+l*S,r[6]=o*m+a*y+l*v,r[1]=c*x+h*_+f*A,r[4]=c*p+h*M+f*S,r[7]=c*m+h*y+f*v,r[2]=u*x+d*_+g*A,r[5]=u*p+d*M+g*S,r[8]=u*m+d*y+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var Wt=Wu,Oh=new Wt,Ad=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){let n={enabled:!0,workingColorSpace:Oo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oo]:{primaries:t,whitePoint:i,transfer:Bo,toXYZ:Ad,fromXYZ:Ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Ad,fromXYZ:Ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),n}var re=Qm();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Er,Vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Er===void 0&&(Er=ko("canvas")),Er.width=t.width,Er.height=t.height;let s=Er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ga(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bh(s[o].image)):r.push(Bh(s[o]))}else r=Bh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var tg=0,kh=new P,Bn=class n extends Vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=je,o=Ti,a=Cn,l=kn,c=n.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ga(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=wu;Bn.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,A=(m+1)/2,S=(h+u)/4,v=(f+x)/4,w=(g+p)/4;return M>y&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=v/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var me=Xu,Gl=class extends Vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zo=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eg,t,ng)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ss.crossVectors(i,qn),Ss.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ss.crossVectors(i,qn)),Ss.normalize(),il.crossVectors(qn,Ss),s[0]=Ss.x,s[4]=il.x,s[8]=qn.x,s[1]=Ss.y,s[5]=il.y,s[9]=qn.y,s[2]=Ss.z,s[6]=il.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],M=i[7],y=i[11],A=i[15],S=s[0],v=s[4],w=s[8],I=s[12],R=s[1],D=s[5],F=s[9],N=s[13],O=s[2],k=s[6],Z=s[10],W=s[14],tt=s[3],Y=s[7],et=s[11],xt=s[15];return r[0]=o*S+a*R+l*O+c*tt,r[4]=o*v+a*D+l*k+c*Y,r[8]=o*w+a*F+l*Z+c*et,r[12]=o*I+a*N+l*W+c*xt,r[1]=h*S+f*R+u*O+d*tt,r[5]=h*v+f*D+u*k+d*Y,r[9]=h*w+f*F+u*Z+d*et,r[13]=h*I+f*N+u*W+d*xt,r[2]=g*S+x*R+p*O+m*tt,r[6]=g*v+x*D+p*k+m*Y,r[10]=g*w+x*F+p*Z+m*et,r[14]=g*I+x*N+p*W+m*xt,r[3]=_*S+M*R+y*O+A*tt,r[7]=_*v+M*D+y*k+A*Y,r[11]=_*w+M*F+y*Z+A*et,r[15]=_*I+M*N+y*W+A*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],_=l*d-c*u,M=a*d-c*f,y=a*u-l*f,A=o*d-c*h,S=o*u-l*h,v=o*f-a*h;return e*(x*_-p*M+m*y)-i*(g*_-p*A+m*S)+s*(g*M-x*A+m*v)-r*(g*y-x*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=e*a-i*o,M=e*l-s*o,y=e*c-r*o,A=i*l-s*a,S=i*c-r*a,v=s*c-r*l,w=h*x-f*g,I=h*p-u*g,R=h*m-d*g,D=f*p-u*x,F=f*m-d*x,N=u*m-d*p,O=_*N-M*F+y*D+A*R-S*I+v*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return t[0]=(a*N-l*F+c*D)*k,t[1]=(s*F-i*N-r*D)*k,t[2]=(x*v-p*S+m*A)*k,t[3]=(u*S-f*v-d*A)*k,t[4]=(l*R-o*N-c*I)*k,t[5]=(e*N-s*R+r*I)*k,t[6]=(p*y-g*v-m*M)*k,t[7]=(h*v-u*y+d*M)*k,t[8]=(o*F-a*R+c*w)*k,t[9]=(i*R-e*F-r*w)*k,t[10]=(g*S-x*y+m*_)*k,t[11]=(f*y-h*S-d*_)*k,t[12]=(a*I-o*D-l*w)*k,t[13]=(e*D-i*I+s*w)*k,t[14]=(x*M-g*A-p*_)*k,t[15]=(h*A-f*M+u*_)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,p=o*f,m=a*f,_=l*c,M=l*h,y=l*f,A=i.x,S=i.y,v=i.z;return s[0]=(1-(x+m))*A,s[1]=(d+y)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+M)*v,s[9]=(p-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Rr.set(s[0],s[1],s[2]).length(),a=Rr.set(s[4],s[5],s[6]).length(),l=Rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,f=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ai,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Hr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ai,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ai)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Hr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};oc.prototype.isMatrix4=!0;var Kt=oc,Rr=new P,vi=new Kt,eg=new P(0,0,0),ng=new P(1,1,1),Ss=new P,il=new P,qn=new P,Rd=new Kt,Cd=new on,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ig=0,Id=new P,Cr=new on,is=new Kt,sl=new P,Io=new P,sg=new P,rg=new on,Pd=new P(1,0,0),Ld=new P(0,1,0),Dd=new P(0,0,1),Nd={type:"added"},og={type:"removed"},Ir={type:"childadded",child:null},zh={type:"childremoved",child:null},Vh=!0,Gh=!0,an=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new dn,i=new on,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Wt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Gh,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Dd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sl.copy(t):sl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Io,sl,this.up):is.lookAt(sl,Io,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(is),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(og),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,rg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh=t}};an.DEFAULT_UP=new P(0,1,0);var rn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},ag={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Hh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=Zm(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hh(o,r,t+1/3),this.g=Hh(o,r,t),this.b=Hh(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){let i=Op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return re.workingToColorSpace(Sn.copy(this),t),Math.round(ee(Sn.r*255,0,255))*65536+Math.round(ee(Sn.g*255,0,255))*256+Math.round(ee(Sn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=$n){re.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Qs),yi.s===0&&(yi.h=Qs.h),Qs.s===0&&(Qs.h=yi.h);let i=Uh(yi.h,Qs.h,e),s=Uh(yi.s,Qs.s,e),r=Uh(yi.l,Qs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ct;Ct.NAMES=Op;var Vo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Go=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new P,ss=new P,Wh=new P,rs=new P,Pr=new P,Lr=new P,Ud=new P,Xh=new P,qh=new P,Yh=new P,$h=new me,Zh=new me,Jh=new me,Ho=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),ss.subVectors(i,e),Wh.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(ss),l=Mi.dot(Wh),c=ss.dot(ss),h=ss.dot(Wh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return $h.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),$h.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($h,r.x),o.addScaledVector(Zh,r.y),o.addScaledVector(Jh,r.z),o}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),ss.subVectors(t,e),Mi.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Mi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,i),Lr.subVectors(r,i),Xh.subVectors(t,i);let l=Pr.dot(Xh),c=Lr.dot(Xh);if(l<=0&&c<=0)return e.copy(i);qh.subVectors(t,s);let h=Pr.dot(qh),f=Lr.dot(qh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Pr,o);Yh.subVectors(t,r);let d=Pr.dot(Yh),g=Lr.dot(Yh);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Lr,a);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Ud.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Ud,a);let m=1/(p+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Po),ol.subVectors(this.max,Po),Dr.subVectors(t.a,Po),Nr.subVectors(t.b,Po),Ur.subVectors(t.c,Po),!jh(lg,Dr,Nr,Ur,ol)))return!1;bs.subVectors(Nr,Dr),ws.subVectors(Ur,Nr),Ks.subVectors(Dr,Ur);let e=[0,-bs.z,bs.y,0,-ws.z,ws.y,0,-Ks.z,Ks.y,bs.z,0,-bs.x,ws.z,0,-ws.x,Ks.z,0,-Ks.x,-bs.y,bs.x,0,-ws.y,ws.x,0,-Ks.y,Ks.x,0];return jh(e,Dr,Nr,Ur,ol)?(al.crossVectors(bs,ws),e=[al.x,al.y,al.z],jh(e,Dr,Nr,Ur,ol)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new P,new P,new P,new P,new P,new P,new P,new P],Si=new P,rl=new Gi,Dr=new P,Nr=new P,Ur=new P,bs=new P,ws=new P,Ks=new P,Po=new P,ol=new P,al=new P,tr=new P,lg=[1,0,0,0,1,0,0,0,1];function jh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new P,ll=new Nt,cg=0,Rn=class extends Vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lp,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?Ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jm(t,this.array)}};var Wo=class extends Rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xo=class extends Rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},hg=new Gi,Lo=new P,Qh=new P,Es=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Qh)),this.expandByPoint(Lo.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ug=0,oi=new Kt,Kh=new an,Fr=new P,Yn=new Gi,Do=new Gi,Fi=new P,cl=new P,hl=new P,Be=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qm(t)?Xo:Wo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(cl.addVectors(this.boundingBox.min,Yn.min),hl.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(cl),this.boundingBox.expandByPoint(hl)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(cl.addVectors(Yn.min,Do.min),hl.addVectors(Yn.max,Do.max),Yn.expandByPoint(cl),Yn.expandByPoint(hl)):(Yn.expandByPoint(Do.min),Yn.expandByPoint(Do.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fi.fromBufferAttribute(a,c),l&&(Fr.fromBufferAttribute(t,c),Fi.add(Fr)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new P,l[I]=new P;let h=new P,f=new P,u=new P,d=new Nt,g=new Nt,x=new Nt,p=new P,m=new P;function _(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),x.sub(d);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(F),a[I].add(p),a[R].add(p),a[D].add(p),l[I].add(m),l[R].add(m),l[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,R=M.length;I<R;++I){let D=M[I],F=D.start,N=D.count;for(let O=F,k=Math.min(t.count,F+N);O<k;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new P,A=new P,S=new P,v=new P;function w(I){S.fromBufferAttribute(s,I),v.copy(S);let R=a[I];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,R);let F=A.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,F)}for(let I=0,R=i.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fi.fromBufferAttribute(t,e),Fi.normalize(),t.setXYZ(e,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Rn(u,h,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tu=new P,fg=new P,dg=new Wt,bi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=tu.subVectors(i,e).cross(fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dg.getNormalMatrix(t),s=this.coplanarPoint(tu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pg=0,Rs=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=ks,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new P,eu=new P,ul=new P,fl=new P,qo=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){eu.copy(t).add(e).multiplyScalar(.5),ul.copy(e).sub(t).normalize(),fl.copy(this.origin).sub(eu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ul),a=fl.dot(this.direction),l=-fl.dot(ul),c=fl.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(eu).addScaledVector(ul,u),d}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=i.x-o.x,_=i.y-o.y,M=i.z-o.z,y=Math.abs(l),A=Math.abs(c),S=Math.abs(h),v,w,I,R,D,F,N,O,k,Z,W,tt;if(y>=A&&y>=S?(I=l,F=f,k=g,tt=m,l>=0?(v=c,w=h,R=u,D=d,N=x,O=p,Z=_,W=M):(v=h,w=c,R=d,D=u,N=p,O=x,Z=M,W=_)):A>=S?(I=c,F=u,k=x,tt=_,c>=0?(v=h,w=l,R=d,D=f,N=p,O=g,Z=M,W=m):(v=l,w=h,R=f,D=d,N=g,O=p,Z=m,W=M)):(I=h,F=d,k=p,tt=M,h>=0?(v=l,w=c,R=f,D=u,N=g,O=x,Z=m,W=_):(v=c,w=l,R=u,D=f,N=x,O=g,Z=_,W=m)),I===0)return null;let Y=v/I,et=w/I,xt=1/I,wt=R-Y*F,at=D-et*F,H=N-Y*k,lt=O-et*k,bt=Z-Y*tt,Ut=W-et*tt,_t=bt*lt-Ut*H,Yt=wt*Ut-at*bt,Ge=H*at-lt*wt;if(s){if(_t<0||Yt<0||Ge<0)return null}else if((_t<0||Yt<0||Ge<0)&&(_t>0||Yt>0||Ge>0))return null;let kt=_t+Yt+Ge;if(kt===0)return null;let pe=xt*(_t*F+Yt*k+Ge*tt);return(kt>0?pe<0:pe>0)?null:this.at(pe/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cs=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fd=new Kt,er=new qo,dl=new Es,Od=new P,pl=new P,ml=new P,gl=new P,Bd=new P,kd=new P,zd=new P,xl=new Nt,_l=new Nt,vl=new Nt,nu=new me,yl=new me,Vd=new P,Ml=new P,Te=class extends an{constructor(t=new Be,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){yl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(nu.fromBufferAttribute(o[c],e),a?yl.addScaledVector(nu,f):yl.addScaledVector(nu.sub(i),f))}i.add(yl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(dl.containsPoint(er.origin)===!1&&(er.intersectSphere(dl,Od)===null||er.origin.distanceToSquared(Od)>(t.far-t.near)**2))&&(Fd.copy(r).invert(),er.copy(t.ray).applyMatrix4(Fd),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,A=M;y<A;y+=3){let S=a.getX(y),v=a.getX(y+1),w=a.getX(y+2);s=Sl(this,m,t,i,c,h,f,S,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=Sl(this,o,t,i,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,A=M;y<A;y+=3){let S=y,v=y+1,w=y+2;s=Sl(this,m,t,i,c,h,f,S,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,M=p+1,y=p+2;s=Sl(this,o,t,i,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function mg(n,t,e,i,s,r,o,a){let l;if(t.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Bs,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ml);return c<e.near||c>e.far?null:{distance:c,point:Ml.clone(),object:n}}function Sl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,pl),n.getVertexAttribute("position",l,ml),n.getVertexAttribute("position",c,gl);let h=mg(n,t,e,i,pl,ml,gl,Vd);if(h){let f=new P;Ho.getBarycoord(Vd,pl,ml,gl,f),s&&(n.getVertexAttribute("uv",a,xl),n.getVertexAttribute("uv",l,_l),n.getVertexAttribute("uv",c,vl),h.uv=new Nt().addScaledVector(xl,f.x).addScaledVector(_l,f.y).addScaledVector(vl,f.z)),r&&(n.getVertexAttribute("uv1",a,xl),n.getVertexAttribute("uv1",l,_l),n.getVertexAttribute("uv1",c,vl),h.uv1=new Nt().addScaledVector(xl,f.x).addScaledVector(_l,f.y).addScaledVector(vl,f.z)),o&&(n.getVertexAttribute("normal",a,Bd),n.getVertexAttribute("normal",l,kd),n.getVertexAttribute("normal",c,zd),h.normal=new P().addScaledVector(Bd,f.x).addScaledVector(kd,f.y).addScaledVector(zd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Ho.getNormal(pl,ml,gl,u.normal),h.face=u,h.barycoord=f}return h}var cs=class extends Bn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Re,h=Re,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends Rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new Kt,Gd=new Kt,bl=[],Hd=new Gi,gg=new Kt,No=new Te,Uo=new Es,hs=class extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),Hd.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),Uo.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),Gd.multiplyMatrices(i,Or),No.matrixWorld=Gd,No.raycast(t,bl);for(let o=0,a=bl.length;o<a;o++){let l=bl[o];l.instanceId=r,l.object=this,e.push(l)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(s*this.count),s,this.count,fc,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new Es,xg=new Nt(.5,.5),wl=new P,Is=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,m-g,A-_).normalize(),s[1].setComponents(c+o,d+h,m+g,A+_).normalize(),s[2].setComponents(c+a,d+f,m+x,A+M).normalize(),s[3].setComponents(c-a,d-f,m-x,A-M).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,m-p,A-y).normalize();else if(s[4].setComponents(c-l,d-u,m-p,A-y).normalize(),e===ai)s[5].setComponents(c+l,d+u,m+p,A+y).normalize();else if(e===Hr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=xg.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wl.x=s.normal.x>0?t.max.x:t.min.x,wl.y=s.normal.y>0?t.max.y:t.min.y,wl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new Kt,Wl=class n{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Yo=class extends Bn{constructor(t=[],e=fs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var us=class extends Bn{constructor(t,e,i=Ai,s,r,o,a=Re,l=Re,c,h=zi,f=1){if(h!==zi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$o=class extends us{constructor(t,e=Ai,i=fs,s,r,o=Re,a=Re,l,c=zi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$r=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(x,p,m,_,M,y,A,S,v,w,I){let R=y/v,D=A/w,F=y/2,N=A/2,O=S/2,k=v+1,Z=w+1,W=0,tt=0,Y=new P;for(let et=0;et<Z;et++){let xt=et*D-N;for(let wt=0;wt<k;wt++){let at=wt*R-F;Y[x]=at*_,Y[p]=xt*M,Y[m]=O,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(wt/v),f.push(1-et/w),W+=1}}for(let et=0;et<w;et++)for(let xt=0;xt<v;xt++){let wt=u+xt+k*et,at=u+xt+k*(et+1),H=u+(xt+1)+k*(et+1),lt=u+(xt+1)+k*et;l.push(wt,at,lt),l.push(at,H,lt),tt+=6}a.addGroup(d,tt,I),d+=tt,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wi=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],p=i/2,m=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function _(){let y=new P,A=new P,S=0,v=(e-t)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,D=R*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,O=N*l+a,k=Math.sin(O),Z=Math.cos(O);A.x=D*k,A.y=-R*i+p,A.z=D*Z,f.push(A.x,A.y,A.z),y.set(k,v,Z).normalize(),u.push(y.x,y.y,y.z),d.push(N,1-R),I.push(g++)}x.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=x[I][w],D=x[I+1][w],F=x[I+1][w+1],N=x[I][w+1];(t>0||I!==0)&&(h.push(R,D,N),S+=3),(e>0||I!==r-1)&&(h.push(D,F,N),S+=3)}c.addGroup(m,S,0),m+=S}function M(y){let A=g,S=new Nt,v=new P,w=0,I=y===!0?t:e,R=y===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let O=F/s*l+a,k=Math.cos(O),Z=Math.sin(O);v.x=I*Z,v.y=p*R,v.z=I*k,f.push(v.x,v.y,v.z),u.push(0,R,0),S.x=k*.5+.5,S.y=Z*.5*R+.5,d.push(S.x,S.y),g++}for(let F=0;F<s;F++){let N=A+F,O=D+F;y===!0?h.push(O,O+1,N):h.push(O+1,O,N),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class n extends wi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xl=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new P,y=new P,A=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],A),l(M,y,A,_)}function l(_,M,y,A){let S=A+1,v=[];for(let w=0;w<=S;w++){v[w]=[];let I=_.clone().lerp(y,w/S),R=M.clone().lerp(y,w/S),D=S-w;for(let F=0;F<=D;F++)F===0&&w===S?v[w][F]=I:v[w][F]=I.clone().lerp(R,F/D)}for(let w=0;w<S;w++)for(let I=0;I<2*(S-w)-1;I++){let R=Math.floor(I/2);I%2===0?(u(v[w][R+1]),u(v[w+1][R]),u(v[w][R])):(u(v[w][R+1]),u(v[w+1][R+1]),u(v[w+1][R]))}}function c(_){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(y,1-A)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],A=o[_+4],S=Math.max(M,y,A),v=Math.min(M,y,A);S>.9&&v<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let _=new P,M=new P,y=new P,A=new P,S=new Nt,v=new Nt,w=new Nt;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),A.copy(_).add(M).add(y).divideScalar(3);let D=p(A);x(S,R+0,_,D),x(v,R+2,M,D),x(w,R+4,y,D)}}function x(_,M,y,A){A<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ps=class n extends Xl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ls=class n extends Be{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new P,u=new Nt,d=new P,g=new P,x=new P,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let M=i+_*h*s,y=Math.sin(M),A=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*A,o.push(f.x,f.y,f.z),u.x=_/e,u.y=S/(t.length-1),a.push(u.x,u.y);let v=l[3*S+0]*y,w=l[3*S+1],I=l[3*S+0]*A;c.push(v,w,I)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,A=y,S=y+t.length,v=y+t.length+1,w=y+1;r.push(A,S,w),r.push(v,w,S)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Hi=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*u-o;for(let M=0;M<c;M++){let y=M*f-r;g.push(y,-_,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let M=_+c*m,y=_+c*(m+1),A=_+1+c*(m+1),S=_+1+c*m;d.push(M,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Jo=class n extends Be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new P,g=new Nt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let _=m+p,M=_,y=_+i+1,A=_+i+2,S=_+1;a.push(M,y,S),a.push(y,A,S)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ds=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,u=new P,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],M=m/i,y=o+M*a,A=t*Math.cos(y),S=Math.sqrt(t*t-A*A),v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;f.x=-S*Math.cos(R),f.y=A,f.z=S*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(I+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let M=h[m][_+1],y=h[m][_],A=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&d.push(M,y,S),(m!==i-1||l<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jo=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,g=new P;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,M=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Xd(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function wn(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Xd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _g(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var $c={clone:ar,merge:wn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=_g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new me().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ql=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jr=class extends Rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ou:r=t,a=2*e-i;break;case au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:o=t,l=2*i-e;break;case au:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[c+A]+M*o[l+A]+y*o[f+A];return r}},Jl=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},jl=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ql=class extends Ns{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=d*u+g*2,_=f[m],M=f[m+1],y=t*u+g*2,A=h[y],S=h[y+1],v=Sg(i,e,_,A,s);r[g]=Bp(v,x,M,S,p)}return r}};function Bp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Mg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Sg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Bp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Mg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Tl(t.settings)&&(i.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case kl:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break;case su:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Tl(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Tl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$m(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Yd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=kl;var Us=class extends Jn{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Fo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Kl.prototype.ValueTypeName="color";var tc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};tc.prototype.ValueTypeName="number";var ec=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Jn{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Fo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ko=class extends jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},iu=new Kt,$d=new P,Zd=new P,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(iu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Al=new P,El=new on,Oi=new P,ea=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Al,El,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Al,El,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,Oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new P,Jd=new Nt,jd=new Nt,bn=class extends ea{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,jd),e.subVectors(jd,Jd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lu=class extends ta{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},na=class extends jr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ia=class extends ea{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cu=class extends ta{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Os=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var kr=-90,zr=1,Qr=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(kr,zr,t,e);s.layers=this.layers,this.add(s);let r=new bn(kr,zr,t,e);r.layers=this.layers,this.add(r);let o=new bn(kr,zr,t,e);o.layers=this.layers,this.add(o);let a=new bn(kr,zr,t,e);a.layers=this.layers,this.add(a);let l=new bn(kr,zr,t,e);l.layers=this.layers,this.add(l);let c=new bn(kr,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},rc=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",bg=new RegExp("["+ku+"]","g"),zu="[^"+ku+"]",wg="[^"+ku.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",zu),Ag=/(WCOD+)?/.source.replace("WCOD",wg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Cg=new RegExp("^"+Tg+Ag+Eg+Rg+"$"),Ig=["material","materials","bones","map"],Rl=["__proto__","constructor","prototype"],hu=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(t){let e=Cg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rl.includes(i)||Rl.includes(e.objectIndex)||Rl.includes(s)||Rl.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=hu;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);var Qd=new Kt,ra=class{constructor(t,e,i=0,s=1/0){this.ray=new qo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Bt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,i=[]){return uu(t,this,i,e),i.sort(Kd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)uu(t[s],this,i,e);return i.sort(Kd),i}};function Kd(n,t){return n.distance-t.distance}function uu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)uu(r[o],t,e,!0)}}var qu=class qu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};qu.prototype.isMatrix2=!0;var fu=qu;function Vu(n,t,e,i){let s=Pg(i);switch(e){case Iu:return n*t;case fc:return n*t/s.components*s.byteLength;case dc:return n*t/s.components*s.byteLength;case Vs:return n*t*2/s.components*s.byteLength;case pc:return n*t*2/s.components*s.byteLength;case Pu:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case mc:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:case vc:return Math.max(n,16)*Math.max(t,8)/4;case gc:case _c:return Math.max(n,8)*Math.max(t,8)/2;case yc:case Mc:case bc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sc:case pa:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zc:case Vc:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Hc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ma:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pg(n){switch(n){case kn:case Au:return{byteLength:1,components:1};case to:case Eu:case Ei:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Ai:case cc:case jn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function a0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Dg(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let x=u[d],p=u[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let g=0,x=u.length;g<x;g++){let p=u[g];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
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
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,$g=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ix=`#define PI 3.141592653589793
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
} // validated`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yx=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tx=`#ifdef USE_ANISOTROPY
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
#endif`,Ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Px=`uniform sampler2D dfgLUT;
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
}`,Lx=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,$x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform float backgroundBlurriness;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,z1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,G1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,j1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,o_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ng,alphahash_pars_fragment:Ug,alphamap_fragment:Fg,alphamap_pars_fragment:Og,alphatest_fragment:Bg,alphatest_pars_fragment:kg,aomap_fragment:zg,aomap_pars_fragment:Vg,batching_pars_vertex:Gg,batching_vertex:Hg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:Kg,color_pars_fragment:tx,color_pars_vertex:ex,color_vertex:nx,common:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ox,emissivemap_fragment:ax,emissivemap_pars_fragment:lx,colorspace_fragment:cx,colorspace_pars_fragment:hx,envmap_fragment:ux,envmap_common_pars_fragment:fx,envmap_pars_fragment:dx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Tx,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:xx,fog_fragment:_x,fog_pars_fragment:vx,gradientmap_pars_fragment:yx,lightmap_pars_fragment:Mx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:bx,lights_pars_begin:wx,lights_toon_fragment:Ax,lights_toon_pars_fragment:Ex,lights_phong_fragment:Rx,lights_phong_pars_fragment:Cx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Px,lights_fragment_begin:Lx,lights_fragment_maps:Dx,lights_fragment_end:Nx,lightprobes_pars_fragment:Ux,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:Bx,logdepthbuf_vertex:kx,map_fragment:zx,map_pars_fragment:Vx,map_particle_fragment:Gx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:qx,morphcolor_vertex:Yx,morphnormal_vertex:$x,morphtarget_pars_vertex:Zx,morphtarget_vertex:Jx,normal_fragment_begin:jx,normal_fragment_maps:Qx,normal_pars_fragment:Kx,normal_pars_vertex:t1,normal_vertex:e1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:h1,dithering_fragment:u1,dithering_pars_fragment:f1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:_1,skinbase_vertex:v1,skinning_pars_vertex:y1,skinning_vertex:M1,skinnormal_vertex:S1,specularmap_fragment:b1,specularmap_pars_fragment:w1,tonemapping_fragment:T1,tonemapping_pars_fragment:A1,transmission_fragment:E1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:I1,uv_vertex:P1,worldpos_vertex:L1,background_vert:D1,background_frag:N1,backgroundCube_vert:U1,backgroundCube_frag:F1,cube_vert:O1,cube_frag:B1,depth_vert:k1,depth_frag:z1,distance_vert:V1,distance_frag:G1,equirect_vert:H1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:q1,meshbasic_vert:Y1,meshbasic_frag:$1,meshlambert_vert:Z1,meshlambert_frag:J1,meshmatcap_vert:j1,meshmatcap_frag:Q1,meshnormal_vert:K1,meshnormal_frag:t_,meshphong_vert:e_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:r_,meshtoon_frag:o_,points_vert:a_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:f_},va=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:sr});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=je),new Qr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},jc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new Te(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===fs||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qc(n,t,e){return new va(n,{minFilter:Ti,generateMipmaps:t,type:Ei,colorSpace:Oo,depthBuffer:e})}function io(n,t,e){return new Qe({name:n,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:pn,blending:sr,depthTest:!1,depthWrite:!1})}function zp(n){return io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vp(n){return io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d_=256,Gp=256,p_=512,Zu=class{constructor(t){this._cubeMapGenerator=new jc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Yc(6/r),16),d_),a=Math.min(2*o,Gp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Qc(o,!1,!1),i.texture.minFilter=je);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=m_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fs||t.mapping===zs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yc(s),Gp),p_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function m_(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Yi={basic:{uniforms:wn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:wn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:wn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:wn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:wn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:wn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:wn([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:wn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:wn([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:wn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:wn([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:wn([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:wn([vt.lights,vt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Yi.physical={uniforms:wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Zc={r:0,b:0,g:0},g_=new Kt,l0=new Wt;l0.set(-1,0,0,0,1,0,0,0,1);function x_(n,t,e,i,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,g=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let v=S.mapping;(v===fs||v===zs||v===la||v===ca)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=t.get(S)}return S}function p(A){let S=A.background,v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));let w=A.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==w){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Zu(n)),v.renderTarget=g.fromTexture(S,w,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function m(A){let S=!1,v=x(A);v===null?M(o,a):v&&v.isColor&&(M(v,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new Te(new $r(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ar(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(l0),c.material.toneMapped=re.getTransfer(v.colorSpace)!==fe,(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Te(new Hi(2,2),new Qe({name:"BackgroundMaterial",uniforms:ar(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=re.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(Zc,Bu(n)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,M(o,a)},render:m,addToRenderList:_,dispose:y}}function __(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,F,N,O,k){let Z=!1,W=f(D,O,N,F);r!==W&&(r=W,c(r.object)),Z=d(D,O,N,k),Z&&g(D,O,N,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(D,F,N,O),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,F,N,O){let k=O.wireframe===!0,Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);let W=D.isInstancedMesh===!0?D.id:0,tt=Z[W];tt===void 0&&(tt={},Z[W]=tt);let Y=tt[N.id];Y===void 0&&(Y={},tt[N.id]=Y);let et=Y[k];return et===void 0&&(et=u(l()),Y[k]=et),et}function u(D){let F=[],N=[],O=[];for(let k=0;k<e;k++)F[k]=0,N[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:O,object:D,attributes:{},index:null}}function d(D,F,N,O){let k=r.attributes,Z=F.attributes,W=0,tt=N.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let xt=k[Y],wt=Z[Y];if(wt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(D,F,N,O){let k={},Z=F.attributes,W=0,tt=N.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let xt=Z[Y];xt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor));let wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),k[Y]=wt,W++}r.attributes=k,r.attributesNum=W,r.index=O}function x(){let D=r.newAttributes;for(let F=0,N=D.length;F<N;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){let N=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;N[D]=1,O[D]===0&&(n.enableVertexAttribArray(D),O[D]=1),k[D]!==F&&(n.vertexAttribDivisor(D,F),k[D]=F)}function _(){let D=r.newAttributes,F=r.enabledAttributes;for(let N=0,O=F.length;N<O;N++)F[N]!==D[N]&&(n.disableVertexAttribArray(N),F[N]=0)}function M(D,F,N,O,k,Z,W){W===!0?n.vertexAttribIPointer(D,F,N,k,Z):n.vertexAttribPointer(D,F,N,O,k,Z)}function y(D,F,N,O){x();let k=O.attributes,Z=N.getAttributes(),W=F.defaultAttributeValues;for(let tt in Z){let Y=Z[tt];if(Y.location>=0){let et=k[tt];if(et===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let xt=et.normalized,wt=et.itemSize,at=t.get(et);if(at===void 0)continue;let H=at.buffer,lt=at.type,bt=at.bytesPerElement,Ut=lt===n.INT||lt===n.UNSIGNED_INT||et.gpuType===cc;if(et.isInterleavedBufferAttribute){let _t=et.data,Yt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ge=et.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let kt=0;kt<Y.locationSize;kt++)m(Y.location+kt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let kt=0;kt<Y.locationSize;kt++)p(Y.location+kt);n.bindBuffer(n.ARRAY_BUFFER,H);for(let kt=0;kt<Y.locationSize;kt++)M(Y.location+kt,wt/Y.locationSize,lt,xt,Yt*bt,(Ge+wt/Y.locationSize*kt)*bt,Ut)}else{if(et.isInstancedBufferAttribute){for(let _t=0;_t<Y.locationSize;_t++)m(Y.location+_t,et.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let _t=0;_t<Y.locationSize;_t++)p(Y.location+_t);n.bindBuffer(n.ARRAY_BUFFER,H);for(let _t=0;_t<Y.locationSize;_t++)M(Y.location+_t,wt/Y.locationSize,lt,xt,wt*bt,wt/Y.locationSize*_t*bt,Ut)}}else if(W!==void 0){let xt=W[tt];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(Y.location,xt);break;case 3:n.vertexAttrib3fv(Y.location,xt);break;case 4:n.vertexAttrib4fv(Y.location,xt);break;default:n.vertexAttrib1fv(Y.location,xt)}}}}_()}function A(){I();for(let D in i){let F=i[D];for(let N in F){let O=F[N];for(let k in O){let Z=O[k];for(let W in Z)h(Z[W].object),delete Z[W];delete O[k]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let N in F){let O=F[N];for(let k in O){let Z=O[k];for(let W in Z)h(Z[W].object),delete Z[W];delete O[k]}}delete i[D.id]}function v(D){for(let F in i){let N=i[F];for(let O in N){let k=N[O];if(k[D.id]===void 0)continue;let Z=k[D.id];for(let W in Z)h(Z[W].object),delete Z[W];delete k[D.id]}}}function w(D){for(let F in i){let N=i[F],O=D.isInstancedMesh===!0?D.id:0,k=N[O];if(k!==void 0){for(let Z in k){let W=k[Z];for(let tt in W)h(W[tt].object),delete W[tt];delete k[Z]}delete N[O],Object.keys(N).length===0&&delete i[F]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function v_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function y_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Cn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==kn&&v!==jn&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:S}}function M_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new bi,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,M=_*4,y=m.clippingState||null;l.value=y,y=h(g,u,M,d);for(let A=0;A!==M;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Hp=256,S_=3,b_=20,c0=256,h0=16,w_=3,T_=new P,A_=new Ct,Kc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=T_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(A_));let p=new Qr(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,Yc(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===zs?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qc(t,!1,!1),i=Math.log2(t)-S_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E_(),this._integrationMaterial=R_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/h0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-w_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(c0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function E_(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c0}u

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
	`)}function R_(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:h0}},`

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
	`)}function C_(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function I_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===la||d===ca)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new va(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===la||d===ca,x=d===fs||d===zs;if(g||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Kc(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Kc(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===la?u.mapping=fs:d===ca&&(u.mapping=zs),u}function l(u){let d=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function P_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ki("WebGLRenderer: "+i+" extension not supported."),s}}}function L_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function f(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,M=p.count>=65535?Xo:Wo,y=new M(Math.ceil(_/3)*6,1),A=y.array;if(x!==null){let v=x.array;m=x.version;for(let w=0,I=0;w<_;w+=3){let R=v[w+0],D=v[w+1],F=v[w+2];A[I++]=R,A[I++]=D,A[I++]=D,A[I++]=F,A[I++]=F,A[I++]=R}}else{m=p.version;for(let v=0,w=0;v<_;v+=3){let I=v+0,R=v+1,D=v+2;A[w++]=I,A[w++]=R,A[w++]=R,A[w++]=D,A[w++]=D,A[w++]=I}}y.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,y)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function D_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U_(n,t,e){let i=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*A*4*f),v=new zo(S,y,A,f);v.type=jn,v.needsUpdate=!0;let w=M*4;for(let R=0;R<f;R++){let D=p[R],F=m[R],N=_[R],O=y*A*4*R;for(let k=0;k<D.count;k++){let Z=k*w;d===!0&&(s.fromBufferAttribute(D,k),S[O+Z+0]=s.x,S[O+Z+1]=s.y,S[O+Z+2]=s.z,S[O+Z+3]=0),g===!0&&(s.fromBufferAttribute(F,k),S[O+Z+4]=s.x,S[O+Z+5]=s.y,S[O+Z+6]=s.z,S[O+Z+7]=0),x===!0&&(s.fromBufferAttribute(N,k),S[O+Z+8]=s.x,S[O+Z+9]=s.y,S[O+Z+10]=s.z,S[O+Z+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Nt(y,A)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function F_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var O_={[_u]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function B_(n,t,e,i,s,r){let o=new Zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Be;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Te(h,f),d=new ia(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,M=[],y=!1,A=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),l!==null&&l.setSize(S,v);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(S,v)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let v=o.width,w=o.height;M.length>0&&a===null&&(a=new Zn(v,w,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(v,w,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new us(v,w),r===!0&&(c.format=Xi,c.type=or)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<M.length;R++){let D=M[R];D.setSize&&D.setSize(v,w),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,v){if(p||S.toneMapping===Wi&&M.length===0)return!1;if(_=v,v!==null){let w=v.width,I=v.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return y===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Wi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,p=!0;let v=performance.now(),w=(v-A)/1e3;A=v;let I=o,R=a;for(let D=0;D<M.length;D++){let F=M[D];F.enabled!==!1&&(F.render(S,R,I,w),F.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,f.defines={},re.getTransfer(g)===fe&&(f.defines.SRGB_TRANSFER="");let D=O_[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var u0=new Bn,f0=new us(1,1),d0=new $o(1),p0=new zo,m0=new Hl,g0=new Yo,Wp=[],Xp=[],qp=new Float32Array(16),Yp=new Float32Array(9),$p=new Float32Array(4);function so(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eh(n,t){let e=Xp[t];e===void 0&&(e=new Int32Array(t),Xp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Ke(e,i))return;$p.set(i),n.uniformMatrix2fv(this.addr,!1,$p),tn(e,i)}}function W_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Ke(e,i))return;Yp.set(i),n.uniformMatrix3fv(this.addr,!1,Yp),tn(e,i)}}function X_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Ke(e,i))return;qp.set(i),n.uniformMatrix4fv(this.addr,!1,qp),tn(e,i)}}function q_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function J_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function nh(n){return n.version===0&&(n.compareFunction=Nu,n.needsUpdate=!0),n}function tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(f0):r=u0,e.setTexture2D(t||r,s)}function ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||m0,s)}function nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(d0):r=g0,e.setTextureCube(t||r,s)}function iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||p0,s)}function sv(n){switch(n){case 5126:return k_;case 35664:return z_;case 35665:return V_;case 35666:return G_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return j_;case 36295:return Q_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(n,t){n.uniform1fv(this.addr,t)}function ov(n,t){let e=so(t,this.size,2);n.uniform2fv(this.addr,e)}function av(n,t){let e=so(t,this.size,3);n.uniform3fv(this.addr,e)}function lv(n,t){let e=so(t,this.size,4);n.uniform4fv(this.addr,e)}function cv(n,t){let e=so(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hv(n,t){let e=so(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function uv(n,t){let e=so(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fv(n,t){n.uniform1iv(this.addr,t)}function dv(n,t){n.uniform2iv(this.addr,t)}function pv(n,t){n.uniform3iv(this.addr,t)}function mv(n,t){n.uniform4iv(this.addr,t)}function gv(n,t){n.uniform1uiv(this.addr,t)}function xv(n,t){n.uniform2uiv(this.addr,t)}function _v(n,t){n.uniform3uiv(this.addr,t)}function vv(n,t){n.uniform4uiv(this.addr,t)}function yv(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nh(f0):o=u0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Mv(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||m0,r[o])}function Sv(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nh(d0):o=g0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function bv(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||p0,r[o])}function wv(n){switch(n){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}var Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sv(e.type)}},ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Zp(n,t){n.seq.push(t),n.map[t.id]=t}function Tv(n,t,e){let i=n.name,s=i.length;for(Yu.lastIndex=0;;){let r=Yu.exec(i),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zp(e,c===void 0?new Ju(a,n,t):new ju(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Qu(a),Zp(e,f)),e=f}}}var no=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Tv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Jp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Av=37297,Ev=0;function Rv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jp=new Wt;function Cv(n){re._getMatrix(jp,re.workingColorSpace,n);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Bo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Rv(n.getShaderSource(t),a)}else return r}function Iv(n,t){let e=Cv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[_u]:"Linear",[vu]:"Reinhard",[yu]:"Cineon",[aa]:"ACESFilmic",[Su]:"AgX",[bu]:"Neutral",[Mu]:"Custom"};function Lv(n,t){let e=Pv[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new P;function Dv(){re.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Uv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _a(n){return n!==""}function Kp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function t0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(n){return n.replace(Ov,Bv)}function Bv(n,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ku(e)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(n){return n.replace(kv,zv)}function zv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function n0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Vv={[ir]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Gv(n){return Vv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[zs]:"ENVMAP_MODE_REFRACTION"};function Wv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xv={[ac]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[Sp]:"ENVMAP_BLENDING_ADD"};function qv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[n.combine]||"ENVMAP_BLENDING_NONE"}function Yv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wv(e),f=qv(e),u=Nv(e),d=Uv(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),p.length>0&&(p+=`
`)):(x=[n0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),p=[n0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Iv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=Ku(o),o=Kp(o,e),o=t0(o,e),a=Ku(a),a=Kp(a,e),a=t0(a,e),o=e0(o),a=e0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+o,M=m+p+a,y=Jp(s,s.VERTEX_SHADER,_),A=Jp(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(A)||"",O=D.trim(),k=F.trim(),Z=N.trim(),W=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,A);else{let Y=Qp(s,y,"vertex"),et=Qp(s,A,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Y+`
`+et)}else O!==""?Ht("WebGLProgram: Program Info Log:",O):(k===""||Z==="")&&(tt=!1);tt&&(R.diagnostics={runnable:W,programLog:O,vertexShader:{log:k,prefix:x},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(y),s.deleteShader(A),v=new no(s,g),w=Fv(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Av)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var $v=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ef(t),e.set(t,i)),i}},ef=class{constructor(t){this.id=$v++,this.code=t,this.usedTimes=0}};function Zv(n){return n===Vs||n===pa||n===ma}function Jv(n,t,e,i,s,r){let o=new qr,a=new tf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,I,R,D,F){let N=R.fog,O=D.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=t.get(v.envMap||k,Z),tt=u[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,xt=et!==void 0?et.length:0,wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let at,H,lt,bt;if(tt){let Mt=Yi[tt];at=Mt.vertexShader,H=Mt.fragmentShader}else{at=v.vertexShader,H=v.fragmentShader;let Mt=a.getVertexShaderStage(v),Zt=a.getFragmentShaderStage(v);a.update(v,Mt,Zt),lt=Mt.id,bt=Zt.id}let Ut=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Yt=D.isInstancedMesh===!0,Ge=D.isBatchedMesh===!0,kt=!!v.map,pe=!!v.matcap,Me=!!W,ie=Me&&W.isPMREMTexture===!0,un=!!v.aoMap,Le=!!v.lightMap,ni=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,gi=!!v.displacementMap,fn=!!v.emissiveMap,Xn=!!v.metalnessMap,ii=!!v.roughnessMap,si=v.anisotropy>0,B=v.clearcoat>0,ri=v.diffuseRoughness>0,be=v.dispersion>0,we=v.retroreflectivity>0,ft=v.iridescence>0,Ze=v.sheen>0,zt=v.transmission>0,qt=si&&!!v.anisotropyMap,E=B&&!!v.clearcoatMap,b=B&&!!v.clearcoatNormalMap,z=B&&!!v.clearcoatRoughnessMap,it=ri&&!!v.diffuseRoughnessMap,K=ft&&!!v.iridescenceMap,ht=ft&&!!v.iridescenceThicknessMap,dt=Ze&&!!v.sheenColorMap,j=Ze&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ut=!!v.specularColorMap,Tt=!!v.specularIntensityMap,L=zt&&!!v.transmissionMap,J=zt&&!!v.thicknessMap,st=!!v.gradientMap,ct=!!v.alphaMap,gt=v.alphaTest>0,yt=!!v.alphaHash,Vt=!!v.extensions,rt=Wi;v.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(rt=n.toneMapping);let $t=ie?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Pt={shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:H,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Ge,batchingColor:Ge&&D._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&D.instanceColor!==null,instancingMorph:Yt&&D.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:pe,envMap:Me,envMapMode:Me&&W.mapping,envMapPMREM:ie,envMapMaxLod:ie?$t.length-1:null,envMapSize:ie?$t[0].width:null,aoMap:un,lightMap:Le,bumpMap:ni,normalMap:Se,displacementMap:gi,emissiveMap:fn,normalMapObjectSpace:Se&&v.normalMapType===Tp,normalMapTangentSpace:Se&&v.normalMapType===qc,packedNormalMap:Se&&v.normalMapType===qc&&Zv(v.normalMap.format),metalnessMap:Xn,roughnessMap:ii,anisotropy:si,anisotropyMap:qt,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:ri,diffuseRoughnessMap:it,dispersion:be,retroreflection:we,iridescence:ft,iridescenceMap:K,iridescenceThicknessMap:ht,sheen:Ze,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ut,specularIntensityMap:Tt,transmission:zt,transmissionMap:L,thicknessMap:J,gradientMap:st,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:yt,combine:v.combine,mapUv:kt&&d(v.map.channel),aoMapUv:un&&d(v.aoMap.channel),lightMapUv:Le&&d(v.lightMap.channel),bumpMapUv:ni&&d(v.bumpMap.channel),normalMapUv:Se&&d(v.normalMap.channel),displacementMapUv:gi&&d(v.displacementMap.channel),emissiveMapUv:fn&&d(v.emissiveMap.channel),metalnessMapUv:Xn&&d(v.metalnessMap.channel),roughnessMapUv:ii&&d(v.roughnessMap.channel),anisotropyMapUv:qt&&d(v.anisotropyMap.channel),clearcoatMapUv:E&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:ut&&d(v.specularColorMap.channel),specularIntensityMapUv:Tt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:ct&&d(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||si),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(kt||ct),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&re.getTransfer(v.map.colorSpace)===fe,decodeVideoTextureEmissive:fn&&v.emissiveMap.isVideoTexture===!0&&re.getTransfer(v.emissiveMap.colorSpace)===fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ci,flipSided:v.side===pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(w,v),m(w,v)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let w=u[v.type],I;if(w){let R=Yi[w];I=$c.clone(R.uniforms)}else I=v.uniforms;return I}function M(v,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Yv(n,w,v,s),c.push(I),h.set(w,I)),I}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function jv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Qv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function i0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function s0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,x,p,m){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=m),t++,_}function l(u,d,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let M=a(u,d,g,x,p,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(u,d,g,x,p,m){let _=a(u,d,g,x,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Qv),i.length>1&&i.sort(d||i0),s.length>1&&s.sort(d||i0)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Kv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new s0,n.set(i,[o])):s>=r.length?(o=new s0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ny=0;function iy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function sy(n){let t=new ty,e=ey(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Kt,o=new Kt;function a(c){let h=0,f=0,u=0,d=0,g=0,x=0,p=0,m=0,_=0,M=0,y=0,A=0,S=0,v=0,w=0,I=0;c.sort(iy);for(let D=0,F=c.length;D<F;D++){let N=c[D],O=N.color,k=N.intensity,Z=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Vs?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*k,f+=O.g*k,u+=O.b*k;else if(N.isSunLight){let tt=t.get(N);if(tt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,et=e.get(N);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=W;let xt=Y.getViewportCount();for(let wt=0;wt<xt;wt++)i.sunShadowMatrix[x+wt]=Y.getMatrix(wt),i.sunShadowCascade[x+wt]=Y._cascadeData[wt];x+=xt,g++}i.sun[d]=tt,d++}else if(N.isDirectionalLight){let tt=t.get(N);if(tt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,et=e.get(N);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=N.shadow.matrix,A++}i.directional[p]=tt,p++}else if(N.isSpotLight){let tt=t.get(N);tt.position.setFromMatrixPosition(N.matrixWorld),tt.color.copy(O).multiplyScalar(k),tt.distance=Z,tt.coneCos=Math.cos(N.angle),tt.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),tt.decay=N.decay,i.spot[_]=tt;let Y=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,Y.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[_]=Y.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=W,v++}_++}else if(N.isRectAreaLight){let tt=t.get(N);tt.color.copy(O).multiplyScalar(k),tt.halfWidth.set(N.width*.5,0,0),tt.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=tt,M++}else if(N.isPointLight){let tt=t.get(N);if(tt.color.copy(N.color).multiplyScalar(N.intensity),tt.distance=N.distance,tt.decay=N.decay,N.castShadow){let Y=N.shadow,et=e.get(N);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,et.shadowCameraNear=Y.camera.near,et.shadowCameraFar=Y.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=N.shadow.matrix,S++}i.point[m]=tt,m++}else if(N.isHemisphereLight){let tt=t.get(N);tt.skyColor.copy(N.color).multiplyScalar(k),tt.groundColor.copy(N.groundColor).multiplyScalar(k),i.hemi[y]=tt,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=p,R.pointLength=m,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=w,i.version=ny++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(y.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function r0(n){let t=new sy(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ry(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new r0(n),t.set(s,[a])):r>=o.length?(a=new r0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`,ly=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],cy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],o0=new Kt,xa=new P,$u=new P;function hy(n,t,e){let i=new Is,s=new Nt,r=new Nt,o=new me,a=new Yl,l=new $l,c={},h=e.maxTextureSize,f={[Bs]:pn,[pn]:Bs,[ci]:ci},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(S,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===np&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(sr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=S.length;O<k;O++){let Z=S[O],W=Z.shadow;if(W===void 0){Ht("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();s.multiply(tt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Kr){if(Z.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Zn(s.x,s.y,{format:Vs,type:Ei,minFilter:je,magFilter:je,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new us(s.x,s.y,jn),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=zi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Re,W.map.depthTexture.magFilter=Re}else Z.isPointLight?(W.map=new va(s.x),W.map.depthTexture=new $o(s.x,Ai)):(W.map=new Zn(s.x,s.y),W.map.depthTexture=new us(s.x,s.y,Ai)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=zi,this.type===ir?(W.map.depthTexture.compareFunction=Y?Du:Lu,W.map.depthTexture.minFilter=je,W.map.depthTexture.magFilter=je):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Re,W.map.depthTexture.magFilter=Re);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let et=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,w);let xt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let wt=0;wt<et;wt++){let at=W.getCamera(wt);if(Z.isPointLight){let H=W.camera,lt=W.matrix,bt=Z.distance||H.far;bt!==H.far&&(H.far=bt,H.updateProjectionMatrix()),xa.setFromMatrixPosition(Z.matrixWorld),H.position.copy(xa),$u.copy(H.position),$u.add(ly[wt]),H.up.copy(cy[wt]),H.lookAt($u),H.updateMatrixWorld(),lt.makeTranslation(-xa.x,-xa.y,-xa.z),o0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),W._frustum.setFromProjectionMatrix(o0,H.coordinateSystem,H.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(W.map),n.clear());let H=W.getViewport(wt);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),F.viewport(o)}i=W.getFrustum(wt),y(v,w,at,Z,xt,this.type)}W.isPointLightShadow!==!0&&this.type===Kr&&_(W,w),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(I,R,D)};function _(S,v){let w=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Zn(s.x,s.y,{format:Vs,type:Ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,w,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,w,d,x,null)}function M(S,v,w,I){let R=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=R.uuid,N=v.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let k=O[N];k===void 0&&(k=R.clone(),O[N]=k,v.addEventListener("dispose",A)),R=k}if(R.visible=v.visible,R.wireframe=v.wireframe,I===Kr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=w}return R}function y(S,v,w,I,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Kr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let O=t.update(S),k=S.material;if(Array.isArray(k)){let Z=O.groups;for(let W=0,tt=Z.length;W<tt;W++){let Y=Z[W],et=k[Y.materialIndex];if(et&&et.visible){let xt=M(S,et,I,D);S.onBeforeShadow(n,S,v,w,O,xt,Y),n.renderBufferDirect(w,null,O,xt,S,Y),S.onAfterShadow(n,S,v,w,O,xt,Y)}}}else if(k.visible){let Z=M(S,k,I,D);S.onBeforeShadow(n,S,v,w,O,Z,null),n.renderBufferDirect(w,null,O,Z,S,null),S.onAfterShadow(n,S,v,w,O,Z,null)}}let N=S.children;for(let O=0,k=N.length;O<k;O++)y(N[O],v,w,I,R,D)}function A(S){S.target.removeEventListener("dispose",A);for(let w in c){let I=c[w],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function uy(n,t){function e(){let L=!1,J=new me,st=null,ct=new me(0,0,0,0);return{setMask:function(gt){st!==gt&&!L&&(n.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){L=gt},setClear:function(gt,yt,Vt,rt,$t){$t===!0&&(gt*=rt,yt*=rt,Vt*=rt),J.set(gt,yt,Vt,rt),ct.equals(J)===!1&&(n.clearColor(gt,yt,Vt,rt),ct.copy(J))},reset:function(){L=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let L=!1,J=!1,st=null,ct=null,gt=null;return{setReversed:function(yt){if(J!==yt){let Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),J=yt;let rt=gt;gt=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(yt){yt?_t(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(yt){st!==yt&&!L&&(n.depthMask(yt),st=yt)},setFunc:function(yt){if(J&&(yt=Fp[yt]),ct!==yt){switch(yt){case Pl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=yt}},setLocked:function(yt){L=yt},setClear:function(yt){gt!==yt&&(gt=yt,J&&(yt=1-yt),n.clearDepth(yt))},reset:function(){L=!1,st=null,ct=null,gt=null,J=!1}}}function s(){let L=!1,J=null,st=null,ct=null,gt=null,yt=null,Vt=null,rt=null,$t=null;return{setTest:function(Pt){L||(Pt?_t(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Pt){J!==Pt&&!L&&(n.stencilMask(Pt),J=Pt)},setFunc:function(Pt,Mt,Zt){(st!==Pt||ct!==Mt||gt!==Zt)&&(n.stencilFunc(Pt,Mt,Zt),st=Pt,ct=Mt,gt=Zt)},setOp:function(Pt,Mt,Zt){(yt!==Pt||Vt!==Mt||rt!==Zt)&&(n.stencilOp(Pt,Mt,Zt),yt=Pt,Vt=Mt,rt=Zt)},setLocked:function(Pt){L=Pt},setClear:function(Pt){$t!==Pt&&(n.clearStencil(Pt),$t=Pt)},reset:function(){L=!1,J=null,st=null,ct=null,gt=null,yt=null,Vt=null,rt=null,$t=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,M=null,y=null,A=null,S=null,v=null,w=new Ct(0,0,0),I=0,R=!1,D=null,F=null,N=null,O=null,k=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=tt>=2);let et=null,xt={},wt=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),H=new me().fromArray(wt),lt=new me().fromArray(at);function bt(L,J,st,ct){let gt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(L,yt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<st;Vt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(J+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return yt}let Ut={};Ut[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(n.DEPTH_TEST),o.setFunc(Gr),Se(!1),gi(du),_t(n.CULL_FACE),Le(sr);function _t(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Yt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Ge(L,J){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[L]===J?!1:(n.bindFramebuffer(L,J),u[L]=J,!0)}function kt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function pe(L,J){let st=g,ct=!1;if(L){st=d.get(J),st===void 0&&(st=[],d.set(J,st));let gt=L.textures;if(st.length!==gt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Vt=gt.length;yt<Vt;yt++)st[yt]=n.COLOR_ATTACHMENT0+yt;st.length=gt.length,ct=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ct=!0);ct&&n.drawBuffers(st)}function Me(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let ie={[rr]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[rp]:n.FUNC_REVERSE_SUBTRACT};ie[op]=n.MIN,ie[ap]=n.MAX;let un={[lp]:n.ZERO,[cp]:n.ONE,[hp]:n.SRC_COLOR,[gu]:n.SRC_ALPHA,[gp]:n.SRC_ALPHA_SATURATE,[pp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[up]:n.ONE_MINUS_SRC_COLOR,[xu]:n.ONE_MINUS_SRC_ALPHA,[mp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[xp]:n.CONSTANT_COLOR,[_p]:n.ONE_MINUS_CONSTANT_COLOR,[vp]:n.CONSTANT_ALPHA,[yp]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(L,J,st,ct,gt,yt,Vt,rt,$t,Pt){if(L===sr){p===!0&&(Yt(n.BLEND),p=!1);return}if(p===!1&&(_t(n.BLEND),p=!0),L!==ip){if(L!==m||Pt!==R){if((_!==rr||A!==rr)&&(n.blendEquation(n.FUNC_ADD),_=rr,A=rr),Pt)switch(L){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oa:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",L);break}else switch(L){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pu:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",L);break}M=null,y=null,S=null,v=null,w.set(0,0,0),I=0,m=L,R=Pt}return}gt=gt||J,yt=yt||st,Vt=Vt||ct,(J!==_||gt!==A)&&(n.blendEquationSeparate(ie[J],ie[gt]),_=J,A=gt),(st!==M||ct!==y||yt!==S||Vt!==v)&&(n.blendFuncSeparate(un[st],un[ct],un[yt],un[Vt]),M=st,y=ct,S=yt,v=Vt),(rt.equals(w)===!1||$t!==I)&&(n.blendColor(rt.r,rt.g,rt.b,$t),w.copy(rt),I=$t),m=L,R=!1}function ni(L,J){L.side===ci?Yt(n.CULL_FACE):_t(n.CULL_FACE);let st=L.side===pn;J&&(st=!st),Se(st),L.blending===ks&&L.transparent===!1?Le(sr):Le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ct=L.stencilWrite;a.setTest(ct),ct&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Xn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function gi(L){L!==tp?(_t(n.CULL_FACE),L!==F&&(L===du?n.cullFace(n.BACK):L===ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),F=L}function fn(L){L!==N&&(W&&n.lineWidth(L),N=L)}function Xn(L,J,st){L?(_t(n.POLYGON_OFFSET_FILL),(O!==J||k!==st)&&(O=J,k=st,o.getReversed()&&(J=-J,st=-st),n.polygonOffset(J,st))):Yt(n.POLYGON_OFFSET_FILL)}function ii(L){L?_t(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function si(L){L===void 0&&(L=n.TEXTURE0+Z-1),et!==L&&(n.activeTexture(L),et=L)}function B(L,J,st){st===void 0&&(et===null?st=n.TEXTURE0+Z-1:st=et);let ct=xt[st];ct===void 0&&(ct={type:void 0,texture:void 0},xt[st]=ct),(ct.type!==L||ct.texture!==J)&&(et!==st&&(n.activeTexture(st),et=st),n.bindTexture(L,J||Ut[L]),ct.type=L,ct.texture=J)}function ri(){let L=xt[et];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function ft(){try{n.texSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Ze(){try{n.texSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function E(){try{n.texStorage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function b(){try{n.texStorage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function z(){try{n.texImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function it(){try{n.texImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function K(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function ht(L,J){f[L]!==J&&(n.pixelStorei(L,J),f[L]=J)}function dt(L){H.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),H.copy(L))}function j(L){lt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function Q(L,J){let st=c.get(J);st===void 0&&(st=new WeakMap,c.set(J,st));let ct=st.get(L);ct===void 0&&(ct=n.getUniformBlockIndex(J,L.name),n.uniformBlockBinding(J,ct,ct),st.set(L,ct))}function ut(L,J,st){let gt=c.get(J).get(L);l[gt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,st),l[gt]=st)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},et=null,xt={},u={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,M=null,y=null,A=null,S=null,v=null,w=new Ct(0,0,0),I=0,R=!1,D=null,F=null,N=null,O=null,k=null,H.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Yt,bindFramebuffer:Ge,getBoundFramebuffer:kt,drawBuffers:pe,useProgram:Me,setBlending:Le,setMaterial:ni,setFlipSided:Se,setCullFace:gi,setLineWidth:fn,setPolygonOffset:Xn,setScissorTest:ii,activeTexture:si,bindTexture:B,unbindTexture:ri,compressedTexImage2D:be,compressedTexImage3D:we,texImage2D:z,texImage3D:it,pixelStorei:ht,getParameter:K,updateUBOMapping:Q,uniformBlockBinding:ut,texStorage2D:E,texStorage3D:b,texSubImage2D:ft,texSubImage3D:Ze,compressedTexSubImage2D:zt,compressedTexSubImage3D:qt,scissor:dt,viewport:j,reset:Tt}}function fy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,x=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return p?new OffscreenCanvas(E,b):ko("canvas")}function _(E,b,z){let it=1,K=qt(E);if((K.width>z||K.height>z)&&(it=z/Math.max(K.width,K.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ht=Math.floor(it*K.width),dt=Math.floor(it*K.height);u===void 0&&(u=m(ht,dt));let j=b?m(ht,dt):u;return j.width=ht,j.height=dt,j.getContext("2d").drawImage(E,0,0,ht,dt),Ht("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ht+"x"+dt+")."),j}else return"data"in E&&Ht("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function M(E){return E.type===jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,b,z,it,K,ht=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),z===n.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),b===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),z===n.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),z===n.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=ht?Bo:re.getTransfer(K);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=Q===fe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),z===n.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(E,b){let z;return E?b===null||b===Ai||b===or?z=n.DEPTH24_STENCIL8:b===jn?z=n.DEPTH32F_STENCIL8:b===to&&(z=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ai||b===or?z=n.DEPTH_COMPONENT24:b===jn?z=n.DEPTH_COMPONENT32F:b===to&&(z=n.DEPTH_COMPONENT16),z}function w(E,b){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==Re&&E.minFilter!==je?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function I(E){let b=new WeakRef(E);i.get(E).__ref=b,g.add(b),x.register(E,b,b)}function R(E){let b=i.get(E).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function D(E){N(E.target)}function F(E){O(E.target)}function N(E){E.removeEventListener("dispose",D),R(E),Z(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),tt(E)}function k(){for(let E of g){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):N(b))}g.clear(),f.clear()}function Z(E){let b=i.get(E);if(b.__webglInit===void 0)return;let z=E.source,it=d.get(z);if(it){let K=it[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&W(E),Object.keys(it).length===0&&d.delete(z)}i.remove(E)}function W(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let z=E.source,it=d.get(z);delete it[b.__cacheKey],o.memory.textures--}function tt(E){let b=i.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&N(z),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ht=0;ht<b.__webglFramebuffer[K].length;ht++)n.deleteFramebuffer(b.__webglFramebuffer[K][ht]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=E.textures;for(let K=0,ht=it.length;K<ht;K++){let dt=i.get(it[K]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(it[K])}i.remove(E)}let Y=0;function et(){Y=0}function xt(){return Y}function wt(E){Y=E}function at(){let E=Y;return E>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function H(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function lt(E,b){let z=i.get(E);if(E.isVideoTexture&&Ze(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let it=E.image;if(it===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(z,E,b);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function bt(E,b){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Le(z,E,b);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function Ut(E,b){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Le(z,E,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function _t(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){ni(z,E,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let Yt={[As]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},Ge={[Re]:n.NEAREST,[lc]:n.NEAREST_MIPMAP_NEAREST,[Tu]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[bp]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},kt={[Ep]:n.NEVER,[Nu]:n.ALWAYS,[Rp]:n.LESS,[Lu]:n.LEQUAL,[Cp]:n.EQUAL,[Du]:n.GEQUAL,[Ip]:n.GREATER,[Pp]:n.NOTEQUAL};function pe(E,b){let z=b.magFilter,it=b.minFilter;if(b.type===jn&&b.format!==zi&&b.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((z!==Re||it!==Re&&it!==lc)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Re,it=it!==Re&&it!==je&&b.mipmaps.length>0?lc:Re),n.texParameteri(E,n.TEXTURE_WRAP_S,Yt[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Yt[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Yt[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ge[z]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ge[it]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,kt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Re||b.minFilter!==Tu&&b.minFilter!==Ti||b.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Me(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",D),I(b));let it=b.source,K=d.get(it);K===void 0&&(K={},d.set(it,K));let ht=H(b);if(ht!==E.__cacheKey){K[ht]===void 0&&(K[ht]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[ht].usedTimes++;let dt=K[E.__cacheKey];dt!==void 0&&(K[E.__cacheKey].usedTimes--,dt.usedTimes===0&&W(b)),E.__cacheKey=ht,E.__webglTexture=K[ht].texture}return z}function ie(E,b,z){return Math.floor(Math.floor(E/z)/b)}function un(E,b,z,it){let ht=E.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,it,b.data);else{ht.sort((Tt,L)=>Tt.start-L.start);let dt=0;for(let Tt=1;Tt<ht.length;Tt++){let L=ht[dt],J=ht[Tt],st=L.start+L.count,ct=ie(J.start,b.width,4),gt=ie(L.start,b.width,4);J.start<=st+1&&ct===gt&&ie(J.start+J.count-1,b.width,4)===ct?L.count=Math.max(L.count,J.start+J.count-L.start):(++dt,ht[dt]=J)}ht.length=dt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Tt=0,L=ht.length;Tt<L;Tt++){let J=ht[Tt],st=Math.floor(J.start/4),ct=Math.ceil(J.count/4),gt=st%b.width,yt=Math.floor(st/b.width),Vt=ct,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,gt,yt,Vt,rt,z,it,b.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut)}}function Le(E,b,z){let it=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=n.TEXTURE_3D);let K=Me(E,b),ht=b.source;e.bindTexture(it,E.__webglTexture,n.TEXTURE0+z);let dt=i.get(ht);if(ht.version!==dt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=re.getPrimaries(re.workingColorSpace),$t=b.colorSpace===ds?null:re.getPrimaries(b.colorSpace),Pt=b.colorSpace===ds||rt===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=_(b.image,!1,s.maxTextureSize);Q=zt(b,Q);let ut=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),L=S(b.internalFormat,ut,Tt,b.normalized,b.colorSpace,b.isVideoTexture);pe(it,b);let J,st=b.mipmaps,ct=b.isVideoTexture!==!0,gt=dt.__version===void 0||K===!0,yt=ht.dataReady,Vt=w(b,Q);if(b.isDepthTexture)L=v(b.format===Xi,b.type),gt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,ut,Tt,null));else if(b.isDataTexture)if(st.length>0){ct&&gt&&e.texStorage2D(n.TEXTURE_2D,Vt,L,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)J=st[rt],ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ut,Tt,J.data):e.texImage2D(n.TEXTURE_2D,rt,L,J.width,J.height,0,ut,Tt,J.data);b.generateMipmaps=!1}else ct?(gt&&e.texStorage2D(n.TEXTURE_2D,Vt,L,Q.width,Q.height),yt&&un(b,Q,ut,Tt)):e.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,ut,Tt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,L,st[0].width,st[0].height,Q.depth);for(let rt=0,$t=st.length;rt<$t;rt++)if(J=st[rt],b.format!==Cn)if(ut!==null)if(ct){if(yt)if(b.layerUpdates.size>0){let Pt=Vu(J.width,J.height,b.format,b.type);for(let Mt of b.layerUpdates){let Zt=J.data.subarray(Mt*Pt/J.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Mt,J.width,J.height,1,ut,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,ut,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,L,J.width,J.height,Q.depth,0,J.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,ut,Tt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,L,J.width,J.height,Q.depth,0,ut,Tt,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&gt&&e.texStorage2D(n.TEXTURE_2D,Vt,L,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)J=st[rt],b.format!==Cn?ut!==null?ct?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ut,J.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,L,J.width,J.height,0,J.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ut,Tt,J.data):e.texImage2D(n.TEXTURE_2D,rt,L,J.width,J.height,0,ut,Tt,J.data)}else if(b.isDataArrayTexture)if(ct){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,L,Q.width,Q.height,Q.depth),yt)if(b.layerUpdates.size>0){let rt=Vu(Q.width,Q.height,b.format,b.type);for(let $t of b.layerUpdates){let Pt=Q.data.subarray($t*rt/Q.data.BYTES_PER_ELEMENT,($t+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,Q.width,Q.height,1,ut,Tt,Pt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,Tt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ut,Tt,Q.data);else if(b.isData3DTexture)ct?(gt&&e.texStorage3D(n.TEXTURE_3D,Vt,L,Q.width,Q.height,Q.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,Tt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ut,Tt,Q.data);else if(b.isFramebufferTexture){if(gt)if(ct)e.texStorage2D(n.TEXTURE_2D,Vt,L,Q.width,Q.height);else{let rt=Q.width,$t=Q.height;for(let Pt=0;Pt<Vt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,L,rt,$t,0,ut,Tt,null),rt>>=1,$t>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),f.add(b),rt.onpaint=Zt=>{let He=Zt.changedElements;for(let xi of f)He.includes(xi.image)&&(xi.needsUpdate=!0)},rt.requestPaint();return}let $t;try{$t=rt.getElementImageDefaultSize(Q)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;rt.requestPaint();return}let Pt=Math.ceil($t.width),Mt=Math.ceil($t.height);if(Pt===0||Mt===0)return;(gt||E.__width!==Pt||E.__height!==Mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,Mt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Pt,E.__height=Mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Pt,height:Mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&gt){let rt=qt(st[0]);e.texStorage2D(n.TEXTURE_2D,Vt,L,rt.width,rt.height)}for(let rt=0,$t=st.length;rt<$t;rt++)J=st[rt],ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut,Tt,J):e.texImage2D(n.TEXTURE_2D,rt,L,ut,Tt,J);b.generateMipmaps=!1}else if(ct){if(gt){let rt=qt(Q);e.texStorage2D(n.TEXTURE_2D,Vt,L,rt.width,rt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,Tt,Q)}else e.texImage2D(n.TEXTURE_2D,0,L,ut,Tt,Q);M(b)&&b.mipmapsAutoUpdate===!0&&y(it),dt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ni(E,b,z){if(b.image.length!==6)return;let it=Me(E,b),K=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let ht=i.get(K);if(K.version!==ht.__version||it===!0){e.activeTexture(n.TEXTURE0+z);let dt=re.getPrimaries(re.workingColorSpace),j=b.colorSpace===ds?null:re.getPrimaries(b.colorSpace),Q=b.colorSpace===ds||dt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ut=b.isCompressedTexture||b.image[0].isCompressedTexture,Tt=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Mt=0;Mt<6;Mt++)!ut&&!Tt?L[Mt]=_(b.image[Mt],!0,s.maxCubemapSize):L[Mt]=Tt?b.image[Mt].image:b.image[Mt],L[Mt]=zt(b,L[Mt]);let J=L[0],st=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),gt=S(b.internalFormat,st,ct,b.normalized,b.colorSpace),yt=b.isVideoTexture!==!0,Vt=ht.__version===void 0||it===!0,rt=K.dataReady,$t=w(b,J);pe(n.TEXTURE_CUBE_MAP,b);let Pt;if(b.isDepthTexture){if(gt=v(b.format===Xi,b.type),Vt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,J.width,J.height,0,st,ct,null)}else if(ut){yt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,gt,J.width,J.height);for(let Mt=0;Mt<6;Mt++){Pt=L[Mt].mipmaps;for(let Zt=0;Zt<Pt.length;Zt++){let He=Pt[Zt];b.format!==Cn?st!==null?yt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,0,0,He.width,He.height,st,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,gt,He.width,He.height,0,He.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,0,0,He.width,He.height,st,ct,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,gt,He.width,He.height,0,st,ct,He.data)}}}else{if(Pt=b.mipmaps,yt&&Vt){Pt.length>0&&$t++;let Mt=qt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,gt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Tt){yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,L[Mt].width,L[Mt].height,st,ct,L[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,L[Mt].width,L[Mt].height,0,st,ct,L[Mt].data);for(let Zt=0;Zt<Pt.length;Zt++){let xi=Pt[Zt].image[Mt].image;yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,0,0,xi.width,xi.height,st,ct,xi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,gt,xi.width,xi.height,0,st,ct,xi.data)}}else{yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,st,ct,L[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,st,ct,L[Mt]);for(let Zt=0;Zt<Pt.length;Zt++){let He=Pt[Zt];yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,0,0,st,ct,He.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,gt,st,ct,He.image[Mt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ht.__version=K.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Se(E,b,z,it,K,ht){let dt=r.convert(z.format,z.colorSpace),j=r.convert(z.type),Q=S(z.internalFormat,dt,j,z.normalized,z.colorSpace),ut=i.get(b),Tt=i.get(z);if(Tt.__renderTarget=b,!ut.__hasExternalTextures){let L=Math.max(1,b.width>>ht),J=Math.max(1,b.height>>ht);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,ht,Q,L,J,b.depth,0,dt,j,null):e.texImage2D(K,ht,Q,L,J,0,dt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,K,Tt.__webglTexture,0,we(b)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,K,Tt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gi(E,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let it=b.depthTexture,K=it&&it.isDepthTexture?it.type:null,ht=v(b.stencilBuffer,K),dt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(b),ht,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(b),ht,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ht,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,E)}else{let it=b.textures;for(let K=0;K<it.length;K++){let ht=it[K],dt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),Q=S(ht.internalFormat,dt,j,ht.normalized,ht.colorSpace);ft(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(b),Q,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fn(E,b,z){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(b.depthTexture);K.__renderTarget=b;let ht=it?b.depthTexture.image[0]:b.depthTexture.image;(!K.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),it?_t(b.depthTexture,0):lt(b.depthTexture,0);let dt=K.__webglTexture,j=we(b),Q=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ut=b.depthTexture.format===Xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===zi)ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,Q,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ut,Q,dt,0);else if(b.depthTexture.format===Xi)ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,Q,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ut,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xn(E){let b=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",K)};it.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=it}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)fn(b.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?fn(b.__webglFramebuffer[0],E,0):fn(b.__webglFramebuffer,E,0);else if(z){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=n.createRenderbuffer(),gi(b.__webglDepthbuffer[it],E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ht)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),gi(b.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(E,b,z){let it=i.get(E);b!==void 0&&Se(it.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Xn(E)}function si(E){let b=E.texture,z=i.get(E),it=i.get(b);E.addEventListener("dispose",F),I(E);let K=E.textures,ht=E.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=b.version,o.memory.textures++),ht){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)z.__webglFramebuffer[j][Q]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(dt)for(let j=0,Q=K.length;j<Q;j++){let ut=i.get(K[j]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ft(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let Q=K[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let ut=r.convert(Q.format,Q.colorSpace),Tt=r.convert(Q.type),L=S(Q.internalFormat,ut,Tt,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),J=we(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,L,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),gi(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),pe(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Se(z.__webglFramebuffer[j][Q],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Se(z.__webglFramebuffer[j],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,Q=K.length;j<Q;j++){let ut=K[j],Tt=i.get(ut),L=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,Tt.__webglTexture),pe(L,ut),Se(z.__webglFramebuffer,E,ut,n.COLOR_ATTACHMENT0+j,L,0),M(ut)&&y(L)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),pe(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Se(z.__webglFramebuffer[Q],E,b,n.COLOR_ATTACHMENT0,j,Q);else Se(z.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,j,0);M(b)?y(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Xn(E)}function B(E){let b=E.textures;for(let z=0,it=b.length;z<it;z++){let K=b[z];if(M(K)&&K.mipmapsAutoUpdate===!0){let ht=A(E),dt=i.get(K).__webglTexture;e.bindTexture(ht,dt),y(ht),e.unbindTexture()}}}let ri=[];function be(E){if(E.samples>0){if(ft(E)===!1){let b=E.textures,z=E.width,it=E.height,K=n.COLOR_BUFFER_BIT,ht=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(E),j=b.length>1;if(j)for(let ut=0;ut<b.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<b.length;ut++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let Tt=i.get(b[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,z,it,0,0,z,it,K,n.NEAREST),l===!0&&(ri.length=0,ri.push(n.COLOR_ATTACHMENT0+ut),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ri.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ri))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ut=0;ut<b.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let Tt=i.get(b[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function we(E){return Math.min(s.maxSamples,E.samples)}function ft(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ze(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function zt(E,b){let z=E.colorSpace,it=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Oo&&z!==ds&&(re.getTransfer(z)===fe?(it!==Cn||K!==kn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",z)),b}function qt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=et,this.getTextureUnits=xt,this.setTextureUnits=wt,this.setTexture2D=lt,this.setTexture2DArray=bt,this.setTexture3D=Ut,this.setTextureCube=_t,this.rebindTextures=ii,this.setupRenderTarget=si,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Xn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ft,this.dispose=k}function dy(n,t){function e(i,s=ds){let r,o=re.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return n.BYTE;if(i===Eu)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===cc)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===Cn)return n.RGBA;if(i===zi)return n.DEPTH_COMPONENT;if(i===Xi)return n.DEPTH_STENCIL;if(i===fc)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===Vs)return n.RG;if(i===pc)return n.RG_INTEGER;if(i===mc)return n.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===xc||i===_c||i===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===Mc||i===Sc||i===bc||i===wc||i===pa||i===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yc||i===Mc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bc)return r.COMPRESSED_R11_EAC;if(i===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pa)return r.COMPRESSED_RG11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ac||i===Ec||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===Vc||i===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hc||i===Wc||i===ma||i===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qe({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Vi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new nf,m={},_=e.getContextAttributes(),M=null,y=null,A=[],S=[],v=new Nt,w=null,I=null,R=new bn;R.viewport=new me;let D=new bn;D.viewport=new me;let F=[R,D],N=new rc,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let lt=A[H];return lt===void 0&&(lt=new Yr,A[H]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(H){let lt=A[H];return lt===void 0&&(lt=new Yr,A[H]=lt),lt.getGripSpace()},this.getHand=function(H){let lt=A[H];return lt===void 0&&(lt=new Yr,A[H]=lt),lt.getHandSpace()};function Z(H){let lt=S.indexOf(H.inputSource);if(lt===-1)return;let bt=A[lt];bt!==void 0&&(bt.update(H.inputSource,H.frame,c||o),bt.dispatchEvent({type:H.type,data:H.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",tt);for(let H=0;H<A.length;H++){let lt=S[H];lt!==null&&(S[H]=null,A[H].disconnect(lt))}O=null,k=null,p.reset();for(let H in m)delete m[H];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,y=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ut=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?Xi:zi,Ut=_.stencil?or:Ai);let Yt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Zn(u.textureWidth,u.textureHeight,{format:Cn,type:kn,depthTexture:new us(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Zn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(H){for(let lt=0;lt<H.removed.length;lt++){let bt=H.removed[lt],Ut=S.indexOf(bt);Ut>=0&&(S[Ut]=null,A[Ut].disconnect(bt))}for(let lt=0;lt<H.added.length;lt++){let bt=H.added[lt],Ut=S.indexOf(bt);if(Ut===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=S.length){S.push(bt),Ut=Yt;break}else if(S[Yt]===null){S[Yt]=bt,Ut=Yt;break}if(Ut===-1)break}let _t=A[Ut];_t&&_t.connect(bt)}}function Y(H,lt){lt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(lt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let lt=H.near,bt=H.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),N.near=D.near=R.near=lt,N.far=D.far=R.far=bt,(O!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,k=N.far),N.layers.mask=H.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ut=H.parent,_t=N.cameras;Y(N,Ut);for(let Yt=0;Yt<_t.length;Yt++)Y(_t[Yt],Ut);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),et(H,N,Ut)};function et(H,lt,bt){bt===null?H.matrix.copy(lt.matrixWorld):(H.matrix.copy(bt.matrixWorld),H.matrix.invert(),H.matrix.multiply(lt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(lt.projectionMatrix),H.projectionMatrixInverse.copy(lt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=zl*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(H){return m[H]};let xt=null;function wt(H,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ut=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Ut=!0);for(let kt=0;kt<bt.length;kt++){let pe=bt[kt],Me=null;if(d!==null)Me=d.getViewport(pe);else{let un=f.getViewSubImage(u,pe);Me=un.viewport,kt===0&&(t.setRenderTargetTextures(y,un.colorTexture,un.depthStencilTexture),t.setRenderTarget(y))}let ie=F[kt];ie===void 0&&(ie=new bn,ie.layers.enable(kt),ie.viewport=new me,F[kt]=ie),ie.matrix.fromArray(pe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(pe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Me.x,Me.y,Me.width,Me.height),kt===0&&(N.matrix.copy(ie.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ut===!0&&N.cameras.push(ie)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let kt=f.getDepthInformation(bt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let kt=0;kt<bt.length;kt++){let pe=bt[kt].camera;if(pe){let Me=m[pe];Me||(Me=new Zo,m[pe]=Me);let ie=f.getCameraImage(pe);Me.sourceTexture=ie}}}}for(let bt=0;bt<A.length;bt++){let Ut=S[bt],_t=A[bt];Ut!==null&&_t!==void 0&&_t.update(Ut,lt,c||o)}xt&&xt(H,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let at=new a0;at.setAnimationLoop(wt),this.setAnimationLoop=function(H){xt=H},this.dispose=function(){}}},gy=new Kt,x0=new Wt;x0.set(-1,0,0,0,1,0,0,0,1);function xy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Bu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(x0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _y(n,t,e,i){let s={},r={};function o(_,M){let y=M.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let A=M.program;i.updateUBOMapping(_,A);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=n.createBuffer(),y=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,v=y.length;S<v;S++){let w=y[S];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],S,I,A);else h(w,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,y,A){if(u(_,M,y,A)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let I=0;I<v.length;I++){let R=v[I],D=x(R,!0);f(R,_.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function u(_,M,y,A){let S=_.value,v=M+"_"+y;if(Array.isArray(S)){A[v]===void 0&&(A[v]=[]);let w=A[v],I=!1;for(let R=0;R<S.length;R++)d(S[R],w,R)===!0&&(I=!0);return I}return d(S,A,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let A=M[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let M=_.uniforms,y=0,A=16;for(let v=0,w=M.length;v<w;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,D=I.length;R<D;R++){let F=I[R],N=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(M[v])||Array.isArray(F.value),k=y;for(let W=0,tt=N.length;W<tt;W++){let Y=N[W],et=x(Y,O),xt=y%A,wt=xt%et.boundary,at=xt+wt;y+=wt,at!==0&&A-at<et.storage&&(y+=A-at),W===0&&(k=y),y+=et.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((y-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let S=y%A;return S>0&&(y+=A-S),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function yy(){return qi===null&&(qi=new cs(vy,16,16,Vs,Ei),qi.name="DFG_LUT",qi.minFilter=je,qi.magFilter=je,qi.wrapS=Bi,qi.wrapT=Bi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var th=class{constructor(t={}){let{canvas:e=Dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=kn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=d,p=new Set([mc,pc,dc]),m=new Set([kn,Ai,to,or,hc,uc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,v=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,N=null,O=null,k=null;this._outputColorSpace=$n;let Z=0,W=0,tt=null,Y=-1,et=null,xt=new me,wt=new me,at=null,H=new Ct(0),lt=0,bt=e.width,Ut=e.height,_t=1,Yt=null,Ge=null,kt=new me(0,0,bt,Ut),pe=new me(0,0,bt,Ut),Me=!1,ie=new Is,un=new Wl,Le=!1,ni=!1,Se=new Kt,gi=new P,fn=new me,Xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function si(){return tt===null?_t:1}let B=i;function ri(T,U){return e.getContext(T,U)}let be,we,ft,Ze,zt,qt,E,b,z,it,K,ht,dt,j,Q,ut,Tt,L,J,st,ct,gt,yt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),B===null){let U="webgl2";if(B=ri(U,T),B===null)throw ri(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Bt("WebGLRenderer: "+T.message),T}function Vt(){be=new P_(B),be.init(),ct=new dy(B,be),we=new y_(B,be,t,ct),ft=new uy(B,be),we.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),N=B.createFramebuffer(),O=B.createFramebuffer(),k=B.createFramebuffer(),Ze=new N_(B),zt=new jv,qt=new fy(B,be,ft,zt,we,ct,Ze),E=new I_(R),b=new Dg(B),gt=new __(B,b),z=new L_(B,b,Ze,gt),it=new F_(B,z,b,gt,Ze),L=new U_(B,we,qt),Q=new M_(zt),K=new Jv(R,E,be,we,gt,Q),ht=new xy(R,zt),dt=new Kv,j=new ry(be),Tt=new x_(R,E,ft,it,g,l),ut=new hy(R,it,we),yt=new _y(B,Ze,we,ft),J=new v_(B,be,Ze),st=new D_(B,be,Ze),Ze.programs=K.programs,R.capabilities=we,R.extensions=be,R.properties=zt,R.renderLists=dt,R.shadowMap=ut,R.state=ft,R.info=Ze}x!==kn&&(I=new B_(x,e.width,e.height,a,s,r));let rt=new sf(R,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T===void 0||T===_t||(_t=T,this.setSize(bt,Ut,!1))},this.getSize=function(T){return T.set(bt,Ut)},this.setSize=function(T,U,q=!0){if(rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=T,Ut=U,e.width=Math.floor(T*_t),e.height=Math.floor(U*_t),q===!0&&(e.style.width=T+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(bt*_t,Ut*_t).floor()},this.setDrawingBufferSize=function(T,U,q){bt=T,Ut=U,_t=q,e.width=Math.floor(T*q),e.height=Math.floor(U*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===kn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(xt)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,U,q,V){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,U,q,V),ft.viewport(xt.copy(kt).multiplyScalar(si()).round())},this.getScissor=function(T){return T.copy(pe)},this.setScissor=function(T,U,q,V){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,U,q,V),ft.scissor(wt.copy(pe).multiplyScalar(si()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){ft.setScissorTest(Me=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){Ge=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,q=!0){let V=0;if(T){let G=!1;if(tt!==null){let pt=tt.texture.format;G=p.has(pt)}if(G){let pt=tt.texture.type,At=m.has(pt),mt=Tt.getClearColor(),St=Tt.getClearAlpha(),Dt=mt.r,Gt=mt.g,se=mt.b;At?(_[0]=Dt,_[1]=Gt,_[2]=se,_[3]=St,B.clearBufferuiv(B.COLOR,0,_)):(M[0]=Dt,M[1]=Gt,M[2]=se,M[3]=St,B.clearBufferiv(B.COLOR,0,M))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),I!==null&&I.dispose(),Tt.dispose(),dt.dispose(),j.dispose(),qt.dispose(),zt.dispose(),E.dispose(),it.dispose(),z.dispose(),gt.dispose(),yt.dispose(),K.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",dd),rt.removeEventListener("sessionend",pd),Zs.stop()};function $t(T){T.preventDefault(),Fu("WebGLRenderer: Context Lost."),D=!0}function Pt(){Fu("WebGLRenderer: Context Restored."),D=!1;let T=Ze.autoReset,U=ut.enabled,q=ut.autoUpdate,V=ut.needsUpdate,G=ut.type;Vt(),Ze.autoReset=T,ut.enabled=U,ut.autoUpdate=q,ut.needsUpdate=V,ut.type=G}function Mt(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let U=T.target;U.removeEventListener("dispose",Zt),He(U)}function He(T){xi(T),zt.remove(T)}function xi(T){let U=zt.get(T).programs;U!==void 0&&(U.forEach(function(q){K.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,q,V,G,pt){U===null&&(U=Xn);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=Gm(T,U,q,V,G);ft.setMaterial(V,At);let St=q.index,Dt=1;if(V.wireframe===!0){if(St=z.getWireframeAttribute(q),St===void 0)return;Dt=2}let Gt=q.drawRange,se=q.attributes.position,Rt=Gt.start*Dt,te=(Gt.start+Gt.count)*Dt;pt!==null&&(Rt=Math.max(Rt,pt.start*Dt),te=Math.min(te,(pt.start+pt.count)*Dt)),St!==null?(Rt=Math.max(Rt,0),te=Math.min(te,St.count)):se!=null&&(Rt=Math.max(Rt,0),te=Math.min(te,se.count));let De=te-Rt;if(De<0||De===1/0)return;gt.setup(G,V,mt,q,St);let _e,xe=J;if(St!==null&&(_e=b.get(St),xe=st,xe.setIndex(_e)),G.isMesh)V.wireframe===!0?(ft.setLineWidth(V.wireframeLinewidth*si()),xe.setMode(B.LINES)):xe.setMode(B.TRIANGLES);else if(G.isLine){let vn=V.linewidth;vn===void 0&&(vn=1),ft.setLineWidth(vn*si()),G.isLineSegments?xe.setMode(B.LINES):G.isLineLoop?xe.setMode(B.LINE_LOOP):xe.setMode(B.LINE_STRIP)}else G.isPoints?xe.setMode(B.POINTS):G.isSprite&&xe.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(be.get("WEBGL_multi_draw"))xe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let vn=G._multiDrawStarts,Et=G._multiDrawCounts,En=G._multiDrawCount,ue=St?b.get(St).bytesPerElement:1,Js=zt.get(V).currentProgram.getUniforms();for(let yn=0;yn<En;yn++)Js.setValue(B,"_gl_DrawID",yn),xe.render(vn[yn]/ue,Et[yn])}else if(G.isInstancedMesh)xe.renderInstances(Rt,De,G.count);else if(q.isInstancedBufferGeometry){let vn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,vn);xe.renderInstances(Rt,De,Et)}else xe.render(Rt,De)};function fd(T,U,q,V){F!==null&&T.isNodeMaterial&&F.setObject(V,T),Le===!0&&Q.setState(T,q,!1),T.transparent===!0&&T.side===ci&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,Co(T,U,V),T.side=Bs,T.needsUpdate=!0,Co(T,U,V),T.side=ci):Co(T,U,V)}this.compile=function(T,U,q=null){q===null&&(q=T),F!==null&&F.renderStart(T,U,q),S=j.get(q),S.init(U),w.push(S),q.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),ni=this.localClippingEnabled,Le=Q.init(this.clippingPlanes,ni),Le===!0&&Q.setGlobalState(this.clippingPlanes,U),F!==null&&ut.render(S.state.shadowsArray,q,U);let V=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let mt=pt[At];fd(mt,q,U,G),V.add(mt)}else fd(pt,q,U,G),V.add(pt)}),S=w.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(T,U,q=null){let V=this.compile(T,U,q);return new Promise(G=>{function pt(){if(V.forEach(function(At){let St=zt.get(At).currentProgram;(St===void 0||St.isReady())&&V.delete(At)}),V.size===0){G(T);return}setTimeout(pt,10)}be.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Lh=null;function zm(T){Lh&&Lh(T)}function dd(){Zs.stop()}function pd(){Zs.start()}let Zs=new a0;Zs.setAnimationLoop(zm),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(T){Lh=T,rt.setAnimationLoop(T),T===null?Zs.stop():Zs.start()},rt.addEventListener("sessionstart",dd),rt.addEventListener("sessionend",pd),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(T,U);let q=rt.enabled===!0&&rt.isPresenting===!0,V=I!==null&&(tt===null||q)&&I.begin(R,tt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,tt),S=j.get(T,w.length),S.init(U),S.state.textureUnits=qt.getTextureUnits(),w.push(S),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?un.setFromArrayCamera(U):ie.setFromProjectionMatrix(Se,ai,U.reversedDepth),ni=this.localClippingEnabled,Le=Q.init(this.clippingPlanes,ni),A=dt.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Dh(At,U,-1/0,R.sortObjects)}Dh(T,U,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Yt,Ge),ii=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ii&&Tt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Le===!0&&Q.beginShadows();let G=S.state.shadowsArray;if(ut.render(G,T,U),Le===!0&&Q.endShadows(),(V&&I.hasRenderPass())===!1){let At=A.opaque,mt=A.transmissive;if(S.setupLights(),U.isArrayCamera){let St=U.cameras;if(mt.length>0)for(let Dt=0,Gt=St.length;Dt<Gt;Dt++){let se=St[Dt];gd(At,mt,T,se)}ii&&Tt.render(T);for(let Dt=0,Gt=St.length;Dt<Gt;Dt++){let se=St[Dt];md(A,T,se,se.viewport)}}else mt.length>0&&gd(At,mt,T,U),ii&&Tt.render(T),md(A,T,U)}tt!==null&&W===0&&(qt.updateMultisampleRenderTarget(tt),qt.updateRenderTargetMipmap(tt)),V&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),gt.resetDefaultState(),Y=-1,et=null,w.pop(),w.length>0?(S=w[w.length-1],qt.setTextureUnits(S.state.textureUnits),Le===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,F!==null&&F.renderEnd()};function Dh(T,U,q,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let At=U.isArrayCamera?un:ie;if(!T.frustumCulled||T.intersectsFrustum(At)){V&&fn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let mt=it.update(T),St=T.material;St.visible&&A.push(T,mt,St,q,fn.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let At=U.isArrayCamera?un:ie;if(!T.frustumCulled||T.intersectsFrustum(At)){let mt=it.update(T),St=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),fn.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),fn.copy(mt.boundingSphere.center)),fn.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(St)){let Dt=mt.groups;for(let Gt=0,se=Dt.length;Gt<se;Gt++){let Rt=Dt[Gt],te=St[Rt.materialIndex];te&&te.visible&&A.push(T,mt,te,q,fn.z,Rt,U)}}else St.visible&&A.push(T,mt,St,q,fn.z,null,U)}}}let pt=T.children;for(let At=0,mt=pt.length;At<mt;At++)Dh(pt[At],U,q,V)}function md(T,U,q,V){let{opaque:G,transmissive:pt,transparent:At}=T;S.setupLightsView(q),Le===!0&&Q.setGlobalState(R.clippingPlanes,q),V&&ft.viewport(xt.copy(V)),G.length>0&&el(G,U,q),pt.length>0&&el(pt,U,q),At.length>0&&el(At,U,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function gd(T,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Rt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Zn(1,1,{generateMipmaps:!0,type:Rt?Ei:kn,minFilter:Ti,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let pt=S.state.transmissionRenderTarget[V.id],At=V.viewport||xt;pt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),St=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(H),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),ii&&Tt.render(q);let Gt=R.toneMapping;R.toneMapping=Wi;let se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Le===!0&&Q.setGlobalState(R.clippingPlanes,V),el(T,q,V),qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let te=0,De=U.length;te<De;te++){let _e=U[te],{object:xe,geometry:vn,material:Et,group:En}=_e;if(Et.side===ci&&xe.layers.test(V.layers)){let ue=Et.side;Et.side=pn,Et.needsUpdate=!0,xd(xe,q,V,vn,Et,En),Et.side=ue,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,St,Dt),R.setClearColor(H,lt),se!==void 0&&(V.viewport=se),R.toneMapping=Gt}function el(T,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,pt=T.length;G<pt;G++){let At=T[G],{object:mt,geometry:St,group:Dt}=At,Gt=At.material;Gt.allowOverride===!0&&V!==null&&(Gt=V),mt.layers.test(q.layers)&&xd(mt,U,q,St,Gt,Dt)}}function xd(T,U,q,V,G,pt){F!==null&&G.isNodeMaterial&&F.setObject(T,G),T.onBeforeRender(R,U,q,V,G,pt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(R,U,q,V,T,pt),G.transparent===!0&&G.side===ci&&G.forceSinglePass===!1?(G.side=pn,G.needsUpdate=!0,R.renderBufferDirect(q,U,V,G,T,pt),G.side=Bs,G.needsUpdate=!0,R.renderBufferDirect(q,U,V,G,T,pt),G.side=ci):R.renderBufferDirect(q,U,V,G,T,pt),T.onAfterRender(R,U,q,V,G,pt)}function _d(T){let U=0;for(let q of T)q.texture!==null&&U++;return U}function Co(T,U,q){U.isScene!==!0&&(U=Xn);let V=zt.get(T),G=S.state.lights,pt=S.state.shadowsArray,At=G.state.version,mt=K.getParameters(T,G.state,pt,U,q,S.state.lightProbeGridArray),St=K.getProgramCacheKey(mt),Dt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=E.get(T.envMap||V.environment,Gt),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Zt),Dt=new Map,V.programs=Dt,V.programVariants=new Map);let se=Dt.get(St);if(se!==void 0){if(V.currentProgram===se&&V.lightsStateVersion===At)return yd(T,mt),se}else mt.uniforms=K.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,q,mt),T.onBeforeCompile(mt,R),se=K.acquireProgram(mt,St),Dt.set(St,se),V.uniforms=mt.uniforms;let Rt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),yd(T,mt),V.needsLights=Wm(T),V.lightsStateVersion=At,V.needsLights&&(Rt.ambientLightColor.value=G.state.ambient,Rt.sunLights.value=G.state.sun,Rt.sunLightShadows.value=G.state.sunShadow,Rt.directionalLights.value=G.state.directional,Rt.directionalLightShadows.value=G.state.directionalShadow,Rt.spotLights.value=G.state.spot,Rt.spotLightShadows.value=G.state.spotShadow,Rt.rectAreaLights.value=G.state.rectArea,Rt.ltc_1.value=G.state.rectAreaLTC1,Rt.ltc_2.value=G.state.rectAreaLTC2,Rt.pointLights.value=G.state.point,Rt.pointLightShadows.value=G.state.pointShadow,Rt.hemisphereLights.value=G.state.hemi,Rt.sunShadowMatrix.value=G.state.sunShadowMatrix,Rt.sunShadowCascade.value=G.state.sunShadowCascade,Rt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Rt.spotLightMatrix.value=G.state.spotLightMatrix,Rt.spotLightMap.value=G.state.spotLightMap,Rt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=_d(S.state.lightProbeGridArray),V.currentProgram=se,V.uniformsList=null,se}function Vm(T,U,q,V,G){let pt=zt.get(T),At=pt.currentProgram.id+","+V+","+G,mt=pt.programVariants.get(At);return mt===void 0?(mt=Co(T,U,q),pt.programVariants.set(At,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=V,pt.toneMapping=G),mt}function vd(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=no.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function yd(T,U){let q=zt.get(T);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Gm(T,U,q,V,G){U.isScene!==!0&&(U=Xn),qt.resetTextureUnits();let pt=U.fog,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,mt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:re.workingColorSpace,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Dt=E.get(V.envMap||At,St),Gt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,De=!!q.morphAttributes.color,_e=Wi;V.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(_e=R.toneMapping);let xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vn=xe!==void 0?xe.length:0,Et=zt.get(V),En=S.state.lights;if(Le===!0&&(ni===!0||T!==et)){let ve=T===et&&V.id===Y;Q.setState(V,T,ve)}let ue=!1,Js=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==En.state.version||G.isBatchedMesh&&Et.batching===!1||!G.isBatchedMesh&&Et.batching===!0||G.isBatchedMesh&&Et.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Et.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Et.instancing===!1||!G.isInstancedMesh&&Et.instancing===!0||G.isSkinnedMesh&&Et.skinning===!1||!G.isSkinnedMesh&&Et.skinning===!0||G.isInstancedMesh&&Et.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Et.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Et.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Et.instancingMorph===!1&&G.morphTexture!==null||Et.envMap!==Dt||V.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Gt||Et.vertexTangents!==se||Et.morphTargets!==Rt||Et.morphNormals!==te||Et.morphColors!==De||Et.morphTargetsCount!==vn||Et.numLightProbeGrids!==_d(S.state.lightProbeGridArray)?ue=!0:(Et.outputColorSpace!==mt||Et.toneMapping!==_e)&&(Js=!0):(ue=!0,Et.__version=V.version);let yn=Et.currentProgram;(ue===!0||Js===!0)&&(yn=Js===!0?Vm(V,U,G,mt,_e):Co(V,U,G),F&&V.isNodeMaterial&&F.onUpdateProgram(V,yn,Et));let nl=!1,Ms=!1,js=!1,le=yn.getUniforms(),sn=Et.uniforms;if(ft.useProgram(yn.program)&&(nl=!0,Ms=!0,js=!0),V.id!==Y&&(Y=V.id,Ms=!0),nl||et!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),le.setValue(B,"projectionMatrix",T.projectionMatrix),le.setValue(B,"viewMatrix",T.matrixWorldInverse);let Je=le.map.cameraPosition;Je!==void 0&&Je.setValue(B,gi.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&le.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&le.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,Ms=!0,js=!0)}if(Et.needsLights&&(En.state.sunShadowMap.length>0&&le.setValue(B,"sunShadowMap",En.state.sunShadowMap,qt),En.state.directionalShadowMap.length>0&&le.setValue(B,"directionalShadowMap",En.state.directionalShadowMap,qt),En.state.spotShadowMap.length>0&&le.setValue(B,"spotShadowMap",En.state.spotShadowMap,qt),En.state.pointShadowMap.length>0&&le.setValue(B,"pointShadowMap",En.state.pointShadowMap,qt)),G.isSkinnedMesh){le.setOptional(B,G,"bindMatrix"),le.setOptional(B,G,"bindMatrixInverse");let ve=G.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),le.setValue(B,"boneTexture",ve.boneTexture,qt))}G.isBatchedMesh&&(le.setOptional(B,G,"batchingTexture"),le.setValue(B,"batchingTexture",G._matricesTexture,qt),le.setOptional(B,G,"batchingIdTexture"),le.setValue(B,"batchingIdTexture",G._indirectTexture,qt),le.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&le.setValue(B,"batchingColorTexture",G._colorsTexture,qt));let _i=q.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&L.update(G,q,yn),(Ms||Et.receiveShadow!==G.receiveShadow)&&(Et.receiveShadow=G.receiveShadow,le.setValue(B,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=yy()),Ms){if(le.setValue(B,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&Hm(sn,js),pt&&V.fog===!0&&ht.refreshFogUniforms(sn,pt),ht.refreshMaterialUniforms(sn,V,_t,Ut,S.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ve=y,Je=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(ve.textures[Je]=Ui.texture,ve.min[Je]=Ui.boundingBox.min,ve.max[Je]=Ui.boundingBox.max,ve.resolution[Je]=Ui.resolution,ve.intensity[Je]=Ui.intensity,Je++);for(let Ui in ve)ve[Ui].length=Je;sn.probesSH.value=ve.textures,sn.probesMin.value=ve.min,sn.probesMax.value=ve.max,sn.probesResolution.value=ve.resolution,sn.probesIntensity.value=ve.intensity}no.upload(B,vd(Et),sn,qt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(no.upload(B,vd(Et),sn,qt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&le.setValue(B,"center",G.center),le.setValue(B,"modelViewMatrix",G.modelViewMatrix),le.setValue(B,"normalMatrix",G.normalMatrix),le.setValue(B,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let ve=V.uniformsGroups;for(let Je=0,Ui=ve.length;Je<Ui;Je++){let Sd=ve[Je];yt.update(Sd,yn),yt.bind(Sd,yn)}}return yn}function Hm(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Wm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(T,U,q){let V=zt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=U,zt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let q=zt.get(T);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,q=0){tt=T,Z=U,W=q;let V=null,G=!1,pt=!1;if(T){let mt=zt.get(T);if(mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),xt.copy(T.viewport),wt.copy(T.scissor),at=T.scissorTest,ft.viewport(xt),ft.scissor(wt),ft.setScissorTest(at),Y=-1;return}else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(T);else if(mt.__hasExternalTextures)qt.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(mt.__boundDepthTexture!==Gt){if(Gt!==null&&zt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(pt=!0);let Dt=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Dt[U])?V=Dt[U][q]:V=Dt[U],G=!0):T.samples>0&&qt.useMultisampledRTT(T)===!1?V=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Dt)?V=Dt[q]:V=Dt,xt.copy(T.viewport),wt.copy(T.scissor),at=T.scissorTest}else xt.copy(kt).multiplyScalar(_t).round(),wt.copy(pe).multiplyScalar(_t).round(),at=Me;if(q!==0&&(V=N),ft.bindFramebuffer(B.FRAMEBUFFER,V)&&ft.drawBuffers(T,V),ft.viewport(xt),ft.scissor(wt),ft.setScissorTest(at),G){let mt=zt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,q)}else if(pt){let mt=U;for(let St=0;St<T.textures.length;St++){let Dt=zt.get(T.textures[St]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+St,Dt.__webglTexture,q,mt)}}else if(T!==null&&q!==0){let mt=zt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,q)}Y=-1};function Md(T){let U=zt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=we.textureFormatReadable(T.format),U.__typeReadable=we.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,q,V,G,pt,At,mt=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St){let Dt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,St);try{let Gt=T.textures[mt],se=Gt.format,Rt=Gt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let te=Md(Gt);if(te.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&q>=0&&q<=T.height-G&&B.readPixels(U,q,V,G,ct.convert(se),ct.convert(Rt),pt)}finally{ft.bindFramebuffer(B.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,U,q,V,G,pt,At,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St)if(U>=0&&U<=T.width-V&&q>=0&&q<=T.height-G){let Dt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,St);let Gt=T.textures[mt],se=Gt.format,Rt=Gt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let te=Md(Gt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.bufferData(B.PIXEL_PACK_BUFFER,pt.byteLength,B.STREAM_READ),B.readPixels(U,q,V,G,ct.convert(se),ct.convert(Rt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(B.READ_FRAMEBUFFER,Dt);let _e=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Up(B,_e,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(De),B.deleteSync(_e),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,q=0){let V=Math.pow(2,-q),G=Math.floor(T.image.width*V),pt=Math.floor(T.image.height*V),At=U!==null?U.x:0,mt=U!==null?U.y:0;qt.setTexture2D(T,0),ft.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,At,mt,G,pt),ft.unbindTexture()},this.copyTextureToTexture=function(T,U,q=null,V=null,G=0,pt=0){let At,mt,St,Dt,Gt,se,Rt,te,De,_e=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(q!==null)At=q.max.x-q.min.x,mt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Gt=q.min.y,se=q.isBox3?q.min.z:0;else{let le=Math.pow(2,-G);At=Math.floor(T.width*le),mt=Math.floor(T.height*le),T.isDataArrayTexture?St=_e.depth:T.isData3DTexture?St=Math.floor(_e.depth*le):St=1,Dt=0,Gt=0,se=0}V!==null?(Rt=V.x,te=V.y,De=V.z):(Rt=0,te=0,De=0);let xe=ct.convert(U.format),vn=ct.convert(U.type),Et;U.isData3DTexture?(qt.setTexture3D(U,0),Et=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qt.setTexture2DArray(U,0),Et=B.TEXTURE_2D_ARRAY):(qt.setTexture2D(U,0),Et=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let En=ft.getParameter(B.UNPACK_ROW_LENGTH),ue=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),Js=ft.getParameter(B.UNPACK_SKIP_PIXELS),yn=ft.getParameter(B.UNPACK_SKIP_ROWS),nl=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,_e.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Dt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Gt),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,se);let Ms=T.isDataArrayTexture||T.isData3DTexture,js=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let le=zt.get(T),sn=zt.get(U),_i=zt.get(le.__renderTarget),ve=zt.get(sn.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,_i.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Je=0;Je<St;Je++)Ms&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,G,se+Je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(U).__webglTexture,pt,De+Je)),B.blitFramebuffer(Dt,Gt,Dt+At,Gt+mt,Rt,te,Rt+At,te+mt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||zt.has(T)){let le=zt.get(T),sn=zt.get(U);ft.bindFramebuffer(B.READ_FRAMEBUFFER,O),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let _i=0;_i<St;_i++)Ms?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,le.__webglTexture,G,se+_i):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,G),js?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,sn.__webglTexture,pt,De+_i):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,sn.__webglTexture,pt),G!==0?B.blitFramebuffer(Dt,Gt,Dt+At,Gt+mt,Rt,te,Rt+At,te+mt,B.COLOR_BUFFER_BIT,B.NEAREST):js?B.copyTexSubImage3D(Et,pt,Rt,te,De+_i,Dt,Gt,At,mt):B.copyTexSubImage2D(Et,pt,Rt,te,Dt,Gt,At,mt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else js?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Et,pt,Rt,te,De,At,mt,St,xe,vn,_e.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,pt,Rt,te,De,_e.width,_e.height,St,xe,_e.data):B.texSubImage3D(Et,pt,Rt,te,De,At,mt,St,xe,vn,_e):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pt,Rt,te,At,mt,xe,vn,_e.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pt,Rt,te,_e.width,_e.height,xe,_e.data):B.texSubImage2D(B.TEXTURE_2D,pt,Rt,te,At,mt,xe,vn,_e);ft.pixelStorei(B.UNPACK_ROW_LENGTH,En),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Js),ft.pixelStorei(B.UNPACK_SKIP_ROWS,yn),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,nl),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),ft.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qt.setTextureCube(T,0):T.isData3DTexture?qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qt.setTexture2DArray(T,0):qt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){Z=0,W=0,tt=null,ft.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var $i=Math.PI*2,M0={wood:0,clay:1,stone:2,metal:3,crystal:4,cloth:5,lamp:6,thatch:7};function ps(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var lr=class{constructor(){this.p=[],this.n=[],this.b=[],this.x=[]}tri(t,e,i,s,r=[0,1,0,0]){if(!s){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];s=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]]}let o=Math.hypot(...s)||1;for(let a of[t,e,i])this.p.push(a[0],a[1],a[2]),this.b.push(a[3]||0,a[4]||0,a[5]||0),this.n.push(s[0]/o,s[1]/o,s[2]/o),this.x.push(...r)}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}geo(){let t=new Be,e=(i,s,r)=>t.setAttribute(i,new Jt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("aB",this.b,3),e("aX",this.x,4),t}};function of(n){let t=new lr,e=[n,1,0,0],i=[n,1.22,0,0],s=.5,r=(o,a)=>[o[0]*s,o[1]*s,o[2]*s,...[0,1,2].map(l=>l===a?0:-o[l])];for(let o=0;o<3;o++)for(let a of[-1,1]){let l=(o+1)%3,c=(o+2)%3,h=(d,g)=>{let x=[0,0,0];return x[o]=a,x[l]=d,x[c]=g,r(x,o)},f=[0,0,0];f[o]=a;let u=[h(-1,-1),h(1,-1),h(1,1),h(-1,1)];a<0&&u.reverse(),t.quad(...u,f,e);for(let d of[-1,1]){let g=(m,_)=>{let M=[0,0,0];return M[o]=a,M[l]=d,M[c]=m,r(M,_)},x=[0,0,0];x[o]=a,x[l]=d;let p=[g(-1,o),g(-1,l),g(1,l),g(1,o)];a*d<0&&p.reverse(),t.quad(...p,x,i)}}for(let o of[-1,1])for(let a of[-1,1])for(let l of[-1,1]){let c=[o,a,l],h=[r(c,0),r(c,1),r(c,2)];o*a*l<0&&h.reverse(),t.tri(...h,c,i)}return t.geo()}function hi(n,t,{smooth:e=!1,off:i=0,wob:s=0,seed:r=3}={}){let o=new lr,a=ps(r),l=Array.from({length:t},()=>1+(a()-.5)*s),c=(h,f)=>{let u=(f+i)/t*$i,d=n[h][0]*l[f%t];return[Math.sin(u)*d,n[h][1],Math.cos(u)*d]};for(let h=0;h<n.length-1;h++)for(let f=0;f<t;f++){let u=c(h,f),d=c(h,f+1),g=c(h+1,f+1),x=c(h+1,f),p=[0,n[h][2]??1,n[h][3]||0,0];n[h][0]>1e-4&&o.tri(u,d,g,null,p),n[h+1][0]>1e-4&&o.tri(u,g,x,null,p)}return o.geo()}function _0(n,t=.24,e=1){let i=new Ps(.5,e),s=i.attributes.position,r=ps(n),o={},a=new lr,l=[];for(let c=0;c<s.count;c++){let h=[s.getX(c),s.getY(c),s.getZ(c)].map(u=>u.toFixed(2)).join(),f=o[h]||(o[h]=1-r()*t);l.push([s.getX(c)*f,s.getY(c)*f,s.getZ(c)*f])}for(let c=0;c<l.length;c+=3)a.tri(l[c],l[c+1],l[c+2]);return a.geo()}function My(){let n=new lr,t=7;for(let e=0;e<t;e++){let i=e/t-.5,s=(e+1)/t-.5,r=[0,1,0,1];for(let o of[1,-1]){let a=[[i,-.5,0],[s,-.5,0],[s,.5,0],[i,.5,0]];o<0&&a.reverse(),n.quad(...a,[0,0,o],r)}}return n.geo()}var S0={box:()=>of(.016),block:()=>of(.05),log:()=>hi([[0,-.5,1.45],[.44,-.5,1.3],[.5,-.485],[.5,.485],[.44,.5,1.3],[0,.5]].map((n,t)=>t===3?[.5,.485,1.3]:n),10,{wob:.07}),stake:()=>hi([[0,-.5,1.3],[.5,-.5],[.48,.34,1.45],[0,.5]],9,{wob:.08}),barrel:()=>hi([[0,-.5,.8],[.4,-.5],[.47,-.27,.45],[.49,-.2],[.5,0],[.49,.2,.45],[.47,.27],[.4,.5,.55],[.36,.5,.55],[.35,.46,1.15],[0,.46]],12),keg:()=>hi([[0,-.5,.3],[.42,-.5,.3],[.47,-.34,.5],[.48,-.3,1.5,1],[.49,-.18,1.5,1],[.5,-.15,.55],[.5,.12,.5],[.49,.15,1.5,1],[.48,.27,1.5,1],[.46,.31,.45],[.4,.42,.3],[.12,.42,.3],[.1,.5,2.2,1],[0,.5]],12),jar:()=>hi([[0,-.5,.8],[.26,-.5],[.43,-.26],[.5,0,1.18],[.46,.16,.8],[.36,.27],[.23,.36],[.25,.46,1.2],[.29,.5,.5],[.19,.46,.3],[0,.3]],13),cone:()=>hi([[0,-.5,.7],[.5,-.5],[.48,-.42],[.02,.5],[0,.5]],10,{wob:.03}),dome:()=>hi([[0,-.5,.8],[.5,-.5],[.49,-.2],[.43,.12],[.31,.35],[.15,.47],[0,.5]],14),drum:()=>hi([[0,-.5,.8],[.5,-.5,1.2],[.5,-.4,.7],[.47,-.38],[.47,.38,.7],[.5,.4,1.2],[.5,.5,1.1],[0,.5]],18),hex:()=>hi([[0,-.5,.85],[.54,-.5],[.577,-.42],[.577,.4,1.2],[.53,.5],[0,.5]],6,{off:.5}),crystal:()=>hi([[0,-.5,.8],[.3,-.44,.8],[.5,.1,1.1],[.36,.3,1.35],[0,.5]],6,{wob:.22}),stone:()=>_0(5),ball:()=>hi([[0,-.5,.8],[.19,-.462,.9],[.354,-.354],[.462,-.19],[.497,-.07,.55],[.497,.07,.55],[.462,.19],[.354,.354],[.19,.462,1.15],[.09,.5,1.3],[0,.5]],14),lamp:()=>hi([[0,-.5,.25],[.42,-.5,.25],[.42,-.4,.25],[.34,-.38,1.5,1],[.4,.1,1.5,1],[.34,.24,.25],[.5,.26,.25],[.12,.46,.25],[.1,.5,.25],[0,.5]],8),flag:My,shard:()=>_0(11,.45,0),splint:()=>{let n=new lr,t=[-.5,-.42,-.4],e=[.5,-.5,-.3],i=[.35,-.3,.5],s=[-.4,.5,.1],r=[.3,.42,-.05];return n.tri(t,i,e),n.tri(t,e,r),n.tri(t,r,s),n.tri(e,i,r),n.tri(i,t,s),n.tri(i,s,r),n.geo()}};function b0(n=256){let t=ps(77),e=new Uint8Array(n*n*4),i=d=>{let g=Float32Array.from({length:d*d},()=>t());return(x,p)=>{x*=d,p*=d;let m=Math.floor(x),_=Math.floor(p),M=x-m,y=p-_;M=M*M*(3-2*M),y=y*y*(3-2*y);let A=(S,v)=>g[(v%d+d)%d*d+(S%d+d)%d];return(A(m,_)*(1-M)+A(m+1,_)*M)*(1-y)+(A(m,_+1)*(1-M)+A(m+1,_+1)*M)*y}},s=i(4),r=i(8),o=i(16),a=i(32),l=i(64),c=i(128),h=5,f=Array.from({length:h*h},()=>[t(),t()]);for(let d=0;d<n;d++)for(let g=0;g<n;g++){let x=g/n,p=d/n,m=(d*n+g)*4,_=s(x,p)*.09,M=.55*l(x*.125,p+_)+.3*c(x*.125+.3,p+_)+.25*o(x*.25,p+_),y=.4*r(x,p)+.3*a(x,p)+.35*c(x,p),A=9,S=9,v=x*h+(o(x,p)-.5)*.42,w=p*h+(o(p,x)-.5)*.42,I=Math.floor(v),R=Math.floor(w);for(let D=-1;D<2;D++)for(let F=-1;F<2;F++){let N=f[(R+D+h)%h*h+(I+F+h)%h],O=Math.hypot(I+F+N[0]-v,R+D+N[1]-w);O<A?(S=A,A=O):O<S&&(S=O)}e[m]=M/1.1*255,e[m+1]=y/1.05*255,e[m+2]=Math.min(1,(S-A)*1.6)*255,e[m+3]=(.6*s(x+.2,p)+.4*r(p,x))*255}let u=new cs(e,n,n,Cn);return u.wrapS=u.wrapT=As,u.magFilter=je,u.minFilter=Ti,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}var de={uTime:{value:0},uDet:{value:null},uSkyT:{value:new Ct},uSkyH:{value:new Ct},uGrd:{value:new Ct},uSunV:{value:new P},uSunC:{value:new Ct},uPulse:{value:0},uHot:{value:new Ct(16752688)},uGlow:{value:1},uWind:{value:1},uPaint:{value:new me(0,0,0,0)},uGilt:{value:0}},w0=`
vec3 oVd = normalize(vViewPosition); float oNv = saturate(dot(normal, oVd));
vec3 oRf = reflect(-oVd, normal); vec3 oRw = (vec4(oRf, 0.) * viewMatrix).xyz;
vec3 oEnv = mix(uGrd, mix(uSkyH, uSkyT, saturate(oRw.y * 1.3)), smoothstep(-.25, .15, oRw.y));
float oSp = pow(saturate(dot(oRf, uSunV)), 26.);`;function T0(){let n=new Jr({color:16777215});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,de),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * .24, vec3(1.), cry * .75), cr);`).replace("#include <opaque_fragment>",w0+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .42 + base * oEnv * 1.25 + uSunC * oSp * (.55 + base) * .8, met);
outgoingLight = mix(outgoingLight, outgoingLight * .5 + base * (.2 + .5 * uGlow) + oEnv * pow(1. - oNv, 2.2) * .8 + uSunC * oSp * .7, cry);
outgoingLight += oEnv * pow(1. - oNv, 4.) * .16 * (1. - cry - met);
outgoingLight = mix(outgoingLight, base * (1.5 + .25 * sin(uTime * 3. + vA.z * 40.)) * mix(1., 2., uGlow), vX.z * step(5.5, M));
outgoingLight += uHot * vA.y * (.16 + .3 * uPulse) * (.6 + .9 * pow(1. - oNv, 1.5)) + base * uHot * vA.y * .4;
#include <opaque_fragment>`)},n}function cr(n,t,e){let i=new Jr({vertexColors:!0});return i.onBeforeCompile=s=>{if(Object.assign(s.uniforms,de),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aM; varying vec3 vM; uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM = aM;`+(n?`
vec3 oO = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.)).xyz; float oW = sin(uTime * 1.7 + oO.x * .7 + oO.z * .5) + .5 * sin(uTime * 3.1 + oO.x * 1.9);
transformed.x += oW * aM.z * .05 * uWind; transformed.z += oW * aM.z * .025 * uWind;`:"")),t&&(s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uPaint; uniform float uGilt, uTime;`).replace("#include <color_fragment>",`#include <color_fragment>
float pl = dot(diffuseColor.rgb, vec3(.3, .55, .15)); vec3 pc = uGilt > 1.5 ? .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + uTime * .12 - vViewPosition.y * .35)) : uPaint.rgb;
diffuseColor.rgb = mix(diffuseColor.rgb, pc * (.25 + pl * 1.7), uPaint.a * (1. - vM.y));`)),e){s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkyH;`).replace("#include <opaque_fragment>",`outgoingLight += uSkyH * .045;
#include <opaque_fragment>`);return}s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkyT, uSkyH, uGrd, uSunV, uSunC; varying vec3 vM;`).replace("#include <opaque_fragment>",w0+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .6 + (base + .05) * oEnv * 1.35 + uSunC * oSp * (.5 + base) * .9, ${t?"max(vM.x, uPaint.a * min(uGilt, 1.) * .8)":"vM.x"});
outgoingLight += oEnv * pow(1. - oNv, 4.) * .14 * (1. - vM.x);
outgoingLight = mix(outgoingLight, base * 1.7, vM.y);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"model"+(n?1:0)+(t?1:0)+(e?1:0),i}var oo=n=>new P(n[0],n[1],n[2]),v0=new P(0,1,0),Xe=class{constructor(t=1){this.p=[],this.n=[],this.c=[],this.m=[],this.R=ps(t),this.M=new Kt}put(t,e,i,s={}){t.index&&(t=t.toNonIndexed());let{metal:r=0,glow:o=0,wind:a=null,flat:l=!1,vary:c=.06,tint:h=null}=s;l&&(t=t.clone(),t.computeVertexNormals());let f=t.attributes.position,u=t.attributes.normal,d=new Wt().getNormalMatrix(e),g=new P,x=new P,p=new Ct(i),m=new Ct,_=e.determinant()<0;for(let M=0;M<f.count;M+=3){let y=1+(this.R()-.5)*c*2;for(let A of _?[0,2,1]:[0,1,2]){g.fromBufferAttribute(f,M+A);let S=g.y;g.applyMatrix4(e),x.fromBufferAttribute(u,M+A).applyMatrix3(d).normalize(),this.p.push(g.x,g.y,g.z),this.n.push(x.x,x.y,x.z),m.copy(p).multiplyScalar(y*(h?h(S):1)),this.c.push(m.r,m.g,m.b),this.m.push(r,o,a?a(g):0)}}return this}at(t,e=[1,1,1],i=[0,0,0]){return new Kt().compose(oo(t),new on().setFromEuler(new dn(...i)),oo(e))}box(t,e,i,s={}){let r=Math.min(.022,Math.min(...e)*.25);return this.put(y0(e,r),this.at(t,[1,1,1],s.r||[0,0,0]),i,s)}ball(t,e,i,s={}){return this.put(new Ds(.5,s.n||16,s.k||10),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,s)}rock(t,e,i,s={}){return this.put(new Ps(.5,s.d??1),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,{flat:!0,vary:.1,...s})}rod(t,e,i,s,r={}){let o=oo(t),a=oo(e),l=a.clone().sub(o),c=l.length(),h=r.top??i,f=new wi(h,i,c,r.n||12,1,!1);return this.put(f,new Kt().compose(o.add(a).multiplyScalar(.5),new on().setFromUnitVectors(v0,l.normalize()),new P(1,1,1)),s,r)}beam(t,e,i,s,r={}){let o=oo(t),a=oo(e),l=a.clone().sub(o),c=l.length();return this.put(y0([i,c,r.d||i],Math.min(.018,i*.2)),new Kt().compose(o.add(a).multiplyScalar(.5),new on().setFromUnitVectors(v0,l.normalize()),new P(1,1,1)),s,r)}ring(t,e,i,s,r={}){return this.put(new jo(e,i,r.k||8,r.n||26),this.at(t,r.s||[1,1,1],r.r||[Math.PI/2,0,0]),s,r)}turn(t,e,i,s={}){return this.put(new Ls(e.map(r=>new Nt(r[0],r[1])),s.n||18),this.at(t,s.s||[1,1,1],s.r||[0,0,0]),i,s)}wheel(t,e,i,s,r={}){this.ring(t,e,r.w||.045,s,{r:[0,Math.PI/2,0],s:[1,1,1.5],metal:r.metal||0}),this.ring(t,e+(r.w||.045)*.7,.018,7305852,{r:[0,Math.PI/2,0],s:[1,1,3.6],metal:1,k:5});for(let o=0;o<10;o++){let a=o/10*$i;this.rod([t[0],t[1],t[2]],[t[0],t[1]+Math.cos(a)*e,t[2]+Math.sin(a)*e],.024,i,{n:6,top:.019})}this.rod([t[0]-.085,t[1],t[2]],[t[0]+.085,t[1],t[2]],.062,9214102,{metal:1})}geo(){let t=new Be,e=(i,s,r)=>t.setAttribute(i,new Jt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aM",this.m,3),t}},rf={};function y0(n,t){let e=n.map(o=>o.toFixed(3)).join()+t.toFixed(3);if(rf[e])return rf[e];let i=of(0),s=i.attributes.position,r=i.attributes.aB;for(let o=0;o<s.count;o++)s.setXYZ(o,s.getX(o)*n[0]+r.getX(o)*t,s.getY(o)*n[1]+r.getY(o)*t,s.getZ(o)*n[2]+r.getZ(o)*t);return rf[e]=i}var mf={};bd(mf,{ARC:()=>B0,BLAST:()=>lf,BLOW:()=>N0,CRUMBS:()=>D0,CURVE:()=>k0,FLIGHT:()=>z0,GEARS:()=>hf,GOALS:()=>oh,HALF:()=>P0,HOPS:()=>L0,HP:()=>R0,LAST:()=>ya,LIMIT:()=>Gs,MEGA:()=>Qn,POWER:()=>E0,PTS:()=>ih,SCALE:()=>af,SMASH:()=>cf,SPEC:()=>fr,SPEC_FROM:()=>uf,STAR:()=>Ta,aabb:()=>ur,arc:()=>ah,cost:()=>Ma,falling:()=>lo,first:()=>Ea,flightTime:()=>lh,force:()=>Zi,forecast:()=>ba,goalDone:()=>pf,hit:()=>I0,newBoard:()=>Sa,nextTier:()=>ms,parcel:()=>C0,ranks:()=>hr,resistance:()=>rh,reward:()=>Aa,share:()=>wa,shoot:()=>co,specCost:()=>Hs,spread:()=>sh,stars:()=>df,starsFor:()=>O0,supports:()=>ao,track:()=>zn,trial:()=>ff});var Gs=6,ya=12,E0=[3,10,17,24,31,38,45,52,59,66,73,80],R0=[3,6,8,10,13],ih=[1,2,3,4,5],hf=["\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F"],Zi=(n,t)=>E0[n-1]+t,hr=(n,t)=>n[t]||[0,0,0];function ms(n){for(let t=1;t<12;t++)if(Math.min(...hr(n,t))<6)return t;return 12}function sh(n,t,e=0){let i;return n===12?i=6:n<=6?i=Math.min(4,1+Math.floor((t-1)/5)):i={\u0424\u043E\u043A\u0443\u0441:3,\u0425\u0432\u0438\u043B\u044F:4,\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:5}[hf[n-1]],i+Math.floor(e/3)}var Sy={\u0425\u0432\u0438\u043B\u044F:[1,.84,.76,.63],\u0424\u043E\u043A\u0443\u0441:[1,1,.79],\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:[1,.72,.64,.52,.39]};function C0(n,t,e,i=0){if(e===0)return t;let s=i*.03,r=o=>(o[e]??o[o.length-1]*.75)+s;return n===12?Math.max(1,Math.round(t*Math.min(1,r([1,.92,.85,.78,.68,.56])))):n<=6?Math.max(1,t-e*4+Math.floor(i/2)):Math.max(1,Math.round(t*Math.min(1,r(Sy[hf[n-1]]))))}var Ma=(n,t)=>Math.round(4+t*2+(n-1)*2.4);function I0(n,t,e,i){if(n<=0||e<=0)return{hp:n,stage:0,points:0,style:""};let s=Math.max(0,n-e);if(s>0){let a=s*2>t;return{hp:s,stage:a?1:2,points:0,style:a?"\u0441\u043B\u0456\u0434":"\u0442\u0440\u0456\u0449\u0438\u043D\u0430"}}let r=Math.max(0,e-n),o=i>=3?r>=3?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0437\u0441\u0443\u0432":i===2?r>=2?"\u0440\u043E\u0437\u043A\u043E\u043B":"\u0437\u0441\u0443\u0432":r>=2?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0432\u0456\u0434\u0440\u0438\u0432";return{hp:0,stage:3,points:ih[i],style:o}}var af=[1,3.6,7.8,12,14,21,18,22,34,34,38,38,38,36,38,40,50,50,44,46],rh=(n,t)=>Math.max(1,Math.round(R0[n]*t)),P0=.5,L0=1,A0=.045;function ur(n){let[t,e,i]=n.r||[0,0,0],[s,r,o]=n.s.map(x=>x/2),a=Math.cos(t),l=Math.sin(t),c=Math.cos(e),h=Math.sin(e),f=Math.cos(i),u=Math.sin(i),d=[c*f,-c*u,h,a*u+l*h*f,a*f-l*h*u,-l*c,l*u-a*h*f,l*f+a*h*u,a*c],g=[0,1,2].map(x=>Math.abs(d[x*3])*s+Math.abs(d[x*3+1])*r+Math.abs(d[x*3+2])*o);return{min:n.p.map((x,p)=>x-g[p]),max:n.p.map((x,p)=>x+g[p]),m:d}}function ao(n){let t=n.map(ur),e=n.length,i=n.map(()=>[]),s=n.map(()=>[]),r=t.map(c=>c.min[1]<.12);for(let c=0;c<e;c++)for(let h=c+1;h<e;h++){let f=t[c],u=t[h],d=!0;for(let v=0;v<3;v++)if(f.min[v]>u.max[v]+A0||u.min[v]>f.max[v]+A0){d=!1;break}if(!d)continue;let g=n[c].p[1]>n[h].p[1]?c:h,x=g===c?h:c,p=t[g],m=t[x],_=Math.max(p.min[0],m.min[0]),M=Math.min(p.max[0],m.max[0]),y=Math.max(p.min[2],m.min[2]),A=Math.min(p.max[2],m.max[2]);p.min[1]-m.max[1]>-.4*Math.min(p.max[1]-p.min[1],m.max[1]-m.min[1])&&M>_+.01&&A>y+.01&&i[g].push([x,_,M,y,A]),s[c].push(h),s[h].push(c)}let o={};n.forEach((c,h)=>{var f;c.arch&&(o[f=c.arch]||(o[f]=[])).push(h)});let a={};n.forEach((c,h)=>{var f;c.sec&&(a[f=c.sec]||(a[f]=[])).push(h)});let l=[];for(let c of Object.values(a)){let h=Math.max(...c.map(f=>t[f].max[1]));for(let f=.14;f<h-.5;f+=.16){let u=c.filter(g=>t[g].min[1]<f&&t[g].max[1]>f).map(g=>[g,(t[g].max[0]-t[g].min[0])*(t[g].max[2]-t[g].min[2])]),d=c.filter(g=>n[g].p[1]>f&&!u.some(x=>x[0]===g));u.length>1&&d.length&&l.push({at:u,up:d,sum:u.reduce((g,x)=>g+x[1],0)})}}return{box:t,below:i,side:s,ground:r,cuts:l,arches:Object.values(o),archOf:n.map(c=>c.arch||0),n:e,parts:n}}function lo(n,t){let e=t.slice();for(let g of n.cuts){let x=0;for(let[p,m]of g.at)e[p]&&(x+=m);if(x<g.sum*P0)for(let p of g.up)e[p]=!1}let{n:i,below:s,side:r,ground:o,arches:a,archOf:l,parts:c}=n,h=new Array(i).fill(9);for(let g=0;g<i;g++)e[g]&&o[g]&&(h[g]=0);let f=a.map(g=>g.every(x=>e[x])),u=!0;for(;u;){u=!1;for(let g=0;g<i;g++){if(!e[g]||h[g]===0)continue;let x=h[g],p=9e9,m=-9e9,_=9e9,M=-9e9,y=9;for(let[v,w,I,R,D]of s[g])e[v]&&h[v]<9&&(p=Math.min(p,w),m=Math.max(m,I),_=Math.min(_,R),M=Math.max(M,D),y=Math.min(y,h[v]));let A=c[g].p;y<9&&A[0]>p-.04&&A[0]<m+.04&&A[2]>_-.04&&A[2]<M+.04&&(x=Math.min(x,y));let S=c[g].tie;if(!l[g])for(let v of r[g])e[v]&&h[v]<(S?9:L0)&&(x=Math.min(x,h[v]+(S?0:1)));x<h[g]&&(h[g]=x,u=!0)}a.forEach((g,x)=>{if(!f[x])return;let p=m=>h[m]<9||s[m].some(([_])=>e[_]&&h[_]<9&&l[_]!==l[m])||r[m].some(_=>e[_]&&h[_]<2&&l[_]!==l[m]);if(p(g[0])&&p(g[g.length-1]))for(let m of g)h[m]>1&&(h[m]=1,u=!0)})}let d=[];for(let g=0;g<i;g++)t[g]&&(!e[g]||h[g]>=9)&&d.push(g);return d}var D0=.06,Qn={need:45,power:2.5,wide:3},Sa=(n,t,e=af[t],i=e===af[t])=>{let s=n.map(r=>rh(r.k,e));return{parts:n,stage:t,scale:e,auto:i,max:s,hp:s.slice(),sup:ao(n),left:n.length,fell:0,broke:0,shots:0,chain:0,booms:0,top:0}},lf=[.42,.95],N0=[1.1,.65],cf=9;function U0(n,t,e,i=[]){let s=n.parts,r=n.sup.box,o=rh(4,n.scale),a=[],l=e,c=i,h=(f,u,d)=>{t[u]=Math.max(0,t[u]-Math.round(o*d)),t[u]?f.hurt.push(u):(f.broke.push(u),s[u].boom&&l.push(u),s[u].heavy&&c.push(u))};for(;;){if(l.length){let u=l;l=[];for(let d of u){let g={boom:d,broke:[],hurt:[]},x=s[d].p;for(let p=0;p<s.length;p++){if(t[p]<=0)continue;let m=0;for(let _=0;_<3;_++)m+=Math.max(0,r[p].min[_]-x[_],x[_]-r[p].max[_])**2;m=Math.sqrt(m),m<=lf[1]&&h(g,p,N0[m<lf[0]?0:1])}a.push(g)}continue}if(c.length){let u=c.shift(),d=r[u],g={smash:u,broke:[],hurt:[]},x=s[u].p[1],p=.1;s.map((m,_)=>_).filter(m=>t[m]>0&&s[m].p[1]<x&&r[m].max[0]>d.min[0]-p&&r[m].min[0]<d.max[0]+p&&r[m].max[2]>d.min[2]-p&&r[m].min[2]<d.max[2]+p).sort((m,_)=>r[_].max[1]-r[m].max[1]).forEach((m,_)=>{_<cf?h(g,m,1.1):_<cf+5&&h(g,m,.65)}),a.push(g);continue}let f=lo(n.sup,t.map(u=>u>0));if(!f.length)return a;for(let u of f)t[u]=0,s[u].boom&&l.push(u),s[u].heavy&&c.push(u);a.push({fall:f})}}var F0=n=>n.flatMap(t=>t.fall||t.broke),fr=[null,{n:"\u041C\u043E\u0440\u043E\u0437",k:1,r:1.15},{n:"\u0421\u0432\u0435\u0440\u0434\u043B\u043E",k:1.4,r:.1},{n:"\u041C\u0435\u0442\u0435\u043E\u0440",k:1.8,r:.3}],uf=3,Hs=(n,t)=>Math.round((25+14*t)*fr[n].k/5)*5;function by(n,t,e,i){let s=n.sup.box,r=fr[e].r,o=e===2?1:2,a=n.parts.map((l,c)=>c).filter(l=>n.hp[l]>0&&[0,o].every(c=>s[l].min[c]<t[c]+r&&s[l].max[c]>t[c]-r)).sort((l,c)=>e===2?s[c].max[2]-s[l].max[2]:s[c].max[1]-s[l].max[1]);return[i,...a.filter(l=>l!==i).slice(0,11)]}function ff(n,...t){return co({...n,hp:n.hp.slice(),auto:!1},...t)}function co(n,t,e,i,s,r,o){let a={broken:[],hurt:[],fallen:[],rest:[],steps:[],booms:0,points:0};if(n.shots++,n.top=Math.max(n.top,i),t<0||n.hp[t]<=0)return a;let l=n.parts,c=Zi(i,s[0]),h=Math.round(c*(r?Qn.power:1)),f=sh(i,c,s[1])+(r?Qn.wide:0),u=p=>{let m=l[p].p;return(m[0]-e[0])**2+(m[1]-e[1])**2+(m[2]-e[2])**2},d=l.map((p,m)=>m).filter(p=>n.hp[p]>0&&p!==t&&u(p)<1.7).sort((p,m)=>u(p)-u(m));if(d.unshift(t),o===1){let p=n.sup.box,m=fr[1].r;a.froze=d.concat(l.map((_,M)=>M).filter(_=>n.hp[_]>0&&!d.includes(_))).filter(_=>{let M=0;for(let y=0;y<3;y++)M+=Math.max(0,p[_].min[y]-e[y],e[y]-p[_].max[y])**2;return M<m*m});for(let _ of a.froze)n.hp[_]=Math.ceil(n.hp[_]/2)}n.pure&&(d.length=1,n.hp[t]=1);let g=o>1?by(n,e,o,t):d,x=o>1?Math.max(h,Math.round(rh(4,n.scale)*1.05)):0;for(let p=0;p<(x?g.length:Math.min(f,g.length));p++){let m=g[p],_=I0(n.hp[m],n.max[m],x||C0(i,h,p,s[1]),l[m].k);n.hp[m]=_.hp,_.points?(a.broken.push([m,_.style]),a.points+=_.points,n.left--,n.broke++):a.hurt.push([m,_.stage])}if(a.broken.length){a.steps=U0(n,n.hp,a.broken.map(p=>p[0]).filter(p=>l[p].boom),a.broken.map(p=>p[0]).filter(p=>l[p].heavy)),a.fallen=F0(a.steps),a.booms=a.steps.filter(p=>p.boom!==void 0).length,a.smash=a.steps.filter(p=>p.smash!==void 0&&p.broke.length).length,n.chain=Math.max(n.chain,a.fallen.length),n.booms=Math.max(n.booms,a.booms);for(let p of a.fallen)a.points+=ih[l[p].k],n.left--,n.fell++;n.auto&&n.left&&n.left<=n.parts.length*(n.crumbs||D0)&&n.hp.forEach((p,m)=>{p>0&&(n.hp[m]=0,n.left--,a.rest.push(m),a.points+=ih[l[m].k])})}return a}function ba(n,t){let e=n.hp.slice();return e[t]=0,F0(U0(n,e,n.parts[t].boom?[t]:[],n.parts[t].heavy?[t]:[]))}var wa=n=>n.fell/Math.max(1,n.parts.length),Ta=[[.6,.76],[.66,.78],[.62,.74],[.6,.72],[.66,.82],[.63,.75],[.62,.72],[.52,.64],[.66,.82],[.58,.72],[.68,.84],[.68,.82],[.62,.76],[.58,.7],[.6,.76],[.7,.79],[.7,.82],[.72,.84],[.7,.83],[.68,.75]],O0=(n,t)=>1+Ta[n].filter(e=>t>=e).length,df=n=>O0(n.stage,wa(n)),oh=[[{n:12},{c:50},{k:1}],[{n:12},{c:50},{k:2}],[{n:18},{b:2},{k:3}],[{n:28},{c:40},{k:4}],[{n:20},{c:70},{k:4}],[{n:22},{c:36},{k:5}],[{n:42},{c:45},{k:6}],[{n:26},{b:3},{k:6}],[{n:26},{c:32},{k:7}],[{n:26},{c:60},{k:8}],[{n:16},{c:70},{k:8}],[{n:18},{c:70},{k:9}],[{n:22},{b:2},{k:9}],[{n:38},{c:50},{k:10}],[{n:28},{c:40},{k:10}],[{n:22},{c:40},{k:10}],[{n:12},{c:28},{k:10}],[{n:14},{c:45},{k:11}],[{n:20},{c:45},{k:11}],[{n:30},{c:40},{k:11}]],Aa=n=>30+15*n,pf=(n,t,e)=>n.n?e&&t.shots<=n.n:n.k?e&&t.top<=n.k:n.c?t.chain>=n.c:t.booms>=n.b,zn=n=>Math.min(12,Math.floor(n*12/30)+1),Ea=n=>{for(let t=0;t<30;t++)if(zn(t)===n)return t;return 0},B0=[.83,.4,1.24,.51,1.06,1.44,.77,.33,1.1,1.27,.66,.96],k0=[0,.02,-.21,.24,0,.3,-.3,-.05,.13,-.21,.16,.23],z0=[.94,.64,.93,.79,1.18,.72,.72,.69,.87,.89,.61,.76];function ah(n,t,e,i,s,r){let o=Math.sin(Math.PI*e),a=i-1,l=B0[a]*o;return a===4&&(l=1.63*o+.23*Math.sin(2*Math.PI*e)*o),a===5&&(l=.68*o+.63*Math.sin(Math.PI*e*e)),r[0]=n[0]+(t[0]-n[0])*e+k0[a]*o*(1-.13*s),r[1]=n[1]+(t[1]-n[1])*e+l*1.35*(1-.05*s),r[2]=n[2]+(t[2]-n[2])*e,r}var lh=(n,t)=>z0[n-1]*(1-.074*t);var en=Math.PI,Vn=en*2,In=["\u0417\u0430\u0441\u0442\u0430\u0432\u0430 \u043D\u0430\u0434 \u043F\u043E\u043B\u043E\u043D\u0438\u043D\u043E\u044E","\u0413\u043E\u043D\u0447\u0430\u0440\u043D\u0438\u0439 \u0434\u0432\u0456\u0440","\u0411\u0440\u0430\u043C\u0430 \u0443 \u0441\u043A\u0435\u043B\u044F\u0445","\u041C\u0456\u0441\u0442 \u0443 \u0442\u0443\u043C\u0430\u043D\u0456","\u041F\u0456\u0449\u0430\u043D\u0430 \u043E\u0431\u0441\u0435\u0440\u0432\u0430\u0442\u043E\u0440\u0456\u044F","\u041E\u0441\u0442\u0440\u0456\u0432 \u043B\u0456\u0445\u0442\u0430\u0440\u0456\u0432","\u0412\u0435\u0436\u0456 \u0431\u0443\u0440\u0456","\u041A\u0440\u0438\u0448\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0441\u0430\u0434","\u041C\u0456\u0434\u043D\u0438\u0439 \u0432\u043E\u0434\u043E\u0441\u043F\u0430\u0434","\u041E\u0431\u0440\u0456\u0439 \u0441\u0432\u0456\u0442\u043B\u0430","\u041C\u043B\u0438\u043D \u043D\u0430 \u0443\u0437\u0432\u043E\u0437\u0456","\u041C\u0430\u044F\u043A \u0443 \u0448\u0442\u043E\u0440\u043C","\u041A\u0443\u0437\u043D\u044F \u043F\u0456\u0434 \u0433\u043E\u0440\u043E\u044E","\u041F\u0430\u0433\u043E\u0434\u0430 \u0432 \u0446\u0432\u0456\u0442\u0443","\u0413\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0432\u0456\u043A\u0456\u0432","\u041A\u0440\u0438\u0436\u0430\u043D\u0438\u0439 \u043F\u0430\u043B\u0430\u0446","\u0426\u0438\u0440\u043A \u043F\u0456\u0434 \u0437\u043E\u0440\u044F\u043C\u0438","\u0411\u043E\u043B\u043E\u0442\u043E \u0430\u043B\u0445\u0456\u043C\u0456\u043A\u0430","\u041F\u043E\u0440\u0442 \u0434\u0438\u0440\u0438\u0436\u0430\u0431\u043B\u0456\u0432","\u041C\u0456\u0441\u044F\u0447\u043D\u0430 \u0431\u0430\u0437\u0430"];var wy=(n,t,e)=>{let i=0;for(let s of[16,8,0]){let r=n>>s&255,o=t>>s&255;i|=Math.round(r+(o-r)*e)<<s}return i};function Ra(n){let t=n,e=()=>{t=t+1831565813|0;let c=Math.imul(t^t>>>15,1|t);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},i=[],s=0,r=0,o=0,a=(c,h,f,u,d,g,x,p,m,_,M=0,y=0,A=0,S)=>{Array.isArray(f)&&(f=wy(f[0],f[1],e()));let v={g:c,m:h,c:f,k:u,p:[d,g,x],s:[p,m,_],r:[M,y,A]};return S&&Object.assign(v,S),(c==="flag"||c==="lamp")&&(v.tie=1),r&&(v.sec=r),i.push(v),v};return{R:e,list:i,add:a,arch:()=>++s,sec:c=>{r=c?++o:0},logX:(c,h,f,u,d,g,x=2,p="wood")=>a("log",p,c,x,h,f,u,g,d,g,0,0,en/2),logZ:(c,h,f,u,d,g,x=2,p="wood")=>a("log",p,c,x,h,f,u,g,d,g,en/2,0,0),post:(c,h,f,u,d,g,x=2,p="wood")=>a("log",p,c,x,h,f+d/2,u,g,d,g),box:(c,h,f,u,d,g,x,p,m,_=0)=>a("box",c,h,f,u,d,g,x,p,m,0,_,0),block:(c,h,f,u,d,g,x,p=0,m=4)=>a("block","stone",c,m,h,f,u,d,g,x,0,p,0),ring:(c,h,f,u,d,g,x,p,m,_,M,y=0,A=0,S)=>{for(let v=0;v<p;v++){let w=(v+y)/p*Vn;S&&S(w%Vn)||a(c,h,f,u,d+Math.sin(w)*m,g+_/2,x+Math.cos(w)*m,2*(m+M/2)*Math.tan(en/p)*(.985-A),_,M,0,w,0)}},archX:(c,h,f,u,d,g,x,p,m,_,M,y=0)=>{let A=(en-2*y)/p;for(let S=0;S<p;S++){let v=en-y-(S+.5)*A;a("block",c,h,f,u+Math.cos(v)*x,d+Math.sin(v)*x,g,2*x*Math.tan(A/2)*1.12,m,_,0,0,v-en/2,{arch:M})}},gable:(c,h,f,u,d,g,x,p,m,_,M=.12)=>{let y=p/2+M,A=Math.hypot(y,m),S=Math.atan2(m,y),v=x/_;for(let w of[-1,1])for(let I=0;I<_;I++)a("box",c,h,f,u+(I+.5-_/2)*v,d+m/2,g+w*y/2,v*.97,.07,A,w*S,0,0)},jar:(c,h,f,u,d,g=1)=>a("jar","clay",c,g,h,f+d*.95,u,d*2,d*1.9,d*2,0,e()*6,0),barrel:(c,h,f,u,d,g)=>a("barrel","wood",c,0,h,f+g/2,u,d*2,g,d*2,0,e()*6,0),keg:(c,h,f,u=.17,d=.42)=>a("keg","lamp",16738850,0,c,h+d/2,f,u*2,d,u*2,0,0,0,{boom:1}),weight:(c,h,f,u,d=.62,g=5002596)=>{for(let x=0;x<u;x++)a("box","metal",9082020,1,c,h-.09-x*.17,f,.15,.18,.09,0,x%2*en/2,0,{tie:1});a("ball","metal",g,4,c,h-u*.17-d/2+.02,f,d,d,d,0,0,0,{tie:1,heavy:1})},slope:(c,h,f,u,d,g,x,p,m,_,M,y,A)=>{let S=Math.sin(M),v=Math.cos(M),w=Math.sin(y),I=Math.cos(y);a(c,h,f,u,d,g,x,p,m,_,Math.atan2(w,v*I),Math.asin(S*I),Math.atan2(-S*w,v),A)},flag:(c,h,f,u,d,g)=>a("flag","cloth",c,0,h+d/2,f,u,d,g,.03)}}var ke=[];ke[0]=n=>{let t=[10119746,12158290],e=[6964782,8148022],i=[9274998,10853514],s=[5851196,7166025];for(let r of[-1,1]){let o=r*1.92,a=-1.5;n.sec(1);for(let[l,c]of[[-1,1],[0,1],[1,1],[-1,-1],[0,-1],[1,-1]])n.block(i,o+l*.52,.15,a+c*.55,.5,.3,.46);for(let l=0;l<6;l++){let c=.41+l*.22;for(let h of[-1,1])n.logX(t,o,c,a+h*.56,1.62,.22),n.logZ(t,o+h*.62,c+.11,a,1.46,.22)}for(let l of[-1,1])n.logX(t,o,1.73,a+l*.56,1.62,.22);for(let l=0;l<4;l++)n.box("wood",t,1,o+(l-1.5)*.46,1.88,a,.44,.09,1.7);for(let l of[-1,1])for(let c of[-1,1])n.post(e,o+l*.68,1.925,a+c*.66,.76,.14,1);for(let l of[-1,1])n.logX(e,o,2.2,a+l*.66,1.4,.08,1);for(let l of[-1,1])n.logX(e,o,2.74,a+l*.66,1.8,.13,2);n.gable("wood",s,3,o,2.76,a,1.9,1.5,.62,4,.2),n.logX(e,o,3.47,a,2,.13,2)}n.sec(0),n.post(e,-1.92,3.53,-1.5,.66,.07,0),n.flag(14173242,-1.89,4.02,-1.5,.58,.34);for(let r=0;r<9;r++){if(r===4||r===3||r===5)continue;let o=1.5+r%3*.1;n.add("stake","wood",t,2,(r-4)*.245,o/2,-.72,.235,o,.235)}n.sec(1);for(let r of[-1,1])n.post(e,r*.4,0,-.95,1.95,.2);for(let r=0;r<4;r++)n.box("wood",[11039814,12815960],1,(r-1.5)*.165,.72,-.74,.155,1.42,.09);n.logX(e,0,2.03,-.95,1.25,.17),n.box("wood",e,0,0,1.78,-.8,.66,.26,.06),n.sec(0);for(let r of[.62,1.12])for(let o of[-1,1])n.logX(e,o*.74,r,-.56,.78,.1,1);n.box("wood",t,0,1.18,.19,.1,.42,.38,.38,.4),n.box("wood",t,0,1.62,.17,.25,.36,.34,.36,-.2),n.box("wood",e,0,1.24,.53,.12,.32,.3,.3,.9),n.barrel(e,-1.25,0,.12,.2,.48),n.barrel(t,-1.68,0,.22,.2,.48),n.barrel(e,-1.45,0,.55,.18,.42)};ke[1]=n=>{let t=[11888191,13598802],e=[13208158,14328436],i=[9068351,10712398],s=[12610114,14721136],r=[13214554,14334064];n.sec(1),[[11,.82],[11,.82],[11,.78],[10,.68],[8,.54],[6,.36]].forEach(([o,a],l)=>n.ring("block","clay",t,3,0,l*.27,-1.75,o,a,.26,.28,l%2*.5,0,l<2?c=>c<.3||c>5.98:null));for(let o=0;o<3;o++)n.add("hex","clay",t,3,0,1.75+o*.24,-1.75,.52-o*.05,.24,.52-o*.05,0,o,0);n.sec(1);for(let o of[-2.75,-1.95,-1.15])for(let a of[-2.1,-1.05])n.post(i,o,0,a,1.72,.13);for(let o of[.62,1.2])for(let a of[-1.86,-1.29])n.box("wood",i,1,-1.95,o,a,1.76,.06,.52);for(let o of[-2.1,-1.05])n.logX(i,-1.95,.55,o,1.8,.08,1);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.12,o,1.8,.08,1);for(let o=0;o<4;o++)n.jar(s,-2.55+o*.4,.65,-1.25-o%2*.4,.15+o%3*.02);for(let o=0;o<4;o++)n.jar(s,-2.5+o*.37,1.23,-1.25-o%2*.4,.14+o%2*.03);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.78,o,2.05,.13);n.gable("thatch",r,1,-1.95,1.8,-1.575,2.1,1.05,.55,5,.2),n.sec(1);for(let o=0;o<5;o++)for(let a=0;a<4;a++){let l=o%2*.1;o<3&&a===1||n.block(e,1.32+a*.42+l-.05,.15+o*.29,-1.1,.41,.285,.34,0,3)}n.box("wood",i,1,1.75,.92,-1,.62,.09,.3);for(let o=0;o<5;o++)for(let a of[0,1])for(let l=0;l<2;l++)n.block(e,1.22+a*1.38,.15+o*.29,-1.49-l*.43,.34,.285,.42,0,3);for(let o=0;o<5;o++)for(let a=0;a<4;a++)n.block(e,1.28+a*.42+o%2*.06,.15+o*.29,-2.28,.41,.285,.34,0,3);for(let o=0;o<3;o++)n.logX(i,1.92,1.51,-1.1-o*.59,1.95,.12);n.gable("clay",[11818042,13199946],1,1.92,1.56,-1.69,1.95,1.25,.6,5,.16),n.sec(0);for(let o=0;o<7;o++)n.jar(s,-1.2+o*.42+(o>3?.1:0),0,-.25+Math.sin(o*2)*.22,.16+o%3*.035)};ke[2]=n=>{let t=[8358528,10134425],e=[7309916,8822892],i=[6450280,7832188];for(let r of[-1,1]){n.sec(1);for(let o=0;o<6;o++)for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=o%2?[.62,.42]:[.42,.62],h=.72,f=l?h+c[0]+c[1]/2:h+c[0]/2;n.block(o===0?i:t,r*f,.17+o*.335,-1.95+a*.56,c[l]*.98,.33,.545)}n.sec(1);for(let o=0;o<3;o++)for(let a=0;a<3-(o>1?1:0);a++)n.block(o===2?e:t,r*(2.04+a*.5+(o%2?.06:0)),.17+o*.335,-1.75,.48,.33,.5);n.sec(0),n.add("stone","stone",e,4,r*2.75,.22,-.95,.6,.5,.52,0,1,0),n.post(i,r*1.24,0,-.95,1.2,.1,0),n.add("flag","cloth",4160858,0,r*1.24,.86,-.9,.42,.62,.03)}let s=n.arch();n.archX("stone",i,4,0,1.02,-1.67,.87,9,.34,1.02,s);for(let r=0;r<5;r++)n.block(t,(r-2)*.68,2.2,-1.67,.66,.3,1.12);for(let r=0;r<7;r++)n.block(r%2?e:t,(r-3)*.5,2.49,-1.28,.34,.28,.3);for(let r=0;r<5;r++)n.block(t,(r-2)*.66,2.49,-2.06,.4,.28,.3);n.block(i,0,2.5,-1.68,.9,.28,.42),n.block(e,0,2.76,-1.68,.56,.24,.38);for(let r=0;r<4;r++)n.add("stone","stone",i,4,-.62+r*.42,.14,-.3+r%2*.22,.36,.3,.34,0,r,0)};ke[3]=n=>{let t=[9071180,10846816],e=[6179128,7494213],i=[8228244,10004654],s=[12115174,14217460],r=[-2.55,-.95,.95,2.55];n.sec(0);for(let o of r)for(let a of[-2.05,-1.05])n.block(i,o,.16,a,.62,.32,.58),n.block(i,o,.47,a,.5,.3,.48);for(let o of r){for(let a of[-2.05,-1.05])n.post(e,o,.62,a,.62,.19);n.logZ(e,o,1.33,-1.55,1.5,.18),n.add("log","wood",e,1,o,.92,-1.55,.1,1.05,.1,1.05,0,0)}for(let o of[-2.05,-1.55,-1.05])for(let[a,l]of[[-2.55,-.95],[-.95,.95],[.95,2.55]])n.logX(e,(a+l)/2,1.5,o,l-a-.02+.2,.17);for(let o=0;o<17;o++)n.box("wood",t,1,(o-8)*.345,1.625,-1.55,.325,.08,1.42);for(let o of[-2.16,-.94]){for(let a of[-2.6,-1.75,1.75,2.6])n.post(e,a,1.665,o,.48,.11,1);for(let a of[-1,1])n.logX(t,a*2.12,2.18,o,1.35,.1,1)}n.sec(1);for(let o of[-.72,.72])for(let a of[-2.05,-1.05])n.post(e,o,1.665,a,1.05,.16);for(let o of[-2.05,-1.05])n.logX(e,0,2.79,o,1.75,.15),n.logX(t,0,2,o,1.6,.1,1);for(let o of[-.72,.72])n.logZ(e,o,2.93,-1.55,1.4,.14);n.gable("wood",[5203056,6584966],3,0,2.89,-1.55,1.95,1.35,.6,4,.2),n.logX(e,0,3.53,-1.55,2.05,.12);for(let o of[-1,1])n.add("lamp","lamp",16761962,0,o*.5,2.56,-.9,.2,.3,.2);n.sec(0);for(let o=0;o<6;o++)n.add("stone","crystal",s,1,(o-2.5)*.78,.12,-.2+o%3*.2,.46,.24,.38,0,o,0);for(let o=0;o<3;o++)n.logX(t,1.6,.1+(o>1?.18:0),-.35+o%2*.22+(o>1?.11:0),1,.2)};ke[4]=n=>{let t=[14264416,15385221],e=[12881228,13999964],i=[15784624,16312520],s=[14260788,15775824];n.sec(1);for(let r=0;r<5;r++)n.ring("block","stone",r===0||r===4?e:t,4,0,r*.3,-1.75,12,1.02,.295,.32,r%2*.5,0,r<3?o=>o<.3||o>5.98:null);n.ring("block","stone",i,3,0,1.5,-1.75,12,1.02,.16,.42),[[11,.9],[9,.74],[7,.52]].forEach(([r,o],a)=>n.ring("block","stone",i,3,0,1.66+a*.25,-1.75,r,o,.25,.3,a*.5)),n.add("dome","metal",s,3,0,2.54,-1.75,.92,.32,.92),n.add("log","metal",s,2,0,2.86,-1.6,.2,.74,.2,.9,0,0);for(let r of[-1,1]){let o=r*2.25,a=-1.35;n.sec(1);for(let l=0;l<7;l++)for(let[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.block(l%3?t:e,o+c*.24,.15+l*.295,a+h*.24,.47,.29,.47);n.block(i,o,2.13,a,1.1,.12,1.1,0,3),n.add("dome","clay",[4165526,5745328],3,o,2.4,a,.9,.42,.9),n.add("cone","metal",s,0,o,2.78,a,.14,.36,.14)}n.sec(0);for(let r=0;r<3;r++)n.block(i,0,.08+r*.16,-.3-r*.24,1.1-r*.12,.16,.26+0,0,3);for(let r of[-1,1])n.jar([4165526,14725232],r*1.05,0,-.15,.22),n.jar(s,r*1.5,0,.1,.17)};ke[5]=n=>{let t=[9066052,10906192],e=[5061192,6244950],i=[12077118,13656136],s=[15258804,16115404],r=16757575,o=(a,l,c,h,f,u,d)=>{n.sec(1);for(let g of[-1,0,1])for(let x of[-1,1])n.post(e,a+g*h*.42,0,l+x*f*.4,c,.15);for(let g of[-1,1])n.logX(e,a,c+.06,l+g*f*.4,h*1.04,.13);for(let g=0;g<4;g++)n.box("wood",t,1,a+(g-1.5)*h*.27,c+.16,l,h*.26,.08,f*1.12);for(let g of[-1,1])for(let x of[-1,1])n.post(e,a+g*h*.42,c+.2,l+x*f*.38,u,.11,2);for(let g of[-1,0,1])(g||u>.6)&&n.box("cloth",s,1,a+g*h*.27,c+.2+u/2,l+f*.38,h*.24,u*.92,.05);for(let g of[-1,1])n.box("cloth",s,1,a+g*h*.42,c+.2+u/2,l,.05,u*.92,f*.56);for(let g of[-1,1])n.logX(e,a,c+u+.26,l+g*f*.38,h*1.12,.12);n.gable("clay",d,3,a,c+u+.3,l,h*1.2,f*.8,.46,4,.24),n.logX(e,a,c+u+.82,l,h*1.3,.1,2);for(let g of[-1,1])n.add("lamp","lamp",r,0,a+g*h*.48,c+u+.13,l+f*.5,.19,.26,.19)};o(-1.95,-1.6,.55,1.45,1.2,.72,i),o(.05,-2,1,1.5,1.2,.8,i),o(2.05,-1.5,.5,1.4,1.15,.66,i),n.sec(0);for(let a of[-1,1])for(let l=0;l<3;l++)n.box("wood",t,1,a*.95+(l-1)*0,.74+0,-1.35-l*.3+.15,.62,.07,.27);for(let a of[-1,1])for(let l of[-1.2,-1.85])n.post(e,a*.95,0,l,.7,.13);for(let a of[-1.1,0,1.1])n.post(e,a,0,-.45,1.15,.1,1),n.add("lamp","lamp",r,0,a,1.32,-.45,.24,.32,.24);n.barrel(t,-2.5,0,-.35,.2,.46),n.barrel(e,2.3,0,-.3,.2,.46),n.box("wood",t,0,1.75,.17,-.2,.36,.34,.36,.5),n.barrel(t,-1.8,0,-.2,.17,.4)};ke[6]=n=>{let t=[7303312,9145515],e=[5592698,6645386],i=[11119812,12895962],s=[14856266,15911016],r=[5917266,7101026],o=(a,l,c,h,f)=>{n.sec(1);for(let d=0;d<c;d++)n.ring("block","stone",d%4===0?e:t,4,a,d*.33,l,f,h*(1-d*.012),.325,.32,d%2*.5);let u=c*.33;n.ring("block","stone",i,3,a,u,l,f,h*1.1,.15,.46,.5),n.add("cone","clay",[4868728,6053006],3,a,u+.15+.16,l,h*2.7,.32,h*2.7),n.add("cone","clay",[5526666,6579360],3,a,u+.15+.56,l,h*1.75,.72,h*1.75),n.post(r,a,u+.95,l,.55,.06,0,"metal");for(let d=0;d<3;d++)n.add("box","metal",s,0,a,u+1.32,l+.02,.54,.08,.05,0,0,d*en/3)};o(-1.95,-1.5,6,.52,6),o(0,-2,8,.56,6),o(1.95,-1.4,5,.52,6),n.sec(0);for(let a of[-1,1]){for(let l of[-1.62,-1.92])n.box("wood",r,1,a*1,1.38,l,1.3,.08,.28,a*.1);for(let l of[-1.77])n.post(e,a*1,0,l,1.34,.2,4,"stone")}for(let a=0;a<6;a++)n.block(a%2?i:t,(a-2.5)*.62+(a>2?.15:-.15),.17,-.55,.56,.34,.4);for(let a=0;a<4;a++)n.block(e,(a<2?-1:1)*(a%2?1.05:1.65),.47,-.55,.5,.26,.36);for(let a of[-1,1])n.add("lamp","lamp",12570879,0,a*.55,.5,-.55,.2,.3,.2)};ke[7]=n=>{let t=[10463487,12892415],e=[8378598,11071728],i=[11958504,14064886],s=[6970502,8549020],r=[13155548,14735086],o=(l,c,h,f,u,d)=>{n.sec(1);for(let p=0;p<h;p++)n.add("hex","stone",p%2?r:s,4,l,.16+p*.32,c,f*(2-p*.16),.32,f*(2-p*.16));let g=h*.32,x=f*.62;n.add("crystal","crystal",d,3,l,g+u*.48,c,x,u,x,0,.3,0);for(let p=0;p<3;p++){let m=p/3*Vn+.5;n.add("crystal","crystal",d,1,l+Math.sin(m)*f*.5,g+u*.24,c+Math.cos(m)*f*.5,x*.55,u*.52,x*.55,Math.cos(m)*.24,0,-Math.sin(m)*.24)}};o(-2.3,-1.2,2,.46,1,t),o(2.3,-1.2,2,.46,1.05,e),o(-1.45,-2.3,4,.48,1.2,i),o(1.45,-2.3,4,.48,1.25,i),o(0,-2.7,5,.5,1.5,t),n.sec(0);for(let l of[-1,1])for(let c=0;c<3;c++)n.add("hex","stone",c%2?r:s,4,l*1.06,.15+c*.3,-1.15,.62-c*.04,.3,.62-c*.04);let a=n.arch();n.archX("crystal",e,3,0,.95,-1.15,1.04,11,.3,.36,a);for(let l=0;l<5;l++){let c=en*(.2+l*.15);n.add("crystal","crystal",i,1,Math.cos(c)*1.32,.95+Math.sin(c)*1.36,-1.15,.17,.5,.17,0,0,c-en/2)}for(let l=0;l<9;l++)n.add("hex","stone",s,4,(l-4)*.62,.13,-.35+l%2*.28,.52,.26,.52);for(let l=0;l<9;l+=2)n.add("crystal","crystal",l%4?t:e,1,(l-4)*.62,.48,-.35+l%2*.28,.22,.5,.22,0,l,.1);for(let l=0;l<6;l++){let c=[-2.85,-1.9,-.75,.75,1.9,2.85][l];n.add("hex","stone",r,4,c,.3,-1.85,.5,.6,.5),n.add("crystal","crystal",l%2?i:e,1,c,.93,-1.85,.24,.7,.24,0,l,0)}for(let l of[-1,1])for(let c=0;c<4;c++)n.add("crystal","crystal",c%2?t:i,1,l*(1.7+c*.3),.3,-.75+c%2*.2,.2,.6,.2,0,c,l*-.12)};ke[8]=n=>{let t=[10119764,11566694],e=[8016708,9200208],i=[13135930,14715468],s=[6267020,7911586],r=[6965816,8280645],o=[-2.55,-.85,.85,2.55];o.forEach((a,l)=>{n.sec(1);for(let c=0;c<5;c++)for(let h of[-2.2,-1.75])n.block(c===0?e:t,a,.16+c*.32,h,c===0?.6:.5,.315,.44);for(let c of[-2.2,-1.75])n.block(t,a,1.76,c,.32,.315,.44),n.block(t,a,2,c,.32,.16,.44)}),n.sec(0);for(let a=0;a<3;a++){let l=n.arch();n.archX("stone",e,4,o[a]+.85,1.24,-1.975,.7,7,.26,.84,l,.28)}for(let a=0;a<9;a++)n.block(t,(a-4)*.66,2.18,-1.975,.64,.2,.96);for(let a=0;a<8;a++){let l=(a-3.5)*.73;n.box("metal",i,3,l,2.32,-1.975,.71,.07,.66);for(let c of[-2.31,-1.64])n.box("metal",a%3?i:s,1,l,2.47,c,.71,.24,.06)}for(let a of[-1,1]){let l=a*1.72;for(let c=0;c<2;c++)n.block(e,l+(c-.5)*.6,.12,-.75,.5,.24,.7);for(let c=0;c<3;c++)n.add("drum","metal",c===1?s:i,3,l,.42+c*.36,-.75,.98,.35,.98);n.add("dome","metal",i,3,l,1.44,-.75,.96,.24,.96),n.add("log","metal",s,1,l,1.68,-.75,.16,.3,.16);for(let c=0;c<2;c++)n.add("log","metal",i,1,l,.98,-1.4-c*0,.16,.55,.16,en/2,0,0)}for(let a of[-1.02,-.5])for(let l of[-1,1])n.add("log","wood",r,2,l*.3,.5,a,.13,1.1,.13,0,0,l*.4);n.logZ(r,0,1,-.76,.85,.15);for(let a=0;a<8;a++){let l=a/8*Vn;n.add("box","wood",r,1,Math.cos(l)*.33,1+Math.sin(l)*.33,-.76,.5,.08,.1,0,0,l,{tie:1})}for(let a=0;a<10;a++){let l=a/10*Vn;n.add("box","metal",i,1,Math.cos(l)*.64,1+Math.sin(l)*.64,-.76,.12,.42,.3,0,0,l,{tie:1})}for(let a=0;a<4;a++)n.barrel(r,[-2.75,-2.4,2.45,2.8][a],0,[-.2,.12,.1,-.25][a],.18,.42)};ke[9]=n=>{let t=[15131374,16315642],e=[11843282,13159138],i=[15775818,16765034],s=[8315629,11597048],r=[9081018,10265290];for(let o=0;o<2;o++)n.ring("block","stone",o?t:e,4,0,o*.3,-1.75,13,1.5-o*.2,.295,.5,o*.5);n.sec(1),n.ring("block","stone",t,4,0,0,-1.75,8,.82,.6,.62),n.add("hex","stone",e,4,0,.3,-1.75,1.1,.6,1.1);for(let o=0;o<8;o++){let a=(o+.5)/8*Vn,l=Math.sin(a)*1.12,c=-1.75+Math.cos(a)*1.12;for(let h=0;h<3;h++)n.add("hex","stone",h===1?e:t,4,l,.8+h*.4,c,.3,.4,.3)}n.ring("block","stone",t,3,0,1.8,-1.75,8,1.12,.2,.46),n.ring("block","metal",i,3,0,2,-1.75,8,1.02,.16,.4,.5),n.ring("block","stone",e,3,0,2.16,-1.75,8,.82,.24,.4),n.ring("block","stone",t,3,0,2.4,-1.75,6,.56,.22,.42,.5),n.add("dome","crystal",s,3,0,2.84,-1.75,1.3,.44,1.3),n.add("crystal","crystal",i,1,0,3.4,-1.75,.3,.8,.3);for(let o=0;o<3;o++)n.add("hex","crystal",s,2,0,.78+o*.36,-1.75,.44,.36,.44);for(let o of[-1,1]){n.sec(1);for(let a=0;a<5;a++)n.add("hex","stone",a%2?e:r,4,o*2.6,.17+a*.34,-1.5,.62-a*.03,.34,.62-a*.03);n.block(t,o*2.6,1.78,-1.5,.78,.14,.78,0,3),n.add("crystal","crystal",s,2,o*2.6,2.3,-1.5,.4,.95,.4);for(let a=0;a<3;a++){let l=a/3*Vn+.5;n.add("box","metal",i,1,o*2.6+Math.sin(l)*.3,2.12,-1.5+Math.cos(l)*.3,.08,.56,.08,Math.cos(l)*.25,0,-Math.sin(l)*.25)}}n.sec(0);for(let o=0;o<4;o++)n.block(t,0,.07+o*.14,.35-o*.22,1.2-o*.06,.14,.24,0,3);for(let o of[-1,1])n.add("hex","stone",r,4,o*1.2,.2,.15,.42,.4,.42),n.add("lamp","lamp",16773304,0,o*1.2,.58,.15,.24,.34,.24)};ke[10]=n=>{let t=[15721160,16511710],e=[9405556,11050122],i=[9724990,11566160],s=[6177328,7492156],r=[13146704,14463080],o=16050900,a=-1.05,l=-2;n.sec(1);for(let u=0;u<8;u++)n.ring("block",u<2?"stone":"clay",u<2?e:t,u<2?4:3,a,u*.32,l,9,.98-u*.05,.315,.3,u%2*.5,0,u>0&&u<3?d=>d<.3||d>5.98:null);n.ring("log","wood",s,2,a,2.56,l,9,.6,.1,.3),n.add("cone","thatch",r,3,a,2.66+.2,l,1.62,.4,1.62),n.add("cone","thatch",r,3,a,3.06+.34,l,1.05,.7,1.05),n.logZ(s,a,2.36,l+.78,1,.16);let c=l+1.22;n.add("hex","wood",s,2,a,2.36,c,.34,.16,.34,en/2,0,0,{tie:1});for(let u=0;u<4;u++){let d=u*en/2+.45,g=Math.cos(d),x=Math.sin(d);n.add("box","wood",i,1,a+g*.82,2.36+x*.82,c+.02,1.4,.09,.08,0,0,d,{tie:1});for(let p of[.55,1])n.add("box","cloth",o,0,a+g*(p+.05)-x*.2,2.36+x*(p+.05)+g*.2,c+.02,.42,.32,.04,0,0,d,{tie:1})}let h=1.75,f=-1.65;n.sec(1);for(let u of[-1,0,1])for(let d of[-1,1])n.block(e,h+u*.68,.1,f+d*.5,.34,.2,.34),n.post(s,h+u*.68,.2,f+d*.5,.42,.17);for(let u of[-1,1])n.logX(s,h,.7,f+u*.5,1.9,.16);for(let u=0;u<5;u++)n.box("wood",i,1,h+(u-2)*.37,.82,f,.36,.08,1.4);for(let u=0;u<5;u++){let d=.97+u*.21;for(let g of[-1,1])n.logX(i,h,d,f+g*.56,1.84,.21);for(let g of[-1,1])n.logZ(i,h+g*.74,d+.105,f,1.3,.21)}for(let u of[-1,1])n.logX(s,h,2.02,f+u*.56,1.95,.21);n.gable("thatch",r,2,h,2.12,f,2.05,1.25,.66,5,.2),n.logX(s,h,2.86,f,2.1,.12),n.sec(0),n.ring("block","stone",e,4,.35,0,-.5,7,.3,.34,.18);for(let u of[-1,1])n.post(s,.35+u*.44,0,-.5,1.02,.1);n.logX(s,.35,1.07,-.5,1.05,.1),n.gable("wood",i,1,.35,1.1,-.5,1.05,.5,.28,2,.1);for(let[u,d,g]of[[-2.5,-.75,.8],[-1.75,-.3,.6],[2.5,-.25,.62]])n.add("drum","thatch",r,1,u,.2,d,g,.4,g),n.add("dome","thatch",r,1,u,.4+g*.24,d,g,g*.48,g);for(let u=0;u<3;u++)n.add("stone","cloth",[14206106,15259828],0,1.35+u*.36,.15,-.35+u%2*.2,.34,.32,.3,0,u,0)};ke[11]=n=>{let t=[15921126,16776694],e=[12728884,13913666],i=[6253176,7898260],s=[4865596,6049354],r=[8152144,9862244],o=[4161400,5544592],a=16765040,l=.95,c=-1.95;n.sec(1);for(let u=0;u<2;u++)n.ring("block","stone",i,4,l,u*.28,c,10,1.05-u*.1,.275,.46,u*.5);n.add("hex","stone",i,4,l,.28,c,1.05,.56,1.05);for(let u=0;u<9;u++)n.ring("block","clay",(u>>1)%2?e:t,3,l,.56+u*.29,c,8,.76-u*.032,.285,.28,u%2*.5);n.ring("block","stone",i,3,l,3.17,c,8,.62,.12,.5),n.add("hex","stone",i,3,l,3.23,c,.62,.12,.62);for(let u=0;u<6;u++){let d=(u+.5)/6*Vn;n.add("log","metal",s,1,l+Math.sin(d)*.42,3.29+.3,c+Math.cos(d)*.42,.07,.6,.07)}n.add("lamp","lamp",a,0,l,3.29+.24,c,.42,.48,.42),n.add("hex","metal",s,2,l,3.93,c,.96,.08,.96),n.add("dome","metal",e,3,l,4.13,c,.9,.32,.9),n.add("cone","metal",a,0,l,4.4,c,.1,.24,.1),n.sec(1);let h=-1.85,f=-1.6;for(let u=0;u<4;u++)for(let d of[-1,1])for(let g=0;g<4;g++)d>0&&g===2&&u<3||n.block(u?t:i,h+(g-1.5)*.44+(u%2?.04:-.04),.15+u*.29,f+d*.52,.43,.285,.3,0,3);for(let u=0;u<4;u++)for(let d of[-1,1])n.block(u?t:i,h+d*.78,.15+u*.29,f,.28,.285,.72,0,3);for(let u of[-1,0,1])n.logX(s,h,1.22,f+u*.52,2.05,.13);n.gable("clay",o,2,h,1.28,f,2.05,1.3,.66,5,.16),n.logX(s,h,2,f,2.1,.11),n.block(i,h-.5,1.95,f-.3,.3,.6,.3,0,3),n.sec(0);for(let u of[-2.75,-1.75,-.75])for(let d of[-.55,.1])n.post(s,u,0,d,.5,.16);for(let u of[-.55,.1])n.logX(s,-1.75,.57,u,2.3,.13);for(let u=0;u<7;u++)n.box("wood",r,1,-2.7+u*.32,.67,-.22,.3,.07,.95);n.box("wood",r,0,-2.4,.88,-.3,.36,.34,.36,.3),n.barrel(r,-1.2,.71,-.3,.17,.4),n.post(s,-.72,.71,-.55,.7,.08,1),n.add("lamp","lamp",a,0,-.72,1.56,-.55,.22,.3,.22);for(let u=0;u<7;u++)n.add("stone","stone",i,4,.15+u*.44,.2,-.35+u%2*.35,.55,.42,.46,0,u*1.3,0)};ke[12]=n=>{let t=[9341592,11183796],e=[11033668,12874842],i=[11056324,12898524],s=[13663300,15243868],r=16742946,o=[9070160,10648160];n.sec(1);for(let a=0;a<5;a++){let l=4-(a>2?1:0),c=.5;for(let h=0;h<l;h++)for(let f=0;f<2;f++){let u=(h-(l-1)/2)*c;if(a<2&&f&&Math.abs(u)<.3){a||n.add("stone","lamp",r,0,u,.2,-1.62,.42,.4,.4,0,h,0);continue}n.block(a%2?t:e,u,.17+a*.33,-2.25+f*.5,c-.01,.325,.49)}}n.add("drum","metal",s,3,0,1.66+.24,-2,1.1,.48,1.1),n.add("dome","lamp",r,0,0,2.2,-2,.86,.12,.86);for(let a of[-1,1]){n.sec(1);for(let l=0;l<9;l++)n.ring("block","clay",l%3?e:t,3,a*1.75,l*.31,-2.25,6,.44-l*.012,.305,.26,l%2*.5);n.ring("block","stone",t,3,a*1.75,2.79,-2.25,6,.42,.2,.4),n.add("stone","lamp",r,0,a*1.75,2.9,-2.25,.36,.3,.36,0,a,0)}n.sec(1);for(let a of[-1,1]){n.block(t,a*2.55,.14,-1.05,.6,.28,.6);for(let l of[-1,1])n.add("log","metal",i,2,a*2.55+l*.14,.28+.7,-1.05,.15,1.4,.15);n.box("metal",i,3,a*2.55,1.74,-1.05,.6,.12,.5),n.add("log","metal",i,2,a*2.55,1.8+.4,-1.05,.2,.8,.2)}for(let a=0;a<3;a++)n.box("metal",a%2?s:i,3,(a-1)*1.86,2.68,-1.05,1.84,.16,.3).tie=1;for(let a=0;a<3;a++)n.add("box","metal",i,1,0,2.5-a*.22,-1.05,.1,.2,.1,0,a*.8,0,{tie:1});n.add("drum","metal",s,2,0,1.76,-1.05,.7,.44,.7,0,0,0,{tie:1,heavy:1}),n.add("dome","lamp",r,0,0,2,-1.05,.5,.08,.5,0,0,0,{tie:1}),n.sec(0),n.block(t,1.1,.16,-.35,.5,.32,.4),n.box("metal",i,3,1.1,.44,-.35,.78,.22,.3);for(let a=0;a<3;a++)n.logX(o,-1.25,.1+(a>1?.18:0),-.5+a%2*.22+(a>1?.11:0),1,.2);for(let a=0;a<5;a++)n.box("metal",s,2,-2.35+a%3*.1,.07+a*.13,-.35,.6,.12,.3,a*.2);for(let a of[-1,1])n.post(o,a*.55,0,-.1,.7,.11,1),n.add("lamp","lamp",r,0,a*.55,.87,-.1,.26,.34,.26);n.post(i,2.2,0,-.3,.6,.34,2,"metal")};ke[13]=n=>{let t=[12071980,13387834],e=[15918802,16774886],i=[3107432,4227710],s=[9078928,10789546],r=[4993584,6176828],o=[14723132,15777880],a=16764792,l=(h,f,u,d,g,x,p)=>{for(let y=0;y<p;y++)for(let A of[-1,1])n.post(t,h+(y/(p-1)-.5)*d,u,f+A*g/2,x,.13);for(let y=0;y<p-1;y++){let A=h+((y+.5)/(p-1)-.5)*d,S=d/(p-1)-.15;n.box("cloth",e,1,A,u+x*.45,f-g/2,S,x*.9,.05),(p%2||y!==(p-2)/2)&&n.box("cloth",e,1,A,u+x*.45,f+g/2,S,x*.9,.05)}for(let y of[-1,1])n.logX(r,h,u+x+.06,f+y*g/2,d*1.16,.12);let m=.34,_=u+x+.1,M=n.list.length;n.gable("clay",i,2,h,_,f,d*1.34,g,m,4,.34);for(let y=M;y<n.list.length;y++)n.list[y].tie=1;for(let y of[-1,1])n.box("wood",o,0,h,_-.06,f+y*(g/2+.31),d*1.4,.05,.07).tie=1;return n.logX(o,h,_+m+.06,f,d*1.42,.1,2),_+m+.11};n.sec(0);for(let h=0;h<5;h++)for(let f of[0,1])n.block(s,(h-2)*.62,.12,-2.45+f*.75,.61,.24,.74);n.block(s,0,.07,-1.14,1,.14,.3),n.sec(1);let c=l(0,-2.07,.24,1.9,1.05,.74,4);n.box("wood",r,3,0,c+.05,-2.07,1.6,.1,1),c=l(0,-2.07,c+.1,1.35,.8,.6,4),n.box("wood",r,3,0,c+.05,-2.07,1.1,.1,.74),c=l(0,-2.07,c+.1,.85,.58,.5,2),n.add("cone","metal",o,1,0,c+.28,-2.07,.2,.56,.2);for(let h of[-1,1]){n.sec(1),n.block(s,h*2.4,.1,-1.75,1.15,.2,1.1);let f=l(h*2.4,-1.75,.2,.84,.74,.72,2);n.add("dome","metal",o,0,h*2.4,f+.08,-1.75,.2,.18,.2)}n.sec(1);for(let h of[-1,1])n.block(s,h*.85,.09,-.5,.34,.18,.34),n.post(t,h*.85,.18,-.5,1.42,.17,3);n.logX(t,0,1.3,-.5,2,.1),n.box("wood",t,3,0,1.68,-.5,2.35,.15,.2),n.box("wood",r,2,0,1.8,-.5,2.6,.09,.3),n.box("wood",o,0,0,1.49,-.5,.2,.24,.12),n.sec(0);for(let h of[-1,1])for(let[f,u]of[[1.55,-.3],[2.55,-.55]])n.add("hex","stone",s,4,h*f,.1,u,.36,.2,.36),n.post(s,h*f,.2,u,.4,.16,3,"stone"),n.add("lamp","lamp",a,0,h*f,.78,u,.28,.36,.28),n.add("cone","stone",s,2,h*f,1.03,u,.46,.16,.46)};ke[14]=n=>{let t=[7107216,8817836],e=[12895962,14474992],i=[10127986,11838084],s=[14195764,15775820],r=[3686510,4870790],o=[4078160,5261924],a=16768144,l=[9099500,11857144],c=-2.05;n.sec(1);for(let f=0;f<6;f++)for(let u=0;u<3;u++)for(let d=0;d<3;d++){if(u===1&&d===1||u===1&&d===2&&f<3)continue;let g=u!==1&&d!==1;n.block(f===0||f%2&&g?e:t,(u-1)*.5,.165+f*.33,c+(d-1)*.5,.49,.325,.49)}n.block(e,0,2.04,c,1.75,.12,1.7,0,3);for(let f of[-1,1])for(let u of[-1,1])for(let d=0;d<3;d++)n.block(d%2?t:e,f*.6,2.1+.165+d*.33,c+u*.56,.36,.325,.36);n.add("drum","metal",s,3,0,2.62,c+.58,1.02,.2,1.02,en/2,0,0,{tie:1}),n.add("drum","clay",[16774880,16774880],1,0,2.62,c+.7,.84,.06,.84,en/2,0,0,{tie:1}),n.add("box","metal",o,0,0,2.62+.14,c+.75,.06,.34,.03,0,0,0,{tie:1}),n.add("box","metal",o,0,.09,2.62-.04,c+.75,.05,.24,.03,0,0,1.15,{tie:1}),n.block(e,0,3.15,c,1.72,.12,1.6,0,3);for(let f of[-1,1])for(let u of[-1,1])n.post(o,f*.55,3.21,c+u*.5,.55,.13);for(let f of[-1,1])n.logX(o,0,3.82,c+f*.5,1.4,.12);n.logZ(o,0,3.94,c,1.3,.12),n.add("log","metal",o,1,0,3.8,c,.07,.2,.07,0,0,0,{tie:1}),n.add("dome","metal",s,2,0,3.55,c,.5,.4,.5,0,0,0,{tie:1}),n.gable("clay",r,3,0,3.96,c,1.5,1.1,.52,4,.16),n.list.slice(-8).forEach(f=>{f.tie=1}),n.add("cone","metal",s,0,0,4.64,c,.12,.36,.12);let h=(f,u,d,g,x,p,m)=>{for(let _ of[-1,1])n.block(t,f,.1,d+_*.36,.5,.2,.24),n.post(o,f,.2,d+_*.36,u-.27,.15,2,"metal");n.logZ(i,f,u,d,1,.16,2,"metal"),n.add("drum","metal",p,3,f,u,d,g*2,.22,g*2,en/2,0,0,{tie:1});for(let _=0;_<x;_++){let M=_/x*Vn+m;n.add("box","metal",p,1,f+Math.cos(M)*(g+.07),u+Math.sin(M)*(g+.07),d,.2,.17,.2,0,0,M,{tie:1})}};n.sec(0),h(-1.95,1.08,-1.35,.64,12,s,0),h(1.95,1.08,-1.35,.64,12,i,.13),h(-.98,.55,-.75,.3,8,i,.2),h(.98,.55,-.75,.3,8,s,0);for(let f of[-1,1]){n.sec(1);for(let u=0;u<6;u++)n.add("hex","stone",u%2?t:e,4,f*2.65,.16+u*.32,-2.5,.66-u*.03,.32,.66-u*.03);n.add("crystal","crystal",l,2,f*2.65,2.4,-2.5,.42,1,.42)}n.sec(0);for(let f=0;f<7;f++)n.block(f%2?e:t,(f-3)*.72,.13,-.1+f%2*.1,.68,.26,.36);for(let f of[-1,1])n.add("lamp","lamp",a,0,f*1.44,.26+.17,-.1,.24,.34,.24)};ke[15]=n=>{let t=[10476784,12906746],e=[7321824,9425134],i=[15267066,16777215],s=[9085112,10795212],r=[14202096,15519994],o=[6969960,8153720];for(let a of[-1,1]){let l=a*2.15,c=-1.95;n.sec(1);for(let h=0;h<7;h++)n.ring("block",h%3?"crystal":"stone",h%3?h%2?t:e:i,h%3?3:4,l,h*.33,c,7,.52-h*.012,.325,.3,h%2*.5);n.ring("block","stone",i,3,l,2.31,c,7,.56,.14,.44,.5),n.add("cone","crystal",r,3,l,2.45+.5,c,1.3,1,1.3),n.add("crystal","crystal",t,0,l,3.16,c,.16,.5,.16)}for(let a of[-1,1]){n.sec(1);for(let l=0;l<9;l++)for(let c of[-1,1])n.block(l%2?e:t,a*.98,.165+l*.33,-1.75+c*.27,.46-l%2*.04,.325,.52,0,3).m=l%4?"crystal":"stone"}n.sec(0);for(let a of[-1,1])n.box("stone",i,3,0,3.07,-1.75+a*.27,2.5,.2,.5);for(let a of[-1,0,1])n.add("crystal","crystal",r,1,a*.8,3.17+.32,-1.75,.26,.7,.26);n.weight(0,2.97,-1.62,4,.7,5926022),n.sec(1);for(let a=0;a<3;a++)n.ring("block","crystal",a%2?t:e,3,0,a*.28,-1.75,8,.6-a*.1,.275,.24,a%2*.5,0,a<2?l=>l<.3||l>5.98:null);n.add("dome","crystal",r,3,0,.96,-1.75,.95,.26,.95),n.sec(0);for(let a of[-1,1]){let l=a*1.25,c=-.25;n.add("ball","clay",i,1,l,.24,c,.52,.5,.52),n.add("ball","clay",i,1,l,.62,c,.38,.38,.38),n.add("ball","clay",i,0,l,.9,c,.27,.27,.27),n.add("drum","wood",o,0,l,1.09,c,.24,.16,.24)}for(let a=0;a<7;a++){if(a===3)continue;let l=(a-3)*.82;Math.abs(Math.abs(l)-1.25)<.5&&Math.abs(l)>1||(n.add("hex","stone",s,4,l,.14,-.55,.46,.28,.46),n.add("crystal","crystal",a%2?t:r,1,l,.6,-.55,.26,.7,.26,0,a,0))}};ke[16]=n=>{let t=[14170172,15092808],e=[16773852,16775920],i=[3108800,4491480],s=[15774768,16435280],r=[6964790,8279620],o=[3711096,5290128],a=16765040,l=10,c=-1.95,h=1.42,f=1.25;n.sec(0),n.post(r,0,0,c,3,.17),n.sec(1);for(let p=0;p<l;p++){let m=(p+.5)/l*Vn,_=Math.sin(m)*h,M=c+Math.cos(m)*h;M<-3.25||n.post(p%2?t:s,_,0,M,f,.12)}for(let p=0;p<l;p++){let m=p/l*Vn,_=Math.sin(m)*h*.96,M=c+Math.cos(m)*h*.96;p!==0&&M>-3.1&&n.add("box","cloth",p%2?e:t,1,_,f*.48,M,.74,f*.92,.05,0,m,0);let y=f+.02,A=2.62,S=h+.16,v=.1,w=Math.hypot(S-v,A-y),I=Math.atan2(A-y,S-v),R=(S+v)/2;for(let[D,F]of[[.25,.9],[.75,.42]]){let N=S+(v-S)*D,O=y+(A-y)*D;n.slope("box","cloth",p%2?t:e,1,Math.sin(m)*N,O,c+Math.cos(m)*N,F,.05,w*.51,m,I,{tie:1})}}n.add("ball","metal",s,0,0,3.1,c,.24,.24,.24),n.flag(t[0],.03,3.34,c,.5,.28),n.post(r,0,3.18,c,.34,.05,0);let u=-2.35,d=-.9;n.sec(1),n.add("drum","wood",i,3,u,.1,d,1.35,.2,1.35),n.post(s,u,.2,d,1.15,.16);for(let p=0;p<5;p++){let m=p/5*Vn+.3,_=u+Math.sin(m)*.5,M=d+Math.cos(m)*.5;n.post(e,_,.2,M,1.15,.06,1,"metal"),n.add("ball","clay",[t,i,o,s,e][p],0,_,.68,M,.27,.22,.34,0,m+1.57,0)}n.add("drum","wood",t,2,u,1.41,d,1.4,.12,1.4),n.add("cone","cloth",s,2,u,1.72,d,1.36,.5,1.36),n.add("ball","metal",t,0,u,2,d,.16,.16,.16);let g=2.25,x=-1.05;n.sec(1);for(let p of[-1,1]){n.block([9078416,10525864],g+p*.52,.1,x,.34,.2,.5);for(let m=0;m<2;m++)n.post(m?t:e,g+p*.52,.2+m*1.15,x,1.15,.15)}n.sec(0),n.logX(r,g,2.57,x,1.4,.17),n.add("lamp","lamp",a,0,g-.52,2.8,x,.2,.3,.2),n.add("lamp","lamp",a,0,g+.52,2.8,x,.2,.3,.2),n.weight(g,2.49,x,4,.58);for(let p=0;p<3;p++)for(let m=0;m<2;m++)n.box("wood",[t,e,i,s][(p+m)%4],1,g+(p<3?(m-.5)*.4:0),.18+p*.36,x,.38,.35,.4,0);n.sec(0);for(let p=0;p<6;p++)n.add("ball","clay",[t,s,i,o,e,t][p],0,-.95+p*.38,.16,-.1+p%2*.2,.32,.32,.32);for(let p of[-1,1])n.post(r,p*1.35,0,.1,.9,.09,1),n.add("lamp","lamp",a,0,p*1.35,1.07,.1,.24,.32,.24)};ke[17]=n=>{let t=[6969920,8417358],e=[4208686,5260856],i=[6056536,7635564],s=[10501212,12079212],r=[14735544,15788236],o=[4870232,6186608],a=9236576,l=12611839,c=[4867176,6051456],h=-1.35,f=-1.9;n.sec(1);for(let p of[-1,0,1])for(let m of[-1,1])for(let _=0;_<3;_++)n.block(i,h+p*.52,.135+_*.267,f+m*.46,.42-_*.03,.265,.42-_*.03);for(let p of[-1,1])n.logX(e,h,.87,f+p*.48,1.6,.15);for(let p=0;p<4;p++)n.box("wood",t,1,h+(p-1.5)*.4,.98,f,.39,.08,1.35);for(let p=0;p<9;p++){let m=h+p*.045,_=1.13+p*.22;for(let M of[-1,1])n.logX(p%2?t:e,m,_,f+M*.44,1.3,.22);for(let M of[-1,1])n.logZ(p%2?e:t,m+M*.5,_+.02,f,.72,.2)}let u=h+.4,d=3;for(let p of[-1,1])n.logX(e,u,d+.11,f+p*.44,1.45,.2);n.box("wood",t,2,u,d+.25,f,1.5,.08,1.2),n.add("cone","thatch",c,3,u,d+.29+.24,f,1.7,.48,1.5),n.add("cone","thatch",c,3,u+.05,d+.77+.34,f,1,.68,.9),n.add("lamp","lamp",a,0,h+.72,1.33,f+.56,.2,.3,.2).tie=1;let g=1.5,x=-1.55;n.sec(1);for(let p of[-1,1]){for(let m of[-1,1])n.post(e,g+p*.98,0,x+m*.3,2.5,.16);n.logZ(e,g+p*.98,2.57,x,.9,.15)}n.sec(0),n.logX(t,g,2.72,x,2.4,.19),n.weight(g,2.63,x,3,.6,5918792);for(let p=0;p<5;p++){let m=p/5*Vn;n.add("stone","stone",i,4,g+Math.sin(m)*.42,.15,x+Math.cos(m)*.42,.34,.3,.34,0,p,0)}n.add("drum","metal",o,3,g,.5,x,1.1,.44,1.1),n.add("drum","metal",o,3,g,.84,x,1.24,.24,1.24),n.add("dome","lamp",a,0,g,1.01,x,1,.12,1),n.sec(0);for(let p of[-1,1])n.post(e,.1+p*.5,0,-.75,1.05,.1,1);for(let p of[.42,.92]){n.box("wood",t,1,.1,p,-.75,1.2,.06,.36);for(let m=0;m<3;m++)n.add("jar",m%2?"lamp":"clay",[l,[4165526,5745328],a,[13656136,14711388]][(m*2+(p>.5?1:0))%4],0,.1+(m-1)*.36,p+.18,-.75,.24,.3,.24)}for(let[p,m,_,M]of[[-2.6,-.6,1,s],[-2.1,-.05,.7,[14719548,15774804]],[2.65,-.45,.95,s],[1.25,-.1,.65,[6969520,8417480]],[-.85,-.25,.55,s]])n.post(r,p,0,m,.62*_,.24*_,2,"clay"),n.add("dome","clay",M,2,p,(.62+.17)*_,m,.86*_,.36*_,.86*_)};ke[18]=n=>{let t=[10135736,12109008],e=[5134952,6319742],i=[15230012,16022608],s=[16773336,16775402],r=[10120260,11830360],o=[13155496,14471872],a=[14723132,15777880],l=[3112842,4496036],c=-1.95,h=3.32;for(let u of[-1,1]){let d=u*2.1;n.sec(1),n.block(o,d,.12,c,1.1,.24,1.1);for(let g=0;g<3;g++){let x=.24+g*.92;for(let p of[-1,1])for(let m of[-1,1])n.post(e,d+p*.36,x,c+m*.36,.84,.12,2,"metal");n.box("metal",t,3,d,x+.88,c,.98,.08,.98);for(let p of[-1,1])n.add("log","metal",t,1,d,x+.42,c+p*.4,.07,1.05,.07,0,0,(g%2?1:-1)*.75)}n.add("cone","metal",i,2,d,3+.16,c,.5,.32,.5),n.add("lamp","lamp",16769184,0,d-u*.3,3.1,c+.42,.17,.24,.17)}let f=[[-1.72,.5,.5],[-1.22,.84,.5],[-.62,1.08,.7],[.08,1.14,.7],[.73,1.02,.6],[1.26,.78,.46],[1.7,.46,.42]];n.sec(0),f.forEach(([u,d,g],x)=>n.add("drum","cloth",x%2?s:i,2,u,h,c,d,g,d,0,0,en/2,x===3?{tie:1,heavy:1}:{tie:1})),n.add("box","cloth",l,1,1.72,h+.42,c,.42,.46,.06,0,0,0,{tie:1}),n.add("box","cloth",l,1,1.72,h,c+.34,.42,.06,.4,0,0,0,{tie:1});for(let u of[-1,1])n.add("log","metal",e,1,u*.42+.05,h-.68,c,.06,.4,.06,0,0,0,{tie:1});n.add("box","wood",r,2,.05,h-1,c,1.25,.3,.46,0,0,0,{tie:1}),n.add("ball","metal",a,0,-.68,h-1,c,.2,.2,.2,0,0,0,{tie:1}),n.sec(1);for(let u=0;u<4;u++)for(let d of[-1,1])for(let g=0;g<5;g++)d>0&&g===2&&u<3||n.block(u%2?o:s,(g-2)*.5+(u%2?.04:-.04),.15+u*.29,c+.1+d*.62,.49,.285,.3,0,3);for(let u=0;u<4;u++)for(let d of[-1,1])for(let g of[-1,1])n.block(u%2?s:o,d*1.1,.15+u*.29,c+.1+g*.23,.28,.285,.46,0,3);for(let u of[-1,0,1])n.logX(r,0,1.22,c+.1+u*.6,2.5,.12);n.gable("metal",l,3,0,1.28,c+.1,2.45,1.45,.46,5,.14),n.sec(0);for(let u=0;u<9;u++)n.box("wood",u%2?r:a,1,-2.35+u%3*.46+(u>5?.23:0),.2+(u/3|0)*.39,-.25,.42,.38,.42,u*.15%.2);for(let u=0;u<3;u++)n.box("wood",r,1,1.65+u*.5,.17,-.3,.42,.34,.4,u*.3);n.add("drum","metal",t,2,.5,.22,-.2,.46,.44,.46),n.post(e,0,0,-.2,1.1,.08,1,"metal"),n.flag(i[0],.03,.92,-.2,.5,.3)};ke[19]=n=>{let t=[15265010,16448767],e=[10134708,11845326],i=[4607584,5791860],s=[14698556,15622224],r=[2903200,3956922],o=[8315629,11597048],a=[15773756,16304224],l=11464959,c=-2;n.sec(0),n.ring("block","stone",e,4,0,0,c,9,.78,.22,.5),n.add("hex","metal",i,4,0,.15,c,.92,.3,.92),n.sec(1);for(let f=0;f<4;f++){let u=f/4*Vn+en/4;n.add("box","metal",s,2,Math.sin(u)*.46,.3+.34,c+Math.cos(u)*.46,.09,.68,.4,0,u,0)}n.add("cone","metal",i,2,0,.44,c,.62,.28,.62);for(let f=0;f<6;f++)n.add("drum","metal",f===2||f===5?s:t,3,0,.58+.2+f*.4,c,.74-(f>3?(f-3)*.07:0),.4,.74-(f>3?(f-3)*.07:0));n.add("cone","metal",s,3,0,2.98+.33,c,.58,.66,.58),n.add("ball","crystal",o,0,0,2.2,c+.36,.26,.26,.12).tie=1;let h=1.35;n.sec(1);for(let f=0;f<4;f++){for(let u of[-1,1])for(let d of[-1,1])n.post(i,h+u*.26,f*.8,c+d*.26,.74,.1,2,"metal");n.box("metal",a,3,h,f*.8+.77,c,.74,.06,.74)}n.sec(0),n.box("metal",a,3,h+.25,3.3,c,2.1,.14,.24),n.weight(h+1,3.23,c,3,.56,5397616);for(let f of[1.5,2.3])n.box("metal",e,1,h-.62,f+.1,c,.62,.07,.2).tie=1;for(let[f,u,d,g]of[[-2.2,-1.75,1.45,o],[2.35,-1.95,1.05,a]]){n.sec(1);for(let x=0;x<2;x++)n.ring("block","metal",x?t:e,3,f,x*.28,u,9,d*.44,.275,.2,x*.5,0,d>1.2?p=>p<.3||p>5.98:null);n.add("hex","stone",e,3,f,.25,u,d*.46,.5,d*.46),n.add("dome",d>1.2?"crystal":"metal",g,3,f,.56+d*.24,u,d,d*.48,d),n.add("lamp","lamp",l,0,f,.56+d*.48+.12,u,.17,.26,.17)}n.sec(0);for(let[f,u]of[[-1.25,-.55],[-2.35,-.35]]){n.post(e,f,0,u,.62,.1,2,"metal"),n.add("box","metal",i,2,f,.66,u,.2,.1,.5,.45,0,0);for(let d of[-1,1])n.add("box","crystal",r,1,f+d*.28,.72,u,.5,.05,.62,.45,0,0,{tie:1})}for(let f=0;f<4;f++)n.box("metal",f%2?t:a,2,1.5+f%3*.48-(f>2?-.24:0),.18+(f>2?.36:0),-.5,.44,.35,.42);for(let f=0;f<5;f++)n.add("stone","stone",[9079958,10790576],4,-.6+f*.52,.14,.05+f%2*.2,.36,.28,.34,0,f*1.7,0);n.post(e,.1,0,-.6,1.15,.06,1,"metal"),n.add("box","cloth",3108816,0,.36,1.06,-.6,.5,.15,.03).tie=1,n.add("box","cloth",16306224,0,.36,.91,-.6,.5,.15,.03).tie=1};var Ty=[[[-1.92,0,-.5],[1.92,1.925,-1.3],[0,0,-1.6]],[[-.3,0,-1.72],[-1.75,.65,-1.9,.13,.36],[1.745,0,-1.1,.15]],[[.5,0,-1.5],[-2.2,0,-1.25],[1,2.35,-1.67],[-1,2.35,-1.67]],[[-1.75,1.665,-1.55],[1.75,1.665,-1.55],[.95,0,-1.55]],[[-.44,0,-1.72],[1.48,0,-1.7],[-2.25,0,-.65]],[[.05,1.2,-2],[-1.95,0,-1.6],[.55,0,-.45]],[[0,0,-.93,.14,.38],[-1,1.42,-1.77],[1,1.42,-1.77]],[[.55,0,-1.15],[-1.4,0,-1.66,.14],[1.4,0,-1.66,.14],[0,0,-1.97]],[[-.34,0,-1.975],[1.7,2.355,-1.975],[.95,0,-.75],[-.95,0,-.75]],[[0,.6,-1.13],[-2.05,0,-1.5],[2.05,0,-1.5]],[[-1.4,0,-2,.15],[1.4,0,-1.65,.15,.38],[.33,0,-1.15,.15]],[[1.53,.56,-.95,.13,.28],[-1.63,0,-1.6],[-2.25,0,-.22],[-.72,0,-1.5]],[[0,0,-1.13,.15],[-1.75,0,-1.45,.14],[1.75,0,-1.45,.14],[2.35,1.8,-1.05,.12,.3]],[[0,1.63,-2.07,.14,.34],[-2.62,.2,-1.75,.14],[2.62,.2,-1.75,.14],[0,0,-.28,.14]],[[0,2.1,-2.2],[-2.3,0,-2.05,.13],[1.45,0,-1.9,.15],[0,0,-.9,.14]],[[0,0,-1.72,.14,.36],[-1.3,0,-1.05,.14],[2.15,0,-1.05,.15],[0,0,-.3,.15]],[[-.5,0,-1.95],[-1.45,0,-.55,.14],[1.3,0,-.75,.15],[2.25,0,-.62,.14]],[[-2.35,0,-1.55,.15],[.45,0,-1.55,.15],[2.12,0,-.76,.14],[-1.35,0,-.9,.14]],[[0,0,-1.85],[-2.1,.24,-1.95,.15],[2.1,1.16,-1.95,.15],[1.25,0,-.75,.14]],[[.02,0,-.8,.14],[1.35,0,-2,.13],[-1.22,0,-1.3,.14],[2.35,0,-1.15,.14]]];function V0(n){let t=Ra(7120+121*n);return ke[n](t),t.sec(0),Ty[n].forEach(e=>t.keg(...e)),t.list}var ln=n=>new Ct(n),xf=(n,t=0,e=1)=>n<t?t:n>e?e:n,Ri=(n,t,e)=>n+(t-n)*e,Ji=(n,t,e)=>(e=xf((e-n)/(t-n)),e*e*(3-2*e)),Ci=(n,t)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Ca=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i;return s=s*s*(3-2*s),r=r*r*(3-2*r),Ri(Ri(Ci(e,i),Ci(e+1,i),s),Ri(Ci(e,i+1),Ci(e+1,i+1),s),r)},_f=(n,t)=>Ca(n,t)*.5+Ca(n*2.1+9,t*2.1)*.3+Ca(n*4.3,t*4.3+5)*.2,gs=[{top:4159672,hor:16768174,glow:16756832,gd:[-.3,.2,-1],sun:[-.72,.62,.62],sc:16768170,si:2.7,sky:11455986,gr:9075280,hi:1.25,fog:15259320,fd:.0115,g1:8824904,g2:12039765,r1:9140840,r2:11048316,dirt:12032618,hill:2.6,deep:3.4,wy:-2.7,water:4034458,mt:[7311242,9085092,11579566],cloud:.5,flora:{fir:44,tree:14,tuft:260,flower:90,rock:26},fl:[16048204,16184042,14702414],fly:"mote"},{top:3903440,hor:16770744,glow:16766602,gd:[.5,.3,-1],sun:[.7,.8,.55],sc:16771776,si:2.9,sky:12377332,gr:10516560,hi:1.25,fog:15916212,fd:.011,g1:11120716,g2:13810524,r1:11561544,r2:13602142,dirt:13869681,hill:1.6,deep:2.6,wy:-9,water:0,mt:[11572328,12888704,14469284],cloud:.35,flora:{poplar:16,tree:18,sun:80,tuft:240,flower:40,rock:20},fl:[16164924,16184042],fly:"mote"},{top:4882319,hor:13625048,glow:16052940,gd:[-.25,.35,-1],sun:[-.6,.85,.5],sc:15398618,si:2.3,sky:11851468,gr:5597258,hi:1.35,fog:12114124,fd:.02,g1:6261324,g2:8824922,r1:6253672,r2:8885386,dirt:9409656,hill:6.5,deep:4.2,wy:-3.4,water:4164218,mt:[6258808,8691866,11059898],cloud:.6,flora:{fir:30,tree:16,fern:60,tuft:220,rock:46},fly:"mote"},{top:6262708,hor:14872306,glow:16773856,gd:[.35,.16,-1],sun:[.66,.6,.6],sc:16182492,si:2.2,sky:12901616,gr:7373450,hi:1.45,fog:13689578,fd:.03,g1:14674670,g2:16186107,r1:6715530,r2:9084076,dirt:12766416,hill:3.6,deep:3.2,wy:-1.9,water:5215150,mt:[9414840,11584720,13688550],cloud:.7,flora:{fir:62,snowy:1,rock:34},fly:"snow"},{top:3114696,hor:16769712,glow:16770720,gd:[-.3,.5,-1],sun:[-.62,.9,.5],sc:16773320,si:3.1,sky:12901616,gr:12618316,hi:1.2,fog:16178868,fd:.0105,g1:15120232,g2:15912068,r1:12615238,r2:14458978,dirt:15517059,hill:2.2,dune:1,deep:2.8,wy:-9,water:0,mt:[13802078,14725756,15781792],cloud:.12,flora:{palm:12,cactus:14,tuft:60,rock:26},fly:"mote"},{top:1847144,hor:15764074,glow:16742986,gd:[.3,.05,-1],sun:[.55,.5,.7],sc:16757900,si:2.3,sky:8685768,gr:5916256,hi:1.5,fog:11038860,fd:.0135,g1:6258792,g2:8362604,r1:6706796,r2:8810634,dirt:11703166,hill:-4,deep:4,wy:-1.1,water:3103376,sea:1,mt:[6246272,8807566,11565712],cloud:.55,star:.5,flora:{palm:9,tree:6,tuft:110,flower:50,rock:26},fl:[15900864,16773328],fly:"spark",night:.8},{top:2765916,hor:10199740,glow:11186392,gd:[-.4,.25,-1],sun:[-.55,.8,.6],sc:15131380,si:2.7,sky:10792144,gr:6052454,hi:1.9,fog:8358054,fd:.019,g1:5665379,g2:8164468,r1:6054526,r2:8291484,dirt:9605016,hill:5.5,deep:4.6,wy:-2.6,water:3428476,mt:[4146792,5660292,7370912],cloud:1.1,flora:{fir:26,tuft:190,rock:50},fly:"rain",storm:1,night:.5},{top:1777496,hor:10123472,glow:8380640,gd:[.2,.4,-1],sun:[.5,.8,.6],sc:16770784,si:2.4,sky:10525936,gr:6968464,hi:1.7,fog:8155324,fd:.0165,g1:5214344,g2:8829084,r1:6640780,r2:9338036,dirt:10654908,hill:3.4,deep:4,wy:-2.4,water:4154032,mt:[4998280,6773414,9205956],cloud:.3,star:1,aurora:1,flora:{crys:46,tree:12,tuft:190,flower:70,rock:24},leaf:10648272,fl:[9498864,14725375],fly:"spark",night:.9},{top:3964832,hor:16765088,glow:16759932,gd:[-.5,.2,-1],sun:[-.7,.7,.55],sc:16766630,si:2.6,sky:11850976,gr:9067072,hi:1.3,fog:15251604,fd:.0165,g1:9083472,g2:11577948,r1:10115648,r2:12746328,dirt:12618854,hill:8,canyon:1,deep:4,wy:-2.5,water:4168856,mt:[11038810,12618866,14463124],cloud:.4,fall:1,flora:{tree:16,palm:0,fern:40,tuft:190,rock:40},fly:"mote"},{top:4154048,hor:16763060,glow:16769184,gd:[0,.16,-1],sun:[.6,.62,.65],sc:16770240,si:2.6,sky:13158644,gr:11571356,hi:1.4,fog:15779020,fd:.0095,g1:9416844,g2:12634266,r1:10129070,r2:12629196,dirt:14208212,hill:-7,deep:7,wy:-9,water:0,clouds:1,mt:[11048128,13019332,14991556],cloud:.5,star:.15,flora:{poplar:6,tree:8,tuft:170,flower:90,rock:18},fl:[16777215,16766576,13150452],fly:"spark",fc:16773312},{top:5212856,hor:16767400,glow:16757866,gd:[.35,.18,-1],sun:[.74,.6,.58],sc:16765594,si:2.8,sky:12374248,gr:9857084,hi:1.25,fog:15781796,fd:.0115,g1:11573822,g2:13674568,r1:9071188,r2:11307626,dirt:12884582,hill:3,deep:3,wy:-2.3,water:4883604,mt:[11042908,12885112,14204576],cloud:.65,leaf:14186540,flora:{tree:34,poplar:10,fir:8,tuft:250,flower:30,rock:22},fl:[15245360,16184042],fly:"petal",fc:14715440},{top:2637914,hor:12630184,glow:16767136,gd:[-.45,.1,-1],sun:[-.6,.62,.66],sc:16770756,si:2.6,sky:10137800,gr:5134944,hi:1.7,fog:8689316,fd:.0155,g1:6257244,g2:8821354,r1:5134952,r2:7635084,dirt:9079942,hill:-4,deep:4,wy:-1,water:3104628,sea:1,mt:[5531772,7373978,9610420],cloud:1.1,flora:{fir:12,tuft:170,fern:20,rock:60},fly:"rain",storm:1,night:.45},{top:1840160,hor:9058852,glow:16742956,gd:[.1,.02,-1],sun:[-.5,.75,.75],sc:16768192,si:2.9,sky:10525888,gr:12610108,hi:2,fog:6961724,fd:.0145,g1:5919848,g2:7629952,r1:4867160,r2:7103092,dirt:9208456,hill:7.5,deep:4,wy:-2.1,water:16738844,lava:1,mt:[4864592,6440024,8409178],cloud:.8,flora:{rock:74,tuft:30,crys:0},fly:"spark",fc:16747056,night:.8},{top:5937872,hor:16769252,glow:16773340,gd:[-.3,.3,-1],sun:[-.68,.8,.6],sc:16773340,si:2.7,sky:13688052,gr:9076840,hi:1.35,fog:15783132,fd:.0125,g1:8366170,g2:10797168,r1:8025216,r2:10525348,dirt:13680808,hill:3.6,deep:3,wy:-1.9,water:5216928,mt:[9216180,11581644,14210272],cloud:.45,leaf:16033988,flora:{tree:40,fir:8,tuft:220,flower:90,fern:20,rock:26},fl:[16777215,16298188],fly:"petal",fc:16762072},{top:1054780,hor:6057136,glow:16767120,gd:[.25,.22,-1],sun:[.52,.78,.66],sc:16772296,si:2.6,sky:9215200,gr:4868720,hi:1.75,fog:5135512,fd:.0145,g1:12898534,g2:14871286,r1:5002880,r2:7371942,dirt:11055308,hill:4.4,deep:4.4,wy:-2.4,water:3957928,mt:[3687548,5661852,8425664],cloud:.25,star:1,aurora:1,flora:{fir:54,snowy:1,rock:30},fly:"snow",night:.7},{top:4886744,hor:16766172,glow:16763048,gd:[.3,.14,-1],sun:[.64,.62,.62],sc:16771292,si:2.6,sky:12377338,gr:7901360,hi:1.45,fog:14212336,fd:.015,g1:13625074,g2:16055295,r1:5935288,r2:8830168,dirt:12375268,hill:4.2,deep:4,wy:-1.9,water:4168904,mt:[9483476,11848932,14738672],cloud:.35,flora:{crys:30,fir:30,snowy:1,rock:20},fly:"spark",fc:16777215},{top:2892902,hor:15767664,glow:16747098,gd:[-.35,.06,-1],sun:[-.58,.6,.68],sc:16763040,si:2.6,sky:9734352,gr:6967368,hi:1.55,fog:11040912,fd:.0125,g1:6261322,g2:8824920,r1:6967392,r2:9202808,dirt:12622452,hill:2.2,deep:3,wy:-2.2,water:3824284,mt:[6047872,8281232,11039884],cloud:.4,star:.7,flora:{poplar:18,tree:14,tuft:210,flower:80,rock:14},fl:[16769136,16747164,16777215],fly:"spark",fc:16765040,night:.8},{top:2902596,hor:12636280,glow:14741648,gd:[.25,.12,-1],sun:[.56,.74,.6],sc:15398072,si:2.4,sky:10008720,gr:4871220,hi:1.55,fog:9085032,fd:.0235,g1:5664828,g2:8163400,r1:4869180,r2:6842446,dirt:8156752,hill:2.4,deep:2.4,wy:-.9,water:5208628,mt:[5533772,7375450,9742444],cloud:.8,leaf:6978612,flora:{tree:30,fern:90,tuft:260,flower:30,rock:24},fl:[13148400,15265952],fly:"spark",fc:12124016,night:.6},{top:2783424,hor:16773328,glow:16771248,gd:[-.25,.28,-1],sun:[-.66,.78,.58],sc:16773332,si:2.9,sky:12377336,gr:10524808,hi:1.35,fog:15002352,fd:.009,g1:9221210,g2:11848816,r1:11569768,r2:13675652,dirt:14469284,hill:-7,deep:7,wy:-9,water:0,clouds:1,mt:[10796244,12899556,15265008],cloud:.65,flora:{tree:12,poplar:6,tuft:190,flower:70,rock:18},fl:[16777215,16031804,15227468],fly:"mote"},{top:329230,hor:1843768,glow:2372182,gd:[-.3,.3,-1],sun:[.68,.66,.6],sc:16774890,si:3.3,sky:9214136,gr:5921896,hi:1.15,fog:2764872,fd:.0085,g1:9079960,g2:11448506,r1:6053484,r2:8553615,dirt:12105918,hill:3.4,crater:1,deep:4.4,wy:-9,water:0,mt:[6053486,7829896,9606304],cloud:0,star:1,earth:1,flora:{rock:60},fly:"mote",fc:8425664,night:.5}],ji={x:3.35,z0:-3.75,z1:1.35},ui=6.35;function Ay(n,t){return(e,i)=>{let s=_f(e*.22+t,i*.22)-.5,r=Ca(e*.9+t*3,i*.9)-.5,o=Math.max(0,Math.abs(e)-ji.x+r*.3),a=Math.max(0,i<0?ji.z0-i:0),l=1-Ji(0,2.6,Math.hypot(o,a)),c=s*1.1+r*.25,h=Ji(3.6,13,Math.hypot(e*1.1,Math.min(0,i+3)*.8));if(n.hill>0){if(c+=h*n.hill*(.35+_f(e*.11+t,i*.11)*1.3)-Ji(4,14,-i)*(n.canyon?0:1.6),n.crater){let x=Math.floor(e/5),p=Math.floor(i/5),m=(x+.3+Ci(x,p)*.4)*5,_=(p+.3+Ci(p,x+7)*.4)*5,M=1+Ci(x+3,p+5)*1.3,y=Math.hypot(e-m,i-_)/M;c+=h*(y<1?-.9*(1-y*y)+.45*y*y:.45*Math.max(0,1-(y-1)*2.2))*M*.8}n.dune&&(c+=Math.sin(e*.55+i*.32+s*4)*.5*h),n.canyon&&(c=Ri(c,Math.floor(c/1.5)*1.5+Ji(.72,1,c/1.5-Math.floor(c/1.5))*1.5,.8))}else c+=h*n.hill*(.7+s);c*=1-l;let f=3.45+Math.sin(e*.42+t)*.25+r*.5,u=1.55,d=1-Ji(u*.62,u*1.3,Math.abs(i-f));c=Ri(c,-n.deep+r*.5,d);let g=Ji(4.6,5.3,i+r*.25)*(1-Ji(1.7,4.2,Math.abs(e)));return c=Ri(c,0,g),i>5&&(c=Ri(c,Math.min(c,.1+Math.abs(e)*.12),.8)),c}}function Ey(n,t,e){let i=[],s=[];for(let D=-46;D<=46;D++)i.push(Math.sign(D)*(Math.abs(D)*.2+Math.pow(Math.abs(D)/46,3)*26));for(let D=0;D<=84;D++){let F=D-58;s.push(F>=0?F*.25+5-1:4+F*.2-Math.pow(-F/58,3)*26)}let r=i.length,o=s.length,a=new Float32Array(r*o*3),l=ps(e+5);for(let D=0;D<o;D++)for(let F=0;F<r;F++){let N=i[F]+(l()-.5)*.09,O=s[D]+(l()-.5)*.09,k=(D*r+F)*3;a[k]=N,a[k+1]=t(N,O),a[k+2]=O}let c=(r-1)*(o-1)*6,h=new Float32Array(c*3),f=new Float32Array(c*3),u=new Float32Array(c*3),d=ln(n.g1),g=ln(n.g2),x=ln(n.r1),p=ln(n.r2),m=ln(n.dirt),_=new Ct,M=new P,y=new P,A=new P,S=new P,v=new P,w=0,I=(D,F,N)=>{M.fromArray(a,D*3),y.fromArray(a,F*3),A.fromArray(a,N*3),S.subVectors(y,M),v.subVectors(A,M),S.cross(v).normalize();let O=(M.x+y.x+A.x)/3,k=(M.y+y.y+A.y)/3,Z=(M.z+y.z+A.z)/3,W=Ca(O*.8+3,Z*.8),tt=Ci(w,7);if(S.y>.8){_.copy(d).lerp(g,xf(W*1.2-.1+(tt-.5)*.3));let Y=1-Ji(.2,1.1,Math.max(Math.abs(O)-ji.x+.5,Z<0?ji.z0+.5-Z:0)),et=Z>4.7?1-Ji(.7,1.7,Math.hypot(O,Z-ui-.1)):0;_.lerp(m,Math.max(Y*(.62+W*.35),et*.8)*(k<.4&&k>-.4?1:0))}else{let Y=.5+.5*Math.sin(k*4.2+W*2.2);_.copy(x).lerp(p,xf(Y*.8+(tt-.5)*.4)),S.y>.55&&_.lerp(d,.35)}_.multiplyScalar(.94+tt*.12),k<-.5&&_.multiplyScalar(Ri(1,.62,Ji(-.5,-n.deep,k)));for(let Y of[M,y,A])h.set([Y.x,Y.y,Y.z],w*3),f.set([_.r,_.g,_.b],w*3),w++};for(let D=0;D<o-1;D++)for(let F=0;F<r-1;F++){let N=D*r+F,O=N+1,k=N+r,Z=k+1;(F+D)%2?(I(N,k,O),I(O,k,Z)):(I(N,k,Z),I(N,Z,O))}let R=new Be;return R.setAttribute("position",new Rn(h,3)),R.setAttribute("color",new Rn(f,3)),R.setAttribute("aM",new Rn(u,3)),R.computeVertexNormals(),R}function Ry(n,t){let e=[],i=[],s=new Ct;n.mt.forEach((o,a)=>{let l=-44-a*15,c=60+a*22,h=34,f=[],u=[],d=[];for(let x=0;x<=h;x++){let p=(x/h-.5)*c*2,m=(1.6+a*2.9)*(.35+_f(p*.035+t+a*7,a*3)*1.35)+(x%2?1.1:0)*(n.dune?.2:1);n.canyon&&(m=Math.round(m/2.4)*2.4+1),n.sea&&(m=m*.7-1),f.push([p,m,l]),u.push([p+(Ci(x,a)-.5)*3,m*.45,l+5+Ci(x,a+9)*2]),d.push([p,-16,l+13])}let g=(x,p,m)=>{s.set(o).multiplyScalar(.92+Ci(e.length,a)*.16),(n===gs[3]||a===2&&n===gs[0])&&(x[1]+p[1]+m[1])/3>6&&s.lerp(ln(16777215),.35);for(let _ of[x,p,m])e.push(..._),i.push(s.r,s.g,s.b)};for(let x=0;x<h;x++)for(let[p,m]of[[f,u],[u,d]])g(p[x],m[x],m[x+1]),g(p[x],m[x+1],p[x+1])});let r=new Be;return r.setAttribute("position",new Jt(e,3)),r.setAttribute("color",new Jt(i,3)),r.setAttribute("aM",new Jt(new Float32Array(e.length),3)),r.computeVertexNormals(),r}var dr={value:null};function Cy(){let e=ps(41),i=Float32Array.from({length:256},()=>e()),s=new Uint8Array(16384*4),r=a=>a*a*(3-2*a);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c=l/128*16,h=a/128*16,f=Math.floor(c),u=Math.floor(h),d=r(c-f),g=r(h-u),x=(p,m)=>i[m%16*16+p%16];s.fill(Math.round(Ri(Ri(x(f,u),x(f+1,u),d),Ri(x(f,u+1),x(f+1,u+1),d),g)*255),(a*128+l)*4,(a*128+l)*4+4)}let o=new cs(s,128,128,Cn);return o.wrapS=o.wrapT=As,o.magFilter=je,o.minFilter=Ti,o.generateMipmaps=!0,o.needsUpdate=!0,o}var hh=`uniform sampler2D uNz; float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ return texture2D(uNz, p * .0625).r; }`;function Iy(n){return new Qe({side:pn,depthWrite:!1,fog:!1,uniforms:{uNz:dr,uTime:de.uTime,a:{value:ln(n.top)},b:{value:ln(n.hor)},g:{value:ln(n.glow)},d:{value:new P(...n.gd).normalize()},cl:{value:n.cloud},st:{value:n.star||0},au:{value:n.aurora||0},fl:de.uFlash,lit:{value:ln(n.sc)},dk:{value:n.storm?.45:1}},vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 v; uniform vec3 a, b, g, d, lit; uniform float cl, st, au, uTime, fl, dk; ${hh}
void main(){ vec3 r = normalize(v); float y = max(r.y, 0.); vec3 c = mix(b, a, pow(smoothstep(-.02, .25, y), .8));
 float s = max(dot(r, d), 0.); c += g * (pow(s, 5.) * .34 + pow(s, 42.) * .5); c += vec3(1.1, .95, .7) * smoothstep(.9975, .9991, s) * step(st, .4) * step(.9, dk);
 vec2 p = r.xz / (y + .16) * 1.15 + uTime * .006; float n = vn(p) * .5 + vn(p * 2.1 + 4.) * .3 + vn(p * 4.4) * .2;
 float k = smoothstep(.62 - cl * .28, .86 - cl * .2, n) * smoothstep(.02, .16, y) * min(1., cl + .35); vec3 cc = mix(mix(b, a, .55) * .82, mix(vec3(1.), lit, .55), smoothstep(.45, .85, vn(p * 2.1 + d.xz * .22 + 4.)) * dk); c = mix(c, cc, k * .78);
 vec2 q = r.xz / (y + .35) * 46.; float t = h21(floor(q)); vec2 o = fract(q) - .5; c += st * (1. - k) * step(.93, t) * smoothstep(.2, .02, length(o)) * (.55 + .45 * sin(uTime * 2. + t * 90.)) * smoothstep(.05, .3, y);
 if (au > 0.) { float x = r.x * 3.2 + .6 * sin(r.x * 4. + uTime * .16); float e = .32 + .08 * sin(x * 1.6 + uTime * .11); float w = smoothstep(e - .02, e + .03, y) * smoothstep(e + .42, e + .06, y); w *= .5 + .5 * vn(vec2(x * 5.5, uTime * .3)); c += w * mix(vec3(.12, .95, .72), vec3(.62, .25, .95), smoothstep(e, e + .34, y)) * .62; }
 c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.18) * 1.16; c += fl * vec3(.55, .58, .8) * (.4 + k); gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}function Py(n){return new Qe({fog:!0,uniforms:$c.merge([vt.fog,{w:{value:ln(n.water)},a:{value:ln(n.top)},b:{value:ln(n.hor)},s:{value:new P(...n.gd).normalize()},g:{value:ln(n.glow)},sea:{value:n.sea||0},lava:{value:n.lava||0}}]),vertexShader:`varying vec3 p; #include <fog_pars_vertex>
void main(){ p = (modelMatrix * vec4(position, 1.)).xyz; vec4 mvPosition = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mvPosition; #include <fog_vertex>
}`.replace(/ #include/g,`
#include`).replace(/> *\n?void/,`>
void`),fragmentShader:`varying vec3 p; uniform vec3 w, a, b, s, g; uniform float uTime, sea, lava; ${hh}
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
 }`})}var gf={fir(n){let t=new Xe(n.seed),e=n.snowy,i=s=>Math.max(0,s.y)*.5;t.rod([0,0,0],[0,.5,0],.07,7031348,{n:6});for(let s=0;s<4;s++)t.put(new Zr(.46-s*.09,.62,7,1),t.at([0,.5+s*.33,0],[1,1,1],[.05*(s%2),s*1.3,0]),e?[14083818,15003634,15660792,16777215][s]:[3959360,4684106,5671506,7052380][s],{flat:!0,vary:.12,wind:i,tint:r=>e&&r<-.25?.5:1});return t.geo()},tree(n){let t=new Xe(n.seed),e=n.leaf||7313992,i=r=>Math.max(0,r.y-.3)*.5,s=ln(e);return t.rod([0,0,0],[.04,.75,0],.075,8017464,{n:6,top:.05}),[[0,1.12,0,.95],[.32,.88,.1,.6],[-.3,.95,-.12,.62],[.05,1.42,.05,.58]].forEach((r,o)=>t.rock(r.slice(0,3),[r[3],r[3]*.82,r[3]],s.clone().multiplyScalar(.86+o*.1).getHex(),{wind:i,vary:.13})),t.geo()},poplar(n){let t=new Xe(n.seed),e=i=>Math.max(0,i.y-.3)*.45;return t.rod([0,0,0],[0,.5,0],.06,8017464,{n:6}),t.rock([0,1.25,0],[.55,1.9,.55],7245374,{wind:e,d:1,vary:.14}),t.rock([.03,1.75,0],[.36,1.4,.36],8823882,{wind:e,vary:.12}),t.geo()},palm(n){let t=new Xe(n.seed),e=s=>s.y*.5,i=[0,0,0];for(let s=0;s<5;s++){let r=[s*s*.014+.02,(s+1)*.32,0];t.rod(i,r,.075-s*.006,10121544,{n:7,wind:e,vary:.12}),i=r}for(let s=0;s<8;s++){let r=s/8*$i,o=[Math.sin(r),Math.cos(r)];t.beam(i,[i[0]+o[0]*.42,i[1]+.13,o[1]*.42],.13,6131524,{d:.025,wind:e}),t.beam([i[0]+o[0]*.4,i[1]+.13,o[1]*.4],[i[0]+o[0]*.82,i[1]-.2,o[1]*.82],.1,7841874,{d:.02,wind:e})}for(let s=0;s<3;s++)t.ball([i[0]+Math.sin(s*2.1)*.09,i[1]-.06,Math.cos(s*2.1)*.09],.1,8014888,{n:7,k:5});return t.geo()},cactus(n){let t=new Xe(n.seed),e=6262614;return t.rod([0,0,0],[0,.9,0],.11,e,{n:8,top:.1}),t.ball([0,.9,0],.2,e,{n:8,k:5}),t.rod([.08,.4,0],[.28,.46,0],.06,e,{n:7}),t.rod([.28,.44,0],[.28,.74,0],.06,e,{n:7}),t.rod([-.08,.55,0],[-.25,.6,0],.05,e,{n:7}),t.rod([-.25,.58,0],[-.25,.82,0],.05,e,{n:7}),t.ball([0,1.01,0],.09,15227514,{n:6,k:4}),t.geo()},tuft(n){let t=new Xe(n.seed);for(let e=0;e<5;e++){let i=e*1.26+.3,s=Math.sin(i)*.06,r=Math.cos(i)*.06;t.put(new Zr(.026,.3,3,1),t.at([s*1.5,.13,r*1.5],[1,.8+e%3*.2,1],[r*3.4,i,-s*3.4]),n.tuft,{flat:!0,vary:.14,wind:o=>o.y*2.2,tint:o=>o>0?1.25:.75})}return t.geo()},fern(n){let t=new Xe(n.seed);for(let e=0;e<6;e++){let i=e/6*$i;t.beam([0,.04,0],[Math.sin(i)*.24,.2,Math.cos(i)*.24],.07,5605960,{d:.015,wind:s=>s.y}),t.beam([Math.sin(i)*.23,.2,Math.cos(i)*.23],[Math.sin(i)*.42,.1,Math.cos(i)*.42],.05,7316314,{d:.012,wind:s=>s.y})}return t.geo()},sun(n){let t=new Xe(n.seed),e=i=>i.y*.7;return t.rod([0,0,0],[0,.72,0],.018,7179322,{n:5,wind:e}),t.box([.08,.36,0],[.15,.015,.08],8034882,{wind:e}),t.put(new wi(.15,.15,.025,10),t.at([0,.76,.03],[1,1,1],[1.25,0,0]),16168992,{flat:!0,wind:e}),t.put(new wi(.075,.08,.045,8),t.at([0,.765,.045],[1,1,1],[1.25,0,0]),5912608,{flat:!0,wind:e}),t.geo()},flower(n){let t=new Xe(n.seed);for(let e=0;e<3;e++){let i=Math.sin(e*2.1)*.09,s=Math.cos(e*2.1)*.09,r=.13+e*.04,o=a=>a.y*2;t.rod([i,0,s],[i,r,s],.007,6261312,{n:4,wind:o}),t.rock([i,r,s],[.07,.045,.07],16777215,{d:0,wind:o})}return t.geo()},rock(n){let t=new Xe(n.seed);return t.rock([0,.12,0],[.6,.42,.5],n.rock),t.rock([.3,.06,.16],[.28,.22,.26],n.rock),t.geo()},crys(n){let t=new Xe(n.seed);for(let e=0;e<4;e++){let i=e*1.7,s=[.9,.6,.5,.42][e],r=e?Math.sin(i)*.16:0,o=e?Math.cos(i)*.16:0;t.put(new wi(0,.1*s+.04,.5*s,5),t.at([r,s*.72,o],[1,1,1],[o*1.6,0,-r*1.6]),[10475775,12623103,9433312,14723327][e],{flat:!0,metal:.35,glow:.35,vary:.1}),t.put(new wi(.1*s+.04,.06*s,.5*s,5),t.at([r*.7,s*.24,o*.7],[1,1,1],[o*1.6,0,-r*1.6]),[8368368,10517216,7327944,12617960][e],{flat:!0,metal:.35,glow:.25,vary:.1})}return t.geo()},puff(n){let t=new Xe(n.seed);return[[0,0,0,2],[1.1,-.1,.2,1.4],[-1.1,-.15,-.1,1.5],[.4,.4,-.3,1.2],[-.5,.3,.4,1.1]].forEach(e=>t.rock(e.slice(0,3),[e[3],e[3]*.62,e[3]],16774384,{vary:.03,d:2})),t.geo()}},Ly={fir:[1,2.1],tree:[.9,1.6],poplar:[1,1.7],palm:[1,1.6],cactus:[.7,1.3],tuft:[.7,1.5],fern:[.7,1.3],sun:[.8,1.3],flower:[.8,1.4],rock:[.4,1.5],crys:[.5,1.9]},Dy={fir:1,tree:1,poplar:1,palm:1,crys:1,rock:1,cactus:1,sun:1};function Ny(n){let t=n.fly,e={mote:70,snow:320,rain:420,spark:90,petal:150}[t],i=new Os,s=ps(3),r=t==="rain";i.setAttribute("position",new Jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=e,i.setAttribute("o",new li(Float32Array.from({length:e*4},s),4));let o=n.fc||{mote:n.sc,snow:16777215,rain:11845860,spark:n===gs[5]?16762976:11072767}[t],a=new Qe({transparent:!0,depthWrite:!1,blending:t==="spark"||t==="mote"?oa:ks,uniforms:{uTime:de.uTime,c:{value:ln(o)}},vertexShader:"attribute vec4 o; varying vec2 u; varying float a; uniform float uTime; void main(){ u = position.xy; vec3 p = vec3(o.x * 14. - 7., o.y * 8., o.z * 15. - 7.); float t = uTime;"+{rain:"p.y = mod(p.y - t * (9. + o.w * 3.), 8.) - 1.5; p.x -= p.y * .12;",snow:"p.y = mod(p.y - t * (.5 + o.w * .4), 8.) - 1.; p.x += sin(t * .8 + o.w * 40.) * .4;",petal:"p.y = mod(p.y - t * (.35 + o.w * .3), 7.) - .6; p.x = mod(p.x + 7. + t * .5 + sin(t * .9 + o.w * 40.) * .5, 14.) - 7.; p.z += cos(t * .7 + o.w * 30.) * .4;",spark:"p.y = .2 + mod(p.y * .6 + t * .12 * (.4 + o.w), 4.2); p.x += sin(t * .6 + o.w * 40.) * .6; p.z += cos(t * .5 + o.w * 30.) * .5;",mote:"p.y = .2 + mod(p.y + t * .1, 5.); p.x = mod(p.x + 7. + t * .25, 14.) - 7.;"}[t]+`vec4 v = viewMatrix * vec4(p, 1.); a = ${t==="spark"?".45 + .55 * sin(t * 2.4 + o.w * 60.)":t==="mote"?".28 * (.5 + .5 * sin(t + o.w * 60.))":t==="rain"?".34":".85"}; a *= smoothstep(1., 3., -v.z); ${t==="petal"?"float w = t * (1.5 + o.w * 2.) + o.w * 60.; vec2 e = position.xy * vec2(.055, .034 * (.35 + .65 * abs(sin(w)))); v.xy += mat2(cos(w), sin(w), -sin(w), cos(w)) * e;":""} v.xy += position.xy * ${t==="petal"?"0.":r?"vec2(.011, .22)":t==="snow"?"(.022 + .026 * o.w)":"(.03 + .035 * o.w)"}; ${r?"v.x += position.y * .026;":""} gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 u; varying float a; uniform vec3 c; void main(){ float d = ${r?"1. - abs(u.x)":t==="petal"?"smoothstep(1., .8, length(u))":"smoothstep(1., .15, length(u))"}; gl_FragColor = vec4(c, d * a);
#include <colorspace_fragment>
}`}),l=new Te(i,a);return l.frustumCulled=!1,l.renderOrder=5,l}function Uy(n){let t=new Hi(1.7,8,1,12),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getY(s);e.setZ(s,r>3?-(r-3)*1.2:0)}let i=new Qe({transparent:!0,side:ci,uniforms:{uNz:dr,uTime:de.uTime,w:{value:ln(9426128)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 u; uniform float uTime; uniform vec3 w; ${hh} void main(){ float n = vn(vec2(u.x * 9., u.y * 5. + uTime * 2.6)) * .6 + vn(vec2(u.x * 22., u.y * 9. + uTime * 4.)) * .4; vec3 c = mix(w, vec3(1.), smoothstep(.42, .72, n) + smoothstep(.16, 0., u.y)); float a = smoothstep(0., .1, u.x + (n - .5) * .1) * smoothstep(1., .9, u.x + (n - .5) * .1); gl_FragColor = vec4(c, a * .94);
#include <colorspace_fragment>
}`});return new Te(t,i)}de.uFlash={value:0};var ch=class{constructor(t,e=1){this.scene=t,this.density=e,dr.value||(dr.value=Cy()),this.wm=cr(!0),this.tm=cr(!1),this.fm=cr(!0,0,!0),this.gm=cr(!1,0,!0),this.root=null,this.flash=0,this.next=4}dispose(){this.root&&(this.scene.remove(this.root),this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&![this.wm,this.tm,this.fm,this.gm].includes(t.material)&&t.material.dispose(),t.isInstancedMesh&&t.dispose(),t.isLight&&t.shadow&&t.shadow.dispose()}),this.root=null)}build(t){if(this.root&&this.i===t)return;this.dispose();let e=this.L=gs[t],i=t*13.7+2,s=this.H=Ay(e,i),r=ps(t*97+11),o=this.root=new rn;this.scene.add(o),this.i=t,this.scene.fog=new Vo(e.fog,e.fd);let a=this.sun=new sa(e.sc,e.si);a.position.set(...e.sun).multiplyScalar(16),a.target.position.set(0,0,0),a.castShadow=!0;let l=a.shadow;l.camera.left=-7.5,l.camera.right=7.5,l.camera.top=8.5,l.camera.bottom=-8.5,l.camera.near=1,l.camera.far=34,l.bias=-6e-4,l.normalBias=.035,l.radius=2.5,l.intensity=.88,o.add(a,a.target),this.hemi=new Ko(e.sky,e.gr,e.hi),o.add(this.hemi),this.si=e.si,this.hiI=e.hi,de.uSkyT.value.set(e.top),de.uSkyH.value.set(e.hor),de.uGrd.value.set(e.gr),de.uSunC.value.set(e.sc).multiplyScalar(e.si*.5),de.uGlow.value=e.night?.7:.25,de.uWind.value=e.storm?2.4:1,de.uFlash.value=0;let c=(x,p,m=1,_=0)=>{let M=new Te(x,p);return M.receiveShadow=!!m,M.castShadow=!!_,o.add(M),M},h=c(new Ds(140,24,16),Iy(e),0);if(h.renderOrder=2,h.frustumCulled=!1,this.sky=h,c(Ey(e,s,t+1),this.gm),c(Ry(e,i),this.gm,0).renderOrder=1,e.water){let x=Py(e);x.uniforms.uTime=de.uTime,x.uniforms.uNz=dr;let p=c(new Hi(130,90).rotateX(-Math.PI/2),x,0);p.position.set(0,e.wy,-26),p.renderOrder=1}if(e.earth){let x=new Qe({fog:!1,uniforms:{uNz:dr,uTime:de.uTime},vertexShader:"varying vec3 n, p; void main(){ n = normalize(normalMatrix * normal); p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n, p; uniform float uTime; ${hh} void main(){ vec3 q = normalize(p); vec2 u = vec2(atan(q.x, q.z) * 2.4 + uTime * .01, q.y * 3.); float l = vn(u) * .6 + vn(u * 2.3 + 3.) * .4, c = vn(u * 1.7 + vec2(uTime * .02, 9.)) * .55 + vn(u * 4.2) * .45; vec3 k = mix(vec3(.05, .2, .55), vec3(.18, .42, .16), smoothstep(.5, .56, l)); k = mix(k, vec3(.95), smoothstep(.54, .7, c)); float d = smoothstep(-.15, .6, dot(n, normalize(vec3(.7, .45, .55)))); gl_FragColor = vec4(k * (.04 + d) + vec3(.25, .5, 1.) * pow(1. - max(n.z, 0.), 2.5) * (.2 + d * .8), 1.);
#include <colorspace_fragment>
}`}),p=c(new Ds(7.5,28,20),x,0);p.position.set(-15,23,-92),p.rotation.set(.3,0,.35),p.renderOrder=1}if(e.fall){let x=Uy(e),p=2.35;x.position.set(3.1,1.6,-7.4),x.scale.set(1.15,.92,1),o.add(x)}let f=new an,u=new Ct,d={seed:t+3,snowy:e.flora.snowy,leaf:e.leaf,tuft:ln(e.g2).multiplyScalar(.95).getHex(),rock:e.r2};for(let[x,p]of Object.entries(e.flora)){if(!gf[x]||!p)continue;let m=Dy[x],_=Math.round(p*(m?1:this.density)),M=new hs(gf[x](d),x==="crys"?this.wm:this.fm,_),y=0,A=0,[S,v]=Ly[x];for(;y<_&&A++<_*40;){let w=!m&&r()<.5,I=w?(r()-.5)*9:(r()-.5)*(m?30:16),R=w?r()<.3?5.2+r()*2.6:-6+r()*8:m?-26+r()*27.5:-11+r()*13,D=s(I,R);if(Math.abs(s(I+.25,R)-s(I-.25,R))+Math.abs(s(I,R+.25)-s(I,R-.25))>(x==="rock"?.9:.42)||D<e.wy+.15||D<-1.6||Math.abs(I)<ji.x+(m?.5:-.2)&&R>ji.z0-(m?.9:.1)&&R<1.6||R>4.6&&(Math.hypot(I,R-ui)<1.15||m)||m&&x!=="rock"&&Math.abs(I)<5.2&&R>.6)continue;let O=(S+r()*(v-S))*(m&&x!=="rock"&&R<-12?1.35:1);f.position.set(I,D-.03,R),f.rotation.set(0,r()*$i,0),f.scale.set(O,O*(.9+r()*.25),O),f.updateMatrix(),M.setMatrixAt(y,f.matrix),x==="flower"?u.set(e.fl[r()*e.fl.length|0]):u.setScalar(.86+r()*.28),M.setColorAt(y,u),y++}M.count=y,M.userData.n=m?0:y,M.castShadow=!!m,M.receiveShadow=!0,M.frustumCulled=!1,o.add(M)}let g=new Xe(t+70);for(let x=0;x<7;x++){let p=x%2?1:-1,m=p*(1.35+(x>>1)*.28+r()*.2),_=ui-.9+(x>>1)*.5;g.rock([m,s(m,_)+.08,_],[.4+r()*.3,.3+r()*.3,.4+r()*.3],e.r2,{r:[0,r()*6,0]})}if(c(g.geo(),this.tm,1,1),e.clouds){let x=new hs(gf.puff(d),this.wm,90);for(let p=0;p<90;p++){let m=p/90,_=3.4-m*44,M=5+m*34;f.position.set((r()-.5)*2*M,-4.2-r()*1.2+(p<14?.8:0),p<14?3.4+(r()-.5):_);let y=1+m*2.4+r()*.6;f.scale.set(y*1.3,y,y),f.rotation.set(0,r()*6,0),f.updateMatrix(),x.setMatrixAt(p,f.matrix)}x.frustumCulled=!1,o.add(x)}this.fly=Ny(e),o.add(this.fly),this.fly.userData.n=this.fly.geometry.instanceCount,this.detail(this.lod),this.next=3}detail(t=1){if(this.lod=t,!!this.root){for(let e of this.root.children)e.isInstancedMesh&&e.userData.n&&(e.count=Math.round(e.userData.n*t));this.fly.geometry.instanceCount=Math.round(this.fly.userData.n*t)}}ground(t,e){return Math.abs(t)<ji.x-.1&&e>ji.z0&&e<1.3?Math.max(0,this.H(t,e)):this.H(t,e)}update(t){if(this.L.storm){this.next-=t,this.next<0&&(this.next=5+Math.random()*7,this.flash=1,this.onFlash&&this.onFlash()),this.flash=Math.max(0,this.flash-t*2.6);let e=this.flash>0?this.flash*(Math.sin(this.flash*26)*.35+.65):0;de.uFlash.value=e,this.hemi.intensity=this.hiI+e*2.6}}};var fo=[["\u0420\u0443\u0447\u043D\u0438\u0439 \u043A\u0438\u0434\u043E\u043A","\u041D\u0435\u0440\u0456\u0432\u043D\u0438\u0439 \u0441\u0456\u0440\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041F\u0440\u0430\u0449\u0430","\u041E\u0432\u0430\u043B\u044C\u043D\u0430 \u0440\u0456\u0447\u043A\u043E\u0432\u0430 \u0433\u0430\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u043E\u0433\u0430\u0442\u043A\u0430","\u0422\u0435\u043C\u043D\u0430 \u0433\u043B\u0438\u043D\u044F\u043D\u0430 \u043A\u0443\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041C\u0435\u0442\u0430\u043B\u044C\u043D\u0430 \u043F\u0430\u043B\u0438\u0446\u044F","\u0412\u0438\u0433\u043D\u0443\u0442\u0430 \u043F\u0430\u043B\u0438\u0446\u044F \u0437\u0456 \u0441\u0432\u0456\u0442\u043B\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u0443\u0447\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A \xAB\u0421\u0442\u0440\u0456\u043B\u0430\xBB","\u0414\u0440\u043E\u0442\u0438\u043A \u0456\u0437 \u0431\u0456\u043B\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0410\u0440\u0431\u0430\u043B\u0435\u0442","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u0447\u0435\u0440\u0432\u043E\u043D\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0421\u0442\u0430\u043D\u043A\u043E\u0432\u0438\u0439 \u0430\u0440\u0431\u0430\u043B\u0435\u0442","\u0414\u043E\u0432\u0433\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u043C\u0435\u0442\u0430\u043B\u0435\u0432\u0438\u043C \u043D\u0430\u043A\u043E\u043D\u0435\u0447\u043D\u0438\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u0430\u043B\u0456\u0441\u0442\u0430","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0441\u043F\u0438\u0441 \u0456\u0437 \u0442\u0435\u043C\u043D\u0438\u043C \u0434\u0440\u0435\u0432\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u041E\u043D\u0430\u0433\u0440","\u0421\u0432\u0456\u0442\u043B\u0435 \u043A\u0430\u043C\u2019\u044F\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0422\u0440\u0435\u0431\u0443\u0448\u0435\u0442","\u0422\u0435\u0441\u0430\u043D\u0435 \u0433\u0440\u0430\u043D\u0456\u0442\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u043E\u043C\u0431\u0430\u0440\u0434\u0430","\u0412\u0435\u043B\u0438\u043A\u0435 \u0441\u0432\u0456\u0442\u043B\u043E-\u0441\u0456\u0440\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u0427\u0430\u0432\u0443\u043D\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0427\u043E\u0440\u043D\u0435 \u043B\u0438\u0442\u0435 \u044F\u0434\u0440\u043E \u0437\u0456 \u0448\u0432\u043E\u043C","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041C\u043E\u0440\u0442\u0438\u0440\u0430","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u043C\u0456\u0434\u043D\u043E\u044E \u043A\u0440\u0438\u0448\u043A\u043E\u044E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u043B\u044C\u043E\u0432\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u041D\u0435\u0432\u0435\u043B\u0438\u043A\u0435 \u0431\u0440\u043E\u043D\u0437\u043E\u0432\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0422\u0435\u043C\u043D\u0435 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\xAB\u041C\u043E\u043B\u043E\u0442\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0441\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0446\u0438\u043B\u0456\u043D\u0434\u0440","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0411\u0443\u0440\xBB","\u0420\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u0439 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u0439 \u043A\u043E\u043D\u0443\u0441","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u041A\u043E\u0432\u0430\u043B\u044C\xBB","\u041A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u043E\u0431\u0456\u0434\u043A\u043E\u043C","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0456\u0437\xBB","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u0431\u0456\u043B\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0435\u0436\u0430\xBB","\u041C\u0430\u0442\u043E\u0432\u0430 \u0448\u0435\u0441\u0442\u0438\u0433\u0440\u0430\u043D\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0422\u0440\u0456\u0430\u0434\u0430\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u043E\u0445\u0440\u0438\u0441\u0442\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041A\u0430\u0441\u043A\u0430\u0434\xBB","\u041F\u043B\u0430\u0441\u043A\u0438\u0439 \u0433\u0440\u0430\u0444\u0456\u0442\u043E\u0432\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u0436\u043E\u0432\u0442\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0412\u0456\u044F\u043B\u043E\xBB","\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0443 \u0444\u043E\u0440\u043C\u0456 \u043A\u0440\u0430\u043F\u043B\u0456","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0413\u0440\u0435\u0431\u0456\u043D\u044C\xBB","\u0412\u0443\u0437\u044C\u043A\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u043C \u043A\u043E\u0436\u0443\u0445\u043E\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0420\u0456\u0439\xBB","\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430 \u043C\u0430\u0442\u043E\u0432\u0430 \u0433\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0430 \u0441\u0444\u0435\u0440\u0430","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0421\u0442\u0440\u0438\u0436\xBB","\u0412\u0438\u0434\u043E\u0432\u0436\u0435\u043D\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0431\u0443\u0440\u0448\u0442\u0438\u043D\u043E\u0432\u0438\u043C \u043A\u0456\u043B\u044C\u0446\u0435\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0431\u0440\u0456\u0439\xBB","\u041F\u043B\u0430\u0441\u043A\u0430 \u0441\u0440\u0456\u0431\u043B\u044F\u0441\u0442\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041C\u0430\u044F\u043A\xBB","\u041A\u0435\u0440\u0430\u043C\u0456\u0447\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0431\u0456\u0440\u044E\u0437\u043E\u0432\u043E\u044E \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u044E","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0440\u0431\u0456\u0442\u0430\xBB","\u0422\u0435\u043C\u043D\u0438\u0439 \u0434\u0438\u0441\u043A \u0456\u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u0446\u0435\u043D\u0442\u0440\u043E\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0417\u0435\u043D\u0456\u0442\xBB","\u0414\u043E\u0432\u0433\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0434\u0432\u043E\u043C\u0430 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u043C\u0438 \u043A\u0456\u043B\u044C\u0446\u044F\u043C\u0438","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"]].map(([n,t,e])=>({name:n,payload:t,era:e})),Ne=11696712,Ce=7686704,Ie=5661548,oe=10003878,fi=15918278,ne=13208142,Kn=8228968,Ia=6276285,pr=14262391,mr=12071486,It={metal:1},mn=Math.PI;function Fy(n,t,e){let i=[16050902,16050902,15134448,16050902,15786692][e],s=[3103882,mr,4025162,5914478,mr][e],r=[4867152,0,12071486,4867152,4025162][e];for(let[a,l,c]of[[-.17,-.2,1],[.19,.24,-1]])n.box([a,.06,l-.05],[.17,.12,.3],5910050),n.rod([a,.1,l],[a,.3,l],.085,7026214,{top:.095}),n.rod([a,.28,l],[a*.8,.5,l*.6],.12,s,{top:.155,n:9}),n.rod([a*.8,.5,l*.6],[a*.5,.74,0],.155,s,{top:.13,n:9});n.turn([0,.7,0],[[0,0],[.2,0],[.225,.06],[.21,.16],[.25,.36],[.24,.5],[.13,.57],[0,.58]],i,{n:14,s:[1,1,.8]}),n.ring([0,.76,0],.205,.042,[mr,3103882,mr,14721072,3103882][e],{s:[1,.82,1.4]}),n.beam([.17,.74,.1],[.23,.48,.16],.07,[mr,3103882,mr,14721072,3103882][e],{d:.025}),n.box([0,1.1,-.182],[.075,.3,.02],mr),n.box([0,1.1,-.188],[.025,.28,.02],2500142),n.rod([0,1.24,0],[0,1.34,-.01],.07,pr),n.ball([0,1.45,-.01],[.28,.32,.29],pr),n.ball([0,1.44,-.155],[.055,.07,.07],pr),n.ball([-.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,.25]}),n.ball([.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,-.25]}),r?(n.turn([0,1.52,0],[[.165,0],[.17,.06],[.15,.1],[.12,.2],[.03,.26],[0,.26]],r,{n:12}),n.ring([0,1.54,0],.152,.035,3352095)):(n.ball([0,1.6,.02],[.12,.07,.14],3941912),n.rod([0,1.61,.02],[.13,1.5,.16],.03,3941912,{top:.012})),n.rod([-.24,1.17,0],[-.38,.95,-.08],.075,i,{top:.085}),n.rod([-.38,.95,-.08],[-.3,.86,-.28],.06,pr,{top:.045}),n.ball([-.29,.85,-.31],.095,pr),t.ball([0,0,0],.16,i),t.rod([0,0,0],[.1,.16,.13],.075,i,{top:.085}),t.rod([.1,.16,.13],[.15,.38,.04],.056,pr,{top:.045}),t.ball([.155,.42,.02],.105,pr);let o=[.16,.53,0];return e===1&&(t.rod([.155,.42,0],[.2,.74,.16],.012,Ce,{n:5}),t.rod([.155,.42,.03],[.24,.74,.2],.012,Ce,{n:5}),t.ball([.22,.77,.18],[.17,.06,.13],Ce),o=[.22,.84,.18]),e===2&&(t.rod([.155,.42,0],[.155,.6,-.02],.032,Ne),t.rod([.155,.6,-.02],[.05,.78,-.03],.028,Ne),t.rod([.155,.6,-.02],[.26,.78,-.03],.028,Ne),t.rod([.05,.77,-.03],[.155,.74,.14],.009,Ie,{n:5}),t.rod([.26,.77,-.03],[.155,.74,.14],.009,Ie,{n:5}),o=[.155,.74,.1]),e===4&&(t.rod([.155,.36,.16],[.155,.54,-.3],.024,Ne),o=[.155,.62,-.05]),{pivot:[.24,1.17,0],socket:o,from:0,to:-1.75,lead:.35}}function uo(n,t,e,i=Ce,s=0){for(let r of[-1,1])n.box([r*t*.4,.1,0],[t*.18,.18,e],i,{metal:s});for(let r of[-.36,0,.36])n.box([0,.22,r*e],[t,.1,e*.2],s?i:9198906,{metal:s});for(let r of[-1,1])for(let o of[-.36,.36])n.ball([r*t*.4,.285,o*e],.05,s?ne:4869970,It)}function Oy(n,t,e){if(e<=7){let s=[.95,1.3,1.5][e-5],r=[.6,.72,.86][e-5],o=[.8,1,1.2][e-5];uo(n,s*.82,1.35,Ce);for(let a of[-.3,.3])n.beam([a*s,.25,.5],[a*.35,r,.1],.1,Ne),n.beam([a*s,.25,-.42],[a*.35,r,-.05],.1,Ne);n.beam([0,r+.02,.72],[0,r+.1,-.78],.17,Ce,{d:.13}),n.beam([0,r+.1,.6],[0,r+.18,-.74],.09,Ne);for(let a of[-.5,.1,.5])n.box([0,r+.1-a*.06,a],[.2,.07,.06],oe,It);n.box([0,r+.16,-.62],[.34*o,.2*o,.13],Ce);for(let a of[-1,1]){let l=[[.12,.16,-.62],[.42*o,.19,-.66],[.66*o,.2,-.56],[.8*o,.2,-.4]].map(c=>[a*c[0],r+c[1],c[2]]);for(let c=0;c<3;c++)n.rod(l[c],l[c+1],(.062-c*.012)*o,e===7?Ce:Ne,{top:(.052-c*.012)*o});n.rod(l[3],[0,r+.17,.18],.009,fi,{n:5}),n.ring(l[1],.06*o,.014,ne,{r:[0,mn/2,0],metal:1}),e===7&&(n.rod([a*.16,r+.02,-.62],[a*.16,r+.42,-.62],.07,14206106),n.wheel([a*.66,.31,.3],.27,Ne,Ce))}return e>5&&(n.wheel([.2,r+.08,.66],.13,ne,oe,{metal:1,w:.025}),n.rod([.1,r+.08,.66],[-.2,r+.08,.66],.035,oe,It)),{socket:[0,r+.27,-.32],recoil:.1}}let i=e===8?.78:1.5;uo(n,1.2,1.5,Ce);for(let s of[-.44,.44])n.beam([s,.22,.6],[s,i,0],.13,Ne),n.beam([s,.22,-.56],[s,i,0],.13,Ne),n.beam([s,.22,0],[s,i,0],.11,Ce),n.box([s,i,0],[.18,.18,.22],oe,It),e===9?(n.beam([s,.8,.32],[s,.8,-.3],.09,Ce),n.beam([s*1.35,.2,0],[s,.95,0],.08,Ce)):n.wheel([s*1.55,.24,.52],.2,Ne,Ce);if(n.rod([-.56,i,0],[.56,i,0],.06,ne,It),e===8){n.beam([-.44,i+.28,-.16],[.44,i+.28,-.16],.13,Ce),n.ball([0,i+.28,-.1],[.3,.2,.16],13215864);for(let s of[-.44,.44])n.beam([s,i,-.1],[s,i+.32,-.16],.1,Ne);return t.beam([0,0,0],[0,.1,.86],.12,Ce),t.ring([0,0,.02],.1,.05,14206106,{r:[0,mn/2,0]}),t.turn([0,.1,.92],[[0,-.05],[.15,-.03],[.2,.05],[.17,.05],[.12,0],[0,-.01]],ne,{metal:1}),{pivot:[0,i-.06,0],socket:[0,.25,.92],from:0,to:1.45,lead:.5}}t.beam([0,-.18,-.5],[0,.42,1.15],.12,Ce),t.rod([0,-.17,-.46],[0,-.36,-.46],.03,oe,It),t.box([0,-.5,-.46],[.52,.36,.42],7166538);for(let s of[-.62,-.3])t.box([0,-.5,s],[.55,.39,.04],oe,It);for(let s of[.2,.55,.9])t.ring([0,-.18+(s+.5)*.364,s],.09,.02,14206106,{r:[.35,0,0]});return t.rod([0,.42,1.15],[0,.05,1],.012,fi,{n:5}),{pivot:[0,i,0],socket:[0,.02,.98],from:-.95,to:1.25,lead:.55}}function By(n,t,e){let i=[oe,4739930,ne,ne,4739930][e-10],s=[.95,1.2,.66,1.5,1][e-10],r=[.27,.175,.3,.14,.13][e-10],o=[.5,.66,.46,.74,.98][e-10],a=[.24,.16,.78,.18,.12][e-10],l=[0,o,.1];if(e===10){uo(n,1.05,1.35,Ce);for(let d of[-.3,.3])n.box([0,.36,d],[.82,.2,.2],Ne);for(let d of[-.36,.36])n.beam([d,.3,.55],[d,.52,.2],.12,Ce)}if(e===12){n.box([0,.1,0],[1.1,.2,1.1],Ce),n.box([0,.25,0],[.92,.12,.92],Ne);for(let d of[-.36,.36])n.box([d,.46,.06],[.13,.42,.5],Ie,It),n.ball([d*1.2,.5,.06],.13,ne,It);for(let d of[-.42,.42])for(let g of[-.42,.42])n.ball([d,.32,g],.07,ne,It)}if(e===11||e===13){let d=e===11?.32:.46;for(let g of[-1,1])n.wheel([g*.5,d+.03,.1],d,Ne,Ce),n.beam([g*.2,o-.06,-.12],[g*.15,.12,1],.1,e===11?5143122:10107700,{d:.16});n.rod([-.5,d+.03,.1],[.5,d+.03,.1],.05,oe,It),n.box([0,.5*o,.5],[.42,.07,.3],Ne),n.rod([-.2,.13,.98],[.2,.13,.98],.045,oe,It)}if(e===14){n.turn([0,0,.1],[[0,0],[.42,0],[.42,.06],[.2,.14],[.1,.3],[.085,.72],[.14,.82],[0,.84]],oe,It);for(let d=0;d<6;d++)n.ball([Math.sin(d*1.05)*.34,.08,.1+Math.cos(d*1.05)*.34],.06,ne,It);for(let d of[-.17,.17])n.beam([d,.78,.1],[d,1.02,.1],.06,oe,It)}let c={...It,n:22},h=[[0,-.52],[.45,-.52],[.8,-.46],[1,-.36],[1.06,-.34],[1.06,-.28],[.97,-.26],[.9,.1],[.95,.12],[.95,.17],[.86,.2],[.72,.8],[.78,.84],[.92,.92],[.92,1],[.62,1],[.58,.9],[.55,.7],[0,.7]].map(d=>[d[0]*r,d[1]*s*.72]),f=new Ls(h.map(d=>new Nt(...d)),22);t.put(f,t.at([0,0,0],[1,1,1],[-mn/2+a,0,0]),i,{metal:1,vary:.02}),t.rod([-r*1.35,0,0],[r*1.35,0,0],r*.22,i,It);let u=[0,-Math.sin(a)*-s*-.4,Math.cos(a)*s*.4];return t.ball([0,-Math.sin(a)*s*.41,Math.cos(a)*s*.41],r*.5,i,It),e===14&&t.rod([0,0,s*.35],[0,-.12,s*.75],.03,Ne),{pivot:l,socket:[0,Math.sin(a)*s*.74,-Math.cos(a)*s*.74],kick:e===12?.05:.22,boom:1}}function ky(n,t,e){let i=[0,0,0];e!==18&&uo(n,1.3,1.35,Ie,.6);let s=(o,a,l,c,h)=>{for(let f of[-1,1])for(let u=0;u<c;u++)n.ball([f*o,a,l+u*h],.05,ne,It)},r=(o,a,l,c,h=2)=>{o.turn(i,[[0,.3*l],[a*.8,.32*l],[a*1.15,.24*l],[a*1.15,-.12*l],[a,-.16*l],[a*.92,-.62*l],[a*1.08,-.64*l],[a*1.08,-.72*l],[a*.72,-.72*l],[a*.7,-.5*l],[0,-.5*l]].reverse(),c,{metal:1,n:20,r:[mn/2-.16,0,0]});for(let f=0;f<h;f++)o.ring([0,Math.sin(.16)*(.1+f*.22)*l,-(.1+f*.22)*l],a*1.06,.022,ne,{r:[-.16,0,0],metal:1})};if(e===15){n.box([0,.5,.1],[1,.4,1],oe,{metal:.8}),n.box([0,.74,.16],[.76,.14,.7],Ie,It);for(let o of[-.52,.52])n.box([o,.5,.1],[.05,.3,.8],ne,It);return s(.55,.62,-.25,5,.17),n.rod([.3,.8,.35],[.3,1.2,.35],.055,Ie,It),n.ring([.3,1.2,.35],.055,.02,ne,It),r(t,.23,.95,Ie),{pivot:[0,.82,-.14],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===16){n.box([0,.42,.1],[1.1,.3,.95],Kn),n.box([0,.42,.1],[1.14,.06,.99],ne,It),n.ball([0,.66,.3],[.66,.5,.6],Kn);for(let o of[-.4,.4])n.beam([o,.5,.2],[o*.7,.72,-.34],.1,Ie,It);t.ring(i,.36,.07,oe,{r:[0,0,0],metal:1}),t.ring([0,0,-.06],.25,.035,ne,{r:[0,0,0],metal:1});for(let o=0;o<8;o++){let a=o*mn/4;t.ball([Math.sin(a)*.36,Math.cos(a)*.36,-.06],.07,ne,It)}return t.rod([0,0,.3],[0,0,-.12],.24,Ie,{...It,n:18}),{pivot:[0,.72,-.36],socket:[0,.02,-.3],kick:.14,boom:1}}if(e===17){n.box([0,.52,.12],[.86,.46,.95],Kn),n.box([0,.78,.2],[.6,.1,.6],Ie,It),n.wheel([.56,.56,.2],.33,ne,Ie,{metal:1,w:.05});for(let o of[-.2,.45])n.box([0,.53,o],[.92,.5,.06],ne,It);return s(.46,.34,-.2,4,.2),r(t,.22,.95,Kn),{pivot:[0,.88,-.12],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===18){n.box([0,.44,.05],[1.02,.28,1.35],oe,{metal:.8}),n.box([0,.6,.28],[.8,.08,.7],Ie,It);for(let o of[-1,1]){for(let a of[-.42,.06,.54])n.wheel([o*.6,.24,a],.2,oe,Ie,{metal:1,w:.05});n.box([o*.6,.5,.06],[.2,.05,1.4],Kn)}return n.box([0,.46,.76],[.7,.16,.1],ne,It),r(t,.2,1.05,Ie),t.ring([0,.03,-.2],.225,.03,fi,{r:[-.16,0,0]}),{pivot:[0,.74,-.08],socket:[0,.12,-.78],kick:.22,boom:1}}for(let o of[-1,1]){for(let a of[-1,1])n.beam([o*.5,.24,a*.5],[o*.24,1.2,a*.2-.05],.085,oe,It);for(let a of[.5,.85]){let l=.5-(a-.24)*.27;n.beam([o*l,a,-l+.02],[o*l,a,l-.06],.05,ne,It)}n.beam([o*.44,.45,-.42],[-o*.3,.98,-.3],.04,Ie,It)}n.box([0,1.22,-.02],[.66,.1,.66],Ie,It);for(let o of[-.27,.27])n.box([o,1.36,.02],[.08,.26,.3],oe,It);return r(t,.17,.9,oe),{pivot:[0,1.46,0],socket:[0,.1,-.66],kick:.18,boom:1}}var ho=(n,t,e,i,s,r,o,a)=>{let l=[mn/2-r,o,0],c=new dn(-(mn/2-r),o,0,"YXZ"),h=new Kt().compose(new P(...t),new on().setFromEuler(c),new P(1,1,1)),f=u=>new Ls(u.map(d=>new Nt(d[0]*i,d[1]*s)),18);return n.put(f([[0,-.5],[.7,-.5],[.95,-.44],[1,-.36],[1,.36],[.95,.42],[1.05,.44],[1.05,.5],[.78,.5],[.72,.4],[0,.4]]),h,e,{metal:.35,vary:.02}),n.put(f([[1.01,-.2],[1.06,-.18],[1.06,-.12],[1.01,-.1]]),h,a,It),n.put(f([[1.01,.1],[1.06,.12],[1.06,.18],[1.01,.2]]),h,a,It),new P(0,s*.52,0).applyMatrix4(h).toArray()};function zy(n,t,e){if(uo(n,1.4,1.3,Kn,0),e===20){n.turn([0,.26,.1],[[0,0],[.34,0],[.34,.08],[.17,.14],[.15,.4],[0,.42]],oe,It),t.box([0,-.12,.08],[1.12,.1,.5],Ie,It);let i;for(let s of[-.37,0,.37]){let r=ho(t,[s,.08,0],fi,.165,1.05,.32,0,ne);s||(i=r)}return{pivot:[0,.78,-.02],socket:i,kick:.1,boom:1}}if(e===21){for(let i=0;i<2;i++)for(let s=0;s<3;s++){let r=(s-1)*.42,o=.06+i*.38;t.box([r,o,0],[.39,.35,.85],4871258,{metal:.5}),t.box([r,o,-.43],[.3,.26,.03],15249472),t.box([r,o,-.44],[.2,.16,.03],Ie,It);for(let a of[-1,1])t.box([r+a*.17,o,0],[.03,.37,.7],oe,It)}for(let i of[-.62,.62])n.beam([i,.24,.35],[i,.8,0],.1,Kn);return{pivot:[0,.5,-.02],socket:[0,.25,-.55],kick:.1,boom:1}}if(e===22){n.turn([0,.26,.1],[[0,0],[.4,0],[.4,.08],[.2,.16],[.16,.34],[0,.36]],oe,It);let i;for(let s=0;s<5;s++){let r=s-2,o=ho(t,[r*.24,.1+Math.abs(r)*-.03,Math.abs(r)*.06],fi,.125,.92,.42,-r*.24,ne);r||(i=o)}return t.ring([0,-.02,.16],.3,.05,Kn,{s:[1.7,1,1]}),{pivot:[0,.7,0],socket:i,kick:.1,boom:1}}if(e===23){let i;t.box([0,-.05,0],[1.36,.12,.42],Ie,It);for(let s=0;s<5;s++){let r=ho(t,[(s-2)*.265,.42,0],oe,.115,1,1.28,0,ne);s===2&&(i=r)}return n.box([0,.36,.1],[1.1,.18,.6],Kn),{pivot:[0,.5,0],socket:i,kick:.08,boom:1}}n.turn([0,.26,0],[[0,0],[.66,0],[.7,.06],[.68,.18],[.58,.26],[0,.27]],Kn,{n:26}),n.ring([0,.48,0],.62,.035,ne,It);for(let[i,s]of[[10,.46],[5,.22]])for(let r=0;r<i;r++){let o=r/i*mn*2;n.turn([Math.sin(o)*s,.5,Math.cos(o)*s],[[.105,0],[.115,.09],[.08,.09],[.075,.02],[0,.02]],Ie,{metal:1,n:12}),r&&n.rock([Math.sin(o)*s,.57,Math.cos(o)*s],.13,Kn)}return{socket:[0,.66,-.46],recoil:.08,boom:1}}function Vy(n,t,e){if(e!==27&&uo(n,1.2,1.2,Ie,.6),e===25){for(let r of[-1,1])n.beam([r*.4,.25,.4],[r*.15,1.45,-.05],.08,oe,It),n.beam([r*.4,.25,-.4],[r*.15,1.45,-.1],.08,oe,It),n.box([r*.27,.8,-.03],[.06,.07,.55],ne,It);let s=ho(t,[0,0,0],oe,.15,1.15,1.32,0,16756800);return{pivot:[0,1,-.08],socket:s,kick:.08,boom:1}}if(e===26){for(let r=0;r<9;r++){let o=.1+r*.17,a=o+.17;for(let l of[-.24,.24])n.beam([l,.24+Math.sin(o)*.72,.62-Math.cos(o)*.1-o*.55],[l,.24+Math.sin(a)*.72,.62-Math.cos(a)*.1-a*.55],.1,oe,It);r%2&&n.rod([-.24,.24+Math.sin(o)*.72,.52-o*.55],[.24,.24+Math.sin(o)*.72,.52-o*.55],.035,ne,It)}let s=ho(t,[0,0,0],fi,.2,.95,.5,0,Ia);return{pivot:[0,1.02,-.18],socket:s,kick:.1,boom:1}}if(e===27){n.turn([0,0,0],[[0,0],[.62,0],[.62,.1],[.48,.18],[.34,.26],[.26,.5],[.22,1.1],[.3,1.16],[.3,1.24],[.2,1.26],[.18,1.24],[0,1.22]],fi,{n:8,flat:!0,metal:.15});for(let s=0;s<4;s++){let r=s*mn/2+mn/4;n.beam([Math.sin(r)*.5,.12,Math.cos(r)*.5],[Math.sin(r)*.25,1.05,Math.cos(r)*.25],.07,oe,It)}return n.ring([0,.72,0],.27,.035,Ia,{glow:.7}),n.ring([0,1.2,0],.3,.03,ne,It),{socket:[0,1.5,0],recoil:.05,boom:1}}if(e===28){for(let s=0;s<3;s++){let r=s*mn*2/3;n.beam([Math.sin(r)*.5,.25,Math.cos(r)*.5],[Math.sin(r)*.34,.95,Math.cos(r)*.34],.08,oe,It)}t.ring([0,0,0],.58,.075,Ia,{r:[1.15,0,.2],metal:.6,n:34}),t.ring([0,0,0],.43,.035,ne,{r:[1.15,0,.2],metal:1,n:30});for(let s=0;s<12;s++){let r=s*mn/6,o=new P(Math.cos(r)*.58,Math.sin(r)*.58,-.07).applyEuler(new dn(1.15,0,.2));t.ball(o.toArray(),.05,16773296,{glow:1})}return{pivot:[0,1.06,0],socket:[0,.12,0],kick:.04,spin:1,boom:1}}n.beam([-.45,.25,.42],[-.2,1.5,-.12],.13,oe,It),n.beam([.48,.25,.3],[.22,1.1,-.1],.1,Ie,It),n.beam([-.36,.65,.24],[.33,.74,.1],.06,ne,It),n.box([-.1,1.05,-.05],[.4,.08,.3],Ie,It);let i=ho(t,[0,0,0],fi,.2,1.3,1.12,0,15245360);return{pivot:[.03,1.18,-.12],socket:i,kick:.1,boom:1}}function G0(n,t){let e=new Xe(n+1),i=new Xe(n+40),s=new rn,r=n<5?Fy(e,i,n):n<10?Oy(e,i,n):n<15?By(e,i,n):n<20?ky(e,i,n):n<25?zy(e,i,n):Vy(e,i,n),o=(h,f)=>{let u=new Te(h.geo(),t);return u.castShadow=u.receiveShadow=!0,f.add(u),u},a=new rn;s.add(a),o(e,a);let l=new rn;a.add(l),r.pivot&&l.position.set(...r.pivot),i.p.length&&o(i,l);let c=new an;return c.position.set(...r.socket),(r.pivot?l:a).add(c),r.from&&(l.rotation.x=r.from),{group:s,body:a,arm:l,socket:c,d:r,dispose(){s.traverse(h=>h.geometry&&h.geometry.dispose())}}}function vf(n,t){let e=new Xe(n+90),i=[0,0,0],s=(o,a,l,c,h,f=.5)=>{e.turn(i,[[0,-.5],[.6,-.5],[.92,-.42],[1,-.3],[1,.1],[.85,.1+.4*f],[.45,.46],[0,.5]].map(u=>[u[0]*a,u[1]*l]),o,{metal:.4,n:18,r:[-mn/2,0,0]});for(let u=0;u<c;u++)e.ring([0,0,(u-(c-1)/2)*l*.24+.04],a*1.02,.022,h,{r:[0,0,0],metal:1})};if(n>=4&&n<=7){let o=[.72,.6,.84,1][n-4],a=[Ne,Ce,Ne,Ce][n-4];e.rod([0,0,o*.5],[0,0,-o*.45],[.024,.026,.028,.04][n-4],a),e.rod([0,0,-o*.42],[0,0,-o*.6],.058,oe,{metal:1,top:.004,n:6});for(let l=0;l<3;l++){let c=l*mn*2/3;e.box([Math.sin(c)*.055,Math.cos(c)*.055,o*.38],[.012,.1,.2],n===5?13649982:16183520,{r:[0,0,-c]})}}else if(n===3)e.rod([-.2,0,.24],[.02,0,0],.045,Ne,{top:.05}),e.rod([.02,0,0],[.2,0,-.26],.05,Ne,{top:.06}),e.ball([.2,0,-.27],.13,15785144);else if(n<3||n>=8&&n<=14||n===24){let o={0:10134432,1:11122868,2:10245958,8:15260864,9:9411732,10:13225414,11:3423040,12:oe,13:ne,14:3423040,24:Kn}[n],a={0:[.36,.3,.33],1:[.38,.22,.28],2:.24,8:.38,9:.42,10:.5,11:.34,12:.42,13:.28,14:.28,24:.26}[n];if([0,8,9,24].includes(n)?e.rock(i,a,o):e.ball(i,a,o,{metal:n>10?1:0,n:20,k:14}),(n===11||n===14)&&e.ring(i,a*.5,.012,oe,It),n===12&&(e.ring(i,a*.5,.02,ne,It),e.turn([0,.15,0],[[.1,0],[.1,.06],[.05,.09],[0,.09]],ne,It)),n===14)for(let l of[.5,-.5])e.ring(i,a*.5,.014,5924460,{r:[mn/2+l,0,0],metal:1})}else if(n===15)s(oe,.14,.44,1,ne,1);else if(n===16){e.rod([0,0,.24],[0,0,-.3],.16,ne,{metal:1,top:.015,n:16});for(let o of[.14,.02,-.1])e.ring([0,0,o],.15-(.2-o)*.22+.02,.018,9067056,{r:[0,0,0],metal:1})}else n===17?s(Kn,.15,.5,1,ne):n===18?s(oe,.16,.48,1,16183520):n===19?e.turn(i,[[0,-.24],[.12,-.22],[.15,-.12],[.15,.14],[.1,.24],[0,.25]],4871258,{n:6,flat:!0,metal:.5,r:[-mn/2,0,0]}):n===20?s(fi,.13,.46,1,14260788):n===21?(e.box(i,[.4,.15,.42],4871258,{metal:.5}),e.box([0,0,-.21],[.32,.1,.03],15249472)):n===22?e.turn(i,[[0,.3],[.05,.2],[.13,-.02],[.14,-.12],[.1,-.22],[0,-.26]].reverse(),fi,{n:18,r:[mn/2,0,0],metal:.3}):n===23?s(oe,.1,.56,3,9082266):n===25?s(oe,.1,.68,1,16756800,1):n===26||n===28?(e.ball(i,n===26?[.5,.17,.36]:[.46,.13,.46],n===26?13030102:3423040,{metal:1,n:22}),e.ball([0,.06,0],[.17,.08,.17],n===26?Ia:ne,{metal:1})):n===27?s(fi,.13,.5,1,Ia):s(fi,.11,.72,2,15245360,1);let r=new Te(e.geo(),t);return r.castShadow=!0,r}var Gn=P,bf=on,Gy=new Gn(1,0,0),Hy=new Gn(0,1,0),Wy=new Gn(0,0,1),uh=new Kt,gr=new Ct,Pn=new Gn,yf=new Gn,Mf=new Gn,H0=new bf,W0=new Kt().makeScale(0,0,0),Xy=n=>Math.min(.5,Math.max(.3,n)),gn=(n,t)=>n+Math.random()*(t-n),Sf={},qy=n=>Sf[n]||(Sf[n]=S0[n]()),Ws=class{constructor(t,e,i,s){let r=new Os().copy(qy(t));this.a=new li(new Float32Array(e*4),4),this.a.setUsage(eo),r.setAttribute("iA",this.a),this.m=new hs(r,i,e),this.m.instanceColor=new li(new Float32Array(e*3).fill(1),3),this.m.instanceMatrix.setUsage(eo),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.m.renderOrder=-1,this.cap=e,this.n=0,this.own=new Array(e).fill(null);for(let o=0;o<e;o++)this.m.setMatrixAt(o,W0);s.add(this.m)}set(t,e,i,s){uh.compose(e,i,s),this.m.setMatrixAt(t,uh),this.m.instanceMatrix.needsUpdate=!0}hide(t){this.m.setMatrixAt(t,W0),this.m.instanceMatrix.needsUpdate=!0}color(t,e){this.m.setColorAt(t,e),this.m.instanceColor.needsUpdate=!0}attr(t,e,i,s,r){this.a.setXYZW(t,e,i,s,r),this.a.needsUpdate=!0}},Yy={wood:["splint","box"],thatch:["splint","splint"],clay:["splint","shard"],stone:["shard","block"],metal:["splint","box"],crystal:["shard","crystal"],cloth:["splint","splint"],lamp:["splint","splint"]},fh=class{constructor(t){this.scene=t,this.mat=T0(),de.uDet.value=b0(),this.root=new rn,t.add(this.root),this.bodies=[],this.rub=new Float32Array(832),this.lim=1}clear(){this.scene.remove(this.root),this.root.traverse(t=>{t.isInstancedMesh&&(t.geometry.dispose(),t.dispose())}),this.root=new rn,this.scene.add(this.root),this.bodies=[],this.rub.fill(0),this.active=0}load(t,e){this.clear(),this.parts=t,this.world=e;let i={};t.forEach(s=>i[s.g]=(i[s.g]||0)+1),this.pool={};for(let s in i)this.pool[s]=new Ws(s,i[s],this.mat,this.root);this.ch={splint:new Ws("splint",170,this.mat,this.root),shard:new Ws("shard",170,this.mat,this.root),box:new Ws("box",90,this.mat,this.root),block:new Ws("block",90,this.mat,this.root),crystal:new Ws("crystal",70,this.mat,this.root)};for(let s in this.ch)this.ch[s].m.count=0;this.P=t.map((s,r)=>{let o=this.pool[s.g],a=o.n++,l={pool:o,s:a,p:new Gn(...s.p),q:new bf().setFromEuler(new dn(...s.r)),sc:new Gn(...s.s),col:new Ct(s.c),mat:s.m,dmg:0,hot:0,box:ur(s),seed:r*.618%1,live:!0};return o.set(a,l.p,l.q,l.sc),o.color(a,l.col),this.sync(l),l.inv=new Kt().compose(l.p,l.q,new Gn(1,1,1)).invert(),l})}sync(t){t.pool.attr(t.s,t.dmg,t.hot,t.seed,M0[t.mat])}damage(t,e){let i=this.P[t];i.dmg!==e&&(i.dmg=e,this.sync(i))}frost(t){let e=this.P[t];e.ice||!e.live||(e.ice=1,e.col.lerp(gr.set(12577535),.62),e.pool.color(e.s,e.col))}hot(t,e){let i=this.P[t];i.hot!==e&&(i.hot=e,this.sync(i))}pick(t,e){let i=-1,s=1e9,r=new Gn,o=new Gn;for(let a=0;a<this.P.length;a++){let l=this.P[a];if(!l.live)continue;r.copy(t).applyMatrix4(l.inv),o.copy(e).transformDirection(l.inv);let c=0,h=1e9;for(let f of["x","y","z"]){let u=l.sc[f]/2,d=(-u-r[f])/o[f],g=(u-r[f])/o[f];c=Math.max(c,Math.min(d,g)),h=Math.min(h,Math.max(d,g))}c<=h&&c<s&&(s=c,i=a)}return i<0?null:{i,t:s,at:t.clone().addScaledVector(e,s)}}jolt(t,e=1){let i=this.P[t];i.live&&(i.jolt=.16*e),this.jolts=!0}drop(t,e,i,s=0){let r=this.P[t];r.live=!1,r.hot=0,r.dmg=Xy(r.dmg),this.sync(r),r.v=e.clone(),r.w=i.clone(),r.delay=s,r.rest=0,r.whole=!0,r.hits=0,this.bodies.push(r),this.wake()}hideNow(t){let e=this.P[t];e.live=!1,e.pool.hide(e.s)}chunk(t,e,i,s,r,o,a=.3){let l=this.ch[e],c=l.n;l.m.count<=c&&(l.m.count=c+1),l.n=(l.n+1)%l.cap;let h=l.own[c];h&&(h.dead=!0);let f={pool:l,s:c,p:i.clone(),q:new bf().setFromEuler(new dn(gn(0,6),gn(0,6),gn(0,6))),sc:s,col:t.col,mat:t.mat,dmg:a,hot:0,seed:Math.random(),v:r.clone(),w:o,rest:0,delay:0,hits:0,chunk:!0};return l.own[c]=f,gr.copy(t.col).multiplyScalar(gn(.72,1.02)),l.color(c,gr),this.sync(f),l.set(c,f.p,f.q,f.sc),this.bodies.push(f),this.wake(),f}shatter(t,e,i,s){let r=Yy[t.mat],o=Math.cbrt(t.sc.x*t.sc.y*t.sc.z),a=Math.max(t.sc.x,t.sc.y,t.sc.z)/o;s=Math.max(2,Math.round((s||3+Math.min(4,o*7))*this.lim));for(let l=0;l<s;l++){Pn.set(gn(-.42,.42)*t.sc.x,gn(-.42,.42)*t.sc.y,gn(-.42,.42)*t.sc.z).applyQuaternion(t.q);let c=Pn.clone().add(t.p),h=o*gn(.32,.62),f=Math.random()<.45?r[1]:r[0],u=t.mat==="wood"||t.mat==="thatch"?new Gn(h*.42,h*.42,h*1.7*Math.min(1.6,a*.7)):new Gn(h*gn(.8,1.25),h*gn(.55,1),h*gn(.8,1.25)),d=Pn.normalize().multiplyScalar(gn(.5,1.6)).addScaledVector(e,i*gn(.35,1));d.y+=gn(.8,2.4),this.chunk(t,f,c,u,d,new Gn(gn(-9,9),gn(-9,9),gn(-9,9)))}t.pool&&!t.chunk&&t.pool.hide(t.s)}wake(){this.active=Math.max(this.active||0,1)}rubble(t,e){let i=Math.floor((t+3.6)/.23),s=Math.floor((e+4.1)/.23);return i<0||s<0||i>31||s>25?0:this.rub[s*32+i]}addRub(t,e,i){let s=Math.floor((t+3.6)/.23),r=Math.floor((e+4.1)/.23);if(s<0||r<0||s>31||r>25)return;let o=r*32+s;this.rub[o]=Math.min(.5,this.rub[o]+i)}step(t,e){let i=0,s=this.bodies,r=-11.5;if(this.jolts){let o=!1;for(let a of this.P)if(a.jolt>0&&a.live){a.jolt-=t;let l=Math.max(0,a.jolt)*.22;Pn.copy(a.p),Pn.x+=Math.sin(a.jolt*90)*l,Pn.y+=Math.cos(a.jolt*77)*l*.5,a.pool.set(a.s,a.jolt>0?Pn:a.p,a.q,a.sc),o=!0}this.jolts=o,i+=o?1:0}for(let o=s.length-1;o>=0;o--){let a=s[o];if(a.dead){s.splice(o,1);continue}if(a.sleep)continue;if(i++,a.delay>0){a.delay-=t;let d=.018;Pn.copy(a.p),Pn.x+=Math.sin(a.delay*70+a.seed*9)*d,a.pool.set(a.s,Pn,a.q,a.sc);continue}a.v.y+=r*t,a.p.addScaledVector(a.v,t);let l=a.w.length();l>.01&&(H0.setFromAxisAngle(Pn.copy(a.w).divideScalar(l),l*t),a.q.premultiply(H0)),Pn.copy(Gy).applyQuaternion(a.q),yf.copy(Hy).applyQuaternion(a.q),Mf.copy(Wy).applyQuaternion(a.q);let c=(Math.abs(Pn.y)*a.sc.x+Math.abs(yf.y)*a.sc.y+Math.abs(Mf.y)*a.sc.z)/2*(a.chunk?.8:1),h=this.world.ground(a.p.x,a.p.z),f=h>-.4,u=h+(f?this.rubble(a.p.x,a.p.z):0);if(this.world.L.water&&h<this.world.L.wy&&a.p.y<this.world.L.wy){if(a.wet||(a.wet=1,e.splash(a.p,c)),a.v.multiplyScalar(.9),a.p.y<this.world.L.wy-1){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}}else if(a.p.y-c<u){let d=-a.v.y;if(a.p.y=u+c,a.hits++,d>1.6&&(e.land(a,d),a.whole&&d>3&&(a.mat!=="wood"?Math.random()<.62:Math.random()<.22)&&a.mat!=="cloth")){this.shatter(a,Pn.set(a.v.x,0,a.v.z).normalize(),1.4,3),s.splice(o,1);continue}a.v.y=d>.7?d*(a.chunk?.3:.2):0,a.v.x*=.72,a.v.z*=.72,a.w.multiplyScalar(.62);let g=Math.min(a.sc.x,a.sc.y,a.sc.z)*1.7,x=[[Pn,a.sc.x],[yf,a.sc.y],[Mf,a.sc.z]].filter(m=>m[1]<=g),p=x.reduce((m,_)=>Math.abs(_[0].y)>Math.abs(m[0].y)?_:m)[0];if(!f||Math.abs(a.p.x)>ji.x-.2||a.p.z>1.1){let _=this.world.ground(a.p.x-.15,a.p.z)-this.world.ground(a.p.x+.15,a.p.z),M=this.world.ground(a.p.x,a.p.z-.15)-this.world.ground(a.p.x,a.p.z+.15);a.v.x+=_*7*t*5,a.v.z+=M*7*t*5}a.v.lengthSq()<.06&&a.w.lengthSq()<.5?++a.rest>8&&(a.sleep=!0,f&&this.addRub(a.p.x,a.p.z,Math.min(.12,c*.75))):a.rest=Math.max(0,a.rest-1)}else if(a.v.lengthSq()>.3){let d=Math.min(a.sc.x,a.sc.y,a.sc.z)*.4;for(let g of this.P){if(!g.live)continue;let x=g.box;if(a.p.x<x.min[0]-d||a.p.x>x.max[0]+d||a.p.y<x.min[1]-d||a.p.y>x.max[1]+d||a.p.z<x.min[2]-d||a.p.z>x.max[2]+d)continue;let p=[a.p.x-x.min[0]+d,x.max[0]+d-a.p.x,9,x.max[1]+d-a.p.y,a.p.z-x.min[2]+d,x.max[2]+d-a.p.z],m=p.indexOf(Math.min(...p));m===0?(a.p.x-=p[0],a.v.x=-Math.abs(a.v.x)*.4-.3):m===1?(a.p.x+=p[1],a.v.x=Math.abs(a.v.x)*.4+.3):m===3?(a.p.y+=p[3],a.v.y=Math.abs(a.v.y)*.22,a.v.z+=.8,a.v.x+=(a.p.x-g.p.x)*1.4):m===4?(a.p.z-=p[4],a.v.z=-Math.abs(a.v.z)*.4):(a.p.z+=p[5],a.v.z=Math.abs(a.v.z)*.4+.4),a.w.multiplyScalar(.9);break}}if(a.p.y<-14){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}a.pool.set(a.s,a.p,a.q,a.sc)}return this.active=i,i}},dh=class{constructor(t,e=180){let i=new Os;i.setAttribute("position",new Jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.p=new li(new Float32Array(e*4),4),this.c=new li(new Float32Array(e*4),4),this.p.setUsage(eo),this.c.setUsage(eo),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.instanceCount=e;let s=new Qe({transparent:!0,depthWrite:!1,uniforms:{s:de.uSunC},vertexShader:"attribute vec4 ip, ic; varying vec2 u; varying vec4 c; void main(){ u = position.xy; c = ic; vec4 v = viewMatrix * vec4(ip.xyz, 1.); v.xy += position.xy * ip.w; gl_Position = projectionMatrix * v; }",fragmentShader:`varying vec2 u; varying vec4 c; uniform vec3 s; void main(){ float d = length(u), hard = step(1.5, c.a), a = hard > .5 ? smoothstep(1., .3, d) * (c.a - 2.) : smoothstep(1., .1, d) * c.a; if (a < .004) discard; vec3 k = hard > .5 ? c.rgb * 1.6 : c.rgb * (.7 + .3 * smoothstep(-.7, .7, u.y + u.x * .4)); gl_FragColor = vec4(k, a);
#include <colorspace_fragment>
}`});this.m=new Te(i,s),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m),this.L=Array.from({length:e},()=>({t:9,l:1})),this.i=0,this.live=0}add(t,e,i,s,r,o,a=.5,l=0,c=0,h=0){let f=this.L[this.i];this.i=(this.i+1)%this.L.length,Object.assign(f,{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,s:i,grow:s,l:r,t:-h,a,hard:l,g:c}),gr.set(o),f.r=gr.r,f.gr=gr.g,f.b=gr.b,this.live=1}clear(){for(let t of this.L)t.t=99;this.live=1}update(t){if(!this.live)return;let e=0;this.L.forEach((i,s)=>{if(i.t+=t,i.t>=i.l||i.t<0){this.p.setXYZW(s,0,0,0,0),i.t<0&&e++;return}e++;let r=i.t/i.l,o=i.hard?1:Math.exp(-t*2.4);i.vx*=o,i.vz*=o,i.vy=i.vy*o-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,this.p.setXYZW(s,i.x,i.y,i.z,i.s+i.grow*(1-(1-r)*(1-r)));let a=i.hard?2+i.a*(1-r):i.a*Math.min(1,r*7)*(1-r)*(1-r*.3);this.c.setXYZW(s,i.r,i.gr,i.b,a)}),this.p.needsUpdate=this.c.needsUpdate=!0,this.live=e,this.m.visible=e>0}},ph=class{constructor(t){this.n=26,this.dots=new hs(new Ps(.032,1),new Cs({color:16777215,fog:!1,transparent:!0,opacity:.92,depthWrite:!1}),this.n),this.dots.frustumCulled=!1,this.dots.renderOrder=7,t.add(this.dots),this.ring=new Te(new Hi(1,1),new Qe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:de.uTime,c:{value:new Ct(16777215)}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 v = modelViewMatrix * vec4(0., 0., 0., 1.); v.xy += position.xy * .72; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r = length(u), a = atan(u.y, u.x) + t * .6; float w = fwidth(r) * 1.2; float ring = smoothstep(.07 + w, .07, abs(r - .74)) * step(.28, abs(sin(a * 2.))); float dot1 = smoothstep(.12 + w, .12, r); float sh = smoothstep(.16, .06, abs(r - .74)) * .4 + smoothstep(.26, .1, r) * .4; float k = max(ring, dot1); gl_FragColor = vec4(mix(vec3(.08, .06, .05), c, k), max(k, sh)); }"})),this.ring.renderOrder=9,this.ring.frustumCulled=!1,t.add(this.ring)}show(t){this.dots.visible=this.ring.visible=t}set(t,e,i){let s=[0,0,0];for(let r=0;r<this.n;r++){let o=(r+i*1.3%1)/this.n;t(o,s);let a=.55+.75*o;uh.makeScale(a,a,a).setPosition(s[0],s[1],s[2]),this.dots.setMatrixAt(r,uh)}this.dots.instanceMatrix.needsUpdate=!0,this.ring.position.copy(e)}};var $y=["wood_tap_0","wood_tap_1","wood_break_0","wood_break_1","clay_tap_0","clay_tap_1","clay_break_0","clay_break_1","stone_tap_0","stone_tap_1","stone_break_0","stone_break_1","collapse","soil"],Lt,Ki,qs={},Qi,_r=!0,X0={};function ts(){if(Lt){Lt.state==="suspended"&&Lt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n}catch{return}let t=Lt.createDynamicsCompressor();Ki=Lt.createGain(),Ki.gain.value=_r?1:0,Ki.connect(t),t.connect(Lt.destination);for(let s of $y)fetch("sfx/"+s+".mp3").then(r=>r.arrayBuffer()).then(r=>Lt.decodeAudioData(r)).then(r=>{qs[s]=r}).catch(()=>{});let e=Lt.createBuffer(1,Lt.sampleRate*2,Lt.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;qs.noise=e,Qi&&If(Qi.kind),Jy()}function Ef(n){_r=!n,Ki&&Ki.gain.setTargetAtTime(_r?1:0,Lt.currentTime,.05)}var Z0=n=>{Lt&&(n?Lt.suspend():Lt.resume())},wf=n=>n+"_"+(Math.random()<.5?0:1);function Ii(n,t=1,e=1,i=0){if(!Lt||!_r)return;let s=qs[n];if(!s)return;let r=Lt.currentTime+i;if(X0[n]>r-.035)return;X0[n]=r;let o=Lt.createBufferSource(),a=Lt.createGain();o.buffer=s,o.playbackRate.value=e*(.95+Math.random()*.1),a.gain.value=t,o.connect(a),a.connect(Ki),o.start(r)}var Zy={wood:"wood",thatch:"wood",cloth:"wood",clay:"clay",lamp:"clay",stone:"stone",metal:"metal",crystal:"glass"};function vr(n,t,e=.7){let i=Zy[n]||"stone",s=t?"_break":"_tap";i==="metal"?(Ii(wf("stone"+s),e*.5,1.35),Dn(t?320:520,.5,e*.16,"triangle",[1,2.76,5.4])):i==="glass"?(Ii(wf("clay"+s),e*.55,1.7),Dn(1400+Math.random()*900,.6,e*.09,"sine",[1,1.5,2.67])):Ii(wf(i+s),e)}function Dn(n,t,e,i="sine",s=[1],r=0){if(!Lt||!_r)return;let o=Lt.currentTime+r;s.forEach((a,l)=>{let c=Lt.createOscillator(),h=Lt.createGain();c.type=i,c.frequency.value=n*a,h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(e/(l+1),o+.006),h.gain.exponentialRampToValueAtTime(1e-4,o+t/(1+l*.5)),c.connect(h),h.connect(Ki),c.start(o),c.stop(o+t)})}function Ln(n,t,e,i,s=1,r=0,o="bandpass"){if(!Lt||!_r||!qs.noise)return;let a=Lt.currentTime+r,l=Lt.createBufferSource(),c=Lt.createBiquadFilter(),h=Lt.createGain();l.buffer=qs.noise,c.type=o,c.Q.value=s,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(i,a+n),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(t,a+.012),h.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c),c.connect(h),h.connect(Ki),l.start(a,Math.random()),l.stop(a+n)}function J0(n){n===0?Ln(.28,.3,700,2200,1.4):n===1?(Ii("wood_tap_1",.8,.7),Ln(.35,.32,400,1700,1.2),Dn(95,.22,.3,"triangle")):(Ln(.5,n===2?.8:.55,900,90,.6,0,"lowpass"),Dn(n===2?62:84,.38,.55,"sine",[1,1.5]),n>2&&Ln(.5,.16,1500,3200,2,.04),n===5&&Dn(660,.5,.05,"sine",[1,1.5]))}var j0=()=>{Ln(2.6,.55,340,46,.5,.5,"lowpass"),Ln(1.2,.3,900,80,.6,.35,"lowpass")},Rf=()=>{Ln(.75,.75,1500,55,.5,0,"lowpass"),Ln(.35,.3,3200,500,.8),Dn(74,.5,.6,"sine",[1,1.5]),Ii("collapse",.45,1.35,.03)},Q0=()=>[392,523,784].forEach((n,t)=>Dn(n,.7,.12,"triangle",[1,2,3],t*.07)),K0=()=>{Ln(.7,.6,300,2600,.9),Dn(55,.6,.6,"sine",[1,1.5,2])},tm=()=>{Ln(.9,.3,5200,1400,2.2),[1320,1760,2349,2960].forEach((n,t)=>Dn(n,.8,.05,"sine",[1,2.76],t*.05)),Ii("stone_tap_1",.4,1.9,.1)},em=()=>{Ln(.5,.4,700,2600,3),Dn(110,.45,.22,"sawtooth",[1,2.01,3.02])},nm=()=>{Ln(1.1,.5,2600,180,.8),Dn(190,1,.16,"sawtooth",[1,.5])},im=()=>{Ln(.55,.9,420,40,.5,0,"lowpass"),Dn(48,.5,.8,"sine",[1,2]),Ii("stone_break_0",.9,.7),Ii("collapse",.6,.8,.05)},sm=()=>Ln(.4,.22,1800,500,.8),Cf=()=>Dn(520,.16,.12,"triangle",[1,1.5]),Pa=()=>[523,659,784].forEach((n,t)=>Dn(n,.5,.13,"triangle",[1,2],t*.09)),mh=n=>Dn([587,740,988][n],.8,.16,"triangle",[1,2,3.01],n*.34+.3);function rm(n){Ii("collapse",Math.min(1.1,.55+n*.03),n>14?.82:1,.1),Ln(.9+Math.min(1,n*.04),Math.min(.6,.16+n*.02),220,45,.5,.05,"lowpass")}function If(n){if(Qi&&Qi.s)try{Qi.s.stop(),Qi.l&&Qi.l.stop()}catch{}if(Qi={kind:n},!Lt||!qs.noise)return;let t=Lt.createBufferSource(),e=Lt.createBiquadFilter(),i=Lt.createGain(),s=Lt.createOscillator(),r=Lt.createGain();t.buffer=qs.noise,t.loop=!0,e.type=n==="rain"?"highpass":"lowpass";let o={rain:[1400,.035,.1],sea:[480,.06,.12],fall:[900,.055,.3],wind:[320,.05,.16]}[n]||[320,.05,.16];e.frequency.value=o[0],i.gain.value=o[1],s.frequency.value=o[2],r.gain.value=o[1]*.55,s.connect(r),r.connect(i.gain),t.connect(e),e.connect(i),i.connect(Ki),t.start(),s.start(),Qi.s=t,Qi.l=s}var q0={dor:[0,2,3,6,7,9,10],min:[0,3,5,7,10],maj:[0,2,4,7,9],phr:[0,1,4,5,7,8,10],lyd:[0,2,4,6,7,9,11],hir:[0,2,3,7,8],aeo:[0,2,3,5,7,8,10]},Y0=[[50,"dor",84,0,1],[53,"maj",92,0,1],[48,"aeo",72,1,0],[52,"min",70,2,0],[50,"phr",88,0,1],[55,"maj",76,2,0],[45,"aeo",66,1,1],[52,"lyd",72,2,0],[50,"min",86,0,1],[53,"lyd",74,2,0],[55,"dor",96,0,1],[47,"min",74,1,0],[45,"phr",80,1,1],[57,"hir",78,0,0],[48,"dor",80,2,1],[57,"lyd",76,2,0],[55,"maj",112,0,1],[46,"phr",72,1,1],[53,"maj",88,0,1],[45,"lyd",60,2,0]],ti=null,gh=!0,xn=null,xr=null,po=null,Tf=n=>440*Math.pow(2,(n-69)/12);function om(n){let t=Y0[n%Y0.length];if(ti&&ti.loc===n)return;let e=n*977+13,i=()=>(e=e*16807%2147483647)/2147483647,s=q0[t[1]].length,r=()=>{let c=s+(i()*3|0);return Array.from({length:16},(h,f)=>(c+=[-2,-1,-1,0,1,1,2,3][i()*8|0],c=Math.max(s-2,Math.min(s*2+3,c)),f%4===0||i()<.46?c:null))},o=r(),a=r(),l=o.slice(0,10).concat(r().slice(0,6));l[15]=null,ti={loc:n,q:t,s:q0[t[1]],bars:[o,l,a,l],ch:[[0,0,3,4],[0,4,3,0],[0,2,3,4]][i()*3|0],step:0,t:0,rest:0},xn&&(xn.gain.cancelScheduledValues(Lt.currentTime),xn.gain.setTargetAtTime(0,Lt.currentTime,.25),ti.t=Lt.currentTime+1.4,xn.gain.setTargetAtTime(gh?.5:0,Lt.currentTime+1.3,.6))}function Pf(n){gh=n,xn&&xn.gain.setTargetAtTime(n?.5:0,Lt.currentTime,.2)}var Af=n=>{let t=ti.s,e=t.length;return ti.q[0]+12*Math.floor(n/e)+t[(n%e+e)%e]};function Xs(n,t,e,i,s,r,o=0,a=.006){let l=Lt.createOscillator(),c=Lt.createGain();l.type=s,l.frequency.value=n,l.detune.value=o,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(i,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(r),l.start(t),l.stop(t+e+.02)}function Jy(){if(xn)return;xn=Lt.createGain(),xn.gain.value=0,xn.connect(Ki),xr=Lt.createDelay(1),xr.delayTime.value=.36;let n=Lt.createGain(),t=Lt.createBiquadFilter(),e=Lt.createGain();n.gain.value=.34,e.gain.value=.42,t.type="lowpass",t.frequency.value=2200,xr.connect(t),t.connect(n),n.connect(xr),t.connect(e),e.connect(xn),po=Lt.createBiquadFilter(),po.type="lowpass",po.frequency.value=620,po.connect(xn),po.connect(xr),xn.gain.setTargetAtTime(gh?.5:0,Lt.currentTime+.3,1.2),ti&&(ti.t=Lt.currentTime+.4),setInterval(jy,220)}function jy(){if(!ti||!gh||!_r||Lt.state!=="running"){ti&&Lt&&(ti.t=Math.max(ti.t,Lt.currentTime+.1));return}let n=ti,[,,t,e,i]=n.q,s=30/t;for(n.t<Lt.currentTime-.3&&(n.t=Lt.currentTime+.05);n.t<Lt.currentTime+.7;){let r=n.step%16,o=(n.step>>4)%4,a=(n.step>>6)%4,l=n.t,c=n.ch[o]??0;if(r%8===0){let f=r?c+2:c;Xs(Tf(Af(c)-12),l,s*7,.16,"sine",xn,0,.02);for(let[u,d]of[[0,-5],[2,5],[4,0]])Xs(Tf(Af(f+u)),l,s*10,.035,"sawtooth",po,d,s*2.2)}let h=a===3&&o<2?null:n.bars[o][r];if(h!=null){let f=Tf(Af(h)),u=r%4?.085:.12;for(let d of[xn,xr]){let g=d===xr?.5:1;e===0?(Xs(f,l,1.1,u*g,"triangle",d),Xs(f*2,l,.35,u*.35*g,"sine",d)):e===1?Xs(f/2,l,1.5,u*1.1*g,"triangle",d,0,.05):(Xs(f,l,1.9,u*.8*g,"sine",d),Xs(f*3,l,.5,u*.16*g,"sine",d))}}i&&r%4===2&&$0(l,.05,.035),i&&r%16===10&&$0(l,.09,.05),i&&r%8===0&&Xs(70,l,.2,.2,"sine",xn),n.step++,n.t+=s*(r%2?.97:1.03)}}function $0(n,t,e){let i=Lt.createBufferSource(),s=Lt.createBiquadFilter(),r=Lt.createGain();i.buffer=qs.noise,s.type="highpass",s.frequency.value=5200,r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+t),i.connect(s),s.connect(r),r.connect(xn),i.start(n,Math.random()),i.stop(n+t)}var zf={};bd(zf,{ARMS:()=>Of,CELLS:()=>Na,COLORS:()=>xh,KINDS:()=>Ff,MAXP:()=>Da,SAMPLE:()=>kf,TOPS:()=>Bf,decode:()=>Mr,encode:()=>Ua,make:()=>Sr,parts:()=>go,random:()=>Fa});var uw=Math.PI*2,yr=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Lf=(n,t=1)=>{let[e,i,s]=n.split("-").map(Number);return yr(new Date(e,i-1,s-t,12))};var La=[[[9274998,10853514],[13221284,14537402],[10119746,12158290],[6964782,8148022],[11027759,12606014],[15775824,16174192]],[[11888191,13598802],[14328436,15251852],[9068351,10712398],[6176816,7360572],[4161414,5544608],[15782032,16179372]],[[7303312,9145515],[11119812,12895962],[8018512,9596512],[5193026,6310222],[4868728,6053006],[14856266,15911016]],[[14264416,15385221],[15784624,16312520],[9659967,11304016],[6965294,8149050],[3115666,4629674],[14260788,15775824]],[[8358528,10134425],[11845296,13423814],[9071180,10846816],[6179128,7494213],[5930826,7510622],[14725232,15778954]],[[11843282,13159138],[15131374,16315642],[9202310,10780828],[6047332,7231094],[6970544,8417992],[8315629,11597048]]];function Df(n,[t,e,i,s,r,o],a,l){let c=(...m)=>n.keg(...m),h=(m,_,M,y,A=a(0,4))=>{if(!(A<0))if(n.block(e,m,M+.07,_,y*1.14,.14,y*1.14,0,3),M+=.14,A===0)n.add("cone","clay",r,3,m,M+.42,_,y*1.35,.84,y*1.35),n.post(s,m,M+.8,_,.5,.06,0),n.flag(o[0],m+.03,M+1.16,_,.4,.24);else if(A===1)n.add("dome","metal",o,3,m,M+.26,_,y*1.05,.52,y*1.05),n.add("cone","metal",o,0,m,M+.62,_,.13,.34,.13);else if(A===2){for(let S of[-1,1])for(let v of[-1,1])n.post(s,m+S*y*.38,M,_+v*y*.38,.52,.11,1);for(let S of[-1,1])n.logX(s,m,M+.58,_+S*y*.38,y*1.1,.12);n.gable("wood",r,3,m,M+.62,_,y*1.15,y*.8,.42,3,.16),c(m,M,_,.14,.36)}else if(A===3){for(let S of[-1,1])for(let v of[-1,1])n.block(t,m+S*y*.36,M+.13,_+v*y*.36,y*.34,.26,y*.34);n.add("crystal","crystal",o,2,m,M+.5,_,y*.5,1,y*.5)}else n.add("hex","stone",e,3,m,M+.13,_,y*.8,.26,y*.8),n.add("lamp","lamp",16761962,0,m,M+.44,_,.3,.38,.3)};return{keg:c,cap:h,square:(m,_,M,y=.94,A)=>{n.sec(1);for(let S=0;S<M;S++)for(let v of[-1,1])for(let w of[-1,1])n.block(S%3?t:e,m+v*y/4,.15+S*.295,_+w*y/4,y/2-.01,.29,y/2-.01);return h(m,_,.005+M*.295,y,A),M*.295},round:(m,_,M,y=.5,A)=>{n.sec(1);for(let S=0;S<M;S++)n.ring("block","stone",S%4===0?e:t,4,m,S*.31,_,7,y,.305,.3,S%2*.5);return h(m,_,M*.31,y*1.9,A),M*.31},logs:(m,_,M,y=1.24,A)=>{n.sec(1);for(let S=0;S<M;S++){let v=.11+S*.22;for(let w of[-1,1])n.logX(i,m,v,_+w*.42,y,.22),n.logZ(i,m+w*.44,v+.11,_,1.1,.22)}for(let S of[-1,1])n.logX(i,m,.11+M*.22,_+S*.42,y,.22);return h(m,_,.215+M*.22,.95*y/1.24,A),M*.22+.22},column:(m,_,M,y)=>{n.sec(1);for(let A=0;A<M;A++)n.add("hex","stone",A%2?e:t,4,m,.16+A*.32,_,.8-A*.03,.32,.8-A*.03);return h(m,_,M*.32,.66,y),M*.32},frame:(m,_,M,y)=>{n.sec(1);for(let A=0;A<M;A++){let S=A*.78;for(let v of[-1,1])for(let w of[-1,1])n.post(s,m+v*.42,S,_+w*.36,.6,.13);for(let v of[-1,1])n.logX(s,m,S+.66,_+v*.36,1.1,.12);for(let v=0;v<3;v++)n.box("wood",i,1,m+(v-1)*.36,S+.75,_,.34,.06,1);A<M-1&&l(.6)&&n.jar(o,m+.18,S+.78,_,.13)}return h(m,_,M*.78,.82,y),M*.78},crane:(m,_,M,y,A,S)=>{let v=m+y*S,w=_+A*S,I=Math.max(0,...n.list.map(ur).filter(k=>k.min[0]<v+.3&&k.max[0]>v-.3&&k.min[2]<w+.3&&k.max[2]>w-.3).map(k=>k.max[1])),R=Math.min(5.3,Math.max(M,I+.72)),D=Math.round(R/.85),F=R/D;n.sec(1);for(let k=0;k<D;k++){for(let Z of[-1,1])for(let W of[-1,1])n.post(s,m+Z*.17,k*F,_+W*.17,F-.07,.1,2,"metal");n.box("metal",o,3,m,(k+1)*F-.035,_,.5,.07,.5)}n.sec(0);let N=S+.6,O=S/2-.18;return n.box("metal",o,3,m+y*O,R+.07,_+A*O,y?N:.2,.14,A?N:.2),n.block(t,m-y*.32,R+.27,_-A*.32,.3,.26,.3),n.weight(v,R,w,1,.5),R}}}function am(n){let t=2166136261;for(let at of n+"\u043E\u0431\u0432\u0430\u043B")t=Math.imul(t^at.charCodeAt(0),16777619)>>>0;let e=Ra(t),i=e.R,s=at=>at[i()*at.length|0],r=at=>i()<at,o=(at,H)=>at+(i()*(H-at+1)|0);for(let at=0;at<5;at++)i();let a=i()*(n<"2027-01-02"?10:n<"2027-01-03"?15:20)|0,l=i()*30|0,[c,h,f,u,d,g]=s(La),{keg:x,square:p,round:m,logs:_,column:M,frame:y,crane:A}=Df(e,[c,h,f,u,d,g],o,r),S=[p,m,_,M,y],v={0:[5,7],1:[4,7],2:[5,8],3:[5,7],4:[2,3]},w=(at,H,lt)=>{let bt=o(0,4),[Ut,_t]=v[bt];return S[bt](at,H,Math.max(2,lt?_t:o(Ut,_t-1)))},I=o(0,3),R=r(.6)?o(0,4):-1,D=[],F=(at,H)=>{let lt=R<0?o(0,4):R;return(F.h===void 0||R<0)&&(F.h=o(...v[lt])),S[lt](at,H,F.h)};if(I===0)F(-2.05,-1.5),F(2.05,-1.5),w(0,-2,!0);else if(I===1){F(-1.3,-1.9),F(1.3,-1.9),e.sec(0),D=[-2.6,2.6];for(let at of D)M(at,-1.1,o(2,4))}else if(I===2)for(let at of[-2.25,-.75,.75,2.25])w(at,-1.6-(Math.abs(at)<1?.5:0));else{e.sec(1);for(let H of[-1,1]){e.sec(1);for(let lt=0;lt<4;lt++)for(let bt of[0,1])e.block(lt%2?c:h,H*1.06,.165+lt*.33,-1.85+bt*.46,.62,.325,.45)}e.sec(0);let at=e.arch();e.archX("stone",c,4,0,1.3,-1.62,.92,9,.3,.86,at);for(let H=0;H<5;H++)e.block(h,(H-2)*.6,2.44,-1.62,.59,.24,.9);for(let H=0;H<5;H+=2)e.block(c,(H-2)*.6,2.69,-1.62,.4,.26,.4);x(.6,2.56,-1.62),x(.58,0,-1.6,.15),F(-2.35,-1.5),F(2.35,-1.5)}if(n>="2027-01-03"&&I<2&&r(.75)){let at=r(.5)?1:-1;I?A(0,-1.9,2.4,at,0,1.3):A(at*1.03,-1.75,2.4,-at,0,1.03)}e.sec(0);let N=o(0,2),O=-.35;if(N===0)for(let at=0;at<8;at++){let H=.7+at%3*.08;at===3||at===4||e.add("stake","wood",f,2,(at-3.5)*.3,H/2,O,.28,H,.28)}else if(N===1)for(let at=0;at<7;at++)e.block(at%2?h:c,(at-3)*.6,.16,O,.56,.32,.36),at%2&&e.jar(g,(at-3)*.6,.32,O,.14);else for(let at of[-1,1]){for(let H=0;H<3;H++)e.logX(f,at*1.3,.1+(H>1?.18:0),O-.11+H%2*.22+(H>1?.11:0),.9,.2);e.box("wood",u,0,at*.45,.18,O,.36,.36,.36,.3),e.post(u,at*2.3,0,O,.8,.1,1),e.add("lamp","lamp",16761962,0,at*2.3,.97,O,.24,.32,.24)}let k=e.list.map(ur),Z=at=>k.some(H=>H.min[1]<.45&&at[0]+.17>H.min[0]&&at[0]-.17<H.max[0]&&at[1]+.17>H.min[2]&&at[1]-.17<H.max[2]);for(let at=0,H=0;at<3&&H<60;H++){let lt=[-2.7+i()*5.4,-1.2+i()*.55];Z(lt)||(x(lt[0],0,lt[1]),k.push({min:[lt[0]-.3,0,lt[1]-.3],max:[lt[0]+.3,1,lt[1]+.3]}),at++)}let W=e.list;for(;;){let at=new Set(lo(ao(W),W.map(()=>!0)));if(!at.size)break;W=W.filter((H,lt)=>!at.has(lt))}let tt=zn(l),Y=[3,3,3],et=Zi(tt,3),xt={key:n,parts:W,look:a,item:l,ranks:Y,scale:et/8,shots:99},wt;for(;(wt=mo(xt,.95))>12;)xt.scale*=.85;return xt.shots=Math.max(6,wt+3),xt}function mo(n,t,e){let i=Sa(n.parts,0,n.scale),s=zn(n.item),r=Zi(s,n.ranks[0]),o=n.parts.length;for(;i.left>o*(1-t)&&i.shots<40;){let a=-1,l=0;for(let c=0;c<o;c++)if(i.hp[c]>0&&(!e||n.parts[c].boom||n.parts[c].p[1]<.7&&(c+i.shots)%3===0||(c+i.shots)%17===0)){let h=(ba(i,c).length+1)/Math.ceil(i.hp[c]/r);h>a&&(a=h,l=c)}co(i,l,n.parts[l].p,s,n.ranks)}return i.shots}var Nf=[.5,.75,.95],Uf=n=>Nf.filter(t=>n>=t-1e-6).length;var Ff=["\u041F\u043E\u0440\u043E\u0436\u043D\u044C\u043E","\u0412\u0435\u0436\u0430","\u0411\u0430\u0448\u0442\u0430","\u0417\u0440\u0443\u0431","\u0421\u0442\u043E\u0432\u043F","\u0420\u0438\u0448\u0442\u0443\u043D\u043E\u043A","\u0410\u0440\u043A\u0430","\u041C\u0443\u0440","\u0411\u0430\u0440\u0438\u043B\u0430","\u041A\u0440\u0430\u043D"],Of=["\u0423\u0433\u043B\u0438\u0431","\u041B\u0456\u0432\u043E\u0440\u0443\u0447","\u041F\u0440\u0430\u0432\u043E\u0440\u0443\u0447"],Bf=["\u0411\u0435\u0437 \u0432\u0435\u0440\u0445\u0443","\u0428\u043F\u0438\u043B\u044C","\u041A\u0443\u043F\u043E\u043B","\u0410\u043B\u044C\u0442\u0430\u043D\u043A\u0430","\u041A\u0440\u0438\u0441\u0442\u0430\u043B","\u041B\u0456\u0445\u0442\u0430\u0440"],xh=["\u0417\u0430\u0441\u0442\u0430\u0432\u0430","\u0413\u043B\u0438\u043D\u0430","\u0421\u043B\u0430\u043D\u0435\u0446\u044C","\u041F\u0456\u0441\u043E\u043A","\u041B\u0456\u0441","\u041F\u0435\u0440\u043B\u0438"],Da=330,Na=Array.from({length:10},(n,t)=>[(t%5-2)*1.2,t<5?-2.3:-.95]),lm={1:[3,4,6,8],2:[3,4,6,8],3:[3,5,7,9],4:[3,4,6,8],5:[1,2,3,4]},Ua=n=>"1"+n.look.toString(36)+n.pal+n.item.toString(36)+n.cells.map(([t,e,i])=>(t===9?216+e+i%3*4:t+e*9+i*36).toString(36).padStart(2,"0")).join("");function Mr(n){if(typeof n!="string"||!/^1[0-9a-z]{23}$/.test(n))return null;let t=(i,s)=>parseInt(n.slice(i,s),36),e={look:t(1,2),pal:t(2,3),item:t(3,4),cells:[]};if(e.look>=In.length||e.pal>=La.length||e.item>29)return null;for(let i=0;i<10;i++){let s=t(4+i*2,6+i*2);if(s>227)return null;e.cells.push(s>215?[9,(s-216)%4,s-216>>2]:[s%9,Math.floor(s/9)%4,Math.floor(s/36)])}return e}function go(n){let t=Ra(4021+n.pal*97),e=t.R,i=(h,f)=>h+(e()*(f-h+1)|0),s=La[n.pal],[r,o,,,,a]=s,l=Df(t,s,i,()=>!1);n.cells.map((h,f)=>[...h,f]).sort((h,f)=>(h[0]===9)-(f[0]===9)).forEach(([h,f,u,d])=>{if(!h)return;let[g,x]=Na[d],p=t.list.length,m=lm[h]&&lm[h][f];if(u--,h===1)l.square(g,x,m,.84,u);else if(h===2)l.round(g,x,m,.4,u);else if(h===3)l.logs(g,x,m,1.1,u);else if(h===4)l.column(g,x,m,u);else if(h===5)l.frame(g,x,m,u);else if(h===6){t.sec(1);for(let y of[-1,1])for(let A=0;A<=f+1;A++)t.block(A%2?r:o,g+y*.45,.15+A*.3,x,.27,.295,.6);let _=.3*(f+2);t.sec(0);let M=t.arch();t.archX("stone",r,4,g,_+.04,x,.43,7,.2,.58,M),t.block(o,g,_+.66,x,1.14,.16,.66),t.sec(0),l.cap(g,x,_+.74,.7,u)}else if(h===7){t.sec(0);for(let _=0;_<=f;_++)for(let M of _%2?[-1,0,1]:[-1,1])t.block(_%2?r:o,g+(_%2?M*.385:M*.29),.15+_*.3,x,_%2?.38:.575,.295,.4);if(u>=0)for(let _ of[-1,1])t.block(a,g+_*.36,.15+(f+1)*.3-.03,x,.3,.24,.4,0,3)}else if(h===8){t.sec(0);for(let _=0;_<=f;_++)l.keg(g+(_%2?.26:-.26),0,x+(_>1?.26:-.26),.17)}else if(h===9){let _=d%5,M=u<0?0:u===0?_?-1:1:_<4?1:-1;M?l.crane(g,x,2+f*.5,M,0,1.2):l.crane(g,x,2+f*.5,0,d<5?1:-1,1.35)}t.sec(0);for(let _=p;_<t.list.length;_++)t.list[_].cell=d});let c=t.list;for(;c.length;){let h=new Set(lo(ao(c),c.map(()=>!0)));if(!h.size)break;c=c.filter((f,u)=>!h.has(u))}return c}function Sr(n,t=!0){let e=zn(n.item),i={custom:!0,key:"",code:Ua(n),cfg:n,parts:go(n),look:n.look,item:n.item,ranks:[3,3,3],scale:Zi(e,3)/8,shots:99};if(t&&i.parts.length){let s;for(let r=0;r<4&&(s=mo(i,.95,!0))>13;r++)i.scale=Math.max(.25,i.scale*Math.max(.5,11/s));i.shots=Math.max(5,Math.min(20,s+3))}return i}function Fa(n=Math.random,t=60,e=Da){let i=r=>n()*r|0,s;do{if(s={look:i(In.length),pal:i(La.length),item:i(30),cells:Array.from({length:10},(r,o)=>n()<(o<5?.85:.5)?[o<5?1+i(6):[7,8,7,4,5,6][i(6)],o<5?1+i(3):i(2),i(6)]:[0,0,0])},n()<.6)for(let r=0;r<2;r++)s.cells[4-r]=s.cells[r].slice(),s.cells[9-r]=s.cells[5+r].slice();if(n()<.45){let r=i(5);s.cells[r][0]&&(s.cells[5+r]=[9,i(3),0])}}while(go(s).length>e||go(s).length<t);return s}var kf={look:0,pal:0,item:5,cells:[[2,2,1],[7,2,1],[1,3,3],[7,2,1],[2,2,1],[8,0,0],[0,0,0],[6,0,5],[0,0,0],[8,0,0]]};var Ky=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},cm=9,Vf=.1,_h=[3,6,10];function hm(n,t){let e=Ky(n*7919+t*104729),i=Math.min(150,55+t*9),s=Sr(Fa(e,i,i+70),!1);s.custom=!1,s.code="",s.scale*=1+Math.min(.6,(t-1)*.05);let r=mo(s,.88,!0);return r>12&&(s.scale*=Math.max(.5,9/r),r=mo(s,.88,!0)),s.give=Math.max(3,Math.round(Math.min(14,r)*Math.max(.72,1.45-t*.045))+(t<3?1:0)),s}var Hn=[["\u041F\u0435\u0440\u0448\u0438\u0439 \u043E\u0431\u0432\u0430\u043B","\u0421\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u043F\u0435\u0440\u0448\u0443 \u0441\u043F\u043E\u0440\u0443\u0434\u0443","won",1,40],["\u041C\u0430\u043D\u0434\u0440\u0456\u0432\u043D\u0438\u043A","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C 5 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",5,100],["\u0417\u043D\u0430\u0432\u0435\u0446\u044C \u043E\u043F\u043E\u0440","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C 10 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",10,200],["\u041C\u0430\u0439\u0441\u0442\u0435\u0440 \u043E\u0431\u0432\u0430\u043B\u0443","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C 15 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",15,500],["\u0417\u043E\u0440\u044F\u043D\u0438\u0439","\u0417\u0431\u0435\u0440\u0456\u0442\u044C 15 \u0437\u0456\u0440\u043E\u043A","stars",15,150],["\u0421\u0443\u0437\u0456\u0440\u2019\u044F","\u0417\u0431\u0435\u0440\u0456\u0442\u044C 45 \u0437\u0456\u0440\u043E\u043A","stars",45,800],["\u0421\u0442\u0430\u0440\u0430\u043D\u043D\u0438\u0439","\u0412\u0438\u043A\u043E\u043D\u0430\u0439\u0442\u0435 15 \u0437\u0430\u0432\u0434\u0430\u043D\u044C","goals",15,250],["\u0411\u0435\u0437\u0434\u043E\u0433\u0430\u043D\u043D\u0438\u0439","\u0412\u0438\u043A\u043E\u043D\u0430\u0439\u0442\u0435 45 \u0437\u0430\u0432\u0434\u0430\u043D\u044C","goals",45,1e3],["\u041F\u0456\u0440\u043E\u0442\u0435\u0445\u043D\u0456\u043A","\u041F\u0456\u0434\u0456\u0440\u0432\u0456\u0442\u044C 25 \u0431\u0430\u0440\u0438\u043B","booms",25,120],["\u0413\u0440\u043E\u043C\u043E\u0432\u0435\u0440\u0436\u0435\u0446\u044C","\u041F\u0456\u0434\u0456\u0440\u0432\u0456\u0442\u044C 150 \u0431\u0430\u0440\u0438\u043B","booms",150,400],["\u041B\u0430\u043D\u0446\u044E\u0433\u043E\u0432\u0430 \u0441\u043F\u0440\u0430\u0432\u0430","4 \u0431\u0430\u0440\u0438\u043B\u0430 \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C","bigBoom",4,250],["\u041B\u0430\u0432\u0438\u043D\u043E\u0432\u0438\u0439","100 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043E\u0434\u043D\u0438\u043C \u043E\u0431\u0432\u0430\u043B\u043E\u043C","chain",100,300],["\u0422\u0438\u0441\u044F\u0447\u0430","\u0417\u0432\u0430\u043B\u0456\u0442\u044C 1000 \u0434\u0435\u0442\u0430\u043B\u0435\u0439","fell",1e3,150],["\u0413\u043E\u0440\u0430 \u0443\u043B\u0430\u043C\u043A\u0456\u0432","\u0417\u0432\u0430\u043B\u0456\u0442\u044C 10000 \u0434\u0435\u0442\u0430\u043B\u0435\u0439","fell",1e4,900],["\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439","20 \u043C\u043E\u0433\u0443\u0442\u043D\u0456\u0445 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432","mega",20,200],["\u0421\u0456\u043C \u0434\u043D\u0456\u0432","\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F 7 \u0434\u043D\u0456\u0432 \u043F\u043E\u0441\u043F\u0456\u043B\u044C","streak",7,500],["\u0412\u0438\u0442\u0440\u0438\u0432\u0430\u043B\u0438\u0439","6 \u0441\u043F\u043E\u0440\u0443\u0434 \u0443 \xAB\u041B\u0430\u0432\u0438\u043D\u0456\xBB","run",6,300],["\u041D\u0435\u0432\u043F\u0438\u043D\u043D\u0438\u0439","12 \u0441\u043F\u043E\u0440\u0443\u0434 \u0443 \xAB\u041B\u0430\u0432\u0438\u043D\u0456\xBB","run",12,900],["\u0417\u043E\u0434\u0447\u0438\u0439","\u0417\u0456\u0433\u0440\u0430\u0439\u0442\u0435 \u0443 \u0441\u0432\u043E\u044E \u0441\u043F\u043E\u0440\u0443\u0434\u0443","built",1,80],["\u0427\u0435\u043F\u0443\u0440\u0443\u043D","\u041A\u0443\u043F\u0456\u0442\u044C 5 \u0441\u043B\u0456\u0434\u0456\u0432 \u0430\u0431\u043E \u0444\u0430\u0440\u0431","wear",5,250],["\u0417\u0430 \u043E\u0431\u0440\u0456\u0439","\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u0443\u0441\u0456 20 \u043B\u043E\u043A\u0430\u0446\u0456\u0439","loc",20,800],["\u0427\u0430\u043A\u043B\u0443\u043D","\u0417\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C 20 \u043E\u0441\u043E\u0431\u043B\u0438\u0432\u0438\u0445 \u0441\u043D\u0430\u0440\u044F\u0434\u0456\u0432","spec",20,300],["\u0412\u0430\u0436\u043A\u043E\u0432\u0430\u0433\u043E\u0432\u0438\u043A","\u0421\u043A\u0438\u043D\u044C\u0442\u0435 15 \u0432\u0430\u0436\u043A\u0456\u0432 \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0438","smash",15,300],["\u041A\u043C\u0456\u0442\u043B\u0438\u0432\u0438\u0439","\u0420\u043E\u0437\u0432\u2019\u044F\u0436\u0456\u0442\u044C 10 \u0433\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043E\u043A","puz",10,300],["\u0406\u043D\u0436\u0435\u043D\u0435\u0440","\u0420\u043E\u0437\u0432\u2019\u044F\u0436\u0456\u0442\u044C \u0443\u0441\u0456 35 \u0433\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043E\u043A","puz",35,1500]];var Nn=[["1d3n00002n00002h2e342e2h",1,71,[53]],["1325001n3e1n000000000000",1,66,[49]],["134e005v3c5v000000340000",1,77,[58]],["10543x3v00000061002f0000",1,62,[75]],["1h00001n3j1n000000000000",1,61,[55]],["1j55001b1x1b00003h643h00",1,95,[88]],["111k00004w00003700000037",2,74,[0,5]],["1f4i003d3m3d000061006a00",1,57,[60]],["122l00001u00001g0000001g",2,69,[1,2]],["1j5c00002u00000g2700270g",2,64,[1,2]],["181h5d5b0d5b5d00281h286a",1,54,[88]],["110j1e0w0000000007000000",2,51,[24,27]],["1b2g0u001d000u000h4h0h65",1,93,[84]],["191600004w00002700680027",2,52,[6,8]],["1j36000v2w0v000000000000",3,76,[9,12,0]],["1g0c00003j00004h2860284h",2,87,[24,41]],["110e0f005o000f163h693h62",1,90,[63]],["1c2n000d5t0d000000000000",3,80,[5,10,7]],["132c2d5d3k5d2d005h075h00",2,90,[84,88]],["1h1k001d5w1d000000070000",3,73,[9,12,0]],["161b1m3d4b3d1m00651h0000",1,90,[90]],["1g194d4v3b4v4d000h000h00",2,92,[90,92]],["1b0r00002t00005h0805085h",3,84,[71,2,3]],["13530d002w000d6a00000000",3,75,[7,8,51]],["180c002v00003u0000580061",2,75,[28,68]],["164j00002t0000153h663h15",1,89,[74]],["194400005u00000004620400",3,83,[3,2,51]],["1d1b001e3b1e00483h4g3h48",2,85,[96,87]],["111200005u0000004g664g00",3,81,[1,2,59]],["160r005m5u5m000000006200",3,79,[10,11,63]],["1j1o3v5d005d3v6266000000",2,60,[91,62]],["1e5r4k0v000000360h3h0007",3,90,[82,2,3]],["1b0d5w003x000014252h0000",3,80,[90,6,8]],["122k000d4l0d000g6165000g",3,74,[77,5,6]],["1h0s005e000s4o0060000048",3,83,[80,75,21]]],um=.01,Gf=n=>Nn.filter(([,,t],e)=>(n[e]||0)>=t).length+2,fm=n=>40+8*n;var ce=(n,t)=>n+Math.random()*(t-n),Pi=new P,Oa=new Ct,vh=n=>n[Math.random()*n.length|0],yh=(n,t=.6)=>Oa.setHSL((n%1+1)%1,.95,t).getHex(),eM=n=>yh(n*.8),Ys=[{n:"\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0438\u0439",p:0,f:(n,t,e,i)=>{i>1&&n.add(t,Pi.set(0,.1,0),.06,.14,.5,i===5?11071220:15262424,.28)}},{n:"\u0406\u0441\u043A\u0440\u0438",p:150,f:(n,t)=>{for(let e=0;e<2;e++)n.add(t,Pi.set(ce(-.5,.5),ce(-.3,.6),ce(-.3,.5)),ce(.018,.036),0,ce(.3,.6),vh([16765024,16752688,16773296]),1,1,2.5)}},{n:"\u041B\u0438\u0441\u0442\u044F",p:300,f:(n,t)=>n.add(t,Pi.set(ce(-.5,.5),ce(-.1,.5),ce(-.3,.4)),ce(.035,.06),0,ce(.7,1.1),vh([9420874,14716976,14178348,15777856]),.7,1,1.4)},{n:"\u0411\u0443\u043B\u044C\u043A\u0438",p:450,f:(n,t)=>{Math.random()<.7&&n.add(t,Pi.set(ce(-.3,.3),ce(.1,.6),ce(-.2,.3)),ce(.03,.09),.03,ce(.6,1.1),vh([11071743,14207231,13172712]),.35,1,-.5)}},{n:"\u0425\u0443\u0440\u0442\u043E\u0432\u0438\u043D\u0430",p:600,f:(n,t)=>{n.add(t,Pi.set(ce(-.2,.2),.05,ce(-.1,.2)),.08,.2,.6,14677247,.4);for(let e=0;e<2;e++)n.add(t,Pi.set(ce(-.7,.7),ce(-.5,.5),ce(-.5,.5)),ce(.014,.03),0,ce(.5,.9),16777215,.9,1,.7)}},{n:"\u041F\u043E\u043B\u0443\u043C\u2019\u044F",p:900,f:(n,t)=>{n.add(t,Pi.set(ce(-.2,.2),ce(.1,.5),ce(-.1,.2)),.13,-.1,.34,vh([16747040,16756784,16734744]),.8,1),n.add(t,Pi.set(0,.3,0),.08,.22,.7,5915712,.3)}},{n:"\u0412\u0435\u0441\u0435\u043B\u043A\u0430",p:1300,burst:16,f:(n,t,e)=>{for(let i=0;i<2;i++)n.add(t,Pi.set(0,.02,0),.085,-.05,.75,eM(e+i*.03),.65,1)}},{n:"\u0424\u0435\u0454\u0440\u0432\u0435\u0440\u043A",p:2e3,burst:42,f:(n,t,e)=>{for(let i=0;i<2;i++)n.add(t,Pi.set(ce(-.9,.9),ce(-.6,.9),ce(-.6,.6)),ce(.018,.034),0,ce(.35,.7),yh(Math.random()),1,1,1.6)}}];function dm(n,t,e){let i=Ys[e].burst||0,s=Math.random();for(let r=0;r<i;r++){let o=Math.random()*6.283,a=ce(-1,1),l=Math.sqrt(1-a*a),c=e===7?3.6:2.4;n.add(t,Pi.set(Math.cos(o)*l*c,a*c+1,Math.sin(o)*l*c),ce(.022,.036),0,ce(.5,.95),e===7?yh(s+r%3*.12,.62):yh(r/i),1,1,3)}}var Ba=[{n:"\u0420\u0456\u0434\u043D\u0430",p:0},{n:"\u0412\u0438\u0448\u043D\u044F",p:200,c:10231864},{n:"\u0421\u043C\u0430\u0440\u0430\u0433\u0434",p:300,c:1212506},{n:"\u041D\u0456\u0447",p:400,c:2371694},{n:"\u041F\u0435\u0440\u043B\u0438\u043D\u0430",p:700,c:15261936,g:.35},{n:"\u0420\u043E\u0436\u0435\u0432\u0430",p:900,c:15231644},{n:"\u0417\u043E\u043B\u043E\u0442\u043E",p:1800,c:15771680,g:1},{n:"\u041C\u0456\u043D\u043B\u0438\u0432\u0430",p:3e3,c:16777215,g:2}];function ka(n,t){let e=Ba[n];Oa.set(e.c||0),de.uPaint.value.set(Oa.r,Oa.g,Oa.b,e.c===void 0||t?0:.86),de.uGilt.value=t?0:e.g||0}var X=n=>document.getElementById(n),bm="obval.save.v1",$e=(n,t,e)=>n<t?t:n>e?e:n,di=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),ot=(n,t)=>n+Math.random()*(t-n),Ch='<svg class="star" viewBox="0 0 24 24"><path d="m12 2.500 2.900 6.100 6.700.800-4.900 4.600 1.300 6.600L12 17.300l-6 3.300 1.300-6.600-4.900-4.600 6.700-.8z"/></svg>'.replace(/00\b/g,""),Oe=(n,t,e,i)=>{let s=n%10,r=n%100;return s===1&&r!==11?t:s>1&&s<5&&(r<12||r>14)?e:i},C={coins:0,buy:{},model:0,loc:0,open:0,best:[],sound:!0,seen:0,board:null,goals:[],day:null,streak:null,boom:0,music:!0,megaSeen:0,trail:0,paint:0,own:[1,1],mine:"",charge:0,arm:!0,stat:{},medals:0,run:null,runBest:0,puz:[],mv:1};function nM(){let n;try{n=JSON.parse(localStorage.getItem(bm))}catch{}if(!n||typeof n!="object")return;let t=(i,s,r)=>$e(Math.floor(+i)||0,s,r);if(C.coins=t(n.coins,0,1e7),n.buy&&typeof n.buy=="object")for(let i=1;i<=12;i++)Array.isArray(n.buy[i])&&n.buy[i].length===3&&(C.buy[i]=n.buy[i].map(s=>t(s,0,6)));C.open=t(Math.max(+n.open||0,Array.isArray(n.best)?n.best.reduce((i,s,r)=>s?r+1:i,0):0),0,In.length-1),C.loc=t(n.loc,0,C.open),C.model=t(n.model,0,29),zn(C.model)>ms(C.buy)&&(C.model=0),C.best=Array.isArray(n.best)?In.map((i,s)=>n.best[s]&&typeof n.best[s]=="object"?{s:t(n.best[s].s,0,3),f:t(n.best[s].f,0,100)}:null):[],C.sound=n.sound!==!1,C.seen=t(n.seen,0,9),C.board=n.board&&n.board.loc===C.loc&&Array.isArray(n.board.hp)?n.board:null,C.goals=In.map((i,s)=>t(n.goals&&n.goals[s],0,7)),C.boom=t(n.boom,0,1),C.music=n.music!==!1,C.mine=Mr(n.mine)?n.mine:"",C.charge=t(n.charge,0,Qn.need),C.megaSeen=t(n.megaSeen,0,1),C.specSeen=t(n.specSeen,0,1),C.medals=t(n.medals,0,2**Hn.length-1),C.runBest=t(n.runBest,0,999),C.puz=Nn.map((i,s)=>t(n.puz&&n.puz[s],0,100));for(let i of["booms","fell","chain","bigBoom","mega","built","streak","smash","spec"])C.stat[i]=t(n.stat&&n.stat[i],0,1e7);n.run&&typeof n.run=="object"&&(C.run={seed:t(n.run.seed,1,1e6),k:t(n.run.k,1,999),stock:t(n.run.stock,0,99),score:t(n.run.score,0,1e6)}),C.own=[0,1].map(i=>t(n.own&&n.own[i],0,255)|1),C.trail=t(n.trail,0,7),C.paint=t(n.paint,0,7),C.own[0]>>C.trail&1||(C.trail=0),C.own[1]>>C.paint&1||(C.paint=0);let e=/^\d{4}-\d\d-\d\d$/;if(n.day&&e.test(n.day.k)&&(C.day={k:n.day.k,f:t(n.day.f,0,100),s:t(n.day.s,0,3)}),n.streak&&e.test(n.streak.last)&&(C.streak={n:t(n.streak.n,0,9999),last:n.streak.last}),!n.mv)for(let i=19;i<Hn.length;i++)ld(Hn[i][2])<Hn[i][3]&&(C.medals&=~(1<<i))}function hn(){nt&&!$&&(C.board=nt.left?{loc:C.loc,hp:nt.hp.slice(),shots:nt.shots,fell:nt.fell,broke:nt.broke,chain:nt.chain,booms:nt.booms,top:nt.top}:null);try{localStorage.setItem(bm,JSON.stringify(C))}catch{}}var nn;try{nn=new th({canvas:X("c"),antialias:!0,powerPreference:"high-performance"})}catch(n){throw X("msg").textContent="\u0426\u0435\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0437\u043C\u0456\u0433 \u0443\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 3D. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443 \u0430\u0431\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0439\u0442\u0435 \u0433\u0440\u0443 \u0432 Chrome.",n}nn.toneMapping=aa;nn.toneMappingExposure=1.02;nn.shadowMap.enabled=!0;nn.shadowMap.type=ir;nn.shadowMap.autoUpdate=!1;var mi=new Go,qe=new bn(50,.5,.3,320),Fe=new ch(mi),Ot=new fh(mi),Ee=new dh(mi),Th=new ph(mi),Hf=cr(!1,!0),cn=new na(16756832,0,7,1.6);mi.add(cn);var Zf=[[2,2048,1],[1.6,1024,1],[1.3,1024,.8],[1.1,512,.6],[.9,512,.45],[.75,0,.3]],On=0,qa=!1,Wf=0,Xf=0,Va=0;function Ya(n,t){On=$e(n,0,Zf.length-1);let[e,i,s]=Zf[On];if(Fe.detail(s),nn.setPixelRatio(Math.min(e,devicePixelRatio||1)),nn.shadowMap.enabled=i>0,Fe.sun&&(Fe.sun.castShadow=i>0,i&&Fe.sun.shadow.mapSize.x!==i&&(Fe.sun.shadow.mapSize.set(i,i),Fe.sun.shadow.map&&(Fe.sun.shadow.map.dispose(),Fe.sun.shadow.map=null))),nn.shadowMap.needsUpdate=!0,Ot.lim=On>2?.6:1,t)try{localStorage.setItem("obval.q2",On)}catch{}jf()}function jf(){let n=innerWidth,t=innerHeight;nn.setSize(n,t,!1),qe.aspect=n/t;let e=3.42/13.9;qe.fov=$e(2*Math.atan(e/qe.aspect)*180/Math.PI,33,58),qe.updateProjectionMatrix()}var $=null,vo=[],nt=null,Qt=null,_n=null,yo=null,ae="title",Wn=0,ge=-1,Ae=new P,Xt=null,Ga=0,Tr=!1,Di=0,Pe=0,Un=0,Tn=!1,Ha=[];var Ft={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1,shop:0,punch:0},xs=new P,za=new P,pm=new P,mm=new P,Ve=0,iM={1:'<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.5 4 12 6.5 14.500 4M9.500 20l2.5-2.5 2.5 2.5"/>',2:'<path d="M3 9h8v6H3zM11 7.5 21 12l-10 4.5zM14 9l1 5M17 10.300l.6 3"/>',3:'<circle cx="8.500" cy="15.500" r="5"/><path d="M12.500 11 20 3.500M14.500 14.500 20.500 8.500M9 9.500 14.500 4"/>',0:'<path d="M12 3l2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z"/>'},wm=()=>!$&&C.open>=uf,Qf=()=>!$&&!Ve&&C.arm&&C.charge>=Qn.need,Mo=()=>$?$.item:C.model,br=()=>zn(Mo()),$a=()=>$?$.ranks:hr(C.buy,br()),xo=(n,t)=>n>0?vo.push({t:n,fn:t}):t(),ei=[];function Ni(n){Qt&&(mi.remove(Qt.group),Qt.dispose()),Qt=G0(n,Hf),Qt.id=n,Qt.group.position.set(0,Fe.ground(0,ui)-.01,ui),Qt.group.scale.setScalar(n===9?.9:1.12),Qt.group.rotation.y=-.08,mi.add(Qt.group),ka(ei[1]??C.paint,n<5),_n&&(mi.remove(_n),_n.geometry.dispose()),yo=vf(n,Hf),yo.scale.setScalar(.92),Qt.socket.add(yo),_n=vf(n,Hf),_n.visible=!1,_n.scale.setScalar(1.2),Xt&&(Xt=null),mi.add(_n),Qt.ammo=_n,Qt.t=9,nn.shadowMap.needsUpdate=!0}function Ao(n,t,e){Ve=0,Tn=!1,Xt=null,ge=-1,Ha=[],Tr=!1,Di=0,vo=[],Fe.build(t),Ya(On),nt=Sa(n,$?0:C.loc,e),Ot.load(n,Fe),Ee.clear(),X("pops").textContent="",Qt&&(Qt.group.position.y=Fe.ground(0,ui)-.01),If(gs[t].fly==="rain"?"rain":gs[t].sea?"sea":gs[t].fall?"fall":"wind"),om(t)}function ja(){let n=nt.parts,t=n.map((e,i)=>i).filter(e=>nt.hp[e]>0&&n[e].p[1]<1.4&&!n[e].boom).sort((e,i)=>n[i].p[2]-Math.abs(n[i].p[0])*.4-(n[e].p[2]-Math.abs(n[e].p[0])*.4));Ar(t[0]??nd(Ae)),nn.shadowMap.needsUpdate=!0,vs(),hn()}function Kf(n){let t=Mr(n);return t?($=Sr(t),$.parts.length?($.friend=n!==C.mine,Ao($.parts,$.look,$.scale),Ni($.item),ja(),!0):($=null,!1)):!1}var Ye=null;function Tm(){C.run={...Ye},$=hm(Ye.seed,Ye.k),$.run=!0,Ye.stock+=$.give,$.shots=Ye.stock,Ao($.parts,$.look,$.scale),nt.auto=!0,nt.crumbs=Vf,Ni($.item),ja(),hn()}function td(n){Ye=!n&&C.run?{...C.run}:{seed:1+Math.random()*1e6|0,k:1,stock:cm,score:0},Tm()}function Am(){if(!$||!$.run||!Tn)return;if(ae!=="play")return setTimeout(Am,400);Ye.score+=nt.parts.length,Ye.stock=$.shots-nt.shots,Ye.k++;let n=Ye.stock;Tm(),An(`\u0421\u043F\u043E\u0440\u0443\u0434\u0430 ${Ye.k}: +${$.give} ${Oe($.give,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}`),mh(Math.min(2,n>>2))}var wh=0;function Qa(n,t){let[e,i,s,r]=Nn[n];$=Sr(Mr(e),!1),$.custom=!1,$.puz=n,$.goal=s,$.shots=i,Ao($.parts,$.look,um),nt.pure=!0,nt.auto=!1,Ni($.item),ja(),t&&(Ar(r[0]),An("\u041F\u043E\u0447\u043D\u0456\u0442\u044C \u0437\u0432\u0456\u0434\u0441\u0438"))}var wr=()=>Nn.filter((n,t)=>(C.puz[t]||0)>=n[2]).length,sM=()=>{let n=Gf(C.puz);for(let t=0;t<Nn.length;t++)if((C.puz[t]||0)<Nn[t][2]&&t<=n)return t;return 0};function rM(){let n=Gf(C.puz);X("pzN").textContent=`${wr()} \u0437 ${Nn.length}`,X("pzL").textContent="",Nn.forEach((t,e)=>{let i=document.createElement("button"),s=(C.puz[e]||0)>=t[2];i.innerHTML=`${e+1}<small>${"\u25CF".repeat(t[1])}</small>`,i.className=s?"ok":$&&$.puz===e?"sel":"",i.disabled=e>n,i.setAttribute("aria-label",`\u0413\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043A\u0430 ${e+1}, ${s?"\u0440\u043E\u0437\u0432\u2019\u044F\u0437\u0430\u043D\u0430":e>n?"\u0437\u0430\u043A\u0440\u0438\u0442\u0430":"\u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0430"}`),i.onclick=()=>{wh=0,Qa(e),he("play")},X("pzL").append(i)})}function oM(){let n=$.puz,t=Math.floor((1-nt.left/nt.parts.length)*100+1e-6),e=t>=$.goal,i=(C.puz[n]||0)>=$.goal,s=wr();C.puz[n]=Math.max(C.puz[n]||0,t);let r=0;e&&!i&&(r=fm(n),C.coins+=r),wh=e?0:wh+1,hn(),he("win"),Ro(),X("winS").innerHTML="",e&&mh(2);let o=e&&wr()===Nn.length;X("winH").textContent=o&&s<Nn.length?"\u0423\u0441\u0456 \u0433\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043A\u0438 \u0440\u043E\u0437\u0432\u2019\u044F\u0437\u0430\u043D\u043E!":e?"\u0420\u043E\u0437\u0432\u2019\u044F\u0437\u0430\u043D\u043E!":"\u0429\u0435 \u043D\u0456",X("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${t}%, \u0442\u0440\u0435\u0431\u0430 ${$.goal}%.`+(r?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${r}.`:"")+(e?"":t>$.goal-12?" \u0417\u043E\u0432\u0441\u0456\u043C \u0431\u043B\u0438\u0437\u044C\u043A\u043E: \u0441\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0456\u043D\u0448\u0443 \u043F\u0435\u0440\u0448\u0443 \u0434\u0435\u0442\u0430\u043B\u044C.":" \u041E\u0433\u043B\u044F\u043D\u044C\u0442\u0435 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0437 \u0431\u043E\u043A\u0456\u0432: \u0441\u043B\u0430\u0431\u043A\u0435 \u043C\u0456\u0441\u0446\u0435 \u043D\u0435 \u0437\u0430\u0432\u0436\u0434\u0438 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443."),X("winG").textContent="",X("wNext").textContent=e?"\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0430":"\u0414\u043E \u0441\u043F\u0438\u0441\u043A\u0443",X("share").hidden=e||wh<2,X("share").textContent="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u043F\u0435\u0440\u0448\u0438\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B"}var Em=()=>$.puz!==void 0?Qa($.puz):$.run?td(!0):$.custom?Kf($.code):ed();function ed(){$=am(yr()),Ao($.parts,$.look,$.scale),Ni($.item),ja()}function es(n,t){$=null,C.loc=n,t&&(C.board=null);let e=V0(n);Ao(e,n);let i=C.board;if(i&&i.loc===n&&i.hp.length===e.length){i.hp.forEach((s,r)=>{s=$e(Math.floor(+s)||0,0,nt.max[r]),nt.hp[r]=s,s?s<nt.max[r]&&Ot.damage(r,1-s/nt.max[r]):(Ot.hideNow(r),nt.left--)}),nt.shots=+i.shots||0,nt.fell=+i.fell||0,nt.broke=+i.broke||0;for(let s of["chain","booms","top"])nt[s]=+i[s]||0;if(!nt.left){es(n,!0);return}}ja(),wm()&&!C.specSeen&&C.coins>=Hs(1,n)&&(C.specSeen=1,setTimeout(()=>An("\u041D\u043E\u0432\u0435: \u043E\u0441\u043E\u0431\u043B\u0438\u0432\u0456 \u0441\u043D\u0430\u0440\u044F\u0434\u0438 \u0437\u0430 \u043C\u043E\u043D\u0435\u0442\u0438, \u043A\u043D\u043E\u043F\u043A\u0430 \u0456\u0437 \u0437\u0456\u0440\u043A\u043E\u044E"),900))}function nd(n){let t=-1,e=1e9;return nt.parts.forEach((i,s)=>{if(nt.hp[s]<=0)return;let r=(i.p[0]-n.x)**2+(i.p[1]-n.y)**2*.8+(i.p[2]-n.z)**2*.6;r<e&&(e=r,t=s)}),t}function Ar(n,t){if(ge=n,n>=0){let e=Ot.P[n];if(t)Ae.copy(t);else{Ae.copy(e.p);let i=qe.position.clone().sub(e.p).normalize(),s=Ot.pick(e.p.clone().addScaledVector(i,6),i.negate());s&&s.i===n&&Ae.copy(s.at)}}Eo()}function Eo(){for(let t of Ha)Ot.P[t].live&&Ot.hot(t,0);Ha=[];let n=0;if(ge>=0&&nt.hp[ge]>0){let t;if(Ve){let e=ff(nt,ge,[Ae.x,Ae.y,Ae.z],br(),$a(),!1,Ve);t=[...new Set(e.broken.map(i=>i[0]).concat(e.fallen))].filter(i=>i!==ge)}else t=ba(nt,ge);n=t.length;for(let e of t)Ot.hot(e,.75);Ot.hot(ge,.45),Ha=t.concat(ge)}nt.next=n,Ih()}function Ih(n){let t=X("tip");if(n){t.className="",t.textContent=n;return}if(!nt||Tn){t.textContent="";return}let e=nt.next||0;t.className=e?"hot":"";let i=ge>=0?Math.ceil(nt.hp[ge]/(Zi(br(),$a()[0])*(Qf()?Qn.power:1))):0;if(nt.pure){if(ge<0){t.textContent="\u0422\u0443\u0442 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443.";return}let r=Math.floor((1-(nt.left-1-e)/nt.parts.length)*100+1e-6);t.className=r>=$.goal?"hot":"",t.textContent=`\u0426\u0435\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B: ${e+1} ${Oe(e+1,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}, \u0440\u0430\u0437\u043E\u043C ${r}%`;return}let s=ge>=0&&nt.parts[ge].boom;t.textContent=Ve&&ge>=0?`${fr[Ve].n}: ${["","\u043C\u0456\u0446\u043D\u0456\u0441\u0442\u044C \u0434\u043E\u0432\u043A\u043E\u043B\u0430 \u0432\u0434\u0432\u0456\u0447\u0456 \u043C\u0435\u043D\u0448\u0430","\u043F\u0440\u043E\u0431\u0438\u0432\u0430\u0454 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u043D\u0430\u0441\u043A\u0440\u0456\u0437\u044C","\u043F\u0430\u0434\u0430\u0454 \u0437\u0433\u043E\u0440\u0438 \u0439 \u0442\u0440\u043E\u0449\u0438\u0442\u044C \u0441\u0442\u043E\u0432\u043F\u043E\u043C"][Ve]}`+(e?`, ${e+1} ${Oe(e+1,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`:""):ge>=0&&nt.parts[ge].heavy?"\u0412\u0430\u0436\u043E\u043A \u0440\u043E\u0437\u0442\u0440\u043E\u0449\u0438\u0442\u044C \u0443\u0441\u0435 \u043F\u0456\u0434 \u0441\u043E\u0431\u043E\u044E"+(e?`: \u0449\u0435 ${e} ${Oe(e,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`:""):s?e?`\u0406\u0441\u043A\u0440\u0438\u0441\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u043E \u0437\u0430\u0431\u0435\u0440\u0435 \u0449\u0435 ${e} ${Oe(e,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`:"\u0406\u0441\u043A\u0440\u0438\u0441\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u043E \u0440\u043E\u0437\u043A\u0438\u0434\u0430\u0454 \u0432\u0441\u0435 \u043F\u043E\u0440\u0443\u0447":!C.boom&&C.seen>1&&nt.parts.some((r,o)=>r.boom&&nt.hp[o]>0)&&!e?"\u0412\u043B\u0443\u0447\u0442\u0435 \u0432 \u0436\u043E\u0432\u0442\u043E\u0433\u0430\u0440\u044F\u0447\u0435 \u0431\u0430\u0440\u0438\u043B\u043E: \u0432\u043E\u043D\u043E \u0456\u0441\u043A\u0440\u0438\u0441\u0442\u0435":e?`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443: ${e} ${Oe(e,"\u0434\u0435\u0442\u0430\u043B\u044C \u0443\u043F\u0430\u0434\u0435","\u0434\u0435\u0442\u0430\u043B\u0456 \u0432\u043F\u0430\u0434\u0443\u0442\u044C","\u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0443\u043F\u0430\u0434\u0435")} \u0441\u043B\u0456\u0434\u043E\u043C`:ge<0?"\u0422\u0443\u0442 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443.":C.seen<2?"\u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0439 \u0442\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438\xBB":i>1?`\u041C\u0456\u0446\u043D\u0456\u0441\u0442\u044C: \u0449\u0435 ${i} ${Oe(i,"\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u044C")}`:""}function vs(){let n=$?1-nt.left/nt.parts.length:wa(nt),t=$?$.puz!==void 0?[0,0,$.goal/100]:$.run?[0,0,1-Vf]:Nf:[0,...Ta[C.loc]],e=$?1:1.12*t[2];X("num").textContent=$?$.puz!==void 0?`\u0413\u043E\u043B\u043E\u0432\u043E\u043B\u043E\u043C\u043A\u0430 ${$.puz+1} \u0437 ${Nn.length}`:$.run?"\u041B\u0430\u0432\u0438\u043D\u0430":$.custom?"\u0421\u0432\u043E\u044F \u0441\u043F\u043E\u0440\u0443\u0434\u0430":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F":`\u041B\u043E\u043A\u0430\u0446\u0456\u044F ${C.loc+1} \u0437 ${In.length}`,X("name").textContent=$?$.puz!==void 0?`\u0417\u0432\u0430\u043B\u0456\u0442\u044C ${$.goal}%`:$.run?`\u0421\u043F\u043E\u0440\u0443\u0434\u0430 ${Ye.k}`:$.custom?$.friend?"\u0412\u0456\u0434 \u0434\u0440\u0443\u0433\u0430":"\u041C\u043E\u044F \u0441\u043F\u043E\u0440\u0443\u0434\u0430":id($.key):In[C.loc],X("bar").firstElementChild.style.transform=`scaleX(${Math.min(1,n/e)})`,["s1","s2","s3"].forEach((r,o)=>{let a=X(r);a.innerHTML||(a.innerHTML=Ch),a.hidden=!t[o],a.style.left=t[o]/e*100+"%",a.className=n>=t[o]-1e-6?"on":""}),X("cnt").textContent=$?`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${Math.floor(n*100)}%`+($.run?` \xB7 \u0440\u0435\u043A\u043E\u0440\u0434 ${C.runBest}`:""):`\u041E\u0431\u0432\u0430\u043B\u043E\u043C ${Math.round(n*100)}% \xB7 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C ${nt.left}`,X("shopB").hidden=!!$,X("left").hidden=!$,$&&(X("leftN").textContent=`${$.shots-nt.shots} \u0437 ${$.shots}`),X("coins").textContent="\u25C8 "+C.coins,X("shopB").classList.toggle("can",aM());{let r=X("spec");r.hidden=!wm(),r.className=Ve?"on":"",r.innerHTML=`<svg viewBox="0 0 24 24">${iM[Ve]}</svg>`+(Ve?`<span>${fr[Ve].n}<small>\u25C8 ${Hs(Ve,C.loc)}</small></span>`:"")}X("fire").textContent=Qf()?"\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439!":"\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438";let i=Math.min(1,C.charge/Qn.need),s=X("mega");s.hidden=!!$,s.style.setProperty("--c",i*100+"%"),s.className="ico"+(i>=1?C.arm?" rdy":" off":""),X("snd").className="ico"+(C.sound?C.music?" mus":"":" off")}var id=n=>{let[t,e,i]=n.split("-").map(Number);return new Date(t,e-1,i,12).toLocaleDateString("uk-UA",{day:"numeric",month:"long"})},sd=()=>C.streak&&(C.streak.last===yr()||C.streak.last===Lf(yr()))?C.streak.n:0,aM=()=>{let n=ms(C.buy);return hr(C.buy,n).some(e=>e<6&&Ma(n,e)<=C.coins)};function Mh(n,t,e){let i=t.clone().project(qe),s=document.createElement("b"),r=X("pops").getBoundingClientRect().left||X("ui").getBoundingClientRect().left;s.textContent=n,s.className=e||"",[...X("pops").children].forEach(l=>{l.className==="big"==(e==="big")&&l.remove()}),X("pops").append(s);let o=(i.x+1)/2*innerWidth-r,a=(1-i.y)/2*innerHeight;s.style.left=$e(o-s.offsetWidth/2,8,X("ui").clientWidth-s.offsetWidth-8)+"px",s.style.top=$e(a-20,130,innerHeight-220)+"px",setTimeout(()=>s.remove(),1800)}var gm;function An(n){let t=X("toast");t.textContent=n,t.classList.add("on"),clearTimeout(gm),gm=setTimeout(()=>t.classList.remove("on"),2200)}function he(n){n!=="play"&&(X("pops").textContent=""),ae=n,Ka.visible=n==="build";for(let t of["play","title","shop","maps","win","build","medals","puzz"])X(t).hidden=t!==n;X("ui").hidden=!1,Tr=!1,ei=[],Qt&&ka(C.paint,Mo()<5),n==="shop"?(Wn=C.model,ad(0)):Qt&&Qt.id!==Mo()&&Ni(Mo()),n==="maps"&&uM(),n==="build"&&cd(),n==="medals"&&dM(),n==="puzz"&&rM(),n==="title"&&Pm(),n==="play"&&(vs(),Eo()),n!=="play"&&n!=="title"&&ts(),Ah()}var ze={x:0,y:0,f:1,tx:0,ty:0,tf:1};function Ah(){let n=["shop","maps","win","build","medals","puzz"].includes(ae)?X(ae):null;if(ze.tx=ze.ty=0,ze.tf=1,!n)return;let t=innerWidth,e=innerHeight,i=n.getBoundingClientRect(),s=e-n.offsetHeight;i.width>t*.8?(ze.ty=(e-s)/2,ze.tf=Math.max(.16,s/e)):i.left>t*.3&&(ze.tx=(t-i.left)/2)}var rd=0,xm=0,ns="play",od=n=>{ns=ae==="title"?"title":"play",he(n)};function lM(){[["trails",Ys,0],["paints",Ba,1]].forEach(([s,r,o])=>{let a=o?C.paint:C.trail,l=ei[o]??a;X(s).children.length||r.forEach((c,h)=>{let f=document.createElement("button");f.onclick=()=>{let u=C.own[o]>>h&1;ei=[],u?(C[o?"paint":"trail"]=h,hn()):ei[o]=h,o&&ka(ei[1]??C.paint,Qt.id<5),To()},X(s).append(f)}),[...X(s).children].forEach((c,h)=>{let f=C.own[o]>>h&1;c.className=(h===l?"sel ":"")+(h===a?"use":""),c.innerHTML=`${r[h].n}<small>${f?h===a?"\u0443 \u0433\u0440\u0456":"\u0432\u0430\u0448":"\u25C8 "+r[h].p}</small>`})});let n=ei[1]!==void 0?1:0,t=ei[n],e=t===void 0?null:(n?Ba:Ys)[t],i=X("buyW");i.hidden=!e,e&&(i.disabled=e.p>C.coins,i.textContent=e.p>C.coins?`\u0411\u0440\u0430\u043A\u0443\u0454 \u25C8 ${e.p-C.coins}`:`\u041A\u0443\u043F\u0438\u0442\u0438 \u0437\u0430 \u25C8 ${e.p}`),X("wearP").textContent=Qt.id<5?"\u0424\u0430\u0440\u0431\u0430 \u0434\u0456\u0454 \u043D\u0430 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0438 \u0432\u0456\u0434 \u0448\u043E\u0441\u0442\u043E\u0433\u043E: \u043B\u044E\u0434\u0435\u0439 \u043D\u0435 \u0444\u0430\u0440\u0431\u0443\u0454\u043C\u043E.":"\u0412\u0438\u0433\u043B\u044F\u0434 \u043D\u0435 \u0437\u043C\u0456\u043D\u044E\u0454 \u0441\u0438\u043B\u0438 \u0443\u0434\u0430\u0440\u0443."}X("buyW").onclick=()=>{let n=ei[1]!==void 0?1:0,t=ei[n],e=(n?Ba:Ys)[t];!e||e.p>C.coins||(C.coins-=e.p,C.own[n]|=1<<t,C[n?"paint":"trail"]=t,ei=[],Pa(),hn(),To(),Ro())};function ad(n){rd=n,ei=[],Qt&&ka(C.paint,Qt.id<5),X("tabA").className=n?"":"sel",X("tabB").className=n?"sel":"",X("guns").hidden=!!n,X("wear").hidden=!n,To(!0)}X("tabA").onclick=()=>ad(0);X("tabB").onclick=()=>ad(1);function To(n){if(X("sc").textContent="\u25C8 "+C.coins,rd){lM(),Ah();return}let t=ms(C.buy),e=zn(Wn),i=fo[Wn],s=e<=t;X("sc").textContent="\u25C8 "+C.coins,X("strip").children.length||fo.forEach((c,h)=>{let f=document.createElement("button");f.textContent=h+1,f.setAttribute("aria-label",fo[h].name),f.onclick=()=>{Wn=h,Ni(h),To()},X("strip").append(f)}),[...X("strip").children].forEach((c,h)=>{c.className=(h===Wn?"sel ":"")+(zn(h)>t?"lock ":"")+(h===C.model?"use":"")}),n&&X("strip").children[Wn].scrollIntoView({inline:"center",block:"nearest"}),X("mName").textContent=i.name,X("mInfo").textContent=`${i.era}, \u0440\u0430\u043D\u0433 ${e}. \u0421\u043D\u0430\u0440\u044F\u0434: ${i.payload[0].toLowerCase()+i.payload.slice(1)}.`,X("take").textContent=s?Wn===C.model?"\u0423\u0436\u0435 \u0432 \u0433\u0440\u0456":"\u0412\u0437\u044F\u0442\u0438 \u0432 \u0433\u0440\u0443":`\u0412\u0456\u0434\u043A\u0440\u0438\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0440\u0430\u043D\u0437\u0456 ${e}`,X("take").disabled=!s,X("take").hidden=Wn===C.model,Ah();let r=hr(C.buy,t),o=t===12&&r.every(c=>c>=6);if(X("upT").textContent=o?"\u0423\u0441\u0435 \u0432\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u0435\u043D\u043E \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.":t<12?`\u0417\u0430\u043F\u043E\u0432\u043D\u0456\u0442\u044C \u0443\u0441\u0456 \u0442\u0440\u0438, \u0449\u043E\u0431 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0440\u0430\u043D\u0433 ${t+1}: \xAB${fo[Ea(t+1)].name}\xBB`:"\u041E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0440\u0430\u043D\u0433: \u0443\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u044E\u0439\u0442\u0435 \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.",!X("ups").children.length)for(let c=0;c<3;c++){let h=document.createElement("button");h.className="up",X("ups").append(h),hM(h,()=>cM(c),170)}let a=Zi(t,r[0]),l=[["\u0406\u043C\u043F\u0443\u043B\u044C\u0441",`\u0421\u0438\u043B\u0430 \u0443\u0434\u0430\u0440\u0443 ${a}`],["\u041A\u0435\u0440\u043E\u0432\u0430\u043D\u0456\u0441\u0442\u044C",`\u0417\u0430\u0447\u0456\u043F\u0430\u0454 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: ${sh(t,a,r[1])}`],["\u0422\u0435\u043C\u043F",`\u041F\u043E\u043B\u0456\u0442 ${lh(t,r[2]).toFixed(1).replace(".",",")} \u0441`]];[...X("ups").children].forEach((c,h)=>{let f=Ma(t,r[h]),u=r[h]>=6;c.innerHTML=`<span>${l[h][0]} ${Array.from({length:6},(d,g)=>`<i class="${g<r[h]?"f":""}"></i>`).join("")}</span><small>${l[h][1]}</small><em>${u?"\u043C\u0430\u043A\u0441.":"\u25C8 "+f}</em>`,c.disabled=u||f>C.coins})}function cM(n){let t=ms(C.buy),e=hr(C.buy,t).slice(),i=Ma(t,e[n]);if(e[n]>=6||i>C.coins)return!1;C.coins-=i,e[n]++,C.buy[t]=e,Cf();let s=ms(C.buy);return s>t?(Pa(),C.model=Wn=Ea(s),Ni(Wn),An("\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u043E: "+fo[Wn].name),To(!0),hn(),!1):(br()<t&&(C.model=Wn=Ea(t),Ni(Wn)),hn(),To(),!0)}function hM(n,t,e){let i,s=()=>{clearInterval(i),i=0};n.addEventListener("pointerdown",()=>{if(s(),n.disabled)return;t();let r=0,o=de.uTime.value;i=setInterval(()=>{++r>3&&de.uTime.value-o>.45&&nn.info.render.frame-a>12&&!t()&&s()},e);let a=nn.info.render.frame});for(let r of["pointerup","pointercancel","pointerleave"])n.addEventListener(r,s),addEventListener(r,s,!0);n.addEventListener("click",r=>{r.detail===0&&t()})}function uM(){Cm("mapG",C.loc),X("mapT").textContent=`\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F: ${In[C.loc]}`,Pm(),X("list").textContent="",In.forEach((n,t)=>{let e=document.createElement("button"),i=gs[t],s=o=>"#"+o.toString(16).padStart(6,"0");e.disabled=t>C.open,e.className=t===C.loc&&!$?"cur":"",e.style.background=`linear-gradient(170deg,${s(i.top)} 0%,${s(i.fog)} 62%,${s(i.r1)} 63%,${s(i.g1)} 100%)`;let r=C.best[t]?C.best[t].s:0;e.innerHTML=`<span>${t+1}. ${n}</span><span class="stars">${[0,1,2].map(o=>`<span class="${o<r?"on":""}">${Ch}</span>`).join("")}<em>${t>C.open?"":Rm(C.goals[t])+"/3"}</em></span>`,e.onclick=()=>{(t!==C.loc||$)&&es(t,t!==C.loc),he("play")},X("list").append(e)}),X("again").hidden=!nt||!nt.shots,Fm()}var Rm=n=>(n&1)+(n>>1&1)+(n>>2&1);function fM(n){return n.n?`\u0421\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u0437\u0430 ${n.n} ${Oe(n.n,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}`:n.c?`\u0417\u0432\u0430\u043B\u0456\u0442\u044C ${n.c} ${Oe(n.c,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")} \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C`:n.b?`\u041F\u0456\u0434\u0456\u0440\u0432\u0456\u0442\u044C ${n.b} \u0431\u0430\u0440\u0438\u043B\u0430 \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C`:n.k>1?`\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0430\u043C\u0438 \u043D\u0435 \u0432\u0438\u0449\u0435 \u0440\u0430\u043D\u0433\u0443 ${n.k}`:"\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0430\u043C\u0438 \u043F\u0435\u0440\u0448\u043E\u0433\u043E \u0440\u0430\u043D\u0433\u0443"}function Cm(n,t,e=[]){X(n).innerHTML=oh[t].map((i,s)=>{let r=C.goals[t]>>s&1;return`<li class="${r?"ok":""}${e.includes(s)?" new":""}"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.500 4.500L19 7.500"/></svg><span>${fM(i)}</span><b>${r?"":"\u25C8 "+Aa(t)}</b></li>`}).join("")}function Im(n){let t=[];return oh[C.loc].forEach((e,i)=>{!(C.goals[C.loc]>>i&1)&&pf(e,nt,n)&&(C.goals[C.loc]|=1<<i,C.coins+=Aa(C.loc),t.push(i))}),t.length&&!n&&(An(`\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0432\u0438\u043A\u043E\u043D\u0430\u043D\u043E: \u25C8 ${Aa(C.loc)*t.length}`),Pa()),t}function Pm(){let n=yr(),t=C.day&&C.day.k===n?C.day:null,e=sd(),i=t?`\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 ${t.f}%`:"\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u0449\u0435 \u043D\u0435 \u0433\u0440\u0430\u043B\u0438",s=e>1?` \xB7 ${e} ${Oe(e,"\u0434\u0435\u043D\u044C","\u0434\u043D\u0456","\u0434\u043D\u0456\u0432")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C`:"";X("day1").textContent=t?i:"\u041D\u043E\u0432\u0430 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456",X("run1").textContent=X("run2").textContent=C.run&&C.run.k>1?`\u0414\u0430\u043B\u0456 \u0441\u043F\u043E\u0440\u0443\u0434\u0430 ${C.run.k}`:C.runBest?`\u0420\u0435\u043A\u043E\u0440\u0434 ${C.runBest}`:"\u0421\u043A\u0456\u043B\u044C\u043A\u0438 \u043F\u043E\u0441\u043F\u0456\u043B\u044C?",X("puz1").textContent=X("puz2").textContent=wr()?`${wr()} \u0437 ${Nn.length}`:"\u041E\u0434\u0438\u043D \u043F\u043E\u0441\u0442\u0440\u0456\u043B",X("med1").textContent=`${Hn.filter((r,o)=>C.medals>>o&1).length} \u0437 ${Hn.length}`,X("dayM").innerHTML=`<span>\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F, ${id(n)}</span><small>${i+s}</small><span class="stars">${[0,1,2].map(r=>`<span class="${t&&r<t.s?"on":""}">${Ch}</span>`).join("")}</span>`}var ld=n=>n==="won"||n==="loc"?C.best.filter(t=>t).length:n==="stars"?C.best.reduce((t,e)=>t+(e?e.s:0),0):n==="goals"?C.goals.reduce((t,e)=>t+Rm(e),0):n==="run"?C.runBest:n==="puz"?wr():n==="wear"?[0,1].reduce((t,e)=>t+C.own[e].toString(2).replace(/0/g,"").length-1,0):n==="streak"?Math.max(C.stat.streak||0,sd()):C.stat[n]||0;function Ro(){let n=Hn.map((t,e)=>e).filter(t=>!(C.medals>>t&1)&&ld(Hn[t][2])>=Hn[t][3]);n.forEach((t,e)=>{C.medals|=1<<t,C.coins+=Hn[t][4],setTimeout(()=>{An(`\u041C\u0435\u0434\u0430\u043B\u044C \xAB${Hn[t][0]}\xBB: \u25C8 ${Hn[t][4]}`),Pa()},2300*e+600)}),n.length&&hn()}var _m=n=>n.toLocaleString("uk-UA");function dM(){X("mList").innerHTML=Hn.map(([n,t,e,i,s],r)=>{let o=C.medals>>r&1,a=Math.min(i,ld(e));return`<li class="${o?"on":""}"><svg viewBox="0 0 24 24"><path class="r" d="M7 2h10l-3 7h-4z"/><circle cx="12" cy="15" r="6.500"/><path class="t" d="m12 11.500 1.100 2.300 2.500.300-1.800 1.700.500 2.500-2.300-1.200-2.300 1.200.500-2.500-1.800-1.700 2.500-.300z"/></svg><div><b>${n}</b><span>${t}</span>${o?"":`<i><u style="width:${a/i*100}%"></u></i>`}</div><em>${o?"":`${_m(a)}/${_m(i)}<br>\u25C8 ${s}`}</em></li>`.replace(/(\.\d)00\b/g,"$1")}).join("")}var Ph=n=>{X("winS").innerHTML=[0,1,2].map(t=>`<span class="${t<n?"on":""}" style="animation-delay:${t*.34+.25}s">${Ch}</span>`).join("");for(let t=0;t<n;t++)mh(t)};function pM(){Ro();let n=1-nt.left/nt.parts.length,t=Uf(n),e=$.best=Math.max($.best||0,Math.floor(n*100+1e-6));he("win"),X("winH").textContent=nt.left?t===3?"\u041C\u0430\u0439\u0436\u0435 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C":t?"\u0414\u043E\u0431\u0440\u0438\u0439 \u043E\u0431\u0432\u0430\u043B":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430":"\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0434\u043E \u0446\u0435\u0433\u043B\u0438\u043D\u0438!",Ph(t),X("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${Math.floor(n*100+1e-6)}% \u0437\u0430 ${nt.shots} ${Oe(nt.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. `+($.friend?"\u041D\u0430\u0434\u0456\u0448\u043B\u0456\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0432\u0456 \u0441\u0432\u0456\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0430\u0431\u043E \u0441\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0443 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u044C.":"\u041D\u0430\u0434\u0456\u0448\u043B\u0456\u0442\u044C \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F, \u0456 \u0434\u0440\u0443\u0433 \u0441\u043F\u0440\u043E\u0431\u0443\u0454 \u0437\u0440\u0443\u0439\u043D\u0443\u0432\u0430\u0442\u0438 \u0432\u0430\u0448\u0443 \u0441\u043F\u043E\u0440\u0443\u0434\u0443."),X("winG").textContent="",X("wNext").textContent=$.friend?"\u0421\u043A\u043B\u0430\u0441\u0442\u0438 \u0441\u0432\u043E\u044E":"\u0417\u043C\u0456\u043D\u0438\u0442\u0438",X("share").hidden=!1,X("share").textContent="\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0434\u0440\u0443\u0433\u043E\u0432\u0456"}var Fn=null,Li=2,Ka=new rn;mi.add(Ka);Ka.visible=!1;{let n=new Jo(.72,.8,4,1,Math.PI/4).rotateX(-Math.PI/2);Na.forEach(([t,e])=>{let i=new Te(n,new Cs({color:16777215,transparent:!0,opacity:.5,depthTest:!1,fog:!1}));i.position.set(t,.05,e),i.renderOrder=4,Ka.add(i)})}function cd(){$=Sr(Fn,!1),Ao($.parts,$.look,1),Qt.id!==Fn.item&&Ni(Fn.item),nn.shadowMap.needsUpdate=!0,Ka.children.forEach((s,r)=>{s.material.opacity=r===Li?1:.42,s.material.color.set(r===Li?16753198:16777215)});let[n,t,e]=Fn.cells[Li];X("kinds").children.length||Ff.slice(1).forEach((s,r)=>{let o=document.createElement("button");o.textContent=s,o.onclick=()=>ys(a=>{let l=a.cells[Li];a.cells[Li]=l[0]===r+1?[0,0,0]:[r+1,l[0]?l[1]:1,l[0]&&r<8&&l[0]<9?l[2]:0]}),X("kinds").append(o)}),[...X("kinds").children].forEach((s,r)=>s.className=r+1===n?"sel":"");let i=(s,r,o,a)=>{X(s).innerHTML=`<small>${r}</small>${o}`,X(s).disabled=!!a};i("bH","\u0412\u0438\u0441\u043E\u0442\u0430",n?t+1:"\u2013",!n),i("bT",n===9?"\u0421\u0442\u0440\u0456\u043B\u0430":"\u0412\u0435\u0440\u0445",n===9?Of[e]:n&&n<7?Bf[e]:n===7?e?"\u0417\u0443\u0431\u0446\u0456":"\u0420\u0456\u0432\u043D\u0438\u0439":"\u2013",!n||n===8),i("bP","\u041A\u043E\u043B\u044C\u043E\u0440\u0438",xh[Fn.pal]),i("bL","\u041A\u0440\u0430\u0454\u0432\u0438\u0434",Fn.look+1),i("bG","\u041C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A",Fn.item+1),i("bX","\u041C\u0456\u0441\u0446\u0435",n?"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438":"\u041F\u043E\u0440\u043E\u0436\u043D\u0454",!n),X("bN").textContent=`${nt.parts.length} \u0437 ${Da}`,X("bGo").disabled=nt.parts.length<10,C.mine=Ua(Fn),hn()}function ys(n){let t=structuredClone(Fn);if(n(t),go(t).length>Da){An("\u0417\u0430\u0431\u0430\u0433\u0430\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0435\u0439");return}Fn=t,vr("stone",!1,.5),cd()}function hd(n){ts(),Fn=Mr(n||C.mine)||structuredClone(kf),zn(Fn.item)>ms(C.buy)&&(Fn.item=C.model),Ft.ty=0,Ft.tp=.22,Ft.tz=1,he("build")}var mM=(n,t,e=()=>1)=>{do t=(t+1)%n;while(!e(t));return t};X("spec").onclick=()=>{if(Xt||Tn)return;let n=Ve;do n=(n+1)%4;while(n&&Hs(n,C.loc)>C.coins);if(!n&&!Ve){An(`\u041E\u0441\u043E\u0431\u043B\u0438\u0432\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u043A\u043E\u0448\u0442\u0443\u0454 \u0432\u0456\u0434 \u25C8 ${Hs(1,C.loc)}`);return}Ve=n,vr("metal",!1,.4),vs(),ge>=0?Eo():Ih()};X("mega").onclick=()=>{if(C.charge<Qn.need){An(`\u0417\u0430\u0440\u044F\u0434 ${Math.round(C.charge/Qn.need*100)}%: \u0439\u043E\u0433\u043E \u0434\u0430\u044E\u0442\u044C \u043E\u0431\u0432\u0430\u043B\u0438`);return}C.arm=!C.arm,An(C.arm?"\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B \u0443\u0432\u0456\u043C\u043A\u043D\u0435\u043D\u043E":"\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B \u043F\u0440\u0438\u0442\u0440\u0438\u043C\u0430\u043D\u043E"),vs(),Ih(),hn()};X("bH").onclick=()=>ys(n=>{let t=n.cells[Li];t[1]=(t[1]+1)%4});X("bT").onclick=()=>ys(n=>{let t=n.cells[Li];t[2]=t[0]===9?(t[2]+1)%3:t[0]===7?+!t[2]:(t[2]+1)%6});X("bX").onclick=()=>ys(n=>{n.cells[Li]=[0,0,0]});X("bP").onclick=()=>ys(n=>{n.pal=(n.pal+1)%xh.length});X("bL").onclick=()=>ys(n=>{n.look=(n.look+1)%In.length});X("bG").onclick=()=>ys(n=>{n.item=mM(30,n.item,t=>zn(t)<=ms(C.buy))});X("bR").onclick=()=>ys(n=>{let t=Fa();n.cells=t.cells,n.pal=t.pal});X("bC").onclick=()=>ys(n=>{n.cells=n.cells.map(()=>[0,0,0])});X("bGo").onclick=()=>{Ft.tp=0,Kf(Ua(Fn))&&he("play")};X("bQ").onclick=()=>{Ft.tp=0,es(C.loc),he(ns)};for(let n of["goRun","runM"])X(n).onclick=()=>{ts(),td(),he("play"),An(`${Ye.stock} ${Oe(Ye.stock,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")} \u043D\u0430 \u0441\u0442\u0430\u0440\u0442`)};for(let n of["goPuz","puzM"])X(n).onclick=()=>{ts(),ns=ae==="title"?"title":"play",he("puzz")};X("pzX").onclick=()=>he(ns);X("medM").onclick=()=>he("medals");X("medX").onclick=()=>he("maps");for(let n of["goMine","mineM"])X(n).onclick=()=>{ns=ae==="title"?"title":"play",hd()};function gM(n,t){Rh.set(n/innerWidth*2-1,1-t/innerHeight*2),bo.setFromCamera(Rh,qe);let e=bo.ray.origin,i=bo.ray.direction,s=Ot.pick(e,i),r=s?nt.parts[s.i].cell:-1;if(r<0&&i.y<0){let o=-e.y/i.y,a=e.x+i.x*o,l=e.z+i.z*o,c=1.2;Na.forEach((h,f)=>{let u=Math.max(Math.abs(h[0]-a),Math.abs(h[1]-l));u<c&&(c=u,r=f)})}r>=0&&r!==Li&&(Li=r,Cf(),cd())}function xM(){let n=Ye.k-1,t=C.runBest,e=_h.filter(s=>n>=s).length,i=Math.round(n*14*(1+.1*C.open));C.runBest=Math.max(t,n),C.run=null,C.coins+=i,hn(),he("win"),Ro(),Ph(e),X("winH").textContent=n>t&&t?"\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":n?"\u041B\u0430\u0432\u0438\u043D\u0430 \u0441\u043F\u0438\u043D\u0438\u043B\u0430\u0441\u044C":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430",X("winT").textContent=`\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E ${n} ${Oe(n,"\u0441\u043F\u043E\u0440\u0443\u0434\u0443","\u0441\u043F\u043E\u0440\u0443\u0434\u0438","\u0441\u043F\u043E\u0440\u0443\u0434")}, ${Ye.score} ${Oe(Ye.score,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}.`+(i?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${i}.`:"")+` \u0420\u0435\u043A\u043E\u0440\u0434: ${C.runBest}.`+(e<3?` ${["\u041F\u0435\u0440\u0448\u0443","\u0414\u0440\u0443\u0433\u0443","\u0422\u0440\u0435\u0442\u044E"][e]} \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 ${_h[e]} ${Oe(_h[e],"\u0441\u043F\u043E\u0440\u0443\u0434\u0443","\u0441\u043F\u043E\u0440\u0443\u0434\u0438","\u0441\u043F\u043E\u0440\u0443\u0434")}.`:""),X("winG").textContent="",X("wNext").textContent="\u0414\u043E \u043A\u0430\u043C\u043F\u0430\u043D\u0456\u0457",X("share").hidden=!1,X("share").textContent="\u041F\u043E\u0434\u0456\u043B\u0438\u0442\u0438\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C"}function _M(){if($.puz!==void 0)return oM();if($.run)return xM();if($.custom)return pM();let n=1-nt.left/nt.parts.length,t=Uf(n),e=Math.floor(n*100+1e-6),i=$.key,s=C.day&&C.day.k===i?C.day:{f:0,s:0},r=Math.round(Math.max(0,e-s.f)*(1+.12*C.open));C.day={k:i,f:Math.max(e,s.f),s:Math.max(t,s.s)},C.coins+=r,t&&!(C.streak&&C.streak.last===i)&&(C.streak={n:C.streak&&C.streak.last===Lf(i)?C.streak.n+1:1,last:i});let o=sd();C.stat.streak=Math.max(C.stat.streak||0,o),hn(),he("win"),Ro(),X("winH").textContent=nt.left?t===3?"\u041C\u0430\u0439\u0436\u0435 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C":t?"\u0414\u043E\u0431\u0440\u0438\u0439 \u043E\u0431\u0432\u0430\u043B":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430":"\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0434\u043E \u0446\u0435\u0433\u043B\u0438\u043D\u0438!",Ph(t),X("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${e}% \u0437\u0430 ${nt.shots} ${Oe(nt.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}.`+(r?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${r}.`:s.f?` \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0435 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456: ${C.day.f}%.`:"")+(o>1?` ${o} ${Oe(o,"\u0434\u0435\u043D\u044C","\u0434\u043D\u0456","\u0434\u043D\u0456\u0432")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C.`:"")+(t<3?` ${["\u041F\u0435\u0440\u0448\u0443 \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 50%.","\u0414\u0440\u0443\u0433\u0443 \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 75%.","\u0422\u0440\u0435\u0442\u044E \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 95%."][t]}`:" \u0417\u0430\u0432\u0442\u0440\u0430 \u0431\u0443\u0434\u0435 \u043D\u043E\u0432\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0430."),X("winG").textContent="",X("wNext").textContent="\u0414\u043E \u043A\u0430\u043C\u043F\u0430\u043D\u0456\u0457",X("share").hidden=!1,X("share").textContent="\u041F\u043E\u0434\u0456\u043B\u0438\u0442\u0438\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C"}function Lm(){if(ae!=="play")return setTimeout(Lm,400);if(!Tn)return;if($)return _M();let n=df(nt),t=Math.round(wa(nt)*100),e=C.best[C.loc];(!e||n>e.s||n===e.s&&t>e.f)&&(C.best[C.loc]={s:Math.max(n,e?e.s:0),f:t});let i=C.loc+1<In.length,s=!i&&C.best.filter(o=>o).length===In.length;i&&(C.open=Math.max(C.open,C.loc+1));let r=Im(!0);hn(),he("win"),Ro(),X("winH").textContent=s?"\u0423\u0441\u0456 \u043B\u043E\u043A\u0430\u0446\u0456\u0457 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E!":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0441\u043A\u043B\u0430\u043B\u0430\u0441\u044F",Ph(n),Cm("winG",C.loc,r),X("share").hidden=!0,X("winT").textContent=`\u041E\u0431\u0432\u0430\u043B\u043E\u043C \u0443\u043F\u0430\u043B\u043E ${t}% \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0437\u0430 ${nt.shots} ${Oe(nt.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. `+(n<3?`\u0422\u0440\u0435\u0442\u044E \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 ${Math.round(Ta[C.loc][1]*100)}%: \u0448\u0443\u043A\u0430\u0439\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u0430 \u0439 \u0431\u0438\u0439\u0442\u0435 \u0432 \u043D\u0438\u0437, \u0434\u043E\u043A\u0438 \u0432\u0435\u0440\u0445 \u043D\u0435 \u0432\u0442\u0440\u0430\u0442\u0438\u0442\u044C \u043E\u043F\u043E\u0440\u0443.`:"\u0427\u0438\u0441\u0442\u0430 \u0440\u043E\u0431\u043E\u0442\u0430!"),X("wNext").textContent=i?"\u0414\u0430\u043B\u0456":"\u0414\u043E \u043B\u043E\u043A\u0430\u0446\u0456\u0439"}function tl(){if(ae!=="play"||Xt||Ga>0||Tn||!nt.left||$&&nt.shots>=$.shots)return;ts(),ge>=0&&nt.hp[ge]<=0&&Ar(nd(Ae)),C.seen<2&&C.seen++,Ve&&Hs(Ve,C.loc)>C.coins&&(Ve=0,vs(),Eo()),Qt.t=0;let n=Qt.d,t=n.from!==void 0&&n.to?.13:0;Xt={t:-t,a:null,b:Ae.clone(),i:ge,tier:br(),r:$a().slice(),T:lh(br(),$a()[2]),lead:t,mega:Qf()&&ge>=0,spec:ge>=0?Ve:0},Xt.spec&&(C.coins-=Hs(Ve,C.loc),C.stat.spec=(C.stat.spec||0)+1,Ve=0,vs(),Xt.spec===3&&(Xt.T=1.15)),Xt.mega?(C.charge=0,_n.scale.setScalar(2.1),K0()):_n.scale.setScalar(1.2),t||Dm(),Th.show(!1)}var pi=[0,0,0],Ue=new P;function vm(n,t){if(Xt.spec!==3)return ah(Xt.a,t,n,Xt.tier,Xt.r[1],pi);let e=Xt.a,i=10;if(n<.5){let s=n*2,r=s*s*(3-2*s);pi[0]=e[0]+(t[0]-e[0])*r,pi[2]=e[2]+(t[2]-e[2])*r,pi[1]=e[1]+(i-e[1])*(1-(1-s)**2)}else{let s=n*2-1;pi[0]=t[0],pi[2]=t[2],pi[1]=i+(t[1]-i)*s*s}return pi}function Dm(){Qt.socket.getWorldPosition(Ue),Xt.a=[Ue.x,Ue.y,Ue.z],yo.visible=!1,_n.visible=!0;let n=Math.floor(Mo()/5);if(J0(n),Xt.spec===3&&nm(),Qt.d.boom){let t=new P().subVectors(Xt.b,Ue).normalize();cn.position.copy(Ue),cn.color.set(n===5?10479871:16756832),cn.intensity=26;for(let e=0;e<6;e++)Ee.add(Ue,t.clone().multiplyScalar(ot(.6,3.2)).add(new P(ot(-.4,.4),ot(.1,.7),ot(-.3,.3))),ot(.08,.16),ot(.35,.7),ot(.6,1.2),n===5?14217460:15327958,.5);for(let e=0;e<7;e++)Ee.add(Ue,t.clone().multiplyScalar(ot(3,7)).add(new P(ot(-1,1),ot(-.5,1.3),ot(-1,1))),.025,0,ot(.15,.32),n===5?10481919:16760912,1,1,5);Pe=Math.max(Pe,.05)}else for(let t=0;t<3;t++)Ee.add(new P(ot(-.4,.4),.08,ui+ot(-.3,.3)),new P(ot(-.4,.4),.25,ot(-.2,.4)),.1,.3,.6,Fe.L.dirt,.3)}var vM={wood:14204308,thatch:14731400,clay:14195316,stone:12894906,metal:13156532,crystal:13623551,cloth:14734528,lamp:16767120};function So(n,t,e,i=1){let s=t==="stone"?new Ct(Fe.L.r2).lerp(new Ct(14736594),.5).getHex():vM[t];for(let r=0;r<e;r++)Ee.add(new P(n.x+ot(-.2,.2),n.y+ot(-.1,.15),n.z+ot(-.1,.2)),new P(ot(-1,1)*i,ot(.15,.8)*i,ot(-.3,1)*i),ot(.1,.2),ot(.3,.75)*i,ot(.7,1.6),s,.55)}var Sh=(n,t,e)=>{for(let i=0;i<e;i++)Ee.add(n,new P(ot(-3,3),ot(0,4),ot(-1,3.5)),ot(.015,.03),0,ot(.25,.5),t,1,1,9)};function yM(n,t,e){let i=n.length,s=0,r=0;n.forEach(a=>{s+=Ot.P[a].p.x,r+=Ot.P[a].p.z}),s/=i,r/=i;let o=new P(t.x-s,0,t.z-r+.35);o.length()>1&&o.normalize(),n.forEach(a=>{let l=Ot.P[a],c=l.p.y;if(nt.parts[a].heavy)return Ot.drop(a,new P(0,-1,0),new P);Ot.drop(a,new P(o.x*c*.55+ot(-.35,.35),ot(-.4,.1),o.z*c*.6+ot(-.25,.45)),new P(o.z*1.6+ot(-1.4,1.4),ot(-1,1),-o.x*1.6+ot(-1.4,1.4)),Math.max(0,.05+(c-t.y)*.07+ot(0,.06)))});for(let a=0;a<Math.min(16,3+i*.4);a++){let l=Ot.P[n[Math.random()*i|0]];So(new P(l.p.x,ot(.1,.5),l.p.z+.3),l.mat,1,1.5),Ee.L[(Ee.i+Ee.L.length-1)%Ee.L.length].t=-ot(.1,.6)}if(rm(i),Pe=Math.max(Pe,Math.min(.34,.08+i*.009)),i>9&&e>i&&(Di=.55),Ft.punch=Math.max(Ft.punch,Math.min(1,i/22)),navigator.vibrate)try{navigator.vibrate(Math.min(90,20+i*3))}catch{}}function MM(n){let t=Ot.P[n.smash],e=new P(t.p.x,.4,t.p.z);if(im(),Pe=Math.max(Pe,.3),Di=Math.max(Di,.3),Ft.punch=1,So(new P(e.x,.2,e.z+.3),"stone",12,2.2),navigator.vibrate)try{navigator.vibrate(80)}catch{}for(let i of n.hurt)Ot.damage(i,$e(1-nt.hp[i]/nt.max[i],.18,.95)),Ot.jolt(i,1.6);for(let i of n.broke){if(nt.parts[i].boom)continue;let s=Ot.P[i],r=s.p.clone().sub(e).setY(0);r.length()<.05&&r.set(ot(-1,1),0,ot(-1,1)),r.setLength(ot(1.6,3.4)),r.y=ot(.8,2.4),Math.random()<.45?Ot.drop(i,r,new P(ot(-7,7),ot(-4,4),ot(-7,7))):Ot.shatter(s,r.clone().normalize(),2.2)}}function ym(n){let t=Ot.P[n.boom],e=t.p.clone(),i=new P(0,1,.3);t.dead=!0,t.live=!1,Ot.shatter(t,i,2.6,6),Rf(),cn.position.copy(e).add(i.multiplyScalar(.35)),cn.color.set(16751168),cn.intensity=95,Pe=Math.max(Pe,.2),Ee.add(e,new P(0,.3,.2),.35,1.5,.28,16769184,1,1);for(let s=0;s<5;s++)Ee.add(e,new P(ot(-1.4,1.4),ot(.2,1.8),ot(-.4,1.4)),.18,.5,ot(.25,.45),s%2?16747050:16760906,.9,1);for(let s=0;s<6;s++)Ee.add(e,new P(ot(-1.3,1.3),ot(.5,2),ot(-.3,1.2)),.2,ot(.6,1.1),ot(.9,1.7),5917768,.5,0,0,ot(.04,.14));for(let s=0;s<16;s++)Ee.add(e,new P(ot(-5,5),ot(0,6),ot(-2,5)),ot(.02,.04),0,ot(.3,.7),s%3?16756800:16773312,1,1,9);for(let s of n.hurt)Ot.damage(s,$e(1-nt.hp[s]/nt.max[s],.18,.95)),Ot.jolt(s,1.6);for(let s of n.broke){if(nt.parts[s].boom)continue;let r=Ot.P[s],o=r.p.clone().sub(e),a=o.length();o.y+=.25,o.setLength(ot(2.6,4.6)/(.55+a)),o.y+=ot(1.2,2.8),Math.random()<.55||r.mat==="cloth"?Ot.drop(s,o,new P(ot(-8,8),ot(-5,5),ot(-8,8))):Ot.shatter(r,o.clone().normalize(),2.6)}if(navigator.vibrate)try{navigator.vibrate(55)}catch{}}function SM(n,t,e){if(Ft.punch=1,Pe=Math.max(Pe,[0,.06,.14,.32][n]),n===1){tm();for(let i of e.froze)Ot.frost(i);cn.position.copy(t),cn.color.set(10478847),cn.intensity=40;for(let i=0;i<26;i++){let s=new P(ot(-1,1),ot(-.7,1),ot(-1,1)).setLength(ot(1.2,3.2));Ee.add(t,s,i%3?ot(.03,.06):.16,i%3?0:.5,ot(.5,1),i%3?16777215:12577535,i%3?1:.5,i%3?1:0,1.2)}for(let i of e.froze)nt.hp[i]>0&&Ot.damage(i,Math.max(Ot.P[i].dmg,.2))}if(n===2){em();for(let i=0;i<26;i++){let s=t.z+.3-i*.11;Ee.add(new P(t.x+ot(-.06,.06),t.y+ot(-.06,.06),s),new P(ot(-1.6,1.6),ot(-1,2),ot(-1,.5)),i%2?.03:.1,i%2?0:.25,ot(.25,.6),i%2?16765024:15261904,i%2?1:.6,i%2,4)}}if(n===3){Rf(),Di=Math.max(Di,.25),cn.position.copy(t),cn.color.set(16744496),cn.intensity=70;for(let i=0;i<24;i++)Ee.add(new P(t.x+ot(-.2,.2),ot(.1,Math.max(.3,t.y)),t.z+ot(-.2,.2)),new P(ot(-2.4,2.4),ot(.3,2.6),ot(-1.5,2.4)),i%2?.035:.16,i%2?0:.5,ot(.4,1),i%2?16760912:6968400,i%2?1:.5,i%2,2.5);if(navigator.vibrate)try{navigator.vibrate(70)}catch{}}}function bM(){let n=Xt,t=n.b.clone(),e=t.clone().sub(new P(...n.a)).setY(0).normalize();Xt=null,_n.visible=!1,Ga=.26;let i=nt.left,s=0,r=co(nt,n.i,[t.x,t.y,t.z],n.tier,n.r,n.mega,n.spec);if(n.spec&&n.i>=0&&SM(n.spec,t,r),!$&&C.charge<Qn.need&&(C.charge=Math.min(Qn.need,C.charge+r.fallen.length),C.charge>=Qn.need&&(Q0(),C.megaSeen||(C.megaSeen=1,An("\u041C\u043E\u0433\u0443\u0442\u043D\u0456\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B \u0433\u043E\u0442\u043E\u0432\u0438\u0439: \u0446\u0456\u043B\u044C\u0442\u0435\u0441\u044F \u0432 \u043D\u0430\u0439\u043C\u0456\u0446\u043D\u0456\u0448\u0435")))),n.mega&&n.i>=0&&(Pe=Math.max(Pe,.22),Di=Math.max(Di,.25),Ft.punch=1,cn.position.copy(t),cn.color.set(16760928),cn.intensity=60,Sh(t,16765024,18)),dm(Ee,t,C.trail),n.i<0)Ii("soil",.7),So(t,"clay",4,.7),Pe=Math.max(Pe,.04);else{let o=nt.parts[n.i].m;vr(o,r.broken.length>0,.75),So(t,o,r.broken.length?6:3,r.broken.length?1.1:.6),o==="metal"&&Sh(t,16765024,12),o==="crystal"&&Sh(t,13169919,14),o==="lamp"&&Sh(t,16752688,14);let a=1.2+n.tier*.16;r.broken.forEach(([c,h],f)=>{let u=Ot.P[c];if(nt.parts[c].boom){u.live=!1;return}if(nt.parts[c].heavy){Ot.drop(c,new P(0,-1,0),new P);return}let d=u.p.clone().sub(t).setLength(.8).addScaledVector(e,a);h==="\u0437\u0441\u0443\u0432"||u.mat==="wood"&&Math.random()<.5||u.mat==="cloth"?(d.y+=ot(1,2.4),d.x+=ot(-.8,.8),Ot.drop(c,d,new P(ot(-6,2),ot(-4,4),ot(-5,5)))):(u.live=!1,Ot.shatter(u,e,a)),f&&f<4&&vr(u.mat,!0,.4)}),r.hurt.forEach(([c])=>{Ot.damage(c,$e(1-nt.hp[c]/nt.max[c],.18,.95)),Ot.jolt(c)});for(let c of r.steps)for(let h of c.fall||c.broke)Ot.P[h].live=!1;let l=r.fallen.length;for(let c of r.steps)if(c.smash!==void 0){let h=nt.parts[c.smash].p[1];s+=Math.min(.5,Math.sqrt(h/5.75)*.55),xo(s,()=>MM(c)),s+=.2}else c.fall?(xo(s,()=>yM(c.fall,t,i)),s+=.22):(xo(s,()=>ym(c)),s+=.15);if(r.rest.length&&(r.rest.forEach(c=>{Ot.P[c].live=!1}),s+=.3,xo(s,()=>Mh("\u0420\u0435\u0448\u0442\u0430 \u0441\u0438\u043F\u043B\u0435\u0442\u044C\u0441\u044F",new P(0,1.6,t.z),"big")),r.rest.forEach(c=>{xo(s,()=>{if(nt.parts[c].boom)return ym({boom:c,broke:[],hurt:[]});let h=Ot.P[c];vr(h.mat,!0,.6),So(h.p,h.mat,2,.9),Ot.shatter(h,new P(ot(-.4,.4),1,.3),1.8)}),s+=.07})),l>2&&xo(Math.max(0,s-(r.rest.length?.5:.2)),()=>Mh(`\u041E\u0431\u0432\u0430\u043B \xD7${l}`,new P(t.x*.5,2.6,t.z),"big")),r.booms&&(C.boom=1),!($&&($.custom||nt.pure))){C.coins+=r.points;let c=C.stat;c.fell=(c.fell||0)+r.fallen.length,c.booms=(c.booms||0)+r.booms,c.smash=(c.smash||0)+(r.smash||0),c.chain=Math.max(c.chain||0,r.fallen.length),c.bigBoom=Math.max(c.bigBoom||0,r.booms),n.mega&&(c.mega=(c.mega||0)+1)}r.points&&!nt.pure?Mh("+"+r.points,t):r.points||Mh("\u0422\u0440\u0456\u0449\u0438\u043D\u0430",t,"cr"),Pe=Math.max(Pe,r.broken.length?.07:.03)}if($||Im(!1),!nt.left||$&&nt.shots>=$.shots||nt.pure&&1-nt.left/nt.parts.length>=$.goal/100-1e-9){Tn=!0,Th.show(!1),vs(),Ha=[],Ih(" "),$&&$.custom&&(C.stat.built=1),hn();let o=nt;if($&&$.run&&!nt.left){setTimeout(()=>nt===o&&Am(),1500+s*1500);return}setTimeout(()=>nt===o&&Lm(),1900+s*1500);return}n.i>=0&&nt.hp[n.i]<=0&&ge===n.i?Ar(nd(t)):Eo(),vs(),hn()}var wM={land(n,t){if(t>2.2&&(n.whole||Math.random()<.3)){let e=Math.min(1,t/7);vr(n.mat,e>.5,.28*e+.06),So(new P(n.p.x,.1,n.p.z),n.mat,n.whole?2:1,.8),n.whole&&t>4&&(Pe=Math.max(Pe,.05))}},splash(n,t){sm();for(let e=0;e<7;e++)Ee.add(new P(n.x,Fe.L.wy+.05,n.z),new P(ot(-1,1),ot(1.4,3.4),ot(-1,1)),.04+t*.1,.05,ot(.4,.7),15398650,.8,1,8)}};Fe.onFlash=()=>j0();function ud(n){Un+=n,de.uTime.value=Un,de.uPulse.value=.5+.5*Math.sin(Un*5),Di=Math.max(0,Di-n);let t=n*(Di>0?.38:1);Ga=Math.max(0,Ga-n),Pe=di(Pe,0,5,n),Ft.punch=di(Ft.punch,0,1.6,n),cn.intensity=di(cn.intensity,0,16,n),Qt.t+=n;let e=Qt.d,i=Qt.t,s=i<1.2;if(e.to){let g=i<.13?Math.pow(i/.13,1.6):i<.4?1:1-$e((i-.4)/.55,0,1);Qt.arm.rotation.x=e.from+(e.to-e.from)*g*g*(3-2*g)}else{let g=i<.05?i/.05:Math.exp(-(i-.05)*7),x=(e.kick||e.recoil||.1)*g;e.pivot?Qt.arm.position.z=e.pivot[2]+x:Qt.body.position.z=x,Qt.body.rotation.x=g*.03,e.spin&&(Qt.arm.rotation.z=Un*.5)}if(!Xt&&!yo.visible&&i>.42&&(yo.visible=!0),ae==="shop"){if(rd&&Un-xm>.02){xm=Un;let g=Un*2.6,x=ei[0]??C.trail;Ue.set(Math.cos(g)*.95,1.25+Math.sin(g*1.5)*.45,ui+Math.sin(g)*.95),Ys[x].f(Ee,Ue,Un,3)}Qt.group.rotation.y+=n*.5,s=s||On<2}else{let g=-Math.atan2(Ae.x,ui-Ae.z)-.05;Qt.group.rotation.y=di(((Qt.group.rotation.y+Math.PI)%$i+$i)%$i-Math.PI,g,7,n),Math.abs(Qt.group.rotation.y-g)>.004&&(s=!0)}if(Xt){if(Xt.t+=n,!Xt.a&&Xt.t>=0&&(Qt.group.updateMatrixWorld(!0),Dm()),Xt.a){let g=Math.min(1,Xt.t/Xt.T);Xt.tier===5&&(g=g*g*(3-2*g)),Xt.tier===6&&(g=g*g);let x=[Xt.b.x,Xt.b.y,Xt.b.z];vm(g,x),Ue.set(...pi),vm(Math.min(1,g+.02),x),Xt.spec&&(Ys[[0,4,1,5][Xt.spec]].f(Ee,Ue,Un,3),_n.scale.setScalar([0,1.5,1.2,g>.5?3:1.4][Xt.spec])),_n.position.copy(Ue);let p=Mo(),m=Math.floor(p/5);if(p>3&&p<8||m>2?(g<.98&&_n.lookAt(Ue.x*2-pi[0],Ue.y*2-pi[1],Ue.z*2-pi[2]),m>2&&_n.rotateZ(Un*6)):_n.rotation.set(Xt.t*7,Xt.t*4,Xt.t*3),Xt.mega)for(let _=0;_<2;_++)Ee.add(Ue,new P(ot(-.4,.4),ot(-.3,.4),ot(-.3,.4)),_?.03:.16,_?0:-.1,ot(.3,.55),_?16773312:16756800,.9,1,1);(On<4||C.trail)&&Ys[C.trail].f(Ee,Ue,Un,m),s=!0,g>=1&&bM()}}else Tr&&ae==="play"&&Ga<=0&&tl();if(vo.length){let g=[];vo=vo.filter(x=>(x.t-=t)>0||(g.push(x),!1)),g.forEach(x=>x.fn()),s=!0}let r=Math.min(3,Math.ceil(t/.017));if(Ot.active||Ot.jolts)for(let g=0;g<r;g++)Ot.step(t/r,wM);(Ot.active||s)&&(qf=!0),qf&&(On<1||++TM%2===0)&&(nn.shadowMap.needsUpdate=!0,qf=!1),Ee.update(t),Fe.update(n),Ft.yaw=di(Ft.yaw,Ft.ty,7,n),Ft.pitch=di(Ft.pitch,Ft.tp,7,n),Ft.zoom=di(Ft.zoom,Ft.tz,7,n),Ft.shop=di(Ft.shop,ae==="shop"?1:0,5,n);let o=ae==="title"?Math.sin(Un*.22)*.2:0;bh=di(bh,Tn&&ae==="play"?1:0,Tn?.9:4,n);let a=Ft.yaw>0?-1:1,l=Ft.yaw+o+.06+bh*.42*a,c=$e(.235+Ft.pitch,.06,1.15),h=(qe.aspect<1?13.7:15)*Ft.zoom*(1-bh*.14)*(1-Ft.punch*.06)*(ae==="build"&&qe.aspect<1?1+1.1*(1-ze.f):1),f=qe.aspect<1;if(za.set(0,f?1.12:.95,f?-.55:-.2),ae==="title"&&(za.y=f?1.9:1.2),xs.set(Math.sin(l)*Math.cos(c)*h,Math.sin(c)*h,Math.cos(l)*Math.cos(c)*h).add(za),ze.x=di(ze.x,ze.tx,6,n),ze.y=di(ze.y,ze.ty,6,n),ze.f=di(ze.f,ze.tf,6,n),Math.abs(ze.x)+Math.abs(ze.y)>.5?qe.setViewOffset(innerWidth,innerHeight,ze.x,ze.y,innerWidth,innerHeight):qe.view&&qe.clearViewOffset(),Ft.shop>.002){let g=Ft.shop,x=$e(1.25/(Math.tan(qe.fov*Math.PI/360)*ze.f),4,11);pm.set(.36*x,.95+.3*x,ui+.88*x),mm.set(0,.86,ui),xs.lerp(pm,g),za.lerp(mm,g)}let u=Fe.ground($e(xs.x,-20,20),xs.z)+.7;xs.y<u&&(xs.y=u),Pe>.002&&(xs.x+=Math.sin(Un*71)*Pe*.5,xs.y+=Math.sin(Un*83+1)*Pe*.5),qe.position.copy(xs),qe.lookAt(za);let d=ae==="play"&&!Xt&&!Tn&&Ft.shop<.1;if(Th.show(d),d){Qt.socket.getWorldPosition(Ue);let g=[Ue.x,Ue.y,Ue.z],x=[Ae.x,Ae.y,Ae.z],p=$a()[1],m=br();Th.set((_,M)=>ah(g,x,_,m,p,M),Ae,Un)}Fe.sky.position.copy(qe.position),nn.render(mi,qe)}var bh=0,Eh=0,qf=!1,TM=0,Mm=0;function Nm(n){if(requestAnimationFrame(Nm),window.__manual)return;let t=n-Eh,e=Xt||Ot.active||vo.length||_s.size||Tr||Tn||Math.abs(Ft.yaw-Ft.ty)+Math.abs(Ft.pitch-Ft.tp)+Math.abs(Ft.zoom-Ft.tz)>.004,i=_o>1&&Yf>700;if(e&&(Yf=0),t<(ae==="play"&&(e||!i)||ae==="build"||Ot.active?9.5:24))return;Yf+=t,Eh=n;let s=Math.min(.05,t/1e3);if(ud(s),ae!=="play"||t>300||document.hidden||i&&!e||(Wf+=t,++Xf<(_o?70:45)))return;let r=Wf/Xf;if(Wf=Xf=0,Wa=Math.round(1e3/r),!qa){if(r<21){Jf=0,_o++;return}_o=0,!(++Jf<(Va?1:2))&&(Va||(Va=r,Mm=On),On<Zf.length-1?Ya(On+(r>42&&On<3?2:1),1):(_o=9,r>Va*.9&&Ya(Math.max(Mm,2),1),qa=!0))}}function Um(){if(!matchMedia("(pointer:coarse)").matches)return 0;let n="";try{let t=nn.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER))}catch{}return/Mali-(T|4|G3|G5[127])|PowerVR|Adreno \(TM\) ([345]\d\d|6[01]\d)/.test(n)||navigator.deviceMemory<=3?3:1}var _o=0,Yf=0,Jf=0,Wa=0,Za=0,Ja=[["\u0430\u0432\u0442\u043E",-1],["\u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0430",0],["\u0441\u0435\u0440\u0435\u0434\u043D\u044F",2],["\u043B\u0435\u0433\u043A\u0430",4]];function Fm(){X("gfx").textContent=`\u0413\u0440\u0430\u0444\u0456\u043A\u0430: ${Ja[Za][0]}`+(Wa?`, \u0437\u0430\u0440\u0430\u0437 ${Wa} ${Oe(Wa,"\u043A\u0430\u0434\u0440","\u043A\u0430\u0434\u0440\u0438","\u043A\u0430\u0434\u0440\u0456\u0432")} \u0437\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443`:"")}function AM(n){Za=n;let t=Ja[n][1];qa=t>=0,Va=Jf=_o=0,Ya(t<0?Um():t,1)}X("gfx").onclick=()=>{AM((Za+1)%Ja.length),Wa=0;try{localStorage.setItem("obval.gfx",Za)}catch{}Fm()};var _s=new Map,bo=new ra,Rh=new Nt,Xa=null;function Om(n,t){Rh.set(n/innerWidth*2-1,1-t/innerHeight*2),bo.setFromCamera(Rh,qe);let e=bo.ray.origin,i=bo.ray.direction,s=Ot.pick(e,i);if(s){s.i!==ge?Ar(s.i,s.at):Ae.copy(s.at);return}let r=2;for(;r<60;r+=.15){let o=e.x+i.x*r,a=e.y+i.y*r,l=e.z+i.z*r;if(a<Fe.ground(o,l)+.02)break}r<40&&(Ae.copy(e).addScaledVector(i,r),Ae.x=$e(Ae.x,-4.5,4.5),Ae.z=$e(Ae.z,-5,1.6),Ae.y=Fe.ground(Ae.x,Ae.z)+.04,ge=-1,Eo())}var $s=X("c");$s.addEventListener("pointerdown",n=>{ae==="build"&&!_s.size&&!n.button&&gM(n.clientX,n.clientY),!(ae!=="play"&&ae!=="build")&&($s.setPointerCapture&&$s.setPointerCapture(n.pointerId),_s.set(n.pointerId,[n.clientX,n.clientY,n.button]),Xa=null,ae==="play"&&_s.size===1&&!n.button&&!Xt&&!Tn&&Om(n.clientX,n.clientY))});$s.addEventListener("pointermove",n=>{let t=_s.get(n.pointerId);if(!t||ae!=="play"&&ae!=="build")return;let e=n.clientX-t[0],i=n.clientY-t[1];if(t[0]=n.clientX,t[1]=n.clientY,_s.size>1||t[2]){let s=_s.size;if(Ft.ty=$e(Ft.ty-e*.006/s,-1.1,1.1),Ft.tp=$e(Ft.tp+i*.004/s,-.12,.8),s>1){let[r,o]=[..._s.values()],a=Math.hypot(r[0]-o[0],r[1]-o[1]);Xa&&(Ft.tz=$e(Ft.tz*Xa/a,.55,1.25)),Xa=a}}else ae==="build"?Ft.ty=$e(Ft.ty-e*.006,-1.1,1.1):!Xt&&!Tn&&Om(n.clientX,n.clientY)});for(let n of["pointerup","pointercancel"])$s.addEventListener(n,t=>{_s.delete(t.pointerId),Xa=null});$s.addEventListener("contextmenu",n=>n.preventDefault());$s.addEventListener("wheel",n=>{ae==="play"&&(Ft.tz=$e(Ft.tz*(1+n.deltaY*8e-4),.55,1.25))},{passive:!0});var wo=X("fire");wo.addEventListener("pointerdown",n=>{n.preventDefault(),wo.setPointerCapture&&wo.setPointerCapture(n.pointerId),Tr=!0,tl()});for(let n of["pointerup","pointercancel","lostpointercapture"])wo.addEventListener(n,()=>{Tr=!1});wo.addEventListener("click",n=>{n.detail===0&&tl()});var Sm=-1;X("find").onclick=()=>{if(Xt||Tn)return;let n=nt.parts.length;for(let t=1;t<=n;t++){let e=(Sm+t+n)%n;if(nt.hp[e]>0){Sm=e,Ar(e);return}}};var $f=0;X("cam").onclick=()=>{$f=($f+1)%4,[Ft.ty,Ft.tp,Ft.tz]=[[0,0,1],[.75,.12,.92],[-.75,.12,.92],[0,.62,.9]][$f]};X("shopB").onclick=()=>{Xt||od("shop")};X("mapB").onclick=()=>{Xt||od("maps")};X("snd").onclick=()=>{C.sound?C.music?(C.music=!1,An("\u0411\u0435\u0437 \u043C\u0443\u0437\u0438\u043A\u0438")):(C.sound=!1,An("\u0422\u0438\u0448\u0430")):(C.sound=C.music=!0,An("\u0417\u0432\u0443\u043A \u0456 \u043C\u0443\u0437\u0438\u043A\u0430")),ts(),Ef(!C.sound),Pf(C.music),vs(),hn()};document.querySelectorAll("[data-close]").forEach(n=>n.onclick=()=>he(ns));X("take").onclick=()=>{C.model=Wn,hn(),he("play")};X("go").onclick=()=>{ts(),he("play")};X("go2").onclick=()=>{ts(),od("maps")};X("again").onclick=()=>{$?Em():es(C.loc,!0),he("play")};for(let n of["goDay","dayM"])X(n).onclick=()=>{ts(),(!$||Tn||$.key!==yr()||$.custom||$.puz!==void 0)&&ed(),he("play")};X("share").onclick=async()=>{if($.puz!==void 0){Qa($.puz,!0),he("play");return}let n=$.custom,t=$.run?`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443, \xAB\u041B\u0430\u0432\u0438\u043D\u0430\xBB: ${Ye.k-1} ${Oe(Ye.k-1,"\u0441\u043F\u043E\u0440\u0443\u0434\u0430","\u0441\u043F\u043E\u0440\u0443\u0434\u0438","\u0441\u043F\u043E\u0440\u0443\u0434")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C. \u0410 \u0441\u043A\u0456\u043B\u044C\u043A\u0438 \u0441\u043A\u043B\u0430\u0434\u0435\u0442\u0435 \u0432\u0438?`:n?`\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432 \xAB\u041B\u0456\u043D\u0456\u0457 \u043E\u0431\u0432\u0430\u043B\u0443\xBB: \u043C\u0456\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 ${$.best}% \u0437\u0430 ${$.shots} ${Oe($.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. \u0410 \u0432\u0430\u0448?`:`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443, \u0441\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F ${id($.key)}: ${C.day.f}% ${"\u2605".repeat(C.day.s)}`,e=location.origin+location.pathname+(n?"#s="+$.code:"");try{navigator.share?await navigator.share({text:t,url:e}):(await navigator.clipboard.writeText(`${t} ${e}`),An("\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E"))}catch{}};X("wAgain").onclick=()=>{$?Em():es(C.loc,!0),he("play")};X("wNext").onclick=()=>{if($&&$.puz!==void 0){nt&&Math.floor((1-nt.left/nt.parts.length)*100+1e-6)>=$.goal&&wr()<Nn.length?(Qa(sM()),he("play")):(ns="play",he("puzz"));return}if($&&$.custom){let n=$.friend;ns="play",hd(n?"":$.code);return}if($){es(C.loc),he("play");return}C.loc+1<In.length?(es(C.loc+1,!0),he("play")):(ns="play",es(C.loc,!0),he("maps"))};addEventListener("keydown",n=>{n.key==="Escape"&&(ae==="shop"||ae==="maps"||ae==="puzz")&&he(ns),n.key==="Escape"&&ae==="medals"&&he("maps"),n.code==="Space"&&ae==="play"&&document.activeElement!==wo&&(n.preventDefault(),tl())});addEventListener("resize",()=>{jf(),Ah()});document.addEventListener("visibilitychange",()=>{Z0(document.hidden),Tr=!1,Eh=performance.now(),document.hidden&&hn()});$s.addEventListener("webglcontextlost",n=>{n.preventDefault(),X("msg").textContent="\u0415\u043A\u0440\u0430\u043D \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0432\u0441\u044F. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443, \u043F\u043E\u0441\u0442\u0443\u043F \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E.",document.body.classList.remove("ready"),X("ui").hidden=!0});nM();Ef(!C.sound);Pf(C.music);var Bm=new URLSearchParams(location.search);On=+(Bm.get("q")??localStorage.getItem("obval.q2")??Um())||0;if(Bm.has("q"))qa=!0;else{let n=+localStorage.getItem("obval.gfx")||0;n>0&&n<Ja.length&&(Za=n,qa=!0,On=Ja[n][1])}es(C.loc);Ni(C.model);X("go").textContent=C.best.some(n=>n)||nt.shots?"\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438":"\u0413\u0440\u0430\u0442\u0438";he("title");function km(){let n=/^#s=(\w{24})$/.exec(location.hash);n&&Mr(n[1])&&(history.replaceState(null,"",location.pathname+location.search),Kf(n[1])&&($.friend=!0,he("title"),X("go").textContent="\u041F\u0440\u0438\u0439\u043D\u044F\u0442\u0438 \u0432\u0438\u043A\u043B\u0438\u043A",X("tText").textContent=`\u0412\u0430\u043C \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043B\u0438 \u0441\u043F\u043E\u0440\u0443\u0434\u0443: ${nt.parts.length} \u0434\u0435\u0442\u0430\u043B\u0435\u0439, ${$.shots} ${Oe($.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. \u0417\u043C\u043E\u0436\u0435\u0442\u0435 \u0441\u043A\u043B\u0430\u0441\u0442\u0438 \u0457\u0457 \u0432\u0441\u044E?`))}km();addEventListener("hashchange",km);jf();ud(.016);document.body.classList.add("ready");requestAnimationFrame(n=>{Eh=n,Nm(n)});window.OBVAL={st:C,openPuz:Qa,PUZ:Nn,openRun:td,get run(){return Ye},openDay:ed,openBuilder:hd,C:zf,get cfg(){return Fn},get cell(){return Li},get day(){return $},R:mf,frame:ud,openLoc:es,setGun:Ni,go:he,fire:tl,aimPart:Ar,view:Ft,stage:Ot,setQ:Ya,ren:nn,scene:mi,cam:qe,world:Fe,get B(){return nt},get fly(){return Xt},get done(){return Tn},get mode(){return ae},get target(){return ge},get q(){return On}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
