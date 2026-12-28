(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function _s(i){return i.split("→")[1]?.trim()??i}function ki(i,t=1){return i.toFixed(t).replace(".",",")}const Hc="180",Vd=0,fl=1,Gd=2,du=1,Wd=2,Yn=3,vi=0,Qe=1,ln=2,di=0,ws=1,bo=2,pl=3,ml=4,Xd=5,Oi=100,qd=101,Yd=102,Kd=103,$d=104,jd=200,Zd=201,Jd=202,Qd=203,ka=204,Oa=205,tf=206,ef=207,nf=208,sf=209,rf=210,of=211,af=212,cf=213,lf=214,Ba=0,Ha=1,Va=2,Ts=3,Ga=4,Wa=5,Xa=6,qa=7,fu=0,hf=1,uf=2,fi=0,df=1,ff=2,pf=3,mf=4,gf=5,vf=6,xf=7,pu=300,As=301,Rs=302,Ya=303,Ka=304,Ao=306,Vi=1e3,ui=1001,$a=1002,hn=1003,_f=1004,Lr=1005,Ze=1006,Fo=1007,Jn=1008,sn=1009,mu=1010,gu=1011,fr=1012,Vc=1013,Gi=1014,An=1015,_i=1016,Gc=1017,Wc=1018,pr=1020,vu=35902,xu=35899,_u=1021,Mu=1022,Je=1023,mr=1026,gr=1027,Xc=1028,qc=1029,yu=1030,Yc=1031,Kc=1033,mo=33776,go=33777,vo=33778,xo=33779,ja=35840,Za=35841,Ja=35842,Qa=35843,tc=36196,ec=37492,nc=37496,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,cc=37813,lc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,vc=36492,xc=36494,_c=36495,Mc=36283,yc=36284,bc=36285,wc=36286,Mf=3200,yf=3201,bf=0,wf=1,hi="",xn="srgb",Cs="srgb-linear",wo="linear",ye="srgb",Qi=7680,gl=519,Sf=512,Ef=513,Tf=514,bu=515,Af=516,Rf=517,Cf=518,Pf=519,Sc=35044,Lf=35048,vl="300 es",Nn=2e3,So=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],No=Math.PI/180,Ec=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Df(i,t){return(i%t+t)%t}function ko(i,t,e){return(1-e)*i+e*t}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==m){let g=1-a;const p=c*u+l*f+h*m+d*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),E=Math.atan2(w,p*_);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w}const M=a*_;if(c=c*g+u*M,l=l*g+f*M,h=h*g+m*M,d=d*g+v*M,g===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-a*f,t[e+2]=l*m+h*f+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new L,xl=new pn;class jt{constructor(t,e,n,s,r,o,a,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],y=s[4],M=s[7],w=s[2],E=s[5],A=s[8];return r[0]=o*v+a*_+c*w,r[3]=o*g+a*y+c*E,r[6]=o*p+a*M+c*A,r[1]=l*v+h*_+d*w,r[4]=l*g+h*y+d*E,r[7]=l*p+h*M+d*A,r[2]=u*v+f*_+m*w,r[5]=u*g+f*y+m*E,r[8]=u*p+f*M+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new jt;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){const i=vr("canvas");return i.style.display="block",i}const _l={};function xr(i){i in _l||(_l[i]=!0,console.warn(i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ml=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:wo,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const me=Uf();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ts;class Ff{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=vr("canvas")),ts.width=t.width,ts.height=t.height;const s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nf=0;class $c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ho(s[o].image)):r.push(Ho(s[o]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kf=0;const Vo=new L;class qe extends Fs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=ui,s=ui,r=Ze,o=Jn,a=Je,c=sn,l=qe.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=pi(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=pu;qe.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(f+1)/2,w=(p+1)/2,E=(h+u)/4,A=(d+v)/4,C=(m+g)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=A/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Of extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $c(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Of{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Su extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bf extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Ir.subVectors(this.max,Vs),es.subVectors(t.a,Vs),ns.subVectors(t.b,Vs),is.subVectors(t.c,Vs),ni.subVectors(ns,es),ii.subVectors(is,ns),Ei.subVectors(es,is);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ei.z,Ei.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ei.z,0,-Ei.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ei.y,Ei.x,0];return!Go(e,es,ns,is,Ir)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,es,ns,is,Ir))?!1:(zr.crossVectors(ni,ii),e=[zr.x,zr.y,zr.z],Go(e,es,ns,is,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hn=[new L,new L,new L,new L,new L,new L,new L,new L],yn=new L,Dr=new qi,es=new L,ns=new L,is=new L,ni=new L,ii=new L,Ei=new L,Vs=new L,Ir=new L,zr=new L,Ti=new L;function Go(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Hf=new qi,Gs=new L,Wo=new L;class Ns{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Wo)),this.expandByPoint(Gs.copy(t.center).sub(Wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Vn=new L,Xo=new L,Ur=new L,si=new L,qo=new L,Fr=new L,Yo=new L;class Eu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xo.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Xo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ur),a=si.dot(this.direction),c=-si.dot(Ur),l=si.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xo).addScaledVector(Ur,u),f}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){qo.subVectors(e,t),Fr.subVectors(n,t),Yo.crossVectors(qo,Fr);let o=this.direction.dot(Yo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);const c=a*this.direction.dot(Fr.crossVectors(si,Fr));if(c<0)return null;const l=a*this.direction.dot(qo.cross(si));if(l<0||c+l>o)return null;const h=-a*si.dot(Yo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,m,v,g){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,v,g)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u+v*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u-v*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Gf)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ri.crossVectors(n,un),ri.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ri.crossVectors(n,un)),ri.normalize(),Nr.crossVectors(un,ri),s[0]=ri.x,s[4]=Nr.x,s[8]=un.x,s[1]=ri.y,s[5]=Nr.y,s[9]=un.y,s[2]=ri.z,s[6]=Nr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],M=n[11],w=n[15],E=s[0],A=s[4],C=s[8],x=s[12],b=s[1],R=s[5],I=s[9],F=s[13],B=s[2],H=s[6],V=s[10],Y=s[14],X=s[3],ot=s[7],rt=s[11],Ct=s[15];return r[0]=o*E+a*b+c*B+l*X,r[4]=o*A+a*R+c*H+l*ot,r[8]=o*C+a*I+c*V+l*rt,r[12]=o*x+a*F+c*Y+l*Ct,r[1]=h*E+d*b+u*B+f*X,r[5]=h*A+d*R+u*H+f*ot,r[9]=h*C+d*I+u*V+f*rt,r[13]=h*x+d*F+u*Y+f*Ct,r[2]=m*E+v*b+g*B+p*X,r[6]=m*A+v*R+g*H+p*ot,r[10]=m*C+v*I+g*V+p*rt,r[14]=m*x+v*F+g*Y+p*Ct,r[3]=_*E+y*b+M*B+w*X,r[7]=_*A+y*R+M*H+w*ot,r[11]=_*C+y*I+M*V+w*rt,r[15]=_*x+y*F+M*Y+w*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+v*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+g*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=d*g*l-v*u*l+v*c*f-a*g*f-d*c*p+a*u*p,y=m*u*l-h*g*l-m*c*f+o*g*f+h*c*p-o*u*p,M=h*v*l-m*d*l+m*a*f-o*v*f-h*a*p+o*d*p,w=m*d*c-h*v*c-m*a*u+o*v*u+h*a*g-o*d*g,E=e*_+n*y+s*M+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=_*A,t[1]=(v*u*r-d*g*r-v*s*f+n*g*f+d*s*p-n*u*p)*A,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*A,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*A,t[4]=y*A,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*A,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*A,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*A,t[8]=M*A,t[9]=(m*d*r-h*v*r-m*n*f+e*v*f+h*n*p-e*d*p)*A,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*A,t[12]=w*A,t[13]=(h*v*s-m*d*s+m*n*u-e*v*u-h*n*g+e*d*g)*A,t[14]=(m*a*s-o*v*s-m*n*c+e*v*c+o*n*g-e*a*g)*A,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,v=o*h,g=o*d,p=a*d,_=c*l,y=c*h,M=c*d,w=n.x,E=n.y,A=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+M)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(u+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+y)*A,s[9]=(g-_)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const l=1/r,h=1/o,d=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Nn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===So)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Nn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===So)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new L,bn=new ve,Vf=new L(0,0,0),Gf=new L(1,1,1),ri=new L,Nr=new L,un=new L,bl=new ve,wl=new pn;class tn{constructor(t=0,e=0,n=0,s=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class Tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wf=0;const Sl=new L,rs=new pn,Gn=new ve,kr=new L,Ws=new L,Xf=new L,qf=new pn,El=new L(1,0,0),Tl=new L(0,1,0),Al=new L(0,0,1),Rl={type:"added"},Yf={type:"removed"},os={type:"childadded",child:null},Ko={type:"childremoved",child:null};class en extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new L,e=new tn,n=new pn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new jt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ws,kr,this.up):Gn.lookAt(kr,Ws,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Gn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new L,Wn=new L,$o=new L,Xn=new L,as=new L,cs=new L,Cl=new L,jo=new L,Zo=new L,Jo=new L,Qo=new Ee,ta=new Ee,ea=new Ee;class Tn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Wn.subVectors(n,e),$o.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(Wn),c=wn.dot($o),l=Wn.dot(Wn),h=Wn.dot($o),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qo.setScalar(0),ta.setScalar(0),ea.setScalar(0),Qo.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,n),ea.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qo,r.x),o.addScaledVector(ta,r.y),o.addScaledVector(ea,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Wn.subVectors(t,e),wn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),wn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;as.subVectors(s,n),cs.subVectors(r,n),jo.subVectors(t,n);const c=as.dot(jo),l=cs.dot(jo);if(c<=0&&l<=0)return e.copy(n);Zo.subVectors(t,s);const h=as.dot(Zo),d=cs.dot(Zo);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(as,o);Jo.subVectors(t,r);const f=as.dot(Jo),m=cs.dot(Jo);if(m>=0&&f<=m)return e.copy(r);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(cs,a);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Cl.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Cl,a);const p=1/(g+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function na(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Df(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=na(o,r,t+1/3),this.g=na(o,r,t),this.b=na(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=Au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return me.workingToColorSpace(Xe.copy(this),t),Math.round(se(Xe.r*255,0,255))*65536+Math.round(se(Xe.g*255,0,255))*256+Math.round(se(Xe.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=xn){me.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Or);const n=ko(oi.h,Or.h,e),s=ko(oi.s,Or.s,e),r=ko(oi.l,Or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new pe;pe.NAMES=Au;let Kf=0;class wr extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=ws,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Oa,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ru extends wr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new L,Br=new kt;let $f=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sc&&(t.usage=this.usage),t}}class Cu extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jc extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let jf=0;const gn=new ve,ia=new en,ls=new L,dn=new qi,Xs=new qi,He=new L;class Re extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?jc:Cu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return ia.lookAt(t),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(dn.min,Xs.min),dn.expandByPoint(He),He.addVectors(dn.max,Xs.max),dn.expandByPoint(He)):(dn.expandByPoint(Xs.min),dn.expandByPoint(Xs.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)He.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(t,l),He.add(ls)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;const l=new L,h=new L,d=new L,u=new kt,f=new kt,m=new kt,v=new L,g=new L;function p(C,x,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,x),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,x),m.fromBufferAttribute(r,b),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[C].add(v),a[x].add(v),a[b].add(v),c[C].add(g),c[x].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,x=_.length;C<x;++C){const b=_[C],R=b.start,I=b.count;for(let F=R,B=R+I;F<B;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new L,M=new L,w=new L,E=new L;function A(C){w.fromBufferAttribute(s,C),E.copy(w);const x=a[C];y.copy(x),y.sub(w.multiplyScalar(w.dot(x))).normalize(),M.crossVectors(E,x);const R=M.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,x=_.length;C<x;++C){const b=_[C],R=b.start,I=b.count;for(let F=R,B=R+I;F<B;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new Te(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new ve,Ai=new Eu,Hr=new Ns,Ll=new L,Vr=new L,Gr=new L,Wr=new L,sa=new L,Xr=new L,Dl=new L,qr=new L;class Yt extends en{constructor(t=new Re,e=new Ru){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(sa.fromBufferAttribute(d,t),o?Xr.addScaledVector(sa,h):Xr.addScaledVector(sa.sub(e),h))}e.add(Xr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Hr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Hr,Ll)===null||Ai.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){const E=a.getX(M),A=a.getX(M+1),C=a.getX(M+2);s=Yr(this,p,t,n,l,h,d,E,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=Yr(this,o,t,n,l,h,d,_,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){const E=M,A=M+1,C=M+2;s=Yr(this,p,t,n,l,h,d,E,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=g,y=g+1,M=g+2;s=Yr(this,o,t,n,l,h,d,_,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Zf(i,t,e,n,s,r,o,a){let c;if(t.side===Qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===vi,a),c===null)return null;qr.copy(a),qr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qr);return l<e.near||l>e.far?null:{distance:l,point:qr.clone(),object:i}}function Yr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Vr),i.getVertexPosition(c,Gr),i.getVertexPosition(l,Wr);const h=Zf(i,t,e,n,Vr,Gr,Wr,Dl);if(h){const d=new L;Tn.getBarycoord(Dl,Vr,Gr,Wr,d),s&&(h.uv=Tn.getInterpolatedAttribute(s,a,c,l,d,new kt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,c,l,d,new kt)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};Tn.getNormal(Vr,Gr,Wr,u.normal),h.face=u,h.barycoord=d}return h}class Yi extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function m(v,g,p,_,y,M,w,E,A,C,x){const b=M/A,R=w/C,I=M/2,F=w/2,B=E/2,H=A+1,V=C+1;let Y=0,X=0;const ot=new L;for(let rt=0;rt<V;rt++){const Ct=rt*R-F;for(let Kt=0;Kt<H;Kt++){const he=Kt*b-I;ot[v]=he*_,ot[g]=Ct*y,ot[p]=B,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[g]=0,ot[p]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),d.push(Kt/A),d.push(1-rt/C),Y+=1}}for(let rt=0;rt<C;rt++)for(let Ct=0;Ct<A;Ct++){const Kt=u+Ct+H*rt,he=u+Ct+H*(rt+1),Ot=u+(Ct+1)+H*(rt+1),$t=u+(Ct+1)+H*rt;c.push(Kt,he,$t),c.push(he,Ot,$t),X+=6}a.addGroup(f,X,x),f+=X,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=Ps(i[e]);for(const s in n)t[s]=n[s]}return t}function Jf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Qf={clone:Ps,merge:$e};var tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends wr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zc extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new L,Il=new kt,zl=new kt;class cn extends Zc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Il,zl),e.subVectors(zl,Il)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class np extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(hs,us,t,e);s.layers=this.layers,this.add(s);const r=new cn(hs,us,t,e);r.layers=this.layers,this.add(r);const o=new cn(hs,us,t,e);o.layers=this.layers,this.add(o);const a=new cn(hs,us,t,e);a.layers=this.layers,this.add(a);const c=new cn(hs,us,t,e);c.layers=this.layers,this.add(c);const l=new cn(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Lu extends qe{constructor(t=[],e=As,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ip extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:di});r.uniforms.tEquirect.value=e;const o=new Yt(s,r),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Ze),new np(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ae extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sp={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Tc extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new L;class Ms{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ms(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Sr extends qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=hn,h=hn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ds=new ve,Ul=new ve,Kr=[],Fl=new qi,op=new ve,qs=new Yt,Ys=new Ns;class Du extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Fl.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Fl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Ys.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Ul.multiplyMatrices(n,ds),qs.matrixWorld=Ul,qs.raycast(t,Kr);for(let o=0,a=Kr.length;o<a;o++){const c=Kr[o];c.instanceId=r,c.object=this,e.push(c)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,Xc,An));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oa=new L,ap=new L,cp=new jt;class Fi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=oa.subVectors(n,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cp.getNormalMatrix(t),s=this.coplanarPoint(oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Ns,lp=new kt(.5,.5),$r=new L;class Iu{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,p-m,w-_).normalize(),s[1].setComponents(l+o,f+h,p+m,w+_).normalize(),s[2].setComponents(l+a,f+d,p+v,w+y).normalize(),s[3].setComponents(l-a,f-d,p-v,w-y).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,f-u,p-g,w-M).normalize();else if(s[4].setComponents(l-c,f-u,p-g,w-M).normalize(),e===Nn)s[5].setComponents(l+c,f+u,p+g,w+M).normalize();else if(e===So)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=lp.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hp extends wr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nl=new ve,Rc=new Eu,jr=new Ns,Zr=new L;class up extends en{constructor(t=new Re,e=new hp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;Nl.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Nl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,v=f;m<v;m++){const g=l.getX(m);Zr.fromBufferAttribute(d,g),kl(Zr,g,c,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Zr.fromBufferAttribute(d,m),kl(Zr,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kl(i,t,e,n,s,r,o){const a=Rc.distanceSqToPoint(i);if(a<e){const c=new L;Rc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Jc extends qe{constructor(t,e,n=Gi,s,r,o,a=hn,c=hn,l,h=mr,d=1){if(h!==mr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $c(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zu extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qc extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function _(){const M=new L,w=new L;let E=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const x=[],b=C/r,R=b*(e-t)+t;for(let I=0;I<=s;I++){const F=I/s,B=F*c+a,H=Math.sin(B),V=Math.cos(B);w.x=R*H,w.y=-b*n+g,w.z=R*V,d.push(w.x,w.y,w.z),M.set(H,A,V).normalize(),u.push(M.x,M.y,M.z),f.push(F,1-b),x.push(m++)}v.push(x)}for(let C=0;C<s;C++)for(let x=0;x<r;x++){const b=v[x][C],R=v[x+1][C],I=v[x+1][C+1],F=v[x][C+1];(t>0||x!==0)&&(h.push(b,R,F),E+=3),(e>0||x!==r-1)&&(h.push(R,I,F),E+=3)}l.addGroup(p,E,0),p+=E}function y(M){const w=m,E=new kt,A=new L;let C=0;const x=M===!0?t:e,b=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*b,0),u.push(0,b,0),f.push(.5,.5),m++;const R=m;for(let I=0;I<=s;I++){const B=I/s*c+a,H=Math.cos(B),V=Math.sin(B);A.x=x*V,A.y=g*b,A.z=x*H,d.push(A.x,A.y,A.z),u.push(0,b,0),E.x=H*.5+.5,E.y=V*.5*b+.5,f.push(E.x,E.y),m++}for(let I=0;I<s;I++){const F=w+I,B=R+I;M===!0?h.push(B,B+1,F):h.push(B+1,B,F),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new kt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,c=new ve;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Uu extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dp extends Uu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Jr=new L,aa=new tl,ca=new tl,la=new tl;class Fu extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),l=Jr);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),aa.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,g),ca.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,g),la.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),ca.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),la.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(aa.calc(c),ca.calc(c),la.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ol(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function fp(i,t){const e=1-i;return e*e*t}function pp(i,t){return 2*(1-i)*i*t}function mp(i,t){return i*i*t}function or(i,t,e,n){return fp(i,t)+pp(i,e)+mp(i,n)}function gp(i,t){const e=1-i;return e*e*e*t}function vp(i,t){const e=1-i;return 3*e*e*i*t}function xp(i,t){return 3*(1-i)*i*i*t}function _p(i,t){return i*i*i*t}function ar(i,t,e,n,s){return gp(i,t)+vp(i,e)+xp(i,n)+_p(i,s)}class Mp extends ti{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yp extends ti{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bp extends ti{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends ti{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sp extends ti{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nu extends ti{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ep extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ol(a,c.x,l.x,h.x,d.x),Ol(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var Tp=Object.freeze({__proto__:null,ArcCurve:dp,CatmullRomCurve3:Fu,CubicBezierCurve:Mp,CubicBezierCurve3:yp,EllipseCurve:Uu,LineCurve:bp,LineCurve3:wp,QuadraticBezierCurve:Sp,QuadraticBezierCurve3:Nu,SplineCurve:Ep});function Ap(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ku(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Dp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<s;u+=e){const f=i[u],m=i[u+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return _r(r,o,e,a,c,l,0),o}function ku(i,t,e,n,s){let r;if(s===Gp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bl(o/n|0,i[o],i[o+1],r);return r&&Ls(r,r.next)&&(yr(r),r=r.next),r}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||De(e.prev,e,e.next)===0)){if(yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Np(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Cp(i,n,s,r):Rp(i)){t.push(c.i,i.i,l.i),yr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Pp(Wi(i),t),_r(i,t,e,n,s,r,2)):o===2&&Lp(i,t,e,n,s,r):_r(Wi(i),t,e,n,s,r,1);break}}}function Rp(i){const t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&nr(s,a,r,c,o,l,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),m=Math.min(h,d,u),v=Math.max(a,c,l),g=Math.max(h,d,u),p=Cc(f,m,t,e,n),_=Cc(v,g,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&nr(a,h,c,d,l,u,y.x,y.y)&&De(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&nr(a,h,c,d,l,u,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&nr(a,h,c,d,l,u,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&nr(a,h,c,d,l,u,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Pp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ls(n,s)&&Bu(n,e,e.next,s)&&Mr(n,s)&&Mr(s,n)&&(t.push(n.i,e.i,s.i),yr(e),yr(e.next),e=i=s),e=e.next}while(e!==i);return Wi(e)}function Lp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bp(o,a)){let c=Hu(o,a);o=Wi(o,o.next),c=Wi(c,c.next),_r(o,t,e,n,s,r,0),_r(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Dp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ku(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Op(l))}s.sort(Ip);for(let r=0;r<s.length;r++)e=zp(s[r],e);return e}function Ip(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zp(i,t){const e=Up(i,t);if(!e)return t;const n=Hu(e,i);return Wi(n,n.next),Wi(e,e.next)}function Up(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ls(i,e))return e;do{if(Ls(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ou(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Mr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Fp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Fp(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Np(i,t,e,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Op(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ou(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function nr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ou(i,t,e,n,s,r,o,a)}function Bp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hp(i,t)&&(Mr(i,t)&&Mr(t,i)&&Vp(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ls(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ls(i,t){return i.x===t.x&&i.y===t.y}function Bu(i,t,e,n){const s=to(De(i,t,e)),r=to(De(i,t,n)),o=to(De(e,n,i)),a=to(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Qr(i,e,t)||r===0&&Qr(i,n,t)||o===0&&Qr(e,i,n)||a===0&&Qr(e,t,n))}function Qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function to(i){return i>0?1:i<0?-1:0}function Hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Vp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hu(i,t){const e=Pc(i.i,i.x,i.y),n=Pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bl(i,t,e,n){const s=Pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Wp{static triangulate(t,e,n=2){return Ap(t,e,n)}}class Ro{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ro.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Hl(t),Vl(n,t);let o=t.length;e.forEach(Hl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vl(n,e[c]);const a=Wp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Hl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Co extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const _=p*u-o;for(let y=0;y<l;y++){const M=y*d-r;m.push(M,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const y=_+l*p,M=_+l*(p+1),w=_+1+l*(p+1),E=_+1+l*p;f.push(y,M,E),f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.width,t.height,t.widthSegments,t.heightSegments)}}class Po extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new L,u=new L,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){const E=w/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(E+M,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=h[p][_+1],M=h[p][_],w=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&f.push(y,M,E),(p!==n-1||c<Math.PI)&&f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class el extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,d=new L,u=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const v=m/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class nl extends Re{constructor(t=new Nu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new kt;let h=new L;const d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),p()}function g(y){h=t.getPointAt(y/e,h);const M=o.normals[y],w=o.binormals[y];for(let E=0;E<=s;E++){const A=E/s*Math.PI*2,C=Math.sin(A),x=-Math.cos(A);c.x=x*M.x+C*w.x,c.y=x*M.y+C*w.y,c.z=x*M.z+C*w.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const w=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),A=(s+1)*y+M,C=(s+1)*(y-1)+M;m.push(w,E,C),m.push(E,A,C)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new nl(new Tp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Vu extends wr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xp extends wr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ha={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class qp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Yp=new qp;class il{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}il.DEFAULT_MATERIAL_NAME="__DEFAULT";const fs=new WeakMap;class Kp extends il{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ha.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=fs.get(o);d===void 0&&(d=[],fs.set(o,d)),d.push({onLoad:e,onError:s})}return o}const a=vr("img");function c(){h(),e&&e(this);const d=fs.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}fs.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),ha.remove(`image:${t}`);const u=fs.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}fs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ha.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class $p extends il{constructor(t){super(t)}load(t,e,n,s){const r=new qe,o=new Kp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Gu extends Zc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jp extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Zp extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Gl(i,t,e,n){const s=Jp(n);switch(e){case _u:return i*t;case Xc:return i*t/s.components*s.byteLength;case qc:return i*t/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case Kc:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case ja:case Ja:return Math.max(i,8)*Math.max(t,8)/2;case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(i){switch(i){case sn:case mu:return{byteLength:1,components:1};case fr:case gu:case _i:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case Gi:case Vc:case An:return{byteLength:4,components:1};case vu:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);function Wu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,J0=`struct PhysicalMaterial {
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
}`,Q0=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:c0,batching_vertex:l0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:_0,color_pars_fragment:M0,color_pars_vertex:y0,color_vertex:b0,common:w0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:E0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:L0,envmap_fragment:D0,envmap_common_pars_fragment:I0,envmap_pars_fragment:z0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:N0,fog_pars_vertex:k0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:V0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:K0,lights_phong_fragment:$0,lights_phong_pars_fragment:j0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:Q0,lights_fragment_maps:tm,lights_fragment_end:em,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:om,map_pars_fragment:am,map_particle_fragment:cm,map_particle_pars_fragment:lm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:dm,morphcolor_vertex:fm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:vm,normal_fragment_maps:xm,normal_pars_fragment:_m,normal_pars_vertex:Mm,normal_vertex:ym,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Tm,opaque_fragment:Am,packing:Rm,premultiplied_alpha_fragment:Cm,project_vertex:Pm,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Um,shadowmap_pars_vertex:Fm,shadowmap_vertex:Nm,shadowmask_pars_fragment:km,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:Hm,skinnormal_vertex:Vm,specularmap_fragment:Gm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Km,uv_pars_fragment:$m,uv_pars_vertex:jm,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:Qm,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:og,distanceRGBA_vert:ag,distanceRGBA_frag:cg,equirect_vert:lg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:vg,meshmatcap_frag:xg,meshnormal_vert:_g,meshnormal_frag:Mg,meshphong_vert:yg,meshphong_frag:bg,meshphysical_vert:wg,meshphysical_frag:Sg,meshtoon_vert:Eg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Dg},pt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},zn={basic:{uniforms:$e([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:$e([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:$e([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:$e([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:$e([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:$e([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:$e([pt.points,pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:$e([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:$e([pt.common,pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:$e([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:$e([pt.sprite,pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:$e([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:$e([pt.lights,pt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};zn.physical={uniforms:$e([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const eo={r:0,b:0,g:0},Ci=new tn,Ig=new ve;function zg(i,t,e,n,s,r,o){const a=new pe(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1;const w=m(y);w===null?p(a,c):w&&w.isColor&&(p(w,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){const w=m(M);w&&(w.isCubeTexture||w.mapping===Ao)?(h===void 0&&(h=new Yt(new Yi(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ps(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(M.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Ci)),h.material.toneMapped=me.getTransfer(w.colorSpace)!==ye,(d!==w||u!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Yt(new Co(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ps(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=me.getTransfer(w.colorSpace)!==ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(eo,Pu(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g,dispose:_}}function Ug(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,R,I,F,B){let H=!1;const V=d(F,I,R);r!==V&&(r=V,l(r.object)),H=f(b,F,I,B),H&&m(b,F,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(b,R,I,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,R,I){const F=I.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let H=B[R.id];H===void 0&&(H={},B[R.id]=H);let V=H[F];return V===void 0&&(V=u(c()),H[F]=V),V}function u(b){const R=[],I=[],F=[];for(let B=0;B<e;B++)R[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,R,I,F){const B=r.attributes,H=R.attributes;let V=0;const Y=I.getAttributes();for(const X in Y)if(Y[X].location>=0){const rt=B[X];let Ct=H[X];if(Ct===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor)),rt===void 0||rt.attribute!==Ct||Ct&&rt.data!==Ct.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(b,R,I,F){const B={},H=R.attributes;let V=0;const Y=I.getAttributes();for(const X in Y)if(Y[X].location>=0){let rt=H[X];rt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const Ct={};Ct.attribute=rt,rt&&rt.data&&(Ct.data=rt.data),B[X]=Ct,V++}r.attributes=B,r.attributesNum=V,r.index=F}function v(){const b=r.newAttributes;for(let R=0,I=b.length;R<I;R++)b[R]=0}function g(b){p(b,0)}function p(b,R){const I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),B[b]!==R&&(i.vertexAttribDivisor(b,R),B[b]=R)}function _(){const b=r.newAttributes,R=r.enabledAttributes;for(let I=0,F=R.length;I<F;I++)R[I]!==b[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function y(b,R,I,F,B,H,V){V===!0?i.vertexAttribIPointer(b,R,I,B,H):i.vertexAttribPointer(b,R,I,F,B,H)}function M(b,R,I,F){v();const B=F.attributes,H=I.getAttributes(),V=R.defaultAttributeValues;for(const Y in H){const X=H[Y];if(X.location>=0){let ot=B[Y];if(ot===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){const rt=ot.normalized,Ct=ot.itemSize,Kt=t.get(ot);if(Kt===void 0)continue;const he=Kt.buffer,Ot=Kt.type,$t=Kt.bytesPerElement,q=Ot===i.INT||Ot===i.UNSIGNED_INT||ot.gpuType===Vc;if(ot.isInterleavedBufferAttribute){const J=ot.data,vt=J.stride,zt=ot.offset;if(J.isInstancedInterleavedBuffer){for(let _t=0;_t<X.locationSize;_t++)p(X.location+_t,J.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<X.locationSize;_t++)g(X.location+_t);i.bindBuffer(i.ARRAY_BUFFER,he);for(let _t=0;_t<X.locationSize;_t++)y(X.location+_t,Ct/X.locationSize,Ot,rt,vt*$t,(zt+Ct/X.locationSize*_t)*$t,q)}else{if(ot.isInstancedBufferAttribute){for(let J=0;J<X.locationSize;J++)p(X.location+J,ot.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let J=0;J<X.locationSize;J++)g(X.location+J);i.bindBuffer(i.ARRAY_BUFFER,he);for(let J=0;J<X.locationSize;J++)y(X.location+J,Ct/X.locationSize,Ot,rt,Ct*$t,Ct/X.locationSize*J*$t,q)}}else if(V!==void 0){const rt=V[Y];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(X.location,rt);break;case 3:i.vertexAttrib3fv(X.location,rt);break;case 4:i.vertexAttrib4fv(X.location,rt);break;default:i.vertexAttrib1fv(X.location,rt)}}}}_()}function w(){C();for(const b in n){const R=n[b];for(const I in R){const F=R[I];for(const B in F)h(F[B].object),delete F[B];delete R[I]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const R=n[b.id];for(const I in R){const F=R[I];for(const B in F)h(F[B].object),delete F[B];delete R[I]}delete n[b.id]}function A(b){for(const R in n){const I=n[R];if(I[b.id]===void 0)continue;const F=I[b.id];for(const B in F)h(F[B].object),delete F[B];delete I[b.id]}}function C(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Fg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Je&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==An&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:w,maxSamples:E}}function kg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Fi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const _=r?0:n,y=_*4;let M=p.clippingState||null;c.value=M,M=h(m,u,y,f);for(let w=0;w!==y;++w)M[w]=e[w];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=f;y!==v;++y,M+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Og(i){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=As:a===Ka&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ya||a===Ka)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ip(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ys=4,Wl=[.125,.215,.35,.446,.526,.582],Bi=20,ua=new Gu,Xl=new pe;let da=null,fa=0,pa=0,ma=!1;const Ni=(1+Math.sqrt(5))/2,ps=1/Ni,ql=[new L(-Ni,ps,0),new L(Ni,ps,0),new L(-ps,0,Ni),new L(ps,0,Ni),new L(0,Ni,-ps),new L(0,Ni,ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Bg=new L;class Yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Bg}=r;da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,fa,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:_i,format:Je,colorSpace:Cs,depthBuffer:!1},s=Kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=Vg(r,t,e)}return s}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,s,r){const c=new cn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Xl),d.toneMapping=fi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const v=new Ru({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new Yt(new Yi,v);let p=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,p=!0):(v.color.copy(Xl),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const w=this._cubeSize;no(s,M*w,y>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;no(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ql[(s-r-1)%ql.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Yt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);const p=[];let _=0;for(let A=0;A<Bi;++A){const C=A/v,x=Math.exp(-C*C/2);p.push(x),A===0?_+=x:A<g&&(_+=2*x)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const M=this._sizeLods[s],w=3*M*(s>y-ys?s-y+ys:0),E=4*(this._cubeSize-M);no(e,w,E,3*M,2*M),c.setRenderTarget(e),c.render(d,ua)}}function Hg(i){const t=[],e=[],n=[];let s=i;const r=i-ys+1+Wl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ys?c=Wl[o-i+ys-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*f),y=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,C=E>2?0:-1,x=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(x,v*m*E),y.set(u,g*m*E);const b=[E,E,E,E,E,E];M.set(b,p*m*E)}const w=new Re;w.setAttribute("position",new Te(_,v)),w.setAttribute("uv",new Te(y,g)),w.setAttribute("faceIndex",new Te(M,p)),t.push(w),s>ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kl(i,t,e){const n=new Mn(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vg(i,t,e){const n=new Float32Array(Bi),s=new L(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function $l(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function jl(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function Gg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ya||c===Ka,h=c===As||c===Rs;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Yl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Yl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let y=0,M=_.length;y<M;y+=3){const w=_[y+0],E=_[y+1],A=_[y+2];u.push(w,E,E,A,A,w)}}else if(m!==void 0){const _=m.array;v=m.version;for(let y=0,M=_.length/3-1;y<M;y+=3){const w=y+0,E=y+1,A=y+2;u.push(w,E,E,A,A,w)}}else return;const g=new(wu(u)?jc:Cu)(u,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function qg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Yg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kg(i,t,e){const n=new WeakMap,s=new Ee;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let x=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*w*4*d),A=new Su(E,M,w,d);A.type=An,A.needsUpdate=!0;const C=y*4;for(let b=0;b<d;b++){const R=g[b],I=p[b],F=_[b],B=M*w*4*b;for(let H=0;H<R.count;H++){const V=H*C;f===!0&&(s.fromBufferAttribute(R,H),E[B+V+0]=s.x,E[B+V+1]=s.y,E[B+V+2]=s.z,E[B+V+3]=0),m===!0&&(s.fromBufferAttribute(I,H),E[B+V+4]=s.x,E[B+V+5]=s.y,E[B+V+6]=s.z,E[B+V+7]=0),v===!0&&(s.fromBufferAttribute(F,H),E[B+V+8]=s.x,E[B+V+9]=s.y,E[B+V+10]=s.z,E[B+V+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new kt(M,w)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $g(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Xu=new qe,Zl=new Jc(1,1),qu=new Su,Yu=new Bf,Ku=new Lu,Jl=[],Ql=[],th=new Float32Array(16),eh=new Float32Array(9),nh=new Float32Array(4);function ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Jl[s];if(r===void 0&&(r=new Float32Array(s),Jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lo(i,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function t1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),Oe(e,n)}}function e1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;eh.set(n),i.uniformMatrix3fv(this.addr,!1,eh),Oe(e,n)}}function n1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),Oe(e,n)}}function i1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function r1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function o1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function a1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function l1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function u1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zl.compareFunction=bu,r=Zl):r=Xu,e.setTexture2D(t||r,s)}function d1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function f1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ku,s)}function p1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function m1(i){switch(i){case 5126:return jg;case 35664:return Zg;case 35665:return Jg;case 35666:return Qg;case 35674:return t1;case 35675:return e1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return o1;case 5125:return a1;case 36294:return c1;case 36295:return l1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(i,t){i.uniform1fv(this.addr,t)}function v1(i,t){const e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function x1(i,t){const e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function _1(i,t){const e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function M1(i,t){const e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y1(i,t){const e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b1(i,t){const e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w1(i,t){i.uniform1iv(this.addr,t)}function S1(i,t){i.uniform2iv(this.addr,t)}function E1(i,t){i.uniform3iv(this.addr,t)}function T1(i,t){i.uniform4iv(this.addr,t)}function A1(i,t){i.uniform1uiv(this.addr,t)}function R1(i,t){i.uniform2uiv(this.addr,t)}function C1(i,t){i.uniform3uiv(this.addr,t)}function P1(i,t){i.uniform4uiv(this.addr,t)}function L1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xu,r[o])}function D1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yu,r[o])}function I1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ku,r[o])}function z1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qu,r[o])}function U1(i){switch(i){case 5126:return g1;case 35664:return v1;case 35665:return x1;case 35666:return _1;case 35674:return M1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return w1;case 35667:case 35671:return S1;case 35668:case 35672:return E1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return R1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return z1}}class F1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m1(e.type)}}class N1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}}class k1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function ih(i,t){i.seq.push(t),i.map[t.id]=t}function O1(i,t,e){const n=i.name,s=n.length;for(ga.lastIndex=0;;){const r=ga.exec(n),o=ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ih(e,l===void 0?new F1(a,i,t):new N1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new k1(a),ih(e,d)),e=d}}}class _o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);O1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function sh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const B1=37297;let H1=0;function V1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const rh=new jt;function G1(i){me._getMatrix(rh,me.workingColorSpace,i);const t=`mat3( ${rh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function oh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+V1(i.getShaderSource(t),a)}else return r}function W1(i,t){const e=G1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X1(i,t){let e;switch(t){case df:e="Linear";break;case ff:e="Reinhard";break;case pf:e="Cineon";break;case mf:e="ACESFilmic";break;case vf:e="AgX";break;case xf:e="Neutral";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new L;function q1(){me.getLuminanceCoefficients(io);const i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function K1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ir(i){return i!==""}function ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(j1,J1)}const Z1=new Map;function J1(i,t){let e=Jt[t];if(e===void 0){const n=Z1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}const Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(i){return i.replace(Q1,tv)}function tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ev(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function nv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function sv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fu:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function rv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ov(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=ev(e),l=nv(e),h=iv(e),d=sv(e),u=rv(e),f=Y1(e),m=K1(r),v=s.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(g=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==fi?X1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,W1("linearToOutputTexel",e.outputColorSpace),q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),o=Lc(o),o=ah(o,e),o=ch(o,e),a=Lc(a),a=ah(a,e),a=ch(a,e),o=lh(o),a=lh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+g+o,M=_+p+a,w=sh(s,s.VERTEX_SHADER,y),E=sh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,w),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(E)||"",H=I.trim(),V=F.trim(),Y=B.trim();let X=!0,ot=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,E);else{const rt=oh(s,w,"vertex"),Ct=oh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+rt+`
`+Ct)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||Y==="")&&(ot=!1);ot&&(R.diagnostics={runnable:X,programLog:H,vertexShader:{log:V,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(w),s.deleteShader(E),C=new _o(s,v),x=$1(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,B1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let av=0;class cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lv(t),e.set(t,n)),n}}class lv{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}}function hv(i,t,e,n,s,r,o){const a=new Tu,c=new cv,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,R,I,F){const B=I.fog,H=F.geometry,V=x.isMeshStandardMaterial?I.environment:null,Y=(x.isMeshStandardMaterial?e:t).get(x.envMap||V),X=Y&&Y.mapping===Ao?Y.image.height:null,ot=m[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ct=rt!==void 0?rt.length:0;let Kt=0;H.morphAttributes.position!==void 0&&(Kt=1),H.morphAttributes.normal!==void 0&&(Kt=2),H.morphAttributes.color!==void 0&&(Kt=3);let he,Ot,$t,q;if(ot){const le=zn[ot];he=le.vertexShader,Ot=le.fragmentShader}else he=x.vertexShader,Ot=x.fragmentShader,c.update(x),$t=c.getVertexShaderID(x),q=c.getFragmentShaderID(x);const J=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),zt=F.isInstancedMesh===!0,_t=F.isBatchedMesh===!0,qt=!!x.map,ge=!!x.matcap,D=!!Y,_e=!!x.aoMap,Gt=!!x.lightMap,Bt=!!x.bumpMap,Mt=!!x.normalMap,ne=!!x.displacementMap,ut=!!x.emissiveMap,Nt=!!x.metalnessMap,Pe=!!x.roughnessMap,Ce=x.anisotropy>0,P=x.clearcoat>0,S=x.dispersion>0,k=x.iridescence>0,$=x.sheen>0,tt=x.transmission>0,j=Ce&&!!x.anisotropyMap,It=P&&!!x.clearcoatMap,ct=P&&!!x.clearcoatNormalMap,At=P&&!!x.clearcoatRoughnessMap,Pt=k&&!!x.iridescenceMap,st=k&&!!x.iridescenceThicknessMap,mt=$&&!!x.sheenColorMap,Ft=$&&!!x.sheenRoughnessMap,at=!!x.specularMap,dt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,z=tt&&!!x.transmissionMap,nt=tt&&!!x.thicknessMap,lt=!!x.gradientMap,yt=!!x.alphaMap,et=x.alphaTest>0,Z=!!x.alphaHash,wt=!!x.extensions;let Vt=fi;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const xe={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:he,fragmentShader:Ot,defines:x.defines,customVertexShaderID:$t,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:_t,batchingColor:_t&&F._colorsTexture!==null,instancing:zt,instancingColor:zt&&F.instanceColor!==null,instancingMorph:zt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Cs,alphaToCoverage:!!x.alphaToCoverage,map:qt,matcap:ge,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:X,aoMap:_e,lightMap:Gt,bumpMap:Bt,normalMap:Mt,displacementMap:u&&ne,emissiveMap:ut,normalMapObjectSpace:Mt&&x.normalMapType===wf,normalMapTangentSpace:Mt&&x.normalMapType===bf,metalnessMap:Nt,roughnessMap:Pe,anisotropy:Ce,anisotropyMap:j,clearcoat:P,clearcoatMap:It,clearcoatNormalMap:ct,clearcoatRoughnessMap:At,dispersion:S,iridescence:k,iridescenceMap:Pt,iridescenceThicknessMap:st,sheen:$,sheenColorMap:mt,sheenRoughnessMap:Ft,specularMap:at,specularColorMap:dt,specularIntensityMap:Wt,transmission:tt,transmissionMap:z,thicknessMap:nt,gradientMap:lt,opaque:x.transparent===!1&&x.blending===ws&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:et,alphaHash:Z,combine:x.combine,mapUv:qt&&v(x.map.channel),aoMapUv:_e&&v(x.aoMap.channel),lightMapUv:Gt&&v(x.lightMap.channel),bumpMapUv:Bt&&v(x.bumpMap.channel),normalMapUv:Mt&&v(x.normalMap.channel),displacementMapUv:ne&&v(x.displacementMap.channel),emissiveMapUv:ut&&v(x.emissiveMap.channel),metalnessMapUv:Nt&&v(x.metalnessMap.channel),roughnessMapUv:Pe&&v(x.roughnessMap.channel),anisotropyMapUv:j&&v(x.anisotropyMap.channel),clearcoatMapUv:It&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:st&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(x.sheenRoughnessMap.channel),specularMapUv:at&&v(x.specularMap.channel),specularColorMapUv:dt&&v(x.specularColorMap.channel),specularIntensityMapUv:Wt&&v(x.specularIntensityMap.channel),transmissionMapUv:z&&v(x.transmissionMap.channel),thicknessMapUv:nt&&v(x.thicknessMap.channel),alphaMapUv:yt&&v(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||Ce),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(qt||yt),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Kt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:qt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===Qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:wt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&x.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(_(b,x),y(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function _(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function y(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){const b=m[x.type];let R;if(b){const I=zn[b];R=Qf.clone(I.uniforms)}else R=x.uniforms;return R}function w(x,b){let R;for(let I=0,F=h.length;I<F;I++){const B=h[I];if(B.cacheKey===b){R=B,++R.usedTimes;break}}return R===void 0&&(R=new ov(i,b,x,r),h.push(R)),R}function E(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function A(x){c.remove(x)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function uv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,m,v,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,u,f,m,v,g){const p=o(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,m,v,g){const p=o(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||dv),n.length>1&&n.sort(u||uh),s.length>1&&s.sort(u||uh)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function fv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new dh,i.set(n,[o])):s>=r.length?(o=new dh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new pe};break;case"SpotLight":e={position:new L,direction:new L,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function mv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let gv=0;function vv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xv(i){const t=new pv,e=mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new ve,o=new ve;function a(l){let h=0,d=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,_=0,y=0,M=0,w=0,E=0,A=0;l.sort(vv);for(let x=0,b=l.length;x<b;x++){const R=l[x],I=R.color,F=R.intensity,B=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*F,d+=I.g*F,u+=I.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],F);A++}else if(R.isDirectionalLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,X=e.get(R);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=V,f++}else if(R.isSpotLight){const V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(I).multiplyScalar(F),V.distance=B,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;const Y=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Y.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=Y.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=H,M++}v++}else if(R.isRectAreaLight){const V=t.get(R);V.color.copy(I).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=V,g++}else if(R.isPointLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const Y=R.shadow,X=e.get(R);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=V,m++}else if(R.isHemisphereLight){const V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==M||C.numSpotMaps!==w||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=M,C.numSpotMaps=w,C.numLightProbes=A,n.version=gv++)}function c(l,h){let d=0,u=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function fh(i){const t=new xv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _v(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new fh(i),t.set(s,[a])):r>=o.length?(a=new fh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`;function bv(i,t,e){let n=new Iu;const s=new kt,r=new kt,o=new Ee,a=new Vu({depthPacking:yf}),c=new Xp,l={},h=e.maxTextureSize,d={[vi]:Qe,[Qe]:vi,[ln]:ln},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Mv,fragmentShader:yv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Re;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Yt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const x=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(di),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==Yn&&this.type===Yn,B=p===Yn&&this.type!==Yn;for(let H=0,V=E.length;H<V;H++){const Y=E[H],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ot=X.getFrameExtents();if(s.multiply(ot),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y)),X.map===null||F===!0||B===!0){const Ct=this.type!==Yn?{minFilter:hn,magFilter:hn}:{};X.map!==null&&X.map.dispose(),X.map=new Mn(s.x,s.y,Ct),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const rt=X.getViewportCount();for(let Ct=0;Ct<rt;Ct++){const Kt=X.getViewport(Ct);o.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),I.viewport(o),X.updateMatrices(Y,Ct),n=X.getFrustum(),M(A,C,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===Yn&&_(X,C),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(x,b,R)};function _(E,A){const C=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Mn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,f,v,null)}function y(E,A,C,x){let b=null;const R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=b.uuid,F=A.uuid;let B=l[I];B===void 0&&(B={},l[I]=B);let H=B[F];H===void 0&&(H=b.clone(),B[F]=H,A.addEventListener("dispose",w)),b=H}if(b.visible=A.visible,b.wireframe=A.wireframe,x===Yn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=i.properties.get(b);I.light=C}return b}function M(E,A,C,x,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const F=t.update(E),B=E.material;if(Array.isArray(B)){const H=F.groups;for(let V=0,Y=H.length;V<Y;V++){const X=H[V],ot=B[X.materialIndex];if(ot&&ot.visible){const rt=y(E,ot,x,b);E.onBeforeShadow(i,E,A,C,F,rt,X),i.renderBufferDirect(C,null,F,rt,E,X),E.onAfterShadow(i,E,A,C,F,rt,X)}}}else if(B.visible){const H=y(E,B,x,b);E.onBeforeShadow(i,E,A,C,F,H,null),i.renderBufferDirect(C,null,F,H,E,null),E.onAfterShadow(i,E,A,C,F,H,null)}}const I=E.children;for(let F=0,B=I.length;F<B;F++)M(I[F],A,C,x,b)}function w(E){E.target.removeEventListener("dispose",w);for(const C in l){const x=l[C],b=E.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const wv={[Ba]:Ha,[Va]:Xa,[Ga]:qa,[Ts]:Wa,[Ha]:Ba,[Xa]:Va,[qa]:Ga,[Wa]:Ts};function Sv(i,t){function e(){let z=!1;const nt=new Ee;let lt=null;const yt=new Ee(0,0,0,0);return{setMask:function(et){lt!==et&&!z&&(i.colorMask(et,et,et,et),lt=et)},setLocked:function(et){z=et},setClear:function(et,Z,wt,Vt,xe){xe===!0&&(et*=Vt,Z*=Vt,wt*=Vt),nt.set(et,Z,wt,Vt),yt.equals(nt)===!1&&(i.clearColor(et,Z,wt,Vt),yt.copy(nt))},reset:function(){z=!1,lt=null,yt.set(-1,0,0,0)}}}function n(){let z=!1,nt=!1,lt=null,yt=null,et=null;return{setReversed:function(Z){if(nt!==Z){const wt=t.get("EXT_clip_control");Z?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),nt=Z;const Vt=et;et=null,this.setClear(Vt)}},getReversed:function(){return nt},setTest:function(Z){Z?J(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Z){lt!==Z&&!z&&(i.depthMask(Z),lt=Z)},setFunc:function(Z){if(nt&&(Z=wv[Z]),yt!==Z){switch(Z){case Ba:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Z}},setLocked:function(Z){z=Z},setClear:function(Z){et!==Z&&(nt&&(Z=1-Z),i.clearDepth(Z),et=Z)},reset:function(){z=!1,lt=null,yt=null,et=null,nt=!1}}}function s(){let z=!1,nt=null,lt=null,yt=null,et=null,Z=null,wt=null,Vt=null,xe=null;return{setTest:function(le){z||(le?J(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(le){nt!==le&&!z&&(i.stencilMask(le),nt=le)},setFunc:function(le,mn,Ne){(lt!==le||yt!==mn||et!==Ne)&&(i.stencilFunc(le,mn,Ne),lt=le,yt=mn,et=Ne)},setOp:function(le,mn,Ne){(Z!==le||wt!==mn||Vt!==Ne)&&(i.stencilOp(le,mn,Ne),Z=le,wt=mn,Vt=Ne)},setLocked:function(le){z=le},setClear:function(le){xe!==le&&(i.clearStencil(le),xe=le)},reset:function(){z=!1,nt=null,lt=null,yt=null,et=null,Z=null,wt=null,Vt=null,xe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,M=null,w=null,E=null,A=new pe(0,0,0),C=0,x=!1,b=null,R=null,I=null,F=null,B=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Y=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Y>=2);let ot=null,rt={};const Ct=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),he=new Ee().fromArray(Ct),Ot=new Ee().fromArray(Kt);function $t(z,nt,lt,yt){const et=new Uint8Array(4),Z=i.createTexture();i.bindTexture(z,Z),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<lt;wt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(nt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return Z}const q={};q[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Ts),Bt(!1),Mt(fl),J(i.CULL_FACE),_e(di);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function vt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function zt(z,nt){return d[z]!==nt?(i.bindFramebuffer(z,nt),d[z]=nt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=nt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function _t(z,nt){let lt=f,yt=!1;if(z){lt=u.get(nt),lt===void 0&&(lt=[],u.set(nt,lt));const et=z.textures;if(lt.length!==et.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,wt=et.length;Z<wt;Z++)lt[Z]=i.COLOR_ATTACHMENT0+Z;lt.length=et.length,yt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(lt)}function qt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}const ge={[Oi]:i.FUNC_ADD,[qd]:i.FUNC_SUBTRACT,[Yd]:i.FUNC_REVERSE_SUBTRACT};ge[Kd]=i.MIN,ge[$d]=i.MAX;const D={[jd]:i.ZERO,[Zd]:i.ONE,[Jd]:i.SRC_COLOR,[ka]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(z,nt,lt,yt,et,Z,wt,Vt,xe,le){if(z===di){v===!0&&(vt(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),z!==Xd){if(z!==g||le!==x){if((p!==Oi||M!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,M=Oi),le)switch(z){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,y=null,w=null,E=null,A.set(0,0,0),C=0,g=z,x=le}return}et=et||nt,Z=Z||lt,wt=wt||yt,(nt!==p||et!==M)&&(i.blendEquationSeparate(ge[nt],ge[et]),p=nt,M=et),(lt!==_||yt!==y||Z!==w||wt!==E)&&(i.blendFuncSeparate(D[lt],D[yt],D[Z],D[wt]),_=lt,y=yt,w=Z,E=wt),(Vt.equals(A)===!1||xe!==C)&&(i.blendColor(Vt.r,Vt.g,Vt.b,xe),A.copy(Vt),C=xe),g=z,x=!1}function Gt(z,nt){z.side===ln?vt(i.CULL_FACE):J(i.CULL_FACE);let lt=z.side===Qe;nt&&(lt=!lt),Bt(lt),z.blending===ws&&z.transparent===!1?_e(di):_e(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const yt=z.stencilWrite;a.setTest(yt),yt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function Mt(z){z!==Vd?(J(i.CULL_FACE),z!==R&&(z===fl?i.cullFace(i.BACK):z===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),R=z}function ne(z){z!==I&&(V&&i.lineWidth(z),I=z)}function ut(z,nt,lt){z?(J(i.POLYGON_OFFSET_FILL),(F!==nt||B!==lt)&&(i.polygonOffset(nt,lt),F=nt,B=lt)):vt(i.POLYGON_OFFSET_FILL)}function Nt(z){z?J(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Pe(z){z===void 0&&(z=i.TEXTURE0+H-1),ot!==z&&(i.activeTexture(z),ot=z)}function Ce(z,nt,lt){lt===void 0&&(ot===null?lt=i.TEXTURE0+H-1:lt=ot);let yt=rt[lt];yt===void 0&&(yt={type:void 0,texture:void 0},rt[lt]=yt),(yt.type!==z||yt.texture!==nt)&&(ot!==lt&&(i.activeTexture(lt),ot=lt),i.bindTexture(z,nt||q[z]),yt.type=z,yt.texture=nt)}function P(){const z=rt[ot];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(z){he.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),he.copy(z))}function Ft(z){Ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ot.copy(z))}function at(z,nt){let lt=l.get(nt);lt===void 0&&(lt=new WeakMap,l.set(nt,lt));let yt=lt.get(z);yt===void 0&&(yt=i.getUniformBlockIndex(nt,z.name),lt.set(z,yt))}function dt(z,nt){const yt=l.get(nt).get(z);c.get(nt)!==yt&&(i.uniformBlockBinding(nt,yt,z.__bindingPointIndex),c.set(nt,yt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,rt={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,M=null,w=null,E=null,A=new pe(0,0,0),C=0,x=!1,b=null,R=null,I=null,F=null,B=null,he.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:vt,bindFramebuffer:zt,drawBuffers:_t,useProgram:qt,setBlending:_e,setMaterial:Gt,setFlipSided:Bt,setCullFace:Mt,setLineWidth:ne,setPolygonOffset:ut,setScissorTest:Nt,activeTexture:Pe,bindTexture:Ce,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:Pt,texImage3D:st,updateUBOMapping:at,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:At,texSubImage2D:$,texSubImage3D:tt,compressedTexSubImage2D:j,compressedTexSubImage3D:It,scissor:mt,viewport:Ft,reset:Wt}}function Ev(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return f?new OffscreenCanvas(P,S):vr("canvas")}function v(P,S,k){let $=1;const tt=Ce(P);if((tt.width>k||tt.height>k)&&($=k/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor($*tt.width),It=Math.floor($*tt.height);d===void 0&&(d=m(j,It));const ct=S?m(j,It):d;return ct.width=j,ct.height=It,ct.getContext("2d").drawImage(P,0,0,j,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+It+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,S,k,$,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=S;if(S===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),S===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){const It=tt?wo:me.getTransfer($);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=It===ye?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(P,S){let k;return P?S===null||S===Gi||S===pr?k=i.DEPTH24_STENCIL8:S===An?k=i.DEPTH32F_STENCIL8:S===fr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gi||S===pr?k=i.DEPTH_COMPONENT24:S===An?k=i.DEPTH_COMPONENT32F:S===fr&&(k=i.DEPTH_COMPONENT16),k}function w(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==Ze?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){const S=P.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&h.delete(S)}function A(P){const S=P.target;S.removeEventListener("dispose",A),b(S)}function C(P){const S=n.get(P);if(S.__webglInit===void 0)return;const k=P.source,$=u.get(k);if($){const tt=$[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&x(P),Object.keys($).length===0&&u.delete(k)}n.remove(P)}function x(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const k=P.source,$=u.get(k);delete $[S.__cacheKey],o.memory.textures--}function b(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let tt=0;tt<S.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=P.textures;for(let $=0,tt=k.length;$<tt;$++){const j=n.get(k[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(P)}let R=0;function I(){R=0}function F(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function B(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function H(P,S){const k=n.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,P,S);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function V(P,S){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){q(k,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Y(P,S){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){q(k,P,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function X(P,S){const k=n.get(P);if(P.version>0&&k.__version!==P.version){J(k,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}const ot={[Vi]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},rt={[hn]:i.NEAREST,[_f]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},Ct={[Sf]:i.NEVER,[Pf]:i.ALWAYS,[Ef]:i.LESS,[bu]:i.LEQUAL,[Tf]:i.EQUAL,[Cf]:i.GEQUAL,[Af]:i.GREATER,[Rf]:i.NOTEQUAL};function Kt(P,S){if(S.type===An&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ze||S.magFilter===Fo||S.magFilter===Lr||S.magFilter===Jn||S.minFilter===Ze||S.minFilter===Fo||S.minFilter===Lr||S.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ot[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==Lr&&S.minFilter!==Jn||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function he(P,S){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));const $=S.source;let tt=u.get($);tt===void 0&&(tt={},u.set($,tt));const j=B(S);if(j!==P.__cacheKey){tt[j]===void 0&&(tt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[j].usedTimes++;const It=tt[P.__cacheKey];It!==void 0&&(tt[P.__cacheKey].usedTimes--,It.usedTimes===0&&x(S)),P.__cacheKey=j,P.__webglTexture=tt[j].texture}return k}function Ot(P,S,k){return Math.floor(Math.floor(P/k)/S)}function $t(P,S,k,$){const j=P.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,$,S.data);else{j.sort((st,mt)=>st.start-mt.start);let It=0;for(let st=1;st<j.length;st++){const mt=j[It],Ft=j[st],at=mt.start+mt.count,dt=Ot(Ft.start,S.width,4),Wt=Ot(mt.start,S.width,4);Ft.start<=at+1&&dt===Wt&&Ot(Ft.start+Ft.count-1,S.width,4)===dt?mt.count=Math.max(mt.count,Ft.start+Ft.count-mt.start):(++It,j[It]=Ft)}j.length=It+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let st=0,mt=j.length;st<mt;st++){const Ft=j[st],at=Math.floor(Ft.start/4),dt=Math.ceil(Ft.count/4),Wt=at%S.width,z=Math.floor(at/S.width),nt=dt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Wt,z,nt,lt,k,$,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function q(P,S,k){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);const tt=he(P,S),j=S.source;e.bindTexture($,P.__webglTexture,i.TEXTURE0+k);const It=n.get(j);if(j.version!==It.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const ct=me.getPrimaries(me.workingColorSpace),At=S.colorSpace===hi?null:me.getPrimaries(S.colorSpace),Pt=S.colorSpace===hi||ct===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let st=v(S.image,!1,s.maxTextureSize);st=Pe(S,st);const mt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type);let at=y(S.internalFormat,mt,Ft,S.colorSpace,S.isVideoTexture);Kt($,S);let dt;const Wt=S.mipmaps,z=S.isVideoTexture!==!0,nt=It.__version===void 0||tt===!0,lt=j.dataReady,yt=w(S,st);if(S.isDepthTexture)at=M(S.format===gr,S.type),nt&&(z?e.texStorage2D(i.TEXTURE_2D,1,at,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,at,st.width,st.height,0,mt,Ft,null));else if(S.isDataTexture)if(Wt.length>0){z&&nt&&e.texStorage2D(i.TEXTURE_2D,yt,at,Wt[0].width,Wt[0].height);for(let et=0,Z=Wt.length;et<Z;et++)dt=Wt[et],z?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,et,at,dt.width,dt.height,0,mt,Ft,dt.data);S.generateMipmaps=!1}else z?(nt&&e.texStorage2D(i.TEXTURE_2D,yt,at,st.width,st.height),lt&&$t(S,st,mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,at,st.width,st.height,0,mt,Ft,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,at,Wt[0].width,Wt[0].height,st.depth);for(let et=0,Z=Wt.length;et<Z;et++)if(dt=Wt[et],S.format!==Je)if(mt!==null)if(z){if(lt)if(S.layerUpdates.size>0){const wt=Gl(dt.width,dt.height,S.format,S.type);for(const Vt of S.layerUpdates){const xe=dt.data.subarray(Vt*wt/dt.data.BYTES_PER_ELEMENT,(Vt+1)*wt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Vt,dt.width,dt.height,1,mt,xe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,dt.width,dt.height,st.depth,mt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,at,dt.width,dt.height,st.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,dt.width,dt.height,st.depth,mt,Ft,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,at,dt.width,dt.height,st.depth,0,mt,Ft,dt.data)}else{z&&nt&&e.texStorage2D(i.TEXTURE_2D,yt,at,Wt[0].width,Wt[0].height);for(let et=0,Z=Wt.length;et<Z;et++)dt=Wt[et],S.format!==Je?mt!==null?z?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,at,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,et,at,dt.width,dt.height,0,mt,Ft,dt.data)}else if(S.isDataArrayTexture)if(z){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,at,st.width,st.height,st.depth),lt)if(S.layerUpdates.size>0){const et=Gl(st.width,st.height,S.format,S.type);for(const Z of S.layerUpdates){const wt=st.data.subarray(Z*et/st.data.BYTES_PER_ELEMENT,(Z+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,st.width,st.height,1,mt,Ft,wt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,st.width,st.height,st.depth,0,mt,Ft,st.data);else if(S.isData3DTexture)z?(nt&&e.texStorage3D(i.TEXTURE_3D,yt,at,st.width,st.height,st.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,at,st.width,st.height,st.depth,0,mt,Ft,st.data);else if(S.isFramebufferTexture){if(nt)if(z)e.texStorage2D(i.TEXTURE_2D,yt,at,st.width,st.height);else{let et=st.width,Z=st.height;for(let wt=0;wt<yt;wt++)e.texImage2D(i.TEXTURE_2D,wt,at,et,Z,0,mt,Ft,null),et>>=1,Z>>=1}}else if(Wt.length>0){if(z&&nt){const et=Ce(Wt[0]);e.texStorage2D(i.TEXTURE_2D,yt,at,et.width,et.height)}for(let et=0,Z=Wt.length;et<Z;et++)dt=Wt[et],z?lt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,mt,Ft,dt):e.texImage2D(i.TEXTURE_2D,et,at,mt,Ft,dt);S.generateMipmaps=!1}else if(z){if(nt){const et=Ce(st);e.texStorage2D(i.TEXTURE_2D,yt,at,et.width,et.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,at,mt,Ft,st);g(S)&&p($),It.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function J(P,S,k){if(S.image.length!==6)return;const $=he(P,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);const j=n.get(tt);if(tt.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+k);const It=me.getPrimaries(me.workingColorSpace),ct=S.colorSpace===hi?null:me.getPrimaries(S.colorSpace),At=S.colorSpace===hi||It===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!Pt&&!st?mt[Z]=v(S.image[Z],!0,s.maxCubemapSize):mt[Z]=st?S.image[Z].image:S.image[Z],mt[Z]=Pe(S,mt[Z]);const Ft=mt[0],at=r.convert(S.format,S.colorSpace),dt=r.convert(S.type),Wt=y(S.internalFormat,at,dt,S.colorSpace),z=S.isVideoTexture!==!0,nt=j.__version===void 0||$===!0,lt=tt.dataReady;let yt=w(S,Ft);Kt(i.TEXTURE_CUBE_MAP,S);let et;if(Pt){z&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,Ft.width,Ft.height);for(let Z=0;Z<6;Z++){et=mt[Z].mipmaps;for(let wt=0;wt<et.length;wt++){const Vt=et[wt];S.format!==Je?at!==null?z?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Vt.width,Vt.height,at,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,Wt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Vt.width,Vt.height,at,dt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,Wt,Vt.width,Vt.height,0,at,dt,Vt.data)}}}else{if(et=S.mipmaps,z&&nt){et.length>0&&yt++;const Z=Ce(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(st){z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,at,dt,mt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,mt[Z].width,mt[Z].height,0,at,dt,mt[Z].data);for(let wt=0;wt<et.length;wt++){const xe=et[wt].image[Z].image;z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,xe.width,xe.height,at,dt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,Wt,xe.width,xe.height,0,at,dt,xe.data)}}else{z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,at,dt,mt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,at,dt,mt[Z]);for(let wt=0;wt<et.length;wt++){const Vt=et[wt];z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,at,dt,Vt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,Wt,at,dt,Vt.image[Z])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=tt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function vt(P,S,k,$,tt,j){const It=r.convert(k.format,k.colorSpace),ct=r.convert(k.type),At=y(k.internalFormat,It,ct,k.colorSpace),Pt=n.get(S),st=n.get(k);if(st.__renderTarget=S,!Pt.__hasExternalTextures){const mt=Math.max(1,S.width>>j),Ft=Math.max(1,S.height>>j);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,At,mt,Ft,S.depth,0,It,ct,null):e.texImage2D(tt,j,At,mt,Ft,0,It,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,st.__webglTexture,0,ne(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,st.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(P,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const $=S.depthTexture,tt=$&&$.isDepthTexture?$.type:null,j=M(S.stencilBuffer,tt),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=ne(S);ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,j,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{const $=S.textures;for(let tt=0;tt<$.length;tt++){const j=$[tt],It=r.convert(j.format,j.colorSpace),ct=r.convert(j.type),At=y(j.internalFormat,It,ct,j.colorSpace),Pt=ne(S);k&&ut(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,At,S.width,S.height):ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,At,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,At,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);const tt=$.__webglTexture,j=ne(S);if(S.depthTexture.format===mr)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===gr)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function qt(P){const S=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=$}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?_t(S.__webglFramebuffer[0],P):_t(S.__webglFramebuffer,P)}else if(k){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),zt(S.__webglDepthbuffer[$],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,j)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),zt(S.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,S,k){const $=n.get(P);S!==void 0&&vt($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&qt(P)}function D(P){const S=P.texture,k=n.get(P),$=n.get(S);P.addEventListener("dispose",A);const tt=P.textures,j=P.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ct]=[];for(let At=0;At<S.mipmaps.length;At++)k.__webglFramebuffer[ct][At]=i.createFramebuffer()}else k.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)k.__webglFramebuffer[ct]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(It)for(let ct=0,At=tt.length;ct<At;ct++){const Pt=n.get(tt[ct]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ut(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const At=tt[ct];k.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ct]);const Pt=r.convert(At.format,At.colorSpace),st=r.convert(At.type),mt=y(At.internalFormat,Pt,st,At.colorSpace,P.isXRRenderTarget===!0),Ft=ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,k.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)vt(k.__webglFramebuffer[ct][At],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At);else vt(k.__webglFramebuffer[ct],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ct=0,At=tt.length;ct<At;ct++){const Pt=tt[ct],st=n.get(Pt);let mt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),Kt(mt,Pt),vt(k.__webglFramebuffer,P,Pt,i.COLOR_ATTACHMENT0+ct,mt,0),g(Pt)&&p(mt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),Kt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)vt(k.__webglFramebuffer[At],P,S,i.COLOR_ATTACHMENT0,ct,At);else vt(k.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ct,0);g(S)&&p(ct),e.unbindTexture()}P.depthBuffer&&qt(P)}function _e(P){const S=P.textures;for(let k=0,$=S.length;k<$;k++){const tt=S[k];if(g(tt)){const j=_(P),It=n.get(tt).__webglTexture;e.bindTexture(j,It),p(j),e.unbindTexture()}}}const Gt=[],Bt=[];function Mt(P){if(P.samples>0){if(ut(P)===!1){const S=P.textures,k=P.width,$=P.height;let tt=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),ct=S.length>1;if(ct)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const st=n.get(S[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,tt,i.NEAREST),c===!0&&(Gt.length=0,Bt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Gt.push(j),Bt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const st=n.get(S[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ne(P){return Math.min(s.maxSamples,P.samples)}function ut(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Nt(P){const S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Pe(P,S){const k=P.colorSpace,$=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Cs&&k!==hi&&(me.getTransfer(k)===ye?($!==Je||tt!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=ge,this.setupRenderTarget=D,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut}function Tv(i,t){function e(n,s=hi){let r;const o=me.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===Mu)return i.RGB;if(n===Je)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===mo||n===go||n===vo||n===xo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Za||n===Ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===ec)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===xc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===yc||n===bc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`;class Cv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new zu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:Av,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pv extends Fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Cv,p={},_=e.getContextAttributes();let y=null,M=null;const w=[],E=[],A=new kt;let C=null;const x=new cn;x.viewport=new Ee;const b=new cn;b.viewport=new Ee;const R=[x,b],I=new Zp;let F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=w[q];return J===void 0&&(J=new ra,w[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=w[q];return J===void 0&&(J=new ra,w[q]=J),J.getGripSpace()},this.getHand=function(q){let J=w[q];return J===void 0&&(J=new ra,w[q]=J),J.getHandSpace()};function H(q){const J=E.indexOf(q.inputSource);if(J===-1)return;const vt=w[J];vt!==void 0&&(vt.update(q.inputSource,q.frame,l||o),vt.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<w.length;q++){const J=E[q];J!==null&&(E[q]=null,w[q].disconnect(J))}F=null,B=null,g.reset();for(const q in p)delete p[q];t.setRenderTarget(y),f=null,u=null,d=null,s=null,M=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,zt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?gr:mr,zt=_.stencil?pr:Gi);const qt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mn(u.textureWidth,u.textureHeight,{format:Je,type:sn,depthTexture:new Jc(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Je,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(q){for(let J=0;J<q.removed.length;J++){const vt=q.removed[J],zt=E.indexOf(vt);zt>=0&&(E[zt]=null,w[zt].disconnect(vt))}for(let J=0;J<q.added.length;J++){const vt=q.added[J];let zt=E.indexOf(vt);if(zt===-1){for(let qt=0;qt<w.length;qt++)if(qt>=E.length){E.push(vt),zt=qt;break}else if(E[qt]===null){E[qt]=vt,zt=qt;break}if(zt===-1)break}const _t=w[zt];_t&&_t.connect(vt)}}const X=new L,ot=new L;function rt(q,J,vt){X.setFromMatrixPosition(J.matrixWorld),ot.setFromMatrixPosition(vt.matrixWorld);const zt=X.distanceTo(ot),_t=J.projectionMatrix.elements,qt=vt.projectionMatrix.elements,ge=_t[14]/(_t[10]-1),D=_t[14]/(_t[10]+1),_e=(_t[9]+1)/_t[5],Gt=(_t[9]-1)/_t[5],Bt=(_t[8]-1)/_t[0],Mt=(qt[8]+1)/qt[0],ne=ge*Bt,ut=ge*Mt,Nt=zt/(-Bt+Mt),Pe=Nt*-Bt;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Pe),q.translateZ(Nt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),_t[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ce=ge+Nt,P=D+Nt,S=ne-Pe,k=ut+(zt-Pe),$=_e*D/P*Ce,tt=Gt*D/P*Ce;q.projectionMatrix.makePerspective(S,k,$,tt,Ce,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Ct(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,vt=q.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),I.near=b.near=x.near=J,I.far=b.far=x.far=vt,(F!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=q.layers.mask|6,x.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;const zt=q.parent,_t=I.cameras;Ct(I,zt);for(let qt=0;qt<_t.length;qt++)Ct(_t[qt],zt);_t.length===2?rt(I,x,b):I.projectionMatrix.copy(x.projectionMatrix),Kt(q,I,zt)};function Kt(q,J,vt){vt===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(vt.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ec*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(q){return p[q]};let he=null;function Ot(q,J){if(h=J.getViewerPose(l||o),m=J,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let zt=!1;vt.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let D=0;D<vt.length;D++){const _e=vt[D];let Gt=null;if(f!==null)Gt=f.getViewport(_e);else{const Mt=d.getViewSubImage(u,_e);Gt=Mt.viewport,D===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let Bt=R[D];Bt===void 0&&(Bt=new cn,Bt.layers.enable(D),Bt.viewport=new Ee,R[D]=Bt),Bt.matrix.fromArray(_e.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(_e.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),D===0&&(I.matrix.copy(Bt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(Bt)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const D=d.getDepthInformation(vt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let D=0;D<vt.length;D++){const _e=vt[D].camera;if(_e){let Gt=p[_e];Gt||(Gt=new zu,p[_e]=Gt);const Bt=d.getCameraImage(_e);Gt.sourceTexture=Bt}}}}for(let vt=0;vt<w.length;vt++){const zt=E[vt],_t=w[vt];zt!==null&&_t!==void 0&&_t.update(zt,J,l||o)}he&&he(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const $t=new Wu;$t.setAnimationLoop(Ot),this.setAnimationLoop=function(q){he=q},this.dispose=function(){}}}const Pi=new tn,Lv=new ve;function Dv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Pu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,Pi.copy(M),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(Pi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const M=y.program;n.uniformBlockBinding(_,M)}function l(_,y){let M=s[_.id];M===void 0&&(m(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));const w=y.program;n.updateUBOMapping(_,w);const E=t.render.frame;r[_.id]!==E&&(u(_),r[_.id]=E)}function h(_){const y=d();_.__bindingPointIndex=y;const M=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=M.length;E<A;E++){const C=Array.isArray(M[E])?M[E]:[M[E]];for(let x=0,b=C.length;x<b;x++){const R=C[x];if(f(R,E,x,w)===!0){const I=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let H=0;H<F.length;H++){const V=F[H],Y=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,I+B,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,M,w){const E=_.value,A=y+"_"+M;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{const C=w[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return w[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(_){const y=_.uniforms;let M=0;const w=16;for(let A=0,C=y.length;A<C;A++){const x=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,R=x.length;b<R;b++){const I=x[b],F=Array.isArray(I.value)?I.value:[I.value];for(let B=0,H=F.length;B<H;B++){const V=F[B],Y=v(V),X=M%w,ot=X%Y.boundary,rt=X+ot;M+=ot,rt!==0&&w-rt<Y.storage&&(M+=w-rt),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=Y.storage}}}const E=M%w;return E>0&&(M+=w-E),_.__size=M,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class zv{constructor(t={}){const{canvas:e=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let w=!1;this._outputColorSpace=xn;let E=0,A=0,C=null,x=-1,b=null;const R=new Ee,I=new Ee;let F=null;const B=new pe(0);let H=0,V=e.width,Y=e.height,X=1,ot=null,rt=null;const Ct=new Ee(0,0,V,Y),Kt=new Ee(0,0,V,Y);let he=!1;const Ot=new Iu;let $t=!1,q=!1;const J=new ve,vt=new L,zt=new Ee,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function ge(){return C===null?X:1}let D=n;function _e(T,U){return e.getContext(T,U)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",et,!1),D===null){const U="webgl2";if(D=_e(U,T),D===null)throw _e(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Gt,Bt,Mt,ne,ut,Nt,Pe,Ce,P,S,k,$,tt,j,It,ct,At,Pt,st,mt,Ft,at,dt,Wt;function z(){Gt=new Wg(D),Gt.init(),at=new Tv(D,Gt),Bt=new Ng(D,Gt,t,at),Mt=new Sv(D,Gt),Bt.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),ne=new Yg(D),ut=new uv,Nt=new Ev(D,Gt,Mt,ut,Bt,at,ne),Pe=new Og(M),Ce=new Gg(M),P=new Qp(D),dt=new Ug(D,P),S=new Xg(D,P,ne,dt),k=new $g(D,S,P,ne),st=new Kg(D,Bt,Nt),ct=new kg(ut),$=new hv(M,Pe,Ce,Gt,Bt,dt,ct),tt=new Dv(M,ut),j=new fv,It=new _v(Gt),Pt=new zg(M,Pe,Ce,Mt,k,f,c),At=new bv(M,k,Bt),Wt=new Iv(D,ne,Bt,Mt),mt=new Fg(D,Gt,ne),Ft=new qg(D,Gt,ne),ne.programs=$.programs,M.capabilities=Bt,M.extensions=Gt,M.properties=ut,M.renderLists=j,M.shadowMap=At,M.state=Mt,M.info=ne}z();const nt=new Pv(M,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(V,Y,!1))},this.getSize=function(T){return T.set(V,Y)},this.setSize=function(T,U,G=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,Y=U,e.width=Math.floor(T*X),e.height=Math.floor(U*X),G===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(V*X,Y*X).floor()},this.setDrawingBufferSize=function(T,U,G){V=T,Y=U,X=G,e.width=Math.floor(T*G),e.height=Math.floor(U*G),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,U,G,W){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,U,G,W),Mt.viewport(R.copy(Ct).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,U,G,W){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,U,G,W),Mt.scissor(I.copy(Kt).multiplyScalar(X).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){Mt.setScissorTest(he=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){rt=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,G=!0){let W=0;if(T){let N=!1;if(C!==null){const it=C.texture.format;N=it===Kc||it===Yc||it===qc}if(N){const it=C.texture.type,ft=it===sn||it===Gi||it===fr||it===pr||it===Gc||it===Wc,St=Pt.getClearColor(),O=Pt.getClearAlpha(),Q=St.r,ht=St.g,K=St.b;ft?(m[0]=Q,m[1]=ht,m[2]=K,m[3]=O,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=Q,v[1]=ht,v[2]=K,v[3]=O,D.clearBufferiv(D.COLOR,0,v))}else W|=D.COLOR_BUFFER_BIT}U&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Pt.dispose(),j.dispose(),It.dispose(),ut.dispose(),Pe.dispose(),Ce.dispose(),k.dispose(),dt.dispose(),Wt.dispose(),$.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ne),nt.removeEventListener("sessionend",yi),rn.stop()};function lt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=ne.autoReset,U=At.enabled,G=At.autoUpdate,W=At.needsUpdate,N=At.type;z(),ne.autoReset=T,At.enabled=U,At.autoUpdate=G,At.needsUpdate=W,At.type=N}function et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Z(T){const U=T.target;U.removeEventListener("dispose",Z),wt(U)}function wt(T){Vt(T),ut.remove(T)}function Vt(T){const U=ut.get(T).programs;U!==void 0&&(U.forEach(function(G){$.releaseProgram(G)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,G,W,N,it){U===null&&(U=_t);const ft=N.isMesh&&N.matrixWorld.determinant()<0,St=wi(T,U,G,W,N);Mt.setMaterial(W,ft);let O=G.index,Q=1;if(W.wireframe===!0){if(O=S.getWireframeAttribute(G),O===void 0)return;Q=2}const ht=G.drawRange,K=G.attributes.position;let Et=ht.start*Q,ae=(ht.start+ht.count)*Q;it!==null&&(Et=Math.max(Et,it.start*Q),ae=Math.min(ae,(it.start+it.count)*Q)),O!==null?(Et=Math.max(Et,0),ae=Math.min(ae,O.count)):K!=null&&(Et=Math.max(Et,0),ae=Math.min(ae,K.count));const Xt=ae-Et;if(Xt<0||Xt===1/0)return;dt.setup(N,W,St,G,O);let ee,te=mt;if(O!==null&&(ee=P.get(O),te=Ft,te.setIndex(ee)),N.isMesh)W.wireframe===!0?(Mt.setLineWidth(W.wireframeLinewidth*ge()),te.setMode(D.LINES)):te.setMode(D.TRIANGLES);else if(N.isLine){let Rt=W.linewidth;Rt===void 0&&(Rt=1),Mt.setLineWidth(Rt*ge()),N.isLineSegments?te.setMode(D.LINES):N.isLineLoop?te.setMode(D.LINE_LOOP):te.setMode(D.LINE_STRIP)}else N.isPoints?te.setMode(D.POINTS):N.isSprite&&te.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))te.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Rt=N._multiDrawStarts,Lt=N._multiDrawCounts,bt=N._multiDrawCount,Me=O?P.get(O).bytesPerElement:1,fe=ut.get(W).currentProgram.getUniforms();for(let gt=0;gt<bt;gt++)fe.setValue(D,"_gl_DrawID",gt),te.render(Rt[gt]/Me,Lt[gt])}else if(N.isInstancedMesh)te.renderInstances(Et,Xt,N.count);else if(G.isInstancedBufferGeometry){const Rt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Lt=Math.min(G.instanceCount,Rt);te.renderInstances(Et,Xt,Lt)}else te.render(Et,Xt)};function xe(T,U,G){T.transparent===!0&&T.side===ln&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,Ji(T,U,G),T.side=vi,T.needsUpdate=!0,Ji(T,U,G),T.side=ln):Ji(T,U,G)}this.compile=function(T,U,G=null){G===null&&(G=T),p=It.get(G),p.init(U),y.push(p),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==G&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const it=N.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){const St=it[ft];xe(St,G,N),W.add(St)}else xe(it,G,N),W.add(it)}),p=y.pop(),W},this.compileAsync=function(T,U,G=null){const W=this.compile(T,U,G);return new Promise(N=>{function it(){if(W.forEach(function(ft){ut.get(ft).currentProgram.isReady()&&W.delete(ft)}),W.size===0){N(T);return}setTimeout(it,10)}Gt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let le=null;function mn(T){le&&le(T)}function Ne(){rn.stop()}function yi(){rn.start()}const rn=new Wu;rn.setAnimationLoop(mn),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(T){le=T,nt.setAnimationLoop(T),T===null?rn.stop():rn.start()},nt.addEventListener("sessionstart",Ne),nt.addEventListener("sessionend",yi),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,U,C),p=It.get(T,y.length),p.init(U),y.push(p),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ot.setFromProjectionMatrix(J,Nn,U.reversedDepth),q=this.localClippingEnabled,$t=ct.init(this.clippingPlanes,q),g=j.get(T,_.length),g.init(),_.push(g),nt.enabled===!0&&nt.isPresenting===!0){const it=M.xr.getDepthSensingMesh();it!==null&&$i(it,U,-1/0,M.sortObjects)}$i(T,U,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ot,rt),qt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,qt&&Pt.addToRenderList(g,T),this.info.render.frame++,$t===!0&&ct.beginShadows();const G=p.state.shadowsArray;At.render(G,T,U),$t===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){const it=U.cameras;if(N.length>0)for(let ft=0,St=it.length;ft<St;ft++){const O=it[ft];Os(W,N,T,O)}qt&&Pt.render(T);for(let ft=0,St=it.length;ft<St;ft++){const O=it[ft];ji(g,T,O,O.viewport)}}else N.length>0&&Os(W,N,T,U),qt&&Pt.render(T),ji(g,T,U);C!==null&&A===0&&(Nt.updateMultisampleRenderTarget(C),Nt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(M,T,U),dt.resetDefaultState(),x=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],$t===!0&&ct.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function $i(T,U,G,W){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ot.intersectsSprite(T)){W&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);const ft=k.update(T),St=T.material;St.visible&&g.push(T,ft,St,G,zt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ot.intersectsObject(T))){const ft=k.update(T),St=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),zt.copy(ft.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(J)),Array.isArray(St)){const O=ft.groups;for(let Q=0,ht=O.length;Q<ht;Q++){const K=O[Q],Et=St[K.materialIndex];Et&&Et.visible&&g.push(T,ft,Et,G,zt.z,K)}}else St.visible&&g.push(T,ft,St,G,zt.z,null)}}const it=T.children;for(let ft=0,St=it.length;ft<St;ft++)$i(it[ft],U,G,W)}function ji(T,U,G,W){const N=T.opaque,it=T.transmissive,ft=T.transparent;p.setupLightsView(G),$t===!0&&ct.setGlobalState(M.clippingPlanes,G),W&&Mt.viewport(R.copy(W)),N.length>0&&bi(N,U,G),it.length>0&&bi(it,U,G),ft.length>0&&bi(ft,U,G),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Os(T,U,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Mn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?_i:sn,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const it=p.state.transmissionRenderTarget[W.id],ft=W.viewport||R;it.setSize(ft.z*M.transmissionResolutionScale,ft.w*M.transmissionResolutionScale);const St=M.getRenderTarget(),O=M.getActiveCubeFace(),Q=M.getActiveMipmapLevel();M.setRenderTarget(it),M.getClearColor(B),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),qt&&Pt.render(G);const ht=M.toneMapping;M.toneMapping=fi;const K=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),$t===!0&&ct.setGlobalState(M.clippingPlanes,W),bi(T,G,W),Nt.updateMultisampleRenderTarget(it),Nt.updateRenderTargetMipmap(it),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ae=0,Xt=U.length;ae<Xt;ae++){const ee=U[ae],te=ee.object,Rt=ee.geometry,Lt=ee.material,bt=ee.group;if(Lt.side===ln&&te.layers.test(W.layers)){const Me=Lt.side;Lt.side=Qe,Lt.needsUpdate=!0,Zi(te,G,W,Rt,Lt,bt),Lt.side=Me,Lt.needsUpdate=!0,Et=!0}}Et===!0&&(Nt.updateMultisampleRenderTarget(it),Nt.updateRenderTargetMipmap(it))}M.setRenderTarget(St,O,Q),M.setClearColor(B,H),K!==void 0&&(W.viewport=K),M.toneMapping=ht}function bi(T,U,G){const W=U.isScene===!0?U.overrideMaterial:null;for(let N=0,it=T.length;N<it;N++){const ft=T[N],St=ft.object,O=ft.geometry,Q=ft.group;let ht=ft.material;ht.allowOverride===!0&&W!==null&&(ht=W),St.layers.test(G.layers)&&Zi(St,U,G,O,ht,Q)}}function Zi(T,U,G,W,N,it){T.onBeforeRender(M,U,G,W,N,it),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(M,U,G,W,T,it),N.transparent===!0&&N.side===ln&&N.forceSinglePass===!1?(N.side=Qe,N.needsUpdate=!0,M.renderBufferDirect(G,U,W,N,T,it),N.side=vi,N.needsUpdate=!0,M.renderBufferDirect(G,U,W,N,T,it),N.side=ln):M.renderBufferDirect(G,U,W,N,T,it),T.onAfterRender(M,U,G,W,N,it)}function Ji(T,U,G){U.isScene!==!0&&(U=_t);const W=ut.get(T),N=p.state.lights,it=p.state.shadowsArray,ft=N.state.version,St=$.getParameters(T,N.state,it,U,G),O=$.getProgramCacheKey(St);let Q=W.programs;W.environment=T.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(T.isMeshStandardMaterial?Ce:Pe).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Q===void 0&&(T.addEventListener("dispose",Z),Q=new Map,W.programs=Q);let ht=Q.get(O);if(ht!==void 0){if(W.currentProgram===ht&&W.lightsStateVersion===ft)return Bs(T,St),ht}else St.uniforms=$.getUniforms(T),T.onBeforeCompile(St,M),ht=$.acquireProgram(St,O),Q.set(O,ht),W.uniforms=St.uniforms;const K=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(K.clippingPlanes=ct.uniform),Bs(T,St),W.needsLights=Ar(T),W.lightsStateVersion=ft,W.needsLights&&(K.ambientLightColor.value=N.state.ambient,K.lightProbe.value=N.state.probe,K.directionalLights.value=N.state.directional,K.directionalLightShadows.value=N.state.directionalShadow,K.spotLights.value=N.state.spot,K.spotLightShadows.value=N.state.spotShadow,K.rectAreaLights.value=N.state.rectArea,K.ltc_1.value=N.state.rectAreaLTC1,K.ltc_2.value=N.state.rectAreaLTC2,K.pointLights.value=N.state.point,K.pointLightShadows.value=N.state.pointShadow,K.hemisphereLights.value=N.state.hemi,K.directionalShadowMap.value=N.state.directionalShadowMap,K.directionalShadowMatrix.value=N.state.directionalShadowMatrix,K.spotShadowMap.value=N.state.spotShadowMap,K.spotLightMatrix.value=N.state.spotLightMatrix,K.spotLightMap.value=N.state.spotLightMap,K.pointShadowMap.value=N.state.pointShadowMap,K.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=ht,W.uniformsList=null,ht}function Bn(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=_o.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Bs(T,U){const G=ut.get(T);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function wi(T,U,G,W,N){U.isScene!==!0&&(U=_t),Nt.resetTextureUnits();const it=U.fog,ft=W.isMeshStandardMaterial?U.environment:null,St=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Cs,O=(W.isMeshStandardMaterial?Ce:Pe).get(W.envMap||ft),Q=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ht=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),K=!!G.morphAttributes.position,Et=!!G.morphAttributes.normal,ae=!!G.morphAttributes.color;let Xt=fi;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Xt=M.toneMapping);const ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=ee!==void 0?ee.length:0,Rt=ut.get(W),Lt=p.state.lights;if($t===!0&&(q===!0||T!==b)){const Be=T===b&&W.id===x;ct.setState(W,T,Be)}let bt=!1;W.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Lt.state.version||Rt.outputColorSpace!==St||N.isBatchedMesh&&Rt.batching===!1||!N.isBatchedMesh&&Rt.batching===!0||N.isBatchedMesh&&Rt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Rt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Rt.instancing===!1||!N.isInstancedMesh&&Rt.instancing===!0||N.isSkinnedMesh&&Rt.skinning===!1||!N.isSkinnedMesh&&Rt.skinning===!0||N.isInstancedMesh&&Rt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Rt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Rt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Rt.instancingMorph===!1&&N.morphTexture!==null||Rt.envMap!==O||W.fog===!0&&Rt.fog!==it||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==ct.numPlanes||Rt.numIntersection!==ct.numIntersection)||Rt.vertexAlphas!==Q||Rt.vertexTangents!==ht||Rt.morphTargets!==K||Rt.morphNormals!==Et||Rt.morphColors!==ae||Rt.toneMapping!==Xt||Rt.morphTargetsCount!==te)&&(bt=!0):(bt=!0,Rt.__version=W.version);let Me=Rt.currentProgram;bt===!0&&(Me=Ji(W,U,N));let fe=!1,gt=!1,ie=!1;const Ht=Me.getUniforms(),Ie=Rt.uniforms;if(Mt.useProgram(Me.program)&&(fe=!0,gt=!0,ie=!0),W.id!==x&&(x=W.id,gt=!0),fe||b!==T){Mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ht.setValue(D,"projectionMatrix",T.projectionMatrix),Ht.setValue(D,"viewMatrix",T.matrixWorldInverse);const on=Ht.map.cameraPosition;on!==void 0&&on.setValue(D,vt.setFromMatrixPosition(T.matrixWorld)),Bt.logarithmicDepthBuffer&&Ht.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ht.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,gt=!0,ie=!0)}if(N.isSkinnedMesh){Ht.setOptional(D,N,"bindMatrix"),Ht.setOptional(D,N,"bindMatrixInverse");const Be=N.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ht.setValue(D,"boneTexture",Be.boneTexture,Nt))}N.isBatchedMesh&&(Ht.setOptional(D,N,"batchingTexture"),Ht.setValue(D,"batchingTexture",N._matricesTexture,Nt),Ht.setOptional(D,N,"batchingIdTexture"),Ht.setValue(D,"batchingIdTexture",N._indirectTexture,Nt),Ht.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&Ht.setValue(D,"batchingColorTexture",N._colorsTexture,Nt));const Ye=G.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&st.update(N,G,Me),(gt||Rt.receiveShadow!==N.receiveShadow)&&(Rt.receiveShadow=N.receiveShadow,Ht.setValue(D,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ie.envMap.value=O,Ie.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(Ie.envMapIntensity.value=U.environmentIntensity),gt&&(Ht.setValue(D,"toneMappingExposure",M.toneMappingExposure),Rt.needsLights&&Hs(Ie,ie),it&&W.fog===!0&&tt.refreshFogUniforms(Ie,it),tt.refreshMaterialUniforms(Ie,W,X,Y,p.state.transmissionRenderTarget[T.id]),_o.upload(D,Bn(Rt),Ie,Nt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_o.upload(D,Bn(Rt),Ie,Nt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ht.setValue(D,"center",N.center),Ht.setValue(D,"modelViewMatrix",N.modelViewMatrix),Ht.setValue(D,"normalMatrix",N.normalMatrix),Ht.setValue(D,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Be=W.uniformsGroups;for(let on=0,Uo=Be.length;on<Uo;on++){const Si=Be[on];Wt.update(Si,Me),Wt.bind(Si,Me)}}return Me}function Hs(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Ar(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,U,G){const W=ut.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ut.get(T.texture).__webglTexture=U,ut.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const G=ut.get(T);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0};const Rr=D.createFramebuffer();this.setRenderTarget=function(T,U=0,G=0){C=T,E=U,A=G;let W=!0,N=null,it=!1,ft=!1;if(T){const O=ut.get(T);if(O.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(O.__webglFramebuffer===void 0)Nt.setupRenderTarget(T);else if(O.__hasExternalTextures)Nt.rebindTextures(T,ut.get(T.texture).__webglTexture,ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const K=T.depthTexture;if(O.__boundDepthTexture!==K){if(K!==null&&ut.has(K)&&(T.width!==K.image.width||T.height!==K.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(T)}}const Q=T.texture;(Q.isData3DTexture||Q.isDataArrayTexture||Q.isCompressedArrayTexture)&&(ft=!0);const ht=ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ht[U])?N=ht[U][G]:N=ht[U],it=!0):T.samples>0&&Nt.useMultisampledRTT(T)===!1?N=ut.get(T).__webglMultisampledFramebuffer:Array.isArray(ht)?N=ht[G]:N=ht,R.copy(T.viewport),I.copy(T.scissor),F=T.scissorTest}else R.copy(Ct).multiplyScalar(X).floor(),I.copy(Kt).multiplyScalar(X).floor(),F=he;if(G!==0&&(N=Rr),Mt.bindFramebuffer(D.FRAMEBUFFER,N)&&W&&Mt.drawBuffers(T,N),Mt.viewport(R),Mt.scissor(I),Mt.setScissorTest(F),it){const O=ut.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,O.__webglTexture,G)}else if(ft){const O=U;for(let Q=0;Q<T.textures.length;Q++){const ht=ut.get(T.textures[Q]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Q,ht.__webglTexture,G,O)}}else if(T!==null&&G!==0){const O=ut.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,O.__webglTexture,G)}x=-1},this.readRenderTargetPixels=function(T,U,G,W,N,it,ft,St=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O=ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(O=O[ft]),O){Mt.bindFramebuffer(D.FRAMEBUFFER,O);try{const Q=T.textures[St],ht=Q.format,K=Q.type;if(!Bt.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(K)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-W&&G>=0&&G<=T.height-N&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(U,G,W,N,at.convert(ht),at.convert(K),it))}finally{const Q=C!==null?ut.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,Q)}}},this.readRenderTargetPixelsAsync=async function(T,U,G,W,N,it,ft,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O=ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(O=O[ft]),O)if(U>=0&&U<=T.width-W&&G>=0&&G<=T.height-N){Mt.bindFramebuffer(D.FRAMEBUFFER,O);const Q=T.textures[St],ht=Q.format,K=Q.type;if(!Bt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(K))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(U,G,W,N,at.convert(ht),at.convert(K),0);const ae=C!==null?ut.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,ae);const Xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await zf(D,Xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(Et),D.deleteSync(Xt),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,G=0){const W=Math.pow(2,-G),N=Math.floor(T.image.width*W),it=Math.floor(T.image.height*W),ft=U!==null?U.x:0,St=U!==null?U.y:0;Nt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ft,St,N,it),Mt.unbindTexture()};const Cr=D.createFramebuffer(),Pr=D.createFramebuffer();this.copyTextureToTexture=function(T,U,G=null,W=null,N=0,it=null){it===null&&(N!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=N,N=0):it=0);let ft,St,O,Q,ht,K,Et,ae,Xt;const ee=T.isCompressedTexture?T.mipmaps[it]:T.image;if(G!==null)ft=G.max.x-G.min.x,St=G.max.y-G.min.y,O=G.isBox3?G.max.z-G.min.z:1,Q=G.min.x,ht=G.min.y,K=G.isBox3?G.min.z:0;else{const Ye=Math.pow(2,-N);ft=Math.floor(ee.width*Ye),St=Math.floor(ee.height*Ye),T.isDataArrayTexture?O=ee.depth:T.isData3DTexture?O=Math.floor(ee.depth*Ye):O=1,Q=0,ht=0,K=0}W!==null?(Et=W.x,ae=W.y,Xt=W.z):(Et=0,ae=0,Xt=0);const te=at.convert(U.format),Rt=at.convert(U.type);let Lt;U.isData3DTexture?(Nt.setTexture3D(U,0),Lt=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Nt.setTexture2DArray(U,0),Lt=D.TEXTURE_2D_ARRAY):(Nt.setTexture2D(U,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const bt=D.getParameter(D.UNPACK_ROW_LENGTH),Me=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fe=D.getParameter(D.UNPACK_SKIP_PIXELS),gt=D.getParameter(D.UNPACK_SKIP_ROWS),ie=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Q),D.pixelStorei(D.UNPACK_SKIP_ROWS,ht),D.pixelStorei(D.UNPACK_SKIP_IMAGES,K);const Ht=T.isDataArrayTexture||T.isData3DTexture,Ie=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const Ye=ut.get(T),Be=ut.get(U),on=ut.get(Ye.__renderTarget),Uo=ut.get(Be.__renderTarget);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Uo.__webglFramebuffer);for(let Si=0;Si<O;Si++)Ht&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ut.get(T).__webglTexture,N,K+Si),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ut.get(U).__webglTexture,it,Xt+Si)),D.blitFramebuffer(Q,ht,ft,St,Et,ae,ft,St,D.DEPTH_BUFFER_BIT,D.NEAREST);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||T.isRenderTargetTexture||ut.has(T)){const Ye=ut.get(T),Be=ut.get(U);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,Cr),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pr);for(let on=0;on<O;on++)Ht?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,N,K+on):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,N),Ie?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,it,Xt+on):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,it),N!==0?D.blitFramebuffer(Q,ht,ft,St,Et,ae,ft,St,D.COLOR_BUFFER_BIT,D.NEAREST):Ie?D.copyTexSubImage3D(Lt,it,Et,ae,Xt+on,Q,ht,ft,St):D.copyTexSubImage2D(Lt,it,Et,ae,Q,ht,ft,St);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ie?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Lt,it,Et,ae,Xt,ft,St,O,te,Rt,ee.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,it,Et,ae,Xt,ft,St,O,te,ee.data):D.texSubImage3D(Lt,it,Et,ae,Xt,ft,St,O,te,Rt,ee):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,Et,ae,ft,St,te,Rt,ee.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,Et,ae,ee.width,ee.height,te,ee.data):D.texSubImage2D(D.TEXTURE_2D,it,Et,ae,ft,St,te,Rt,ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,bt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ie),it===0&&U.generateMipmaps&&D.generateMipmap(Lt),Mt.unbindTexture()},this.initRenderTarget=function(T){ut.get(T).__webglFramebuffer===void 0&&Nt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Nt.setTextureCube(T,0):T.isData3DTexture?Nt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Nt.setTexture2DArray(T,0):Nt.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Mt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Qt=Math.PI*2,ce=(i,t,e)=>Math.max(t,Math.min(e,i)),Le=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),xt=(i,t,e)=>{const n=ce((e-i)/(t-i),0,1);return n*n*(3-2*n)};function nn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class Uv{context;master;sub;subs=[];dry;rumble;rain;gust;wash;hiss;undertow;distant;calls=[];below;motor;bow;stern;sky;right=new L;offset=new L;harmonics=[];rand=nn(952);lastImpact=-2;constructor(){const t=this.context=new AudioContext({latencyHint:"interactive"});t.state==="running"&&t.suspend(),this.master=t.createGain();const e=t.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=10,e.ratio.value=4,e.attack.value=.003,e.release.value=.36,this.master.gain.value=0,this.master.connect(e).connect(t.destination),this.sub=t.createGain(),this.sub.gain.value=0,this.sub.connect(this.master);for(const[n,s]of[[36,1],[54,.35]]){const r=t.createOscillator(),o=t.createGain();r.frequency.value=n,o.gain.value=s,r.connect(o).connect(this.sub),this.subs.push(r)}this.bow=t.createStereoPanner(),this.stern=t.createStereoPanner(),this.sky=t.createStereoPanner(),this.below=t.createStereoPanner();for(const n of[this.bow,this.stern,this.sky,this.below])n.connect(this.master);this.dry=t.createBuffer(2,t.sampleRate*6,t.sampleRate),this.rumble=t.createBuffer(2,t.sampleRate*6,t.sampleRate);for(let n=0;n<2;n++){const s=this.dry.getChannelData(n),r=this.rumble.getChannelData(n);let o=0;for(let c=0;c<s.length;c++)s[c]=this.rand()*2-1,o=o*.988+s[c]*.069,r[c]=o;const a=r[r.length-1]-r[0];for(let c=0;c<256;c++)r[c]+=a*(1-c/256)**2}this.rain=this.noise(this.dry,4210,"bandpass",.52),this.gust=this.noise(this.rumble,340,"bandpass",1.08),this.wash=this.noise(this.rumble,114,"lowpass",.7,this.stern),this.hiss=this.noise(this.dry,1170,"bandpass",.82,this.bow),this.undertow=this.noise(this.rumble,77,"lowpass",1.14),this.distant=t.createGain(),this.distant.gain.value=0,this.distant.connect(this.below);for(const n of[1,.51,.14]){const s=t.createOscillator(),r=t.createGain();r.gain.value=n,s.connect(r).connect(this.distant),this.calls.push(s)}this.motor=t.createGain(),this.motor.gain.value=0,this.motor.connect(this.stern);for(const n of[.3,.22,.11,.067,.039]){const s=t.createOscillator(),r=t.createGain();s.frequency.value=48,r.gain.value=n,s.connect(r).connect(this.motor),this.harmonics.push(s)}}start(){for(const t of[this.rain,this.gust,this.wash,this.hiss,this.undertow])t.source.start(0,this.rand()*5);for(const t of this.harmonics)t.start();for(const t of this.subs)t.start();for(const t of this.calls)t.start()}noise(t,e,n,s,r=this.master){const o=this.context,a=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();return l.gain.value=0,c.type=n,c.frequency.value=e,c.Q.value=s,a.buffer=t,a.loop=!0,a.connect(c).connect(l).connect(r),{filter:c,gain:l,source:a}}hit(t,e,n,s,r=!1,o=this.sky){const{source:a,filter:c,gain:l}=this.noise(r?this.dry:this.rumble,n,"lowpass",1.1,o),h=t+Math.min(.102,s*.053);l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(e,h),l.gain.exponentialRampToValueAtTime(1e-4,t+s),c.frequency.setValueAtTime(n,h),c.frequency.exponentialRampToValueAtTime(n*.41,t+s),a.playbackRate.value=.77+this.rand()*.31,a.start(t,this.rand()*5),a.stop(t+s+.1),a.onended=()=>{a.disconnect(),c.disconnect(),l.disconnect()}}wind=1;rainLevel=1;cinema=null;update(t,e,n,s,r,o,a,c){const l=this.context.currentTime,h=r.position,d=this.right.set(1,0,0).applyQuaternion(r.quaternion),u=this.offset,{whale:f,rumble:m}=a,v=c>0,g=this.cinema;if(this.sub.gain.setTargetAtTime(g?.6*g.sub:0,l,.5),this.undertow.gain.gain.setTargetAtTime(Math.max(.79*c+.64*m,g?1.1*g.rumble:0),l,.16),this.undertow.filter.frequency.setTargetAtTime(v?64:74+m*98,l,.21),f.visibility>0){u.copy(f.center).sub(h),this.below.pan.setTargetAtTime(u.normalize().dot(d)*.84,l,.19);const I=t%17.3,F=77-26*xt(3.2,9.7,I)+3.6*Math.sin(1.1*I)+.61*Math.sin(11.1*I),B=xt(1.9,4.7,I)*(1-xt(6.4,11.2,I));for(const[H,V]of this.calls.entries())V.frequency.setTargetAtTime(F*(H+1)+H*.84,l,.093);this.distant.gain.setTargetAtTime(.059*B*f.visibility,l,.29)}else this.distant.gain.setTargetAtTime(0,l,.13);e.local(u,0,.85,-5.4).sub(h);const p=ce(32/(10+u.length()),.39,1.54);this.bow.pan.setTargetAtTime(ce(u.normalize().dot(d)*1.72,-.81,.81),l,.081),e.local(u,0,.35,4.7).sub(h);const _=ce(25/(9+u.length()),.3,1.54);this.stern.pan.setTargetAtTime(ce(u.normalize().dot(d)*1.72,-.81,.81),l,.081),s&&this.sky.pan.setTargetAtTime(u.copy(o).sub(h).normalize().dot(d)*.65,l,.015);const y=xt(0,12,Math.abs(e.speed)),M=Math.abs(e.throttle),w=e.impact,E=ce(.08*Math.abs(e.heaveVelocity),0,1),A=(.48+.21*n+.15*Math.sin(t*.77)+.09*Math.sin(t*1.91)+.09*E+.54*m)*this.wind;this.rain.gain.gain.setTargetAtTime((.059+.075*A)*this.rainLevel,l,.26),this.gust.gain.gain.setTargetAtTime(.18+.25*A,l,.44),this.gust.filter.frequency.setTargetAtTime(132+487*A,l,.39),this.wash.gain.gain.setTargetAtTime((.24+.27*E+.29*w)*_,l,.157),this.hiss.gain.gain.setTargetAtTime((.041+.226*w+.11*y*e.bowContact)*p,l,.095),this.hiss.filter.frequency.setTargetAtTime(980+1221*w+y*414,l,.095);const C=e.stage.list[0].sound,b=(31+(e.rpm-650)/5750*34+y*5+Math.sin(t*9)*(.34+C.growl*1.8))*C.pitch,R=Math.sqrt(e.stage.list.length);this.motor.gain.setTargetAtTime((.052+y*.052+M*.058)*_*(.8+.2*R),l,.21);for(let I=0;I<this.harmonics.length;I++)this.harmonics[I].frequency.setTargetAtTime(b*(I+1)+I*.263,l,.28);if(e.slam>.265&&t-this.lastImpact>.51&&(this.lastImpact=t,this.hit(l,.64*e.slam*p,155,1.18,!1,this.bow),this.hit(l+.032,.47*e.slam*p,2461,1.98,!0,this.bow)),s){this.hit(l,1.31,190,2.1),this.hit(l+.048,.48,1147,1.46,!0);for(let I=0;I<10;I++)this.hit(l+.16+I*.297+this.rand()*.17,(1-I*.075)*1.38,59+this.rand()*62,2.17+this.rand()*3.8)}}fade(t){const e=this.context.currentTime;this.master.gain.setTargetAtTime(t?.56:0,e,t?.175:.055)}}class Fv{mix;started=!1;running=!1;muted=!1;paused=!1;nextThunder=1/0;cinema=null;constructor(){this.prepare()}prepare(){if(window.AudioContext)try{this.mix??=new Uv}catch{}}unlock(){this.muted||(this.mix||this.prepare(),this.mix&&(this.started||(this.mix.start(),this.started=!0),this.sync()))}toggle(){return this.muted=!this.muted,this.unlock(),this.sync(),!this.muted}pause(t){this.paused=t,this.sync()}sync(){if(!this.mix||!this.started)return;const t=!this.paused&&!this.muted;t!==this.running&&(this.mix.fade(t),this.running=t),this.paused&&this.mix.context.state==="running"&&this.mix.context.suspend(),!this.paused&&this.mix.context.state!=="running"&&this.mix.context.resume()}update(t,e,n,s,r,o,a,c){s>0&&(this.nextThunder=t+s);const l=t>=this.nextThunder;l&&(this.nextThunder=1/0),this.mix&&(this.mix.wind=this.wind,this.mix.rainLevel=this.rainLevel,this.mix.cinema=this.cinema),this.started&&!this.paused&&this.mix?.update(t,e,n,l,r,o,a,c)}wind=1;rainLevel=1}function Nv(i,t,e){const n=[],s=[],r=[],o=[];function a(u,f,m,v){if(m===0){v.push(f);return}const g=f[0]-u[0],p=f[1]-u[1],_=(t()+t()-1)*.312,y=[(u[0]+f[0])*.5-p*_,(u[1]+f[1])*.5+g*_,(u[2]+f[2])*.5+Math.hypot(g,p)*(t()-.5)*.39];a(u,y,m-1,v),a(y,f,m-1,v)}function c(u,f,m,v,g){const p=[u];a(u,f,v,p);const _=n.length/3;for(let y=0;y<p.length;y++){const M=p[Math.max(0,y-1)],w=p[Math.min(y+1,p.length-1)],E=w[0]-M[0],A=w[1]-M[1],C=y/(p.length-1),x=m*(v>=7?1:1-.68*C),b=(.58+x*1.75)/Math.max(1e-5,Math.hypot(E,A));for(const R of[-1,1])n.push(p[y][0]-R*A*b,p[y][1]+R*E*b,p[y][2]),s.push(R),r.push(x*(.83+t()*.35));if(y>0){const R=_+(y-1)*2;o.push(R,R+1,R+2,R+2,R+1,R+3)}}for(let y=0;y<g;y++){const M=p[Math.floor((.05+t()*.76)*(p.length-1))],w=t()<.5?-1:1,E=Math.hypot(f[1]-u[1],f[0]-u[0])*(.18+t()*.39),A=[M[0]+E*(.19+t()*.97)*w,M[1]-E*t(),M[2]+E*(t()-.5)];c(M,A,m*(.18+.29*t()),Math.max(3,v-2),v>=7?3:0)}}const l=[0,i,0],h=[(-.43+t()*.83)*i,-12,9*t()];c(l,h,e,7,7);for(const u of[-1,1])c(l,[u*i*t()*.81,i*(.63+t()*.72),11],.48,6,3);const d=new Re;return d.setAttribute("position",new oe(n,3)),d.setAttribute("side",new oe(s,1)),d.setAttribute("intensity",new oe(r,1)),d.setIndex(o),d}function kv(i){if(i<0||i>1.6)return 0;const t=.48*xt(0,.031,i)*(1-xt(.043,.115,i)),e=Math.max(0,i-.108),n=Math.exp(-4.25*e)*xt(.089,.117,i),s=.24*xt(.305,.343,i)*Math.exp(-6.83*Math.max(0,i-.343));return t+n+s}class Ov{next=.63;start=-5;random;weather;world;boltLight={value:0};direction=new L;first=!0;strength=1;deepStrike=!1;illuminate=!1;reveal=0;pressure=0;enabled;mesh;constructor(t,e=!0,n=568){this.random=nn(n),this.weather=nn(n^1940555508),this.world=t,this.enabled=e,this.mesh=new Yt(new Re,new Ue({uniforms:{uCurrent:this.boltLight},side:ln,transparent:!0,depthWrite:!1,blending:bo,forceSinglePass:!0,vertexShader:`
        attribute float side, intensity;
        varying float vSide,vPower;
        void main(){
          vSide=side;
          vPower=intensity;
          gl_Position=projectionMatrix * modelViewMatrix *vec4(position,1.);
        }`,fragmentShader:`
        uniform float uCurrent;
        varying float vSide,vPower;
        void main(){
          float glow=.11*exp(-4.*vSide*vSide)+2.43*exp(-50.*vSide*vSide);
          gl_FragColor=vec4(vec3(.735,.815,1.) * glow * uCurrent * vPower,1.);
        }`})),this.mesh.visible=!1,this.mesh.renderOrder=1,this.mesh.frustumCulled=!1}allowed=!0;frenzy=0;update(t,e,n,s=!0){let r=0;const o=this.enabled&&this.allowed;if(o||(this.deepStrike=!1),(!o||!s)&&(this.illuminate=!1),t>=this.next&&o){const l=this.weather,h=this.deepStrike=!this.first&&l()<.156;this.illuminate=h&&s;const d=this.first?-.248:l()*Qt,u=h?180+l()*178:this.first?726:456+l()*519,f=(h?.34:this.first?.17:.145+l()*.193)*u;this.mesh.position.set(n.x+u*Math.sin(d),0,n.z-u*Math.cos(d)),this.mesh.rotation.y=-d,this.mesh.geometry.dispose(),this.mesh.geometry=Nv(f,this.random,u*.00193),this.strength=h?2.24:this.first?.95:.74+l()*.28,this.first=!1,this.start=t,this.next=t+((h?9:5.2)+l()*7.7)*(1-.88*this.frenzy),this.direction.copy(this.mesh.position),this.direction.y=f,r=u/343}const a=t-this.start;this.reveal=this.illuminate?xt(.015,.23,a)*(1-xt(1.8,4.34,a)):0,this.pressure=this.illuminate?xt(0,.35,a)*(1-xt(1.7,5.4,a)):0;const c=o?this.deepStrike?xt(0,.055,a)*Math.exp(-2.94*Math.max(0,a-.105)):kv(a):0;return c>0?this.world.uBolt.value.copy(this.direction).sub(e).normalize():this.world.uBolt.value.copy(this.world.uLight.value),this.mesh.visible=c>.013,this.world.uFlash.value=c*this.strength*1.02,this.boltLight.value=c*12.4,r}}const Cn=`uniform float uTime, uFlash, uStorm, uHaze, uClear, uCloud, uFade, uVortex, uSeaRise, uStars, uDusk;
uniform vec3 uLight, uBolt, uHull, uDeckL, uDeckR, uStern, uCabin;
uniform vec3 uSunColor, uSkyTint, uHorizon, uAmbient;
uniform vec3 uSearch, uForward;
uniform vec4 uAxis;
uniform vec2 uSize;
uniform sampler2D uSky;
const vec3 whiteFlash = vec3(.69, .82, 1.);
const vec3 incandescent = vec3(1., .316, .041);
const vec3 searchColor = vec3(1.,.576,.235);
float sat(float x) { return clamp(x, 0., 1.); }
float sq(float x) { return x*x; }
float fifth(float x) { return x*x*x*x*x; }
// A soft-edged flood mounted above the forward windows. The beam follows
// both pitch and bank. All receivers use the same world-space light.
float searchlight(vec3 pos) {
  vec3 delta = pos-uSearch;
  float t = dot(delta,uForward);
  if (t<.02 || t>44.) return 0.;
  vec3 radial = delta-uForward*t;
  float q = dot(radial,radial) / sq(.235 + t*.187);
  return (exp(-q*1.36)+.084*exp(-q*.177)) * (1.-smoothstep(23.,44.,t))/(1.+.0095*t*t);
}
// Approximate in-scattering at the nearest point between the camera ray
// and the beam. Stop the integration at the first opaque surface.
vec3 beamMist(vec3 ray, float distanceToSurface) {
  vec3 origin = cameraPosition-uSearch;
  float b = dot(ray,uForward);
  float f = dot(origin,uForward);
  float r = dot(origin,ray);
  float denom = max(.001,1.-b*b);
  float axial = clamp((f-b*r)/denom,0.,34.);
  float t = axial*b-r;
  float radius=.19+axial*.17;
  float span=min(7.,radius*inversesqrt(denom));
  if(t < -span || t > distanceToSurface+span) return vec3(0.);
  vec3 delta = origin+ray*t-uForward*axial;
  float column = exp(-1.18*dot(delta,delta)/(radius*radius));
  float fraction = smoothstep(-span,span,distanceToSurface-t)-smoothstep(-span,span,-t);
  float energy = .0075 * span * fraction * (1.+2.8*pow(sat(-b),8.));
  return searchColor * (column*energy*(1.-smoothstep(16.,34.,axial))/(1.+.006*axial*axial));
}
vec2 hullSpace(vec2 world) {
  vec2 off = world - uHull.xz;
  return vec2(dot(off,uAxis.xy),dot(off,vec2(-uAxis.y,uAxis.x)));
}
float glint(vec3 ray, vec3 source, float width) {
  vec3 d = ray-source;
  return exp(-dot(d,d)*width);
}
float lightPath(vec3 ray, vec3 source) {
  return max(0.,dot(normalize(ray.xz + vec2(.0001)),normalize(source.xz)));
}
// Clear-weather sky by direction: horizon colour low, zenith tint high, a
// glow around the sun. Shared by the sky dome, the fog and the reflections.
vec3 clearSky(vec3 ray) {
  float h = sat(ray.y);
  vec3 low = uHorizon;
  if (uDusk > .001) {
    // Sunset: gold and orange around the sun, a pale mauve haze behind us.
    float side = .5 + .5 * dot(normalize(ray.xz + vec2(1e-4)), normalize(uLight.xz + vec2(1e-4)));
    vec3 far_ = mix(uSkyTint, vec3(.60, .60, .57), .6);
    low = mix(low, mix(far_, uHorizon * vec3(1.12, 1.02, .9), side * side * side), uDusk);
  }
  vec3 sky = mix(low, uSkyTint, pow(h, .55 - .12 * uDusk));
  float toSun = sat(dot(ray, uLight));
  sky += uSunColor * (.035 * pow(toSun, 6.) + .12 * pow(toSun, 60.)) * (1. - .6 * h);
  return sky;
}
vec3 mist(vec3 ray) {
  float cloud = pow(lightPath(ray,uLight), 12.);
  vec3 storm = vec3(.036,.06,.096) + cloud * vec3(.089,.117,.158) +
         uFlash * whiteFlash * (.054 + pow(lightPath(ray,uBolt),50.)*.189);
  if (uClear <= 0.) return storm;
  vec3 clearMist = clearSky(vec3(ray.x, max(ray.y, 0.) * .3, ray.z));
  return mix(storm, clearMist, uClear);
}
vec3 air(vec3 color, vec3 ray, float d) {
  // uHaze scales the visibility: 1 is the storm, lower values clear the air.
  return mix(color, mist(ray), 1.-exp(-max(0., d - 13.) * (.0026 + .001*uStorm) * uHaze)) + beamMist(ray,d);
}
`;function Bv(i,t){const e=new jp,n=nn(676),s=t?20700:37100;e.setAttribute("position",new oe([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),e.setIndex([0,1,2,2,1,3]);const r=new Float32Array(s*4);for(let a=0;a<r.length;a++)r[a]=n();e.setAttribute("seed",new Ac(r,4)),e.instanceCount=s;const o=new Yt(e,new Ue({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:Cn+`
      attribute vec4 seed;
      varying vec2 line;
      varying vec4 tint;
      void main(){
        vec3 extent=vec3(54.,31.,54.);
        vec3 fall=vec3(-9.-seed.w*2.1,-19.-seed.w*6.,6.2+seed.w*2.);
        vec3 delta = seed.xyz*extent + fall*uTime - cameraPosition;
        delta.x += sin(uTime*1.03+seed.z*5.)*.59;
        vec3 center=mod(delta,extent)-extent*.5;
        vec3 world=cameraPosition+center;
        vec3 pos=mat3(viewMatrix)*center;
        vec3 vel=mat3(viewMatrix)*fall;
        float d=-pos.z;
        float duration=.006 + seed.w*seed.w*.008;
        vec2 hat = normalize(vec2(vel.y,-vel.x)+.0001);
        vec3 p = pos + vel * (position.y*duration*.5);
        float pixel = max(.01,d)/(uSize.y*projectionMatrix[1][1]);
        float radius = max(.0021,pixel*(.9+seed.w*.66));
        p.xy+=hat*position.x*radius;
        line=position.xy;
        float alpha=smoothstep(.98,3.34,d)*(1.-smoothstep(16.,26.,length(center)));
        float lit = exp(-.64*min(length(world-uDeckL),length(world-uDeckR)));
        tint = vec4(vec3(.34,.456,.64)*(.62+uFlash*1.24)+vec3(2.7,1.2,.3)*lit,
          alpha*(.041+.112*seed.w*seed.w)*(.62+uStorm*.49));
        tint.rgb+=searchlight(world)*searchColor*5.32;
        gl_Position = projectionMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 line;
      varying vec4 tint;
      void main(){
        float alpha=(1.-abs(line.x))*(1.-line.y*line.y);
        gl_FragColor=vec4(tint.rgb,tint.a*alpha);
      }`}));return o.frustumCulled=!1,o.renderOrder=5,o}const Hv=`varying vec3 vRay;
float hashC(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noiseC(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hashC(i), hashC(i + vec2(1., 0.)), f.x), mix(hashC(i + vec2(0., 1.)), hashC(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) { v += a * noiseC(p); p = p * 2.03 + vec2(1.7, 9.2); a *= .5; }
  return v;
}
// Fair-weather cloud on a plane above the dome, drifting on the wind. The
// coverage follows the preset (uCloud 0 clear … 1 full deck); the lit side
// takes the sun colour, the underside the ambient.
vec3 cumulus(vec3 sky, vec3 d) {
  if (uCloud < .01 || d.y < .005) return sky;
  vec2 cp = d.xz / (d.y + .09) * 1.45 + vec2(uTime * .0045, uTime * .0016);
  float f = fbm(cp) + .25 * fbm(cp * 3.1 + 5.) * (1. - uCloud);
  float lo = .72 - .55 * uCloud, hi = lo + .22 - .1 * uCloud;
  float cover = smoothstep(lo, hi, f);
  float thick = smoothstep(lo, hi + .25, f);
  float fade = smoothstep(.0, .16, d.y);
  float toSun = sat(dot(d, uLight));
  vec3 lit = uSunColor * (.5 + .25 * toSun) + uAmbient * 1.5 + vec3(.3);
  vec3 shade = uAmbient * 1.25 + vec3(.1, .11, .14) + uSunColor * .08;
  vec3 cloud = mix(lit, shade, thick * (.45 + .4 * uCloud));
  cloud += uSunColor * .35 * pow(toSun, 8.) * (1. - thick);
  return mix(sky, cloud, cover * fade * (.92 + .08 * uCloud));
}
// Stars on the clear night sky (uStars).
float starField(vec3 p) {
  vec3 cell = floor(p * 160.);
  vec2 k = cell.xz * 3.7 + cell.y * 11.3;
  float h = hashC(k);
  vec3 centre = (cell + .5 + (vec3(hashC(k + 1.1), hashC(k + 2.3), hashC(k + 4.7)) - .5) * .8) / 160.;
  float dd = length(p - normalize(centre)) * 160.;
  return smoothstep(.11, .0, dd) * step(.962, h) * (.35 + .65 * hashC(k + 9.1));
}
vec3 stars(vec3 d) {
  if (uStars < .001 || d.y < .02) return vec3(0.);
  return vec3(.82, .86, 1.) * starField(d) * uStars * smoothstep(.02, .2, d.y) * 1.7;
}
void main() {
  vec3 d = normalize(vRay);
  float h = max(0.,d.y);
  float a = atan(d.x, -d.z);
  vec2 sd = d.xz;
  if (uVortex > .001) {
    // The apocalypse: the whole deck wheels about the zenith, faster the
    // higher up, and the scud layer spins with it.
    float spin = uVortex * uTime * .55;
    a += spin + uVortex * 2.2 * h * h;
    float cs = cos(spin), sn = sin(spin);
    sd = mat2(cs, -sn, sn, cs) * sd;
  }
  // Blend the overscan at the back of the sky dome. Its azimuth remains
  // fixed to the world when the boat turns.
  float b = a+.18;
  float u = fract(.737 + b * .15915494 + .146*sin(b) + .044*sin(2.*b));
  float lift = min(.95,2.38*h/(1.+1.28*h));
  vec2 p = vec2(u * .93 + .07, .022 + lift);
  vec2 gust = vec2(sin(a*6. + lift*4. + uTime*.071), sin(12.*lift + a*3. + uTime*.089));
  p += gust * vec2(.0027,.0061) + vec2(.017*sin(uTime*.1), .006*cos(uTime*.05));
  vec3 clouds = texture2D(uSky, p).rgb;
  if (u > .928) {
    clouds = mix(clouds, texture2D(uSky, p-vec2(.93,0.)).rgb, smoothstep(.928,1.,u));
  }
  // A lower, wind-driven scud layer fills the lee side of the storm.
  // Project from world directions so it takes on parallax as the lens pans.
  vec2 scudUV = vec2(.48,.53)+.237*sd+.058*vec2(sin(uTime*.11),cos(uTime*.118));
  scudUV.y += .195*sin(7.2*h+.32*sd.y);
  vec3 scud = texture2D(uSky,scudUV).rgb;
  float lee = smoothstep(-.68,.54,d.z);
  clouds = mix(clouds,scud*.82,(.12+.39*lee)*smoothstep(.035,.159,h));
  float y = dot(clouds, vec3(.26,.55,.19));
  vec3 base = mix(clouds, vec3(y), .68) * vec3(.67,.824,1.00);
  vec3 color = base*base*(.32 + y*y*.93) + vec3(.0014,.0031,.0063);
  float opening = glint(d,uLight,28.);
  color += (.001+.045*opening)*vec3(.63,.77,1.);
  // The opposite horizon has no direct skylight. Expose the lower cloud
  // banks separately and let wind shear their rain curtains into the mist.
  float away = 1.-smoothstep(.16,.88,dot(d,uLight));
  vec2 bankUV = vec2(.547+.19*d.x-.227*d.z,.104+lift);
  bankUV += .047*vec2(sin(.074*uTime+a*2.+lift*5.),sin(a*6.+uTime*.052));
  float cloud = texture2D(uSky,bankUV).g;
  float billow = smoothstep(.088,.463,cloud*.79+scud.b*.21);
  float curtain = texture2D(uSky,vec2(.51+.37*sin(a+.59+.009*uTime)+.12*h,.042+.212*lift)).g;
  float downpour = smoothstep(.078,.252,curtain)*exp(-34.*sq(h-.06));
  color += vec3(.028,.042,.067)*away*billow*(.69+.31*scud.b);
  color += vec3(.01,.017,.022)*downpour*(.36+.64*away);
  float source = glint(d,uBolt,34.);
  float core = glint(d,uBolt,992.);
  color += whiteFlash * uFlash * ((.024+source*.43) * (.108+1.06*y) + .71*core);
  if (uVortex > .001) {
    // Bruised, red-lit underside, the flashes bleeding red through the deck,
    // and the eye a black hole overhead.
    color = mix(color, color * vec3(.62, .33, .3) + vec3(.07, .012, .004) * (1. - h), uVortex * .8);
    color += vec3(.3, .12, .08) * uFlash * uVortex * (1. - h);
    color *= 1. - uVortex * .9 * smoothstep(.55, .97, h);
  }
  color = mix(mist(d), color, smoothstep(-.042,.111+.036*away,d.y+.019*(downpour-.5)));
  if (uClear > 0.) {
    // Clear sky with the sun disc; the storm clouds fade out underneath.
    vec3 sky = clearSky(d);
    float disc = smoothstep(.9994, .9998, dot(d, uLight));
    sky += uSunColor * disc * 6.;
    sky += stars(d);
    sky = cumulus(sky, d);
    sky = mix(mist(d), sky, smoothstep(-.03, .08, d.y));
    color = mix(color, sky, uClear);
  }
  gl_FragColor = vec4(color+beamMist(d,1600.),1.);
}
`;function Vv(i){const t=new Yt(new Po(50,32,16),new Ue({uniforms:i,side:Qe,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 vRay;
      void main() {
        vRay = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        // The dome is drawn without depth: pin it to the far clip plane so
        // the camera's near plane (700 m in the far pass) never clips it.
        gl_Position.z = gl_Position.w * .99999;
      }`,fragmentShader:Cn+Hv}));return t.renderOrder=-10,t.frustumCulled=!1,t}const Pn=.514444,$u=745.7,Gv=3.28084,Ve={stock:{key:"stock",name:"Pilot hull",bareMassKg:8200,waterlineM:11.1,planeStartKn:0,planeEndKn:26,planeMax:.55,wallSpeedKn:27,humpDrag:.3,planeRelief:.3,thrustFloorKn:7,bollardNPerHp:32,turnRateMul:1,skidOnPlane:.25,maxPlaningWaveM:3,waveEntryMul:1,draftM:1,slamDamageMul:.001,tankL:900},gofast:{key:"gofast",name:"Go-fast hull",bareMassKg:2600,waterlineM:9.2,planeStartKn:16,planeEndKn:28,planeMax:1,wallSpeedKn:95,humpDrag:1.6,planeRelief:.84,maxPlaningWaveM:2.2,thrustFloorKn:12,bollardNPerHp:24,turnRateMul:1.5,skidOnPlane:1.1,waveEntryMul:.4,draftM:.7,slamDamageMul:.0055,tankL:520},har9a:{key:"har9a",name:"HAR9A hull (arcade)",bareMassKg:2600,waterlineM:9.2,planeStartKn:16,planeEndKn:28,planeMax:1,wallSpeedKn:1500,humpDrag:1.6,planeRelief:.84,maxPlaningWaveM:3.5,thrustFloorKn:12,bollardNPerHp:24,turnRateMul:1.5,skidOnPlane:1.1,waveEntryMul:.4,draftM:.7,slamDamageMul:.0055,tankL:520}},de={propEfficiency:.55,asternPowerFraction:.55,asternDragMul:5,humpTrimRad:.11,planeLiftM:.24,idleRpm:650,heatThrottle:.78,heatPerS:.02,coolPerS:.07,coolSpeedMs:15,overheatPowerMul:.45,overheatClear:.6,idleBurnFraction:.1,refuelLPerS:60,launchArmMinS:1.6,launchArmMaxS:4.5,launchArmMaxSpeedKn:9,launchBurstS:2.6,launchBurstThrustMul:1.4,launchMaxRudder:.45,launchRechargeS:45,liftoffMaxS:7,stormWaveHeightM:3.2,maxStepM:1.6,damageDragMul:.6};function Wv(i){return 1.34*Math.sqrt(i*Gv)}const rl={f115:{brand:"Yamaha",model:"F115",hp:115,weightKg:171,cylinders:4,displacementL:1.832,maxRpm:6300,wotRpmLow:5300,burnLPerH:36,burnEstimated:!0,sound:{pitch:1,growl:.2},size:1},f200:{brand:"Yamaha",model:"F200",hp:200,weightKg:227,cylinders:4,displacementL:2.785,maxRpm:6e3,wotRpmLow:5e3,burnLPerH:70,burnEstimated:!0,sound:{pitch:.92,growl:.3},size:1.15},f300:{brand:"Yamaha",model:"F300",hp:300,weightKg:254,cylinders:6,displacementL:4.169,maxRpm:6e3,wotRpmLow:5e3,burnLPerH:100,burnEstimated:!0,sound:{pitch:.8,growl:.4},size:1.3},df300ap:{brand:"Suzuki",model:"DF300AP",hp:300,weightKg:274,cylinders:6,displacementL:4.028,maxRpm:6300,wotRpmLow:5700,burnLPerH:103,burnEstimated:!0,sound:{pitch:.82,growl:.45},size:1.32},df350a:{brand:"Suzuki",model:"DF350A",hp:350,weightKg:330,cylinders:6,displacementL:4.39,maxRpm:6300,wotRpmLow:5700,burnLPerH:125,burnEstimated:!0,sound:{pitch:.78,growl:.5},size:1.4},racing450r:{brand:"Mercury Racing",model:"450R",hp:450,weightKg:313,cylinders:8,displacementL:4.6,maxRpm:6400,wotRpmLow:5800,burnLPerH:165,burnEstimated:!0,sound:{pitch:.7,growl:.85},size:1.45},verado600:{brand:"Mercury",model:"Verado V12 600",hp:600,weightKg:572,cylinders:12,displacementL:7.6,maxRpm:6400,wotRpmLow:5600,burnLPerH:212,burnEstimated:!0,sound:{pitch:.6,growl:.55},size:1.7},xto425:{brand:"Yamaha",model:"XTO 425",hp:425,weightKg:453,cylinders:8,displacementL:5.559,maxRpm:6e3,wotRpmLow:5e3,burnLPerH:160,burnEstimated:!0,sound:{pitch:.66,growl:.7},size:1.55}},ol=[{key:"stock",name:"Di serie",badge:"",hull:"stock",motors:["f115"],heatMul:.5,topSpeedKn:22,arcadeMul:1,mismatch:0,blurb:"Calma, pesante, docile: 22 kn"},{key:"one",name:"Livello 1",badge:"LIVELLO 1",hull:"stock",motors:["f200"],heatMul:.6,topSpeedKn:32,arcadeMul:1,mismatch:0,blurb:"Più scattante: 32 kn"},{key:"two",name:"Livello 2",badge:"LIVELLO 2",hull:"stock",motors:["f300"],heatMul:.8,topSpeedKn:43,arcadeMul:1,mismatch:0,blurb:"Scia più larga, prua che si alza un po’: 43 kn"},{key:"three",name:"Livello 3",badge:"LIVELLO 3",hull:"stock",motors:["df300ap","df300ap"],heatMul:1.4,topSpeedKn:56,arcadeMul:1,mismatch:0,blurb:"Due Suzuki: 56 kn"},{key:"nitro",name:"Nitro",badge:"NITRO",hull:"gofast",motors:["racing450r","racing450r","racing450r","racing450r"],heatMul:3.2,topSpeedKn:99,arcadeMul:1,mismatch:0,blurb:"Scafo da corsa, 4× 450R: 99 kn"},{key:"har9a",name:"Modalità HAR9A",badge:"HAR9A",hull:"har9a",motors:["verado600","verado600","verado600","verado600"],heatMul:3.2,topSpeedKn:500,arcadeMul:10,mismatch:0,blurb:"Quattro V12 600: 500 kn, da fermo tieni premuto Maiusc per armare il lancio"},{key:"mixed",name:"Eliche spaiate",badge:"HAR9A?",hull:"gofast",motors:["xto425","xto425","xto425","df350a"],heatMul:3.2,topSpeedKn:250,arcadeMul:4,mismatch:1,blurb:"Tre Yamaha e un Suzuki, 250 kn: tira da un lato"}],Xv=rl[ol[0].motors[0]].hp,qv=rl[ol[0].motors[0]].weightKg;function Yv(i){const t=new Map;for(const e of i){const n=`${e.brand} ${e.model}`;t.set(n,(t.get(n)??0)+1)}return[...t].map(([e,n])=>`${n}× ${e}`).join(" + ")}function Kv(i){const t=i.motors.map(r=>rl[r]),e=t.reduce((r,o)=>r+o.hp,0),n=t.reduce((r,o)=>r+o.weightKg,0),s=t.reduce((r,o)=>r+o.burnLPerH,0);return{...i,list:t,totalHp:e,motorWeightKg:n,massAddKg:n-qv,massKg:Ve[i.hull].bareMassKg+n,burnLPerH:s,powerMul:e/Xv,setupName:`${Yv(t)}, ${e.toLocaleString("it-IT")} hp`}}const cr=ol.map(Kv);function $v(i){return i==="on"?cr[1]:cr.find(t=>t.key===i)??cr[0]}const ju=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Zu(i){return(i.planeStartKn>0?i.planeStartKn:Wv(i.waterlineM))*Pn}function Ju(i,t,e=1){return ju(Zu(t),t.planeEndKn*Pn,Math.abs(i))*t.planeMax*e}function jv(i,t){return ju(Zu(t),t.planeEndKn*Pn,Math.abs(i))}function Qu(i,t,e=1,n=t.wallSpeedKn){const s=Math.abs(i),r=1+Math.pow(s/(n*Pn),6),o=jv(s,t),a=t.humpDrag*4*o*(1-o),c=1-t.planeRelief*Ju(s,t,e);return r*c+a}function Zv(i,t,e,n=1,s=e.wallSpeedKn){return i*t*t*Qu(t,e,n,s)}const Xi=(i,t,e)=>Math.max(t,Math.min(e,i)),Jv=(i,t,e)=>{const n=Xi((e-i)/(t-i),0,1);return n*n*(3-2*n)};function td(i,t,e,n){const s=e.thrustFloorKn*Pn,r=i*de.propEfficiency/Math.max(Math.abs(t),s);return Math.min(r,e.bollardNPerHp*n)}function ed(i){return Math.max(Ve[i.hull].wallSpeedKn,1.45*i.topSpeedKn)}function Qv(i){const t=Ve[i.hull],e=i.topSpeedKn*Pn;return td(i.totalHp*$u*i.arcadeMul,e,t,i.totalHp*i.arcadeMul)/(e*e*Qu(e,t,1,ed(i)))}const ph=new Map;function tx(i){let t=ph.get(i.key);return t===void 0&&ph.set(i.key,t=Qv(i)),t}function ex(i,t,e,n=1,s=0,r=1){const o=Ve[e.hull],a=Xi(Math.abs(t),0,1)*(t<0?de.asternPowerFraction:1),c=e.totalHp*$u*a*n*e.arcadeMul,l=a>0?Math.sign(t)*td(c,i,o,e.totalHp*n*a*e.arcadeMul):0,h=Zv(tx(e),i,o,r,ed(e))*(1+s*de.damageDragMul)*(i<0?de.asternDragMul:1);return(l-h*Math.sign(i))/e.massKg}function nd(i,t,e=1){return Ju(i,Ve[t.hull],e)}function nx(i,t,e,n=0){const s=Math.max(...e.list.map(c=>c.maxRpm)),r=e.topSpeedKn*Pn,o=.72+.28*Xi(Math.abs(t)/r,0,1),a=Math.pow(Xi(Math.abs(i),0,1),.7)*o;return de.idleRpm+(s-de.idleRpm)*Math.max(a,n*.62)}function ix(i,t,e,n,s){const r=Math.abs(t),o=r>de.heatThrottle?de.heatPerS*n.heatMul*((r-de.heatThrottle)/(1-de.heatThrottle))*(1+.6*(1-nd(e,n))):0,a=de.coolPerS*(.5+.5*Xi(Math.abs(e)/de.coolSpeedMs,0,1)),c=Xi(i.heat+(o-a)*s,0,1),l=i.overheated?c>de.overheatClear:c>=1;return{heat:c,overheated:l}}function sx(i,t){const e=Xi(Math.abs(i),0,1);return t.burnLPerH*(de.idleBurnFraction+(1-de.idleBurnFraction)*Math.pow(e,1.6))}function rx(i,t,e,n,s){const r=Ve[e.hull];return s?Math.min(r.tankL,i+de.refuelLPerS*n):Math.max(0,i-sx(t,e)/3600*n)}function ox(i,t,e,n){const s=Math.abs(e)/Pn/30,r=Math.min(s,40);return i*t*r*r*Ve[n.hull].slamDamageMul}function id(i,t){const e=Ve[t.hull].maxPlaningWaveM;return 1-.7*Jv(e*.8,e*1.6,i)}function ax(i,t){return id(i,t)>.6}const cx=()=>({phase:"idle",t:0,charge:1,spin:0});function lx(i,t,e){const n=Ve[t.stage.hull].key==="har9a",s=i.phase==="ignite"||i.phase==="liftoff"?i.charge:Math.min(1,i.charge+e/de.launchRechargeS),r=i.t+e;switch(i.phase){case"idle":return t.held&&n&&s>=1&&t.seaOk&&Math.abs(t.speedMs)<de.launchArmMaxSpeedKn*Pn?{phase:"arming",t:0,charge:s,spin:0}:{...i,t:r,charge:s,spin:0};case"arming":return t.held?r>de.launchArmMaxS?{phase:"failed",t:0,charge:s*.5,spin:0}:{...i,t:r,charge:s,spin:0}:r<de.launchArmMinS?{phase:"idle",t:0,charge:s,spin:0}:Math.abs(t.rudder)>de.launchMaxRudder?{phase:"failed",t:0,charge:0,spin:Math.sign(t.rudder)*1.4}:{phase:"ignite",t:0,charge:0,spin:0};case"ignite":return r>=de.launchBurstS?{phase:"liftoff",t:0,charge:0,spin:0}:{...i,t:r,spin:0};case"liftoff":return t.plane>=.9||r>de.liftoffMaxS?{phase:"cooldown",t:0,charge:0,spin:0}:{...i,t:r,spin:0};case"cooldown":return s>=1?{phase:"idle",t:0,charge:s,spin:0}:{...i,t:r,charge:s,spin:0};case"failed":return r>1.2?{phase:"cooldown",t:0,charge:s,spin:0}:{...i,t:r,charge:s,spin:0}}}function hx(i){return i.phase==="ignite"?de.launchBurstThrustMul:1}function ux(i){return i.phase==="arming"?0:i.phase==="ignite"||i.phase==="liftoff"?1:null}const Er=[];for(const[i,t,e]of[[5.55,1.7,.94],[3.42,1.86,1.06],[1.18,1.9,1.1],[-1.18,1.8,1.1],[-3.42,1.52,1.06],[-5.55,.78,.94]])for(const n of[-1,-.39,.39,1])Er.push({x:t*n,z:i,weight:e});const dx=Er.reduce((i,t)=>i+t.weight,0),fx=Er.reduce((i,t)=>i+t.weight*t.x*t.x,0),px=Er.reduce((i,t)=>i+t.weight*t.z*t.z,0),Kn=1.75;class mx{position=new L;attitude=new pn;euler=new tn(0,0,0,"YXZ");speed=8.6*Kn;throttle=.54;rudder=0;heading=0;yawRate=0;pitch=0;roll=0;heaveVelocity=0;sinkM=0;capsizeRad=0;pitchRate=0;rollRate=0;drift=0;level=0;bowWater=0;previousDepth=0;carrier=0;initialized=!1;autoCruise=!0;clock=0;power=1;stage=cr[0];heat={heat:0,overheated:!1};fuelL=Ve.stock.tankL;damage=0;launch=cx();plane=0;rpm=de.idleRpm;trim=0;lift=0;waveHeightM=0;refuelling=!1;impact=0;slam=0;bowContact=0;course=new L;get knots(){return this.speed/Pn}setStage(t){const e=this.fuelL/Ve[this.stage.hull].tankL;this.stage=t,this.power=t.powerMul,this.fuelL=e*Ve[t.hull].tankL}moor(){this.autoCruise=!1,this.speed=0,this.throttle=0}advance(t,e){this.clock+=t;const n=Ve[this.stage.hull];e.thrust!==0&&(this.autoCruise=!1);let s=this.autoCruise?.54:e.thrust;const r=ax(this.waveHeightM,this.stage);this.launch=lx(this.launch,{held:e.launch===!0,speedMs:this.speed,rudder:this.rudder,plane:this.plane,seaOk:r,stage:this.stage},t);const o=ux(this.launch);o!==null&&(s=o,this.autoCruise=!1),this.launch.spin!==0&&(this.yawRate+=this.launch.spin),this.throttle=Le(this.throttle,s,s<this.throttle?3.8:2.4,t),this.rudder=Le(this.rudder,e.turn,4.8,t),this.heat=ix(this.heat,this.throttle,this.speed,this.stage,t),this.fuelL=rx(this.fuelL,this.throttle,this.stage,t,this.refuelling),this.refuelling&&(this.damage=Math.max(0,this.damage-t*.05));const a=hx(this.launch)*(this.heat.overheated?de.overheatPowerMul:1)*(this.fuelL>0?1:0),c=id(this.waveHeightM,this.stage);this.plane=nd(this.speed,this.stage,c),this.rpm=nx(this.throttle,this.speed,this.stage,this.launch.phase==="arming"?xt(0,de.launchArmMinS,this.launch.t):0);const l=this.pitch-this.trim-xt(3,12,this.speed/Kn)*.058,h=this.speed>0?(.47*xt(.18,.48,l)+this.impact*.24*this.bowContact)*n.waveEntryMul:0;let d=this.speed/Kn;const u=ex(this.speed,this.throttle,this.stage,a,this.damage,c),f=d*(h+Math.abs(this.rudder)*.069)+l*Math.min(4,Math.abs(d)*.64);d+=(u/Kn-f)*t,this.speed=d*Kn;const m=this.stage.topSpeedKn*Pn,v=this.plane*xt(.3,1,Math.abs(this.speed)/m),g=ce(Math.abs(d)/7,.155,1.15)*n.turnRateMul/(1+v*n.skidOnPlane*2),p=this.stage.mismatch*.05*Math.sin(this.clock*1.7)*xt(0,10,Math.abs(this.speed));this.yawRate=Le(this.yawRate,this.rudder*g*.48*(d<-.28?-1:1)+p,2.6,t),this.heading+=this.yawRate*t;const _=1+this.plane*n.skidOnPlane*Math.abs(this.rudder)*2.5+this.stage.mismatch*.4,y=.5*Math.abs(d)+.5;this.drift=Le(this.drift,ce(-d*this.yawRate*.24*_-this.roll*1.72,-y,y),1.6,t);const M=Math.sin(this.heading),w=Math.cos(this.heading);this.course.set(d*M+this.drift*w-.23,0,-d*w+this.drift*M+.47).multiplyScalar(Kn),this.position.addScaledVector(this.course,t);const E=this.plane/Math.max(.01,n.planeMax),A=4*E*(1-E),C=Math.min(1,n.humpDrag/1.6),x=this.launch.phase==="arming"?xt(0,de.launchArmMinS,this.launch.t)*.08:0;this.trim=Le(this.trim,de.humpTrimRad*A*C+.02*this.plane+x,3,t),this.lift=Le(this.lift,de.planeLiftM*this.plane*(n.planeMax<1?.35:1),2.5,t)}followWave(t){const e=this.position,n=t.rogue?.height(e.x,e.z)??0,s=n-this.carrier;this.carrier=n,e.y+=s,this.level+=s,this.bowWater+=s}step(t,e,n){this.advance(t,n),this.followWave(e);const s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.position,a=xt(0,18,Math.abs(this.carrier));let c=0,l=0,h=0,d=0;for(const x of Er){const{x:b,z:R,weight:I}=x,F=e.height(o.x+r*b-s*R,o.z+s*b+r*R);c+=I*F,l+=I*b*F,h+=I*R*F,R<-5&&(d+=F*.25)}const u=c/dx,f=xt(3,12,this.speed/Kn),m=u-.153+f*.082+this.lift-this.sinkM,v=ce(Math.atan(-h/px)*.94+f*.058+this.trim,-.52-.49*a,.55+.5*a),g=ce(Math.atan(l/fx)*.76-this.yawRate*this.speed/Kn*.037,-.72-.24*a,.72+.24*a)+this.capsizeRad;this.initialized||(o.y=this.level=m,this.pitch=v,this.roll=g,this.bowWater=d,this.previousDepth=d-o.y-5.55*Math.sin(this.pitch),this.initialized=!0);const p=Math.max(.001,t),_=ce((m-this.level)/p,-9,9),y=(d-this.bowWater)/p-this.heaveVelocity-5.55*this.pitchRate;this.bowWater=d,this.level=m;const M=Math.max(1,Math.ceil(t*100)),w=t/M;for(let x=0;x<M;x++){const b=m-o.y,R=b*88+(_*.69-this.heaveVelocity)*12.7;this.heaveVelocity+=ce(R,-9.81-13*xt(.1,1.2,-b),38)*w,this.heaveVelocity=ce(this.heaveVelocity,-10.5,8.5),o.y+=this.heaveVelocity*w;const I=v-this.pitch;this.pitchRate+=(I*77-this.pitchRate*11.45)*w,this.rollRate+=((g-this.roll)*34-this.rollRate*6.1)*w,this.pitch+=this.pitchRate*w,this.roll+=this.rollRate*w}const E=o.y-m;if(E>.54){const x=E-.54,b=1-Math.exp(-12*t*x);o.y-=x*b,this.heaveVelocity=Le(this.heaveVelocity,Math.min(_,0),b*22,t)}o.y<m-.67&&(o.y=m-.67,this.heaveVelocity=Math.max(this.heaveVelocity,Math.min(4,_*.55)));const A=d-o.y-5.55*Math.sin(this.pitch),C=xt(-.97,.12,A);if(this.bowContact=xt(-1.4,-.25,A),this.slam=Math.max(0,xt(1.9,10,y)*C*xt(0,.3,A-this.previousDepth+.16)),this.impact=Math.max(this.slam,this.impact*Math.exp(-t*3.1)),this.previousDepth=A,this.slam>.2){const x=ox(this.slam,this.waveHeightM,this.speed,this.stage);this.damage=Math.min(1,this.damage+x*t),this.stage.arcadeMul<=1&&(this.speed*=Math.exp(-Math.min(x*40,21)*t*this.plane))}this.attitude.setFromEuler(this.euler.set(this.pitch,-this.heading,this.roll))}local(t,e,n,s){return t.set(e,n,s).applyQuaternion(this.attitude).add(this.position)}}class gx{x=0;z=0;nx=0;nz=-1;distance=0;amplitude=0;phase=0;spacing=6350;seed=0;leading=0;current=NaN;peak=0;offset=0;setWeather(t){const e=nn(t),n=e()*Qt;this.nx=Math.sin(n),this.nz=-Math.cos(n),this.x=e()*800-400,this.z=e()*800-400,this.spacing=4800+e()*3450,this.leading=this.spacing*(.24+.52*e()),this.seed=t,this.current=NaN}update(t,e,n){const s=(e-this.x)*this.nx+(n-this.z)*this.nz,r=this.leading-29*t,o=Math.round((s-r)/this.spacing);if(o!==this.current){const c=nn(this.seed^Math.imul(o,1373058189));this.peak=121+23*c(),this.offset=this.spacing*(c()-.5)*.28,this.current=o}this.distance=r+o*this.spacing+this.offset,this.phase=t*.41;const a=s-this.distance;return this.amplitude=this.peak*(1-xt(710,1220,Math.abs(a))),.13*(1-xt(175,550,Math.abs(a)))+.87*Math.exp(-((a+31)**2)/15600)}bend(t){return 12*Math.sin(.018*t+this.phase*.4)+3.6*Math.sin(.063*t-this.phase)}velocity(t,e){return this.amplitude?(this.height(t+this.nx,e+this.nz)-this.height(t-this.nx,e-this.nz))*14.5:0}height(t,e){if(!this.amplitude)return 0;const n=t-this.x,s=e-this.z,r=s*this.nx-n*this.nz,o=n*this.nx+s*this.nz-this.distance+this.bend(r);if(o<-360||o>570)return 0;const a=.96+.092*Math.sin(r*.025-this.phase*.55)+.029*Math.sin(r*.088+this.phase),c=o/(o<0?78:136),l=(o+129)/59,h=(o-212)/87;return this.amplitude*(a*Math.exp(-c*c)-.122*Math.exp(-l*l)-.054*Math.exp(-h*h))}}const re=128,jn=re-1,va=re*re,bs=new Int32Array(re),Eo=new Float32Array(re*2);for(let i=0;i<re;i++){for(let t=1;t<re;t<<=1)bs[i]=bs[i]*2+ +!!(i&t);Eo[i*2]=Math.cos(Qt*i/re),Eo[i*2+1]=Math.sin(Qt*i/re)}function mh(i,t,e){for(let n=1;n<re;n*=2){const s=n*t;for(let r=0;r<n;r++){const o=Eo[r*re/n],a=Eo[r*re/n+1];for(let c=r*t;c<re*t;c+=s*2)for(let l=c;l<c+e*re;l+=e){const h=l+s,d=i[h]*o-i[h+1]*a,u=i[h]*a+i[h+1]*o,f=i[h+2]*o-i[h+3]*a,m=i[h+2]*a+i[h+3]*o;i[h]=i[l]-d,i[h+1]=i[l+1]-u,i[h+2]=i[l+2]-f,i[h+3]=i[l+3]-m,i[l]+=d,i[l+1]+=u,i[l+2]+=f,i[l+3]+=m}}}}function vx(i){const t=nn(i.seed),e=[],{span:n,minLength:s,maxLength:r,rms:o,chop:a,peak:c}=i,l=Qt/n,h=Math.sqrt(9.81*Qt/c),d=(m,v)=>{const g=Math.max(0,v*.935-m*.355),p=Math.max(0,v*.46+m*.888);return g**(n>100?6:3.7)+.23*p**5+.012};let u=0;for(let m=0;m<re/2;m++)for(let v=m?-re/2+1:1;v<re/2;v++){const g=Math.hypot(v,m)*l,p=Qt/g;if(p<s||p>r)continue;const _=Math.sqrt(9.81*g),y=_<=h?.07:.09,M=Math.exp(-.5*((_-h)/(y*h))**2),E=_**-5*Math.exp(-1.25*(h/_)**4)*3.2**M*.5*_/(g*g)*xt(s,s*1.38,p)*(1-xt(r*.76,r,p)),A=v*l/g,C=m*l/g,x=Math.sqrt(-Math.log(1-t())*E*d(A,C)),b=Math.sqrt(-Math.log(1-t())*E*d(-A,-C)),R=t()*Qt,I=t()*Qt;u+=2*(x*x+b*b),e.push((bs[v&jn]+bs[m]*re)*4,(bs[-v&jn]+bs[-m&jn]*re)*4,_,A*a,C*a,g*a,x*Math.cos(R),x*Math.sin(R),b*Math.cos(I),b*Math.sin(I))}const f=o/Math.sqrt(u);for(let m=0;m<e.length;m+=10)for(let v=6;v<10;v++)e[m+v]*=f;return Float32Array.from(e)}class xa{band;data=new Float32Array(va*4);white=new Float32Array(va);modes;weights=new Float64Array(8);constructor(t){this.band=t,this.modes=vx(t)}update(t,e,n){const s=this.modes,r=this.data;r.fill(0);for(let c=0;c<s.length;c+=10){const l=s[c],h=s[c+1],d=t*s[c+2],u=Math.cos(d)*n,f=Math.sin(d)*n,m=(s[c+6]+s[c+8])*u+(s[c+7]+s[c+9])*f,v=(s[c+7]-s[c+9])*u+(s[c+8]-s[c+6])*f,g=s[c+3],p=s[c+4],_=s[c+5];r[l]=m*(1-g),r[l+1]=v*(1-g),r[h]=m*(1+g),r[h+1]=-v*(1+g),r[l+2]=-v*(p+_),r[l+3]=m*(p+_),r[h+2]=-v*(p-_),r[h+3]=-m*(p-_)}mh(r,4,re*4),mh(r,re*4,4);const o=Math.exp(-e/this.band.life),a=this.band.breaking;for(let c=0;c<va;c++){const l=c*4+3,h=ce((r[l]-a)*3.6,0,1);this.white[c]=Math.max(this.white[c]*o,h),r[l]=this.white[c]}}height(t,e,n=2){const s=re/this.band.span,r=this.data,o=t*s,a=e*s;let c=o,l=a;for(let h=0;;h++){const d=Math.floor(c),u=Math.floor(l),f=c-d,m=l-u,v=(d&jn)*4,g=(d+1&jn)*4,p=(u&jn)*re*4,_=(u+1&jn)*re*4,y=p+v,M=p+g,w=_+v,E=_+g,A=(1-f)*(1-m),C=f*(1-m),x=(1-f)*m,b=f*m;if(h===n)return r[y]*A+r[M]*C+r[w]*x+r[E]*b;c=o-s*(r[y+1]*A+r[M+1]*C+r[w+1]*x+r[E+1]*b),l=a-s*(r[y+2]*A+r[M+2]*C+r[w+2]*x+r[E+2]*b)}}smoothHeight(t,e,n=3){const s=re/this.band.span,r=t*s,o=e*s,a=this.data,c=this.weights;let l=r,h=o;for(let d=0;;d++){const u=Math.floor(l),f=Math.floor(h);gh(l-u,c,0),gh(h-f,c,4);let m=0,v=0,g=0;for(let p=0;p<4;p++){const _=(f+p-1&jn)*re,y=c[4+p];for(let M=0;M<4;M++){const w=(_+(u+M-1&jn))*4,E=y*c[M];d===n?g+=E*a[w]:(m+=E*a[w+1],v+=E*a[w+2])}}if(d===n)return g;l=r-s*m,h=o-s*v}}}function gh(i,t,e){const n=1-i;t[e]=n*n*n/6,t[e+1]=(4-6*i*i+3*i*i*i)/6,t[e+2]=(4-6*n*n+3*n*n*n)/6,t[e+3]=i*i*i/6}class xx{rogue=new gx;swell=new xa({span:318,minLength:7.7,maxLength:198,rms:1.98,chop:.84,breaking:.324,life:1.75,peak:79,seed:4185});chop=new xa({span:43.7,minLength:1.07,maxLength:10.8,rms:.132,chop:1.23,breaking:.35,life:.81,peak:53,seed:5667});ripple=new xa({span:5.97,minLength:.148,maxLength:1.6,rms:.015,chop:1.08,breaking:.36,life:.26,peak:19,seed:77});bands=[this.swell,this.chop,this.ripple];surge=0;shore=null;weather=1;rise=0;update(t,e){this.surge=xt(-.83,.95,Math.cos(t*.177+.7)*.84+Math.cos(t*.318-.24)*.34);const n=this.weather;this.swell.update(t,e,(.68+this.surge*.73)*n),this.chop.update(t,e,(.95+this.surge*.18)*Math.sqrt(n)),this.ripple.update(t,e,(.94+this.surge*.12)*Math.pow(n,.25))}height(t,e){const n=this.swell.smoothHeight(t,e)+this.chop.height(t,e,1)+this.rogue.height(t,e);return(this.shore?n*this.shore(t,e):n)+this.rise}}const _x=`attribute float birth;
attribute vec4 flight;
attribute vec4 appearance;
varying vec4 vColor;
varying vec3 vRotate;
void main() {
  float age = uTime-birth;
  float progress = age/flight.w;
  if (age<0. || progress>=1.) {
    gl_Position = vec4(2.,2.,2.,1.);
    gl_PointSize = 1.;
    return;
  }
  float windage = appearance.w;
  float drag = 1.32*windage + .16;
  float elapsed = (1.-exp(-age*drag))/drag;
  vec3 breeze = vec3(-6.4,-.41,6.8);
  vec3 p = position + elapsed * flight.xyz + (age-elapsed)*breeze;
  p.y -= (4.905-windage*1.68)*age*age;
  vec4 cam = viewMatrix*vec4(p,1.);
  float dist = -cam.z;
  float pixels = uSize.y*projectionMatrix[1][1]*.5 / max(.75,dist);
  float alpha = appearance.y * (1.-smoothstep(.29,1.,progress));
  float size = appearance.x;
  #ifdef PLUME
    size *= .46+1.06*sqrt(progress);
    alpha *= smoothstep(.0,.074,progress)*(1.-.62*progress);
  #else
    alpha *= min(1.,size*pixels);
  #endif
  float extent = appearance.x > 12. ? 5. : 1.;
  alpha *= smoothstep(1.25,3.4,dist)*(1.-smoothstep(88.,145.,dist/extent));
  float seed=fract(sin(appearance.z*165.31)*17.234);
  float bright = (.156+.145*smoothstep(.28,5.2,p.y-uHull.y)+.13*windage)*(.62+seed*.81);
  float lamp = exp(-.63*length(p-uStern)) + .47*exp(-.67*length(p-uDeckR)) + .47*exp(-.67*length(p-uDeckL));
  vec3 color = bright * vec3(.64,.777,1.) + uFlash*whiteFlash*.326 + incandescent*lamp*.39;
  color += searchColor*searchlight(p)*.56;
  #ifndef PLUME
    color *= 1.46+windage*.54;
  #endif
  vColor = vec4(color,alpha);
  vec3 proj = mat3(viewMatrix) * vec3(flight.x,0.,flight.z);
  float a = appearance.z + sign(proj.x)*.24 - .32*progress;
  vRotate=vec3(cos(a),sin(a),sign(proj.x));
  gl_Position = projectionMatrix*cam;
  gl_PointSize = clamp(size*pixels,1.2,512.);
}
`,Mx=`uniform sampler2D uSpray;
varying vec4 vColor;
varying vec3 vRotate;
void main() {
  vec2 p = vec2(gl_PointCoord.x,1.-gl_PointCoord.y)-.5;
  #ifdef PLUME
    vec2 uv = mat2(vRotate.x,vRotate.y,-vRotate.y,vRotate.x)*vec2(p.x*vRotate.z,p.y)+.5;
    float mask = texture2D(uSpray,uv,-.65).r;
    mask *= .29 + 4.21*mask;
    float a = min(.88,vColor.a * mask * .39 * (1.-smoothstep(.39,.5,length(p))));
  #else
    float a = vColor.a * (1.-smoothstep(.04,.245,dot(p,p)));
  #endif
  gl_FragColor = vec4(vColor.rgb,a);
}
`;class vh{points;stream;data;capacity;cursor=0;uploaded=0;count=0;constructor(t,e,n){this.capacity=e,this.data=new Float32Array(e*12),this.stream=new rp(this.data,12).setUsage(Lf);const s=new Re;s.setAttribute("position",new Ms(this.stream,3,0)),s.setAttribute("birth",new Ms(this.stream,1,3)),s.setAttribute("flight",new Ms(this.stream,4,4)),s.setAttribute("appearance",new Ms(this.stream,4,8)),s.setDrawRange(0,0);const r=new Ue({defines:n?{PLUME:1}:{},uniforms:t,transparent:!0,depthWrite:!1,vertexShader:Cn+_x,fragmentShader:Mx});this.points=new up(s,r),this.points.frustumCulled=!1,this.points.renderOrder=n?3:4}emit(t,e,n,s,r,o,a,c,l,h,d,u){let f=this.cursor*12;const m=this.data;m[f++]=t,m[f++]=e,m[f++]=n,m[f++]=s,m[f++]=r,m[f++]=o,m[f++]=a,m[f++]=c,m[f++]=l,m[f++]=h,m[f++]=d,m[f++]=u,this.cursor=(this.cursor+1)%this.capacity,this.count=Math.min(this.capacity,this.count+1)}clear(){this.cursor=this.uploaded=this.count=0,this.stream.clearUpdateRanges(),this.points.geometry.setDrawRange(0,0)}flush(){this.cursor!==this.uploaded&&(this.cursor<this.uploaded&&(this.stream.addUpdateRange(this.uploaded*12,(this.capacity-this.uploaded)*12),this.uploaded=0),this.stream.addUpdateRange(this.uploaded*12,(this.cursor-this.uploaded)*12),this.stream.needsUpdate=!0,this.points.geometry.setDrawRange(0,this.count),this.uploaded=this.cursor)}}class yx{group=new Ae;cloud;drops;random=nn(69927);pt=new L;drizzle=nn(84672);spindrift=nn(5389);detail;lastDepth=new Float32Array(28).fill(NaN);impacts=new Float32Array(28);constructor(t,e){this.detail=e?.61:1,this.cloud=new vh(t,2304,!0),this.drops=new vh(t,e?28672:65536,!1),this.group.add(this.cloud.points,this.drops.points)}splash(t,e,n,s,r,o){const a=this.random,c=Math.min(400,Math.round(40*r*this.detail));for(let l=0;l<c;l++){const h=a()*6.283,d=o*(.3+a()*.9),u=1.2+r*.8*a();this.cloud.emit(t+Math.cos(h)*d,n-.1,e+Math.sin(h)*d,s-a()*.05,Math.cos(h)*u,1.5+r*(.9+a()*1.1),Math.sin(h)*u,.5+.12*r+a()*.4,(.8+a()*1.4)*(.8+.1*r),.5+a()*.5,-.3+a()*.8,.5+a()*.4)}}rooster(t,e,n,s,r){if(s<.02)return;const o=this.random,a=Math.cos(t.heading),c=Math.sin(t.heading),l=Math.floor(n*260*s*this.detail*Math.sqrt(r)+o());for(let h=0;h<l;h++){const d=(o()-.5)*.9*r,u=t.local(this.pt,d,-.2,6.6+o()*.8),f=2.5+s*(5+o()*6),m=t.speed*(.25+o()*.35),v=(o()-.5)*2.4;this.cloud.emit(u.x,u.y,u.z,e-o()*n,a*v-c*m,f,c*v+a*m,.6+s*.9+o()*.5,1+o()*1.6+s,.45+o()*.45,-.3+o()*.8,.5)}}blow(t,e,n,s,r){const o=this.random,a=Math.round(60*this.detail);for(let c=0;c<a;c++){const l=o()*6.283,h=o()*.4;this.cloud.emit(t+Math.cos(l)*h,n,e+Math.sin(l)*h,s-o()*.1,Math.cos(l)*(.3+o()*.8),r*(.9+o()*.9),Math.sin(l)*(.3+o()*.8),.9+o()*.7,.9+o()*1.2,.55+o()*.4,-.3+o()*.8,.9)}}resetSurface(){this.cloud.clear(),this.drops.clear(),this.lastDepth.fill(NaN),this.impacts.fill(0)}crest(t,e,n,s){const r=t.rogue;if(r.amplitude<4)return;const o=this.spindrift,a=(s.z-r.z)*r.nx-(s.x-r.x)*r.nz,c=xt(4,78,r.amplitude);for(let l=0;l<Math.floor(384*n*this.detail+o());l++){const h=a+(o()-.5)*810,d=r.distance-r.bend(h)-o()*14,u=r.x+d*r.nx-h*r.nz,f=r.z+d*r.nz+h*r.nx,m=t.height(u,f),v=28+o()*22;this.cloud.emit(u,m-.6,f,e-o()*n,-r.nx*v,8+o()*15,-r.nz*v,1.4+o()*1.55,13+o()*27,c*(.35+.89*o()),o()*2-1,.24+.48*o())}}breakers(t,e,n,s){const r=this.random,o=t.swell,a=o.data,c=o.band.span/re,l=Math.round(s.x/c),h=Math.round(s.z/c);for(let d=0;d<Math.floor(8200*n*this.detail);d++){const u=r()*Qt,f=(7+r()*107)/c,m=l+Math.round(f*Math.cos(u)),v=h+Math.round(f*Math.sin(u)),g=((v&re-1)*re+(m&re-1))*4,p=a[g+3];if(p<.35||a[g]<.47)continue;const _=m*c+a[g+1]+(r()-.5)*c,y=v*c+a[g+2]+(r()-.5)*c,M=t.height(_,y),w=M-Math.max(t.height(_+.77,y-2.76),t.height(_-.77,y+2.76));if(w<-.38)continue;const E=(.31+.69*xt(-.35,1.17,w))*p;if(this.cloud.emit(_,M-.13,y,e-r()*n,-1.86-r()*3.7,1.58+r()*2.3*E,2.58+r()*4,.55+r()*.96,1.95+r()*4.76,.31+1.46*E,r()*.92-.05,.68+r()*.32),f*c<58)for(let A=0;A<12;A++)this.drops.emit(_+r()-.5,M,y+r()-.5,e,-1.94-r()*4,r()*5.25*E,r()*6,.69+r()*.51,.009+r()*.038,.54,0,.88)}}rainHits(t,e,n,s,r){const o=this.drizzle,a=Math.floor((1210+524*e.surge)*r*this.detail+o()),c=this.pt;for(let l=0;l<a;l++){const h=o()<.074;if(h){const f=o()<.741,m=f?2.23+o()*3.92:1.61-o()*4.77;t.local(c,(o()-.5)*(f?3.57:2.89),f?1.507-.036*m:4.09,m)}else{const f=o()*Qt,m=1.9+o()*16;c.set(n.x+Math.sin(f)*m,0,n.z+Math.cos(f)*m),c.y=e.height(c.x,c.z)+.017}const d=o()*Qt,u=.52+o()*1.12;for(let f=0;f<3;f++){const m=d+f*Qt/3;this.drops.emit(c.x,c.y,c.z,s-o()*r,(h?t.course.x:0)+Math.cos(m)*.64,u*(.58+o()*.61),(h?t.course.z:0)+Math.sin(m)*.64,u*.173,.009+o()*.018,.11+o()*.23,0,.08)}}}update(t,e,n,s,r){const o=this.random,a=Math.cos(t.heading),c=Math.sin(t.heading),l=xt(.5,11.8,Math.abs(t.speed)/Kn),h=t.impact,d=e.rogue.velocity(t.position.x,t.position.z),u=(-.685*a+.728*c)*(.73+.27*Math.sin(1.72*s));for(const f of[-1,1])for(let m=0;m<14;m++){const v=-5.86+m*.91,g=m>11,p=t.speed<-.45?xt(3.4,6,v):1-xt(-4.18,-.81,v),_=2.18-2.05*Math.max(0,-v/6.76)**2.73,y=t.local(this.pt,f*(g?1.86:_),-.04,v),M=e.height(y.x,y.z),w=M-y.y,E=f>0?m:m+14,A=this.lastDepth[E];this.lastDepth[E]=w;const C=Number.isFinite(A)?xt(1.8,10,(w-A)/Math.max(.001,r)):0,x=Math.max(this.impacts[E]*Math.exp(-r*6.3),C*xt(-1.15,-.1,w));this.impacts[E]=x;const b=xt(-1.21,.07,w);if(b<.012)continue;const R=l*(.34+.596*p+(g?.48:0)),I=h*(.09+p*.49)+xt(.15,1.5,w)*.25+x*(.62+.59*p),F=b*Math.min(2.23,R+I),B=1-.19*f*u+.073*Math.sin(5.36*s+f*1.96+m*.26),H=Math.floor(r*(7+41*F)*b+o());for(let V=0;V<H;V++){const Y=y.x+(o()-.5)*.49,X=y.z+(o()-.5)*.67,ot=.71+Math.min(9.41,(.41+o()*1.04)*F*(1.57+2.74*p*B)),rt=(.23+.77*xt(.24,.87,x+.57*h))*p*(.49+.51*Math.cos(8.12*s+1.8*m+f*1.06))*xt(.47,1.14,F),Ct=f*(.73+(1.47+o()*2.07)*F),Kt=t.speed*(g?-.08:.37+.36*p)*(.64+o()*.67),he=a*Ct+c*Kt,Ot=c*Ct-a*Kt,$t=(.78+o()*1.26)*(.88+F*.33+p*.39),q=.42+.079*ot+o()*.29,J=s-r*o();if(this.cloud.emit(Y,M-.22,X,J,he,ot+d,Ot,q,$t,(.57+F*.385)*(.39+o()*.86),-.26+o()*.71,.45+o()*.48),rt>.374){const zt=Math.min(12.7,ot*(1.53+.38*o())+1.42*rt);this.cloud.emit(Y,M-.13,X,J,he*.89,zt+d,Ot*.94,q*1.19,$t*1.32,.42*rt,o()-.77,.48);for(let _t=0;_t<Math.floor(172*rt*this.detail);_t++){const qt=.75+o()*.46;this.drops.emit(Y+o()*.49-.24,M,X+o()*.65-.33,J,qt*he+o()*2.13-1.06,zt*(.56+.49*o())+d,qt*Ot+o()*2.2-1.1,q*(.81+o()*.53),.009+o()**2*.034,.42+o()*.39,0,.17+o()*.37)}}const vt=Math.floor((14+F*46)*this.detail+o());for(let zt=0;zt<vt;zt++){const _t=o(),qt=.34+o()*.94;this.drops.emit(Y+o()*.31-.155,M-.06+o()*.22,X+o()*.4-.2,J,he*qt+o()*2.77-1.385,ot*(.26+_t*1.15)+o()*.77+d,Ot*qt+o()*2-1,q*(.52+o()*.83),.007+o()**3*.033,.46+o()*.48,0,o()*.63)}}}this.breakers(e,s,r,n),this.crest(e,s,r,n),this.rainHits(t,e,n,s,r),this.drops.flush(),this.cloud.flush()}}const Ks=new L;function vn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ks.copy(t),Ks[n]=0,Ks.normalize();const l=.5*o/(o+a),h=1-Ks.angleTo(i)/c;return Math.sign(Ks[e])===1?h*l:a/(o+a)+l+l*(1-h)}class al extends Yi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,v=new L,g=.5/o;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:v.set(1,0,0),f[_+0]=vn(v,l,"z","y",r,n),f[_+1]=1-vn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),f[_+0]=1-vn(v,l,"z","y",r,n),f[_+1]=1-vn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),f[_+0]=1-vn(v,l,"x","z",r,t),f[_+1]=vn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-vn(v,l,"x","z",r,t),f[_+1]=1-vn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-vn(v,l,"x","y",r,t),f[_+1]=1-vn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),f[_+0]=vn(v,l,"x","y",r,t),f[_+1]=1-vn(v,l,"y","x",r,e);break}}static fromJSON(t){return new al(t.width,t.height,t.depth,t.segments,t.radius)}}const Se=[1251360,.54,.13],Fn=[1382428,.63,.07],En=[1649729,.33,.24],Dt=[8951970,.3,.8],Ut=[3160129,.39,.69],Rn=[12698038,.38,.27],je=[14504217,.34,.13],Ds=[9396786,.34,.69],_n=[11777181,.89,0],Dc=[16758358,.23,.04,14];class Ln{xyz=[];normals=[];color=[];material=[];indices=[];add(t,e,n,s,r){n&&t.applyMatrix4(new ve().compose(new L(...n),s??new pn,new L(...r??[1,1,1])));const o=t.getAttribute("position"),a=t.getAttribute("normal"),c=this.xyz.length/3,l=new pe(e[0]);for(let d=0;d<o.count;d++)this.xyz.push(o.getX(d),o.getY(d),o.getZ(d)),this.normals.push(a.getX(d),a.getY(d),a.getZ(d)),this.color.push(l.r,l.g,l.b),this.material.push(e[1],e[2],e[3]??0);const h=t.getIndex();if(h)for(let d=0;d<h.count;d++)this.indices.push(c+h.getX(d));else for(let d=0;d<o.count;d++)this.indices.push(c+d);t.dispose()}box(t,e,n,s=0,r=[0,0,0]){const o=s>0?new al(...e,1,s):new Yi(...e);this.add(o,n,t,new pn().setFromEuler(new tn(...r,"YXZ")))}rod(t,e,n,s,r=n,o=8){const a=new L(...e).sub(new L(...t)),c=a.length();if(c<1e-5)return;const l=new pn().setFromUnitVectors(new L(0,1,0),a.normalize()),h=[(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2];this.add(new Qc(r,n,c,o),s,h,l)}wire(t,e,n,s=t.length*3,r=!1,o=6){const a=new Fu(t.map(c=>new L(...c)),r);this.add(new nl(a,s,e,o,r),n)}sphere(t,e,n){this.add(new Po(1,16,10),n,t,void 0,e)}ring(t,e,n,s,r=[0,0,0],o=Math.PI*2){this.add(new el(e,n,10,Math.max(5,Math.ceil(5.5*o)),o),s,t,new pn().setFromEuler(new tn(...r)))}panel(t,e,n,s=!1){const r=new Re,o=[],a=[];for(let c=0;c<t.length;c++)if(o.push(...t[c],...e[c]),c){const l=(c-1)*2;s?a.push(l,l+2,l+1,l+1,l+2,l+3):a.push(l,l+1,l+2,l+1,l+3,l+2)}r.setAttribute("position",new oe(o,3)),r.setIndex(a),r.computeVertexNormals(),this.add(r,n)}finish(){const t=new Re;return t.setAttribute("position",new oe(this.xyz,3)),t.setAttribute("normal",new oe(this.normals,3)),t.setAttribute("albedo",new oe(this.color,3)),t.setAttribute("surface",new oe(this.material,3)),t.setIndex(this.indices),t}}function bx(i){for(const e of[-1,1]){const n=e*1.05;for(let r=0;r<3;r++){const o=.49+r*.224;i.rod([n,4.08,o],[e*1.44,4.08,o],.018,Ut)}i.rod([e*1.844,1.152,6.266],[e*1.393,1.152,6.266],.059,Fn),i.rod([e*.427,1.187,6.268],[e*.424,.067,6.238],.046,Ut),i.box([e*.702,1.036,6.271],[.358,.154,.042],Ut,.016),i.box([e*.702,1.032,6.296],[.317,.104,.018],Se,.008);for(let r=0;r<3;r++)i.box([e*.702,.992+r*.041,6.312],[.304,.012,.008],Dt);for(let r=0;r<9;r++){const o=5.648-.662*r,a=e*(2.066+.025*Math.sin(r));i.sphere([a,1.104-.018*o,o],[.021,.021,.021],Ds)}for(const r of[.58,.95]){const o=1.875*e;i.rod([o-.134,r,6.392],[o+.134,r,6.392],.028,Ut);for(const a of[-.097,.097])i.rod([o+a,r,6.386],[o+a,r,6.43],.023,Dt)}for(const r of[-2.463,.839])i.rod([1.45*e,2.17,r],[1.509*e,2.17,r],.138,Ut,.133,20),i.rod([1.502*e,2.17,r],[1.528*e,2.17,r],.108,Dt,.099,18),i.rod([1.53*e,2.17-.061,r],[1.53*e,2.17+.061,r],.018,Ds);i.box([e*1.515,1.736,-.654],[.126,.084,4.406],Ut,.018,[.058,0,0]);const s=e*1.272;i.wire([[e*1.452,1.788,1.576],[s,2.35,1.854],[s,3.61,1.813],[e*1.18,3.714,1.806],[e*.32,3.746,1.815],[e*.237,3.891,1.821]],.019,Fn,33);for(const r of[2.501,3.212,3.56])i.box([s,r,1.833],[.066,.041,.09],Dt);i.rod([1.398*e,1.53,2.118],[1.398*e,1.62,2.118],.057,Ut),i.rod([1.398*e,1.565,2.113],[1.398*e,1.716,2.348],.042,Dt);for(let r=0;r<4;r++)i.rod([e*.382,1.521,1.986+r*.074],[e*.382,1.555,1.986+r*.074],.013,Dt)}i.box([-.126,1.487,2.05],[1.078,.125,.338],Ut,.012);for(let e=0;e<6;e++)i.rod([-.627,1.557,1.946+.05*e],[.38,1.557,1.946+.05*e],.009,Dt);i.box([-1.179,1.501,3.088],[.742,.248,.715],Ut,.047,[.036,0,0]);for(const e of[2.813,3.378])i.box([-1.179,1.738,e],[.432,.434,.082],En,.039),i.rod([-1.179,1.845,e-.041],[-1.179,1.845,e+.041],.283,Ut,.283,24),i.rod([-1.179,1.845,e-.072],[-1.179,1.845,e+.072],.092,Dt,.079,14);const t=[];for(let e=0;e<=158;e++){const n=e*.49;t.push([-1.179+.2*Math.cos(n),1.845+.204*Math.sin(n),2.863+e*.00287])}i.wire(t,.02,_n,176),i.wire([[-1.366,1.86,3.283],[-1.457,1.756,3.42],[-1.606,1.406,3.672],[-1.775,1.36,4.33],[-1.788,1.318,5.11],[-1.683,1.33,5.654],[-1.451,1.496,5.938]],.023,_n,48),i.box([-.132,.999,6.294],[.546,.352,.066],En,.028);for(let e=0;e<8;e++){const n=Qt*e/8;i.rod([-.132+.212*Math.cos(n),.999+.127*Math.sin(n),6.31],[-.132+.212*Math.cos(n),.999+.127*Math.sin(n),6.354],.016,Dt)}i.ring([-.132,1,6.398],.094,.023,Ut,[0,Math.PI/2,0]),i.box([0,2.237,-5.248],[.697,.162,.832],Ut,.04,[.195,0,0]);for(const e of[-.178,.178])i.rod([e,2.24,-5.224],[e,2.572,-5.224],.079,Dt),i.rod([e,2.553,-5.224],[e,2.598,-5.224],.117,Ut);i.rod([0,2.325,-5.736],[0,2.583,-6.566],.039,Se),i.box([-.792,4.113,.13],[.623,.106,.61],je,.035),i.rod([-.792,4.136,.13],[-.792,4.291,.13],.211,Rn,.19,20),i.sphere([-.792,4.283,.13],[.19,.134,.19],Rn),i.ring([-.792,4.263,.13],.195,.01,Ut,[Math.PI/2,0,0])}function sd(i,t){const e=new Jc(t,t);e.minFilter=e.magFilter=hn;const n=new Mn(t,t,{depthTexture:e}),s=new ve;function r(o,a){i.updateMatrixWorld(),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.setRenderTarget(n),o.render(a,i)}return{camera:i,transform:s,depth:e,render:r}}function xh(i){const t=new cn(139,1,.24,8);return t.position.set(1.36*i,2.51,4.62),t.lookAt(.44*i,1.32,4.01),sd(t,512)}function wx(i){const t=new Yt(i,new Vu),e=xh(-1),n=xh(1),s=sd(new Gu(-8,8,8,-8,.1,46),1024),r=new ve,o=new L,a={portMatrix:{value:e.transform},stbdMatrix:{value:n.transform},portDepth:{value:e.depth},stbdDepth:{value:n.depth},skyMatrix:{value:s.transform},skyDepth:{value:s.depth}};let c=!0;return{uniforms:a,render(l,h,d){c&&(e.render(l,t),n.render(l,t),c=!1),r.makeRotationFromQuaternion(d.attitude).transpose(),o.copy(h.uLight.value).transformDirection(r),s.camera.position.copy(o).multiplyScalar(22),s.camera.position.y+=2.3,s.camera.lookAt(0,2.3,0),s.render(l,t)}}}const Sx=`uniform sampler2D portDepth, stbdDepth, skyDepth;
uniform mat4 portMatrix, stbdMatrix, skyMatrix;
float shadowMap(sampler2D field, mat4 transform, vec3 p, float bias, float spacing) {
  vec4 projected=transform*vec4(p,1.);
  if(projected.w<=0.)return 0.;
  vec3 q=.5*projected.xyz/projected.w+.5;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if(edge>.5||q.z>1.||q.z<0.)return 0.;
  float n=q.z-bias;
  float sum=0.;
  for (int i=-1;i<=1;i++)
    for(int j=-1;j<=1;j++){
      vec2 dp=vec2(float(i),float(j))*spacing;
      sum+=smoothstep(n-.00035,n+.00035,texture2D(field,q.xy+dp).r);
    }
  return sum/9.*(1.-smoothstep(.44,.50,edge));
}
`,Ex=`uniform sampler2D uSteel;
varying vec3 vTint, vFinish, vNormal, vWorld, vLocal, vAxis;

// Microfacet lobe with Schlick Fresnel, Trowbridge-Reitz distribution and
// correlated visibility, evaluated for the sky break and individual floods.
vec3 coat(vec3 n, vec3 v, vec3 l, vec3 base, vec3 f0, float rough) {
  vec3 h = normalize(l+v);
  float nl = sat(dot(n,l));
  float nv = max(.02,dot(v,n));
  float nh = sat(dot(n,h));
  float a2 = sq(rough*rough);
  float D = a2 / (3.14159 * sq((nh*a2-nh)*nh+1.0) + .000002);
  float gv = nl*sqrt(nv*nv*(1.-a2)+a2);
  float gl = nv*sqrt(nl*nl*(1.-a2)+a2);
  vec3 F = mix(f0,vec3(1.),fifth(1.-sat(dot(h,l))));
  vec3 spec = F*(.5*D)/(gv+gl+.0001);
  return (base * .66 + spec / (1. + spec*.46)) * nl;
}
vec3 flood(vec3 src, vec3 n, vec3 eye, vec3 base, vec3 f0, float r) {
  vec3 delta = src - vWorld;
  vec3 dir = normalize(delta);
  float spot = .17 + .83*smoothstep(-.55,.6,dir.y);
  return incandescent * (8.8*spot / (.73+dot(delta,delta))) *
    coat(n,eye,dir,base,f0,r);
}
// Water in shallow patches stretches each reflected light vertically. The
// horizontal component stays much narrower than the vertical lobe.
float wetPath(vec3 ray,vec3 source) {
  vec2 delta = ray.xz-source.xz;
  float fresnel = sat(.61+.47*(1.-source.y));
  return exp(-8.7*dot(delta,delta)-2.05*sq(ray.y-source.y))*fresnel;
}
void main() {
  vec3 axis = abs(normalize(vAxis));
  vec2 uv = axis.x>axis.z ? vLocal.zy : vLocal.xy;
  if (axis.y>.67) uv = vLocal.xz;
  float patina = texture2D(uSteel,uv*.355).r;
  float bead = texture2D(uSteel,uv*1.33).r;
  float weathering = sat((.69-patina)*6. + (.64-bead)*1.6);
  float drips = texture2D(uSteel, uv*vec2(.68,.272)).r;
  float run = smoothstep(.51,.74,drips);
  float streak = texture2D(uSteel,uv*vec2(1.131,.124)).r;
  float chips = smoothstep(.678,.729,patina - .37*(drips-.65));
  float rust = (1.-smoothstep(.575,.631,streak))*(1.-axis.y);
  float paint = (1.-smoothstep(.34,.64,vFinish.y))*(1.-axis.y);
  float plate = step(.86,axis.y)*smoothstep(.94,1.21,vLocal.y)*(1.-smoothstep(1.62,2.3,vLocal.y));
  float pool = texture2D(uSteel,uv*vec2(.113,.14)+.273).r;
  float pooled = smoothstep(.614,.673,pool*.46+patina*.54+.31*(bead-.64))*plate;
  float rough = clamp(vFinish.x*.77 + weathering*.2 + (bead-.62)*.43, .145,.91);
  rough = mix(rough,.19,pooled);
  float metal = vFinish.y;
  float lit = vFinish.z;
  vec3 n = normalize(vNormal);
  vec3 view = normalize(cameraPosition-vWorld);
  // Convert screen derivatives of the wet paint to a surface gradient.
  vec3 dx = dFdx(vWorld), dy = dFdy(vWorld);
  vec3 r1 = cross(dy,n), r2 = cross(n,dx);
  float det = dot(dx,r1);
  float relief = .036*patina + .012*bead + plate*(.139*drips+.172*pool);
  vec3 perturb = (dFdx(relief)*r1 + dFdy(relief)*r2) / max(.0000001,abs(det));
  n = normalize(n - sign(det)*clamp(perturb,vec3(-.19),vec3(.19)));
  float edge = fifth(1.-sat(dot(n,view)));
  vec3 base = vTint * (.39 + patina*1.12)*(.71+.31*run)*(1.-weathering*.75);
  base += vec3(.093,.051,.022)*smoothstep(.58,1.,weathering)*(.38+.45*metal);
  base *= 1.-.55*pooled;
  base = mix(base,vec3(.245,.237,.183)*(.51+patina),.64*paint*chips);
  base = mix(base,vec3(.126,.041,.012),paint*rust*.712);
  base += vec3(.11,.157,.182)*smoothstep(.658,.713,drips)*paint;
  vec3 f0 = mix(vec3(.045),base*.77,metal) + .054*pooled;
  vec3 diff = base*(1.-metal*.76);
  vec3 reflectRay = reflect(-view,n);
  vec3 env = vec3(.014,.024,.043) + smoothstep(-.23,.55,reflectRay.y) * vec3(.118,.167,.216);
  env += vec3(.071,.138,.204)*exp(-16.*sq(reflectRay.y-.09))*(.55+metal);
  env += glint(reflectRay,uLight,10.)*vec3(.44,.54,.68);
  float ambient = .2+.8*sat(n.y*.52+.52);
  ambient *= mix(.28,1.,smoothstep(-.46,.98,vLocal.y));
  // Recesses beneath the cabin eaves and the deckhouse/cockpit junction.
  vec3 wall = abs(vLocal-vec3(0.,2.5,-.71))-vec3(1.51,1.02,2.607);
  float foot = length(max(wall.xz,vec2(0.)));
  float ao = 1.-.64*exp(-foot*5.2 - 3.8*abs(vLocal.y-1.51));
  ao *= 1.-.69*exp(-foot*9.-9.*abs(vLocal.y-3.778));
  vec3 samplePos = vLocal+.019 * normalize(vAxis);
  float skylight = shadowMap(skyDepth,skyMatrix,samplePos,.00042,.00118);
  vec3 color = diff*vec3(.272,.361,.494)*ambient*(.55+.45*skylight);
  color += env*mix(f0,vec3(.91),edge)*(1.-rough*.44)*(.31+.69*skylight);
  if (uClear > 0.) {
    // Daylight: ambient from the sky, direct sun with its own highlight.
    vec3 dayAmbient = diff*uAmbient*ambient*(.55+.45*skylight)*1.6;
    vec3 daySun = uSunColor*(diff*sat(dot(n,uLight))*.9*skylight + 1.1*coat(n,view,uLight,diff,f0,max(rough,.3))*skylight);
    vec3 dayEnv = clearSky(vec3(reflectRay.x,max(reflectRay.y,.02),reflectRay.z))*mix(f0,vec3(.91),edge)*(1.-rough*.44)*(.31+.69*skylight);
    color = mix(color, dayAmbient + daySun + dayEnv, uClear);
  }
  color += vec3(.84,1.,1.33)*coat(n,view,uLight,diff,f0,max(rough,.33))*.75*skylight;
  color += uFlash * whiteFlash * (diff*ambient*.65 +
    1.95*coat(n,view,uBolt,diff,f0,max(rough,.25)) + env*.28);
  float aft = smoothstep(-1.93,1.88,vLocal.z);
  if (aft>.0) {
    float port=shadowMap(portDepth,portMatrix,samplePos,.00077,.0021);
    float starboard=shadowMap(stbdDepth,stbdMatrix,samplePos,.00077,.0021);
    vec3 left=flood(uDeckL,n,view,diff,f0,rough);
    vec3 right=flood(uDeckR,n,view,diff,f0,rough);
    color += aft * ((.094+port*1.47)*left+(.094+starboard*1.47)*right);
    vec3 l=normalize(uDeckL-vWorld);
    vec3 r=normalize(uDeckR-vWorld);
    float shine=wetPath(reflectRay,l)*port+wetPath(reflectRay,r)*starboard;
    color += incandescent * pooled * shine*2.57;
  }
  color += incandescent*(.39*diff+.019*edge) * exp(-.74*dot(vWorld-uCabin,vWorld-uCabin));
  if (vLocal.z<-2.4) {
    vec3 src = normalize(uSearch-vWorld);
    color += searchColor * (2.21*searchlight(vWorld)) * coat(n,view,src,diff,f0,rough);
  }
  color *= ao;
  float wash = exp(-sq((vLocal.y-.68)*1.27));
  color += env*(.013+.04*weathering)*wash;
  if (vLocal.z>6.16 && vLocal.y<1.33) {
    vec3 dx = vLocal-vec3(sign(vLocal.x)*1.02,.53,6.27);
    color += incandescent * (.016+.076*weathering) * exp(-3.2*length(dx));
  }
  if (lit < -.001) {
    // Interior light seen through salt-streaked glazing. Recessed bands
    // provide view-dependent parallax behind the glass.
    float tangent = axis.x>axis.z ? dot(view.xz,vec2(-uAxis.y,uAxis.x)) : dot(view.xz,uAxis.xy);
    vec2 shift = vec2(tangent,view.y) * vec2(.53,.38);
    float drops = texture2D(uSteel,uv*vec2(.73,.92)+vec2(0.,uTime*.022),-.83).r;
    float cleared=0.;
    if(vLocal.z < -3.24 && axis.z>.72) {
      // Invert the blade's angle to find the last pass in either direction.
      // Rain obscures the swept glass again between passes.
      float pivot = .882*floor(vLocal.x/.882+.5);
      vec2 point = vLocal.xy-vec2(pivot,2.762);
      float angle = atan(-point.x,point.y);
      float phase = uTime*4.24 + pivot*.18;
      float crossing = acos(clamp(angle/.383,-1.,1.));
      float since = min(mod(phase-crossing,6.283185),mod(phase+crossing,6.283185));
      float radius=length(point);
      float reach = smoothstep(.193,.226,radius)*(1.-smoothstep(.838,.881,radius));
      cleared = reach*(1.-smoothstep(.369,.399,abs(angle)))*exp(-.59*since);
      drops=mix(drops,.648,cleared*.86);
    }
    vec2 pane = uv - shift + vec2(.15,.076)*(drops-.65);
    float blinds = smoothstep(.025,.12,abs(fract(pane.x*1.27+.21)-.5));
    float line = smoothstep(2.81,3.79,pane.y);
    float cushion=abs(fract(.694*pane.x+.037)-.5);
    float chair = smoothstep(.091,.148,length(vec2(cushion,max(0.,pane.y-3.001)*.69)));
    float column = smoothstep(.0,.055,abs(fract(.67*pane.x-.1)-.5));
    float inside = (.129+.871*chair)*(.38+.62*column);
    float hot = exp(-7.*sq(fract(pane.x*.593+.37)-.5) - 29.*sq(pane.y-3.502));
    float rivulet = smoothstep(.647,.695,drops-.11*(drips-.646))*(1.-cleared);
    float grime = texture2D(uSteel,uv*1.075).r;
    float glass = sat((.28+line*.53+.61*hot)*(.6+.4*blinds)*(.38+patina*.94) + (drops-.645)*4.71);
    color *= .58;
    color += vec3(1.,.383,.067)*pow(-lit,1.6)*glass*1.54*(1.-edge)*inside*(.51+grime*.72);
    color += vec3(1.,.63,.26)*rivulet*.236*hot;
    color += (vec3(.23,.31,.391)+uFlash)*rivulet*.26;
    color += env*(.213+edge*.69);
  }
  color += max(0.,lit)*vTint;
  gl_FragColor = vec4(air(color,-view,length(cameraPosition-vWorld)),1.);
}
`,Li=i=>2.18-.123*Math.max(i/6.26,0)**3-2.105*Math.max(-i/6.76,0)**2.73,Di=i=>1.46-.035*i+.86*Math.max(-i/6.76,0)**2.4,_h=[3554366,.47,.32],_a=[6497052,.66,.12],so=[11845315,.24,.89],Mh=[6969660,.69,.02];function rd(i){const t=(c,l,h,d)=>{const u=Math.max(0,1-d);return[c*Li(l)*h,Di(l)*d,l+Math.max(-l/6.76,0)**5*u*1.04-Math.max(l/6.26,0)**3*Math.max(0,.31-d)*.37]},e=Array.from({length:41},(c,l)=>-6.76+l*.3255),n=[[1,1,En],[1,.86,En],[.977,.716,En],[.969,.622,Rn],[.935,.24,En],[.91,.13,Ut],[.86,-.11,En],[.65,-.42,_a],[.11,-.82,_a],[0,-.846,Ut]];for(const c of[-1,1]){let l=e.map(h=>t(c,h,1,1));for(let h=1;h<n.length;h++){const[d,u,f]=n[h],m=e.map(v=>t(c,v,d,u));i.panel(l,m,f,c===1),l=m}for(const[h,d]of[[.91,.095],[.8,.03],[.218,.037],[.998,.035]]){const u=e.map(f=>t(c,f,.94+.06*h,h));i.wire(u,d,h===.998?Dt:Fn,54,!1,8)}for(let h=-6.25;h<6.15;h+=.58){const d=t(c,h,.985,.754);i.sphere(d,[.018,.019,.019],Dt)}for(let h=0;h<7;h++){const d=5.42-h*1.6,u=c*Li(d),f=Di(d);i.rod([u*.966,f*.56,d],[u,f*.88,d],.008,Ut),i.box([u*.988,f*.85,d+.12],[.039,.065,.203],Se)}}const s=e.map(c=>t(1,c,1,1)),r=e.map(c=>t(-1,c,1,1));i.panel(r,s,_h,!0);for(const c of[-6.76,6.26]){const l=n.map(([d,u])=>t(-1,c,d,u)),h=n.map(([d,u])=>t(1,c,d,u));i.panel(l,h,En,c===6.26)}i.rod([0,-1.2,5.57],[0,-1.75,-4.84],.16,_a,.095),i.wire([[0,2.56,-6.775],[0,.9,-6.12],[0,-.1,-5.61],[0,-1.62,-4.84]],.073,Fn);for(const c of[2.23,3.16,4.09,5.02,5.95])i.rod([-Li(c),Di(c)+.004,c],[Li(c),Di(c)+.004,c],.009,Ut);for(const c of[-1,1])i.box([c*.88,1.355,4.15],[1.55,.047,1.28],Ut,.021,[.035,0,0]),i.box([c*.88,1.381,4.15],[1.49,.025,1.218],_h,.01,[.035,0,0]),i.box([c*.88,1.402,4.59],[.28,.02,.082],Se),i.rod([c*.88-.1,1.427,4.59],[c*.88+.1,1.427,4.59],.018,so);for(const c of[-1,1]){const l=[];for(const u of[-6.46,-5.42,-4.26,-3.05,-1.65,-.32,1.02,2.31,3.58,4.9,6.05]){const f=c*(Li(u)-.103),m=Di(u);i.rod([f,m,u],[f,m+.96,u],.027,Dt),i.rod([f,m-.02,u],[f,m+.095,u],.055,Ut),i.rod([f,m+.08,u],[f,m+.1,u],.059,so),l.push([f,m+.957,u])}i.wire(l,.032,so,54),i.wire(l.map(u=>[u[0],u[1]-.487,u[2]]),.021,Dt,48);const h=l[l.length-1],d=c===1?.89:.16;i.wire([h,[c*1.819,2.207,6.155],[c*d,2.207,6.155],[c*(d-.07),2.14,6.155],[c*(d-.07),1.24,6.155]],.031,Dt,24),i.rod([c*1.951,1.737,6.155],[c*(d-.07),1.737,6.155],.021,Dt),i.box([c*1.39,1.35,5.84],[.48,.12,.24],Ut,.037);for(const u of[-.124,.124]){const f=c*1.39+u;i.rod([f,1.37,5.84],[f,1.6,5.84],.065,Ut,.062,12),i.rod([f,1.586,5.84],[f,1.622,5.84],.092,Dt,.09,12)}for(const u of[1.54,2.72]){const f=c*(Li(u)+.18),m=Di(u),v=m-(u<2?.159:.293)+c*.034;i.wire([[f-c*.28,m+.95,u-.24],[f-c*.21,m+.89,u-.156],[f,v+.481,u],[f,v+.266,u]],.019,Se),i.rod([f,v,u],[f,v+.474,u],.057,Fn),i.sphere([f,v,u],[.263,.433,.265],Fn),i.rod([f,v+.331,u],[f,v+.402,u],.073,Ut)}for(const u of[2.16,3.63]){const f=c*(Li(u)-.1),m=Di(u)+.957,v=u>3?.117:-.019;for(let g=0;g<(u>3?7:5);g++){const p=[];for(let _=0;_<20;_++){const y=Qt*_/20,M=y*2+g*.82+u*c,w=(1-Math.cos(y))*.5;p.push([f+c*(.084+.024*g+.046*Math.cos(M)),m+.045-(.782+.027*g+v)*w+.031*Math.sin(M),u+(.143+.015*g+.127*w)*Math.sin(y)+.053*Math.cos(M)+w*v])}i.wire(p,.028,g%3===0?Mh:_n,28,!0,6)}for(const g of[-1,1]){const p=u+g*.105;i.wire([[f+c*.212,m-.13,p],[f+c*.217,m+.094,p],[f,m+.087,p],[f-c*.064,m,p],[f+c*.012,m-.114,p],[f+c*.104,m-.149,p]],.022,Mh,19,!0)}i.wire([[f,m-.19,u+.34],[f,m+.065,u+.32],[f+c*.098,m+.064,u+.22],[f+c*.174,m-.352,u+.223],[f+c*.203,m-.754-v,u+.192],[f+c*.216,m-.941-v,u-.035],[f+c*.16,m-.816-v,u-.246]],.022,_n)}i.box([c*1.9,.711,6.285],[.259,1.35,.245],Fn,.102,[0,0,-c*.095]),i.rod([c*.86,.046,6.141],[c*.86,.046,6.38],.162,Dt,.168,14),i.rod([c*.86,.046,6.382],[c*.86,.046,6.399],.116,Se,.116,14),i.box([c*1.02,.53,6.268],[.343,.127,.088],Ut,.026),i.box([c*1.02,.53,6.319],[.24,.071,.027],Dc,.012),i.rod([c*1.36,1.3,4.54],[c*1.36,2.56,4.54],.032,Dt),i.rod([c*1.36,2.34,4.54],[c*2.029,2.26,4.54],.023,Dt),i.rod([c*1.36,1.343,4.54],[c*1.36,1.438,4.54],.078,Ut),i.box([c*1.36,2.601,4.494],[.292,.183,.169],Ut,.032,[.52,0,0]),i.box([c*1.36,2.559,4.585],[.238,.122,.035],Dc,.012,[.52,0,0])}i.wire([[-.26,3.48,-6.46],[-.131,3.56,-6.667],[.131,3.56,-6.667],[.26,3.48,-6.46]],.033,so);for(const c of[.78,1.31])i.wire([[c,1.22,5.975],[c,1.47,6.12],[c,1.475,6.394],[c,1.354,6.485],[c,.013,6.383]],.028,Dt),i.rod([c,.42,6.21],[c,.42,6.43],.028,Dt);for(let c=0;c<5;c++)i.rod([.77,1.19-.257*c,6.482-.019*c],[1.32,1.19-.257*c,6.482-.019*c],.033,Dt);const o=[-1.172,1.965,6.232];i.ring(o,.31,.089,je);const a=[];for(let c=0;c<4;c++){const l=c*Qt/4+.52;i.ring(o,.31,.091,Rn,[0,0,l],.264);for(const h of[l,l+.261]){const d=[o[0]+.31*Math.cos(h),o[1]+.31*Math.sin(h),o[2]];i.ring(d,.092,.005,Ds,[Math.PI/2,l,0])}}for(let c=0;c<32;c++){const l=c*Qt/32,h=.404+.024*Math.cos(4*l);a.push([o[0]+h*Math.cos(l),o[1]+h*Math.sin(l),o[2]])}i.wire(a,.012,_n,40,!0)}const Tx=i=>[2570311,.17,.21,-i],Ic=[16714757,.28,.4,6],Ax=[65472,.28,.32,5],yh=[16775391,.22,.13,11],vs=[10302482,.51,.15];function $s(i,t,e,n,s,r){const o=(a,c,l,h)=>{i.box([t[0]+Math.sin(s)*a,t[1],t[2]+Math.cos(s)*a],[e+c,n+c,l],h,.048,[0,s,0])};o(0,.136,.113,vs),o(.035,.11,.098,Dt),o(.065,.069,.094,Fn),o(.088,0,.062,Tx(r))}function od(i){i.box([0,2.052,-.69],[2.98,1.596,5.103],vs,.189),i.box([0,2.414,-.735],[2.962,.967,5.063],je,.153),i.box([0,3.196,-.708],[2.809,1.44,4.947],je,.178),i.box([0,3.96,-.71],[3.095,.227,5.284],je,.101),i.box([0,3.855,-.71],[3.068,.061,5.24],vs,.022);for(const t of[-1,1]){for(let e=0;e<5;e++){const n=1.084-e*.888;$s(i,[t*1.394,3.241,n],.674,.845,Math.PI/2*t,[.82,.52,.94,.68,.35][e]),i.box([1.501*t,2.753,n],[.064,.046,.823],Ut,.012);for(const s of[-.344,.344])i.rod([1.446*t,2.332,n+s],[1.506*t,2.332,n+s],.024,Dt);i.rod([1.47*t,2.412,n],[1.47*t,2.41,n+.802],.017,vs)}i.rod([t*1.559,2.55,1.65],[t*1.559,2.55,-2.956],.026,Dt);for(let e=0;e<5;e++){const n=1.63-e*1.11;i.rod([t*1.44,2.55,n],[t*1.568,2.55,n],.02,Ut)}i.box([t*1.421,3.36,1.569],[.085,.475,.178],Ut,.027);for(let e=0;e<8;e++)i.box([t*1.481,3.17+e*.052,1.57],[.041,.017,.163],Dt);i.wire([[t*1.365,4.038,1.502],[t*1.365,4.319,1.432],[t*1.365,4.355,1.304],[t*1.365,4.355,-2.599],[t*1.365,4.295,-2.77],[t*1.365,4.02,-2.81]],.022,Dt);for(const e of[.58,-.42,-1.4,-2.343])i.rod([t*1.365,4.01,e],[t*1.365,4.355,e],.021,Dt);i.box([t*1.479,4.104,-1.7],[.172,.148,.324],Se,.029),i.box([t*1.514,4.143,-1.734],[.135,.079,.167],t===1?Ax:Ic,.031),i.box([t*1.321,2.062,-.933],[.421,.951,1.438],je,.043),i.box([t*1.537,2.06,-.933],[.028,.785,1.309],vs);for(let e=0;e<11;e++)i.box([t*1.554,1.731+e*.065,-.933],[.045,.028,1.21],Ut);i.box([t*1.33,1.658,-3.567],[.454,.36,.359],Ut,.046),i.rod([t*1.33,1.745,-3.567],[t*1.33,2.3,-3.567],.16,Dt,.111),i.rod([t*1.33,2.28,-3.567],[t*1.33,2.333,-3.567],.144,Se)}for(const t of[-.882,0,.882])$s(i,[t,3.24,-3.166],.707,.9,Math.PI,t===0?.29:.6),i.rod([t,2.762,-3.265],[t,2.762,-3.329],.038,Dt,.031,12);i.box([-.125,2.568,1.834],[1.055,2.106,.158],Ut,.075),i.box([-.125,2.58,1.918],[.94,2.008,.061],En,.056),$s(i,[-.125,3.145,1.943],.707,.755,0,.61),$s(i,[.807,3.206,1.775],.66,.837,0,1.16),$s(i,[-.993,3.201,1.761],.406,.816,0,.18),i.rod([.223,2.528,1.944],[.223,2.528,2.024],.041,Ds),i.rod([.057,2.528,2.012],[.248,2.528,2.012],.016,Dt);for(const t of[1.808,2.47,3.394])i.box([-.612,t,1.948],[.147,.086,.047],Dt,.017);i.box([.922,2.077,1.929],[.67,.81,.271],Dt,.033),i.box([.922,2.049,2.075],[.58,.69,.029],Ut,.021),i.box([.922,2.142,2.103],[.226,.129,.031],Se),i.box([.922,2.142,2.124],[.172,.071,.012],[7787717,.4,.22,.54]);for(const t of[-1.405,-.947])i.wire([[t,1.417,2.121],[t,3.789,2.13],[t,4.262,2.064],[t,4.309,1.886],[t,4.04,1.713]],.025,Dt);for(let t=0;t<9;t++)i.rod([-1.4,1.579+t*.301,2.144],[-.948,1.579+t*.301,2.144],.024,Dt);i.box([.734,1.719,2.782],[1.151,.668,.833],Dt,.062),i.box([.734,2.032,2.782],[1.208,.113,.855],Rn,.043);for(const t of[.324,1.14])i.box([t,1.969,3.202],[.104,.2,.046],Ut,.018),i.box([t,2.095,2.77],[.048,.031,.824],Se);i.box([0,4.078,-1.015],[1.702,.087,1.989],vs,.028);for(const t of[-.17,-.67,-1.17,-1.67])i.box([0,4.111,t],[1.632,.063,.048],je)}function ad(i){i.box([0,4.163,1.054],[.674,.235,.75],Ut,.04),i.rod([0,4.22,1.054],[0,7.26,1.054],.092,Ut,.056);for(const e of[-1,1]){i.rod([.285*e,4.12,1.054+.214],[.121*e,6.961,1.054],.045,Ut,.023),i.rod([.282*e,4.128,1.054-.22],[.126*e,6.914,1.054],.035,Dt,.021),i.rod([e*1.347,4.121,1.751],[e*.18,6.817,1.054],.012,Dt),i.rod([e*1.515,2.299,4.448],[e*.414,6.893,1.054],.012,Ut),i.rod([e*.426,6.841,1.054],[e*1.29,4.12,-2.64],.009,Se),i.wire([[e*1.284,4.139,-2.639],[e*.986,5.111,-1.265],[e*.18,6.85,1.054]],.01,Se);for(let n=0;n<7;n++){const s=4.328+n*.337;i.rod([e*(.283-n*.02),s,1.054+.16],[e*(.283-n*.02),s,1.054-.15],.014,Dt)}}for(const[e,n]of[[4.602,.42],[5.552,.739],[6.11,.78],[6.893,1.236]])i.box([0,e,1.054],[n,.056,.414],Ut,.018);i.rod([0,5.821,1.204],[0,5.821,1.429],.151,Dt,.129,16),i.rod([0,5.821,1.436],[0,5.821,1.45],.107,yh,.107,16),i.rod([.32,6.92,1.054],[.32,7.144,1.054],.161,Rn,.128,16),i.sphere([.32,7.155,1.054],[.146,.077,.15],Rn),i.rod([-.423,6.911,1.054],[-.423,7.13,1.054],.09,Se),i.rod([-.423,7.014,1.054],[-.423,7.14,1.054],.092,Ic,.081),i.sphere([-.423,7.149,1.054],[.081,.044,.081],Ic),i.rod([0,7.268,1.054],[0,7.855,1.054],.041,Se,.031),i.rod([0,7.81,1.054],[0,7.939,1.054],.038,yh);for(const e of[-.987,.948]){const n=e>0?7.015:6.371;i.rod([e,4.024,-2.033],[e,4.27,-2.033],.086,Dt),i.rod([e,4.269,-2.033],[e,4.731,-2.033],.036,Se,.023),i.rod([e,4.731,-2.033],[e,n,-1.85],.014,Rn,.009),i.rod([e,4.349,-2.033],[e,4.423,-2.033],.047,je)}i.rod([0,4.181,-2.258],[0,4.503,-2.258],.089,Ut),i.box([0,4.534,-2.265],[.492,.221,.213],Dt,.028,[-.223,0,0]),i.box([0,4.508,-2.372],[.41,.146,.033],Dc,.012,[-.223,0,0])}function Rx(){const i=new Ln;return i.rod([0,0,0],[0,.226,0],.102,Rn,.081),i.box([0,.248,0],[1.646,.114,.193],Rn,.042),i.box([0,.198,0],[1.609,.043,.18],Dt,.017),i.finish()}function Cx(){const i=new Ln;return i.rod([0,0,0],[.021,.54,-.012],.013,Ut,.008),i.rod([.021,.548,-.012],[0,.548,.028],.017,Dt),i.rod([0,.212,.028],[0,.871,.028],.014,Fn),i.rod([0,.218,.042],[0,.86,.042],.007,Se),i.finish()}const Px=[2764598,.42,.28],Lx=[1908514,.4,.3],Dx=[1447963,.36,.34],Ix=[13225168,.4,.3],zx=[4870232,.42,.3],zc=6.32,Ux=1.05;function Fx(i){return i==="Suzuki"?Lx:i.startsWith("Mercury")?Dx:Px}function Nx(i,t,e,n){const s=Fx(n),r=(o,a,c)=>[t+o*e,Ux+a*e,zc+c*e];i.box(r(0,.05,.08),[.46*e,.42*e,.16*e],Ut,.02),i.rod(r(0,-.2,.26),r(0,.45,.26),.07*e,Dt),i.box(r(0,-.35,.34),[.3*e,.9*e,.42*e],Ut,.05),i.box(r(0,-.98,.3),[.12*e,.5*e,.56*e],Se,.04),i.sphere(r(0,-1.28,.42),[.11*e,.11*e,.34*e],Se),i.box(r(0,-1.12,.1),[.02*e,.26*e,.6*e],Se,0),i.rod(r(0,-1.28,.62),r(0,-1.28,.78),.05*e,Dt);for(let o=0;o<3;o++){const a=o/3*Math.PI*2;i.box(r(Math.sin(a)*.14,-1.28+Math.cos(a)*.14,.73),[.26*e,.07*e,.03*e],Dt,.01,[.35,0,a])}i.box(r(0,.62,.3),[.5*e,.72*e,.68*e],s,.08),i.box(r(0,1.02,.3),[.44*e,.1*e,.6*e],zx,.03),i.box(r(0,.55,.65),[.42*e,.05*e,.03*e],Ix,.005),i.box(r(0,.3,-.06),[.2*e,.16*e,.1*e],Fn,.03)}function kx(i){const t=new Ln,e=i.list.length,n=Math.max(...i.list.map(o=>o.size)),s=Math.min(.92,3.2/Math.max(1,e))*(.6+.4*n);i.list.forEach((o,a)=>{const c=(a-(e-1)/2)*s;Nx(t,c,.78*o.size,o.brand)});const r=t.finish();return r.computeBoundingSphere(),r}class Ox{group=new Ae;mesh=null;key="";material;constructor(t){this.material=t}set(t){t.key!==this.key&&(this.key=t.key,this.mesh&&(this.group.remove(this.mesh),this.mesh.geometry.dispose()),this.mesh=new Yt(kx(t),this.material),this.group.add(this.mesh))}update(t,e){this.group.position.set(0,0,zc),this.group.rotation.set(-e*.12,-t*.5,0,"YXZ"),this.mesh&&this.mesh.position.set(0,0,-zc)}}function Bx(i){const t=new Ln;rd(t),od(t),bx(t),ad(t);const e=t.finish(),n=wx(e),s=new jt,r=new Ue({uniforms:{...i,...n.uniforms,toHull:{value:s}},vertexShader:`
      uniform mat3 toHull;
      uniform vec3 uHull;
      attribute vec3 albedo, surface;
      varying vec3 vTint, vFinish, vNormal, vWorld, vLocal, vAxis;
      void main() {
        vTint=albedo; vFinish=surface;
        vNormal=mat3(modelMatrix)*normal;
        vWorld=(modelMatrix*vec4(position,1.)).xyz;
        vLocal=toHull*(vWorld-uHull);
        vAxis=toHull*vNormal;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }`,fragmentShader:Cn+Sx+Ex}),o=new Ae,a=new Yt(e,r),c=new Yt(Rx(),r);c.position.set(0,6.98,1.054);const l=Cx(),h=[-.882,0,.882].map(u=>{const f=new Yt(l,r);return f.position.set(u,2.762,-3.329),f}),d=new Ox(r);return o.add(a,c,...h,d.group),{group:o,update(u,f,m){n.render(m,i,u),d.set(u.stage),d.update(u.rudder,u.plane),o.position.copy(u.position),o.quaternion.copy(u.attitude),o.updateMatrix(),s.setFromMatrix4(o.matrix).transpose(),c.rotation.y=f*1.65;for(const v of h)v.rotation.z=.383*Math.cos(f*4.24+v.position.x*.18)}}}class cl{vertices=[];coords=[];indices=[];tags=[];patch(t,e,n,s){const r=this.vertices.length/3;for(let o=0;o<=e;o++)for(let a=0;a<=t;a++){const c=a/t,l=o/e,[h,d,u]=s(c,l);if(this.vertices.push(h,d,u),this.coords.push(c,l),this.tags.push(n),a===t||o===e)continue;const f=r+a+o*(t+1),m=f+t+1;this.indices.push(f,f+1,m,m,f+1,m+1)}}geometry(){const t=new Re;return t.setAttribute("position",new oe(this.vertices,3)),t.setAttribute("uv",new oe(this.coords,2)),t.setAttribute("part",new oe(this.tags,1)),t.setIndex(this.indices),t.computeVertexNormals(),t}}const ll=`uniform vec3 uHull;

// Find the apparent depth through a mean air/water interface. For a point
// D metres below the sea, Snell's law gives d = D * tan(thetaWater) /
// tan(thetaAir). Solve for d at fixed horizontal range with four Newton
// steps. The live small-wave normal then perturbs the ray in the ocean pass.
vec4 projectBelow(vec3 local) {
  vec3 p=(modelMatrix*vec4(local,1.)).xyz;
  float plane = min(cameraPosition.y-1.,uHull.y*.53);
  float h=cameraPosition.y-plane;
  float depth=max(.001,plane-p.y);
  vec2 horizontal=p.xz-cameraPosition.xz;
  float k=(1.-.75*.75)*dot(horizontal,horizontal);
  float apparent=.75*depth;
  for (int i=0; i<4; i++) {
    float a=h+apparent;
    float den=1./(a*a+k);
    float q=.75*depth*sqrt(den);
    apparent=clamp(apparent-(apparent-q*a)/max(.07,1.-q*k*den),0.,depth);
  }
  p.y=plane-apparent;
  return projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Hx=`attribute float part;
uniform float uTime;
varying vec3 vSkin, vNormalEye, vEye;
varying vec2 vUv;
varying float vPart;
void main() {
  float t = uTime;
  vec3 p = position;
  float pendulum = t*.91 + .104*max(p.x,-21.);
  float tail = smoothstep(0.,29.,8.-p.x);
  float roll = .108*sin(.77*t+1.8);
  p.y += sin(pendulum)*tail*4.3 + .55*sin(t*.86) + roll*p.z;
  p.x += tail*tail*(.69-.62*cos(2.*pendulum));
  p.z += tail*1.86*sin(.83*t+position.x*.093);
  if (part > 1.5 && part < 2.5) {
    p.y += 1.96*uv.x*sin(t*.74-1.53*uv.x+sign(p.z)*.5);
    p.x += uv.x*1.46*cos(t*.96+sign(p.z));
  }
  vec4 eye = modelViewMatrix*vec4(p,1.);
  vEye = -eye.xyz;
  vSkin = position;
  vPart = part;
  vUv = uv;
  vNormalEye = normalMatrix*normal;
  gl_Position = projectBelow(p);
}
`,Vx=`uniform sampler2D uFoam, uSteel;
uniform float uTime;
uniform float uFlash;
varying vec3 vSkin, vNormalEye, vEye;
varying vec2 vUv;
varying float vPart;
float square(float x) {return x*x;}
float spots(vec2 uv) {
  vec2 cell = floor(uv);
  vec2 seed = fract(sin(vec2(dot(cell,vec2(127.1,311.7)), dot(cell,vec2(269.5,183.3))))*43758.545);
  vec2 q = fract(uv)-.21-.58*seed;
  return smoothstep(.48,.99,seed.x) * exp(-dot(q,q)*61.);
}
void main() {
  vec3 p=vSkin;
  float t=uTime;
  float fin = step(.5,vPart);
  vec2 skinUV=mix(vec2(p.x,25.*vUv.y),p.xz,fin);
  float n=texture2D(uSteel,skinUV*vec2(.046,.087)).r;
  float grain=texture2D(uFoam,skinUV*vec2(.091,.147)).r;
  float tiny=texture2D(uFoam,skinUV*vec2(.45,.67)+grain*.012).r;
  vec3 normal=normalize(vNormalEye);
  float rim = pow(max(0.,1.-abs(dot(normal,normalize(vEye)))),2.13);
  float back = 1.-smoothstep(.037,.219,abs(vUv.y-.5));
  float jaw = smoothstep(11.,18.,p.x);
  float pleats = (.5+.5*cos(235.*vUv.y + p.x*.26))*smoothstep(.207,.38,abs(vUv.y-.5))*smoothstep(-3.,14.,p.x);
  float rostrum = exp(-square((abs(vUv.y-.5)-.24+.0018*(p.x-16.))/.016))*jaw;
  float ribs = .5+.5*cos(55.*vUv.x+sin(p.z*.5));
  float edge = mix(rim+.29*rostrum,.22+.23*ribs+rim,fin);
  float shine = .67+.28*sin(t*.82+p.x*.19+p.z*.23);
  float skin = .51+.54*grain+.28*tiny+.42*n;
  vec3 blue = vec3(.002,.027,.053)*skin*(1.03-.89*back);
  vec3 luminous=vec3(.023,.48,1.);
  float seeds = spots(skinUV*1.38)+.45*spots(skinUV*2.71);
  float specks = seeds * smoothstep(.09,.63,grain+.37*n) * (.54+shine);
  float streak = exp(-square((abs(vUv.y-.5)-.175-.042*sin(p.x*.23))/.079));
  float mantle = .18+.82*smoothstep(.0,.85,.59*grain+.49*n+.3*tiny);
  float veins = smoothstep(.38,.83,grain*1.15+.27*n+.31*tiny);
  float flank = (1.-fin)*(.52*streak*mantle+.068*pleats)*(.32+.92*veins);
  float luminousEdge = (.33+.7*shine)*edge*(.57+mantle);
  blue += luminous*(.015*skin + flank + luminousEdge + 1.45*specks);
  blue += vec3(.15,.7,.93)*pow(max(.0,grain+.33*tiny-.34),2.)*(1.36*streak+1.5*fin+.26);
  blue *= .46+.59*smoothstep(-3.4,3.2,p.y+.92*grain)+.23*shine;
  if(vPart>3.5) blue = vec3(.29,1.3,2.2);
  gl_FragColor=vec4(blue*(.91+.25*shine+.135*uFlash),1.);
}
`,ro=[[26.2,.24,.04,.04],[26.12,.23,1.65,1.2],[25.89,.21,2.98,2.06],[25.43,.19,4.12,2.84],[24.6,.18,5.08,3.57],[23,.15,5.85,4.05],[20,.09,6.29,4.41],[17,.01,6.52,4.73],[14,0,6.61,4.92],[11,-.06,6.62,5.03],[7,-.12,6.6,5.28],[3,-.14,6.45,5.39],[0,-.09,6.18,5.36],[-4,.06,5.51,4.97],[-8,.16,4.41,4.25],[-11,.19,3.21,3.44],[-14,.1,2.01,2.46],[-17,-.03,1.19,1.72],[-19,-.04,1.02,1.03],[-21.3,-.07,1.74,.58],[-23.8,-.09,1.21,.19],[-24.3,-.09,.02,.02]];function Gx(){const i=new cl;i.patch(80,56,0,(t,e)=>{const n=t*(ro.length-1),s=Math.min(ro.length-2,Math.floor(n)),r=ro[s],o=ro[s+1],a=n-s,[c,l,h,d]=r.map((g,p)=>g+(o[p]-g)*a),u=Qt*(e-.5),f=Math.cos(u),m=Math.sin(u),v=Math.exp(-(((c-19)/5.2)**2))*(.39*Math.exp(-m*m*54)+.12*Math.cos(m*11));return[c,l+d*f+v*Math.max(0,f),h*m]});for(const t of[-1,1])i.patch(44,16,1,(e,n)=>{const s=n*Qt,r=(1-e**2.8)**.58,o=-18.7-9.3*e**1.84,a=-23.9-4.1*e-1.79*Math.sin(e*5.85)-.094*Math.sin(74*e);return[o-(o-a)*(.5+.5*Math.cos(s)),-.08-.53*e+1.07*e**4+Math.sin(s)*.75*r,t*e*11.34]}),i.patch(50,16,2,(e,n)=>{const s=Qt*n,r=(1-e**2.35)**.54,o=9.7-10.1*e+1.12*Math.sin(e*3.6),a=t*(4.54+9.45*e),c=(Math.sin(e*67)*.109+Math.cos(e*36)*.087)*r;return[o+r*(3.15+.63*Math.sin(e*5.3))*Math.cos(s)+c,-1.32-2.13*Math.sin(e*2.46)+r*(.63*Math.sin(s)+.2*Math.cos(s)),a]}),i.patch(14,10,4,(e,n)=>{const s=Qt*e,r=Math.PI*n;return[15.34+.28*Math.cos(s)*Math.sin(r),.36+.19*Math.cos(r),t*(6.54+.13*Math.sin(s)*Math.sin(r))]});return i.patch(18,12,3,(t,e)=>{const n=(1-t)**.77;return[-8.25-2.93*t+2.13*Math.cos(e*Qt)*n,3.55+1.76*t,.45*n*Math.sin(e*Qt)]}),i.geometry()}function Wx(i){return new Yt(Gx(),new Ue({uniforms:{uHull:i.uHull,uFoam:i.uFoam,uSteel:i.uSteel,uTime:i.uTime,uFlash:i.uFlash},side:ln,vertexShader:ll+Hx,fragmentShader:Vx}))}const Xx=`attribute float part;
uniform float uTime;
varying vec2 vUv;
varying vec3 vGlow;
varying float vPart;
void main() {
  vec3 p=position;
  vec3 origin=instanceMatrix[3].xyz;
  float seed = dot(origin,vec3(.873,2.13,.267));
  float t = uTime;
  float phase = seed+t*(1.92+.47*sin(seed));
  float beat = .5+.5*cos(phase);
  float contraction = beat*beat*beat;
  p.xz *= (1.-.28*contraction);
  if (part<.5) {
    p.y *= .94+.31*contraction;
    p.y -= .08*sin(phase-uv.x*3.1);
  } else {
    float u=uv.x;
    p.x += u*(1.56+.37*sin(phase-u*6.3)+.19*sin(seed+position.z*3.2+u*16.-t*2.37));
    p.z += u*(.61+.41*sin(phase*.68+u*8.1+position.x*1.98));
  }
  vec4 animal = instanceMatrix*vec4(p,1.);
  animal.xyz += vec3(.42*cos(t*.83+seed),.37*sin(phase-.76),.65*sin(seed+.39*t));
  float depth = smoothstep(-5.,2.4,origin.y);
  vGlow = vec3(.37+.63*depth,.5+.5*sin(seed*3.9),beat);
  vUv=uv;
  vPart=part;
  gl_Position=projectBelow(animal.xyz);
}
`,qx=`varying vec2 vUv;
varying vec3 vGlow;
varying float vPart;
void main() {
  float r=vUv.x;
  float theta = vUv.y*6.2831853;
  vec3 fire=mix(vec3(1.,.119,.046),vec3(1.,.506,.128),vGlow.y);
  float light;
  if (vPart < .5) {
    float scallop = exp(-pow(abs(r-.84-.034*cos(theta*10.))*14.,2.));
    float radial = pow(.5+.5*cos(theta*20.+.32*sin(r*12.)),8.);
    float lobes = exp(-pow(abs(r-.24-.127*sin(theta*4.))*20.,2.));
    light=.129+.21*(1.-r)+.92*scallop+.57*lobes+.35*radial*r;
    fire=mix(fire,vec3(1.,.65,.29),lobes*.56+.36*scallop);
  } else {
    light = (vPart < 1.5 ? .39+.21*sin(r*32.) : .68)*(1.-r*r);
  }
  gl_FragColor=vec4(fire*light*vGlow.x*(.78+.44*vGlow.z),1.);
}
`;function Yx(i,t){const e=nn(37562),n=new cl;n.patch(t?9:14,40,0,(o,a)=>{const c=a*Qt,l=Math.sin(1.79*o)*(1+.028*Math.cos(10*c)*o);return[l*Math.cos(c),.76*Math.cos(o*1.79)+.081*o**4*Math.sin(10*c),l*Math.sin(c)]});for(let o=0;o<16;o++){const a=o%4===0,c=o*Qt/16,l=a?2.73:2.18+e()*2.57;n.patch(t?9:16,1,a?1:2,(h,d)=>{const u=a?.32+.12*Math.cos(h*17+c):.91-h*.48,f=(d-.5)*(a?.38+.16*Math.cos(h*29+c):.067)*(1-h**4),m=c+.38*Math.sin(h*4.7+c)+.76*h;return[u*Math.cos(c)+f*Math.cos(m),-.081-l*h,u*Math.sin(c)+f*Math.sin(m)]})}const s=new Du(n.geometry(),new Ue({uniforms:{uHull:i.uHull,uTime:i.uTime},transparent:!0,blending:bo,depthWrite:!1,side:ln,forceSinglePass:!0,vertexShader:ll+Xx,fragmentShader:qx}),t?83:117),r=new en;for(let o=0;o<s.count;o++){const a=o%7,c=e()*Qt,l=Math.sqrt(e()),h=13*Math.sin(a*2.33)+16*Math.cos(c)*l,d=(a-3)*13.5+15*Math.sin(c)*l;r.position.set(h,1.9-6.4*e(),d),r.rotation.set(-.19+e()*.78,(e()-.5)*.95,.39+.43*e()),r.scale.setScalar(.23+e()**1.67*1.19),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}return s.frustumCulled=!1,s}const Kx=`attribute float part;
varying vec2 vUv;
varying vec3 vPoint;
varying float vPart;
void main() {
  vPart=part;
  vPoint=position;
  vUv=uv;
  gl_Position=projectBelow(position);
}
`,$x=`uniform sampler2D uFoam,uSteel;
uniform float uTime;
varying vec2 vUv;
varying vec3 vPoint;
varying float vPart;

void main() {
  vec3 p=vPoint;
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  float r=length(p.xz);
  float t=uTime;
  float f=fract(vPart);
  float part=floor(vPart);
  vec2 uv=mix(vec2(p.x+p.z,p.y),p.xz,abs(n.y));
  float granite=texture2D(uSteel,uv*.043+f).r;
  float fracture=texture2D(uFoam,uv*.038+f).r;
  float corrosion=texture2D(uFoam,uv*.18-f).r;
  float vein=texture2D(uFoam,p.xz*.034+vec2(.12,-.085)*t+.029*fracture).r;
  float grain=.21+.84*granite+.56*fracture+.32*corrosion;
  vec2 d=min(vUv,1.-vUv);
  float edge=1.-smoothstep(.0,.058,min(d.x,d.y));
  float relief=smoothstep(.006,.025,abs(d.x-.14));
  float glyph=step(.49,fract(vUv.y*13.+f*12.))*step(.24,d.y)*step(.4,d.x);
  vec3 light = vec3(21.,22.,-33.) - p;
  vec3 axis=normalize(light);
  float cone = exp(-dot(light.xz,light.xz)*.00044);
  float caustic = texture2D(uFoam,p.xz*.008+vec2(.27,-.16)+.014*t).r;
  float key=max(0.,dot(n,axis));
  float exposed=smoothstep(-19.,4.,p.y);
  float inner=smoothstep(16.,34.,r);
  float lit=.037+.93*key+.31*edge+.22*vein;
  float trim=(1.-relief)*.34+glyph*.51;
  float special=step(2.5,part)*(1.-step(3.5,part));
  float stone=grain*lit*(.57+1.6*f)*(.34+.68*inner);
  stone*=1.-trim*special*.76;
  vec3 color=stone*vec3(.028,.103,.14);
  color+=vec3(.048,.29,.34)*vein*vein*(.39+key)*(.38+.86*exposed);
  color+=vec3(.027,.15,.16)*edge*corrosion;
  color+=vec3(.18,.84,.79)*trim*special*(.29+fracture*.54);
  if (part==2.) color=vec3(.067,.376,.39)*(.62+fracture);
  if (part>3.5) {
    color=vec3(.021,.047,.069)*grain*(.11+.86*key)*(.34+.91*vein);
  }
  float depth=max(0.,-p.y);
  float absorb=exp(-depth*.038)*(.51+.72*exposed);
  float fade=exp(-max(0.,r-49.)*.016);
  vec3 fog=vec3(.001,.023,.039)*(.18+.82*inner);
  float beam = .24+cone*(.68+.92*caustic)+.34*caustic+.18*vein;
  vec3 dust = vec3(.019,.068,.082)*cone*caustic;
  color=(color*beam*absorb+ dust*(.39+vein))*fade+fog*(.41+vein*.37)*(1.-.66*exposed);
  color*=.53+.47*smoothstep(12.,26.,r);
  // Extinction in the intervening water column. Falling silt cuts broad
  // moving shafts into the grazing light well above the seabed.
  vec2 uvLight=p.xz*.0065+vec2(.003,-.004)*t;
  float column = texture2D(uFoam,uvLight+vec2(.017,.051)*p.y*.037).r;
  float plume = texture2D(uFoam,uvLight*.47+.42).r;
  vec3 veil=vec3(.001,.0093,.020)*(.21+.74*column+.28*plume)*(.19+.87*inner);
  color = (color*vec3(.48,.72,.84)*(.76+column*.51+plume*.25)+veil)*(.49+.61*fade);
  color *= .14+.86*smoothstep(-94.,-26.,p.y);
  gl_FragColor=vec4(color,1.-smoothstep(69.,135.,r));
}
`;function js(i){const t=(e,n)=>Math.exp((Math.cos(i-e)-1)*n);return Math.min(1,1.08*t(-.62,18)+.83*t(-2.73,28)+.67*t(1.65,14)+.38*t(.53,42))}function jx(i,t){const e=new cl,n=nn(45734);function s(r,o,a,c,l,h,d,u=0,f=0,m=0){const v=(y,M,w)=>{const E=r+(y-.5)*o*(1-u*w),A=a+(c-a)*(.5+(M-.5)*(1-u*w))+f*w,C=l+(h-l)*w+m*w*(.8*y-.61*M-.1);return[A*Math.cos(E),C,A*Math.sin(E)]},g=d+n()*.34,p=Math.max(1,Math.ceil(o*7)),_=t?1:Math.min(4,1+Math.floor((h-l)/28));e.patch(p,1,g,(y,M)=>v(y,M,1)),e.patch(p,_,g,(y,M)=>v(y,0,M)),e.patch(p,_,g,(y,M)=>v(y,1,M));for(const y of[0,1])e.patch(1,_,g,(M,w)=>v(y,M,w))}for(let r=0;r<5;r++){const o=42+r*6,a=27-r*1.8,c=-9-r*9.9-r*r*1.7;for(let l=0;l<o;l++){const h=(l+.5*(r%2))*Qt/o,d=js(h)*Math.exp(-.33*r),u=c-n()*.64-d*(9+n()*22),f=d*(n()-.6);s(h,Qt/o*.995,a+f,a+4,c-41,u,0,0,f,3*f),l%3!==1&&n()>.023+d&&s(h,Qt/o*.26,a-.89,a+.32,c-31,u-n()*1.3,1),n()>.22+d&&s(h,Qt/o*.93,a-.55,a+.16,u-4.67,u-4.32,2)}}e.patch(112,7,0,(r,o)=>[Math.cos(Qt*r)*20,-93-84*o,Math.sin(Qt*r)*20]),e.patch(112,1,0,(r,o)=>[Math.cos(Qt*r)*o*24,-174,Math.sin(Qt*r)*o*24]);for(let r=0;r<63;r++){const o=r*Qt/63,a=js(o),c=n()**4+a*1.8,l=-3.6-6.9*c;a<.84&&n()>.042&&(s(o,.097,28.3,33,-26,l,1,0,-c*.8,c*(n()-.5)*7),n()>.21+a&&s(o,.093,29.1,31.8,l-.36,l+.49,0)),s(o,.098,33.4,44,-34,-7.1-n()*1.22-8.5*a,0,0,-a,a*6),r%7!==0&&n()>.11+a&&(s(o,.044,34,42.2,-15,-6.5-n()-3*a,1,.02,0,.72),n()>.5+a&&s(o,.008,34.3,37+4*n(),-9,-6.09-3*a,2)),s(o,.092,43,52,-36,-10.5-6*n(),0),n()>.28&&s(o,.077,52.5,67,-54,-13-n()*16,1)}for(let r=0;r<9;r++){const o=r*Qt/9+.08,a=js(o);for(const c of[-1,1]){const l=o+c*.056,h=3.4-n()**4*8.8;s(l,.089,34.3,42.9,-33,-3.3-7*a,1),n()>.12+a&&s(l,.071,35.1,41.6,-12,h,3,.24,-1.89,1+n()*3.1)}a<.51&&s(o,.074,29.5,35,-24,1.72-6*a,3,.19,-7.44,1.27),s(o,.136,41,87,-65,-11-11*a,1),s(o,.081,42,117,-49,-9.2-8*a,3);for(let c=0;c<7;c++){const l=48+c*8.2;s(o,.198,l,l+4.3,-35,-8-c*.94-a*12,0,.08)}}e.patch(t?164:238,t?18:29,5,(r,o)=>{const a=Qt*r,c=js(a),l=22-7*c+144*o**1.54,h=l*Math.cos(a),d=l*Math.sin(a),u=1.94*Math.sin(h*.28+Math.cos(d*.43))+1.4*Math.sin(d*.37+h*.17)+.69*Math.sin(d*1.41+.94*h)+.43*Math.cos(.89*d-1.9*h),f=1-xt(18,32,l+c*6),m=-12.6+u+c*(9+3.6*Math.cos(l*.17))-f*39-xt(52,156,l)*12;return[h,m,d]});for(let r=0;r<130;r++){const o=r*2.39996,a=45+n()**1.7*119;s(o,(.77+n()*4.9)/a,a,a+n()*7+1.7,-76,-2.1-27*n()**1.5,3,.04+n()*.37,n()*5-2,4*n()-2)}for(let r=0;r<(t?172:301);r++){const o=n()*Qt,a=js(o),c=27+n()**1.5*29-a*5,l=.34+n()**2.1*(1.4+a*2.4),h=-10+5*a+n()*2;s(o,l*1.57/c,c,c+l*1.41,h-5,h+l,4,.35,n()-.6,2.3*l*(n()-.5))}for(const r of[-2.7,-.75,-.58,1.61])s(r,.106,21+n()*4,42,-12,-1.9-n()*3,3,.2,-1,6.3);return new Yt(e.geometry(),new Ue({side:ln,uniforms:{uHull:i.uHull,uFoam:i.uFoam,uSteel:i.uSteel,uTime:i.uTime},vertexShader:ll+Kx,fragmentShader:$x}))}class Ma{scene=new Tc;target;subject;scale;constructor(t,e,n){this.subject=t,this.scene.add(t),this.scale=e,this.target=new Mn(1,1,{type:n?_i:sn,generateMipmaps:!0,minFilter:Jn})}get texture(){return this.target.texture}draw(t,e,n,s){const{subject:r,target:o,scale:a}=this;r.position.copy(n.center),r.rotation.y=n.angle;const{x:c,y:l}=s.uSize.value;o.setSize(Math.max(1,Math.round(c*a)),Math.max(1,Math.round(l*a))),t.setRenderTarget(o),t.render(this.scene,e)}}class Zx{world;whale;jellyfish;abyss;scale;constructor(t,e,n){this.world=t,this.scale=n?.61:.79;const s=Wx(t);s.scale.setScalar(2.14);const r=jx(t,n);r.scale.set(2.37,1.63,2.37),r.rotation.x=.091,r.rotation.z=-.048,this.whale=new Ma(s,this.scale*.62,e),this.jellyfish=new Ma(Yx(t,n),this.scale,e),this.abyss=new Ma(r,this.scale,e),t.uWhale.value=this.whale.texture,t.uJellies.value=this.jellyfish.texture,t.uRuins.value=this.abyss.texture}render(t,e,n,s){const{world:r}=this,{whale:o,jellyfish:a,abyss:c}=n,l=r.uEncounter.value;if(l.set(o.visibility,a.visibility,c.visibility*s,0),!l.x&&!l.y&&!l.z)return;l.w=Math.log2(r.uSize.value.y*this.scale/640);const h=t.getClearAlpha();t.setClearAlpha(0),l.x&&this.whale.draw(t,e,o,r),l.y&&this.jellyfish.draw(t,e,a,r),l.z&&this.abyss.draw(t,e,c,r),t.setClearAlpha(h)}}const Jx=""+new URL("sky-DIVK0xYu.jpg",import.meta.url).href,Qx=""+new URL("spray-ifwL5-sD.jpg",import.meta.url).href,t2=""+new URL("foam-BWaNFK9z.jpg",import.meta.url).href,e2=""+new URL("metal-DgapFq12.jpg",import.meta.url).href;async function n2(){const i=new $p,[t,e,n,s]=await Promise.all([Jx,Qx,t2,e2].map(r=>i.loadAsync(r)));t.wrapS=t.wrapT=ui;for(const r of[n,s])r.wrapS=r.wrapT=Vi,r.anisotropy=4;return{sky:t,spray:e,foam:n,steel:s}}function i2(i){return{uTime:{value:0},uFlash:{value:0},uStorm:{value:0},uHaze:{value:1},uShore:{value:null},uShoreRect:{value:new Ee},uCover:{value:null},uRock:{value:new L(.34,.31,.28)},uMacchia:{value:0},uDusk:{value:0},uCliff:{value:0},uClear:{value:0},uCloud:{value:1},uFade:{value:0},uVortex:{value:0},uSeaRise:{value:0},uStars:{value:0},uSunColor:{value:new L},uSkyTint:{value:new L},uHorizon:{value:new L},uAmbient:{value:new L},uLight:{value:new L(-.18,.21,-1).normalize()},uBolt:{value:new L},uHull:{value:new L},uStern:{value:new L},uAxis:{value:new Ee},uWave:{value:new Ee},uRidge:{value:new Ee},uWhale:{value:null},uJellies:{value:null},uRuins:{value:null},uEncounter:{value:new Ee},uDeckL:{value:new L},uDeckR:{value:new L},uCabin:{value:new L},uSearch:{value:new L},uForward:{value:new L},uSky:{value:i.sky},uSpray:{value:i.spray},uFoam:{value:i.foam},uSteel:{value:i.steel},uSize:{value:new kt}}}function s2(i,t){i.uHull.value.copy(t.position),i.uAxis.value.set(Math.cos(t.heading),Math.sin(t.heading),t.speed,t.impact),t.local(i.uStern.value,0,.93,6.34),t.local(i.uDeckL.value,-1.36,2.62,4.54),t.local(i.uDeckR.value,1.36,2.62,4.54),t.local(i.uCabin.value,0,3.04,-.71),t.local(i.uSearch.value,0,4.501,-2.405),i.uForward.value.set(0,-.227,-1).normalize().applyQuaternion(t.attitude)}const Uc=new Zc,cd=new Re;cd.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3));function Fc(i,t){const e=new Yt(cd,new Ue({uniforms:t,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = position.xy * .5 + .5;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,fragmentShader:`varying vec2 vUv;
`+i}));return e.frustumCulled=!1,e}const Dn=320,ci=2.5,bh=12;class r2{pixels=new Uint8Array(Dn*Dn*4);texture=new Sr(this.pixels,Dn,Dn,Je);origin=new kt;invSize=ci/Dn;trail=[];constructor(){this.texture.minFilter=this.texture.magFilter=Ze}stamp(t,e,n,s,r){const o=(t-this.origin.x)*ci-.5,a=(e-this.origin.y)*ci-.5,c=n*ci,l=1/(c*c),h=Math.max(0,Math.ceil(a-c)),d=Math.min(Dn-1,Math.floor(a+c)),u=Math.max(0,Math.ceil(o-c)),f=Math.min(Dn-1,Math.floor(o+c));for(let m=h;m<=d;m++){const v=(m-a)**2*l;for(let g=u;g<=f;g++){const p=1-v-(g-o)**2*l;if(p>0){const _=(m*Dn+g)*4+r,y=p*p*(3-2*p)*s*255;y>this.pixels[_]&&(this.pixels[_]=y)}}}}update(t,e,n){const s=n.uStern.value,r=Math.abs(e.speed),o=xt(.3,7.6,r),{x:a,y:c}=n.uAxis.value,l=this.trail[this.trail.length-1];if(!l)for(let h=144;h>0;h--)this.trail.push({x:s.x-c*h*.65,z:s.z+a*h*.65,t:t-h*.65/Math.max(r,1),cs:a,sn:c,speed:r,power:o});for((!l||t-l.t>=.058||(s.x-l.x)**2+(s.z-l.z)**2>.46)&&this.trail.push({x:s.x,z:s.z,t,cs:a,sn:c,speed:r,power:o});this.trail.length&&this.trail[0].t<t-bh;)this.trail.shift();this.origin.set((Math.round(s.x*ci)-Dn/2)/ci,(Math.round(s.z*ci)-Dn/2)/ci),this.pixels.fill(0);for(const h of this.trail){if(h.power<.02)continue;const d=t-h.t,u=h.x-.31*d,f=h.z+.42*d,m=h.power*Math.exp(-.28*d)*(1-xt(7,bh,d));this.stamp(u,f,2.55+d*1.08,m,0);for(const v of[-1,1]){const g=v*(2.35+d*ce(.286*h.speed,1.4,3.7));this.stamp(u+g*h.cs,f+g*h.sn,1.75+.38*d,m*.96,1);const p=v*(1.05+.52*d);this.stamp(u+p*h.cs,f+p*h.sn,1.15+d*.62,m,2)}}this.texture.needsUpdate=!0}}const o2=`uniform sampler2D uSw, uCh, uRi, uWash;
uniform vec2 uOrigin;
uniform float uInvSize;
varying vec3 vWorld;
varying vec4 vWater;
varying vec2 vSmall;
varying float vChop, vLight;
uniform vec4 uWave, uRidge;
varying vec4 vRogue;

// Same asymmetric crest and drawdown as RogueWave.height. Differentiate
// along both axes, including the lateral curvature of the breaking lip.
float rogue(vec2 point) {
  vRogue = vec4(0.);
  if (uRidge.y <= 0.) return 0.;
  vec2 n = uWave.zw, across = vec2(-n.y,n.x);
  vec2 p = point - uWave.xy;
  float s = dot(p,across);
  float t = uRidge.z;
  vec4 a = vec4(.018*s+.4*t, .063*s-t, .025*s-.55*t, .088*s+t);
  vec4 f = sin(a), g = cos(a);
  float d = dot(p,n) - uRidge.x + 12.*f.x + 3.6*f.y;
  float bend = .216*g.x + .2268*g.y;
  float ridge = .96 + .092*f.z + .029*f.w;
  float width = d<0. ? 78. : 136.;
  vec3 pos = vec3(d,d+129.,d-212.);
  vec3 inv = 1./vec3(width,59.,87.);
  vec3 w = exp(-pos*pos*inv*inv) * uRidge.y;
  vec3 terms = w * vec3(ridge,-.122,-.054);
  float slope = -2.*dot(terms,pos*inv*inv);
  float crossSlope = slope*bend + w.x*(.0023*g.z+.002552*g.w);
  vRogue = vec4(-n*slope-across*crossSlope, terms.x, d);
  return dot(terms,vec3(1.));
}

vec3 displace(sampler2D field, vec2 uv, int channel) {
  vec3 d = texture2D(field, uv + .5/128.).grb;
  #ifdef ENCODED
  d = (d - .5) * SCALES[channel];
  #endif
  return d;
}

// The swell grid is coarse enough that plain bilinear interpolation creates
// visible creases at cell boundaries. Reconstruct a cubic B-spline with four
// hardware-filtered taps, keeping the slope continuous across the crown.
vec3 swell(vec2 uv) {
  vec2 grid = uv*128.;
  vec2 t = fract(grid), s=1.-t;
  vec2 a = s*s*s/6., d = t*t*t/6.;
  vec2 b = (4.-6.*t*t+3.*t*t*t)/6.;
  vec2 w = a+b;
  vec2 first = (floor(grid)-a/w+.5)/128.;
  vec2 last = (floor(grid)+d/(1.-w)+1.5)/128.;
  vec3 lo = mix(texture2D(uSw,vec2(last.x,first.y)).grb,texture2D(uSw,first).grb,w.x);
  vec3 hi = mix(texture2D(uSw,last).grb,texture2D(uSw,vec2(first.x,last.y)).grb,w.x);
  vec3 v = mix(hi,lo,w.y);
  #ifdef ENCODED
  v = (v-.5)*SCALES.x;
  #endif
  return v;
}
// Shore field (features.md §7 A): wave damping near land and over shallows.
// Without the data (uShoreRect.z == 0) the open sea is unchanged.
uniform sampler2D uShore;
uniform vec4 uShoreRect;
varying float vShore;
float shoreFactor(vec2 p) {
  if (uShoreRect.z <= 0.) return 1.;
  vec2 uv = (p - uShoreRect.xy) * uShoreRect.zw;
  if (any(lessThan(uv, vec2(0.))) || any(greaterThan(uv, vec2(1.)))) return 1.;
  return texture2D(uShore, uv).r;
}
void main() {
  vec2 right = normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]));
  vec2 p = cameraPosition.xz + mat2(right, vec2(-right.y,right.x)) * position.xz;
  float dist = length(position.xz);
  float shore = shoreFactor(p);
  vShore = shore;
  vec3 large = swell(p / SPAN0) * shore;
  vec2 q = p + large.xz;
  vec3 chop = displace(uCh, q / SPAN1, 1) * (1.-smoothstep(68.,270.,dist)) * shore;
  vec2 fine = q + chop.xz;
  vec3 rip = displace(uRi, fine / SPAN2, 2) * (1.-smoothstep(5.,33.,dist)) * shore;
  vec3 world = vec3(p.x,0.,p.y) + large + chop + rip;
  vec2 local = hullSpace(world.xz);
  float speed = smoothstep(0.,9.,abs(uAxis.z));
  vec3 wake = wakeField(uWash, (world.xz - uOrigin)*uInvSize);
  float ridge = abs(local.x) - (2.0 - smoothstep(2.,6.65,-local.y)*2.);
  float bow = exp(-sq((local.y+3.45)*.35) - sq((ridge-.26)*1.57));
  float height = bow * .39 * speed + .225*wake.g + (.062 + rip.y*2.6+chop.y*.38)*wake.b;
  // Part the water at the running hull and let severe breakers wash over it.
  float recess = (1.-smoothstep(-.4,.19,ridge)) * (1.-smoothstep(6.,6.65,abs(local.y)));
  world.y += height - recess*.1 + rogue(world.xz) * shore + uSeaRise;
  // Test the path towards the break in the clouds. A low grazing light
  // leaves neighbouring troughs in the shadow of the taller swells.
  vec2 ray = normalize(uLight.xz);
  vec2 bias = vec2(.5/128.);
  float h1=texture2D(uSw,(p+ray*4.2)/SPAN0+bias).r;
  float h2=texture2D(uSw,(p+ray*10.5)/SPAN0+bias).r;
  float h3=texture2D(uSw,(p+ray*21.)/SPAN0+bias).r;
  #ifdef ENCODED
  h1=(h1-.5)*SCALES.x;
  h2=(h2-.5)*SCALES.x;
  h3=(h3-.5)*SCALES.x;
  #endif
  float occluder=max(max(h1-.835,h2-2.11),h3-4.28);
  vLight=smoothstep(-1.73,.84,world.y-occluder);
  vWorld = world;
  vWater = vec4(p,q);
  vSmall = fine;
  vChop = chop.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
}
`,a2=`uniform sampler2D uN0, uN1, uN2, uFoam, uWash;
uniform vec2 uOrigin;
uniform float uInvSize;
varying vec3 vWorld;
varying vec4 vWater;
varying vec2 vSmall;
varying float vChop, vLight;
varying float vShore;
uniform vec4 uWave, uRidge;
uniform sampler2D uShore;
uniform vec4 uShoreRect;
varying vec4 vRogue;
uniform sampler2D uWhale, uJellies, uRuins;
uniform vec4 uEncounter;

vec3 reflectedSky(vec3 r) {
  float t = max(.0, r.y);
  float h = smoothstep(-.16,.13,r.y);
  float s = lightPath(r,uLight);
  vec2 reflectedUV = vec2(.64+.19*r.x+.13*r.z,.13+t*.84);
  float pattern = textureLod(uSky,reflectedUV,3.5).g;
  float front = pow(s,18.);
  float bolt = pow(lightPath(r,uBolt), 60.);
  vec3 base = vec3(.026,.052,.094) + vec3(.139,.179,.228)*exp(-t*6.);
  base += vec3(.24,.32,.44)*front*exp(-abs(t-.18)*3.4);
  base += vec3(.44,.58,.74)*glint(r,uLight,58.);
  base += whiteFlash * uFlash * (.094 + bolt * .74 + glint(r,uBolt,126.)*2.1);
  // The lower hemisphere reflects the surrounding water and distant foam.
  // Keep its blue bounce in grazing reflections between overlapping swells.
  vec3 bounce = vec3(.0085,.025,.039) + vec3(.024,.031,.041)*front;
  vec3 storm = mix(bounce * (1.+uFlash*.8),base,h) * (.59 + pattern*.91);
  if (uClear <= 0.) return storm;
  // Clear weather: the sky itself, with sun glitter, and a blue bounce below.
  vec3 sky = clearSky(vec3(r.x, max(r.y, .02), r.z));
  sky += uSunColor * glint(r, uLight, 58.) * .35;
  vec3 clearBounce = uSkyTint * .12;
  return mix(storm, mix(clearBounce, sky, h), uClear);
}
float lamp(vec3 delta, vec3 n, vec3 eye) {
  float d = dot(delta,delta);
  vec3 light = delta * inversesqrt(.001+d);
  float a = sat(dot(n,normalize(eye + light)));
  return (pow(a,193.)*21. + pow(a,29.)*.38 + .037*sat(dot(n,light))) / (1. + d*.98);
}
void main() {
  vec3 toEye = cameraPosition - vWorld;
  float dist = length(toEye);
  vec3 eye = toEye / dist;
  // At a silhouette, one pixel may straddle two surfaces metres apart.
  // A geometric derivative there can erase an entire wave band in one row
  // of pixels. Limit the sample footprint in metres before selecting mips.
  float px = dist / uSize.y;
  float area = max(length(dFdx(vWater.xy)),length(dFdy(vWater.xy)));
  float mip = log2(128. * clamp(area,.85*px,5.1*px));
  vec4 w0 = textureLod(uN0,vWater.xy/SPAN0 + .5/128.,mip-log2(SPAN0));
  vec4 w1 = textureLod(uN1,vWater.zw/SPAN1 + .5/128.,mip-log2(SPAN1));
  vec4 w2 = textureLod(uN2,vSmall/SPAN2 + .5/128.,mip-log2(SPAN2));
  vec2 n0 = (w0.rg-.5)/.31;
  vec2 n1 = (w1.rg-.5)/.31;
  vec2 n2 = (w2.rg-.5)/.31;
  // Wind and rain run across the steep face as well as over the horizontal
  // water. Give the fine ripples a vertical coordinate to break up streaks.
  vec2 windUV = vSmall + vec2(.413,-.682)*vWorld.y + .24*n1;
  vec2 tiny = textureLod(uN2, windUV.yx*.675 + uTime * vec2(.077,-.032),mip-1.05).gr - .5;
  vec2 rain = textureLod(uN2, (vSmall-.54*n1)*.928 + uTime*vec2(.072,.313),mip-.66).rg - .5;
  vec2 local = hullSpace(vWorld.xz);
  vec2 eddy = n1*.76+n2*.32;
  vec3 wake = wakeField(uWash, (vWorld.xz - uOrigin + eddy)*uInvSize);
  float speed = smoothstep(.3,9.,abs(uAxis.z));
  float rim = abs(local.x) - (2.02 - 2.*smoothstep(2.,6.65,-local.y));
  float along = 1.-smoothstep(5.8,6.9,abs(local.y));
  float side = exp(-sq((rim-.33)*.84))*along;
  float churn = max(max(wake.r,wake.g),side * (.23+.77*speed));
  float shipShadow = (1.-smoothstep(0.,2.3,rim)) * (1.-smoothstep(5.8,8.5,abs(local.y)));
  // Damped water near the shore keeps only the wind ripples and the rain.
  float calm = mix(.08, 1., vShore);
  n0 *= calm; n1 *= calm;
  vec2 slope = n0 + n1*(.78 + .67*w0.b) + n2*(.82+.51*w1.b) + tiny*1.48 + rain*1.04;
  // At a grazing angle the horizontal ripple map is squeezed into thin
  // stripes. Resolve the wind roughness along the height of the wave front.
  vec2 longSlope = n0 + .72*n1 + vRogue.xy;
  float facing = dot(eye,normalize(vec3(longSlope.x,1.,longSlope.y)));
  float grazing = (1.-smoothstep(.037,.314,facing)) * (1.-smoothstep(26.,65.,dist));
  vec2 wind = vec2(.116,-.064)*uTime;
  float level = log2(px*103.);
  vec2 frontFace = textureLod(uN2,vWorld.xy*.68+wind,level).rg-.5;
  vec2 sideFace = textureLod(uN2,vWorld.zy*.73-wind,level).gr-.5;
  vec2 face = mix(sideFace,frontFace,smoothstep(.23,.83,abs(eye.z)));
  slope = mix(slope,n0+n1+face*3.49,.802*grazing);
  slope += churn*(n1*.4 + n2*.75 + tiny*1.32);
  slope += vRogue.xy;
  vec3 normal = normalize(vec3(slope.x,1.,slope.y));
  normal = normalize(normal+eye*(.27*grazing*max(0.,.174-dot(normal,eye))));
  float noV = sat(dot(normal,eye));
  vec3 refl = reflect(-eye, normal);
  float top = smoothstep(-2.8,4.3,vWorld.y);
  float curl = smoothstep(.34,.89,w0.b*.77 + w1.b*.53 + vChop*.3);
  float shadow = sat(.32 + .68*top - dot(n0,uLight.xz)*.49);
  float back = pow(sat(dot(-eye,normalize(uLight+vec3(0.,-.15,0.)))),5.);
  float sun = glint(refl,uLight,305.)*3.8 + glint(refl,uLight,1180.)*7.;
  float strike = glint(refl,uBolt,420.)*14.*uFlash;
  vec3 scatter = vec3(.0021,.009,.017) + vec3(.002,.018,.024)*top;
  scatter += vec3(.001,.071,.068) * (curl*(.39+.61*top)+.22*top) * (.47+1.5*back);
  scatter *= (.42+.69*shadow) * (1.+uFlash*(.72+2.15*curl));
  vec3 glitter = whiteFlash;
  if (uClear > 0.) {
    // Sunlit Mediterranean water: deep blue offshore, turquoise over the
    // shallow sand (the EMODnet depth from the shore field, green channel).
    float depth = 60.;
    if (uShoreRect.z > 0.) {
      vec2 suv = (vWorld.xz - uShoreRect.xy) * uShoreRect.zw;
      if (all(greaterThan(suv, vec2(0.))) && all(lessThan(suv, vec2(1.)))) depth = texture2D(uShore, suv).g * 63.75;
    }
    float shoal = exp(-max(depth, .3) / 5.);
    vec3 sunlit = mix(vec3(.012,.07,.12), vec3(.05,.36,.38), shoal) * (.5 + .5*uSunColor.r/1.7);
    sunlit *= (.6 + .4*shadow) * (.7 + .5*top);
    sunlit += vec3(.02,.06,.07) * curl;
    scatter = mix(scatter, sunlit * mix(.55, 1., sat(dot(normalize(uLight), vec3(0.,1.,0.)) + .5)), uClear);
    glitter = mix(whiteFlash, uSunColor * 1.3 + vec3(.1), uClear);
    // Sparkle: the finest ripples throw pinpoint glints that come and go.
    // Once a ripple is smaller than a pixel, sampling the sharpest mip picks a
    // random slope per pixel and the glints turn into white specks. Follow the
    // pixel footprint, and as detail is lost widen and dim the highlight so
    // the sparkle settles into a soft sheen.
    vec2 fineUV = vSmall * 2.7;
    float fineLevel = max(0., log2(128. * max(length(dFdx(fineUV)), length(dFdy(fineUV)))));
    vec2 fine = textureLod(uN2, fineUV + uTime * vec2(.09, -.05), fineLevel).rg - .5;
    vec3 microNormal = normalize(vec3(slope.x + fine.x * 6., 1., slope.y + fine.y * 6.));
    float tight = exp2(-min(fineLevel, 4.));
    float twinkle = pow(sat(dot(reflect(-eye, microNormal), uLight)), 900. * tight) * tight;
    sun += twinkle * 14. * uClear * (1. - smoothstep(60., 400., dist));
  }
  float fresnel = .023 + .92*fifth(1.-noV);
  vec3 mirror = reflectedSky(refl);
  vec3 water = mix(scatter,mirror,fresnel) + glitter*(sun+strike)*(.09+fresnel);
  water *= (.49 + .58*shadow)*(.55+.45*vLight)*(1.-.78*shipShadow);

  // The breakup mask advects with the choppy displacement. Fine foam decays
  // faster than the long windrows left behind the large breaking fronts.
  vec2 foamUV = mix(vWater.xy,vWater.zw,.35) + n1*.174 + n2*.043 + vec2(.34,-.79)*uTime;
  vec2 streak = vec2(.87*foamUV.x+.49*foamUV.y, -.49*foamUV.x+.87*foamUV.y);
  float lace = texture2D(uFoam,streak*vec2(.046,.082)).r;
  float detail = texture2D(uFoam,vSmall.yx*.182 + n2*.063 + vec2(-.2,.08)*uTime).r;
  float spume = texture2D(uFoam,foamUV.yx*.043 - n0*.084).r;
  float network = sat(lace*1.02 + detail*.28 + spume*.19);
  float crowded = w0.b*.98+w1.b*.84+w2.b*.37+.077*detail;
  float cap = smoothstep(.914,1.12,crowded);
  float crest = smoothstep(.38,.74,w0.b) * smoothstep(.42,.86,top);
  float froth = crest * smoothstep(.05,.64,lace+.22*detail) * (.35+.65*fresnel);
  float remnant = w0.a*.78 + w1.a*.78 + w2.a*.43;
  float foam = sat((remnant + cap*.43 - .068)*(.021+1.47*network) +
                     cap*(.36+.42*detail+.3*spume) + .072*sat(spume*2.-.35)*network + froth*.76);
  float stream = texture2D(uFoam,vec2(foamUV.x*.124,foamUV.y*.064)+n0*.072).r;
  float wash = sat(churn * (.19 + 1.24*stream + .48*network) + wake.b * (.24 + detail*.91));
  foam = max(foam * mix(.15, 1., vShore), wash);
  // Breakers at the beach (features.md §7 A): lines of foam running in over
  // the last 70 m of water and a swash on the sand. The shore field's blue
  // channel is the distance to the shoreline; the open sea is untouched.
  if (uShoreRect.z > 0.) {
    vec2 buv = (vWorld.xz - uShoreRect.xy) * uShoreRect.zw;
    if (all(greaterThan(buv, vec2(0.))) && all(lessThan(buv, vec2(1.)))) {
      float toShore = (texture2D(uShore, buv).b*255. - 128.)*16.;
      float beach = smoothstep(70., 22., toShore) * smoothstep(0., 3., toShore);
      float phase = fract(toShore/14. + uTime*.075 + n0.x*.06 + lace*.08);
      float line = smoothstep(.5,.78,phase)*(1.-smoothstep(.8,1.,phase));
      float swash = 1.-smoothstep(0., 8., toShore + 2.*sin(uTime*.5 + vWorld.x*.05));
      foam = max(foam, beach*(line*(.5+.4*spume) + .1*detail) + swash*(.3+.45*lace));
    }
  }
  float wall = smoothstep(5.,58.,vRogue.z) * (1.-smoothstep(8.,93.,vRogue.w)) * vShore;
  if (wall > .0001) {
    vec2 sideAxis = vec2(-uWave.w,uWave.z);
    float s = dot(vWorld.xz-uWave.xy,sideAxis);
    // Falling ropes of foam shear across the wall. Stretch in metres of
    // height so the streaks retain their length on a nearly vertical face.
    vec2 faceUV = vec2(s, vWorld.y + uTime*8.3);
    vec2 warped = faceUV + n0*1.9 + n1*.56 + vec2(1.,4.)*sin(faceUV.y*.12+s*.17);
    float streamers = texture2D(uFoam, warped * vec2(.023,.0074)).r;
    float spray = texture2D(uFoam, warped*vec2(.085,.021)+uTime*vec2(.021,.047)).r;
    float falls = texture2D(uFoam, faceUV*vec2(.007,.0025)+.27).r;
    float lip = 1.-smoothstep(1.,32.,abs(vRogue.w)+7.*n0.x-14.*falls);
    float band = smoothstep(.04,.85,falls+.42*streamers);
    float froth = smoothstep(.21,.9,streamers*.79+spray*.46+falls*.41+lip*.68);
    float crown = smoothstep(61.,123.,vRogue.z);
    vec3 depths = vec3(.001,.008,.017) + vec3(.003,.052,.066)*band;
    depths += vec3(.005,.133,.143)*crown * (.22+band+.26*spray+.37*lip);
    water = mix(water,water*.20 + depths*(1.+uFlash*.83)*(.59+.58*shadow),wall);
    foam = mix(foam,max(wash,foam*.31+froth*(.19+lip*.57+.34*crown)),wall);
  }
  float diffuse = sat(dot(normal,uLight)*.58+.5);
  float aeration = (.55+.47*detail+.31*lace+.34*w2.b+.15*cap);
  vec3 bubbles = vec3(.386,.521,.69) * (.12+.374*shadow+.34*diffuse) * aeration;
  bubbles *= (.61+.39*vLight);
  bubbles += whiteFlash * uFlash * (.176+diffuse*.48);
  bubbles *= 1.-.46*shipShadow;
  float clear = 0.;
  if (any(greaterThan(uEncounter.xyz,vec3(0.)))) {
    // The live wave normal perturbs transmission, leaving the hull, rain,
    // wake and reflected highlights on this side of the interface.
    vec2 tilt = longSlope + .19*n2 + .075*rain;
    vec2 shift = (mat3(viewMatrix)*vec3(tilt.x,0.,tilt.y)).xy*vec2(uSize.y/uSize.x,1.);
    vec2 screen = gl_FragCoord.xy/uSize;
    vec2 uv = screen+shift*.014;
    float mipBias = uEncounter.w;
    float waterColumn = 1.-smoothstep(3.,22.,abs(vWorld.y));
    float transmission = waterColumn*(1.-.68*fresnel)*smoothstep(.002,.23,eye.y);
    float shafts = .37+.45*vLight+.21*detail+.16*top;
    if (uEncounter.z > 0.) {
      vec2 ray = screen+shift*.0071;
      vec4 deep = textureLod(uRuins,ray,max(0.,mipBias+.87));
      vec4 soft = textureLod(uRuins,ray,max(0.,mipBias+2.75));
      vec4 halo = textureLod(uRuins,ray,max(0.,mipBias+5.05));
      clear = uEncounter.z*waterColumn*(1.-.54*fresnel)*smoothstep(.009,.26,eye.y)*soft.a;
      vec3 ruins = (.84*deep.rgb+.19*soft.rgb+.125*halo.rgb)*(.74+.37*shafts);
      water = mix(water,ruins,.912*clear);
      foam *= 1.-clear*.815*(1.-.83*wash);
    }
    if (uEncounter.x > 0.) {
      vec4 body = textureLod(uWhale,uv,max(0.,mipBias+1.56));
      vec4 soft = textureLod(uWhale,uv,max(0.,mipBias+3.44));
      vec4 halo = textureLod(uWhale,uv,max(0.,mipBias+5.74));
      vec4 wide = textureLod(uWhale,uv,max(0.,mipBias+7.19));
      float through=uEncounter.x*transmission;
      float silhouette = .73*body.a+.27*soft.a;
      vec3 glow = .18*soft.rgb+.43*halo.rgb+.35*wide.rgb;
      water *= 1.-through*(.28+.57*clear)*silhouette;
      water += through*(.045*body.rgb+.071*glow)*shafts*vec3(.85,.83,1.);
      foam *= 1.-.14*through*max(silhouette,halo.a);
    }
    if (uEncounter.y > 0.) {
      vec3 bells = textureLod(uJellies,uv,max(0.,mipBias+.55)).rgb;
      vec3 soft = textureLod(uJellies,uv,max(0.,mipBias+2.43)).rgb;
      vec3 halo = textureLod(uJellies,uv,max(0.,mipBias+4.73)).rgb;
      vec3 wide = textureLod(uJellies,uv,max(0.,mipBias+6.18)).rgb;
      water += uEncounter.y*transmission*(.167*bells+.063*soft+.42*halo+.16*wide)*shafts;
    }
  }
  water = mix(water,bubbles,foam*.93);
  // Moving bronze highlights from deck floods, wash lights and lit windows.
  if (dist < 106.) {
    float glow = lamp(uDeckL - vWorld,normal,eye) + lamp(uDeckR - vWorld,normal,eye);
    glow += .58 * lamp(uStern - vWorld,normal,eye) + .29 * lamp(uCabin - vWorld,normal,eye);
    float d = length(vWorld - uStern);
    float near = exp(-d*1.17);
    water += incandescent * (glow*(.87-.78*foam) + near*(.07+foam*.62));
    float beam = searchlight(vWorld);
    if (beam>.0005) {
      vec3 ray = normalize(uSearch-vWorld);
      float spot = pow(sat(dot(normal,normalize(eye+ray))),158.);
      water += searchColor * beam * (.047+.39*foam+(.101+foam*.86)*sat(dot(normal,ray))+spot*2.78);
    }
  }
  float haze = 1.-.57*wall-.59*clear;
  gl_FragColor = vec4(air(water,-eye,dist*haze),1.);
}
`,wh=`
vec3 wakeField(sampler2D field, vec2 uv) {
  vec2 d = abs(uv - .5);
  return texture2D(field,uv).rgb * (1.-smoothstep(.402,.497,max(d.x,d.y)));
}`;function ya(i,t){const e=new Re,n=[],s=[];for(let r=0;r<=t;r++){const o=r/t,a=29*o+47*o*o+1420*o**9;for(let c=0;c<=i;c++){const l=2*c/i-1,h=l*(1.59+(Math.PI-1.59)*l**6);if(n.push(a*Math.sin(h),0,-a*Math.cos(h)),c<i&&r<t){const d=(i+1)*r+c,u=d+i+1;s.push(d,d+1,u,d+1,u+1,u)}}}return e.setAttribute("position",new oe(n,3)),e.setIndex(s),e}function c2(i,t,e,n){const s=new Re,r=[],o=[];for(let a=0;a<=n;a++){const c=i*Math.pow(t/i,a/n);for(let l=0;l<=e;l++){const h=2*Math.PI*l/e;if(r.push(c*Math.sin(h),0,-c*Math.cos(h)),l<e&&a<n){const d=(e+1)*a+l,u=d+e+1;o.push(d,d+1,u,d+1,u+1,u)}}}return s.setAttribute("position",new oe(r,3)),s.setIndex(o),s}const l2=`
uniform sampler2D field;
uniform float spacing;
void main() {
  vec2 d = vec2(1.0/128.0,0.);
  vec4 p = texture2D(field, vUv);
  vec3 dx = texture2D(field,vUv+d.xy).grb - texture2D(field,vUv-d.xy).grb;
  vec3 dz = texture2D(field,vUv+d.yx).grb - texture2D(field,vUv-d.yx).grb;
  dx *= .5/spacing;
  dz *= .5/spacing;
  dx.x += 1.;
  dz.z += 1.;
  vec3 norm = cross(dz,dx);
  float jac = norm.y;
  vec2 slope = norm.xz / max(.24, jac);
  gl_FragColor = vec4(clamp(slope * .31 + .5, 0., 1.), clamp(.94-jac*.63,0.,1.),p.a);
}`;function h2(i,t,e){const n=t?i.data:new Uint8Array(re*re*4),s=new Sr(n,re,re,Je,t?An:sn);s.minFilter=s.magFilter=Ze,s.wrapS=s.wrapT=Vi;const r=new Mn(re,re,{type:e?_i:sn,depthBuffer:!1,wrapS:Vi,wrapT:Vi,minFilter:Jn,magFilter:Ze,generateMipmaps:!0}),o=i.band.span,a=i.band.rms*12,c=Fc(l2,{field:{value:s},spacing:{value:o/re/(t?1:a)}});function l(h){if(!t)for(let d=0;d<n.length;d++){const u=d%4===3?i.data[d]:i.data[d]/a+.5;n[d]=Math.min(255,Math.max(0,255*u))}s.needsUpdate=!0,h.setRenderTarget(r),h.render(c,Uc)}return{upload:l,displacement:s,scale:a,normals:r.texture,span:o}}class u2{sea=new xx;wash=new r2;mesh;farMesh;bands;world;constructor(t,e,n,s){this.world=e;const r=t.extensions.has("OES_texture_float_linear");this.bands=this.sea.bands.map(d=>h2(d,r,n));const[o,a,c]=this.bands,l={...e,uSw:{value:o.displacement},uCh:{value:a.displacement},uRi:{value:c.displacement},uN0:{value:o.normals},uN1:{value:a.normals},uN2:{value:c.normals},uWash:{value:this.wash.texture},uOrigin:{value:this.wash.origin},uInvSize:{value:this.wash.invSize}},h=new Ue({uniforms:l,defines:{SPAN0:o.span.toFixed(5),SPAN1:a.span.toFixed(5),SPAN2:c.span.toFixed(5),...r?{}:{ENCODED:1,SCALES:`vec3(${o.scale},${a.scale},${c.scale})`}},vertexShader:Cn+wh+o2,fragmentShader:Cn+wh+a2});this.mesh=new Yt(s?ya(336,208):ya(512,320),h),this.full=this.mesh.geometry,this.mesh.frustumCulled=!1,this.farMesh=new Yt(c2(1380,6e4,96,22),h),this.farMesh.frustumCulled=!1}light=null;full;setDetail(t){t&&(this.light??=ya(240,150)),this.mesh.geometry=t?this.light:this.full}upload(t,e,n){const s=this.sea.rogue;this.world.uWave.value.set(s.x,s.z,s.nx,s.nz),this.world.uRidge.value.set(s.distance,s.amplitude,s.phase,0),this.wash.update(n,e,this.world);for(const r of this.bands)r.upload(t)}}const d2=`uniform sampler2D frame, tight, broad, halo;
uniform float uTime, uIris, uWet, uFlash, uRush, uFade;
uniform vec2 uSize;
float hash(vec2 p) {
  vec3 p3=fract(p.xyx*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
vec3 grade(vec3 c) {
  c = max(vec3(.0),c);
  vec3 fitted = (c*(2.51*c+.055))/(c*(2.43*c+.59)+.165);
  return pow(clamp(fitted,.0,1.),vec3(.4545));
}

// Convex drops refract the HDR image before tone mapping. Each bead swells,
// slips down the glass and thins out on a separate time scale.
vec4 bead(vec2 uv,float scale,float rate,float threshold) {
  vec2 grid=uv*scale;
  vec2 id=floor(grid);
  float seed = hash(id+41.3);
  float t=uTime*(.17+.22*seed)*rate+seed*71.;
  float age=fract(t);
  float choice=hash(id+floor(t)*.153);
  float strength=smoothstep(threshold,threshold+.16,choice+uWet*.21);
  strength*=smoothstep(.0,.05,age)*(1.-smoothstep(.53,1.,age));
  vec2 st=fract(grid)-.5;
  st.x+=(seed-.5)*.68+.011*sin(12.*age+seed*10.);
  float slip=smoothstep(.26,.98,age)*(.063+.63*seed);
  st.y+=slip*(.61+.39*choice)-.32+.476*hash(id+6.9);
  strength*=1.-smoothstep(.29,.48,abs(st.y-slip*(.61+.39*choice)+.32-.476*hash(id+6.9)));
  float radius=.027+.096*hash(id+floor(t)+9.);
  vec2 local=st / vec2(radius,radius*(1.08+slip*.91));
  local.x *= 1.+.172*clamp(local.y,-1.,1.);
  float r=length(local);
  float body=(1.-smoothstep(.32,1.17,r))*strength;
  float sparkle=exp(-23.*dot(local+vec2(.21,.56),local+vec2(.21,.56)))*strength;
  return vec4(local*body*.034,body,sparkle);
}

vec3 soft(sampler2D image,vec2 uv,float r) {
  vec2 d=r/uSize;
  return (texture2D(image,uv).rgb*4.+texture2D(image,uv+d).rgb+texture2D(image,uv-d).rgb+
    texture2D(image,uv+d*vec2(-1.,1.)).rgb+texture2D(image,uv+d*vec2(1.,-1.)).rgb)*.125;
}

float edgeLuma(vec3 c) {
  float y = dot(c,vec3(.25,.61,.14));
  return sqrt(y/(y+.24));
}
// MSAA resolves geometry but leaves subpixel specular glints untouched.
// Reconstruct across high-contrast diagonals without softening the whole image.
vec3 resolveEdges(vec2 uv) {
  vec2 d = .72/uSize;
  vec3 c = texture2D(frame,uv).rgb;
  float m = edgeLuma(c);
  float a = edgeLuma(texture2D(frame,uv-d).rgb);
  float b = edgeLuma(texture2D(frame,uv+vec2(d.x,-d.y)).rgb);
  float e = edgeLuma(texture2D(frame,uv+vec2(-d.x,d.y)).rgb);
  float f = edgeLuma(texture2D(frame,uv+d).rgb);
  float low=min(m,min(min(a,b),min(e,f)));
  float high=max(m,max(max(a,b),max(e,f)));
  float width=high-low;
  if (width<max(.049,.146*high)) return c;
  vec2 edge=vec2((e+f)-(a+b),(a+e)-(b+f));
  float norm=max(abs(edge.x),abs(edge.y))+.013;
  vec2 offset=edge/(norm*uSize);
  vec3 mid=.5*(texture2D(frame,uv+.535*offset).rgb+texture2D(frame,uv-.535*offset).rgb);
  vec3 far=.5*mid+.25*(texture2D(frame,uv+1.57*offset).rgb+texture2D(frame,uv-1.57*offset).rgb);
  float l=edgeLuma(far);
  vec3 filtered=l<low||l>high?mid:far;
  return mix(c,filtered,.71*smoothstep(.055,.24,width));
}
void main() {
  vec2 v = vUv*2.-1.;
  vec2 lens = vUv*vec2(uSize.x/uSize.y,1.);
  vec4 wet = bead(lens+12.,5.9,.91,.785) + bead(lens,15.,1.44,.884)*.61;
  wet *= (.23+.77*smoothstep(.1,.77,dot(v,v)));
  vec2 uv=vUv-wet.xy*vec2(uSize.y/uSize.x,1.);
  vec3 col=resolveEdges(uv);
  if(wet.z>.001) {
    col = mix(col,soft(frame,uv,3.3),min(.86,wet.z*1.6));
    col = col*(1.-.14*wet.z)+vec3(.078,.105,.133)*wet.w*(1.+2.1*uFlash);
  }
  col += soft(tight,uv,3.7)*.113 + soft(broad,uv,12.)*.201 + soft(halo,uv,28.)*.27;
  col *= uIris*(1.-.186*dot(v,v));
  // Speed lines after the HAR9A lift-off: radial streaks and a darker rim.
  if (uRush > .001) {
    float r = length(v);
    float ang = atan(v.y, v.x);
    float streak = hash(vec2(floor(ang*96.), floor(uTime*18.)));
    streak = smoothstep(.86,1.,streak) * smoothstep(.55,1.1,r);
    col = mix(col, soft(frame, mix(uv, vec2(.5), .012*uRush), 2.) * (1.+.35*streak), uRush*.45);
    col *= 1.-.12*uRush*smoothstep(.6,1.25,r);
  }
  vec3 c = grade(col);
  c += (hash(gl_FragCoord.xy+fract(uTime)*173.)-.5) * .018;
  c *= 1. - uFade;
  gl_FragColor=vec4(c,1.);
}
`,f2=`
uniform sampler2D source;
uniform vec2 size;
uniform float cut;
void main() {
  vec2 d = .84/size;
  vec3 c = texture2D(source,vUv+d).rgb + texture2D(source,vUv-d).rgb +
           texture2D(source,vUv+vec2(d.x,-d.y)).rgb + texture2D(source,vUv+vec2(-d.x,d.y)).rgb;
  c = min(c*.25,vec3(12.));
  float power = max(max(c.r,c.g),c.b);
  c *= mix(1.,smoothstep(.32,1.48,power),cut);
  gl_FragColor = vec4(c,1.);
}`;class p2{renderer;world;frame;pyramid;bloom;final;wet={value:0};iris={value:1};rush={value:0};shadow=0;exposure=1;constructor(t,e,n,s=!1){this.renderer=t,this.world=e;const r=n?_i:sn;this.frame=new Mn(1,1,{type:r,depthBuffer:!0,samples:s?2:4}),this.pyramid=Array.from({length:5},()=>new Mn(1,1,{type:r,depthBuffer:!1})),this.bloom=Fc(f2,{source:{value:null},size:{value:new kt},cut:{value:0}}),this.final=Fc(d2,{...e,frame:{value:this.frame.texture},tight:{value:this.pyramid[1].texture},broad:{value:this.pyramid[3].texture},halo:{value:this.pyramid[4].texture},uIris:this.iris,uWet:this.wet,uRush:this.rush})}resize(t,e){this.world.uSize.value.set(t,e),this.renderer.setSize(t,e,!1),this.frame.setSize(t,e);for(const n of this.pyramid)t=Math.max(1,Math.round(t*.5)),e=Math.max(1,Math.round(e*.5)),n.setSize(t,e)}render(t,e,n,s){const{renderer:r,world:o}=this,a=o.uFlash.value;this.shadow=Math.max(a,this.shadow*Math.exp(-n*2.32)),this.iris.value=this.exposure/(1+.265*this.shadow),this.wet.value=Math.max(o.uAxis.value.w,this.wet.value*Math.exp(-n*.65)),r.setRenderTarget(this.frame),s?(r.render(s.scene,s.camera),r.autoClear=!1,r.clearDepth(),r.render(t,e),r.autoClear=!0):r.render(t,e);const c=this.bloom.material.uniforms;let l=this.frame;for(const h of this.pyramid)c.size.value.set(l.width,l.height),c.cut.value=l===this.frame?1:0,c.source.value=l.texture,r.setRenderTarget(h),r.render(this.bloom,Uc),l=h;r.setRenderTarget(null),r.render(this.final,Uc)}}const Mo=8.8,sr=55,Sh=Math.log(sr/Mo);class m2{camera=new cn(44,1,.11,1900);target=new L;yaw=.623;tilt=.093;range=18.65;currentYaw=this.yaw;currentTilt=this.tilt;currentRange=this.range;lift=0;track=0;height=0;started=!1;baseFov=44;fovExtra=0;shakeLevel=0;seed=0;aimUp=0;aimUpTarget=0;fovTarget=0;shake=0;resize(t){this.camera.aspect=t,this.baseFov=ce(44+(1.45-t)*31,44,78),this.camera.fov=this.baseFov+this.fovExtra,this.camera.updateProjectionMatrix()}pan(t,e){this.yaw-=t*.0047,this.tilt=ce(this.tilt+e*.0038,-.179,1.31)}get zoomRatio(){return Math.log(sr/this.range)/Sh}set zoomRatio(t){this.range=ce(sr*Math.exp(-ce(t,0,1)*Sh),Mo,sr)}cinematic(t,e,n,s=0,r,o=0){if(this.yaw+=t,r!==void 0){let a=this.track-r;a+=Math.round((this.yaw-a)/(2*Math.PI))*2*Math.PI,this.yaw=Le(this.yaw,a,2.5,o)}this.tilt=ce(e,-.45,1.31),this.range=ce(n,Mo,140),this.aimUpTarget=s}zoom(t){this.range=ce(this.range*Math.exp(ce(t,-1,1)),Mo,sr)}reset(){this.aimUpTarget=0,this.yaw=Math.round(this.yaw/(2*Math.PI))*2*Math.PI+.623,this.tilt=.093,this.range=18.65}update(t,e,n){const{camera:s,target:r}=this;this.currentYaw=Le(this.currentYaw,this.yaw,19,n),this.currentTilt=Le(this.currentTilt,this.tilt,18,n),this.currentRange=Le(this.currentRange,this.range,11,n),this.track=Le(this.track,t.heading,4.8,n);const o=this.currentYaw-this.track,a=this.currentRange*ce(.52/s.aspect,1,1.5),c=a*Math.cos(this.currentTilt),l=t.position.x+c*Math.sin(o),h=t.position.z+c*Math.cos(o),d=e.rogue?.height(t.position.x,t.position.z)??0,u=t.position.y-d;this.started||(this.height=u),this.height=Le(this.height,u,5.7,n),this.aimUp=Le(this.aimUp,this.aimUpTarget,3,n);const f=d+2.53+.55*this.height+.45*u+this.aimUp,m=d+2.53+this.height*.81+a*Math.sin(this.currentTilt),v=e.height(l,h)+1.04;let g=v;for(let _=1;_<=6;_++){const y=_*.103,w=(e.height(l+(t.position.x-l)*y,h+(t.position.z-h)*y)+.65-y*f)/(1-y);g=Math.max(g,w)}const p=Math.max(0,g-m);if(this.lift=this.started?Le(this.lift,p,p>this.lift?11:2.7,n):p,this.started=!0,r.set(t.position.x,f,t.position.z),s.position.set(l,Math.max(v,m+this.lift),h),this.fovExtra=Le(this.fovExtra,this.fovTarget,4,n),this.shakeLevel=Le(this.shakeLevel,this.shake,9,n),Math.abs(this.camera.fov-(this.baseFov+this.fovExtra))>.01&&(s.fov=this.baseFov+this.fovExtra,s.updateProjectionMatrix()),this.shakeLevel>.002){this.seed+=n*37;const _=this.shakeLevel*.22;s.position.x+=Math.sin(this.seed*1.7)*_,s.position.y+=Math.sin(this.seed*2.3+1.1)*_*.7,r.x+=Math.sin(this.seed*2.9+2)*_*.5,r.y+=Math.cos(this.seed*3.7)*_*.4}s.lookAt(r)}}function Eh(i,t,e){let n=null,s;const r=()=>{n=null,i.classList.remove("live"),e?.()};i.addEventListener("pointerdown",a=>{n!==null||a.button!==0||(n=a.pointerId,i.setPointerCapture(n),s=i.getBoundingClientRect(),i.classList.add("live"),t(a,s))}),i.addEventListener("pointermove",a=>{a.pointerId===n&&t(a,s)});const o=a=>{a.pointerId===n&&r()};return i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("lostpointercapture",o),r}function g2(i,t,e){const n=document.getElementById("touch"),s=document.getElementById("stick"),r=document.getElementById("slider"),[o,a]=n.querySelectorAll("button"),c={turn:0,thrust:0},l=Eh(s,(m,v)=>{const g=m.clientX-v.left-v.width/2,p=m.clientY-v.top-v.height/2,_=Math.hypot(g,p),y=v.width*.35,M=Math.min(1,y/Math.max(1,_));s.style.setProperty("--x",g*M+"px"),s.style.setProperty("--y",p*M+"px");const w=ce((_-5)/(y-5),0,1)/Math.max(1,_);c.turn=g*w,c.thrust=-p*w},()=>{c.turn=c.thrust=0,s.style.removeProperty("--x"),s.style.removeProperty("--y")});for(let m=0;m<=24;m++)r.append(document.createElement("i"));const h=()=>{const m=Math.round(i.zoomRatio*1e3)/10;r.style.setProperty("--zoom",m+"%"),r.setAttribute("aria-valuenow",String(m))},d=m=>{i.zoomRatio=m,h(),e()},u=Eh(r,(m,v)=>{d((v.bottom-m.clientY)/v.height)});o.addEventListener("click",()=>d(i.zoomRatio+.1)),a.addEventListener("click",()=>d(i.zoomRatio-.1)),n.addEventListener("pointerdown",t),n.addEventListener("keydown",m=>{if(m.code==="Space"&&m.target!==r&&m.stopPropagation(),m.target!==r)return;const v={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05,Home:-1,End:1};Object.hasOwn(v,m.key)&&(m.preventDefault(),m.stopPropagation(),d(i.zoomRatio+v[m.key]))});const f=()=>{l(),u()};return window.addEventListener("resize",f),h(),n.hidden=!1,{helm:c,clear:f,sync:h}}let Th=0;function ue(i,t=1800){const e=document.getElementById("notice");clearTimeout(Th),e.innerText=i,e.classList.toggle("visible",!!i),t&&(Th=window.setTimeout(()=>e.classList.remove("visible"),t))}function ld(){document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled?document.documentElement.requestFullscreen().then(()=>screen.orientation.lock?.("landscape")).catch(()=>{document.fullscreenElement||ue("Schermo intero non disponibile.")}):ue("Usa lo schermo intero del browser.")}const v2=["W Accelera · S Rallenta o retromarcia · A / D Vira","Trascina per guardarti intorno · Rotella per lo zoom · R Ripristina la visuale","Doppio clic per la visuale libera · Esc Rilascia il mouse","Spazio Pausa · M Carta e audio · L Fulmini","P Pilota automatico · B Motori · Maiusc Arma il lancio HAR9A · E Incontri rari · F Schermo intero · H Chiudi l’aiuto"].join(`
`),hd="storm-passage.encounters";function x2(i){const t=i.get("event");if(t==="off"||t==="on")return t==="on";try{return localStorage.getItem(hd)!=="off"}catch{return!0}}function _2(i){try{localStorage.setItem(hd,i?"on":"off")}catch{}const t=new URL(location.href);if(t.searchParams.has("event")){t.searchParams.delete("event");try{history.replaceState(history.state,"",t)}catch{}}}class M2{helm={thrust:0,turn:0};keys=new Set;fingers=new Map;touch;hidden=!1;stopped=!1;help=!1;drawUntil=0;lastCursor=0;encounterSwitch=document.querySelector("#encounters");get encounters(){return this.encounterSwitch.checked}constructor(t,e,n,s,r){const o=()=>{this.drawUntil=performance.now()+690,t.classList.remove("idle"),clearTimeout(this.lastCursor),this.lastCursor=window.setTimeout(()=>t.classList.add("idle"),2e3)},a=document.getElementById("settings"),c=document.getElementById("settings-button"),l=document.getElementById("settings-panel"),h=g=>{l.hidden=!g,c.setAttribute("aria-expanded",String(g))};c.addEventListener("click",()=>{h(l.hidden),l.hidden&&t.focus({preventScroll:!0})});const d=g=>{!l.hidden&&!a.contains(g.target)&&h(!1)};document.addEventListener("pointerdown",d),document.addEventListener("focusin",d),this.encounterSwitch.checked=r;const u=()=>{_2(this.encounters),o(),l.hidden&&ue(this.encounters?"Incontri rari attivi":"Incontri rari disattivati")};this.encounterSwitch.addEventListener("change",u),o(),(matchMedia("(pointer: coarse)").matches||new URLSearchParams(location.search).get("controls")==="touch")&&(this.touch=g2(e,()=>n.unlock(),o));const f=()=>{e.reset(),this.touch?.sync()},m=()=>{this.keys.clear(),this.fingers.clear(),this.touch?.clear()};document.addEventListener("visibilitychange",()=>{this.hidden=document.hidden,m(),n.pause(this.paused),o()}),window.addEventListener("blur",m),window.addEventListener("resize",o),window.addEventListener("keydown",g=>{if(g.ctrlKey||g.metaKey||g.altKey)return;const p=g.code;if(!(p==="Space"&&a.contains(g.target))){if(p==="Escape"&&!l.hidden){h(!1),t.focus({preventScroll:!0});return}if(["KeyW","KeyA","KeyS","KeyD","KeyR","KeyF","KeyH","KeyE","KeyL","KeyM","ShiftLeft","ShiftRight","Space","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Escape"].includes(p)&&(p!=="Escape"&&g.preventDefault(),this.keys.add(p),!g.repeat))switch(o(),p!=="KeyM"&&p!=="Escape"&&p!=="KeyE"&&n.unlock(),p!=="KeyH"&&(this.help&&ue(""),this.help=!1),p){case"KeyE":this.encounterSwitch.checked=!this.encounters,u();break;case"KeyH":this.help=!this.help,ue(this.help?v2:"",0);break;case"KeyF":ld();break;case"KeyR":f();break;case"KeyM":ue(n.toggle()?"Audio attivo":"Audio disattivato");break;case"KeyL":s.enabled=!s.enabled,ue(s.enabled?"Fulmini attivi":"Fulmini disattivati");break;case"Space":this.stopped=!this.stopped,n.pause(this.paused),ue(this.stopped?"In pausa · Premi Spazio per riprendere":"");break}}}),window.addEventListener("keyup",g=>this.keys.delete(g.code)),t.addEventListener("pointerdown",g=>{o(),n.unlock(),t.focus({preventScroll:!0}),document.pointerLockElement!==t&&(t.setPointerCapture(g.pointerId),this.fingers.set(g.pointerId,{x:g.clientX,y:g.clientY}))}),t.addEventListener("pointermove",g=>{if(o(),document.pointerLockElement===t){e.pan(g.movementX,g.movementY);return}const p=this.fingers.get(g.pointerId);if(!p)return;const _=g.clientX,y=g.clientY;if(this.fingers.size===2){for(const[M,w]of this.fingers)if(M!==g.pointerId){const E=Math.max(1,Math.hypot(w.x-p.x,w.y-p.y)),A=Math.max(1,Math.hypot(w.x-_,w.y-y));e.zoom(Math.log(E/A)),this.touch?.sync()}}else e.pan(_-p.x,y-p.y);p.x=_,p.y=y});const v=g=>{this.fingers.delete(g.pointerId)};t.addEventListener("pointerup",v),t.addEventListener("pointercancel",v),t.addEventListener("lostpointercapture",v),t.addEventListener("contextmenu",g=>g.preventDefault()),t.addEventListener("dblclick",()=>{document.pointerLockElement?document.exitPointerLock():t.requestPointerLock?t.requestPointerLock()?.catch(f):f()}),t.addEventListener("wheel",g=>{o(),e.zoom(g.deltaY*(g.deltaMode===1?.037:.00125)),this.touch?.sync(),g.preventDefault()},{passive:!1})}get paused(){return this.stopped||this.hidden}get needsDraw(){return!this.paused||performance.now()<this.drawUntil}sample(){const t=(e,n)=>Number(this.keys.has(e)||this.keys.has(n));return this.helm.thrust=ce(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")+(this.touch?.helm.thrust??0),-1,1),this.helm.turn=ce(t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+(this.touch?.helm.turn??0),-1,1),this.helm.launch=t("ShiftLeft","ShiftRight")>0,this.helm}}const ba={whale:{span:770,jitter:.2,near:96,far:184,depth:20,speed:8.7},jellyfish:{span:540,jitter:.23,near:80,far:139,depth:7,speed:1.52},abyss:{span:1060,jitter:.12,near:259,far:396,depth:182,speed:0}};class wa{center=new L;angle=0;visibility=0;kind;seed;dx;dz;course;cos;sin;i=NaN;j=NaN;x=0;z=0;phase=0;constructor(t,e){this.kind=t,this.seed=e;const n=nn(e);this.dx=n()*ba[t].span,this.dz=n()*ba[t].span,this.course=n()*Qt,this.cos=Math.cos(this.course),this.sin=Math.sin(this.course)}sample(t,e){const{span:n,jitter:s,near:r,far:o,depth:a,speed:c}=ba[this.kind],l=this.dx+this.cos*c*t,h=this.dz-this.sin*c*t,d=Math.floor((e.x-l)/n),u=Math.floor((e.z-h)/n);if(d!==this.i||u!==this.j){this.i=d,this.j=u;const p=nn(this.seed^Math.imul(d,73856093)^Math.imul(u,19349663)^2654435769);this.x=(d+.5+(p()*2-1)*s)*n,this.z=(u+.5+(p()*2-1)*s)*n,this.phase=p()*Qt}const f=this.phase+t*.089,m=this.kind==="whale",v=m?14*Math.sin(f):0;this.center.set(this.x+l-this.sin*v,-a+(m?2.3*Math.sin(f*1.71):0),this.z+h-this.cos*v),this.angle=m?this.course+Math.atan2(14*.089*Math.cos(f),c):this.course+this.phase;const g=Math.hypot(e.x-this.center.x,e.z-this.center.z);this.visibility=1-xt(r,o,g)}}class y2{whale;jellyfish;abyss;wave;active;rumble=0;constructor(t,e,n=!0){const s=nn(e);this.active=n,this.wave=t,t.setWeather(s()*4294967296),this.whale=new wa("whale",s()*4294967296),this.jellyfish=new wa("jellyfish",s()*4294967296),this.abyss=new wa("abyss",s()*4294967296)}get enabled(){return this.active}setEnabled(t){this.active=t,!t&&(this.wave.amplitude=this.rumble=0,this.whale.visibility=this.jellyfish.visibility=this.abyss.visibility=0)}update(t,e,n=!0,s=!0){if(this.enabled){if(!n){this.wave.amplitude=this.rumble=0,this.whale.visibility=this.jellyfish.visibility=this.abyss.visibility=0;return}this.rumble=this.wave.update(t,e.x,e.z),s||(this.wave.amplitude=this.rumble=0),this.whale.sample(t,e),this.jellyfish.sample(t,e),this.abyss.sample(t,e)}}}const xs=[{key:"napoli",name:"Golfo di Napoli",base:"zone/napoli/",port:"Rotta da Ischia Porto",title:"Napoli"},{key:"calabria",name:"Paola–Scalea (Calabria)",base:"zone/calabria/",port:"Rotta da Sangineto Lido",title:"Sangineto Lido"},{key:"buggerru",name:"Buggerru (Sardegna)",base:"zone/buggerru/",port:"Rotta dal porto di Buggerru",title:"Buggerru"}],Nc="coastliner.zona";function b2(){if(typeof location>"u")return xs[0];let i=new URLSearchParams(location.search).get("zona");try{i&&xs.some(t=>t.key===i)?localStorage.setItem(Nc,i):i=localStorage.getItem(Nc)}catch{}return!xs.some(t=>t.key===i)&&window.name.startsWith("zona=")&&(i=window.name.slice(5)),xs.find(t=>t.key===i)??xs[0]}const lr=b2();function w2(i){window.name=`zona=${i}`;try{localStorage.setItem(Nc,i)}catch{}const t=new URL(location.href);for(const e of["zona","to","reset","autopilot"])t.searchParams.delete(e);try{history.replaceState(null,"",t.href)}catch{}location.reload()}const S2={BASE_URL:"./"},E2=S2,T2=`${E2?.BASE_URL}${lr.base}`;async function A2(i){const t=await fetch(T2+i);if(!t.ok)throw new Error(`${i}: ${t.status}`);return await t.json()}const Ii=new Map;function ud(i){let t=Ii.get(i);if(t)Ii.delete(i);else if(t=A2(i),t.catch(()=>Ii.delete(i)),Ii.size>24){for(const e of Ii.keys())if(e!=="base.json"){Ii.delete(e);break}}return Ii.set(i,t),t}function dd(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function fd(i){const t=new Int16Array(dd(i).buffer);for(let e=1;e<t.length;e++)t[e]+=t[e-1];return t}async function Ki(i){const t=await ud("base.json");if(!(i in t))throw new Error(`${i}: missing`);return t[i]}async function pd(i){return fd(await Ki(i))}async function R2(i){return dd(await Ki(i))}const md=(i,t,e)=>ud(`p${Math.floor(t/i.block)}_${Math.floor(e/i.block)}.json`);async function C2(i,t,e){return fd((await md(i,t,e)).t[`${t}_${e}`])}async function gd(i,t,e,n){return(await md(i,e,n))[t][`${e}_${n}`]??[]}function P2(){return Ki("index.json")}class Is{meta;data;constructor(t,e){this.meta=t,this.data=e}static async load(t){return new Is(t,await pd(t.file))}sample(t,e){const{x0:n,z0:s,nx:r,nz:o,step:a,scale:c}=this.meta,l=Math.min(r-1.0001,Math.max(0,(t-n)/a)),h=Math.min(o-1.0001,Math.max(0,(e-s)/a)),d=Math.floor(l),u=Math.floor(h),f=l-d,m=h-u,v=this.data,g=v[u*r+d],p=v[u*r+d+1],_=v[(u+1)*r+d],y=v[(u+1)*r+d+1];return((g*(1-f)+p*f)*(1-m)+(_*(1-f)+y*f)*m)*c}}const xi=2100,Ah=[650,1250],L2=[1,2,4],D2=12;function I2(i){return i<Ah[0]?0:i<Ah[1]?1:2}function Do(i,t,e,n,s){const r=Math.max(i*e-n,0,n-(i+1)*e),o=Math.max(t*e-s,0,s-(t+1)*e);return Math.hypot(r,o)}function Rh(i,t,e,n,s,r,o,a,c=t){const l=Math.floor((t-1)/o)+1,h=Math.floor((c-1)/o)+1,d=2*(l+h)-4,u=new Float32Array((l*h+d)*3),f=new Float32Array((l*h+d)*3),m=e/(2*r);let v=0;for(let y=0;y<h;y++){const M=y*o,w=M*t,E=Math.max(0,M-1)*t,A=Math.min(c-1,M+1)*t;for(let C=0;C<l;C++){const x=C*o,b=(i[w+Math.min(t-1,x+1)]-i[w+Math.max(0,x-1)])*m,R=(i[A+x]-i[E+x])*m,I=1/Math.sqrt(b*b+1+R*R);u[v]=n+x*r,f[v++]=-b*I,u[v]=i[w+x]*e,f[v++]=I,u[v]=s+M*r,f[v++]=-R*I}}const{index:g,edge:p}=z2(l,h);for(const y of p)for(let M=0;M<3;M++)u[v]=u[y*3+M]-(M===1?a:0),f[v++]=f[y*3+M];const _=new Re;return _.setAttribute("position",new Te(u,3)),_.setAttribute("normal",new Te(f,3)),_.setIndex(g),_.computeBoundingSphere(),_}const Ch=new Map;function z2(i,t){const e=`${i}x${t}`;let n=Ch.get(e);if(n)return n;const s=[];for(let l=0;l<i;l++)s.push(l);for(let l=1;l<t;l++)s.push(l*i+i-1);for(let l=i-2;l>=0;l--)s.push((t-1)*i+l);for(let l=t-2;l>=1;l--)s.push(l*i);const r=i*t,o=((i-1)*(t-1)+s.length)*6,a=r+s.length<65536?new Uint16Array(o):new Uint32Array(o);let c=0;for(let l=0;l<t-1;l++)for(let h=0;h<i-1;h++){const d=l*i+h;a[c++]=d,a[c++]=d+i,a[c++]=d+1,a[c++]=d+1,a[c++]=d+i,a[c++]=d+i+1}for(let l=0;l<s.length;l++){const h=(l+1)%s.length;a[c++]=s[l],a[c++]=r+l,a[c++]=s[h],a[c++]=s[h],a[c++]=r+l,a[c++]=r+h}return n={index:new Te(a,1),edge:new Uint32Array(s)},Ch.set(e,n),n}const U2=`varying vec3 vPos;
varying vec3 vNormal;
void main() {
  vPos = position;
  vNormal = normal;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`,F2=`varying vec3 vPos;
varying vec3 vNormal;
uniform float uFar;
uniform sampler2D uCover;
uniform sampler2D uShore;
uniform vec4 uShoreRect;
uniform vec3 uRock;
uniform float uCliff, uMacchia;


float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
float fbm3(vec2 p) {
  return noise(p) * .5 + noise(p * 2.07 + 1.7) * .3 + noise(p * 4.3 + 9.1) * .2;
}

// Weathered limestone on a sheer wall, in the wall's own plane (u along, v up).
float crag(vec2 p, float near) {
  float big = noise(p * vec2(.045, .03)) * .5 + noise(p * vec2(.13, .07) + 5.2) * .3;
  float cracks = noise(p * vec2(.42, .06) + 2.7);
  return big + cracks * .2 + (fbm3(p * vec2(.9, .5)) - .5) * .5 * near;
}

// Ground colour from height, slope and the mapped land cover (OSM, tier 1),
// with close-range detail that the 30 m DEM cannot carry (tier 5): grain
// and ripples on the sand, a wet glossy band at the water line, strata on
// the steep rock, tufted scrub and ochre fields, and a faked bump from the
// detail noise so the ground catches the light unevenly. The Cap Bon
// palette: pale sand, dry scrub and ochre fields, grey-brown rock.
void main() {
  vec3 n = normalize(vNormal);
  float slope = 1. - n.y;
  float h = vPos.y;
  vec3 toEye = cameraPosition - vPos;
  float dist = length(toEye);
  // Detail fades with distance so it never shimmers on the far ground.
  float near = 1. - smoothstep(120., 900., dist);
  float grain = noise(vPos.xz * .031) * .55 + noise(vPos.xz * .17) * .45;
  float fine = fbm3(vPos.xz * .9) * near;
  float fields = noise(vPos.xz * .0045 + 3.1);
  // Faked bump: tilt the normal by the detail noise gradient.
  vec2 e = vec2(.6, 0.);
  float dnx = fbm3((vPos.xz + e.xy) * .9) - fbm3((vPos.xz - e.xy) * .9);
  float dnz = fbm3((vPos.xz + e.yx) * .9) - fbm3((vPos.xz - e.yx) * .9);
  vec3 nb = normalize(n + vec3(-dnx, 0., -dnz) * .9 * near);
  vec3 sand = vec3(.56, .50, .38) * (.94 + .12 * fine);
  vec3 scrub = mix(vec3(.29, .31, .17), vec3(.40, .33, .19), fields);
  scrub = mix(scrub, vec3(.47, .40, .25), .35 * grain);
  // Tufts: darker clumps of scrub at 1–3 m, lighter bare earth between.
  float tuft = smoothstep(.45, .75, noise(vPos.xz * .55 + 7.3) * .6 + noise(vPos.xz * 1.9) * .4);
  scrub = mix(scrub * vec3(1.08, 1.02, .9), scrub * vec3(.72, .8, .62), tuft * near);
  if (uMacchia > .001) {
    // Macchia: dark olive and brown bushes on red-brown earth, seen as a
    // dense stipple even from far away.
    float big = noise(vPos.xz * .018 + 3.);
    float bush = noise(vPos.xz * .30 + 1.7) * .5 + noise(vPos.xz * .11) * .5;
    float shown = smoothstep(.42, .60, bush + .16 * (big - .5));
    vec3 earth = mix(vec3(.34, .255, .17), vec3(.42, .33, .23), grain);
    vec3 leaf = mix(vec3(.135, .150, .075), vec3(.21, .185, .10), noise(vPos.xz * .05 + 9.)) * (.8 + .4 * noise(vPos.xz * 1.3));
    float farMix = smoothstep(700., 2600., dist);
    scrub = mix(scrub, mix(mix(earth, leaf, shown), mix(earth, leaf, .62), farMix), uMacchia);
  }
  vec3 rock = uRock;
  // Strata: bands along the height on steep ground, a lichen tint on top.
  float strata = .5 + .5 * sin(h * 2.6 + noise(vPos.xz * .08) * 5.);
  rock = mix(rock * .82, rock * 1.12, strata) ;
  rock = mix(rock, vec3(.40, .38, .30), .25 * smoothstep(.5, .9, noise(vPos.xz * .21)) * n.y);
  if (uCliff > .5) {
    vec2 side = abs(n.xz) / max(abs(n.x) + abs(n.z), 1e-4);
    side = smoothstep(.3, .7, side);
    side /= max(side.x + side.y, 1e-4);
    float c = crag(vPos.zy, near) * side.x + crag(vPos.xy + 31., near) * side.y;
    vec3 wall = uRock * (.62 + .72 * c);
    // Beds tilted out of the ground: pale blades and dark, broken clefts.
    float bed = dot(vPos, vec3(.62, .55, -.30)) + 5. * noise(vPos.xz * .045) + 1.6 * noise(vPos.zy * .2);
    float blade = noise(vec2(bed * .34, dot(vPos.xz, vec2(.4, .9)) * .03));
    float cleft = smoothstep(.62, .80, noise(vec2(bed * .19 + 7., dot(vPos.xz, vec2(.4, .9)) * .05)));
    wall *= mix(1., (.70 + .62 * blade) * (1. - .55 * cleft), max(uMacchia, .3));
    wall = mix(wall, vec3(.52, .49, .45), .5 * uMacchia * smoothstep(.72, .92, blade));
    // Rust streaks and a dark band where the sea wets the foot.
    wall = mix(wall, wall * vec3(1.06, .86, .66), .5 * smoothstep(.5, .8, noise(vPos.xz * .06 + h * .01)));
    wall *= mix(.5, 1., smoothstep(.5, 4.5, h + 2. * grain));
    float steep = smoothstep(.12, .4, slope);
    rock = mix(rock, wall, steep);
    if (uMacchia > .001 && dist < 2200.) {
      // Relief of the blades from the screen derivatives: ledges and clefts
      // far finer than the mesh.
      float r = (2.6 * blade - 3.4 * cleft + 1.5 * c) * steep * (1. - smoothstep(900., 2200., dist));
      vec3 px = dFdx(vPos), py = dFdy(vPos);
      vec3 r1 = cross(py, n), r2 = cross(n, px);
      float det = dot(px, r1);
      vec3 g = sign(det) * (dFdx(r) * r1 + dFdy(r) * r2);
      vec3 bent = normalize(abs(det) * n - g * uMacchia);
      if (abs(det) > 1e-7) n = normalize(mix(n, bent, .85));
    }
    // The ground noise stretches into stripes on a wall: use the wall's own.
    nb = normalize(mix(nb, normalize(n + vec3(0., (c - .5) * .5, 0.)), steep));
  }
  // Dry scrub with ochre fields is the ground; sand only where the land is
  // low and, inside the shore field, close to the water (the beach band).
  float sandy = 1. - smoothstep(.6, 2.2, h + grain * 1.2);
  vec3 albedo = mix(scrub, sand, sandy * .6);
  // Bushes hold on to much steeper ground than grass does.
  albedo = mix(albedo, rock, mix(smoothstep(.10, .32, slope + .06 * grain), smoothstep(.24, .40, slope + .14 * (noise(vPos.xz * .06) - .5)), uMacchia));
  float wetGloss = 0.;
  // Mapped land cover (OSM, tier 1): beaches, built-up areas, farmland, wood.
  if (uShoreRect.z > 0.) {
    vec2 uv = (vPos.xz - uShoreRect.xy) * uShoreRect.zw;
    if (all(greaterThan(uv, vec2(0.))) && all(lessThan(uv, vec2(1.)))) {
      vec4 cover = texture2D(uCover, uv);
      // Metres inland from the water line (the shore field's blue channel).
      float inland = (128. - texture2D(uShore, uv).b * 255.) * 16.;
      float band = (1. - smoothstep(28., 95., inland + 30. * grain)) * (1. - smoothstep(2.5, 6., h));
      float wet = 1. - smoothstep(1., 12., inland + 4. * grain);
      // Ripples left by the wind, running across the beach; shell and
      // pebble speckle; the dark line of the last high water.
      float ripple = .5 + .5 * sin(dot(vPos.xz, vec2(.9, .42)) * 3.1 + noise(vPos.xz * .5) * 6.);
      float speckle = step(.93, noise(vPos.xz * 7.));
      float tide = smoothstep(2., 0., abs(inland - 14. - 3. * grain)) * .5;
      vec3 drySand = vec3(.86, .79, .62) * (.9 + .2 * grain) * (1. - .08 * noise(vPos.xz * .6));
      drySand *= 1. - .07 * ripple * near + .12 * speckle * near;
      drySand = mix(drySand, vec3(.66, .53, .375) * (.93 + .1 * grain) * (1. - .05 * ripple * (1. - smoothstep(30., 160., dist))), uMacchia);
      vec3 wetSand = vec3(.56, .50, .39) * (.95 + .1 * grain);
      vec3 beach = mix(drySand, wetSand, wet);
      beach *= 1. - tide * near;
      // Cliff coasts have mapped beaches: elsewhere the shore is bare rock.
      float onBeach = max(band * mix(1., .18, uCliff), cover.r);
      albedo = mix(albedo, beach, onBeach);
      wetGloss = wet * onBeach;
      vec3 urban = vec3(.58, .55, .50) * (.9 + .2 * noise(vPos.xz * .09));
      urban = mix(urban, mix(vec3(.40, .32, .235), vec3(.30, .245, .17), noise(vPos.xz * .07)), uMacchia * .8);
      float rows = .5 + .5 * sin(dot(vPos.xz, vec2(.9, .35)) * .9 + noise(vPos.xz * .02) * 4.);
      vec3 farm = mix(vec3(.42, .36, .20), vec3(.30, .36, .16), rows * fields);
      farm = mix(farm, farm * vec3(.8, .88, .7), tuft * near * .5);
      vec3 wood = vec3(.20, .26, .13) * (.85 + .3 * grain);
      wood = mix(wood, wood * .7, tuft * near);
      albedo = mix(albedo, farm, cover.b * .8);
      wood = mix(wood, scrub * .92, uMacchia);
      albedo = mix(albedo, wood, cover.a * .85 * (1. - .75 * uCliff * smoothstep(.14, .34, slope)));
      albedo = mix(albedo, urban, cover.g * .75);
    }
  }
  // Overcast dome plus a weak directional term from the break in the clouds.
  vec3 dome = mix(vec3(.036, .06, .096) * 2.6, uAmbient, uClear);
  float sun = sat(dot(nb, uLight));
  vec3 light = dome * (.55 + .45 * nb.y) + mix(vec3(.17, .18, .19), uSunColor, uClear) * sun;
  light += whiteFlash * uFlash * (.25 + .75 * sat(dot(nb, normalize(uBolt))));
  vec3 color = albedo * light;
  // Wet sand mirrors the sky and catches the sun.
  if (wetGloss > .001) {
    vec3 v = toEye / dist;
    vec3 r = reflect(-v, nb);
    float spec = pow(sat(dot(r, uLight)), 48.) * mix(.15, 1., uClear);
    float fres = pow(1. - sat(dot(v, nb)), 3.);
    color += (uSunColor * spec * 1.2 + dome * fres * .35) * wetGloss;
  }
  if (uFar < .5) color += searchColor * searchlight(vPos) * albedo * .7;
  gl_FragColor = vec4(air(color, -toEye / dist, dist), 1.);
}
`;class N2{near=new Ae;far=new Ae;index;compact;material;farMaterial;chunks=new Map;known=new Set;lastKey="";waiting=0;constructor(t,e,n){this.index=e,this.compact=n;const s=r=>new Ue({uniforms:{...t,uFar:{value:r}},vertexShader:Cn+U2,fragmentShader:Cn+F2});this.material=s(0),this.farMaterial=s(1);for(const[r,o]of e.terrain.chunks)this.known.add(`${r}_${o}`);this.loadOuter(n)}async loadOuter(t){const{outer:e}=this.index,n=await pd(e.file),s=t?2:1,r=Rh(n,e.nx,e.scale,e.x0,e.z0,e.step,s,60,e.nz),o=new Yt(r,this.farMaterial);o.frustumCulled=!1,this.far.add(o)}async load(t){t.loading=!0;try{t.heights=await C2(this.index,t.i,t.j)}catch(e){console.warn(`terrain chunk ${t.i}_${t.j}`,e)}t.loading=!1}mesh(t,e){const n=t.meshes[e];if(n)return n;const s=this.index.terrain,r=L2[e],o=Rh(t.heights,s.n,s.scale,t.i*s.chunk,t.j*s.chunk,s.step,r,D2*r),a=new Yt(o,this.material);return a.visible=!1,this.near.add(a),t.meshes[e]=a,a}update(t){const e=this.index.terrain,n=Math.floor(t.x/e.chunk),s=Math.floor(t.z/e.chunk),r=Math.ceil(xi/e.chunk);this.waiting=0;const o=performance.now()+4;let a=!1;for(let l=s-r;l<=s+r;l++)for(let h=n-r;h<=n+r;h++){const d=`${h}_${l}`;if(!this.known.has(d))continue;let u=this.chunks.get(d);u||(u={i:h,j:l,heights:null,loading:!1,meshes:[null,null,null],shown:-1},this.chunks.set(d,u));const f=Do(h,l,e.chunk,t.x,t.z);if(f>xi){this.show(u,-1);continue}if(!u.heights){this.waiting++,u.loading||this.load(u);continue}const m=I2(this.compact?f*1.6:f);if(!u.meshes[m]){if(a&&performance.now()>o){this.waiting++;continue}a=!0}this.show(u,m)}const c=`${n}_${s}`;if(c!==this.lastKey){this.lastKey=c;for(const l of this.chunks.values())(Math.abs(l.i-n)>r||Math.abs(l.j-s)>r)&&this.show(l,-1)}}show(t,e){t.shown!==e&&(t.shown>=0&&(t.meshes[t.shown].visible=!1),e>=0&&(this.mesh(t,e).visible=!0),t.shown=e)}height(t,e){const n=this.index.terrain,s=Math.floor(t/n.chunk),r=Math.floor(e/n.chunk),o=`${s}_${r}`;if(!this.known.has(o))return 0;const a=this.chunks.get(o);if(!a?.heights)return this.prefetch(s,r),null;const c=Math.min(n.n-1.0001,Math.max(0,(t-s*n.chunk)/n.step)),l=Math.min(n.n-1.0001,Math.max(0,(e-r*n.chunk)/n.step)),h=Math.floor(c),d=Math.floor(l),u=c-h,f=l-d,m=a.heights,v=n.n,g=m[d*v+h],p=m[d*v+h+1],_=m[(d+1)*v+h],y=m[(d+1)*v+h+1];return((g*(1-u)+p*u)*(1-f)+(_*(1-u)+y*u)*f)*n.scale}prefetch(t,e){const n=`${t}_${e}`;let s=this.chunks.get(n);s||(s={i:t,j:e,heights:null,loading:!1,meshes:[null,null,null],shown:-1},this.chunks.set(n,s)),!s.heights&&!s.loading&&this.load(s)}get visibleChunks(){let t=0;for(const e of this.chunks.values())e.shown>=0&&t++;return t}}async function k2(i){const t=i.cover;if(!t)return null;const e=await R2(t.file),n=new Uint8Array(t.nx*t.nz*4);for(let r=0;r<e.length;r++){const o=e[r];n[r*4]=o&1?255:0,n[r*4+1]=o&2?255:0,n[r*4+2]=o&4?255:0,n[r*4+3]=o&8?255:0}const s=new Sr(n,t.nx,t.nz,Je,sn);return s.minFilter=s.magFilter=Ze,s.needsUpdate=!0,s}const O2=1/40,B2=600;class hl{texture;rect=new Ee;factor;shore;depth;nx;nz;x0;z0;step;constructor(t,e){this.shore=t,this.depth=e;const{nx:n,nz:s,x0:r,z0:o,step:a}=t.meta;this.nx=n,this.nz=s,this.x0=r,this.z0=o,this.step=a,this.factor=new Float32Array(n*s);const c=new Uint8Array(n*s*4);for(let l=0;l<s;l++)for(let h=0;h<n;h++){const d=l*n+h,u=t.data[d]*t.meta.scale,f=r+h*a,m=o+l*a,v=Ph(e.sample(f,m),u),g=Lh(0,220,u),p=Lh(.4,6,v),_=u<=0?0:g*(.12+.88*p);this.factor[d]=_,c[d*4]=Math.round(_*255),c[d*4+1]=Math.round(Math.min(255,Math.max(0,v*4))),c[d*4+2]=Math.round(Math.min(255,Math.max(0,128+u/16))),c[d*4+3]=255}this.texture=new Sr(c,n,s,Je,sn),this.texture.minFilter=this.texture.magFilter=Ze,this.texture.needsUpdate=!0,this.rect.set(r-a/2,o-a/2,1/(n*a),1/(s*a))}static async load(t){const[e,n]=await Promise.all([Is.load(t.shore),Is.load(t.depth)]);return new hl(e,n)}depthAt(t,e){return Ph(this.depth.sample(t,e),this.shore.sample(t,e))}sample(t,e){const n=(t-this.x0)/this.step,s=(e-this.z0)/this.step;if(n<0||s<0||n>this.nx-1||s>this.nz-1)return 1;const r=Math.min(this.nx-2,Math.floor(n)),o=Math.min(this.nz-2,Math.floor(s)),a=n-r,c=s-o,l=this.factor,h=o*this.nx+r;return(l[h]*(1-a)+l[h+1]*a)*(1-c)+(l[h+this.nx]*(1-a)+l[h+this.nx+1]*a)*c}}function Ph(i,t){return t<=0?Math.min(i,0):Math.max(i,Math.min(t,B2)*O2)}function Lh(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}const H2=`attribute vec3 color;
#ifdef FACADE
attribute vec4 facade;
varying vec4 vFacade;
varying float vStorey;
#endif
varying vec3 vPos;
varying vec3 vNormal;
varying vec3 vColor;
void main() {
#ifdef FACADE
  vFacade = vec4(facade.xyz, floor(facade.w));
  vStorey = fract(facade.w) * 10.; // storey height, tucked in the fraction
#endif
  vColor = color;
#ifdef USE_INSTANCING
  vPos = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz;
  vNormal = mat3(modelMatrix) * mat3(instanceMatrix) * normal;
#ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
#endif
#else
  vPos = (modelMatrix * vec4(position, 1.)).xyz;
  vNormal = mat3(modelMatrix) * normal;
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
}
`,V2=`varying vec3 vPos;
varying vec3 vNormal;
varying vec3 vColor;
#ifdef FACADE
varying vec4 vFacade;
varying float vStorey;
// Soft box: 1 inside |x| < half, blurred over one pixel.
float box1(float x, float h, float w) { return clamp((h - abs(x)) / w + .5, 0., 1.); }
#endif

float hashS(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noiseS(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hashS(i), hashS(i + vec2(1., 0.)), f.x), mix(hashS(i + vec2(0., 1.)), hashS(i + vec2(1., 1.)), f.x), f.y);
}

// Built structures share the terrain's light: an overcast dome, a weak sun
// through the break in the clouds, lightning and the searchlight, then the
// same air. Walls facing away from the light are darker; roofs take the dome.
// Close up, whitewash gets a plaster grain and the ochre stone of the Kasbah
// and the Medina walls (palette.stone, recognised by its hue) is laid in
// courses of dressed blocks (tier 5: the AMVPPC photos show coursed stone,
// the block size is an estimate).
void main() {
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 toEye = cameraPosition - vPos;
  float dist = length(toEye);
  float near = 1. - smoothstep(60., 400., dist);
  vec3 albedo = vColor;
  float g = max(vColor.g, 1e-3);
  bool stone = abs(vColor.r / g - 1.192) < .012 && abs(vColor.b / g - .731) < .015 && vColor.g > .49 && abs(n.y) < .3;
  if (stone && near > .001) {
    // Courses 0.75 m high, blocks 1.4 m long, staggered row to row, with a
    // dark mortar joint and a little tone per block.
    vec2 along = vec2(-n.z, n.x);
    float u = dot(vPos.xz, normalize(along + vec2(1e-5)));
    float row = floor(vPos.y / .75);
    float v = fract(vPos.y / .75);
    float uu = u / 1.4 + .5 * mod(row, 2.);
    float col = floor(uu);
    float joint = 1. - smoothstep(0., .07, v) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .05, fract(uu)) * (1. - smoothstep(.95, 1., fract(uu)));
    float tone = .9 + .2 * hashS(vec2(col, row));
    float weather = .92 + .16 * noiseS(vPos.xz * .7 + vPos.y);
    albedo *= mix(1., tone * weather * (1. - .35 * joint), near);
  } else if (near > .001 && abs(n.y) < .3) {
    albedo *= 1. - .05 * near * noiseS(vPos.xz * 2.1 + vPos.y * 1.7);
  }
  float litGlass = 0.;
#ifdef FACADE
  // Windows, shutters, balconies and cornices drawn on the wall by position:
  // the same measures as facade.ts, without a triangle for each pane.
  if (vFacade.z > 0. && vFacade.w >= 0.) {
    float style = floor(vFacade.w / 16.);
    float floors = max(1., vFacade.w - style * 16.);
    float u = vFacade.x, v = vFacade.y - .4, len = vFacade.z;
    float wu = max(fwidth(vFacade.x), 1e-3), wv = max(fwidth(vFacade.y), 1e-3);
    bool rich = style > .5 && style < 2.5;
    float pitch = rich ? 3.2 : 2.8;
    float count = floor((len - 1.2) / pitch);
    float fh = vStorey;
    float level = floor(v / fh), y = v - (level + .5) * fh;
    float shadeUnder = 0.;
    if (style > 7.5) {
      // Mine ruins: rough stone, rows of empty arches, light through the top.
      float n1 = noiseS(vec2(vFacade.x * 1.9, vFacade.y * 2.6)) * .6 + noiseS(vec2(vFacade.x * .5, vFacade.y * .4)) * .4;
      albedo *= .68 + .55 * n1;
      float ph = 4.6, pc = floor((len - 1.) / ph);
      if (pc > .5 && level > -.5 && level < floors - .01) {
        float s0 = (len - (pc - 1.) * ph) * .5;
        float kk = clamp(floor((u - s0) / ph + .5), 0., pc - 1.);
        vec2 q = vec2(u - s0 - kk * ph, y + .35);
        float arch = q.y < .35 ? box1(q.x, 1.45, wu) * box1(q.y + .55, .9, wv) : clamp((1.45 - length(q - vec2(0., .35))) / max(wu, wv) + .5, 0., 1.);
        float whole = step(.13, hashS(vec2(kk + 3., level + floor(len * 3.))));
        albedo = mix(albedo, albedo * vec3(.17, .16, .18), arch * whole);
        albedo *= 1. + .18 * (clamp((1.8 - length(q - vec2(0., .35))) / max(wu, wv) + .5, 0., 1.) - arch) * step(.35, q.y);
      }
      albedo *= 1. - .25 * smoothstep(1.2, 0., vFacade.y);
    } else
    if (count > .5 && level > -.5 && level < floors - .01) {
      float start = (len - (count - 1.) * pitch) * .5;
      float k = clamp(floor((u - start) / pitch + .5), 0., count - 1.);
      float x = u - start - k * pitch;
      vec2 half_ = rich ? vec2(.75, .85) : style > 5.5 ? vec2(.8, .4) : vec2(.55, .62);
      float id = hashS(vec2(k + floor(vColor.r * 97.), level * 7. + floor(vColor.b * 61.)));
      float pane = box1(x, half_.x, wu) * box1(y, half_.y, wv);
      // A pale frame, a darker reveal at the top, the sky in the glass.
      float frame = box1(x, half_.x + .12, wu) * box1(y, half_.y + .12, wv);
      vec3 glass = mix(vec3(.10, .13, .17), vec3(.26, .33, .41), .35 + .4 * id + .3 * y);
      glass *= 1. - .45 * smoothstep(half_.y - .35, half_.y, y);
      albedo = mix(albedo, albedo * 1.08 + .03, frame * (1. - pane));
      albedo = mix(albedo, glass, pane);
      litGlass = pane * step(.5, id);
      if (!rich && style < 4.5) {
        // Shutters, a little different on every house.
        vec3 green = mix(vec3(.17, .30, .22), vec3(.36, .25, .17), step(.55, fract(vColor.g * 53.)));
        float slats = .88 + .12 * step(.5, fract(y * 9.)) * near;
        float sh = (box1(x - half_.x - .27, .24, wu) + box1(x + half_.x + .27, .24, wu)) * box1(y, half_.y, wv);
        albedo = mix(albedo, green * slats, clamp(sh, 0., 1.));
      }
      if (rich && level > .5) {
        // Balcony: a slab, a railing over the lower half of the window, the
        // shade it throws on the wall below.
        float inside = box1(u - len * .5, len * .5 - .6, wu);
        float foot = v - level * fh;
        float rail = box1(foot - .5, .5, wv) * inside;
        float bars = mix(.55, step(.35, fract(u * 5.)), near);
        albedo = mix(albedo, mix(albedo * .75, vec3(.62, .60, .57), .5 + .3 * bars), rail * .8);
        albedo = mix(albedo, vec3(.80, .78, .73), box1(foot + .02, .1, wv) * inside);
      }
      if (rich && level < floors - 1.5) shadeUnder = smoothstep(-.9, 0., v - (level + 1.) * fh);
    }
    // Plinth, string line and cornice.
    albedo *= 1. - .16 * box1(v + .1, .5, wv) - .30 * shadeUnder;
    albedo *= 1. + .10 * box1(v - floors * fh + .15, .16, wv) - .18 * box1(v - floors * fh + .42, .1, wv);
    // Streaks of rain and salt.
    albedo *= .93 + .12 * noiseS(vec2(u * .8 + vColor.g * 90., v * .16));
  }
#endif
#ifdef USE_INSTANCING
  // Stones and crowns: mottled, darker in the hollows and where the sea wets them.
  float m = noiseS(vPos.xz * 1.7 + vPos.y * 1.1) * .6 + noiseS(vPos.zy * 5.3 + vPos.x * 3.) * .4;
  albedo *= mix(.92, .62 + .72 * m, .35 + .65 * near) * (.72 + .28 * smoothstep(-.9, .7, n.y));
  albedo *= mix(.45, 1., smoothstep(-.1, 1.1, vPos.y + .5 * m));
#endif
  vec3 dome = mix(vec3(.036, .06, .096) * 2.6, uAmbient, uClear);
  float sun = sat(dot(n, uLight));
  vec3 light = dome * (.5 + .5 * n.y) + mix(vec3(.17, .18, .19), uSunColor, uClear) * sun;
  light += whiteFlash * uFlash * (.25 + .75 * sat(dot(n, normalize(uBolt))));
  vec3 color = albedo * light;
  // Lit windows after dark: the glass panels (facade.ts) are told by their
  // hue; about half are lit, each a slightly different warm.
  bool glass = abs(vColor.r / g - .8) < .03 && abs(vColor.b / g - 1.3) < .03 && vColor.g < .25;
  if (litGlass > .01) {
    float night = 1. - smoothstep(.12, .45, length(uSunColor));
    float warm = hashS(floor(vPos.xz / 2.8) + floor(vPos.y / 3.2));
    color += mix(vec3(1., .72, .4), vec3(.9, .95, 1.), warm * warm) * litGlass * night * .9;
  }
  if (glass) {
    float night = 1. - smoothstep(.12, .45, length(uSunColor));
    vec2 cell = vec2(floor(vPos.x / 2.5) + 7. * floor(vPos.z / 2.5), floor(vPos.y / 3.2));
    float on = step(.45, hashS(cell));
    float warm = hashS(cell + 3.1);
    color += mix(vec3(1., .72, .4), vec3(.9, .95, 1.), warm) * on * night * (1.1 + .3 * sin(uTime * .7 + warm * 9.));
  }
  color += searchColor * searchlight(vPos) * albedo * .7;
  gl_FragColor = vec4(air(color, -toEye / dist, dist), 1.);
}
`;function Dh(i,t=!1){return new Ue({uniforms:i,defines:t?{FACADE:1}:{},vertexShader:Cn+H2,fragmentShader:Cn+V2,side:ln})}function G2(i){let t=0;for(let e=0,n=i.length/2;e<n;e++){const s=(e+1)%n;t+=i[e*2]*i[s*2+1]-i[s*2]*i[e*2+1]}return t/2}function W2(i){const t=[];for(let e=i.length-2;e>=0;e-=2)t.push(i[e],i[e+1]);return t}function hr(i){return i.map((t,e)=>{const n=G2(t)>0;return e===0===n?t:W2(t)})}class ei{positions=[];normals=[];colors=[];indices=[];get vertexCount(){return this.positions.length/3}vertex(t,e,n,s,r,o,a){return this.positions.push(t,e,n),this.normals.push(s,r,o),this.colors.push(a[0],a[1],a[2]),this.vertexCount-1}tri(t,e,n,s){let r=(e[1]-t[1])*(n[2]-t[2])-(e[2]-t[2])*(n[1]-t[1]),o=(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2]),a=(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);const c=Math.hypot(r,o,a)||1;r/=c,o/=c,a/=c;const l=this.vertexCount;for(const h of[t,e,n])this.vertex(h[0],h[1],h[2],r,o,a,s);this.indices.push(l,l+1,l+2)}rock(t,e,n,s,r,o,a,c){const l=p=>{const _=Math.sin(a*12.9898+p*78.233)*43758.5453;return _-Math.floor(_)},h=l(1)*6.2832,d=(l(2)-.5)*.9,u=Math.cos(h),f=Math.sin(h),m=Math.cos(d),v=Math.sin(d),g=[];for(let p=0;p<12;p++){const[_,y,M]=q2[p],w=.72+.56*l(10+p);let E=_*w*s,A=y*w*r,C=M*w*o;const x=A*m-C*v,b=A*v+C*m;A=x,C=b;const R=E*u+C*f,I=-E*f+C*u;g.push([t+R,e+A,n+I])}for(let p=0;p<20;p++){const[_,y,M]=Y2[p],w=.9+.2*l(40+p);this.tri(g[_],g[y],g[M],[c[0]*w,c[1]*w,c[2]*w])}}quad(t,e,n,s,r){const o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=s[0]-t[0],h=s[1]-t[1],d=s[2]-t[2];let u=a*d-c*h,f=c*l-o*d,m=o*h-a*l;const v=Math.hypot(u,f,m)||1;u/=v,f/=v,m/=v;const g=this.vertexCount;for(const p of[t,e,n,s])this.vertex(p[0],p[1],p[2],u,f,m,r);this.indices.push(g,g+1,g+2,g,g+2,g+3)}walls(t,e,n,s,r=0){for(const o of hr(t)){const a=o.length/2;if(a<3)continue;const c=[];for(let l=0;l<a;l++){const h=(l+a-1)%a,d=(l+1)%a;let u=o[l*2+1]-o[h*2+1],f=-(o[l*2]-o[h*2]),m=o[d*2+1]-o[l*2+1],v=-(o[d*2]-o[l*2]);const g=Math.hypot(u,f)||1,p=Math.hypot(m,v)||1;u/=g,f/=g,m/=p,v/=p;let _=u+m,y=f+v;const M=Math.hypot(_,y);if(M<1e-6)_=u,y=f;else{const w=Math.min(3,2/M);_=_/M*w,y=y/M*w}c.push(_*r,y*r)}for(let l=0;l<a;l++){const h=(l+1)%a,d=o[l*2],u=o[l*2+1],f=o[h*2],m=o[h*2+1];this.quad([f+c[h*2],e,m+c[h*2+1]],[d+c[l*2],e,u+c[l*2+1]],[d,n,u],[f,n,m],s)}}}cap(t,e,n){const s=hr(t),r=Ih(s[0]),o=s.slice(1).map(Ih);if(r.length<3)return;let a;try{a=Ro.triangulateShape(r,o)}catch{return}const c=[r,...o].flat(),l=this.vertexCount;for(const h of c)this.vertex(h.x,e,h.y,0,1,0,n);for(const[h,d,u]of a){const f=c[h].x,m=c[h].y,v=c[d].x,g=c[d].y,p=c[u].x,_=c[u].y;(v-f)*(_-m)-(g-m)*(p-f)<0?this.indices.push(l+h,l+d,l+u):this.indices.push(l+h,l+u,l+d)}}prism(t,e,n,s,r,o=0){this.walls(t,e,n,s,o),this.cap(t,n,r)}box(t,e,n,s,r,o,a,c){const l=Math.sin(a),h=Math.cos(a),d=(g,p,_)=>[t+h*g-l*_,e+p,n+l*g+h*_],u=s/2,f=r/2,m=o/2,v=[d(-u,-f,-m),d(u,-f,-m),d(u,-f,m),d(-u,-f,m),d(-u,f,-m),d(u,f,-m),d(u,f,m),d(-u,f,m)];this.quad(v[4],v[7],v[6],v[5],c),this.quad(v[0],v[1],v[2],v[3],c),this.quad(v[0],v[4],v[5],v[1],c),this.quad(v[2],v[6],v[7],v[3],c),this.quad(v[1],v[5],v[6],v[2],c),this.quad(v[3],v[7],v[4],v[0],c)}cylinder(t,e,n,s,r,o,a,c,l=!0){const h=this.vertexCount;for(let d=0;d<=a;d++){const u=d/a*Math.PI*2,f=Math.cos(u),m=Math.sin(u);this.vertex(t+f*r,n,e+m*r,f,0,m,c),this.vertex(t+f*o,s,e+m*o,f,0,m,c)}for(let d=0;d<a;d++){const u=h+d*2;this.indices.push(u,u+2,u+1,u+1,u+2,u+3)}if(l&&o>0){const d=this.vertex(t,s,e,0,1,0,c);for(let u=0;u<a;u++){const f=h+u*2+1;this.indices.push(d,f+2,f)}}}merlons(t,e,n,s=.8,r=1.2,o=.6,a=.5,c=.5){for(const l of hr(t)){const h=l.length/2;for(let d=0;d<h;d++){const u=(d+1)%h,f=l[d*2],m=l[d*2+1],v=l[u*2],g=l[u*2+1],p=Math.hypot(v-f,g-m);if(p<s)continue;const _=(v-f)/p,y=(g-m)/p,M=y,w=-_,E=Math.atan2(_,-y)+Math.PI/2,A=Math.floor((p-s)/(s+o)),C=A>0?(p-s)/A:0;for(let x=0;x<=A;x++){const b=s/2+x*C,R=f+_*b-M*a,I=m+y*b-w*a;this.box(R,e+r/2,I,s,r,c,E,n)}}}}build(){const t=new Re;return t.setAttribute("position",new oe(this.positions,3)),t.setAttribute("normal",new oe(this.normals,3)),t.setAttribute("color",new oe(this.colors,3)),t.setIndex(new jc(this.indices,1)),t.computeBoundingSphere(),t}}const fn=(1+Math.sqrt(5))/2,X2=Math.hypot(1,fn),q2=[[-1,fn,0],[1,fn,0],[-1,-fn,0],[1,-fn,0],[0,-1,fn],[0,1,fn],[0,-1,-fn],[0,1,-fn],[fn,0,-1],[fn,0,1],[-fn,0,-1],[-fn,0,1]].map(i=>i.map(t=>t/X2)),Y2=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];function Ih(i){const t=[];for(let e=0;e<i.length;e+=2)t.push(new kt(i[e],i[e+1]));return t}function Sn(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ze(i,t){return[i[0]*t,i[1]*t,i[2]*t]}class vd{f=new Float32Array(4096*7);c=new Uint8Array(4096*8);i=new Uint32Array(8192);nv=0;ni=0;get empty(){return this.ni===0}vertex(t,e,n,s,r,o,a,c,l,h,d,u,f){if((this.nv+1)*7>this.f.length){const p=new Float32Array(this.f.length*2);p.set(this.f),this.f=p;const _=new Uint8Array(this.c.length*2);_.set(this.c),this.c=_}let m=this.nv*7;const v=this.f;v[m++]=t,v[m++]=e,v[m++]=n,v[m++]=h,v[m++]=d,v[m++]=u,v[m]=f,m=this.nv*8;const g=this.c;return g[m++]=Math.min(255,a*255),g[m++]=Math.min(255,c*255),g[m++]=Math.min(255,l*255),g[m++]=255,g[m++]=Math.round(s*127)&255,g[m++]=Math.round(r*127)&255,g[m]=Math.round(o*127)&255,this.nv++}tri(t,e,n){if(this.ni+3>this.i.length){const s=new Uint32Array(this.i.length*2);s.set(this.i),this.i=s}this.i[this.ni++]=t,this.i[this.ni++]=e,this.i[this.ni++]=n}prism(t,e,n,s,r,o){const a=hr(t);for(const u of a){const f=u.length/2;for(let m=0;m<f;m++){const v=(m+1)%f,g=u[m*2],p=u[m*2+1],_=u[v*2],y=u[v*2+1],M=_-g,w=y-p,E=Math.hypot(M,w);if(E<.05)continue;const A=w/E,C=-M/E,x=o<0?-1:E,b=this.vertex(_,e,y,A,0,C,s[0],s[1],s[2],E,0,x,o),R=this.vertex(g,e,p,A,0,C,s[0],s[1],s[2],0,0,x,o),I=this.vertex(g,n,p,A,0,C,s[0],s[1],s[2],0,n-e,x,o),F=this.vertex(_,n,y,A,0,C,s[0],s[1],s[2],E,n-e,x,o);this.tri(b,R,I),this.tri(b,I,F)}}const c=this.nv;for(const u of a)for(let f=0;f<u.length;f+=2)this.vertex(u[f],n,u[f+1],0,1,0,r[0],r[1],r[2],0,0,-1,-1);if(a.length===1&&a[0].length===8&&K2(a[0])){this.tri(c,c+2,c+1),this.tri(c,c+3,c+2);return}const l=a.map(u=>{const f=[];for(let m=0;m<u.length;m+=2)f.push(new kt(u[m],u[m+1]));return f}),h=l.flat();let d=[];try{d=Ro.triangulateShape(l[0],l.slice(1))}catch{return}for(const[u,f,m]of d)(h[f].x-h[u].x)*(h[m].y-h[u].y)-(h[f].y-h[u].y)*(h[m].x-h[u].x)<0?this.tri(c+u,c+f,c+m):this.tri(c+u,c+m,c+f)}ribbon(t,e,n,s,r,o){const a=t.length/2,c=e/2;let l=-1;for(let h=0;h<a;h++){const d=Math.max(0,h-1),u=Math.min(a-1,h+1);let f=t[u*2]-t[d*2],m=t[u*2+1]-t[d*2+1];const v=Math.hypot(f,m)||1;f/=v,m/=v;const g=t[h*2],p=t[h*2+1],_=n(g,p)+s,y=this.vertex(g-m*c,_,p+f*c,0,1,0,r[0],r[1],r[2],0,0,-1,-1);this.vertex(g+m*c,_,p-f*c,0,1,0,r[0],r[1],r[2],0,0,-1,-1),l>=0&&!(o&&h%2===0)&&(this.tri(l,y,y+1),this.tri(l,y+1,l+1)),l=y}}build(){const t=new Re,e=new Float32Array(this.nv*3),n=new Float32Array(this.nv*4),s=new Uint8Array(this.nv*4),r=new Int8Array(this.nv*4);for(let o=0;o<this.nv;o++){const a=o*7,c=o*8;e[o*3]=this.f[a],e[o*3+1]=this.f[a+1],e[o*3+2]=this.f[a+2];for(let l=0;l<4;l++)n[o*4+l]=this.f[a+3+l],s[o*4+l]=this.c[c+l],r[o*4+l]=this.c[c+4+l]}return t.setAttribute("position",new Te(e,3)),t.setAttribute("facade",new Te(n,4)),t.setAttribute("color",new Te(s,4,!0)),t.setAttribute("normal",new Te(r,4,!0)),t.setIndex(new Te(this.nv<65536?new Uint16Array(this.i.subarray(0,this.ni)):this.i.slice(0,this.ni),1)),t.computeBoundingSphere(),t}}function K2(i){let t=0;for(let e=0;e<4;e++){const n=e*2,s=(e+1)%4*2,r=(e+2)%4*2,o=Math.sign((i[s]-i[n])*(i[r+1]-i[s+1])-(i[s+1]-i[n+1])*(i[r]-i[s]));if(o&&t&&o!==t)return!1;o&&(t=o)}return!0}class $2{jobs=[];add(t){this.jobs.push(t)}run(t){const e=performance.now()+t;for(;this.jobs.length&&performance.now()<e;)this.jobs[0].next().done&&this.jobs.shift()}get busy(){return this.jobs.length>0}}const Tt={wall:[.86,.84,.78],roof:[.7,.68,.63],stone:[.62,.52,.38],stoneTop:[.56,.47,.35],concrete:[.6,.58,.54],concreteTop:[.66,.64,.6],rubble:[.46,.43,.39],asphalt:[.3,.3,.29],shed:[.74,.74,.72],lighthouse:[.92,.92,.9],hullWhite:[.9,.9,.86],hullBlue:[.1,.28,.58],hullRed:[.62,.14,.12],deck:[.58,.48,.34],wood:[.5,.4,.28],iron:[.12,.12,.13],buoyRed:[.85,.12,.08],buoyGreen:[.08,.55,.2],buoyYellow:[.9,.72,.1]},Sa={industrial:6,roof:7},$n={kasbah:1,tower:2,lighthouse:3,cityWall:4,generated:5,brickRuin:6,stoneRuin:7};class j2{group=new Ae;waiting=0;chunks=new Map;known=new Set;index;terrain;material;townMaterial;crew;options;constructor(t,e,n,s,r,o){this.townMaterial=s,this.crew=r,this.index=t,this.terrain=e,this.material=n,this.options=o;for(const[a,c]of t.buildings?.chunks??[])this.known.add(`${a}_${c}`)}async load(t){t.loading=!0;try{t.records=await gd(this.index,"b",t.i,t.j)}catch(e){console.warn(`buildings ${t.i}_${t.j}`,e),t.records=[]}t.loading=!1}update(t){const e=this.index.terrain.chunk,n=Math.floor(t.x/e),s=Math.floor(t.z/e),r=Math.ceil(xi/e);this.waiting=0;for(let o=s-r;o<=s+r;o++)for(let a=n-r;a<=n+r;a++){const c=`${a}_${o}`;if(!this.known.has(c))continue;let l=this.chunks.get(c);l||(l={i:a,j:o,records:null,loading:!1,mesh:null,building:!1},this.chunks.set(c,l));const h=Do(a,o,e,t.x,t.z)<=xi;if(l.mesh){l.mesh.visible=h;continue}if(h){if(this.waiting++,!l.records){l.loading||this.load(l);continue}this.terrain.height((a+.5)*e,(o+.5)*e)!==null&&(l.building||(l.building=!0,this.crew.add(this.build(l))))}}}base(t){let e=1/0;for(let n=0;n<t.length;n+=2){const s=this.terrain.height(t[n],t[n+1]);s!==null&&s<e&&(e=s)}return Number.isFinite(e)?Math.max(.3,e)-.4:.3}*build(t){const e=new ei,n=new vd;let s=0;for(const o of t.records){++s%12===0&&(yield);const[a,c,,l,...h]=o;if(a===$n.generated&&!this.options.generated)continue;const d=h[0],u=this.base(d),f=u+Math.max(2.5,c),m=Sn(d[0],d[1]),v=.9+.2*m;switch(a){case $n.kasbah:e.prism(h,u-1,f,Tt.stone,Tt.stoneTop,1.3),e.merlons([h[0]],f,Tt.stone,1.1,1.6,.7,.3,.7),h.length>1&&e.merlons([h[1]],f,ze(Tt.stone,.96),.9,.7,.5,-.1,.4),Ea(e,h[0],u+(f-u)*.66,.25,.3,ze(Tt.stone,1.06)),Ea(e,h[0],f-.05,.2,.25,ze(Tt.stone,1.04));break;case $n.tower:if(e.prism(h,u-1,f,ze(Tt.stone,.95),Tt.stoneTop,.8),e.merlons([h[0]],f,Tt.stone,.9,1.3,.5,.3,.6),Ea(e,h[0],f-.05,.2,.25,ze(Tt.stone,1.02)),xd(d)===Q2(t.records)){const[g,p]=Ta(d);e.cylinder(g,p,f,f+7,.08,.06,6,Tt.iron),e.box(g+1,f+6.3,p,2,1.3,.04,0,J2),e.cylinder(g+1,p+.03,f+5.85,f+6.75,.35,.35,8,Tt.wall,!1)}break;case $n.cityWall:e.prism(h,u-.5,f,ze(Tt.stone,1.05),Tt.stoneTop);break;case $n.lighthouse:e.prism(h,u,f,Tt.lighthouse,Tt.concrete),e.cylinder(Ta(d)[0],Ta(d)[1],f,f+1.6,1.1,1.1,10,Tt.iron);break;case $n.brickRuin:case $n.stoneRuin:{const g=Math.max(1,Math.round((f-u-.4)/4.3)),p=a===$n.brickRuin?ze([.56,.4,.29],v):ze([.5,.46,.39],v);n.prism(h,u,f,p,[.24,.19,.15],128+g+Math.min(9.9,(f-u-.5)/g)/10);break}default:{const g=Sn(d[1],d[0]),p=l===Sa.industrial||l===Sa.roof,_=ze(p?Tt.shed:Uh[Math.floor(g*Uh.length)],v),y=!p&&c<11&&m<.7?ze(Z2,.85+.3*g):ze(Tt.roof,.92+.16*m),M=Math.min(15,Math.max(1,Math.round((f-u-.4)/3.2))),w=Math.min(9.9,(f-u-.8)/M),E=l===Sa.roof||f-u<2.6?-1:l*16+M+w/10;n.prism(h,u,f,_,y,E)}}}yield;const r=new Ae;n.empty||r.add(zh(new Yt(n.build(),this.townMaterial))),e.vertexCount&&r.add(zh(new Yt(e.build(),this.material))),t.mesh=r,t.records=[],this.group.add(r)}get visibleCount(){let t=0;for(const e of this.chunks.values())e.mesh?.visible&&t++;return t}}function zh(i){return i.matrixAutoUpdate=!1,i}const Uh=[[.84,.78,.64],[.82,.64,.36],[.78,.5,.38],[.86,.83,.77],[.78,.58,.52],[.84,.74,.46],[.88,.86,.82],[.68,.4,.32],[.62,.68,.62]],Z2=[.62,.36,.25],J2=[.78,.08,.1];function Ea(i,t,e,n,s,r){const o=t.length/2;for(let a=0;a<o;a++){const c=(a+1)%o,l=t[a*2],h=t[a*2+1],d=t[c*2],u=t[c*2+1],f=Math.hypot(d-l,u-h);if(f<.5)continue;const m=(d-l)/f,v=(u-h)/f,g=Math.atan2(m,-v)+Math.PI/2;i.box((l+d)/2,e,(h+u)/2,f+n,s,n,g,r)}}function xd(i){let t=0;const e=i.length/2;for(let n=0;n<e;n++){const s=(n+1)%e;t+=i[n*2]*i[s*2+1]-i[s*2]*i[n*2+1]}return Math.abs(t/2)}function Q2(i){let t=0;for(const e of i)e[0]===$n.tower&&(t=Math.max(t,xd(e[4])));return t}function Ta(i){let t=0,e=0;const n=i.length/2;for(let s=0;s<i.length;s+=2)t+=i[s],e+=i[s+1];return[t/n,e/n]}async function t_(i){return i.harbour?Ki(i.harbour):null}const Fh=3.2;async function e_(i){return i.boats?Ki(i.boats):null}function n_(i,t,e,n){const s=t.len,r=s*.34,o=Math.sin(t.h),a=Math.cos(t.h),c=(g,p,_)=>[t.x+a*g-o*_,e+p,t.z+o*g+a*_],l=7,h=-.55*(s/8),d=.85*(s/8)+.25,u=[];for(let g=0;g<=l;g++){const p=g/l,_=s/2-p*s,y=r/2*Math.pow(Math.sin(Math.PI*(.08+.92*p)),.55)*(p>.92?.35:1),M=d+.18*Math.pow(Math.abs(p-.45)*2,2);u.push([_,Math.max(.08,y),M])}for(let g=0;g<l;g++){const[p,_,y]=u[g],[M,w,E]=u[g+1],A=y-.22,C=E-.22;for(const b of[1,-1]){const R=c(b*_*.15,h,p),I=c(b*w*.15,h,M),F=c(b*_,A,p),B=c(b*w,C,M),H=c(b*_,y,p),V=c(b*w,E,M);b>0?(i.quad(R,I,B,F,Tt.hullWhite),i.quad(F,B,V,H,n)):(i.quad(I,R,F,B,Tt.hullWhite),i.quad(B,F,H,V,n))}i.quad(c(-_*.15,h,p),c(_*.15,h,p),c(w*.15,h,M),c(-w*.15,h,M),Tt.hullWhite);const x=d-.3;i.quad(c(-_*.92,x,p),c(-w*.92,x,M),c(w*.92,x,M),c(_*.92,x,p),Tt.deck)}const[f,m,v]=u[0];i.quad(c(-m,h,f),c(m,h,f),c(m,v,f),c(-m,v,f),n),s>8.5?(i.box(...c(0,d-.3+1.7/2,s*.12),r*.55,1.7,s*.2,t.h,Tt.hullWhite),i.box(...c(0,d-.3+1.7+.03,s*.12),r*.62,.06,s*.24,t.h,n)):i.box(...c(0,d+1.2,-s*.1),.1,2.4,.1,t.h,Tt.wood)}function Nh(i,t,e){const n=t.len,s=n*.31,r=.55+n*.05,o=Math.sin(t.h),a=Math.cos(t.h),c=(w,E,A)=>[t.x+a*w-o*A,e+E,t.z+o*w+a*A],l=Sn(t.x*1.3,t.z),h=l<.78?[.9,.9,.88]:l<.9?[.16,.24,.38]:[.55,.16,.13],d=l<.4?[.14,.25,.45]:[.3,.32,.34],u=[n*.5,n*.1,-n*.25,-n*.5],f=[s*.44,s*.5,s*.36,.05];for(let w=0;w<3;w++){for(const E of[1,-1]){const A=c(E*f[w]*.72,-.4,u[w]),C=c(E*f[w+1]*.72,-.4,u[w+1]*.94),x=c(E*f[w],r,u[w]),b=c(E*f[w+1],r+.12*w,u[w+1]);E>0?i.quad(A,C,b,x,w===0?d:h):i.quad(C,A,x,b,w===0?d:h)}i.quad(c(-f[w],r-.05,u[w]),c(f[w],r-.05,u[w]),c(f[w+1],r+.07*w,u[w+1]),c(-f[w+1],r+.07*w,u[w+1]),[.82,.8,.74])}i.quad(c(f[0]*.72,-.4,u[0]),c(-f[0]*.72,-.4,u[0]),c(-f[0],r,u[0]),c(f[0],r,u[0]),h);const m=t.kind==="sail",v=m?.5:.8+n*.05,g=-n*.2,p=n*(m?.12:.2),_=s*.33,y=[.1,.13,.17],M=[.88,.88,.86];if(i.quad(c(-_,r,g),c(_,r,g),c(_*.9,r+v,g+v*.9),c(-_*.9,r+v,g+v*.9),y),i.quad(c(_,r,g),c(_,r,p),c(_*.9,r+v,p),c(_*.9,r+v,g+v*.9),m||l<.72?M:y),i.quad(c(-_,r,p),c(-_,r,g),c(-_*.9,r+v,g+v*.9),c(-_*.9,r+v,p),m||l<.72?M:y),i.quad(c(-_*.9,r+v,g+v*.9),c(_*.9,r+v,g+v*.9),c(_*.9,r+v,p),c(-_*.9,r+v,p),M),m){const w=n*1.25;i.box(...c(0,r+w/2,-n*.06),.13,w,.13,t.h,[.78,.78,.76]),i.box(...c(0,r+1.25,n*.15),.26,.26,n*.4,t.h,[.2,.3,.48])}}const kh=[Tt.hullBlue,Tt.hullBlue,Tt.hullRed,[.1,.45,.5]],i_=13.02,Oh=[{name:"navy",hull:1649729,cabin:14504217},{name:"white",hull:15131608,cabin:2842526},{name:"green",hull:3107658,cabin:15262938},{name:"red",hull:10103586,cabin:15262938}];function Bh(i,t,e){const n=new pe(t),s=new pe(e),r=i.getAttribute("albedo");for(let o=0;o<r.count;o++)Math.abs(r.getX(o)-n.r)<1e-4&&Math.abs(r.getY(o)-n.g)<1e-4&&Math.abs(r.getZ(o)-n.b)<1e-4&&r.setXYZ(o,s.r,s.g,s.b);r.needsUpdate=!0}function s_(i){const t=new Ln;rd(t),od(t),ad(t);const e=t.finish();return i.hull!==En[0]&&Bh(e,En[0],i.hull),i.cabin!==je[0]&&Bh(e,je[0],i.cabin),e.computeBoundingSphere(),e}const r_=[8422266,.74,.04],Aa=[3816764,.7,.04],o_=[4869450,.66,.08],Hh=[9073746,.62,.05];function _d(i=4.6){const t=new Ln,e=.11+.035*i,n=i*.42,s=n/2-e,r=s,o=-i/2+r,a=i/2,c=[],l=e+.08;for(let d=0;d<=6;d++)c.push([s,l,a-d/6*(a-o-.2)]);for(let d=0;d<=10;d++){const u=d/10*Math.PI;c.push([s*Math.cos(u),l+.12*Math.sin(u),o-r*1.15*Math.sin(u)])}for(let d=0;d<=6;d++)c.push([-s,l,o+.2+d/6*(a-o-.2)]);t.wire(c,e,r_,c.length*2,!1,12);for(const d of[-1,1])t.wire([[d*(s+e*.9),l-.02,a-.05],[d*(s+e*.9),l-.02,o]],.02,Aa,6,!1,5),t.sphere([d*s,l,a],[e*.98,e*.98,e*.5],Aa);t.box([0,.1,(a+o)/2-.1],[n-2*e+.05,.08,a-o+.1],o_),t.box([0,.36,a-.06],[n-2*e,.6,.07],Hh),t.box([0,.72,a+.26],[.34,.42,.5],Se,.04),t.rod([0,.52,a+.3],[0,-.3,a+.34],.055,Ut),t.box([0,-.32,a+.38],[.08,.1,.34],Ut,.02),t.box([0,.34,a-i*.3],[n-2*e,.05,.28],Hh),i>4.9&&(t.box([0,.5,o+.9],[.5,.7,.4],Aa,.03),t.rod([0,.86,o+.75],[0,1,o+.6],.015,Dt));const h=t.finish();return h.computeBoundingSphere(),h}const a_=`uniform sampler2D uSteel;
varying vec3 vTint, vFinish, vNormal, vWorld, vLocal;

// Painted and weathered surfaces of the moored boats: the same finish model
// as the player's hull without its deck floods and shadow maps.
vec3 coat(vec3 n, vec3 v, vec3 l, vec3 base, vec3 f0, float rough) {
  vec3 h = normalize(l+v);
  float nl = sat(dot(n,l));
  float nv = max(.02,dot(v,n));
  float nh = sat(dot(n,h));
  float a2 = sq(rough*rough);
  float D = a2 / (3.14159 * sq((nh*a2-nh)*nh+1.0) + .000002);
  float gv = nl*sqrt(nv*nv*(1.-a2)+a2);
  float gl = nv*sqrt(nl*nl*(1.-a2)+a2);
  vec3 F = mix(f0,vec3(1.),fifth(1.-sat(dot(h,l))));
  vec3 spec = F*(.5*D)/(gv+gl+.0001);
  return (base * .66 + spec / (1. + spec*.46)) * nl;
}
void main() {
  vec3 n = normalize(vNormal);
  vec3 axis = abs(n);
  vec2 uv = axis.x>axis.z ? vLocal.zy : vLocal.xy;
  if (axis.y>.67) uv = vLocal.xz;
  float patina = texture2D(uSteel,uv*.355).r;
  float bead = texture2D(uSteel,uv*1.33).r;
  float weathering = sat((.69-patina)*6. + (.64-bead)*1.6);
  float rough = clamp(vFinish.x*.77 + weathering*.2 + (bead-.62)*.43, .145,.91);
  float metal = vFinish.y;
  bool glass = vFinish.z < -.001;
  vec3 view = normalize(cameraPosition-vWorld);
  float edge = fifth(1.-sat(dot(n,view)));
  vec3 base = vTint * (.39 + patina*1.12)*(1.-weathering*.6);
  base += vec3(.093,.051,.022)*smoothstep(.58,1.,weathering)*(.38+.45*metal);
  if (glass) { base = vec3(.02,.025,.03); metal = 0.; rough = .12; }
  vec3 f0 = mix(vec3(.045),base*.77,metal);
  if (glass) f0 = vec3(.06);
  vec3 diff = base*(1.-metal*.76);
  vec3 reflectRay = reflect(-view,n);
  vec3 env = vec3(.014,.024,.043) + smoothstep(-.23,.55,reflectRay.y) * vec3(.118,.167,.216);
  env += vec3(.071,.138,.204)*exp(-16.*sq(reflectRay.y-.09))*(.55+metal);
  env += glint(reflectRay,uLight,10.)*vec3(.44,.54,.68);
  float ambient = .2+.8*sat(n.y*.52+.52);
  ambient *= mix(.45,1.,smoothstep(-.5,1.2,vLocal.y));
  vec3 color = diff*vec3(.272,.361,.494)*ambient;
  color += env*mix(f0,vec3(.91),edge)*(1.-rough*.44);
  color += vec3(.84,1.,1.33)*coat(n,view,uLight,diff,f0,max(rough,.33))*.75;
  if (uClear > 0.) {
    vec3 dayAmbient = diff*uAmbient*ambient*1.6;
    vec3 daySun = uSunColor*(diff*sat(dot(n,uLight))*.9 + 1.1*coat(n,view,uLight,diff,f0,max(rough,.3)));
    vec3 dayEnv = clearSky(vec3(reflectRay.x,max(reflectRay.y,.02),reflectRay.z))*mix(f0,vec3(.91),edge)*(1.-rough*.44);
    color = mix(color, dayAmbient + daySun + dayEnv, uClear);
  }
  color += uFlash * whiteFlash * (diff*ambient*.65 + 1.95*coat(n,view,uBolt,diff,f0,max(rough,.25)) + env*.28);
  vec3 src = normalize(uSearch-vWorld);
  color += searchColor * (2.21*searchlight(vWorld)) * coat(n,view,src,diff,f0,rough);
  vec3 toEye = cameraPosition - vWorld;
  float dist = length(toEye);
  gl_FragColor = vec4(air(color, -toEye/dist, dist), 1.);
}
`,Md=9,yd=7.6;function Zs(i){return new Ue({uniforms:i,vertexShader:`
      attribute vec3 albedo, surface;
      varying vec3 vTint, vFinish, vNormal, vWorld, vLocal;
      void main() {
        vTint = albedo; vFinish = surface; vLocal = position;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vWorld = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
      }`,fragmentShader:Cn+a_})}class c_{group=new Ae;boats=[];constructor(t,e){const n=new Map,s=new Map;for(const r of t){const o=Sn(r.x,r.z);let a,c;if(r.len>=Md){const l=Oh[Math.floor(o*Oh.length)];let h=n.get(l.name);h||n.set(l.name,h=s_(l));const d=r.len/i_;a=new Yt(h,e),a.scale.setScalar(d),c=-.15*d}else if(r.len<yd){const l=Math.round((3.9+(r.len-7)*1.5)*10)/10;let h=s.get(l);h||s.set(l,h=_d(l)),a=new Yt(h,e),c=-.1}else continue;a.position.set(r.x,c,r.z),a.rotation.y=-r.h,this.group.add(a),this.boats.push({mesh:a,spot:r,y:c,phase:o*6.283,roll:.6+o})}}get count(){return this.boats.length}update(t,e,n){const s=.02+.08*e;for(const r of this.boats){if(r.mesh.visible=Math.hypot(r.spot.x-n.x,r.spot.z-n.z)<650,!r.mesh.visible)continue;const o=t*.55+r.phase;r.mesh.position.y=r.y+s*Math.sin(o)*.8,r.mesh.rotation.z=s*.35*Math.sin(o*.83+1.3)*r.roll,r.mesh.rotation.x=s*.18*Math.sin(o*.61+2.1)}}}async function l_(i){return i.rotonde?Ki(i.rotonde):null}function h_(i){const t=i.bearing_deg*Math.PI/180;return[i.root[0]+Math.sin(t)*i.length_m,i.root[1]-Math.cos(t)*i.length_m]}function bd(i,t){const e=i.bearing_deg*Math.PI/180,n=Math.sin(e),s=-Math.cos(e),r=-s,o=n,a=Math.atan2(n,-s),[c,l]=i.root,h=i.length_m,d=i.root_setback_m??0,u=i.deck_height_m,f=t?t(c,l):null,m=Math.max(u,(f??u-.4)+.25),v=p=>d>0&&p<d?m+(u-m)*(p/d):u;return{dx:n,dz:s,nx:r,nz:o,heading:a,L:h,setback:d,deck:u,level:v,at:(p,_,y=0)=>[c+n*p+r*_,v(p)+y,l+s*p+o*_],platform:i.end_platform_m??0,W:i.deck_width_m}}function u_(i,t,e=null){const n=new ei,s=bd(i,e),{heading:r,L:o,W:a,deck:c,at:l,setback:h,platform:d}=s,[u,f]=i.root,m=i.railing_height_m,v=d>0?a*1.6:a,g=Math.min(h,o);if(g>0){const C=s.level(0)-.2,x=s.level(g)-.2,b=(R,I,F)=>{const[B,,H]=l(R,I);return[B,F,H]};for(const[R,I]of[[.2,-.2]])n.quad(b(0,-a/2,C+R),b(g,-a/2,x+R),b(g,a/2,x+R),b(0,a/2,C+R),Tt.concreteTop),n.quad(b(0,a/2,C+I),b(g,a/2,x+I),b(g,-a/2,x+I),b(0,-a/2,C+I),Tt.concrete),n.quad(b(0,-a/2,C+I),b(g,-a/2,x+I),b(g,-a/2,x+R),b(0,-a/2,C+R),Tt.concrete),n.quad(b(0,a/2,C+R),b(g,a/2,x+R),b(g,a/2,x+I),b(0,a/2,C+I),Tt.concrete)}const p=o-d-g;p>0&&n.box(...l(g+p/2,0,-.2),a,.4,p,r,Tt.concreteTop),d>0&&n.box(...l(o-d/2,0,-.2),v,.4,d,r,Tt.concreteTop);const _=Math.max(1,Math.round(o/i.pillar_bay_m)),y=a/2-i.pillar_diameter_m*.8;for(let C=0;C<=_;C++){const x=Math.min(o-i.pillar_diameter_m,C*o/_),b=i.pillars_per_row===1?[0]:[-y,y],R=x>o-d;for(const I of R?[-v/2+.5,-y,y,v/2-.5]:b){const[F,,B]=l(x,I);n.cylinder(F,B,-3.5,s.level(x)-.3,i.pillar_diameter_m/2,i.pillar_diameter_m/2,8,Tt.concrete,!1)}}const w=Math.max(1,Math.round(o/2.5)),E=C=>C>o-d?v/2-.08:a/2-.08;for(const C of[-1,1])for(let x=0;x<=w;x++){const b=x*o/w;if(n.box(...l(b,C*E(b),m/2),.1,m,.1,r,Tt.iron),x<w){const R=(x+1)*o/w;for(const I of[m,m*.55]){const[F,B,H]=l(b,C*E(b),I),[V,Y,X]=l(R,C*E(R),I);n.box((F+V)/2,(B+Y)/2,(H+X)/2,.05,.05,Math.hypot(V-F,X-H,Y-B),r,Tt.iron)}}}if(n.box(...l(o-.05,0,m),v,.06,.06,r,Tt.iron),d>0)for(const C of[-1,1])n.box(...l(o-d,C*(a/2+(v-a)/4),m),(v-a)/2,.06,.06,r,Tt.iron);for(let C=12;C<o-4;C+=18){for(const b of[-1,1])n.box(...l(C,b*(a/2-.5),.45),.4,.08,1.8,r,Tt.wood),n.box(...l(C,b*(a/2-.35),.25),.08,.5,1.6,r,Tt.iron);const x=C+9;x<o-2&&(n.cylinder(l(x,a/2-.2)[0],l(x,a/2-.2)[2],s.level(x),s.level(x)+4.2,.07,.05,6,Tt.iron),n.box(...l(x,a/2-.2,4.35),.5,.3,.5,r,Tt.lighthouse))}if(i.root_rock_mound){const[C,x]=i.shore_root??[u,f];n.cylinder(C,x,-1.5,Math.min(1.2,c-.5),9,3.5,12,Tt.rubble)}const A=new Yt(n.build(),t);return A.matrixAutoUpdate=!1,A}const Ra=960;class d_{group=new Ae;cells=new Map;material;crew;compact;boulders;constructor(t,e,n,s,r){this.material=n,this.crew=s,this.compact=r,this.boulders=[...[11,23,37,51].map(p_),m_(),g_()];for(const o of t.solids)this.cell(o.rings[0][0],o.rings[0][1]).solids.push(o);for(const o of e)this.cell(o.x,o.z).boats.push(o);for(const o of t.props??[])this.cell(o[1],o[2]).props.push(o)}cell(t,e){const n=Math.floor(t/Ra),s=Math.floor(e/Ra),r=`${n}_${s}`;let o=this.cells.get(r);return o||this.cells.set(r,o={i:n,j:s,solids:[],boats:[],props:[],mesh:null,rocks:[],building:!1}),o}update(t){const e=this.compact?750:1500;for(const n of this.cells.values()){const s=Do(n.i,n.j,Ra,t.x,t.z);if(n.mesh){n.mesh.visible=s<xi;for(const r of n.rocks)r.visible=s<e}else!n.building&&s<xi&&(n.building=!0,this.crew.add(this.build(n)))}}*build(t){const e=new ei,n=[[],[],[],[],[],[]];for(const o of t.solids)o.kind==="breakwater"?(e.walls(o.rings,o.base,o.top-.6,ze(Tt.rubble,.75),Fh),e.prism(o.rings,o.top-.6,o.top,Tt.concrete,Tt.concreteTop),yield*this.armour(n,o)):o.kind==="tetra"?(e.walls(o.rings,o.base,o.top-2.8,ze(Tt.rubble,.42),1),e.cap(o.rings,o.top-2.8,ze(Tt.rubble,.36)),yield*this.tetrapods([n[4]],o,2.35,1.8)):o.kind==="rubble"?(e.walls(o.rings,o.base,o.top-1.3,ze(Tt.rubble,.6),1),e.cap(o.rings,o.top-1.3,ze(Tt.rubble,.55)),yield*this.tetrapods(n.slice(0,4),o,2.1,1.12)):o.kind==="wall"?e.prism(o.rings,o.base,o.top,Vh,ze(Vh,1.12)):o.kind==="road"?e.prism(o.rings,o.base,o.top,ze(Tt.concrete,.86),[.44,.4,.35]):e.prism(o.rings,o.base,o.top,Tt.concrete,Tt.concreteTop),yield;for(const o of t.boats)o.kind?Nh(e,o,0):n_(e,o,0,kh[Math.floor(Sn(o.x,o.z)*kh.length)]),yield;for(const o of t.props)this.prop(e,n[5],o),yield;const s=new Ae;if(e.vertexCount){const o=new Yt(e.build(),this.material);o.matrixAutoUpdate=!1,s.add(o)}const r=new pe;for(let o=0;o<6;o++){if(!n[o].length)continue;const a=new Du(this.boulders[o],this.material,n[o].length);n[o].forEach((c,l)=>{a.setMatrixAt(l,c.m),a.setColorAt(l,r.setRGB(c.c[0],c.c[1],c.c[2]))}),a.computeBoundingSphere(),a.matrixAutoUpdate=!1,s.add(a),o<5&&t.rocks.push(a),yield}t.mesh=s,this.group.add(s)}prop(t,e,[n,s,r,o,a]){if(n==="umbrella"){const c=oo[a%oo.length];t.cylinder(s,r,o-.2,o+2,.04,.04,4,[.8,.8,.78],!1),t.cylinder(s,r,o+1.75,o+2.35,1.35,.05,8,c,!1),t.box(s+1.2,o+.12,r+.5,.8,.06,1.8,a,oo[(a+2)%oo.length])}else if(n==="dinghy")Nh(t,{x:s,z:r,h:a,len:4.4+1.4*Sn(s,r),kind:"motor"},o+.35);else if(n==="beacon"){const c=a?Tt.buoyRed:Tt.buoyGreen;t.cylinder(s,r,o,o+4.6,.32,.22,8,c),t.cylinder(s,r,o+4.6,o+5.2,.42,.42,8,Tt.iron)}else if(n==="tree"){const c=Sn(s,r),l=new L(a,a*(.75+.4*c),a);e.push({m:new ve().compose(new L(s,o+a*.8,r),new pn().setFromEuler(new tn(0,c*6.28,0)),l),c:c<.7?[.13,.18,.08]:[.2,.22,.1]})}}*tetrapods(t,e,n,s){const r=e.rings[0],o=Math.hypot(r[2]-r[0],r[3]-r[1])>Math.hypot(r[4]-r[2],r[5]-r[3])?0:2,a=v=>[r[(o+v*2)%8],r[(o+v*2+1)%8]],[c,l,,h]=[a(0),a(1),a(2),a(3)],d=Math.hypot(l[0]-c[0],l[1]-c[1]),u=Math.hypot(h[0]-c[0],h[1]-c[1]),f=n*(this.compact?1.2:1);let m=0;for(let v=0;v<=d;v+=f)for(let g=-3.2;g<=u+3.2;g+=f){const p=Sn(v+c[0],g+c[1]),_=Sn(g*3.1+c[1],v*1.7),y=(v+(p-.5)*1.5)/d,M=(g+(_-.5)*1.5)/u,w=Math.max(0,Math.min(1,Math.min(M,1-M)*2.6+.25)),E=s*(.95+.25*p)*(this.compact?1.12:1);t[Math.floor(p*3.999)%t.length].push({m:new ve().compose(new L(c[0]+(l[0]-c[0])*y+(h[0]-c[0])*M,-.9+(e.top+.4)*w+(_-.5)*.9,c[1]+(l[1]-c[1])*y+(h[1]-c[1])*M),new pn().setFromEuler(new tn(p*6.28,_*6.28,(p+_)*3.14)),new L(E,E,E)),c:ze([.4,.35,.295],.72+.5*_)}),++m%60===0&&(yield)}}*armour(t,e){const n=this.compact?3.3:2.5,s=n/2.1,r=new pn,o=new tn,a=new L,c=new L;let l=0;for(const h of hr(e.rings)){const d=h.length/2;for(let u=0;u<d;u++){const f=(u+1)%d,m=h[u*2],v=h[u*2+1],g=Math.hypot(h[f*2]-m,h[f*2+1]-v);if(g<1.5)continue;const p=(h[f*2]-m)/g,_=(h[f*2+1]-v)/g;let y=0;for(let M=-.9;M<e.top-.2;M+=1.25*s,y++){const w=Fh*(e.top-M)/(e.top-e.base);for(let E=y%2*n*.5+.5;E<g;E+=n){const A=m+p*E,C=v+_*E,x=Sn(A,C),b=Sn(C*1.7,A*.3),R=(.9+.75*x)*s,I=w+R*.35+(b-.5)*.6;a.set(A+_*I+p*(x-.5)*.7,M+(b-.5)*.4,C-p*I+_*(x-.5)*.7),c.set(R*(.85+.4*b),R*(.6+.3*x),R*(.8+.45*(1-x))),r.setFromEuler(o.set((b-.5)*.9,x*6.283,0,"YXZ")),t[Math.floor(b*3.999)].push({m:new ve().compose(a,r,c),c:f_[Math.floor(x*3.999)]}),++l%60===0&&(yield)}}}}}}const f_=[[.42,.4,.37],[.47,.44,.39],[.36,.35,.34],[.49,.42,.34]];function p_(i){const t=new ei;t.rock(0,0,0,1,1,1,i,[1,1,1]);for(let e=0;e<t.positions.length;e+=3){const n=new L(t.positions[e],t.positions[e+1],t.positions[e+2]).normalize().multiplyScalar(.9);n.x+=t.normals[e],n.y+=t.normals[e+1],n.z+=t.normals[e+2],n.normalize().toArray(t.normals,e)}return ul(t)}const Vh=[.66,.5,.35],oo=[[.85,.2,.15],[.95,.75,.15],[.15,.4,.75],[.9,.9,.88],[.2,.6,.45],[.92,.5,.2]];function ul(i){const t=new Re;return t.setAttribute("position",new Te(new Float32Array(i.positions),3)),t.setAttribute("normal",new Te(new Float32Array(i.normals),3)),t.setAttribute("color",new Te(new Float32Array(i.colors),3)),t.setIndex(i.indices),t}function m_(){const i=new ei,t=[[0,1,0],[.943,-.333,0],[-.471,-.333,.816],[-.471,-.333,-.816]];for(const[e,n,s]of t){const r=new L(e,n,s),o=new L(Math.abs(n)>.9?1:0,Math.abs(n)>.9?0:1,0).cross(r).normalize(),a=r.clone().cross(o),c=(d,u)=>Array.from({length:6},(f,m)=>{const v=m/6*Math.PI*2;return r.clone().multiplyScalar(d).addScaledVector(o,Math.cos(v)*u).addScaledVector(a,Math.sin(v)*u).toArray()}),l=c(0,.46),h=c(1,.3);for(let d=0;d<6;d++){const u=(d+1)%6;i.quad(l[d],l[u],h[u],h[d],[1,1,1]),d>0&&d<5&&i.tri(h[0],h[d],h[u],[1,1,1])}}return ul(i)}function g_(){const i=new ei;return i.rock(0,0,0,1,1,1,5,[1,1,1]),i.rock(.45,-.25,.3,.7,.6,.7,9,[.9,.9,.9]),i.rock(-.4,-.2,-.35,.7,.65,.7,14,[.85,.9,.85]),ul(i)}const v_=.14,x_=20,__=[.56,.5,.4],M_=[.7,.69,.66],y_=[.86,.86,.82];class b_{group=new Ae;waiting=0;chunks=new Map;known=new Set;index;terrain;material;crew;compact;constructor(t,e,n,s,r){this.crew=s,this.compact=r,this.index=t,this.terrain=e,this.material=n;for(const[o,a]of t.roads?.chunks??[])this.known.add(`${o}_${a}`)}async load(t){t.loading=!0;try{t.records=await gd(this.index,"r",t.i,t.j)}catch(e){console.warn(`roads ${t.i}_${t.j}`,e),t.records=[]}t.loading=!1}update(t){const e=this.index.terrain.chunk,n=Math.floor(t.x/e),s=Math.floor(t.z/e),r=Math.ceil(xi/e);this.waiting=0;for(let o=s-r;o<=s+r;o++)for(let a=n-r;a<=n+r;a++){const c=`${a}_${o}`;if(!this.known.has(c))continue;let l=this.chunks.get(c);l||(l={i:a,j:o,records:null,loading:!1,mesh:null,building:!1},this.chunks.set(c,l));const h=Do(a,o,e,t.x,t.z)<=(this.compact?1300:xi);if(l.mesh){l.mesh.visible=h;continue}if(h){if(this.waiting++,!l.records){l.loading||this.load(l);continue}this.terrain.height((a+.5)*e,(o+.5)*e)!==null&&(l.building||(l.building=!0,this.crew.add(this.build(l))))}}}height(t,e){const n=this.terrain.height(t,e);return(n===null?.3:Math.max(.3,n))+v_}*build(t){const e=new vd,n=(o,a)=>this.height(o,a);let s=0;for(const o of t.records){++s%12===0&&(yield);const[a,c,...l]=o;if(l.length<4||this.compact&&a>=5)continue;const h=[];for(let u=0;u+3<l.length;u+=2){const f=l[u],m=l[u+1],v=l[u+2],g=l[u+3],p=Math.max(1,Math.ceil(Math.hypot(v-f,g-m)/x_));for(let _=0;_<p;_++)h.push(f+(v-f)*_/p,m+(g-m)*_/p)}h.push(l[l.length-2],l[l.length-1]);const d=ze(Tt.asphalt,a<=1?.9:a>=5?1.15:1);e.ribbon(h,c,n,0,a===6?__:d,!1),a<=2&&(e.ribbon(h,c+.7,n,-.02,M_,!1),e.ribbon(h,.18,n,.015,y_,!0))}yield;const r=new Yt(e.build(),this.material);r.matrixAutoUpdate=!1,t.mesh=r,t.records=[],this.group.add(r)}}const Gh=[[.78,.6,.48],[.62,.45,.32],[.46,.32,.22]],Wh=[[.9,.9,.88],[.2,.32,.6],[.76,.22,.2],[.95,.8,.3],[.25,.5,.35],[.1,.1,.12],[.85,.5,.65]],Xh=[[.2,.22,.3],[.5,.45,.36],[.1,.1,.12],[.7,.7,.68]];function w_(i,t,e,n){const s=new ei,r=i,o=r*.47;s.box(0,o+r*.21,0,.38*(r/1.7),r*.42,.22*(r/1.7),0,t),s.box(0,o+r*.47,0,.5*(r/1.7),r*.08,.2*(r/1.7),0,t);for(const a of[-1,1])s.box(a*.25*(r/1.7),o+r*.24,0,.09,r*.36,.09,0,e);return s.box(0,o+r*.47+r*.08,0,.17,r*.13,.19,0,e),s.box(0,o+r*.47+r*.15,-.01,.19,r*.04,.21,0,n),s.build()}function qh(i,t){const e=new ei,n=i*.47;return e.box(0,-n/2,0,.12,n,.14,0,t),e.build()}class S_{group=new Ae;walkers=[];deck;random;constructor(t,e,n,s){this.deck=e;let r=s>>>0||7;this.random=()=>(r^=r<<13,r^=r>>>17,r^=r<<5,(r>>>0)%1e5/1e5);const o=this.random;for(let a=0;a<n;a++){const c=1.5+o()*.35,l=Wh[Math.floor(o()*Wh.length)],h=Gh[Math.floor(o()*Gh.length)],d=o()<.7?[.08,.06,.05]:[.3,.2,.12],u=Xh[Math.floor(o()*Xh.length)],f=new Ae,m=new Yt(w_(c,l,h,d),t),v=new Yt(qh(c,u),t),g=new Yt(qh(c,u),t),p=c*.47;v.position.set(-.08,p,0),g.position.set(.08,p,0),f.add(m,v,g),this.group.add(f),this.walkers.push({group:f,left:v,right:g,s:2+o()*(e.length-4),t:(o()-.5)*(e.width-1.6),speed:(.7+o()*.7)*(o()<.5?-1:1),phase:o()*6.283,pause:0,height:c})}}update(t,e){const n=this.deck;for(const s of this.walkers){s.pause>0?s.pause-=e:(s.s+=s.speed*e,s.s>n.length-1.5||s.s<1.5?(s.s=Math.max(1.5,Math.min(n.length-1.5,s.s)),s.pause=4+this.random()*12,s.speed=-s.speed,s.t=(this.random()-.5)*(n.width-1.6)):this.random()<e*.02&&(s.pause=5+this.random()*15,s.t=Math.sign(s.t||1)*(n.width/2-.5)));const[r,o,a]=n.at(s.s,s.t);s.group.position.set(r,o,a);const c=s.pause<=0,l=c?n.heading+(s.speed>0?0:Math.PI):n.heading+(s.t>0?Math.PI/2:-Math.PI/2);s.group.rotation.y=-l;const h=c?Math.sin(t*6+s.phase)*.55:0;s.left.rotation.x=h,s.right.rotation.x=-h,s.group.position.y+=c?Math.abs(Math.sin(t*6+s.phase))*.03:0}}}const E_=[[0,-5.3],[0,0],[0,5.3]],Yh=2;function T_(i,t,e){const n=i.bx-i.ax,s=i.bz-i.az,r=n*n+s*s||1,o=Math.max(0,Math.min(1,((t-i.ax)*n+(e-i.az)*s)/r));return Math.hypot(t-(i.ax+n*o),e-(i.az+s*o))-i.r}class A_{capsules=[];dynamic=[];contact=0;basin;shore;constructor(t,e){this.basin=t,this.shore=e}inBasin(t,e){const n=this.basin;if(!n)return!1;const{x0:s,z0:r,nx:o,nz:a,step:c}=n.meta;return t>s+c&&e>r+c&&t<s+(o-2)*c&&e<r+(a-2)*c}distance(t,e){let n=1/0;this.inBasin(t,e)?n=this.basin.sample(t,e):this.shore&&(n=this.shore.shore.sample(t,e));for(const s of this.dynamic)n=Math.min(n,T_(s,t,e));for(const s of this.capsules){const r=s.bx-s.ax,o=s.bz-s.az,a=r*r+o*o||1,c=Math.max(0,Math.min(1,((t-s.ax)*r+(e-s.az)*o)/a)),l=s.ax+r*c,h=s.az+o*c;n=Math.min(n,Math.hypot(t-l,e-h)-s.r)}return n}gradient(t,e,n){const r=this.distance(t+1.5,e)-this.distance(t-1.5,e),o=this.distance(t,e+1.5)-this.distance(t,e-1.5),a=Math.hypot(r,o);return a<1e-6?(n[0]=0,n[1]=0):(n[0]=r/a,n[1]=o/a),n}depth(t,e){return this.shore?this.shore.depthAt(t,e):1/0}resolve(t,e){const n=t.position,s=Math.sin(t.heading),r=Math.cos(t.heading),o=[0,0];let a=0;for(const[d,u]of E_){const f=n.x+r*d-s*u,m=n.z+s*d+r*u,v=this.distance(f,m);if(v>=Yh)continue;this.gradient(f,m,o);const g=Yh-v;n.x+=o[0]*g,n.z+=o[1]*g,a=Math.max(a,Math.min(1,g))}if(a>0){const d=Math.abs(t.speed);t.speed*=Math.exp(-e*7),t.impact=Math.max(t.impact,xt(1.5,9,d)*.9),this.contact=Math.max(this.contact,a*xt(.3,6,d))}const c=this.depth(n.x,n.z);let l=!1;const h=(t.stage?Ve[t.stage.hull]:Ve.stock).draftM;return c>.05&&c<h&&!this.inBasin(n.x,n.z)&&(t.speed*=Math.exp(-e*2.5),l=!0),this.contact*=Math.exp(-e*3),{hit:a,grounded:l,depth:c}}}class R_{legs;leg;next=0;autopilot=!1;landmarks;constructor(t,e){this.landmarks=Object.values(e.landmarks),this.legs=Object.entries(t.legs).map(([n,s])=>{const r=n.split("→")[1]?.trim().toLowerCase()??"",o=this.landmarks.find(a=>r&&a.name.toLowerCase()===r)??this.landmarks.find(a=>r&&r.includes(a.name.toLowerCase().split(" ")[0]));return{key:wd(n),name:n,points:s,view:o?[o.x,o.z]:null}}),this.leg=this.legs[0]}select(t){const e=this.legs.find(n=>n.key===t);!e||e===this.leg||(this.leg=e,this.next=0)}update(t,e){const n=this.leg.points;for(;this.next<n.length-1&&Js(n[this.next],t,e)<60;)this.next++;this.next===n.length-1&&Js(n[this.next],t,e)<60&&(this.next=n.length-1)}get target(){return this.leg.points[this.next]}get arrived(){return this.next===this.leg.points.length-1}distance(t,e){return Js(this.target,t,e)}bearing(t,e){const[n,s]=this.target;return Math.atan2(n-t,-(s-e))}remaining(t,e){const n=this.leg.points;let s=Js(n[this.next],t,e);for(let r=this.next;r<n.length-1;r++)s+=Js(n[r],n[r+1][0],n[r+1][1]);return s}nearest(t,e){let n=this.landmarks[0],s=1/0;for(const r of this.landmarks){const o=Math.hypot(r.x-t,r.z-e);o<s&&(s=o,n=r)}return{name:n.name,distance:s}}viewError(t,e,n){const s=this.leg.view;if(!s)return 0;const r=Math.atan2(s[0]-t,-(s[1]-e))-n;return Math.atan2(Math.sin(r),Math.cos(r))}posed(t,e,n){return this.arrived&&this.distance(t,e)<60&&Math.abs(this.viewError(t,e,n))<.12}steer(t,e,n,s,r){const o=this.distance(t,e);if(this.arrived&&o<60){const l=this.viewError(t,e,n);return Math.abs(l)>.1?(r.turn=ce(l*2,-1,1),r.thrust=s>2.5?-.25:s<1?.18:0):(r.thrust=s>.5?-.3:0,r.turn=0),r}let a=this.bearing(t,e)-n;a=Math.atan2(Math.sin(a),Math.cos(a)),r.turn=ce(a*1.6,-1,1);const c=1-Math.min(1,Math.abs(a)/1.2);return r.thrust=ce(.25+.5*c,.25,.75)*(this.arrived?ce(o/200,.2,1):1),r}}function Js(i,t,e){return Math.hypot(i[0]-t,i[1]-e)}function wd(i){return i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function Kh(i){return(Math.round(i*180/Math.PI)%360+360)%360}class C_{group=new Ae;meshes=[];constructor(t,e){const n=new ei;n.cylinder(0,0,-.9,.9,.75,.75,10,Tt.buoyYellow),n.cylinder(0,0,.9,1.4,.75,.45,10,Tt.buoyYellow),n.cylinder(0,0,1.4,2.6,.08,.08,6,Tt.iron,!1),n.box(0,2.9,0,.7,.08,.08,Math.PI/4,Tt.buoyYellow),n.box(0,2.9,0,.7,.08,.08,-Math.PI/4,Tt.buoyYellow);const s=n.build(),r=new Set;for(const o of Object.values(t.legs))for(const[a,c]of o){const l=`${Math.round(a)}_${Math.round(c)}`;if(r.has(l))continue;r.add(l);const h=new Yt(s,e);h.position.set(a,0,c),h.visible=!1,this.group.add(h),this.meshes.push({mesh:h,x:a,z:c})}}update(t,e,n){for(const s of this.meshes){const r=Math.hypot(s.x-t.x,s.z-t.z);s.mesh.visible=r<1500,s.mesh.visible&&(s.mesh.position.y=e.height(s.x,s.z)+.1,s.mesh.rotation.z=.06*Math.sin(n*1.3+s.x*.01),s.mesh.rotation.x=.06*Math.cos(n*1.1+s.z*.01))}}}class P_{root=document.getElementById("hud");compass=document.getElementById("hud-compass");speed=document.getElementById("hud-speed");next=document.getElementById("hud-next");place=document.getElementById("hud-place");auto=document.getElementById("hud-auto");drive=document.getElementById("hud-drive");canvas=document.getElementById("minimap");sounder=document.getElementById("sounder");trace=[];lastTrace=-1;map;onMapClick=null;route;shore;size=160;window=6e3;last=-1;compact=matchMedia("(max-width: 640px), (max-height: 500px)");constructor(t,e,n){this.route=e,this.shore=n;const{nx:s,nz:r}=n.shore.meta;this.map=document.createElement("canvas"),this.map.width=s,this.map.height=r;const o=this.map.getContext("2d"),a=o.createImageData(s,r),c=n.shore.data,{x0:l,z0:h,step:d}=n.shore.meta;for(let u=0;u<s*r;u++){const f=c[u]<=0,m=!f&&n.depthAt(l+u%s*d,h+Math.floor(u/s)*d)<5;a.data[u*4]=f?208:m?70:36,a.data[u*4+1]=f?188:m?130:84,a.data[u*4+2]=f?150:m?160:132,a.data[u*4+3]=255}o.putImageData(a,0,0),this.root.hidden=!1,this.canvas.title="Apri la carta (M)",this.canvas.addEventListener("click",()=>this.onMapClick?.()),this.canvas.addEventListener("keydown",u=>{u.code!=="Enter"&&u.code!=="Space"||(u.preventDefault(),u.stopPropagation(),this.onMapClick?.())})}update(t,e,n,s=[]){if(n-this.last<.12)return;this.last=n;const r=Kh(t.heading);this.compass.textContent=`${String(r).padStart(3,"0")}° ${D_(r)}`;const o=t.speed*1.9438;this.speed.textContent=o>100?`${Math.round(o)} kn · ${Math.round(o*1.852)} km/h`:`${ki(Math.max(0,o))} kn`;const a=t.launch,c=a.phase==="idle"?a.charge<1?`in carica ${Math.round(a.charge*100)}%`:"pronto":L_[a.phase];this.drive.textContent=this.compact.matches?`carb. ${Math.round(t.fuelL)} L · danni ${Math.round(t.damage*100)}% · temp. ${Math.round(t.heat.heat*100)}%${t.heat.overheated?" CALDO":""}`:`${ki(o)} kn · planata ${ki(t.plane,2)} · lancio ${c} · temperatura ${Math.round(t.heat.heat*100)}%${t.heat.overheated?" CALDO":""} · carburante ${Math.round(t.fuelL)} L · danni ${Math.round(t.damage*100)}% · onde ${ki(t.waveHeightM)} m
${t.stage.setupName} · ${t.rpm.toFixed(0)} giri/min`;const{x:l,z:h}=t.position;if(e){const d=e.distance(l,h),u=Kh(e.bearing(l,h)),f=e.remaining(l,h);this.next.textContent=e.arrived&&d<60?`Arrivo: ${_s(e.leg.name)}`:`Tappa ${e.next+1}/${e.leg.points.length} · ${ao(d)} · ${String(u).padStart(3,"0")}° · mancano ${ao(f)}`;const m=e.nearest(l,h);this.place.textContent=`${m.name} · ${ao(m.distance)}`,this.auto.hidden=!e.autopilot}this.drawMap(l,h,t.heading,e,s),this.drawSounder(t,n)}drawSounder(t,e){const{x:n,z:s}=t.position,r=this.shore.depthAt(n,s),o=this.shore.shore.sample(n,s);if(!(o>0&&r<Ca)){this.sounder.hidden||(this.sounder.hidden=!0,this.trace.length=0);return}this.sounder.hidden=!1,e-this.lastTrace>.25&&(this.lastTrace=e,this.trace.push(r),this.trace.length>Pa&&this.trace.shift());const c=160,l=64,h=$h(this.sounder,c,l);if(!h)return;h.clearRect(0,0,c,l);const d=14,u=g=>d+(l-d-2)*Math.min(g,Ca)/Ca;h.fillStyle="#245484",h.fillRect(0,d,c,l-d),h.beginPath(),h.moveTo(c,l);const f=this.trace.length;for(let g=0;g<f;g++){const p=c-(f-1-g)*c/(Pa-1);h.lineTo(p,u(this.trace[g]))}h.lineTo(c-(f-1)*c/(Pa-1),l),h.closePath(),h.fillStyle="#c9b48a",h.fill();const m=Ve[t.stage.hull].draftM;h.strokeStyle="#ffffffb0",h.setLineDash([3,3]),h.beginPath(),h.moveTo(0,u(m)),h.lineTo(c,u(m)),h.stroke(),h.setLineDash([]);const v=r-m;h.fillStyle=v<.5?"#ff6a4a":"#ffffff",h.font="600 11px system-ui, sans-serif",h.textAlign="left",h.fillText(v<=0?"IN SECCA":`chiglia +${ki(v)} m`,6,11),h.textAlign="right",h.fillStyle="#ffffffc0",h.fillText(`riva ${ao(o)}`,c-6,11)}drawMap(t,e,n,s,r){const o=this.size,a=$h(this.canvas,o,o);if(!a)return;const c=this.shore.shore.meta,l=o/this.window;a.clearRect(0,0,o,o),a.save(),a.beginPath(),a.arc(o/2,o/2,o/2-1,0,Math.PI*2),a.clip(),a.fillStyle="#245484",a.fillRect(0,0,o,o);const h=this.map.width/(c.nx*c.step),d=(t-this.window/2-c.x0)*h,u=(e-this.window/2-c.z0)*h,f=this.window*h;a.imageSmoothingEnabled=!0,a.drawImage(this.map,d,u,f,f,0,0,o,o);const m=(v,g)=>[o/2+(v-t)*l,o/2+(g-e)*l];for(const[v,g]of Object.entries(this.route.legs)){a.beginPath();for(let p=0;p<g.length;p++){const[_,y]=m(g[p][0],g[p][1]);p===0?a.moveTo(_,y):a.lineTo(_,y)}a.strokeStyle=s&&s.leg.name===v?"#ffd24a":"#ffffff80",a.lineWidth=s&&s.leg.name===v?2:1,a.stroke()}if(s){const[v,g]=m(s.target[0],s.target[1]);a.beginPath(),a.arc(v,g,3.5,0,Math.PI*2),a.fillStyle="#ffd24a",a.fill()}for(const v of r){const[g,p]=m(v.x,v.z);if(g<-4||p<-4||g>o+4||p>o+4)continue;const _=v.big?3:2;a.beginPath(),a.arc(g,p,_,0,Math.PI*2),a.fillStyle=v.colour,a.fill(),a.beginPath(),a.moveTo(g,p),a.lineTo(g+Math.sin(v.heading)*(_+3),p-Math.cos(v.heading)*(_+3)),a.strokeStyle=v.colour,a.lineWidth=1,a.stroke()}a.translate(o/2,o/2),a.rotate(n),a.beginPath(),a.moveTo(0,-7),a.lineTo(4.5,6),a.lineTo(-4.5,6),a.closePath(),a.fillStyle="#ffffff",a.fill(),a.restore(),a.beginPath(),a.arc(o/2,o/2,o/2-1,0,Math.PI*2),a.strokeStyle="#bddfff60",a.lineWidth=1.5,a.stroke(),a.fillStyle="#ffffffc0",a.font=this.compact.matches?"600 15px system-ui, sans-serif":"10px system-ui, sans-serif",a.textAlign="center",a.fillText("N",o/2,this.compact.matches?16:11)}}const Ca=12,Pa=80;function $h(i,t,e){const n=Math.min(2,devicePixelRatio||1),s=Math.round(t*n),r=Math.round(e*n);(i.width!==s||i.height!==r)&&(i.width=s,i.height=r);const o=i.getContext("2d");return o?.setTransform(n,0,0,n,0,0),o}function ao(i){return i>=1e3?`${ki(i/1e3)} km`:`${Math.round(i)} m`}const L_={idle:"pronto",arming:"armato",ignite:"accensione",liftoff:"decollo",cooldown:"raffreddamento",failed:"fallito"};function D_(i){return["N","NE","E","SE","S","SO","O","NO"][Math.round(i/45)%8]}const Zn={clear:{name:"Sole",clear:1,haze:.045,sea:.38,rain:!1,lightning:!1,sky:[.1,.3,.82],horizon:[.56,.7,.88],cloud:.12,exposure:.42,description:"Cielo azzurro, mare leggero (Beaufort 1–3)"},fair:{name:"Poco nuvoloso",clear:.9,haze:.16,sea:.48,rain:!1,lightning:!1,sky:[.18,.4,.84],horizon:[.62,.72,.87],cloud:.38,exposure:.46,description:"Nubi sparse (Beaufort 3–4)"},overcast:{name:"Coperto",clear:.75,haze:.3,sea:.5,rain:!1,lightning:!1,sky:[.5,.54,.6],horizon:[.66,.68,.72],cloud:.9,exposure:.62,description:"Cielo grigio e uniforme (Beaufort 3–5)"},haze:{name:"Foschia / scirocco",clear:.95,haze:.9,sea:.36,rain:!1,lightning:!1,sky:[.55,.52,.5],horizon:[.78,.68,.52],cloud:.2,exposure:.55,description:"Pulviscolo caldo, visibilità ridotta"},fog:{name:"Nebbia",clear:.8,haze:4,sea:.15,rain:!1,lightning:!1,sky:[.6,.62,.66],horizon:[.7,.71,.73],cloud:1,exposure:.7,description:"Nubi basse sul mare, visibilità di poche centinaia di metri"},drizzle:{name:"Pioggia leggera",clear:.6,haze:.6,sea:.4,rain:!0,lightning:!1,sky:[.42,.46,.52],horizon:[.55,.58,.62],cloud:1,exposure:.75,description:"Grigio, pioviggine (Beaufort 3–4)"},rain:{name:"Pioggia",clear:.35,haze:.8,sea:.6,rain:!0,lightning:!1,sky:[.3,.33,.38],horizon:[.42,.45,.5],cloud:1,exposure:.85,description:"Nubi scure, pioggia continua (Beaufort 4–6)"},thunder:{name:"Temporale",clear:.15,haze:.9,sea:.75,rain:!0,lightning:!0,sky:[.2,.23,.28],horizon:[.3,.33,.38],cloud:1,exposure:.95,description:"Celle temporalesche, rovesci, qualche fulmine (Beaufort 5–7)"},stars:{name:"Notte serena",clear:1,haze:.09,sea:.3,rain:!1,lightning:!1,sky:[.1,.3,.82],horizon:[.56,.7,.88],cloud:.06,exposure:.55,description:"Notte limpida e calma (Beaufort 2–3)"},apocalypse:{name:"Apocalisse",clear:0,haze:1.25,sea:1,rain:!0,lightning:!0,sky:[.07,.04,.05],horizon:[.26,.08,.04],cloud:1,exposure:1.05,description:"Il disastro assoluto: 30 s di preavviso, poi 40 s di caos a cui non sopravvivrai"},storm:{name:"Burrasca",clear:0,haze:1,sea:1,rain:!0,lightning:!0,sky:[.1,.13,.18],horizon:[.036,.06,.096],cloud:1,exposure:1,description:"La tempesta originale: possibili onde anomale"}},zs={dawn:{name:"Alba",hour:5.6},morning:{name:"Mattina",hour:9},noon:{name:"Mezzogiorno",hour:12.75},afternoon:{name:"Pomeriggio",hour:16.5},sunset:{name:"Tramonto",hour:19.1},night:{name:"Notte",hour:23}},Sd=new Set(["clear","fair","haze"]),Ed=new Set(["stars"]),I_=new Set(["dawn","morning","night"]);function Td(i,t){return!Zn[i]||!zs[t]?!1:t==="night"?!Sd.has(i):Ed.has(i)?!1:i==="fog"?I_.has(t):!0}function Ad(i,t){return Td(i,t)?i:t==="night"&&Sd.has(i)?"stars":Ed.has(i)?"clear":i==="fog"?"haze":dl}const dl="clear",Rd="afternoon",co=40*Math.PI/180,z_=10.8,U_=196;function F_(i){const t=23.44*Math.PI/180*Math.sin(2*Math.PI/365*(U_-81)),n=(i-1+z_/15-12)*15*Math.PI/180,s=Math.sin(co)*Math.sin(t)+Math.cos(co)*Math.cos(t)*Math.cos(n),r=Math.asin(ce(s,-1,1)),o=Math.atan2(Math.sin(n),Math.cos(n)*Math.sin(co)-Math.tan(t)*Math.cos(co))+Math.PI,a=Math.cos(r);return{direction:new L(Math.sin(o)*a,Math.sin(r),-Math.cos(o)*a),elevation:r,azimuth:o}}class N_{preset=dl;time=Rd;target={clear:0,haze:1,sea:1,exposure:1,cloud:1,dusk:0,light:new L(-.18,.21,-1).normalize(),sunColor:new L,sky:new L,horizon:new L,ambient:new L};current={clear:0,haze:1,sea:1,exposure:1,cloud:1,dusk:0,light:new L(-.18,.21,-1).normalize(),sunColor:new L,sky:new L,horizon:new L,ambient:new L};rain=!0;lightning=!0;stormLight=new L(-.18,.21,-1).normalize();settled=!1;world;hazeOverride;constructor(t,e){this.world=t,this.hazeOverride=e}get heavy(){return this.preset==="storm"||this.preset==="apocalypse"}set(t,e,n=!1){Zn[t]&&(this.preset=t),zs[e]&&(this.time=e),this.compute(),(n||!this.settled)&&(this.snap(),this.settled=!0)}compute(){const t=Zn[this.preset],e=this.target,n=F_(zs[this.time].hour),s=n.elevation,r=xt(-.12,.06,s),o=1-xt(.05,.45,s);e.clear=t.clear,e.haze=this.hazeOverride??t.haze,e.sea=t.sea,e.cloud=t.cloud,this.rain=t.rain,this.lightning=t.lightning;const a=(1-.85*t.cloud)*r;e.sunColor.set(1,.93-.38*o,.84-.62*o).multiplyScalar(1.7*a),s>.02?e.light.copy(n.direction):e.light.set(.3,.5,.8).normalize(),e.light.lerp(this.stormLight,1-t.clear).normalize();const c=new L(.02,.03,.06);e.sky.set(...t.sky).lerp(new L(t.sky[0]*.5+.2,t.sky[1]*.6+.24,t.sky[2]*.4+.27),o*(1-t.cloud)).lerp(c,1-r),e.horizon.set(...t.horizon).lerp(new L(1,.56,.27),o*.8*(1-.7*t.cloud)).lerp(c.clone().multiplyScalar(1.4),1-r),e.ambient.copy(e.sky).lerp(e.horizon,.5).multiplyScalar(.55+.25*t.cloud).lerp(c.clone().multiplyScalar(1.6),1-r),e.dusk=o*r*(1-.7*t.cloud),e.exposure=t.exposure*(1+.6*(1-r))}snap(){const t=this.current,e=this.target;t.clear=e.clear,t.haze=e.haze,t.sea=e.sea,t.exposure=e.exposure,t.cloud=e.cloud,t.dusk=e.dusk,t.light.copy(e.light),t.sunColor.copy(e.sunColor),t.sky.copy(e.sky),t.horizon.copy(e.horizon),t.ambient.copy(e.ambient),this.apply()}update(t){const e=this.current,n=this.target,s=1-Math.exp(-t*.9);e.clear=Le(e.clear,n.clear,.9,t),e.haze=Le(e.haze,n.haze,.9,t),e.sea=Le(e.sea,n.sea,.5,t),e.exposure=Le(e.exposure,n.exposure,.9,t),e.cloud=Le(e.cloud,n.cloud,.5,t),e.dusk=Le(e.dusk,n.dusk,.9,t),e.light.lerp(n.light,s).normalize(),e.sunColor.lerp(n.sunColor,s),e.sky.lerp(n.sky,s),e.horizon.lerp(n.horizon,s),e.ambient.lerp(n.ambient,s),this.apply()}apply(){const t=this.world,e=this.current;t.uClear.value=e.clear,t.uCloud.value=e.cloud,t.uDusk.value=e.dusk,t.uStars.value=this.preset==="stars"?1:0,t.uHaze.value=e.haze,t.uLight.value.copy(e.light),t.uSunColor.value.copy(e.sunColor),t.uSkyTint.value.copy(e.sky),t.uHorizon.value.copy(e.horizon),t.uAmbient.value.copy(e.ambient)}}const Cd="storm-passage.weather",Pd="storm-passage.time";function k_(i){const t=(n,s,r,o)=>{const a=i.get(n);if(a&&r[a])return a;try{const c=localStorage.getItem(s);if(c&&r[c])return c}catch{}return o},e=t("time",Pd,zs,Rd);return{preset:Ad(t("weather",Cd,Zn,dl),e),time:e}}function jh(i,t){try{localStorage.setItem(Cd,i),localStorage.setItem(Pd,t)}catch{}}const ur=cr;function Zh(i){return $v(i)}function O_(i){const t=ur.indexOf(i);return ur[(t+1)%ur.length]}const Io={countdownS:30,cinemaS:40,respawnS:3,seaExtra:.7,surgeM:3.5,beamCrestM:55,beamCrestSpeedMs:26,beamCrestStartM:156,monsterCrestM:170,monsterSpeedMs:34,monsterStartM:320,spinRadS:.9,sinkM:9,capsizeRad:1.35,shakeMax:1},To=Io.countdownS,kc=Io.cinemaS,Ld=Io.respawnS,Qs="apocalypse",lo="overcast",La="night",Es=[{key:"drawin",title:"La coperta si stringe",startS:0},{key:"beam",title:"Una cresta al traverso",startS:5},{key:"eye",title:"Sotto l’occhio",startS:12},{key:"monster",title:"L’onda mostruosa",startS:17},{key:"under",title:"Trascinati a fondo",startS:27},{key:"black",title:"Buio",startS:36}];function Dd(i){let t=0;for(let e=0;e<Es.length;e++)i>=Es[e].startS&&(t=e);return{index:t,beat:Es[t]}}const Id=()=>({phase:"off",t:0});function B_(){return{phase:"countdown",t:0}}function H_(i,t){const e=i.t+t;switch(i.phase){case"off":return i;case"countdown":return e>=To?{phase:"cinema",t:e-To}:{phase:"countdown",t:e};case"cinema":return e>=kc?{phase:"respawn",t:e-kc}:{phase:"cinema",t:e};case"respawn":return e>=Ld?Id():{phase:"respawn",t:e}}}function Jh(i){if(i.phase==="countdown")return{phase:"cinema",t:0};if(i.phase==="cinema"){const{index:t}=Dd(i.t),e=Es[t+1];return e?{phase:"cinema",t:e.startS}:{phase:"respawn",t:0}}return i}const V_=i=>i.phase==="countdown"?Math.ceil(To-i.t-1e-6):0;function G_(i){const t=Io,e=ce(i,0,kc),n=xt(0,5,e),s=xt(5,6.5,e)*(1-xt(12,14,e)),r=t.beamCrestStartM-ce(e-5,0,9)*t.beamCrestSpeedMs,o=xt(17,20,e)*(1-xt(27,31,e)),a=t.monsterStartM-ce(e-17,0,16)*t.monsterSpeedMs,c=o*(1-xt(0,120,Math.abs(a))),l=.2*xt(25,28,e)+.8*xt(29,35,e),h=xt(36,40,e),d=e<15.5;return{index:Dd(e).index,vortex:n,sea:t.seaExtra*xt(0,10,e),frenzy:n*(1-xt(35,40,e)),surgeM:t.surgeM*xt(3,14,e),crestFromBeam:d,crestDistanceM:d?r:a,crestAmplitudeM:d?t.beamCrestM*s:t.monsterCrestM*o,spinRadS:t.spinRadS*xt(9.5,11,e)*(1-xt(13,16,e)),sinkM:t.sinkM*l,capsizeRad:t.capsizeRad*xt(25,31,e),fade:h,orbitRadS:.25+.2*n,rangeM:20+30*xt(0,25,e),tiltRad:.2+.2*Math.sin(e*.35)+.15*xt(25,33,e),shake:ce(t.shakeMax*(.3*n+.7*s+.9*c+.4*l),0,t.shakeMax),fovExtra:12*n,wind:1+.8*n*(1-h),rumble:.5*n+.5*c,sub:xt(17,27,e)*(1-h)}}const Hi={dolphins:{name:"Delfini",minDepth:4,weight:60,length:2.5,duration:55},whale:{name:"Balenottera comune",minDepth:25,weight:18,length:18,duration:70},giant:{name:"Balena gigante",minDepth:40,weight:6,length:28,duration:80},shark:{name:"Squalo",minDepth:8,weight:7,length:5,duration:45},megalodon:{name:"Megalodonte",minDepth:50,weight:1,length:17,duration:60}};function W_(i,t,e=.35){if(t>=e)return null;const n=t/e,s=Object.keys(Hi).filter(a=>i>=Hi[a].minDepth),r=s.reduce((a,c)=>a+Hi[c].weight,0);if(!r)return null;let o=0;for(const a of s)if(o+=Hi[a].weight/r,n<o)return a;return s[s.length-1]}const ms=[6055536,.55,.05],X_=[12173252,.6,.03],q_=[3818576,.6,.04],Y_=[4872820,.6,.04],K_=[5922650,.62,.04],$_=[3882813,.65,.04];function zi(i,t,e,n){const s=[e[0]+.01,e[1],e[2]+.01];i.panel(t,[e,s],n),i.panel(t,[e,s],n,!0)}function zd(i){const t=new Ln,e=Hi[i].length;if(i==="dolphins"){t.sphere([0,0,0],[.24,.27,e*.46],ms),t.sphere([0,-.05,.05],[.2,.2,e*.4],X_),t.sphere([0,.02,-e*.48],[.08,.08,.22],ms),zi(t,[[0,.2,-.15],[0,.2,.3]],[0,.6,.28],ms),zi(t,[[-.12,.02,e*.42],[.12,.02,e*.42]],[0,0,e*.42],ms),t.box([0,.02,e*.46],[.9,.04,.3],ms,.01);for(const s of[-1,1])t.box([s*.3,-.08,-.2],[.4,.04,.2],ms,.01,[0,0,s*.5])}else if(i==="whale"||i==="giant"){const s=i==="whale"?q_:Y_,r=e*.075;t.sphere([0,0,0],[r,r*1.1,e*.5],s),t.sphere([0,-.2*r,-e*.3],[r*.9,r*.8,e*.22],s),zi(t,[[0,r*.9,e*.2],[0,r*.9,e*.32]],[0,r*1.5,e*.33],s),t.box([0,0,e*.5],[e*.22,r*.2,e*.06],s,.05);for(const o of[-1,1])t.box([o*r*1.2,-r*.5,-e*.15],[e*.1,r*.15,e*.06],s,.03,[0,0,o*.4])}else{const s=i==="shark"?K_:$_,r=e*.09;t.sphere([0,0,0],[r,r*1.2,e*.5],s),t.sphere([0,0,-e*.42],[r*.6,r*.6,e*.14],s),zi(t,[[0,r,-e*.08],[0,r,e*.14]],[0,r+e*.17,e*.12],s),zi(t,[[0,0,e*.42],[0,0,e*.5]],[0,e*.2,e*.55],s),zi(t,[[0,0,e*.44],[0,0,e*.5]],[0,-e*.11,e*.53],s);for(const o of[-1,1])zi(t,[[o*r*.8,-r*.3,-e*.15],[o*r*.8,-r*.3,-e*.02]],[o*(r+e*.14),-r*.5,e*.08],s)}const n=t.finish();return n.computeBoundingSphere(),n}const Qh=new Map;function j_(i){let t=Qh.get(i);return t||Qh.set(i,t=zd(i)),t}class Z_{group=new Ae;sighting=null;nextRoll=25;material;random;onSighting=null;constructor(t,e){this.material=t;let n=e>>>0||1;this.random=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)%1e5/1e5)}get current(){return this.sighting?.kind??null}spawn(t,e,n,s,r){const o=Hi[t],a=t==="dolphins"?3+Math.floor(this.random()*3):1,c=[],l=this.random()<.5?-1:1,h=70+this.random()*60,d=l*(25+this.random()*30),u=Math.sin(s),f=Math.cos(s);for(let v=0;v<a;v++){const g=new Yt(j_(t),this.material);g.visible=!1,this.group.add(g);const p=(v-(a-1)/2)*3.5;c.push({mesh:g,x:e+u*h+f*(d+p),z:n-f*h+u*(d+p),heading:s+(this.random()-.5)*.4,speed:t==="dolphins"?6:t==="shark"?3:t==="megalodon"?3.5:2.2,phase:this.random()*6.283,lane:p,wasUp:!1})}const m=(t==="whale"||t==="giant")&&this.random()<.35?r+15+this.random()*20:t==="megalodon"?r+12+this.random()*15:-1;this.sighting={kind:t,animals:c,born:r,ends:r+o.duration,breachAt:m},this.onSighting?.(o.name)}clear(){if(this.sighting){for(const t of this.sighting.animals)this.group.remove(t.mesh);this.sighting=null}}update(t,e,n,s,r,o,a,c){if(e<=0)return;if(!this.sighting){if(t>this.nextRoll){this.nextRoll=t+20+this.random()*15;const f=W_(o,this.random());f&&this.spawn(f,n,s,r,t)}return}const l=this.sighting,h=l.animals.every(f=>Math.hypot(f.x-n,f.z-s)>700);if(t>l.ends||h){this.clear(),this.nextRoll=t+10;return}const d=l.kind,u=Hi[d].length;for(const f of l.animals){if(d==="shark"||d==="megalodon"){const y=d==="shark"?28:45,M=t*(f.speed/y)+f.phase;f.x=n+Math.cos(M)*y,f.z=s+Math.sin(M)*y,f.heading=Math.atan2(-Math.sin(M),-Math.cos(M))+Math.PI/2}else f.heading+=Math.sin(t*.13+f.phase)*.08*e,f.x+=Math.sin(f.heading)*f.speed*e,f.z-=Math.cos(f.heading)*f.speed*e;const m=a.height(f.x,f.z);let v=m,g=0,p=0,_=!0;if(d==="dolphins"){const y=(t*2.86+f.phase)%6.283,M=Math.sin(y);v=m+(M>0?M*1.7-.2:M*1.2-.3),g=-Math.cos(y)*.9*(M>-.2?1:.3);const w=M>0;w!==f.wasUp&&c&&c.splash(f.x,f.z,m,t,w?.6:1.1,1.2),f.wasUp=w,_=v>m-.6}else if(d==="whale"||d==="giant")if(l.breachAt>0&&t>l.breachAt&&t<l.breachAt+4.5){const M=(t-l.breachAt)/4.5,w=Math.sin(M*Math.PI);v=m+w*u*.45-u*.1,g=-1.1+M*2.4,p=M*.9,M>.55&&!f.wasUp&&c&&(c.splash(f.x,f.z,m,t,4+u*.15,u*.5),f.wasUp=!0),_=!0}else{const M=Math.sin(t*.45+f.phase);v=m+(M>.3?-u*.055+(M-.3)*u*.07:-u*.12-(.3-M)*u*.3),M>.75&&Math.sin(t*.45+f.phase+.02)<M&&c&&Math.floor(t*8)%8===0&&c.blow(f.x-Math.sin(f.heading)*u*.3,f.z+Math.cos(f.heading)*u*.3,v+u*.07,t,u*.4),f.wasUp=!1,_=v>m-u*.12}else{if(l.breachAt>0&&t>l.breachAt&&t<l.breachAt+3.6){const M=(t-l.breachAt)/3.6,w=Math.sin(M*Math.PI);v=m+w*u*.5-u*.12,g=-1+M*2,M>.6&&!f.wasUp&&c&&(c.splash(f.x,f.z,m,t,3+u*.2,u*.45),f.wasUp=!0)}else v=m-u*.1+Math.sin(t*.7+f.phase)*u*.015,f.wasUp=!1;_=!0}f.mesh.visible=_,f.mesh.position.set(f.x,v,f.z),f.mesh.rotation.set(g,-f.heading,p,"YXZ")}}}const On={zodiac:{kind:"zodiac",name:"Gommone di soccorso",lengthM:6,beamM:2.1,draftM:.4,cruiseKn:25,maxKn:35,turnRadS:.6,freeboardM:.65,blip:"#e8a33c",note:"5 m rigid inflatable with a single outboard, typical of harbour rescue craft; 6 m over all"},police:{kind:"police",name:"Motovedetta della polizia",lengthM:22,beamM:5.6,draftM:1.4,cruiseKn:24,maxKn:32,turnRadS:.25,freeboardM:1.8,blip:"#4a8dff",note:"22 m coastal patrol boat, white with a blue stripe; speeds after common 20-25 m patrol craft"},navy:{kind:"navy",name:"Corvetta militare",lengthM:90,beamM:12,draftM:3.6,cruiseKn:16,maxKn:26,turnRadS:.06,freeboardM:6,blip:"#9aa3a8",note:"90 m corvette in haze grey, proportions after the European 90 m designs"},carrier:{kind:"carrier",name:"Portaerei",lengthM:333,beamM:77,draftM:11.3,cruiseKn:20,maxKn:30,turnRadS:.025,freeboardM:20,blip:"#b8bfc4",note:"Nimitz-class proportions: 333 m over all, 41 m hull, 77 m flight deck, 11.3 m draught"},submarine:{kind:"submarine",name:"Sottomarino",lengthM:75,beamM:7.5,draftM:5.8,cruiseKn:10,maxKn:12,turnRadS:.05,freeboardM:1.7,blip:"#3c4248",note:"75 m diesel-electric boat surfaced, after the Kilo / Type 209 proportions; only the top of the hull shows"},container:{kind:"container",name:"Portacontainer",lengthM:220,beamM:32,draftM:10,cruiseKn:14,maxKn:20,turnRadS:.03,freeboardM:8,blip:"#d9843a",note:"220 m Panamax feeder: 32 m beam, 10 m draught, accommodation aft, stacks 4-6 high"},cruise:{kind:"cruise",name:"Nave da crociera",lengthM:240,beamM:32,draftM:8,cruiseKn:16,maxKn:21,turnRadS:.03,freeboardM:10,blip:"#f2f0e6",note:"240 m mid-size cruise ship, nine passenger decks; speeds after the 1990s-2000s classes"},pirate:{kind:"pirate",name:"Galeone dei pirati",lengthM:30,beamM:7.5,draftM:2.2,cruiseKn:7,maxKn:9,turnRadS:.15,freeboardM:2.2,blip:"#c0392b",note:'Wooden three-masted "bateau pirate" of holiday marinas, motor driven; 26 m hull plus bowsprit'},yacht:{kind:"yacht",name:"Yacht a motore",lengthM:35,beamM:7.6,draftM:2,cruiseKn:12,maxKn:24,turnRadS:.18,freeboardM:2.6,blip:"#f7f5ec",note:"35 m planing motor yacht with a flybridge; proportions after the common 35 m production yachts"},trawler:{kind:"trawler",name:"Peschereccio",lengthM:18,beamM:6,draftM:2.4,cruiseKn:8,maxKn:10,turnRadS:.22,freeboardM:1.8,blip:"#3f7fd6",note:"18 m wooden-style coastal trawler, wheelhouse forward and net drum aft, as in the Kélibia fleet"}},Zt=[15263455,.45,.1],Ui=[15790056,.35,.15],Ge=[1120804,.2,.4],be=[8226444,.6,.25],br=[5133143,.85,.08],mi=[5909028,.75,.05],tu=[1977674,.6,.15],an=[3817285,.7,.1],li=[1711392,.5,.2],eu=[2767442,.55,.3],qn=[5913122,.7,.05],Us=[10123858,.7,.03],Oc=[15129794,.85,0],yo=[10103586,.5,.15],Ud=[12071466,.5,.2],nu=[1920666,.4,.2],Fd=[3837183,.3,.1,6],Da=[2051724,.55,.15],J_=[3122137,.2,.1],Ia=[13214282,.35,.8],iu=[[10170151,.6,.2],[2780840,.6,.2],[4161343,.6,.2],[14256939,.6,.2],[9080724,.6,.2],[14737368,.6,.2]];function Mi(i,t){const e=t.n??28,n=-t.L/2,s=t.L/2,r=t.deck??0,o=(h,d)=>{const u=t.bow/d,f=t.stern/d;let m=1;if(h<u){const v=1-h/u;m=1-v*v}if(h>1-f){const v=(h-(1-f))/f;m*=1-(1-t.sternW)*v*v}return Math.max(0,m)},a=(h,d,u)=>{const f=h.rake??0,m=n+f,v=s-m,g=[];for(let p=0;p<=e;p++){const _=p/e,y=h.w>0?o(_,v):0,M=h.y+(u&&t.sheer?t.sheer*(1-_)*(1-_):0);g.push([d*(t.B/2)*h.w*y,M,m+_*v])}return g};for(const h of[-1,1])for(let d=0;d+1<t.lines.length;d++)i.panel(a(t.lines[d],h,d===0),a(t.lines[d+1],h,!1),t.finishes[d],h>0);i.panel(a(t.lines[r],-1,r===0),a(t.lines[r],1,r===0),t.deckFinish??t.finishes[r],!0);const c=h=>t.lines.map(d=>[h*(t.B/2)*d.w*t.sternW,d.y,s]);i.panel(c(-1),c(1),t.finishes[Math.max(0,r-1)],!0);const l=t.lines[r];return h=>{const d=n+(l.rake??0),u=s-d;return t.B/2*l.w*o(Math.min(1,Math.max(0,(h-d)/u)),u)}}function gi(i,t,e,n,s,r,o=!0,a=!0){i.box(t,e,n,Math.min(.12,e[0]*.03));const c=t[1]-e[1]/2+s;if(o&&i.box([t[0],c,t[2]-e[2]/2],[e[0]-.3,r,.1],Ge),a)for(const l of[-1,1])i.box([t[0]+l*e[0]/2,c,t[2]],[.1,r,e[2]-.4],Ge)}function Nd(i,t,e,n,s,r=.1){const o=[t[0],t[1]+n,t[2]],a=[[t[0]-e,t[1],t[2]-e],[t[0]+e,t[1],t[2]-e],[t[0]+e,t[1],t[2]+e],[t[0]-e,t[1],t[2]+e]];for(const c of a)i.rod(c,o,r,s,r*.5,6);for(const c of[.35,.7]){const l=a.map(h=>[h[0]+(o[0]-h[0])*c,h[1]+n*c,h[2]+(o[2]-h[2])*c]);for(let h=0;h<4;h++)i.rod(l[h],l[(h+1)%4],r*.6,s,r*.6,5)}return o}function Tr(i,t,e,n){i.rod([t[0],t[1]-e*.15,t[2]],[t[0],t[1],t[2]],e*.03,n,e*.03,6),i.box([t[0],t[1]+e*.04,t[2]],[e,e*.08,e*.12],n,0,[0,.4,0])}function kd(i,t,e,n,s,r,o){for(let a=n;a<=s;a+=r)for(const c of[-1,1])i.sphere([c*(t(a)+o*.6),e,a],[o,o,o*2.2],Se)}function Q_(i){const t=On.police,e=t.freeboardM,n=Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:1.35,w:1,rake:.6},{y:.8,w:.99,rake:1.2},{y:.3,w:.98,rake:1.5},{y:0,w:.95,rake:1.8},{y:-.9,w:.7,rake:3},{y:-t.draftM,w:0,rake:4.5}],finishes:[Zt,nu,Zt,yo,an,an],bow:8,stern:3,sternW:.8,sheer:.9,deckFinish:Rn});for(const o of[-1,1])i.box([o*(n(-6.2)+.03),1.05,-6.2],[.05,1.5,.45],yo,0,[.55*o,0,0]),i.box([o*(n(-5.4)+.03),1.05,-5.4],[.05,1.5,.3],nu,0,[.55*o,0,0]);gi(i,[0,e+1.1,.5],[4.6,2.2,10],Zt,1.2,.7),i.box([0,e+2.27,.5],[4.9,.14,10.4],Zt),gi(i,[0,e+3.3,-.8],[3.8,1.9,4.6],Zt,.9,.85,!1,!0),i.box([0,e+3.45,-3.05],[3.5,1.05,.08],Ge,0,[.42,0,0]);for(const o of[-1,1])i.rod([o*1.75,e+2.9,-3],[o*1.75,e+4,-2.6],.03,Zt,.03,5);i.box([0,e+4.3,-.8],[4.1,.14,5],Zt),i.box([0,e+4.5,-2],[2.2,.2,.4],Fd,.06),i.box([0,e+4.5,-2],[.5,.26,.3],an,.04),i.rod([.9,e+4.37,-1.2],[.9,e+4.7,-1.2],.05,Dt,.05,6),i.rod([.9,e+4.75,-.95],[.9,e+4.75,-1.45],.18,an,.2,10),i.rod([-1,e+4.5,-1.2],[-1,e+4.5,-1.65],.06,Dt,.12,8);for(const o of[-1,1])i.sphere([o*1.4,e+4.5,.6],[.17,.12,.17],Zt);for(const o of[-1,1])i.rod([o*1.9,e+4.37,.9],[o*2.1,e+8.2,.7],.018,Se,.008,4);const s=[0,e+7.4,1.6];for(const[o,a]of[[-1.1,.6],[1.1,.6],[0,-.9]])i.rod([o,e+4.37,1.2+a],s,.06,Zt,.04,6);i.rod(s,[0,e+8.6,1.6],.05,Zt,.03,6),Tr(i,[0,e+6.4,1.3],1.8,Zt),i.box([0,e+7.9,1.6],[.5,.25,.3],an,.03),i.sphere([0,e+8.7,1.6],[.1,.1,.1],[16777215,.3,.1,3]),i.rod([0,e+.2,10.4],[0,e+2.4,10.4],.03,Zt,.03,5),i.box([.22,e+2.1,10.4],[.42,.28,.02],yo);const r=[];for(const[o,a]of[[-2.1,1.7],[-2.1,5.3],[2.1,5.3],[2.1,1.7]])i.rod([o,e+2.34,a],[o,e+3.3,a],.025,Dt,.025,5),r.push([o,e+3.3,a]);i.wire(r,.025,Dt,12,!1,5),i.box([0,e+2.75,2.2],[1.4,.8,.5],Zt,.06,[-.35,0,0]);for(const o of[-1,1])i.box([o*.55,e+2.75,3.1],[.5,.8,.5],an,.1);i.box([0,e+.3,-7.6],[.9,.55,.9],an,.06),i.rod([-.45,e+.45,-7.6],[.45,e+.45,-7.6],.16,Ut,.16,8),i.box([0,e+.08,-5.5],[1.6,.16,1.6],Zt,.03);for(const o of[-8.6,9.6])for(const a of[-1,1])i.rod([a*1.2,e,o],[a*1.2,e+.55,o],.11,Ut,.11,8);i.rod([0,e,8.9],[0,e+1,8.9],.17,Ut,.17,10),i.rod([-.42,e+.75,8.9],[.42,e+.75,8.9],.06,Ut,.06,6),i.ring([0,e+.2,8.9],.5,.045,_n,[Math.PI/2,0,0]),i.box([1.6,e+2.65,3.6],[1.5,.55,3.3],je,.22),i.box([1.6,e+2.5,3.6],[1,.3,2.6],an,.05),i.rod([2.5,e+2.34,5.6],[2.5,e+4.4,5.6],.06,Zt,.05,6),i.rod([2.5,e+4.4,5.6],[1.6,e+4.4,4],.05,Zt,.05,6);for(const o of[-1,1]){const a=[];for(let c=-8;c<=10;c+=2){const l=o*(n(c)-.14);i.rod([l,e,c],[l,e+.95,c],.022,Dt,.022,5),a.push([l,e+.95,c])}i.wire(a,.024,Dt,14,!1,5),i.wire(a.map(c=>[c[0],c[1]-.45,c[2]]),.016,Dt,14,!1,4);for(const c of[-2.2,1.2,4.6])i.ring([o*(n(c)-.1),e+.9,c],.32,.07,je,[0,Math.PI/2,0])}kd(i,n,1.25,-5,8,2.6,.2)}function tM(i){const t=On.navy,e=t.freeboardM;Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:0,w:.97,rake:4},{y:-2.4,w:.72,rake:9},{y:-t.draftM,w:0,rake:15}],finishes:[be,mi,mi],bow:32,stern:10,sternW:.85,sheer:1.6,deckFinish:br}),i.box([0,e+.9,-28],[3.6,1.8,4.2],be,.45),i.rod([0,e+1.5,-30],[0,e+1.9,-37.5],.17,be,.12),gi(i,[0,e+2.2,-10],[10.5,4.4,15],be,3.1,.9),gi(i,[0,e+5.8,-8.5],[7.5,2.8,8],be,1.7,.8);for(const s of[-1,1])i.box([s*5.4,e+5.4,-12],[1.2,1.1,2.6],be,.1);const n=Nd(i,[0,e+7.2,-6],1.6,10,be,.12);Tr(i,[n[0],n[1]+.3,n[2]],4.5,be),i.sphere([0,e+9.4,-1],[1.6,1.3,1.6],Zt),i.rod([0,e+7.2,-2],[0,e+8.3,-2],.5,be,.5,8),i.box([0,e+2.4,4],[3.2,4.8,5.5],be,.3),i.box([0,e+4.9,4],[3.3,.4,5.6],Se,.1);for(const s of[-1,1])for(let r=0;r<2;r++)i.rod([s*2.2,e+.6,8+r*1.6],[s*3.6,e+2.4,2+r*1.6],.45,be,.45,8);gi(i,[0,e+2.3,16],[8.4,4.6,13],be,2.4,.6,!1,!0),i.box([0,e+.08,33.5],[11.2,.16,20],br),i.ring([0,e+.2,33.5],4.2,.08,Zt,[Math.PI/2,0,0]);for(const s of[-1,1]){for(let r=-20;r<=40;r+=10)i.sphere([s*5.2,e+.9,r],[.5,.45,.9],Zt);for(let r=-30;r<=42;r+=4)i.rod([s*5.8,e,r],[s*5.8,e+1.1,r],.03,be,.03,5)}}function eM(i){const t=On.carrier,e=41,n=t.freeboardM;Mi(i,{L:t.lengthM,B:e,lines:[{y:n-2.4,w:1.22},{y:13,w:1},{y:0,w:.98,rake:10},{y:-7,w:.72,rake:22},{y:-t.draftM,w:0,rake:36}],finishes:[be,be,mi,mi],bow:110,stern:30,sternW:.8,n:40,deckFinish:be}),i.box([0,n-1.2,0],[50,2.4,325],br);const s=8*(Math.PI/180),r=200;i.box([-2-r/2*Math.sin(s),n-1.25,45],[30,2.3,r],br,0,[0,s,0]);for(const l of[-1,1])i.box([l*24.6,n+.02,0],[.4,.04,318],Zt);gi(i,[18,n+4.5,15],[9,9,26],be,7.2,1),gi(i,[18,n+11.5,13],[8.5,5,15],be,3.6,1.1);for(const l of[-1,1])i.box([18+l*5.2,n+12.2,10],[1.5,1.2,4],be,.1);i.box([18,n+15.5,22],[4,5,5],be,.3);const o=Nd(i,[18,n+14,14],2.6,18,be,.18);Tr(i,[o[0],o[1]+.4,o[2]],9,be),i.box([18,n+18,11],[5.5,.5,5.5],be,0,[0,.6,0]),i.sphere([18,n+16.5,25],[1.6,1.4,1.6],Zt);const a=(l,h)=>{const d=Math.cos(h),u=Math.sin(h),f=(v,g,p)=>[l[0]+v*d+p*u,l[1]+g,l[2]-v*u+p*d],m=[0,h,0];i.box(f(0,1.3,0),[1.6,1.5,16],be,.5,m),i.box(f(0,1.1,1.5),[11,.25,5],be,.08,m),i.box(f(0,1.2,6.5),[5.5,.2,2.4],be,.06,m);for(const v of[-1,1])i.box(f(v*.9,2.6,6),[.2,2.4,3],be,.04,[0,h,v*.3]);i.box(f(0,1.6,-5.5),[1.2,.5,2.2],Ge,.2,m)},c=[[-14,-140,.1],[-5,-142,-.1],[4,-144,.1],[13,-140,0],[12,50,.9],[12,66,.9],[12,82,.9],[-8,100,.3]];for(const[l,h,d]of c)a([l,n,h],d);for(const[l,h]of[[26,60],[26,-60],[-26,-30]])i.box([l,n-4,h],[4,3,14],be,.3)}function nM(i){const t=On.submarine,e=t.beamM/2,n=t.freeboardM-e;i.sphere([0,n,0],[e,e,t.lengthM/2],li),i.sphere([0,n,-8],[e*.97,e*.97,27],li),i.sphere([0,n,8],[e*.97,e*.97,27],li),i.box([0,t.freeboardM-.2,2],[1.8,.5,48],li,.1),i.box([0,t.freeboardM+2.4,-6],[2.4,5.6,9.5],li,.45),i.box([0,t.freeboardM+3.9,-7],[8.5,.32,2.2],li,.08),i.rod([.5,t.freeboardM+5.1,-8],[.5,t.freeboardM+8.5,-8],.12,Ut,.1,6),i.rod([-.5,t.freeboardM+5.1,-6.5],[-.5,t.freeboardM+7.8,-6.5],.14,Ut,.14,6),i.rod([0,t.freeboardM+5.1,-4.5],[0,t.freeboardM+7,-4.5],.1,Ut,.08,6),i.box([0,n+.6,34.5],[.45,5.6,4],li,.1),i.box([0,n-.3,34],[7.6,.32,3],li,.08),i.ring([0,n,37.2],1.3,.14,Ds,[0,0,0]);for(let s=0;s<5;s++){const r=s/5*Math.PI*2;i.box([Math.cos(r)*.7,n+Math.sin(r)*.7,37.4],[.9,.08,.5],Ds,.02,[0,0,r+.6])}}function iM(i){const t=On.container,e=t.freeboardM,n=Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:0,w:.98,rake:6},{y:-6,w:.8,rake:10},{y:-t.draftM,w:0,rake:14}],finishes:[eu,mi,mi],bow:55,stern:28,sternW:.7,sheer:2.2,n:32,deckFinish:br});i.sphere([0,-6,-104],[2.8,3,10],mi),i.box([0,e+1.4,-100],[n(-100)*1.9,1.4,12],eu,.1),i.box([0,e+.9,-19],[30,1.8,158],an);const s=12,r=2.44,o=2.59;let a=7;const c=()=>(a=a*1103515245+12345&2147483647,a/2147483647);for(let l=0;l<12;l++){const h=-92+l*12.9,d=4+Math.floor(c()*3);for(let u=0;u<s;u++){const f=(u-(s-1)/2)*r,m=Math.max(2,d-(c()<.25?1+Math.floor(c()*2):0));for(let v=0;v<m;v++)i.box([f,e+1.8+(v+.5)*o,h],[r-.08,o-.06,12.2],iu[Math.floor(c()*iu.length)])}}i.box([0,e+9,72],[26,18,14],Zt,.1);for(let l=0;l<6;l++)i.box([0,e+2.4+l*2.8,72],[26.1,.8,14.1],Ge);i.box([0,e+19.3,70],[33,2.6,4.5],Zt,.1),i.box([0,e+19.3,67.6],[32.6,1.1,.1],Ge),i.box([0,e+22,80],[4.5,8,6.5],an,.3),i.box([0,e+25.6,80],[4.6,1.2,6.6],Ud,.1),i.rod([0,e+20.6,71],[0,e+30,71],.15,Zt,.08),Tr(i,[0,e+27,71],5,Zt);for(const l of[-1,1])i.box([l*11.5,e+4,82],[2.6,2.4,7],je,.6);i.rod([0,e+2.8,-100],[0,e+16,-100],.2,Zt,.1)}function sM(i){const t=On.cruise,e=t.freeboardM;Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:6.5,w:1,rake:2},{y:5.4,w:1,rake:3},{y:0,w:.98,rake:10},{y:-5,w:.8,rake:16},{y:-t.draftM,w:0,rake:24}],finishes:[Zt,Ge,Zt,tu,tu],bow:70,stern:30,sternW:.75,sheer:2.8,n:32,deckFinish:Zt});const n=2.9,s=[30,30,30,30,29,28,26,22,18],r=[200,200,196,190,184,174,160,132,92],o=[8,8,9,10,11,13,15,18,14];for(let a=0;a<9;a++){const c=e+(a+.5)*n;i.box([0,c,o[a]],[s[a],n,r[a]],Zt,.08),i.box([0,c+.2,o[a]],[s[a]+.1,1.1,r[a]-8],Ge),i.box([0,c+.2,o[a]-r[a]/2],[s[a]-2,1.1,.1],Ge)}i.box([0,e+3*n,10],[33,.3,186],Zt);for(const a of[-1,1])for(let c=-60;c<=72;c+=12)i.box([a*16.6,e+3*n+1.5,c],[2.8,2.3,8.4],je,.6);i.box([0,e+6.5*n,-62],[36,2.6,5],Zt,.2),i.box([0,e+6.5*n,-64.6],[35.5,1.2,.1],Ge),i.rod([0,e+7*n,-60],[0,e+9*n+10,-58],.25,Zt,.1),Tr(i,[0,e+9*n+6,-59],5,Zt),i.box([0,e+9*n+4.5,52],[6.5,9,12],Zt,.6,[0,0,0]),i.box([0,e+9*n+8.3,52],[6.7,1.6,12.2],Ud,.1),i.box([0,e+9*n+9.3,50],[3,.8,7],Se,.2),i.box([0,e+9*n+.2,14],[8,.3,16],J_),i.box([0,e+9*n+.1,-22],[14,.2,40],Us);for(const a of[-1,1])for(let c=-40;c<=0;c+=8)i.box([a*5,e+9*n+.5,c],[1.8,.5,.7],Zt,.1)}function rM(i){const t=On.pirate,e=26,n=t.freeboardM,s=Mi(i,{L:e,B:t.beamM,lines:[{y:n+.9,w:1},{y:n,w:1},{y:1.5,w:1,rake:.6},{y:1,w:1,rake:1},{y:.5,w:.99,rake:1.4},{y:0,w:.97,rake:1.8},{y:-1.4,w:.72,rake:3},{y:-t.draftM,w:0,rake:4}],finishes:[qn,qn,yo,Se,qn,Se,Se],bow:9,stern:5,sternW:.7,sheer:1,deck:1,deckFinish:Us});i.box([0,n+1.5,9.5],[6.6,3,7],qn,.1),i.box([0,n+3.1,9.5],[6.9,.25,7.3],Us),i.box([0,n+1.8,13.05],[5,.8,.1],Ge),i.box([0,n+.9,6],[6,1.2,.1],Ge);for(const a of[-1,1])i.box([a*2.9,n+3.9,13],[.35,.6,.35],Ia,.08);i.rod([0,n+1.2,-12.5],[0,n+2.6,-18],.16,qn,.08),i.sphere([0,n+1,-13.3],[.42,.6,.5],Ia);const r=[[-7.5,15,[8.5,7]],[.5,17.5,[9,7.5,5.5]],[8.5,12.5,[6.5,5]]],o=[];for(const[a,c,l]of r){const h=a>6?n+3.2:n;i.rod([0,h,a],[0,h+c,a],.24,qn,.1),i.box([0,h+c*.62,a],[1.4,.2,.9],qn,.05),l.forEach((d,u)=>{const f=h+c*(.5+u*.2);i.rod([-d/2,f,a],[d/2,f,a],.1,qn,.06),i.box([0,f-.35,a],[d*.92,.55,.6],Oc,.25)});for(const d of[-1,1])for(const u of[-1.2,0,1.2])i.rod([d*(s(a+u)-.1),n+.9,a+u],[d*.3,h+c*.85,a],.025,_n,.025,4);o.push([0,h+c,a])}i.rod(o[0],[0,n+2.6,-18],.03,_n,.03,4),i.rod(o[0],o[1],.03,_n,.03,4),i.rod(o[1],o[2],.03,_n,.03,4),i.rod(o[2],[0,n+3.3,13],.03,_n,.03,4);for(const a of[-1,1])for(const c of[-4,-1,2])i.rod([a*(s(c)-.6),n+.6,c],[a*(s(c)+.5),n+.7,c],.14,Ut,.12,6);i.box([0,.2,13.2],[.25,2.6,1.2],qn,.05),i.sphere([0,n+4.6,12.5],[.3,.4,.3],Ia)}function oM(i){const t=On.yacht,e=t.freeboardM,n=33.5,s=Mi(i,{L:n,B:t.beamM,lines:[{y:e,w:1},{y:1.9,w:1,rake:.8},{y:1.3,w:1,rake:1.4},{y:0,w:.97,rake:2.6},{y:-1.1,w:.7,rake:4.5},{y:-t.draftM,w:0,rake:7}],finishes:[Ui,Ge,Ui,an,an],bow:12,stern:4,sternW:.85,sheer:.8,deckFinish:Us});i.box([0,e+1.2,1.5],[6.2,2.4,17],Ui,.3);for(const r of[-1,1])i.box([r*3.12,e+1.5,1.5],[.1,.9,15],Ge);i.box([0,e+1.6,-7.2],[5.4,1,.1],Ge,0,[0,0,.5]),i.box([0,e+3.3,4.5],[4.8,1.8,9.5],Ui,.3),i.box([0,e+3.5,-.3],[4.2,.9,.1],Ge,0,[0,0,.4]);for(const r of[-1,1])i.rod([r*2.3,e+4.2,8],[r*1.6,e+6.4,7.4],.12,Ui,.1);i.box([0,e+6.4,7.4],[3.4,.25,.8],Ui,.1),i.sphere([0,e+6.9,7.4],[.5,.4,.5],Zt),i.rod([0,e+6.5,7],[0,e+8.2,7],.04,Dt,.03,5),i.box([0,e+4.4,1.2],[3.2,.35,2.6],Oc,.12),i.box([0,e+4.5,6.5],[1.2,.6,2.2],Oc,.1),i.box([0,e+.4,13.5],[2,.7,4.2],an,.3),i.box([0,1,n/2+.6],[5.6,.22,1.6],Us,.05);for(const r of[-1,1])for(let o=-12;o<=10;o+=3)i.rod([r*(s(o)-.1),e,o],[r*(s(o)-.1),e+.95,o],.02,Dt,.02,5);i.box([0,e+.3,-13.5],[1.2,.6,1.4],Ui,.1)}function aM(i){const t=On.trawler,e=t.freeboardM,n=Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e+.8,w:1},{y:e,w:1},{y:.45,w:1,rake:.4},{y:-.25,w:.97,rake:.8},{y:-1.6,w:.72,rake:2},{y:-t.draftM,w:0,rake:3.5}],finishes:[Da,Da,Da,Se,mi],bow:7,stern:4,sternW:.75,sheer:.9,deck:1,deckFinish:Us});gi(i,[0,e+1.25,-3.5],[3.6,2.5,4.5],Zt,1.7,.8),i.box([0,e+2.6,-3.5],[3.8,.15,4.7],Zt),i.box([0,e+2,-3.5],[3.4,1,.1],Ge,0,[0,0,0]),i.rod([0,e+2.6,-2.2],[0,e+9,-2.2],.1,Zt,.05);for(const s of[-1,1])i.rod([0,e+4.8,-2.2],[s*2.9,e+7.6,2.4],.07,Zt,.05),i.rod([s*2.9,e+7.6,2.4],[s*2.4,e+.9,6.5],.015,Dt,.015,4),i.rod([s*1.6,e,8.2],[s*1.1,e+3.2,7.8],.09,Ut,.09,6);i.rod([-1.1,e+3.2,7.8],[1.1,e+3.2,7.8],.09,Ut,.09,6),i.rod([-1.3,e+1,5.5],[1.3,e+1,5.5],.65,_n,.65,10);for(const s of[-1,1])i.box([s*1.45,e+.6,5.5],[.12,1.2,1.6],Ut,.02);i.box([0,e+.3,1.5],[1.6,.6,2.2],an,.1),i.box([0,e+1,-2.2],[1,.25,1.6],je,.1),kd(i,n,e+.1,-4,7,2.2,.22),i.sphere([0,e+2.7,-5.2],[.2,.2,.2],Fd)}const cM={police:Q_,navy:tM,carrier:eM,submarine:nM,container:iM,cruise:sM,pirate:rM,yacht:oM,trawler:aM},su=new Map;function lM(i){let t=su.get(i);if(t)return t;if(i==="zodiac")t=_d(5);else{const e=new Ln;cM[i](e),t=e.finish(),t.computeBoundingSphere()}return su.set(i,t),t}const tr=.514444,hM=2200,uM=700,dM=520;function dr(i,t,e,n){return Math.atan2(e-i,-(n-t))}function fM(i){return i-Math.round(i/(2*Math.PI))*2*Math.PI}function pM(i,t,e,n){const s=fM(t-i),r=Math.max(-e*n,Math.min(e*n,s));return i+r}function ru(i,t,e){const n=i.length;if(n<2)return i.map(r=>({...r}));const s=[];for(let r=0;r<n;r++){const o=i[Math.max(0,r-1)],a=i[Math.min(n-1,r+1)];let c=a.x-o.x,l=a.z-o.z;const h=Math.hypot(c,l)||1;c/=h,l/=h;const d=l,u=-c,f=i[r],m=Math.max(150,t*.5),v=e(f.x+d*m,f.z+u*m)>=e(f.x-d*m,f.z-u*m)?1:-1;s.push({x:f.x+d*v*t,z:f.z+u*v*t})}return s}function ou(i,t){if(i.length<3)return i.map(n=>({...n}));const e=[{...i[0]}];for(let n=1;n<i.length-1;n++){const s=e[e.length-1];Math.hypot(i[n].x-s.x,i[n].z-s.z)>=t&&e.push({...i[n]})}return e.push({...i[i.length-1]}),e}function mM(i,t,e){const n=Object.entries(i.legs),s=[],r=[],o=[],a=[["yacht","pirate","trawler","police","yacht","zodiac","pirate"],["police","yacht","trawler","zodiac","yacht"]],c=[["container","cruise","navy","carrier","submarine","container"],["container","navy","cruise"]];n.forEach(([h,d],u)=>{const f=ou(d.map(([M,w])=>({x:M,z:w})),120),m={key:`inshore-${u}`,points:f,mode:"shuttle",waitIndex:0},v={key:`offshore-${u}`,points:ru(f,900,t),mode:"shuttle",waitIndex:0};s.push(m,v),r.push({lane:m.key,kinds:a[u%a.length]}),r.push({lane:v.key,kinds:c[u%c.length]});const g=ru(f,1300,t),p=Math.floor(f.length*.35),_=Math.max(1,f.length-3),y=M=>dr(f[Math.max(0,M-1)].x,f[Math.max(0,M-1)].z,f[M].x,f[M].z);u===0?(o.push({kind:"cruise",x:g[p].x,z:g[p].z,heading:y(p)+.4}),o.push({kind:"yacht",x:g[p].x+260,z:g[p].z-140,heading:y(p)-.3}),o.push({kind:"container",x:g[_].x,z:g[_].z,heading:y(_)+.2}),o.push({kind:"navy",x:g[_].x-420,z:g[_].z+160,heading:y(_)-.5})):(o.push({kind:"yacht",x:g[p].x,z:g[p].z,heading:y(p)}),o.push({kind:"trawler",x:g[p].x+180,z:g[p].z+90,heading:y(p)+.6}),o.push({kind:"yacht",x:g[_].x,z:g[_].z,heading:y(_)+.9}))});const l=i.harbour_exit.map(([h,d])=>({x:h,z:d}));if(l.length>2){let h=0,d=1/0;for(let p=0;p<l.length;p++){const _=Math.hypot(l[p].x-e.x,l[p].z-e.z);_<d&&(d=_,h=p)}let u=h,f=0;for(;u>1&&f<150;)f+=Math.hypot(l[u].x-l[u-1].x,l[u].z-l[u-1].z),u--;const m=ou(l,25);let v=0,g=1/0;for(let p=0;p<m.length;p++){const _=Math.hypot(m[p].x-l[u].x,m[p].z-l[u].z);_<g&&(g=_,v=p)}s.push({key:"port",points:m,mode:"port",waitIndex:Math.max(1,v)}),r.push({lane:"port",kinds:["trawler","police","zodiac"]})}return{lanes:s,fleet:r,anchored:o}}class gM{group=new Ae;ships=[];material;random;nextId=1;constructor(t,e){this.material=t;let n=e>>>0||1;this.random=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)%1e5/1e5)}make(t,e,n,s){const r=On[t],o=new Yt(lM(t),this.material);o.frustumCulled=!0,this.group.add(o);const a={id:this.nextId++,kind:t,spec:r,mesh:o,x:e,z:n,heading:s,speed:0,y:0,pitch:0,roll:0,lane:null,next:0,dir:1,state:"sail",until:0,goal:null,arrived:!1,anchorHeading:s,phase:this.random()*6.283,lastSpray:0,capsules:[]};return o.position.set(e,0,n),o.rotation.y=-s,this.ships.push(a),a}populate(t,e){for(const n of t.fleet){const s=t.lanes.find(o=>o.key===n.lane);if(!s||s.points.length<2)continue;const r=s.points.length;n.kinds.forEach((o,a)=>{if(s.mode==="port"){const _=s.points[r-1],y=this.make(o,_.x,_.z,dr(_.x,_.z,s.points[r-2].x,s.points[r-2].z));y.lane=s,y.dir=-1,y.next=r-2,y.state="away",y.until=e+20+a*110+this.random()*40,y.mesh.visible=!1,y.speed=0;return}const c=(a+.5)/n.kinds.length*(r-1),l=Math.floor(c),h=c-l,d=s.points[l],u=s.points[Math.min(r-1,l+1)],f=a%2===0?1:-1,m=d.x+(u.x-d.x)*h,v=d.z+(u.z-d.z)*h,g=f>0?Math.min(r-1,l+1):l,p=this.make(o,m,v,dr(m,v,s.points[g].x,s.points[g].z));p.lane=s,p.dir=f,p.next=g,p.speed=p.spec.cruiseKn*tr})}for(const n of t.anchored){const s=this.make(n.kind,n.x,n.z,n.heading);s.state="anchored",s.anchorHeading=n.heading}}summon(t,e,n,s){const r=this.make(t,e,n,s);return r.state="goal",r}order(t,e,n,s){t.goal={x:e,z:n,speedMs:s*tr},t.arrived=!1,t.state="goal"}dismiss(t){const e=this.ships.indexOf(t);e>=0&&this.ships.splice(e,1),this.group.remove(t.mesh)}solids(t){t.length=0;for(const e of this.ships)for(const n of e.capsules)t.push(n);return t}touching(t,e,n){for(const s of this.ships)for(const r of s.capsules){const o=r.bx-r.ax,a=r.bz-r.az,c=o*o+a*a||1,l=Math.max(0,Math.min(1,((t-r.ax)*o+(e-r.az)*a)/c));if(Math.hypot(t-(r.ax+o*l),e-(r.az+a*l))-r.r<n)return s}return null}blips(t){t.length=0;for(const e of this.ships)!e.mesh.visible&&e.state==="away"||t.push({x:e.x,z:e.z,heading:e.heading,colour:e.spec.blip,big:e.spec.lengthM>100});return t}update(t,e,n,s,r,o,a,c){for(const l of this.ships){const h=l.spec,d=h.lengthM;let u=null,f=0;if(l.state==="goal"&&l.goal){const _=Math.hypot(l.goal.x-l.x,l.goal.z-l.z),y=Math.max(6,d*.2);_<y?(l.arrived=!0,f=0):(u=l.goal,f=Math.min(l.goal.speedMs,Math.max(1.5,(_-y)/5)))}else if(l.state==="anchored")l.heading=l.anchorHeading+.12*Math.sin(t*.04+l.phase);else if(l.state==="wait"||l.state==="away")t>=l.until&&(l.state==="wait"?(l.dir=1,l.next=Math.min(l.lane.points.length-1,l.next+1)):(l.dir=-1,l.next=l.lane.points.length-2,l.mesh.visible=!0),l.state="sail");else if(l.lane){const _=l.lane,y=_.points.length;u=_.points[l.next],f=h.cruiseKn*tr;const M=Math.max(30,d*.6);Math.hypot(u.x-l.x,u.z-l.z)<M&&(_.mode==="port"?l.dir<0&&l.next<=_.waitIndex?(l.state="wait",l.until=t+45+this.random()*60,u=null):l.dir>0&&l.next>=y-1?(l.state="away",l.until=t+60+this.random()*120,l.mesh.visible=!1,l.speed=0,u=null):l.next+=l.dir:(l.next+=l.dir,(l.next>=y||l.next<0)&&(l.dir=l.dir>0?-1:1,l.next+=2*l.dir))),_.mode==="port"&&(f=Math.min(f,5*tr))}if(u){const _=dr(l.x,l.z,u.x,u.z),y=h.turnRadS*Math.max(.35,Math.min(1,l.speed/(h.cruiseKn*tr)));l.heading=pM(l.heading,_,y,e)}const m=d<40?.8:d<120?.25:.08;l.speed+=Math.max(-m*e*2,Math.min(m*e,f-l.speed)),l.speed<0&&(l.speed=0),l.x+=Math.sin(l.heading)*l.speed*e,l.z-=Math.cos(l.heading)*l.speed*e;const v=Math.hypot(l.x-s,l.z-r),g=Math.hypot(l.x-o,l.z-a),p=v<hM&&l.state!=="away";if(l.mesh.visible=p,p){const _=Math.sin(l.heading),y=Math.cos(l.heading),M=d*.4,w=h.beamM*.4,E=n.height(l.x+_*M,l.z-y*M),A=n.height(l.x-_*M,l.z+y*M),C=n.height(l.x+y*w,l.z+_*w),x=n.height(l.x-y*w,l.z-_*w),b=Math.max(.12,Math.min(1,50/d));if(l.y=(E+A+C+x)/4*b+n.height(l.x,l.z)*(1-b)*.5,l.pitch=Math.atan2(E-A,2*M)*b,l.roll=Math.atan2(C-x,2*w)*b,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.set(l.pitch,-l.heading,l.roll,"YXZ"),c&&l.speed>2.5&&g<dM&&t-l.lastSpray>.3){l.lastSpray=t;const R=l.x+_*d*.47,I=l.z-y*d*.47;c.splash(R,I,E,t,Math.min(3,.35+l.speed/7),Math.min(5,.6+h.beamM*.25))}}if(g<uM&&l.state!=="away"){const _=Math.max(1,Math.ceil(d/30)),y=Math.sin(l.heading),M=Math.cos(l.heading),w=h.beamM/2+.6;if(l.capsules.length!==_){l.capsules.length=0;for(let E=0;E<_;E++)l.capsules.push({ax:0,az:0,bx:0,bz:0,r:w})}for(let E=0;E<_;E++){const A=-d/2+E/_*d+w*.5,C=-d/2+(E+1)/_*d-w*.5,x=l.capsules[E];x.ax=l.x+y*A,x.az=l.z-M*A,x.bx=l.x+y*C,x.bz=l.z-M*C,x.r=w}}else l.capsules.length=0}}}const In=6,vM=[.78,.76,.6];function xM(i,t){return-4*t*i*(1-i)}class _M{mesh;segments;positions;normals;radius;constructor(t,e=22,n=.075){this.segments=e,this.radius=n;const r=(e+1)*In;this.positions=new Float32Array(r*3),this.normals=new Float32Array(r*3);const o=new Float32Array(r*3),a=new Float32Array(r*3);for(let h=0;h<r;h++)o.set(vM,h*3),a.set([.9,0,0],h*3);const c=[];for(let h=0;h<e;h++)for(let d=0;d<In;d++){const u=h*In+d,f=h*In+(d+1)%In,m=u+In,v=f+In;c.push(u,m,f,f,m,v)}const l=new Re;l.setAttribute("position",new Te(this.positions,3)),l.setAttribute("normal",new Te(this.normals,3)),l.setAttribute("albedo",new Te(o,3)),l.setAttribute("surface",new Te(a,3)),l.setIndex(c),this.mesh=new Yt(l,t),this.mesh.frustumCulled=!1,this.mesh.visible=!1}hide(){this.mesh.visible=!1}set(t,e,n,s,r,o,a){const c=s-t,l=r-e,h=o-n,d=Math.hypot(c,h)||1,u=-h/d,f=c/d,m=this.positions,v=this.normals,g=this.radius;for(let _=0;_<=this.segments;_++){const y=_/this.segments,M=t+c*y,w=e+l*y+xM(y,a),E=n+h*y;for(let A=0;A<In;A++){const C=A/In*Math.PI*2,x=Math.cos(C)*u,b=Math.sin(C),R=Math.cos(C)*f,I=(_*In+A)*3;m[I]=M+x*g,m[I+1]=w+b*g,m[I+2]=E+R*g,v[I]=x,v[I+1]=b,v[I+2]=R}}const p=this.mesh.geometry;p.getAttribute("position").needsUpdate=!0,p.getAttribute("normal").needsUpdate=!0,this.mesh.visible=!0}}const ho=[1911370,.8,.02],MM=[15229978,.7,.02],au=[12159590,.75,.02],yM=[15790314,.7,.02],cu=[1382428,.6,.05];function za(i,t){const e=new Ln;i(e);const n=e.finish();return n.computeBoundingSphere(),new Yt(n,t)}class lu{group=new Ae;armL;armR;legL;legR;body;pose="stand";jump=null;phase=Math.random()*6.283;constructor(t){this.body=za(o=>{o.box([0,.8366+1.78*.2,0],[.4,1.78*.4,.24],ho,.03),o.box([0,.8366+1.78*.22,0],[.44,1.78*.3,.3],MM,.04),o.box([0,.8366+1.78*.46,0],[.5,.1,.22],ho,.02),o.sphere([0,.8366+1.78*.47+.19,0],[.11,.13,.12],au),o.box([0,.8366+1.78*.47+.3,.01],[.26,.07,.27],yM,.02),o.box([0,.8366+1.78*.47+.27,-.14],[.24,.02,.1],cu)},t);const s=o=>za(a=>{a.box([0,-1.78*.17,0],[.1,1.78*.34,.1],ho,.02),a.sphere([0,-1.78*.36,0],[.055,.06,.055],au)},t),r=()=>za(o=>{o.box([0,-.8366*.5,0],[.14,.8366,.15],ho,.02),o.box([0,-.8366+.05,.03],[.14,.1,.24],cu,.02)},t);this.armL=s(),this.armR=s(),this.legL=r(),this.legR=r(),this.armL.position.set(-.3,.8366+1.78*.44,0),this.armR.position.set(.3,.8366+1.78*.44,0),this.legL.position.set(-.1,.8366,0),this.legR.position.set(.1,.8366,0),this.group.add(this.body,this.armL,this.armR,this.legL,this.legR)}place(t,e,n,s){this.group.position.set(t,e,n),this.group.rotation.set(0,-s,0)}leap(t,e,n,s,r=2){const o=this.group.position;this.jump={ax:o.x,ay:o.y,az:o.z,bx:e,by:n,bz:s,t0:t,dur:r},this.pose="jump",this.group.rotation.y=-Math.atan2(e-o.x,-(s-o.z))}get jumping(){return this.jump!==null}update(t){const e=this.jump;if(e){const s=Math.min(1,(t-e.t0)/e.dur),r=Math.sin(s*Math.PI)*1.6;this.group.position.set(e.ax+(e.bx-e.ax)*s,e.ay+(e.by-e.ay)*s+r,e.az+(e.bz-e.az)*s),this.armL.rotation.set(-2.6,0,.5),this.armR.rotation.set(-2.6,0,-.5),this.legL.rotation.x=-.9,this.legR.rotation.x=-.5,s>=1&&(this.jump=null,this.pose="stand");return}const n=t*4.2+this.phase;switch(this.pose){case"haul":{const s=Math.sin(n);this.armL.rotation.set(-1.3+.5*s,0,.15),this.armR.rotation.set(-1.3-.5*s,0,-.15),this.legL.rotation.x=.35,this.legR.rotation.x=-.35,this.body.rotation.x=.18+.08*s;break}case"work":{const s=Math.sin(n*1.6);this.body.rotation.x=.55,this.armL.rotation.set(-1.9+.3*s,0,.3),this.armR.rotation.set(-1.9-.3*s,0,-.3),this.legL.rotation.x=.5,this.legR.rotation.x=.5;break}default:{const s=Math.sin(t*.9+this.phase)*.05;this.body.rotation.x=s,this.armL.rotation.set(.1+s,0,.12),this.armR.rotation.set(-.6,0,-.12),this.legL.rotation.x=0,this.legR.rotation.x=0}}}}const kn={distressS:20,spawnM:520,approachKn:26,towKn:6.5,standOffM:16,towLineM:22,lineS:9,releaseS:7,freeDepthM:4,freeClearM:70,fuelGiftFrac:.25,shallowZodiacM:0},Od=()=>({phase:"off",t:0,zodiac:!1,dry:!1});function bM(i,t,e){const n=i.t+t;switch(i.phase){case"off":return i;case"approach":return e?{...i,phase:"line",t:0}:{...i,t:n};case"line":return n>=kn.lineS?{...i,phase:"tow",t:0}:{...i,t:n};case"tow":return e?{...i,phase:"release",t:0}:{...i,t:n};case"release":return n>=kn.releaseS?{...i,phase:"leave",t:0}:{...i,t:n};case"leave":return e?Od():{...i,t:n}}}function hu(i,t){return i==="tow"?!0:i==="line"?t>=2:i==="release"?t<5:!1}function wM(i,t,e,n,s,r=1500){let o=i,a=t;for(let c=20;c<=r;c+=20)if(o=i+e[0]*c,a=t+e[1]*c,n(o,a)>=kn.freeDepthM&&s(o,a)>=kn.freeClearM)return[o,a];return[o,a]}class SM{state=Od();group=new Ae;launch=null;free=[0,0];traffic;scene;rope;hauler;runner;bow=new L;stand=new L;post=new L;deck=new L;clock=0;constructor(t,e,n){this.traffic=t,this.scene=e,this.rope=new _M(n),this.hauler=new lu(n),this.runner=new lu(n),this.group.add(this.rope.mesh,this.hauler.group,this.runner.group),this.group.visible=!1}get active(){return this.state.phase!=="off"}call(t,e,n){if(this.active)return;const s=this.scene.seaward(t,e);this.free=wM(t,e,s,this.scene.depthAt,this.scene.clearAt);const r=this.scene.depthAt(t,e)<kn.shallowZodiacM,o=t+s[0]*kn.spawnM,a=e+s[1]*kn.spawnM;this.launch=this.traffic.summon(r?"zodiac":"police",o,a,dr(o,a,t,e)),this.state={phase:"approach",t:0,zodiac:r,dry:n},this.group.visible=!0,this.rope.hide()}skip(){!this.active||this.state.phase==="release"||this.state.phase==="leave"||(this.state={...this.state,phase:"release",t:0},this.launch&&(this.launch.x=this.free[0],this.launch.z=this.free[1],this.launch.speed=0))}onLaunch(t,e,n,s){return this.launch.mesh.localToWorld(t.set(e,n,s))}update(t,e,n,s){const r=this.state,o=this.launch;if(r.phase==="off"||!o)return{hold:null,text:"",launch:null};this.clock+=t;const a=this.clock,c=kn;let l=!1,h=null,d="";const u=this.scene.seaward(e,n),f=o.spec.lengthM,m=o.spec.freeboardM;switch(r.phase){case"approach":{const w=e+u[0]*c.standOffM,E=n+u[1]*c.standOffM;this.traffic.order(o,w,E,c.approachKn),l=o.arrived;const A=Math.hypot(o.x-e,o.z-n);d=`${o.spec.name} in arrivo · ${Math.round(A)} m`;break}case"line":o.goal=null,o.speed=0,d=r.t<2?"Un agente salta a bordo":r.t<7?"Fissa la cima a prua":"Cima fissata · va in tensione";break;case"tow":{this.traffic.order(o,this.free[0],this.free[1],c.towKn),l=o.arrived;const w=Math.sin(o.heading),E=Math.cos(o.heading),A=f*.5+c.towLineM;h={x:o.x-w*A,z:o.z+E*A,heading:o.heading,speed:o.speed};const C=Math.hypot(this.free[0]-e,this.free[1]-n);d=`A rimorchio · ${Math.round(C)} m alle acque libere`;break}case"release":o.goal=null,o.speed=0,d=r.t<5?"Mollano la cima":r.dry?`Libero · ti hanno dato il ${Math.round(c.fuelGiftFrac*100)}% del pieno`:"Libero · puoi ripartire";break;case"leave":{const w=o.x+u[0]*900,E=o.z+u[1]*900;o.goal||this.traffic.order(o,w,E,c.approachKn),l=o.arrived||Math.hypot(o.x-e,o.z-n)>800,d="";break}}const v=this.scene.bow(this.bow),g=this.scene.foredeck(this.stand);o.mesh.updateMatrixWorld();const p=this.onLaunch(this.post,0,m+.7,f*.5-1.2);this.onLaunch(this.deck,-.9,m,f*.5-3.2),this.hauler.place(this.deck.x,this.deck.y,this.deck.z,o.heading+Math.PI),this.hauler.pose=hu(r.phase,r.t)&&r.phase!=="release"?"haul":"stand",this.hauler.update(a);const _=(r.phase==="line"||r.phase==="release")&&r.t<2,y=r.phase==="line"&&r.t>=7||r.phase==="release"&&r.t>=5,M=r.phase==="line"&&r.t>=2&&r.t<7||r.phase==="release"&&r.t>=2&&r.t<5;if(_&&!this.runner.jumping&&r.t<.5?this.runner.leap(a,g.x,g.y,g.z,2):y&&!this.runner.jumping&&this.runner.pose!=="stand"?(this.onLaunch(this.deck,.9,m,f*.5-2.4),this.runner.leap(a,this.deck.x,this.deck.y,this.deck.z,2)):this.runner.jumping||(M?(this.runner.place(g.x,g.y,g.z,s),this.runner.pose="work"):(r.phase==="approach"||r.phase==="leave"||r.phase==="line"&&r.t<2||r.phase==="tow"||r.phase==="release"&&r.t>=7)&&(this.onLaunch(this.deck,.9,m,f*.5-2.4),this.runner.place(this.deck.x,this.deck.y,this.deck.z,o.heading+Math.PI),this.runner.pose="stand")),this.runner.update(a),hu(r.phase,r.t)){const w=r.phase==="tow"?.35:1.6;this.rope.set(p.x,p.y,p.z,v.x,v.y,v.z,w)}else this.rope.hide();return this.state=bM(r,t,l),this.state.phase==="off"&&(this.traffic.dismiss(o),this.launch=null,this.group.visible=!1,this.rope.hide()),{hold:h,text:d,launch:o}}}const rr={minDepthM:30,rollEveryS:40,chance:.22,minGapS:240,warnS:5,slowKn:3,fastKn:9,escapeFastS:18,escapeM:380,biteEveryS:7,biteDamage:.34,grabHoldS:6,eatS:10,respawnS:3,sharkSpeedMs:7.5,krakenSpeedMs:3.2,ringM:16},Bc=()=>({phase:"off",kind:"megalodon",t:0,slowS:0,fastS:0,bites:0});function EM(i,t,e){const n=i.t+t;switch(i.phase){case"off":return i;case"hunt":{const s=e.slow?i.slowS+t:0,r=e.fast?i.fastS+t:0;return e.far||r>=rr.escapeFastS?{...i,phase:"off",t:0,slowS:0,fastS:0}:(i.kind==="kraken"?s>=rr.grabHoldS:e.damage>=1)?{...i,phase:"eat",t:0,slowS:s,fastS:r}:{...i,t:n,slowS:s,fastS:r}}case"eat":return n>=rr.eatS?{...i,phase:"respawn",t:0}:{...i,t:n};case"respawn":return n>=rr.respawnS?Bc():{...i,t:n}}}const TM={megalodon:"Megalodonte",kraken:"Piovra gigante"},Ua=[5909818,.55,.05],AM=[13209487,.6,.03],RM=[15913546,.3,.1,3],CM=9,Fa=8,PM=.514444;class LM{group=new Ae;state=Bc();material;random;nextRoll=60;lastEnd=-1e9;clock=0;shark=null;sx=0;sz=0;sHeading=0;circle=0;charge=-1;lastBite=-1e9;kraken=null;mantle=null;tentacles=[];kx=0;kz=0;constructor(t,e){this.material=t;let n=e>>>0||3;this.random=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)%1e5/1e5)}get active(){return this.state.phase!=="off"}buildKraken(){const t=new Ae,e=new Ln;e.sphere([0,0,0],[5.2,4.2,5.6],Ua),e.sphere([0,2.6,-1.5],[3.4,2.4,3.2],Ua);for(const s of[-1,1])e.sphere([s*2.4,1.2,-3.8],[.9,.9,.7],RM),e.sphere([s*2.4,1.2,-4.45],[.35,.5,.2],[1052688,.3,.1]);const n=e.finish();n.computeBoundingSphere(),this.mantle=new Yt(n,this.material),t.add(this.mantle);for(let s=0;s<Fa;s++){const r=new Ae,o=s/Fa*Math.PI*2;r.position.set(Math.cos(o)*4.2,-.8,Math.sin(o)*4.2);let a=r;const c=[],l=[];for(let h=0;h<CM;h++){const d=2.4-h*.16,u=.95-h*.09,f=.85-h*.09,m=new Ln;m.rod([0,0,0],[0,d,0],Math.max(.12,u),Ua,Math.max(.1,f),10);for(let y=0;y<3;y++)m.sphere([0,d*(.2+.3*y),-Math.max(.1,u)*.95],[.16,.12,.16],AM);const v=m.finish();v.computeBoundingSphere();const g=new Yt(v,this.material),p=new Ae;p.add(g),a.add(p);const _=new Ae;_.position.set(0,d,0),p.add(_),a=_,c.push(p),l.push(g)}t.add(r),this.tentacles.push({root:r,joints:c,angle:o})}t.visible=!1,this.group.add(t),this.kraken=t}start(t,e,n,s){if(this.active)return;this.state={phase:"hunt",kind:t,t:0,slowS:0,fastS:0,bites:0};const r=Math.sin(s),o=Math.cos(s);t==="megalodon"?(this.shark||(this.shark=new Yt(zd("megalodon"),this.material),this.group.add(this.shark)),this.shark.visible=!0,this.circle=Math.PI,this.sx=e-r*120,this.sz=n+o*120,this.charge=-1,this.lastBite=-1e9):(this.kraken||this.buildKraken(),this.kraken.visible=!0,this.kx=e+r*60,this.kz=n-o*60)}end(){this.shark&&(this.shark.visible=!1),this.kraken&&(this.kraken.visible=!1),this.lastEnd=this.clock,this.state=Bc()}update(t,e,n,s,r,o,a,c,l,h,d){this.clock=t;const u=rr,f={warn:!1,text:"",bite:0,shake:0,fade:0,sinkM:0,capsizeRad:0,held:!1,respawn:!1,rumble:0,sub:0},m=this.state;if(m.phase==="off")return d&&t>this.nextRoll&&(this.nextRoll=t+u.rollEveryS,c>=u.minDepthM&&t-this.lastEnd>u.minGapS&&this.random()<u.chance&&this.start(this.random()<.6?"megalodon":"kraken",n,s,r)),f;const v=Math.abs(o)/PM,g=l.height(n,s);let p=0;if(m.kind==="megalodon"&&this.shark){const E=this.shark,A=17;if(m.phase==="hunt"){const C=45-27*Math.min(1,m.slowS/6),x=u.sharkSpeedMs/C;this.circle+=x*e;const b=n+Math.cos(this.circle)*C,R=s+Math.sin(this.circle)*C,I=Math.atan2(-Math.sin(this.circle),Math.cos(this.circle));let F=g-A*.1+Math.sin(t*.9)*.25,B=0;if(this.charge<0&&v<u.slowKn&&m.slowS>2&&t-this.lastBite>u.biteEveryS&&(this.charge=t),this.charge>=0){const H=Math.min(1,(t-this.charge)/2.2),V=this.sx,Y=this.sz;this.sx=V+(n-V)*Math.min(1,H*1.15),this.sz=Y+(s-Y)*Math.min(1,H*1.15),this.sHeading=Math.atan2(n-V,-(s-Y)),F=g-A*.1+Math.sin(H*Math.PI)*4.5,B=-.6*Math.sin(H*Math.PI),H>=1&&(this.charge=-1,this.lastBite=t,p=u.biteDamage,this.state={...this.state,bites:m.bites+1},f.shake=1,h&&h.splash(n,s,g,t,5,7),this.sx=b,this.sz=R)}else this.sx+=(b-this.sx)*Math.min(1,e*2),this.sz+=(R-this.sz)*Math.min(1,e*2),this.sHeading=I;E.position.set(this.sx,F,this.sz),E.rotation.set(B,-this.sHeading,Math.sin(t*1.3)*.1,"YXZ"),f.rumble=.3,f.sub=.2+.5*Math.min(1,m.slowS/6)}else if(m.phase==="eat"){const C=m.t/u.eatS,x=Math.sin(Math.min(1,C*2.5)*Math.PI*.5);this.sx=n,this.sz=s,E.position.set(n,g-6+x*7-C*4,s),E.rotation.set(-1.1*x+C*.6,-r+Math.sin(t*2.1)*.5,Math.sin(t*3.7)*.4*x,"YXZ"),h&&Math.floor(t*3)!==Math.floor((t-e)*3)&&C<.7&&h.splash(n,s,g,t,4,8),f.held=!0,f.shake=.8*(1-C),f.capsizeRad=1.3*Math.min(1,C*1.6),f.sinkM=8*Math.max(0,(C-.3)/.7),f.fade=Math.max(0,(C-.7)/.3),f.rumble=1,f.sub=1}}else if(m.kind==="kraken"&&this.kraken){const E=this.kraken;if(m.phase==="hunt"){const R=n-this.kx,I=s-this.kz,F=Math.hypot(R,I)||1,B=Math.min(F,u.krakenSpeedMs*e);this.kx+=R/F*B,this.kz+=I/F*B,f.rumble=.4,f.sub=.3+.6*Math.min(1,m.slowS/u.grabHoldS)}else if(m.phase==="eat"){this.kx+=(n-this.kx)*Math.min(1,e*1.5),this.kz+=(s-this.kz)*Math.min(1,e*1.5);const R=m.t/u.eatS;f.held=!0,f.shake=.6,f.capsizeRad=.9*Math.min(1,R*2),f.sinkM=9*Math.max(0,(R-.25)/.75),f.fade=Math.max(0,(R-.7)/.3),f.rumble=1,f.sub=1}const A=Math.hypot(n-this.kx,s-this.kz)<u.ringM+4,C=l.height(this.kx,this.kz);E.position.set(this.kx,C-2.2+Math.sin(t*.5)*.3,this.kz),E.rotation.y=-Math.atan2(n-this.kx,-(s-this.kz));const x=m.phase==="eat"?Math.min(1,m.t/3):.25*Math.min(1,m.slowS/u.grabHoldS)*(A?1:.3),b=u.ringM*(1-.8*x);for(let R=0;R<this.tentacles.length;R++){const I=this.tentacles[R],F=I.angle+Math.sin(t*.3+R)*.15;I.root.position.set(Math.cos(F)*4.2,-.8,Math.sin(F)*4.2),I.root.rotation.set(0,-F+Math.PI/2,0);const B=Math.atan2(b-4.2,6);for(let H=0;H<I.joints.length;H++){const V=H/(I.joints.length-1),Y=Math.sin(t*1.7+R*1.3+H*.8)*.12+Math.sin(t*.7+H*.5)*.08,X=H===0?-B:V<.45?.22:.3+.55*x;I.joints[H].rotation.set(X+Y,0,Math.cos(t*1.1+R+H)*.06)}}if(h&&m.phase==="hunt"&&Math.floor(t*2)!==Math.floor((t-e)*2)){const R=Math.floor(this.random()*Fa),I=this.tentacles[R].angle;h.splash(this.kx+Math.cos(I)*b*.8,this.kz+Math.sin(I)*b*.8,C,t,1.2,2)}}const _=Math.hypot(n-(m.kind==="megalodon"?this.sx:this.kx),s-(m.kind==="megalodon"?this.sz:this.kz)),y=m.kind==="kraken"?_<u.ringM+4:!0,M=EM(this.state,e,{slow:v<u.slowKn&&y,fast:v>u.fastKn,far:_>u.escapeM,damage:Math.min(1,a+p)});if(f.bite=p,M.phase==="off"&&m.phase==="hunt")return this.end(),f.text=m.kind==="megalodon"?"Sei sfuggito al megalodonte":"Sei sfuggito alla piovra gigante",f;M.phase==="respawn"&&m.phase==="eat"&&(f.respawn=!0),M.phase==="respawn"&&(f.fade=1-M.t/u.respawnS),M.phase==="off"?this.end():this.state=M;const w=TM[m.kind];if(M.phase==="hunt"){f.warn=M.t<u.warnS;const E=Math.max(0,u.escapeFastS-M.fastS);f.text=`PERICOLO · ${w} · ${Math.round(_)} m · supera ${u.fastKn} kn per ${Math.ceil(E)} s o allontanati di ${u.escapeM} m`+(m.kind==="megalodon"?` · morsi ${M.bites}/3`:M.slowS>0?` · presa tra ${Math.ceil(u.grabHoldS-M.slowS)} s`:"")}else M.phase==="eat"&&(f.text=m.kind==="megalodon"?"Il megalodonte ha azzannato lo scafo":"Avvolti e trascinati a fondo");return f}}const uo=.2;class DM{scale=.01;cx=0;cz=0;w=1;h=1;minScale=.001;box;outer;constructor(t,e){this.box=t,this.outer=e}x(t){return this.w/2+(t-this.cx)*this.scale}y(t){return this.h/2+(t-this.cz)*this.scale}resize(t,e){this.w=Math.max(1,t),this.h=Math.max(1,e);const[n,s,r,o]=this.box,[a,c,l,h]=this.outer;this.minScale=Math.max(.9*Math.min(this.w/(r-n),this.h/(o-s)),this.w/(l-a),this.h/(h-c)),this.scale=gs(this.scale,this.minScale,uo),this.keepInside()}fit([t,e,n,s],r){const o=Math.max(1,this.w-r.left-r.right),a=Math.max(1,this.h-r.top-r.bottom);this.scale=gs(Math.min(o/Math.max(1,n-t),a/Math.max(1,s-e)),this.minScale,uo),this.cx=(t+n)/2+(r.right-r.left)/2/this.scale,this.cz=(e+s)/2+(r.bottom-r.top)/2/this.scale,this.keepInside()}centre(t,e,n=this.scale){this.scale=gs(n,this.minScale,uo),this.cx=t,this.cz=e,this.keepInside()}pan(t,e){this.cx-=t/this.scale,this.cz-=e/this.scale,this.keepInside()}zoom(t,e,n){const s=this.scale;this.scale=gs(s*n,this.minScale,uo),this.cx+=(t-this.w/2)*(1/s-1/this.scale),this.cz+=(e-this.h/2)*(1/s-1/this.scale),this.keepInside()}keepInside(){const[t,e,n,s]=this.outer,r=this.w/2/this.scale,o=this.h/2/this.scale;this.cx=gs(this.cx,t+r,n-r),this.cz=gs(this.cz,e+o,s-o)}}function IM(i,t,e,n,s){const r=[...e],o=[];for(const a of i){const{x:c,y:l,w:h}=a,d=[[c+7,l],[c-7-h,l],[c-h/2,l+7+t/2],[c-h/2,l-7-t/2]];for(const[u,f]of d){const m={x:u-2,y:f-t/2,w:h+4,h:t};if(!(m.x<4||m.y<4||m.x+m.w>n-4||m.y+m.h>s-4)&&!r.some(v=>zM(m,v))){r.push(m),o.push({label:a,x:u,y:f});break}}}return o}function zM(i,t){return i.x<t.x+t.w&&t.x<i.x+i.w&&i.y<t.y+t.h&&t.y<i.y+i.h}function gs(i,t,e){return t>e?(t+e)/2:Math.min(e,Math.max(t,i))}const Na=["ischia","capri","napoli","procida","sorrento","vesuvio","faraglioni","sangineto","paola","scalea","isola_dino","isola_cirella","cetraro","diamante","buggerru","pan_di_zucchero","cala_domestica","capo_pecora","masua"],uu=8,UM=300;class FM{root;canvas;scaleBar;controls;routeButtons=new Map;index;route;land;shore;view;surroundings=null;surroundingsAsked=!1;legHit=[];boat={x:0,z:0,heading:0};current=null;pointers=new Map;travelled=0;pinched=!1;lastTap={time:-1/0,x:0,y:0};moved=!1;frame=0;onSelectLeg=null;constructor(t,e,n,s){this.index=t,this.route=e,this.shore=n,this.land=s;const[r,o,a,c]=er(t.outer),l=3*t.outer.step;this.view=new DM(er(n.shore.meta),[r+l,o+l,a-l,c-l]),this.root=document.createElement("div"),this.root.id="bigmap",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","Carta nautica"),this.root.innerHTML=`
      <canvas></canvas>
      <div class="legend"><b>N ↑</b><span></span></div>
      <button type="button" class="close" aria-label="Chiudi la carta">${fo("M5 5l14 14M19 5L5 19")}</button>
      <div class="tools">
        <button type="button" aria-label="Avvicina">${fo("M5 12h14M12 5v14")}</button>
        <button type="button" aria-label="Allontana">${fo("M5 12h14")}</button>
        <button type="button" aria-label="Centra sulla barca">${fo("M12 2v4M12 18v4M2 12h4M18 12h4M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12")}</button>
      </div>
      <div class="routes" role="group" aria-label="Destinazione"></div>`,this.canvas=this.root.querySelector("canvas"),this.scaleBar=this.root.querySelector(".legend span");const h=this.root.querySelector(".routes");for(const[v,g]of Object.entries(e.legs)){const p=document.createElement("button");p.type="button";const _=document.createElement("small");_.textContent=`${Math.round(NM(g)/1e3)} km`,p.append(_s(v),_),p.addEventListener("click",()=>{this.select(v),this.showRoute()}),this.routeButtons.set(v,p),h.append(p)}document.body.append(this.root),this.controls=[...this.root.querySelectorAll(".legend, .close, .tools, .routes")];const[d,u,f]=this.root.querySelectorAll(".tools button");d.addEventListener("click",()=>this.zoom(innerWidth/2,innerHeight/2,1.6)),u.addEventListener("click",()=>this.zoom(innerWidth/2,innerHeight/2,1/1.6)),f.addEventListener("click",()=>{this.moved=!0,this.view.centre(this.boat.x,this.boat.z,Math.max(this.view.scale,.05)),this.redraw()}),this.root.querySelector(".close").addEventListener("click",()=>this.close()),this.root.addEventListener("keydown",v=>{(v.code==="Space"||v.code==="Enter")&&v.stopPropagation()}),this.canvas.addEventListener("pointerdown",v=>this.down(v)),this.canvas.addEventListener("pointermove",v=>this.move(v)),this.canvas.addEventListener("pointerup",v=>this.up(v));const m=v=>{this.pointers.delete(v.pointerId)&&(this.travelled=1/0)};this.canvas.addEventListener("pointercancel",m),this.canvas.addEventListener("lostpointercapture",m),this.canvas.addEventListener("contextmenu",v=>v.preventDefault()),this.canvas.addEventListener("wheel",v=>{v.preventDefault(),this.zoom(v.clientX,v.clientY,Math.exp(-v.deltaY*(v.deltaMode===1?.05:.0016)))},{passive:!1}),window.addEventListener("resize",()=>{this.open&&(this.moved?this.view.resize(innerWidth,innerHeight):this.frameView(),this.redraw())})}get open(){return!this.root.hidden}show(t,e,n,s){this.boat={x:t,z:e,heading:n},this.root.hidden=!1,this.pointers.clear(),this.mark(s),this.loadSurroundings(),this.moved=!1,this.frameView(),this.draw()}close(){this.root.hidden=!0,this.pointers.clear(),document.querySelector("canvas")?.focus({preventScroll:!0})}toggle(t,e,n,s){this.open?this.close():this.show(t,e,n,s)}refresh(t,e,n,s){this.open&&(this.boat={x:t,z:e,heading:n},this.mark(s),this.redraw())}loadSurroundings(){this.surroundingsAsked||(this.surroundingsAsked=!0,Is.load(this.index.outer).then(({meta:t,data:e})=>{const n=new ImageData(t.nx,t.nz);for(let r=0;r<e.length;r++){const o=e[r]>0;n.data.set(o?[208,188,150,255]:[36,84,132,255],r*4)}const s=document.createElement("canvas");s.width=t.nx,s.height=t.nz,s.getContext("2d").putImageData(n,0,0),this.surroundings=s,this.open&&this.redraw()}).catch(()=>{this.surroundingsAsked=!1}))}frameView(){this.view.resize(innerWidth,innerHeight),innerWidth<=640||innerHeight<=500?this.showRoute():this.view.fit(er(this.shore.shore.meta),this.insets())}showRoute(){const t=this.current&&this.route.legs[this.current]||Object.values(this.route.legs)[0],e=[this.boat.x,...t.map(s=>s[0])],n=[this.boat.z,...t.map(s=>s[1])];this.view.fit([Math.min(...e),Math.min(...n),Math.max(...e),Math.max(...n)],this.insets()),this.redraw()}insets(){const[t,e,n,s]=this.controls.map(o=>o.getBoundingClientRect()),r=innerHeight>innerWidth;return{top:r?e.bottom+16:24,right:innerWidth-n.left+12,bottom:innerHeight-s.top+16,left:r?t.left+12:t.right+12}}mark(t){this.current=t;for(const[e,n]of this.routeButtons)n.setAttribute("aria-pressed",String(e===t))}select(t){this.mark(t),this.onSelectLeg?.(t),this.redraw()}zoom(t,e,n){this.moved=!0,this.view.zoom(t,e,n),this.redraw()}redraw(){this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.open&&this.draw()}))}draw(){const t=Math.min(2,devicePixelRatio||1),e=innerWidth,n=innerHeight,s=Math.round(e*t),r=Math.round(n*t);(this.canvas.width!==s||this.canvas.height!==r)&&(this.canvas.width=s,this.canvas.height=r);const o=this.canvas.getContext("2d");o.setTransform(t,0,0,t,0,0);const{view:a}=this;o.fillStyle="#0b1b2b",o.fillRect(0,0,e,n),o.imageSmoothingEnabled=!0;const c=(_,[y,M,w,E])=>o.drawImage(_,a.x(y),a.y(M),(w-y)*a.scale,(E-M)*a.scale);this.surroundings&&c(this.surroundings,er(this.index.outer)),c(this.land,er(this.shore.shore.meta)),this.legHit=[];const l=[],h=Object.entries(this.route.legs).sort(([_],[y])=>+(_===this.current)-+(y===this.current));o.lineJoin=o.lineCap="round";for(const[_,y]of h){const M=_===this.current,w=y.map(([C,x])=>[a.x(C),a.y(x)]);o.beginPath(),w.forEach(([C,x],b)=>b?o.lineTo(C,x):o.moveTo(C,x)),o.strokeStyle="#06142370",o.lineWidth=M?7:4.5,o.stroke(),o.strokeStyle=M?"#ffd24a":"#ffffffd0",o.lineWidth=M?4:2,o.stroke();const[E,A]=w[w.length-1];o.beginPath(),o.arc(E,A,7,0,Math.PI*2),o.fillStyle=M?"#ffd24a":"#ffffff",o.fill(),o.strokeStyle="#061423b0",o.lineWidth=1.5,o.stroke(),l.push({x:E-8,y:A-8,w:16,h:16}),this.legHit.push({key:_,points:w})}const d=_=>(Na.indexOf(_)+Na.length+1)%(Na.length+1);o.font="600 13px system-ui, sans-serif",o.textAlign="left",o.textBaseline="middle";const u=Object.entries(this.index.landmarks).map(([_,y])=>({key:_,name:y.name,x:a.x(y.x),y:a.y(y.z),w:o.measureText(y.name).width})).filter(_=>_.x>0&&_.y>0&&_.x<e&&_.y<n).sort((_,y)=>d(_.key)-d(y.key));o.fillStyle="#ffffff",o.strokeStyle="#061423b0",o.lineWidth=1.5;for(const _ of u)o.beginPath(),o.arc(_.x,_.y,3.5,0,Math.PI*2),o.fill(),o.stroke();const f=a.x(this.boat.x),m=a.y(this.boat.z),g=[...this.controls.map(_=>{const y=_.getBoundingClientRect();return{x:y.left,y:y.top,w:y.width,h:y.height}}),...l,{x:f-11,y:m-11,w:22,h:22}];o.strokeStyle="#061423d0",o.lineWidth=3.5;for(const{label:_,x:y,y:M}of IM(u,18,g,e,n))o.strokeText(_.name,y,M),o.fillText(_.name,y,M);o.save(),o.translate(f,m),o.rotate(this.boat.heading),o.beginPath(),o.moveTo(0,-12),o.lineTo(8,10),o.lineTo(0,6),o.lineTo(-8,10),o.closePath(),o.fillStyle="#ff4a3a",o.fill(),o.strokeStyle="#ffffff",o.lineWidth=1.5,o.stroke(),o.restore();const p=[1e4,5e3,2e3,1e3,500,200].find(_=>_*a.scale<=90)??200;this.scaleBar.textContent=p>=1e3?`${p/1e3} km`:`${p} m`,this.scaleBar.style.width=`${p*a.scale}px`}down(t){t.button!==0||this.pointers.size===2||(this.pointers.size?this.pinched=!0:(this.travelled=0,this.pinched=!1),this.canvas.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))}move(t){const e=this.pointers.get(t.pointerId);if(!e)return;const n=t.clientX-e.x,s=t.clientY-e.y;this.travelled+=Math.hypot(n,s);const r=[...this.pointers].find(([o])=>o!==t.pointerId)?.[1];if(r){const o=Math.max(20,Math.hypot(e.x-r.x,e.y-r.y)),a=Math.max(20,Math.hypot(t.clientX-r.x,t.clientY-r.y));this.view.pan(n/2,s/2),this.zoom((t.clientX+r.x)/2,(t.clientY+r.y)/2,a/o)}else this.travelled>uu&&(this.moved=!0,this.view.pan(n,s),this.redraw());e.x=t.clientX,e.y=t.clientY}up(t){if(!this.pointers.delete(t.pointerId)||this.pointers.size||this.pinched||this.travelled>uu)return;const{clientX:e,clientY:n,timeStamp:s}=t,r=this.lastTap;if(s-r.time<UM&&Math.hypot(e-r.x,n-r.y)<30){this.lastTap={time:-1/0,x:e,y:n},this.zoom(e,n,2);return}this.lastTap={time:s,x:e,y:n};const o=this.legAt(e,n,t.pointerType==="mouse"?14:26);o&&o!==this.current&&this.select(o)}legAt(t,e,n){let s=null;for(const r of this.legHit)for(let o=0;o<r.points.length-1;o++){const a=kM(t,e,r.points[o],r.points[o+1]);a<n&&(n=a,s=r.key)}return s}}function fo(i){return`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${i}"/></svg>`}function er(i){return[i.x0,i.z0,i.x0+i.nx*i.step,i.z0+i.nz*i.step]}function NM(i){let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);return t}function kM(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r||1,a=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o));return Math.hypot(i-(e[0]+a*s),t-(e[1]+a*r))}const po=document.getElementById("loading"),zo=document.getElementById("progress");zo.dataset.started="true";zo.textContent="Preparo la scena";loadingProgress(100);function Bd(i){console.error(i),zo.hidden=!0,document.getElementById("failure").textContent=`Impossibile avviare il gioco. Controlla che WebGL 2 e l’accelerazione hardware siano attivi. (${i instanceof Error?i.message.slice(0,160):"errore sconosciuto"})`,document.getElementById("retry").hidden=!1}function OM(){document.getElementById("settings").hidden=!1,po.classList.add("ready"),po.setAttribute("aria-hidden","true"),matchMedia("(prefers-reduced-motion: reduce)").matches?po.remove():window.setTimeout(()=>po.remove(),350)}const BM=25,Hd=`storm-passage.position.${lr.key}`;function HM(){try{const i=localStorage.getItem(Hd);if(!i)return null;const t=JSON.parse(i);return[t.x,t.z,t.heading].every(Number.isFinite)?t:null}catch{return null}}function VM(i,t,e){try{localStorage.setItem(Hd,JSON.stringify({x:Math.round(i*10)/10,z:Math.round(t*10)/10,heading:Math.round(e*1e3)/1e3}))}catch{}}async function GM(){const i=document.querySelector("canvas"),t=new zv({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance"}),e=matchMedia("(pointer:coarse)").matches,n=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),s=new URLSearchParams(location.search),r=n2(),o=P2().catch(O=>(console.warn("Geographic data unavailable, open sea only.",O),null)),a=new Fv,c=i2(await r),l=Number(s.get("haze"));c.uHaze.value=l>0?l:1;const h=new N_(c,l>0?l:null),d=k_(s);h.set(d.preset,d.time,!0);const u=document.getElementById("weather"),f=document.getElementById("time");for(const[O,Q]of Object.entries(Zn)){const ht=document.createElement("option");ht.value=O,ht.textContent=Q.name,u.append(ht)}for(const[O,Q]of Object.entries(zs)){const ht=document.createElement("option");ht.value=O,ht.textContent=Q.name,f.append(ht)}u.value=h.preset,f.value=h.time;const m=document.getElementById("weather-detail");m.textContent=Zn[h.preset].description,document.getElementById("fullscreen-button").addEventListener("click",ld);const v=document.getElementById("zone");for(const O of xs)v.add(new Option(O.name,O.key,!1,O===lr));v.value=lr.key,v.addEventListener("change",()=>w2(v.value)),document.getElementById("port-name").textContent=lr.port;const g=()=>{for(const O of u.options)O.disabled=!Td(O.value,f.value)};g(),h.preset===Qs&&(h.set("thunder",h.time,!0),u.value="thunder");let p=Id(),_=-1,y=!1;const M=document.getElementById("notice"),w=()=>{p.phase==="off"&&(p=B_(),_=-1,y=!1,u.disabled=!0,f.disabled=!0,M?.classList.add("warning"),ue("APOCALISSE TRA 30",0))},E=()=>{if(g(),u.value===Qs){w();return}u.value=Ad(u.value,f.value),h.set(u.value,f.value),jh(h.preset,h.time),m.textContent=Zn[h.preset].description,ue(`${Zn[h.preset].name} · ${zs[h.time].name}`)};u.addEventListener("change",E),f.addEventListener("change",E),d.preset===Qs&&w();const A=new u2(t,c,n,e),C=new Zx(c,n,e),x=new mx,b=Bx(c),R=new yx(c,e),F=!matchMedia("(prefers-reduced-motion: reduce)").matches&&s.get("lightning")!=="off",B=crypto.getRandomValues(new Uint32Array(1))[0],H=new Ov(c,F,B^608135816),V=new y2(A.sea.rogue,B,x2(s)),Y=new m2,X=new p2(t,c,n,e),ot=new M2(i,Y,a,H,V.enabled),rt=new Tc,Ct=Vv(c),Kt=Bv(c,e);rt.add(A.mesh,b.group,R.group,H.mesh,Kt);const he=O=>{h.update(O),A.sea.weather=h.current.sea,Kt.visible=h.rain,H.allowed=h.lightning,X.exposure=h.current.exposure,a.wind=.25+.75*h.current.sea,a.rainLevel=h.rain?1:0};he(0);const Ot=await o;let $t=null,q=null,J=null,vt=null,zt=null;const _t=new $2;let qt=null,ge=null,D=null,_e=null,Gt=null,Bt=null,Mt=null,ne=null,ut=null,Nt=null,Pe=null;const Ce=[];let P,S=null,k=!1;if(Ot?.rock&&(c.uRock.value.fromArray(Ot.rock),c.uCliff.value=1,c.uMacchia.value=Ot.macchia??0),Ot){$t=new N2(c,Ot,e);const O=new Tc;O.add(Ct,$t.far,A.farMesh),rt.add($t.near),P={scene:O,camera:new cn},[q,S]=await Promise.all([hl.load(Ot),Ot.route?Ki(Ot.route).catch(()=>null):null]),c.uShore.value=q.texture,c.uShoreRect.value.copy(q.rect);const Q=q;A.sea.shore=(Lt,bt)=>Q.sample(Lt,bt);const[ht,K,Et,ae,Xt]=await Promise.all([t_(Ot).catch(()=>null),e_(Ot).catch(()=>null),l_(Ot).catch(()=>null),k2(Ot).catch(()=>null),Ot.basin?Is.load(Ot.basin).catch(()=>null):null]);c.uCover.value=ae;const ee=Dh(c),te=Dh(c,!0),Rt=$t;if(J=new j2(Ot,Rt,ee,te,_t,{generated:s.get("generated")!=="off"}),rt.add(J.group),vt=new b_(Ot,Rt,te,_t,e),rt.add(vt.group),ge=new A_(Xt,q),ht){const Lt=(K?.moored??[]).filter(bt=>bt.kind||bt.len>=yd&&bt.len<Md);zt=new d_(ht,Lt,ee,_t,e),rt.add(zt.group)}if(K){const Lt=ge;for(const bt of K.moored){const Me=Math.sin(bt.h)*bt.len*.5,fe=-Math.cos(bt.h)*bt.len*.5;Lt.capsules.push({ax:bt.x-Me,az:bt.z-fe,bx:bt.x+Me,bz:bt.z+fe,r:1.7})}Bt=new c_(K.moored.filter(bt=>!bt.kind),Zs(c)),rt.add(Bt.group)}if(s.get("wildlife")!=="off"&&(Mt=new Z_(Zs(c),B^2654435769),Mt.onSighting=Lt=>ue(`${Lt}!`,3e3),rt.add(Mt.group)),Et){const Lt=Et;Ce.push({ready:()=>Rt.height(Lt.root[0],Lt.root[1])!==null,build:()=>{rt.add(u_(Lt,ee,(gt,ie)=>Rt.height(gt,ie)));const fe=bd(Lt,(gt,ie)=>Rt.height(gt,ie));qt=new S_(ee,{length:fe.L,width:fe.W,heading:fe.heading,at:(gt,ie)=>fe.at(gt,ie)},14,B^1540483477),rt.add(qt.group)}});const[bt,Me]=h_(Et);ge.capsules.push({ax:Et.root[0],az:Et.root[1],bx:bt,bz:Me,r:Et.deck_width_m/2+.6})}if(S&&q&&ge&&s.get("traffic")!=="off"){const Lt=q,bt=ge;ne=new gM(Zs(c),B^668265263);const Me=Ot.landmarks.harbour_entrance??{x:-60,z:318};ne.populate(mM({...S,legs:Object.fromEntries(Object.entries(S.legs).filter(([gt])=>Ot.traffic_legs?.includes(gt)??!0))},(gt,ie)=>Lt.shore.sample(gt,ie),{x:Me.x,z:Me.z}),0),rt.add(ne.group);const fe=[0,0];ut=new SM(ne,{bow:gt=>x.local(gt,0,2.64,-6.76),foredeck:gt=>x.local(gt,0,1.96,-4.6),depthAt:(gt,ie)=>Lt.depthAt(gt,ie),clearAt:(gt,ie)=>bt.distance(gt,ie),seaward:(gt,ie)=>{if(bt.gradient(gt,ie,fe),Math.hypot(fe[0],fe[1])<.5){const Ie=Lt.shore.sample(gt+40,ie)-Lt.shore.sample(gt-40,ie),Ye=Lt.shore.sample(gt,ie+40)-Lt.shore.sample(gt,ie-40),Be=Math.hypot(Ie,Ye)||1;return[Ie/Be,Ye/Be]}return[fe[0],fe[1]]}},Zs(c)),rt.add(ut.group)}if(s.get("danger")!=="off"&&(Nt=new LM(Zs(c),B^374761393),rt.add(Nt.group)),S&&Object.keys(S.legs).length){D=new R_(S,Ot),_e=new C_(S,ee),rt.add(_e.group),Gt=new P_(Ot,S,q);const Lt=D,bt=document.getElementById("destination");for(const Ht of Lt.legs){const Ie=document.createElement("option");Ie.value=Ht.key,Ie.textContent=_s(Ht.name),bt.append(Ie)}const Me=s.get("to");Me&&Lt.legs.some(Ht=>Ht.key===Me)&&Lt.select(Me),bt.value=Lt.leg.key,bt.addEventListener("change",()=>{Lt.select(bt.value),ue(`Destinazione: ${_s(Lt.leg.name)}`)}),document.getElementById("destination-row").hidden=!1;const fe=document.getElementById("autopilot"),gt=(Ht,Ie=!0)=>{Lt.autopilot=Ht,fe.checked=Ht,Ht&&(k=!1),Ie&&ue(Ht?"Pilota automatico attivo":"Pilota automatico disattivato")};fe.addEventListener("change",()=>gt(fe.checked)),window.addEventListener("keydown",Ht=>{Ht.code==="KeyP"&&!Ht.ctrlKey&&!Ht.metaKey&&!Ht.altKey&&!Ht.repeat&&gt(!Lt.autopilot)}),document.getElementById("autopilot-row").hidden=!1,s.get("autopilot")==="on"&&gt(!0,!1);const ie=new FM(Ot,S,q,Gt.map);Pe=ie,ie.onSelectLeg=Ht=>{Lt.select(wd(Ht)),bt.value=Lt.leg.key,ue(`Destinazione: ${_s(Lt.leg.name)}`)},Gt.onMapClick=()=>ie.toggle(x.position.x,x.position.z,x.heading,Lt.leg.name),window.addEventListener("keydown",Ht=>{Ht.ctrlKey||Ht.metaKey||Ht.altKey||Ht.repeat||(Ht.code==="KeyM"?ie.toggle(x.position.x,x.position.z,x.heading,Lt.leg.name):Ht.code==="Escape"&&ie.open&&ie.close())})}}else rt.add(Ct);let $=e?.72:1;function tt(){const O=Math.max(1,innerWidth),Q=Math.max(1,innerHeight),ht=Math.min(devicePixelRatio,Math.sqrt($*(e?131e4:253e4)/(O*Q)));X.resize(Math.round(O*ht),Math.round(Q*ht)),Y.resize(O/Q)}const j=s.get("risoluzione")!=="fissa",It=e?.26:.3;let ct=0,At=0,Pt=1,st=0;function mt(O,Q){if(!j||Q>250||document.hidden||_t.busy||(ct+=Q,++At<45))return;const ht=ct/At;ct=At=0;let K=$;if(ht>19.5)Pt=$*.95,st=O+3e4,K=Math.max(It,$*Math.max(.6,Math.pow(16.7/ht,1.1)));else if(ht<17.4&&$<1){const Et=O>st?1:Pt;K=Math.min(Et,$*1.12)}Math.abs(K-$)>.02&&($=K,A.setDetail(e&&$<.45),tt())}window.addEventListener("resize",tt),tt();const Ft=2.3;let at=Ft,dt=0;const Wt=S?.harbour_exit??[],z={x:-57,z:-9.12,heading:0};if(S?.spawn&&Wt.length>1){const[O,Q]=S.spawn,ht=Wt.find(([K,Et])=>Math.hypot(K-O,Et-Q)>2)??Wt[Wt.length-1];z.x=O,z.z=Q,z.heading=Math.atan2(ht[0]-O,-(ht[1]-Q)),k=!D?.autopilot,x.moor()}x.position.set(z.x,0,z.z),x.heading=z.heading;const nt=s.has("reset")?null:HM();nt&&(x.position.set(nt.x,0,nt.z),x.heading=nt.heading,k=!1);let lt=0,yt=0,et=!1,Z=-10,wt=-10,Vt=0,xe="",le=!1;const mn=[],Ne=document.getElementById("rescue"),yi=()=>{!ut||ut.active||k||(ut.call(x.position.x,x.position.z,x.fuelL<=0),ue(ut.state.zodiac?"Soccorsi chiamati: arriva un gommone":"Soccorsi chiamati: arriva la motovedetta",4e3),Vt=0)};Ne.addEventListener("click",yi),window.addEventListener("keydown",O=>{O.code==="KeyR"&&!O.ctrlKey&&!O.metaKey&&!O.altKey&&!O.repeat&&Vt>0&&yi()});const rn=document.getElementById("boost"),$i=document.getElementById("boost-detail"),ji=document.getElementById("hud-boost"),Os="storm-passage.boost";let bi=ur[0];if(rn)for(const O of ur){const Q=document.createElement("option");Q.value=O.key,Q.textContent=O.name,rn.append(Q)}const Zi=(O,Q=!0)=>{bi=O,x.setStage(O),rn&&(rn.value=O.key),$i&&($i.textContent=`${O.setupName} · ${O.blurb}`),ji&&(ji.textContent=O.badge,ji.hidden=!O.badge);try{localStorage.setItem(Os,O.key)}catch{}Q&&ue(`${O.name}: ${O.setupName}`)};rn?.addEventListener("change",()=>Zi(Zh(rn.value))),window.addEventListener("keydown",O=>{O.code==="KeyB"&&!O.ctrlKey&&!O.metaKey&&!O.altKey&&!O.repeat&&Zi(O_(bi))});{let O=null;try{O=localStorage.getItem(Os)}catch{}Zi(Zh(s.get("boost")??O),!1)}const Ji={thrust:0,turn:0},Bn={x:0,z:0,heading:0},Bs={x:0,z:0,nx:0,nz:-1},wi=document.getElementById("hud-cinema-row"),Hs=document.getElementById("hud-cinema");let Ar=0,Rr=!0;const Cr=O=>{const Q=A.sea.rogue,ht=x.heading+(O?-Math.PI/2:0);Q.nx=Math.sin(ht),Q.nz=-Math.cos(ht),Q.x=x.position.x,Q.z=x.position.z,Rr=O},Pr=()=>{c.uFade.value=0,c.uVortex.value=0,c.uSeaRise.value=0,A.sea.rise=0,H.frenzy=0,a.cinema=null,x.sinkM=0,x.capsizeRad=0,wi.hidden=!0},T=O=>{if(p.phase==="off")return;const Q=p.phase;p=H_(p,O);const ht=p.phase;if(ht==="countdown"){const K=V_(p);K!==_&&(_=K,ue(K>10?`APOCALISSE TRA ${K}`:`APOCALISSE TRA ${K} · TORNA A RIVA`,0)),K<=10&&!y&&(y=!0,h.set(Qs,h.time)),a.wind=Math.max(a.wind,.6+.4*(1-K/To)),wi.hidden=!1,Hs.textContent=`Apocalisse · conto alla rovescia ${K} s · N salta`;return}if(ht==="cinema"){if(Q!=="cinema"){Bn.x=x.position.x,Bn.z=x.position.z,Bn.heading=x.heading,x.moor(),D&&(D.autopilot=!1),M?.classList.remove("warning"),ue("",0),y||h.set(Qs,h.time);const Xt=A.sea.rogue;Object.assign(Bs,{x:Xt.x,z:Xt.z,nx:Xt.nx,nz:Xt.nz}),Cr(!0)}const K=G_(p.t);K.crestFromBeam!==Rr&&Cr(K.crestFromBeam),c.uVortex.value=K.vortex,c.uFade.value=K.fade,c.uSeaRise.value=K.surgeM,A.sea.rise=K.surgeM,H.frenzy=K.frenzy,H.allowed=!0,A.sea.weather=h.current.sea+K.sea,a.wind=K.wind,a.cinema={rumble:K.rumble,sub:K.sub};const Et=A.sea.rogue,ae=(x.position.x-Et.x)*Et.nx+(x.position.z-Et.z)*Et.nz;Et.distance=ae+K.crestDistanceM,Et.amplitude=K.crestAmplitudeM,Et.phase=at*.41,x.heading+=K.spinRadS*O,x.sinkM=K.sinkM,x.capsizeRad=K.capsizeRad,Y.cinematic(K.orbitRadS*O,K.tiltRad,K.rangeM),Y.shake=Math.max(Y.shake,K.shake),Y.fovTarget+=K.fovExtra,K.sinkM>.5&&at-Ar>.4&&(Ar=at,R.splash(x.position.x,x.position.z,x.position.y+K.sinkM,at,2.5+K.sinkM*.4,5)),wi.hidden=!1,Hs.textContent=`Apocalisse · ${K.index+1}/${Es.length} ${Es[K.index].title} · ${ki(p.t)} s · N salta`;return}if(ht==="respawn"){Q!=="respawn"&&(x.position.set(Bn.x,0,Bn.z),x.heading=Bn.heading,x.heaveVelocity=0,x.moor(),Pr(),Object.assign(A.sea.rogue,Bs),A.sea.rogue.amplitude=0,Y.cinematic(0,.093,18.65),h.set(lo,La,!0),u.value=lo,f.value=La,g(),jh(lo,La),m.textContent=Zn[lo].description,R.resetSurface(),ue("Ti risvegli dov’eri. È notte, il cielo è coperto e il mare ha dimenticato.",5e3)),c.uFade.value=1-Math.min(1,p.t/Ld);return}Pr(),u.disabled=!1,f.disabled=!1};window.addEventListener("keydown",O=>{O.code==="KeyN"&&!O.ctrlKey&&!O.metaKey&&!O.altKey&&!O.repeat&&(ut?.active?ut.skip():p=Jh(p))});let U=x.launch.phase,G=!1,W=!1;const N=O=>{const Q=x.launch,ht=x.knots;Q.phase!==U&&(U=Q.phase,Q.phase==="arming"?ue("Lancio armato: tieni premuto… rilascia per partire",2500):Q.phase==="ignite"?ue("ACCENSIONE",1500):Q.phase==="failed"?ue("Lancio fallito"+(Q.spin!==0?": testacoda":""),2e3):Q.phase==="liftoff"&&ue("Decollo",1200)),x.heat.overheated!==G&&(G=x.heat.overheated,ue(G?"Motori surriscaldati: riduci il gas":"Motori raffreddati",2500)),x.fuelL<=0!==W&&(W=x.fuelL<=0,W&&ue("Carburante finito: chiama i soccorsi o torna all’ormeggio",4e3));const K=Q.phase==="arming"?Math.min(1,Q.t/de.launchArmMinS):0,Et=Q.phase==="liftoff"?1-Q.t/de.liftoffMaxS:0;Y.fovTarget=x.plane*6*Math.min(1,ht/40)+(Q.phase==="ignite"?4:0)+Et*8-K*3,Y.shake=Math.max(K*.3,Q.phase==="ignite"?.7:0,Et*.9,x.slam*.4*x.plane,x.heat.overheated?.12:0),X.rush.value=Math.max(Et*.9,Q.phase==="ignite"?.4:0,.18*x.plane*Math.max(0,(ht-45)/25));const ae=x.plane*Math.min(1,Math.max(0,(ht-14)/26))*(x.stage.hull==="stock"?.35:1);R.rooster(x,at,O,Math.max(ae,Q.phase==="ignite"?.8:0,K*.5),x.stage.list.length)};V.update(0,x.position);for(let O=6;O>0;O--)A.sea.update(Ft-.6-O*.18,.18);for(let O=11;O>=0;O--){const Q=Ft-O*.05;A.sea.update(Q,.05),x.step(.05,A.sea,ot.helm),Y.update(x,A.sea,.05),R.update(x,A.sea,Y.camera.position,Q,.05)}function it(O){const Q=dt===0;Q||mt(O,O-dt);const ht=Q?1/60:Math.max(0,Math.min(.067,(O-dt)*.001));if(dt=O,Q||ot.needsDraw){const K=ot.paused?0:ht,Et=ot.encounters!==V.enabled;if(Q||K>0||Et){at+=K,c.uTime.value=at;const Xt=A.sea.rogue.amplitude>0;Et&&V.setEnabled(ot.encounters);const ee=!q||q.depthAt(x.position.x,x.position.z)>BM;if(he(K),V.update(at-Ft,x.position,ee,h.heavy),Et&&(Xt||A.sea.rogue.amplitude>0)&&R.resetSurface(),Q||K>0){A.sea.update(at,K);let te=ot.sample();if(p.phase==="cinema"&&(te={thrust:0,turn:0,launch:!1}),k&&te.thrust!==0&&(k=!1),D&&(D.update(x.position.x,x.position.z),D.autopilot))if(te.thrust!==0||te.turn!==0)D.autopilot=!1,document.getElementById("autopilot").checked=!1,ue("Pilota automatico disattivato: sei al timone");else{te=D.steer(x.position.x,x.position.z,x.heading,x.speed,Ji);const fe=D.posed(x.position.x,x.position.z,x.heading);fe&&!et&&ue(`Sei arrivato: ${_s(D.leg.name)}`,4e3),et=fe}x.waveHeightM=h.current.sea*h.current.sea*de.stormWaveHeightM*(1+.5*A.sea.surge),x.refuelling=k,ne&&(ne.update(at,K,A.sea,Y.camera.position.x,Y.camera.position.z,x.position.x,x.position.z,R),ge&&ne.solids(ge.dynamic));const Rt=ut?.active?ut.update(K,x.position.x,x.position.z,x.heading):null;xe=Rt?.text??"",Rt&&(ut.state.phase==="line"||ut.state.phase==="tow"||ut.state.phase==="release")&&(te={thrust:0,turn:0,launch:!1});let Lt=!1;const bt=Math.min(48,Math.max(1,Math.ceil(Math.abs(x.speed)*K/de.maxStepM)));for(let fe=0;fe<bt;fe++)if(x.step(K/bt,A.sea,te),k)x.position.x=z.x,x.position.z=z.z,x.heading=z.heading;else if(Rt?.hold){const gt=Rt.hold,ie=1-Math.exp(-K*3);x.position.x+=(gt.x-x.position.x)*ie,x.position.z+=(gt.z-x.position.z)*ie,x.heading+=(gt.heading-x.heading-Math.round((gt.heading-x.heading)/(2*Math.PI))*2*Math.PI)*ie,x.speed=gt.speed}else if(ge){const gt=ge.resolve(x,K/bt);if(gt.grounded&&(Lt=!0),gt.hit>.05&&ge.contact>.3||gt.grounded){const ie=gt.hit>.05&&ne?ne.touching(x.position.x,x.position.z,2.6):null;if(ie){const Ht=Math.abs(x.speed);at-wt>3&&(wt=at,x.damage=Math.min(1,x.damage+.03+.12*Math.min(1,Math.max(0,(Ht-1)/8))),ue(`Collisione: ${ie.spec.name.toLowerCase()}`,2e3))}else at-Z>4&&(Z=at,ue(gt.grounded?"Acqua bassa: in secca":"Urto allo scafo",1500))}}if(Nt&&K>0){const fe=q?q.depthAt(x.position.x,x.position.z):0,gt=Nt.update(at,K,x.position.x,x.position.z,x.heading,x.speed,x.damage,fe,A.sea,R,ot.encounters&&p.phase==="off"&&!ut?.active&&!k);gt.bite>0&&(x.damage=Math.min(1,x.damage+gt.bite),x.impact=Math.max(x.impact,1),ue(`Morso · danni ${Math.round(x.damage*100)}%`,1500)),gt.warn&&!le?(le=!0,M?.classList.add("warning"),ue(`PERICOLO · ${Nt.state.kind==="megalodon"?"UN MEGALODONTE TI DÀ LA CACCIA":"EMERGE UNA PIOVRA GIGANTE"} · SCAPPA!`,0)):!gt.warn&&le&&(le=!1,M?.classList.remove("warning"),ue("",0)),Nt.active?(Y.shake=Math.max(Y.shake,gt.shake),x.sinkM=gt.sinkM,x.capsizeRad=gt.capsizeRad,gt.held&&(x.speed*=Math.exp(-K*4),te={thrust:0,turn:0,launch:!1}),c.uFade.value=Math.max(c.uFade.value,gt.fade),a.cinema={rumble:gt.rumble,sub:gt.sub},Nt.state.phase==="eat"&&Y.cinematic(.3*K,.42,26),wi.hidden=!1,Hs.textContent=gt.text):!ut?.active&&p.phase==="off"&&(gt.text&&ue(gt.text,3e3),a.cinema&&(a.cinema=null),x.sinkM=0,x.capsizeRad=0,c.uFade.value>0&&gt.fade===0&&(c.uFade.value=0),wi.hidden=!0),gt.respawn&&(x.position.set(z.x,0,z.z),x.heading=z.heading,x.heaveVelocity=0,x.damage=0,x.fuelL=Ve[x.stage.hull].tankL,x.sinkM=0,x.capsizeRad=0,x.moor(),k=!0,D&&(D.autopilot=!1),Y.cinematic(0,.093,18.65),R.resetSurface(),ue(`${Nt.state.kind==="megalodon"?"Divorato dal megalodonte":"Preso dalla piovra"}. Ti risvegli all’ormeggio.`,6e3)),Nt.state.phase==="respawn"&&(c.uFade.value=gt.fade)}const Me=!k&&p.phase==="off"&&(x.fuelL<=0||Lt||ge!==null&&ge.contact>.25&&Math.abs(x.speed)<.4);Vt=Me?Vt+K:0,ut&&!ut.active&&Vt>=kn.distressS&&yi(),ut?.active?(ut.state.phase!=="leave"&&Y.cinematic(.16*K,.3,30),Ne.hidden=!1,Ne.disabled=!0,Ne.textContent=xe||"Soccorsi"):Me&&ut?(Ne.hidden=!1,Ne.disabled=!1,Ne.textContent=`Chiama i soccorsi${e?"":" (R)"} · automatico tra ${Math.ceil(kn.distressS-Vt)} s`):Ne.hidden=!0,N(K),T(K)}else x.followWave(A.sea);at-lt>2&&!k&&(lt=at,VM(x.position.x,x.position.z,x.heading)),b.update(x,at,t),s2(c,x),A.upload(t,x,at),c.uStorm.value=A.sea.surge}if(Y.update(x,A.sea,ht),$t?.update(Y.camera.position),J?.update(Y.camera.position),vt?.update(Y.camera.position),zt?.update(Y.camera.position),_t.run(Q?40:e?3:5),qt&&K>0&&qt.update(at,K),_e?.update(Y.camera.position,A.sea,at),Bt?.update(at,h.current.sea,Y.camera.position),Mt&&K>0){const Xt=q?q.depthAt(x.position.x,x.position.z):60;Mt.update(at,K,x.position.x,x.position.z,x.heading,Xt,A.sea,R)}Pe?.open&&D&&at-yt>.5&&(yt=at,Pe.refresh(x.position.x,x.position.z,x.heading,D.leg.name)),Gt?.update(x,D,at,ne?ne.blips(mn):mn);for(let Xt=Ce.length-1;Xt>=0;Xt--)Ce[Xt].ready()&&Ce.splice(Xt,1)[0].build();const ae=H.update(at-Ft,Y.camera.position,x.position,V.enabled);if(K>0&&(R.update(x,A.sea,Y.camera.position,at,K),a.update(at,x,A.sea.surge,ae,Y.camera,H.mesh.position,V,H.pressure)),C.render(t,Y.camera,V,H.reveal),P){const Xt=P.camera,ee=Y.camera;Xt.position.copy(ee.position),Xt.quaternion.copy(ee.quaternion),Xt.fov=ee.fov,Xt.aspect=ee.aspect,Xt.near=700,Xt.far=9e4,Xt.updateProjectionMatrix()}X.render(rt,Y.camera,K,P)}requestAnimationFrame(it)}Object.assign(window,{__sp:{terrain:$t,weather:h,world:c,vessel:x,camera:Y,scene:rt,farPass:P,renderer:t,shore:q,buildings:J,collider:ge,wildlife:Mt,bigMap:Pe,navigator:D,traffic:ne,rescue:ut,danger:Nt,callRescue:yi,hunt:O=>Nt?.start(O,x.position.x,x.position.z,x.heading),apocalypse:{get:()=>p,set:O=>p=O,start:w,skip:()=>p=Jh(p)}}}),zo.textContent="Preparo la costa";const ft=Y.camera.position,St=performance.now()+9e3;do $t?.update(ft),J?.update(ft),vt?.update(ft),zt?.update(ft),_t.run(25),await new Promise(O=>setTimeout(O,0));while(performance.now()<St&&(_t.busy||($t?.waiting??0)+(J?.waiting??0)+(vt?.waiting??0)>0));requestAnimationFrame(O=>{try{it(O),OM()}catch(Q){Bd(Q)}})}GM().catch(Bd);
