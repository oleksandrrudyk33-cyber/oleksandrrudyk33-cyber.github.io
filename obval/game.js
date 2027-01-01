(()=>{var $m=Object.defineProperty;var Hf=(n,t)=>{for(var e in t)$m(n,e,{get:t[e],enumerable:!0})};var yd=0,Bh=1,Md=2;var Ws=1,Sd=2,Lr=3,vs=0,on=1,Jn=2,Xs=0,ys=1,Oo=2,kh=3,zh=4,bd=5;var qs=100,wd=101,Td=102,Ad=103,Ed=104,Rd=200,Cd=201,Id=202,Pd=203,Vh=204,Gh=205,Ld=206,Dd=207,Nd=208,Ud=209,Fd=210,Od=211,Bd=212,kd=213,zd=214,sl=0,rl=1,ol=2,yr=3,al=4,ll=5,cl=6,hl=7,Nl=0,Vd=1,Gd=2,Ei=0,Hh=1,Wh=2,Xh=3,Bo=4,qh=5,Yh=6,$h=7;var Zh=300,Yi=301,Ms=302,ko=303,zo=304,Mr=1e3,Mi=1001,ul=1002,we=1003,Ul=1004;var Jh=1005;var sn=1006,Hd=1007;var $i=1008;var Tn=1009,jh=1010,Qh=1011,Dr=1012,Fl=1013,ui=1014,On=1015,fi=1016,Ol=1017,Bl=1018,Ys=1020,Kh=35902,tu=35899,eu=1021,nu=1022,Bn=1023,bi=1026,Ri=1027,kl=1028,zl=1029,Ss=1030,Vl=1031;var Gl=1033,Vo=33776,Go=33777,Ho=33778,Wo=33779,Hl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,$l=37492,Zl=37496,Jl=37488,jl=37489,Xo=37490,Ql=37491,Kl=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,qo=36285,_c=36286;var fo=2300,fl=2301,nl=2302,Ch=2303,Ih=2400,Ph=2401,Lh=2402;var Wd=3200;var vc=0,Xd=1,Zi="",Nn="srgb",po="srgb-linear",mo="linear",he="srgb";var il=7680;var qd=519,Yd=512,$d=513,Zd=514,iu=515,Jd=516,jd=517,su=518,ru=519,Qd=35044,Nr=35048;var ou="300 es",$n=2e3,Sr=2001;function Zm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jm.Float16Array=Float16Array);function jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=go("canvas");return n.style.display="block",n}var Wf={},br=null;function au(...n){let t="THREE."+n.shift();br?br("log",t,...n):console.log(t,...n)}function tp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=tp(n);let t="THREE."+n.shift();if(br)br("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=tp(n);let t="THREE."+n.shift();if(br)br("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Si(...n){let t=n.join(" ");t in Wf||(Wf[t]=!0,Vt(...n))}function ep(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var np={[sl]:sl,[ol]:cl,[al]:al,[yr]:ll,[rl]:rl,[cl]:ol,[hl]:hl,[ll]:yr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,dl=180/Math.PI;function Yo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Qm(n,t){return(n%t+t)%t}function oh(n,t,e){return(1-e)*n+e*t}function yc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function lu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Km(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function t0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var du=class du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var Ut=du,Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*_;p<0&&(u=-u,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+_*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var P=pu,ah=new P,Xf=new Je,mu=class mu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],v=s[1],b=s[4],y=s[7],A=s[2],M=s[5],x=s[8];return r[0]=o*_+a*v+l*A,r[3]=o*p+a*b+l*M,r[6]=o*g+a*y+l*x,r[1]=c*_+h*v+f*A,r[4]=c*p+h*b+f*M,r[7]=c*g+h*y+f*x,r[2]=u*_+d*v+m*A,r[5]=u*p+d*b+m*M,r[8]=u*g+d*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var Gt=mu,lh=new Gt,qf=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:t,whitePoint:i,transfer:mo,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:he,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var se=e0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rr===void 0&&(rr=go("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=go("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var i0=0,hh=new P,wn=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=sn,o=$i,a=Bn,l=Tn,c=n.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Yo(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Zh;wn.DEFAULT_ANISOTROPY=1;var gu=class gu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,A=(g+1)/2,M=(h+u)/4,x=(f+_)/4,T=(m+p)/4;return b>y&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=x/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=T/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;var de=gu,ml=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ml{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xo=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dl=class Dl{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,_,p)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),rs.crossVectors(i,Ln),rs.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),rs.crossVectors(i,Ln)),rs.normalize(),Ia.crossVectors(Ln,rs),s[0]=rs.x,s[4]=Ia.x,s[8]=Ln.x,s[1]=rs.y,s[5]=Ia.y,s[9]=Ln.y,s[2]=rs.z,s[6]=Ia.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],v=i[3],b=i[7],y=i[11],A=i[15],M=s[0],x=s[4],T=s[8],C=s[12],R=s[1],L=s[5],U=s[9],D=s[13],O=s[2],G=s[6],Y=s[10],H=s[14],K=s[3],q=s[7],tt=s[11],_t=s[15];return r[0]=o*M+a*R+l*O+c*K,r[4]=o*x+a*L+l*G+c*q,r[8]=o*T+a*U+l*Y+c*tt,r[12]=o*C+a*D+l*H+c*_t,r[1]=h*M+f*R+u*O+d*K,r[5]=h*x+f*L+u*G+d*q,r[9]=h*T+f*U+u*Y+d*tt,r[13]=h*C+f*D+u*H+d*_t,r[2]=m*M+_*R+p*O+g*K,r[6]=m*x+_*L+p*G+g*q,r[10]=m*T+_*U+p*Y+g*tt,r[14]=m*C+_*D+p*H+g*_t,r[3]=v*M+b*R+y*O+A*K,r[7]=v*x+b*L+y*G+A*q,r[11]=v*T+b*U+y*Y+A*tt,r[15]=v*C+b*D+y*H+A*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],v=l*d-c*u,b=a*d-c*f,y=a*u-l*f,A=o*d-c*h,M=o*u-l*h,x=o*f-a*h;return e*(_*v-p*b+g*y)-i*(m*v-p*A+g*M)+s*(m*b-_*A+g*x)-r*(m*y-_*M+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],v=e*a-i*o,b=e*l-s*o,y=e*c-r*o,A=i*l-s*a,M=i*c-r*a,x=s*c-r*l,T=h*_-f*m,C=h*p-u*m,R=h*g-d*m,L=f*p-u*_,U=f*g-d*_,D=u*g-d*p,O=v*D-b*U+y*L+A*R-M*C+x*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(a*D-l*U+c*L)*G,t[1]=(s*U-i*D-r*L)*G,t[2]=(_*x-p*M+g*A)*G,t[3]=(u*M-f*x-d*A)*G,t[4]=(l*R-o*D-c*C)*G,t[5]=(e*D-s*R+r*C)*G,t[6]=(p*y-m*x-g*b)*G,t[7]=(h*x-u*y+d*b)*G,t[8]=(o*U-a*R+c*T)*G,t[9]=(i*R-e*U-r*T)*G,t[10]=(m*M-_*y+g*v)*G,t[11]=(f*y-h*M-d*v)*G,t[12]=(a*C-o*L-l*T)*G,t[13]=(e*L-i*C+s*T)*G,t[14]=(_*b-m*A-p*v)*G,t[15]=(h*A-f*b+u*v)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,_=o*h,p=o*f,g=a*f,v=l*c,b=l*h,y=l*f,A=i.x,M=i.y,x=i.z;return s[0]=(1-(_+g))*A,s[1]=(d+y)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+g))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(m+b)*x,s[9]=(p-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let c=1/o,h=1/a,f=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,e.setFromRotationMatrix(ri),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===$n)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Sr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=$n,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===$n)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Sr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Dl.prototype.isMatrix4=!0;var jt=Dl,or=new P,ri=new jt,s0=new P(0,0,0),r0=new P(1,1,1),rs=new P,Ia=new P,Ln=new P,$f=new jt,Zf=new Je,rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o0=0,Jf=new P,ar=new Je,ki=new jt,Pa=new P,oo=new P,a0=new P,l0=new Je,jf=new P(1,0,0),Qf=new P(0,1,0),Kf=new P(0,0,1),td={type:"added"},c0={type:"removed"},lr={type:"childadded",child:null},uh={type:"childremoved",child:null},fh=!0,dh=!0,je=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new rn,i=new Je,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Gt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(jf,t)}rotateY(t){return this.rotateOnAxis(Qf,t)}rotateZ(t){return this.rotateOnAxis(Kf,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jf,t)}translateY(t){return this.translateOnAxis(Qf,t)}translateZ(t){return this.translateOnAxis(Kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pa.copy(t):Pa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(oo,Pa,this.up):ki.lookAt(Pa,oo,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(ki),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),lr.child=t,this.dispatchEvent(lr),lr.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};je.DEFAULT_UP=new P(0,1,0);var Ze=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Qm(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=ip[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return se.workingToColorSpace(pn.copy(this),t),Math.round(te(pn.r*255,0,255))*65536+Math.round(te(pn.g*255,0,255))*256+Math.round(te(pn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Nn){se.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Os),oi.s===0&&(oi.h=Os.h),Os.s===0&&(Os.h=oi.h);let i=oh(oi.h,Os.h,e),s=oh(oi.s,Os.s,e),r=oh(oi.l,Os.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ct;Ct.NAMES=ip;var _o=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vo=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new P,zi=new P,mh=new P,Vi=new P,cr=new P,hr=new P,ed=new P,gh=new P,xh=new P,_h=new P,vh=new de,yh=new de,Mh=new de,yo=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ai.subVectors(s,e),zi.subVectors(i,e),mh.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(zi),l=ai.dot(mh),c=zi.dot(zi),h=zi.dot(mh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return vh.setScalar(0),yh.setScalar(0),Mh.setScalar(0),vh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,i),Mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(Mh,r.z),o}static isFrontFacing(t,e,i,s){return ai.subVectors(i,e),zi.subVectors(t,e),ai.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ai.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,i),hr.subVectors(r,i),gh.subVectors(t,i);let l=cr.dot(gh),c=hr.dot(gh);if(l<=0&&c<=0)return e.copy(i);xh.subVectors(t,s);let h=cr.dot(xh),f=hr.dot(xh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(cr,o);_h.subVectors(t,r);let d=cr.dot(_h),m=hr.dot(_h);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(hr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return ed.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(ed,a);let g=1/(p+_+u);return o=_*g,a=u*g,e.copy(i).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ao),Da.subVectors(this.max,ao),ur.subVectors(t.a,ao),fr.subVectors(t.b,ao),dr.subVectors(t.c,ao),!Sh(u0,ur,fr,dr,Da)))return!1;os.subVectors(fr,ur),as.subVectors(dr,fr),Bs.subVectors(ur,dr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Bs.z,Bs.y,os.z,0,-os.x,as.z,0,-as.x,Bs.z,0,-Bs.x,-os.y,os.x,0,-as.y,as.x,0,-Bs.y,Bs.x,0];return Sh(e,ur,fr,dr,Da)?(Na.crossVectors(os,as),e=[Na.x,Na.y,Na.z],Sh(e,ur,fr,dr,Da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new P,new P,new P,new P,new P,new P,new P,new P],li=new P,La=new Ti,ur=new P,fr=new P,dr=new P,os=new P,as=new P,Bs=new P,ao=new P,Da=new P,Na=new P,ks=new P,u0=[1,0,0,0,1,0,0,0,1];function Sh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ks.fromArray(n,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=i.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Oe=new P,Ua=new Ut,f0=0,yn=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Km(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):t0(t,this.array)}};var Mo=class extends yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var So=class extends yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends yn{constructor(t,e,i){super(new Float32Array(t),e,i)}},d0=new Ti,lo=new P,bh=new P,cs=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):d0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lo.subVectors(t,this.center);let e=lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lo.copy(t.center).add(bh)),this.expandByPoint(lo.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p0=0,Yn=new jt,wh=new je,pr=new P,Dn=new Ti,co=new Ti,vi=new P,Fa=new P,Oa=new P,Ie=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zm(t)?So:Mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,Dn.min),Oa.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Fa.addVectors(Dn.min,co.min),Oa.addVectors(Dn.max,co.max),Dn.expandByPoint(Fa),Dn.expandByPoint(Oa)):(Dn.expandByPoint(co.min),Dn.expandByPoint(co.max))}Dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),vi.add(pr)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new P,l[C]=new P;let h=new P,f=new P,u=new P,d=new Ut,m=new Ut,_=new Ut,p=new P,g=new P;function v(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(U),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(U),a[C].add(p),a[R].add(p),a[L].add(p),l[C].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,R=b.length;C<R;++C){let L=b[C],U=L.start,D=L.count;for(let O=U,G=Math.min(t.count,U+D);O<G;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new P,A=new P,M=new P,x=new P;function T(C){M.fromBufferAttribute(s,C),x.copy(M);let R=a[C];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,R);let U=A.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,R=i.count;C<R;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new yn(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Th=new P,m0=new P,g0=new Gt,ci=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Th.subVectors(i,e).cross(m0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||g0.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},x0=0,hs=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Yo(),this.name="",this.type="Material",this.blending=ys,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Gh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new P,Ah=new P,Ba=new P,ka=new P,bo=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ah.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=ka.dot(this.direction),l=-ka.dot(Ba),c=ka.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ah).addScaledVector(Ba,u),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=i.x-o.x,v=i.y-o.y,b=i.z-o.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(h),x,T,C,R,L,U,D,O,G,Y,H,K;if(y>=A&&y>=M?(C=l,U=f,G=m,K=g,l>=0?(x=c,T=h,R=u,L=d,D=_,O=p,Y=v,H=b):(x=h,T=c,R=d,L=u,D=p,O=_,Y=b,H=v)):A>=M?(C=c,U=u,G=_,K=v,c>=0?(x=h,T=l,R=d,L=f,D=p,O=m,Y=b,H=g):(x=l,T=h,R=f,L=d,D=m,O=p,Y=g,H=b)):(C=h,U=d,G=p,K=b,h>=0?(x=l,T=c,R=f,L=u,D=m,O=_,Y=g,H=v):(x=c,T=l,R=u,L=f,D=_,O=m,Y=v,H=g)),C===0)return null;let q=x/C,tt=T/C,_t=1/C,Q=R-q*U,St=L-tt*U,X=D-q*G,dt=O-tt*G,wt=Y-q*K,Dt=H-tt*K,vt=wt*dt-Dt*X,Wt=Q*Dt-St*wt,Ue=X*St-dt*Q;if(s){if(vt<0||Wt<0||Ue<0)return null}else if((vt<0||Wt<0||Ue<0)&&(vt>0||Wt>0||Ue>0))return null;let Ot=vt+Wt+Ue;if(Ot===0)return null;let ue=_t*(vt*U+Wt*G+Ue*K);return(Ot>0?ue<0:ue>0)?null:this.at(ue/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new jt,zs=new bo,za=new cs,id=new P,Va=new P,Ga=new P,Ha=new P,sd=new P,rd=new P,od=new P,Wa=new Ut,Xa=new Ut,qa=new Ut,Eh=new de,Ya=new de,ad=new P,$a=new P,be=class extends je{constructor(t=new Ie,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ya.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Eh.fromBufferAttribute(o[c],e),a?Ya.addScaledVector(Eh,f):Ya.addScaledVector(Eh.sub(i),f))}i.add(Ya)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(za.containsPoint(zs.origin)===!1&&(zs.intersectSphere(za,id)===null||zs.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),zs.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,A=b;y<A;y+=3){let M=a.getX(y),x=a.getX(y+1),T=a.getX(y+2);s=Za(this,g,t,i,c,h,f,M,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);s=Za(this,o,t,i,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,A=b;y<A;y+=3){let M=y,x=y+1,T=y+2;s=Za(this,g,t,i,c,h,f,M,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=p,b=p+1,y=p+2;s=Za(this,o,t,i,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function _0(n,t,e,i,s,r,o,a){let l;if(t.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===vs,a),l===null)return null;$a.copy(a),$a.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:n}}function Za(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Va),n.getVertexAttribute("position",l,Ga),n.getVertexAttribute("position",c,Ha);let h=_0(n,t,e,i,Va,Ga,Ha,ad);if(h){let f=new P;yo.getBarycoord(ad,Va,Ga,Ha,f),s&&(n.getVertexAttribute("uv",a,Wa),n.getVertexAttribute("uv",l,Xa),n.getVertexAttribute("uv",c,qa),h.uv=new Ut().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),r&&(n.getVertexAttribute("uv1",a,Wa),n.getVertexAttribute("uv1",l,Xa),n.getVertexAttribute("uv1",c,qa),h.uv1=new Ut().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),o&&(n.getVertexAttribute("normal",a,sd),n.getVertexAttribute("normal",l,rd),n.getVertexAttribute("normal",c,od),h.normal=new P().addScaledVector(sd,f.x).addScaledVector(rd,f.y).addScaledVector(od,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};yo.getNormal(Va,Ga,Ha,u.normal),h.face=u,h.barycoord=f}return h}var Gs=class extends wn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=we,h=we,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends yn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new jt,ld=new jt,Ja=[],cd=new Ti,v0=new jt,ho=new be,uo=new cs,Xi=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),cd.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),uo.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),ld.multiplyMatrices(i,mr),ho.matrixWorld=ld,ho.raycast(t,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,e.push(l)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,kl,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new cs,y0=new Ut(.5,.5),ja=new P,fs=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,g-m,A-v).normalize(),s[1].setComponents(c+o,d+h,g+m,A+v).normalize(),s[2].setComponents(c+a,d+f,g+_,A+b).normalize(),s[3].setComponents(c-a,d-f,g-_,A-b).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,g-p,A-y).normalize();else if(s[4].setComponents(c-l,d-u,g-p,A-y).normalize(),e===$n)s[5].setComponents(c+l,d+u,g+p,A+y).normalize();else if(e===Sr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=y0.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new jt,xl=class n{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var wo=class extends wn{constructor(t=[],e=Yi,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var qi=class extends wn{constructor(t,e,i=ui,s,r,o,a=we,l=we,c,h=bi,f=1){if(h!==bi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},To=class extends qi{constructor(t,e=ui,i=Yi,s,r,o=we,a=we,l,c=bi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ao=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Er=class n extends Ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function m(_,p,g,v,b,y,A,M,x,T,C){let R=y/x,L=A/T,U=y/2,D=A/2,O=M/2,G=x+1,Y=T+1,H=0,K=0,q=new P;for(let tt=0;tt<Y;tt++){let _t=tt*L-D;for(let Q=0;Q<G;Q++){let St=Q*R-U;q[_]=St*v,q[p]=_t*b,q[g]=O,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[g]=M>0?1:-1,h.push(q.x,q.y,q.z),f.push(Q/x),f.push(1-tt/T),H+=1}}for(let tt=0;tt<T;tt++)for(let _t=0;_t<x;_t++){let Q=u+_t+G*tt,St=u+_t+G*(tt+1),X=u+(_t+1)+G*(tt+1),dt=u+(_t+1)+G*tt;l.push(Q,St,dt),l.push(St,X,dt),K+=6}a.addGroup(d,K,C),d+=K,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hi=class n extends Ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,_=[],p=i/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function v(){let y=new P,A=new P,M=0,x=(e-t)/i;for(let T=0;T<=r;T++){let C=[],R=T/r,L=R*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,O=D*l+a,G=Math.sin(O),Y=Math.cos(O);A.x=L*G,A.y=-R*i+p,A.z=L*Y,f.push(A.x,A.y,A.z),y.set(G,x,Y).normalize(),u.push(y.x,y.y,y.z),d.push(D,1-R),C.push(m++)}_.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let R=_[C][T],L=_[C+1][T],U=_[C+1][T+1],D=_[C][T+1];(t>0||C!==0)&&(h.push(R,L,D),M+=3),(e>0||C!==r-1)&&(h.push(L,U,D),M+=3)}c.addGroup(g,M,0),g+=M}function b(y){let A=m,M=new Ut,x=new P,T=0,C=y===!0?t:e,R=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),m++;let L=m;for(let U=0;U<=s;U++){let O=U/s*l+a,G=Math.cos(O),Y=Math.sin(O);x.x=C*Y,x.y=p*R,x.z=C*G,f.push(x.x,x.y,x.z),u.push(0,R,0),M.x=G*.5+.5,M.y=Y*.5*R+.5,d.push(M.x,M.y),m++}for(let U=0;U<s;U++){let D=A+U,O=L+U;y===!0?h.push(O,O+1,D):h.push(O+1,O,D),T+=3}c.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rr=class n extends hi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class n extends Ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new P,y=new P,A=new P;for(let M=0;M<e.length;M+=3)d(e[M+0],b),d(e[M+1],y),d(e[M+2],A),l(b,y,A,v)}function l(v,b,y,A){let M=A+1,x=[];for(let T=0;T<=M;T++){x[T]=[];let C=v.clone().lerp(y,T/M),R=b.clone().lerp(y,T/M),L=M-T;for(let U=0;U<=L;U++)U===0&&T===M?x[T][U]=C:x[T][U]=C.clone().lerp(R,U/L)}for(let T=0;T<M;T++)for(let C=0;C<2*(M-T)-1;C++){let R=Math.floor(C/2);C%2===0?(u(x[T][R+1]),u(x[T+1][R]),u(x[T][R])):(u(x[T][R+1]),u(x[T+1][R+1]),u(x[T+1][R]))}}function c(v){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new P;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=p(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(y,1-A)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],A=o[v+4],M=Math.max(b,y,A),x=Math.min(b,y,A);M>.9&&x<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function m(){let v=new P,b=new P,y=new P,A=new P,M=new Ut,x=new Ut,T=new Ut;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),T.set(o[R+4],o[R+5]),A.copy(v).add(b).add(y).divideScalar(3);let L=p(A);_(M,R+0,v,L),_(x,R+2,b,L),_(T,R+4,y,L)}}function _(v,b,y,A){A<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ds=class n extends _l{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ps=class n extends Ie{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new P,u=new Ut,d=new P,m=new P,_=new P,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=e;v++){let b=i+v*h*s,y=Math.sin(b),A=Math.cos(b);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*A,o.push(f.x,f.y,f.z),u.x=v/e,u.y=M/(t.length-1),a.push(u.x,u.y);let x=l[3*M+0]*y,T=l[3*M+1],C=l[3*M+0]*A;c.push(x,T,C)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,A=y,M=y+t.length,x=y+t.length+1,T=y+1;r.push(A,M,T),r.push(x,T,M)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ai=class n extends Ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*u-o;for(let b=0;b<c;b++){let y=b*f-r;m.push(y,-v,0),_.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,y=v+c*(g+1),A=v+1+c*(g+1),M=v+1+c*g;d.push(b,y,M),d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Eo=class n extends Ie{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new P,m=new Ut;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let g=r+p/i*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let _=0;_<s;_++){let p=_*(i+1);for(let g=0;g<i;g++){let v=g+p,b=v,y=v+i+1,A=v+i+2,M=v+1;a.push(b,y,M),a.push(y,A,M)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hs=class n extends Ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,u=new P,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let v=[],b=g/i,y=o+b*a,A=t*Math.cos(y),M=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let C=T/e,R=s+C*r;f.x=-M*Math.cos(R),f.y=A,f.z=M*Math.sin(R),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(C+x,1-b),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let b=h[g][v+1],y=h[g][v],A=h[g+1][v],M=h[g+1][v+1];(g!==0||o>0)&&d.push(b,y,M),(g!==i-1||l<Math.PI)&&d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ro=class n extends Ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,m=new P;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,b=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(g,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ud(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ud(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function M0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Mc={clone:$s,merge:gn},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vl=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Cr=class extends hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ms=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends ms{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-i;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,l=2*i-e;break;case Lh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+v*o[c+A]+b*o[l+A]+y*o[f+A];return r}},bl=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},wl=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tl=class extends ms{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=d*u+m*2,v=f[g],b=f[g+1],y=t*u+m*2,A=h[y],M=h[y+1],x=T0(i,e,v,A,s);r[m]=sp(x,_,b,M,p)}return r}};function sp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function w0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function T0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=sp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=w0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qa(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break;case Ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qa(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qa(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=fl;var gs=class extends Fn{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=fo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="color";var El=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Rl=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Fn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=fo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Fn{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new Il,Pl=class{constructor(t){this.manager=t!==void 0?t:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Io=class extends Ir{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rh=new jt,pd=new P,md=new P,Po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new P,tl=new Je,yi=new P,Lo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,tl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,tl,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ka,tl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,tl,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new P,gd=new Ut,xd=new Ut,mn=class extends Lo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dh=class extends Po{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Do=class extends Ir{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},No=class extends Lo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nh=class extends Po{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _s=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xr=-90,_r=1,Pr=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(xr,_r,t,e);s.layers=this.layers,this.add(s);let r=new mn(xr,_r,t,e);r.layers=this.layers,this.add(r);let o=new mn(xr,_r,t,e);o.layers=this.layers,this.add(o);let a=new mn(xr,_r,t,e);a.layers=this.layers,this.add(a);let l=new mn(xr,_r,t,e);l.layers=this.layers,this.add(l);let c=new mn(xr,_r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ll=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",A0=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",E0="[^"+hu.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",uu),C0=/(WCOD+)?/.source.replace("WCOD",E0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),L0=new RegExp("^"+R0+C0+I0+P0+"$"),D0=["material","materials","bones","map"],el=["__proto__","constructor","prototype"],Uh=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(t){let e=L0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);D0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(el.includes(i)||el.includes(e.objectIndex)||el.includes(s)||el.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Uh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var _d=new jt,Fo=class{constructor(t,e,i=0,s=1/0){this.ray=new bo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(t,e=!0,i=[]){return Fh(t,this,i,e),i.sort(vd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Fh(t[s],this,i,e);return i.sort(vd),i}};function vd(n,t){return n.distance-t.distance}function Fh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Fh(r[o],t,e,!0)}}var xu=class xu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};xu.prototype.isMatrix2=!0;var Oh=xu;function fu(n,t,e,i){let s=N0(i);switch(e){case eu:return n*t;case kl:return n*t/s.components*s.byteLength;case zl:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case nu:return n*t*3/s.components*s.byteLength;case Bn:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(t,8)/4;case Hl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case Yl:case $l:case Jl:case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Xo:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qo:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(n){switch(n){case Tn:case jh:return{byteLength:1,components:1};case Dr:case Qh:case fi:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case ui:case Fl:case On:return{byteLength:4,components:1};case Kh:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ep(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function F0(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let _=u[d],p=u[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let p=u[m];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ANISOTROPY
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ng=`uniform sampler2D dfgLUT;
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
}`,Ug=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform float backgroundBlurriness;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,t1=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,n1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,l1=`#define TOON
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
}`,c1=`#define TOON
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
}`,h1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,p1=`uniform float rotation;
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
}`,m1=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:O0,alphahash_pars_fragment:B0,alphamap_fragment:k0,alphamap_pars_fragment:z0,alphatest_fragment:V0,alphatest_pars_fragment:G0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:$0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:rg,common:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:fg,colorspace_pars_fragment:dg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Rg,envmap_vertex:_g,fog_vertex:vg,fog_pars_vertex:yg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Eg,lights_toon_fragment:Cg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Pg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Ug,lights_fragment_maps:Fg,lights_fragment_end:Og,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Gg,map_fragment:Hg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Zg,morphcolor_vertex:Jg,morphnormal_vertex:jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:Kg,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:fx,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:vx,shadowmap_vertex:yx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Ex,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Ix,transmission_pars_fragment:Px,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Ux,background_vert:Fx,background_frag:Ox,backgroundCube_vert:Bx,backgroundCube_frag:kx,cube_vert:zx,cube_frag:Vx,depth_vert:Gx,depth_frag:Hx,distance_vert:Wx,distance_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:$x,linedashed_frag:Zx,meshbasic_vert:Jx,meshbasic_frag:jx,meshlambert_vert:Qx,meshlambert_frag:Kx,meshmatcap_vert:t1,meshmatcap_frag:e1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:a1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:h1,points_frag:u1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},Jo=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Er(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Xs});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=sn),new Pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new be(new Er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Yi||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(n,t,e){return new Jo(n,{minFilter:$i,generateMipmaps:t,type:fi,colorSpace:po,depthBuffer:e})}function Fr(n,t,e){return new Qe({name:n,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:on,blending:Xs,depthTest:!1,depthWrite:!1})}function op(n){return Fr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ap(n){return Fr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g1=256,lp=256,x1=512,yu=class{constructor(t){this._cubeMapGenerator=new wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(yc(6/r),16),g1),a=Math.min(2*o,lp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Tc(o,!1,!1),i.texture.minFilter=sn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yc(s),lp),x1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _1(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Ii={basic:{uniforms:gn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:gn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:gn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:gn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:gn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:gn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:gn([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:gn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:gn([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:gn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:gn([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:gn([mt.common,mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:gn([mt.lights,mt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Ii.physical={uniforms:gn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Sc={r:0,b:0,g:0},v1=new jt,Rp=new Gt;Rp.set(-1,0,0,0,1,0,0,0,1);function y1(n,t,e,i,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Yi||x===Ms||x===ko||x===zo)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=t.get(M)}return M}function p(A){let M=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let T=A.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new yu(n)),x.renderTarget=m.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(A){let M=!1,x=_(A);x===null?b(o,a):x&&x.isColor&&(b(x,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new be(new Er(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:$s(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=se.getTransfer(x.colorSpace)!==he,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new be(new Ai(2,2),new Qe({name:"BackgroundMaterial",uniforms:$s(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=se.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,M){A.getRGB(Sc,cu(n)),e.buffers.color.setClear(Sc.r,Sc.g,Sc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:g,addToRenderList:v,dispose:y}}function M1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,U,D,O,G){let Y=!1,H=f(L,O,D,U);r!==H&&(r=H,c(r.object)),Y=d(L,O,D,G),Y&&m(L,O,D,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(L,U,D,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,U,D,O){let G=O.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let H=L.isInstancedMesh===!0?L.id:0,K=Y[H];K===void 0&&(K={},Y[H]=K);let q=K[D.id];q===void 0&&(q={},K[D.id]=q);let tt=q[G];return tt===void 0&&(tt=u(l()),q[G]=tt),tt}function u(L){let U=[],D=[],O=[];for(let G=0;G<e;G++)U[G]=0,D[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,U,D,O){let G=r.attributes,Y=U.attributes,H=0,K=D.getAttributes();for(let q in K)if(K[q].location>=0){let _t=G[q],Q=Y[q];if(Q===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),_t===void 0||_t.attribute!==Q||Q&&_t.data!==Q.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function m(L,U,D,O){let G={},Y=U.attributes,H=0,K=D.getAttributes();for(let q in K)if(K[q].location>=0){let _t=Y[q];_t===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor));let Q={};Q.attribute=_t,_t&&_t.data&&(Q.data=_t.data),G[q]=Q,H++}r.attributes=G,r.attributesNum=H,r.index=O}function _(){let L=r.newAttributes;for(let U=0,D=L.length;U<D;U++)L[U]=0}function p(L){g(L,0)}function g(L,U){let D=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;D[L]=1,O[L]===0&&(n.enableVertexAttribArray(L),O[L]=1),G[L]!==U&&(n.vertexAttribDivisor(L,U),G[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let D=0,O=U.length;D<O;D++)U[D]!==L[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function b(L,U,D,O,G,Y,H){H===!0?n.vertexAttribIPointer(L,U,D,G,Y):n.vertexAttribPointer(L,U,D,O,G,Y)}function y(L,U,D,O){_();let G=O.attributes,Y=D.getAttributes(),H=U.defaultAttributeValues;for(let K in Y){let q=Y[K];if(q.location>=0){let tt=G[K];if(tt===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){let _t=tt.normalized,Q=tt.itemSize,St=t.get(tt);if(St===void 0)continue;let X=St.buffer,dt=St.type,wt=St.bytesPerElement,Dt=dt===n.INT||dt===n.UNSIGNED_INT||tt.gpuType===Fl;if(tt.isInterleavedBufferAttribute){let vt=tt.data,Wt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ue=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ot=0;Ot<q.locationSize;Ot++)g(q.location+Ot,vt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)p(q.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Ot=0;Ot<q.locationSize;Ot++)b(q.location+Ot,Q/q.locationSize,dt,_t,Wt*wt,(Ue+Q/q.locationSize*Ot)*wt,Dt)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<q.locationSize;vt++)g(q.location+vt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<q.locationSize;vt++)p(q.location+vt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let vt=0;vt<q.locationSize;vt++)b(q.location+vt,Q/q.locationSize,dt,_t,Q*wt,Q/q.locationSize*vt*wt,Dt)}}else if(H!==void 0){let _t=H[K];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(q.location,_t);break;case 3:n.vertexAttrib3fv(q.location,_t);break;case 4:n.vertexAttrib4fv(q.location,_t);break;default:n.vertexAttrib1fv(q.location,_t)}}}}v()}function A(){C();for(let L in i){let U=i[L];for(let D in U){let O=U[D];for(let G in O){let Y=O[G];for(let H in Y)h(Y[H].object),delete Y[H];delete O[G]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let D in U){let O=U[D];for(let G in O){let Y=O[G];for(let H in Y)h(Y[H].object),delete Y[H];delete O[G]}}delete i[L.id]}function x(L){for(let U in i){let D=i[U];for(let O in D){let G=D[O];if(G[L.id]===void 0)continue;let Y=G[L.id];for(let H in Y)h(Y[H].object),delete Y[H];delete G[L.id]}}}function T(L){for(let U in i){let D=i[U],O=L.isInstancedMesh===!0?L.id:0,G=D[O];if(G!==void 0){for(let Y in G){let H=G[Y];for(let K in H)h(H[K].object),delete H[K];delete G[Y]}delete D[O],Object.keys(D).length===0&&delete i[U]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function S1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function b1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==On&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:M}}function w1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ci,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,b=v*4,y=g.clippingState||null;l.value=y,y=h(m,u,b,d);for(let A=0;A!==b;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var cp=256,T1=3,A1=20,Cp=256,Ip=16,E1=3,R1=new P,C1=new Ct,Ac=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=R1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(C1));let p=new Pr(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cp,yc(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===Ms?this._setSize(t.image.length===0?cp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Tc(t,!1,!1),i=Math.log2(t)-T1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I1(),this._integrationMaterial=P1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ip);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-E1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Cp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=L1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function I1(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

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
	`)}function P1(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function L1(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A1}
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
	`)}function D1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ko||d===zo)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Jo(m.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ko||d===zo,_=d===Yi||d===Ms;if(m||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ac(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ac(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===ko?u.mapping=Yi:d===zo&&(u.mapping=Ms),u}function l(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function N1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Si("WebGLRenderer: "+i+" extension not supported."),s}}}function U1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function f(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,b=p.count>=65535?So:Mo,y=new b(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let x=_.array;g=_.version;for(let T=0,C=0;T<v;T+=3){let R=x[T+0],L=x[T+1],U=x[T+2];A[C++]=R,A[C++]=L,A[C++]=L,A[C++]=U,A[C++]=U,A[C++]=R}}else{g=p.version;for(let x=0,T=0;x<v;x+=3){let C=x+0,R=x+1,L=x+2;A[T++]=C,A[T++]=R,A[T++]=R,A[T++]=L,A[T++]=L,A[T++]=C}}y.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,y)}function u(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function F1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function O1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function B1(n,t,e){let i=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*A*4*f),x=new xo(M,y,A,f);x.type=On,x.needsUpdate=!0;let T=b*4;for(let R=0;R<f;R++){let L=p[R],U=g[R],D=v[R],O=y*A*4*R;for(let G=0;G<L.count;G++){let Y=G*T;d===!0&&(s.fromBufferAttribute(L,G),M[O+Y+0]=s.x,M[O+Y+1]=s.y,M[O+Y+2]=s.z,M[O+Y+3]=0),m===!0&&(s.fromBufferAttribute(U,G),M[O+Y+4]=s.x,M[O+Y+5]=s.y,M[O+Y+6]=s.z,M[O+Y+7]=0),_===!0&&(s.fromBufferAttribute(D,G),M[O+Y+8]=s.x,M[O+Y+9]=s.y,M[O+Y+10]=s.z,M[O+Y+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Ut(y,A)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function k1(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var z1={[Hh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[Bo]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function V1(n,t,e,i,s,r){let o=new Un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ie;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let f=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new be(h,f),d=new No(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,b=[],y=!1,A=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let T=0;T<b.length;T++){let C=b[T];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let x=o.width,T=o.height;b.length>0&&a===null&&(a=new Un(x,T,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(x,T,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new qi(x,T),r===!0&&(c.format=Ri,c.type=Ys)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<b.length;R++){let L=b[R];L.setSize&&L.setSize(x,T),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===Ei&&b.length===0)return!1;if(v=x,x!==null){let T=x.width,C=x.height;(o.width!==T||o.height!==C)&&this.setSize(T,C)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,p=!0;let x=performance.now(),T=(x-A)/1e3;A=x;let C=o,R=a;for(let L=0;L<b.length;L++){let U=b[L];U.enabled!==!1&&(U.render(M,R,C,T),U.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,f.defines={},se.getTransfer(m)===he&&(f.defines.SRGB_TRANSFER="");let L=z1[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Pp=new wn,Lp=new qi(1,1),Dp=new To(1),Np=new xo,Up=new gl,Fp=new wo,hp=[],up=[],fp=new Float32Array(16),dp=new Float32Array(9),pp=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rc(n,t){let e=up[t];e===void 0&&(e=new Int32Array(t),up[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function G1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;pp.set(i),n.uniformMatrix2fv(this.addr,!1,pp),We(e,i)}}function Y1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;dp.set(i),n.uniformMatrix3fv(this.addr,!1,dp),We(e,i)}}function $1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),We(e,i)}}function Z1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function K1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function Cc(n){return n.version===0&&(n.compareFunction=ru,n.needsUpdate=!0),n}function i_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Cc(Lp):r=Pp,e.setTexture2D(t||r,s)}function s_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Up,s)}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Cc(Dp):r=Fp,e.setTextureCube(t||r,s)}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Np,s)}function a_(n){switch(n){case 5126:return G1;case 35664:return H1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return $1;case 5124:case 35670:return Z1;case 35667:case 35671:return J1;case 35668:case 35672:return j1;case 35669:case 35673:return Q1;case 5125:return K1;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function l_(n,t){n.uniform1fv(this.addr,t)}function c_(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function h_(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function u_(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function f_(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function d_(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function p_(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function m_(n,t){n.uniform1iv(this.addr,t)}function g_(n,t){n.uniform2iv(this.addr,t)}function x_(n,t){n.uniform3iv(this.addr,t)}function __(n,t){n.uniform4iv(this.addr,t)}function v_(n,t){n.uniform1uiv(this.addr,t)}function y_(n,t){n.uniform2uiv(this.addr,t)}function M_(n,t){n.uniform3uiv(this.addr,t)}function S_(n,t){n.uniform4uiv(this.addr,t)}function b_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Cc(Lp):o=Pp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function w_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Up,r[o])}function T_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Cc(Dp):o=Fp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function A_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Np,r[o])}function E_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return v_;case 36294:return y_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}var Mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=a_(e.type)}},Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},_u=/(\w+)(\])?(\[|\.)?/g;function mp(n,t){n.seq.push(t),n.map[t.id]=t}function R_(n,t,e){let i=n.name,s=i.length;for(_u.lastIndex=0;;){let r=_u.exec(i),o=_u.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mp(e,c===void 0?new Mu(a,n,t):new Su(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new bu(a),mp(e,f)),e=f}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);R_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function gp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var C_=37297,I_=0;function P_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var xp=new Gt;function L_(n){se._getMatrix(xp,se.workingColorSpace,n);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case mo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _p(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P_(n.getShaderSource(t),a)}else return r}function D_(n,t){let e=L_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var N_={[Hh]:"Linear",[Wh]:"Reinhard",[Xh]:"Cineon",[Bo]:"ACESFilmic",[Yh]:"AgX",[$h]:"Neutral",[qh]:"Custom"};function U_(n,t){let e=N_[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bc=new P;function F_(){se.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),t=bc.y.toFixed(4),e=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function B_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Zo(n){return n!==""}function vp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(z_,V_)}function V_(n,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wu(e)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(G_,H_)}function H_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var W_={[Ws]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function X_(n){return W_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q_={[Ms]:"ENVMAP_MODE_REFRACTION"};function Y_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":q_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function Z_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$_[n.combine]||"ENVMAP_BLENDING_NONE"}function J_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=X_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y_(e),f=Z_(e),u=O_(e),d=B_(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zo).join(`
`),p.length>0&&(p+=`
`)):(_=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),p=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),F_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),o=wu(o),o=vp(o,e),o=yp(o,e),a=wu(a),a=vp(a,e),a=yp(a,e),o=Mp(o),a=Mp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+o,b=g+p+a,y=gp(s,s.VERTEX_SHADER,v),A=gp(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(A)||"",O=L.trim(),G=U.trim(),Y=D.trim(),H=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,A);else{let q=_p(s,y,"vertex"),tt=_p(s,A,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+tt)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(G===""||Y==="")&&(K=!1);K&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:_},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(y),s.deleteShader(A),x=new Ur(s,m),T=k_(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,C_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var j_=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Au(t),e.set(t,i)),i}},Au=class{constructor(t){this.id=j_++,this.code=t,this.usedTimes=0}};function Q_(n){return n===Ss||n===Xo||n===qo}function K_(n,t,e,i,s,r){let o=new Tr,a=new Tu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,C,R,L,U){let D=R.fog,O=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||G,Y),K=u[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_t=tt!==void 0?tt.length:0,Q=0;O.morphAttributes.position!==void 0&&(Q=1),O.morphAttributes.normal!==void 0&&(Q=2),O.morphAttributes.color!==void 0&&(Q=3);let St,X,dt,wt;if(K){let xt=Ii[K];St=xt.vertexShader,X=xt.fragmentShader}else{St=x.vertexShader,X=x.fragmentShader;let xt=a.getVertexShaderStage(x),Yt=a.getFragmentShaderStage(x);a.update(x,xt,Yt),dt=xt.id,wt=Yt.id}let Dt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Wt=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,Ot=!!x.map,ue=!!x.matcap,ve=!!H,ne=ve&&H.isPMREMTexture===!0,en=!!x.aoMap,Ee=!!x.lightMap,Hn=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,ni=!!x.displacementMap,nn=!!x.emissiveMap,Pn=!!x.metalnessMap,Wn=!!x.roughnessMap,Xn=x.anisotropy>0,F=x.clearcoat>0,qn=x.diffuseRoughness>0,Me=x.dispersion>0,Se=x.retroreflectivity>0,lt=x.iridescence>0,Ve=x.sheen>0,Bt=x.transmission>0,Ht=Xn&&!!x.anisotropyMap,E=F&&!!x.clearcoatMap,S=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,nt=qn&&!!x.diffuseRoughnessMap,j=lt&&!!x.iridescenceMap,ot=lt&&!!x.iridescenceThicknessMap,ct=Ve&&!!x.sheenColorMap,Z=Ve&&!!x.sheenRoughnessMap,J=!!x.specularMap,at=!!x.specularColorMap,Tt=!!x.specularIntensityMap,I=Bt&&!!x.transmissionMap,$=Bt&&!!x.thicknessMap,it=!!x.gradientMap,rt=!!x.alphaMap,pt=x.alphaTest>0,gt=!!x.alphaHash,kt=!!x.extensions,st=Ei;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(st=n.toneMapping);let Xt=ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Pt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:St,fragmentShader:X,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&L.instanceColor!==null,instancingMorph:Wt&&L.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:ue,envMap:ve,envMapMode:ve&&H.mapping,envMapPMREM:ne,envMapMaxLod:ne?Xt.length-1:null,envMapSize:ne?Xt[0].width:null,aoMap:en,lightMap:Ee,bumpMap:Hn,normalMap:ye,displacementMap:ni,emissiveMap:nn,normalMapObjectSpace:ye&&x.normalMapType===Xd,normalMapTangentSpace:ye&&x.normalMapType===vc,packedNormalMap:ye&&x.normalMapType===vc&&Q_(x.normalMap.format),metalnessMap:Pn,roughnessMap:Wn,anisotropy:Xn,anisotropyMap:Ht,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:qn,diffuseRoughnessMap:nt,dispersion:Me,retroreflection:Se,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:Ve,sheenColorMap:ct,sheenRoughnessMap:Z,specularMap:J,specularColorMap:at,specularIntensityMap:Tt,transmission:Bt,transmissionMap:I,thicknessMap:$,gradientMap:it,opaque:x.transparent===!1&&x.blending===ys&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:gt,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:en&&d(x.aoMap.channel),lightMapUv:Ee&&d(x.lightMap.channel),bumpMapUv:Hn&&d(x.bumpMap.channel),normalMapUv:ye&&d(x.normalMap.channel),displacementMapUv:ni&&d(x.displacementMap.channel),emissiveMapUv:nn&&d(x.emissiveMap.channel),metalnessMapUv:Pn&&d(x.metalnessMap.channel),roughnessMapUv:Wn&&d(x.roughnessMap.channel),anisotropyMapUv:Ht&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:at&&d(x.specularColorMap.channel),specularIntensityMapUv:Tt&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||Xn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ot||rt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Q,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:nn&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let T=u[x.type],C;if(T){let R=Ii[T];C=Mc.clone(R.uniforms)}else C=x.uniforms;return C}function b(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new J_(n,T,x,s),c.push(C),h.set(T,C)),C}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function tv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ev(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function bp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,_,p,g){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,d,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(u,d,m,_,p,g);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,d,m,_,p,g){let v=a(u,d,m,_,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||ev),i.length>1&&i.sort(d||bp),s.length>1&&s.sort(d||bp)}function f(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function nv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new wp,n.set(i,[o])):s>=r.length?(o=new wp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function sv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rv=0;function ov(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function av(n){let t=new iv,e=sv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new jt,o=new jt;function a(c){let h=0,f=0,u=0,d=0,m=0,_=0,p=0,g=0,v=0,b=0,y=0,A=0,M=0,x=0,T=0,C=0;c.sort(ov);for(let L=0,U=c.length;L<U;L++){let D=c[L],O=D.color,G=D.intensity,Y=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ss?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*G,f+=O.g*G,u+=O.b*G;else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=tt,i.sunShadowMap[m]=H;let _t=q.getViewportCount();for(let Q=0;Q<_t;Q++)i.sunShadowMatrix[_+Q]=q.getMatrix(Q),i.sunShadowCascade[_+Q]=q._cascadeData[Q];_+=_t,m++}i.sun[d]=K,d++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.directionalShadow[p]=tt,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=D.shadow.matrix,A++}i.directional[p]=K,p++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(O).multiplyScalar(G),K.distance=Y,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[v]=K;let q=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=q.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=H,x++}v++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(O).multiplyScalar(G),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=K,b++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=K,g++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(G),K.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[y]=K,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=T,i.version=rv++)}function l(c,h){let f=0,u=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(y.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Tp(n){let t=new av(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function lv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tp(n),t.set(s,[a])):r>=o.length?(a=new Tp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`,uv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],fv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ap=new jt,$o=new P,vu=new P;function dv(n,t,e){let i=new fs,s=new Ut,r=new Ut,o=new de,a=new yl,l=new Ml,c={},h=e.maxTextureSize,f={[vs]:on,[on]:vs,[Jn]:Jn},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ie;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(M,x,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Sd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=M.length;O<G;O++){let Y=M[O],H=Y.shadow;if(H===void 0){Vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Lr){if(Y.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(s.x,s.y,{format:Ss,type:fi,minFilter:sn,magFilter:sn,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new qi(s.x,s.y,On),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=bi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we}else Y.isPointLight?(H.map=new Jo(s.x),H.map.depthTexture=new To(s.x,ui)):(H.map=new Un(s.x,s.y),H.map.depthTexture=new qi(s.x,s.y,ui)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=bi,this.type===Ws?(H.map.depthTexture.compareFunction=q?su:iu,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,T);let _t=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let Q=0;Q<tt;Q++){let St=H.getCamera(Q);if(Y.isPointLight){let X=H.camera,dt=H.matrix,wt=Y.distance||X.far;wt!==X.far&&(X.far=wt,X.updateProjectionMatrix()),$o.setFromMatrixPosition(Y.matrixWorld),X.position.copy($o),vu.copy(X.position),vu.add(uv[Q]),X.up.copy(fv[Q]),X.lookAt(vu),X.updateMatrixWorld(),dt.makeTranslation(-$o.x,-$o.y,-$o.z),Ap.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ap,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(H.map),n.clear());let X=H.getViewport(Q);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),U.viewport(o)}i=H.getFrustum(Q),y(x,T,St,Y,_t,this.type)}H.isPointLightShadow!==!0&&this.type===Lr&&v(H,T),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(C,R,L)};function v(M,x){let T=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Un(s.x,s.y,{format:Ss,type:fi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,T,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,T,d,_,null)}function b(M,x,T,C){let R=null,L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=T.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,D=x.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let G=O[D];G===void 0&&(G=R.clone(),O[D]=G,x.addEventListener("dispose",A)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Lr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=T}return R}function y(M,x,T,C,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Lr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let O=t.update(M),G=M.material;if(Array.isArray(G)){let Y=O.groups;for(let H=0,K=Y.length;H<K;H++){let q=Y[H],tt=G[q.materialIndex];if(tt&&tt.visible){let _t=b(M,tt,C,L);M.onBeforeShadow(n,M,x,T,O,_t,q),n.renderBufferDirect(T,null,O,_t,M,q),M.onAfterShadow(n,M,x,T,O,_t,q)}}}else if(G.visible){let Y=b(M,G,C,L);M.onBeforeShadow(n,M,x,T,O,Y,null),n.renderBufferDirect(T,null,O,Y,M,null),M.onAfterShadow(n,M,x,T,O,Y,null)}}let D=M.children;for(let O=0,G=D.length;O<G;O++)y(D[O],x,T,C,R,L)}function A(M){M.target.removeEventListener("dispose",A);for(let T in c){let C=c[T],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function pv(n,t){function e(){let I=!1,$=new de,it=null,rt=new de(0,0,0,0);return{setMask:function(pt){it!==pt&&!I&&(n.colorMask(pt,pt,pt,pt),it=pt)},setLocked:function(pt){I=pt},setClear:function(pt,gt,kt,st,Xt){Xt===!0&&(pt*=st,gt*=st,kt*=st),$.set(pt,gt,kt,st),rt.equals($)===!1&&(n.clearColor(pt,gt,kt,st),rt.copy($))},reset:function(){I=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let I=!1,$=!1,it=null,rt=null,pt=null;return{setReversed:function(gt){if($!==gt){let kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let st=pt;pt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(gt){gt?vt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(gt){it!==gt&&!I&&(n.depthMask(gt),it=gt)},setFunc:function(gt){if($&&(gt=np[gt]),rt!==gt){switch(gt){case sl:n.depthFunc(n.NEVER);break;case rl:n.depthFunc(n.ALWAYS);break;case ol:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ll:n.depthFunc(n.GEQUAL);break;case cl:n.depthFunc(n.GREATER);break;case hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){pt!==gt&&(pt=gt,$&&(gt=1-gt),n.clearDepth(gt))},reset:function(){I=!1,it=null,rt=null,pt=null,$=!1}}}function s(){let I=!1,$=null,it=null,rt=null,pt=null,gt=null,kt=null,st=null,Xt=null;return{setTest:function(Pt){I||(Pt?vt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Pt){$!==Pt&&!I&&(n.stencilMask(Pt),$=Pt)},setFunc:function(Pt,xt,Yt){(it!==Pt||rt!==xt||pt!==Yt)&&(n.stencilFunc(Pt,xt,Yt),it=Pt,rt=xt,pt=Yt)},setOp:function(Pt,xt,Yt){(gt!==Pt||kt!==xt||st!==Yt)&&(n.stencilOp(Pt,xt,Yt),gt=Pt,kt=xt,st=Yt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){Xt!==Pt&&(n.clearStencil(Pt),Xt=Pt)},reset:function(){I=!1,$=null,it=null,rt=null,pt=null,gt=null,kt=null,st=null,Xt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,A=null,M=null,x=null,T=new Ct(0,0,0),C=0,R=!1,L=null,U=null,D=null,O=null,G=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=K>=2);let tt=null,_t={},Q=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),X=new de().fromArray(Q),dt=new de().fromArray(St);function wt(I,$,it,rt){let pt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(I,gt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<it;kt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D($+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return gt}let Dt={};Dt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(n.DEPTH_TEST),o.setFunc(yr),ye(!1),ni(Bh),vt(n.CULL_FACE),Ee(Xs);function vt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Wt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ue(I,$){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===$&&u[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),u[n.DRAW_FRAMEBUFFER]=$,u[n.READ_FRAMEBUFFER]=$,!0):u[I]===$?!1:(n.bindFramebuffer(I,$),u[I]=$,!0)}function Ot(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function ue(I,$){let it=m,rt=!1;if(I){it=d.get($),it===void 0&&(it=[],d.set($,it));let pt=I.textures;if(it.length!==pt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,kt=pt.length;gt<kt;gt++)it[gt]=n.COLOR_ATTACHMENT0+gt;it.length=pt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function ve(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let ne={[qs]:n.FUNC_ADD,[wd]:n.FUNC_SUBTRACT,[Td]:n.FUNC_REVERSE_SUBTRACT};ne[Ad]=n.MIN,ne[Ed]=n.MAX;let en={[Rd]:n.ZERO,[Cd]:n.ONE,[Id]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[Fd]:n.SRC_ALPHA_SATURATE,[Nd]:n.DST_COLOR,[Ld]:n.DST_ALPHA,[Pd]:n.ONE_MINUS_SRC_COLOR,[Gh]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Dd]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[Bd]:n.ONE_MINUS_CONSTANT_COLOR,[kd]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,$,it,rt,pt,gt,kt,st,Xt,Pt){if(I===Xs){p===!0&&(Wt(n.BLEND),p=!1);return}if(p===!1&&(vt(n.BLEND),p=!0),I!==bd){if(I!==g||Pt!==R){if((v!==qs||A!==qs)&&(n.blendEquation(n.FUNC_ADD),v=qs,A=qs),Pt)switch(I){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFunc(n.ONE,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",I);break}else switch(I){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",I);break}b=null,y=null,M=null,x=null,T.set(0,0,0),C=0,g=I,R=Pt}return}pt=pt||$,gt=gt||it,kt=kt||rt,($!==v||pt!==A)&&(n.blendEquationSeparate(ne[$],ne[pt]),v=$,A=pt),(it!==b||rt!==y||gt!==M||kt!==x)&&(n.blendFuncSeparate(en[it],en[rt],en[gt],en[kt]),b=it,y=rt,M=gt,x=kt),(st.equals(T)===!1||Xt!==C)&&(n.blendColor(st.r,st.g,st.b,Xt),T.copy(st),C=Xt),g=I,R=!1}function Hn(I,$){I.side===Jn?Wt(n.CULL_FACE):vt(n.CULL_FACE);let it=I.side===on;$&&(it=!it),ye(it),I.blending===ys&&I.transparent===!1?Ee(Xs):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;a.setTest(rt),rt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Pn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function ni(I){I!==yd?(vt(n.CULL_FACE),I!==U&&(I===Bh?n.cullFace(n.BACK):I===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),U=I}function nn(I){I!==D&&(H&&n.lineWidth(I),D=I)}function Pn(I,$,it){I?(vt(n.POLYGON_OFFSET_FILL),(O!==$||G!==it)&&(O=$,G=it,o.getReversed()&&($=-$,it=-it),n.polygonOffset($,it))):Wt(n.POLYGON_OFFSET_FILL)}function Wn(I){I?vt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function Xn(I){I===void 0&&(I=n.TEXTURE0+Y-1),tt!==I&&(n.activeTexture(I),tt=I)}function F(I,$,it){it===void 0&&(tt===null?it=n.TEXTURE0+Y-1:it=tt);let rt=_t[it];rt===void 0&&(rt={type:void 0,texture:void 0},_t[it]=rt),(rt.type!==I||rt.texture!==$)&&(tt!==it&&(n.activeTexture(it),tt=it),n.bindTexture(I,$||Dt[I]),rt.type=I,rt.texture=$)}function qn(){let I=_t[tt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function lt(){try{n.texSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Ve(){try{n.texSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function E(){try{n.texStorage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function S(){try{n.texStorage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function k(){try{n.texImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function nt(){try{n.texImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function j(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function ot(I,$){f[I]!==$&&(n.pixelStorei(I,$),f[I]=$)}function ct(I){X.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function Z(I){dt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),dt.copy(I))}function J(I,$){let it=c.get($);it===void 0&&(it=new WeakMap,c.set($,it));let rt=it.get(I);rt===void 0&&(rt=n.getUniformBlockIndex($,I.name),n.uniformBlockBinding($,rt,rt),it.set(I,rt))}function at(I,$,it){let pt=c.get($).get(I);l[pt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,it),l[pt]=it)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,_t={},u={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,y=null,A=null,M=null,x=null,T=new Ct(0,0,0),C=0,R=!1,L=null,U=null,D=null,O=null,G=null,X.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Wt,bindFramebuffer:Ue,getBoundFramebuffer:Ot,drawBuffers:ue,useProgram:ve,setBlending:Ee,setMaterial:Hn,setFlipSided:ye,setCullFace:ni,setLineWidth:nn,setPolygonOffset:Pn,setScissorTest:Wn,activeTexture:Xn,bindTexture:F,unbindTexture:qn,compressedTexImage2D:Me,compressedTexImage3D:Se,texImage2D:k,texImage3D:nt,pixelStorei:ot,getParameter:j,updateUBOMapping:J,uniformBlockBinding:at,texStorage2D:E,texStorage3D:S,texSubImage2D:lt,texSubImage3D:Ve,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ht,scissor:ct,viewport:Z,reset:Tt}}function mv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return p?new OffscreenCanvas(E,S):go("canvas")}function v(E,S,k){let nt=1,j=Ht(E);if((j.width>k||j.height>k)&&(nt=k/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(nt*j.width),ct=Math.floor(nt*j.height);u===void 0&&(u=g(ot,ct));let Z=S?g(ot,ct):u;return Z.width=ot,Z.height=ct,Z.getContext("2d").drawImage(E,0,0,ot,ct),Vt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ct+")."),Z}else return"data"in E&&Vt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function b(E){return E.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,S,k,nt,j,ot=!1){if(E!==null){if(n[E]!==void 0)return n[E];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ct;nt&&(ct=t.get("EXT_texture_norm16"),ct||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8),k===n.UNSIGNED_SHORT&&ct&&(Z=ct.R16_EXT),k===n.SHORT&&ct&&(Z=ct.R16_SNORM_EXT)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),S===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8),k===n.UNSIGNED_SHORT&&ct&&(Z=ct.RG16_EXT),k===n.SHORT&&ct&&(Z=ct.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_SHORT&&ct&&(Z=ct.RGB16_EXT),k===n.SHORT&&ct&&(Z=ct.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){let J=ot?mo:se.getTransfer(j);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=J===he?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ct&&(Z=ct.RGBA16_EXT),k===n.SHORT&&ct&&(Z=ct.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(E,S){let k;return E?S===null||S===ui||S===Ys?k=n.DEPTH24_STENCIL8:S===On?k=n.DEPTH32F_STENCIL8:S===Dr&&(k=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ui||S===Ys?k=n.DEPTH_COMPONENT24:S===On?k=n.DEPTH_COMPONENT32F:S===Dr&&(k=n.DEPTH_COMPONENT16),k}function T(E,S){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==we&&E.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function C(E){let S=new WeakRef(E);i.get(E).__ref=S,m.add(S),_.register(E,S,S)}function R(E){let S=i.get(E).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function L(E){D(E.target)}function U(E){O(E.target)}function D(E){E.removeEventListener("dispose",L),R(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function O(E){E.removeEventListener("dispose",U),R(E),K(E)}function G(){for(let E of m){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):D(S))}m.clear(),f.clear()}function Y(E){let S=i.get(E);if(S.__webglInit===void 0)return;let k=E.source,nt=d.get(k);if(nt){let j=nt[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(E),Object.keys(nt).length===0&&d.delete(k)}i.remove(E)}function H(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let k=E.source,nt=d.get(k);delete nt[S.__cacheKey],o.memory.textures--}function K(E){let S=i.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&D(k),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ot=0;ot<S.__webglFramebuffer[j].length;ot++)n.deleteFramebuffer(S.__webglFramebuffer[j][ot]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let nt=E.textures;for(let j=0,ot=nt.length;j<ot;j++){let ct=i.get(nt[j]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),o.memory.textures--),i.remove(nt[j])}i.remove(E)}let q=0;function tt(){q=0}function _t(){return q}function Q(E){q=E}function St(){let E=q;return E>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function X(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function dt(E,S){let k=i.get(E);if(E.isVideoTexture&&Ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let nt=E.image;if(nt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(k,E,S);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function wt(E,S){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Ee(k,E,S);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function Dt(E,S){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Ee(k,E,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function vt(E,S){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Hn(k,E,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let Wt={[Mr]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},Ue={[we]:n.NEAREST,[Ul]:n.NEAREST_MIPMAP_NEAREST,[Jh]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Hd]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Ot={[Yd]:n.NEVER,[ru]:n.ALWAYS,[$d]:n.LESS,[iu]:n.LEQUAL,[Zd]:n.EQUAL,[su]:n.GEQUAL,[Jd]:n.GREATER,[jd]:n.NOTEQUAL};function ue(E,S){let k=S.magFilter,nt=S.minFilter;if(S.type===On&&S.format!==bi&&S.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((k!==we||nt!==we&&nt!==Ul)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=we,nt=nt!==we&&nt!==sn&&S.mipmaps.length>0?Ul:we),n.texParameteri(E,n.TEXTURE_WRAP_S,Wt[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Wt[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Wt[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ue[k]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ue[nt]),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===we||S.minFilter!==Jh&&S.minFilter!==$i||S.type===On&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ve(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",L),C(S));let nt=S.source,j=d.get(nt);j===void 0&&(j={},d.set(nt,j));let ot=X(S);if(ot!==E.__cacheKey){j[ot]===void 0&&(j[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[ot].usedTimes++;let ct=j[E.__cacheKey];ct!==void 0&&(j[E.__cacheKey].usedTimes--,ct.usedTimes===0&&H(S)),E.__cacheKey=ot,E.__webglTexture=j[ot].texture}return k}function ne(E,S,k){return Math.floor(Math.floor(E/k)/S)}function en(E,S,k,nt){let ot=E.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,nt,S.data);else{ot.sort((Tt,I)=>Tt.start-I.start);let ct=0;for(let Tt=1;Tt<ot.length;Tt++){let I=ot[ct],$=ot[Tt],it=I.start+I.count,rt=ne($.start,S.width,4),pt=ne(I.start,S.width,4);$.start<=it+1&&rt===pt&&ne($.start+$.count-1,S.width,4)===rt?I.count=Math.max(I.count,$.start+$.count-I.start):(++ct,ot[ct]=$)}ot.length=ct+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),at=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Tt=0,I=ot.length;Tt<I;Tt++){let $=ot[Tt],it=Math.floor($.start/4),rt=Math.ceil($.count/4),pt=it%S.width,gt=Math.floor(it/S.width),kt=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(n.TEXTURE_2D,0,pt,gt,kt,st,k,nt,S.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function Ee(E,S,k){let nt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=n.TEXTURE_3D);let j=ve(E,S),ot=S.source;e.bindTexture(nt,E.__webglTexture,n.TEXTURE0+k);let ct=i.get(ot);if(ot.version!==ct.__version||j===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let st=se.getPrimaries(se.workingColorSpace),Xt=S.colorSpace===Zi?null:se.getPrimaries(S.colorSpace),Pt=S.colorSpace===Zi||st===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let J=v(S.image,!1,s.maxTextureSize);J=Bt(S,J);let at=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),I=M(S.internalFormat,at,Tt,S.normalized,S.colorSpace,S.isVideoTexture);ue(nt,S);let $,it=S.mipmaps,rt=S.isVideoTexture!==!0,pt=ct.__version===void 0||j===!0,gt=ot.dataReady,kt=T(S,J);if(S.isDepthTexture)I=x(S.format===Ri,S.type),pt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,at,Tt,null));else if(S.isDataTexture)if(it.length>0){rt&&pt&&e.texStorage2D(n.TEXTURE_2D,kt,I,it[0].width,it[0].height);for(let st=0,Xt=it.length;st<Xt;st++)$=it[st],rt?gt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,$.width,$.height,at,Tt,$.data):e.texImage2D(n.TEXTURE_2D,st,I,$.width,$.height,0,at,Tt,$.data);S.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(n.TEXTURE_2D,kt,I,J.width,J.height),gt&&en(S,J,at,Tt)):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,at,Tt,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,it[0].width,it[0].height,J.depth);for(let st=0,Xt=it.length;st<Xt;st++)if($=it[st],S.format!==Bn)if(at!==null)if(rt){if(gt)if(S.layerUpdates.size>0){let Pt=fu($.width,$.height,S.format,S.type);for(let xt of S.layerUpdates){let Yt=$.data.subarray(xt*Pt/$.data.BYTES_PER_ELEMENT,(xt+1)*Pt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,xt,$.width,$.height,1,at,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,at,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,I,$.width,$.height,J.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,at,Tt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,I,$.width,$.height,J.depth,0,at,Tt,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(n.TEXTURE_2D,kt,I,it[0].width,it[0].height);for(let st=0,Xt=it.length;st<Xt;st++)$=it[st],S.format!==Bn?at!==null?rt?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,$.width,$.height,at,$.data):e.compressedTexImage2D(n.TEXTURE_2D,st,I,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,$.width,$.height,at,Tt,$.data):e.texImage2D(n.TEXTURE_2D,st,I,$.width,$.height,0,at,Tt,$.data)}else if(S.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,J.width,J.height,J.depth),gt)if(S.layerUpdates.size>0){let st=fu(J.width,J.height,S.format,S.type);for(let Xt of S.layerUpdates){let Pt=J.data.subarray(Xt*st/J.data.BYTES_PER_ELEMENT,(Xt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,J.width,J.height,1,at,Tt,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,Tt,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,at,Tt,J.data);else if(S.isData3DTexture)rt?(pt&&e.texStorage3D(n.TEXTURE_3D,kt,I,J.width,J.height,J.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,Tt,J.data)):e.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,at,Tt,J.data);else if(S.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(n.TEXTURE_2D,kt,I,J.width,J.height);else{let st=J.width,Xt=J.height;for(let Pt=0;Pt<kt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,I,st,Xt,0,at,Tt,null),st>>=1,Xt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),f.add(S),st.onpaint=Yt=>{let Fe=Yt.changedElements;for(let ii of f)Fe.includes(ii.image)&&(ii.needsUpdate=!0)},st.requestPaint();return}let Xt;try{Xt=st.getElementImageDefaultSize(J)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;st.requestPaint();return}let Pt=Math.ceil(Xt.width),xt=Math.ceil(Xt.height);if(Pt===0||xt===0)return;(pt||E.__width!==Pt||E.__height!==xt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Pt,E.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Pt,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&pt){let st=Ht(it[0]);e.texStorage2D(n.TEXTURE_2D,kt,I,st.width,st.height)}for(let st=0,Xt=it.length;st<Xt;st++)$=it[st],rt?gt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,at,Tt,$):e.texImage2D(n.TEXTURE_2D,st,I,at,Tt,$);S.generateMipmaps=!1}else if(rt){if(pt){let st=Ht(J);e.texStorage2D(n.TEXTURE_2D,kt,I,st.width,st.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,Tt,J)}else e.texImage2D(n.TEXTURE_2D,0,I,at,Tt,J);b(S)&&S.mipmapsAutoUpdate===!0&&y(nt),ct.__version=ot.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Hn(E,S,k){if(S.image.length!==6)return;let nt=ve(E,S),j=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let ot=i.get(j);if(j.version!==ot.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let ct=se.getPrimaries(se.workingColorSpace),Z=S.colorSpace===Zi?null:se.getPrimaries(S.colorSpace),J=S.colorSpace===Zi||ct===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,Tt=S.image[0]&&S.image[0].isDataTexture,I=[];for(let xt=0;xt<6;xt++)!at&&!Tt?I[xt]=v(S.image[xt],!0,s.maxCubemapSize):I[xt]=Tt?S.image[xt].image:S.image[xt],I[xt]=Bt(S,I[xt]);let $=I[0],it=r.convert(S.format,S.colorSpace),rt=r.convert(S.type),pt=M(S.internalFormat,it,rt,S.normalized,S.colorSpace),gt=S.isVideoTexture!==!0,kt=ot.__version===void 0||nt===!0,st=j.dataReady,Xt=T(S,$);ue(n.TEXTURE_CUBE_MAP,S);let Pt;if(S.isDepthTexture){if(pt=x(S.format===Ri,S.type),kt)if(gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,$.width,$.height,0,it,rt,null)}else if(at){gt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,pt,$.width,$.height);for(let xt=0;xt<6;xt++){Pt=I[xt].mipmaps;for(let Yt=0;Yt<Pt.length;Yt++){let Fe=Pt[Yt];S.format!==Bn?it!==null?gt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,Fe.width,Fe.height,it,Fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,pt,Fe.width,Fe.height,0,Fe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,Fe.width,Fe.height,it,rt,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,pt,Fe.width,Fe.height,0,it,rt,Fe.data)}}}else{if(Pt=S.mipmaps,gt&&kt){Pt.length>0&&Xt++;let xt=Ht(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,pt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,I[xt].width,I[xt].height,it,rt,I[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,I[xt].width,I[xt].height,0,it,rt,I[xt].data);for(let Yt=0;Yt<Pt.length;Yt++){let ii=Pt[Yt].image[xt].image;gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,ii.width,ii.height,it,rt,ii.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,pt,ii.width,ii.height,0,it,rt,ii.data)}}else{gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,it,rt,I[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,it,rt,I[xt]);for(let Yt=0;Yt<Pt.length;Yt++){let Fe=Pt[Yt];gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,it,rt,Fe.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,pt,it,rt,Fe.image[xt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ot.__version=j.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ye(E,S,k,nt,j,ot){let ct=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),J=M(k.internalFormat,ct,Z,k.normalized,k.colorSpace),at=i.get(S),Tt=i.get(k);if(Tt.__renderTarget=S,!at.__hasExternalTextures){let I=Math.max(1,S.width>>ot),$=Math.max(1,S.height>>ot);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,J,I,$,S.depth,0,ct,Z,null):e.texImage2D(j,ot,J,I,$,0,ct,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),lt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,j,Tt.__webglTexture,0,Se(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,j,Tt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ni(E,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer){let nt=S.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ot=x(S.stencilBuffer,j),ct=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;lt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),ot,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),ot,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ot,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,E)}else{let nt=S.textures;for(let j=0;j<nt.length;j++){let ot=nt[j],ct=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=M(ot.internalFormat,ct,Z,ot.normalized,ot.colorSpace);lt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),J,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nn(E,S,k){let nt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let ot=nt?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ot.width!==S.width||ot.height!==S.height)&&(ot.width=S.width,ot.height=S.height,S.depthTexture.needsUpdate=!0),nt?vt(S.depthTexture,0):dt(S.depthTexture,0);let ct=j.__webglTexture,Z=Se(S),J=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,at=S.depthTexture.format===Ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===bi)lt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,J,ct,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,at,J,ct,0);else if(S.depthTexture.format===Ri)lt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,J,ct,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,at,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(E){let S=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let nt=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=nt}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)nn(S.__webglFramebuffer[nt],E,nt);else E.texture.mipmaps.length>0?nn(S.__webglFramebuffer[0],E,0):nn(S.__webglFramebuffer,E,0);else if(k){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=n.createRenderbuffer(),ni(S.__webglDepthbuffer[nt],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ot)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ni(S.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wn(E,S,k){let nt=i.get(E);S!==void 0&&ye(nt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Pn(E)}function Xn(E){let S=E.texture,k=i.get(E),nt=i.get(S);E.addEventListener("dispose",U),C(E);let j=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=S.version,o.memory.textures++),ot){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[Z][J]=n.createFramebuffer()}else k.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)k.__webglFramebuffer[Z]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ct)for(let Z=0,J=j.length;Z<J;Z++){let at=i.get(j[Z]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&lt(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];k.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let at=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),I=M(J.internalFormat,at,Tt,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),$=Se(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,I,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ni(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ue(n.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)ye(k.__webglFramebuffer[Z][J],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ye(k.__webglFramebuffer[Z],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Z=0,J=j.length;Z<J;Z++){let at=j[Z],Tt=i.get(at),I=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Tt.__webglTexture),ue(I,at),ye(k.__webglFramebuffer,E,at,n.COLOR_ATTACHMENT0+Z,I,0),b(at)&&y(I)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),ue(Z,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)ye(k.__webglFramebuffer[J],E,S,n.COLOR_ATTACHMENT0,Z,J);else ye(k.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,Z,0);b(S)?y(Z):S.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Pn(E)}function F(E){let S=E.textures;for(let k=0,nt=S.length;k<nt;k++){let j=S[k];if(b(j)&&j.mipmapsAutoUpdate===!0){let ot=A(E),ct=i.get(j).__webglTexture;e.bindTexture(ot,ct),y(ot),e.unbindTexture()}}}let qn=[];function Me(E){if(E.samples>0){if(lt(E)===!1){let S=E.textures,k=E.width,nt=E.height,j=n.COLOR_BUFFER_BIT,ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(E),Z=S.length>1;if(Z)for(let at=0;at<S.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<S.length;at++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Tt=i.get(S[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,k,nt,0,0,k,nt,j,n.NEAREST),l===!0&&(qn.length=0,qn.push(n.COLOR_ATTACHMENT0+at),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&qn.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<S.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Tt=i.get(S[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Se(E){return Math.min(s.maxSamples,E.samples)}function lt(E){let S=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(E){let S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function Bt(E,S){let k=E.colorSpace,nt=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==po&&k!==Zi&&(se.getTransfer(k)===he?(nt!==Bn||j!==Tn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",k)),S}function Ht(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=tt,this.getTextureUnits=_t,this.setTextureUnits=Q,this.setTexture2D=dt,this.setTexture2DArray=wt,this.setTexture3D=Dt,this.setTextureCube=vt,this.rebindTextures=Wn,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=lt,this.dispose=G}function gv(n,t){function e(i,s=Zi){let r,o=se.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===nu)return n.RGB;if(i===Bn)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ri)return n.DEPTH_STENCIL;if(i===kl)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===Vo||i===Go||i===Ho||i===Wo)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===$l||i===Zl||i===Jl||i===jl||i===Xo||i===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===$l)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jl)return r.COMPRESSED_R11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xo)return r.COMPRESSED_RG11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===xc||i===qo||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qe({vertexShader:xv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Eu,g={},v=e.getContextAttributes(),b=null,y=null,A=[],M=[],x=new Ut,T=null,C=null,R=new mn;R.viewport=new de;let L=new mn;L.viewport=new de;let U=[R,L],D=new Ll,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let dt=A[X];return dt===void 0&&(dt=new Ar,A[X]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(X){let dt=A[X];return dt===void 0&&(dt=new Ar,A[X]=dt),dt.getGripSpace()},this.getHand=function(X){let dt=A[X];return dt===void 0&&(dt=new Ar,A[X]=dt),dt.getHandSpace()};function Y(X){let dt=M.indexOf(X.inputSource);if(dt===-1)return;let wt=A[dt];wt!==void 0&&(wt.update(X.inputSource,X.frame,c||o),wt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let X=0;X<A.length;X++){let dt=M[X];dt!==null&&(M[X]=null,A[X].disconnect(dt))}O=null,G=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Ri:bi,Dt=v.stencil?Ys:ui);let Wt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Un(u.textureWidth,u.textureHeight,{format:Bn,type:Tn,depthTexture:new qi(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Un(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(X){for(let dt=0;dt<X.removed.length;dt++){let wt=X.removed[dt],Dt=M.indexOf(wt);Dt>=0&&(M[Dt]=null,A[Dt].disconnect(wt))}for(let dt=0;dt<X.added.length;dt++){let wt=X.added[dt],Dt=M.indexOf(wt);if(Dt===-1){for(let Wt=0;Wt<A.length;Wt++)if(Wt>=M.length){M.push(wt),Dt=Wt;break}else if(M[Wt]===null){M[Wt]=wt,Dt=Wt;break}if(Dt===-1)break}let vt=A[Dt];vt&&vt.connect(wt)}}function q(X,dt){dt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(dt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let dt=X.near,wt=X.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),D.near=L.near=R.near=dt,D.far=L.far=R.far=wt,(O!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,G=D.far),D.layers.mask=X.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Dt=X.parent,vt=D.cameras;q(D,Dt);for(let Wt=0;Wt<vt.length;Wt++)q(vt[Wt],Dt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),tt(X,D,Dt)};function tt(X,dt,wt){wt===null?X.matrix.copy(dt.matrixWorld):(X.matrix.copy(wt.matrixWorld),X.matrix.invert(),X.matrix.multiply(dt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(dt.projectionMatrix),X.projectionMatrixInverse.copy(dt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=dl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(X){return g[X]};let _t=null;function Q(X,dt){if(h=dt.getViewerPose(c||o),m=dt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Dt=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,Dt=!0);for(let Ot=0;Ot<wt.length;Ot++){let ue=wt[Ot],ve=null;if(d!==null)ve=d.getViewport(ue);else{let en=f.getViewSubImage(u,ue);ve=en.viewport,Ot===0&&(t.setRenderTargetTextures(y,en.colorTexture,en.depthStencilTexture),t.setRenderTarget(y))}let ne=U[Ot];ne===void 0&&(ne=new mn,ne.layers.enable(Ot),ne.viewport=new de,U[Ot]=ne),ne.matrix.fromArray(ue.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ue.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ve.x,ve.y,ve.width,ve.height),Ot===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Dt===!0&&D.cameras.push(ne)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Ot=f.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let ue=wt[Ot].camera;if(ue){let ve=g[ue];ve||(ve=new Ao,g[ue]=ve);let ne=f.getCameraImage(ue);ve.sourceTexture=ne}}}}for(let wt=0;wt<A.length;wt++){let Dt=M[wt],vt=A[wt];Dt!==null&&vt!==void 0&&vt.update(Dt,dt,c||o)}_t&&_t(X,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),m=null}let St=new Ep;St.setAnimationLoop(Q),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}},vv=new jt,Op=new Gt;Op.set(-1,0,0,0,1,0,0,0,1);function yv(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,cu(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===on&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===on&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Op),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mv(n,t,e,i){let s={},r={};function o(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,b){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let A=b.program;i.updateUBOMapping(v,A);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let b=n.createBuffer(),y=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let T=y[M];if(Array.isArray(T))for(let C=0,R=T.length;C<R;C++)h(T[C],M,C,A);else h(T,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,y,A){if(u(v,b,y,A)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let C=0;C<x.length;C++){let R=x[C],L=_(R,!0);f(R,v.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function f(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,A){let M=v.value,x=b+"_"+y;if(Array.isArray(M)){A[x]===void 0&&(A[x]=[]);let T=A[x],C=!1;for(let R=0;R<M.length;R++)d(M[R],T,R)===!0&&(C=!0);return C}return d(M,A,x)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let A=b[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let b=v.uniforms,y=0,A=16;for(let x=0,T=b.length;x<T;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,L=C.length;R<L;R++){let U=C[R],D=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(b[x])||Array.isArray(U.value),G=y;for(let H=0,K=D.length;H<K;H++){let q=D[H],tt=_(q,O),_t=y%A,Q=_t%tt.boundary,St=_t+Q;y+=Q,St!==0&&A-St<tt.storage&&(y+=A-St),H===0&&(G=y),y+=tt.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let M=y%A;return M>0&&(y+=A-M),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function bv(){return Ci===null&&(Ci=new Gs(Sv,16,16,Ss,fi),Ci.name="DFG_LUT",Ci.minFilter=sn,Ci.magFilter=sn,Ci.wrapS=Mi,Ci.wrapT=Mi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Ec=class{constructor(t={}){let{canvas:e=Kd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,p=new Set([Gl,Vl,zl]),g=new Set([Tn,ui,Dr,Ys,Ol,Bl]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,x=[],T=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,U=null,D=null,O=null,G=null;this._outputColorSpace=Nn;let Y=0,H=0,K=null,q=-1,tt=null,_t=new de,Q=new de,St=null,X=new Ct(0),dt=0,wt=e.width,Dt=e.height,vt=1,Wt=null,Ue=null,Ot=new de(0,0,wt,Dt),ue=new de(0,0,wt,Dt),ve=!1,ne=new fs,en=new xl,Ee=!1,Hn=!1,ye=new jt,ni=new P,nn=new de,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function Xn(){return K===null?vt:1}let F=i;function qn(w,N){return e.getContext(w,N)}let Me,Se,lt,Ve,Bt,Ht,E,S,k,nt,j,ot,ct,Z,J,at,Tt,I,$,it,rt,pt,gt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let N="webgl2";if(F=qn(N,w),F===null)throw qn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(w){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+w.message),w}function kt(){Me=new N1(F),Me.init(),rt=new gv(F,Me),Se=new b1(F,Me,t,rt),lt=new pv(F,Me),Se.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),D=F.createFramebuffer(),O=F.createFramebuffer(),G=F.createFramebuffer(),Ve=new O1(F),Bt=new tv,Ht=new mv(F,Me,lt,Bt,Se,rt,Ve),E=new D1(R),S=new F0(F),pt=new M1(F,S),k=new U1(F,S,Ve,pt),nt=new k1(F,k,S,pt,Ve),I=new B1(F,Se,Ht),J=new w1(Bt),j=new K_(R,E,Me,Se,pt,J),ot=new yv(R,Bt),ct=new nv,Z=new lv(Me),Tt=new y1(R,E,lt,nt,m,l),at=new dv(R,nt,Se),gt=new Mv(F,Ve,Se,lt),$=new S1(F,Me,Ve),it=new F1(F,Me,Ve),Ve.programs=j.programs,R.capabilities=Se,R.extensions=Me,R.properties=Bt,R.renderLists=ct,R.shadowMap=at,R.state=lt,R.info=Ve}_!==Tn&&(C=new V1(_,e.width,e.height,a,s,r));let st=new Ru(R,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w===void 0||w===vt||(vt=w,this.setSize(wt,Dt,!1))},this.getSize=function(w){return w.set(wt,Dt)},this.setSize=function(w,N,W=!0){if(st.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=w,Dt=N,e.width=Math.floor(w*vt),e.height=Math.floor(N*vt),W===!0&&(e.style.width=w+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(wt*vt,Dt*vt).floor()},this.setDrawingBufferSize=function(w,N,W){wt=w,Dt=N,vt=W,e.width=Math.floor(w*W),e.height=Math.floor(N*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===Tn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(_t)},this.getViewport=function(w){return w.copy(Ot)},this.setViewport=function(w,N,W,z){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,N,W,z),lt.viewport(_t.copy(Ot).multiplyScalar(Xn()).round())},this.getScissor=function(w){return w.copy(ue)},this.setScissor=function(w,N,W,z){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,N,W,z),lt.scissor(Q.copy(ue).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(w){lt.setScissorTest(ve=w)},this.setOpaqueSort=function(w){Wt=w},this.setTransparentSort=function(w){Ue=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,W=!0){let z=0;if(w){let V=!1;if(K!==null){let ht=K.texture.format;V=p.has(ht)}if(V){let ht=K.texture.type,At=g.has(ht),ut=Tt.getClearColor(),Mt=Tt.getClearAlpha(),Nt=ut.r,zt=ut.g,ie=ut.b;At?(v[0]=Nt,v[1]=zt,v[2]=ie,v[3]=Mt,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Nt,b[1]=zt,b[2]=ie,b[3]=Mt,F.clearBufferiv(F.COLOR,0,b))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),C!==null&&C.dispose(),Tt.dispose(),ct.dispose(),Z.dispose(),Ht.dispose(),Bt.dispose(),E.dispose(),nt.dispose(),k.dispose(),pt.dispose(),gt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",Df),st.removeEventListener("sessionend",Nf),Ns.stop()};function Xt(w){w.preventDefault(),au("WebGLRenderer: Context Lost."),L=!0}function Pt(){au("WebGLRenderer: Context Restored."),L=!1;let w=Ve.autoReset,N=at.enabled,W=at.autoUpdate,z=at.needsUpdate,V=at.type;kt(),Ve.autoReset=w,at.enabled=N,at.autoUpdate=W,at.needsUpdate=z,at.type=V}function xt(w){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let N=w.target;N.removeEventListener("dispose",Yt),Fe(N)}function Fe(w){ii(w),Bt.remove(w)}function ii(w){let N=Bt.get(w).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,W,z,V,ht){N===null&&(N=Pn);let At=V.isMesh&&V.matrixWorld.determinantAffine()<0,ut=Xm(w,N,W,z,V);lt.setMaterial(z,At);let Mt=W.index,Nt=1;if(z.wireframe===!0){if(Mt=k.getWireframeAttribute(W),Mt===void 0)return;Nt=2}let zt=W.drawRange,ie=W.attributes.position,Rt=zt.start*Nt,Qt=(zt.start+zt.count)*Nt;ht!==null&&(Rt=Math.max(Rt,ht.start*Nt),Qt=Math.min(Qt,(ht.start+ht.count)*Nt)),Mt!==null?(Rt=Math.max(Rt,0),Qt=Math.min(Qt,Mt.count)):ie!=null&&(Rt=Math.max(Rt,0),Qt=Math.min(Qt,ie.count));let Re=Qt-Rt;if(Re<0||Re===1/0)return;pt.setup(V,z,ut,W,Mt);let me,pe=$;if(Mt!==null&&(me=S.get(Mt),pe=it,pe.setIndex(me)),V.isMesh)z.wireframe===!0?(lt.setLineWidth(z.wireframeLinewidth*Xn()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(V.isLine){let un=z.linewidth;un===void 0&&(un=1),lt.setLineWidth(un*Xn()),V.isLineSegments?pe.setMode(F.LINES):V.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else V.isPoints?pe.setMode(F.POINTS):V.isSprite&&pe.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))pe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let un=V._multiDrawStarts,Et=V._multiDrawCounts,vn=V._multiDrawCount,ce=Mt?S.get(Mt).bytesPerElement:1,Us=Bt.get(z).currentProgram.getUniforms();for(let fn=0;fn<vn;fn++)Us.setValue(F,"_gl_DrawID",fn),pe.render(un[fn]/ce,Et[fn])}else if(V.isInstancedMesh)pe.renderInstances(Rt,Re,V.count);else if(W.isInstancedBufferGeometry){let un=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,un);pe.renderInstances(Rt,Re,Et)}else pe.render(Rt,Re)};function Lf(w,N,W,z){U!==null&&w.isNodeMaterial&&U.setObject(z,w),Ee===!0&&J.setState(w,W,!1),w.transparent===!0&&w.side===Jn&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,ro(w,N,z),w.side=vs,w.needsUpdate=!0,ro(w,N,z),w.side=Jn):ro(w,N,z)}this.compile=function(w,N,W=null){W===null&&(W=w),U!==null&&U.renderStart(w,N,W),M=Z.get(W),M.init(N),T.push(M),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),w!==W&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Hn=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,Hn),Ee===!0&&J.setGlobalState(this.clippingPlanes,N),U!==null&&at.render(M.state.shadowsArray,W,N);let z=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ht=V.material;if(ht)if(Array.isArray(ht))for(let At=0;At<ht.length;At++){let ut=ht[At];Lf(ut,W,N,V),z.add(ut)}else Lf(ht,W,N,V),z.add(ht)}),M=T.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(w,N,W=null){let z=this.compile(w,N,W);return new Promise(V=>{function ht(){if(z.forEach(function(At){let Mt=Bt.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&z.delete(At)}),z.size===0){V(w);return}setTimeout(ht,10)}Me.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ih=null;function Hm(w){ih&&ih(w)}function Df(){Ns.stop()}function Nf(){Ns.start()}let Ns=new Ep;Ns.setAnimationLoop(Hm),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(w){ih=w,st.setAnimationLoop(w),w===null?Ns.stop():Ns.start()},st.addEventListener("sessionstart",Df),st.addEventListener("sessionend",Nf),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(w,N);let W=st.enabled===!0&&st.isPresenting===!0,z=C!==null&&(K===null||W)&&C.begin(R,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,K),M=Z.get(w,T.length),M.init(N),M.state.textureUnits=Ht.getTextureUnits(),T.push(M),ye.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?en.setFromArrayCamera(N):ne.setFromProjectionMatrix(ye,$n,N.reversedDepth),Hn=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,Hn),A=ct.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&sh(At,N,-1/0,R.sortObjects)}sh(w,N,0,R.sortObjects),A.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(Wt,Ue),Wn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Wn&&Tt.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&J.beginShadows();let V=M.state.shadowsArray;if(at.render(V,w,N),Ee===!0&&J.endShadows(),(z&&C.hasRenderPass())===!1){let At=A.opaque,ut=A.transmissive;if(M.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(ut.length>0)for(let Nt=0,zt=Mt.length;Nt<zt;Nt++){let ie=Mt[Nt];Ff(At,ut,w,ie)}Wn&&Tt.render(w);for(let Nt=0,zt=Mt.length;Nt<zt;Nt++){let ie=Mt[Nt];Uf(A,w,ie,ie.viewport)}}else ut.length>0&&Ff(At,ut,w,N),Wn&&Tt.render(w),Uf(A,w,N)}K!==null&&H===0&&(Ht.updateMultisampleRenderTarget(K),Ht.updateRenderTargetMipmap(K)),z&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),pt.resetDefaultState(),q=-1,tt=null,T.pop(),T.length>0?(M=T[T.length-1],Ht.setTextureUnits(M.state.textureUnits),Ee===!0&&J.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,U!==null&&U.renderEnd()};function sh(w,N,W,z){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let At=N.isArrayCamera?en:ne;if(!w.frustumCulled||w.intersectsFrustum(At)){z&&nn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let ut=nt.update(w),Mt=w.material;Mt.visible&&A.push(w,ut,Mt,W,nn.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let At=N.isArrayCamera?en:ne;if(!w.frustumCulled||w.intersectsFrustum(At)){let ut=nt.update(w),Mt=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),nn.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),nn.copy(ut.boundingSphere.center)),nn.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(Mt)){let Nt=ut.groups;for(let zt=0,ie=Nt.length;zt<ie;zt++){let Rt=Nt[zt],Qt=Mt[Rt.materialIndex];Qt&&Qt.visible&&A.push(w,ut,Qt,W,nn.z,Rt,N)}}else Mt.visible&&A.push(w,ut,Mt,W,nn.z,null,N)}}}let ht=w.children;for(let At=0,ut=ht.length;At<ut;At++)sh(ht[At],N,W,z)}function Uf(w,N,W,z){let{opaque:V,transmissive:ht,transparent:At}=w;M.setupLightsView(W),Ee===!0&&J.setGlobalState(R.clippingPlanes,W),z&&lt.viewport(_t.copy(z)),V.length>0&&Ra(V,N,W),ht.length>0&&Ra(ht,N,W),At.length>0&&Ra(At,N,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ff(w,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Rt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new Un(1,1,{generateMipmaps:!0,type:Rt?fi:Tn,minFilter:$i,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let ht=M.state.transmissionRenderTarget[z.id],At=z.viewport||_t;ht.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(X),dt=R.getClearAlpha(),dt<1&&R.setClearColor(16777215,.5),R.clear(),Wn&&Tt.render(W);let zt=R.toneMapping;R.toneMapping=Ei;let ie=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),Ee===!0&&J.setGlobalState(R.clippingPlanes,z),Ra(w,W,z),Ht.updateMultisampleRenderTarget(ht),Ht.updateRenderTargetMipmap(ht),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Qt=0,Re=N.length;Qt<Re;Qt++){let me=N[Qt],{object:pe,geometry:un,material:Et,group:vn}=me;if(Et.side===Jn&&pe.layers.test(z.layers)){let ce=Et.side;Et.side=on,Et.needsUpdate=!0,Of(pe,W,z,un,Et,vn),Et.side=ce,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(Ht.updateMultisampleRenderTarget(ht),Ht.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,Mt,Nt),R.setClearColor(X,dt),ie!==void 0&&(z.viewport=ie),R.toneMapping=zt}function Ra(w,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ht=w.length;V<ht;V++){let At=w[V],{object:ut,geometry:Mt,group:Nt}=At,zt=At.material;zt.allowOverride===!0&&z!==null&&(zt=z),ut.layers.test(W.layers)&&Of(ut,N,W,Mt,zt,Nt)}}function Of(w,N,W,z,V,ht){U!==null&&V.isNodeMaterial&&U.setObject(w,V),w.onBeforeRender(R,N,W,z,V,ht),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,N,W,z,w,ht),V.transparent===!0&&V.side===Jn&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,R.renderBufferDirect(W,N,z,V,w,ht),V.side=vs,V.needsUpdate=!0,R.renderBufferDirect(W,N,z,V,w,ht),V.side=Jn):R.renderBufferDirect(W,N,z,V,w,ht),w.onAfterRender(R,N,W,z,V,ht)}function Bf(w){let N=0;for(let W of w)W.texture!==null&&N++;return N}function ro(w,N,W){N.isScene!==!0&&(N=Pn);let z=Bt.get(w),V=M.state.lights,ht=M.state.shadowsArray,At=V.state.version,ut=j.getParameters(w,V.state,ht,N,W,M.state.lightProbeGridArray),Mt=j.getProgramCacheKey(ut),Nt=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=E.get(w.envMap||z.environment,zt),z.envMapRotation=z.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Yt),Nt=new Map,z.programs=Nt,z.programVariants=new Map);let ie=Nt.get(Mt);if(ie!==void 0){if(z.currentProgram===ie&&z.lightsStateVersion===At)return zf(w,ut),ie}else ut.uniforms=j.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,W,ut),w.onBeforeCompile(ut,R),ie=j.acquireProgram(ut,Mt),Nt.set(Mt,ie),z.uniforms=ut.uniforms;let Rt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=J.uniform),zf(w,ut),z.needsLights=Ym(w),z.lightsStateVersion=At,z.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.sunLights.value=V.state.sun,Rt.sunLightShadows.value=V.state.sunShadow,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.sunShadowMatrix.value=V.state.sunShadowMatrix,Rt.sunShadowCascade.value=V.state.sunShadowCascade,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Bf(M.state.lightProbeGridArray),z.currentProgram=ie,z.uniformsList=null,ie}function Wm(w,N,W,z,V){let ht=Bt.get(w),At=ht.currentProgram.id+","+z+","+V,ut=ht.programVariants.get(At);return ut===void 0?(ut=ro(w,N,W),ht.programVariants.set(At,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=z,ht.toneMapping=V),ut}function kf(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function zf(w,N){let W=Bt.get(w);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Xm(w,N,W,z,V){N.isScene!==!0&&(N=Pn),Ht.resetTextureUnits();let ht=N.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ut=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:se.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Nt=E.get(z.envMap||At,Mt),zt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ie=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,Re=!!W.morphAttributes.color,me=Ei;z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(me=R.toneMapping);let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,un=pe!==void 0?pe.length:0,Et=Bt.get(z),vn=M.state.lights;if(Ee===!0&&(Hn===!0||w!==tt)){let xe=w===tt&&z.id===q;J.setState(z,w,xe)}let ce=!1,Us=!1;z.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==vn.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==Nt||z.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==ie||Et.morphTargets!==Rt||Et.morphNormals!==Qt||Et.morphColors!==Re||Et.morphTargetsCount!==un||Et.numLightProbeGrids!==Bf(M.state.lightProbeGridArray)?ce=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==me)&&(Us=!0):(ce=!0,Et.__version=z.version);let fn=Et.currentProgram;(ce===!0||Us===!0)&&(fn=Us===!0?Wm(z,N,V,ut,me):ro(z,N,V),U&&z.isNodeMaterial&&U.onUpdateProgram(z,fn,Et));let Ca=!1,ss=!1,Fs=!1,ae=fn.getUniforms(),$e=Et.uniforms;if(lt.useProgram(fn.program)&&(Ca=!0,ss=!0,Fs=!0),z.id!==q&&(q=z.id,ss=!0),Ca||tt!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ae.setValue(F,"projectionMatrix",w.projectionMatrix),ae.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ge=ae.map.cameraPosition;Ge!==void 0&&Ge.setValue(F,ni.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&ae.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ae.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,ss=!0,Fs=!0)}if(Et.needsLights&&(vn.state.sunShadowMap.length>0&&ae.setValue(F,"sunShadowMap",vn.state.sunShadowMap,Ht),vn.state.directionalShadowMap.length>0&&ae.setValue(F,"directionalShadowMap",vn.state.directionalShadowMap,Ht),vn.state.spotShadowMap.length>0&&ae.setValue(F,"spotShadowMap",vn.state.spotShadowMap,Ht),vn.state.pointShadowMap.length>0&&ae.setValue(F,"pointShadowMap",vn.state.pointShadowMap,Ht)),V.isSkinnedMesh){ae.setOptional(F,V,"bindMatrix"),ae.setOptional(F,V,"bindMatrixInverse");let xe=V.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ae.setValue(F,"boneTexture",xe.boneTexture,Ht))}V.isBatchedMesh&&(ae.setOptional(F,V,"batchingTexture"),ae.setValue(F,"batchingTexture",V._matricesTexture,Ht),ae.setOptional(F,V,"batchingIdTexture"),ae.setValue(F,"batchingIdTexture",V._indirectTexture,Ht),ae.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ae.setValue(F,"batchingColorTexture",V._colorsTexture,Ht));let si=W.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&I.update(V,W,fn),(ss||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,ae.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&($e.envMapIntensity.value=N.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=bv()),ss){if(ae.setValue(F,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&qm($e,Fs),ht&&z.fog===!0&&ot.refreshFogUniforms($e,ht),ot.refreshMaterialUniforms($e,z,vt,Dt,M.state.transmissionRenderTarget[w.id]),Et.needsLights&&Et.numLightProbeGrids>0){let xe=y,Ge=0;for(let _i of M.state.lightProbeGridArray)_i.texture!==null&&(xe.textures[Ge]=_i.texture,xe.min[Ge]=_i.boundingBox.min,xe.max[Ge]=_i.boundingBox.max,xe.resolution[Ge]=_i.resolution,xe.intensity[Ge]=_i.intensity,Ge++);for(let _i in xe)xe[_i].length=Ge;$e.probesSH.value=xe.textures,$e.probesMin.value=xe.min,$e.probesMax.value=xe.max,$e.probesResolution.value=xe.resolution,$e.probesIntensity.value=xe.intensity}Ur.upload(F,kf(Et),$e,Ht)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ur.upload(F,kf(Et),$e,Ht),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ae.setValue(F,"center",V.center),ae.setValue(F,"modelViewMatrix",V.modelViewMatrix),ae.setValue(F,"normalMatrix",V.normalMatrix),ae.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let xe=z.uniformsGroups;for(let Ge=0,_i=xe.length;Ge<_i;Ge++){let Gf=xe[Ge];gt.update(Gf,fn),gt.bind(Gf,fn)}}return fn}function qm(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Ym(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,N,W){let z=Bt.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=N,Bt.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let W=Bt.get(w);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,W=0){K=w,Y=N,H=W;let z=null,V=!1,ht=!1;if(w){let ut=Bt.get(w);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),_t.copy(w.viewport),Q.copy(w.scissor),St=w.scissorTest,lt.viewport(_t),lt.scissor(Q),lt.setScissorTest(St),q=-1;return}else if(ut.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(ut.__hasExternalTextures)Ht.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let zt=w.depthTexture;if(ut.__boundDepthTexture!==zt){if(zt!==null&&Bt.has(zt)&&(w.width!==zt.image.width||w.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}let Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ht=!0);let Nt=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?z=Nt[N][W]:z=Nt[N],V=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?z=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[W]:z=Nt,_t.copy(w.viewport),Q.copy(w.scissor),St=w.scissorTest}else _t.copy(Ot).multiplyScalar(vt).round(),Q.copy(ue).multiplyScalar(vt).round(),St=ve;if(W!==0&&(z=D),lt.bindFramebuffer(F.FRAMEBUFFER,z)&&lt.drawBuffers(w,z),lt.viewport(_t),lt.scissor(Q),lt.setScissorTest(St),V){let ut=Bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,W)}else if(ht){let ut=N;for(let Mt=0;Mt<w.textures.length;Mt++){let Nt=Bt.get(w.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,Nt.__webglTexture,W,ut)}}else if(w!==null&&W!==0){let ut=Bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,W)}q=-1};function Vf(w){let N=Bt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Se.textureFormatReadable(w.format),N.__typeReadable=Se.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,W,z,V,ht,At,ut=0){if(!(w&&w.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Nt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);try{let zt=w.textures[ut],ie=zt.format,Rt=zt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Qt=Vf(zt);if(Qt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-z&&W>=0&&W<=w.height-V&&F.readPixels(N,W,z,V,rt.convert(ie),rt.convert(Rt),ht)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(w,N,W,z,V,ht,At,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=w.width-z&&W>=0&&W<=w.height-V){let Nt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);let zt=w.textures[ut],ie=zt.format,Rt=zt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Qt=Vf(zt);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Re),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(N,W,z,V,rt.convert(ie),rt.convert(Rt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,Nt);let me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ep(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Re),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Re),F.deleteSync(me),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,W=0){let z=Math.pow(2,-W),V=Math.floor(w.image.width*z),ht=Math.floor(w.image.height*z),At=N!==null?N.x:0,ut=N!==null?N.y:0;Ht.setTexture2D(w,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,At,ut,V,ht),lt.unbindTexture()},this.copyTextureToTexture=function(w,N,W=null,z=null,V=0,ht=0){let At,ut,Mt,Nt,zt,ie,Rt,Qt,Re,me=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(W!==null)At=W.max.x-W.min.x,ut=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,zt=W.min.y,ie=W.isBox3?W.min.z:0;else{let ae=Math.pow(2,-V);At=Math.floor(w.width*ae),ut=Math.floor(w.height*ae),w.isDataArrayTexture?Mt=me.depth:w.isData3DTexture?Mt=Math.floor(me.depth*ae):Mt=1,Nt=0,zt=0,ie=0}z!==null?(Rt=z.x,Qt=z.y,Re=z.z):(Rt=0,Qt=0,Re=0);let pe=rt.convert(N.format),un=rt.convert(N.type),Et;N.isData3DTexture?(Ht.setTexture3D(N,0),Et=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),Et=F.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),Et=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let vn=lt.getParameter(F.UNPACK_ROW_LENGTH),ce=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),Us=lt.getParameter(F.UNPACK_SKIP_PIXELS),fn=lt.getParameter(F.UNPACK_SKIP_ROWS),Ca=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Nt),lt.pixelStorei(F.UNPACK_SKIP_ROWS,zt),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,ie);let ss=w.isDataArrayTexture||w.isData3DTexture,Fs=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ae=Bt.get(w),$e=Bt.get(N),si=Bt.get(ae.__renderTarget),xe=Bt.get($e.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,si.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ge=0;Ge<Mt;Ge++)ss&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,V,ie+Ge),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,ht,Re+Ge)),F.blitFramebuffer(Nt,zt,Nt+At,zt+ut,Rt,Qt,Rt+At,Qt+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Bt.has(w)){let ae=Bt.get(w),$e=Bt.get(N);lt.bindFramebuffer(F.READ_FRAMEBUFFER,O),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let si=0;si<Mt;si++)ss?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ae.__webglTexture,V,ie+si):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ae.__webglTexture,V),Fs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,ht,Re+si):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,ht),V!==0?F.blitFramebuffer(Nt,zt,Nt+At,zt+ut,Rt,Qt,Rt+At,Qt+ut,F.COLOR_BUFFER_BIT,F.NEAREST):Fs?F.copyTexSubImage3D(Et,ht,Rt,Qt,Re+si,Nt,zt,At,ut):F.copyTexSubImage2D(Et,ht,Rt,Qt,Nt,zt,At,ut);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Fs?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Et,ht,Rt,Qt,Re,At,ut,Mt,pe,un,me.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,ht,Rt,Qt,Re,me.width,me.height,Mt,pe,me.data):F.texSubImage3D(Et,ht,Rt,Qt,Re,At,ut,Mt,pe,un,me):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ht,Rt,Qt,At,ut,pe,un,me.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ht,Rt,Qt,me.width,me.height,pe,me.data):F.texSubImage2D(F.TEXTURE_2D,ht,Rt,Qt,At,ut,pe,un,me);lt.pixelStorei(F.UNPACK_ROW_LENGTH,vn),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Us),lt.pixelStorei(F.UNPACK_SKIP_ROWS,fn),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ca),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){Y=0,H=0,K=null,lt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Pi=Math.PI*2,Vp={wood:0,clay:1,stone:2,metal:3,crystal:4,cloth:5,lamp:6,thatch:7};function bs(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Zs=class{constructor(){this.p=[],this.n=[],this.b=[],this.x=[]}tri(t,e,i,s,r=[0,1,0,0]){if(!s){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];s=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]]}let o=Math.hypot(...s)||1;for(let a of[t,e,i])this.p.push(a[0],a[1],a[2]),this.b.push(a[3]||0,a[4]||0,a[5]||0),this.n.push(s[0]/o,s[1]/o,s[2]/o),this.x.push(...r)}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}geo(){let t=new Ie,e=(i,s,r)=>t.setAttribute(i,new $t(s,r));return e("position",this.p,3),e("normal",this.n,3),e("aB",this.b,3),e("aX",this.x,4),t}};function Iu(n){let t=new Zs,e=[n,1,0,0],i=[n,1.22,0,0],s=.5,r=(o,a)=>[o[0]*s,o[1]*s,o[2]*s,...[0,1,2].map(l=>l===a?0:-o[l])];for(let o=0;o<3;o++)for(let a of[-1,1]){let l=(o+1)%3,c=(o+2)%3,h=(d,m)=>{let _=[0,0,0];return _[o]=a,_[l]=d,_[c]=m,r(_,o)},f=[0,0,0];f[o]=a;let u=[h(-1,-1),h(1,-1),h(1,1),h(-1,1)];a<0&&u.reverse(),t.quad(...u,f,e);for(let d of[-1,1]){let m=(g,v)=>{let b=[0,0,0];return b[o]=a,b[l]=d,b[c]=g,r(b,v)},_=[0,0,0];_[o]=a,_[l]=d;let p=[m(-1,o),m(-1,l),m(1,l),m(1,o)];a*d<0&&p.reverse(),t.quad(...p,_,i)}}for(let o of[-1,1])for(let a of[-1,1])for(let l of[-1,1]){let c=[o,a,l],h=[r(c,0),r(c,1),r(c,2)];o*a*l<0&&h.reverse(),t.tri(...h,c,i)}return t.geo()}function di(n,t,{smooth:e=!1,off:i=0,wob:s=0,seed:r=3}={}){let o=new Zs,a=bs(r),l=Array.from({length:t},()=>1+(a()-.5)*s),c=(h,f)=>{let u=(f+i)/t*Pi,d=n[h][0]*l[f%t];return[Math.sin(u)*d,n[h][1],Math.cos(u)*d]};for(let h=0;h<n.length-1;h++)for(let f=0;f<t;f++){let u=c(h,f),d=c(h,f+1),m=c(h+1,f+1),_=c(h+1,f),p=[0,n[h][2]??1,n[h][3]||0,0];n[h][0]>1e-4&&o.tri(u,d,m,null,p),n[h+1][0]>1e-4&&o.tri(u,m,_,null,p)}return o.geo()}function Bp(n,t=.24){let e=new ds(.5,1),i=e.attributes.position,s=bs(n),r={},o=new Zs,a=[];for(let l=0;l<i.count;l++){let c=[i.getX(l),i.getY(l),i.getZ(l)].map(f=>f.toFixed(2)).join(),h=r[c]||(r[c]=1-s()*t);a.push([i.getX(l)*h,i.getY(l)*h,i.getZ(l)*h])}for(let l=0;l<a.length;l+=3)o.tri(a[l],a[l+1],a[l+2]);return o.geo()}function wv(){let n=new Zs,t=7;for(let e=0;e<t;e++){let i=e/t-.5,s=(e+1)/t-.5,r=[0,1,0,1];for(let o of[1,-1]){let a=[[i,-.5,0],[s,-.5,0],[s,.5,0],[i,.5,0]];o<0&&a.reverse(),n.quad(...a,[0,0,o],r)}}return n.geo()}var Gp={box:()=>Iu(.016),block:()=>Iu(.05),log:()=>di([[0,-.5,1.45],[.44,-.5,1.3],[.5,-.485],[.5,.485],[.44,.5,1.3],[0,.5]].map((n,t)=>t===3?[.5,.485,1.3]:n),10,{wob:.07}),stake:()=>di([[0,-.5,1.3],[.5,-.5],[.48,.34,1.45],[0,.5]],9,{wob:.08}),barrel:()=>di([[0,-.5,.8],[.4,-.5],[.47,-.27,.45],[.49,-.2],[.5,0],[.49,.2,.45],[.47,.27],[.4,.5,.55],[.36,.5,.55],[.35,.46,1.15],[0,.46]],12),keg:()=>di([[0,-.5,.3],[.42,-.5,.3],[.47,-.34,.5],[.48,-.3,1.5,1],[.49,-.18,1.5,1],[.5,-.15,.55],[.5,.12,.5],[.49,.15,1.5,1],[.48,.27,1.5,1],[.46,.31,.45],[.4,.42,.3],[.12,.42,.3],[.1,.5,2.2,1],[0,.5]],12),jar:()=>di([[0,-.5,.8],[.26,-.5],[.43,-.26],[.5,0,1.18],[.46,.16,.8],[.36,.27],[.23,.36],[.25,.46,1.2],[.29,.5,.5],[.19,.46,.3],[0,.3]],13),cone:()=>di([[0,-.5,.7],[.5,-.5],[.48,-.42],[.02,.5],[0,.5]],10,{wob:.03}),dome:()=>di([[0,-.5,.8],[.5,-.5],[.49,-.2],[.43,.12],[.31,.35],[.15,.47],[0,.5]],14),drum:()=>di([[0,-.5,.8],[.5,-.5,1.2],[.5,-.4,.7],[.47,-.38],[.47,.38,.7],[.5,.4,1.2],[.5,.5,1.1],[0,.5]],18),hex:()=>di([[0,-.5,.85],[.54,-.5],[.577,-.42],[.577,.4,1.2],[.53,.5],[0,.5]],6,{off:.5}),crystal:()=>di([[0,-.5,.8],[.3,-.44,.8],[.5,.1,1.1],[.36,.3,1.35],[0,.5]],6,{wob:.22}),stone:()=>Bp(5),lamp:()=>di([[0,-.5,.25],[.42,-.5,.25],[.42,-.4,.25],[.34,-.38,1.5,1],[.4,.1,1.5,1],[.34,.24,.25],[.5,.26,.25],[.12,.46,.25],[.1,.5,.25],[0,.5]],8),flag:wv,shard:()=>Bp(11,.5),splint:()=>{let n=new Zs,t=[-.5,-.42,-.4],e=[.5,-.5,-.3],i=[.35,-.3,.5],s=[-.4,.5,.1],r=[.3,.42,-.05];return n.tri(t,i,e),n.tri(t,e,r),n.tri(t,r,s),n.tri(e,i,r),n.tri(i,t,s),n.tri(i,s,r),n.geo()}};function Hp(n=256){let t=bs(77),e=new Uint8Array(n*n*4),i=d=>{let m=Float32Array.from({length:d*d},()=>t());return(_,p)=>{_*=d,p*=d;let g=Math.floor(_),v=Math.floor(p),b=_-g,y=p-v;b=b*b*(3-2*b),y=y*y*(3-2*y);let A=(M,x)=>m[(x%d+d)%d*d+(M%d+d)%d];return(A(g,v)*(1-b)+A(g+1,v)*b)*(1-y)+(A(g,v+1)*(1-b)+A(g+1,v+1)*b)*y}},s=i(4),r=i(8),o=i(16),a=i(32),l=i(64),c=i(128),h=5,f=Array.from({length:h*h},()=>[t(),t()]);for(let d=0;d<n;d++)for(let m=0;m<n;m++){let _=m/n,p=d/n,g=(d*n+m)*4,v=s(_,p)*.09,b=.55*l(_*.125,p+v)+.3*c(_*.125+.3,p+v)+.25*o(_*.25,p+v),y=.4*r(_,p)+.3*a(_,p)+.35*c(_,p),A=9,M=9,x=_*h+(o(_,p)-.5)*.42,T=p*h+(o(p,_)-.5)*.42,C=Math.floor(x),R=Math.floor(T);for(let L=-1;L<2;L++)for(let U=-1;U<2;U++){let D=f[(R+L+h)%h*h+(C+U+h)%h],O=Math.hypot(C+U+D[0]-x,R+L+D[1]-T);O<A?(M=A,A=O):O<M&&(M=O)}e[g]=b/1.1*255,e[g+1]=y/1.05*255,e[g+2]=Math.min(1,(M-A)*1.6)*255,e[g+3]=(.6*s(_+.2,p)+.4*r(p,_))*255}let u=new Gs(e,n,n,Bn);return u.wrapS=u.wrapT=Mr,u.magFilter=sn,u.minFilter=$i,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}var fe={uTime:{value:0},uDet:{value:null},uSkyT:{value:new Ct},uSkyH:{value:new Ct},uGrd:{value:new Ct},uSunV:{value:new P},uSunC:{value:new Ct},uPulse:{value:0},uHot:{value:new Ct(16752688)},uGlow:{value:1},uWind:{value:1},uPaint:{value:new de(0,0,0,0)},uGilt:{value:0}},Wp=`
vec3 oVd = normalize(vViewPosition); float oNv = saturate(dot(normal, oVd));
vec3 oRf = reflect(-oVd, normal); vec3 oRw = (vec4(oRf, 0.) * viewMatrix).xyz;
vec3 oEnv = mix(uGrd, mix(uSkyH, uSkyT, saturate(oRw.y * 1.3)), smoothstep(-.25, .15, oRw.y));
float oSp = pow(saturate(dot(oRf, uSunV)), 26.);`;function Xp(){let n=new Cr({color:16777215});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,fe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * .24, vec3(1.), cry * .75), cr);`).replace("#include <opaque_fragment>",Wp+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .42 + base * oEnv * 1.25 + uSunC * oSp * (.55 + base) * .8, met);
outgoingLight = mix(outgoingLight, outgoingLight * .5 + base * (.2 + .5 * uGlow) + oEnv * pow(1. - oNv, 2.2) * .8 + uSunC * oSp * .7, cry);
outgoingLight += oEnv * pow(1. - oNv, 4.) * .16 * (1. - cry - met);
outgoingLight = mix(outgoingLight, base * (1.5 + .25 * sin(uTime * 3. + vA.z * 40.)) * mix(1., 2., uGlow), vX.z * step(5.5, M));
outgoingLight += uHot * vA.y * (.16 + .3 * uPulse) * (.6 + .9 * pow(1. - oNv, 1.5)) + base * uHot * vA.y * .4;
#include <opaque_fragment>`)},n}function jo(n,t){let e=new Cr({vertexColors:!0});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,fe),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aM; varying vec3 vM; uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM = aM;`+(n?`
vec3 oO = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.)).xyz; float oW = sin(uTime * 1.7 + oO.x * .7 + oO.z * .5) + .5 * sin(uTime * 3.1 + oO.x * 1.9);
transformed.x += oW * aM.z * .05 * uWind; transformed.z += oW * aM.z * .025 * uWind;`:"")),t&&(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uPaint; uniform float uGilt, uTime;`).replace("#include <color_fragment>",`#include <color_fragment>
float pl = dot(diffuseColor.rgb, vec3(.3, .55, .15)); vec3 pc = uGilt > 1.5 ? .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + uTime * .12 - vViewPosition.y * .35)) : uPaint.rgb;
diffuseColor.rgb = mix(diffuseColor.rgb, pc * (.25 + pl * 1.7), uPaint.a * (1. - vM.y));`)),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkyT, uSkyH, uGrd, uSunV, uSunC; varying vec3 vM;`).replace("#include <opaque_fragment>",Wp+`
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .6 + (base + .05) * oEnv * 1.35 + uSunC * oSp * (.5 + base) * .9, ${t?"max(vM.x, uPaint.a * min(uGilt, 1.) * .8)":"vM.x"});
outgoingLight += oEnv * pow(1. - oNv, 4.) * .14 * (1. - vM.x);
outgoingLight = mix(outgoingLight, base * 1.7, vM.y);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"model"+(n?1:0)+(t?1:0),e}var kr=n=>new P(n[0],n[1],n[2]),kp=new P(0,1,0),Be=class{constructor(t=1){this.p=[],this.n=[],this.c=[],this.m=[],this.R=bs(t),this.M=new jt}put(t,e,i,s={}){t.index&&(t=t.toNonIndexed());let{metal:r=0,glow:o=0,wind:a=null,flat:l=!1,vary:c=.06,tint:h=null}=s;l&&(t=t.clone(),t.computeVertexNormals());let f=t.attributes.position,u=t.attributes.normal,d=new Gt().getNormalMatrix(e),m=new P,_=new P,p=new Ct(i),g=new Ct,v=e.determinant()<0;for(let b=0;b<f.count;b+=3){let y=1+(this.R()-.5)*c*2;for(let A of v?[0,2,1]:[0,1,2]){m.fromBufferAttribute(f,b+A);let M=m.y;m.applyMatrix4(e),_.fromBufferAttribute(u,b+A).applyMatrix3(d).normalize(),this.p.push(m.x,m.y,m.z),this.n.push(_.x,_.y,_.z),g.copy(p).multiplyScalar(y*(h?h(M):1)),this.c.push(g.r,g.g,g.b),this.m.push(r,o,a?a(m):0)}}return this}at(t,e=[1,1,1],i=[0,0,0]){return new jt().compose(kr(t),new Je().setFromEuler(new rn(...i)),kr(e))}box(t,e,i,s={}){let r=Math.min(.022,Math.min(...e)*.25);return this.put(zp(e,r),this.at(t,[1,1,1],s.r||[0,0,0]),i,s)}ball(t,e,i,s={}){return this.put(new Hs(.5,s.n||16,s.k||10),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,s)}rock(t,e,i,s={}){return this.put(new ds(.5,s.d??1),this.at(t,Array.isArray(e)?e:[e,e,e],s.r||[0,0,0]),i,{flat:!0,vary:.1,...s})}rod(t,e,i,s,r={}){let o=kr(t),a=kr(e),l=a.clone().sub(o),c=l.length(),h=r.top??i,f=new hi(h,i,c,r.n||12,1,!1);return this.put(f,new jt().compose(o.add(a).multiplyScalar(.5),new Je().setFromUnitVectors(kp,l.normalize()),new P(1,1,1)),s,r)}beam(t,e,i,s,r={}){let o=kr(t),a=kr(e),l=a.clone().sub(o),c=l.length();return this.put(zp([i,c,r.d||i],Math.min(.018,i*.2)),new jt().compose(o.add(a).multiplyScalar(.5),new Je().setFromUnitVectors(kp,l.normalize()),new P(1,1,1)),s,r)}ring(t,e,i,s,r={}){return this.put(new Ro(e,i,r.k||8,r.n||26),this.at(t,r.s||[1,1,1],r.r||[Math.PI/2,0,0]),s,r)}turn(t,e,i,s={}){return this.put(new ps(e.map(r=>new Ut(r[0],r[1])),s.n||18),this.at(t,s.s||[1,1,1],s.r||[0,0,0]),i,s)}wheel(t,e,i,s,r={}){this.ring(t,e,r.w||.045,s,{r:[0,Math.PI/2,0],s:[1,1,1.5],metal:r.metal||0}),this.ring(t,e+(r.w||.045)*.7,.018,7305852,{r:[0,Math.PI/2,0],s:[1,1,3.6],metal:1,k:5});for(let o=0;o<10;o++){let a=o/10*Pi;this.rod([t[0],t[1],t[2]],[t[0],t[1]+Math.cos(a)*e,t[2]+Math.sin(a)*e],.024,i,{n:6,top:.019})}this.rod([t[0]-.085,t[1],t[2]],[t[0]+.085,t[1],t[2]],.062,9214102,{metal:1})}geo(){let t=new Ie,e=(i,s,r)=>t.setAttribute(i,new $t(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aM",this.m,3),t}},Cu={};function zp(n,t){let e=n.map(o=>o.toFixed(3)).join()+t.toFixed(3);if(Cu[e])return Cu[e];let i=Iu(0),s=i.attributes.position,r=i.attributes.aB;for(let o=0;o<s.count;o++)s.setXYZ(o,s.getX(o)*n[0]+r.getX(o)*t,s.getY(o)*n[1]+r.getY(o)*t,s.getZ(o)*n[2]+r.getZ(o)*t);return Cu[e]=i}var Ou={};Hf(Ou,{ARC:()=>sm,BLAST:()=>Pu,BLOW:()=>tm,CURVE:()=>rm,FLIGHT:()=>om,GEARS:()=>Du,GOALS:()=>Pc,HALF:()=>Qp,HOPS:()=>Kp,HP:()=>$p,LAST:()=>Qo,LIMIT:()=>ws,POWER:()=>Yp,PTS:()=>Lu,SCALE:()=>jp,STAR:()=>sa,aabb:()=>zr,arc:()=>aa,cost:()=>Ko,falling:()=>Gr,first:()=>oa,flightTime:()=>Lc,force:()=>Li,forecast:()=>na,goalDone:()=>Fu,hit:()=>Jp,newBoard:()=>ta,nextTier:()=>Ji,parcel:()=>Zp,ranks:()=>Js,resistance:()=>Nu,reward:()=>ra,share:()=>ia,shoot:()=>ea,spread:()=>Ic,stars:()=>Uu,starsFor:()=>im,supports:()=>Vr,track:()=>An});var ws=6,Qo=12,Yp=[3,10,17,24,31,38,45,52,59,66,73,80],$p=[3,6,8,10,13],Lu=[1,2,3,4,5],Du=["\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F","\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438","\u0424\u043E\u043A\u0443\u0441","\u0425\u0432\u0438\u043B\u044F"],Li=(n,t)=>Yp[n-1]+t,Js=(n,t)=>n[t]||[0,0,0];function Ji(n){for(let t=1;t<12;t++)if(Math.min(...Js(n,t))<6)return t;return 12}function Ic(n,t,e=0){let i;return n===12?i=6:n<=6?i=Math.min(4,1+Math.floor((t-1)/5)):i={\u0424\u043E\u043A\u0443\u0441:3,\u0425\u0432\u0438\u043B\u044F:4,\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:5}[Du[n-1]],i+Math.floor(e/3)}var Tv={\u0425\u0432\u0438\u043B\u044F:[1,.84,.76,.63],\u0424\u043E\u043A\u0443\u0441:[1,1,.79],\u041F\u0435\u043B\u044E\u0441\u0442\u043A\u0438:[1,.72,.64,.52,.39]};function Zp(n,t,e,i=0){if(e===0)return t;let s=i*.03,r=o=>(o[e]??o[o.length-1]*.75)+s;return n===12?Math.max(1,Math.round(t*Math.min(1,r([1,.92,.85,.78,.68,.56])))):n<=6?Math.max(1,t-e*4+Math.floor(i/2)):Math.max(1,Math.round(t*Math.min(1,r(Tv[Du[n-1]]))))}var Ko=(n,t)=>Math.round(4+t*2+(n-1)*2.4);function Jp(n,t,e,i){if(n<=0||e<=0)return{hp:n,stage:0,points:0,style:""};let s=Math.max(0,n-e);if(s>0){let a=s*2>t;return{hp:s,stage:a?1:2,points:0,style:a?"\u0441\u043B\u0456\u0434":"\u0442\u0440\u0456\u0449\u0438\u043D\u0430"}}let r=Math.max(0,e-n),o=i>=3?r>=3?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0437\u0441\u0443\u0432":i===2?r>=2?"\u0440\u043E\u0437\u043A\u043E\u043B":"\u0437\u0441\u0443\u0432":r>=2?"\u0440\u043E\u0437\u0441\u0438\u043F":"\u0432\u0456\u0434\u0440\u0438\u0432";return{hp:0,stage:3,points:Lu[i],style:o}}var jp=[1,3.2,7.2,11.5,12,18,17,20,29,31,31,32,32,33,33],Nu=(n,t)=>Math.max(1,Math.round($p[n]*t)),Qp=.5,Kp=1,qp=.045;function zr(n){let[t,e,i]=n.r||[0,0,0],[s,r,o]=n.s.map(_=>_/2),a=Math.cos(t),l=Math.sin(t),c=Math.cos(e),h=Math.sin(e),f=Math.cos(i),u=Math.sin(i),d=[c*f,-c*u,h,a*u+l*h*f,a*f-l*h*u,-l*c,l*u-a*h*f,l*f+a*h*u,a*c],m=[0,1,2].map(_=>Math.abs(d[_*3])*s+Math.abs(d[_*3+1])*r+Math.abs(d[_*3+2])*o);return{min:n.p.map((_,p)=>_-m[p]),max:n.p.map((_,p)=>_+m[p]),m:d}}function Vr(n){let t=n.map(zr),e=n.length,i=n.map(()=>[]),s=n.map(()=>[]),r=t.map(c=>c.min[1]<.12);for(let c=0;c<e;c++)for(let h=c+1;h<e;h++){let f=t[c],u=t[h],d=!0;for(let x=0;x<3;x++)if(f.min[x]>u.max[x]+qp||u.min[x]>f.max[x]+qp){d=!1;break}if(!d)continue;let m=n[c].p[1]>n[h].p[1]?c:h,_=m===c?h:c,p=t[m],g=t[_],v=Math.max(p.min[0],g.min[0]),b=Math.min(p.max[0],g.max[0]),y=Math.max(p.min[2],g.min[2]),A=Math.min(p.max[2],g.max[2]);p.min[1]-g.max[1]>-.4*Math.min(p.max[1]-p.min[1],g.max[1]-g.min[1])&&b>v+.01&&A>y+.01&&i[m].push([_,v,b,y,A]),s[c].push(h),s[h].push(c)}let o={};n.forEach((c,h)=>{var f;c.arch&&(o[f=c.arch]||(o[f]=[])).push(h)});let a={};n.forEach((c,h)=>{var f;c.sec&&(a[f=c.sec]||(a[f]=[])).push(h)});let l=[];for(let c of Object.values(a)){let h=Math.max(...c.map(f=>t[f].max[1]));for(let f=.14;f<h-.5;f+=.16){let u=c.filter(m=>t[m].min[1]<f&&t[m].max[1]>f).map(m=>[m,(t[m].max[0]-t[m].min[0])*(t[m].max[2]-t[m].min[2])]),d=c.filter(m=>n[m].p[1]>f&&!u.some(_=>_[0]===m));u.length>1&&d.length&&l.push({at:u,up:d,sum:u.reduce((m,_)=>m+_[1],0)})}}return{box:t,below:i,side:s,ground:r,cuts:l,arches:Object.values(o),archOf:n.map(c=>c.arch||0),n:e,parts:n}}function Gr(n,t){let e=t.slice();for(let m of n.cuts){let _=0;for(let[p,g]of m.at)e[p]&&(_+=g);if(_<m.sum*Qp)for(let p of m.up)e[p]=!1}let{n:i,below:s,side:r,ground:o,arches:a,archOf:l,parts:c}=n,h=new Array(i).fill(9);for(let m=0;m<i;m++)e[m]&&o[m]&&(h[m]=0);let f=a.map(m=>m.every(_=>e[_])),u=!0;for(;u;){u=!1;for(let m=0;m<i;m++){if(!e[m]||h[m]===0)continue;let _=h[m],p=9e9,g=-9e9,v=9e9,b=-9e9,y=9;for(let[x,T,C,R,L]of s[m])e[x]&&h[x]<9&&(p=Math.min(p,T),g=Math.max(g,C),v=Math.min(v,R),b=Math.max(b,L),y=Math.min(y,h[x]));let A=c[m].p;y<9&&A[0]>p-.04&&A[0]<g+.04&&A[2]>v-.04&&A[2]<b+.04&&(_=Math.min(_,y));let M=c[m].tie;if(!l[m])for(let x of r[m])e[x]&&h[x]<(M?9:Kp)&&(_=Math.min(_,h[x]+(M?0:1)));_<h[m]&&(h[m]=_,u=!0)}a.forEach((m,_)=>{if(!f[_])return;let p=g=>h[g]<9||s[g].some(([v])=>e[v]&&h[v]<9&&l[v]!==l[g])||r[g].some(v=>e[v]&&h[v]<2&&l[v]!==l[g]);if(p(m[0])&&p(m[m.length-1]))for(let g of m)h[g]>1&&(h[g]=1,u=!0)})}let d=[];for(let m=0;m<i;m++)t[m]&&(!e[m]||h[m]>=9)&&d.push(m);return d}var ta=(n,t,e=jp[t])=>{let i=n.map(s=>Nu(s.k,e));return{parts:n,stage:t,scale:e,max:i,hp:i.slice(),sup:Vr(n),left:n.length,fell:0,broke:0,shots:0,chain:0,booms:0,top:0}},Pu=[.42,.95],tm=[1.1,.65];function em(n,t,e){let i=n.parts,s=n.sup.box,r=Nu(4,n.scale),o=[],a=e;for(;;){if(a.length){let c=a;a=[];for(let h of c){let f={boom:h,broke:[],hurt:[]},u=i[h].p;for(let d=0;d<i.length;d++){if(t[d]<=0)continue;let m=0;for(let _=0;_<3;_++)m+=Math.max(0,s[d].min[_]-u[_],u[_]-s[d].max[_])**2;m=Math.sqrt(m),!(m>Pu[1])&&(t[d]=Math.max(0,t[d]-Math.round(r*tm[m<Pu[0]?0:1])),t[d]?f.hurt.push(d):(f.broke.push(d),i[d].boom&&a.push(d)))}o.push(f)}continue}let l=Gr(n.sup,t.map(c=>c>0));if(!l.length)return o;for(let c of l)t[c]=0,i[c].boom&&a.push(c);o.push({fall:l})}}var nm=n=>n.flatMap(t=>t.fall||t.broke);function ea(n,t,e,i,s){let r={broken:[],hurt:[],fallen:[],steps:[],booms:0,points:0};if(n.shots++,n.top=Math.max(n.top,i),t<0||n.hp[t]<=0)return r;let o=n.parts,a=Li(i,s[0]),l=Ic(i,a,s[1]),c=f=>{let u=o[f].p;return(u[0]-e[0])**2+(u[1]-e[1])**2+(u[2]-e[2])**2},h=o.map((f,u)=>u).filter(f=>n.hp[f]>0&&f!==t&&c(f)<1.7).sort((f,u)=>c(f)-c(u));h.unshift(t);for(let f=0;f<Math.min(l,h.length);f++){let u=h[f],d=Jp(n.hp[u],n.max[u],Zp(i,a,f,s[1]),o[u].k);n.hp[u]=d.hp,d.points?(r.broken.push([u,d.style]),r.points+=d.points,n.left--,n.broke++):r.hurt.push([u,d.stage])}if(r.broken.length){r.steps=em(n,n.hp,r.broken.map(f=>f[0]).filter(f=>o[f].boom)),r.fallen=nm(r.steps),r.booms=r.steps.filter(f=>!f.fall).length,n.chain=Math.max(n.chain,r.fallen.length),n.booms=Math.max(n.booms,r.booms);for(let f of r.fallen)r.points+=Lu[o[f].k],n.left--,n.fell++}return r}function na(n,t){let e=n.hp.slice();return e[t]=0,nm(em(n,e,n.parts[t].boom?[t]:[]))}var ia=n=>n.fell/Math.max(1,n.parts.length),sa=[[.6,.76],[.66,.78],[.62,.74],[.6,.72],[.66,.82],[.63,.75],[.62,.72],[.52,.64],[.66,.82],[.58,.72],[.68,.84],[.68,.82],[.62,.76],[.58,.7],[.6,.76]],im=(n,t)=>1+sa[n].filter(e=>t>=e).length,Uu=n=>im(n.stage,ia(n)),Pc=[[{n:20},{c:50},{k:1}],[{n:20},{c:50},{k:2}],[{n:26},{b:2},{k:3}],[{n:34},{c:40},{k:4}],[{n:24},{c:70},{k:4}],[{n:26},{c:36},{k:5}],[{n:48},{c:45},{k:6}],[{n:36},{b:3},{k:6}],[{n:34},{c:32},{k:7}],[{n:36},{c:60},{k:8}],[{n:28},{c:70},{k:8}],[{n:38},{c:70},{k:9}],[{n:36},{b:2},{k:9}],[{n:50},{c:50},{k:10}],[{n:42},{c:40},{k:10}]],ra=n=>30+15*n,Fu=(n,t,e)=>n.n?e&&t.shots<=n.n:n.k?e&&t.top<=n.k:n.c?t.chain>=n.c:t.booms>=n.b,An=n=>Math.min(12,Math.floor(n*12/30)+1),oa=n=>{for(let t=0;t<30;t++)if(An(t)===n)return t;return 0},sm=[.83,.4,1.24,.51,1.06,1.44,.77,.33,1.1,1.27,.66,.96],rm=[0,.02,-.21,.24,0,.3,-.3,-.05,.13,-.21,.16,.23],om=[.94,.64,.93,.79,1.18,.72,.72,.69,.87,.89,.61,.76];function aa(n,t,e,i,s,r){let o=Math.sin(Math.PI*e),a=i-1,l=sm[a]*o;return a===4&&(l=1.63*o+.23*Math.sin(2*Math.PI*e)*o),a===5&&(l=.68*o+.63*Math.sin(Math.PI*e*e)),r[0]=n[0]+(t[0]-n[0])*e+rm[a]*o*(1-.13*s),r[1]=n[1]+(t[1]-n[1])*e+l*1.35*(1-.05*s),r[2]=n[2]+(t[2]-n[2])*e,r}var Lc=(n,t)=>om[n-1]*(1-.074*t);var xn=Math.PI,ji=xn*2,Mn=["\u0417\u0430\u0441\u0442\u0430\u0432\u0430 \u043D\u0430\u0434 \u043F\u043E\u043B\u043E\u043D\u0438\u043D\u043E\u044E","\u0413\u043E\u043D\u0447\u0430\u0440\u043D\u0438\u0439 \u0434\u0432\u0456\u0440","\u0411\u0440\u0430\u043C\u0430 \u0443 \u0441\u043A\u0435\u043B\u044F\u0445","\u041C\u0456\u0441\u0442 \u0443 \u0442\u0443\u043C\u0430\u043D\u0456","\u041F\u0456\u0449\u0430\u043D\u0430 \u043E\u0431\u0441\u0435\u0440\u0432\u0430\u0442\u043E\u0440\u0456\u044F","\u041E\u0441\u0442\u0440\u0456\u0432 \u043B\u0456\u0445\u0442\u0430\u0440\u0456\u0432","\u0412\u0435\u0436\u0456 \u0431\u0443\u0440\u0456","\u041A\u0440\u0438\u0448\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0441\u0430\u0434","\u041C\u0456\u0434\u043D\u0438\u0439 \u0432\u043E\u0434\u043E\u0441\u043F\u0430\u0434","\u041E\u0431\u0440\u0456\u0439 \u0441\u0432\u0456\u0442\u043B\u0430","\u041C\u043B\u0438\u043D \u043D\u0430 \u0443\u0437\u0432\u043E\u0437\u0456","\u041C\u0430\u044F\u043A \u0443 \u0448\u0442\u043E\u0440\u043C","\u041A\u0443\u0437\u043D\u044F \u043F\u0456\u0434 \u0433\u043E\u0440\u043E\u044E","\u041F\u0430\u0433\u043E\u0434\u0430 \u0432 \u0446\u0432\u0456\u0442\u0443","\u0413\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0432\u0456\u043A\u0456\u0432"];var Av=(n,t,e)=>{let i=0;for(let s of[16,8,0]){let r=n>>s&255,o=t>>s&255;i|=Math.round(r+(o-r)*e)<<s}return i};function la(n){let t=n,e=()=>{t=t+1831565813|0;let c=Math.imul(t^t>>>15,1|t);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},i=[],s=0,r=0,o=0,a=(c,h,f,u,d,m,_,p,g,v,b=0,y=0,A=0,M)=>{Array.isArray(f)&&(f=Av(f[0],f[1],e()));let x={g:c,m:h,c:f,k:u,p:[d,m,_],s:[p,g,v],r:[b,y,A]};return M&&Object.assign(x,M),(c==="flag"||c==="lamp")&&(x.tie=1),r&&(x.sec=r),i.push(x),x};return{R:e,list:i,add:a,arch:()=>++s,sec:c=>{r=c?++o:0},logX:(c,h,f,u,d,m,_=2,p="wood")=>a("log",p,c,_,h,f,u,m,d,m,0,0,xn/2),logZ:(c,h,f,u,d,m,_=2,p="wood")=>a("log",p,c,_,h,f,u,m,d,m,xn/2,0,0),post:(c,h,f,u,d,m,_=2,p="wood")=>a("log",p,c,_,h,f+d/2,u,m,d,m),box:(c,h,f,u,d,m,_,p,g,v=0)=>a("box",c,h,f,u,d,m,_,p,g,0,v,0),block:(c,h,f,u,d,m,_,p=0,g=4)=>a("block","stone",c,g,h,f,u,d,m,_,0,p,0),ring:(c,h,f,u,d,m,_,p,g,v,b,y=0,A=0,M)=>{for(let x=0;x<p;x++){let T=(x+y)/p*ji;M&&M(T%ji)||a(c,h,f,u,d+Math.sin(T)*g,m+v/2,_+Math.cos(T)*g,2*(g+b/2)*Math.tan(xn/p)*(.985-A),v,b,0,T,0)}},archX:(c,h,f,u,d,m,_,p,g,v,b,y=0)=>{let A=(xn-2*y)/p;for(let M=0;M<p;M++){let x=xn-y-(M+.5)*A;a("block",c,h,f,u+Math.cos(x)*_,d+Math.sin(x)*_,m,2*_*Math.tan(A/2)*1.12,g,v,0,0,x-xn/2,{arch:b})}},gable:(c,h,f,u,d,m,_,p,g,v,b=.12)=>{let y=p/2+b,A=Math.hypot(y,g),M=Math.atan2(g,y),x=_/v;for(let T of[-1,1])for(let C=0;C<v;C++)a("box",c,h,f,u+(C+.5-v/2)*x,d+g/2,m+T*y/2,x*.97,.07,A,T*M,0,0)},jar:(c,h,f,u,d,m=1)=>a("jar","clay",c,m,h,f+d*.95,u,d*2,d*1.9,d*2,0,e()*6,0),barrel:(c,h,f,u,d,m)=>a("barrel","wood",c,0,h,f+m/2,u,d*2,m,d*2,0,e()*6,0),keg:(c,h,f,u=.17,d=.42)=>a("keg","lamp",16738850,0,c,h+d/2,f,u*2,d,u*2,0,0,0,{boom:1}),flag:(c,h,f,u,d,m)=>a("flag","cloth",c,0,h+d/2,f,u,d,m,.03)}}var _n=[];_n[0]=n=>{let t=[10119746,12158290],e=[6964782,8148022],i=[9274998,10853514],s=[5851196,7166025];for(let r of[-1,1]){let o=r*1.92,a=-1.5;n.sec(1);for(let[l,c]of[[-1,1],[0,1],[1,1],[-1,-1],[0,-1],[1,-1]])n.block(i,o+l*.52,.15,a+c*.55,.5,.3,.46);for(let l=0;l<6;l++){let c=.41+l*.22;for(let h of[-1,1])n.logX(t,o,c,a+h*.56,1.62,.22),n.logZ(t,o+h*.62,c+.11,a,1.46,.22)}for(let l of[-1,1])n.logX(t,o,1.73,a+l*.56,1.62,.22);for(let l=0;l<4;l++)n.box("wood",t,1,o+(l-1.5)*.46,1.88,a,.44,.09,1.7);for(let l of[-1,1])for(let c of[-1,1])n.post(e,o+l*.68,1.925,a+c*.66,.76,.14,1);for(let l of[-1,1])n.logX(e,o,2.2,a+l*.66,1.4,.08,1);for(let l of[-1,1])n.logX(e,o,2.74,a+l*.66,1.8,.13,2);n.gable("wood",s,3,o,2.76,a,1.9,1.5,.62,4,.2),n.logX(e,o,3.47,a,2,.13,2)}n.sec(0),n.post(e,-1.92,3.53,-1.5,.66,.07,0),n.flag(14173242,-1.89,4.02,-1.5,.58,.34);for(let r=0;r<9;r++){if(r===4||r===3||r===5)continue;let o=1.5+r%3*.1;n.add("stake","wood",t,2,(r-4)*.245,o/2,-.72,.235,o,.235)}n.sec(1);for(let r of[-1,1])n.post(e,r*.4,0,-.95,1.95,.2);for(let r=0;r<4;r++)n.box("wood",[11039814,12815960],1,(r-1.5)*.165,.72,-.74,.155,1.42,.09);n.logX(e,0,2.03,-.95,1.25,.17),n.box("wood",e,0,0,1.78,-.8,.66,.26,.06),n.sec(0);for(let r of[.62,1.12])for(let o of[-1,1])n.logX(e,o*.74,r,-.56,.78,.1,1);n.box("wood",t,0,1.18,.19,.1,.42,.38,.38,.4),n.box("wood",t,0,1.62,.17,.25,.36,.34,.36,-.2),n.box("wood",e,0,1.24,.53,.12,.32,.3,.3,.9),n.barrel(e,-1.25,0,.12,.2,.48),n.barrel(t,-1.68,0,.22,.2,.48),n.barrel(e,-1.45,0,.55,.18,.42)};_n[1]=n=>{let t=[11888191,13598802],e=[13208158,14328436],i=[9068351,10712398],s=[12610114,14721136],r=[13214554,14334064];n.sec(1),[[11,.82],[11,.82],[11,.78],[10,.68],[8,.54],[6,.36]].forEach(([o,a],l)=>n.ring("block","clay",t,3,0,l*.27,-1.75,o,a,.26,.28,l%2*.5,0,l<2?c=>c<.3||c>5.98:null));for(let o=0;o<3;o++)n.add("hex","clay",t,3,0,1.75+o*.24,-1.75,.52-o*.05,.24,.52-o*.05,0,o,0);n.sec(1);for(let o of[-2.75,-1.95,-1.15])for(let a of[-2.1,-1.05])n.post(i,o,0,a,1.72,.13);for(let o of[.62,1.2])for(let a of[-1.86,-1.29])n.box("wood",i,1,-1.95,o,a,1.76,.06,.52);for(let o of[-2.1,-1.05])n.logX(i,-1.95,.55,o,1.8,.08,1);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.12,o,1.8,.08,1);for(let o=0;o<4;o++)n.jar(s,-2.55+o*.4,.65,-1.25-o%2*.4,.15+o%3*.02);for(let o=0;o<4;o++)n.jar(s,-2.5+o*.37,1.23,-1.25-o%2*.4,.14+o%2*.03);for(let o of[-2.1,-1.05])n.logX(i,-1.95,1.78,o,2.05,.13);n.gable("thatch",r,1,-1.95,1.8,-1.575,2.1,1.05,.55,5,.2),n.sec(1);for(let o=0;o<5;o++)for(let a=0;a<4;a++){let l=o%2*.1;o<3&&a===1||n.block(e,1.32+a*.42+l-.05,.15+o*.29,-1.1,.41,.285,.34,0,3)}n.box("wood",i,1,1.75,.92,-1,.62,.09,.3);for(let o=0;o<5;o++)for(let a of[0,1])for(let l=0;l<2;l++)n.block(e,1.22+a*1.38,.15+o*.29,-1.49-l*.43,.34,.285,.42,0,3);for(let o=0;o<5;o++)for(let a=0;a<4;a++)n.block(e,1.28+a*.42+o%2*.06,.15+o*.29,-2.28,.41,.285,.34,0,3);for(let o=0;o<3;o++)n.logX(i,1.92,1.51,-1.1-o*.59,1.95,.12);n.gable("clay",[11818042,13199946],1,1.92,1.56,-1.69,1.95,1.25,.6,5,.16),n.sec(0);for(let o=0;o<7;o++)n.jar(s,-1.2+o*.42+(o>3?.1:0),0,-.25+Math.sin(o*2)*.22,.16+o%3*.035)};_n[2]=n=>{let t=[8358528,10134425],e=[7309916,8822892],i=[6450280,7832188];for(let r of[-1,1]){n.sec(1);for(let o=0;o<6;o++)for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=o%2?[.62,.42]:[.42,.62],h=.72,f=l?h+c[0]+c[1]/2:h+c[0]/2;n.block(o===0?i:t,r*f,.17+o*.335,-1.95+a*.56,c[l]*.98,.33,.545)}n.sec(1);for(let o=0;o<3;o++)for(let a=0;a<3-(o>1?1:0);a++)n.block(o===2?e:t,r*(2.04+a*.5+(o%2?.06:0)),.17+o*.335,-1.75,.48,.33,.5);n.sec(0),n.add("stone","stone",e,4,r*2.75,.22,-.95,.6,.5,.52,0,1,0),n.post(i,r*1.24,0,-.95,1.2,.1,0),n.add("flag","cloth",4160858,0,r*1.24,.86,-.9,.42,.62,.03)}let s=n.arch();n.archX("stone",i,4,0,1.02,-1.67,.87,9,.34,1.02,s);for(let r=0;r<5;r++)n.block(t,(r-2)*.68,2.2,-1.67,.66,.3,1.12);for(let r=0;r<7;r++)n.block(r%2?e:t,(r-3)*.5,2.49,-1.28,.34,.28,.3);for(let r=0;r<5;r++)n.block(t,(r-2)*.66,2.49,-2.06,.4,.28,.3);n.block(i,0,2.5,-1.68,.9,.28,.42),n.block(e,0,2.76,-1.68,.56,.24,.38);for(let r=0;r<4;r++)n.add("stone","stone",i,4,-.62+r*.42,.14,-.3+r%2*.22,.36,.3,.34,0,r,0)};_n[3]=n=>{let t=[9071180,10846816],e=[6179128,7494213],i=[8228244,10004654],s=[12115174,14217460],r=[-2.55,-.95,.95,2.55];n.sec(0);for(let o of r)for(let a of[-2.05,-1.05])n.block(i,o,.16,a,.62,.32,.58),n.block(i,o,.47,a,.5,.3,.48);for(let o of r){for(let a of[-2.05,-1.05])n.post(e,o,.62,a,.62,.19);n.logZ(e,o,1.33,-1.55,1.5,.18),n.add("log","wood",e,1,o,.92,-1.55,.1,1.05,.1,1.05,0,0)}for(let o of[-2.05,-1.55,-1.05])for(let[a,l]of[[-2.55,-.95],[-.95,.95],[.95,2.55]])n.logX(e,(a+l)/2,1.5,o,l-a-.02+.2,.17);for(let o=0;o<17;o++)n.box("wood",t,1,(o-8)*.345,1.625,-1.55,.325,.08,1.42);for(let o of[-2.16,-.94]){for(let a of[-2.6,-1.75,1.75,2.6])n.post(e,a,1.665,o,.48,.11,1);for(let a of[-1,1])n.logX(t,a*2.12,2.18,o,1.35,.1,1)}n.sec(1);for(let o of[-.72,.72])for(let a of[-2.05,-1.05])n.post(e,o,1.665,a,1.05,.16);for(let o of[-2.05,-1.05])n.logX(e,0,2.79,o,1.75,.15),n.logX(t,0,2,o,1.6,.1,1);for(let o of[-.72,.72])n.logZ(e,o,2.93,-1.55,1.4,.14);n.gable("wood",[5203056,6584966],3,0,2.89,-1.55,1.95,1.35,.6,4,.2),n.logX(e,0,3.53,-1.55,2.05,.12);for(let o of[-1,1])n.add("lamp","lamp",16761962,0,o*.5,2.56,-.9,.2,.3,.2);n.sec(0);for(let o=0;o<6;o++)n.add("stone","crystal",s,1,(o-2.5)*.78,.12,-.2+o%3*.2,.46,.24,.38,0,o,0);for(let o=0;o<3;o++)n.logX(t,1.6,.1+(o>1?.18:0),-.35+o%2*.22+(o>1?.11:0),1,.2)};_n[4]=n=>{let t=[14264416,15385221],e=[12881228,13999964],i=[15784624,16312520],s=[14260788,15775824];n.sec(1);for(let r=0;r<5;r++)n.ring("block","stone",r===0||r===4?e:t,4,0,r*.3,-1.75,12,1.02,.295,.32,r%2*.5,0,r<3?o=>o<.3||o>5.98:null);n.ring("block","stone",i,3,0,1.5,-1.75,12,1.02,.16,.42),[[11,.9],[9,.74],[7,.52]].forEach(([r,o],a)=>n.ring("block","stone",i,3,0,1.66+a*.25,-1.75,r,o,.25,.3,a*.5)),n.add("dome","metal",s,3,0,2.54,-1.75,.92,.32,.92),n.add("log","metal",s,2,0,2.86,-1.6,.2,.74,.2,.9,0,0);for(let r of[-1,1]){let o=r*2.25,a=-1.35;n.sec(1);for(let l=0;l<7;l++)for(let[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.block(l%3?t:e,o+c*.24,.15+l*.295,a+h*.24,.47,.29,.47);n.block(i,o,2.13,a,1.1,.12,1.1,0,3),n.add("dome","clay",[4165526,5745328],3,o,2.4,a,.9,.42,.9),n.add("cone","metal",s,0,o,2.78,a,.14,.36,.14)}n.sec(0);for(let r=0;r<3;r++)n.block(i,0,.08+r*.16,-.3-r*.24,1.1-r*.12,.16,.26+0,0,3);for(let r of[-1,1])n.jar([4165526,14725232],r*1.05,0,-.15,.22),n.jar(s,r*1.5,0,.1,.17)};_n[5]=n=>{let t=[9066052,10906192],e=[5061192,6244950],i=[12077118,13656136],s=[15258804,16115404],r=16757575,o=(a,l,c,h,f,u,d)=>{n.sec(1);for(let m of[-1,0,1])for(let _ of[-1,1])n.post(e,a+m*h*.42,0,l+_*f*.4,c,.15);for(let m of[-1,1])n.logX(e,a,c+.06,l+m*f*.4,h*1.04,.13);for(let m=0;m<4;m++)n.box("wood",t,1,a+(m-1.5)*h*.27,c+.16,l,h*.26,.08,f*1.12);for(let m of[-1,1])for(let _ of[-1,1])n.post(e,a+m*h*.42,c+.2,l+_*f*.38,u,.11,2);for(let m of[-1,0,1])(m||u>.6)&&n.box("cloth",s,1,a+m*h*.27,c+.2+u/2,l+f*.38,h*.24,u*.92,.05);for(let m of[-1,1])n.box("cloth",s,1,a+m*h*.42,c+.2+u/2,l,.05,u*.92,f*.56);for(let m of[-1,1])n.logX(e,a,c+u+.26,l+m*f*.38,h*1.12,.12);n.gable("clay",d,3,a,c+u+.3,l,h*1.2,f*.8,.46,4,.24),n.logX(e,a,c+u+.82,l,h*1.3,.1,2);for(let m of[-1,1])n.add("lamp","lamp",r,0,a+m*h*.48,c+u+.13,l+f*.5,.19,.26,.19)};o(-1.95,-1.6,.55,1.45,1.2,.72,i),o(.05,-2,1,1.5,1.2,.8,i),o(2.05,-1.5,.5,1.4,1.15,.66,i),n.sec(0);for(let a of[-1,1])for(let l=0;l<3;l++)n.box("wood",t,1,a*.95+(l-1)*0,.74+0,-1.35-l*.3+.15,.62,.07,.27);for(let a of[-1,1])for(let l of[-1.2,-1.85])n.post(e,a*.95,0,l,.7,.13);for(let a of[-1.1,0,1.1])n.post(e,a,0,-.45,1.15,.1,1),n.add("lamp","lamp",r,0,a,1.32,-.45,.24,.32,.24);n.barrel(t,-2.5,0,-.35,.2,.46),n.barrel(e,2.3,0,-.3,.2,.46),n.box("wood",t,0,1.75,.17,-.2,.36,.34,.36,.5),n.barrel(t,-1.8,0,-.2,.17,.4)};_n[6]=n=>{let t=[7303312,9145515],e=[5592698,6645386],i=[11119812,12895962],s=[14856266,15911016],r=[5917266,7101026],o=(a,l,c,h,f)=>{n.sec(1);for(let d=0;d<c;d++)n.ring("block","stone",d%4===0?e:t,4,a,d*.33,l,f,h*(1-d*.012),.325,.32,d%2*.5);let u=c*.33;n.ring("block","stone",i,3,a,u,l,f,h*1.1,.15,.46,.5),n.add("cone","clay",[4868728,6053006],3,a,u+.15+.16,l,h*2.7,.32,h*2.7),n.add("cone","clay",[5526666,6579360],3,a,u+.15+.56,l,h*1.75,.72,h*1.75),n.post(r,a,u+.95,l,.55,.06,0,"metal");for(let d=0;d<3;d++)n.add("box","metal",s,0,a,u+1.32,l+.02,.54,.08,.05,0,0,d*xn/3)};o(-1.95,-1.5,6,.52,6),o(0,-2,8,.56,6),o(1.95,-1.4,5,.52,6),n.sec(0);for(let a of[-1,1]){for(let l of[-1.62,-1.92])n.box("wood",r,1,a*1,1.38,l,1.3,.08,.28,a*.1);for(let l of[-1.77])n.post(e,a*1,0,l,1.34,.2,4,"stone")}for(let a=0;a<6;a++)n.block(a%2?i:t,(a-2.5)*.62+(a>2?.15:-.15),.17,-.55,.56,.34,.4);for(let a=0;a<4;a++)n.block(e,(a<2?-1:1)*(a%2?1.05:1.65),.47,-.55,.5,.26,.36);for(let a of[-1,1])n.add("lamp","lamp",12570879,0,a*.55,.5,-.55,.2,.3,.2)};_n[7]=n=>{let t=[10463487,12892415],e=[8378598,11071728],i=[11958504,14064886],s=[6970502,8549020],r=[13155548,14735086],o=(l,c,h,f,u,d)=>{n.sec(1);for(let p=0;p<h;p++)n.add("hex","stone",p%2?r:s,4,l,.16+p*.32,c,f*(2-p*.16),.32,f*(2-p*.16));let m=h*.32,_=f*.62;n.add("crystal","crystal",d,3,l,m+u*.48,c,_,u,_,0,.3,0);for(let p=0;p<3;p++){let g=p/3*ji+.5;n.add("crystal","crystal",d,1,l+Math.sin(g)*f*.5,m+u*.24,c+Math.cos(g)*f*.5,_*.55,u*.52,_*.55,Math.cos(g)*.24,0,-Math.sin(g)*.24)}};o(-2.3,-1.2,2,.46,1,t),o(2.3,-1.2,2,.46,1.05,e),o(-1.45,-2.3,4,.48,1.2,i),o(1.45,-2.3,4,.48,1.25,i),o(0,-2.7,5,.5,1.5,t),n.sec(0);for(let l of[-1,1])for(let c=0;c<3;c++)n.add("hex","stone",c%2?r:s,4,l*1.06,.15+c*.3,-1.15,.62-c*.04,.3,.62-c*.04);let a=n.arch();n.archX("crystal",e,3,0,.95,-1.15,1.04,11,.3,.36,a);for(let l=0;l<5;l++){let c=xn*(.2+l*.15);n.add("crystal","crystal",i,1,Math.cos(c)*1.32,.95+Math.sin(c)*1.36,-1.15,.17,.5,.17,0,0,c-xn/2)}for(let l=0;l<9;l++)n.add("hex","stone",s,4,(l-4)*.62,.13,-.35+l%2*.28,.52,.26,.52);for(let l=0;l<9;l+=2)n.add("crystal","crystal",l%4?t:e,1,(l-4)*.62,.48,-.35+l%2*.28,.22,.5,.22,0,l,.1);for(let l=0;l<6;l++){let c=[-2.85,-1.9,-.75,.75,1.9,2.85][l];n.add("hex","stone",r,4,c,.3,-1.85,.5,.6,.5),n.add("crystal","crystal",l%2?i:e,1,c,.93,-1.85,.24,.7,.24,0,l,0)}for(let l of[-1,1])for(let c=0;c<4;c++)n.add("crystal","crystal",c%2?t:i,1,l*(1.7+c*.3),.3,-.75+c%2*.2,.2,.6,.2,0,c,l*-.12)};_n[8]=n=>{let t=[10119764,11566694],e=[8016708,9200208],i=[13135930,14715468],s=[6267020,7911586],r=[6965816,8280645],o=[-2.55,-.85,.85,2.55];o.forEach((a,l)=>{n.sec(1);for(let c=0;c<5;c++)for(let h of[-2.2,-1.75])n.block(c===0?e:t,a,.16+c*.32,h,c===0?.6:.5,.315,.44);for(let c of[-2.2,-1.75])n.block(t,a,1.76,c,.32,.315,.44),n.block(t,a,2,c,.32,.16,.44)}),n.sec(0);for(let a=0;a<3;a++){let l=n.arch();n.archX("stone",e,4,o[a]+.85,1.24,-1.975,.7,7,.26,.84,l,.28)}for(let a=0;a<9;a++)n.block(t,(a-4)*.66,2.18,-1.975,.64,.2,.96);for(let a=0;a<8;a++){let l=(a-3.5)*.73;n.box("metal",i,3,l,2.32,-1.975,.71,.07,.66);for(let c of[-2.31,-1.64])n.box("metal",a%3?i:s,1,l,2.47,c,.71,.24,.06)}for(let a of[-1,1]){let l=a*1.72;for(let c=0;c<2;c++)n.block(e,l+(c-.5)*.6,.12,-.75,.5,.24,.7);for(let c=0;c<3;c++)n.add("drum","metal",c===1?s:i,3,l,.42+c*.36,-.75,.98,.35,.98);n.add("dome","metal",i,3,l,1.44,-.75,.96,.24,.96),n.add("log","metal",s,1,l,1.68,-.75,.16,.3,.16);for(let c=0;c<2;c++)n.add("log","metal",i,1,l,.98,-1.4-c*0,.16,.55,.16,xn/2,0,0)}for(let a of[-1.02,-.5])for(let l of[-1,1])n.add("log","wood",r,2,l*.3,.5,a,.13,1.1,.13,0,0,l*.4);n.logZ(r,0,1,-.76,.85,.15);for(let a=0;a<8;a++){let l=a/8*ji;n.add("box","wood",r,1,Math.cos(l)*.33,1+Math.sin(l)*.33,-.76,.5,.08,.1,0,0,l,{tie:1})}for(let a=0;a<10;a++){let l=a/10*ji;n.add("box","metal",i,1,Math.cos(l)*.64,1+Math.sin(l)*.64,-.76,.12,.42,.3,0,0,l,{tie:1})}for(let a=0;a<4;a++)n.barrel(r,[-2.75,-2.4,2.45,2.8][a],0,[-.2,.12,.1,-.25][a],.18,.42)};_n[9]=n=>{let t=[15131374,16315642],e=[11843282,13159138],i=[15775818,16765034],s=[8315629,11597048],r=[9081018,10265290];for(let o=0;o<2;o++)n.ring("block","stone",o?t:e,4,0,o*.3,-1.75,13,1.5-o*.2,.295,.5,o*.5);n.sec(1),n.ring("block","stone",t,4,0,0,-1.75,8,.82,.6,.62),n.add("hex","stone",e,4,0,.3,-1.75,1.1,.6,1.1);for(let o=0;o<8;o++){let a=(o+.5)/8*ji,l=Math.sin(a)*1.12,c=-1.75+Math.cos(a)*1.12;for(let h=0;h<3;h++)n.add("hex","stone",h===1?e:t,4,l,.8+h*.4,c,.3,.4,.3)}n.ring("block","stone",t,3,0,1.8,-1.75,8,1.12,.2,.46),n.ring("block","metal",i,3,0,2,-1.75,8,1.02,.16,.4,.5),n.ring("block","stone",e,3,0,2.16,-1.75,8,.82,.24,.4),n.ring("block","stone",t,3,0,2.4,-1.75,6,.56,.22,.42,.5),n.add("dome","crystal",s,3,0,2.84,-1.75,1.3,.44,1.3),n.add("crystal","crystal",i,1,0,3.4,-1.75,.3,.8,.3);for(let o=0;o<3;o++)n.add("hex","crystal",s,2,0,.78+o*.36,-1.75,.44,.36,.44);for(let o of[-1,1]){n.sec(1);for(let a=0;a<5;a++)n.add("hex","stone",a%2?e:r,4,o*2.6,.17+a*.34,-1.5,.62-a*.03,.34,.62-a*.03);n.block(t,o*2.6,1.78,-1.5,.78,.14,.78,0,3),n.add("crystal","crystal",s,2,o*2.6,2.3,-1.5,.4,.95,.4);for(let a=0;a<3;a++){let l=a/3*ji+.5;n.add("box","metal",i,1,o*2.6+Math.sin(l)*.3,2.12,-1.5+Math.cos(l)*.3,.08,.56,.08,Math.cos(l)*.25,0,-Math.sin(l)*.25)}}n.sec(0);for(let o=0;o<4;o++)n.block(t,0,.07+o*.14,.35-o*.22,1.2-o*.06,.14,.24,0,3);for(let o of[-1,1])n.add("hex","stone",r,4,o*1.2,.2,.15,.42,.4,.42),n.add("lamp","lamp",16773304,0,o*1.2,.58,.15,.24,.34,.24)};_n[10]=n=>{let t=[15721160,16511710],e=[9405556,11050122],i=[9724990,11566160],s=[6177328,7492156],r=[13146704,14463080],o=16050900,a=-1.05,l=-2;n.sec(1);for(let u=0;u<8;u++)n.ring("block",u<2?"stone":"clay",u<2?e:t,u<2?4:3,a,u*.32,l,9,.98-u*.05,.315,.3,u%2*.5,0,u>0&&u<3?d=>d<.3||d>5.98:null);n.ring("log","wood",s,2,a,2.56,l,9,.6,.1,.3),n.add("cone","thatch",r,3,a,2.66+.2,l,1.62,.4,1.62),n.add("cone","thatch",r,3,a,3.06+.34,l,1.05,.7,1.05),n.logZ(s,a,2.36,l+.78,1,.16);let c=l+1.22;n.add("hex","wood",s,2,a,2.36,c,.34,.16,.34,xn/2,0,0,{tie:1});for(let u=0;u<4;u++){let d=u*xn/2+.45,m=Math.cos(d),_=Math.sin(d);n.add("box","wood",i,1,a+m*.82,2.36+_*.82,c+.02,1.4,.09,.08,0,0,d,{tie:1});for(let p of[.55,1])n.add("box","cloth",o,0,a+m*(p+.05)-_*.2,2.36+_*(p+.05)+m*.2,c+.02,.42,.32,.04,0,0,d,{tie:1})}let h=1.75,f=-1.65;n.sec(1);for(let u of[-1,0,1])for(let d of[-1,1])n.block(e,h+u*.68,.1,f+d*.5,.34,.2,.34),n.post(s,h+u*.68,.2,f+d*.5,.42,.17);for(let u of[-1,1])n.logX(s,h,.7,f+u*.5,1.9,.16);for(let u=0;u<5;u++)n.box("wood",i,1,h+(u-2)*.37,.82,f,.36,.08,1.4);for(let u=0;u<5;u++){let d=.97+u*.21;for(let m of[-1,1])n.logX(i,h,d,f+m*.56,1.84,.21);for(let m of[-1,1])n.logZ(i,h+m*.74,d+.105,f,1.3,.21)}for(let u of[-1,1])n.logX(s,h,2.02,f+u*.56,1.95,.21);n.gable("thatch",r,2,h,2.12,f,2.05,1.25,.66,5,.2),n.logX(s,h,2.86,f,2.1,.12),n.sec(0),n.ring("block","stone",e,4,.35,0,-.5,7,.3,.34,.18);for(let u of[-1,1])n.post(s,.35+u*.44,0,-.5,1.02,.1);n.logX(s,.35,1.07,-.5,1.05,.1),n.gable("wood",i,1,.35,1.1,-.5,1.05,.5,.28,2,.1);for(let[u,d,m]of[[-2.5,-.75,.8],[-1.75,-.3,.6],[2.5,-.25,.62]])n.add("drum","thatch",r,1,u,.2,d,m,.4,m),n.add("dome","thatch",r,1,u,.4+m*.24,d,m,m*.48,m);for(let u=0;u<3;u++)n.add("stone","cloth",[14206106,15259828],0,1.35+u*.36,.15,-.35+u%2*.2,.34,.32,.3,0,u,0)};_n[11]=n=>{let t=[15921126,16776694],e=[12728884,13913666],i=[6253176,7898260],s=[4865596,6049354],r=[8152144,9862244],o=[4161400,5544592],a=16765040,l=.95,c=-1.95;n.sec(1);for(let u=0;u<2;u++)n.ring("block","stone",i,4,l,u*.28,c,10,1.05-u*.1,.275,.46,u*.5);n.add("hex","stone",i,4,l,.28,c,1.05,.56,1.05);for(let u=0;u<9;u++)n.ring("block","clay",(u>>1)%2?e:t,3,l,.56+u*.29,c,8,.76-u*.032,.285,.28,u%2*.5);n.ring("block","stone",i,3,l,3.17,c,8,.62,.12,.5),n.add("hex","stone",i,3,l,3.23,c,.62,.12,.62);for(let u=0;u<6;u++){let d=(u+.5)/6*ji;n.add("log","metal",s,1,l+Math.sin(d)*.42,3.29+.3,c+Math.cos(d)*.42,.07,.6,.07)}n.add("lamp","lamp",a,0,l,3.29+.24,c,.42,.48,.42),n.add("hex","metal",s,2,l,3.93,c,.96,.08,.96),n.add("dome","metal",e,3,l,4.13,c,.9,.32,.9),n.add("cone","metal",a,0,l,4.4,c,.1,.24,.1),n.sec(1);let h=-1.85,f=-1.6;for(let u=0;u<4;u++)for(let d of[-1,1])for(let m=0;m<4;m++)d>0&&m===2&&u<3||n.block(u?t:i,h+(m-1.5)*.44+(u%2?.04:-.04),.15+u*.29,f+d*.52,.43,.285,.3,0,3);for(let u=0;u<4;u++)for(let d of[-1,1])n.block(u?t:i,h+d*.78,.15+u*.29,f,.28,.285,.72,0,3);for(let u of[-1,0,1])n.logX(s,h,1.22,f+u*.52,2.05,.13);n.gable("clay",o,2,h,1.28,f,2.05,1.3,.66,5,.16),n.logX(s,h,2,f,2.1,.11),n.block(i,h-.5,1.95,f-.3,.3,.6,.3,0,3),n.sec(0);for(let u of[-2.75,-1.75,-.75])for(let d of[-.55,.1])n.post(s,u,0,d,.5,.16);for(let u of[-.55,.1])n.logX(s,-1.75,.57,u,2.3,.13);for(let u=0;u<7;u++)n.box("wood",r,1,-2.7+u*.32,.67,-.22,.3,.07,.95);n.box("wood",r,0,-2.4,.88,-.3,.36,.34,.36,.3),n.barrel(r,-1.2,.71,-.3,.17,.4),n.post(s,-.72,.71,-.55,.7,.08,1),n.add("lamp","lamp",a,0,-.72,1.56,-.55,.22,.3,.22);for(let u=0;u<7;u++)n.add("stone","stone",i,4,.15+u*.44,.2,-.35+u%2*.35,.55,.42,.46,0,u*1.3,0)};_n[12]=n=>{let t=[9341592,11183796],e=[11033668,12874842],i=[11056324,12898524],s=[13663300,15243868],r=16742946,o=[9070160,10648160];n.sec(1);for(let a=0;a<5;a++){let l=4-(a>2?1:0),c=.5;for(let h=0;h<l;h++)for(let f=0;f<2;f++){let u=(h-(l-1)/2)*c;if(a<2&&f&&Math.abs(u)<.3){a||n.add("stone","lamp",r,0,u,.2,-1.62,.42,.4,.4,0,h,0);continue}n.block(a%2?t:e,u,.17+a*.33,-2.25+f*.5,c-.01,.325,.49)}}n.add("drum","metal",s,3,0,1.66+.24,-2,1.1,.48,1.1),n.add("dome","lamp",r,0,0,2.2,-2,.86,.12,.86);for(let a of[-1,1]){n.sec(1);for(let l=0;l<9;l++)n.ring("block","clay",l%3?e:t,3,a*1.75,l*.31,-2.25,6,.44-l*.012,.305,.26,l%2*.5);n.ring("block","stone",t,3,a*1.75,2.79,-2.25,6,.42,.2,.4),n.add("stone","lamp",r,0,a*1.75,2.9,-2.25,.36,.3,.36,0,a,0)}n.sec(1);for(let a of[-1,1]){n.block(t,a*2.55,.14,-1.05,.6,.28,.6);for(let l of[-1,1])n.add("log","metal",i,2,a*2.55+l*.14,.28+.7,-1.05,.15,1.4,.15);n.box("metal",i,3,a*2.55,1.74,-1.05,.6,.12,.5),n.add("log","metal",i,2,a*2.55,1.8+.4,-1.05,.2,.8,.2)}for(let a=0;a<3;a++)n.box("metal",a%2?s:i,3,(a-1)*1.86,2.68,-1.05,1.84,.16,.3).tie=1;for(let a=0;a<3;a++)n.add("box","metal",i,1,0,2.5-a*.22,-1.05,.1,.2,.1,0,a*.8,0,{tie:1});n.add("drum","metal",s,2,0,1.76,-1.05,.7,.44,.7,0,0,0,{tie:1}),n.add("dome","lamp",r,0,0,2,-1.05,.5,.08,.5,0,0,0,{tie:1}),n.sec(0),n.block(t,1.1,.16,-.35,.5,.32,.4),n.box("metal",i,3,1.1,.44,-.35,.78,.22,.3);for(let a=0;a<3;a++)n.logX(o,-1.25,.1+(a>1?.18:0),-.5+a%2*.22+(a>1?.11:0),1,.2);for(let a=0;a<5;a++)n.box("metal",s,2,-2.35+a%3*.1,.07+a*.13,-.35,.6,.12,.3,a*.2);for(let a of[-1,1])n.post(o,a*.55,0,-.1,.7,.11,1),n.add("lamp","lamp",r,0,a*.55,.87,-.1,.26,.34,.26);n.post(i,2.2,0,-.3,.6,.34,2,"metal")};_n[13]=n=>{let t=[12071980,13387834],e=[15918802,16774886],i=[3107432,4227710],s=[9078928,10789546],r=[4993584,6176828],o=[14723132,15777880],a=16764792,l=(h,f,u,d,m,_,p)=>{for(let y=0;y<p;y++)for(let A of[-1,1])n.post(t,h+(y/(p-1)-.5)*d,u,f+A*m/2,_,.13);for(let y=0;y<p-1;y++){let A=h+((y+.5)/(p-1)-.5)*d,M=d/(p-1)-.15;n.box("cloth",e,1,A,u+_*.45,f-m/2,M,_*.9,.05),(p%2||y!==(p-2)/2)&&n.box("cloth",e,1,A,u+_*.45,f+m/2,M,_*.9,.05)}for(let y of[-1,1])n.logX(r,h,u+_+.06,f+y*m/2,d*1.16,.12);let g=.34,v=u+_+.1,b=n.list.length;n.gable("clay",i,2,h,v,f,d*1.34,m,g,4,.34);for(let y=b;y<n.list.length;y++)n.list[y].tie=1;for(let y of[-1,1])n.box("wood",o,0,h,v-.06,f+y*(m/2+.31),d*1.4,.05,.07).tie=1;return n.logX(o,h,v+g+.06,f,d*1.42,.1,2),v+g+.11};n.sec(0);for(let h=0;h<5;h++)for(let f of[0,1])n.block(s,(h-2)*.62,.12,-2.45+f*.75,.61,.24,.74);n.block(s,0,.07,-1.14,1,.14,.3),n.sec(1);let c=l(0,-2.07,.24,1.9,1.05,.74,4);n.box("wood",r,3,0,c+.05,-2.07,1.6,.1,1),c=l(0,-2.07,c+.1,1.35,.8,.6,4),n.box("wood",r,3,0,c+.05,-2.07,1.1,.1,.74),c=l(0,-2.07,c+.1,.85,.58,.5,2),n.add("cone","metal",o,1,0,c+.28,-2.07,.2,.56,.2);for(let h of[-1,1]){n.sec(1),n.block(s,h*2.4,.1,-1.75,1.15,.2,1.1);let f=l(h*2.4,-1.75,.2,.84,.74,.72,2);n.add("dome","metal",o,0,h*2.4,f+.08,-1.75,.2,.18,.2)}n.sec(1);for(let h of[-1,1])n.block(s,h*.85,.09,-.5,.34,.18,.34),n.post(t,h*.85,.18,-.5,1.42,.17,3);n.logX(t,0,1.3,-.5,2,.1),n.box("wood",t,3,0,1.68,-.5,2.35,.15,.2),n.box("wood",r,2,0,1.8,-.5,2.6,.09,.3),n.box("wood",o,0,0,1.49,-.5,.2,.24,.12),n.sec(0);for(let h of[-1,1])for(let[f,u]of[[1.55,-.3],[2.55,-.55]])n.add("hex","stone",s,4,h*f,.1,u,.36,.2,.36),n.post(s,h*f,.2,u,.4,.16,3,"stone"),n.add("lamp","lamp",a,0,h*f,.78,u,.28,.36,.28),n.add("cone","stone",s,2,h*f,1.03,u,.46,.16,.46)};_n[14]=n=>{let t=[7107216,8817836],e=[12895962,14474992],i=[10127986,11838084],s=[14195764,15775820],r=[3686510,4870790],o=[4078160,5261924],a=16768144,l=[9099500,11857144],c=-2.05;n.sec(1);for(let f=0;f<6;f++)for(let u=0;u<3;u++)for(let d=0;d<3;d++){if(u===1&&d===1||u===1&&d===2&&f<3)continue;let m=u!==1&&d!==1;n.block(f===0||f%2&&m?e:t,(u-1)*.5,.165+f*.33,c+(d-1)*.5,.49,.325,.49)}n.block(e,0,2.04,c,1.75,.12,1.7,0,3);for(let f of[-1,1])for(let u of[-1,1])for(let d=0;d<3;d++)n.block(d%2?t:e,f*.6,2.1+.165+d*.33,c+u*.56,.36,.325,.36);n.add("drum","metal",s,3,0,2.62,c+.58,1.02,.2,1.02,xn/2,0,0,{tie:1}),n.add("drum","clay",[16774880,16774880],1,0,2.62,c+.7,.84,.06,.84,xn/2,0,0,{tie:1}),n.add("box","metal",o,0,0,2.62+.14,c+.75,.06,.34,.03,0,0,0,{tie:1}),n.add("box","metal",o,0,.09,2.62-.04,c+.75,.05,.24,.03,0,0,1.15,{tie:1}),n.block(e,0,3.15,c,1.72,.12,1.6,0,3);for(let f of[-1,1])for(let u of[-1,1])n.post(o,f*.55,3.21,c+u*.5,.55,.13);for(let f of[-1,1])n.logX(o,0,3.82,c+f*.5,1.4,.12);n.logZ(o,0,3.94,c,1.3,.12),n.add("log","metal",o,1,0,3.8,c,.07,.2,.07,0,0,0,{tie:1}),n.add("dome","metal",s,2,0,3.55,c,.5,.4,.5,0,0,0,{tie:1}),n.gable("clay",r,3,0,3.96,c,1.5,1.1,.52,4,.16),n.list.slice(-8).forEach(f=>{f.tie=1}),n.add("cone","metal",s,0,0,4.64,c,.12,.36,.12);let h=(f,u,d,m,_,p,g)=>{for(let v of[-1,1])n.block(t,f,.1,d+v*.36,.5,.2,.24),n.post(o,f,.2,d+v*.36,u-.27,.15,2,"metal");n.logZ(i,f,u,d,1,.16,2,"metal"),n.add("drum","metal",p,3,f,u,d,m*2,.22,m*2,xn/2,0,0,{tie:1});for(let v=0;v<_;v++){let b=v/_*ji+g;n.add("box","metal",p,1,f+Math.cos(b)*(m+.07),u+Math.sin(b)*(m+.07),d,.2,.17,.2,0,0,b,{tie:1})}};n.sec(0),h(-1.95,1.08,-1.35,.64,12,s,0),h(1.95,1.08,-1.35,.64,12,i,.13),h(-.98,.55,-.75,.3,8,i,.2),h(.98,.55,-.75,.3,8,s,0);for(let f of[-1,1]){n.sec(1);for(let u=0;u<6;u++)n.add("hex","stone",u%2?t:e,4,f*2.65,.16+u*.32,-2.5,.66-u*.03,.32,.66-u*.03);n.add("crystal","crystal",l,2,f*2.65,2.4,-2.5,.42,1,.42)}n.sec(0);for(let f=0;f<7;f++)n.block(f%2?e:t,(f-3)*.72,.13,-.1+f%2*.1,.68,.26,.36);for(let f of[-1,1])n.add("lamp","lamp",a,0,f*1.44,.26+.17,-.1,.24,.34,.24)};var Ev=[[[-1.92,0,-.5],[1.92,1.925,-1.3],[0,0,-1.6]],[[-.3,0,-1.72],[-1.75,.65,-1.9,.13,.36],[1.745,0,-1.1,.15]],[[.5,0,-1.5],[-2.2,0,-1.25],[1,2.35,-1.67],[-1,2.35,-1.67]],[[-1.75,1.665,-1.55],[1.75,1.665,-1.55],[.95,0,-1.55]],[[-.44,0,-1.72],[1.48,0,-1.7],[-2.25,0,-.65]],[[.05,1.2,-2],[-1.95,0,-1.6],[.55,0,-.45]],[[0,0,-.93,.14,.38],[-1,1.42,-1.77],[1,1.42,-1.77]],[[.55,0,-1.15],[-1.4,0,-1.66,.14],[1.4,0,-1.66,.14],[0,0,-1.97]],[[-.34,0,-1.975],[1.7,2.355,-1.975],[.95,0,-.75],[-.95,0,-.75]],[[0,.6,-1.13],[-2.05,0,-1.5],[2.05,0,-1.5]],[[-1.4,0,-2,.15],[1.4,0,-1.65,.15,.38],[.33,0,-1.15,.15]],[[1.53,.56,-.95,.13,.28],[-1.63,0,-1.6],[-2.25,0,-.22],[-.72,0,-1.5]],[[0,0,-1.13,.15],[-1.75,0,-1.45,.14],[1.75,0,-1.45,.14],[2.35,1.8,-1.05,.12,.3]],[[0,1.63,-2.07,.14,.34],[-2.62,.2,-1.75,.14],[2.62,.2,-1.75,.14],[0,0,-.28,.14]],[[0,2.1,-2.2],[-2.3,0,-2.05,.13],[1.45,0,-1.9,.15],[0,0,-.9,.14]]];function am(n){let t=la(7120+121*n);return _n[n](t),t.sec(0),Ev[n].forEach(e=>t.keg(...e)),t.list}var Ke=n=>new Ct(n),ku=(n,t=0,e=1)=>n<t?t:n>e?e:n,Ts=(n,t,e)=>n+(t-n)*e,Di=(n,t,e)=>(e=ku((e-n)/(t-n)),e*e*(3-2*e)),As=(n,t)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},ca=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i;return s=s*s*(3-2*s),r=r*r*(3-2*r),Ts(Ts(As(e,i),As(e+1,i),s),Ts(As(e,i+1),As(e+1,i+1),s),r)},zu=(n,t)=>ca(n,t)*.5+ca(n*2.1+9,t*2.1)*.3+ca(n*4.3,t*4.3+5)*.2,Qi=[{top:4159672,hor:16768174,glow:16756832,gd:[-.3,.2,-1],sun:[-.72,.62,.62],sc:16768170,si:2.7,sky:11455986,gr:9075280,hi:1.25,fog:15259320,fd:.0115,g1:8824904,g2:12039765,r1:9140840,r2:11048316,dirt:12032618,hill:2.6,deep:3.4,wy:-2.7,water:4034458,mt:[7311242,9085092,11579566],cloud:.5,flora:{fir:44,tree:14,tuft:260,flower:90,rock:26},fl:[16048204,16184042,14702414],fly:"mote"},{top:3903440,hor:16770744,glow:16766602,gd:[.5,.3,-1],sun:[.7,.8,.55],sc:16771776,si:2.9,sky:12377332,gr:10516560,hi:1.25,fog:15916212,fd:.011,g1:11120716,g2:13810524,r1:11561544,r2:13602142,dirt:13869681,hill:1.6,deep:2.6,wy:-9,water:0,mt:[11572328,12888704,14469284],cloud:.35,flora:{poplar:16,tree:18,sun:80,tuft:240,flower:40,rock:20},fl:[16164924,16184042],fly:"mote"},{top:4882319,hor:13625048,glow:16052940,gd:[-.25,.35,-1],sun:[-.6,.85,.5],sc:15398618,si:2.3,sky:11851468,gr:5597258,hi:1.35,fog:12114124,fd:.02,g1:6261324,g2:8824922,r1:6253672,r2:8885386,dirt:9409656,hill:6.5,deep:4.2,wy:-3.4,water:4164218,mt:[6258808,8691866,11059898],cloud:.6,flora:{fir:30,tree:16,fern:60,tuft:220,rock:46},fly:"mote"},{top:6262708,hor:14872306,glow:16773856,gd:[.35,.16,-1],sun:[.66,.6,.6],sc:16182492,si:2.2,sky:12901616,gr:7373450,hi:1.45,fog:13689578,fd:.03,g1:14674670,g2:16186107,r1:6715530,r2:9084076,dirt:12766416,hill:3.6,deep:3.2,wy:-1.9,water:5215150,mt:[9414840,11584720,13688550],cloud:.7,flora:{fir:62,snowy:1,rock:34},fly:"snow"},{top:3114696,hor:16769712,glow:16770720,gd:[-.3,.5,-1],sun:[-.62,.9,.5],sc:16773320,si:3.1,sky:12901616,gr:12618316,hi:1.2,fog:16178868,fd:.0105,g1:15120232,g2:15912068,r1:12615238,r2:14458978,dirt:15517059,hill:2.2,dune:1,deep:2.8,wy:-9,water:0,mt:[13802078,14725756,15781792],cloud:.12,flora:{palm:12,cactus:14,tuft:60,rock:26},fly:"mote"},{top:1847144,hor:15764074,glow:16742986,gd:[.3,.05,-1],sun:[.55,.5,.7],sc:16757900,si:2.3,sky:8685768,gr:5916256,hi:1.5,fog:11038860,fd:.0135,g1:6258792,g2:8362604,r1:6706796,r2:8810634,dirt:11703166,hill:-4,deep:4,wy:-1.1,water:3103376,sea:1,mt:[6246272,8807566,11565712],cloud:.55,star:.5,flora:{palm:9,tree:6,tuft:110,flower:50,rock:26},fl:[15900864,16773328],fly:"spark",night:.8},{top:2765916,hor:10199740,glow:11186392,gd:[-.4,.25,-1],sun:[-.55,.8,.6],sc:15131380,si:2.7,sky:10792144,gr:6052454,hi:1.9,fog:8358054,fd:.019,g1:5665379,g2:8164468,r1:6054526,r2:8291484,dirt:9605016,hill:5.5,deep:4.6,wy:-2.6,water:3428476,mt:[4146792,5660292,7370912],cloud:1.1,flora:{fir:26,tuft:190,rock:50},fly:"rain",storm:1,night:.5},{top:1777496,hor:10123472,glow:8380640,gd:[.2,.4,-1],sun:[.5,.8,.6],sc:16770784,si:2.4,sky:10525936,gr:6968464,hi:1.7,fog:8155324,fd:.0165,g1:5214344,g2:8829084,r1:6640780,r2:9338036,dirt:10654908,hill:3.4,deep:4,wy:-2.4,water:4154032,mt:[4998280,6773414,9205956],cloud:.3,star:1,aurora:1,flora:{crys:46,tree:12,tuft:190,flower:70,rock:24},leaf:10648272,fl:[9498864,14725375],fly:"spark",night:.9},{top:3964832,hor:16765088,glow:16759932,gd:[-.5,.2,-1],sun:[-.7,.7,.55],sc:16766630,si:2.6,sky:11850976,gr:9067072,hi:1.3,fog:15251604,fd:.0165,g1:9083472,g2:11577948,r1:10115648,r2:12746328,dirt:12618854,hill:8,canyon:1,deep:4,wy:-2.5,water:4168856,mt:[11038810,12618866,14463124],cloud:.4,fall:1,flora:{tree:16,palm:0,fern:40,tuft:190,rock:40},fly:"mote"},{top:4154048,hor:16763060,glow:16769184,gd:[0,.16,-1],sun:[.6,.62,.65],sc:16770240,si:2.6,sky:13158644,gr:11571356,hi:1.4,fog:15779020,fd:.0095,g1:9416844,g2:12634266,r1:10129070,r2:12629196,dirt:14208212,hill:-7,deep:7,wy:-9,water:0,clouds:1,mt:[11048128,13019332,14991556],cloud:.5,star:.15,flora:{poplar:6,tree:8,tuft:170,flower:90,rock:18},fl:[16777215,16766576,13150452],fly:"spark",fc:16773312},{top:5212856,hor:16767400,glow:16757866,gd:[.35,.18,-1],sun:[.74,.6,.58],sc:16765594,si:2.8,sky:12374248,gr:9857084,hi:1.25,fog:15781796,fd:.0115,g1:11573822,g2:13674568,r1:9071188,r2:11307626,dirt:12884582,hill:3,deep:3,wy:-2.3,water:4883604,mt:[11042908,12885112,14204576],cloud:.65,leaf:14186540,flora:{tree:34,poplar:10,fir:8,tuft:250,flower:30,rock:22},fl:[15245360,16184042],fly:"petal",fc:14715440},{top:2637914,hor:12630184,glow:16767136,gd:[-.45,.1,-1],sun:[-.6,.62,.66],sc:16770756,si:2.6,sky:10137800,gr:5134944,hi:1.7,fog:8689316,fd:.0155,g1:6257244,g2:8821354,r1:5134952,r2:7635084,dirt:9079942,hill:-4,deep:4,wy:-1,water:3104628,sea:1,mt:[5531772,7373978,9610420],cloud:1.1,flora:{fir:12,tuft:170,fern:20,rock:60},fly:"rain",storm:1,night:.45},{top:1840160,hor:9058852,glow:16742956,gd:[.1,.02,-1],sun:[-.5,.75,.75],sc:16768192,si:2.9,sky:10525888,gr:12610108,hi:2,fog:6961724,fd:.0145,g1:5919848,g2:7629952,r1:4867160,r2:7103092,dirt:9208456,hill:7.5,deep:4,wy:-2.1,water:16738844,lava:1,mt:[4864592,6440024,8409178],cloud:.8,flora:{rock:74,tuft:30,crys:0},fly:"spark",fc:16747056,night:.8},{top:5937872,hor:16769252,glow:16773340,gd:[-.3,.3,-1],sun:[-.68,.8,.6],sc:16773340,si:2.7,sky:13688052,gr:9076840,hi:1.35,fog:15783132,fd:.0125,g1:8366170,g2:10797168,r1:8025216,r2:10525348,dirt:13680808,hill:3.6,deep:3,wy:-1.9,water:5216928,mt:[9216180,11581644,14210272],cloud:.45,leaf:16033988,flora:{tree:40,fir:8,tuft:220,flower:90,fern:20,rock:26},fl:[16777215,16298188],fly:"petal",fc:16762072},{top:1054780,hor:6057136,glow:16767120,gd:[.25,.22,-1],sun:[.52,.78,.66],sc:16772296,si:2.6,sky:9215200,gr:4868720,hi:1.75,fog:5135512,fd:.0145,g1:12898534,g2:14871286,r1:5002880,r2:7371942,dirt:11055308,hill:4.4,deep:4.4,wy:-2.4,water:3957928,mt:[3687548,5661852,8425664],cloud:.25,star:1,aurora:1,flora:{fir:54,snowy:1,rock:30},fly:"snow",night:.7}],Ni={x:3.35,z0:-3.75,z1:1.35},jn=6.35;function Rv(n,t){return(e,i)=>{let s=zu(e*.22+t,i*.22)-.5,r=ca(e*.9+t*3,i*.9)-.5,o=Math.max(0,Math.abs(e)-Ni.x+r*.3),a=Math.max(0,i<0?Ni.z0-i:0),l=1-Di(0,2.6,Math.hypot(o,a)),c=s*1.1+r*.25,h=Di(3.6,13,Math.hypot(e*1.1,Math.min(0,i+3)*.8));n.hill>0?(c+=h*n.hill*(.35+zu(e*.11+t,i*.11)*1.3)-Di(4,14,-i)*(n.canyon?0:1.6),n.dune&&(c+=Math.sin(e*.55+i*.32+s*4)*.5*h),n.canyon&&(c=Ts(c,Math.floor(c/1.5)*1.5+Di(.72,1,c/1.5-Math.floor(c/1.5))*1.5,.8))):c+=h*n.hill*(.7+s),c*=1-l;let f=3.45+Math.sin(e*.42+t)*.25+r*.5,u=1.55,d=1-Di(u*.62,u*1.3,Math.abs(i-f));c=Ts(c,-n.deep+r*.5,d);let m=Di(4.6,5.3,i+r*.25)*(1-Di(1.7,4.2,Math.abs(e)));return c=Ts(c,0,m),i>5&&(c=Ts(c,Math.min(c,.1+Math.abs(e)*.12),.8)),c}}function Cv(n,t,e){let i=[],s=[];for(let L=-46;L<=46;L++)i.push(Math.sign(L)*(Math.abs(L)*.2+Math.pow(Math.abs(L)/46,3)*26));for(let L=0;L<=84;L++){let U=L-58;s.push(U>=0?U*.25+5-1:4+U*.2-Math.pow(-U/58,3)*26)}let r=i.length,o=s.length,a=new Float32Array(r*o*3),l=bs(e+5);for(let L=0;L<o;L++)for(let U=0;U<r;U++){let D=i[U]+(l()-.5)*.09,O=s[L]+(l()-.5)*.09,G=(L*r+U)*3;a[G]=D,a[G+1]=t(D,O),a[G+2]=O}let c=(r-1)*(o-1)*6,h=new Float32Array(c*3),f=new Float32Array(c*3),u=new Float32Array(c*3),d=Ke(n.g1),m=Ke(n.g2),_=Ke(n.r1),p=Ke(n.r2),g=Ke(n.dirt),v=new Ct,b=new P,y=new P,A=new P,M=new P,x=new P,T=0,C=(L,U,D)=>{b.fromArray(a,L*3),y.fromArray(a,U*3),A.fromArray(a,D*3),M.subVectors(y,b),x.subVectors(A,b),M.cross(x).normalize();let O=(b.x+y.x+A.x)/3,G=(b.y+y.y+A.y)/3,Y=(b.z+y.z+A.z)/3,H=ca(O*.8+3,Y*.8),K=As(T,7);if(M.y>.8){v.copy(d).lerp(m,ku(H*1.2-.1+(K-.5)*.3));let q=1-Di(.2,1.1,Math.max(Math.abs(O)-Ni.x+.5,Y<0?Ni.z0+.5-Y:0)),tt=Y>4.7?1-Di(.7,1.7,Math.hypot(O,Y-jn-.1)):0;v.lerp(g,Math.max(q*(.62+H*.35),tt*.8)*(G<.4&&G>-.4?1:0))}else{let q=.5+.5*Math.sin(G*4.2+H*2.2);v.copy(_).lerp(p,ku(q*.8+(K-.5)*.4)),M.y>.55&&v.lerp(d,.35)}v.multiplyScalar(.94+K*.12),G<-.5&&v.multiplyScalar(Ts(1,.62,Di(-.5,-n.deep,G)));for(let q of[b,y,A])h.set([q.x,q.y,q.z],T*3),f.set([v.r,v.g,v.b],T*3),T++};for(let L=0;L<o-1;L++)for(let U=0;U<r-1;U++){let D=L*r+U,O=D+1,G=D+r,Y=G+1;(U+L)%2?(C(D,G,O),C(O,G,Y)):(C(D,G,Y),C(D,Y,O))}let R=new Ie;return R.setAttribute("position",new yn(h,3)),R.setAttribute("color",new yn(f,3)),R.setAttribute("aM",new yn(u,3)),R.computeVertexNormals(),R}function Iv(n,t){let e=[],i=[],s=new Ct;n.mt.forEach((o,a)=>{let l=-44-a*15,c=60+a*22,h=34,f=[],u=[],d=[];for(let _=0;_<=h;_++){let p=(_/h-.5)*c*2,g=(1.6+a*2.9)*(.35+zu(p*.035+t+a*7,a*3)*1.35)+(_%2?1.1:0)*(n.dune?.2:1);n.canyon&&(g=Math.round(g/2.4)*2.4+1),n.sea&&(g=g*.7-1),f.push([p,g,l]),u.push([p+(As(_,a)-.5)*3,g*.45,l+5+As(_,a+9)*2]),d.push([p,-16,l+13])}let m=(_,p,g)=>{s.set(o).multiplyScalar(.92+As(e.length,a)*.16),(n===Qi[3]||a===2&&n===Qi[0])&&(_[1]+p[1]+g[1])/3>6&&s.lerp(Ke(16777215),.35);for(let v of[_,p,g])e.push(...v),i.push(s.r,s.g,s.b)};for(let _=0;_<h;_++)for(let[p,g]of[[f,u],[u,d]])m(p[_],g[_],g[_+1]),m(p[_],g[_+1],p[_+1])});let r=new Ie;return r.setAttribute("position",new $t(e,3)),r.setAttribute("color",new $t(i,3)),r.setAttribute("aM",new $t(new Float32Array(e.length),3)),r.computeVertexNormals(),r}var Vu=`float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + 1.), f.x), f.y); }`;function Pv(n){return new Qe({side:on,depthWrite:!1,fog:!1,uniforms:{uTime:fe.uTime,a:{value:Ke(n.top)},b:{value:Ke(n.hor)},g:{value:Ke(n.glow)},d:{value:new P(...n.gd).normalize()},cl:{value:n.cloud},st:{value:n.star||0},au:{value:n.aurora||0},fl:fe.uFlash,lit:{value:Ke(n.sc)},dk:{value:n.storm?.45:1}},vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 v; uniform vec3 a, b, g, d, lit; uniform float cl, st, au, uTime, fl, dk; ${Vu}
void main(){ vec3 r = normalize(v); float y = max(r.y, 0.); vec3 c = mix(b, a, pow(smoothstep(-.02, .25, y), .8));
 float s = max(dot(r, d), 0.); c += g * (pow(s, 5.) * .34 + pow(s, 42.) * .5); c += vec3(1.1, .95, .7) * smoothstep(.9975, .9991, s) * step(st, .4) * step(.9, dk);
 vec2 p = r.xz / (y + .16) * 1.15 + uTime * .006; float n = vn(p) * .5 + vn(p * 2.1 + 4.) * .3 + vn(p * 4.4) * .2;
 float k = smoothstep(.62 - cl * .28, .86 - cl * .2, n) * smoothstep(.02, .16, y) * min(1., cl + .35); vec3 cc = mix(mix(b, a, .55) * .82, mix(vec3(1.), lit, .55), smoothstep(.45, .85, vn(p * 2.1 + d.xz * .22 + 4.)) * dk); c = mix(c, cc, k * .78);
 vec2 q = r.xz / (y + .35) * 46.; float t = h21(floor(q)); vec2 o = fract(q) - .5; c += st * (1. - k) * step(.93, t) * smoothstep(.2, .02, length(o)) * (.55 + .45 * sin(uTime * 2. + t * 90.)) * smoothstep(.05, .3, y);
 if (au > 0.) { float x = r.x * 3.2 + .6 * sin(r.x * 4. + uTime * .16); float e = .32 + .08 * sin(x * 1.6 + uTime * .11); float w = smoothstep(e - .02, e + .03, y) * smoothstep(e + .42, e + .06, y); w *= .5 + .5 * vn(vec2(x * 5.5, uTime * .3)); c += w * mix(vec3(.12, .95, .72), vec3(.62, .25, .95), smoothstep(e, e + .34, y)) * .62; }
 c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.18) * 1.16; c += fl * vec3(.55, .58, .8) * (.4 + k); gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}function Lv(n){return new Qe({fog:!0,uniforms:Mc.merge([mt.fog,{w:{value:Ke(n.water)},a:{value:Ke(n.top)},b:{value:Ke(n.hor)},s:{value:new P(...n.gd).normalize()},g:{value:Ke(n.glow)},sea:{value:n.sea||0},lava:{value:n.lava||0}}]),vertexShader:`varying vec3 p; #include <fog_pars_vertex>
void main(){ p = (modelMatrix * vec4(position, 1.)).xyz; vec4 mvPosition = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mvPosition; #include <fog_vertex>
}`.replace(/ #include/g,`
#include`).replace(/> *\n?void/,`>
void`),fragmentShader:`varying vec3 p; uniform vec3 w, a, b, s, g; uniform float uTime, sea, lava; ${Vu}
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
 }`})}var Bu={fir(n){let t=new Be(n.seed),e=n.snowy,i=s=>Math.max(0,s.y)*.5;t.rod([0,0,0],[0,.5,0],.07,7031348,{n:6});for(let s=0;s<4;s++)t.put(new Rr(.46-s*.09,.62,7,1),t.at([0,.5+s*.33,0],[1,1,1],[.05*(s%2),s*1.3,0]),e?[14083818,15003634,15660792,16777215][s]:[3959360,4684106,5671506,7052380][s],{flat:!0,vary:.12,wind:i,tint:r=>e&&r<-.25?.5:1});return t.geo()},tree(n){let t=new Be(n.seed),e=n.leaf||7313992,i=r=>Math.max(0,r.y-.3)*.5,s=Ke(e);return t.rod([0,0,0],[.04,.75,0],.075,8017464,{n:6,top:.05}),[[0,1.12,0,.95],[.32,.88,.1,.6],[-.3,.95,-.12,.62],[.05,1.42,.05,.58]].forEach((r,o)=>t.rock(r.slice(0,3),[r[3],r[3]*.82,r[3]],s.clone().multiplyScalar(.86+o*.1).getHex(),{wind:i,vary:.13})),t.geo()},poplar(n){let t=new Be(n.seed),e=i=>Math.max(0,i.y-.3)*.45;return t.rod([0,0,0],[0,.5,0],.06,8017464,{n:6}),t.rock([0,1.25,0],[.55,1.9,.55],7245374,{wind:e,d:1,vary:.14}),t.rock([.03,1.75,0],[.36,1.4,.36],8823882,{wind:e,vary:.12}),t.geo()},palm(n){let t=new Be(n.seed),e=s=>s.y*.5,i=[0,0,0];for(let s=0;s<5;s++){let r=[s*s*.014+.02,(s+1)*.32,0];t.rod(i,r,.075-s*.006,10121544,{n:7,wind:e,vary:.12}),i=r}for(let s=0;s<8;s++){let r=s/8*Pi,o=[Math.sin(r),Math.cos(r)];t.beam(i,[i[0]+o[0]*.42,i[1]+.13,o[1]*.42],.13,6131524,{d:.025,wind:e}),t.beam([i[0]+o[0]*.4,i[1]+.13,o[1]*.4],[i[0]+o[0]*.82,i[1]-.2,o[1]*.82],.1,7841874,{d:.02,wind:e})}for(let s=0;s<3;s++)t.ball([i[0]+Math.sin(s*2.1)*.09,i[1]-.06,Math.cos(s*2.1)*.09],.1,8014888,{n:7,k:5});return t.geo()},cactus(n){let t=new Be(n.seed),e=6262614;return t.rod([0,0,0],[0,.9,0],.11,e,{n:8,top:.1}),t.ball([0,.9,0],.2,e,{n:8,k:5}),t.rod([.08,.4,0],[.28,.46,0],.06,e,{n:7}),t.rod([.28,.44,0],[.28,.74,0],.06,e,{n:7}),t.rod([-.08,.55,0],[-.25,.6,0],.05,e,{n:7}),t.rod([-.25,.58,0],[-.25,.82,0],.05,e,{n:7}),t.ball([0,1.01,0],.09,15227514,{n:6,k:4}),t.geo()},tuft(n){let t=new Be(n.seed);for(let e=0;e<5;e++){let i=e*1.26+.3,s=Math.sin(i)*.06,r=Math.cos(i)*.06;t.put(new Rr(.026,.3,3,1),t.at([s*1.5,.13,r*1.5],[1,.8+e%3*.2,1],[r*3.4,i,-s*3.4]),n.tuft,{flat:!0,vary:.14,wind:o=>o.y*2.2,tint:o=>o>0?1.25:.75})}return t.geo()},fern(n){let t=new Be(n.seed);for(let e=0;e<6;e++){let i=e/6*Pi;t.beam([0,.04,0],[Math.sin(i)*.24,.2,Math.cos(i)*.24],.07,5605960,{d:.015,wind:s=>s.y}),t.beam([Math.sin(i)*.23,.2,Math.cos(i)*.23],[Math.sin(i)*.42,.1,Math.cos(i)*.42],.05,7316314,{d:.012,wind:s=>s.y})}return t.geo()},sun(n){let t=new Be(n.seed),e=i=>i.y*.7;return t.rod([0,0,0],[0,.72,0],.018,7179322,{n:5,wind:e}),t.box([.08,.36,0],[.15,.015,.08],8034882,{wind:e}),t.put(new hi(.15,.15,.025,10),t.at([0,.76,.03],[1,1,1],[1.25,0,0]),16168992,{flat:!0,wind:e}),t.put(new hi(.075,.08,.045,8),t.at([0,.765,.045],[1,1,1],[1.25,0,0]),5912608,{flat:!0,wind:e}),t.geo()},flower(n){let t=new Be(n.seed);for(let e=0;e<3;e++){let i=Math.sin(e*2.1)*.09,s=Math.cos(e*2.1)*.09,r=.13+e*.04,o=a=>a.y*2;t.rod([i,0,s],[i,r,s],.007,6261312,{n:4,wind:o}),t.rock([i,r,s],[.07,.045,.07],16777215,{d:0,wind:o})}return t.geo()},rock(n){let t=new Be(n.seed);return t.rock([0,.12,0],[.6,.42,.5],n.rock),t.rock([.3,.06,.16],[.28,.22,.26],n.rock),t.geo()},crys(n){let t=new Be(n.seed);for(let e=0;e<4;e++){let i=e*1.7,s=[.9,.6,.5,.42][e],r=e?Math.sin(i)*.16:0,o=e?Math.cos(i)*.16:0;t.put(new hi(0,.1*s+.04,.5*s,5),t.at([r,s*.72,o],[1,1,1],[o*1.6,0,-r*1.6]),[10475775,12623103,9433312,14723327][e],{flat:!0,metal:.35,glow:.35,vary:.1}),t.put(new hi(.1*s+.04,.06*s,.5*s,5),t.at([r*.7,s*.24,o*.7],[1,1,1],[o*1.6,0,-r*1.6]),[8368368,10517216,7327944,12617960][e],{flat:!0,metal:.35,glow:.25,vary:.1})}return t.geo()},puff(n){let t=new Be(n.seed);return[[0,0,0,2],[1.1,-.1,.2,1.4],[-1.1,-.15,-.1,1.5],[.4,.4,-.3,1.2],[-.5,.3,.4,1.1]].forEach(e=>t.rock(e.slice(0,3),[e[3],e[3]*.62,e[3]],16774384,{vary:.03,d:2})),t.geo()}},Dv={fir:[1,2.1],tree:[.9,1.6],poplar:[1,1.7],palm:[1,1.6],cactus:[.7,1.3],tuft:[.7,1.5],fern:[.7,1.3],sun:[.8,1.3],flower:[.8,1.4],rock:[.4,1.5],crys:[.5,1.9]},Nv={fir:1,tree:1,poplar:1,palm:1,crys:1,rock:1,cactus:1,sun:1};function Uv(n){let t=n.fly,e={mote:70,snow:320,rain:420,spark:90,petal:150}[t],i=new _s,s=bs(3),r=t==="rain";i.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=e,i.setAttribute("o",new Zn(Float32Array.from({length:e*4},s),4));let o=n.fc||{mote:n.sc,snow:16777215,rain:11845860,spark:n===Qi[5]?16762976:11072767}[t],a=new Qe({transparent:!0,depthWrite:!1,blending:t==="spark"||t==="mote"?Oo:ys,uniforms:{uTime:fe.uTime,c:{value:Ke(o)}},vertexShader:"attribute vec4 o; varying vec2 u; varying float a; uniform float uTime; void main(){ u = position.xy; vec3 p = vec3(o.x * 14. - 7., o.y * 8., o.z * 15. - 7.); float t = uTime;"+{rain:"p.y = mod(p.y - t * (9. + o.w * 3.), 8.) - 1.5; p.x -= p.y * .12;",snow:"p.y = mod(p.y - t * (.5 + o.w * .4), 8.) - 1.; p.x += sin(t * .8 + o.w * 40.) * .4;",petal:"p.y = mod(p.y - t * (.35 + o.w * .3), 7.) - .6; p.x = mod(p.x + 7. + t * .5 + sin(t * .9 + o.w * 40.) * .5, 14.) - 7.; p.z += cos(t * .7 + o.w * 30.) * .4;",spark:"p.y = .2 + mod(p.y * .6 + t * .12 * (.4 + o.w), 4.2); p.x += sin(t * .6 + o.w * 40.) * .6; p.z += cos(t * .5 + o.w * 30.) * .5;",mote:"p.y = .2 + mod(p.y + t * .1, 5.); p.x = mod(p.x + 7. + t * .25, 14.) - 7.;"}[t]+`vec4 v = viewMatrix * vec4(p, 1.); a = ${t==="spark"?".45 + .55 * sin(t * 2.4 + o.w * 60.)":t==="mote"?".28 * (.5 + .5 * sin(t + o.w * 60.))":t==="rain"?".34":".85"}; a *= smoothstep(1., 3., -v.z); ${t==="petal"?"float w = t * (1.5 + o.w * 2.) + o.w * 60.; vec2 e = position.xy * vec2(.055, .034 * (.35 + .65 * abs(sin(w)))); v.xy += mat2(cos(w), sin(w), -sin(w), cos(w)) * e;":""} v.xy += position.xy * ${t==="petal"?"0.":r?"vec2(.011, .22)":t==="snow"?"(.022 + .026 * o.w)":"(.03 + .035 * o.w)"}; ${r?"v.x += position.y * .026;":""} gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 u; varying float a; uniform vec3 c; void main(){ float d = ${r?"1. - abs(u.x)":t==="petal"?"smoothstep(1., .8, length(u))":"smoothstep(1., .15, length(u))"}; gl_FragColor = vec4(c, d * a);
#include <colorspace_fragment>
}`}),l=new be(i,a);return l.frustumCulled=!1,l.renderOrder=5,l}function Fv(n){let t=new Ai(1.7,8,1,12),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getY(s);e.setZ(s,r>3?-(r-3)*1.2:0)}let i=new Qe({transparent:!0,side:Jn,uniforms:{uTime:fe.uTime,w:{value:Ke(9426128)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 u; uniform float uTime; uniform vec3 w; ${Vu} void main(){ float n = vn(vec2(u.x * 9., u.y * 5. + uTime * 2.6)) * .6 + vn(vec2(u.x * 22., u.y * 9. + uTime * 4.)) * .4; vec3 c = mix(w, vec3(1.), smoothstep(.42, .72, n) + smoothstep(.16, 0., u.y)); float a = smoothstep(0., .1, u.x + (n - .5) * .1) * smoothstep(1., .9, u.x + (n - .5) * .1); gl_FragColor = vec4(c, a * .94);
#include <colorspace_fragment>
}`});return new be(t,i)}fe.uFlash={value:0};var Dc=class{constructor(t,e=1){this.scene=t,this.density=e,this.wm=jo(!0),this.tm=jo(!1),this.root=null,this.flash=0,this.next=4}dispose(){this.root&&(this.scene.remove(this.root),this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material!==this.wm&&t.material!==this.tm&&t.material.dispose(),t.isInstancedMesh&&t.dispose(),t.isLight&&t.shadow&&t.shadow.dispose()}),this.root=null)}build(t){if(this.root&&this.i===t)return;this.dispose();let e=this.L=Qi[t],i=t*13.7+2,s=this.H=Rv(e,i),r=bs(t*97+11),o=this.root=new Ze;this.scene.add(o),this.i=t,this.scene.fog=new _o(e.fog,e.fd);let a=this.sun=new Uo(e.sc,e.si);a.position.set(...e.sun).multiplyScalar(16),a.target.position.set(0,0,0),a.castShadow=!0;let l=a.shadow;l.camera.left=-7.5,l.camera.right=7.5,l.camera.top=8.5,l.camera.bottom=-8.5,l.camera.near=1,l.camera.far=34,l.bias=-6e-4,l.normalBias=.035,l.radius=2.5,l.intensity=.88,o.add(a,a.target),this.hemi=new Io(e.sky,e.gr,e.hi),o.add(this.hemi),this.si=e.si,this.hiI=e.hi,fe.uSkyT.value.set(e.top),fe.uSkyH.value.set(e.hor),fe.uGrd.value.set(e.gr),fe.uSunC.value.set(e.sc).multiplyScalar(e.si*.5),fe.uGlow.value=e.night?.7:.25,fe.uWind.value=e.storm?2.4:1,fe.uFlash.value=0;let c=(_,p,g=1,v=0)=>{let b=new be(_,p);return b.receiveShadow=!!g,b.castShadow=!!v,o.add(b),b},h=c(new Hs(140,24,16),Pv(e),0);if(h.renderOrder=-2,h.frustumCulled=!1,this.sky=h,c(Cv(e,s,t+1),this.tm),c(Iv(e,i),this.tm,0),e.water){let _=Lv(e);_.uniforms.uTime=fe.uTime,c(new Ai(130,90).rotateX(-Math.PI/2),_,0).position.set(0,e.wy,-26)}if(e.fall){let _=Fv(e),p=2.35;_.position.set(3.1,1.6,-7.4),_.scale.set(1.15,.92,1),o.add(_)}let f=new je,u=new Ct,d={seed:t+3,snowy:e.flora.snowy,leaf:e.leaf,tuft:Ke(e.g2).multiplyScalar(.95).getHex(),rock:e.r2};for(let[_,p]of Object.entries(e.flora)){if(!Bu[_]||!p)continue;let g=Nv[_],v=Math.round(p*(g?1:this.density)),b=new Xi(Bu[_](d),this.wm,v),y=0,A=0,[M,x]=Dv[_];for(;y<v&&A++<v*40;){let T=!g&&r()<.5,C=T?(r()-.5)*9:(r()-.5)*(g?30:16),R=T?r()<.3?5.2+r()*2.6:-6+r()*8:g?-26+r()*27.5:-11+r()*13,L=s(C,R);if(Math.abs(s(C+.25,R)-s(C-.25,R))+Math.abs(s(C,R+.25)-s(C,R-.25))>(_==="rock"?.9:.42)||L<e.wy+.15||L<-1.6||Math.abs(C)<Ni.x+(g?.5:-.2)&&R>Ni.z0-(g?.9:.1)&&R<1.6||R>4.6&&(Math.hypot(C,R-jn)<1.15||g)||g&&_!=="rock"&&Math.abs(C)<5.2&&R>.6)continue;let O=(M+r()*(x-M))*(g&&_!=="rock"&&R<-12?1.35:1);f.position.set(C,L-.03,R),f.rotation.set(0,r()*Pi,0),f.scale.set(O,O*(.9+r()*.25),O),f.updateMatrix(),b.setMatrixAt(y,f.matrix),_==="flower"?u.set(e.fl[r()*e.fl.length|0]):u.setScalar(.86+r()*.28),b.setColorAt(y,u),y++}b.count=y,b.castShadow=!!g,b.receiveShadow=!0,b.frustumCulled=!1,o.add(b)}let m=new Be(t+70);for(let _=0;_<7;_++){let p=_%2?1:-1,g=p*(1.35+(_>>1)*.28+r()*.2),v=jn-.9+(_>>1)*.5;m.rock([g,s(g,v)+.08,v],[.4+r()*.3,.3+r()*.3,.4+r()*.3],e.r2,{r:[0,r()*6,0]})}if(c(m.geo(),this.tm,1,1),e.clouds){let _=new Xi(Bu.puff(d),this.wm,90);for(let p=0;p<90;p++){let g=p/90,v=3.4-g*44,b=5+g*34;f.position.set((r()-.5)*2*b,-4.2-r()*1.2+(p<14?.8:0),p<14?3.4+(r()-.5):v);let y=1+g*2.4+r()*.6;f.scale.set(y*1.3,y,y),f.rotation.set(0,r()*6,0),f.updateMatrix(),_.setMatrixAt(p,f.matrix)}_.frustumCulled=!1,o.add(_)}this.fly=Uv(e),o.add(this.fly),this.next=3}ground(t,e){return Math.abs(t)<Ni.x-.1&&e>Ni.z0&&e<1.3?Math.max(0,this.H(t,e)):this.H(t,e)}update(t){if(this.L.storm){this.next-=t,this.next<0&&(this.next=5+Math.random()*7,this.flash=1,this.onFlash&&this.onFlash()),this.flash=Math.max(0,this.flash-t*2.6);let e=this.flash>0?this.flash*(Math.sin(this.flash*26)*.35+.65):0;fe.uFlash.value=e,this.hemi.intensity=this.hiI+e*2.6}}};var Xr=[["\u0420\u0443\u0447\u043D\u0438\u0439 \u043A\u0438\u0434\u043E\u043A","\u041D\u0435\u0440\u0456\u0432\u043D\u0438\u0439 \u0441\u0456\u0440\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041F\u0440\u0430\u0449\u0430","\u041E\u0432\u0430\u043B\u044C\u043D\u0430 \u0440\u0456\u0447\u043A\u043E\u0432\u0430 \u0433\u0430\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u043E\u0433\u0430\u0442\u043A\u0430","\u0422\u0435\u043C\u043D\u0430 \u0433\u043B\u0438\u043D\u044F\u043D\u0430 \u043A\u0443\u043B\u044C\u043A\u0430","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u041C\u0435\u0442\u0430\u043B\u044C\u043D\u0430 \u043F\u0430\u043B\u0438\u0446\u044F","\u0412\u0438\u0433\u043D\u0443\u0442\u0430 \u043F\u0430\u043B\u0438\u0446\u044F \u0437\u0456 \u0441\u0432\u0456\u0442\u043B\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0420\u0443\u0447\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A \xAB\u0421\u0442\u0440\u0456\u043B\u0430\xBB","\u0414\u0440\u043E\u0442\u0438\u043A \u0456\u0437 \u0431\u0456\u043B\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0420\u0443\u0447\u043D\u0456 \u0437\u0430\u0441\u043E\u0431\u0438"],["\u0410\u0440\u0431\u0430\u043B\u0435\u0442","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u0447\u0435\u0440\u0432\u043E\u043D\u0438\u043C \u043E\u043F\u0435\u0440\u0435\u043D\u043D\u044F\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0421\u0442\u0430\u043D\u043A\u043E\u0432\u0438\u0439 \u0430\u0440\u0431\u0430\u043B\u0435\u0442","\u0414\u043E\u0432\u0433\u0438\u0439 \u0431\u043E\u043B\u0442 \u0456\u0437 \u043C\u0435\u0442\u0430\u043B\u0435\u0432\u0438\u043C \u043D\u0430\u043A\u043E\u043D\u0435\u0447\u043D\u0438\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u0430\u043B\u0456\u0441\u0442\u0430","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0441\u043F\u0438\u0441 \u0456\u0437 \u0442\u0435\u043C\u043D\u0438\u043C \u0434\u0440\u0435\u0432\u043A\u043E\u043C","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u041E\u043D\u0430\u0433\u0440","\u0421\u0432\u0456\u0442\u043B\u0435 \u043A\u0430\u043C\u2019\u044F\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0422\u0440\u0435\u0431\u0443\u0448\u0435\u0442","\u0422\u0435\u0441\u0430\u043D\u0435 \u0433\u0440\u0430\u043D\u0456\u0442\u043D\u0435 \u044F\u0434\u0440\u043E","\u0414\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0456 \u043C\u0430\u0448\u0438\u043D\u0438"],["\u0411\u043E\u043C\u0431\u0430\u0440\u0434\u0430","\u0412\u0435\u043B\u0438\u043A\u0435 \u0441\u0432\u0456\u0442\u043B\u043E-\u0441\u0456\u0440\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u0427\u0430\u0432\u0443\u043D\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0427\u043E\u0440\u043D\u0435 \u043B\u0438\u0442\u0435 \u044F\u0434\u0440\u043E \u0437\u0456 \u0448\u0432\u043E\u043C","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041C\u043E\u0440\u0442\u0438\u0440\u0430","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u043C\u0456\u0434\u043D\u043E\u044E \u043A\u0440\u0438\u0448\u043A\u043E\u044E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u043B\u044C\u043E\u0432\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u041D\u0435\u0432\u0435\u043B\u0438\u043A\u0435 \u0431\u0440\u043E\u043D\u0437\u043E\u0432\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\u041F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","\u0422\u0435\u043C\u043D\u0435 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0435 \u044F\u0434\u0440\u043E","\u041B\u0438\u0432\u0430\u0440\u043D\u0430 \u0434\u043E\u0431\u0430"],["\xAB\u041C\u043E\u043B\u043E\u0442\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0441\u0442\u0430\u043B\u0435\u0432\u0438\u0439 \u0446\u0438\u043B\u0456\u043D\u0434\u0440","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0411\u0443\u0440\xBB","\u0420\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u0439 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u0439 \u043A\u043E\u043D\u0443\u0441","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u041A\u043E\u0432\u0430\u043B\u044C\xBB","\u041A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u043E\u0431\u0456\u0434\u043A\u043E\u043C","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0456\u0437\xBB","\u041E\u043A\u0440\u0443\u0433\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0456\u0437 \u0431\u0456\u043B\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0412\u0435\u0436\u0430\xBB","\u041C\u0430\u0442\u043E\u0432\u0430 \u0448\u0435\u0441\u0442\u0438\u0433\u0440\u0430\u043D\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0406\u043D\u0434\u0443\u0441\u0442\u0440\u0456\u0430\u043B\u044C\u043D\u0456 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"],["\xAB\u0422\u0440\u0456\u0430\u0434\u0430\xBB","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u043E\u0445\u0440\u0438\u0441\u0442\u043E\u044E \u0441\u043C\u0443\u0433\u043E\u044E","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041A\u0430\u0441\u043A\u0430\u0434\xBB","\u041F\u043B\u0430\u0441\u043A\u0438\u0439 \u0433\u0440\u0430\u0444\u0456\u0442\u043E\u0432\u0438\u0439 \u0437\u0430\u0440\u044F\u0434 \u0456\u0437 \u0436\u043E\u0432\u0442\u0438\u043C \u0442\u043E\u0440\u0446\u0435\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0412\u0456\u044F\u043B\u043E\xBB","\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0443 \u0444\u043E\u0440\u043C\u0456 \u043A\u0440\u0430\u043F\u043B\u0456","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0413\u0440\u0435\u0431\u0456\u043D\u044C\xBB","\u0412\u0443\u0437\u044C\u043A\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0440\u0435\u0431\u0440\u0438\u0441\u0442\u0438\u043C \u043A\u043E\u0436\u0443\u0445\u043E\u043C","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0420\u0456\u0439\xBB","\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430 \u043C\u0430\u0442\u043E\u0432\u0430 \u0433\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0430 \u0441\u0444\u0435\u0440\u0430","\u0417\u0430\u043B\u043F\u043E\u0432\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0421\u0442\u0440\u0438\u0436\xBB","\u0412\u0438\u0434\u043E\u0432\u0436\u0435\u043D\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0431\u0443\u0440\u0448\u0442\u0438\u043D\u043E\u0432\u0438\u043C \u043A\u0456\u043B\u044C\u0446\u0435\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0431\u0440\u0456\u0439\xBB","\u041F\u043B\u0430\u0441\u043A\u0430 \u0441\u0440\u0456\u0431\u043B\u044F\u0441\u0442\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041C\u0430\u044F\u043A\xBB","\u041A\u0435\u0440\u0430\u043C\u0456\u0447\u043D\u0430 \u043A\u0430\u043F\u0441\u0443\u043B\u0430 \u0437 \u0431\u0456\u0440\u044E\u0437\u043E\u0432\u043E\u044E \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u044E","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u041E\u0440\u0431\u0456\u0442\u0430\xBB","\u0422\u0435\u043C\u043D\u0438\u0439 \u0434\u0438\u0441\u043A \u0456\u0437 \u043C\u0456\u0434\u043D\u0438\u043C \u0446\u0435\u043D\u0442\u0440\u043E\u043C","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"],["\xAB\u0417\u0435\u043D\u0456\u0442\xBB","\u0414\u043E\u0432\u0433\u0438\u0439 \u0440\u0435\u0437\u043E\u043D\u0430\u0442\u043E\u0440 \u0456\u0437 \u0434\u0432\u043E\u043C\u0430 \u043E\u0445\u0440\u0438\u0441\u0442\u0438\u043C\u0438 \u043A\u0456\u043B\u044C\u0446\u044F\u043C\u0438","\u0412\u0438\u0441\u043E\u0442\u043D\u0456 \u0441\u0438\u0441\u0442\u0435\u043C\u0438"]].map(([n,t,e])=>({name:n,payload:t,era:e})),Ce=11696712,Te=7686704,Ae=5661548,re=10003878,Qn=15918278,ee=13208142,kn=8228968,ha=6276285,js=14262391,Qs=12071486,It={metal:1},an=Math.PI;function Ov(n,t,e){let i=[16050902,16050902,15134448,16050902,15786692][e],s=[3103882,Qs,4025162,5914478,Qs][e],r=[4867152,0,12071486,4867152,4025162][e];for(let[a,l,c]of[[-.17,-.2,1],[.19,.24,-1]])n.box([a,.06,l-.05],[.17,.12,.3],5910050),n.rod([a,.1,l],[a,.3,l],.085,7026214,{top:.095}),n.rod([a,.28,l],[a*.8,.5,l*.6],.12,s,{top:.155,n:9}),n.rod([a*.8,.5,l*.6],[a*.5,.74,0],.155,s,{top:.13,n:9});n.turn([0,.7,0],[[0,0],[.2,0],[.225,.06],[.21,.16],[.25,.36],[.24,.5],[.13,.57],[0,.58]],i,{n:14,s:[1,1,.8]}),n.ring([0,.76,0],.205,.042,[Qs,3103882,Qs,14721072,3103882][e],{s:[1,.82,1.4]}),n.beam([.17,.74,.1],[.23,.48,.16],.07,[Qs,3103882,Qs,14721072,3103882][e],{d:.025}),n.box([0,1.1,-.182],[.075,.3,.02],Qs),n.box([0,1.1,-.188],[.025,.28,.02],2500142),n.rod([0,1.24,0],[0,1.34,-.01],.07,js),n.ball([0,1.45,-.01],[.28,.32,.29],js),n.ball([0,1.44,-.155],[.055,.07,.07],js),n.ball([-.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,.25]}),n.ball([.055,1.385,-.145],[.12,.04,.06],3941912,{r:[0,0,-.25]}),r?(n.turn([0,1.52,0],[[.165,0],[.17,.06],[.15,.1],[.12,.2],[.03,.26],[0,.26]],r,{n:12}),n.ring([0,1.54,0],.152,.035,3352095)):(n.ball([0,1.6,.02],[.12,.07,.14],3941912),n.rod([0,1.61,.02],[.13,1.5,.16],.03,3941912,{top:.012})),n.rod([-.24,1.17,0],[-.38,.95,-.08],.075,i,{top:.085}),n.rod([-.38,.95,-.08],[-.3,.86,-.28],.06,js,{top:.045}),n.ball([-.29,.85,-.31],.095,js),t.ball([0,0,0],.16,i),t.rod([0,0,0],[.1,.16,.13],.075,i,{top:.085}),t.rod([.1,.16,.13],[.15,.38,.04],.056,js,{top:.045}),t.ball([.155,.42,.02],.105,js);let o=[.16,.53,0];return e===1&&(t.rod([.155,.42,0],[.2,.74,.16],.012,Te,{n:5}),t.rod([.155,.42,.03],[.24,.74,.2],.012,Te,{n:5}),t.ball([.22,.77,.18],[.17,.06,.13],Te),o=[.22,.84,.18]),e===2&&(t.rod([.155,.42,0],[.155,.6,-.02],.032,Ce),t.rod([.155,.6,-.02],[.05,.78,-.03],.028,Ce),t.rod([.155,.6,-.02],[.26,.78,-.03],.028,Ce),t.rod([.05,.77,-.03],[.155,.74,.14],.009,Ae,{n:5}),t.rod([.26,.77,-.03],[.155,.74,.14],.009,Ae,{n:5}),o=[.155,.74,.1]),e===4&&(t.rod([.155,.36,.16],[.155,.54,-.3],.024,Ce),o=[.155,.62,-.05]),{pivot:[.24,1.17,0],socket:o,from:0,to:-1.75,lead:.35}}function Wr(n,t,e,i=Te,s=0){for(let r of[-1,1])n.box([r*t*.4,.1,0],[t*.18,.18,e],i,{metal:s});for(let r of[-.36,0,.36])n.box([0,.22,r*e],[t,.1,e*.2],s?i:9198906,{metal:s});for(let r of[-1,1])for(let o of[-.36,.36])n.ball([r*t*.4,.285,o*e],.05,s?ee:4869970,It)}function Bv(n,t,e){if(e<=7){let s=[.95,1.3,1.5][e-5],r=[.6,.72,.86][e-5],o=[.8,1,1.2][e-5];Wr(n,s*.82,1.35,Te);for(let a of[-.3,.3])n.beam([a*s,.25,.5],[a*.35,r,.1],.1,Ce),n.beam([a*s,.25,-.42],[a*.35,r,-.05],.1,Ce);n.beam([0,r+.02,.72],[0,r+.1,-.78],.17,Te,{d:.13}),n.beam([0,r+.1,.6],[0,r+.18,-.74],.09,Ce);for(let a of[-.5,.1,.5])n.box([0,r+.1-a*.06,a],[.2,.07,.06],re,It);n.box([0,r+.16,-.62],[.34*o,.2*o,.13],Te);for(let a of[-1,1]){let l=[[.12,.16,-.62],[.42*o,.19,-.66],[.66*o,.2,-.56],[.8*o,.2,-.4]].map(c=>[a*c[0],r+c[1],c[2]]);for(let c=0;c<3;c++)n.rod(l[c],l[c+1],(.062-c*.012)*o,e===7?Te:Ce,{top:(.052-c*.012)*o});n.rod(l[3],[0,r+.17,.18],.009,Qn,{n:5}),n.ring(l[1],.06*o,.014,ee,{r:[0,an/2,0],metal:1}),e===7&&(n.rod([a*.16,r+.02,-.62],[a*.16,r+.42,-.62],.07,14206106),n.wheel([a*.66,.31,.3],.27,Ce,Te))}return e>5&&(n.wheel([.2,r+.08,.66],.13,ee,re,{metal:1,w:.025}),n.rod([.1,r+.08,.66],[-.2,r+.08,.66],.035,re,It)),{socket:[0,r+.27,-.32],recoil:.1}}let i=e===8?.78:1.5;Wr(n,1.2,1.5,Te);for(let s of[-.44,.44])n.beam([s,.22,.6],[s,i,0],.13,Ce),n.beam([s,.22,-.56],[s,i,0],.13,Ce),n.beam([s,.22,0],[s,i,0],.11,Te),n.box([s,i,0],[.18,.18,.22],re,It),e===9?(n.beam([s,.8,.32],[s,.8,-.3],.09,Te),n.beam([s*1.35,.2,0],[s,.95,0],.08,Te)):n.wheel([s*1.55,.24,.52],.2,Ce,Te);if(n.rod([-.56,i,0],[.56,i,0],.06,ee,It),e===8){n.beam([-.44,i+.28,-.16],[.44,i+.28,-.16],.13,Te),n.ball([0,i+.28,-.1],[.3,.2,.16],13215864);for(let s of[-.44,.44])n.beam([s,i,-.1],[s,i+.32,-.16],.1,Ce);return t.beam([0,0,0],[0,.1,.86],.12,Te),t.ring([0,0,.02],.1,.05,14206106,{r:[0,an/2,0]}),t.turn([0,.1,.92],[[0,-.05],[.15,-.03],[.2,.05],[.17,.05],[.12,0],[0,-.01]],ee,{metal:1}),{pivot:[0,i-.06,0],socket:[0,.25,.92],from:0,to:1.45,lead:.5}}t.beam([0,-.18,-.5],[0,.42,1.15],.12,Te),t.rod([0,-.17,-.46],[0,-.36,-.46],.03,re,It),t.box([0,-.5,-.46],[.52,.36,.42],7166538);for(let s of[-.62,-.3])t.box([0,-.5,s],[.55,.39,.04],re,It);for(let s of[.2,.55,.9])t.ring([0,-.18+(s+.5)*.364,s],.09,.02,14206106,{r:[.35,0,0]});return t.rod([0,.42,1.15],[0,.05,1],.012,Qn,{n:5}),{pivot:[0,i,0],socket:[0,.02,.98],from:-.95,to:1.25,lead:.55}}function kv(n,t,e){let i=[re,4739930,ee,ee,4739930][e-10],s=[.95,1.2,.66,1.5,1][e-10],r=[.27,.175,.3,.14,.13][e-10],o=[.5,.66,.46,.74,.98][e-10],a=[.24,.16,.78,.18,.12][e-10],l=[0,o,.1];if(e===10){Wr(n,1.05,1.35,Te);for(let d of[-.3,.3])n.box([0,.36,d],[.82,.2,.2],Ce);for(let d of[-.36,.36])n.beam([d,.3,.55],[d,.52,.2],.12,Te)}if(e===12){n.box([0,.1,0],[1.1,.2,1.1],Te),n.box([0,.25,0],[.92,.12,.92],Ce);for(let d of[-.36,.36])n.box([d,.46,.06],[.13,.42,.5],Ae,It),n.ball([d*1.2,.5,.06],.13,ee,It);for(let d of[-.42,.42])for(let m of[-.42,.42])n.ball([d,.32,m],.07,ee,It)}if(e===11||e===13){let d=e===11?.32:.46;for(let m of[-1,1])n.wheel([m*.5,d+.03,.1],d,Ce,Te),n.beam([m*.2,o-.06,-.12],[m*.15,.12,1],.1,e===11?5143122:10107700,{d:.16});n.rod([-.5,d+.03,.1],[.5,d+.03,.1],.05,re,It),n.box([0,.5*o,.5],[.42,.07,.3],Ce),n.rod([-.2,.13,.98],[.2,.13,.98],.045,re,It)}if(e===14){n.turn([0,0,.1],[[0,0],[.42,0],[.42,.06],[.2,.14],[.1,.3],[.085,.72],[.14,.82],[0,.84]],re,It);for(let d=0;d<6;d++)n.ball([Math.sin(d*1.05)*.34,.08,.1+Math.cos(d*1.05)*.34],.06,ee,It);for(let d of[-.17,.17])n.beam([d,.78,.1],[d,1.02,.1],.06,re,It)}let c={...It,n:22},h=[[0,-.52],[.45,-.52],[.8,-.46],[1,-.36],[1.06,-.34],[1.06,-.28],[.97,-.26],[.9,.1],[.95,.12],[.95,.17],[.86,.2],[.72,.8],[.78,.84],[.92,.92],[.92,1],[.62,1],[.58,.9],[.55,.7],[0,.7]].map(d=>[d[0]*r,d[1]*s*.72]),f=new ps(h.map(d=>new Ut(...d)),22);t.put(f,t.at([0,0,0],[1,1,1],[-an/2+a,0,0]),i,{metal:1,vary:.02}),t.rod([-r*1.35,0,0],[r*1.35,0,0],r*.22,i,It);let u=[0,-Math.sin(a)*-s*-.4,Math.cos(a)*s*.4];return t.ball([0,-Math.sin(a)*s*.41,Math.cos(a)*s*.41],r*.5,i,It),e===14&&t.rod([0,0,s*.35],[0,-.12,s*.75],.03,Ce),{pivot:l,socket:[0,Math.sin(a)*s*.74,-Math.cos(a)*s*.74],kick:e===12?.05:.22,boom:1}}function zv(n,t,e){let i=[0,0,0];e!==18&&Wr(n,1.3,1.35,Ae,.6);let s=(o,a,l,c,h)=>{for(let f of[-1,1])for(let u=0;u<c;u++)n.ball([f*o,a,l+u*h],.05,ee,It)},r=(o,a,l,c,h=2)=>{o.turn(i,[[0,.3*l],[a*.8,.32*l],[a*1.15,.24*l],[a*1.15,-.12*l],[a,-.16*l],[a*.92,-.62*l],[a*1.08,-.64*l],[a*1.08,-.72*l],[a*.72,-.72*l],[a*.7,-.5*l],[0,-.5*l]].reverse(),c,{metal:1,n:20,r:[an/2-.16,0,0]});for(let f=0;f<h;f++)o.ring([0,Math.sin(.16)*(.1+f*.22)*l,-(.1+f*.22)*l],a*1.06,.022,ee,{r:[-.16,0,0],metal:1})};if(e===15){n.box([0,.5,.1],[1,.4,1],re,{metal:.8}),n.box([0,.74,.16],[.76,.14,.7],Ae,It);for(let o of[-.52,.52])n.box([o,.5,.1],[.05,.3,.8],ee,It);return s(.55,.62,-.25,5,.17),n.rod([.3,.8,.35],[.3,1.2,.35],.055,Ae,It),n.ring([.3,1.2,.35],.055,.02,ee,It),r(t,.23,.95,Ae),{pivot:[0,.82,-.14],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===16){n.box([0,.42,.1],[1.1,.3,.95],kn),n.box([0,.42,.1],[1.14,.06,.99],ee,It),n.ball([0,.66,.3],[.66,.5,.6],kn);for(let o of[-.4,.4])n.beam([o,.5,.2],[o*.7,.72,-.34],.1,Ae,It);t.ring(i,.36,.07,re,{r:[0,0,0],metal:1}),t.ring([0,0,-.06],.25,.035,ee,{r:[0,0,0],metal:1});for(let o=0;o<8;o++){let a=o*an/4;t.ball([Math.sin(a)*.36,Math.cos(a)*.36,-.06],.07,ee,It)}return t.rod([0,0,.3],[0,0,-.12],.24,Ae,{...It,n:18}),{pivot:[0,.72,-.36],socket:[0,.02,-.3],kick:.14,boom:1}}if(e===17){n.box([0,.52,.12],[.86,.46,.95],kn),n.box([0,.78,.2],[.6,.1,.6],Ae,It),n.wheel([.56,.56,.2],.33,ee,Ae,{metal:1,w:.05});for(let o of[-.2,.45])n.box([0,.53,o],[.92,.5,.06],ee,It);return s(.46,.34,-.2,4,.2),r(t,.22,.95,kn),{pivot:[0,.88,-.12],socket:[0,.11,-.7],kick:.2,boom:1}}if(e===18){n.box([0,.44,.05],[1.02,.28,1.35],re,{metal:.8}),n.box([0,.6,.28],[.8,.08,.7],Ae,It);for(let o of[-1,1]){for(let a of[-.42,.06,.54])n.wheel([o*.6,.24,a],.2,re,Ae,{metal:1,w:.05});n.box([o*.6,.5,.06],[.2,.05,1.4],kn)}return n.box([0,.46,.76],[.7,.16,.1],ee,It),r(t,.2,1.05,Ae),t.ring([0,.03,-.2],.225,.03,Qn,{r:[-.16,0,0]}),{pivot:[0,.74,-.08],socket:[0,.12,-.78],kick:.22,boom:1}}for(let o of[-1,1]){for(let a of[-1,1])n.beam([o*.5,.24,a*.5],[o*.24,1.2,a*.2-.05],.085,re,It);for(let a of[.5,.85]){let l=.5-(a-.24)*.27;n.beam([o*l,a,-l+.02],[o*l,a,l-.06],.05,ee,It)}n.beam([o*.44,.45,-.42],[-o*.3,.98,-.3],.04,Ae,It)}n.box([0,1.22,-.02],[.66,.1,.66],Ae,It);for(let o of[-.27,.27])n.box([o,1.36,.02],[.08,.26,.3],re,It);return r(t,.17,.9,re),{pivot:[0,1.46,0],socket:[0,.1,-.66],kick:.18,boom:1}}var Hr=(n,t,e,i,s,r,o,a)=>{let l=[an/2-r,o,0],c=new rn(-(an/2-r),o,0,"YXZ"),h=new jt().compose(new P(...t),new Je().setFromEuler(c),new P(1,1,1)),f=u=>new ps(u.map(d=>new Ut(d[0]*i,d[1]*s)),18);return n.put(f([[0,-.5],[.7,-.5],[.95,-.44],[1,-.36],[1,.36],[.95,.42],[1.05,.44],[1.05,.5],[.78,.5],[.72,.4],[0,.4]]),h,e,{metal:.35,vary:.02}),n.put(f([[1.01,-.2],[1.06,-.18],[1.06,-.12],[1.01,-.1]]),h,a,It),n.put(f([[1.01,.1],[1.06,.12],[1.06,.18],[1.01,.2]]),h,a,It),new P(0,s*.52,0).applyMatrix4(h).toArray()};function Vv(n,t,e){if(Wr(n,1.4,1.3,kn,0),e===20){n.turn([0,.26,.1],[[0,0],[.34,0],[.34,.08],[.17,.14],[.15,.4],[0,.42]],re,It),t.box([0,-.12,.08],[1.12,.1,.5],Ae,It);let i;for(let s of[-.37,0,.37]){let r=Hr(t,[s,.08,0],Qn,.165,1.05,.32,0,ee);s||(i=r)}return{pivot:[0,.78,-.02],socket:i,kick:.1,boom:1}}if(e===21){for(let i=0;i<2;i++)for(let s=0;s<3;s++){let r=(s-1)*.42,o=.06+i*.38;t.box([r,o,0],[.39,.35,.85],4871258,{metal:.5}),t.box([r,o,-.43],[.3,.26,.03],15249472),t.box([r,o,-.44],[.2,.16,.03],Ae,It);for(let a of[-1,1])t.box([r+a*.17,o,0],[.03,.37,.7],re,It)}for(let i of[-.62,.62])n.beam([i,.24,.35],[i,.8,0],.1,kn);return{pivot:[0,.5,-.02],socket:[0,.25,-.55],kick:.1,boom:1}}if(e===22){n.turn([0,.26,.1],[[0,0],[.4,0],[.4,.08],[.2,.16],[.16,.34],[0,.36]],re,It);let i;for(let s=0;s<5;s++){let r=s-2,o=Hr(t,[r*.24,.1+Math.abs(r)*-.03,Math.abs(r)*.06],Qn,.125,.92,.42,-r*.24,ee);r||(i=o)}return t.ring([0,-.02,.16],.3,.05,kn,{s:[1.7,1,1]}),{pivot:[0,.7,0],socket:i,kick:.1,boom:1}}if(e===23){let i;t.box([0,-.05,0],[1.36,.12,.42],Ae,It);for(let s=0;s<5;s++){let r=Hr(t,[(s-2)*.265,.42,0],re,.115,1,1.28,0,ee);s===2&&(i=r)}return n.box([0,.36,.1],[1.1,.18,.6],kn),{pivot:[0,.5,0],socket:i,kick:.08,boom:1}}n.turn([0,.26,0],[[0,0],[.66,0],[.7,.06],[.68,.18],[.58,.26],[0,.27]],kn,{n:26}),n.ring([0,.48,0],.62,.035,ee,It);for(let[i,s]of[[10,.46],[5,.22]])for(let r=0;r<i;r++){let o=r/i*an*2;n.turn([Math.sin(o)*s,.5,Math.cos(o)*s],[[.105,0],[.115,.09],[.08,.09],[.075,.02],[0,.02]],Ae,{metal:1,n:12}),r&&n.rock([Math.sin(o)*s,.57,Math.cos(o)*s],.13,kn)}return{socket:[0,.66,-.46],recoil:.08,boom:1}}function Gv(n,t,e){if(e!==27&&Wr(n,1.2,1.2,Ae,.6),e===25){for(let r of[-1,1])n.beam([r*.4,.25,.4],[r*.15,1.45,-.05],.08,re,It),n.beam([r*.4,.25,-.4],[r*.15,1.45,-.1],.08,re,It),n.box([r*.27,.8,-.03],[.06,.07,.55],ee,It);let s=Hr(t,[0,0,0],re,.15,1.15,1.32,0,16756800);return{pivot:[0,1,-.08],socket:s,kick:.08,boom:1}}if(e===26){for(let r=0;r<9;r++){let o=.1+r*.17,a=o+.17;for(let l of[-.24,.24])n.beam([l,.24+Math.sin(o)*.72,.62-Math.cos(o)*.1-o*.55],[l,.24+Math.sin(a)*.72,.62-Math.cos(a)*.1-a*.55],.1,re,It);r%2&&n.rod([-.24,.24+Math.sin(o)*.72,.52-o*.55],[.24,.24+Math.sin(o)*.72,.52-o*.55],.035,ee,It)}let s=Hr(t,[0,0,0],Qn,.2,.95,.5,0,ha);return{pivot:[0,1.02,-.18],socket:s,kick:.1,boom:1}}if(e===27){n.turn([0,0,0],[[0,0],[.62,0],[.62,.1],[.48,.18],[.34,.26],[.26,.5],[.22,1.1],[.3,1.16],[.3,1.24],[.2,1.26],[.18,1.24],[0,1.22]],Qn,{n:8,flat:!0,metal:.15});for(let s=0;s<4;s++){let r=s*an/2+an/4;n.beam([Math.sin(r)*.5,.12,Math.cos(r)*.5],[Math.sin(r)*.25,1.05,Math.cos(r)*.25],.07,re,It)}return n.ring([0,.72,0],.27,.035,ha,{glow:.7}),n.ring([0,1.2,0],.3,.03,ee,It),{socket:[0,1.5,0],recoil:.05,boom:1}}if(e===28){for(let s=0;s<3;s++){let r=s*an*2/3;n.beam([Math.sin(r)*.5,.25,Math.cos(r)*.5],[Math.sin(r)*.34,.95,Math.cos(r)*.34],.08,re,It)}t.ring([0,0,0],.58,.075,ha,{r:[1.15,0,.2],metal:.6,n:34}),t.ring([0,0,0],.43,.035,ee,{r:[1.15,0,.2],metal:1,n:30});for(let s=0;s<12;s++){let r=s*an/6,o=new P(Math.cos(r)*.58,Math.sin(r)*.58,-.07).applyEuler(new rn(1.15,0,.2));t.ball(o.toArray(),.05,16773296,{glow:1})}return{pivot:[0,1.06,0],socket:[0,.12,0],kick:.04,spin:1,boom:1}}n.beam([-.45,.25,.42],[-.2,1.5,-.12],.13,re,It),n.beam([.48,.25,.3],[.22,1.1,-.1],.1,Ae,It),n.beam([-.36,.65,.24],[.33,.74,.1],.06,ee,It),n.box([-.1,1.05,-.05],[.4,.08,.3],Ae,It);let i=Hr(t,[0,0,0],Qn,.2,1.3,1.12,0,15245360);return{pivot:[.03,1.18,-.12],socket:i,kick:.1,boom:1}}function lm(n,t){let e=new Be(n+1),i=new Be(n+40),s=new Ze,r=n<5?Ov(e,i,n):n<10?Bv(e,i,n):n<15?kv(e,i,n):n<20?zv(e,i,n):n<25?Vv(e,i,n):Gv(e,i,n),o=(h,f)=>{let u=new be(h.geo(),t);return u.castShadow=u.receiveShadow=!0,f.add(u),u},a=new Ze;s.add(a),o(e,a);let l=new Ze;a.add(l),r.pivot&&l.position.set(...r.pivot),i.p.length&&o(i,l);let c=new je;return c.position.set(...r.socket),(r.pivot?l:a).add(c),r.from&&(l.rotation.x=r.from),{group:s,body:a,arm:l,socket:c,d:r,dispose(){s.traverse(h=>h.geometry&&h.geometry.dispose())}}}function Gu(n,t){let e=new Be(n+90),i=[0,0,0],s=(o,a,l,c,h,f=.5)=>{e.turn(i,[[0,-.5],[.6,-.5],[.92,-.42],[1,-.3],[1,.1],[.85,.1+.4*f],[.45,.46],[0,.5]].map(u=>[u[0]*a,u[1]*l]),o,{metal:.4,n:18,r:[-an/2,0,0]});for(let u=0;u<c;u++)e.ring([0,0,(u-(c-1)/2)*l*.24+.04],a*1.02,.022,h,{r:[0,0,0],metal:1})};if(n>=4&&n<=7){let o=[.72,.6,.84,1][n-4],a=[Ce,Te,Ce,Te][n-4];e.rod([0,0,o*.5],[0,0,-o*.45],[.024,.026,.028,.04][n-4],a),e.rod([0,0,-o*.42],[0,0,-o*.6],.058,re,{metal:1,top:.004,n:6});for(let l=0;l<3;l++){let c=l*an*2/3;e.box([Math.sin(c)*.055,Math.cos(c)*.055,o*.38],[.012,.1,.2],n===5?13649982:16183520,{r:[0,0,-c]})}}else if(n===3)e.rod([-.2,0,.24],[.02,0,0],.045,Ce,{top:.05}),e.rod([.02,0,0],[.2,0,-.26],.05,Ce,{top:.06}),e.ball([.2,0,-.27],.13,15785144);else if(n<3||n>=8&&n<=14||n===24){let o={0:10134432,1:11122868,2:10245958,8:15260864,9:9411732,10:13225414,11:3423040,12:re,13:ee,14:3423040,24:kn}[n],a={0:[.36,.3,.33],1:[.38,.22,.28],2:.24,8:.38,9:.42,10:.5,11:.34,12:.42,13:.28,14:.28,24:.26}[n];if([0,8,9,24].includes(n)?e.rock(i,a,o):e.ball(i,a,o,{metal:n>10?1:0,n:20,k:14}),(n===11||n===14)&&e.ring(i,a*.5,.012,re,It),n===12&&(e.ring(i,a*.5,.02,ee,It),e.turn([0,.15,0],[[.1,0],[.1,.06],[.05,.09],[0,.09]],ee,It)),n===14)for(let l of[.5,-.5])e.ring(i,a*.5,.014,5924460,{r:[an/2+l,0,0],metal:1})}else if(n===15)s(re,.14,.44,1,ee,1);else if(n===16){e.rod([0,0,.24],[0,0,-.3],.16,ee,{metal:1,top:.015,n:16});for(let o of[.14,.02,-.1])e.ring([0,0,o],.15-(.2-o)*.22+.02,.018,9067056,{r:[0,0,0],metal:1})}else n===17?s(kn,.15,.5,1,ee):n===18?s(re,.16,.48,1,16183520):n===19?e.turn(i,[[0,-.24],[.12,-.22],[.15,-.12],[.15,.14],[.1,.24],[0,.25]],4871258,{n:6,flat:!0,metal:.5,r:[-an/2,0,0]}):n===20?s(Qn,.13,.46,1,14260788):n===21?(e.box(i,[.4,.15,.42],4871258,{metal:.5}),e.box([0,0,-.21],[.32,.1,.03],15249472)):n===22?e.turn(i,[[0,.3],[.05,.2],[.13,-.02],[.14,-.12],[.1,-.22],[0,-.26]].reverse(),Qn,{n:18,r:[an/2,0,0],metal:.3}):n===23?s(re,.1,.56,3,9082266):n===25?s(re,.1,.68,1,16756800,1):n===26||n===28?(e.ball(i,n===26?[.5,.17,.36]:[.46,.13,.46],n===26?13030102:3423040,{metal:1,n:22}),e.ball([0,.06,0],[.17,.08,.17],n===26?ha:ee,{metal:1})):n===27?s(Qn,.13,.5,1,ha):s(Qn,.11,.72,2,15245360,1);let r=new be(e.geo(),t);return r.castShadow=!0,r}var En=P,qu=Je,Hv=new En(1,0,0),Wv=new En(0,1,0),Xv=new En(0,0,1),Nc=new jt,qr=new Ct,Sn=new En,Hu=new En,Wu=new En,cm=new qu,hm=new jt().makeScale(0,0,0),qv=n=>Math.min(.5,Math.max(.3,n)),ln=(n,t)=>n+Math.random()*(t-n),Xu={},Yv=n=>Xu[n]||(Xu[n]=Gp[n]()),Es=class{constructor(t,e,i,s){let r=new _s().copy(Yv(t));this.a=new Zn(new Float32Array(e*4),4),this.a.setUsage(Nr),r.setAttribute("iA",this.a),this.m=new Xi(r,i,e),this.m.instanceColor=new Zn(new Float32Array(e*3).fill(1),3),this.m.instanceMatrix.setUsage(Nr),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.cap=e,this.n=0,this.own=new Array(e).fill(null);for(let o=0;o<e;o++)this.m.setMatrixAt(o,hm);s.add(this.m)}set(t,e,i,s){Nc.compose(e,i,s),this.m.setMatrixAt(t,Nc),this.m.instanceMatrix.needsUpdate=!0}hide(t){this.m.setMatrixAt(t,hm),this.m.instanceMatrix.needsUpdate=!0}color(t,e){this.m.setColorAt(t,e),this.m.instanceColor.needsUpdate=!0}attr(t,e,i,s,r){this.a.setXYZW(t,e,i,s,r),this.a.needsUpdate=!0}},$v={wood:["splint","box"],thatch:["splint","splint"],clay:["splint","shard"],stone:["shard","block"],metal:["splint","box"],crystal:["shard","crystal"],cloth:["splint","splint"],lamp:["splint","splint"]},Uc=class{constructor(t){this.scene=t,this.mat=Xp(),fe.uDet.value=Hp(),this.root=new Ze,t.add(this.root),this.bodies=[],this.rub=new Float32Array(832),this.lim=1}clear(){this.scene.remove(this.root),this.root.traverse(t=>{t.isInstancedMesh&&(t.geometry.dispose(),t.dispose())}),this.root=new Ze,this.scene.add(this.root),this.bodies=[],this.rub.fill(0),this.active=0}load(t,e){this.clear(),this.parts=t,this.world=e;let i={};t.forEach(s=>i[s.g]=(i[s.g]||0)+1),this.pool={};for(let s in i)this.pool[s]=new Es(s,i[s],this.mat,this.root);this.ch={splint:new Es("splint",170,this.mat,this.root),shard:new Es("shard",170,this.mat,this.root),box:new Es("box",90,this.mat,this.root),block:new Es("block",90,this.mat,this.root),crystal:new Es("crystal",70,this.mat,this.root)},this.P=t.map((s,r)=>{let o=this.pool[s.g],a=o.n++,l={pool:o,s:a,p:new En(...s.p),q:new qu().setFromEuler(new rn(...s.r)),sc:new En(...s.s),col:new Ct(s.c),mat:s.m,dmg:0,hot:0,box:zr(s),seed:r*.618%1,live:!0};return o.set(a,l.p,l.q,l.sc),o.color(a,l.col),this.sync(l),l.inv=new jt().compose(l.p,l.q,new En(1,1,1)).invert(),l})}sync(t){t.pool.attr(t.s,t.dmg,t.hot,t.seed,Vp[t.mat])}damage(t,e){let i=this.P[t];i.dmg!==e&&(i.dmg=e,this.sync(i))}hot(t,e){let i=this.P[t];i.hot!==e&&(i.hot=e,this.sync(i))}pick(t,e){let i=-1,s=1e9,r=new En,o=new En;for(let a=0;a<this.P.length;a++){let l=this.P[a];if(!l.live)continue;r.copy(t).applyMatrix4(l.inv),o.copy(e).transformDirection(l.inv);let c=0,h=1e9;for(let f of["x","y","z"]){let u=l.sc[f]/2,d=(-u-r[f])/o[f],m=(u-r[f])/o[f];c=Math.max(c,Math.min(d,m)),h=Math.min(h,Math.max(d,m))}c<=h&&c<s&&(s=c,i=a)}return i<0?null:{i,t:s,at:t.clone().addScaledVector(e,s)}}jolt(t,e=1){let i=this.P[t];i.live&&(i.jolt=.16*e),this.jolts=!0}drop(t,e,i,s=0){let r=this.P[t];r.live=!1,r.hot=0,r.dmg=qv(r.dmg),this.sync(r),r.v=e.clone(),r.w=i.clone(),r.delay=s,r.rest=0,r.whole=!0,r.hits=0,this.bodies.push(r),this.wake()}hideNow(t){let e=this.P[t];e.live=!1,e.pool.hide(e.s)}chunk(t,e,i,s,r,o,a=.3){let l=this.ch[e],c=l.n;l.n=(l.n+1)%l.cap;let h=l.own[c];h&&(h.dead=!0);let f={pool:l,s:c,p:i.clone(),q:new qu().setFromEuler(new rn(ln(0,6),ln(0,6),ln(0,6))),sc:s,col:t.col,mat:t.mat,dmg:a,hot:0,seed:Math.random(),v:r,w:o,rest:0,delay:0,hits:0,chunk:!0};return l.own[c]=f,qr.copy(t.col).multiplyScalar(ln(.72,1.02)),l.color(c,qr),this.sync(f),l.set(c,f.p,f.q,f.sc),this.bodies.push(f),this.wake(),f}shatter(t,e,i,s){let r=$v[t.mat],o=Math.cbrt(t.sc.x*t.sc.y*t.sc.z),a=Math.max(t.sc.x,t.sc.y,t.sc.z)/o;s=Math.max(2,Math.round((s||3+Math.min(4,o*7))*this.lim));for(let l=0;l<s;l++){Sn.set(ln(-.42,.42)*t.sc.x,ln(-.42,.42)*t.sc.y,ln(-.42,.42)*t.sc.z).applyQuaternion(t.q);let c=Sn.clone().add(t.p),h=o*ln(.32,.62),f=Math.random()<.45?r[1]:r[0],u=t.mat==="wood"||t.mat==="thatch"?new En(h*.42,h*.42,h*1.7*Math.min(1.6,a*.7)):new En(h*ln(.8,1.25),h*ln(.55,1),h*ln(.8,1.25)),d=Sn.normalize().multiplyScalar(ln(.5,1.6)).addScaledVector(e,i*ln(.35,1));d.y+=ln(.8,2.4),this.chunk(t,f,c,u,d,new En(ln(-9,9),ln(-9,9),ln(-9,9)))}t.pool&&!t.chunk&&t.pool.hide(t.s)}wake(){this.active=Math.max(this.active||0,1)}rubble(t,e){let i=Math.floor((t+3.6)/.23),s=Math.floor((e+4.1)/.23);return i<0||s<0||i>31||s>25?0:this.rub[s*32+i]}addRub(t,e,i){let s=Math.floor((t+3.6)/.23),r=Math.floor((e+4.1)/.23);if(s<0||r<0||s>31||r>25)return;let o=r*32+s;this.rub[o]=Math.min(.5,this.rub[o]+i)}step(t,e){let i=0,s=this.bodies,r=-11.5;if(this.jolts){let o=!1;for(let a of this.P)if(a.jolt>0&&a.live){a.jolt-=t;let l=Math.max(0,a.jolt)*.22;Sn.copy(a.p),Sn.x+=Math.sin(a.jolt*90)*l,Sn.y+=Math.cos(a.jolt*77)*l*.5,a.pool.set(a.s,a.jolt>0?Sn:a.p,a.q,a.sc),o=!0}this.jolts=o,i+=o?1:0}for(let o=s.length-1;o>=0;o--){let a=s[o];if(a.dead){s.splice(o,1);continue}if(a.sleep)continue;if(i++,a.delay>0){a.delay-=t;let d=.018;Sn.copy(a.p),Sn.x+=Math.sin(a.delay*70+a.seed*9)*d,a.pool.set(a.s,Sn,a.q,a.sc);continue}a.v.y+=r*t,a.p.addScaledVector(a.v,t);let l=a.w.length();l>.01&&(cm.setFromAxisAngle(Sn.copy(a.w).divideScalar(l),l*t),a.q.premultiply(cm)),Sn.copy(Hv).applyQuaternion(a.q),Hu.copy(Wv).applyQuaternion(a.q),Wu.copy(Xv).applyQuaternion(a.q);let c=(Math.abs(Sn.y)*a.sc.x+Math.abs(Hu.y)*a.sc.y+Math.abs(Wu.y)*a.sc.z)/2*(a.chunk?.8:1),h=this.world.ground(a.p.x,a.p.z),f=h>-.4,u=h+(f?this.rubble(a.p.x,a.p.z):0);if(this.world.L.water&&h<this.world.L.wy&&a.p.y<this.world.L.wy){if(a.wet||(a.wet=1,e.splash(a.p,c)),a.v.multiplyScalar(.9),a.p.y<this.world.L.wy-1){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}}else if(a.p.y-c<u){let d=-a.v.y;if(a.p.y=u+c,a.hits++,d>1.6&&(e.land(a,d),a.whole&&d>3&&(a.mat!=="wood"?Math.random()<.62:Math.random()<.22)&&a.mat!=="cloth")){this.shatter(a,Sn.set(a.v.x,0,a.v.z).normalize(),1.4,3),s.splice(o,1);continue}a.v.y=d>.7?d*(a.chunk?.3:.2):0,a.v.x*=.72,a.v.z*=.72,a.w.multiplyScalar(.62);let m=Math.min(a.sc.x,a.sc.y,a.sc.z)*1.7,_=[[Sn,a.sc.x],[Hu,a.sc.y],[Wu,a.sc.z]].filter(g=>g[1]<=m),p=_.reduce((g,v)=>Math.abs(v[0].y)>Math.abs(g[0].y)?v:g)[0];if(!f||Math.abs(a.p.x)>Ni.x-.2||a.p.z>1.1){let v=this.world.ground(a.p.x-.15,a.p.z)-this.world.ground(a.p.x+.15,a.p.z),b=this.world.ground(a.p.x,a.p.z-.15)-this.world.ground(a.p.x,a.p.z+.15);a.v.x+=v*7*t*5,a.v.z+=b*7*t*5}a.v.lengthSq()<.06&&a.w.lengthSq()<.5?++a.rest>8&&(a.sleep=!0,f&&this.addRub(a.p.x,a.p.z,Math.min(.12,c*.75))):a.rest=Math.max(0,a.rest-1)}else if(a.v.lengthSq()>.3){let d=Math.min(a.sc.x,a.sc.y,a.sc.z)*.4;for(let m of this.P){if(!m.live)continue;let _=m.box;if(a.p.x<_.min[0]-d||a.p.x>_.max[0]+d||a.p.y<_.min[1]-d||a.p.y>_.max[1]+d||a.p.z<_.min[2]-d||a.p.z>_.max[2]+d)continue;let p=[a.p.x-_.min[0]+d,_.max[0]+d-a.p.x,9,_.max[1]+d-a.p.y,a.p.z-_.min[2]+d,_.max[2]+d-a.p.z],g=p.indexOf(Math.min(...p));g===0?(a.p.x-=p[0],a.v.x=-Math.abs(a.v.x)*.4-.3):g===1?(a.p.x+=p[1],a.v.x=Math.abs(a.v.x)*.4+.3):g===3?(a.p.y+=p[3],a.v.y=Math.abs(a.v.y)*.22,a.v.z+=.8,a.v.x+=(a.p.x-m.p.x)*1.4):g===4?(a.p.z-=p[4],a.v.z=-Math.abs(a.v.z)*.4):(a.p.z+=p[5],a.v.z=Math.abs(a.v.z)*.4+.4),a.w.multiplyScalar(.9);break}}if(a.p.y<-14){a.pool.hide(a.s),a.chunk&&(a.pool.own[a.s]=null),s.splice(o,1);continue}a.pool.set(a.s,a.p,a.q,a.sc)}return this.active=i,i}},Fc=class{constructor(t,e=180){let i=new _s;i.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.p=new Zn(new Float32Array(e*4),4),this.c=new Zn(new Float32Array(e*4),4),this.p.setUsage(Nr),this.c.setUsage(Nr),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.instanceCount=e;let s=new Qe({transparent:!0,depthWrite:!1,uniforms:{s:fe.uSunC},vertexShader:"attribute vec4 ip, ic; varying vec2 u; varying vec4 c; void main(){ u = position.xy; c = ic; vec4 v = viewMatrix * vec4(ip.xyz, 1.); v.xy += position.xy * ip.w; gl_Position = projectionMatrix * v; }",fragmentShader:`varying vec2 u; varying vec4 c; uniform vec3 s; void main(){ float d = length(u), hard = step(1.5, c.a), a = hard > .5 ? smoothstep(1., .3, d) * (c.a - 2.) : smoothstep(1., .1, d) * c.a; if (a < .004) discard; vec3 k = hard > .5 ? c.rgb * 1.6 : c.rgb * (.7 + .3 * smoothstep(-.7, .7, u.y + u.x * .4)); gl_FragColor = vec4(k, a);
#include <colorspace_fragment>
}`});this.m=new be(i,s),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m),this.L=Array.from({length:e},()=>({t:9,l:1})),this.i=0,this.live=0}add(t,e,i,s,r,o,a=.5,l=0,c=0,h=0){let f=this.L[this.i];this.i=(this.i+1)%this.L.length,Object.assign(f,{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,s:i,grow:s,l:r,t:-h,a,hard:l,g:c}),qr.set(o),f.r=qr.r,f.gr=qr.g,f.b=qr.b,this.live=1}clear(){for(let t of this.L)t.t=99;this.live=1}update(t){if(!this.live)return;let e=0;this.L.forEach((i,s)=>{if(i.t+=t,i.t>=i.l||i.t<0){this.p.setXYZW(s,0,0,0,0),i.t<0&&e++;return}e++;let r=i.t/i.l,o=i.hard?1:Math.exp(-t*2.4);i.vx*=o,i.vz*=o,i.vy=i.vy*o-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,this.p.setXYZW(s,i.x,i.y,i.z,i.s+i.grow*(1-(1-r)*(1-r)));let a=i.hard?2+i.a*(1-r):i.a*Math.min(1,r*7)*(1-r)*(1-r*.3);this.c.setXYZW(s,i.r,i.gr,i.b,a)}),this.p.needsUpdate=this.c.needsUpdate=!0,this.live=e,this.m.visible=e>0}},Oc=class{constructor(t){this.n=26,this.dots=new Xi(new ds(.032,1),new us({color:16777215,fog:!1,transparent:!0,opacity:.92,depthWrite:!1}),this.n),this.dots.frustumCulled=!1,this.dots.renderOrder=7,t.add(this.dots),this.ring=new be(new Ai(1,1),new Qe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:fe.uTime,c:{value:new Ct(16777215)}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 v = modelViewMatrix * vec4(0., 0., 0., 1.); v.xy += position.xy * .72; gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r = length(u), a = atan(u.y, u.x) + t * .6; float w = fwidth(r) * 1.2; float ring = smoothstep(.07 + w, .07, abs(r - .74)) * step(.28, abs(sin(a * 2.))); float dot1 = smoothstep(.12 + w, .12, r); float sh = smoothstep(.16, .06, abs(r - .74)) * .4 + smoothstep(.26, .1, r) * .4; float k = max(ring, dot1); gl_FragColor = vec4(mix(vec3(.08, .06, .05), c, k), max(k, sh)); }"})),this.ring.renderOrder=9,this.ring.frustumCulled=!1,t.add(this.ring)}show(t){this.dots.visible=this.ring.visible=t}set(t,e,i){let s=[0,0,0];for(let r=0;r<this.n;r++){let o=(r+i*1.3%1)/this.n;t(o,s);let a=.55+.75*o;Nc.makeScale(a,a,a).setPosition(s[0],s[1],s[2]),this.dots.setMatrixAt(r,Nc)}this.dots.instanceMatrix.needsUpdate=!0,this.ring.position.copy(e)}};var Zv=["wood_tap_0","wood_tap_1","wood_break_0","wood_break_1","clay_tap_0","clay_tap_1","clay_break_0","clay_break_1","stone_tap_0","stone_tap_1","stone_break_0","stone_break_1","collapse","soil"],Lt,Oi,Is={},Ui,tr=!0,um={};function Ps(){if(Lt){Lt.state==="suspended"&&Lt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n}catch{return}let t=Lt.createDynamicsCompressor();Oi=Lt.createGain(),Oi.gain.value=tr?1:0,Oi.connect(t),t.connect(Lt.destination);for(let s of Zv)fetch("sfx/"+s+".mp3").then(r=>r.arrayBuffer()).then(r=>Lt.decodeAudioData(r)).then(r=>{Is[s]=r}).catch(()=>{});let e=Lt.createBuffer(1,Lt.sampleRate*2,Lt.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;Is.noise=e,Ui&&Qu(Ui.kind),jv()}function Ju(n){tr=!n,Oi&&Oi.gain.setTargetAtTime(tr?1:0,Lt.currentTime,.05)}var mm=n=>{Lt&&(n?Lt.suspend():Lt.resume())},Yu=n=>n+"_"+(Math.random()<.5?0:1);function Cs(n,t=1,e=1,i=0){if(!Lt||!tr)return;let s=Is[n];if(!s)return;let r=Lt.currentTime+i;if(um[n]>r-.035)return;um[n]=r;let o=Lt.createBufferSource(),a=Lt.createGain();o.buffer=s,o.playbackRate.value=e*(.95+Math.random()*.1),a.gain.value=t,o.connect(a),a.connect(Oi),o.start(r)}var Jv={wood:"wood",thatch:"wood",cloth:"wood",clay:"clay",lamp:"clay",stone:"stone",metal:"metal",crystal:"glass"};function ua(n,t,e=.7){let i=Jv[n]||"stone",s=t?"_break":"_tap";i==="metal"?(Cs(Yu("stone"+s),e*.5,1.35),Ki(t?320:520,.5,e*.16,"triangle",[1,2.76,5.4])):i==="glass"?(Cs(Yu("clay"+s),e*.55,1.7),Ki(1400+Math.random()*900,.6,e*.09,"sine",[1,1.5,2.67])):Cs(Yu(i+s),e)}function Ki(n,t,e,i="sine",s=[1],r=0){if(!Lt||!tr)return;let o=Lt.currentTime+r;s.forEach((a,l)=>{let c=Lt.createOscillator(),h=Lt.createGain();c.type=i,c.frequency.value=n*a,h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(e/(l+1),o+.006),h.gain.exponentialRampToValueAtTime(1e-4,o+t/(1+l*.5)),c.connect(h),h.connect(Oi),c.start(o),c.stop(o+t)})}function Fi(n,t,e,i,s=1,r=0,o="bandpass"){if(!Lt||!tr||!Is.noise)return;let a=Lt.currentTime+r,l=Lt.createBufferSource(),c=Lt.createBiquadFilter(),h=Lt.createGain();l.buffer=Is.noise,c.type=o,c.Q.value=s,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(i,a+n),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(t,a+.012),h.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c),c.connect(h),h.connect(Oi),l.start(a,Math.random()),l.stop(a+n)}function gm(n){n===0?Fi(.28,.3,700,2200,1.4):n===1?(Cs("wood_tap_1",.8,.7),Fi(.35,.32,400,1700,1.2),Ki(95,.22,.3,"triangle")):(Fi(.5,n===2?.8:.55,900,90,.6,0,"lowpass"),Ki(n===2?62:84,.38,.55,"sine",[1,1.5]),n>2&&Fi(.5,.16,1500,3200,2,.04),n===5&&Ki(660,.5,.05,"sine",[1,1.5]))}var xm=()=>{Fi(2.6,.55,340,46,.5,.5,"lowpass"),Fi(1.2,.3,900,80,.6,.35,"lowpass")},_m=()=>{Fi(.75,.75,1500,55,.5,0,"lowpass"),Fi(.35,.3,3200,500,.8),Ki(74,.5,.6,"sine",[1,1.5]),Cs("collapse",.45,1.35,.03)},vm=()=>Fi(.4,.22,1800,500,.8),ju=()=>Ki(520,.16,.12,"triangle",[1,1.5]),Bc=()=>[523,659,784].forEach((n,t)=>Ki(n,.5,.13,"triangle",[1,2],t*.09)),ym=n=>Ki([587,740,988][n],.8,.16,"triangle",[1,2,3.01],n*.34+.3);function Mm(n){Cs("collapse",Math.min(1.1,.55+n*.03),n>14?.82:1,.1),Fi(.9+Math.min(1,n*.04),Math.min(.6,.16+n*.02),220,45,.5,.05,"lowpass")}function Qu(n){if(Ui&&Ui.s)try{Ui.s.stop(),Ui.l&&Ui.l.stop()}catch{}if(Ui={kind:n},!Lt||!Is.noise)return;let t=Lt.createBufferSource(),e=Lt.createBiquadFilter(),i=Lt.createGain(),s=Lt.createOscillator(),r=Lt.createGain();t.buffer=Is.noise,t.loop=!0,e.type=n==="rain"?"highpass":"lowpass";let o={rain:[1400,.035,.1],sea:[480,.06,.12],fall:[900,.055,.3],wind:[320,.05,.16]}[n]||[320,.05,.16];e.frequency.value=o[0],i.gain.value=o[1],s.frequency.value=o[2],r.gain.value=o[1]*.55,s.connect(r),r.connect(i.gain),t.connect(e),e.connect(i),i.connect(Oi),t.start(),s.start(),Ui.s=t,Ui.l=s}var fm={dor:[0,2,3,6,7,9,10],min:[0,3,5,7,10],maj:[0,2,4,7,9],phr:[0,1,4,5,7,8,10],lyd:[0,2,4,6,7,9,11],hir:[0,2,3,7,8],aeo:[0,2,3,5,7,8,10]},dm=[[50,"dor",84,0,1],[53,"maj",92,0,1],[48,"aeo",72,1,0],[52,"min",70,2,0],[50,"phr",88,0,1],[55,"maj",76,2,0],[45,"aeo",66,1,1],[52,"lyd",72,2,0],[50,"min",86,0,1],[53,"lyd",74,2,0],[55,"dor",96,0,1],[47,"min",74,1,0],[45,"phr",80,1,1],[57,"hir",78,0,0],[48,"dor",80,2,1]],zn=null,kc=!0,cn=null,Ks=null,Yr=null,$u=n=>440*Math.pow(2,(n-69)/12);function Sm(n){let t=dm[n%dm.length];if(zn&&zn.loc===n)return;let e=n*977+13,i=()=>(e=e*16807%2147483647)/2147483647,s=fm[t[1]].length,r=()=>{let c=s+(i()*3|0);return Array.from({length:16},(h,f)=>(c+=[-2,-1,-1,0,1,1,2,3][i()*8|0],c=Math.max(s-2,Math.min(s*2+3,c)),f%4===0||i()<.46?c:null))},o=r(),a=r(),l=o.slice(0,10).concat(r().slice(0,6));l[15]=null,zn={loc:n,q:t,s:fm[t[1]],bars:[o,l,a,l],ch:[[0,0,3,4],[0,4,3,0],[0,2,3,4]][i()*3|0],step:0,t:0,rest:0},cn&&(cn.gain.cancelScheduledValues(Lt.currentTime),cn.gain.setTargetAtTime(0,Lt.currentTime,.25),zn.t=Lt.currentTime+1.4,cn.gain.setTargetAtTime(kc?.5:0,Lt.currentTime+1.3,.6))}function Ku(n){kc=n,cn&&cn.gain.setTargetAtTime(n?.5:0,Lt.currentTime,.2)}var Zu=n=>{let t=zn.s,e=t.length;return zn.q[0]+12*Math.floor(n/e)+t[(n%e+e)%e]};function Rs(n,t,e,i,s,r,o=0,a=.006){let l=Lt.createOscillator(),c=Lt.createGain();l.type=s,l.frequency.value=n,l.detune.value=o,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(i,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(r),l.start(t),l.stop(t+e+.02)}function jv(){if(cn)return;cn=Lt.createGain(),cn.gain.value=0,cn.connect(Oi),Ks=Lt.createDelay(1),Ks.delayTime.value=.36;let n=Lt.createGain(),t=Lt.createBiquadFilter(),e=Lt.createGain();n.gain.value=.34,e.gain.value=.42,t.type="lowpass",t.frequency.value=2200,Ks.connect(t),t.connect(n),n.connect(Ks),t.connect(e),e.connect(cn),Yr=Lt.createBiquadFilter(),Yr.type="lowpass",Yr.frequency.value=620,Yr.connect(cn),Yr.connect(Ks),cn.gain.setTargetAtTime(kc?.5:0,Lt.currentTime+.3,1.2),zn&&(zn.t=Lt.currentTime+.4),setInterval(Qv,220)}function Qv(){if(!zn||!kc||!tr||Lt.state!=="running"){zn&&Lt&&(zn.t=Math.max(zn.t,Lt.currentTime+.1));return}let n=zn,[,,t,e,i]=n.q,s=30/t;for(n.t<Lt.currentTime-.3&&(n.t=Lt.currentTime+.05);n.t<Lt.currentTime+.7;){let r=n.step%16,o=(n.step>>4)%4,a=(n.step>>6)%4,l=n.t,c=n.ch[o]??0;if(r%8===0){let f=r?c+2:c;Rs($u(Zu(c)-12),l,s*7,.16,"sine",cn,0,.02);for(let[u,d]of[[0,-5],[2,5],[4,0]])Rs($u(Zu(f+u)),l,s*10,.035,"sawtooth",Yr,d,s*2.2)}let h=a===3&&o<2?null:n.bars[o][r];if(h!=null){let f=$u(Zu(h)),u=r%4?.085:.12;for(let d of[cn,Ks]){let m=d===Ks?.5:1;e===0?(Rs(f,l,1.1,u*m,"triangle",d),Rs(f*2,l,.35,u*.35*m,"sine",d)):e===1?Rs(f/2,l,1.5,u*1.1*m,"triangle",d,0,.05):(Rs(f,l,1.9,u*.8*m,"sine",d),Rs(f*3,l,.5,u*.16*m,"sine",d))}}i&&r%4===2&&pm(l,.05,.035),i&&r%16===10&&pm(l,.09,.05),i&&r%8===0&&Rs(70,l,.2,.2,"sine",cn),n.step++,n.t+=s*(r%2?.97:1.03)}}function pm(n,t,e){let i=Lt.createBufferSource(),s=Lt.createBiquadFilter(),r=Lt.createGain();i.buffer=Is.noise,s.type="highpass",s.frequency.value=5200,r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+t),i.connect(s),s.connect(r),r.connect(cn),i.start(n,Math.random()),i.stop(n+t)}var hf={};Hf(hf,{CELLS:()=>pa,COLORS:()=>zc,KINDS:()=>of,MAXP:()=>da,SAMPLE:()=>cf,TOPS:()=>af,decode:()=>Zr,encode:()=>ma,make:()=>Vc,parts:()=>$r,random:()=>lf});var n2=Math.PI*2,er=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,tf=(n,t=1)=>{let[e,i,s]=n.split("-").map(Number);return er(new Date(e,i-1,s-t,12))};var fa=[[[9274998,10853514],[13221284,14537402],[10119746,12158290],[6964782,8148022],[11027759,12606014],[15775824,16174192]],[[11888191,13598802],[14328436,15251852],[9068351,10712398],[6176816,7360572],[4161414,5544608],[15782032,16179372]],[[7303312,9145515],[11119812,12895962],[8018512,9596512],[5193026,6310222],[4868728,6053006],[14856266,15911016]],[[14264416,15385221],[15784624,16312520],[9659967,11304016],[6965294,8149050],[3115666,4629674],[14260788,15775824]],[[8358528,10134425],[11845296,13423814],[9071180,10846816],[6179128,7494213],[5930826,7510622],[14725232,15778954]],[[11843282,13159138],[15131374,16315642],[9202310,10780828],[6047332,7231094],[6970544,8417992],[8315629,11597048]]];function ef(n,[t,e,i,s,r,o],a,l){let c=(...p)=>n.keg(...p),h=(p,g,v,b,y=a(0,4))=>{if(!(y<0))if(n.block(e,p,v+.07,g,b*1.14,.14,b*1.14,0,3),v+=.14,y===0)n.add("cone","clay",r,3,p,v+.42,g,b*1.35,.84,b*1.35),n.post(s,p,v+.8,g,.5,.06,0),n.flag(o[0],p+.03,v+1.16,g,.4,.24);else if(y===1)n.add("dome","metal",o,3,p,v+.26,g,b*1.05,.52,b*1.05),n.add("cone","metal",o,0,p,v+.62,g,.13,.34,.13);else if(y===2){for(let A of[-1,1])for(let M of[-1,1])n.post(s,p+A*b*.38,v,g+M*b*.38,.52,.11,1);for(let A of[-1,1])n.logX(s,p,v+.58,g+A*b*.38,b*1.1,.12);n.gable("wood",r,3,p,v+.62,g,b*1.15,b*.8,.42,3,.16),c(p,v,g,.14,.36)}else if(y===3){for(let A of[-1,1])for(let M of[-1,1])n.block(t,p+A*b*.36,v+.13,g+M*b*.36,b*.34,.26,b*.34);n.add("crystal","crystal",o,2,p,v+.5,g,b*.5,1,b*.5)}else n.add("hex","stone",e,3,p,v+.13,g,b*.8,.26,b*.8),n.add("lamp","lamp",16761962,0,p,v+.44,g,.3,.38,.3)};return{keg:c,cap:h,square:(p,g,v,b=.94,y)=>{n.sec(1);for(let A=0;A<v;A++)for(let M of[-1,1])for(let x of[-1,1])n.block(A%3?t:e,p+M*b/4,.15+A*.295,g+x*b/4,b/2-.01,.29,b/2-.01);return h(p,g,.005+v*.295,b,y),v*.295},round:(p,g,v,b=.5,y)=>{n.sec(1);for(let A=0;A<v;A++)n.ring("block","stone",A%4===0?e:t,4,p,A*.31,g,7,b,.305,.3,A%2*.5);return h(p,g,v*.31,b*1.9,y),v*.31},logs:(p,g,v,b=1.24,y)=>{n.sec(1);for(let A=0;A<v;A++){let M=.11+A*.22;for(let x of[-1,1])n.logX(i,p,M,g+x*.42,b,.22),n.logZ(i,p+x*.44,M+.11,g,1.1,.22)}for(let A of[-1,1])n.logX(i,p,.11+v*.22,g+A*.42,b,.22);return h(p,g,.215+v*.22,.95*b/1.24,y),v*.22+.22},column:(p,g,v,b)=>{n.sec(1);for(let y=0;y<v;y++)n.add("hex","stone",y%2?e:t,4,p,.16+y*.32,g,.8-y*.03,.32,.8-y*.03);return h(p,g,v*.32,.66,b),v*.32},frame:(p,g,v,b)=>{n.sec(1);for(let y=0;y<v;y++){let A=y*.78;for(let M of[-1,1])for(let x of[-1,1])n.post(s,p+M*.42,A,g+x*.36,.6,.13);for(let M of[-1,1])n.logX(s,p,A+.66,g+M*.36,1.1,.12);for(let M=0;M<3;M++)n.box("wood",i,1,p+(M-1)*.36,A+.75,g,.34,.06,1);y<v-1&&l(.6)&&n.jar(o,p+.18,A+.78,g,.13)}return h(p,g,v*.78,.82,b),v*.78}}}function bm(n){let t=2166136261;for(let Q of n+"\u043E\u0431\u0432\u0430\u043B")t=Math.imul(t^Q.charCodeAt(0),16777619)>>>0;let e=la(t),i=e.R,s=Q=>Q[i()*Q.length|0],r=Q=>i()<Q,o=(Q,St)=>Q+(i()*(St-Q+1)|0);for(let Q=0;Q<5;Q++)i();let a=i()*(n<"2027-01-02"?10:15)|0,l=i()*30|0,[c,h,f,u,d,m]=s(fa),{keg:_,square:p,round:g,logs:v,column:b,frame:y}=ef(e,[c,h,f,u,d,m],o,r),A=[p,g,v,b,y],M={0:[5,7],1:[4,7],2:[5,8],3:[5,7],4:[2,3]},x=(Q,St,X)=>{let dt=o(0,4),[wt,Dt]=M[dt];return A[dt](Q,St,Math.max(2,X?Dt:o(wt,Dt-1)))},T=o(0,3),C=r(.6)?o(0,4):-1,R=[],L=(Q,St)=>{let X=C<0?o(0,4):C;return(L.h===void 0||C<0)&&(L.h=o(...M[X])),A[X](Q,St,L.h)};if(T===0)L(-2.05,-1.5),L(2.05,-1.5),x(0,-2,!0);else if(T===1){L(-1.3,-1.9),L(1.3,-1.9),e.sec(0),R=[-2.6,2.6];for(let Q of R)b(Q,-1.1,o(2,4))}else if(T===2)for(let Q of[-2.25,-.75,.75,2.25])x(Q,-1.6-(Math.abs(Q)<1?.5:0));else{e.sec(1);for(let St of[-1,1]){e.sec(1);for(let X=0;X<4;X++)for(let dt of[0,1])e.block(X%2?c:h,St*1.06,.165+X*.33,-1.85+dt*.46,.62,.325,.45)}e.sec(0);let Q=e.arch();e.archX("stone",c,4,0,1.3,-1.62,.92,9,.3,.86,Q);for(let St=0;St<5;St++)e.block(h,(St-2)*.6,2.44,-1.62,.59,.24,.9);for(let St=0;St<5;St+=2)e.block(c,(St-2)*.6,2.69,-1.62,.4,.26,.4);_(.6,2.56,-1.62),_(.58,0,-1.6,.15),L(-2.35,-1.5),L(2.35,-1.5)}e.sec(0);let U=o(0,2),D=-.35;if(U===0)for(let Q=0;Q<8;Q++){let St=.7+Q%3*.08;Q===3||Q===4||e.add("stake","wood",f,2,(Q-3.5)*.3,St/2,D,.28,St,.28)}else if(U===1)for(let Q=0;Q<7;Q++)e.block(Q%2?h:c,(Q-3)*.6,.16,D,.56,.32,.36),Q%2&&e.jar(m,(Q-3)*.6,.32,D,.14);else for(let Q of[-1,1]){for(let St=0;St<3;St++)e.logX(f,Q*1.3,.1+(St>1?.18:0),D-.11+St%2*.22+(St>1?.11:0),.9,.2);e.box("wood",u,0,Q*.45,.18,D,.36,.36,.36,.3),e.post(u,Q*2.3,0,D,.8,.1,1),e.add("lamp","lamp",16761962,0,Q*2.3,.97,D,.24,.32,.24)}let O=e.list.map(zr),G=Q=>O.some(St=>St.min[1]<.45&&Q[0]+.17>St.min[0]&&Q[0]-.17<St.max[0]&&Q[1]+.17>St.min[2]&&Q[1]-.17<St.max[2]);for(let Q=0,St=0;Q<3&&St<60;St++){let X=[-2.7+i()*5.4,-1.2+i()*.55];G(X)||(_(X[0],0,X[1]),O.push({min:[X[0]-.3,0,X[1]-.3],max:[X[0]+.3,1,X[1]+.3]}),Q++)}let Y=e.list;for(;;){let Q=new Set(Gr(Vr(Y),Y.map(()=>!0)));if(!Q.size)break;Y=Y.filter((St,X)=>!Q.has(X))}let H=An(l),K=[3,3,3],q=Li(H,3),tt={key:n,parts:Y,look:a,item:l,ranks:K,scale:q/8,shots:99},_t;for(;(_t=nf(tt,.95))>12;)tt.scale*=.85;return tt.shots=Math.max(6,_t+3),tt}function nf(n,t,e){let i=ta(n.parts,0,n.scale),s=An(n.item),r=Li(s,n.ranks[0]),o=n.parts.length;for(;i.left>o*(1-t)&&i.shots<40;){let a=-1,l=0;for(let c=0;c<o;c++)if(i.hp[c]>0&&(!e||n.parts[c].boom||n.parts[c].p[1]<.7&&(c+i.shots)%3===0||(c+i.shots)%17===0)){let h=(na(i,c).length+1)/Math.ceil(i.hp[c]/r);h>a&&(a=h,l=c)}ea(i,l,n.parts[l].p,s,n.ranks)}return i.shots}var sf=[.5,.75,.95],rf=n=>sf.filter(t=>n>=t-1e-6).length;var of=["\u041F\u043E\u0440\u043E\u0436\u043D\u044C\u043E","\u0412\u0435\u0436\u0430","\u0411\u0430\u0448\u0442\u0430","\u0417\u0440\u0443\u0431","\u0421\u0442\u043E\u0432\u043F","\u0420\u0438\u0448\u0442\u0443\u043D\u043E\u043A","\u0410\u0440\u043A\u0430","\u041C\u0443\u0440","\u0411\u0430\u0440\u0438\u043B\u0430"],af=["\u0411\u0435\u0437 \u0432\u0435\u0440\u0445\u0443","\u0428\u043F\u0438\u043B\u044C","\u041A\u0443\u043F\u043E\u043B","\u0410\u043B\u044C\u0442\u0430\u043D\u043A\u0430","\u041A\u0440\u0438\u0441\u0442\u0430\u043B","\u041B\u0456\u0445\u0442\u0430\u0440"],zc=["\u0417\u0430\u0441\u0442\u0430\u0432\u0430","\u0413\u043B\u0438\u043D\u0430","\u0421\u043B\u0430\u043D\u0435\u0446\u044C","\u041F\u0456\u0441\u043E\u043A","\u041B\u0456\u0441","\u041F\u0435\u0440\u043B\u0438"],da=330,pa=Array.from({length:10},(n,t)=>[(t%5-2)*1.2,t<5?-2.3:-.95]),wm={1:[3,4,6,8],2:[3,4,6,8],3:[3,5,7,9],4:[3,4,6,8],5:[1,2,3,4]},ma=n=>"1"+n.look.toString(36)+n.pal+n.item.toString(36)+n.cells.map(([t,e,i])=>(t+e*9+i*36).toString(36).padStart(2,"0")).join("");function Zr(n){if(typeof n!="string"||!/^1[0-9a-z]{23}$/.test(n))return null;let t=(i,s)=>parseInt(n.slice(i,s),36),e={look:t(1,2),pal:t(2,3),item:t(3,4),cells:[]};if(e.look>=Mn.length||e.pal>=fa.length||e.item>29)return null;for(let i=0;i<10;i++){let s=t(4+i*2,6+i*2);if(s>215)return null;e.cells.push([s%9,Math.floor(s/9)%4,Math.floor(s/36)])}return e}function $r(n){let t=la(4021+n.pal*97),e=t.R,i=(h,f)=>h+(e()*(f-h+1)|0),s=fa[n.pal],[r,o,,,,a]=s,l=ef(t,s,i,()=>!1);n.cells.forEach(([h,f,u],d)=>{if(!h)return;let[m,_]=pa[d],p=t.list.length,g=wm[h]&&wm[h][f];if(u--,h===1)l.square(m,_,g,.84,u);else if(h===2)l.round(m,_,g,.4,u);else if(h===3)l.logs(m,_,g,1.1,u);else if(h===4)l.column(m,_,g,u);else if(h===5)l.frame(m,_,g,u);else if(h===6){t.sec(1);for(let y of[-1,1])for(let A=0;A<=f+1;A++)t.block(A%2?r:o,m+y*.45,.15+A*.3,_,.27,.295,.6);let v=.3*(f+2);t.sec(0);let b=t.arch();t.archX("stone",r,4,m,v+.04,_,.43,7,.2,.58,b),t.block(o,m,v+.66,_,1.14,.16,.66),t.sec(0),l.cap(m,_,v+.74,.7,u)}else if(h===7){t.sec(0);for(let v=0;v<=f;v++)for(let b of v%2?[-1,0,1]:[-1,1])t.block(v%2?r:o,m+(v%2?b*.385:b*.29),.15+v*.3,_,v%2?.38:.575,.295,.4);if(u>=0)for(let v of[-1,1])t.block(a,m+v*.36,.15+(f+1)*.3-.03,_,.3,.24,.4,0,3)}else if(h===8){t.sec(0);for(let v=0;v<=f;v++)l.keg(m+(v%2?.26:-.26),0,_+(v>1?.26:-.26),.17)}t.sec(0);for(let v=p;v<t.list.length;v++)t.list[v].cell=d});let c=t.list;for(;c.length;){let h=new Set(Gr(Vr(c),c.map(()=>!0)));if(!h.size)break;c=c.filter((f,u)=>!h.has(u))}return c}function Vc(n,t=!0){let e=An(n.item),i={custom:!0,key:"",code:ma(n),cfg:n,parts:$r(n),look:n.look,item:n.item,ranks:[3,3,3],scale:Li(e,3)/8,shots:99};if(t&&i.parts.length){let s;for(let r=0;r<4&&(s=nf(i,.95,!0))>13;r++)i.scale=Math.max(.25,i.scale*Math.max(.5,11/s));i.shots=Math.max(5,Math.min(20,s+3))}return i}function lf(){let n=e=>Math.random()*e|0,t;do if(t={look:n(Mn.length),pal:n(fa.length),item:n(30),cells:Array.from({length:10},(e,i)=>Math.random()<(i<5?.85:.5)?[i<5?1+n(6):[7,8,7,4,5,6][n(6)],i<5?1+n(3):n(2),n(6)]:[0,0,0])},Math.random()<.6)for(let e=0;e<2;e++)t.cells[4-e]=t.cells[e].slice(),t.cells[9-e]=t.cells[5+e].slice();while($r(t).length>da||$r(t).length<60);return t}var cf={look:0,pal:0,item:5,cells:[[2,2,1],[7,2,1],[1,3,3],[7,2,1],[2,2,1],[8,0,0],[0,0,0],[6,0,5],[0,0,0],[8,0,0]]};var le=(n,t)=>n+Math.random()*(t-n),pi=new P,ga=new Ct,Gc=n=>n[Math.random()*n.length|0],Hc=(n,t=.6)=>ga.setHSL((n%1+1)%1,.95,t).getHex(),ty=n=>Hc(n*.8),nr=[{n:"\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0438\u0439",p:0,f:(n,t,e,i)=>{i>1&&n.add(t,pi.set(0,.1,0),.06,.14,.5,i===5?11071220:15262424,.28)}},{n:"\u0406\u0441\u043A\u0440\u0438",p:150,f:(n,t)=>{for(let e=0;e<2;e++)n.add(t,pi.set(le(-.5,.5),le(-.3,.6),le(-.3,.5)),le(.018,.036),0,le(.3,.6),Gc([16765024,16752688,16773296]),1,1,2.5)}},{n:"\u041B\u0438\u0441\u0442\u044F",p:300,f:(n,t)=>n.add(t,pi.set(le(-.5,.5),le(-.1,.5),le(-.3,.4)),le(.035,.06),0,le(.7,1.1),Gc([9420874,14716976,14178348,15777856]),.7,1,1.4)},{n:"\u0411\u0443\u043B\u044C\u043A\u0438",p:450,f:(n,t)=>{Math.random()<.7&&n.add(t,pi.set(le(-.3,.3),le(.1,.6),le(-.2,.3)),le(.03,.09),.03,le(.6,1.1),Gc([11071743,14207231,13172712]),.35,1,-.5)}},{n:"\u0425\u0443\u0440\u0442\u043E\u0432\u0438\u043D\u0430",p:600,f:(n,t)=>{n.add(t,pi.set(le(-.2,.2),.05,le(-.1,.2)),.08,.2,.6,14677247,.4);for(let e=0;e<2;e++)n.add(t,pi.set(le(-.7,.7),le(-.5,.5),le(-.5,.5)),le(.014,.03),0,le(.5,.9),16777215,.9,1,.7)}},{n:"\u041F\u043E\u043B\u0443\u043C\u2019\u044F",p:900,f:(n,t)=>{n.add(t,pi.set(le(-.2,.2),le(.1,.5),le(-.1,.2)),.13,-.1,.34,Gc([16747040,16756784,16734744]),.8,1),n.add(t,pi.set(0,.3,0),.08,.22,.7,5915712,.3)}},{n:"\u0412\u0435\u0441\u0435\u043B\u043A\u0430",p:1300,burst:16,f:(n,t,e)=>{for(let i=0;i<2;i++)n.add(t,pi.set(0,.02,0),.085,-.05,.75,ty(e+i*.03),.65,1)}},{n:"\u0424\u0435\u0454\u0440\u0432\u0435\u0440\u043A",p:2e3,burst:42,f:(n,t,e)=>{for(let i=0;i<2;i++)n.add(t,pi.set(le(-.9,.9),le(-.6,.9),le(-.6,.6)),le(.018,.034),0,le(.35,.7),Hc(Math.random()),1,1,1.6)}}];function Tm(n,t,e){let i=nr[e].burst||0,s=Math.random();for(let r=0;r<i;r++){let o=Math.random()*6.283,a=le(-1,1),l=Math.sqrt(1-a*a),c=e===7?3.6:2.4;n.add(t,pi.set(Math.cos(o)*l*c,a*c+1,Math.sin(o)*l*c),le(.022,.036),0,le(.5,.95),e===7?Hc(s+r%3*.12,.62):Hc(r/i),1,1,3)}}var xa=[{n:"\u0420\u0456\u0434\u043D\u0430",p:0},{n:"\u0412\u0438\u0448\u043D\u044F",p:200,c:10231864},{n:"\u0421\u043C\u0430\u0440\u0430\u0433\u0434",p:300,c:1212506},{n:"\u041D\u0456\u0447",p:400,c:2371694},{n:"\u041F\u0435\u0440\u043B\u0438\u043D\u0430",p:700,c:15261936,g:.35},{n:"\u0420\u043E\u0436\u0435\u0432\u0430",p:900,c:15231644},{n:"\u0417\u043E\u043B\u043E\u0442\u043E",p:1800,c:15771680,g:1},{n:"\u041C\u0456\u043D\u043B\u0438\u0432\u0430",p:3e3,c:16777215,g:2}];function _a(n,t){let e=xa[n];ga.set(e.c||0),fe.uPaint.value.set(ga.r,ga.g,ga.b,e.c===void 0||t?0:.86),fe.uGilt.value=t?0:e.g||0}var et=n=>document.getElementById(n),Pm="obval.save.v1",qe=(n,t,e)=>n<t?t:n>e?e:n,mi=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),bt=(n,t)=>n+Math.random()*(t-n),th='<svg class="star" viewBox="0 0 24 24"><path d="m12 2.500 2.900 6.100 6.700.800-4.900 4.600 1.300 6.600L12 17.300l-6 3.300 1.300-6.600-4.900-4.600 6.700-.8z"/></svg>'.replace(/00\b/g,""),ei=(n,t,e,i)=>{let s=n%10,r=n%100;return s===1&&r!==11?t:s>1&&s<5&&(r<12||r>14)?e:i},B={coins:0,buy:{},model:0,loc:0,open:0,best:[],sound:!0,seen:0,board:null,goals:[],day:null,streak:null,boom:0,music:!0,trail:0,paint:0,own:[1,1],mine:""};function ey(){let n;try{n=JSON.parse(localStorage.getItem(Pm))}catch{}if(!n||typeof n!="object")return;let t=(i,s,r)=>qe(Math.floor(+i)||0,s,r);if(B.coins=t(n.coins,0,1e7),n.buy&&typeof n.buy=="object")for(let i=1;i<=12;i++)Array.isArray(n.buy[i])&&n.buy[i].length===3&&(B.buy[i]=n.buy[i].map(s=>t(s,0,6)));B.open=t(Math.max(+n.open||0,Array.isArray(n.best)?n.best.reduce((i,s,r)=>s?r+1:i,0):0),0,Mn.length-1),B.loc=t(n.loc,0,B.open),B.model=t(n.model,0,29),An(B.model)>Ji(B.buy)&&(B.model=0),B.best=Array.isArray(n.best)?Mn.map((i,s)=>n.best[s]&&typeof n.best[s]=="object"?{s:t(n.best[s].s,0,3),f:t(n.best[s].f,0,100)}:null):[],B.sound=n.sound!==!1,B.seen=t(n.seen,0,9),B.board=n.board&&n.board.loc===B.loc&&Array.isArray(n.board.hp)?n.board:null,B.goals=Mn.map((i,s)=>t(n.goals&&n.goals[s],0,7)),B.boom=t(n.boom,0,1),B.music=n.music!==!1,B.mine=Zr(n.mine)?n.mine:"",B.own=[0,1].map(i=>t(n.own&&n.own[i],0,255)|1),B.trail=t(n.trail,0,7),B.paint=t(n.paint,0,7),B.own[0]>>B.trail&1||(B.trail=0),B.own[1]>>B.paint&1||(B.paint=0);let e=/^\d{4}-\d\d-\d\d$/;n.day&&e.test(n.day.k)&&(B.day={k:n.day.k,f:t(n.day.f,0,100),s:t(n.day.s,0,3)}),n.streak&&e.test(n.streak.last)&&(B.streak={n:t(n.streak.n,0,9999),last:n.streak.last})}function Gn(){ft&&!yt&&(B.board=ft.left?{loc:B.loc,hp:ft.hp.slice(),shots:ft.shots,fell:ft.fell,broke:ft.broke,chain:ft.chain,booms:ft.booms,top:ft.top}:null);try{localStorage.setItem(Pm,JSON.stringify(B))}catch{}}var tn;try{tn=new Ec({canvas:et("c"),antialias:!0,powerPreference:"high-performance"})}catch(n){throw et("msg").textContent="\u0426\u0435\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0437\u043C\u0456\u0433 \u0443\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 3D. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443 \u0430\u0431\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0439\u0442\u0435 \u0433\u0440\u0443 \u0432 Chrome.",n}tn.toneMapping=Bo;tn.toneMappingExposure=1.02;tn.shadowMap.enabled=!0;tn.shadowMap.type=Ws;tn.shadowMap.autoUpdate=!1;var Kn=new vo,ze=new mn(50,.5,.3,320),De=new Dc(Kn),oe=new Uc(Kn),Ye=new Fc(Kn),qc=new Oc(Kn),uf=jo(!1,!0),es=new Do(16756832,0,7,1.6);Kn.add(es);var _f=[[2,2048],[1.6,1024],[1.3,1024],[1,512],[.8,0]],ti=0,Xc=!1,ff=0,df=0,Wc=0;function Yc(n,t){ti=qe(n,0,_f.length-1);let[e,i]=_f[ti];if(tn.setPixelRatio(Math.min(e,devicePixelRatio||1)),tn.shadowMap.enabled=i>0,De.sun&&(De.sun.castShadow=i>0,i&&De.sun.shadow.mapSize.x!==i&&(De.sun.shadow.mapSize.set(i,i),De.sun.shadow.map&&(De.sun.shadow.map.dispose(),De.sun.shadow.map=null))),tn.shadowMap.needsUpdate=!0,oe.lim=ti>2?.6:1,t)try{localStorage.setItem("obval.q",ti)}catch{}vf()}function vf(){let n=innerWidth,t=innerHeight;tn.setSize(n,t,!1),ze.aspect=n/t;let e=3.42/13.9;ze.fov=qe(2*Math.atan(e/ze.aspect)*180/Math.PI,33,58),ze.updateProjectionMatrix()}var yt=null,ya=[],ft=null,Jt=null,Cn=null,jr=null,ge="title",In=0,Xe=-1,Le=new P,Kt=null,Ma=0,io=!1,Sa=0,hn=0,Rn=0,xi=!1,ba=[];var qt={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1,shop:0,punch:0},ts=new P,va=new P,Am=new P,Em=new P,Qr=()=>yt?yt.item:B.model,eo=()=>An(Qr()),$c=()=>yt?yt.ranks:Js(B.buy,eo()),pf=(n,t)=>n>0?ya.push({t:n,fn:t}):t(),Vn=[];function ns(n){Jt&&(Kn.remove(Jt.group),Jt.dispose()),Jt=lm(n,uf),Jt.id=n,Jt.group.position.set(0,De.ground(0,jn)-.01,jn),Jt.group.scale.setScalar(n===9?.9:1.12),Jt.group.rotation.y=-.08,Kn.add(Jt.group),_a(Vn[1]??B.paint,n<5),Cn&&(Kn.remove(Cn),Cn.geometry.dispose()),jr=Gu(n,uf),jr.scale.setScalar(.92),Jt.socket.add(jr),Cn=Gu(n,uf),Cn.visible=!1,Cn.scale.setScalar(1.2),Kt&&(Kt=null),Kn.add(Cn),Jt.ammo=Cn,Jt.t=9,tn.shadowMap.needsUpdate=!0}function eh(n,t,e){xi=!1,Kt=null,Xe=-1,ba=[],io=!1,Sa=0,ya=[],De.build(t),Yc(ti),ft=ta(n,yt?0:B.loc,e),oe.load(n,De),Ye.clear(),et("pops").textContent="",Jt&&(Jt.group.position.y=De.ground(0,jn)-.01),Qu(Qi[t].fly==="rain"?"rain":Qi[t].sea?"sea":Qi[t].fall?"fall":"wind"),Sm(t)}function yf(){let n=ft.parts,t=n.map((e,i)=>i).filter(e=>ft.hp[e]>0&&n[e].p[1]<1.4&&!n[e].boom).sort((e,i)=>n[i].p[2]-Math.abs(n[i].p[0])*.4-(n[e].p[2]-Math.abs(n[e].p[0])*.4));so(t[0]??bf(Le)),tn.shadowMap.needsUpdate=!0,Ta(),Gn()}function Mf(n){let t=Zr(n);return t?(yt=Vc(t),yt.parts.length?(yt.friend=n!==B.mine,eh(yt.parts,yt.look,yt.scale),ns(yt.item),yf(),!0):(yt=null,!1)):!1}var Lm=()=>yt.custom?Mf(yt.code):Sf();function Sf(){yt=bm(er()),eh(yt.parts,yt.look,yt.scale),ns(yt.item),yf()}function Bi(n,t){yt=null,B.loc=n,t&&(B.board=null);let e=am(n);eh(e,n);let i=B.board;if(i&&i.loc===n&&i.hp.length===e.length){i.hp.forEach((s,r)=>{s=qe(Math.floor(+s)||0,0,ft.max[r]),ft.hp[r]=s,s?s<ft.max[r]&&oe.damage(r,1-s/ft.max[r]):(oe.hideNow(r),ft.left--)}),ft.shots=+i.shots||0,ft.fell=+i.fell||0,ft.broke=+i.broke||0;for(let s of["chain","booms","top"])ft[s]=+i[s]||0;if(!ft.left){Bi(n,!0);return}}yf()}function bf(n){let t=-1,e=1e9;return ft.parts.forEach((i,s)=>{if(ft.hp[s]<=0)return;let r=(i.p[0]-n.x)**2+(i.p[1]-n.y)**2*.8+(i.p[2]-n.z)**2*.6;r<e&&(e=r,t=s)}),t}function so(n,t){if(Xe=n,n>=0){let e=oe.P[n];if(t)Le.copy(t);else{Le.copy(e.p);let i=ze.position.clone().sub(e.p).normalize(),s=oe.pick(e.p.clone().addScaledVector(i,6),i.negate());s&&s.i===n&&Le.copy(s.at)}}nh()}function nh(){for(let t of ba)oe.P[t].live&&oe.hot(t,0);ba=[];let n=0;if(Xe>=0&&ft.hp[Xe]>0){let t=na(ft,Xe);n=t.length;for(let e of t)oe.hot(e,.75);oe.hot(Xe,.45),ba=t.concat(Xe)}ft.next=n,Dm()}function Dm(n){let t=et("tip");if(n){t.className="",t.textContent=n;return}if(!ft||xi){t.textContent="";return}let e=ft.next||0;t.className=e?"hot":"";let i=Xe>=0?Math.ceil(ft.hp[Xe]/Li(eo(),$c()[0])):0,s=Xe>=0&&ft.parts[Xe].boom;t.textContent=s?e?`\u0406\u0441\u043A\u0440\u0438\u0441\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u043E \u0437\u0430\u0431\u0435\u0440\u0435 \u0449\u0435 ${e} ${ei(e,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")}`:"\u0406\u0441\u043A\u0440\u0438\u0441\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u043E \u0440\u043E\u0437\u043A\u0438\u0434\u0430\u0454 \u0432\u0441\u0435 \u043F\u043E\u0440\u0443\u0447":!B.boom&&B.seen>1&&ft.parts.some((r,o)=>r.boom&&ft.hp[o]>0)&&!e?"\u0412\u043B\u0443\u0447\u0442\u0435 \u0432 \u0436\u043E\u0432\u0442\u043E\u0433\u0430\u0440\u044F\u0447\u0435 \u0431\u0430\u0440\u0438\u043B\u043E: \u0432\u043E\u043D\u043E \u0440\u043E\u0437\u043A\u0438\u0434\u0430\u0454 \u0432\u0441\u0435 \u043F\u043E\u0440\u0443\u0447":e?`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443: ${e} ${ei(e,"\u0434\u0435\u0442\u0430\u043B\u044C \u0443\u043F\u0430\u0434\u0435","\u0434\u0435\u0442\u0430\u043B\u0456 \u0432\u043F\u0430\u0434\u0443\u0442\u044C","\u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0443\u043F\u0430\u0434\u0435")} \u0441\u043B\u0456\u0434\u043E\u043C`:Xe<0?"\u0422\u0443\u0442 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443.":B.seen<2?"\u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043D\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0439 \u0442\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438\xBB":i>1?`\u041C\u0456\u0446\u043D\u0456\u0441\u0442\u044C: \u0449\u0435 ${i} ${ei(i,"\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u043D\u044F","\u0432\u043B\u0443\u0447\u0430\u043D\u044C")}`:""}function Ta(){let n=yt?1-ft.left/ft.parts.length:ia(ft),t=yt?sf:[0,...sa[B.loc]],e=yt?1:1.12*t[2];et("num").textContent=yt?yt.custom?"\u0421\u0432\u043E\u044F \u0441\u043F\u043E\u0440\u0443\u0434\u0430":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F":`\u041B\u043E\u043A\u0430\u0446\u0456\u044F ${B.loc+1} \u0437 ${Mn.length}`,et("name").textContent=yt?yt.custom?yt.friend?"\u0412\u0456\u0434 \u0434\u0440\u0443\u0433\u0430":"\u041C\u043E\u044F \u0441\u043F\u043E\u0440\u0443\u0434\u0430":wf(yt.key):Mn[B.loc],et("bar").firstElementChild.style.transform=`scaleX(${Math.min(1,n/e)})`,["s1","s2","s3"].forEach((i,s)=>{let r=et(i);r.innerHTML||(r.innerHTML=th),r.hidden=!t[s],r.style.left=t[s]/e*100+"%",r.className=n>=t[s]-1e-6?"on":""}),et("cnt").textContent=yt?`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${Math.floor(n*100)}%`:`\u041E\u0431\u0432\u0430\u043B\u043E\u043C ${Math.round(n*100)}% \xB7 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C ${ft.left}`,et("shopB").hidden=!!yt,et("left").hidden=!yt,yt&&(et("leftN").textContent=`${yt.shots-ft.shots} \u0437 ${yt.shots}`),et("coins").textContent="\u25C8 "+B.coins,et("shopB").classList.toggle("can",ny()),et("fire").textContent="\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438",et("snd").className="ico"+(B.sound?B.music?" mus":"":" off")}var wf=n=>{let[t,e,i]=n.split("-").map(Number);return new Date(t,e-1,i,12).toLocaleDateString("uk-UA",{day:"numeric",month:"long"})},Nm=()=>B.streak&&(B.streak.last===er()||B.streak.last===tf(er()))?B.streak.n:0,ny=()=>{let n=Ji(B.buy);return Js(B.buy,n).some(e=>e<6&&Ko(n,e)<=B.coins)};function mf(n,t,e){let i=t.clone().project(ze),s=document.createElement("b"),r=et("pops").getBoundingClientRect().left||et("ui").getBoundingClientRect().left;s.textContent=n,s.className=e||"",[...et("pops").children].forEach(l=>{l.className==="big"==(e==="big")&&l.remove()}),et("pops").append(s);let o=(i.x+1)/2*innerWidth-r,a=(1-i.y)/2*innerHeight;s.style.left=qe(o-s.offsetWidth/2,8,et("ui").clientWidth-s.offsetWidth-8)+"px",s.style.top=qe(a-20,130,innerHeight-220)+"px",setTimeout(()=>s.remove(),1800)}var Rm;function ir(n){let t=et("toast");t.textContent=n,t.classList.add("on"),clearTimeout(Rm),Rm=setTimeout(()=>t.classList.remove("on"),2200)}function Ne(n){n!=="play"&&(et("pops").textContent=""),ge=n,Aa.visible=n==="build";for(let t of["play","title","shop","maps","win","build"])et(t).hidden=t!==n;et("ui").hidden=!1,io=!1,Vn=[],Jt&&_a(B.paint,Qr()<5),n==="shop"?(In=B.model,Ef(0)):Jt&&Jt.id!==Qr()&&ns(Qr()),n==="maps"&&oy(),n==="build"&&Cf(),n==="title"&&Om(),n==="play"&&(Ta(),nh()),n!=="play"&&n!=="title"&&Ps(),Zc()}var Pe={x:0,y:0,f:1,tx:0,ty:0,tf:1};function Zc(){let n=["shop","maps","win","build"].includes(ge)?et(ge):null;if(Pe.tx=Pe.ty=0,Pe.tf=1,!n)return;let t=innerWidth,e=innerHeight,i=n.getBoundingClientRect(),s=e-n.offsetHeight;i.width>t*.8?(Pe.ty=(e-s)/2,Pe.tf=Math.max(.16,s/e)):i.left>t*.3&&(Pe.tx=(t-i.left)/2)}var Tf=0,Cm=0,sr="play",Af=n=>{sr=ge==="title"?"title":"play",Ne(n)};function iy(){[["trails",nr,0],["paints",xa,1]].forEach(([s,r,o])=>{let a=o?B.paint:B.trail,l=Vn[o]??a;et(s).children.length||r.forEach((c,h)=>{let f=document.createElement("button");f.onclick=()=>{let u=B.own[o]>>h&1;Vn=[],u?(B[o?"paint":"trail"]=h,Gn()):Vn[o]=h,o&&_a(Vn[1]??B.paint,Jt.id<5),no()},et(s).append(f)}),[...et(s).children].forEach((c,h)=>{let f=B.own[o]>>h&1;c.className=(h===l?"sel ":"")+(h===a?"use":""),c.innerHTML=`${r[h].n}<small>${f?h===a?"\u0443 \u0433\u0440\u0456":"\u0432\u0430\u0448":"\u25C8 "+r[h].p}</small>`})});let n=Vn[1]!==void 0?1:0,t=Vn[n],e=t===void 0?null:(n?xa:nr)[t],i=et("buyW");i.hidden=!e,e&&(i.disabled=e.p>B.coins,i.textContent=e.p>B.coins?`\u0411\u0440\u0430\u043A\u0443\u0454 \u25C8 ${e.p-B.coins}`:`\u041A\u0443\u043F\u0438\u0442\u0438 \u0437\u0430 \u25C8 ${e.p}`),et("wearP").textContent=Jt.id<5?"\u0424\u0430\u0440\u0431\u0430 \u0434\u0456\u0454 \u043D\u0430 \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0438 \u0432\u0456\u0434 \u0448\u043E\u0441\u0442\u043E\u0433\u043E: \u043B\u044E\u0434\u0435\u0439 \u043D\u0435 \u0444\u0430\u0440\u0431\u0443\u0454\u043C\u043E.":"\u0412\u0438\u0433\u043B\u044F\u0434 \u043D\u0435 \u0437\u043C\u0456\u043D\u044E\u0454 \u0441\u0438\u043B\u0438 \u0443\u0434\u0430\u0440\u0443."}et("buyW").onclick=()=>{let n=Vn[1]!==void 0?1:0,t=Vn[n],e=(n?xa:nr)[t];!e||e.p>B.coins||(B.coins-=e.p,B.own[n]|=1<<t,B[n?"paint":"trail"]=t,Vn=[],Bc(),Gn(),no())};function Ef(n){Tf=n,Vn=[],Jt&&_a(B.paint,Jt.id<5),et("tabA").className=n?"":"sel",et("tabB").className=n?"sel":"",et("guns").hidden=!!n,et("wear").hidden=!n,no(!0)}et("tabA").onclick=()=>Ef(0);et("tabB").onclick=()=>Ef(1);function no(n){if(et("sc").textContent="\u25C8 "+B.coins,Tf){iy(),Zc();return}let t=Ji(B.buy),e=An(In),i=Xr[In],s=e<=t;et("sc").textContent="\u25C8 "+B.coins,et("strip").children.length||Xr.forEach((c,h)=>{let f=document.createElement("button");f.textContent=h+1,f.setAttribute("aria-label",Xr[h].name),f.onclick=()=>{In=h,ns(h),no()},et("strip").append(f)}),[...et("strip").children].forEach((c,h)=>{c.className=(h===In?"sel ":"")+(An(h)>t?"lock ":"")+(h===B.model?"use":"")}),n&&et("strip").children[In].scrollIntoView({inline:"center",block:"nearest"}),et("mName").textContent=i.name,et("mInfo").textContent=`${i.era}, \u0440\u0430\u043D\u0433 ${e}. \u0421\u043D\u0430\u0440\u044F\u0434: ${i.payload[0].toLowerCase()+i.payload.slice(1)}.`,et("take").textContent=s?In===B.model?"\u0423\u0436\u0435 \u0432 \u0433\u0440\u0456":"\u0412\u0437\u044F\u0442\u0438 \u0432 \u0433\u0440\u0443":`\u0412\u0456\u0434\u043A\u0440\u0438\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0440\u0430\u043D\u0437\u0456 ${e}`,et("take").disabled=!s,et("take").hidden=In===B.model,Zc();let r=Js(B.buy,t),o=t===12&&r.every(c=>c>=6);if(et("upT").textContent=o?"\u0423\u0441\u0435 \u0432\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u0435\u043D\u043E \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.":t<12?`\u0417\u0430\u043F\u043E\u0432\u043D\u0456\u0442\u044C \u0443\u0441\u0456 \u0442\u0440\u0438, \u0449\u043E\u0431 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0440\u0430\u043D\u0433 ${t+1}: \xAB${Xr[oa(t+1)].name}\xBB`:"\u041E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0440\u0430\u043D\u0433: \u0443\u0434\u043E\u0441\u043A\u043E\u043D\u0430\u043B\u044E\u0439\u0442\u0435 \u0434\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0443.",!et("ups").children.length)for(let c=0;c<3;c++){let h=document.createElement("button");h.className="up",et("ups").append(h),ry(h,()=>sy(c),170)}let a=Li(t,r[0]),l=[["\u0406\u043C\u043F\u0443\u043B\u044C\u0441",`\u0421\u0438\u043B\u0430 \u0443\u0434\u0430\u0440\u0443 ${a}`],["\u041A\u0435\u0440\u043E\u0432\u0430\u043D\u0456\u0441\u0442\u044C",`\u0417\u0430\u0447\u0456\u043F\u0430\u0454 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: ${Ic(t,a,r[1])}`],["\u0422\u0435\u043C\u043F",`\u041F\u043E\u043B\u0456\u0442 ${Lc(t,r[2]).toFixed(1).replace(".",",")} \u0441`]];[...et("ups").children].forEach((c,h)=>{let f=Ko(t,r[h]),u=r[h]>=6;c.innerHTML=`<span>${l[h][0]} ${Array.from({length:6},(d,m)=>`<i class="${m<r[h]?"f":""}"></i>`).join("")}</span><small>${l[h][1]}</small><em>${u?"\u043C\u0430\u043A\u0441.":"\u25C8 "+f}</em>`,c.disabled=u||f>B.coins})}function sy(n){let t=Ji(B.buy),e=Js(B.buy,t).slice(),i=Ko(t,e[n]);if(e[n]>=6||i>B.coins)return!1;B.coins-=i,e[n]++,B.buy[t]=e,ju();let s=Ji(B.buy);return s>t?(Bc(),B.model=In=oa(s),ns(In),ir("\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u043E: "+Xr[In].name),no(!0),Gn(),!1):(eo()<t&&(B.model=In=oa(t),ns(In)),Gn(),no(),!0)}function ry(n,t,e){let i,s=()=>{clearInterval(i),i=0};n.addEventListener("pointerdown",()=>{if(s(),n.disabled)return;t();let r=0,o=fe.uTime.value;i=setInterval(()=>{++r>3&&fe.uTime.value-o>.45&&tn.info.render.frame-a>12&&!t()&&s()},e);let a=tn.info.render.frame});for(let r of["pointerup","pointercancel","pointerleave"])n.addEventListener(r,s),addEventListener(r,s,!0);n.addEventListener("click",r=>{r.detail===0&&t()})}function oy(){Um("mapG",B.loc),et("mapT").textContent=`\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F: ${Mn[B.loc]}`,Om(),et("list").textContent="",Mn.forEach((n,t)=>{let e=document.createElement("button"),i=Qi[t],s=o=>"#"+o.toString(16).padStart(6,"0");e.disabled=t>B.open,e.className=t===B.loc&&!yt?"cur":"",e.style.background=`linear-gradient(170deg,${s(i.top)} 0%,${s(i.fog)} 62%,${s(i.r1)} 63%,${s(i.g1)} 100%)`;let r=B.best[t]?B.best[t].s:0;e.innerHTML=`<span>${t+1}. ${n}</span><span class="stars">${[0,1,2].map(o=>`<span class="${o<r?"on":""}">${th}</span>`).join("")}<em>${t>B.open?"":ay(B.goals[t])+"/3"}</em></span>`,e.onclick=()=>{(t!==B.loc||yt)&&Bi(t,t!==B.loc),Ne("play")},et("list").append(e)}),et("again").hidden=!ft||!ft.shots}var ay=n=>(n&1)+(n>>1&1)+(n>>2&1);function ly(n){return n.n?`\u0421\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u0437\u0430 ${n.n} ${ei(n.n,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}`:n.c?`\u0417\u0432\u0430\u043B\u0456\u0442\u044C ${n.c} ${ei(n.c,"\u0434\u0435\u0442\u0430\u043B\u044C","\u0434\u0435\u0442\u0430\u043B\u0456","\u0434\u0435\u0442\u0430\u043B\u0435\u0439")} \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C`:n.b?`\u041F\u0456\u0434\u0456\u0440\u0432\u0456\u0442\u044C ${n.b} \u0431\u0430\u0440\u0438\u043B\u0430 \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u043E\u043C`:n.k>1?`\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0430\u043C\u0438 \u043D\u0435 \u0432\u0438\u0449\u0435 \u0440\u0430\u043D\u0433\u0443 ${n.k}`:"\u041F\u0440\u043E\u0439\u0434\u0456\u0442\u044C \u043C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A\u0430\u043C\u0438 \u043F\u0435\u0440\u0448\u043E\u0433\u043E \u0440\u0430\u043D\u0433\u0443"}function Um(n,t,e=[]){et(n).innerHTML=Pc[t].map((i,s)=>{let r=B.goals[t]>>s&1;return`<li class="${r?"ok":""}${e.includes(s)?" new":""}"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.500 4.500L19 7.500"/></svg><span>${ly(i)}</span><b>${r?"":"\u25C8 "+ra(t)}</b></li>`}).join("")}function Fm(n){let t=[];return Pc[B.loc].forEach((e,i)=>{!(B.goals[B.loc]>>i&1)&&Fu(e,ft,n)&&(B.goals[B.loc]|=1<<i,B.coins+=ra(B.loc),t.push(i))}),t.length&&!n&&(ir(`\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0432\u0438\u043A\u043E\u043D\u0430\u043D\u043E: \u25C8 ${ra(B.loc)*t.length}`),Bc()),t}function Om(){let n=er(),t=B.day&&B.day.k===n?B.day:null,e=Nm(),i=t?`\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 ${t.f}%`:"\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u0449\u0435 \u043D\u0435 \u0433\u0440\u0430\u043B\u0438",s=e>1?` \xB7 ${e} ${ei(e,"\u0434\u0435\u043D\u044C","\u0434\u043D\u0456","\u0434\u043D\u0456\u0432")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C`:"";et("day1").textContent=i+s,et("dayM").innerHTML=`<span>\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F, ${wf(n)}</span><small>${i+s}</small><span class="stars">${[0,1,2].map(r=>`<span class="${t&&r<t.s?"on":""}">${th}</span>`).join("")}</span>`}var Rf=n=>{et("winS").innerHTML=[0,1,2].map(t=>`<span class="${t<n?"on":""}" style="animation-delay:${t*.34+.25}s">${th}</span>`).join("");for(let t=0;t<n;t++)ym(t)};function cy(){let n=1-ft.left/ft.parts.length,t=rf(n),e=yt.best=Math.max(yt.best||0,Math.floor(n*100+1e-6));Ne("win"),et("winH").textContent=ft.left?t===3?"\u041C\u0430\u0439\u0436\u0435 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C":t?"\u0414\u043E\u0431\u0440\u0438\u0439 \u043E\u0431\u0432\u0430\u043B":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430":"\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0434\u043E \u0446\u0435\u0433\u043B\u0438\u043D\u0438!",Rf(t),et("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${Math.floor(n*100+1e-6)}% \u0437\u0430 ${ft.shots} ${ei(ft.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. `+(yt.friend?"\u041D\u0430\u0434\u0456\u0448\u043B\u0456\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0432\u0456 \u0441\u0432\u0456\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0430\u0431\u043E \u0441\u043A\u043B\u0430\u0434\u0456\u0442\u044C \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0443 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u044C.":"\u041D\u0430\u0434\u0456\u0448\u043B\u0456\u0442\u044C \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F, \u0456 \u0434\u0440\u0443\u0433 \u0441\u043F\u0440\u043E\u0431\u0443\u0454 \u0437\u0440\u0443\u0439\u043D\u0443\u0432\u0430\u0442\u0438 \u0432\u0430\u0448\u0443 \u0441\u043F\u043E\u0440\u0443\u0434\u0443."),et("winG").textContent="",et("wNext").textContent=yt.friend?"\u0421\u043A\u043B\u0430\u0441\u0442\u0438 \u0441\u0432\u043E\u044E":"\u0417\u043C\u0456\u043D\u0438\u0442\u0438",et("share").hidden=!1,et("share").textContent="\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0441\u043F\u043E\u0440\u0443\u0434\u0443 \u0434\u0440\u0443\u0433\u043E\u0432\u0456"}var bn=null,gi=2,Aa=new Ze;Kn.add(Aa);Aa.visible=!1;{let n=new Eo(.72,.8,4,1,Math.PI/4).rotateX(-Math.PI/2);pa.forEach(([t,e])=>{let i=new be(n,new us({color:16777215,transparent:!0,opacity:.5,depthTest:!1,fog:!1}));i.position.set(t,.05,e),i.renderOrder=4,Aa.add(i)})}function Cf(){yt=Vc(bn,!1),eh(yt.parts,yt.look,1),Jt.id!==bn.item&&ns(bn.item),tn.shadowMap.needsUpdate=!0,Aa.children.forEach((s,r)=>{s.material.opacity=r===gi?1:.42,s.material.color.set(r===gi?16753198:16777215)});let[n,t,e]=bn.cells[gi];et("kinds").children.length||of.slice(1).forEach((s,r)=>{let o=document.createElement("button");o.textContent=s,o.onclick=()=>is(a=>{let l=a.cells[gi];a.cells[gi]=l[0]===r+1?[0,0,0]:[r+1,l[0]?l[1]:1,l[0]?l[2]:0]}),et("kinds").append(o)}),[...et("kinds").children].forEach((s,r)=>s.className=r+1===n?"sel":"");let i=(s,r,o,a)=>{et(s).innerHTML=`<small>${r}</small>${o}`,et(s).disabled=!!a};i("bH","\u0412\u0438\u0441\u043E\u0442\u0430",n?t+1:"\u2013",!n),i("bT","\u0412\u0435\u0440\u0445",n&&n<7?af[e]:n===7?e?"\u0417\u0443\u0431\u0446\u0456":"\u0420\u0456\u0432\u043D\u0438\u0439":"\u2013",!n||n===8),i("bP","\u041A\u043E\u043B\u044C\u043E\u0440\u0438",zc[bn.pal]),i("bL","\u041A\u0440\u0430\u0454\u0432\u0438\u0434",bn.look+1),i("bG","\u041C\u0435\u0442\u0430\u043B\u044C\u043D\u0438\u043A",bn.item+1),i("bX","\u041C\u0456\u0441\u0446\u0435",n?"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438":"\u041F\u043E\u0440\u043E\u0436\u043D\u0454",!n),et("bN").textContent=`${ft.parts.length} \u0437 ${da}`,et("bGo").disabled=ft.parts.length<10,B.mine=ma(bn),Gn()}function is(n){let t=structuredClone(bn);if(n(t),$r(t).length>da){ir("\u0417\u0430\u0431\u0430\u0433\u0430\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0435\u0439");return}bn=t,ua("stone",!1,.5),Cf()}function If(n){Ps(),bn=Zr(n||B.mine)||structuredClone(cf),An(bn.item)>Ji(B.buy)&&(bn.item=B.model),qt.ty=0,qt.tp=.22,qt.tz=1,Ne("build")}var hy=(n,t,e=()=>1)=>{do t=(t+1)%n;while(!e(t));return t};et("bH").onclick=()=>is(n=>{let t=n.cells[gi];t[1]=(t[1]+1)%4});et("bT").onclick=()=>is(n=>{let t=n.cells[gi];t[2]=t[0]===7?+!t[2]:(t[2]+1)%6});et("bX").onclick=()=>is(n=>{n.cells[gi]=[0,0,0]});et("bP").onclick=()=>is(n=>{n.pal=(n.pal+1)%zc.length});et("bL").onclick=()=>is(n=>{n.look=(n.look+1)%Mn.length});et("bG").onclick=()=>is(n=>{n.item=hy(30,n.item,t=>An(t)<=Ji(B.buy))});et("bR").onclick=()=>is(n=>{let t=lf();n.cells=t.cells,n.pal=t.pal});et("bC").onclick=()=>is(n=>{n.cells=n.cells.map(()=>[0,0,0])});et("bGo").onclick=()=>{qt.tp=0,Mf(ma(bn))&&Ne("play")};et("bQ").onclick=()=>{qt.tp=0,Bi(B.loc),Ne(sr)};for(let n of["goMine","mineM"])et(n).onclick=()=>{sr=ge==="title"?"title":"play",If()};function uy(n,t){Kc.set(n/innerWidth*2-1,1-t/innerHeight*2),Kr.setFromCamera(Kc,ze);let e=Kr.ray.origin,i=Kr.ray.direction,s=oe.pick(e,i),r=s?ft.parts[s.i].cell:-1;if(r<0&&i.y<0){let o=-e.y/i.y,a=e.x+i.x*o,l=e.z+i.z*o,c=1.2;pa.forEach((h,f)=>{let u=Math.max(Math.abs(h[0]-a),Math.abs(h[1]-l));u<c&&(c=u,r=f)})}r>=0&&r!==gi&&(gi=r,ju(),Cf())}function fy(){if(yt.custom)return cy();let n=1-ft.left/ft.parts.length,t=rf(n),e=Math.floor(n*100+1e-6),i=yt.key,s=B.day&&B.day.k===i?B.day:{f:0,s:0},r=Math.round(Math.max(0,e-s.f)*(1+.12*B.open));B.day={k:i,f:Math.max(e,s.f),s:Math.max(t,s.s)},B.coins+=r,t&&!(B.streak&&B.streak.last===i)&&(B.streak={n:B.streak&&B.streak.last===tf(i)?B.streak.n+1:1,last:i}),Gn(),Ne("win");let o=Nm();et("winH").textContent=ft.left?t===3?"\u041C\u0430\u0439\u0436\u0435 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C":t?"\u0414\u043E\u0431\u0440\u0438\u0439 \u043E\u0431\u0432\u0430\u043B":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432\u0441\u0442\u043E\u044F\u043B\u0430":"\u0421\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0434\u043E \u0446\u0435\u0433\u043B\u0438\u043D\u0438!",Rf(t),et("winT").textContent=`\u0417\u0440\u0443\u0439\u043D\u043E\u0432\u0430\u043D\u043E ${e}% \u0437\u0430 ${ft.shots} ${ei(ft.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}.`+(r?` \u041D\u0430\u0433\u043E\u0440\u043E\u0434\u0430: \u25C8 ${r}.`:s.f?` \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0435 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456: ${B.day.f}%.`:"")+(o>1?` ${o} ${ei(o,"\u0434\u0435\u043D\u044C","\u0434\u043D\u0456","\u0434\u043D\u0456\u0432")} \u043F\u043E\u0441\u043F\u0456\u043B\u044C.`:"")+(t<3?` ${["\u041F\u0435\u0440\u0448\u0443 \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 50%.","\u0414\u0440\u0443\u0433\u0443 \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 75%.","\u0422\u0440\u0435\u0442\u044E \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 95%."][t]}`:" \u0417\u0430\u0432\u0442\u0440\u0430 \u0431\u0443\u0434\u0435 \u043D\u043E\u0432\u0430 \u0441\u043F\u043E\u0440\u0443\u0434\u0430."),et("winG").textContent="",et("wNext").textContent="\u0414\u043E \u043A\u0430\u043C\u043F\u0430\u043D\u0456\u0457",et("share").hidden=!1,et("share").textContent="\u041F\u043E\u0434\u0456\u043B\u0438\u0442\u0438\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C"}function Bm(){if(ge!=="play")return setTimeout(Bm,400);if(!xi)return;if(yt)return fy();let n=Uu(ft),t=Math.round(ia(ft)*100),e=B.best[B.loc];(!e||n>e.s||n===e.s&&t>e.f)&&(B.best[B.loc]={s:Math.max(n,e?e.s:0),f:t});let i=B.loc+1<Mn.length,s=!i&&B.best.filter(o=>o).length===Mn.length;i&&(B.open=Math.max(B.open,B.loc+1));let r=Fm(!0);Gn(),Ne("win"),et("winH").textContent=s?"\u0423\u0441\u0456 \u043B\u043E\u043A\u0430\u0446\u0456\u0457 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E!":"\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0441\u043A\u043B\u0430\u043B\u0430\u0441\u044F",Rf(n),Um("winG",B.loc,r),et("share").hidden=!0,et("winT").textContent=`\u041E\u0431\u0432\u0430\u043B\u043E\u043C \u0443\u043F\u0430\u043B\u043E ${t}% \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0437\u0430 ${ft.shots} ${ei(ft.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. `+(n<3?`\u0422\u0440\u0435\u0442\u044E \u0437\u0456\u0440\u043A\u0443 \u0434\u0430\u044E\u0442\u044C \u0437\u0430 ${Math.round(sa[B.loc][1]*100)}%: \u0448\u0443\u043A\u0430\u0439\u0442\u0435 \u0431\u0430\u0440\u0438\u043B\u0430 \u0439 \u0431\u0438\u0439\u0442\u0435 \u0432 \u043D\u0438\u0437, \u0434\u043E\u043A\u0438 \u0432\u0435\u0440\u0445 \u043D\u0435 \u0432\u0442\u0440\u0430\u0442\u0438\u0442\u044C \u043E\u043F\u043E\u0440\u0443.`:"\u0427\u0438\u0441\u0442\u0430 \u0440\u043E\u0431\u043E\u0442\u0430!"),et("wNext").textContent=i?"\u0414\u0430\u043B\u0456":"\u0414\u043E \u043B\u043E\u043A\u0430\u0446\u0456\u0439"}function Ea(){if(ge!=="play"||Kt||Ma>0||xi||!ft.left||yt&&ft.shots>=yt.shots)return;Ps(),Xe>=0&&ft.hp[Xe]<=0&&so(bf(Le)),B.seen<2&&B.seen++,Jt.t=0;let n=Jt.d,t=n.from!==void 0&&n.to?.13:0;Kt={t:-t,a:null,b:Le.clone(),i:Xe,tier:eo(),r:$c().slice(),T:Lc(eo(),$c()[2]),lead:t},t||km(),qc.show(!1)}var Jr=[0,0,0],ke=new P;function km(){Jt.socket.getWorldPosition(ke),Kt.a=[ke.x,ke.y,ke.z],jr.visible=!1,Cn.visible=!0;let n=Math.floor(Qr()/5);if(gm(n),Jt.d.boom){let t=new P().subVectors(Kt.b,ke).normalize();es.position.copy(ke),es.color.set(n===5?10479871:16756832),es.intensity=26;for(let e=0;e<6;e++)Ye.add(ke,t.clone().multiplyScalar(bt(.6,3.2)).add(new P(bt(-.4,.4),bt(.1,.7),bt(-.3,.3))),bt(.08,.16),bt(.35,.7),bt(.6,1.2),n===5?14217460:15327958,.5);for(let e=0;e<7;e++)Ye.add(ke,t.clone().multiplyScalar(bt(3,7)).add(new P(bt(-1,1),bt(-.5,1.3),bt(-1,1))),.025,0,bt(.15,.32),n===5?10481919:16760912,1,1,5);hn=Math.max(hn,.05)}else for(let t=0;t<3;t++)Ye.add(new P(bt(-.4,.4),.08,jn+bt(-.3,.3)),new P(bt(-.4,.4),.25,bt(-.2,.4)),.1,.3,.6,De.L.dirt,.3)}var dy={wood:14204308,thatch:14731400,clay:14195316,stone:12894906,metal:13156532,crystal:13623551,cloth:14734528,lamp:16767120};function Jc(n,t,e,i=1){let s=t==="stone"?new Ct(De.L.r2).lerp(new Ct(14736594),.5).getHex():dy[t];for(let r=0;r<e;r++)Ye.add(new P(n.x+bt(-.2,.2),n.y+bt(-.1,.15),n.z+bt(-.1,.2)),new P(bt(-1,1)*i,bt(.15,.8)*i,bt(-.3,1)*i),bt(.1,.2),bt(.3,.75)*i,bt(.7,1.6),s,.55)}var gf=(n,t,e)=>{for(let i=0;i<e;i++)Ye.add(n,new P(bt(-3,3),bt(0,4),bt(-1,3.5)),bt(.015,.03),0,bt(.25,.5),t,1,1,9)};function py(n,t,e){let i=n.length,s=0,r=0;n.forEach(a=>{s+=oe.P[a].p.x,r+=oe.P[a].p.z}),s/=i,r/=i;let o=new P(t.x-s,0,t.z-r+.35);o.length()>1&&o.normalize(),n.forEach(a=>{let l=oe.P[a],c=l.p.y;oe.drop(a,new P(o.x*c*.55+bt(-.35,.35),bt(-.4,.1),o.z*c*.6+bt(-.25,.45)),new P(o.z*1.6+bt(-1.4,1.4),bt(-1,1),-o.x*1.6+bt(-1.4,1.4)),Math.max(0,.05+(c-t.y)*.07+bt(0,.06)))});for(let a=0;a<Math.min(16,3+i*.4);a++){let l=oe.P[n[Math.random()*i|0]];Jc(new P(l.p.x,bt(.1,.5),l.p.z+.3),l.mat,1,1.5),Ye.L[(Ye.i+Ye.L.length-1)%Ye.L.length].t=-bt(.1,.6)}if(Mm(i),hn=Math.max(hn,Math.min(.34,.08+i*.009)),i>9&&e>i&&(Sa=.55),qt.punch=Math.max(qt.punch,Math.min(1,i/22)),navigator.vibrate)try{navigator.vibrate(Math.min(90,20+i*3))}catch{}}function my(n){let t=oe.P[n.boom],e=t.p.clone(),i=new P(0,1,.3);t.dead=!0,t.live=!1,oe.shatter(t,i,2.6,6),_m(),es.position.copy(e).add(i.multiplyScalar(.35)),es.color.set(16751168),es.intensity=95,hn=Math.max(hn,.2),Ye.add(e,new P(0,.3,.2),.35,1.5,.28,16769184,1,1);for(let s=0;s<5;s++)Ye.add(e,new P(bt(-1.4,1.4),bt(.2,1.8),bt(-.4,1.4)),.18,.5,bt(.25,.45),s%2?16747050:16760906,.9,1);for(let s=0;s<6;s++)Ye.add(e,new P(bt(-1.3,1.3),bt(.5,2),bt(-.3,1.2)),.2,bt(.6,1.1),bt(.9,1.7),5917768,.5,0,0,bt(.04,.14));for(let s=0;s<16;s++)Ye.add(e,new P(bt(-5,5),bt(0,6),bt(-2,5)),bt(.02,.04),0,bt(.3,.7),s%3?16756800:16773312,1,1,9);for(let s of n.hurt)oe.damage(s,qe(1-ft.hp[s]/ft.max[s],.18,.95)),oe.jolt(s,1.6);for(let s of n.broke){if(ft.parts[s].boom)continue;let r=oe.P[s],o=r.p.clone().sub(e),a=o.length();o.y+=.25,o.setLength(bt(2.6,4.6)/(.55+a)),o.y+=bt(1.2,2.8),Math.random()<.55||r.mat==="cloth"?oe.drop(s,o,new P(bt(-8,8),bt(-5,5),bt(-8,8))):oe.shatter(r,o.clone().normalize(),2.6)}if(navigator.vibrate)try{navigator.vibrate(55)}catch{}}function gy(){let n=Kt,t=n.b.clone(),e=t.clone().sub(new P(...n.a)).setY(0).normalize();Kt=null,Cn.visible=!1,Ma=.26;let i=ft.left,s=0,r=ea(ft,n.i,[t.x,t.y,t.z],n.tier,n.r);if(Tm(Ye,t,B.trail),n.i<0)Cs("soil",.7),Jc(t,"clay",4,.7),hn=Math.max(hn,.04);else{let o=ft.parts[n.i].m;ua(o,r.broken.length>0,.75),Jc(t,o,r.broken.length?6:3,r.broken.length?1.1:.6),o==="metal"&&gf(t,16765024,12),o==="crystal"&&gf(t,13169919,14),o==="lamp"&&gf(t,16752688,14);let a=1.2+n.tier*.16;r.broken.forEach(([c,h],f)=>{let u=oe.P[c];if(ft.parts[c].boom){u.live=!1;return}let d=u.p.clone().sub(t).setLength(.8).addScaledVector(e,a);h==="\u0437\u0441\u0443\u0432"||u.mat==="wood"&&Math.random()<.5||u.mat==="cloth"?(d.y+=bt(1,2.4),d.x+=bt(-.8,.8),oe.drop(c,d,new P(bt(-6,2),bt(-4,4),bt(-5,5)))):(u.live=!1,oe.shatter(u,e,a)),f&&f<4&&ua(u.mat,!0,.4)}),r.hurt.forEach(([c])=>{oe.damage(c,qe(1-ft.hp[c]/ft.max[c],.18,.95)),oe.jolt(c)});for(let c of r.steps)for(let h of c.fall||c.broke)oe.P[h].live=!1;let l=r.fallen.length;for(let c of r.steps)c.fall?(pf(s,()=>py(c.fall,t,i)),s+=.22):(pf(s,()=>my(c)),s+=.15);l>2&&pf(Math.max(0,s-.2),()=>mf(`\u041E\u0431\u0432\u0430\u043B \xD7${l}`,new P(t.x*.5,2.6,t.z),"big")),r.booms&&(B.boom=1),B.coins+=r.points,r.points?mf("+"+r.points,t):mf("\u0422\u0440\u0456\u0449\u0438\u043D\u0430",t,"cr"),hn=Math.max(hn,r.broken.length?.07:.03)}if(yt||Fm(!1),!ft.left||yt&&ft.shots>=yt.shots){xi=!0,qc.show(!1),Ta(),ba=[],Dm(" "),Gn();let o=ft;setTimeout(()=>ft===o&&Bm(),1900+s*1500);return}n.i>=0&&ft.hp[n.i]<=0&&Xe===n.i?so(bf(t)):nh(),Ta(),Gn()}var xy={land(n,t){if(t>2.2&&(n.whole||Math.random()<.3)){let e=Math.min(1,t/7);ua(n.mat,e>.5,.28*e+.06),Jc(new P(n.p.x,.1,n.p.z),n.mat,n.whole?2:1,.8),n.whole&&t>4&&(hn=Math.max(hn,.05))}},splash(n,t){vm();for(let e=0;e<7;e++)Ye.add(new P(n.x,De.L.wy+.05,n.z),new P(bt(-1,1),bt(1.4,3.4),bt(-1,1)),.04+t*.1,.05,bt(.4,.7),15398650,.8,1,8)}};De.onFlash=()=>xm();function Pf(n){Rn+=n,fe.uTime.value=Rn,fe.uPulse.value=.5+.5*Math.sin(Rn*5),Sa=Math.max(0,Sa-n);let t=n*(Sa>0?.38:1);Ma=Math.max(0,Ma-n),hn=mi(hn,0,5,n),qt.punch=mi(qt.punch,0,1.6,n),es.intensity=mi(es.intensity,0,16,n),Jt.t+=n;let e=Jt.d,i=Jt.t,s=i<1.2;if(e.to){let d=i<.13?Math.pow(i/.13,1.6):i<.4?1:1-qe((i-.4)/.55,0,1);Jt.arm.rotation.x=e.from+(e.to-e.from)*d*d*(3-2*d)}else{let d=i<.05?i/.05:Math.exp(-(i-.05)*7),m=(e.kick||e.recoil||.1)*d;e.pivot?Jt.arm.position.z=e.pivot[2]+m:Jt.body.position.z=m,Jt.body.rotation.x=d*.03,e.spin&&(Jt.arm.rotation.z=Rn*.5)}if(!Kt&&!jr.visible&&i>.42&&(jr.visible=!0),ge==="shop"){if(Tf&&Rn-Cm>.02){Cm=Rn;let d=Rn*2.6,m=Vn[0]??B.trail;ke.set(Math.cos(d)*.95,1.25+Math.sin(d*1.5)*.45,jn+Math.sin(d)*.95),nr[m].f(Ye,ke,Rn,3)}Jt.group.rotation.y+=n*.5,s=s||ti<2}else{let d=-Math.atan2(Le.x,jn-Le.z)-.05;Jt.group.rotation.y=mi(((Jt.group.rotation.y+Math.PI)%Pi+Pi)%Pi-Math.PI,d,7,n),Math.abs(Jt.group.rotation.y-d)>.004&&(s=!0)}if(Kt){if(Kt.t+=n,!Kt.a&&Kt.t>=0&&(Jt.group.updateMatrixWorld(!0),km()),Kt.a){let d=Math.min(1,Kt.t/Kt.T);Kt.tier===5&&(d=d*d*(3-2*d)),Kt.tier===6&&(d=d*d);let m=[Kt.b.x,Kt.b.y,Kt.b.z];aa(Kt.a,m,d,Kt.tier,Kt.r[1],Jr),ke.set(...Jr),aa(Kt.a,m,Math.min(1,d+.02),Kt.tier,Kt.r[1],Jr),Cn.position.copy(ke);let _=Qr(),p=Math.floor(_/5);_>3&&_<8||p>2?(d<.98&&Cn.lookAt(ke.x*2-Jr[0],ke.y*2-Jr[1],ke.z*2-Jr[2]),p>2&&Cn.rotateZ(Rn*6)):Cn.rotation.set(Kt.t*7,Kt.t*4,Kt.t*3),(ti<4||B.trail)&&nr[B.trail].f(Ye,ke,Rn,p),s=!0,d>=1&&gy()}}else io&&ge==="play"&&Ma<=0&&Ea();if(ya.length){let d=[];ya=ya.filter(m=>(m.t-=t)>0||(d.push(m),!1)),d.forEach(m=>m.fn()),s=!0}let r=Math.min(3,Math.ceil(t/.017));if(oe.active||oe.jolts)for(let d=0;d<r;d++)oe.step(t/r,xy);(oe.active||s)&&(tn.shadowMap.needsUpdate=!0),Ye.update(t),De.update(n),qt.yaw=mi(qt.yaw,qt.ty,7,n),qt.pitch=mi(qt.pitch,qt.tp,7,n),qt.zoom=mi(qt.zoom,qt.tz,7,n),qt.shop=mi(qt.shop,ge==="shop"?1:0,5,n);let o=ge==="title"?Math.sin(Rn*.22)*.2:0,a=qt.yaw+o+.06,l=qe(.235+qt.pitch,.06,1.15),c=(ze.aspect<1?13.7:15)*qt.zoom*(1-qt.punch*.06)*(ge==="build"&&ze.aspect<1?1+.85*(1-Pe.f):1),h=ze.aspect<1;if(va.set(0,h?1.12:.95,h?-.55:-.2),ge==="title"&&(va.y=h?1.9:1.2),ts.set(Math.sin(a)*Math.cos(l)*c,Math.sin(l)*c,Math.cos(a)*Math.cos(l)*c).add(va),Pe.x=mi(Pe.x,Pe.tx,6,n),Pe.y=mi(Pe.y,Pe.ty,6,n),Pe.f=mi(Pe.f,Pe.tf,6,n),Math.abs(Pe.x)+Math.abs(Pe.y)>.5?ze.setViewOffset(innerWidth,innerHeight,Pe.x,Pe.y,innerWidth,innerHeight):ze.view&&ze.clearViewOffset(),qt.shop>.002){let d=qt.shop,m=qe(1.25/(Math.tan(ze.fov*Math.PI/360)*Pe.f),4,11);Am.set(.36*m,.95+.3*m,jn+.88*m),Em.set(0,.86,jn),ts.lerp(Am,d),va.lerp(Em,d)}let f=De.ground(qe(ts.x,-20,20),ts.z)+.7;ts.y<f&&(ts.y=f),hn>.002&&(ts.x+=Math.sin(Rn*71)*hn*.5,ts.y+=Math.sin(Rn*83+1)*hn*.5),ze.position.copy(ts),ze.lookAt(va);let u=ge==="play"&&!Kt&&!xi&&qt.shop<.1;if(qc.show(u),u){Jt.socket.getWorldPosition(ke);let d=[ke.x,ke.y,ke.z],m=[Le.x,Le.y,Le.z],_=$c()[1],p=eo();qc.set((g,v)=>aa(d,m,g,p,_,v),Le,Rn)}De.sky.position.copy(ze.position),tn.render(Kn,ze)}var jc=0;function Qc(n){if(requestAnimationFrame(Qc),window.__manual)return;let t=n-jc;if(t<6.5)return;jc=n;let e=Math.min(.05,t/1e3);if(Pf(e),!Xc&&t<400&&!document.hidden&&(ff+=t,++df>=75)){let i=ff/df;ff=df=0,Wc&&i>Wc*.93?(Yc(ti-1,1),Xc=!0):i>23&&ti<_f.length-1?(Wc=i,Yc(ti+1,1)):(Wc=0,i<23&&++Qc.ok>6&&(Xc=!0))}}Qc.ok=0;var Ls=new Map,Kr=new Fo,Kc=new Ut,wa=null;function zm(n,t){Kc.set(n/innerWidth*2-1,1-t/innerHeight*2),Kr.setFromCamera(Kc,ze);let e=Kr.ray.origin,i=Kr.ray.direction,s=oe.pick(e,i);if(s){s.i!==Xe?so(s.i,s.at):Le.copy(s.at);return}let r=2;for(;r<60;r+=.15){let o=e.x+i.x*r,a=e.y+i.y*r,l=e.z+i.z*r;if(a<De.ground(o,l)+.02)break}r<40&&(Le.copy(e).addScaledVector(i,r),Le.x=qe(Le.x,-4.5,4.5),Le.z=qe(Le.z,-5,1.6),Le.y=De.ground(Le.x,Le.z)+.04,Xe=-1,nh())}var Ds=et("c");Ds.addEventListener("pointerdown",n=>{ge==="build"&&!Ls.size&&!n.button&&uy(n.clientX,n.clientY),!(ge!=="play"&&ge!=="build")&&(Ds.setPointerCapture&&Ds.setPointerCapture(n.pointerId),Ls.set(n.pointerId,[n.clientX,n.clientY,n.button]),wa=null,ge==="play"&&Ls.size===1&&!n.button&&!Kt&&!xi&&zm(n.clientX,n.clientY))});Ds.addEventListener("pointermove",n=>{let t=Ls.get(n.pointerId);if(!t||ge!=="play"&&ge!=="build")return;let e=n.clientX-t[0],i=n.clientY-t[1];if(t[0]=n.clientX,t[1]=n.clientY,Ls.size>1||t[2]){let s=Ls.size;if(qt.ty=qe(qt.ty-e*.006/s,-1.1,1.1),qt.tp=qe(qt.tp+i*.004/s,-.12,.8),s>1){let[r,o]=[...Ls.values()],a=Math.hypot(r[0]-o[0],r[1]-o[1]);wa&&(qt.tz=qe(qt.tz*wa/a,.55,1.25)),wa=a}}else ge==="build"?qt.ty=qe(qt.ty-e*.006,-1.1,1.1):!Kt&&!xi&&zm(n.clientX,n.clientY)});for(let n of["pointerup","pointercancel"])Ds.addEventListener(n,t=>{Ls.delete(t.pointerId),wa=null});Ds.addEventListener("contextmenu",n=>n.preventDefault());Ds.addEventListener("wheel",n=>{ge==="play"&&(qt.tz=qe(qt.tz*(1+n.deltaY*8e-4),.55,1.25))},{passive:!0});var to=et("fire");to.addEventListener("pointerdown",n=>{n.preventDefault(),to.setPointerCapture&&to.setPointerCapture(n.pointerId),io=!0,Ea()});for(let n of["pointerup","pointercancel","lostpointercapture"])to.addEventListener(n,()=>{io=!1});to.addEventListener("click",n=>{n.detail===0&&Ea()});var Im=-1;et("find").onclick=()=>{if(Kt||xi)return;let n=ft.parts.length;for(let t=1;t<=n;t++){let e=(Im+t+n)%n;if(ft.hp[e]>0){Im=e,so(e);return}}};var xf=0;et("cam").onclick=()=>{xf=(xf+1)%4,[qt.ty,qt.tp,qt.tz]=[[0,0,1],[.75,.12,.92],[-.75,.12,.92],[0,.62,.9]][xf]};et("shopB").onclick=()=>{Kt||Af("shop")};et("mapB").onclick=()=>{Kt||Af("maps")};et("snd").onclick=()=>{B.sound?B.music?(B.music=!1,ir("\u0411\u0435\u0437 \u043C\u0443\u0437\u0438\u043A\u0438")):(B.sound=!1,ir("\u0422\u0438\u0448\u0430")):(B.sound=B.music=!0,ir("\u0417\u0432\u0443\u043A \u0456 \u043C\u0443\u0437\u0438\u043A\u0430")),Ps(),Ju(!B.sound),Ku(B.music),Ta(),Gn()};document.querySelectorAll("[data-close]").forEach(n=>n.onclick=()=>Ne(sr));et("take").onclick=()=>{B.model=In,Gn(),Ne("play")};et("go").onclick=()=>{Ps(),Ne("play")};et("go2").onclick=()=>{Ps(),Af("maps")};et("again").onclick=()=>{yt?Lm():Bi(B.loc,!0),Ne("play")};for(let n of["goDay","dayM"])et(n).onclick=()=>{Ps(),(!yt||xi||yt.key!==er()||yt.custom)&&Sf(),Ne("play")};et("share").onclick=async()=>{let n=yt.custom,t=n?`\u0421\u043F\u043E\u0440\u0443\u0434\u0430 \u0432 \xAB\u041B\u0456\u043D\u0456\u0457 \u043E\u0431\u0432\u0430\u043B\u0443\xBB: \u043C\u0456\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 ${yt.best}% \u0437\u0430 ${yt.shots} ${ei(yt.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. \u0410 \u0432\u0430\u0448?`:`\u041B\u0456\u043D\u0456\u044F \u043E\u0431\u0432\u0430\u043B\u0443, \u0441\u043F\u043E\u0440\u0443\u0434\u0430 \u0434\u043D\u044F ${wf(yt.key)}: ${B.day.f}% ${"\u2605".repeat(B.day.s)}`,e=location.origin+location.pathname+(n?"#s="+yt.code:"");try{navigator.share?await navigator.share({text:t,url:e}):(await navigator.clipboard.writeText(`${t} ${e}`),ir("\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E"))}catch{}};et("wAgain").onclick=()=>{yt?Lm():Bi(B.loc,!0),Ne("play")};et("wNext").onclick=()=>{if(yt&&yt.custom){let n=yt.friend;sr="play",If(n?"":yt.code);return}if(yt){Bi(B.loc),Ne("play");return}B.loc+1<Mn.length?(Bi(B.loc+1,!0),Ne("play")):(sr="play",Bi(B.loc,!0),Ne("maps"))};addEventListener("keydown",n=>{n.key==="Escape"&&(ge==="shop"||ge==="maps")&&Ne(sr),n.code==="Space"&&ge==="play"&&document.activeElement!==to&&(n.preventDefault(),Ea())});addEventListener("resize",()=>{vf(),Zc()});document.addEventListener("visibilitychange",()=>{mm(document.hidden),io=!1,jc=performance.now(),document.hidden&&Gn()});Ds.addEventListener("webglcontextlost",n=>{n.preventDefault(),et("msg").textContent="\u0415\u043A\u0440\u0430\u043D \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0432\u0441\u044F. \u041E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443, \u043F\u043E\u0441\u0442\u0443\u043F \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E.",document.body.classList.remove("ready"),et("ui").hidden=!0});ey();Ju(!B.sound);Ku(B.music);var Vm=new URLSearchParams(location.search);ti=+(Vm.get("q")??localStorage.getItem("obval.q")??(matchMedia("(pointer:coarse)").matches?1:0))||0;Vm.has("q")&&(Xc=!0);Bi(B.loc);ns(B.model);et("go").textContent=B.best.some(n=>n)||ft.shots?"\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438":"\u0413\u0440\u0430\u0442\u0438";Ne("title");function Gm(){let n=/^#s=(\w{24})$/.exec(location.hash);n&&Zr(n[1])&&(history.replaceState(null,"",location.pathname+location.search),Mf(n[1])&&(yt.friend=!0,Ne("title"),et("go").textContent="\u041F\u0440\u0438\u0439\u043D\u044F\u0442\u0438 \u0432\u0438\u043A\u043B\u0438\u043A",et("tText").textContent=`\u0412\u0430\u043C \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043B\u0438 \u0441\u043F\u043E\u0440\u0443\u0434\u0443: ${ft.parts.length} \u0434\u0435\u0442\u0430\u043B\u0435\u0439, ${yt.shots} ${ei(yt.shots,"\u043F\u043E\u0441\u0442\u0440\u0456\u043B","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","\u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0456\u0432")}. \u0417\u043C\u043E\u0436\u0435\u0442\u0435 \u0441\u043A\u043B\u0430\u0441\u0442\u0438 \u0457\u0457 \u0432\u0441\u044E?`))}Gm();addEventListener("hashchange",Gm);vf();Pf(.016);document.body.classList.add("ready");requestAnimationFrame(n=>{jc=n,Qc(n)});window.OBVAL={st:B,openDay:Sf,openBuilder:If,C:hf,get cfg(){return bn},get cell(){return gi},get day(){return yt},R:Ou,frame:Pf,openLoc:Bi,setGun:ns,go:Ne,fire:Ea,aimPart:so,view:qt,stage:oe,setQ:Yc,ren:tn,scene:Kn,cam:ze,world:De,get B(){return ft},get fly(){return Kt},get done(){return xi},get mode(){return ge},get target(){return Xe},get q(){return ti}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
