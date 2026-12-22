(()=>{var Mp=Object.defineProperty;var Sp=(n,t)=>{for(var e in t)Mp(n,e,{get:t[e],enumerable:!0})};var of=0,Xc=1,af=2;var Ss=1,lf=2,fr=3,Ki=0,je=1,Bn=2,bs=0,ts=1,co=2,qc=3,Yc=4,cf=5;var ws=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,Zc=204,$c=205,_f=206,vf=207,yf=208,Mf=209,Sf=210,bf=211,wf=212,Tf=213,Af=214,_a=0,va=1,ya=2,Ks=3,Ma=4,Sa=5,ba=6,wa=7,Za=0,Ef=1,Rf=2,fi=0,Jc=1,jc=2,Qc=3,ho=4,Kc=5,th=6,eh=7;var nh=300,Ii=301,es=302,uo=303,fo=304,tr=1e3,oi=1001,Ta=1002,ye=1003,$a=1004;var ih=1005;var $e=1006,Cf=1007;var Pi=1008;var gn=1009,sh=1010,rh=1011,dr=1012,Ja=1013,Jn=1014,An=1015,jn=1016,ja=1017,Qa=1018,Ts=1020,oh=35902,ah=35899,lh=1021,ch=1022,En=1023,li=1026,di=1027,Ka=1028,tl=1029,ns=1030,el=1031;var nl=1033,po=33776,mo=33777,go=33778,xo=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,hl=37488,ul=37489,_o=37490,fl=37491,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,_l=37813,vl=37814,yl=37815,Ml=37816,Sl=37817,bl=37818,wl=37819,Tl=37820,Al=37821,El=36492,Rl=36494,Cl=36495,Il=36283,Pl=36284,vo=36285,Ll=36286;var kr=2300,Aa=2301,ga=2302,Fc=2303,Oc=2400,Bc=2401,zc=2402;var If=3200;var Dl=0,Pf=1,Li="",bn="srgb",Vr="srgb-linear",Gr="linear",ae="srgb";var xa=7680;var Lf=519,Df=512,Nf=513,Uf=514,hh=515,Ff=516,Of=517,uh=518,fh=519,Bf=35044,pr=35048;var dh="300 es",Fn=2e3,er=2001;function bp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wp.Float16Array=Float16Array);function Tp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){let n=Hr("canvas");return n.style.display="block",n}var Cu={},nr=null;function ph(...n){let t="THREE."+n.shift();nr?nr("log",t,...n):console.log(t,...n)}function kf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ft(...n){n=kf(n);let t="THREE."+n.shift();if(nr)nr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Pt(...n){n=kf(n);let t="THREE."+n.shift();if(nr)nr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ai(...n){let t=n.join(" ");t in Cu||(Cu[t]=!0,Ft(...n))}function Vf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Gf={[_a]:_a,[ya]:ba,[Ma]:Ma,[Ks]:Sa,[va]:va,[ba]:ya,[wa]:wa,[Sa]:Ks},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Ea=180/Math.PI;function yo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function Ap(n,t){return(n%t+t)%t}function dc(n,t,e){return(1-e)*n+e*t}function Nl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ep(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Rp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var yh=class yh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yh.prototype.isVector2=!0;var Ct=yh,Ve=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*_;m<0&&(f=-f,d=-d,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,a=Math.sin(a*v)/T,l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+_*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mh=class Mh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;var P=Mh,pc=new P,Iu=new Ve,Sh=class Sh{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],T=s[4],b=s[7],A=s[2],S=s[5],x=s[8];return r[0]=o*_+a*v+l*A,r[3]=o*m+a*T+l*S,r[6]=o*p+a*b+l*x,r[1]=c*_+h*v+u*A,r[4]=c*m+h*T+u*S,r[7]=c*p+h*b+u*x,r[2]=f*_+d*v+g*A,r[5]=f*m+d*T+g*S,r[8]=f*p+d*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var Ot=Sh,mc=new Ot,Pu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:t,whitePoint:i,transfer:Gr,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}var te=Cp();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=Hr("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ei(e[i]/255)*255):e[i]=Ei(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Pp=0,xc=new P,mn=class n extends ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=oi,s=oi,r=$e,o=Pi,a=En,l=gn,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=yo(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=nh;mn.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(d+1)/2,A=(p+1)/2,S=(h+f)/4,x=(u+_)/4,w=(g+m)/4;return T>b&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=x/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var ue=bh,Ca=class extends ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wr=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ya=class Ya{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Dp)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),ki.crossVectors(i,Mn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),ki.crossVectors(i,Mn)),ki.normalize(),Wo.crossVectors(Mn,ki),s[0]=ki.x,s[4]=Wo.x,s[8]=Mn.x,s[1]=ki.y,s[5]=Wo.y,s[9]=Mn.y,s[2]=ki.z,s[6]=Wo.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],T=i[7],b=i[11],A=i[15],S=s[0],x=s[4],w=s[8],I=s[12],R=s[1],L=s[5],F=s[9],D=s[13],O=s[2],V=s[6],q=s[10],G=s[14],j=s[3],W=s[7],Q=s[11],xt=s[15];return r[0]=o*S+a*R+l*O+c*j,r[4]=o*x+a*L+l*V+c*W,r[8]=o*w+a*F+l*q+c*Q,r[12]=o*I+a*D+l*G+c*xt,r[1]=h*S+u*R+f*O+d*j,r[5]=h*x+u*L+f*V+d*W,r[9]=h*w+u*F+f*q+d*Q,r[13]=h*I+u*D+f*G+d*xt,r[2]=g*S+_*R+m*O+p*j,r[6]=g*x+_*L+m*V+p*W,r[10]=g*w+_*F+m*q+p*Q,r[14]=g*I+_*D+m*G+p*xt,r[3]=v*S+T*R+b*O+A*j,r[7]=v*x+T*L+b*V+A*W,r[11]=v*w+T*F+b*q+A*Q,r[15]=v*I+T*D+b*G+A*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15],v=l*d-c*f,T=a*d-c*u,b=a*f-l*u,A=o*d-c*h,S=o*f-l*h,x=o*u-a*h;return e*(_*v-m*T+p*b)-i*(g*v-m*A+p*S)+s*(g*T-_*A+p*x)-r*(g*b-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=e*a-i*o,T=e*l-s*o,b=e*c-r*o,A=i*l-s*a,S=i*c-r*a,x=s*c-r*l,w=h*_-u*g,I=h*m-f*g,R=h*p-d*g,L=u*m-f*_,F=u*p-d*_,D=f*p-d*m,O=v*D-T*F+b*L+A*R-S*I+x*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(a*D-l*F+c*L)*V,t[1]=(s*F-i*D-r*L)*V,t[2]=(_*x-m*S+p*A)*V,t[3]=(f*S-u*x-d*A)*V,t[4]=(l*R-o*D-c*I)*V,t[5]=(e*D-s*R+r*I)*V,t[6]=(m*b-g*x-p*T)*V,t[7]=(h*x-f*b+d*T)*V,t[8]=(o*F-a*R+c*w)*V,t[9]=(i*R-e*F-r*w)*V,t[10]=(g*S-_*b+p*v)*V,t[11]=(u*b-h*S-d*v)*V,t[12]=(a*I-o*L-l*w)*V,t[13]=(e*L-i*I+s*w)*V,t[14]=(_*T-g*A-m*v)*V,t[15]=(h*A-u*T+f*v)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=l*c,T=l*h,b=l*u,A=i.x,S=i.y,x=i.z;return s[0]=(1-(_+p))*A,s[1]=(d+b)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(f+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+T)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,h=1/a,u=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Fn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Fn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===er)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Fn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===er)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ya.prototype.isMatrix4=!0;var Xt=Ya,zs=new P,Wn=new Xt,Lp=new P(0,0,0),Dp=new P(1,1,1),ki=new P,Wo=new P,Mn=new P,Du=new Xt,Nu=new Ve,Je=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Du,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,Uu=new P,ks=new Ve,Si=new Xt,Xo=new P,Nr=new P,Up=new P,Fp=new Ve,Fu=new P(1,0,0),Ou=new P(0,1,0),Bu=new P(0,0,1),zu={type:"added"},Op={type:"removed"},Vs={type:"childadded",child:null},_c={type:"childremoved",child:null},vc=!0,yc=!0,Ge=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Je,i=new Ve,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Ot}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=vc,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Uu.copy(t).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xo.copy(t):Xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Nr,Xo,this.up):Si.lookAt(Xo,Nr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Si),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=t}};Ge.DEFAULT_UP=new P(0,1,0);var cn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Mc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=Ap(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Mc(o,r,t+1/3),this.g=Mc(o,r,t),this.b=Mc(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let i=Hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return te.workingToColorSpace(an.copy(this),t),Math.round($t(an.r*255,0,255))*65536+Math.round($t(an.g*255,0,255))*256+Math.round($t(an.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(an.copy(this),e);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=bn){te.workingToColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(ms),Xn.s===0&&(Xn.h=ms.h),ms.s===0&&(ms.h=Xn.h);let i=dc(Xn.h,ms.h,e),s=dc(Xn.s,ms.s,e),r=dc(Xn.l,ms.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Et;Et.NAMES=Hf;var Xr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new P,bi=new P,Sc=new P,wi=new P,Gs=new P,Hs=new P,ku=new P,bc=new P,wc=new P,Tc=new P,Ac=new ue,Ec=new ue,Rc=new ue,Yr=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),bi.subVectors(i,e),Sc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(bi),l=qn.dot(Sc),c=bi.dot(bi),h=bi.dot(Sc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ac.setScalar(0),Ec.setScalar(0),Rc.setScalar(0),Ac.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,i),Rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),bi.subVectors(t,e),qn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,i),Hs.subVectors(r,i),bc.subVectors(t,i);let l=Gs.dot(bc),c=Hs.dot(bc);if(l<=0&&c<=0)return e.copy(i);wc.subVectors(t,s);let h=Gs.dot(wc),u=Hs.dot(wc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Gs,o);Tc.subVectors(t,r);let d=Gs.dot(Tc),g=Hs.dot(Tc);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Hs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ku.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ku,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Gs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ur),Yo.subVectors(this.max,Ur),Ws.subVectors(t.a,Ur),Xs.subVectors(t.b,Ur),qs.subVectors(t.c,Ur),!Cc(zp,Ws,Xs,qs,Yo)))return!1;Vi.subVectors(Xs,Ws),Gi.subVectors(qs,Xs),gs.subVectors(Ws,qs);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-gs.z,gs.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,gs.z,0,-gs.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-gs.y,gs.x,0];return Cc(e,Ws,Xs,qs,Yo)?(Zo.crossVectors(Vi,Gi),e=[Zo.x,Zo.y,Zo.z],Cc(e,Ws,Xs,qs,Yo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],Yn=new P,qo=new hi,Ws=new P,Xs=new P,qs=new P,Vi=new P,Gi=new P,gs=new P,Ur=new P,Yo=new P,Zo=new P,xs=new P,zp=[1,0,0,0,1,0,0,0,1];function Cc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xs.fromArray(n,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pe=new P,$o=new Ct,kp=0,fn=class extends ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var Zr=class extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vp=new hi,Fr=new P,Ic=new P,Wi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Ic)),this.expandByPoint(Fr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gp=0,Un=new Xt,Pc=new Ge,Ys=new P,Sn=new hi,Or=new hi,si=new P,Jo=new P,jo=new P,Le=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?$r:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,Sn.min),jo.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Jo.addVectors(Sn.min,Or.min),jo.addVectors(Sn.max,Or.max),Sn.expandByPoint(Jo),Sn.expandByPoint(jo)):(Sn.expandByPoint(Or.min),Sn.expandByPoint(Or.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)si.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(si));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)si.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),si.add(Ys)),s=Math.max(s,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new P,l[I]=new P;let h=new P,u=new P,f=new P,d=new Ct,g=new Ct,_=new Ct,m=new P,p=new P;function v(I,R,L){c[I]=c[R]=c[L]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),u.sub(h),f.sub(h),g.sub(d),_.sub(d);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(F),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(F),a[I].add(m),a[R].add(m),a[L].add(m),l[I].add(p),l[R].add(p),l[L].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,R=T.length;I<R;++I){let L=T[I],F=L.start,D=L.count;for(let O=F,V=Math.min(t.count,F+D);O<V;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new P,A=new P,S=new P,x=new P;function w(I){S.fromBufferAttribute(s,I),x.copy(S);let R=a[I];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),A.crossVectors(x,R);let F=A.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,F)}for(let I=0,R=i.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new fn(f,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new P,Hp=new P,Wp=new Ot,Zn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Lc.subVectors(i,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xp=0,Xi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=ts,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=$c,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new P,Dc=new P,Qo=new P,Ko=new P,Jr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dc.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=Ko.dot(this.direction),l=-Ko.dot(Qo),c=Ko.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dc).addScaledVector(Qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,T=i.z-o.z,b=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,w,I,R,L,F,D,O,V,q,G,j;if(b>=A&&b>=S?(I=l,F=u,V=g,j=p,l>=0?(x=c,w=h,R=f,L=d,D=_,O=m,q=v,G=T):(x=h,w=c,R=d,L=f,D=m,O=_,q=T,G=v)):A>=S?(I=c,F=f,V=_,j=v,c>=0?(x=h,w=l,R=d,L=u,D=m,O=g,q=T,G=p):(x=l,w=h,R=u,L=d,D=g,O=m,q=p,G=T)):(I=h,F=d,V=m,j=T,h>=0?(x=l,w=c,R=u,L=f,D=g,O=_,q=p,G=v):(x=c,w=l,R=f,L=u,D=_,O=g,q=v,G=p)),I===0)return null;let W=x/I,Q=w/I,xt=1/I,_t=R-W*F,Zt=L-Q*F,$=D-W*V,pt=O-Q*V,yt=q-W*j,It=G-Q*j,mt=yt*pt-It*$,Vt=_t*It-Zt*yt,Ce=$*Zt-pt*_t;if(s){if(mt<0||Vt<0||Ce<0)return null}else if((mt<0||Vt<0||Ce<0)&&(mt>0||Vt>0||Ce>0))return null;let Lt=mt+Vt+Ce;if(Lt===0)return null;let le=xt*(mt*F+Vt*V+Ce*j);return(Lt>0?le<0:le>0)?null:this.at(le/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},or=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new Xt,_s=new Jr,ta=new Wi,Gu=new P,ea=new P,na=new P,ia=new P,Hu=new P,Wu=new P,Xu=new P,sa=new Ct,ra=new Ct,oa=new Ct,Nc=new ue,aa=new ue,qu=new P,la=new P,Te=class extends Ge{constructor(t=new Le,e=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){aa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Nc.fromBufferAttribute(o[c],e),a?aa.addScaledVector(Nc,u):aa.addScaledVector(Nc.sub(i),u))}i.add(aa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(ta.containsPoint(_s.origin)===!1&&(_s.intersectSphere(ta,Gu)===null||_s.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),_s.copy(t.ray).applyMatrix4(Vu),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,A=T;b<A;b+=3){let S=a.getX(b),x=a.getX(b+1),w=a.getX(b+2);s=ca(this,p,t,i,c,h,u,S,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);s=ca(this,o,t,i,c,h,u,v,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,A=T;b<A;b+=3){let S=b,x=b+1,w=b+2;s=ca(this,p,t,i,c,h,u,S,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=m,T=m+1,b=m+2;s=ca(this,o,t,i,c,h,u,v,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qp(n,t,e,i,s,r,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:n}}function ca(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ea),n.getVertexAttribute("position",l,na),n.getVertexAttribute("position",c,ia);let h=qp(n,t,e,i,ea,na,ia,qu);if(h){let u=new P;Yr.getBarycoord(qu,ea,na,ia,u),s&&(n.getVertexAttribute("uv",a,sa),n.getVertexAttribute("uv",l,ra),n.getVertexAttribute("uv",c,oa),h.uv=new Ct().addScaledVector(sa,u.x).addScaledVector(ra,u.y).addScaledVector(oa,u.z)),r&&(n.getVertexAttribute("uv1",a,sa),n.getVertexAttribute("uv1",l,ra),n.getVertexAttribute("uv1",c,oa),h.uv1=new Ct().addScaledVector(sa,u.x).addScaledVector(ra,u.y).addScaledVector(oa,u.z)),o&&(n.getVertexAttribute("normal",a,Hu),n.getVertexAttribute("normal",l,Wu),n.getVertexAttribute("normal",c,Xu),h.normal=new P().addScaledVector(Hu,u.x).addScaledVector(Wu,u.y).addScaledVector(Xu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Yr.getNormal(ea,na,ia,f.normal),h.face=f,h.barycoord=u}return h}var ys=class extends mn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ye,h=ye,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends fn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Xt,Yu=new Xt,ha=[],Zu=new hi,Yp=new Xt,Br=new Te,zr=new Wi,Ri=class extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Zu.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),zr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Yu.multiplyMatrices(i,Zs),Br.matrixWorld=Yu,Br.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(s*this.count),s,this.count,Ka,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new Wi,Zp=new Ct(.5,.5),ua=new P,qi=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,p-g,A-v).normalize(),s[1].setComponents(c+o,d+h,p+g,A+v).normalize(),s[2].setComponents(c+a,d+u,p+_,A+T).normalize(),s[3].setComponents(c-a,d-u,p-_,A-T).normalize(),i)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,p-m,A-b).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-b).normalize(),e===Fn)s[5].setComponents(c+l,d+f,p+m,A+b).normalize();else if(e===er)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Zp.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new Xt,Pa=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var jr=class extends mn{constructor(t=[],e=Ii,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ci=class extends mn{constructor(t,e,i=Jn,s,r,o,a=ye,l=ye,c,h=li,u=1){if(h!==li&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Ci{constructor(t,e=Jn,i=Ii,s,r,o=ye,a=ye,l,c=li){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ar=class n extends Le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(_,m,p,v,T,b,A,S,x,w,I){let R=b/x,L=A/w,F=b/2,D=A/2,O=S/2,V=x+1,q=w+1,G=0,j=0,W=new P;for(let Q=0;Q<q;Q++){let xt=Q*L-D;for(let _t=0;_t<V;_t++){let Zt=_t*R-F;W[_]=Zt*v,W[m]=xt*T,W[p]=O,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/x),u.push(1-Q/w),G+=1}}for(let Q=0;Q<w;Q++)for(let xt=0;xt<x;xt++){let _t=f+xt+V*Q,Zt=f+xt+V*(Q+1),$=f+(xt+1)+V*(Q+1),pt=f+(xt+1)+V*Q;l.push(_t,Zt,pt),l.push(Zt,$,pt),j+=6}a.addGroup(d,j,I),d+=j,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $n=class n extends Le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=i/2,p=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function v(){let b=new P,A=new P,S=0,x=(e-t)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,L=R*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,O=D*l+a,V=Math.sin(O),q=Math.cos(O);A.x=L*V,A.y=-R*i+m,A.z=L*q,u.push(A.x,A.y,A.z),b.set(V,x,q).normalize(),f.push(b.x,b.y,b.z),d.push(D,1-R),I.push(g++)}_.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=_[I][w],L=_[I+1][w],F=_[I+1][w+1],D=_[I][w+1];(t>0||I!==0)&&(h.push(R,L,D),S+=3),(e>0||I!==r-1)&&(h.push(L,F,D),S+=3)}c.addGroup(p,S,0),p+=S}function T(b){let A=g,S=new Ct,x=new P,w=0,I=b===!0?t:e,R=b===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let O=F/s*l+a,V=Math.cos(O),q=Math.sin(O);x.x=I*q,x.y=m*R,x.z=I*V,u.push(x.x,x.y,x.z),f.push(0,R,0),S.x=V*.5+.5,S.y=q*.5*R+.5,d.push(S.x,S.y),g++}for(let F=0;F<s;F++){let D=A+F,O=L+F;b===!0?h.push(O,O+1,D):h.push(O+1,O,D),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lr=class n extends $n{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class n extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new P,b=new P,A=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],T),d(e[S+1],b),d(e[S+2],A),l(T,b,A,v)}function l(v,T,b,A){let S=A+1,x=[];for(let w=0;w<=S;w++){x[w]=[];let I=v.clone().lerp(b,w/S),R=T.clone().lerp(b,w/S),L=S-w;for(let F=0;F<=L;F++)F===0&&w===S?x[w][F]=I:x[w][F]=I.clone().lerp(R,F/L)}for(let w=0;w<S;w++)for(let I=0;I<2*(S-w)-1;I++){let R=Math.floor(I/2);I%2===0?(f(x[w][R+1]),f(x[w+1][R]),f(x[w][R])):(f(x[w][R+1]),f(x[w+1][R+1]),f(x[w+1][R]))}}function c(v){let T=new P;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(v),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let v=new P;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let b=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;o.push(b,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let T=o[v+0],b=o[v+2],A=o[v+4],S=Math.max(T,b,A),x=Math.min(T,b,A);S>.9&&x<.1&&(T<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,T){let b=v*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function g(){let v=new P,T=new P,b=new P,A=new P,S=new Ct,x=new Ct,w=new Ct;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),A.copy(v).add(T).add(b).divideScalar(3);let L=m(A);_(S,R+0,v,L),_(x,R+2,T,L),_(w,R+4,b,L)}}function _(v,T,b,A){A<0&&v.x===1&&(o[T]=v.x-1),b.x===0&&b.z===0&&(o[T]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Yi=class n extends La{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Zi=class n extends Le{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new Ct,d=new P,g=new P,_=new P,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){let T=i+v*h*s,b=Math.sin(T),A=Math.cos(T);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*A,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let x=l[3*S+0]*b,w=l[3*S+1],I=l[3*S+0]*A;c.push(x,w,I)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let b=T+v*t.length,A=b,S=b+t.length,x=b+t.length+1,w=b+1;r.push(A,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ui=class n extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let T=0;T<c;T++){let b=T*u-r;g.push(b,-v,0),_.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let T=v+c*p,b=v+c*(p+1),A=v+1+c*(p+1),S=v+1+c*p;d.push(T,b,S),d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ms=class n extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],T=p/i,b=o+T*a,A=t*Math.cos(b),S=Math.sqrt(t*t-A*A),x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;u.x=-S*Math.cos(R),u.y=A,u.z=S*Math.sin(R),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(I+x,1-T),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let T=h[p][v+1],b=h[p][v],A=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&d.push(T,b,S),(p!==i-1||l<Math.PI)&&d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var to=class n extends Le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new P,d=new P,g=new P;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,b=(s+1)*_+m;l.push(p,v,b),l.push(v,T,b)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ju(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function Ju(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $p(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Ul={clone:As,merge:hn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cr=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Na=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends $i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,a=2*e-i;break;case zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=t,l=2*i-e;break;case zc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-d)*m+(1.5+d)*_+.5*g,b=d*m-d*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+v*o[c+A]+T*o[l+A]+b*o[u+A];return r}},Oa=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ba=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends $i{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],p=d*f+g*2,v=u[p],T=u[p+1],b=t*f+g*2,A=h[b],S=h[b+1],x=Kp(i,e,v,A,s);r[g]=Wf(x,_,T,S,m)}return r}};function Wf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Qp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Kp(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Wf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Qp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Tn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fa(t.settings)&&(i.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Aa:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break;case Fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;fa(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fa(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Pt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ga,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ju(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Qu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Aa;var Ji=class extends Tn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=kr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}};ka.prototype.ValueTypeName="color";var Va=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},eo=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Tn{constructor(t,e,i){super(t,e,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=kr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}};Ha.prototype.ValueTypeName="vector";var Wa=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new Wa,Xa=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},no=class extends hr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uc=new Xt,Ku=new P,tf=new P,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},da=new P,pa=new Ve,ri=new P,so=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,pa,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(da,pa,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new P,ef=new Ct,nf=new Ct,ln=class extends so{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kc=class extends io{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ro=class extends hr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},oo=class extends so{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends io{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qi=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Js=-90,js=1,ur=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Js,js,t,e);s.layers=this.layers,this.add(s);let r=new ln(Js,js,t,e);r.layers=this.layers,this.add(r);let o=new ln(Js,js,t,e);o.layers=this.layers,this.add(o);let a=new ln(Js,js,t,e);a.layers=this.layers,this.add(a);let l=new ln(Js,js,t,e);l.layers=this.layers,this.add(l);let c=new ln(Js,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},qa=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xh="\\[\\]\\.:\\/",tm=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",em="[^"+xh.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",_h),im=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),om=new RegExp("^"+nm+im+sm+rm+"$"),am=["material","materials","bones","map"],ma=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,i){let s=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){let e=om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);am.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(ma.includes(i)||ma.includes(e.objectIndex)||ma.includes(s)||ma.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Gc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var sf=new Xt,lo=class{constructor(t,e,i=0,s=1/0){this.ray=new Jr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Pt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(t,e=!0,i=[]){return Hc(t,this,i,e),i.sort(rf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hc(t[s],this,i,e);return i.sort(rf),i}};function rf(n,t){return n.distance-t.distance}function Hc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Hc(r[o],t,e,!0)}}var wh=class wh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};wh.prototype.isMatrix2=!0;var Wc=wh;function vh(n,t,e,i){let s=lm(i);switch(e){case lh:return n*t;case Ka:return n*t/s.components*s.byteLength;case tl:return n*t/s.components*s.byteLength;case ns:return n*t*2/s.components*s.byteLength;case el:return n*t*2/s.components*s.byteLength;case ch:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case nl:return n*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(n,16)*Math.max(t,8)/4;case il:case rl:return Math.max(n,8)*Math.max(t,8)/2;case al:case ll:case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cl:case _o:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case El:case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Il:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vo:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(n){switch(n){case gn:case sh:return{byteLength:1,components:1};case dr:case rh:case jn:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case Jn:case Ja:case An:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hm(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let _=f[d],m=f[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){let m=f[g];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ANISOTROPY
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:vm,batching_vertex:ym,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:km,colorspace_pars_fragment:Vm,envmap_fragment:Gm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:$m,fog_pars_fragment:Jm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:v0,map_particle_pars_fragment:y0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:E0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:$0,skinbase_vertex:J0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:K0,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:lg,worldpos_vertex:cg,background_vert:hg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distance_vert:_g,distance_frag:vg,equirect_vert:yg,equirect_frag:Mg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Eg,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:zg,shadow_vert:kg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},bo=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:bs});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=$e),new ur(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ur(1,10,null),this._boxMesh=new Te(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ii||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(n,t,e){return new bo(n,{minFilter:Pi,generateMipmaps:t,type:jn,colorSpace:Vr,depthBuffer:e})}function gr(n,t,e){return new He({name:n,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:je,blending:bs,depthTest:!1,depthWrite:!1})}function qf(n){return gr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yf(n){return gr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wg=256,Zf=256,Xg=512,Eh=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Nl(6/r),16),Wg),a=Math.min(2*o,Zf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=zl(o,!1,!1),i.texture.minFilter=$e);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ii||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nl(s),Zf),Xg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qg(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ut={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},mi={basic:{uniforms:hn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:hn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:hn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:hn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:hn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Et(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:hn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:hn([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:hn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:hn([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:hn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:hn([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:hn([ut.common,ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:hn([ut.lights,ut.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};mi.physical={uniforms:hn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Fl={r:0,b:0,g:0},Yg=new Xt,pd=new Ot;pd.set(-1,0,0,0,1,0,0,0,1);function Zg(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ii||x===es||x===uo||x===fo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let w=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Eh(n)),x.renderTarget=g.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function p(A){let S=!1,x=_(A);x===null?T(o,a):x&&x.isColor&&(T(x,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Te(new ar(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:As(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pd),c.material.toneMapped=te.getTransfer(x.colorSpace)!==ae,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Te(new ui(2,2),new He({name:"BackgroundMaterial",uniforms:As(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(Fl,gh(n)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:p,addToRenderList:v,dispose:b}}function $g(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(L,F,D,O,V){let q=!1,G=u(L,O,D,F);r!==G&&(r=G,c(r.object)),q=d(L,O,D,V),q&&g(L,O,D,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,b(L,F,D,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,F,D,O){let V=O.wireframe===!0,q=i[F.id];q===void 0&&(q={},i[F.id]=q);let G=L.isInstancedMesh===!0?L.id:0,j=q[G];j===void 0&&(j={},q[G]=j);let W=j[D.id];W===void 0&&(W={},j[D.id]=W);let Q=W[V];return Q===void 0&&(Q=f(l()),W[V]=Q),Q}function f(L){let F=[],D=[],O=[];for(let V=0;V<e;V++)F[V]=0,D[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,F,D,O){let V=r.attributes,q=F.attributes,G=0,j=D.getAttributes();for(let W in j)if(j[W].location>=0){let xt=V[W],_t=q[W];if(_t===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor)),xt===void 0||xt.attribute!==_t||_t&&xt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(L,F,D,O){let V={},q=F.attributes,G=0,j=D.getAttributes();for(let W in j)if(j[W].location>=0){let xt=q[W];xt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(xt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(xt=L.instanceColor));let _t={};_t.attribute=xt,xt&&xt.data&&(_t.data=xt.data),V[W]=_t,G++}r.attributes=V,r.attributesNum=G,r.index=O}function _(){let L=r.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function m(L){p(L,0)}function p(L,F){let D=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;D[L]=1,O[L]===0&&(n.enableVertexAttribArray(L),O[L]=1),V[L]!==F&&(n.vertexAttribDivisor(L,F),V[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let D=0,O=F.length;D<O;D++)F[D]!==L[D]&&(n.disableVertexAttribArray(D),F[D]=0)}function T(L,F,D,O,V,q,G){G===!0?n.vertexAttribIPointer(L,F,D,V,q):n.vertexAttribPointer(L,F,D,O,V,q)}function b(L,F,D,O){_();let V=O.attributes,q=D.getAttributes(),G=F.defaultAttributeValues;for(let j in q){let W=q[j];if(W.location>=0){let Q=V[j];if(Q===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let xt=Q.normalized,_t=Q.itemSize,Zt=t.get(Q);if(Zt===void 0)continue;let $=Zt.buffer,pt=Zt.type,yt=Zt.bytesPerElement,It=pt===n.INT||pt===n.UNSIGNED_INT||Q.gpuType===Ja;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Vt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ce=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)p(W.location+Lt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)m(W.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Lt=0;Lt<W.locationSize;Lt++)T(W.location+Lt,_t/W.locationSize,pt,xt,Vt*yt,(Ce+_t/W.locationSize*Lt)*yt,It)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)p(W.location+mt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let mt=0;mt<W.locationSize;mt++)T(W.location+mt,_t/W.locationSize,pt,xt,_t*yt,_t/W.locationSize*mt*yt,It)}}else if(G!==void 0){let xt=G[j];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(W.location,xt);break;case 3:n.vertexAttrib3fv(W.location,xt);break;case 4:n.vertexAttrib4fv(W.location,xt);break;default:n.vertexAttrib1fv(W.location,xt)}}}}v()}function A(){I();for(let L in i){let F=i[L];for(let D in F){let O=F[D];for(let V in O){let q=O[V];for(let G in q)h(q[G].object),delete q[G];delete O[V]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let D in F){let O=F[D];for(let V in O){let q=O[V];for(let G in q)h(q[G].object),delete q[G];delete O[V]}}delete i[L.id]}function x(L){for(let F in i){let D=i[F];for(let O in D){let V=D[O];if(V[L.id]===void 0)continue;let q=V[L.id];for(let G in q)h(q[G].object),delete q[G];delete V[L.id]}}}function w(L){for(let F in i){let D=i[F],O=L.isInstancedMesh===!0?L.id:0,V=D[O];if(V!==void 0){for(let q in V){let G=V[q];for(let j in G)h(G[j].object),delete G[j];delete V[q]}delete D[O],Object.keys(D).length===0&&delete i[F]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Jg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==En&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==gn&&x!==An&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:S}}function Qg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Zn,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,T=v*4,b=p.clippingState||null;l.value=b,b=h(g,f,T,d);for(let A=0;A!==T;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,b=d;T!==_;++T,b+=4)o.copy(u[T]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var $f=256,Kg=3,tx=20,md=256,gd=16,ex=3,nx=new P,ix=new Et,kl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=nx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ix));let m=new ur(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($f,Nl(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===es?this._setSize(t.image.length===0?$f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),i=Math.log2(t)-Kg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sx(),this._integrationMaterial=rx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ex)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(md*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ox());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function sx(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function rx(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function ox(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tx}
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
	`)}function ax(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===uo||d===fo)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new bo(g.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===uo||d===fo,_=d===Ii||d===es;if(g||_){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new kl(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new kl(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===uo?f.mapping=Ii:d===fo&&(f.mapping=es),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function lx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ai("WebGLRenderer: "+i+" extension not supported."),s}}}function cx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,T=m.count>=65535?$r:Zr,b=new T(Math.ceil(v/3)*6,1),A=b.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,I=0;w<v;w+=3){let R=x[w+0],L=x[w+1],F=x[w+2];A[I++]=R,A[I++]=L,A[I++]=L,A[I++]=F,A[I++]=F,A[I++]=R}}else{p=m.version;for(let x=0,w=0;x<v;x+=3){let I=x+0,R=x+1,L=x+2;A[w++]=I,A[w++]=R,A[w++]=R,A[w++]=L,A[w++]=L,A[w++]=I}}b.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function hx(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ux(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fx(n,t,e){let i=new WeakMap,s=new ue;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let I=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let b=a.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*A*4*u),x=new Wr(S,b,A,u);x.type=An,x.needsUpdate=!0;let w=T*4;for(let R=0;R<u;R++){let L=m[R],F=p[R],D=v[R],O=b*A*4*R;for(let V=0;V<L.count;V++){let q=V*w;d===!0&&(s.fromBufferAttribute(L,V),S[O+q+0]=s.x,S[O+q+1]=s.y,S[O+q+2]=s.z,S[O+q+3]=0),g===!0&&(s.fromBufferAttribute(F,V),S[O+q+4]=s.x,S[O+q+5]=s.y,S[O+q+6]=s.z,S[O+q+7]=0),_===!0&&(s.fromBufferAttribute(D,V),S[O+q+8]=s.x,S[O+q+9]=s.y,S[O+q+10]=s.z,S[O+q+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ct(b,A)},i.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var px={[Jc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Kc]:"CUSTOM_TONE_MAPPING"};function mx(n,t,e,i,s,r){let o=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Le;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let u=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new oo(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,T=[],b=!1,A=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<T.length;w++){let I=T[w];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){T=S,b=T.length>0&&T[0].isRenderPass===!0;let x=o.width,w=o.height;T.length>0&&a===null&&(a=new wn(x,w,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(x,w,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ci(x,w),r===!0&&(c.format=di,c.type=Ts)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let L=T[R];L.setSize&&L.setSize(x,w),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===fi&&T.length===0)return!1;if(v=x,x!==null){let w=x.width,I=x.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return b===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=fi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=p,m=!0;let x=performance.now(),w=(x-A)/1e3;A=x;let I=o,R=a;for(let L=0;L<T.length;L++){let F=T[L];F.enabled!==!1&&(F.render(S,R,I,w),F.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,u.defines={},te.getTransfer(g)===ae&&(u.defines.SRGB_TRANSFER="");let L=px[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var xd=new mn,_d=new Ci(1,1),vd=new Qr(1),yd=new Wr,Md=new Ia,Sd=new jr,Jf=[],jf=[],Qf=new Float32Array(16),Kf=new Float32Array(9),td=new Float32Array(4);function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Gl(n,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Be(e,i)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Kf.set(i),n.uniformMatrix3fv(this.addr,!1,Kf),Be(e,i)}}function Sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Qf.set(i),n.uniformMatrix4fv(this.addr,!1,Qf),Be(e,i)}}function bx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function Hl(n){return n.version===0&&(n.compareFunction=fh,n.needsUpdate=!0),n}function Px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hl(_d):r=xd,e.setTexture2D(t||r,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Md,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hl(vd):r=Sd,e.setTextureCube(t||r,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yd,s)}function Ux(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return _x;case 35666:return vx;case 35674:return yx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Ex;case 36294:return Rx;case 36295:return Cx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}function Fx(n,t){n.uniform1fv(this.addr,t)}function Ox(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bx(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function zx(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function kx(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vx(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gx(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hx(n,t){n.uniform1iv(this.addr,t)}function Wx(n,t){n.uniform2iv(this.addr,t)}function Xx(n,t){n.uniform3iv(this.addr,t)}function qx(n,t){n.uniform4iv(this.addr,t)}function Yx(n,t){n.uniform1uiv(this.addr,t)}function Zx(n,t){n.uniform2uiv(this.addr,t)}function $x(n,t){n.uniform3uiv(this.addr,t)}function Jx(n,t){n.uniform4uiv(this.addr,t)}function jx(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Hl(_d):o=xd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Qx(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Md,r[o])}function Kx(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Hl(vd):o=Sd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function t_(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yd,r[o])}function e_(n){switch(n){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return zx;case 35674:return kx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return $x;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return t_}}var Rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ux(e.type)}},Ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Th=/(\w+)(\])?(\[|\.)?/g;function ed(n,t){n.seq.push(t),n.map[t.id]=t}function n_(n,t,e){let i=n.name,s=i.length;for(Th.lastIndex=0;;){let r=Th.exec(i),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ed(e,c===void 0?new Rh(a,n,t):new Ch(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ih(a),ed(e,u)),e=u}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);n_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function nd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var i_=37297,s_=0;function r_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var id=new Ot;function o_(n){te._getMatrix(id,te.workingColorSpace,n);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case Gr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r_(n.getShaderSource(t),a)}else return r}function a_(n,t){let e=o_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Jc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[ho]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[Kc]:"Custom"};function c_(n,t){let e=l_[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new P;function h_(){te.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function f_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function So(n){return n!==""}function rd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function od(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(p_,m_)}function m_(n,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(n){return n.replace(g_,x_)}function x_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var __={[Ss]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function v_(n){return __[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[es]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S_={[Za]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function b_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=v_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M_(e),u=b_(e),f=u_(e),d=f_(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(So).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(So).join(`
`),m.length>0&&(m+=`
`)):(_=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==fi?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),h_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),o=Ph(o),o=rd(o,e),o=od(o,e),a=Ph(a),a=rd(a,e),a=od(a,e),o=ad(o),a=ad(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+o,T=p+m+a,b=nd(s,s.VERTEX_SHADER,v),A=nd(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(A)||"",O=L.trim(),V=F.trim(),q=D.trim(),G=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,A);else{let W=sd(s,b,"vertex"),Q=sd(s,A,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+Q)}else O!==""?Ft("WebGLProgram: Program Info Log:",O):(V===""||q==="")&&(j=!1);j&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(b),s.deleteShader(A),x=new mr(s,g),w=d_(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,i_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var T_=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Dh(t),e.set(t,i)),i}},Dh=class{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}};function A_(n){return n===ns||n===_o||n===vo}function E_(n,t,e,i,s,r){let o=new sr,a=new Lh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,I,R,L,F){let D=R.fog,O=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||V,q),j=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,xt=Q!==void 0?Q.length:0,_t=0;O.morphAttributes.position!==void 0&&(_t=1),O.morphAttributes.normal!==void 0&&(_t=2),O.morphAttributes.color!==void 0&&(_t=3);let Zt,$,pt,yt;if(j){let dt=mi[j];Zt=dt.vertexShader,$=dt.fragmentShader}else{Zt=x.vertexShader,$=x.fragmentShader;let dt=a.getVertexShaderStage(x),Ht=a.getFragmentShaderStage(x);a.update(x,dt,Ht),pt=dt.id,yt=Ht.id}let It=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Vt=L.isInstancedMesh===!0,Ce=L.isBatchedMesh===!0,Lt=!!x.map,le=!!x.matcap,ge=!!G,Qt=ge&&G.isPMREMTexture===!0,Ye=!!x.aoMap,be=!!x.lightMap,Pn=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Vn=!!x.displacementMap,Ze=!!x.emissiveMap,yn=!!x.metalnessMap,Ln=!!x.roughnessMap,Dn=x.anisotropy>0,U=x.clearcoat>0,Nn=x.diffuseRoughness>0,_e=x.dispersion>0,ve=x.retroreflectivity>0,ot=x.iridescence>0,Ue=x.sheen>0,Dt=x.transmission>0,kt=Dn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,K=Nn&&!!x.diffuseRoughnessMap,J=ot&&!!x.iridescenceMap,st=ot&&!!x.iridescenceThicknessMap,at=Ue&&!!x.sheenColorMap,Y=Ue&&!!x.sheenRoughnessMap,Z=!!x.specularMap,rt=!!x.specularColorMap,vt=!!x.specularIntensityMap,C=Dt&&!!x.transmissionMap,X=Dt&&!!x.thicknessMap,tt=!!x.gradientMap,nt=!!x.alphaMap,ht=x.alphaTest>0,ft=!!x.alphaHash,Nt=!!x.extensions,et=fi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(et=n.toneMapping);let Gt=Qt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Tt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Zt,fragmentShader:$,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ce,batchingColor:Ce&&L._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&L.instanceColor!==null,instancingMorph:Vt&&L.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:le,envMap:ge,envMapMode:ge&&G.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Gt.length-1:null,envMapSize:Qt?Gt[0].width:null,aoMap:Ye,lightMap:be,bumpMap:Pn,normalMap:xe,displacementMap:Vn,emissiveMap:Ze,normalMapObjectSpace:xe&&x.normalMapType===Pf,normalMapTangentSpace:xe&&x.normalMapType===Dl,packedNormalMap:xe&&x.normalMapType===Dl&&A_(x.normalMap.format),metalnessMap:yn,roughnessMap:Ln,anisotropy:Dn,anisotropyMap:kt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:Nn,diffuseRoughnessMap:K,dispersion:_e,retroreflection:ve,iridescence:ot,iridescenceMap:J,iridescenceThicknessMap:st,sheen:Ue,sheenColorMap:at,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:rt,specularIntensityMap:vt,transmission:Dt,transmissionMap:C,thicknessMap:X,gradientMap:tt,opaque:x.transparent===!1&&x.blending===ts&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:ht,alphaHash:ft,combine:x.combine,mapUv:Lt&&d(x.map.channel),aoMapUv:Ye&&d(x.aoMap.channel),lightMapUv:be&&d(x.lightMap.channel),bumpMapUv:Pn&&d(x.bumpMap.channel),normalMapUv:xe&&d(x.normalMap.channel),displacementMapUv:Vn&&d(x.displacementMap.channel),emissiveMapUv:Ze&&d(x.emissiveMap.channel),metalnessMapUv:yn&&d(x.metalnessMap.channel),roughnessMapUv:Ln&&d(x.roughnessMap.channel),anisotropyMapUv:kt&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:at&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(x.sheenRoughnessMap.channel),specularMapUv:Z&&d(x.specularMap.channel),specularColorMapUv:rt&&d(x.specularColorMap.channel),specularIntensityMapUv:vt&&d(x.specularIntensityMap.channel),transmissionMapUv:C&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:nt&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xe||Dn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Lt||nt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:_t,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:Ze&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Bn,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let w=f[x.type],I;if(w){let R=mi[w];I=Ul.clone(R.uniforms)}else I=x.uniforms;return I}function T(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new w_(n,w,x,s),c.push(I),h.set(w,I)),I}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function R_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function C_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,_,m,p){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:p},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=p),t++,v}function l(f,d,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let T=a(f,d,g,_,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(f,d,g,_,m,p){let v=a(f,d,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||C_),i.length>1&&i.sort(d||cd),s.length>1&&s.sort(d||cd)}function u(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function I_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new hd,n.set(i,[o])):s>=r.length?(o=new hd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function P_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Et};break;case"SpotLight":e={position:new P,direction:new P,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var D_=0;function N_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U_(n){let t=new P_,e=L_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Xt,o=new Xt;function a(c){let h=0,u=0,f=0,d=0,g=0,_=0,m=0,p=0,v=0,T=0,b=0,A=0,S=0,x=0,w=0,I=0;c.sort(N_);for(let L=0,F=c.length;L<F;L++){let D=c[L],O=D.color,V=D.intensity,q=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ns?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*V,u+=O.g*V,f+=O.b*V;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=G;let xt=W.getViewportCount();for(let _t=0;_t<xt;_t++)i.sunShadowMatrix[_+_t]=W.getMatrix(_t),i.sunShadowCascade[_+_t]=W._cascadeData[_t];_+=xt,g++}i.sun[d]=j,d++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=D.shadow.matrix,A++}i.directional[m]=j,m++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(O).multiplyScalar(V),j.distance=q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[v]=j;let W=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,W.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[v]=W.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=G,x++}v++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(O).multiplyScalar(V),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=j,T++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[p]=Q,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=j,p++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(V),j.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[b]=j,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==b||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=b,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=w,i.version=D_++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let b=c[v];if(b.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function ud(n){let t=new U_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ud(n),t.set(s,[a])):r>=o.length?(a=new ud(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`,z_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],k_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],fd=new Xt,Mo=new P,Ah=new P;function V_(n,t,e){let i=new qi,s=new Ct,r=new Ct,o=new ue,a=new Na,l=new Ua,c={},h=e.maxTextureSize,u={[Ki]:je,[je]:Ki,[Bn]:Bn},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let p=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===lf&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(bs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=S.length;O<V;O++){let q=S[O],G=q.shadow;if(G===void 0){Ft("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===fr){if(q.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new wn(s.x,s.y,{format:ns,type:jn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Ci(s.x,s.y,An),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=li,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye}else q.isPointLight?(G.map=new bo(s.x),G.map.depthTexture=new Qr(s.x,Jn)):(G.map=new wn(s.x,s.y),G.map.depthTexture=new Ci(s.x,s.y,Jn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=li,this.type===Ss?(G.map.depthTexture.compareFunction=W?uh:hh,G.map.depthTexture.minFilter=$e,G.map.depthTexture.magFilter=$e):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,w);let xt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let _t=0;_t<Q;_t++){let Zt=G.getCamera(_t);if(q.isPointLight){let $=G.camera,pt=G.matrix,yt=q.distance||$.far;yt!==$.far&&($.far=yt,$.updateProjectionMatrix()),Mo.setFromMatrixPosition(q.matrixWorld),$.position.copy(Mo),Ah.copy($.position),Ah.add(z_[_t]),$.up.copy(k_[_t]),$.lookAt(Ah),$.updateMatrixWorld(),pt.makeTranslation(-Mo.x,-Mo.y,-Mo.z),fd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fd,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,_t),n.clear();else{_t===0&&(n.setRenderTarget(G.map),n.clear());let $=G.getViewport(_t);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}i=G.getFrustum(_t),b(x,w,Zt,q,xt,this.type)}G.isPointLightShadow!==!0&&this.type===fr&&v(G,w),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,L)};function v(S,x){let w=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:ns,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,w,d,_,null)}function T(S,x,w,I){let R=null,L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,D=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let V=O[D];V===void 0&&(V=R.clone(),O[D]=V,x.addEventListener("dispose",A)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,I===fr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=w}return R}function b(S,x,w,I,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===fr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let O=t.update(S),V=S.material;if(Array.isArray(V)){let q=O.groups;for(let G=0,j=q.length;G<j;G++){let W=q[G],Q=V[W.materialIndex];if(Q&&Q.visible){let xt=T(S,Q,I,L);S.onBeforeShadow(n,S,x,w,O,xt,W),n.renderBufferDirect(w,null,O,xt,S,W),S.onAfterShadow(n,S,x,w,O,xt,W)}}}else if(V.visible){let q=T(S,V,I,L);S.onBeforeShadow(n,S,x,w,O,q,null),n.renderBufferDirect(w,null,O,q,S,null),S.onAfterShadow(n,S,x,w,O,q,null)}}let D=S.children;for(let O=0,V=D.length;O<V;O++)b(D[O],x,w,I,R,L)}function A(S){S.target.removeEventListener("dispose",A);for(let w in c){let I=c[w],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function G_(n,t){function e(){let C=!1,X=new ue,tt=null,nt=new ue(0,0,0,0);return{setMask:function(ht){tt!==ht&&!C&&(n.colorMask(ht,ht,ht,ht),tt=ht)},setLocked:function(ht){C=ht},setClear:function(ht,ft,Nt,et,Gt){Gt===!0&&(ht*=et,ft*=et,Nt*=et),X.set(ht,ft,Nt,et),nt.equals(X)===!1&&(n.clearColor(ht,ft,Nt,et),nt.copy(X))},reset:function(){C=!1,tt=null,nt.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,tt=null,nt=null,ht=null;return{setReversed:function(ft){if(X!==ft){let Nt=t.get("EXT_clip_control");ft?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let et=ht;ht=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ft){ft?mt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(ft){tt!==ft&&!C&&(n.depthMask(ft),tt=ft)},setFunc:function(ft){if(X&&(ft=Gf[ft]),nt!==ft){switch(ft){case _a:n.depthFunc(n.NEVER);break;case va:n.depthFunc(n.ALWAYS);break;case ya:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Ma:n.depthFunc(n.EQUAL);break;case Sa:n.depthFunc(n.GEQUAL);break;case ba:n.depthFunc(n.GREATER);break;case wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=ft}},setLocked:function(ft){C=ft},setClear:function(ft){ht!==ft&&(ht=ft,X&&(ft=1-ft),n.clearDepth(ft))},reset:function(){C=!1,tt=null,nt=null,ht=null,X=!1}}}function s(){let C=!1,X=null,tt=null,nt=null,ht=null,ft=null,Nt=null,et=null,Gt=null;return{setTest:function(Tt){C||(Tt?mt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Tt){X!==Tt&&!C&&(n.stencilMask(Tt),X=Tt)},setFunc:function(Tt,dt,Ht){(tt!==Tt||nt!==dt||ht!==Ht)&&(n.stencilFunc(Tt,dt,Ht),tt=Tt,nt=dt,ht=Ht)},setOp:function(Tt,dt,Ht){(ft!==Tt||Nt!==dt||et!==Ht)&&(n.stencilOp(Tt,dt,Ht),ft=Tt,Nt=dt,et=Ht)},setLocked:function(Tt){C=Tt},setClear:function(Tt){Gt!==Tt&&(n.clearStencil(Tt),Gt=Tt)},reset:function(){C=!1,X=null,tt=null,nt=null,ht=null,ft=null,Nt=null,et=null,Gt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,b=null,A=null,S=null,x=null,w=new Et(0,0,0),I=0,R=!1,L=null,F=null,D=null,O=null,V=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let Q=null,xt={},_t=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),$=new ue().fromArray(_t),pt=new ue().fromArray(Zt);function yt(C,X,tt,nt){let ht=new Uint8Array(4),ft=n.createTexture();n.bindTexture(C,ft),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<tt;Nt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(X+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return ft}let It={};It[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(Ks),xe(!1),Vn(Xc),mt(n.CULL_FACE),be(bs);function mt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Vt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Ce(C,X){return C===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[C]===X?!1:(n.bindFramebuffer(C,X),f[C]=X,!0)}function Lt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),f[C]||null}function le(C,X){let tt=g,nt=!1;if(C){tt=d.get(X),tt===void 0&&(tt=[],d.set(X,tt));let ht=C.textures;if(tt.length!==ht.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Nt=ht.length;ft<Nt;ft++)tt[ft]=n.COLOR_ATTACHMENT0+ft;tt.length=ht.length,nt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,nt=!0);nt&&n.drawBuffers(tt)}function ge(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let Qt={[ws]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};Qt[ff]=n.MIN,Qt[df]=n.MAX;let Ye={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[_f]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[Af]:n.ONE_MINUS_CONSTANT_ALPHA};function be(C,X,tt,nt,ht,ft,Nt,et,Gt,Tt){if(C===bs){m===!0&&(Vt(n.BLEND),m=!1);return}if(m===!1&&(mt(n.BLEND),m=!0),C!==cf){if(C!==p||Tt!==R){if((v!==ws||A!==ws)&&(n.blendEquation(n.FUNC_ADD),v=ws,A=ws),Tt)switch(C){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pt("WebGLState: Invalid blending: ",C);break}else switch(C){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",C);break}T=null,b=null,S=null,x=null,w.set(0,0,0),I=0,p=C,R=Tt}return}ht=ht||X,ft=ft||tt,Nt=Nt||nt,(X!==v||ht!==A)&&(n.blendEquationSeparate(Qt[X],Qt[ht]),v=X,A=ht),(tt!==T||nt!==b||ft!==S||Nt!==x)&&(n.blendFuncSeparate(Ye[tt],Ye[nt],Ye[ft],Ye[Nt]),T=tt,b=nt,S=ft,x=Nt),(et.equals(w)===!1||Gt!==I)&&(n.blendColor(et.r,et.g,et.b,Gt),w.copy(et),I=Gt),p=C,R=!1}function Pn(C,X){C.side===Bn?Vt(n.CULL_FACE):mt(n.CULL_FACE);let tt=C.side===je;X&&(tt=!tt),xe(tt),C.blending===ts&&C.transparent===!1?be(bs):be(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let nt=C.stencilWrite;a.setTest(nt),nt&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),yn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function Vn(C){C!==of?(mt(n.CULL_FACE),C!==F&&(C===Xc?n.cullFace(n.BACK):C===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),F=C}function Ze(C){C!==D&&(G&&n.lineWidth(C),D=C)}function yn(C,X,tt){C?(mt(n.POLYGON_OFFSET_FILL),(O!==X||V!==tt)&&(O=X,V=tt,o.getReversed()&&(X=-X,tt=-tt),n.polygonOffset(X,tt))):Vt(n.POLYGON_OFFSET_FILL)}function Ln(C){C?mt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function Dn(C){C===void 0&&(C=n.TEXTURE0+q-1),Q!==C&&(n.activeTexture(C),Q=C)}function U(C,X,tt){tt===void 0&&(Q===null?tt=n.TEXTURE0+q-1:tt=Q);let nt=xt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},xt[tt]=nt),(nt.type!==C||nt.texture!==X)&&(Q!==tt&&(n.activeTexture(tt),Q=tt),n.bindTexture(C,X||It[C]),nt.type=C,nt.texture=X)}function Nn(){let C=xt[Q];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function ot(){try{n.texSubImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Dt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function E(){try{n.texStorage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function B(){try{n.texImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function K(){try{n.texImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function J(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function st(C,X){u[C]!==X&&(n.pixelStorei(C,X),u[C]=X)}function at(C){$.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function Y(C){pt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),pt.copy(C))}function Z(C,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(C);nt===void 0&&(nt=n.getUniformBlockIndex(X,C.name),n.uniformBlockBinding(X,nt,nt),tt.set(C,nt))}function rt(C,X,tt){let ht=c.get(X).get(C);l[ht]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ht,tt),l[ht]=tt)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,xt={},f={},l={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,b=null,A=null,S=null,x=null,w=new Et(0,0,0),I=0,R=!1,L=null,F=null,D=null,O=null,V=null,$.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Vt,bindFramebuffer:Ce,getBoundFramebuffer:Lt,drawBuffers:le,useProgram:ge,setBlending:be,setMaterial:Pn,setFlipSided:xe,setCullFace:Vn,setLineWidth:Ze,setPolygonOffset:yn,setScissorTest:Ln,activeTexture:Dn,bindTexture:U,unbindTexture:Nn,compressedTexImage2D:_e,compressedTexImage3D:ve,texImage2D:B,texImage3D:K,pixelStorei:st,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:rt,texStorage2D:E,texStorage3D:y,texSubImage2D:ot,texSubImage3D:Ue,compressedTexSubImage2D:Dt,compressedTexSubImage3D:kt,scissor:at,viewport:Y,reset:vt}}function H_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return m?new OffscreenCanvas(E,y):Hr("canvas")}function v(E,y,B){let K=1,J=kt(E);if((J.width>B||J.height>B)&&(K=B/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let st=Math.floor(K*J.width),at=Math.floor(K*J.height);f===void 0&&(f=p(st,at));let Y=y?p(st,at):f;return Y.width=st,Y.height=at,Y.getContext("2d").drawImage(E,0,0,st,at),Ft("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+at+")."),Y}else return"data"in E&&Ft("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function T(E){return E.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,y,B,K,J,st=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let at;K&&(at=t.get("EXT_texture_norm16"),at||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8),B===n.UNSIGNED_SHORT&&at&&(Y=at.R16_EXT),B===n.SHORT&&at&&(Y=at.R16_SNORM_EXT)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),y===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8),B===n.UNSIGNED_SHORT&&at&&(Y=at.RG16_EXT),B===n.SHORT&&at&&(Y=at.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_SHORT&&at&&(Y=at.RGB16_EXT),B===n.SHORT&&at&&(Y=at.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){let Z=st?Gr:te.getTransfer(J);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=Z===ae?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&at&&(Y=at.RGBA16_EXT),B===n.SHORT&&at&&(Y=at.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(E,y){let B;return E?y===null||y===Jn||y===Ts?B=n.DEPTH24_STENCIL8:y===An?B=n.DEPTH32F_STENCIL8:y===dr&&(B=n.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Jn||y===Ts?B=n.DEPTH_COMPONENT24:y===An?B=n.DEPTH_COMPONENT32F:y===dr&&(B=n.DEPTH_COMPONENT16),B}function w(E,y){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==ye&&E.minFilter!==$e?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);i.get(E).__ref=y,g.add(y),_.register(E,y,y)}function R(E){let y=i.get(E).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function L(E){D(E.target)}function F(E){O(E.target)}function D(E){E.removeEventListener("dispose",L),R(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),j(E)}function V(){for(let E of g){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):D(y))}g.clear(),u.clear()}function q(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,K=d.get(B);if(K){let J=K[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(E),Object.keys(K).length===0&&d.delete(B)}i.remove(E)}function G(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,K=d.get(B);delete K[y.__cacheKey],o.memory.textures--}function j(E){let y=i.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&D(B),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let st=0;st<y.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(y.__webglFramebuffer[J][st]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let K=E.textures;for(let J=0,st=K.length;J<st;J++){let at=i.get(K[J]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(K[J])}i.remove(E)}let W=0;function Q(){W=0}function xt(){return W}function _t(E){W=E}function Zt(){let E=W;return E>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function $(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function pt(E,y){let B=i.get(E);if(E.isVideoTexture&&Ue(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let K=E.image;if(K===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{be(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function yt(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){be(B,E,y);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function It(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){be(B,E,y);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function mt(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Pn(B,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let Vt={[tr]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},Ce={[ye]:n.NEAREST,[$a]:n.NEAREST_MIPMAP_NEAREST,[ih]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[Cf]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},Lt={[Df]:n.NEVER,[fh]:n.ALWAYS,[Nf]:n.LESS,[hh]:n.LEQUAL,[Uf]:n.EQUAL,[uh]:n.GEQUAL,[Ff]:n.GREATER,[Of]:n.NOTEQUAL};function le(E,y){let B=y.magFilter,K=y.minFilter;if(y.type===An&&y.format!==li&&y.format!==di&&t.has("OES_texture_float_linear")===!1&&((B!==ye||K!==ye&&K!==$a)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ye,K=K!==ye&&K!==$e&&y.mipmaps.length>0?$a:ye),n.texParameteri(E,n.TEXTURE_WRAP_S,Vt[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Vt[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Vt[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ce[B]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ce[K]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ye||y.minFilter!==ih&&y.minFilter!==Pi||y.type===An&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ge(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",L),I(y));let K=y.source,J=d.get(K);J===void 0&&(J={},d.set(K,J));let st=$(y);if(st!==E.__cacheKey){J[st]===void 0&&(J[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[st].usedTimes++;let at=J[E.__cacheKey];at!==void 0&&(J[E.__cacheKey].usedTimes--,at.usedTimes===0&&G(y)),E.__cacheKey=st,E.__webglTexture=J[st].texture}return B}function Qt(E,y,B){return Math.floor(Math.floor(E/B)/y)}function Ye(E,y,B,K){let st=E.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,K,y.data);else{st.sort((vt,C)=>vt.start-C.start);let at=0;for(let vt=1;vt<st.length;vt++){let C=st[at],X=st[vt],tt=C.start+C.count,nt=Qt(X.start,y.width,4),ht=Qt(C.start,y.width,4);X.start<=tt+1&&nt===ht&&Qt(X.start+X.count-1,y.width,4)===nt?C.count=Math.max(C.count,X.start+X.count-C.start):(++at,st[at]=X)}st.length=at+1;let Y=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let vt=0,C=st.length;vt<C;vt++){let X=st[vt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ht=tt%y.width,ft=Math.floor(tt/y.width),Nt=nt,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,ht,ft,Nt,et,B,K,y.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt)}}function be(E,y,B){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);let J=ge(E,y),st=y.source;e.bindTexture(K,E.__webglTexture,n.TEXTURE0+B);let at=i.get(st);if(st.version!==at.__version||J===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let et=te.getPrimaries(te.workingColorSpace),Gt=y.colorSpace===Li?null:te.getPrimaries(y.colorSpace),Tt=y.colorSpace===Li||et===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=v(y.image,!1,s.maxTextureSize);Z=Dt(y,Z);let rt=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),C=S(y.internalFormat,rt,vt,y.normalized,y.colorSpace,y.isVideoTexture);le(K,y);let X,tt=y.mipmaps,nt=y.isVideoTexture!==!0,ht=at.__version===void 0||J===!0,ft=st.dataReady,Nt=w(y,Z);if(y.isDepthTexture)C=x(y.format===di,y.type),ht&&(nt?e.texStorage2D(n.TEXTURE_2D,1,C,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,C,Z.width,Z.height,0,rt,vt,null));else if(y.isDataTexture)if(tt.length>0){nt&&ht&&e.texStorage2D(n.TEXTURE_2D,Nt,C,tt[0].width,tt[0].height);for(let et=0,Gt=tt.length;et<Gt;et++)X=tt[et],nt?ft&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,X.width,X.height,rt,vt,X.data):e.texImage2D(n.TEXTURE_2D,et,C,X.width,X.height,0,rt,vt,X.data);y.generateMipmaps=!1}else nt?(ht&&e.texStorage2D(n.TEXTURE_2D,Nt,C,Z.width,Z.height),ft&&Ye(y,Z,rt,vt)):e.texImage2D(n.TEXTURE_2D,0,C,Z.width,Z.height,0,rt,vt,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){nt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,C,tt[0].width,tt[0].height,Z.depth);for(let et=0,Gt=tt.length;et<Gt;et++)if(X=tt[et],y.format!==En)if(rt!==null)if(nt){if(ft)if(y.layerUpdates.size>0){let Tt=vh(X.width,X.height,y.format,y.type);for(let dt of y.layerUpdates){let Ht=X.data.subarray(dt*Tt/X.data.BYTES_PER_ELEMENT,(dt+1)*Tt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,dt,X.width,X.height,1,rt,Ht)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Z.depth,rt,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Z.depth,0,X.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Z.depth,rt,vt,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Z.depth,0,rt,vt,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{nt&&ht&&e.texStorage2D(n.TEXTURE_2D,Nt,C,tt[0].width,tt[0].height);for(let et=0,Gt=tt.length;et<Gt;et++)X=tt[et],y.format!==En?rt!==null?nt?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,X.width,X.height,rt,X.data):e.compressedTexImage2D(n.TEXTURE_2D,et,C,X.width,X.height,0,X.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ft&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,X.width,X.height,rt,vt,X.data):e.texImage2D(n.TEXTURE_2D,et,C,X.width,X.height,0,rt,vt,X.data)}else if(y.isDataArrayTexture)if(nt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,C,Z.width,Z.height,Z.depth),ft)if(y.layerUpdates.size>0){let et=vh(Z.width,Z.height,y.format,y.type);for(let Gt of y.layerUpdates){let Tt=Z.data.subarray(Gt*et/Z.data.BYTES_PER_ELEMENT,(Gt+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Gt,Z.width,Z.height,1,rt,vt,Tt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,rt,vt,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,rt,vt,Z.data);else if(y.isData3DTexture)nt?(ht&&e.texStorage3D(n.TEXTURE_3D,Nt,C,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,rt,vt,Z.data)):e.texImage3D(n.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,rt,vt,Z.data);else if(y.isFramebufferTexture){if(ht)if(nt)e.texStorage2D(n.TEXTURE_2D,Nt,C,Z.width,Z.height);else{let et=Z.width,Gt=Z.height;for(let Tt=0;Tt<Nt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,C,et,Gt,0,rt,vt,null),et>>=1,Gt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let et=n.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==et){et.appendChild(Z),u.add(y),et.onpaint=Ht=>{let Ie=Ht.changedElements;for(let Gn of u)Ie.includes(Gn.image)&&(Gn.needsUpdate=!0)},et.requestPaint();return}let Gt;try{Gt=et.getElementImageDefaultSize(Z)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;et.requestPaint();return}let Tt=Math.ceil(Gt.width),dt=Math.ceil(Gt.height);if(Tt===0||dt===0)return;(ht||E.__width!==Tt||E.__height!==dt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Tt,dt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Tt,E.__height=dt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Tt,height:dt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ht){let et=kt(tt[0]);e.texStorage2D(n.TEXTURE_2D,Nt,C,et.width,et.height)}for(let et=0,Gt=tt.length;et<Gt;et++)X=tt[et],nt?ft&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,rt,vt,X):e.texImage2D(n.TEXTURE_2D,et,C,rt,vt,X);y.generateMipmaps=!1}else if(nt){if(ht){let et=kt(Z);e.texStorage2D(n.TEXTURE_2D,Nt,C,et.width,et.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,vt,Z)}else e.texImage2D(n.TEXTURE_2D,0,C,rt,vt,Z);T(y)&&y.mipmapsAutoUpdate===!0&&b(K),at.__version=st.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Pn(E,y,B){if(y.image.length!==6)return;let K=ge(E,y),J=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let st=i.get(J);if(J.version!==st.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let at=te.getPrimaries(te.workingColorSpace),Y=y.colorSpace===Li?null:te.getPrimaries(y.colorSpace),Z=y.colorSpace===Li||at===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let rt=y.isCompressedTexture||y.image[0].isCompressedTexture,vt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let dt=0;dt<6;dt++)!rt&&!vt?C[dt]=v(y.image[dt],!0,s.maxCubemapSize):C[dt]=vt?y.image[dt].image:y.image[dt],C[dt]=Dt(y,C[dt]);let X=C[0],tt=r.convert(y.format,y.colorSpace),nt=r.convert(y.type),ht=S(y.internalFormat,tt,nt,y.normalized,y.colorSpace),ft=y.isVideoTexture!==!0,Nt=st.__version===void 0||K===!0,et=J.dataReady,Gt=w(y,X);le(n.TEXTURE_CUBE_MAP,y);let Tt;if(y.isDepthTexture){if(ht=x(y.format===di,y.type),Nt)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,X.width,X.height);else for(let dt=0;dt<6;dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,X.width,X.height,0,tt,nt,null)}else if(rt){ft&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,ht,X.width,X.height);for(let dt=0;dt<6;dt++){Tt=C[dt].mipmaps;for(let Ht=0;Ht<Tt.length;Ht++){let Ie=Tt[Ht];y.format!==En?tt!==null?ft?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Ie.width,Ie.height,tt,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,ht,Ie.width,Ie.height,0,Ie.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Ie.width,Ie.height,tt,nt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,ht,Ie.width,Ie.height,0,tt,nt,Ie.data)}}}else{if(Tt=y.mipmaps,ft&&Nt){Tt.length>0&&Gt++;let dt=kt(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,ht,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(vt){ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,C[dt].width,C[dt].height,tt,nt,C[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,C[dt].width,C[dt].height,0,tt,nt,C[dt].data);for(let Ht=0;Ht<Tt.length;Ht++){let Gn=Tt[Ht].image[dt].image;ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,Gn.width,Gn.height,tt,nt,Gn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,ht,Gn.width,Gn.height,0,tt,nt,Gn.data)}}else{ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,nt,C[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,tt,nt,C[dt]);for(let Ht=0;Ht<Tt.length;Ht++){let Ie=Tt[Ht];ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,tt,nt,Ie.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,ht,tt,nt,Ie.image[dt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),st.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function xe(E,y,B,K,J,st){let at=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Z=S(B.internalFormat,at,Y,B.normalized,B.colorSpace),rt=i.get(y),vt=i.get(B);if(vt.__renderTarget=y,!rt.__hasExternalTextures){let C=Math.max(1,y.width>>st),X=Math.max(1,y.height>>st);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,st,Z,C,X,y.depth,0,at,Y,null):e.texImage2D(J,st,Z,C,X,0,at,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ot(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,J,vt.__webglTexture,0,ve(y)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,J,vt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vn(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,J=K&&K.isDepthTexture?K.type:null,st=x(y.stencilBuffer,J),at=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(y),st,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(y),st,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,st,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,E)}else{let K=y.textures;for(let J=0;J<K.length;J++){let st=K[J],at=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),Z=S(st.internalFormat,at,Y,st.normalized,st.colorSpace);ot(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(y),Z,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(y),Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ze(E,y,B){let K=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(y.depthTexture);J.__renderTarget=y;let st=K?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||st.width!==y.width||st.height!==y.height)&&(st.width=y.width,st.height=y.height,y.depthTexture.needsUpdate=!0),K?mt(y.depthTexture,0):pt(y.depthTexture,0);let at=J.__webglTexture,Y=ve(y),Z=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,rt=y.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===li)ot(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,Z,at,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,rt,Z,at,0);else if(y.depthTexture.format===di)ot(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,Z,at,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,rt,Z,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let K=0;K<6;K++)Ze(y.__webglFramebuffer[K],E,K);else E.texture.mipmaps.length>0?Ze(y.__webglFramebuffer[0],E,0):Ze(y.__webglFramebuffer,E,0);else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),Vn(y.__webglDepthbuffer[K],E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,st)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Vn(y.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(E,y,B){let K=i.get(E);y!==void 0&&xe(K.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&yn(E)}function Dn(E){let y=E.texture,B=i.get(E),K=i.get(y);E.addEventListener("dispose",F),I(E);let J=E.textures,st=E.isWebGLCubeRenderTarget===!0,at=J.length>1;if(at||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,o.memory.textures++),st){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<y.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else B.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)B.__webglFramebuffer[Y]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(at)for(let Y=0,Z=J.length;Y<Z;Y++){let rt=i.get(J[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ot(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Z=J[Y];B.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let rt=r.convert(Z.format,Z.colorSpace),vt=r.convert(Z.type),C=S(Z.internalFormat,rt,vt,Z.normalized,Z.colorSpace,E.isXRRenderTarget===!0),X=ve(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Vn(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),le(n.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)xe(B.__webglFramebuffer[Y][Z],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else xe(B.__webglFramebuffer[Y],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(y)?b(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(at){for(let Y=0,Z=J.length;Y<Z;Y++){let rt=J[Y],vt=i.get(rt),C=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,vt.__webglTexture),le(C,rt),xe(B.__webglFramebuffer,E,rt,n.COLOR_ATTACHMENT0+Y,C,0),T(rt)&&b(C)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,K.__webglTexture),le(Y,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)xe(B.__webglFramebuffer[Z],E,y,n.COLOR_ATTACHMENT0,Y,Z);else xe(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,Y,0);T(y)?b(Y):y.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&yn(E)}function U(E){let y=E.textures;for(let B=0,K=y.length;B<K;B++){let J=y[B];if(T(J)&&J.mipmapsAutoUpdate===!0){let st=A(E),at=i.get(J).__webglTexture;e.bindTexture(st,at),b(st),e.unbindTexture()}}}let Nn=[];function _e(E){if(E.samples>0){if(ot(E)===!1){let y=E.textures,B=E.width,K=E.height,J=n.COLOR_BUFFER_BIT,st=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=i.get(E),Y=y.length>1;if(Y)for(let rt=0;rt<y.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let rt=0;rt<y.length;rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,at.__webglColorRenderbuffer[rt]);let vt=i.get(y[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,J,n.NEAREST),l===!0&&(Nn.length=0,Nn.push(n.COLOR_ATTACHMENT0+rt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Nn.push(st),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<y.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,at.__webglColorRenderbuffer[rt]);let vt=i.get(y[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ve(E){return Math.min(s.maxSamples,E.samples)}function ot(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ue(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Dt(E,y){let B=E.colorSpace,K=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Vr&&B!==Li&&(te.getTransfer(B)===ae?(K!==En||J!==gn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",B)),y}function kt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=Q,this.getTextureUnits=xt,this.setTextureUnits=_t,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=It,this.setTextureCube=mt,this.rebindTextures=Ln,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ot,this.dispose=V}function W_(n,t){function e(i,s=Li){let r,o=te.getTransfer(s);if(i===gn)return n.UNSIGNED_BYTE;if(i===ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===Ja)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===En)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Ka)return n.RED;if(i===tl)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===el)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===xo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===sl||i===rl||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ll||i===cl||i===hl||i===ul||i===_o||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ll)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return r.COMPRESSED_R11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_o)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl||i===Ml||i===Sl||i===bl||i===wl||i===Tl||i===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Rl||i===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Pl||i===vo||i===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new He({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends ci{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Nh,p={},v=e.getContextAttributes(),T=null,b=null,A=[],S=[],x=new Ct,w=null,I=null,R=new ln;R.viewport=new ue;let L=new ln;L.viewport=new ue;let F=[R,L],D=new qa,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pt=A[$];return pt===void 0&&(pt=new rr,A[$]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function($){let pt=A[$];return pt===void 0&&(pt=new rr,A[$]=pt),pt.getGripSpace()},this.getHand=function($){let pt=A[$];return pt===void 0&&(pt=new rr,A[$]=pt),pt.getHandSpace()};function q($){let pt=S.indexOf($.inputSource);if(pt===-1)return;let yt=A[pt];yt!==void 0&&(yt.update($.inputSource,$.frame,c||o),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let $=0;$<A.length;$++){let pt=S[$];pt!==null&&(S[$]=null,A[$].disconnect(pt))}O=null,V=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,b=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,It=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?di:li,It=v.stencil?Ts:Jn);let Vt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new wn(f.textureWidth,f.textureHeight,{format:En,type:gn,depthTexture:new Ci(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new wn(d.framebufferWidth,d.framebufferHeight,{format:En,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let pt=0;pt<$.removed.length;pt++){let yt=$.removed[pt],It=S.indexOf(yt);It>=0&&(S[It]=null,A[It].disconnect(yt))}for(let pt=0;pt<$.added.length;pt++){let yt=$.added[pt],It=S.indexOf(yt);if(It===-1){for(let Vt=0;Vt<A.length;Vt++)if(Vt>=S.length){S.push(yt),It=Vt;break}else if(S[Vt]===null){S[Vt]=yt,It=Vt;break}if(It===-1)break}let mt=A[It];mt&&mt.connect(yt)}}function W($,pt){pt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pt=$.near,yt=$.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),D.near=L.near=R.near=pt,D.far=L.far=R.far=yt,(O!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,V=D.far),D.layers.mask=$.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let It=$.parent,mt=D.cameras;W(D,It);for(let Vt=0;Vt<mt.length;Vt++)W(mt[Vt],It);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),Q($,D,It)};function Q($,pt,yt){yt===null?$.matrix.copy(pt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(pt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pt.projectionMatrix),$.projectionMatrixInverse.copy(pt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ea*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return p[$]};let xt=null;function _t($,pt){if(h=pt.getViewerPose(c||o),g=pt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let It=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let Lt=0;Lt<yt.length;Lt++){let le=yt[Lt],ge=null;if(d!==null)ge=d.getViewport(le);else{let Ye=u.getViewSubImage(f,le);ge=Ye.viewport,Lt===0&&(t.setRenderTargetTextures(b,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(b))}let Qt=F[Lt];Qt===void 0&&(Qt=new ln,Qt.layers.enable(Lt),Qt.viewport=new ue,F[Lt]=Qt),Qt.matrix.fromArray(le.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(le.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ge.x,ge.y,ge.width,ge.height),Lt===0&&(D.matrix.copy(Qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(Qt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Lt=u.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Lt=0;Lt<yt.length;Lt++){let le=yt[Lt].camera;if(le){let ge=p[le];ge||(ge=new Kr,p[le]=ge);let Qt=u.getCameraImage(le);ge.sourceTexture=Qt}}}}for(let yt=0;yt<A.length;yt++){let It=S[yt],mt=A[yt];It!==null&&mt!==void 0&&mt.update(It,pt,c||o)}xt&&xt($,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Zt=new dd;Zt.setAnimationLoop(_t),this.setAnimationLoop=function($){xt=$},this.dispose=function(){}}},Y_=new Xt,bd=new Ot;bd.set(-1,0,0,0,1,0,0,0,1);function Z_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,gh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,b=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $_(n,t,e,i){let s={},r={};function o(v,T){let b=T.program;i.uniformBlockBinding(v,b,s[v.id])}function a(v,T){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(v,A);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=n.createBuffer(),b=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],b=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,x=b.length;S<x;S++){let w=b[S];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],S,I,A);else h(w,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,b,A){if(f(v,T,b,A)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let R=x[I],L=_(R,!0);u(R,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function u(v,T,b){typeof v=="number"||typeof v=="boolean"?T[b]=v:v.isMatrix3?(T[b]=v.elements[0],T[b+1]=v.elements[1],T[b+2]=v.elements[2],T[b+3]=0,T[b+4]=v.elements[3],T[b+5]=v.elements[4],T[b+6]=v.elements[5],T[b+7]=0,T[b+8]=v.elements[6],T[b+9]=v.elements[7],T[b+10]=v.elements[8],T[b+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-b),b):v.toArray(T,b)}function f(v,T,b,A){let S=v.value,x=T+"_"+b;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let w=A[x],I=!1;for(let R=0;R<S.length;R++)d(S[R],w,R)===!0&&(I=!0);return I}return d(S,A,x)}function d(v,T,b){if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:ArrayBuffer.isView(v)?T[b]=v.slice():T[b]=v.clone(),!0;{let A=T[b];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let T=v.uniforms,b=0,A=16;for(let x=0,w=T.length;x<w;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,L=I.length;R<L;R++){let F=I[R],D=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(T[x])||Array.isArray(F.value),V=b;for(let G=0,j=D.length;G<j;G++){let W=D[G],Q=_(W,O),xt=b%A,_t=xt%Q.boundary,Zt=xt+_t;b+=_t,Zt!==0&&A-Zt<Q.storage&&(b+=A-Zt),G===0&&(V=b),b+=Q.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((b-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let S=b%A;return S>0&&(b+=A-S),v.__size=b,v.__cache={},this}function _(v,T){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function j_(){return pi===null&&(pi=new ys(J_,16,16,ns,jn),pi.name="DFG_LUT",pi.minFilter=$e,pi.magFilter=$e,pi.wrapS=oi,pi.wrapT=oi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Vl=class{constructor(t={}){let{canvas:e=zf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=gn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,m=new Set([nl,el,tl]),p=new Set([gn,Jn,dr,Ts,ja,Qa]),v=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,D=null,O=null,V=null;this._outputColorSpace=bn;let q=0,G=0,j=null,W=-1,Q=null,xt=new ue,_t=new ue,Zt=null,$=new Et(0),pt=0,yt=e.width,It=e.height,mt=1,Vt=null,Ce=null,Lt=new ue(0,0,yt,It),le=new ue(0,0,yt,It),ge=!1,Qt=new qi,Ye=new Pa,be=!1,Pn=!1,xe=new Xt,Vn=new P,Ze=new ue,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ln=!1;function Dn(){return j===null?mt:1}let U=i;function Nn(M,N){return e.getContext(M,N)}let _e,ve,ot,Ue,Dt,kt,E,y,B,K,J,st,at,Y,Z,rt,vt,C,X,tt,nt,ht,ft;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){let N="webgl2";if(U=Nn(N,M),U===null)throw Nn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(M){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt("WebGLRenderer: "+M.message),M}function Nt(){_e=new lx(U),_e.init(),nt=new W_(U,_e),ve=new jg(U,_e,t,nt),ot=new G_(U,_e),ve.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),V=U.createFramebuffer(),Ue=new ux(U),Dt=new R_,kt=new H_(U,_e,ot,Dt,ve,nt,Ue),E=new ax(R),y=new hm(U),ht=new $g(U,y),B=new cx(U,y,Ue,ht),K=new dx(U,B,y,ht,Ue),C=new fx(U,ve,kt),Z=new Qg(Dt),J=new E_(R,E,_e,ve,ht,Z),st=new Z_(R,Dt),at=new I_,Y=new F_(_e),vt=new Zg(R,E,ot,K,g,l),rt=new V_(R,K,ve),ft=new $_(U,Ue,ve,ot),X=new Jg(U,_e,Ue),tt=new hx(U,_e,Ue),Ue.programs=J.programs,R.capabilities=ve,R.extensions=_e,R.properties=Dt,R.renderLists=at,R.shadowMap=rt,R.state=ot,R.info=Ue}_!==gn&&(I=new mx(_,e.width,e.height,a,s,r));let et=new Uh(R,U);this.xr=et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=_e.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=_e.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(M){M===void 0||M===mt||(mt=M,this.setSize(yt,It,!1))},this.getSize=function(M){return M.set(yt,It)},this.setSize=function(M,N,H=!0){if(et.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=M,It=N,e.width=Math.floor(M*mt),e.height=Math.floor(N*mt),H===!0&&(e.style.width=M+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(yt*mt,It*mt).floor()},this.setDrawingBufferSize=function(M,N,H){yt=M,It=N,mt=H,e.width=Math.floor(M*H),e.height=Math.floor(N*H),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(_===gn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(xt)},this.getViewport=function(M){return M.copy(Lt)},this.setViewport=function(M,N,H,z){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,N,H,z),ot.viewport(xt.copy(Lt).multiplyScalar(Dn()).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,N,H,z){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,N,H,z),ot.scissor(_t.copy(le).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(M){ot.setScissorTest(ge=M)},this.setOpaqueSort=function(M){Vt=M},this.setTransparentSort=function(M){Ce=M},this.getClearColor=function(M){return M.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,H=!0){let z=0;if(M){let k=!1;if(j!==null){let lt=j.texture.format;k=m.has(lt)}if(k){let lt=j.texture.type,Mt=p.has(lt),ct=vt.getClearColor(),gt=vt.getClearAlpha(),Rt=ct.r,Ut=ct.g,Kt=ct.b;Mt?(v[0]=Rt,v[1]=Ut,v[2]=Kt,v[3]=gt,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Rt,T[1]=Ut,T[2]=Kt,T[3]=gt,U.clearBufferiv(U.COLOR,0,T))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),I!==null&&I.dispose(),vt.dispose(),at.dispose(),Y.dispose(),kt.dispose(),Dt.dispose(),E.dispose(),K.dispose(),B.dispose(),ht.dispose(),ft.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",vu),et.removeEventListener("sessionend",yu),fs.stop()};function Gt(M){M.preventDefault(),ph("WebGLRenderer: Context Lost."),L=!0}function Tt(){ph("WebGLRenderer: Context Restored."),L=!1;let M=Ue.autoReset,N=rt.enabled,H=rt.autoUpdate,z=rt.needsUpdate,k=rt.type;Nt(),Ue.autoReset=M,rt.enabled=N,rt.autoUpdate=H,rt.needsUpdate=z,rt.type=k}function dt(M){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ht(M){let N=M.target;N.removeEventListener("dispose",Ht),Ie(N)}function Ie(M){Gn(M),Dt.remove(M)}function Gn(M){let N=Dt.get(M).programs;N!==void 0&&(N.forEach(function(H){J.releaseProgram(H)}),(M.isShaderMaterial||M.isNodeMaterial)&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,H,z,k,lt){N===null&&(N=yn);let Mt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ct=_p(M,N,H,z,k);ot.setMaterial(z,Mt);let gt=H.index,Rt=1;if(z.wireframe===!0){if(gt=B.getWireframeAttribute(H),gt===void 0)return;Rt=2}let Ut=H.drawRange,Kt=H.attributes.position,bt=Ut.start*Rt,qt=(Ut.start+Ut.count)*Rt;lt!==null&&(bt=Math.max(bt,lt.start*Rt),qt=Math.min(qt,(lt.start+lt.count)*Rt)),gt!==null?(bt=Math.max(bt,0),qt=Math.min(qt,gt.count)):Kt!=null&&(bt=Math.max(bt,0),qt=Math.min(qt,Kt.count));let we=qt-bt;if(we<0||we===1/0)return;ht.setup(k,z,ct,H,gt);let he,ce=X;if(gt!==null&&(he=y.get(gt),ce=tt,ce.setIndex(he)),k.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*Dn()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(k.isLine){let sn=z.linewidth;sn===void 0&&(sn=1),ot.setLineWidth(sn*Dn()),k.isLineSegments?ce.setMode(U.LINES):k.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else k.isPoints?ce.setMode(U.POINTS):k.isSprite&&ce.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let sn=k._multiDrawStarts,St=k._multiDrawCounts,un=k._multiDrawCount,oe=gt?y.get(gt).bytesPerElement:1,ds=Dt.get(z).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)ds.setValue(U,"_gl_DrawID",rn),ce.render(sn[rn]/oe,St[rn])}else if(k.isInstancedMesh)ce.renderInstances(bt,we,k.count);else if(H.isInstancedBufferGeometry){let sn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,St=Math.min(H.instanceCount,sn);ce.renderInstances(bt,we,St)}else ce.render(bt,we)};function _u(M,N,H,z){F!==null&&M.isNodeMaterial&&F.setObject(z,M),be===!0&&Z.setState(M,H,!1),M.transparent===!0&&M.side===Bn&&M.forceSinglePass===!1?(M.side=je,M.needsUpdate=!0,Dr(M,N,z),M.side=Ki,M.needsUpdate=!0,Dr(M,N,z),M.side=Bn):Dr(M,N,z)}this.compile=function(M,N,H=null){H===null&&(H=M),F!==null&&F.renderStart(M,N,H),S=Y.get(H),S.init(N),w.push(S),H.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),M!==H&&M.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Pn=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Pn),be===!0&&Z.setGlobalState(this.clippingPlanes,N),F!==null&&rt.render(S.state.shadowsArray,H,N);let z=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let lt=k.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){let ct=lt[Mt];_u(ct,H,N,k),z.add(ct)}else _u(lt,H,N,k),z.add(lt)}),S=w.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(M,N,H=null){let z=this.compile(M,N,H);return new Promise(k=>{function lt(){if(z.forEach(function(Mt){let gt=Dt.get(Mt).currentProgram;(gt===void 0||gt.isReady())&&z.delete(Mt)}),z.size===0){k(M);return}setTimeout(lt,10)}_e.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let hc=null;function gp(M){hc&&hc(M)}function vu(){fs.stop()}function yu(){fs.start()}let fs=new dd;fs.setAnimationLoop(gp),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(M){hc=M,et.setAnimationLoop(M),M===null?fs.stop():fs.start()},et.addEventListener("sessionstart",vu),et.addEventListener("sessionend",yu),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(M,N);let H=et.enabled===!0&&et.isPresenting===!0,z=I!==null&&(j===null||H)&&I.begin(R,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,N,j),S=Y.get(M,w.length),S.init(N),S.state.textureUnits=kt.getTextureUnits(),w.push(S),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ye.setFromArrayCamera(N):Qt.setFromProjectionMatrix(xe,Fn,N.reversedDepth),Pn=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Pn),A=at.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Mt=R.xr.getDepthSensingMesh();Mt!==null&&uc(Mt,N,-1/0,R.sortObjects)}uc(M,N,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Vt,Ce),Ln=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ln&&vt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),be===!0&&Z.beginShadows();let k=S.state.shadowsArray;if(rt.render(k,M,N),be===!0&&Z.endShadows(),(z&&I.hasRenderPass())===!1){let Mt=A.opaque,ct=A.transmissive;if(S.setupLights(),N.isArrayCamera){let gt=N.cameras;if(ct.length>0)for(let Rt=0,Ut=gt.length;Rt<Ut;Rt++){let Kt=gt[Rt];Su(Mt,ct,M,Kt)}Ln&&vt.render(M);for(let Rt=0,Ut=gt.length;Rt<Ut;Rt++){let Kt=gt[Rt];Mu(A,M,Kt,Kt.viewport)}}else ct.length>0&&Su(Mt,ct,M,N),Ln&&vt.render(M),Mu(A,M,N)}j!==null&&G===0&&(kt.updateMultisampleRenderTarget(j),kt.updateRenderTargetMipmap(j)),z&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,N),ht.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],kt.setTextureUnits(S.state.textureUnits),be===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function uc(M,N,H,z){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Mt=N.isArrayCamera?Ye:Qt;if(!M.frustumCulled||M.intersectsFrustum(Mt)){z&&Ze.setFromMatrixPosition(M.matrixWorld).applyMatrix4(xe);let ct=K.update(M),gt=M.material;gt.visible&&A.push(M,ct,gt,H,Ze.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Mt=N.isArrayCamera?Ye:Qt;if(!M.frustumCulled||M.intersectsFrustum(Mt)){let ct=K.update(M),gt=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ze.copy(M.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ze.copy(ct.boundingSphere.center)),Ze.applyMatrix4(M.matrixWorld).applyMatrix4(xe)),Array.isArray(gt)){let Rt=ct.groups;for(let Ut=0,Kt=Rt.length;Ut<Kt;Ut++){let bt=Rt[Ut],qt=gt[bt.materialIndex];qt&&qt.visible&&A.push(M,ct,qt,H,Ze.z,bt,N)}}else gt.visible&&A.push(M,ct,gt,H,Ze.z,null,N)}}}let lt=M.children;for(let Mt=0,ct=lt.length;Mt<ct;Mt++)uc(lt[Mt],N,H,z)}function Mu(M,N,H,z){let{opaque:k,transmissive:lt,transparent:Mt}=M;S.setupLightsView(H),be===!0&&Z.setGlobalState(R.clippingPlanes,H),z&&ot.viewport(xt.copy(z)),k.length>0&&Go(k,N,H),lt.length>0&&Go(lt,N,H),Mt.length>0&&Go(Mt,N,H),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Su(M,N,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let bt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new wn(1,1,{generateMipmaps:!0,type:bt?jn:gn,minFilter:Pi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let lt=S.state.transmissionRenderTarget[z.id],Mt=z.viewport||xt;lt.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),gt=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(lt),R.getClearColor($),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),Ln&&vt.render(H);let Ut=R.toneMapping;R.toneMapping=fi;let Kt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),be===!0&&Z.setGlobalState(R.clippingPlanes,z),Go(M,H,z),kt.updateMultisampleRenderTarget(lt),kt.updateRenderTargetMipmap(lt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let qt=0,we=N.length;qt<we;qt++){let he=N[qt],{object:ce,geometry:sn,material:St,group:un}=he;if(St.side===Bn&&ce.layers.test(z.layers)){let oe=St.side;St.side=je,St.needsUpdate=!0,bu(ce,H,z,sn,St,un),St.side=oe,St.needsUpdate=!0,bt=!0}}bt===!0&&(kt.updateMultisampleRenderTarget(lt),kt.updateRenderTargetMipmap(lt))}R.setRenderTarget(ct,gt,Rt),R.setClearColor($,pt),Kt!==void 0&&(z.viewport=Kt),R.toneMapping=Ut}function Go(M,N,H){let z=N.isScene===!0?N.overrideMaterial:null;for(let k=0,lt=M.length;k<lt;k++){let Mt=M[k],{object:ct,geometry:gt,group:Rt}=Mt,Ut=Mt.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),ct.layers.test(H.layers)&&bu(ct,N,H,gt,Ut,Rt)}}function bu(M,N,H,z,k,lt){F!==null&&k.isNodeMaterial&&F.setObject(M,k),M.onBeforeRender(R,N,H,z,k,lt),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(R,N,H,z,M,lt),k.transparent===!0&&k.side===Bn&&k.forceSinglePass===!1?(k.side=je,k.needsUpdate=!0,R.renderBufferDirect(H,N,z,k,M,lt),k.side=Ki,k.needsUpdate=!0,R.renderBufferDirect(H,N,z,k,M,lt),k.side=Bn):R.renderBufferDirect(H,N,z,k,M,lt),M.onAfterRender(R,N,H,z,k,lt)}function wu(M){let N=0;for(let H of M)H.texture!==null&&N++;return N}function Dr(M,N,H){N.isScene!==!0&&(N=yn);let z=Dt.get(M),k=S.state.lights,lt=S.state.shadowsArray,Mt=k.state.version,ct=J.getParameters(M,k.state,lt,N,H,S.state.lightProbeGridArray),gt=J.getProgramCacheKey(ct),Rt=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ut=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=E.get(M.envMap||z.environment,Ut),z.envMapRotation=z.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",Ht),Rt=new Map,z.programs=Rt,z.programVariants=new Map);let Kt=Rt.get(gt);if(Kt!==void 0){if(z.currentProgram===Kt&&z.lightsStateVersion===Mt)return Au(M,ct),Kt}else ct.uniforms=J.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,H,ct),M.onBeforeCompile(ct,R),Kt=J.acquireProgram(ct,gt),Rt.set(gt,Kt),z.uniforms=ct.uniforms;let bt=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(bt.clippingPlanes=Z.uniform),Au(M,ct),z.needsLights=yp(M),z.lightsStateVersion=Mt,z.needsLights&&(bt.ambientLightColor.value=k.state.ambient,bt.sunLights.value=k.state.sun,bt.sunLightShadows.value=k.state.sunShadow,bt.directionalLights.value=k.state.directional,bt.directionalLightShadows.value=k.state.directionalShadow,bt.spotLights.value=k.state.spot,bt.spotLightShadows.value=k.state.spotShadow,bt.rectAreaLights.value=k.state.rectArea,bt.ltc_1.value=k.state.rectAreaLTC1,bt.ltc_2.value=k.state.rectAreaLTC2,bt.pointLights.value=k.state.point,bt.pointLightShadows.value=k.state.pointShadow,bt.hemisphereLights.value=k.state.hemi,bt.sunShadowMatrix.value=k.state.sunShadowMatrix,bt.sunShadowCascade.value=k.state.sunShadowCascade,bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,bt.spotLightMatrix.value=k.state.spotLightMatrix,bt.spotLightMap.value=k.state.spotLightMap,bt.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=wu(S.state.lightProbeGridArray),z.currentProgram=Kt,z.uniformsList=null,Kt}function xp(M,N,H,z,k){let lt=Dt.get(M),Mt=lt.currentProgram.id+","+z+","+k,ct=lt.programVariants.get(Mt);return ct===void 0?(ct=Dr(M,N,H),lt.programVariants.set(Mt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=z,lt.toneMapping=k),ct}function Tu(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=mr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Au(M,N){let H=Dt.get(M);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function _p(M,N,H,z,k){N.isScene!==!0&&(N=yn),kt.resetTextureUnits();let lt=N.fog,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ct=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:te.workingColorSpace,gt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Rt=E.get(z.envMap||Mt,gt),Ut=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Kt=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),bt=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,we=!!H.morphAttributes.color,he=fi;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(he=R.toneMapping);let ce=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,sn=ce!==void 0?ce.length:0,St=Dt.get(z),un=S.state.lights;if(be===!0&&(Pn===!0||M!==Q)){let pe=M===Q&&z.id===W;Z.setState(z,M,pe)}let oe=!1,ds=!1;z.version===St.__version?St.needsLights&&St.lightsStateVersion!==un.state.version||k.isBatchedMesh&&St.batching===!1||!k.isBatchedMesh&&St.batching===!0||k.isBatchedMesh&&St.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&St.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&St.instancing===!1||!k.isInstancedMesh&&St.instancing===!0||k.isSkinnedMesh&&St.skinning===!1||!k.isSkinnedMesh&&St.skinning===!0||k.isInstancedMesh&&St.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&St.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&St.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&St.instancingMorph===!1&&k.morphTexture!==null||St.envMap!==Rt||z.fog===!0&&St.fog!==lt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==Z.numPlanes||St.numIntersection!==Z.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==Kt||St.morphTargets!==bt||St.morphNormals!==qt||St.morphColors!==we||St.morphTargetsCount!==sn||St.numLightProbeGrids!==wu(S.state.lightProbeGridArray)?oe=!0:(St.outputColorSpace!==ct||St.toneMapping!==he)&&(ds=!0):(oe=!0,St.__version=z.version);let rn=St.currentProgram;(oe===!0||ds===!0)&&(rn=ds===!0?xp(z,N,k,ct,he):Dr(z,N,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,rn,St));let Ho=!1,zi=!1,ps=!1,se=rn.getUniforms(),ke=St.uniforms;if(ot.useProgram(rn.program)&&(Ho=!0,zi=!0,ps=!0),z.id!==W&&(W=z.id,zi=!0),Ho||Q!==M){ot.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",M.projectionMatrix),se.setValue(U,"viewMatrix",M.matrixWorldInverse);let Fe=se.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,Vn.setFromMatrixPosition(M.matrixWorld)),ve.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&se.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,zi=!0,ps=!0)}if(St.needsLights&&(un.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",un.state.sunShadowMap,kt),un.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",un.state.directionalShadowMap,kt),un.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",un.state.spotShadowMap,kt),un.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",un.state.pointShadowMap,kt)),k.isSkinnedMesh){se.setOptional(U,k,"bindMatrix"),se.setOptional(U,k,"bindMatrixInverse");let pe=k.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),se.setValue(U,"boneTexture",pe.boneTexture,kt))}k.isBatchedMesh&&(se.setOptional(U,k,"batchingTexture"),se.setValue(U,"batchingTexture",k._matricesTexture,kt),se.setOptional(U,k,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",k._indirectTexture,kt),se.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",k._colorsTexture,kt));let Hn=H.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&C.update(k,H,rn),(zi||St.receiveShadow!==k.receiveShadow)&&(St.receiveShadow=k.receiveShadow,se.setValue(U,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(ke.envMapIntensity.value=N.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=j_()),zi){if(se.setValue(U,"toneMappingExposure",R.toneMappingExposure),St.needsLights&&vp(ke,ps),lt&&z.fog===!0&&st.refreshFogUniforms(ke,lt),st.refreshMaterialUniforms(ke,z,mt,It,S.state.transmissionRenderTarget[M.id]),St.needsLights&&St.numLightProbeGrids>0){let pe=b,Fe=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(pe.textures[Fe]=ii.texture,pe.min[Fe]=ii.boundingBox.min,pe.max[Fe]=ii.boundingBox.max,pe.resolution[Fe]=ii.resolution,pe.intensity[Fe]=ii.intensity,Fe++);for(let ii in pe)pe[ii].length=Fe;ke.probesSH.value=pe.textures,ke.probesMin.value=pe.min,ke.probesMax.value=pe.max,ke.probesResolution.value=pe.resolution,ke.probesIntensity.value=pe.intensity}mr.upload(U,Tu(St),ke,kt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(mr.upload(U,Tu(St),ke,kt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&se.setValue(U,"center",k.center),se.setValue(U,"modelViewMatrix",k.modelViewMatrix),se.setValue(U,"normalMatrix",k.normalMatrix),se.setValue(U,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let pe=z.uniformsGroups;for(let Fe=0,ii=pe.length;Fe<ii;Fe++){let Ru=pe[Fe];ft.update(Ru,rn),ft.bind(Ru,rn)}}return rn}function vp(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function yp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,N,H){let z=Dt.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Dt.get(M.texture).__webglTexture=N,Dt.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let H=Dt.get(M);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,H=0){j=M,q=N,G=H;let z=null,k=!1,lt=!1;if(M){let ct=Dt.get(M);if(ct.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ct.__webglFramebuffer),xt.copy(M.viewport),_t.copy(M.scissor),Zt=M.scissorTest,ot.viewport(xt),ot.scissor(_t),ot.setScissorTest(Zt),W=-1;return}else if(ct.__webglFramebuffer===void 0)kt.setupRenderTarget(M);else if(ct.__hasExternalTextures)kt.rebindTextures(M,Dt.get(M.texture).__webglTexture,Dt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ut=M.depthTexture;if(ct.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(M.width!==Ut.image.width||M.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(M)}}let gt=M.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(lt=!0);let Rt=Dt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?z=Rt[N][H]:z=Rt[N],k=!0):M.samples>0&&kt.useMultisampledRTT(M)===!1?z=Dt.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?z=Rt[H]:z=Rt,xt.copy(M.viewport),_t.copy(M.scissor),Zt=M.scissorTest}else xt.copy(Lt).multiplyScalar(mt).round(),_t.copy(le).multiplyScalar(mt).round(),Zt=ge;if(H!==0&&(z=D),ot.bindFramebuffer(U.FRAMEBUFFER,z)&&ot.drawBuffers(M,z),ot.viewport(xt),ot.scissor(_t),ot.setScissorTest(Zt),k){let ct=Dt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,H)}else if(lt){let ct=N;for(let gt=0;gt<M.textures.length;gt++){let Rt=Dt.get(M.textures[gt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+gt,Rt.__webglTexture,H,ct)}}else if(M!==null&&H!==0){let ct=Dt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ct.__webglTexture,H)}W=-1};function Eu(M){let N=Dt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=ve.textureFormatReadable(M.format),N.__typeReadable=ve.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,H,z,k,lt,Mt,ct=0){if(!(M&&M.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt){let Rt=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,gt);try{let Ut=M.textures[ct],Kt=Ut.format,bt=Ut.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let qt=Eu(Ut);if(qt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-z&&H>=0&&H<=M.height-k&&U.readPixels(N,H,z,k,nt.convert(Kt),nt.convert(bt),lt)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,N,H,z,k,lt,Mt,ct=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(N>=0&&N<=M.width-z&&H>=0&&H<=M.height-k){let Rt=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,gt);let Ut=M.textures[ct],Kt=Ut.format,bt=Ut.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let qt=Eu(Ut);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),U.readPixels(N,H,z,k,nt.convert(Kt),nt.convert(bt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,Rt);let he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Vf(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(we),U.deleteSync(he),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,H=0){let z=Math.pow(2,-H),k=Math.floor(M.image.width*z),lt=Math.floor(M.image.height*z),Mt=N!==null?N.x:0,ct=N!==null?N.y:0;kt.setTexture2D(M,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,Mt,ct,k,lt),ot.unbindTexture()},this.copyTextureToTexture=function(M,N,H=null,z=null,k=0,lt=0){let Mt,ct,gt,Rt,Ut,Kt,bt,qt,we,he=M.isCompressedTexture?M.mipmaps[lt]:M.image;if(H!==null)Mt=H.max.x-H.min.x,ct=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,Rt=H.min.x,Ut=H.min.y,Kt=H.isBox3?H.min.z:0;else{let se=Math.pow(2,-k);Mt=Math.floor(M.width*se),ct=Math.floor(M.height*se),M.isDataArrayTexture?gt=he.depth:M.isData3DTexture?gt=Math.floor(he.depth*se):gt=1,Rt=0,Ut=0,Kt=0}z!==null?(bt=z.x,qt=z.y,we=z.z):(bt=0,qt=0,we=0);let ce=nt.convert(N.format),sn=nt.convert(N.type),St;N.isData3DTexture?(kt.setTexture3D(N,0),St=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),St=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),St=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let un=ot.getParameter(U.UNPACK_ROW_LENGTH),oe=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),ds=ot.getParameter(U.UNPACK_SKIP_PIXELS),rn=ot.getParameter(U.UNPACK_SKIP_ROWS),Ho=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,he.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);let zi=M.isDataArrayTexture||M.isData3DTexture,ps=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let se=Dt.get(M),ke=Dt.get(N),Hn=Dt.get(se.__renderTarget),pe=Dt.get(ke.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Fe=0;Fe<gt;Fe++)zi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(M).__webglTexture,k,Kt+Fe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,lt,we+Fe)),U.blitFramebuffer(Rt,Ut,Rt+Mt,Ut+ct,bt,qt,bt+Mt,qt+ct,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||Dt.has(M)){let se=Dt.get(M),ke=Dt.get(N);ot.bindFramebuffer(U.READ_FRAMEBUFFER,O),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Hn=0;Hn<gt;Hn++)zi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,k,Kt+Hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,k),ps?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.__webglTexture,lt,we+Hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,lt),k!==0?U.blitFramebuffer(Rt,Ut,Rt+Mt,Ut+ct,bt,qt,bt+Mt,qt+ct,U.COLOR_BUFFER_BIT,U.NEAREST):ps?U.copyTexSubImage3D(St,lt,bt,qt,we+Hn,Rt,Ut,Mt,ct):U.copyTexSubImage2D(St,lt,bt,qt,Rt,Ut,Mt,ct);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ps?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(St,lt,bt,qt,we,Mt,ct,gt,ce,sn,he.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(St,lt,bt,qt,we,he.width,he.height,gt,ce,he.data):U.texSubImage3D(St,lt,bt,qt,we,Mt,ct,gt,ce,sn,he):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,lt,bt,qt,Mt,ct,ce,sn,he.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,lt,bt,qt,he.width,he.height,ce,he.data):U.texSubImage2D(U.TEXTURE_2D,lt,bt,qt,Mt,ct,ce,sn,he);ot.pixelStorei(U.UNPACK_ROW_LENGTH,un),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,ds),ot.pixelStorei(U.UNPACK_SKIP_ROWS,rn),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Ho),lt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(St),ot.unbindTexture()},this.initRenderTarget=function(M){Dt.get(M).__webglFramebuffer===void 0&&kt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?kt.setTextureCube(M,0):M.isData3DTexture?kt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?kt.setTexture2DArray(M,0):kt.setTexture2D(M,0),ot.unbindTexture()},this.resetState=function(){q=0,G=0,j=null,ot.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var xi=Math.PI*2,Ed={wood:0,clay:1,stone:2,metal:3,crystal:4,cloth:5,lamp:6,thatch:7};function is(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Es=class{constructor(){this.p=[],this.n=[],this.b=[],this.x=[]}tri(t,e,i,s,r=[0,1,0,0]){if(!s){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];s=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]]}let o=Math.hypot(...s)||1;for(let a of[t,e,i])this.p.push(a[0],a[1],a[2]),this.b.push(a[3]||0,a[4]||0,a[5]||0),this.n.push(s[0]/o,s[1]/o,s[2]/o),this.x.push(...r)}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}geo(){let t=new Le,e=(i,s,r)=>t.setAttribute(i,new Jt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("aB",this.b,3),e("aX",this.x,4),t}};function Oh(n){let t=new Es,e=[n,1,0,0],i=[n,1.22,0,0],s=.5,r=(o,a)=>[o[0]*s,o[1]*s,o[2]*s,...[0,1,2].map(l=>l===a?0:-o[l])];for(let o=0;o<3;o++)for(let a of[-1,1]){let l=(o+1)%3,c=(o+2)%3,h=(d,g)=>{let _=[0,0,0];return _[o]=a,_[l]=d,_[c]=g,r(_,o)},u=[0,0,0];u[o]=a;let f=[h(-1,-1),h(1,-1),h(1,1),h(-1,1)];a<0&&f.reverse(),t.quad(...f,u,e);for(let d of[-1,1]){let g=(p,v)=>{let T=[0,0,0];return T[o]=a,T[l]=d,T[c]=p,r(T,v)},_=[0,0,0];_[o]=a,_[l]=d;let m=[g(-1,o),g(-1,l),g(1,l),g(1,o)];a*d<0&&m.reverse(),t.quad(...m,_,i)}}for(let o of[-1,1])for(let a of[-1,1])for(let l of[-1,1]){let c=[o,a,l],h=[r(c,0),r(c,1),r(c,2)];o*a*l<0&&h.reverse(),t.tri(...h,c,i)}return t.geo()}function gi(n,t,{smooth:e=!1,off:i=0,wob:s=0,seed:r=3}={}){let o=new Es,a=is(r),l=Array.from({length:t},()=>1+(a()-.5)*s),c=(h,u)=>{let f=(u+i)/t*xi,d=n[h][0]*l[u%t];return[Math.sin(f)*d,n[h][1],Math.cos(f)*d]};for(let h=0;h<n.length-1;h++)for(let u=0;u<t;u++){let f=c(h,u),d=c(h,u+1),g=c(h+1,u+1),_=c(h+1,u),m=[0,n[h][2]??1,n[h][3]||0,0];n[h][0]>1e-4&&o.tri(f,d,g,null,m),n[h+1][0]>1e-4&&o.tri(f,g,_,null,m)}return o.geo()}function wd(n,t=.24){let e=new Yi(.5,1),i=e.attributes.position,s=is(n),r={},o=new Es,a=[];for(let l=0;l<i.count;l++){let c=[i.getX(l),i.getY(l),i.getZ(l)].map(u=>u.toFixed(2)).join(),h=r[c]||(r[c]=1-s()*t);a.push([i.getX(l)*h,i.getY(l)*h,i.getZ(l)*h])}for(let l=0;l<a.length;l+=3)o.tri(a[l],a[l+1],a[l+2]);return o.geo()}function Q_(){let n=new Es,t=7;for(let e=0;e<t;e++){let i=e/t-.5,s=(e+1)/t-.5,r=[0,1,0,1];for(let o of[1,-1]){let a=[[i,-.5,0],[s,-.5,0],[s,.5,0],[i,.5,0]];o<0&&a.reverse(),n.quad(...a,[0,0,o],r)}}return n.geo()}var Rd={box:()=>Oh(.016),block:()=>Oh(.05),log:()=>gi([[0,-.5,1.45],[.44,-.5,1.3],[.5,-.485],[.5,.485],[.44,.5,1.3],[0,.5]].map((n,t)=>t===3?[.5,.485,1.3]:n),10,{wob:.07}),stake:()=>gi([[0,-.5,1.3],[.5,-.5],[.48,.34,1.45],[0,.5]],9,{wob:.08}),barrel:()=>gi([[0,-.5,.8],[.4,-.5],[.47,-.27,.45],[.49,-.2],[.5,0],[.49,.2,.45],[.47,.27],[.4,.5,.55],[.36,.5,.55],[.35,.46,1.15],[0,.46]],12),jar:()=>gi([[0,-.5,.8],[.26,-.5],[.43,-.26],[.5,0,1.18],[.46,.16,.8],[.36,.27],[.23,.36],[.25,.46,1.2],[.29,.5,.5],[.19,.46,.3],[0,.3]],13),cone:()=>gi([[0,-.5,.7],[.5,-.5],[.48,-.42],[.02,.5],[0,.5]],10,{wob:.03}),dome:()=>gi([[0,-.5,.8],[.5,-.5],[.49,-.2],[.43,.12],[.31,.35],[.15,.47],[0,.5]],14),drum:()=>gi([[0,-.5,.8],[.5,-.5,1.2],[.5,-.4,.7],[.47,-.38],[.47,.38,.7],[.5,.4,1.2],[.5,.5,1.1],[0,.5]],18),hex:()=>gi([[0,-.5,.85],[.54,-.5],[.577,-.42],[.577,.4,1.2],[.53,.5],[0,.5]],6,{off:.5}),crystal:()=>gi([[0,-.5,.8],[.3,-.44,.8],[.5,.1,1.1],[.36,.3,1.35],[0,.5]],6,{wob:.22}),stone:()=>wd(5),lamp:()=>gi([[0,-.5,.25],[.42,-.5,.25],[.42,-.4,.25],[.34,-.38,1.5,1],[.4,.1,1.5,1],[.34,.24,.25],[.5,.26,.25],[.12,.46,.25],[.1,.5,.25],[0,.5]],8),flag:Q_,shard:()=>wd(11,.5),splint:()=>{let n=new Es,t=[-.5,-.42,-.4],e=[.5,-.5,-.3],i=[.35,-.3,.5],s=[-.4,.5,.1],r=[.3,.42,-.05];return n.tri(t,i,e),n.tri(t,e,r),n.tri(t,r,s),n.tri(e,i,r),n.tri(i,t,s),n.tri(i,s,r),n.geo()}};function Cd(n=256){let t=is(77),e=new Uint8Array(n*n*4),i=d=>{let g=Float32Array.from({length:d*d},()=>t());return(_,m)=>{_*=d,m*=d;let p=Math.floor(_),v=Math.floor(m),T=_-p,b=m-v;T=T*T*(3-2*T),b=b*b*(3-2*b);let A=(S,x)=>g[(x%d+d)%d*d+(S%d+d)%d];return(A(p,v)*(1-T)+A(p+1,v)*T)*(1-b)+(A(p,v+1)*(1-T)+A(p+1,v+1)*T)*b}},s=i(4),r=i(8),o=i(16),a=i(32),l=i(64),c=i(128),h=5,u=Array.from({length:h*h},()=>[t(),t()]);for(let d=0;d<n;d++)for(let g=0;g<n;g++){let _=g/n,m=d/n,p=(d*n+g)*4,v=s(_,m)*.09,T=.55*l(_*.125,m+v)+.3*c(_*.125+.3,m+v)+.25*o(_*.25,m+v),b=.4*r(_,m)+.3*a(_,m)+.35*c(_,m),A=9,S=9,x=_*h+(o(_,m)-.5)*.42,w=m*h+(o(m,_)-.5)*.42,I=Math.floor(x),R=Math.floor(w);for(let L=-1;L<2;L++)for(let F=-1;F<2;F++){let D=u[(R+L+h)%h*h+(I+F+h)%h],O=Math.hypot(I+F+D[0]-x,R+L+D[1]-w);O<A?(S=A,A=O):O<S&&(S=O)}e[p]=T/1.1*255,e[p+1]=b/1.05*255,e[p+2]=Math.min(1,(S-A)*1.6)*255,e[p+3]=(.6*s(_+.2,m)+.4*r(m,_))*255}let f=new ys(e,n,n,En);return f.wrapS=f.wrapT=tr,f.magFilter=$e,f.minFilter=Pi,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var fe={uTime:{value:0},uDet:{value:null},uSkyT:{value:new Et},uSkyH:{value:new Et},uGrd:{value:new Et},uSunV:{value:new P},uSunC:{value:new Et},uPulse:{value:0},uHot:{value:new Et(16752688)},uGlow:{value:1},uWind:{value:1}},Id=`
vec3 oVd = normalize(vViewPosition); float oNv = saturate(dot(normal, oVd));
vec3 oRf = reflect(-oVd, normal); vec3 oRw = (vec4(oRf, 0.) * viewMatrix).xyz;
vec3 oEnv = mix(uGrd, mix(uSkyH, uSkyT, saturate(oRw.y * 1.3)), smoothstep(-.25, .15, oRw.y));
float oSp = pow(saturate(dot(oRf, uSunV)), 26.);`;function Pd(){let n=new cr({color:16777215});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,fe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
float M = vA.w; vec4 dt = texture2D(uDet, vQ * .62); vec4 dc = texture2D(uDet, vQ * .85 + .37);
float wood = step(M, .5) + step(6.5, M), stn = step(.5, M) * step(M, 2.5), cry = step(3.5, M) * step(M, 4.5), met = step(2.5, M) * step(M, 3.5);
float k = mix(1., mix(.62, 1.3, dt.r), wood) * mix(1., mix(.74, 1.24, dt.g), stn) * mix(1., mix(.86, 1.12, dt.a), met);
diffuseColor.rgb *= k * vX.y * mix(.86, 1.1, dt.a);
diffuseColor.rgb *= mix(.68, 1., smoothstep(-.02, .45, vAo));
float dm = vA.x, zone = smoothstep(1.02 - dm, 1.22 - dm, dc.a + .25), cr = (1. - smoothstep(.03 + .05 * dm, .07 + .14 * dm, dc.b)) * zone * step(.01, dm);
diffuseColor.rgb *= mix(1., .9, dm * (1. - cry));
diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * .24, vec3(1.), cry * .75), cr);`).replace("#include <opaque_fragment>",Id+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .42 + base * oEnv * 1.25 + uSunC * oSp * (.55 + base) * .8, met);
outgoingLight = mix(outgoingLight, outgoingLight * .5 + base * (.2 + .5 * uGlow) + oEnv * pow(1. - oNv, 2.2) * .8 + uSunC * oSp * .7, cry);
outgoingLight += oEnv * pow(1. - oNv, 4.) * .16 * (1. - cry - met);
outgoingLight = mix(outgoingLight, base * (1.5 + .25 * sin(uTime * 3. + vA.z * 40.)) * mix(1., 2., uGlow), vX.z * step(5.5, M));
outgoingLight += uHot * vA.y * (.16 + .3 * uPulse) * (.6 + .9 * pow(1. - oNv, 1.5)) + base * uHot * vA.y * .4;
#include <opaque_fragment>`)},n}function To(n){let t=new cr({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,fe),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aM; varying vec3 vM; uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM = aM;`+(n?`
vec3 oO = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.)).xyz; float oW = sin(uTime * 1.7 + oO.x * .7 + oO.z * .5) + .5 * sin(uTime * 3.1 + oO.x * 1.9);
transformed.x += oW * aM.z * .05 * uWind; transformed.z += oW * aM.z * .025 * uWind;`:"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkyT, uSkyH, uGrd, uSunV, uSunC; varying vec3 vM;`).replace("#include <opaque_fragment>",Id+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .6 + (base + .05) * oEnv * 1.35 + uSunC * oSp * (.5 + base) * .9, vM.x);
outgoingLight += oEnv * pow(1. - oNv, 4.) * .14 * (1. - vM.x);
outgoingLight = mix(outgoingLight, base * 1.7, vM.y);
#include <opaque_fragment>`)},t}var _r=n=>new P(n[0],n[1],n[2]),Td=new P(0,1,0),De=class{constructor(t=1){this.p=[],this.n=[],this.c=[],this.m=[],this.R=is(t),this.M=new Xt}put(t,e,i,s={}){t.index&&(t=t.toNonIndexed());let{metal:r=0,glow:o=0,wind:a=null,flat:l=!1,vary:c=.06,tint:h=null}=s;l&&(t=t.clone(),t.computeVertexNormals());let u=t.attributes.position,f=t.attributes.normal,d=new Ot().getNormalMatrix(e),g=new P,_=new P,m=new Et(i),p=new Et,v=e.determinant()<0;for(let T=0;T<u.count;T+=3){let b=1+(this.R()-.5)*c*2;for(let A of v?[0,2,1]:[0,1,2]){g.fromBufferAttribute(u,T+A);let S=g.y;g.applyMatrix4(e),_.fromBufferAttribute(f,T+A).applyMatrix3(d).normalize(),this.p.push(g.x,g.y,g.z),this.n.push(_.x,_.y,_.z),p.copy(m).multiplyScalar(b*(h?h(S):1)),this.c.push(p.r,p.g,p.b),this.m.push(r,o,a?a(g):0)}}return this}at(t,e=[1,1,1],i=[0,0,0]){return new Xt().compose(_r(t),new Ve().setFromEuler(new Je(...i)),_r(e))}box(t,e,i,s={}){let r=Math.min(.022,Math.min(...e)*.25);return this.put(Ad(e,r),this.at(t,[1,1,1],s.r||[0,0,0]),i,s)}ball(t,e,i,s={}){return this.put(new Ms(.5,s.n||16,s.k||10),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,s)}rock(t,e,i,s={}){return this.put(new Yi(.5,s.d??1),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,{flat:!0,vary:.1,...s})}rod(t,e,i,s,r={}){let o=_r(t),a=_r(e),l=a.clone().sub(o),c=l.length(),h=r.top??i,u=new $n(h,i,c,r.n||12,1,!1);return this.put(u,new Xt().compose(o.add(a).multiplyScalar(.5),new Ve().setFromUnitVectors(Td,l.normalize()),new P(1,1,1)),s,r)}beam(t,e,i,s,r={}){let o=_r(t),a=_r(e),l=a.clone().sub(o),c=l.length();return this.put(Ad([i,c,r.d||i],Math.min(.018,i*.2)),new Xt().compose(o.add(a).multiplyScalar(.5),new Ve().setFromUnitVectors(Td,l.normalize()),new P(1,1,1)),s,r)}ring(t,e,i,s,r={}){return this.put(new to(e,i,r.k||8,r.n||26),this.at(t,r.s||[1,1,1],r.r||[Math.PI/2,0,0]),s,r)}turn(t,e,i,s={}){return this.put(new Zi(e.map(r=>new Ct(r[0],r[1])),s.n||18),this.at(t,s.s||[1,1,1],s.r||[0,0,0]),i,s)}wheel(t,e,i,s,r={}){this.ring(t,e,r.w||.045,s,{r:[0,Math.PI/2,0],s:[1,1,1.5],metal:r.metal||0}),this.ring(t,e+(r.w||.045)*.7,.018,7305852,{r:[0,Math.PI/2,0],s:[1,1,3.6],metal:1,k:5});for(let o=0;o<10;o++){let a=o/10*xi;this.rod([t[0],t[1],t[2]],[t[0],t[1]+Math.cos(a)*e,t[2]+Math.sin(a)*e],.024,i,{n:6,top:.019})}this.rod([t[0]-.085,t[1],t[2]],[t[0]+.085,t[1],t[2]],.062,9214102,{metal:1})}geo(){let t=new Le,e=(i,s,r)=>t.setAttribute(i,new Jt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aM",this.m,3),t}},Fh={};function Ad(n,t){let e=n.map(o=>o.toFixed(3)).join()+t.toFixed(3);if(Fh[e])return Fh[e];let i=Oh(0),s=i.attributes.position,r=i.attributes.aB;for(let o=0;o<s.count;o++)s.setXYZ(o,s.getX(o)*n[0]+r.getX(o)*t,s.getY(o)*n[1]+r.getY(o)*t,s.getZ(o)*n[2]+r.getZ(o)*t);return Fh[e]=i}var Wh={};Sp(Wh,{ARC:()=>Hd,CURVE:()=>Wd,FLIGHT:()=>Xd,GEARS:()=>zh,HALF:()=>zd,HOPS:()=>kd,HP:()=>Nd,LAST:()=>Ao,LIMIT:()=>ss,POWER:()=>Dd,PTS:()=>Bh,SCALE:()=>Od,STAR:()=>Is,aabb:()=>Xl,arc:()=>Lo,cost:()=>Ro,falling:()=>Co,first:()=>Po,flightTime:()=>ql,force:()=>Eo,forecast:()=>Gh,hit:()=>Fd,newBoard:()=>kh,nextTier:()=>Cs,parcel:()=>Ud,ranks:()=>Rs,resistance:()=>Bd,share:()=>Io,shoot:()=>Vh,spread:()=>Wl,stars:()=>Hh,starsFor:()=>Gd,supports:()=>Vd,track:()=>Ps});var ss=6,Ao=12,Dd=[3,10,17,24,31,38,45,52,59,66,73,80],Nd=[3,6,8,10,13],Bh=[1,2,3,4,5],zh=["\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F"],Eo=(n,t)=>Dd[n-1]+t,Rs=(n,t)=>n[t]||[0,0,0];function Cs(n){for(let t=1;t<12;t++)if(Math.min(...Rs(n,t))<6)return t;return 12}function Wl(n,t,e=0){let i;return n===12?i=6:n<=6?i=Math.min(4,1+Math.floor((t-1)/5)):i={\u0424\u043E\u043A\u0443\u0441:3,\u0425\u0432\u0438\u043B\u044F:4,\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:5}[zh[n-1]],i+Math.floor(e/3)}var K_={\u0425\u0432\u0438\u043B\u044F:[1,.84,.76,.63],\u0424\u043E\u043A\u0443\u0441:[1,1,.79],\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:[1,.72,.64,.52,.39]};function Ud(n,t,e,i=0){if(e===0)return t;let s=i*.03,r=o=>(o[e]??o[o.length-1]*.75)+s;return n===12?Math.max(1,Math.round(t*Math.min(1,r([1,.92,.85,.78,.68,.56])))):n<=6?Math.max(1,t-e*4+Math.floor(i/2)):Math.max(1,Math.round(t*Math.min(1,r(K_[zh[n-1]]))))}var Ro=(n,t)=>Math.round(4+t*2+(n-1)*2.4);function Fd(n,t,e,i){if(n<=0||e<=0)return{hp:n,stage:0,points:0,style:""};let s=Math.max(0,n-e);if(s>0){let a=s*2>t;return{hp:s,stage:a?1:2,points:0,style:a?"\u0441\u043B\u0456\u0434":"\u0442\u0440\u0456\u0449\u0438\u043D\u0430"}}let r=Math.max(0,e-n),o=i>=3?r>=3?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0437\u0441\u0443\u0432":i===2?r>=2?"\u0440\u043E\u0437\u043A\u043E\u043B":"\u0437\u0441\u0443\u0432":r>=2?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0432\u0456\u0434\u0440\u0438\u0432";return{hp:0,stage:3,points:Bh[i],style:o}}var Od=[1,3,6.5,10,10.5,15,16,17.5,25,27],Bd=(n,t)=>Math.max(1,Math.round(Nd[n]*Od[t])),zd=.5,kd=1,Ld=.045;function Xl(n){let[t,e,i]=n.r||[0,0,0],[s,r,o]=n.s.map(_=>_/2),a=Math.cos(t),l=Math.sin(t),c=Math.cos(e),h=Math.sin(e),u=Math.cos(i),f=Math.sin(i),d=[c*u,-c*f,h,a*f+l*h*u,a*u-l*h*f,-l*c,l*f-a*h*u,l*u+a*h*f,a*c],g=[0,1,2].map(_=>Math.abs(d[_*3])*s+Math.abs(d[_*3+1])*r+Math.abs(d[_*3+2])*o);return{min:n.p.map((_,m)=>_-g[m]),max:n.p.map((_,m)=>_+g[m]),m:d}}function Vd(n){let t=n.map(Xl),e=n.length,i=n.map(()=>[]),s=n.map(()=>[]),r=t.map(c=>c.min[1]<.12);for(let c=0;c<e;c++)for(let h=c+1;h<e;h++){let u=t[c],f=t[h],d=!0;for(let x=0;x<3;x++)if(u.min[x]>f.max[x]+Ld||f.min[x]>u.max[x]+Ld){d=!1;break}if(!d)continue;let g=n[c].p[1]>n[h].p[1]?c:h,_=g===c?h:c,m=t[g],p=t[_],v=Math.max(m.min[0],p.min[0]),T=Math.min(m.max[0],p.max[0]),b=Math.max(m.min[2],p.min[2]),A=Math.min(m.max[2],p.max[2]);m.min[1]-p.max[1]>-.4*Math.min(m.max[1]-m.min[1],p.max[1]-p.min[1])&&T>v+.01&&A>b+.01&&i[g].push([_,v,T,b,A]),s[c].push(h),s[h].push(c)}let o={};n.forEach((c,h)=>{var u;c.arch&&(o[u=c.arch]||(o[u]=[])).push(h)});let a={};n.forEach((c,h)=>{var u;c.sec&&(a[u=c.sec]||(a[u]=[])).push(h)});let l=[];for(let c of Object.values(a)){let h=Math.max(...c.map(u=>t[u].max[1]));for(let u=.14;u<h-.5;u+=.16){let f=c.filter(g=>t[g].min[1]<u&&t[g].max[1]>u).map(g=>[g,(t[g].max[0]-t[g].min[0])*(t[g].max[2]-t[g].min[2])]),d=c.filter(g=>n[g].p[1]>u&&!f.some(_=>_[0]===g));f.length>1&&d.length&&l.push({at:f,up:d,sum:f.reduce((g,_)=>g+_[1],0)})}}return{below:i,side:s,ground:r,cuts:l,arches:Object.values(o),archOf:n.map(c=>c.arch||0),n:e,parts:n}}function Co(n,t){let e=t.slice();for(let g of n.cuts){let _=0;for(let[m,p]of g.at)e[m]&&(_+=p);if(_<g.sum*zd)for(let m of g.up)e[m]=!1}let{n:i,below:s,side:r,ground:o,arches:a,archOf:l,parts:c}=n,h=new Array(i).fill(9);for(let g=0;g<i;g++)e[g]&&o[g]&&(h[g]=0);let u=a.map(g=>g.every(_=>e[_])),f=!0;for(;f;){f=!1;for(let g=0;g<i;g++){if(!e[g]||h[g]===0)continue;let _=h[g],m=9e9,p=-9e9,v=9e9,T=-9e9,b=9;for(let[x,w,I,R,L]of s[g])e[x]&&h[x]<9&&(m=Math.min(m,w),p=Math.max(p,I),v=Math.min(v,R),T=Math.max(T,L),b=Math.min(b,h[x]));let A=c[g].p;b<9&&A[0]>m-.04&&A[0]<p+.04&&A[2]>v-.04&&A[2]<T+.04&&(_=Math.min(_,b));let S=c[g].tie;if(!l[g])for(let x of r[g])e[x]&&h[x]<(S?9:kd)&&(_=Math.min(_,h[x]+(S?0:1)));_<h[g]&&(h[g]=_,f=!0)}a.forEach((g,_)=>{if(!u[_])return;let m=p=>h[p]<9||s[p].some(([v])=>e[v]&&h[v]<9&&l[v]!==l[p])||r[p].some(v=>e[v]&&h[v]<2&&l[v]!==l[p]);if(m(g[0])&&m(g[g.length-1]))for(let p of g)h[p]>1&&(h[p]=1,f=!0)})}let d=[];for(let g=0;g<i;g++)t[g]&&(!e[g]||h[g]>=9)&&d.push(g);return d}var kh=(n,t)=>{let e=n.map(i=>Bd(i.k,t));return{parts:n,stage:t,max:e,hp:e.slice(),sup:Vd(n),left:n.length,fell:0,broke:0,shots:0}};function Vh(n,t,e,i,s){let r={broken:[],hurt:[],fallen:[],points:0};if(n.shots++,t<0||n.hp[t]<=0)return r;let o=n.parts,a=Eo(i,s[0]),l=Wl(i,a,s[1]),c=u=>{let f=o[u].p;return(f[0]-e[0])**2+(f[1]-e[1])**2+(f[2]-e[2])**2},h=o.map((u,f)=>f).filter(u=>n.hp[u]>0&&u!==t&&c(u)<1.7).sort((u,f)=>c(u)-c(f));h.unshift(t);for(let u=0;u<Math.min(l,h.length);u++){let f=h[u],d=Fd(n.hp[f],n.max[f],Ud(i,a,u,s[1]),o[f].k);n.hp[f]=d.hp,d.points?(r.broken.push([f,d.style]),r.points+=d.points,n.left--,n.broke++):r.hurt.push([f,d.stage])}if(r.broken.length)for(let u of Co(n.sup,n.hp.map(f=>f>0)))n.hp[u]=0,r.fallen.push(u),r.points+=Bh[o[u].k],n.left--,n.fell++;return r}function Gh(n,t){let e=n.hp.map(i=>i>0);return e[t]=!1,Co(n.sup,e)}var Io=n=>n.fell/Math.max(1,n.parts.length),Is=[[.56,.68],[.54,.66],[.56,.66],[.48,.56],[.55,.68],[.52,.6],[.54,.68],[.34,.41],[.64,.72],[.42,.5]],Gd=(n,t)=>1+Is[n].filter(e=>t>=e).length,Hh=n=>Gd(n.stage,Io(n)),Ps=n=>Math.min(12,Math.floor(n*12/30)+1),Po=n=>{for(let t=0;t<30;t++)if(Ps(t)===n)return t;return 0},Hd=[.83,.4,1.24,.51,1.06,1.44,.77,.33,1.1,1.27,.66,.96],Wd=[0,.02,-.21,.24,0,.3,-.3,-.05,.13,-.21,.16,.23],Xd=[.94,.64,.93,.79,1.18,.72,.72,.69,.87,.89,.61,.76];function Lo(n,t,e,i,s,r){let o=Math.sin(Math.PI*e),a=i-1,l=Hd[a]*o;return a===4&&(l=1.63*o+.23*Math.sin(2*Math.PI*e)*o),a===5&&(l=.68*o+.63*Math.sin(Math.PI*e*e)),r[0]=n[0]+(t[0]-n[0])*e+Wd[a]*o*(1-.13*s),r[1]=n[1]+(t[1]-n[1])*e+l*1.35*(1-.05*s),r[2]=n[2]+(t[2]-n[2])*e,r}var ql=(n,t)=>Xd[n-1]*(1-.074*t);var Qn=Math.PI,Ls=Qn*2,Di=["\u0417\u0430\u0441\u0442\u0430\u0432\u0430 \u043D\u0430\u0434 \u043F\u043E\u043B\u043E\u043D\u0438\u043D\u043E\u044E","\u0413\u043E\u043D\u0447\u0430\u0440\u043D\u0438\u0439 \u0434\u0432\u0456\u0440","\u0411\u0440\u0430\u043C\u0430 \u0443 \u0441\u043A\u0435\u043B\u044F\u0445","\u041C\u0456\u0441\u0442 \u0443 \u0442\u0443\u043C\u0430\u043D\u0456","\u041F\u0456\u0449\u0430\u043D\u0430 \u043E\u0431\u0441\u0435\u0440\u0432\u0430\u0442\u043E\u0440\u0456\u044F","\u041E\u0441\u0442\u0440\u0456\u0432 \u043B\u0456\u0445\u0442\u0430\u0440\u0456\u0432","\u0412\u0435\u0436\u0456 \u0431\u0443\u0440\u0456","\u041A\u0440\u0438\u0448\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0441\u0430\u0434","\u041C\u0456\u0434\u043D\u0438\u0439 \u0432\u043E\u0434\u043E\u0441\u043F\u0430\u0434","\u041E\u0431\u0440\u0456\u0439 \u0441\u0432\u0456\u0442\u043B\u0430"];var tv=(n,t,e)=>{let i=0;for(let s of[16,8,0]){let r=n>>s&255,o=t>>s&255;i|=Math.round(r+(o-r)*e)<<s}return i};function ev(n){let t=n,e=()=>{t=t+1831565813|0;let c=Math.imul(t^t>>>15,1|t);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},i=[],s=0,r=0,o=0,a=(c,h,u,f,d,g,_,m,p,v,T=0,b=0,A=0,S)=>{Array.isArray(u)&&(u=tv(u[0],u[1],e()));let x={g:c,m:h,c:u,k:f,p:[d,g,_],s:[m,p,v],r:[T,b,A]};return S&&Object.assign(x,S),(c==="flag"||c==="lamp")&&(x.tie=1),r&&(x.sec=r),i.push(x),x};return{R:e,list:i,add:a,arch:()=>++s,sec:c=>{r=c?++o:0},logX:(c,h,u,f,d,g,_=2,m="wood")=>a("log",m,c,_,h,u,f,g,d,g,0,0,Qn/2),logZ:(c,h,u,f,d,g,_=2,m="wood")=>a("log",m,c,_,h,u,f,g,d,g,Qn/2,0,0),post:(c,h,u,f,d,g,_=2,m="wood")=>a("log",m,c,_,h,u+d/2,f,g,d,g),box:(c,h,u,f,d,g,_,m,p,v=0)=>a("box",c,h,u,f,d,g,_,m,p,0,v,0),block:(c,h,u,f,d,g,_,m=0,p=4)=>a("block","stone",c,p,h,u,f,d,g,_,0,m,0),ring:(c,h,u,f,d,g,_,m,p,v,T,b=0,A=0,S)=>{for(let x=0;x<m;x++){let w=(x+b)/m*Ls;S&&S(w%Ls)||a(c,h,u,f,d+Math.sin(w)*p,g+v/2,_+Math.cos(w)*p,2*(p+T/2)*Math.tan(Qn/m)*(.985-A),v,T,0,w,0)}},archX:(c,h,u,f,d,g,_,m,p,v,T,b=0)=>{let A=(Qn-2*b)/m;for(let S=0;S<m;S++){let x=Qn-b-(S+.5)*A;a("block",c,h,u,f+Math.cos(x)*_,d+Math.sin(x)*_,g,2*_*Math.tan(A/2)*1.12,p,v,0,0,x-Qn/2,{arch:T})}},gable:(c,h,u,f,d,g,_,m,p,v,T=.12)=>{let b=m/2+T,A=Math.hypot(b,p),S=Math.atan2(p,b),x=_/v;for(let w of[-1,1])for(let I=0;I<v;I++)a("box",c,h,u,f+(I+.5-v/2)*x,d+p/2,g+w*b/2,x*.97,.07,A,w*S,0,0)},jar:(c,h,u,f,d,g=1)=>a("jar","clay",c,g,h,u+d*.95,f,d*2,d*1.9,d*2,0,e()*6,0),barrel:(c,h,u,f,d,g)=>a("barrel","wood",c,0,h,u+g/2,f,d*2,g,d*2,0,e()*6,0),flag:(c,h,u,f,d,g)=>a("flag","cloth",c,0,h+d/2,u,f,d,g,.03)}}var Kn=[];Kn[0]=n=>{let t=[10119746,12158290],e=[6964782,8148022],i=[9274998,10853514],s=[5851196,7166025];for(let r of[-1,1]){let o=r*1.92,a=-1.5;n.sec(1);for(let[l,c]of[[-1,1],[0,1],[1,1],[-1,-1],[0,-1],[1,-1]])n.block(i,o+l*.52,.15,a+c*.55,.5,.3,.46);for(let l=0;l<6;l++){let c=.41+l*.22;for(let h of[-1,1])n.logX(t,o,c,a+h*.56,1.62,.22),n.logZ(t,o+h*.62,c+.11,a,1.46,.22)}for(let l of[-1,1])n.logX(t,o,1.73,a+l*.56,1.62,.22);for(let l=0;l<4;l++)n.box("wood",t,1,o+(l-1.5)*.46,1.88,a,.44,.09,1.7);for(let l of[-1,1])for(let c of[-1,1])n.post(e,o+l*.68,1.925,a+c*.66,.76,.14,1);for(let l of[-1,1])n.logX(e,o,2.2,a+l*.66,1.4,.08,1);for(let l of[-1,1])n.logX(e,o,2.74,a+l*.66,1.8,.13,2);n.gable("wood",s,3,o,2.76,a,1.9,1.5,.62,4,.2),n.logX(e,o,3.47,a,2,.13,2)}n.sec(0),n.post(e,-1.92,3.53,-1.5,.66,.07,0),n.flag(14173242,-1.89,4.02,-1.5,.58,.34);for(let r=0;r<9;r++){if(r===4||r===3||r===5)continue;let o=1.5+r%3*.1;n.add("stake","wood",t,2,(r-4)*.245,o/2,-.72,.235,o,.235)}n.sec(1);for(let r of[-1,1])n.post(e,r*.4,0,-.95,1.95,.2);for(let r=0;r<4;r++)n.box("wood",[11039814,12815960],1,(r-1.5)*.165,.72,-.74,.155,1.42,.09);n.logX(e,0,2.03,-.95,1.25,.17),n.box("wood",e,0,0,1.78,-.8,.66,.26,.06),n.sec(0);for(let r of[.62,1.12])for(let o of[-1,1])n.logX(e,o*.74,r,-.56,.78,.1,1);n.box("wood",t,0,1.18,.19,.1,.42,.38,.38,.4),n.box("wood",t,0,1.62,.17,.25,.36,.34,.36,-.2),n.box("wood",e,0,1.24,.53,.12,.32,.3,.3,.9),n.barrel(e,-1.25,0,.12,.2,.48),n.barrel(t,-1.68,0,.22,.2,.48),n.barrel(e,-1.45,0,.55,.18,.42)};Kn[1]=n=>{let t=[11888191,13598802],e=[13208158,14328436],i=[9068351,10712398],s=[12610114,14721136],r=[13214554,14334064];n.sec(1),[[11,.82],[11,.82],[11,.78],[10,.68],[8,.54],[6,.36]].forEach(([o,a],l)=>n.ring("block","clay",t,3,0,l*.27,-1.75,o,a,.26,.28,l%2*.5,0,l<2?c=>c<.3||c>5.98:null));for(let o=0;o<3;o++)n.add("hex","clay",t,3,0,1.75+o*.24,-1.75,.52-o*.05,.24,.52-o*.05,0,o,0);n.sec(1);for(let o of[-2.75,-1.95,-1.15])for(let a of[-2.1,-1.05])n.post(i,o,0,a,1.72,.13);for(let o of[.62,1.2])for(let a of[-1.86,-1.29])n.box("wood",i,1,-1.95,o,a,1.76,.06,.52);for(let o of[-2.1,-1.05])n.logX(i,-1.95,.55,o,1.8,.08,1);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.12,o,1.8,.08,1);for(let o=0;o<4;o++)n.jar(s,-2.55+o*.4,.65,-1.25-o%2*.4,.15+o%3*.02);for(let o=0;o<4;o++)n.jar(s,-2.5+o*.37,1.23,-1.25-o%2*.4,.14+o%2*.03);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.78,o,2.05,.13);n.gable("thatch",r,1,-1.95,1.8,-1.575,2.1,1.05,.55,5,.2),n.sec(1);for(let o=0;o<5;o++)for(let a=0;a<4;a++){let l=o%2*.1;o<3&&a===1||n.block(e,1.32+a*.42+l-.05,.15+o*.29,-1.1,.41,.285,.34,0,3)}n.box("wood",i,1,1.75,.92,-1,.62,.09,.3);for(let o=0;o<5;o++)for(let a of[0,1])for(let l=0;l<2;l++)n.block(e,1.22+a*1.38,.15+o*.29,-1.49-l*.43,.34,.285,.42,0,3);for(let o=0;o<5;o++)for(let a=0;a<4;a++)n.block(e,1.28+a*.42+o%2*.06,.15+o*.29,-2.28,.41,.285,.34,0,3);for(let o=0;o<3;o++)n.logX(i,1.92,1.51,-1.1-o*.59,1.95,.12);n.gable("clay",[11818042,13199946],1,1.92,1.56,-1.69,1.95,1.25,.6,5,.16),n.sec(0);for(let o=0;o<7;o++)n.jar(s,-1.2+o*.42+(o>3?.1:0),0,-.25+Math.sin(o*2)*.22,.16+o%3*.035)};Kn[2]=n=>{let t=[8358528,10134425],e=[7309916,8822892],i=[6450280,7832188];for(let r of[-1,1]){n.sec(1);for(let o=0;o<6;o++)for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=o%2?[.62,.42]:[.42,.62],h=.72,u=l?h+c[0]+c[1]/2:h+c[0]/2;n.block(o===0?i:t,r*u,.17+o*.335,-1.95+a*.56,c[l]*.98,.33,.545)}n.sec(1);for(let o=0;o<3;o++)for(let a=0;a<3-(o>1?1:0);a++)n.block(o===2?e:t,r*(2.04+a*.5+(o%2?.06:0)),.17+o*.335,-1.75,.48,.33,.5);n.sec(0),n.add("stone","stone",e,4,r*2.75,.22,-.95,.6,.5,.52,0,1,0),n.post(i,r*1.24,0,-.95,1.2,.1,0),n.add("flag","cloth",4160858,0,r*1.24,.86,-.9,.42,.62,.03)}let s=n.arch();n.archX("stone",i,4,0,1.02,-1.67,.87,9,.34,1.02,s);for(let r=0;r<5;r++)n.block(t,(r-2)*.68,2.2,-1.67,.66,.3,1.12);for(let r=0;r<7;r++)n.block(r%2?e:t,(r-3)*.5,2.49,-1.28,.34,.28,.3);for(let r=0;r<5;r++)n.block(t,(r-2)*.66,2.49,-2.06,.4,.28,.3);n.block(i,0,2.5,-1.68,.9,.28,.42),n.block(e,0,2.76,-1.68,.56,.24,.38);for(let r=0;r<4;r++)n.add("stone","stone",i,4,-.62+r*.42,.14,-.3+r%2*.22,.36,.3,.34,0,r,0)};Kn[3]=n=>{let t=[9071180,10846816],e=[6179128,7494213],i=[8228244,10004654],s=[12115174,14217460],r=[-2.55,-.95,.95,2.55];n.sec(0);for(let o of r)for(let a of[-2.05,-1.05])n.block(i,o,.16,a,.62,.32,.58),n.block(i,o,.47,a,.5,.3,.48);for(let o of r){for(let a of[-2.05,-1.05])n.post(e,o,.62,a,.62,.19);n.logZ(e,o,1.33,-1.55,1.5,.18),n.add("log","wood",e,1,o,.92,-1.55,.1,1.05,.1,1.05,0,0)}for(let o of[-2.05,-1.55,-1.05])for(let[a,l]of[[-2.55,-.95],[-.95,.95],[.95,2.55]])n.logX(e,(a+l)/2,1.5,o,l-a-.02+.2,.17);for(let o=0;o<17;o++)n.box("wood",t,1,(o-8)*.345,1.625,-1.55,.325,.08,1.42);for(let o of[-2.16,-.94]){for(let a of[-2.6,-1.75,1.75,2.6])n.post(e,a,1.665,o,.48,.11,1);for(let a of[-1,1])n.logX(t,a*2.12,2.18,o,1.35,.1,1)}n.sec(1);for(let o of[-.72,.72])for(let a of[-2.05,-1.05])n.post(e,o,1.665,a,1.05,.16);for(let o of[-2.05,-1.05])n.logX(e,0,2.79,o,1.75,.15),n.logX(t,0,2,o,1.6,.1,1);for(let o of[-.72,.72])n.logZ(e,o,2.93,-1.55,1.4,.14);n.gable("wood",[5203056,6584966],3,0,2.89,-1.55,1.95,1.35,.6,4,.2),n.logX(e,0,3.53,-1.55,2.05,.12);for(let o of[-1,1])n.add("lamp","lamp",16761962,0,o*.5,2.56,-.9,.2,.3,.2);n.sec(0);for(let o=0;o<6;o++)n.add("stone","crystal",s,1,(o-2.5)*.78,.12,-.2+o%3*.2,.46,.24,.38,0,o,0);for(let o=0;o<3;o++)n.logX(t,1.6,.1+(o>1?.18:0),-.35+o%2*.22+(o>1?.11:0),1,.2)};Kn[4]=n=>{let t=[14264416,15385221],e=[12881228,13999964],i=[15784624,16312520],s=[14260788,15775824];n.sec(1);for(let r=0;r<5;r++)n.ring("block","stone",r===0||r===4?e:t,4,0,r*.3,-1.75,12,1.02,.295,.32,r%2*.5,0,r<3?o=>o<.3||o>5.98:null);n.ring("block","stone",i,3,0,1.5,-1.75,12,1.02,.16,.42),[[11,.9],[9,.74],[7,.52]].forEach(([r,o],a)=>n.ring("block","stone",i,3,0,1.66+a*.25,-1.75,r,o,.25,.3,a*.5)),n.add("dome","metal",s,3,0,2.54,-1.75,.92,.32,.92),n.add("log","metal",s,2,0,2.86,-1.6,.2,.74,.2,.9,0,0);for(let r of[-1,1]){let o=r*2.25,a=-1.35;n.sec(1);for(let l=0;l<7;l++)for(let[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.block(l%3?t:e,o+c*.24,.15+l*.295,a+h*.24,.47,.29,.47);n.block(i,o,2.13,a,1.1,.12,1.1,0,3),n.add("dome","clay",[4165526,5745328],3,o,2.4,a,.9,.42,.9),n.add("cone","metal",s,0,o,2.78,a,.14,.36,.14)}n.sec(0);for(let r=0;r<3;r++)n.block(i,0,.08+r*.16,-.3-r*.24,1.1-r*.12,.16,.26+0,0,3);for(let r of[-1,1])n.jar([4165526,14725232],r*1.05,0,-.15,.22),n.jar(s,r*1.5,0,.1,.17)};Kn[5]=n=>{let t=[9066052,10906192],e=[5061192,6244950],i=[12077118,13656136],s=[15258804,16115404],r=16757575,o=(a,l,c,h,u,f,d)=>{n.sec(1);for(let g of[-1,0,1])for(let _ of[-1,1])n.post(e,a+g*h*.42,0,l+_*u*.4,c,.15);for(let g of[-1,1])n.logX(e,a,c+.06,l+g*u*.4,h*1.04,.13);for(let g=0;g<4;g++)n.box("wood",t,1,a+(g-1.5)*h*.27,c+.16,l,h*.26,.08,u*1.12);for(let g of[-1,1])for(let _ of[-1,1])n.post(e,a+g*h*.42,c+.2,l+_*u*.38,f,.11,2);for(let g of[-1,0,1])(g||f>.6)&&n.box("cloth",s,1,a+g*h*.27,c+.2+f/2,l+u*.38,h*.24,f*.92,.05);for(let g of[-1,1])n.box("cloth",s,1,a+g*h*.42,c+.2+f/2,l,.05,f*.92,u*.56);for(let g of[-1,1])n.logX(e,a,c+f+.26,l+g*u*.38,h*1.12,.12);n.gable("clay",d,3,a,c+f+.3,l,h*1.2,u*.8,.46,4,.24),n.logX(e,a,c+f+.82,l,h*1.3,.1,2);for(let g of[-1,1])n.add("lamp","lamp",r,0,a+g*h*.48,c+f+.13,l+u*.5,.19,.26,.19)};o(-1.95,-1.6,.55,1.45,1.2,.72,i),o(.05,-2,1,1.5,1.2,.8,i),o(2.05,-1.5,.5,1.4,1.15,.66,i),n.sec(0);for(let a of[-1,1])for(let l=0;l<3;l++)n.box("wood",t,1,a*.95+(l-1)*0,.74+0,-1.35-l*.3+.15,.62,.07,.27);for(let a of[-1,1])for(let l of[-1.2,-1.85])n.post(e,a*.95,0,l,.7,.13);for(let a of[-1.1,0,1.1])n.post(e,a,0,-.45,1.15,.1,1),n.add("lamp","lamp",r,0,a,1.32,-.45,.24,.32,.24);n.barrel(t,-2.5,0,-.35,.2,.46),n.barrel(e,2.3,0,-.3,.2,.46),n.box("wood",t,0,1.75,.17,-.2,.36,.34,.36,.5),n.barrel(t,-1.8,0,-.2,.17,.4)};Kn[6]=n=>{let t=[7303312,9145515],e=[5592698,6645386],i=[11119812,12895962],s=[14856266,15911016],r=[5917266,7101026],o=(a,l,c,h,u)=>{n.sec(1);for(let d=0;d<c;d++)n.ring("block","stone",d%4===0?e:t,4,a,d*.33,l,u,h*(1-d*.012),.325,.32,d%2*.5);let f=c*.33;n.ring("block","stone",i,3,a,f,l,u,h*1.1,.15,.46,.5),n.add("cone","clay",[4868728,6053006],3,a,f+.15+.16,l,h*2.7,.32,h*2.7),n.add("cone","clay",[5526666,6579360],3,a,f+.15+.56,l,h*1.75,.72,h*1.75),n.post(r,a,f+.95,l,.55,.06,0,"metal");for(let d=0;d<3;d++)n.add("box","metal",s,0,a,f+1.32,l+.02,.54,.08,.05,0,0,d*Qn/3)};o(-1.95,-1.5,6,.52,6),o(0,-2,8,.56,6),o(1.95,-1.4,5,.52,6),n.sec(0);for(let a of[-1,1]){for(let l of[-1.62,-1.92])n.box("wood",r,1,a*1,1.38,l,1.3,.08,.28,a*.1);for(let l of[-1.77])n.post(e,a*1,0,l,1.34,.2,4,"stone")}for(let a=0;a<6;a++)n.block(a%2?i:t,(a-2.5)*.62+(a>2?.15:-.15),.17,-.55,.56,.34,.4);for(let a=0;a<4;a++)n.block(e,(a<2?-1:1)*(a%2?1.05:1.65),.47,-.55,.5,.26,.36);for(let a of[-1,1])n.add("lamp","lamp",12570879,0,a*.55,.5,-.55,.2,.3,.2)};Kn[7]=n=>{let t=[10463487,12892415],e=[8378598,11071728],i=[11958504,14064886],s=[6970502,8549020],r=[13155548,14735086],o=(l,c,h,u,f,d)=>{n.sec(1);for(let m=0;m<h;m++)n.add("hex","stone",m%2?r:s,4,l,.16+m*.32,c,u*(2-m*.16),.32,u*(2-m*.16));let g=h*.32,_=u*.62;n.add("crystal","crystal",d,3,l,g+f*.48,c,_,f,_,0,.3,0);for(let m=0;m<3;m++){let p=m/3*Ls+.5;n.add("crystal","crystal",d,1,l+Math.sin(p)*u*.5,g+f*.24,c+Math.cos(p)*u*.5,_*.55,f*.52,_*.55,Math.cos(p)*.24,0,-Math.sin(p)*.24)}};o(-2.3,-1.2,2,.46,1,t),o(2.3,-1.2,2,.46,1.05,e),o(-1.45,-2.3,4,.48,1.2,i),o(1.45,-2.3,4,.48,1.25,i),o(0,-2.7,5,.5,1.5,t),n.sec(0);for(let l of[-1,1])for(let c=0;c<3;c++)n.add("hex","stone",c%2?r:s,4,l*1.06,.15+c*.3,-1.15,.62-c*.04,.3,.62-c*.04);let a=n.arch();n.archX("crystal",e,3,0,.95,-1.15,1.04,11,.3,.36,a);for(let l=0;l<5;l++){let c=Qn*(.2+l*.15);n.add("crystal","crystal",i,1,Math.cos(c)*1.32,.95+Math.sin(c)*1.36,-1.15,.17,.5,.17,0,0,c-Qn/2)}for(let l=0;l<9;l++)n.add("hex","stone",s,4,(l-4)*.62,.13,-.35+l%2*.28,.52,.26,.52);for(let l=0;l<9;l+=2)n.add("crystal","crystal",l%4?t:e,1,(l-4)*.62,.48,-.35+l%2*.28,.22,.5,.22,0,l,.1);for(let l=0;l<6;l++){let c=[-2.85,-1.9,-.75,.75,1.9,2.85][l];n.add("hex","stone",r,4,c,.3,-1.85,.5,.6,.5),n.add("crystal","crystal",l%2?i:e,1,c,.93,-1.85,.24,.7,.24,0,l,0)}for(let l of[-1,1])for(let c=0;c<4;c++)n.add("crystal","crystal",c%2?t:i,1,l*(1.7+c*.3),.3,-.75+c%2*.2,.2,.6,.2,0,c,l*-.12)};Kn[8]=n=>{let t=[10119764,11566694],e=[8016708,9200208],i=[13135930,14715468],s=[6267020,7911586],r=[6965816,8280645],o=[-2.55,-.85,.85,2.55];o.forEach((a,l)=>{n.sec(1);for(let c=0;c<5;c++)for(let h of[-2.2,-1.75])n.block(c===0?e:t,a,.16+c*.32,h,c===0?.6:.5,.315,.44);for(let c of[-2.2,-1.75])n.block(t,a,1.76,c,.32,.315,.44),n.block(t,a,2,c,.32,.16,.44)}),n.sec(0);for(let a=0;a<3;a++){let l=n.arch();n.archX("stone",e,4,o[a]+.85,1.24,-1.975,.7,7,.26,.84,l,.28)}for(let a=0;a<9;a++)n.block(t,(a-4)*.66,2.18,-1.975,.64,.2,.96);for(let a=0;a<8;a++){let l=(a-3.5)*.73;n.box("metal",i,3,l,2.32,-1.975,.71,.07,.66);for(let c of[-2.31,-1.64])n.box("metal",a%3?i:s,1,l,2.47,c,.71,.24,.06)}for(let a of[-1,1]){let l=a*1.72;for(let c=0;c<2;c++)n.block(e,l+(c-.5)*.6,.12,-.75,.5,.24,.7);for(let c=0;c<3;c++)n.add("drum","metal",c===1?s:i,3,l,.42+c*.36,-.75,.98,.35,.98);n.add("dome","metal",i,3,l,1.44,-.75,.96,.24,.96),n.add("log","metal",s,1,l,1.68,-.75,.16,.3,.16);for(let c=0;c<2;c++)n.add("log","metal",i,1,l,.98,-1.4-c*0,.16,.55,.16,Qn/2,0,0)}for(let a of[-1.02,-.5])for(let l of[-1,1])n.add("log","wood",r,2,l*.3,.5,a,.13,1.1,.13,0,0,l*.4);n.logZ(r,0,1,-.76,.85,.15);for(let a=0;a<8;a++){let l=a/8*Ls;n.add("box","wood",r,1,Math.cos(l)*.33,1+Math.sin(l)*.33,-.76,.5,.08,.1,0,0,l,{tie:1})}for(let a=0;a<10;a++){let l=a/10*Ls;n.add("box","metal",i,1,Math.cos(l)*.64,1+Math.sin(l)*.64,-.76,.12,.42,.3,0,0,l,{tie:1})}for(let a=0;a<4;a++)n.barrel(r,[-2.75,-2.4,2.45,2.8][a],0,[-.2,.12,.1,-.25][a],.18,.42)};Kn[9]=n=>{let t=[15131374,16315642],e=[11843282,13159138],i=[15775818,16765034],s=[8315629,11597048],r=[9081018,10265290];for(let o=0;o<2;o++)n.ring("block","stone",o?t:e,4,0,o*.3,-1.75,13,1.5-o*.2,.295,.5,o*.5);n.sec(1),n.ring("block","stone",t,4,0,0,-1.75,8,.82,.6,.62),n.add("hex","stone",e,4,0,.3,-1.75,1.1,.6,1.1);for(let o=0;o<8;o++){let a=(o+.5)/8*Ls,l=Math.sin(a)*1.12,c=-1.75+Math.cos(a)*1.12;for(let h=0;h<3;h++)n.add("hex","stone",h===1?e:t,4,l,.8+h*.4,c,.3,.4,.3)}n.ring("block","stone",t,3,0,1.8,-1.75,8,1.12,.2,.46),n.ring("block","metal",i,3,0,2,-1.75,8,1.02,.16,.4,.5),n.ring("block","stone",e,3,0,2.16,-1.75,8,.82,.24,.4),n.ring("block","stone",t,3,0,2.4,-1.75,6,.56,.22,.42,.5),n.add("dome","crystal",s,3,0,2.84,-1.75,1.3,.44,1.3),n.add("crystal","crystal",i,1,0,3.4,-1.75,.3,.8,.3);for(let o=0;o<3;o++)n.add("hex","crystal",s,2,0,.78+o*.36,-1.75,.44,.36,.44);for(let o of[-1,1]){n.sec(1);for(let a=0;a<5;a++)n.add("hex","stone",a%2?e:r,4,o*2.6,.17+a*.34,-1.5,.62-a*.03,.34,.62-a*.03);n.block(t,o*2.6,1.78,-1.5,.78,.14,.78,0,3),n.add("crystal","crystal",s,2,o*2.6,2.3,-1.5,.4,.95,.4);for(let a=0;a<3;a++){let l=a/3*Ls+.5;n.add("box","metal",i,1,o*2.6+Math.sin(l)*.3,2.12,-1.5+Math.cos(l)*.3,.08,.56,.08,Math.cos(l)*.25,0,-Math.sin(l)*.25)}}n.sec(0);for(let o=0;o<4;o++)n.block(t,0,.07+o*.14,.35-o*.22,1.2-o*.06,.14,.24,0,3);for(let o of[-1,1])n.add("hex","stone",r,4,o*1.2,.2,.15,.42,.4,.42),n.add("lamp","lamp",16773304,0,o*1.2,.58,.15,.24,.34,.24)};function qd(n){let t=ev(7120+121*n);return Kn[n](t),t.list}var We=n=>new Et(n),qh=(n,t=0,e=1)=>n<t?t:n>e?e:n,rs=(n,t,e)=>n+(t-n)*e,_i=(n,t,e)=>(e=qh((e-n)/(t-n)),e*e*(3-2*e)),os=(n,t)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Do=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i;return s=s*s*(3-2*s),r=r*r*(3-2*r),rs(rs(os(e,i),os(e+1,i),s),rs(os(e,i+1),os(e+1,i+1),s),r)},Yh=(n,t)=>Do(n,t)*.5+Do(n*2.1+9,t*2.1)*.3+Do(n*4.3,t*4.3+5)*.2,yi=[{top:4159672,hor:16768174,glow:16756832,gd:[-.3,.2,-1],sun:[-.72,.62,.62],sc:16768170,si:2.7,sky:11455986,gr:9075280,hi:1.25,fog:15259320,fd:.0115,g1:8824904,g2:12039765,r1:9140840,r2:11048316,dirt:12032618,hill:2.6,deep:3.4,wy:-2.7,water:4034458,mt:[7311242,9085092,11579566],cloud:.5,flora:{fir:44,tree:14,tuft:260,flower:90,rock:26},fl:[16048204,16184042,14702414],fly:"mote"},{top:3903440,hor:16770744,glow:16766602,gd:[.5,.3,-1],sun:[.7,.8,.55],sc:16771776,si:2.9,sky:12377332,gr:10516560,hi:1.25,fog:15916212,fd:.011,g1:11120716,g2:13810524,r1:11561544,r2:13602142,dirt:13869681,hill:1.6,deep:2.6,wy:-9,water:0,mt:[11572328,12888704,14469284],cloud:.35,flora:{poplar:16,tree:18,sun:80,tuft:240,flower:40,rock:20},fl:[16164924,16184042],fly:"mote"},{top:4882319,hor:13625048,glow:16052940,gd:[-.25,.35,-1],sun:[-.6,.85,.5],sc:15398618,si:2.3,sky:11851468,gr:5597258,hi:1.35,fog:12114124,fd:.02,g1:6261324,g2:8824922,r1:6253672,r2:8885386,dirt:9409656,hill:6.5,deep:4.2,wy:-3.4,water:4164218,mt:[6258808,8691866,11059898],cloud:.6,flora:{fir:30,tree:16,fern:60,tuft:220,rock:46},fly:"mote"},{top:6262708,hor:14872306,glow:16773856,gd:[.35,.16,-1],sun:[.66,.6,.6],sc:16182492,si:2.2,sky:12901616,gr:7373450,hi:1.45,fog:13689578,fd:.03,g1:14674670,g2:16186107,r1:6715530,r2:9084076,dirt:12766416,hill:3.6,deep:3.2,wy:-1.9,water:5215150,mt:[9414840,11584720,13688550],cloud:.7,flora:{fir:62,snowy:1,rock:34},fly:"snow"},{top:3114696,hor:16769712,glow:16770720,gd:[-.3,.5,-1],sun:[-.62,.9,.5],sc:16773320,si:3.1,sky:12901616,gr:12618316,hi:1.2,fog:16178868,fd:.0105,g1:15120232,g2:15912068,r1:12615238,r2:14458978,dirt:15517059,hill:2.2,dune:1,deep:2.8,wy:-9,water:0,mt:[13802078,14725756,15781792],cloud:.12,flora:{palm:12,cactus:14,tuft:60,rock:26},fly:"mote"},{top:1847144,hor:15764074,glow:16742986,gd:[.3,.05,-1],sun:[.55,.5,.7],sc:16757900,si:2.3,sky:8685768,gr:5916256,hi:1.5,fog:11038860,fd:.0135,g1:6258792,g2:8362604,r1:6706796,r2:8810634,dirt:11703166,hill:-4,deep:4,wy:-1.1,water:3103376,sea:1,mt:[6246272,8807566,11565712],cloud:.55,star:.5,flora:{palm:9,tree:6,tuft:110,flower:50,rock:26},fl:[15900864,16773328],fly:"spark",night:.8},{top:2765916,hor:10199740,glow:11186392,gd:[-.4,.25,-1],sun:[-.55,.8,.6],sc:15131380,si:2.7,sky:10792144,gr:6052454,hi:1.9,fog:8358054,fd:.019,g1:5665379,g2:8164468,r1:6054526,r2:8291484,dirt:9605016,hill:5.5,deep:4.6,wy:-2.6,water:3428476,mt:[4146792,5660292,7370912],cloud:1.1,flora:{fir:26,tuft:190,rock:50},fly:"rain",storm:1,night:.5},{top:1777496,hor:10123472,glow:8380640,gd:[.2,.4,-1],sun:[.5,.8,.6],sc:16770784,si:2.4,sky:10525936,gr:6968464,hi:1.7,fog:8155324,fd:.0165,g1:5214344,g2:8829084,r1:6640780,r2:9338036,dirt:10654908,hill:3.4,deep:4,wy:-2.4,water:4154032,mt:[4998280,6773414,9205956],cloud:.3,star:1,aurora:1,flora:{crys:46,tree:12,tuft:190,flower:70,rock:24},leaf:10648272,fl:[9498864,14725375],fly:"spark",night:.9},{top:3964832,hor:16765088,glow:16759932,gd:[-.5,.2,-1],sun:[-.7,.7,.55],sc:16766630,si:2.6,sky:11850976,gr:9067072,hi:1.3,fog:15251604,fd:.0165,g1:9083472,g2:11577948,r1:10115648,r2:12746328,dirt:12618854,hill:8,canyon:1,deep:4,wy:-2.5,water:4168856,mt:[11038810,12618866,14463124],cloud:.4,fall:1,flora:{tree:16,palm:0,fern:40,tuft:190,rock:40},fly:"mote"},{top:4154048,hor:16763060,glow:16769184,gd:[0,.16,-1],sun:[.6,.62,.65],sc:16770240,si:2.6,sky:13158644,gr:11571356,hi:1.4,fog:15779020,fd:.0095,g1:9416844,g2:12634266,r1:10129070,r2:12629196,dirt:14208212,hill:-7,deep:7,wy:-9,water:0,clouds:1,mt:[11048128,13019332,14991556],cloud:.5,star:.15,flora:{poplar:6,tree:8,tuft:170,flower:90,rock:18},fl:[16777215,16766576,13150452],fly:"spark"}],vi={x:3.35,z0:-3.75,z1:1.35},ti=6.35;function nv(n,t){return(e,i)=>{let s=Yh(e*.22+t,i*.22)-.5,r=Do(e*.9+t*3,i*.9)-.5,o=Math.max(0,Math.abs(e)-vi.x+r*.3),a=Math.max(0,i<0?vi.z0-i:0),l=1-_i(0,2.6,Math.hypot(o,a)),c=s*1.1+r*.25,h=_i(3.6,13,Math.hypot(e*1.1,Math.min(0,i+3)*.8));n.hill>0?(c+=h*n.hill*(.35+Yh(e*.11+t,i*.11)*1.3)-_i(4,14,-i)*(n.canyon?0:1.6),n.dune&&(c+=Math.sin(e*.55+i*.32+s*4)*.5*h),n.canyon&&(c=rs(c,Math.floor(c/1.5)*1.5+_i(.72,1,c/1.5-Math.floor(c/1.5))*1.5,.8))):c+=h*n.hill*(.7+s),c*=1-l;let u=3.45+Math.sin(e*.42+t)*.25+r*.5,f=1.55,d=1-_i(f*.62,f*1.3,Math.abs(i-u));c=rs(c,-n.deep+r*.5,d);let g=_i(4.6,5.3,i+r*.25)*(1-_i(1.7,4.2,Math.abs(e)));return c=rs(c,0,g),i>5&&(c=rs(c,Math.min(c,.1+Math.abs(e)*.12),.8)),c}}function iv(n,t,e){let i=[],s=[];for(let L=-46;L<=46;L++)i.push(Math.sign(L)*(Math.abs(L)*.2+Math.pow(Math.abs(L)/46,3)*26));for(let L=0;L<=84;L++){let F=L-58;s.push(F>=0?F*.25+5-1:4+F*.2-Math.pow(-F/58,3)*26)}let r=i.length,o=s.length,a=new Float32Array(r*o*3),l=is(e+5);for(let L=0;L<o;L++)for(let F=0;F<r;F++){let D=i[F]+(l()-.5)*.09,O=s[L]+(l()-.5)*.09,V=(L*r+F)*3;a[V]=D,a[V+1]=t(D,O),a[V+2]=O}let c=(r-1)*(o-1)*6,h=new Float32Array(c*3),u=new Float32Array(c*3),f=new Float32Array(c*3),d=We(n.g1),g=We(n.g2),_=We(n.r1),m=We(n.r2),p=We(n.dirt),v=new Et,T=new P,b=new P,A=new P,S=new P,x=new P,w=0,I=(L,F,D)=>{T.fromArray(a,L*3),b.fromArray(a,F*3),A.fromArray(a,D*3),S.subVectors(b,T),x.subVectors(A,T),S.cross(x).normalize();let O=(T.x+b.x+A.x)/3,V=(T.y+b.y+A.y)/3,q=(T.z+b.z+A.z)/3,G=Do(O*.8+3,q*.8),j=os(w,7);if(S.y>.8){v.copy(d).lerp(g,qh(G*1.2-.1+(j-.5)*.3));let W=1-_i(.2,1.1,Math.max(Math.abs(O)-vi.x+.5,q<0?vi.z0+.5-q:0)),Q=q>4.7?1-_i(.7,1.7,Math.hypot(O,q-ti-.1)):0;v.lerp(p,Math.max(W*(.62+G*.35),Q*.8)*(V<.4&&V>-.4?1:0))}else{let W=.5+.5*Math.sin(V*4.2+G*2.2);v.copy(_).lerp(m,qh(W*.8+(j-.5)*.4)),S.y>.55&&v.lerp(d,.35)}v.multiplyScalar(.94+j*.12),V<-.5&&v.multiplyScalar(rs(1,.62,_i(-.5,-n.deep,V)));for(let W of[T,b,A])h.set([W.x,W.y,W.z],w*3),u.set([v.r,v.g,v.b],w*3),w++};for(let L=0;L<o-1;L++)for(let F=0;F<r-1;F++){let D=L*r+F,O=D+1,V=D+r,q=V+1;(F+L)%2?(I(D,V,O),I(O,V,q)):(I(D,V,q),I(D,q,O))}let R=new Le;return R.setAttribute("position",new fn(h,3)),R.setAttribute("color",new fn(u,3)),R.setAttribute("aM",new fn(f,3)),R.computeVertexNormals(),R}function sv(n,t){let e=[],i=[],s=new Et;n.mt.forEach((o,a)=>{let l=-44-a*15,c=60+a*22,h=34,u=[],f=[],d=[];for(let _=0;_<=h;_++){let m=(_/h-.5)*c*2,p=(1.6+a*2.9)*(.35+Yh(m*.035+t+a*7,a*3)*1.35)+(_%2?1.1:0)*(n.dune?.2:1);n.canyon&&(p=Math.round(p/2.4)*2.4+1),n.sea&&(p=p*.7-1),u.push([m,p,l]),f.push([m+(os(_,a)-.5)*3,p*.45,l+5+os(_,a+9)*2]),d.push([m,-16,l+13])}let g=(_,m,p)=>{s.set(o).multiplyScalar(.92+os(e.length,a)*.16),(n===yi[3]||a===2&&n===yi[0])&&(_[1]+m[1]+p[1])/3>6&&s.lerp(We(16777215),.35);for(let v of[_,m,p])e.push(...v),i.push(s.r,s.g,s.b)};for(let _=0;_<h;_++)for(let[m,p]of[[u,f],[f,d]])g(m[_],p[_],p[_+1]),g(m[_],p[_+1],m[_+1])});let r=new Le;return r.setAttribute("position",new Jt(e,3)),r.setAttribute("color",new Jt(i,3)),r.setAttribute("aM",new Jt(new Float32Array(e.length),3)),r.computeVertexNormals(),r}var Zh=`float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + 1.), f.x), f.y); }`;function rv(n){return new He({side:je,depthWrite:!1,fog:!1,uniforms:{uTime:fe.uTime,a:{value:We(n.top)},b:{value:We(n.hor)},g:{value:We(n.glow)},d:{value:new P(...n.gd).normalize()},cl:{value:n.cloud},st:{value:n.star||0},au:{value:n.aurora||0},fl:fe.uFlash,lit:{value:We(n.sc)},dk:{value:n.storm?.45:1}},vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 v; uniform vec3 a, b, g, d, lit; uniform float cl, st, au, uTime, fl, dk; ${Zh}
void main(){ vec3 r = normalize(v); float y = max(r.y, 0.); vec3 c = mix(b, a, pow(smoothstep(-.02, .25, y), .8));
 float s = max(dot(r, d), 0.); c += g * (pow(s, 5.) * .34 + pow(s, 42.) * .5); c += vec3(1.1, .95, .7) * smoothstep(.9975, .9991, s) * step(st, .4) * step(.9, dk);
 vec2 p = r.xz / (y + .16) * 1.15 + uTime * .006; float n = vn(p) * .5 + vn(p * 2.1 + 4.) * .3 + vn(p * 4.4) * .2;
 float k = smoothstep(.62 - cl * .28, .86 - cl * .2, n) * smoothstep(.02, .16, y) * min(1., cl + .35); vec3 cc = mix(mix(b, a, .55) * .82, mix(vec3(1.), lit, .55), smoothstep(.45, .85, vn(p * 2.1 + d.xz * .22 + 4.)) * dk); c = mix(c, cc, k * .78);
 vec2 q = r.xz / (y + .35) * 46.; float t = h21(floor(q)); vec2 o = fract(q) - .5; c += st * (1. - k) * step(.93, t) * smoothstep(.2, .02, length(o)) * (.55 + .45 * sin(uTime * 2. + t * 90.)) * smoothstep(.05, .3, y);
 if (au > 0.) { float x = r.x * 3.2 + .6 * sin(r.x * 4. + uTime * .16); float e = .32 + .08 * sin(x * 1.6 + uTime * .11); float w = smoothstep(e - .02, e + .03, y) * smoothstep(e + .42, e + .06, y); w *= .5 + .5 * vn(vec2(x * 5.5, uTime * .3)); c += w * mix(vec3(.12, .95, .72), vec3(.62, .25, .95), smoothstep(e, e + .34, y)) * .62; }
 c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.18) * 1.16; c += fl * vec3(.55, .58, .8) * (.4 + k); gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}function ov(n){return new He({fog:!0,uniforms:Ul.merge([ut.fog,{w:{value:We(n.water)},a:{value:We(n.top)},b:{value:We(n.hor)},s:{value:new P(...n.gd).normalize()},g:{value:We(n.glow)},sea:{value:n.sea||0}}]),vertexShader:`varying vec3 p; #include <fog_pars_vertex>
void main(){ p = (modelMatrix * vec4(position, 1.)).xyz; vec4 mvPosition = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mvPosition; #include <fog_vertex>
}`.replace(/ #include/g,`
#include`).replace(/> *\n?void/,`>
void`),fragmentShader:`varying vec3 p; uniform vec3 w, a, b, s, g; uniform float uTime, sea; ${Zh}
#include <common>
#include <fog_pars_fragment>
void main(){ vec2 q = p.xz * vec2(1., 1.5); float t = uTime; float n1 = vn(q * 1.3 + vec2(t * .5, t * .2)), n2 = vn(q * 2.7 - vec2(t * .35, -t * .3)), n3 = vn(q * 6. + t * .6);
 float fr = 1. / (1. + distance(cameraPosition, p) * .06); vec3 n = normalize(vec3((n1 - .5) * .5 + (n2 - .5) * .35, 1. / fr * .55, (n2 - .5) * .5 + (n3 - .5) * .25)); vec3 v = normalize(cameraPosition - p); float f = pow(1. - max(dot(n, v), 0.), 3.); vec3 r = reflect(-v, n);
 vec3 c = mix(w * (.62 + .5 * n1), mix(b, a, smoothstep(0., .5, abs(r.y))), f * .75 + .08); c += g * pow(max(dot(r, s), 0.), 60.) * 1.6;
 c = mix(c, vec3(.93, .97, 1.), smoothstep(.8, .94, n2 * .6 + n3 * .5) * mix(.4, .16, sea) * smoothstep(40., 8., distance(cameraPosition, p)));
 gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
 }`})}var Xh={fir(n){let t=new De(n.seed),e=n.snowy,i=s=>Math.max(0,s.y)*.5;t.rod([0,0,0],[0,.5,0],.07,7031348,{n:6});for(let s=0;s<4;s++)t.put(new lr(.46-s*.09,.62,7,1),t.at([0,.5+s*.33,0],[1,1,1],[.05*(s%2),s*1.3,0]),e?[14083818,15003634,15660792,16777215][s]:[3959360,4684106,5671506,7052380][s],{flat:!0,vary:.12,wind:i,tint:r=>e&&r<-.25?.5:1});return t.geo()},tree(n){let t=new De(n.seed),e=n.leaf||7313992,i=r=>Math.max(0,r.y-.3)*.5,s=We(e);return t.rod([0,0,0],[.04,.75,0],.075,8017464,{n:6,top:.05}),[[0,1.12,0,.95],[.32,.88,.1,.6],[-.3,.95,-.12,.62],[.05,1.42,.05,.58]].forEach((r,o)=>t.rock(r.slice(0,3),[r[3],r[3]*.82,r[3]],s.clone().multiplyScalar(.86+o*.1).getHex(),{wind:i,vary:.13})),t.geo()},poplar(n){let t=new De(n.seed),e=i=>Math.max(0,i.y-.3)*.45;return t.rod([0,0,0],[0,.5,0],.06,8017464,{n:6}),t.rock([0,1.25,0],[.55,1.9,.55],7245374,{wind:e,d:1,vary:.14}),t.rock([.03,1.75,0],[.36,1.4,.36],8823882,{wind:e,vary:.12}),t.geo()},palm(n){let t=new De(n.seed),e=s=>s.y*.5,i=[0,0,0];for(let s=0;s<5;s++){let r=[s*s*.014+.02,(s+1)*.32,0];t.rod(i,r,.075-s*.006,10121544,{n:7,wind:e,vary:.12}),i=r}for(let s=0;s<8;s++){let r=s/8*xi,o=[Math.sin(r),Math.cos(r)];t.beam(i,[i[0]+o[0]*.42,i[1]+.13,o[1]*.42],.13,6131524,{d:.025,wind:e}),t.beam([i[0]+o[0]*.4,i[1]+.13,o[1]*.4],[i[0]+o[0]*.82,i[1]-.2,o[1]*.82],.1,7841874,{d:.02,wind:e})}for(let s=0;s<3;s++)t.ball([i[0]+Math.sin(s*2.1)*.09,i[1]-.06,Math.cos(s*2.1)*.09],.1,8014888,{n:7,k:5});return t.geo()},cactus(n){let t=new De(n.seed),e=6262614;return t.rod([0,0,0],[0,.9,0],.11,e,{n:8,top:.1}),t.ball([0,.9,0],.2,e,{n:8,k:5}),t.rod([.08,.4,0],[.28,.46,0],.06,e,{n:7}),t.rod([.28,.44,0],[.28,.74,0],.06,e,{n:7}),t.rod([-.08,.55,0],[-.25,.6,0],.05,e,{n:7}),t.rod([-.25,.58,0],[-.25,.82,0],.05,e,{n:7}),t.ball([0,1.01,0],.09,15227514,{n:6,k:4}),t.geo()},tuft(n){let t=new De(n.seed);for(let e=0;e<5;e++){let i=e*1.26+.3,s=Math.sin(i)*.06,r=Math.cos(i)*.06;t.put(new lr(.026,.3,3,1),t.at([s*1.5,.13,r*1.5],[1,.8+e%3*.2,1],[r*3.4,i,-s*3.4]),n.tuft,{flat:!0,vary:.14,wind:o=>o.y*2.2,tint:o=>o>0?1.25:.75})}return t.geo()},fern(n){let t=new De(n.seed);for(let e=0;e<6;e++){let i=e/6*xi;t.beam([0,.04,0],[Math.sin(i)*.24,.2,Math.cos(i)*.24],.07,5605960,{d:.015,wind:s=>s.y}),t.beam([Math.sin(i)*.23,.2,Math.cos(i)*.23],[Math.sin(i)*.42,.1,Math.cos(i)*.42],.05,7316314,{d:.012,wind:s=>s.y})}return t.geo()},sun(n){let t=new De(n.seed),e=i=>i.y*.7;return t.rod([0,0,0],[0,.72,0],.018,7179322,{n:5,wind:e}),t.box([.08,.36,0],[.15,.015,.08],8034882,{wind:e}),t.put(new $n(.15,.15,.025,10),t.at([0,.76,.03],[1,1,1],[1.25,0,0]),16168992,{flat:!0,wind:e}),t.put(new $n(.075,.08,.045,8),t.at([0,.765,.045],[1,1,1],[1.25,0,0]),5912608,{flat:!0,wind:e}),t.geo()},flower(n){let t=new De(n.seed);for(let e=0;e<3;e++){let i=Math.sin(e*2.1)*.09,s=Math.cos(e*2.1)*.09,r=.13+e*.04,o=a=>a.y*2;t.rod([i,0,s],[i,r,s],.007,6261312,{n:4,wind:o}),t.rock([i,r,s],[.07,.045,.07],16777215,{d:0,wind:o})}return t.geo()},rock(n){let t=new De(n.seed);return t.rock([0,.12,0],[.6,.42,.5],n.rock),t.rock([.3,.06,.16],[.28,.22,.26],n.rock),t.geo()},crys(n){let t=new De(n.seed);for(let e=0;e<4;e++){let i=e*1.7,s=[.9,.6,.5,.42][e],r=e?Math.sin(i)*.16:0,o=e?Math.cos(i)*.16:0;t.put(new $n(0,.1*s+.04,.5*s,5),t.at([r,s*.72,o],[1,1,1],[o*1.6,0,-r*1.6]),[10475775,12623103,9433312,14723327][e],{flat:!0,metal:.35,glow:.35,vary:.1}),t.put(new $n(.1*s+.04,.06*s,.5*s,5),t.at([r*.7,s*.24,o*.7],[1,1,1],[o*1.6,0,-r*1.6]),[8368368,10517216,7327944,12617960][e],{flat:!0,metal:.35,glow:.25,vary:.1})}return t.geo()},puff(n){let t=new De(n.seed);return[[0,0,0,2],[1.1,-.1,.2,1.4],[-1.1,-.15,-.1,1.5],[.4,.4,-.3,1.2],[-.5,.3,.4,1.1]].forEach(e=>t.rock(e.slice(0,3),[e[3],e[3]*.62,e[3]],16774384,{vary:.03,d:2})),t.geo()}},av={fir:[1,2.1],tree:[.9,1.6],poplar:[1,1.7],palm:[1,1.6],cactus:[.7,1.3],tuft:[.7,1.5],fern:[.7,1.3],sun:[.8,1.3],flower:[.8,1.4],rock:[.4,1.5],crys:[.5,1.9]},lv={fir:1,tree:1,poplar:1,palm:1,crys:1,rock:1,cactus:1,sun:1};function cv(n){let t=n.fly,e={mote:70,snow:320,rain:420,spark:90}[t],i=new Qi,s=is(3),r=t==="rain";i.setAttribute("position",new Jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=e,i.setAttribute("o",new On(Float32Array.from({length:e*4},s),4));let o={mote:n.sc,snow:16777215,rain:11845860,spark:n===yi[5]?16762976:n===yi[9]?16773312:11072767}[t],a=new He({transparent:!0,depthWrite:!1,blending:t==="spark"||t==="mote"?co:ts,uniforms:{uTime:fe.uTime,c:{value:We(o)}},vertexShader:"attribute vec4 o; varying vec2 u; varying float a; uniform float uTime; void main(){ u = position.xy; vec3 p = vec3(o.x * 14. - 7., o.y * 8., o.z * 15. - 7.); float t = uTime;"+{rain:"p.y = mod(p.y - t * (9. + o.w * 3.), 8.) - 1.5; p.x -= p.y * .12;",snow:"p.y = mod(p.y - t * (.5 + o.w * .4), 8.) - 1.; p.x += sin(t * .8 + o.w * 40.) * .4;",spark:"p.y = .2 + mod(p.y * .6 + t * .12 * (.4 + o.w), 4.2); p.x += sin(t * .6 + o.w * 40.) * .6; p.z += cos(t * .5 + o.w * 30.) * .5;",mote:"p.y = .2 + mod(p.y + t * .1, 5.); p.x = mod(p.x + 7. + t * .25, 14.) - 7.;"}[t]+`vec4 v = viewMatrix * vec4(p, 1.); a = ${t==="spark"?".45 + .55 * sin(t * 2.4 + o.w * 60.)":t==="mote"?".28 * (.5 + .5 * sin(t + o.w * 60.))":t==="rain"?".34":".85"}; a *= smoothstep(1., 3., -v.z); v.xy += position.xy * ${r?"vec2(.011, .22)":t==="snow"?"(.022 + .026 * o.w)":"(.03 + .035 * o.w)"}; ${r?"v.x += position.y * .026;":""} gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 u; varying float a; uniform vec3 c; void main(){ float d = ${r?"1. - abs(u.x)":"smoothstep(1., .15, length(u))"}; gl_FragColor = vec4(c, d * a);
#include <colorspace_fragment>
}`}),l=new Te(i,a);return l.frustumCulled=!1,l.renderOrder=5,l}function hv(n){let t=new ui(1.7,8,1,12),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getY(s);e.setZ(s,r>3?-(r-3)*1.2:0)}let i=new He({transparent:!0,side:Bn,uniforms:{uTime:fe.uTime,w:{value:We(9426128)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 u; uniform float uTime; uniform vec3 w; ${Zh} void main(){ float n = vn(vec2(u.x * 9., u.y * 5. + uTime * 2.6)) * .6 + vn(vec2(u.x * 22., u.y * 9. + uTime * 4.)) * .4; vec3 c = mix(w, vec3(1.), smoothstep(.42, .72, n) + smoothstep(.16, 0., u.y)); float a = smoothstep(0., .1, u.x + (n - .5) * .1) * smoothstep(1., .9, u.x + (n - .5) * .1); gl_FragColor = vec4(c, a * .94);
#include <colorspace_fragment>
}`});return new Te(t,i)}fe.uFlash={value:0};var Yl=class{constructor(t,e=1){this.scene=t,this.density=e,this.wm=To(!0),this.tm=To(!1),this.root=null,this.flash=0,this.next=4}dispose(){this.root&&(this.scene.remove(this.root),this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material!==this.wm&&t.material!==this.tm&&t.material.dispose(),t.isInstancedMesh&&t.dispose(),t.isLight&&t.shadow&&t.shadow.dispose()}),this.root=null)}build(t){this.dispose();let e=this.L=yi[t],i=t*13.7+2,s=this.H=nv(e,i),r=is(t*97+11),o=this.root=new cn;this.scene.add(o),this.i=t,this.scene.fog=new Xr(e.fog,e.fd);let a=this.sun=new ao(e.sc,e.si);a.position.set(...e.sun).multiplyScalar(16),a.target.position.set(0,0,0),a.castShadow=!0;let l=a.shadow;l.camera.left=-7.5,l.camera.right=7.5,l.camera.top=8.5,l.camera.bottom=-8.5,l.camera.near=1,l.camera.far=34,l.bias=-6e-4,l.normalBias=.035,l.radius=2.5,l.intensity=.88,o.add(a,a.target),this.hemi=new no(e.sky,e.gr,e.hi),o.add(this.hemi),this.si=e.si,this.hiI=e.hi,fe.uSkyT.value.set(e.top),fe.uSkyH.value.set(e.hor),fe.uGrd.value.set(e.gr),fe.uSunC.value.set(e.sc).multiplyScalar(e.si*.5),fe.uGlow.value=e.night?.7:.25,fe.uWind.value=e.storm?2.4:1,fe.uFlash.value=0;let c=(_,m,p=1,v=0)=>{let T=new Te(_,m);return T.receiveShadow=!!p,T.castShadow=!!v,o.add(T),T},h=c(new Ms(140,24,16),rv(e),0);if(h.renderOrder=-2,h.frustumCulled=!1,this.sky=h,c(iv(e,s,t+1),this.tm),c(sv(e,i),this.tm,0),e.water){let _=ov(e);_.uniforms.uTime=fe.uTime,c(new ui(130,90).rotateX(-Math.PI/2),_,0).position.set(0,e.wy,-26)}if(e.fall){let _=hv(e),m=2.35;_.position.set(3.1,1.6,-7.4),_.scale.set(1.15,.92,1),o.add(_)}let u=new Ge,f=new Et,d={seed:t+3,snowy:e.flora.snowy,leaf:e.leaf,tuft:We(e.g2).multiplyScalar(.95).getHex(),rock:e.r2};for(let[_,m]of Object.entries(e.flora)){if(!Xh[_]||!m)continue;let p=lv[_],v=Math.round(m*(p?1:this.density)),T=new Ri(Xh[_](d),this.wm,v),b=0,A=0,[S,x]=av[_];for(;b<v&&A++<v*40;){let w=!p&&r()<.5,I=w?(r()-.5)*9:(r()-.5)*(p?30:16),R=w?r()<.3?5.2+r()*2.6:-6+r()*8:p?-26+r()*27.5:-11+r()*13,L=s(I,R);if(Math.abs(s(I+.25,R)-s(I-.25,R))+Math.abs(s(I,R+.25)-s(I,R-.25))>(_==="rock"?.9:.42)||L<e.wy+.15||L<-1.6||Math.abs(I)<vi.x+(p?.5:-.2)&&R>vi.z0-(p?.9:.1)&&R<1.6||R>4.6&&(Math.hypot(I,R-ti)<1.15||p)||p&&_!=="rock"&&Math.abs(I)<5.2&&R>.6)continue;let O=(S+r()*(x-S))*(p&&_!=="rock"&&R<-12?1.35:1);u.position.set(I,L-.03,R),u.rotation.set(0,r()*xi,0),u.scale.set(O,O*(.9+r()*.25),O),u.updateMatrix(),T.setMatrixAt(b,u.matrix),_==="flower"?f.set(e.fl[r()*e.fl.length|0]):f.setScalar(.86+r()*.28),T.setColorAt(b,f),b++}T.count=b,T.castShadow=!!p,T.receiveShadow=!0,T.frustumCulled=!1,o.add(T)}let g=new De(t+70);for(let _=0;_<7;_++){let m=_%2?1:-1,p=m*(1.35+(_>>1)*.28+r()*.2),v=ti-.9+(_>>1)*.5;g.rock([p,s(p,v)+.08,v],[.4+r()*.3,.3+r()*.3,.4+r()*.3],e.r2,{r:[0,r()*6,0]})}if(c(g.geo(),this.tm,1,1),e.clouds){let _=new Ri(Xh.puff(d),this.wm,90);for(let m=0;m<90;m++){let p=m/90,v=3.4-p*44,T=5+p*34;u.position.set((r()-.5)*2*T,-4.2-r()*1.2+(m<14?.8:0),m<14?3.4+(r()-.5):v);let b=1+p*2.4+r()*.6;u.scale.set(b*1.3,b,b),u.rotation.set(0,r()*6,0),u.updateMatrix(),_.setMatrixAt(m,u.matrix)}_.frustumCulled=!1,o.add(_)}this.fly=cv(e),o.add(this.fly),this.next=3}ground(t,e){return Math.abs(t)<vi.x-.1&&e>vi.z0&&e<1.3?Math.max(0,this.H(t,e)):this.H(t,e)}update(t){if(this.L.storm){this.next-=t,this.next<0&&(this.next=5+Math.random()*7,this.flash=1,this.onFlash&&this.onFlash()),this.flash=Math.max(0,this.flash-t*2.6);let e=this.flash>0?this.flash*(Math.sin(this.flash*26)*.35+.65):0;fe.uFlash.value=e,this.hemi.intensity=this.hiI+e*2.6}}};var Mr=[["\u0420\u0443\u0447\u043D\u0438\u0439 \u043A\u0438\u0434\u043E\u043A","\u041D\u0435\u0440\u0456\u0432\u043D\u0438\u0439 \u0441\u0456\u0440\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041F\u0440\u0430\u0449\u0430","\u041E\u0432\u0430\u043B\u044C\u043D\u0430 \u0440\u0456\u0447\u043A\u043E\u0432\u0430 \u0433\u0430\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u043E\u0433\u0430\u0442\u043A\u0430","\u0422\u0435\u043C\u043D\u0430 \u0433\u043B\u0438\u043D\u044F\u043D\u0430 \u043A\u0443\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041C\u0435\u0442\u0430\u043B\u044C\u043D\u0430 \u043F\u0430\u043B\u0438\u0446\u044F","\u0412\u0438\u0433\u043D\u0443\u0442\u0430 \u043F\u0430\u043B\u0438\u0446\u044F \u0437\u0456 \u0441\u0432\u0456\u0442\u043B\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u0443\u0447\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A \xAB\u0421\u0442\u0440\u0456\u043B\u0430\xBB","\u0414\u0440\u043E\u0442\u0438\u043A \u0456\u0437 \u0431\u0456\u043B\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0410\u0440\u0431\u0430\u043B\u0435\u0442","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u0447\u0435\u0440\u0432\u043E\u043D\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0421\u0442\u0430\u043D\u043A\u043E\u0432\u0438\u0439 \u0430\u0440\u0431\u0430\u043B\u0435\u0442","\u0414\u043E\u0432\u0433\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u043C\u0435\u0442\u0430\u043B\u0435\u0432\u0438\u043C \u043D\u0430\u043A\u043E\u043D\u0435\u0447\u043D\u0438\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u0430\u043B\u0456\u0441\u0442\u0430","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0441\u043F\u0438\u0441 \u0456\u0437 \u0442\u0435\u043C\u043D\u0438\u043C \u0434\u0440\u0435\u0432\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u041E\u043D\u0430\u0433\u0440","\u0421\u0432\u0456\u0442\u043B\u0435 \u043A\u0430\u043C\u2019\u044F\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0422\u0440\u0435\u0431\u0443\u0448\u0435\u0442","\u0422\u0435\u0441\u0430\u043D\u0435 \u0433\u0440\u0430\u043D\u0456\u0442\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u043E\u043C\u0431\u0430\u0440\u0434\u0430","\u0412\u0435\u043B\u0438\u043A\u0435 \u0441\u0432\u0456\u0442\u043B\u043E-\u0441\u0456\u0440\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u0427\u0430\u0432\u0443\u043D\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0427\u043E\u0440\u043D\u0435 \u043B\u0438\u0442\u0435 \u044F\u0434\u0440\u043E \u0437\u0456 \u0448\u0432\u043E\u043C","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041C\u043E\u0440\u0442\u0438\u0440\u0430","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u043C\u0456\u0434\u043D\u043E\u044E \u043A\u0440\u0438\u0448\u043A\u043E\u044E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u043B\u044C\u043E\u0432\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u041D\u0435\u0432\u0435\u043B\u0438\u043A\u0435 \u0431\u0440\u043E\u043D\u0437\u043E\u0432\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0422\u0435\u043C\u043D\u0435 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\xAB\u041C\u043E\u043B\u043E\u0442\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0441\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0446\u0438\u043B\u0456\u043D\u0434\u0440","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0411\u0443\u0440\xBB","\u0420\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u0439 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u0439 \u043A\u043E\u043D\u0443\u0441","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u041A\u043E\u0432\u0430\u043B\u044C\xBB","\u041A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u043E\u0431\u0456\u0434\u043A\u043E\u043C","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0456\u0437\xBB","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u0431\u0456\u043B\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0435\u0436\u0430\xBB","\u041C\u0430\u0442\u043E\u0432\u0430 \u0448\u0435\u0441\u0442\u0438\u0433\u0440\u0430\u043D\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0422\u0440\u0456\u0430\u0434\u0430\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u043E\u0445\u0440\u0438\u0441\u0442\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041A\u0430\u0441\u043A\u0430\u0434\xBB","\u041F\u043B\u0430\u0441\u043A\u0438\u0439 \u0433\u0440\u0430\u0444\u0456\u0442\u043E\u0432\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u0436\u043E\u0432\u0442\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0412\u0456\u044F\u043B\u043E\xBB","\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0443 \u0444\u043E\u0440\u043C\u0456 \u043A\u0440\u0430\u043F\u043B\u0456","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0413\u0440\u0435\u0431\u0456\u043D\u044C\xBB","\u0412\u0443\u0437\u044C\u043A\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u043C \u043A\u043E\u0436\u0443\u0445\u043E\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0420\u0456\u0439\xBB","\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430 \u043C\u0430\u0442\u043E\u0432\u0430 \u0433\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0430 \u0441\u0444\u0435\u0440\u0430","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0421\u0442\u0440\u0438\u0436\xBB","\u0412\u0438\u0434\u043E\u0432\u0436\u0435\u043D\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0431\u0443\u0440\u0448\u0442\u0438\u043D\u043E\u0432\u0438\u043C \u043A\u0456\u043B\u044C\u0446\u0435\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0431\u0440\u0456\u0439\xBB","\u041F\u043B\u0430\u0441\u043A\u0430 \u0441\u0440\u0456\u0431\u043B\u044F\u0441\u0442\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041C\u0430\u044F\u043A\xBB","\u041A\u0435\u0440\u0430\u043C\u0456\u0447\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0431\u0456\u0440\u044E\u0437\u043E\u0432\u043E\u044E \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u044E","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0440\u0431\u0456\u0442\u0430\xBB","\u0422\u0435\u043C\u043D\u0438\u0439 \u0434\u0438\u0441\u043A \u0456\u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u0446\u0435\u043D\u0442\u0440\u043E\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0417\u0435\u043D\u0456\u0442\xBB","\u0414\u043E\u0432\u0433\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0434\u0432\u043E\u043C\u0430 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u043C\u0438 \u043A\u0456\u043B\u044C\u0446\u044F\u043C\u0438","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"]].map(([n,t,e])=>({name:n,payload:t,era:e})),Ae=11696712,Me=7686704,Se=5661548,ee=10003878,zn=15918278,jt=13208142,Rn=8228968,No=6276285,Ds=14262391,Ns=12071486,wt={metal:1},Qe=Math.PI;function uv(n,t,e){let i=[16050902,16050902,15134448,16050902,15786692][e],s=[3103882,Ns,4025162,5914478,Ns][e],r=[4867152,0,12071486,4867152,4025162][e];for(let[a,l,c]of[[-.17,-.2,1],[.19,.24,-1]])n.box([a,.06,l-.05],[.17,.12,.3],5910050),n.rod([a,.1,l],[a,.3,l],.085,7026214,{top:.095}),n.rod([a,.28,l],[a*.8,.5,l*.6],.12,s,{top:.155,n:9}),n.rod([a*.8,.5,l*.6],[a*.5,.74,0],.155,s,{top:.13,n:9});n.turn([0,.7,0],[[0,0],[.2,0],[.225,.06],[.21,.16],[.25,.36],[.24,.5],[.13,.57],[0,.58]],i,{n:14,s:[1,1,.8]}),n.ring([0,.76,0],.205,.042,[Ns,3103882,Ns,14721072,3103882][e],{s:[1,.82,1.4]}),n.beam([.17,.74,.1],[.23,.48,.16],.07,[Ns,3103882,Ns,14721072,3103882][e],{d:.025}),n.box([0,1.1,-.182],[.075,.3,.02],Ns),n.box([0,1.1,-.188],[.025,.28,.02],2500142),n.rod([0,1.24,0],[0,1.34,-.01],.07,Ds),n.ball([0,1.45,-.01],[.28,.32,.29],Ds),n.ball([0,1.44,-.155],[.055,.07,.07],Ds),n.ball([-.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,.25]}),n.ball([.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,-.25]}),r?(n.turn([0,1.52,0],[[.165,0],[.17,.06],[.15,.1],[.12,.2],[.03,.26],[0,.26]],r,{n:12}),n.ring([0,1.54,0],.152,.035,3352095)):(n.ball([0,1.6,.02],[.12,.07,.14],3941912),n.rod([0,1.61,.02],[.13,1.5,.16],.03,3941912,{top:.012})),n.rod([-.24,1.17,0],[-.38,.95,-.08],.075,i,{top:.085}),n.rod([-.38,.95,-.08],[-.3,.86,-.28],.06,Ds,{top:.045}),n.ball([-.29,.85,-.31],.095,Ds),t.ball([0,0,0],.16,i),t.rod([0,0,0],[.1,.16,.13],.075,i,{top:.085}),t.rod([.1,.16,.13],[.15,.38,.04],.056,Ds,{top:.045}),t.ball([.155,.42,.02],.105,Ds);let o=[.16,.53,0];return e===1&&(t.rod([.155,.42,0],[.2,.74,.16],.012,Me,{n:5}),t.rod([.155,.42,.03],[.24,.74,.2],.012,Me,{n:5}),t.ball([.22,.77,.18],[.17,.06,.13],Me),o=[.22,.84,.18]),e===2&&(t.rod([.155,.42,0],[.155,.6,-.02],.032,Ae),t.rod([.155,.6,-.02],[.05,.78,-.03],.028,Ae),t.rod([.155,.6,-.02],[.26,.78,-.03],.028,Ae),t.rod([.05,.77,-.03],[.155,.74,.14],.009,Se,{n:5}),t.rod([.26,.77,-.03],[.155,.74,.14],.009,Se,{n:5}),o=[.155,.74,.1]),e===4&&(t.rod([.155,.36,.16],[.155,.54,-.3],.024,Ae),o=[.155,.62,-.05]),{pivot:[.24,1.17,0],socket:o,from:0,to:-1.75,lead:.35}}function yr(n,t,e,i=Me,s=0){for(let r of[-1,1])n.box([r*t*.4,.1,0],[t*.18,.18,e],i,{metal:s});for(let r of[-.36,0,.36])n.box([0,.22,r*e],[t,.1,e*.2],s?i:9198906,{metal:s});for(let r of[-1,1])for(let o of[-.36,.36])n.ball([r*t*.4,.285,o*e],.05,s?jt:4869970,wt)}function fv(n,t,e){if(e<=7){let s=[.95,1.3,1.5][e-5],r=[.6,.72,.86][e-5],o=[.8,1,1.2][e-5];yr(n,s*.82,1.35,Me);for(let a of[-.3,.3])n.beam([a*s,.25,.5],[a*.35,r,.1],.1,Ae),n.beam([a*s,.25,-.42],[a*.35,r,-.05],.1,Ae);n.beam([0,r+.02,.72],[0,r+.1,-.78],.17,Me,{d:.13}),n.beam([0,r+.1,.6],[0,r+.18,-.74],.09,Ae);for(let a of[-.5,.1,.5])n.box([0,r+.1-a*.06,a],[.2,.07,.06],ee,wt);n.box([0,r+.16,-.62],[.34*o,.2*o,.13],Me);for(let a of[-1,1]){let l=[[.12,.16,-.62],[.42*o,.19,-.66],[.66*o,.2,-.56],[.8*o,.2,-.4]].map(c=>[a*c[0],r+c[1],c[2]]);for(let c=0;c<3;c++)n.rod(l[c],l[c+1],(.062-c*.012)*o,e===7?Me:Ae,{top:(.052-c*.012)*o});n.rod(l[3],[0,r+.17,.18],.009,zn,{n:5}),n.ring(l[1],.06*o,.014,jt,{r:[0,Qe/2,0],metal:1}),e===7&&(n.rod([a*.16,r+.02,-.62],[a*.16,r+.42,-.62],.07,14206106),n.wheel([a*.66,.31,.3],.27,Ae,Me))}return e>5&&(n.wheel([.2,r+.08,.66],.13,jt,ee,{metal:1,w:.025}),n.rod([.1,r+.08,.66],[-.2,r+.08,.66],.035,ee,wt)),{socket:[0,r+.27,-.32],recoil:.1}}let i=e===8?.78:1.5;yr(n,1.2,1.5,Me);for(let s of[-.44,.44])n.beam([s,.22,.6],[s,i,0],.13,Ae),n.beam([s,.22,-.56],[s,i,0],.13,Ae),n.beam([s,.22,0],[s,i,0],.11,Me),n.box([s,i,0],[.18,.18,.22],ee,wt),e===9?(n.beam([s,.8,.32],[s,.8,-.3],.09,Me),n.beam([s*1.35,.2,0],[s,.95,0],.08,Me)):n.wheel([s*1.55,.24,.52],.2,Ae,Me);if(n.rod([-.56,i,0],[.56,i,0],.06,jt,wt),e===8){n.beam([-.44,i+.28,-.16],[.44,i+.28,-.16],.13,Me),n.ball([0,i+.28,-.1],[.3,.2,.16],13215864);for(let s of[-.44,.44])n.beam([s,i,-.1],[s,i+.32,-.16],.1,Ae);return t.beam([0,0,0],[0,.1,.86],.12,Me),t.ring([0,0,.02],.1,.05,14206106,{r:[0,Qe/2,0]}),t.turn([0,.1,.92],[[0,-.05],[.15,-.03],[.2,.05],[.17,.05],[.12,0],[0,-.01]],jt,{metal:1}),{pivot:[0,i-.06,0],socket:[0,.25,.92],from:0,to:1.45,lead:.5}}t.beam([0,-.18,-.5],[0,.42,1.15],.12,Me),t.rod([0,-.17,-.46],[0,-.36,-.46],.03,ee,wt),t.box([0,-.5,-.46],[.52,.36,.42],7166538);for(let s of[-.62,-.3])t.box([0,-.5,s],[.55,.39,.04],ee,wt);for(let s of[.2,.55,.9])t.ring([0,-.18+(s+.5)*.364,s],.09,.02,14206106,{r:[.35,0,0]});return t.rod([0,.42,1.15],[0,.05,1],.012,zn,{n:5}),{pivot:[0,i,0],socket:[0,.02,.98],from:-.95,to:1.25,lead:.55}}function dv(n,t,e){let i=[ee,4739930,jt,jt,4739930][e-10],s=[.95,1.2,.66,1.5,1][e-10],r=[.27,.175,.3,.14,.13][e-10],o=[.5,.66,.46,.74,.98][e-10],a=[.24,.16,.78,.18,.12][e-10],l=[0,o,.1];if(e===10){yr(n,1.05,1.35,Me);for(let d of[-.3,.3])n.box([0,.36,d],[.82,.2,.2],Ae);for(let d of[-.36,.36])n.beam([d,.3,.55],[d,.52,.2],.12,Me)}if(e===12){n.box([0,.1,0],[1.1,.2,1.1],Me),n.box([0,.25,0],[.92,.12,.92],Ae);for(let d of[-.36,.36])n.box([d,.46,.06],[.13,.42,.5],Se,wt),n.ball([d*1.2,.5,.06],.13,jt,wt);for(let d of[-.42,.42])for(let g of[-.42,.42])n.ball([d,.32,g],.07,jt,wt)}if(e===11||e===13){let d=e===11?.32:.46;for(let g of[-1,1])n.wheel([g*.5,d+.03,.1],d,Ae,Me),n.beam([g*.2,o-.06,-.12],[g*.15,.12,1],.1,e===11?5143122:10107700,{d:.16});n.rod([-.5,d+.03,.1],[.5,d+.03,.1],.05,ee,wt),n.box([0,.5*o,.5],[.42,.07,.3],Ae),n.rod([-.2,.13,.98],[.2,.13,.98],.045,ee,wt)}if(e===14){n.turn([0,0,.1],[[0,0],[.42,0],[.42,.06],[.2,.14],[.1,.3],[.085,.72],[.14,.82],[0,.84]],ee,wt);for(let d=0;d<6;d++)n.ball([Math.sin(d*1.05)*.34,.08,.1+Math.cos(d*1.05)*.34],.06,jt,wt);for(let d of[-.17,.17])n.beam([d,.78,.1],[d,1.02,.1],.06,ee,wt)}let c={...wt,n:22},h=[[0,-.52],[.45,-.52],[.8,-.46],[1,-.36],[1.06,-.34],[1.06,-.28],[.97,-.26],[.9,.1],[.95,.12],[.95,.17],[.86,.2],[.72,.8],[.78,.84],[.92,.92],[.92,1],[.62,1],[.58,.9],[.55,.7],[0,.7]].map(d=>[d[0]*r,d[1]*s*.72]),u=new Zi(h.map(d=>new Ct(...d)),22);t.put(u,t.at([0,0,0],[1,1,1],[-Qe/2+a,0,0]),i,{metal:1,vary:.02}),t.rod([-r*1.35,0,0],[r*1.35,0,0],r*.22,i,wt);let f=[0,-Math.sin(a)*-s*-.4,Math.cos(a)*s*.4];return t.ball([0,-Math.sin(a)*s*.41,Math.cos(a)*s*.41],r*.5,i,wt),e===14&&t.rod([0,0,s*.35],[0,-.12,s*.75],.03,Ae),{pivot:l,socket:[0,Math.sin(a)*s*.74,-Math.cos(a)*s*.74],kick:e===12?.05:.22,boom:1}}function pv(n,t,e){let i=[0,0,0];e!==18&&yr(n,1.3,1.35,Se,.6);let s=(o,a,l,c,h)=>{for(let u of[-1,1])for(let f=0;f<c;f++)n.ball([u*o,a,l+f*h],.05,jt,wt)},r=(o,a,l,c,h=2)=>{o.turn(i,[[0,.3*l],[a*.8,.32*l],[a*1.15,.24*l],[a*1.15,-.12*l],[a,-.16*l],[a*.92,-.62*l],[a*1.08,-.64*l],[a*1.08,-.72*l],[a*.72,-.72*l],[a*.7,-.5*l],[0,-.5*l]].reverse(),c,{metal:1,n:20,r:[Qe/2-.16,0,0]});for(let u=0;u<h;u++)o.ring([0,Math.sin(.16)*(.1+u*.22)*l,-(.1+u*.22)*l],a*1.06,.022,jt,{r:[-.16,0,0],metal:1})};if(e===15){n.box([0,.5,.1],[1,.4,1],ee,{metal:.8}),n.box([0,.74,.16],[.76,.14,.7],Se,wt);for(let o of[-.52,.52])n.box([o,.5,.1],[.05,.3,.8],jt,wt);return s(.55,.62,-.25,5,.17),n.rod([.3,.8,.35],[.3,1.2,.35],.055,Se,wt),n.ring([.3,1.2,.35],.055,.02,jt,wt),r(t,.23,.95,Se),{pivot:[0,.82,-.14],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===16){n.box([0,.42,.1],[1.1,.3,.95],Rn),n.box([0,.42,.1],[1.14,.06,.99],jt,wt),n.ball([0,.66,.3],[.66,.5,.6],Rn);for(let o of[-.4,.4])n.beam([o,.5,.2],[o*.7,.72,-.34],.1,Se,wt);t.ring(i,.36,.07,ee,{r:[0,0,0],metal:1}),t.ring([0,0,-.06],.25,.035,jt,{r:[0,0,0],metal:1});for(let o=0;o<8;o++){let a=o*Qe/4;t.ball([Math.sin(a)*.36,Math.cos(a)*.36,-.06],.07,jt,wt)}return t.rod([0,0,.3],[0,0,-.12],.24,Se,{...wt,n:18}),{pivot:[0,.72,-.36],socket:[0,.02,-.3],kick:.14,boom:1}}if(e===17){n.box([0,.52,.12],[.86,.46,.95],Rn),n.box([0,.78,.2],[.6,.1,.6],Se,wt),n.wheel([.56,.56,.2],.33,jt,Se,{metal:1,w:.05});for(let o of[-.2,.45])n.box([0,.53,o],[.92,.5,.06],jt,wt);return s(.46,.34,-.2,4,.2),r(t,.22,.95,Rn),{pivot:[0,.88,-.12],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===18){n.box([0,.44,.05],[1.02,.28,1.35],ee,{metal:.8}),n.box([0,.6,.28],[.8,.08,.7],Se,wt);for(let o of[-1,1]){for(let a of[-.42,.06,.54])n.wheel([o*.6,.24,a],.2,ee,Se,{metal:1,w:.05});n.box([o*.6,.5,.06],[.2,.05,1.4],Rn)}return n.box([0,.46,.76],[.7,.16,.1],jt,wt),r(t,.2,1.05,Se),t.ring([0,.03,-.2],.225,.03,zn,{r:[-.16,0,0]}),{pivot:[0,.74,-.08],socket:[0,.12,-.78],kick:.22,boom:1}}for(let o of[-1,1]){for(let a of[-1,1])n.beam([o*.5,.24,a*.5],[o*.24,1.2,a*.2-.05],.085,ee,wt);for(let a of[.5,.85]){let l=.5-(a-.24)*.27;n.beam([o*l,a,-l+.02],[o*l,a,l-.06],.05,jt,wt)}n.beam([o*.44,.45,-.42],[-o*.3,.98,-.3],.04,Se,wt)}n.box([0,1.22,-.02],[.66,.1,.66],Se,wt);for(let o of[-.27,.27])n.box([o,1.36,.02],[.08,.26,.3],ee,wt);return r(t,.17,.9,ee),{pivot:[0,1.46,0],socket:[0,.1,-.66],kick:.18,boom:1}}var vr=(n,t,e,i,s,r,o,a)=>{let l=[Qe/2-r,o,0],c=new Je(-(Qe/2-r),o,0,"YXZ"),h=new Xt().compose(new P(...t),new Ve().setFromEuler(c),new P(1,1,1)),u=f=>new Zi(f.map(d=>new Ct(d[0]*i,d[1]*s)),18);return n.put(u([[0,-.5],[.7,-.5],[.95,-.44],[1,-.36],[1,.36],[.95,.42],[1.05,.44],[1.05,.5],[.78,.5],[.72,.4],[0,.4]]),h,e,{metal:.35,vary:.02}),n.put(u([[1.01,-.2],[1.06,-.18],[1.06,-.12],[1.01,-.1]]),h,a,wt),n.put(u([[1.01,.1],[1.06,.12],[1.06,.18],[1.01,.2]]),h,a,wt),new P(0,s*.52,0).applyMatrix4(h).toArray()};function mv(n,t,e){if(yr(n,1.4,1.3,Rn,0),e===20){n.turn([0,.26,.1],[[0,0],[.34,0],[.34,.08],[.17,.14],[.15,.4],[0,.42]],ee,wt),t.box([0,-.12,.08],[1.12,.1,.5],Se,wt);let i;for(let s of[-.37,0,.37]){let r=vr(t,[s,.08,0],zn,.165,1.05,.32,0,jt);s||(i=r)}return{pivot:[0,.78,-.02],socket:i,kick:.1,boom:1}}if(e===21){for(let i=0;i<2;i++)for(let s=0;s<3;s++){let r=(s-1)*.42,o=.06+i*.38;t.box([r,o,0],[.39,.35,.85],4871258,{metal:.5}),t.box([r,o,-.43],[.3,.26,.03],15249472),t.box([r,o,-.44],[.2,.16,.03],Se,wt);for(let a of[-1,1])t.box([r+a*.17,o,0],[.03,.37,.7],ee,wt)}for(let i of[-.62,.62])n.beam([i,.24,.35],[i,.8,0],.1,Rn);return{pivot:[0,.5,-.02],socket:[0,.25,-.55],kick:.1,boom:1}}if(e===22){n.turn([0,.26,.1],[[0,0],[.4,0],[.4,.08],[.2,.16],[.16,.34],[0,.36]],ee,wt);let i;for(let s=0;s<5;s++){let r=s-2,o=vr(t,[r*.24,.1+Math.abs(r)*-.03,Math.abs(r)*.06],zn,.125,.92,.42,-r*.24,jt);r||(i=o)}return t.ring([0,-.02,.16],.3,.05,Rn,{s:[1.7,1,1]}),{pivot:[0,.7,0],socket:i,kick:.1,boom:1}}if(e===23){let i;t.box([0,-.05,0],[1.36,.12,.42],Se,wt);for(let s=0;s<5;s++){let r=vr(t,[(s-2)*.265,.42,0],ee,.115,1,1.28,0,jt);s===2&&(i=r)}return n.box([0,.36,.1],[1.1,.18,.6],Rn),{pivot:[0,.5,0],socket:i,kick:.08,boom:1}}n.turn([0,.26,0],[[0,0],[.66,0],[.7,.06],[.68,.18],[.58,.26],[0,.27]],Rn,{n:26}),n.ring([0,.48,0],.62,.035,jt,wt);for(let[i,s]of[[10,.46],[5,.22]])for(let r=0;r<i;r++){let o=r/i*Qe*2;n.turn([Math.sin(o)*s,.5,Math.cos(o)*s],[[.105,0],[.115,.09],[.08,.09],[.075,.02],[0,.02]],Se,{metal:1,n:12}),r&&n.rock([Math.sin(o)*s,.57,Math.cos(o)*s],.13,Rn)}return{socket:[0,.66,-.46],recoil:.08,boom:1}}function gv(n,t,e){if(e!==27&&yr(n,1.2,1.2,Se,.6),e===25){for(let r of[-1,1])n.beam([r*.4,.25,.4],[r*.15,1.45,-.05],.08,ee,wt),n.beam([r*.4,.25,-.4],[r*.15,1.45,-.1],.08,ee,wt),n.box([r*.27,.8,-.03],[.06,.07,.55],jt,wt);let s=vr(t,[0,0,0],ee,.15,1.15,1.32,0,16756800);return{pivot:[0,1,-.08],socket:s,kick:.08,boom:1}}if(e===26){for(let r=0;r<9;r++){let o=.1+r*.17,a=o+.17;for(let l of[-.24,.24])n.beam([l,.24+Math.sin(o)*.72,.62-Math.cos(o)*.1-o*.55],[l,.24+Math.sin(a)*.72,.62-Math.cos(a)*.1-a*.55],.1,ee,wt);r%2&&n.rod([-.24,.24+Math.sin(o)*.72,.52-o*.55],[.24,.24+Math.sin(o)*.72,.52-o*.55],.035,jt,wt)}let s=vr(t,[0,0,0],zn,.2,.95,.5,0,No);return{pivot:[0,1.02,-.18],socket:s,kick:.1,boom:1}}if(e===27){n.turn([0,0,0],[[0,0],[.62,0],[.62,.1],[.48,.18],[.34,.26],[.26,.5],[.22,1.1],[.3,1.16],[.3,1.24],[.2,1.26],[.18,1.24],[0,1.22]],zn,{n:8,flat:!0,metal:.15});for(let s=0;s<4;s++){let r=s*Qe/2+Qe/4;n.beam([Math.sin(r)*.5,.12,Math.cos(r)*.5],[Math.sin(r)*.25,1.05,Math.cos(r)*.25],.07,ee,wt)}return n.ring([0,.72,0],.27,.035,No,{glow:.7}),n.ring([0,1.2,0],.3,.03,jt,wt),{socket:[0,1.5,0],recoil:.05,boom:1}}if(e===28){for(let s=0;s<3;s++){let r=s*Qe*2/3;n.beam([Math.sin(r)*.5,.25,Math.cos(r)*.5],[Math.sin(r)*.34,.95,Math.cos(r)*.34],.08,ee,wt)}t.ring([0,0,0],.58,.075,No,{r:[1.15,0,.2],metal:.6,n:34}),t.ring([0,0,0],.43,.035,jt,{r:[1.15,0,.2],metal:1,n:30});for(let s=0;s<12;s++){let r=s*Qe/6,o=new P(Math.cos(r)*.58,Math.sin(r)*.58,-.07).applyEuler(new Je(1.15,0,.2));t.ball(o.toArray(),.05,16773296,{glow:1})}return{pivot:[0,1.06,0],socket:[0,.12,0],kick:.04,spin:1,boom:1}}n.beam([-.45,.25,.42],[-.2,1.5,-.12],.13,ee,wt),n.beam([.48,.25,.3],[.22,1.1,-.1],.1,Se,wt),n.beam([-.36,.65,.24],[.33,.74,.1],.06,jt,wt),n.box([-.1,1.05,-.05],[.4,.08,.3],Se,wt);let i=vr(t,[0,0,0],zn,.2,1.3,1.12,0,15245360);return{pivot:[.03,1.18,-.12],socket:i,kick:.1,boom:1}}function Yd(n,t){let e=new De(n+1),i=new De(n+40),s=new cn,r=n<5?uv(e,i,n):n<10?fv(e,i,n):n<15?dv(e,i,n):n<20?pv(e,i,n):n<25?mv(e,i,n):gv(e,i,n),o=(h,u)=>{let f=new Te(h.geo(),t);return f.castShadow=f.receiveShadow=!0,u.add(f),f},a=new cn;s.add(a),o(e,a);let l=new cn;a.add(l),r.pivot&&l.position.set(...r.pivot),i.p.length&&o(i,l);let c=new Ge;return c.position.set(...r.socket),(r.pivot?l:a).add(c),r.from&&(l.rotation.x=r.from),{group:s,body:a,arm:l,socket:c,d:r,dispose(){s.traverse(h=>h.geometry&&h.geometry.dispose())}}}function $h(n,t){let e=new De(n+90),i=[0,0,0],s=(o,a,l,c,h,u=.5)=>{e.turn(i,[[0,-.5],[.6,-.5],[.92,-.42],[1,-.3],[1,.1],[.85,.1+.4*u],[.45,.46],[0,.5]].map(f=>[f[0]*a,f[1]*l]),o,{metal:.4,n:18,r:[-Qe/2,0,0]});for(let f=0;f<c;f++)e.ring([0,0,(f-(c-1)/2)*l*.24+.04],a*1.02,.022,h,{r:[0,0,0],metal:1})};if(n>=4&&n<=7){let o=[.72,.6,.84,1][n-4],a=[Ae,Me,Ae,Me][n-4];e.rod([0,0,o*.5],[0,0,-o*.45],[.024,.026,.028,.04][n-4],a),e.rod([0,0,-o*.42],[0,0,-o*.6],.058,ee,{metal:1,top:.004,n:6});for(let l=0;l<3;l++){let c=l*Qe*2/3;e.box([Math.sin(c)*.055,Math.cos(c)*.055,o*.38],[.012,.1,.2],n===5?13649982:16183520,{r:[0,0,-c]})}}else if(n===3)e.rod([-.2,0,.24],[.02,0,0],.045,Ae,{top:.05}),e.rod([.02,0,0],[.2,0,-.26],.05,Ae,{top:.06}),e.ball([.2,0,-.27],.13,15785144);else if(n<3||n>=8&&n<=14||n===24){let o={0:10134432,1:11122868,2:10245958,8:15260864,9:9411732,10:13225414,11:3423040,12:ee,13:jt,14:3423040,24:Rn}[n],a={0:[.36,.3,.33],1:[.38,.22,.28],2:.24,8:.38,9:.42,10:.5,11:.34,12:.42,13:.28,14:.28,24:.26}[n];if([0,8,9,24].includes(n)?e.rock(i,a,o):e.ball(i,a,o,{metal:n>10?1:0,n:20,k:14}),(n===11||n===14)&&e.ring(i,a*.5,.012,ee,wt),n===12&&(e.ring(i,a*.5,.02,jt,wt),e.turn([0,.15,0],[[.1,0],[.1,.06],[.05,.09],[0,.09]],jt,wt)),n===14)for(let l of[.5,-.5])e.ring(i,a*.5,.014,5924460,{r:[Qe/2+l,0,0],metal:1})}else if(n===15)s(ee,.14,.44,1,jt,1);else if(n===16){e.rod([0,0,.24],[0,0,-.3],.16,jt,{metal:1,top:.015,n:16});for(let o of[.14,.02,-.1])e.ring([0,0,o],.15-(.2-o)*.22+.02,.018,9067056,{r:[0,0,0],metal:1})}else n===17?s(Rn,.15,.5,1,jt):n===18?s(ee,.16,.48,1,16183520):n===19?e.turn(i,[[0,-.24],[.12,-.22],[.15,-.12],[.15,.14],[.1,.24],[0,.25]],4871258,{n:6,flat:!0,metal:.5,r:[-Qe/2,0,0]}):n===20?s(zn,.13,.46,1,14260788):n===21?(e.box(i,[.4,.15,.42],4871258,{metal:.5}),e.box([0,0,-.21],[.32,.1,.03],15249472)):n===22?e.turn(i,[[0,.3],[.05,.2],[.13,-.02],[.14,-.12],[.1,-.22],[0,-.26]].reverse(),zn,{n:18,r:[Qe/2,0,0],metal:.3}):n===23?s(ee,.1,.56,3,9082266):n===25?s(ee,.1,.68,1,16756800,1):n===26||n===28?(e.ball(i,n===26?[.5,.17,.36]:[.46,.13,.46],n===26?13030102:3423040,{metal:1,n:22}),e.ball([0,.06,0],[.17,.08,.17],n===26?No:jt,{metal:1})):n===27?s(zn,.13,.5,1,No):s(zn,.11,.72,2,15245360,1);let r=new Te(e.geo(),t);return r.castShadow=!0,r}var xn=P,Kh=Ve,xv=new xn(1,0,0),_v=new xn(0,1,0),vv=new xn(0,0,1),Zl=new Xt,Sr=new Et,dn=new xn,Jh=new xn,jh=new xn,Zd=new Kh,$d=new Xt().makeScale(0,0,0),yv=n=>Math.min(.5,Math.max(.3,n)),Ke=(n,t)=>n+Math.random()*(t-n),Qh={},Mv=n=>Qh[n]||(Qh[n]=Rd[n]()),as=class{constructor(t,e,i,s){let r=new Qi().copy(Mv(t));this.a=new On(new Float32Array(e*4),4),this.a.setUsage(pr),r.setAttribute("iA",this.a),this.m=new Ri(r,i,e),this.m.instanceColor=new On(new Float32Array(e*3).fill(1),3),this.m.instanceMatrix.setUsage(pr),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.cap=e,this.n=0,this.own=new Array(e).fill(null);for(let o=0;o<e;o++)this.m.setMatrixAt(o,$d);s.add(this.m)}set(t,e,i,s){Zl.compose(e,i,s),this.m.setMatrixAt(t,Zl),this.m.instanceMatrix.needsUpdate=!0}hide(t){this.m.setMatrixAt(t,$d),this.m.instanceMatrix.needsUpdate=!0}color(t,e){this.m.setColorAt(t,e),this.m.instanceColor.needsUpdate=!0}attr(t,e,i,s,r){this.a.setXYZW(t,e,i,s,r),this.a.needsUpdate=!0}},Sv={wood:["splint","box"],thatch:["splint","splint"],clay:["splint","shard"],stone:["shard","block"],metal:["splint","box"],crystal:["shard","crystal"],cloth:["splint","splint"],lamp:["splint","splint"]},$l=class{constructor(t){this.scene=t,this.mat=Pd(),fe.uDet.value=Cd(),this.root=new cn,t.add(this.root),this.bodies=[],this.rub=new Float32Array(832),this.lim=1}clear(){this.scene.remove(this.root),this.root.traverse(t=>{t.isInstancedMesh&&(t.geometry.dispose(),t.dispose())}),this.root=new cn,this.scene.add(this.root),this.bodies=[],this.rub.fill(0),this.active=0}load(t,e){this.clear(),this.parts=t,this.world=e;let i={};t.forEach(s=>i[s.g]=(i[s.g]||0)+1),this.pool={};for(let s in i)this.pool[s]=new as(s,i[s],this.mat,this.root);this.ch={splint:new as("splint",170,this.mat,this.root),shard:new as("shard",170,this.mat,this.root),box:new as("box",90,this.mat,this.root),block:new as("block",90,this.mat,this.root),crystal:new as("crystal",70,this.mat,this.root)},this.P=t.map((s,r)=>{let o=this.pool[s.g],a=o.n++,l={pool:o,s:a,p:new xn(...s.p),q:new Kh().setFromEuler(new Je(...s.r)),sc:new xn(...s.s),col:new Et(s.c),mat:s.m,dmg:0,hot:0,box:Xl(s),seed:r*.618%1,live:!0};return o.set(a,l.p,l.q,l.sc),o.color(a,l.col),this.sync(l),l.inv=new Xt().compose(l.p,l.q,new xn(1,1,1)).invert(),l})}sync(t){t.pool.attr(t.s,t.dmg,t.hot,t.seed,Ed[t.mat])}damage(t,e){let i=this.P[t];i.dmg!==e&&(i.dmg=e,this.sync(i))}hot(t,e){let i=this.P[t];i.hot!==e&&(i.hot=e,this.sync(i))}pick(t,e){let i=-1,s=1e9,r=new xn,o=new xn;for(let a=0;a<this.P.length;a++){let l=this.P[a];if(!l.live)continue;r.copy(t).applyMatrix4(l.inv),o.copy(e).transformDirection(l.inv);let c=0,h=1e9;for(let u of["x","y","z"]){let f=l.sc[u]/2,d=(-f-r[u])/o[u],g=(f-r[u])/o[u];c=Math.max(c,Math.min(d,g)),h=Math.min(h,Math.max(d,g))}c<=h&&c<s&&(s=c,i=a)}return i<0?null:{i,t:s,at:t.clone().addScaledVector(e,s)}}jolt(t,e=1){let i=this.P[t];i.live&&(i.jolt=.16*e),this.jolts=!0}drop(t,e,i,s=0){let r=this.P[t];r.live=!1,r.hot=0,r.dmg=yv(r.dmg),this.sync(r),r.v=e.clone(),r.w=i.clone(),r.delay=s,r.rest=0,r.whole=!0,r.hits=0,this.bodies.push(r),this.wake()}hideNow(t){let e=this.P[t];e.live=!1,e.pool.hide(e.s)}chunk(t,e,i,s,r,o,a=.3){let l=this.ch[e],c=l.n;l.n=(l.n+1)%l.cap;let h=l.own[c];h&&(h.dead=!0);let u={pool:l,s:c,p:i.clone(),q:new Kh().setFromEuler(new Je(Ke(0,6),Ke(0,6),Ke(0,6))),sc:s,col:t.col,mat:t.mat,dmg:a,hot:0,seed:Math.random(),v:r,w:o,rest:0,delay:0,hits:0,chunk:!0};return l.own[c]=u,Sr.copy(t.col).multiplyScalar(Ke(.72,1.02)),l.color(c,Sr),this.sync(u),l.set(c,u.p,u.q,u.sc),this.bodies.push(u),this.wake(),u}shatter(t,e,i,s){let r=Sv[t.mat],o=Math.cbrt(t.sc.x*t.sc.y*t.sc.z),a=Math.max(t.sc.x,t.sc.y,t.sc.z)/o;s=Math.max(2,Math.round((s||3+Math.min(4,o*7))*this.lim));for(let l=0;l<s;l++){dn.set(Ke(-.42,.42)*t.sc.x,Ke(-.42,.42)*t.sc.y,Ke(-.42,.42)*t.sc.z).applyQuaternion(t.q);let c=dn.clone().add(t.p),h=o*Ke(.32,.62),u=Math.random()<.45?r[1]:r[0],f=t.mat==="wood"||t.mat==="thatch"?new xn(h*.42,h*.42,h*1.7*Math.min(1.6,a*.7)):new xn(h*Ke(.8,1.25),h*Ke(.55,1),h*Ke(.8,1.25)),d=dn.normalize().multiplyScalar(Ke(.5,1.6)).addScaledVector(e,i*Ke(.35,1));d.y+=Ke(.8,2.4),this.chunk(t,u,c,f,d,new xn(Ke(-9,9),Ke(-9,9),Ke(-9,9)))}t.pool&&!t.chunk&&t.pool.hide(t.s)}wake(){this.active=Math.max(this.active||0,1)}rubble(t,e){let i=Math.floor((t+3.6)/.23),s=Math.floor((e+4.1)/.23);return i<0||s<0||i>31||s>25?0:this.rub[s*32+i]}addRub(t,e,i){let s=Math.floor((t+3.6)/.23),r=Math.floor((e+4.1)/.23);if(s<0||r<0||s>31||r>25)return;let o=r*32+s;this.rub[o]=Math.min(.5,this.rub[o]+i)}step(t,e){let i=0,s=this.bodies,r=-11.5;if(this.jolts){let o=!1;for(let a of this.P)if(a.jolt>0&&a.live){a.jolt-=t;let l=Math.max(0,a.jolt)*.22;dn.copy(a.p),dn.x+=Math.sin(a.jolt*90)*l,dn.y+=Math.cos(a.jolt*77)*l*.5,a.pool.set(a.s,a.jolt>0?dn:a.p,a.q,a.sc),o=!0}this.jolts=o,i+=o?1:0}for(let o=s.length-1;o>=0;o--){let a=s[o];if(a.dead){s.splice(o,1);continue}if(a.sleep)continue;if(i++,a.delay>0){a.delay-=t;let d=.018;dn.copy(a.p),dn.x+=Math.sin(a.delay*70+a.seed*9)*d,a.pool.set(a.s,dn,a.q,a.sc);continue}a.v.y+=r*t,a.p.addScaledVector(a.v,t);let l=a.w.length();l>.01&&(Zd.setFromAxisAngle(dn.copy(a.w).divideScalar(l),l*t),a.q.premultiply(Zd)),dn.copy(xv).applyQuaternion(a.q),Jh.copy(_v).applyQuaternion(a.q),jh.copy(vv).applyQuaternion(a.q);let c=(Math.abs(dn.y)*a.sc.x+Math.abs(Jh.y)*a.sc.y+Math.abs(jh.y)*a.sc.z)/2*(a.chunk?.8:1),h=this.world.ground(a.p.x,a.p.z),u=h>-.4,f=h+(u?this.rubble(a.p.x,a.p.z):0);if(this.world.L.water&&h<this.world.L.wy&&a.p.y<this.world.L.wy){if(a.wet||(a.wet=1,e.splash(a.p,c)),a.v.multiplyScalar(.9),a.p.y<this.world.L.wy-1){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}}else if(a.p.y-c<f){let d=-a.v.y;if(a.p.y=f+c,a.hits++,d>1.6&&(e.land(a,d),a.whole&&d>3&&(a.mat!=="wood"?Math.random()<.62:Math.random()<.22)&&a.mat!=="cloth")){this.shatter(a,dn.set(a.v.x,0,a.v.z).normalize(),1.4,3),s.splice(o,1);continue}a.v.y=d>.7?d*(a.chunk?.3:.2):0,a.v.x*=.72,a.v.z*=.72,a.w.multiplyScalar(.62);let g=Math.min(a.sc.x,a.sc.y,a.sc.z)*1.7,_=[[dn,a.sc.x],[Jh,a.sc.y],[jh,a.sc.z]].filter(p=>p[1]<=g),m=_.reduce((p,v)=>Math.abs(v[0].y)>Math.abs(p[0].y)?v:p)[0];if(!u||Math.abs(a.p.x)>vi.x-.2||a.p.z>1.1){let v=this.world.ground(a.p.x-.15,a.p.z)-this.world.ground(a.p.x+.15,a.p.z),T=this.world.ground(a.p.x,a.p.z-.15)-this.world.ground(a.p.x,a.p.z+.15);a.v.x+=v*7*t*5,a.v.z+=T*7*t*5}a.v.lengthSq()<.06&&a.w.lengthSq()<.5?++a.rest>8&&(a.sleep=!0,u&&this.addRub(a.p.x,a.p.z,Math.min(.12,c*.75))):a.rest=Math.max(0,a.rest-1)}else if(a.v.lengthSq()>.3){let d=Math.min(a.sc.x,a.sc.y,a.sc.z)*.4;for(let g of this.P){if(!g.live)continue;let _=g.box;if(a.p.x<_.min[0]-d||a.p.x>_.max[0]+d||a.p.y<_.min[1]-d||a.p.y>_.max[1]+d||a.p.z<_.min[2]-d||a.p.z>_.max[2]+d)continue;let m=[a.p.x-_.min[0]+d,_.max[0]+d-a.p.x,9,_.max[1]+d-a.p.y,a.p.z-_.min[2]+d,_.max[2]+d-a.p.z],p=m.indexOf(Math.min(...m));p===0?(a.p.x-=m[0],a.v.x=-Math.abs(a.v.x)*.4-.3):p===1?(a.p.x+=m[1],a.v.x=Math.abs(a.v.x)*.4+.3):p===3?(a.p.y+=m[3],a.v.y=Math.abs(a.v.y)*.22,a.v.z+=.8,a.v.x+=(a.p.x-g.p.x)*1.4):p===4?(a.p.z-=m[4],a.v.z=-Math.abs(a.v.z)*.4):(a.p.z+=m[5],a.v.z=Math.abs(a.v.z)*.4+.4),a.w.multiplyScalar(.9);break}}if(a.p.y<-14){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}a.pool.set(a.s,a.p,a.q,a.sc)}return this.active=i,i}},Jl=class{constructor(t,e=110){let i=new Qi;i.setAttribute("position",new Jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.p=new On(new Float32Array(e*4),4),this.c=new On(new Float32Array(e*4),4),this.p.setUsage(pr),this.c.setUsage(pr),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.instanceCount=e;let s=new He({transparent:!0,depthWrite:!1,uniforms:{s:fe.uSunC},vertexShader:"attribute vec4 ip, ic; varying vec2 u; varying vec4 c; void main(){ u = position.xy; c = ic; vec4 v = viewMatrix * vec4(ip.xyz, 1.); v.xy += position.xy * ip.w; gl_Position = projectionMatrix * v; }",fragmentShader:`varying vec2 u; varying vec4 c; uniform vec3 s; void main(){ float d = length(u), hard = step(1.5, c.a), a = hard > .5 ? smoothstep(1., .3, d) * (c.a - 2.) : smoothstep(1., .1, d) * c.a; if (a < .004) discard; vec3 k = hard > .5 ? c.rgb * 1.6 : c.rgb * (.7 + .3 * smoothstep(-.7, .7, u.y + u.x * .4)); gl_FragColor = vec4(k, a);
#include <colorspace_fragment>
}`});this.m=new Te(i,s),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m),this.L=Array.from({length:e},()=>({t:9,l:1})),this.i=0,this.live=0}add(t,e,i,s,r,o,a=.5,l=0,c=0,h=0){let u=this.L[this.i];this.i=(this.i+1)%this.L.length,Object.assign(u,{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,s:i,grow:s,l:r,t:-h,a,hard:l,g:c}),Sr.set(o),u.r=Sr.r,u.gr=Sr.g,u.b=Sr.b,this.live=1}clear(){for(let t of this.L)t.t=99;this.live=1}update(t){if(!this.live)return;let e=0;this.L.forEach((i,s)=>{if(i.t+=t,i.t>=i.l||i.t<0){this.p.setXYZW(s,0,0,0,0),i.t<0&&e++;return}e++;let r=i.t/i.l,o=i.hard?1:Math.exp(-t*2.4);i.vx*=o,i.vz*=o,i.vy=i.vy*o-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,this.p.setXYZW(s,i.x,i.y,i.z,i.s+i.grow*(1-(1-r)*(1-r)));let a=i.hard?2+i.a*(1-r):i.a*Math.min(1,r*7)*(1-r)*(1-r*.3);this.c.setXYZW(s,i.r,i.gr,i.b,a)}),this.p.needsUpdate=this.c.needsUpdate=!0,this.live=e,this.m.visible=e>0}},jl=class{constructor(t){this.n=26,this.dots=new Ri(new Yi(.032,1),new or({color:16777215,fog:!1,transparent:!0,opacity:.92,depthWrite:!1}),this.n),this.dots.frustumCulled=!1,this.dots.renderOrder=7,t.add(this.dots),this.ring=new Te(new ui(1,1),new He({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:fe.uTime,c:{value:new Et(16777215)}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 v = modelViewMatrix * vec4(0., 0., 0., 1.); v.xy += position.xy * .72; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r = length(u), a = atan(u.y, u.x) + t * .6; float w = fwidth(r) * 1.2; float ring = smoothstep(.07 + w, .07, abs(r - .74)) * step(.28, abs(sin(a * 2.))); float dot1 = smoothstep(.12 + w, .12, r); float sh = smoothstep(.16, .06, abs(r - .74)) * .4 + smoothstep(.26, .1, r) * .4; float k = max(ring, dot1); gl_FragColor = vec4(mix(vec3(.08, .06, .05), c, k), max(k, sh)); }"})),this.ring.renderOrder=9,this.ring.frustumCulled=!1,t.add(this.ring)}show(t){this.dots.visible=this.ring.visible=t}set(t,e,i){let s=[0,0,0];for(let r=0;r<this.n;r++){let o=(r+i*1.3%1)/this.n;t(o,s);let a=.55+.75*o;Zl.makeScale(a,a,a).setPosition(s[0],s[1],s[2]),this.dots.setMatrixAt(r,Zl)}this.dots.instanceMatrix.needsUpdate=!0,this.ring.position.copy(e)}};var bv=["wood_tap_0","wood_tap_1","wood_break_0","wood_break_1","clay_tap_0","clay_tap_1","clay_break_0","clay_break_1","stone_tap_0","stone_tap_1","stone_break_0","stone_break_1","collapse","soil"],ne,Ni,Fs={},Mi,br=!0,Jd={};function wr(){if(ne){ne.state==="suspended"&&ne.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{ne=new n}catch{return}let t=ne.createDynamicsCompressor();Ni=ne.createGain(),Ni.gain.value=br?1:0,Ni.connect(t),t.connect(ne.destination);for(let s of bv)fetch("sfx/"+s+".mp3").then(r=>r.arrayBuffer()).then(r=>ne.decodeAudioData(r)).then(r=>{Fs[s]=r}).catch(()=>{});let e=ne.createBuffer(1,ne.sampleRate*2,ne.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;Fs.noise=e,Mi&&nu(Mi.kind)}function eu(n){br=!n,Ni&&Ni.gain.setTargetAtTime(br?1:0,ne.currentTime,.05)}var jd=n=>{ne&&(n?ne.suspend():ne.resume())},tu=n=>n+"_"+(Math.random()<.5?0:1);function Us(n,t=1,e=1,i=0){if(!ne||!br)return;let s=Fs[n];if(!s)return;let r=ne.currentTime+i;if(Jd[n]>r-.035)return;Jd[n]=r;let o=ne.createBufferSource(),a=ne.createGain();o.buffer=s,o.playbackRate.value=e*(.95+Math.random()*.1),a.gain.value=t,o.connect(a),a.connect(Ni),o.start(r)}var wv={wood:"wood",thatch:"wood",cloth:"wood",clay:"clay",lamp:"clay",stone:"stone",metal:"metal",crystal:"glass"};function Ql(n,t,e=.7){let i=wv[n]||"stone",s=t?"_break":"_tap";i==="metal"?(Us(tu("stone"+s),e*.5,1.35),cs(t?320:520,.5,e*.16,"triangle",[1,2.76,5.4])):i==="glass"?(Us(tu("clay"+s),e*.55,1.7),cs(1400+Math.random()*900,.6,e*.09,"sine",[1,1.5,2.67])):Us(tu(i+s),e)}function cs(n,t,e,i="sine",s=[1],r=0){if(!ne||!br)return;let o=ne.currentTime+r;s.forEach((a,l)=>{let c=ne.createOscillator(),h=ne.createGain();c.type=i,c.frequency.value=n*a,h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(e/(l+1),o+.006),h.gain.exponentialRampToValueAtTime(1e-4,o+t/(1+l*.5)),c.connect(h),h.connect(Ni),c.start(o),c.stop(o+t)})}function ls(n,t,e,i,s=1,r=0,o="bandpass"){if(!ne||!br||!Fs.noise)return;let a=ne.currentTime+r,l=ne.createBufferSource(),c=ne.createBiquadFilter(),h=ne.createGain();l.buffer=Fs.noise,c.type=o,c.Q.value=s,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(i,a+n),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(t,a+.012),h.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c),c.connect(h),h.connect(Ni),l.start(a,Math.random()),l.stop(a+n)}function Qd(n){n===0?ls(.28,.3,700,2200,1.4):n===1?(Us("wood_tap_1",.8,.7),ls(.35,.32,400,1700,1.2),cs(95,.22,.3,"triangle")):(ls(.5,n===2?.8:.55,900,90,.6,0,"lowpass"),cs(n===2?62:84,.38,.55,"sine",[1,1.5]),n>2&&ls(.5,.16,1500,3200,2,.04),n===5&&cs(660,.5,.05,"sine",[1,1.5]))}var Kd=()=>{ls(2.6,.55,340,46,.5,.5,"lowpass"),ls(1.2,.3,900,80,.6,.35,"lowpass")},tp=()=>ls(.4,.22,1800,500,.8),ep=()=>cs(520,.16,.12,"triangle",[1,1.5]),np=()=>[523,659,784].forEach((n,t)=>cs(n,.5,.13,"triangle",[1,2],t*.09)),ip=n=>cs([587,740,988][n],.8,.16,"triangle",[1,2,3.01],n*.34+.3);function sp(n){Us("collapse",Math.min(1.1,.55+n*.03),n>14?.82:1,.1),ls(.9+Math.min(1,n*.04),Math.min(.6,.16+n*.02),220,45,.5,.05,"lowpass")}function nu(n){if(Mi&&Mi.s)try{Mi.s.stop(),Mi.l&&Mi.l.stop()}catch{}if(Mi={kind:n},!ne||!Fs.noise)return;let t=ne.createBufferSource(),e=ne.createBiquadFilter(),i=ne.createGain(),s=ne.createOscillator(),r=ne.createGain();t.buffer=Fs.noise,t.loop=!0,e.type=n==="rain"?"highpass":"lowpass";let o={rain:[1400,.035,.1],sea:[480,.06,.12],fall:[900,.055,.3],wind:[320,.05,.16]}[n]||[320,.05,.16];e.frequency.value=o[0],i.gain.value=o[1],s.frequency.value=o[2],r.gain.value=o[1]*.55,s.connect(r),r.connect(i.gain),t.connect(e),e.connect(i),i.connect(Ni),t.start(),s.start(),Mi.s=t,Mi.l=s}var At=n=>document.getElementById(n),hp="obval.save.v1",en=(n,t,e)=>n<t?t:n>e?e:n,ei=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Bt=(n,t)=>n+Math.random()*(t-n),fu='<svg class="star" viewBox="0 0 24 24"><path d="m12 2.500 2.900 6.100 6.700.800-4.900 4.600 1.300 6.600L12 17.300l-6 3.300 1.300-6.600-4.900-4.600 6.700-.8z"/></svg>'.replace(/00\b/g,""),hu=(n,t,e,i)=>{let s=n%10,r=n%100;return s===1&&r!==11?t:s>1&&s<5&&(r<12||r>14)?e:i},it={coins:0,buy:{},model:0,loc:0,open:0,best:[],sound:!0,seen:0,board:null};function Av(){let n;try{n=JSON.parse(localStorage.getItem(hp))}catch{}if(!n||typeof n!="object")return;let t=(e,i,s)=>en(Math.floor(+e)||0,i,s);if(it.coins=t(n.coins,0,1e7),n.buy&&typeof n.buy=="object")for(let e=1;e<=12;e++)Array.isArray(n.buy[e])&&n.buy[e].length===3&&(it.buy[e]=n.buy[e].map(i=>t(i,0,6)));it.open=t(n.open,0,Di.length-1),it.loc=t(n.loc,0,it.open),it.model=t(n.model,0,29),Ps(it.model)>Cs(it.buy)&&(it.model=0),it.best=Array.isArray(n.best)?Di.map((e,i)=>n.best[i]&&typeof n.best[i]=="object"?{s:t(n.best[i].s,0,3),f:t(n.best[i].f,0,100)}:null):[],it.sound=n.sound!==!1,it.seen=t(n.seen,0,9),it.board=n.board&&n.board.loc===it.loc&&Array.isArray(n.board.hp)?n.board:null}function Oi(){zt&&(it.board=zt.left?{loc:it.loc,hp:zt.hp.slice(),shots:zt.shots,fell:zt.fell,broke:zt.broke}:null);try{localStorage.setItem(hp,JSON.stringify(it))}catch{}}var nn;try{nn=new Vl({canvas:At("c"),antialias:!0,powerPreference:"high-performance"})}catch(n){throw At("msg").textContent="\u0426\u0435\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0437\u043C\u0456\u0433 \u0443\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 3D. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443 \u0430\u0431\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0439\u0442\u0435 \u0433\u0440\u0443 \u0432 Chrome.",n}nn.toneMapping=ho;nn.toneMappingExposure=1.02;nn.shadowMap.enabled=!0;nn.shadowMap.type=Ss;nn.shadowMap.autoUpdate=!1;var ni=new qr,Xe=new ln(50,.5,.3,320),Re=new Yl(ni),de=new $l(ni),Cn=new Jl(ni),nc=new jl(ni),iu=To(!1),Ar=new ro(16756832,0,7,1.6);ni.add(Ar);var uu=[[2,2048],[1.6,1024],[1.3,1024],[1,512],[.8,0]],kn=0,tc=!1,su=0,ru=0,Kl=0;function ic(n,t){kn=en(n,0,uu.length-1);let[e,i]=uu[kn];if(nn.setPixelRatio(Math.min(e,devicePixelRatio||1)),nn.shadowMap.enabled=i>0,Re.sun&&(Re.sun.castShadow=i>0,i&&Re.sun.shadow.mapSize.x!==i&&(Re.sun.shadow.mapSize.set(i,i),Re.sun.shadow.map&&(Re.sun.shadow.map.dispose(),Re.sun.shadow.map=null))),nn.shadowMap.needsUpdate=!0,de.lim=kn>2?.6:1,t)try{localStorage.setItem("obval.q",kn)}catch{}du()}function du(){let n=innerWidth,t=innerHeight;nn.setSize(n,t,!1),Xe.aspect=n/t;let e=3.42/13.9;Xe.fov=en(2*Math.atan(e/Xe.aspect)*180/Math.PI,33,58),Xe.updateProjectionMatrix()}var zt=null,ie=null,_n=null,Er=null,ze="title",vn=0,tn=-1,Ee=new P,Yt=null,Fo=0,Pr=!1,Oo=0,pn=0,Ui=0,Bi=!1,Bo=[];var re={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1,shop:0,punch:0},Fi=new P,Uo=new P,rp=new P,op=new P,Cr=()=>Ps(it.model),sc=()=>Rs(it.buy,Cr());function Ir(n){ie&&(ni.remove(ie.group),ie.dispose()),ie=Yd(n,iu),ie.id=n,ie.group.position.set(0,Re.ground(0,ti)-.01,ti),ie.group.scale.setScalar(n===9?.9:1.12),ie.group.rotation.y=-.08,ni.add(ie.group),_n&&(ni.remove(_n),_n.geometry.dispose()),Er=$h(n,iu),Er.scale.setScalar(.92),ie.socket.add(Er),_n=$h(n,iu),_n.visible=!1,_n.scale.setScalar(1.2),Yt&&(Yt=null),ni.add(_n),ie.ammo=_n,ie.t=9,nn.shadowMap.needsUpdate=!0}function us(n,t){it.loc=n,t&&(it.board=null),Bi=!1,Yt=null,tn=-1,Bo=[],Pr=!1,Oo=0,Re.build(n),ic(kn);let e=qd(n);zt=kh(e,n),de.load(e,Re),Cn.clear(),At("pops").textContent="";let i=it.board;if(i&&i.loc===n&&i.hp.length===e.length&&(i.hp.forEach((r,o)=>{r=en(Math.floor(+r)||0,0,zt.max[o]),zt.hp[o]=r,r?r<zt.max[o]&&de.damage(o,1-r/zt.max[o]):(de.hideNow(o),zt.left--)}),zt.shots=+i.shots||0,zt.fell=+i.fell||0,zt.broke=+i.broke||0,!zt.left)){us(n,!0);return}ie&&(ie.group.position.y=Re.ground(0,ti)-.01),nu(yi[n].fly==="rain"?"rain":yi[n].sea?"sea":yi[n].fall?"fall":"wind");let s=e.map((r,o)=>o).filter(r=>zt.hp[r]>0&&e[r].p[1]<1.4).sort((r,o)=>e[o].p[2]-Math.abs(e[o].p[0])*.4-(e[r].p[2]-Math.abs(e[r].p[0])*.4));Lr(s[0]??pu(Ee)),nn.shadowMap.needsUpdate=!0,ko(),Oi()}function pu(n){let t=-1,e=1e9;return zt.parts.forEach((i,s)=>{if(zt.hp[s]<=0)return;let r=(i.p[0]-n.x)**2+(i.p[1]-n.y)**2*.8+(i.p[2]-n.z)**2*.6;r<e&&(e=r,t=s)}),t}function Lr(n,t){if(tn=n,n>=0){let e=de.P[n];if(t)Ee.copy(t);else{Ee.copy(e.p);let i=Xe.position.clone().sub(e.p).normalize(),s=de.pick(e.p.clone().addScaledVector(i,6),i.negate());s&&s.i===n&&Ee.copy(s.at)}}lc()}function lc(){for(let t of Bo)de.P[t].live&&de.hot(t,0);Bo=[];let n=0;if(tn>=0&&zt.hp[tn]>0){let t=Gh(zt,tn);n=t.length;for(let e of t)de.hot(e,.75);de.hot(tn,.45),Bo=t.concat(tn)}zt.next=n,up()}function up(n){let t=At("tip");if(n){t.className="",t.textContent=n;return}if(!zt||Bi){t.textContent="";return}let e=zt.next||0;t.className=e?"hot":"";let i=tn>=0?Math.ceil(zt.hp[tn]/Eo(Cr(),sc()[0])):0;t.textContent=e?`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443: ${e} ${hu(e,"\u0434\u0435\u0442\u0430\u043B\u044C \u0443\u043F\u0430\u0434\u0435","\u0434\u0435\u0442\u0430\u043B\u0456 \u0432\u043F\u0430\u0434\u0443\u0442\u044C","\u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0443\u043F\u0430\u0434\u0435")} \u0441\u043B\u0456\u0434\u043E\u043C`:tn<0?"\u0422\u0443\u0442 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443.":it.seen<2?"\u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0439 \u0442\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438\xBB":i>1?`\u041C\u0456\u0446\u043D\u0456\u0441\u0442\u044C: \u0449\u0435 ${i} ${hu(i,"\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u044C")}`:""}function ko(){At("num").textContent=`\u041B\u043E\u043A\u0430\u0446\u0456\u044F ${it.loc+1} \u0437 ${Di.length}`,At("name").textContent=Di[it.loc];let n=Io(zt),t=1.12*Is[it.loc][1];At("bar").firstElementChild.style.transform=`scaleX(${Math.min(1,n/t)})`,[["s2",0],["s3",1]].forEach(([e,i])=>{let s=At(e);s.innerHTML||(s.innerHTML=fu),s.style.left=Is[it.loc][i]/t*100+"%",s.className=n>=Is[it.loc][i]?"on":""}),At("cnt").textContent=`\u041E\u0431\u0432\u0430\u043B\u043E\u043C ${Math.round(n*100)}% \xB7 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C ${zt.left}`,At("coins").textContent="\u25C8 "+it.coins,At("shopB").classList.toggle("can",Ev()),At("fire").textContent="\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438",At("snd").classList.toggle("off",!it.sound)}var Ev=()=>{let n=Cs(it.buy);return Rs(it.buy,n).some(e=>e<6&&Ro(n,e)<=it.coins)};function ou(n,t,e){let i=t.clone().project(Xe),s=document.createElement("b"),r=At("pops").getBoundingClientRect().left||At("ui").getBoundingClientRect().left;s.textContent=n,s.className=e||"",[...At("pops").children].forEach(l=>{l.className==="big"==(e==="big")&&l.remove()}),At("pops").append(s);let o=(i.x+1)/2*innerWidth-r,a=(1-i.y)/2*innerHeight;s.style.left=en(o-s.offsetWidth/2,8,At("ui").clientWidth-s.offsetWidth-8)+"px",s.style.top=en(a-20,130,innerHeight-220)+"px",setTimeout(()=>s.remove(),1800)}var ap;function Rv(n){let t=At("toast");t.textContent=n,t.classList.add("on"),clearTimeout(ap),ap=setTimeout(()=>t.classList.remove("on"),2200)}function In(n){ze=n;for(let t of["play","title","shop","maps","win"])At(t).hidden=t!==n;At("ui").hidden=!1,Pr=!1,n==="shop"?(vn=it.model,rc(!0)):ie&&ie.id!==it.model&&Ir(it.model),n==="maps"&&Pv(),n==="play"&&(ko(),lc()),n!=="play"&&n!=="title"&&wr(),mu()}var Ne={x:0,y:0,f:1,tx:0,ty:0,tf:1};function mu(){let n=["shop","maps","win"].includes(ze)?At(ze):null;if(Ne.tx=Ne.ty=0,Ne.tf=1,!n)return;let t=innerWidth,e=innerHeight,i=n.getBoundingClientRect(),s=e-n.offsetHeight;i.width>t*.8?(Ne.ty=(e-s)/2,Ne.tf=Math.max(.16,s/e)):i.left>t*.3&&(Ne.tx=(t-i.left)/2)}var cc="play",gu=n=>{cc=ze==="title"?"title":"play",In(n)};function rc(n){let t=Cs(it.buy),e=Ps(vn),i=Mr[vn],s=e<=t;At("sc").textContent="\u25C8 "+it.coins,At("strip").children.length||Mr.forEach((c,h)=>{let u=document.createElement("button");u.textContent=h+1,u.setAttribute("aria-label",Mr[h].name),u.onclick=()=>{vn=h,Ir(h),rc()},At("strip").append(u)}),[...At("strip").children].forEach((c,h)=>{c.className=(h===vn?"sel ":"")+(Ps(h)>t?"lock ":"")+(h===it.model?"use":"")}),n&&At("strip").children[vn].scrollIntoView({inline:"center",block:"nearest"}),At("mName").textContent=i.name,At("mInfo").textContent=`${i.era}, \u0440\u0430\u043D\u0433 ${e}. \u0421\u043D\u0430\u0440\u044F\u0434: ${i.payload[0].toLowerCase()+i.payload.slice(1)}.`,At("take").textContent=s?vn===it.model?"\u0423\u0436\u0435 \u0432 \u0433\u0440\u0456":"\u0412\u0437\u044F\u0442\u0438 \u0432 \u0433\u0440\u0443":`\u0412\u0456\u0434\u043A\u0440\u0438\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0440\u0430\u043D\u0437\u0456 ${e}`,At("take").disabled=!s,At("take").hidden=vn===it.model,mu();let r=Rs(it.buy,t),o=t===12&&r.every(c=>c>=6);if(At("upT").textContent=o?"\u0423\u0441\u0435 \u0432\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u0435\u043D\u043E \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.":t<12?`\u0417\u0430\u043F\u043E\u0432\u043D\u0456\u0442\u044C \u0443\u0441\u0456 \u0442\u0440\u0438, \u0449\u043E\u0431 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0440\u0430\u043D\u0433 ${t+1}: \xAB${Mr[Po(t+1)].name}\xBB`:"\u041E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0440\u0430\u043D\u0433: \u0443\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u044E\u0439\u0442\u0435 \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.",!At("ups").children.length)for(let c=0;c<3;c++){let h=document.createElement("button");h.className="up",At("ups").append(h),Iv(h,()=>Cv(c),170)}let a=Eo(t,r[0]),l=[["\u0406\u043C\u043F\u0443\u043B\u044C\u0441",`\u0421\u0438\u043B\u0430 \u0443\u0434\u0430\u0440\u0443 ${a}`],["\u041A\u0435\u0440\u043E\u0432\u0430\u043D\u0456\u0441\u0442\u044C",`\u0417\u0430\u0447\u0456\u043F\u0430\u0454 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: ${Wl(t,a,r[1])}`],["\u0422\u0435\u043C\u043F",`\u041F\u043E\u043B\u0456\u0442 ${ql(t,r[2]).toFixed(1).replace(".",",")} \u0441`]];[...At("ups").children].forEach((c,h)=>{let u=Ro(t,r[h]),f=r[h]>=6;c.innerHTML=`<span>${l[h][0]} ${Array.from({length:6},(d,g)=>`<i class="${g<r[h]?"f":""}"></i>`).join("")}</span><small>${l[h][1]}</small><em>${f?"\u043C\u0430\u043A\u0441.":"\u25C8 "+u}</em>`,c.disabled=f||u>it.coins})}function Cv(n){let t=Cs(it.buy),e=Rs(it.buy,t).slice(),i=Ro(t,e[n]);if(e[n]>=6||i>it.coins)return!1;it.coins-=i,e[n]++,it.buy[t]=e,ep();let s=Cs(it.buy);return s>t?(np(),it.model=vn=Po(s),Ir(vn),Rv("\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u043E: "+Mr[vn].name),rc(!0),Oi(),!1):(Cr()<t&&(it.model=vn=Po(t),Ir(vn)),Oi(),rc(),!0)}function Iv(n,t,e){let i,s=()=>{clearInterval(i),i=0};n.addEventListener("pointerdown",()=>{if(s(),n.disabled)return;t();let r=0,o=fe.uTime.value;i=setInterval(()=>{++r>3&&fe.uTime.value-o>.45&&nn.info.render.frame-a>12&&!t()&&s()},e);let a=nn.info.render.frame});for(let r of["pointerup","pointercancel","pointerleave"])n.addEventListener(r,s),addEventListener(r,s,!0);n.addEventListener("click",r=>{r.detail===0&&t()})}function Pv(){At("list").textContent="",Di.forEach((n,t)=>{let e=document.createElement("button"),i=yi[t],s=o=>"#"+o.toString(16).padStart(6,"0");e.disabled=t>it.open,e.className=t===it.loc?"cur":"",e.style.background=`linear-gradient(170deg,${s(i.top)} 0%,${s(i.fog)} 62%,${s(i.r1)} 63%,${s(i.g1)} 100%)`;let r=it.best[t]?it.best[t].s:0;e.innerHTML=`<span>${t+1}. ${n}</span><span class="stars">${[0,1,2].map(o=>`<span class="${o<r?"on":""}">${fu}</span>`).join("")}</span>`,e.onclick=()=>{t!==it.loc&&us(t,!0),In("play")},At("list").append(e)}),At("again").hidden=!zt||!zt.shots}function fp(){if(ze!=="play")return setTimeout(fp,400);let n=Hh(zt),t=Math.round(Io(zt)*100),e=it.best[it.loc];(!e||n>e.s||n===e.s&&t>e.f)&&(it.best[it.loc]={s:Math.max(n,e?e.s:0),f:t});let i=it.loc+1<Di.length,s=!i&&it.best.filter(r=>r).length===Di.length;i&&(it.open=Math.max(it.open,it.loc+1)),Oi(),In("win"),At("winH").textContent=s?"\u0423\u0441\u0456 \u0434\u0435\u0441\u044F\u0442\u044C \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E!":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0441\u043A\u043B\u0430\u043B\u0430\u0441\u044F",At("winS").innerHTML=[0,1,2].map(r=>`<span class="${r<n?"on":""}" style="animation-delay:${r*.34+.25}s">${fu}</span>`).join("");for(let r=0;r<n;r++)ip(r);At("winT").textContent=`\u041E\u0431\u0432\u0430\u043B\u043E\u043C \u0443\u043F\u0430\u043B\u043E ${t}% \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0437\u0430 ${zt.shots} ${hu(zt.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. `+(n<3?`\u0422\u0440\u0438 \u0437\u0456\u0440\u043A\u0438 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 ${Math.round(Is[it.loc][1]*100)}%: \u0431\u0438\u0439\u0442\u0435 \u0432 \u043D\u0438\u0437 \u043E\u0434\u043D\u0456\u0454\u0457 \u0447\u0430\u0441\u0442\u0438\u043D\u0438, \u0434\u043E\u043A\u0438 \u0432\u0435\u0440\u0445 \u043D\u0435 \u0432\u0442\u0440\u0430\u0442\u0438\u0442\u044C \u043E\u043F\u043E\u0440\u0443.`:"\u0427\u0438\u0441\u0442\u0430 \u0440\u043E\u0431\u043E\u0442\u0430!"),At("wNext").textContent=i?"\u0414\u0430\u043B\u0456":"\u0414\u043E \u043B\u043E\u043A\u0430\u0446\u0456\u0439"}function Vo(){if(ze!=="play"||Yt||Fo>0||Bi||!zt.left)return;wr(),tn>=0&&zt.hp[tn]<=0&&Lr(pu(Ee)),it.seen<2&&it.seen++,ie.t=0;let n=ie.d,t=n.from!==void 0&&n.to?.13:0;Yt={t:-t,a:null,b:Ee.clone(),i:tn,tier:Cr(),r:sc().slice(),T:ql(Cr(),sc()[2]),lead:t},t||dp(),nc.show(!1)}var Tr=[0,0,0],qe=new P;function dp(){ie.socket.getWorldPosition(qe),Yt.a=[qe.x,qe.y,qe.z],Er.visible=!1,_n.visible=!0;let n=Math.floor(it.model/5);if(Qd(n),ie.d.boom){let t=new P().subVectors(Yt.b,qe).normalize();Ar.position.copy(qe),Ar.color.set(n===5?10479871:16756832),Ar.intensity=26;for(let e=0;e<6;e++)Cn.add(qe,t.clone().multiplyScalar(Bt(.6,3.2)).add(new P(Bt(-.4,.4),Bt(.1,.7),Bt(-.3,.3))),Bt(.08,.16),Bt(.35,.7),Bt(.6,1.2),n===5?14217460:15327958,.5);for(let e=0;e<7;e++)Cn.add(qe,t.clone().multiplyScalar(Bt(3,7)).add(new P(Bt(-1,1),Bt(-.5,1.3),Bt(-1,1))),.025,0,Bt(.15,.32),n===5?10481919:16760912,1,1,5);pn=Math.max(pn,.05)}else for(let t=0;t<3;t++)Cn.add(new P(Bt(-.4,.4),.08,ti+Bt(-.3,.3)),new P(Bt(-.4,.4),.25,Bt(-.2,.4)),.1,.3,.6,Re.L.dirt,.3)}var Lv={wood:14204308,thatch:14731400,clay:14195316,stone:12894906,metal:13156532,crystal:13623551,cloth:14734528,lamp:16767120};function ec(n,t,e,i=1){let s=t==="stone"?new Et(Re.L.r2).lerp(new Et(14736594),.5).getHex():Lv[t];for(let r=0;r<e;r++)Cn.add(new P(n.x+Bt(-.2,.2),n.y+Bt(-.1,.15),n.z+Bt(-.1,.2)),new P(Bt(-1,1)*i,Bt(.15,.8)*i,Bt(-.3,1)*i),Bt(.1,.2),Bt(.3,.75)*i,Bt(.7,1.6),s,.55)}var au=(n,t,e)=>{for(let i=0;i<e;i++)Cn.add(n,new P(Bt(-3,3),Bt(0,4),Bt(-1,3.5)),Bt(.015,.03),0,Bt(.25,.5),t,1,1,9)};function Dv(){let n=Yt,t=n.b.clone(),e=t.clone().sub(new P(...n.a)).setY(0).normalize();Yt=null,_n.visible=!1,Fo=.26;let i=zt.left,s=Vh(zt,n.i,[t.x,t.y,t.z],n.tier,n.r);if(n.i<0)Us("soil",.7),ec(t,"clay",4,.7),pn=Math.max(pn,.04);else{let r=zt.parts[n.i].m;Ql(r,s.broken.length>0,.75),ec(t,r,s.broken.length?6:3,s.broken.length?1.1:.6),r==="metal"&&au(t,16765024,12),r==="crystal"&&au(t,13169919,14),r==="lamp"&&au(t,16752688,14);let o=1.2+n.tier*.16;if(s.broken.forEach(([a,l],c)=>{let h=de.P[a],u=h.p.clone().sub(t).setLength(.8).addScaledVector(e,o);l==="\u0437\u0441\u0443\u0432"||h.mat==="wood"&&Math.random()<.5||h.mat==="cloth"?(u.y+=Bt(1,2.4),u.x+=Bt(-.8,.8),de.drop(a,u,new P(Bt(-6,2),Bt(-4,4),Bt(-5,5)))):(h.live=!1,de.shatter(h,e,o)),c&&c<4&&Ql(h.mat,!0,.4)}),s.hurt.forEach(([a])=>{de.damage(a,en(1-zt.hp[a]/zt.max[a],.18,.95)),de.jolt(a)}),s.fallen.length){let a=s.fallen.length,l=0,c=0;s.fallen.forEach(u=>{l+=de.P[u].p.x,c+=de.P[u].p.z}),l/=a,c/=a;let h=new P(t.x-l,0,t.z-c+.35);h.length()>1&&h.normalize(),s.fallen.forEach(u=>{let f=de.P[u],d=f.p.y;de.drop(u,new P(h.x*d*.55+Bt(-.35,.35),Bt(-.4,.1),h.z*d*.6+Bt(-.25,.45)),new P(h.z*1.6+Bt(-1.4,1.4),Bt(-1,1),-h.x*1.6+Bt(-1.4,1.4)),Math.max(0,.05+(d-t.y)*.07+Bt(0,.06)))});for(let u=0;u<Math.min(16,3+a*.4);u++){let f=de.P[s.fallen[Math.random()*a|0]];ec(new P(f.p.x,Bt(.1,.5),f.p.z+.3),f.mat,1,1.5),Cn.L[(Cn.i+Cn.L.length-1)%Cn.L.length].t=-Bt(.1,.6)}if(sp(a),pn=Math.max(pn,Math.min(.34,.08+a*.009)),a>9&&i>a&&(Oo=.55),re.punch=Math.min(1,a/22),a>2&&ou(`\u041E\u0431\u0432\u0430\u043B \xD7${a}`,new P(l,2.6,c),"big"),navigator.vibrate)try{navigator.vibrate(Math.min(90,20+a*3))}catch{}}it.coins+=s.points,s.points?ou("+"+s.points,t):ou("\u0422\u0440\u0456\u0449\u0438\u043D\u0430",t,"cr"),pn=Math.max(pn,s.broken.length?.07:.03);for(let a=0;a<1;a++)Co}if(!zt.left){Bi=!0,nc.show(!1),ko(),Bo=[],up(" "),Oi(),setTimeout(fp,1900);return}n.i>=0&&zt.hp[n.i]<=0&&tn===n.i?Lr(pu(t)):lc(),ko(),Oi()}var Nv={land(n,t){if(t>2.2&&(n.whole||Math.random()<.3)){let e=Math.min(1,t/7);Ql(n.mat,e>.5,.28*e+.06),ec(new P(n.p.x,.1,n.p.z),n.mat,n.whole?2:1,.8),n.whole&&t>4&&(pn=Math.max(pn,.05))}},splash(n,t){tp();for(let e=0;e<7;e++)Cn.add(new P(n.x,Re.L.wy+.05,n.z),new P(Bt(-1,1),Bt(1.4,3.4),Bt(-1,1)),.04+t*.1,.05,Bt(.4,.7),15398650,.8,1,8)}};Re.onFlash=()=>Kd();function xu(n){Ui+=n,fe.uTime.value=Ui,fe.uPulse.value=.5+.5*Math.sin(Ui*5),Oo=Math.max(0,Oo-n);let t=n*(Oo>0?.38:1);Fo=Math.max(0,Fo-n),pn=ei(pn,0,5,n),re.punch=ei(re.punch,0,1.6,n),Ar.intensity=ei(Ar.intensity,0,16,n),ie.t+=n;let e=ie.d,i=ie.t,s=i<1.2;if(e.to){let d=i<.13?Math.pow(i/.13,1.6):i<.4?1:1-en((i-.4)/.55,0,1);ie.arm.rotation.x=e.from+(e.to-e.from)*d*d*(3-2*d)}else{let d=i<.05?i/.05:Math.exp(-(i-.05)*7),g=(e.kick||e.recoil||.1)*d;e.pivot?ie.arm.position.z=e.pivot[2]+g:ie.body.position.z=g,ie.body.rotation.x=d*.03,e.spin&&(ie.arm.rotation.z=Ui*.5)}if(!Yt&&!Er.visible&&i>.42&&(Er.visible=!0),ze==="shop")ie.group.rotation.y+=n*.5,s=s||kn<2;else{let d=-Math.atan2(Ee.x,ti-Ee.z)-.05;ie.group.rotation.y=ei(((ie.group.rotation.y+Math.PI)%xi+xi)%xi-Math.PI,d,7,n),Math.abs(ie.group.rotation.y-d)>.004&&(s=!0)}if(Yt){if(Yt.t+=n,!Yt.a&&Yt.t>=0&&(ie.group.updateMatrixWorld(!0),dp()),Yt.a){let d=Math.min(1,Yt.t/Yt.T);Yt.tier===5&&(d=d*d*(3-2*d)),Yt.tier===6&&(d=d*d);let g=[Yt.b.x,Yt.b.y,Yt.b.z];Lo(Yt.a,g,d,Yt.tier,Yt.r[1],Tr),qe.set(...Tr),Lo(Yt.a,g,Math.min(1,d+.02),Yt.tier,Yt.r[1],Tr),_n.position.copy(qe);let _=Math.floor(it.model/5);it.model>3&&it.model<8||_>2?(d<.98&&_n.lookAt(qe.x*2-Tr[0],qe.y*2-Tr[1],qe.z*2-Tr[2]),_>2&&_n.rotateZ(Ui*6)):_n.rotation.set(Yt.t*7,Yt.t*4,Yt.t*3),_>1&&kn<4&&Cn.add(qe,new P(0,.1,0),.06,.14,.5,_===5?11071220:15262424,.28),s=!0,d>=1&&Dv()}}else Pr&&ze==="play"&&Fo<=0&&Vo();let r=Math.min(3,Math.ceil(t/.017));if(de.active||de.jolts)for(let d=0;d<r;d++)de.step(t/r,Nv);(de.active||s)&&(nn.shadowMap.needsUpdate=!0),Cn.update(t),Re.update(n),re.yaw=ei(re.yaw,re.ty,7,n),re.pitch=ei(re.pitch,re.tp,7,n),re.zoom=ei(re.zoom,re.tz,7,n),re.shop=ei(re.shop,ze==="shop"?1:0,5,n);let o=ze==="title"?Math.sin(Ui*.22)*.2:0,a=re.yaw+o+.06,l=en(.235+re.pitch,.06,1.15),c=(Xe.aspect<1?13.7:15)*re.zoom*(1-re.punch*.06),h=Xe.aspect<1;if(Uo.set(0,h?1.12:.95,h?-.55:-.2),ze==="title"&&(Uo.y=h?1.9:1.2),Fi.set(Math.sin(a)*Math.cos(l)*c,Math.sin(l)*c,Math.cos(a)*Math.cos(l)*c).add(Uo),Ne.x=ei(Ne.x,Ne.tx,6,n),Ne.y=ei(Ne.y,Ne.ty,6,n),Ne.f=ei(Ne.f,Ne.tf,6,n),Math.abs(Ne.x)+Math.abs(Ne.y)>.5?Xe.setViewOffset(innerWidth,innerHeight,Ne.x,Ne.y,innerWidth,innerHeight):Xe.view&&Xe.clearViewOffset(),re.shop>.002){let d=re.shop,g=en(1.25/(Math.tan(Xe.fov*Math.PI/360)*Ne.f),4,11);rp.set(.36*g,.95+.3*g,ti+.88*g),op.set(0,.86,ti),Fi.lerp(rp,d),Uo.lerp(op,d)}let u=Re.ground(en(Fi.x,-20,20),Fi.z)+.7;Fi.y<u&&(Fi.y=u),pn>.002&&(Fi.x+=Math.sin(Ui*71)*pn*.5,Fi.y+=Math.sin(Ui*83+1)*pn*.5),Xe.position.copy(Fi),Xe.lookAt(Uo);let f=ze==="play"&&!Yt&&!Bi&&re.shop<.1;if(nc.show(f),f){ie.socket.getWorldPosition(qe);let d=[qe.x,qe.y,qe.z],g=[Ee.x,Ee.y,Ee.z],_=sc()[1],m=Cr();nc.set((p,v)=>Lo(d,g,p,m,_,v),Ee,Ui)}Re.sky.position.copy(Xe.position),nn.render(ni,Xe)}var oc=0;function ac(n){if(requestAnimationFrame(ac),window.__manual)return;let t=n-oc;if(t<6.5)return;oc=n;let e=Math.min(.05,t/1e3);if(xu(e),!tc&&t<400&&!document.hidden&&(su+=t,++ru>=75)){let i=su/ru;su=ru=0,Kl&&i>Kl*.93?(ic(kn-1,1),tc=!0):i>23&&kn<uu.length-1?(Kl=i,ic(kn+1,1)):(Kl=0,i<23&&++ac.ok>6&&(tc=!0))}}ac.ok=0;var Os=new Map,lu=new lo,lp=new Ct,zo=null;function pp(n,t){lp.set(n/innerWidth*2-1,1-t/innerHeight*2),lu.setFromCamera(lp,Xe);let e=lu.ray.origin,i=lu.ray.direction,s=de.pick(e,i);if(s){s.i!==tn?Lr(s.i,s.at):Ee.copy(s.at);return}let r=2;for(;r<60;r+=.15){let o=e.x+i.x*r,a=e.y+i.y*r,l=e.z+i.z*r;if(a<Re.ground(o,l)+.02)break}r<40&&(Ee.copy(e).addScaledVector(i,r),Ee.x=en(Ee.x,-4.5,4.5),Ee.z=en(Ee.z,-5,1.6),Ee.y=Re.ground(Ee.x,Ee.z)+.04,tn=-1,lc())}var hs=At("c");hs.addEventListener("pointerdown",n=>{ze==="play"&&(hs.setPointerCapture&&hs.setPointerCapture(n.pointerId),Os.set(n.pointerId,[n.clientX,n.clientY,n.button]),zo=null,Os.size===1&&!n.button&&!Yt&&!Bi&&pp(n.clientX,n.clientY))});hs.addEventListener("pointermove",n=>{let t=Os.get(n.pointerId);if(!t||ze!=="play")return;let e=n.clientX-t[0],i=n.clientY-t[1];if(t[0]=n.clientX,t[1]=n.clientY,Os.size>1||t[2]){let s=Os.size;if(re.ty=en(re.ty-e*.006/s,-1.1,1.1),re.tp=en(re.tp+i*.004/s,-.12,.8),s>1){let[r,o]=[...Os.values()],a=Math.hypot(r[0]-o[0],r[1]-o[1]);zo&&(re.tz=en(re.tz*zo/a,.55,1.25)),zo=a}}else!Yt&&!Bi&&pp(n.clientX,n.clientY)});for(let n of["pointerup","pointercancel"])hs.addEventListener(n,t=>{Os.delete(t.pointerId),zo=null});hs.addEventListener("contextmenu",n=>n.preventDefault());hs.addEventListener("wheel",n=>{ze==="play"&&(re.tz=en(re.tz*(1+n.deltaY*8e-4),.55,1.25))},{passive:!0});var Rr=At("fire");Rr.addEventListener("pointerdown",n=>{n.preventDefault(),Rr.setPointerCapture&&Rr.setPointerCapture(n.pointerId),Pr=!0,Vo()});for(let n of["pointerup","pointercancel","lostpointercapture"])Rr.addEventListener(n,()=>{Pr=!1});Rr.addEventListener("click",n=>{n.detail===0&&Vo()});var cp=-1;At("find").onclick=()=>{if(Yt||Bi)return;let n=zt.parts.length;for(let t=1;t<=n;t++){let e=(cp+t+n)%n;if(zt.hp[e]>0){cp=e,Lr(e);return}}};var cu=0;At("cam").onclick=()=>{cu=(cu+1)%4,[re.ty,re.tp,re.tz]=[[0,0,1],[.75,.12,.92],[-.75,.12,.92],[0,.62,.9]][cu]};At("shopB").onclick=()=>{Yt||gu("shop")};At("mapB").onclick=()=>{Yt||gu("maps")};At("snd").onclick=()=>{it.sound=!it.sound,wr(),eu(!it.sound),ko(),Oi()};document.querySelectorAll("[data-close]").forEach(n=>n.onclick=()=>In(cc));At("take").onclick=()=>{it.model=vn,Oi(),In("play")};At("go").onclick=()=>{wr(),In("play")};At("go2").onclick=()=>{wr(),gu("maps")};At("again").onclick=()=>{us(it.loc,!0),In("play")};At("wAgain").onclick=()=>{us(it.loc,!0),In("play")};At("wNext").onclick=()=>{it.loc+1<Di.length?(us(it.loc+1,!0),In("play")):(cc="play",us(it.loc,!0),In("maps"))};addEventListener("keydown",n=>{n.key==="Escape"&&(ze==="shop"||ze==="maps")&&In(cc),n.code==="Space"&&ze==="play"&&document.activeElement!==Rr&&(n.preventDefault(),Vo())});addEventListener("resize",()=>{du(),mu()});document.addEventListener("visibilitychange",()=>{jd(document.hidden),Pr=!1,oc=performance.now(),document.hidden&&Oi()});hs.addEventListener("webglcontextlost",n=>{n.preventDefault(),At("msg").textContent="\u0415\u043A\u0440\u0430\u043D \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0432\u0441\u044F. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443, \u043F\u043E\u0441\u0442\u0443\u043F \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E.",document.body.classList.remove("ready"),At("ui").hidden=!0});Av();eu(!it.sound);var mp=new URLSearchParams(location.search);kn=+(mp.get("q")??localStorage.getItem("obval.q")??(matchMedia("(pointer:coarse)").matches?1:0))||0;mp.has("q")&&(tc=!0);us(it.loc);Ir(it.model);At("go").textContent=it.best.some(n=>n)||zt.shots?"\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438":"\u0413\u0440\u0430\u0442\u0438";In("title");du();xu(.016);document.body.classList.add("ready");requestAnimationFrame(n=>{oc=n,ac(n)});window.OBVAL={st:it,R:Wh,frame:xu,openLoc:us,setGun:Ir,go:In,fire:Vo,aimPart:Lr,view:re,stage:de,setQ:ic,ren:nn,scene:ni,cam:Xe,world:Re,get B(){return zt},get fly(){return Yt},get done(){return Bi},get mode(){return ze},get target(){return tn},get q(){return kn}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
