(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function Ms(i){return i.split("→")[1]?.trim()??i}function ki(i,t=1){return i.toFixed(t).replace(".",",")}const Vc="180",Wd=0,fl=1,Xd=2,fu=1,qd=2,Kn=3,vi=0,tn=1,ln=2,di=0,Ss=1,bo=2,pl=3,ml=4,Yd=5,Oi=100,Kd=101,$d=102,jd=103,Zd=104,Jd=200,Qd=201,tf=202,ef=203,Oa=204,Ba=205,nf=206,sf=207,rf=208,of=209,af=210,cf=211,lf=212,hf=213,uf=214,Ha=0,Va=1,Ga=2,As=3,Wa=4,Xa=5,qa=6,Ya=7,pu=0,df=1,ff=2,fi=0,pf=1,mf=2,gf=3,vf=4,xf=5,_f=6,Mf=7,mu=300,Rs=301,Cs=302,Ka=303,$a=304,Ao=306,Gi=1e3,ui=1001,ja=1002,un=1003,yf=1004,Lr=1005,Je=1006,No=1007,Qn=1008,sn=1009,gu=1010,vu=1011,fr=1012,Gc=1013,Wi=1014,An=1015,_i=1016,Wc=1017,Xc=1018,pr=1020,xu=35902,_u=35899,Mu=1021,yu=1022,Qe=1023,mr=1026,gr=1027,qc=1028,Yc=1029,bu=1030,Kc=1031,$c=1033,mo=33776,go=33777,vo=33778,xo=33779,Za=35840,Ja=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,vc=37821,xc=36492,_c=36494,Mc=36495,yc=36283,bc=36284,wc=36285,Sc=36286,bf=3200,wf=3201,Sf=0,Ef=1,hi="",xn="srgb",Ps="srgb-linear",wo="linear",ye="srgb",ts=7680,gl=519,Tf=512,Af=513,Rf=514,wu=515,Cf=516,Pf=517,Lf=518,Df=519,Ec=35044,If=35048,vl="300 es",Nn=2e3,So=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ko=Math.PI/180,Tc=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function zf(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const w=Math.sqrt(M),E=Math.atan2(w,p*y);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w}const _=a*y;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+v*_,g===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new L,xl=new hn;class jt{constructor(t,e,n,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],M=s[4],_=s[7],w=s[2],E=s[5],T=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*g+a*M+l*E,r[6]=o*p+a*_+l*T,r[1]=c*v+h*y+u*w,r[4]=c*g+h*M+u*E,r[7]=c*p+h*_+u*T,r[2]=f*v+d*y+m*w,r[5]=f*g+d*M+m*E,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ho=new jt;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){const i=vr("canvas");return i.style.display="block",i}const _l={};function xr(i){i in _l||(_l[i]=!0,console.warn(i))}function Ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ml=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nf(){const i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:wo,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const me=Nf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class kf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=vr("canvas")),es.width=t.width,es.height=t.height;const s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Of=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vo(s[o].image)):r.push(Vo(s[o]))}else r=Vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bf=0;const Go=new L;class Ye extends Ns{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=ui,s=ui,r=Je,o=Qn,a=Qe,l=sn,c=Ye.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=pi(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=mu;Ye.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(d+1)/2,w=(p+1)/2,E=(h+f)/4,T=(u+v)/4,R=(m+g)/4;return M>_&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=T/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hf extends Ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ye(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new jc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Hf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eu extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vf extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Ir.subVectors(this.max,Gs),ns.subVectors(t.a,Gs),is.subVectors(t.b,Gs),ss.subVectors(t.c,Gs),ni.subVectors(is,ns),ii.subVectors(ss,is),Ei.subVectors(ns,ss);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ei.z,Ei.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ei.z,0,-Ei.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ei.y,Ei.x,0];return!Wo(e,ns,is,ss,Ir)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,ns,is,ss,Ir))?!1:(zr.crossVectors(ni,ii),e=[zr.x,zr.y,zr.z],Wo(e,ns,is,ss,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vn=[new L,new L,new L,new L,new L,new L,new L,new L],yn=new L,Dr=new Yi,ns=new L,is=new L,ss=new L,ni=new L,ii=new L,Ei=new L,Gs=new L,Ir=new L,zr=new L,Ti=new L;function Wo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Gf=new Yi,Ws=new L,Xo=new L;class ks{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Xo)),this.expandByPoint(Ws.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Gn=new L,qo=new L,Ur=new L,si=new L,Yo=new L,Fr=new L,Ko=new L;class Tu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qo.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),si.copy(this.origin).sub(qo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ur),a=si.dot(this.direction),l=-si.dot(Ur),c=si.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qo).addScaledVector(Ur,f),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){Yo.subVectors(e,t),Fr.subVectors(n,t),Ko.crossVectors(Yo,Fr);let o=this.direction.dot(Ko),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);const l=a*this.direction.dot(Fr.crossVectors(si,Fr));if(l<0)return null;const c=a*this.direction.dot(Yo.cross(si));if(c<0||l+c>o)return null;const h=-a*si.dot(Ko);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,v,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ri.crossVectors(n,dn),ri.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ri.crossVectors(n,dn)),ri.normalize(),Nr.crossVectors(dn,ri),s[0]=ri.x,s[4]=Nr.x,s[8]=dn.x,s[1]=ri.y,s[5]=Nr.y,s[9]=dn.y,s[2]=ri.z,s[6]=Nr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],M=n[7],_=n[11],w=n[15],E=s[0],T=s[4],R=s[8],x=s[12],b=s[1],C=s[5],D=s[9],U=s[13],O=s[2],H=s[6],V=s[10],W=s[14],G=s[3],et=s[7],it=s[11],At=s[15];return r[0]=o*E+a*b+l*O+c*G,r[4]=o*T+a*C+l*H+c*et,r[8]=o*R+a*D+l*V+c*it,r[12]=o*x+a*U+l*W+c*At,r[1]=h*E+u*b+f*O+d*G,r[5]=h*T+u*C+f*H+d*et,r[9]=h*R+u*D+f*V+d*it,r[13]=h*x+u*U+f*W+d*At,r[2]=m*E+v*b+g*O+p*G,r[6]=m*T+v*C+g*H+p*et,r[10]=m*R+v*D+g*V+p*it,r[14]=m*x+v*U+g*W+p*At,r[3]=y*E+M*b+_*O+w*G,r[7]=y*T+M*C+_*H+w*et,r[11]=y*R+M*D+_*V+w*it,r[15]=y*x+M*U+_*W+w*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=u*g*c-v*f*c+v*l*d-a*g*d-u*l*p+a*f*p,M=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*v*c-m*u*c+m*a*d-o*v*d-h*a*p+o*u*p,w=m*u*l-h*v*l-m*a*f+o*v*f+h*a*g-o*u*g,E=e*y+n*M+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=y*T,t[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,t[4]=M*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=_*T,t[9]=(m*u*r-h*v*r-m*n*d+e*v*d+h*n*p-e*u*p)*T,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=w*T,t[13]=(h*v*s-m*u*s+m*n*f-e*v*f-h*n*g+e*u*g)*T,t[14]=(m*a*s-o*v*s-m*n*l+e*v*l+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,y=l*c,M=l*h,_=l*u,w=n.x,E=n.y,T=n.z;return s[0]=(1-(v+p))*w,s[1]=(d+_)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+M)*T,s[9]=(g-y)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=rs.set(s[0],s[1],s[2]).length();const o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const c=1/r,h=1/o,u=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Nn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===So)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Nn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===So)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rs=new L,bn=new ge,Wf=new L(0,0,0),Xf=new L(1,1,1),ri=new L,Nr=new L,dn=new L,bl=new ge,wl=new hn;class qe{constructor(t=0,e=0,n=0,s=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qf=0;const Sl=new L,os=new hn,Wn=new ge,kr=new L,Xs=new L,Yf=new L,Kf=new hn,El=new L(1,0,0),Tl=new L(0,1,0),Al=new L(0,0,1),Rl={type:"added"},$f={type:"removed"},as={type:"childadded",child:null},$o={type:"childremoved",child:null};class en extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new L,e=new qe,n=new hn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Xs,kr,this.up):Wn.lookAt(kr,Xs,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Wn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new L,Xn=new L,jo=new L,qn=new L,cs=new L,ls=new L,Cl=new L,Zo=new L,Jo=new L,Qo=new L,ta=new Ee,ea=new Ee,na=new Ee;class Tn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Xn.subVectors(n,e),jo.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(Xn),l=wn.dot(jo),c=Xn.dot(Xn),h=Xn.dot(jo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ta.setScalar(0),ea.setScalar(0),na.setScalar(0),ta.fromBufferAttribute(t,e),ea.fromBufferAttribute(t,n),na.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ta,r.x),o.addScaledVector(ea,r.y),o.addScaledVector(na,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Xn.subVectors(t,e),wn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),wn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;cs.subVectors(s,n),ls.subVectors(r,n),Zo.subVectors(t,n);const l=cs.dot(Zo),c=ls.dot(Zo);if(l<=0&&c<=0)return e.copy(n);Jo.subVectors(t,s);const h=cs.dot(Jo),u=ls.dot(Jo);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(cs,o);Qo.subVectors(t,r);const d=cs.dot(Qo),m=ls.dot(Qo);if(m>=0&&d<=m)return e.copy(r);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ls,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Cl.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Cl,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=zf(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ia(o,r,t+1/3),this.g=ia(o,r,t),this.b=ia(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return me.workingToColorSpace(Xe.copy(this),t),Math.round(se(Xe.r*255,0,255))*65536+Math.round(se(Xe.g*255,0,255))*256+Math.round(se(Xe.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=xn){me.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Or);const n=Oo(oi.h,Or.h,e),s=Oo(oi.s,Or.s,e),r=Oo(oi.l,Or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new pe;pe.NAMES=Ru;let jf=0;class wr extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Ss,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Cu extends wr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new L,Br=new kt;let Zf=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ec,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ec&&(t.usage=this.usage),t}}class Pu extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zc extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Jf=0;const gn=new ge,sa=new en,hs=new L,fn=new Yi,qs=new Yi,He=new L;class Re extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?Zc:Pu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return sa.lookAt(t),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(fn.min,qs.min),fn.expandByPoint(He),He.addVectors(fn.max,qs.max),fn.expandByPoint(He)):(fn.expandByPoint(qs.min),fn.expandByPoint(qs.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),He.add(hs)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;const c=new L,h=new L,u=new L,f=new kt,d=new kt,m=new kt,v=new L,g=new L;function p(R,x,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,x),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[R].add(v),a[x].add(v),a[b].add(v),l[R].add(g),l[x].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,x=y.length;R<x;++R){const b=y[R],C=b.start,D=b.count;for(let U=C,O=C+D;U<O;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new L,_=new L,w=new L,E=new L;function T(R){w.fromBufferAttribute(s,R),E.copy(w);const x=a[R];M.copy(x),M.sub(w.multiplyScalar(w.dot(x))).normalize(),_.crossVectors(E,x);const C=_.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,x=y.length;R<x;++R){const b=y[R],C=b.start,D=b.count;for(let U=C,O=C+D;U<O;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new ge,Ai=new Tu,Hr=new ks,Ll=new L,Vr=new L,Gr=new L,Wr=new L,ra=new L,Xr=new L,Dl=new L,qr=new L;class Kt extends en{constructor(t=new Re,e=new Cu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ra.fromBufferAttribute(u,t),o?Xr.addScaledVector(ra,h):Xr.addScaledVector(ra.sub(e),h))}e.add(Xr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Hr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Hr,Ll)===null||Ai.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,w=M;_<w;_+=3){const E=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);s=Yr(this,p,t,n,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=Yr(this,o,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,w=M;_<w;_+=3){const E=_,T=_+1,R=_+2;s=Yr(this,p,t,n,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=g,M=g+1,_=g+2;s=Yr(this,o,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Qf(i,t,e,n,s,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vi,a),l===null)return null;qr.copy(a),qr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(qr);return c<e.near||c>e.far?null:{distance:c,point:qr.clone(),object:i}}function Yr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Vr),i.getVertexPosition(l,Gr),i.getVertexPosition(c,Wr);const h=Qf(i,t,e,n,Vr,Gr,Wr,Dl);if(h){const u=new L;Tn.getBarycoord(Dl,Vr,Gr,Wr,u),s&&(h.uv=Tn.getInterpolatedAttribute(s,a,l,c,u,new kt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,l,c,u,new kt)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Tn.getNormal(Vr,Gr,Wr,f.normal),h.face=f,h.barycoord=u}return h}class Ki extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function m(v,g,p,y,M,_,w,E,T,R,x){const b=_/T,C=w/R,D=_/2,U=w/2,O=E/2,H=T+1,V=R+1;let W=0,G=0;const et=new L;for(let it=0;it<V;it++){const At=it*C-U;for(let qt=0;qt<H;qt++){const he=qt*b-D;et[v]=he*y,et[g]=At*M,et[p]=O,c.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[p]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(qt/T),u.push(1-it/R),W+=1}}for(let it=0;it<R;it++)for(let At=0;At<T;At++){const qt=f+At+H*it,he=f+At+H*(it+1),Ot=f+(At+1)+H*(it+1),$t=f+(At+1)+H*it;l.push(qt,he,$t),l.push(he,Ot,$t),G+=6}a.addGroup(d,G,x),d+=G,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function tp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const ep={clone:Ls,merge:je};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends wr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jc extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new L,Il=new kt,zl=new kt;class cn extends Jc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Il,zl),e.subVectors(zl,Il)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ko*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const us=-90,ds=1;class sp extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(us,ds,t,e);s.layers=this.layers,this.add(s);const r=new cn(us,ds,t,e);r.layers=this.layers,this.add(r);const o=new cn(us,ds,t,e);o.layers=this.layers,this.add(o);const a=new cn(us,ds,t,e);a.layers=this.layers,this.add(a);const l=new cn(us,ds,t,e);l.layers=this.layers,this.add(l);const c=new cn(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Du extends Ye{constructor(t=[],e=Rs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rp extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Du(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:di});r.uniforms.tEquirect.value=e;const o=new Kt(s,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Je),new sp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ae extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const op={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(op)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ac extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ap{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ec,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new L;class ys{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ys(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Sr extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=un,h=un,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rc extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const fs=new ge,Ul=new ge,Kr=[],Fl=new Yi,cp=new ge,Ys=new Kt,Ks=new ks;class Iu extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Fl.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(Fl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Ks.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Ul.multiplyMatrices(n,fs),Ys.matrixWorld=Ul,Ys.raycast(t,Kr);for(let o=0,a=Kr.length;o<a;o++){const l=Kr[o];l.instanceId=r,l.object=this,e.push(l)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,qc,An));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const aa=new L,lp=new L,hp=new jt;class Fi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=aa.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hp.getNormalMatrix(t),s=this.coplanarPoint(aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new ks,up=new kt(.5,.5),$r=new L;class zu{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-m,w-y).normalize(),s[1].setComponents(c+o,d+h,p+m,w+y).normalize(),s[2].setComponents(c+a,d+u,p+v,w+M).normalize(),s[3].setComponents(c-a,d-u,p-v,w-M).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,w-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,w-_).normalize(),e===Nn)s[5].setComponents(c+l,d+f,p+g,w+_).normalize();else if(e===So)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=up.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dp extends wr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nl=new ge,Cc=new Tu,jr=new ks,Zr=new L;class fp extends en{constructor(t=new Re,e=new dp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;Nl.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(Nl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=c.getX(m);Zr.fromBufferAttribute(u,g),kl(Zr,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Zr.fromBufferAttribute(u,m),kl(Zr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kl(i,t,e,n,s,r,o){const a=Cc.distanceSqToPoint(i);if(a<e){const l=new L;Cc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Qc extends Ye{constructor(t,e,n=Wi,s,r,o,a=un,l=un,c,h=mr,u=1){if(h!==mr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Uu extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tl extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function y(){const _=new L,w=new L;let E=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const x=[],b=R/r,C=b*(e-t)+t;for(let D=0;D<=s;D++){const U=D/s,O=U*l+a,H=Math.sin(O),V=Math.cos(O);w.x=C*H,w.y=-b*n+g,w.z=C*V,u.push(w.x,w.y,w.z),_.set(H,T,V).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-b),x.push(m++)}v.push(x)}for(let R=0;R<s;R++)for(let x=0;x<r;x++){const b=v[x][R],C=v[x+1][R],D=v[x+1][R+1],U=v[x][R+1];(t>0||x!==0)&&(h.push(b,C,U),E+=3),(e>0||x!==r-1)&&(h.push(C,D,U),E+=3)}c.addGroup(p,E,0),p+=E}function M(_){const w=m,E=new kt,T=new L;let R=0;const x=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;const C=m;for(let D=0;D<=s;D++){const O=D/s*l+a,H=Math.cos(O),V=Math.sin(O);T.x=x*V,T.y=g*b,T.z=x*H,u.push(T.x,T.y,T.z),f.push(0,b,0),E.x=H*.5+.5,E.y=V*.5*b+.5,d.push(E.x,E.y),m++}for(let D=0;D<s;D++){const U=w+D,O=C+D;_===!0?h.push(O,O+1,U):h.push(O+1,O,U),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,l=new ge;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fu extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class pp extends Fu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Jr=new L,ca=new el,la=new el,ha=new el;class Nu extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ca.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),la.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),ha.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),la.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ha.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ca.calc(l),la.calc(l),ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ol(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function mp(i,t){const e=1-i;return e*e*t}function gp(i,t){return 2*(1-i)*i*t}function vp(i,t){return i*i*t}function ar(i,t,e,n){return mp(i,t)+gp(i,e)+vp(i,n)}function xp(i,t){const e=1-i;return e*e*e*t}function _p(i,t){const e=1-i;return 3*e*e*i*t}function Mp(i,t){return 3*(1-i)*i*i*t}function yp(i,t){return i*i*i*t}function cr(i,t,e,n,s){return xp(i,t)+_p(i,e)+Mp(i,n)+yp(i,s)}class bp extends ei{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(t,s.x,r.x,o.x,a.x),cr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wp extends ei{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(t,s.x,r.x,o.x,a.x),cr(t,s.y,r.y,o.y,a.y),cr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sp extends ei{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ep extends ei{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tp extends ei{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends ei{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y),ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ap extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ol(a,l.x,c.x,h.x,u.x),Ol(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var Rp=Object.freeze({__proto__:null,ArcCurve:pp,CatmullRomCurve3:Nu,CubicBezierCurve:bp,CubicBezierCurve3:wp,EllipseCurve:Fu,LineCurve:Sp,LineCurve3:Ep,QuadraticBezierCurve:Tp,QuadraticBezierCurve3:ku,SplineCurve:Ap});function Cp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ou(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=zp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return _r(r,o,e,a,l,c,0),o}function Ou(i,t,e,n,s){let r;if(s===Xp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bl(o/n|0,i[o],i[o+1],r);return r&&Ds(r,r.next)&&(yr(r),r=r.next),r}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||De(e.prev,e,e.next)===0)){if(yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Op(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Lp(i,n,s,r):Pp(i)){t.push(l.i,i.i,c.i),yr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dp(Xi(i),t),_r(i,t,e,n,s,r,2)):o===2&&Ip(i,t,e,n,s,r):_r(Xi(i),t,e,n,s,r,1);break}}}function Pp(i){const t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ir(s,a,r,l,o,c,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),p=Pc(d,m,t,e,n),y=Pc(v,g,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&ir(a,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&ir(a,h,l,u,c,f,_.x,_.y)&&De(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&ir(a,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&ir(a,h,l,u,c,f,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Dp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ds(n,s)&&Hu(n,e,e.next,s)&&Mr(n,s)&&Mr(s,n)&&(t.push(n.i,e.i,s.i),yr(e),yr(e.next),e=i=s),e=e.next}while(e!==i);return Xi(e)}function Ip(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=Vu(o,a);o=Xi(o,o.next),l=Xi(l,l.next),_r(o,t,e,n,s,r,0),_r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ou(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hp(c))}s.sort(Up);for(let r=0;r<s.length;r++)e=Fp(s[r],e);return e}function Up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fp(i,t){const e=Np(i,t);if(!e)return t;const n=Vu(e,i);return Xi(n,n.next),Xi(e,e.next)}function Np(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ds(i,e))return e;do{if(Ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Mr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&kp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function kp(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Op(i,t,e,n){let s=i;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bp(s)}function Bp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ir(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Bu(i,t,e,n,s,r,o,a)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gp(i,t)&&(Mr(i,t)&&Mr(t,i)&&Wp(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ds(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ds(i,t){return i.x===t.x&&i.y===t.y}function Hu(i,t,e,n){const s=to(De(i,t,e)),r=to(De(i,t,n)),o=to(De(e,n,i)),a=to(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Qr(i,e,t)||r===0&&Qr(i,n,t)||o===0&&Qr(e,i,n)||a===0&&Qr(e,t,n))}function Qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function to(i){return i>0?1:i<0?-1:0}function Gp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Wp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vu(i,t){const e=Lc(i.i,i.x,i.y),n=Lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bl(i,t,e,n){const s=Lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class qp{static triangulate(t,e,n=2){return Cp(t,e,n)}}class Ro{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ro.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Hl(t),Vl(n,t);let o=t.length;e.forEach(Hl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vl(n,e[l]);const a=qp.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Hl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Co extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*f-o;for(let M=0;M<c;M++){const _=M*u-r;m.push(_,-y,0),v.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const M=y+c*p,_=y+c*(p+1),w=y+1+c*(p+1),E=y+1+c*p;d.push(M,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.width,t.height,t.widthSegments,t.heightSegments)}}class Po extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const E=w/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(E+_,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],_=h[p][y],w=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(M,_,E),(p!==n-1||l<Math.PI)&&d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class nl extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class il extends Re{constructor(t=new ku(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new kt;let h=new L;const u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),y(),p()}function g(M){h=t.getPointAt(M/e,h);const _=o.normals[M],w=o.binormals[M];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,R=Math.sin(T),x=-Math.cos(T);l.x=x*_.x+R*w.x,l.y=x*_.y+R*w.y,l.z=x*_.z+R*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){const w=(s+1)*(M-1)+(_-1),E=(s+1)*M+(_-1),T=(s+1)*M+_,R=(s+1)*(M-1)+_;m.push(w,E,R),m.push(E,T,R)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new il(new Rp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Gu extends wr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yp extends wr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ua={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Kp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const $p=new Kp;class sl{constructor(t){this.manager=t!==void 0?t:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}sl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ps=new WeakMap;class jp extends sl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ua.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ps.get(o);u===void 0&&(u=[],ps.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=vr("img");function l(){h(),e&&e(this);const u=ps.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ps.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ua.remove(`image:${t}`);const f=ps.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(u)}ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ua.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Zp extends sl{constructor(t){super(t)}load(t,e,n,s){const r=new Ye,o=new jp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Wu extends Jc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Jp extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Qp extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Gl(i,t,e,n){const s=t0(n);switch(e){case Mu:return i*t;case qc:return i*t/s.components*s.byteLength;case Yc:return i*t/s.components*s.byteLength;case bu:return i*t*2/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Za:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case sn:case gu:return{byteLength:1,components:1};case fr:case vu:case _i:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Wi:case Gc:case An:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vc);function Xu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e0(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:o0,alphatest_pars_fragment:a0,aomap_fragment:c0,aomap_pars_fragment:l0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:d0,beginnormal_vertex:f0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:M0,color_fragment:y0,color_pars_fragment:b0,color_pars_vertex:w0,color_vertex:S0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:z0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:K0,envmap_vertex:k0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:$0,lights_toon_pars_fragment:j0,lights_phong_fragment:Z0,lights_phong_pars_fragment:J0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:am,map_fragment:cm,map_pars_fragment:lm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:dm,metalnessmap_pars_fragment:fm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:vm,morphtarget_vertex:xm,normal_fragment_begin:_m,normal_fragment_maps:Mm,normal_pars_fragment:ym,normal_pars_vertex:bm,normal_vertex:wm,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:zm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:km,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Km,transmission_fragment:$m,transmission_pars_fragment:jm,uv_pars_fragment:Zm,uv_pars_vertex:Jm,uv_vertex:Qm,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:og,depth_vert:ag,depth_frag:cg,distanceRGBA_vert:lg,distanceRGBA_frag:hg,equirect_vert:ug,equirect_frag:dg,linedashed_vert:fg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:_g,meshmatcap_frag:Mg,meshnormal_vert:yg,meshnormal_frag:bg,meshphong_vert:wg,meshphong_frag:Sg,meshphysical_vert:Eg,meshphysical_frag:Tg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ig,sprite_frag:zg},pt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},zn={basic:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:je([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:je([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:je([pt.points,pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:je([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:je([pt.common,pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:je([pt.sprite,pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:je([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:je([pt.lights,pt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};zn.physical={uniforms:je([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const eo={r:0,b:0,g:0},Ci=new qe,Ug=new ge;function Fg(i,t,e,n,s,r,o){const a=new pe(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const w=m(M);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,_){const w=m(_);w&&(w.isCubeTexture||w.mapping===Ao)?(h===void 0&&(h=new Kt(new Ki(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ls(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(_.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Ci)),h.material.toneMapped=me.getTransfer(w.colorSpace)!==ye,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Kt(new Co(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ls(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=me.getTransfer(w.colorSpace)!==ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(eo,Lu(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:g,dispose:y}}function Ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,C,D,U,O){let H=!1;const V=u(U,D,C);r!==V&&(r=V,c(r.object)),H=d(b,U,D,O),H&&m(b,U,D,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,C,D,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,D){const U=D.wireframe===!0;let O=n[b.id];O===void 0&&(O={},n[b.id]=O);let H=O[C.id];H===void 0&&(H={},O[C.id]=H);let V=H[U];return V===void 0&&(V=f(l()),H[U]=V),V}function f(b){const C=[],D=[],U=[];for(let O=0;O<e;O++)C[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,C,D,U){const O=r.attributes,H=C.attributes;let V=0;const W=D.getAttributes();for(const G in W)if(W[G].location>=0){const it=O[G];let At=H[G];if(At===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(At=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(At=b.instanceColor)),it===void 0||it.attribute!==At||At&&it.data!==At.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(b,C,D,U){const O={},H=C.attributes;let V=0;const W=D.getAttributes();for(const G in W)if(W[G].location>=0){let it=H[G];it===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(it=b.instanceColor));const At={};At.attribute=it,it&&it.data&&(At.data=it.data),O[G]=At,V++}r.attributes=O,r.attributesNum=V,r.index=U}function v(){const b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){const D=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;D[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),O[b]!==C&&(i.vertexAttribDivisor(b,C),O[b]=C)}function y(){const b=r.newAttributes,C=r.enabledAttributes;for(let D=0,U=C.length;D<U;D++)C[D]!==b[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function M(b,C,D,U,O,H,V){V===!0?i.vertexAttribIPointer(b,C,D,O,H):i.vertexAttribPointer(b,C,D,U,O,H)}function _(b,C,D,U){v();const O=U.attributes,H=D.getAttributes(),V=C.defaultAttributeValues;for(const W in H){const G=H[W];if(G.location>=0){let et=O[W];if(et===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){const it=et.normalized,At=et.itemSize,qt=t.get(et);if(qt===void 0)continue;const he=qt.buffer,Ot=qt.type,$t=qt.bytesPerElement,Y=Ot===i.INT||Ot===i.UNSIGNED_INT||et.gpuType===Gc;if(et.isInterleavedBufferAttribute){const J=et.data,vt=J.stride,zt=et.offset;if(J.isInstancedInterleavedBuffer){for(let _t=0;_t<G.locationSize;_t++)p(G.location+_t,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<G.locationSize;_t++)g(G.location+_t);i.bindBuffer(i.ARRAY_BUFFER,he);for(let _t=0;_t<G.locationSize;_t++)M(G.location+_t,At/G.locationSize,Ot,it,vt*$t,(zt+At/G.locationSize*_t)*$t,Y)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)p(G.location+J,et.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<G.locationSize;J++)g(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,he);for(let J=0;J<G.locationSize;J++)M(G.location+J,At/G.locationSize,Ot,it,At*$t,At/G.locationSize*J*$t,Y)}}else if(V!==void 0){const it=V[W];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}y()}function w(){R();for(const b in n){const C=n[b];for(const D in C){const U=C[D];for(const O in U)h(U[O].object),delete U[O];delete C[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const D in C){const U=C[D];for(const O in U)h(U[O].object),delete U[O];delete C[D]}delete n[b.id]}function T(b){for(const C in n){const D=n[C];if(D[b.id]===void 0)continue;const U=D[b.id];for(const O in U)h(U[O].object),delete U[O];delete D[b.id]}}function R(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function kg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Qe&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Bg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Fi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,M=y*4;let _=p.clippingState||null;l.value=_,_=h(m,f,M,d);for(let w=0;w!==M;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=d;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Hg(i){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Rs:a===$a&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ka||a===$a)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const bs=4,Wl=[.125,.215,.35,.446,.526,.582],Bi=20,da=new Wu,Xl=new pe;let fa=null,pa=0,ma=0,ga=!1;const Ni=(1+Math.sqrt(5))/2,ms=1/Ni,ql=[new L(-Ni,ms,0),new L(Ni,ms,0),new L(-ms,0,Ni),new L(ms,0,Ni),new L(0,Ni,-ms),new L(0,Ni,ms),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Vg=new L;class Yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Vg}=r;fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ga,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:_i,format:Qe,colorSpace:Ps,depthBuffer:!1},s=Kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Wg(r,t,e)}return s}_compileMaterial(t){const e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,s,r){const l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xl),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Cu({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Kt(new Ki,v);let p=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy(Xl),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const w=this._cubeSize;no(s,_*w,M>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;no(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ql[(s-r-1)%ql.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Kt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);const p=[];let y=0;for(let T=0;T<Bi;++T){const R=T/v,x=Math.exp(-R*R/2);p.push(x),T===0?y+=x:T<g&&(y+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const _=this._sizeLods[s],w=3*_*(s>M-bs?s-M+bs:0),E=4*(this._cubeSize-_);no(e,w,E,3*_,2*_),l.setRenderTarget(e),l.render(u,da)}}function Gg(i){const t=[],e=[],n=[];let s=i;const r=i-bs+1+Wl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-bs?l=Wl[o-i+bs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),M=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let E=0;E<d;E++){const T=E%3*2/3-1,R=E>2?0:-1,x=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(x,v*m*E),M.set(f,g*m*E);const b=[E,E,E,E,E,E];_.set(b,p*m*E)}const w=new Re;w.setAttribute("position",new Te(y,v)),w.setAttribute("uv",new Te(M,g)),w.setAttribute("faceIndex",new Te(_,p)),t.push(w),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kl(i,t,e){const n=new Mn(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wg(i,t,e){const n=new Float32Array(Bi),s=new L(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function $l(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function jl(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function Xg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ka||l===$a,h=l===Rs||l===Cs;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Yl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yg(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let M=0,_=y.length;M<_;M+=3){const w=y[M+0],E=y[M+1],T=y[M+2];f.push(w,E,E,T,T,w)}}else if(m!==void 0){const y=m.array;v=m.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const w=M+0,E=M+1,T=M+2;f.push(w,E,E,T,T,w)}}else return;const g=new(Su(f)?Zc:Pu)(f,1);g.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Kg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $g(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t,e){const n=new WeakMap,s=new Ee;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*w*4*u),T=new Eu(E,_,w,u);T.type=An,T.needsUpdate=!0;const R=M*4;for(let b=0;b<u;b++){const C=g[b],D=p[b],U=y[b],O=_*w*4*b;for(let H=0;H<C.count;H++){const V=H*R;d===!0&&(s.fromBufferAttribute(C,H),E[O+V+0]=s.x,E[O+V+1]=s.y,E[O+V+2]=s.z,E[O+V+3]=0),m===!0&&(s.fromBufferAttribute(D,H),E[O+V+4]=s.x,E[O+V+5]=s.y,E[O+V+6]=s.z,E[O+V+7]=0),v===!0&&(s.fromBufferAttribute(U,H),E[O+V+8]=s.x,E[O+V+9]=s.y,E[O+V+10]=s.z,E[O+V+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new kt(_,w)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const qu=new Ye,Zl=new Qc(1,1),Yu=new Eu,Ku=new Vf,$u=new Du,Jl=[],Ql=[],th=new Float32Array(16),eh=new Float32Array(9),nh=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Jl[s];if(r===void 0&&(r=new Float32Array(s),Jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lo(i,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function n1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),Oe(e,n)}}function i1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;eh.set(n),i.uniformMatrix3fv(this.addr,!1,eh),Oe(e,n)}}function s1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),Oe(e,n)}}function r1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function l1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function u1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function d1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function f1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zl.compareFunction=wu,r=Zl):r=qu,e.setTexture2D(t||r,s)}function p1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ku,s)}function m1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$u,s)}function g1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function v1(i){switch(i){case 5126:return Jg;case 35664:return Qg;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return c1;case 5125:return l1;case 36294:return h1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function x1(i,t){i.uniform1fv(this.addr,t)}function _1(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function M1(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function y1(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function b1(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w1(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S1(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E1(i,t){i.uniform1iv(this.addr,t)}function T1(i,t){i.uniform2iv(this.addr,t)}function A1(i,t){i.uniform3iv(this.addr,t)}function R1(i,t){i.uniform4iv(this.addr,t)}function C1(i,t){i.uniform1uiv(this.addr,t)}function P1(i,t){i.uniform2uiv(this.addr,t)}function L1(i,t){i.uniform3uiv(this.addr,t)}function D1(i,t){i.uniform4uiv(this.addr,t)}function I1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qu,r[o])}function z1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ku,r[o])}function U1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$u,r[o])}function F1(i,t,e){const n=this.cache,s=t.length,r=Lo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yu,r[o])}function N1(i){switch(i){case 5126:return x1;case 35664:return _1;case 35665:return M1;case 35666:return y1;case 35674:return b1;case 35675:return w1;case 35676:return S1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return P1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return F1}}class k1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v1(e.type)}}class O1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N1(e.type)}}class B1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function ih(i,t){i.seq.push(t),i.map[t.id]=t}function H1(i,t,e){const n=i.name,s=n.length;for(va.lastIndex=0;;){const r=va.exec(n),o=va.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ih(e,c===void 0?new k1(a,i,t):new O1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new B1(a),ih(e,u)),e=u}}}class _o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);H1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function sh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const V1=37297;let G1=0;function W1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const rh=new jt;function X1(i){me._getMatrix(rh,me.workingColorSpace,i);const t=`mat3( ${rh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function oh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+W1(i.getShaderSource(t),a)}else return r}function q1(i,t){const e=X1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y1(i,t){let e;switch(t){case pf:e="Linear";break;case mf:e="Reinhard";break;case gf:e="Cineon";break;case vf:e="ACESFilmic";break;case _f:e="AgX";break;case Mf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new L;function K1(){me.getLuminanceCoefficients(io);const i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function j1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sr(i){return i!==""}function ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(J1,tv)}const Q1=new Map;function tv(i,t){let e=Jt[t];if(e===void 0){const n=Q1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dc(e)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(i){return i.replace(ev,nv)}function nv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function iv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function sv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function ov(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case df:t="ENVMAP_BLENDING_MIX";break;case ff:t="ENVMAP_BLENDING_ADD";break}return t}function av(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=iv(e),c=sv(e),h=rv(e),u=ov(e),f=av(e),d=$1(e),m=j1(r),v=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(g=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Dc(o),o=ah(o,e),o=ch(o,e),a=Dc(a),a=ah(a,e),a=ch(a,e),o=lh(o),a=lh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+g+o,_=y+p+a,w=sh(s,s.VERTEX_SHADER,M),E=sh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(E)||"",H=D.trim(),V=U.trim(),W=O.trim();let G=!0,et=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,E);else{const it=oh(s,w,"vertex"),At=oh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+it+`
`+At)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||W==="")&&(et=!1);et&&(C.diagnostics={runnable:G,programLog:H,vertexShader:{log:V,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(E),R=new _o(s,v),x=Z1(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,V1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let lv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new uv(t),e.set(t,n)),n}}class uv{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}}function dv(i,t,e,n,s,r,o){const a=new Au,l=new hv,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,C,D,U){const O=D.fog,H=U.geometry,V=x.isMeshStandardMaterial?D.environment:null,W=(x.isMeshStandardMaterial?e:t).get(x.envMap||V),G=W&&W.mapping===Ao?W.image.height:null,et=m[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,At=it!==void 0?it.length:0;let qt=0;H.morphAttributes.position!==void 0&&(qt=1),H.morphAttributes.normal!==void 0&&(qt=2),H.morphAttributes.color!==void 0&&(qt=3);let he,Ot,$t,Y;if(et){const le=zn[et];he=le.vertexShader,Ot=le.fragmentShader}else he=x.vertexShader,Ot=x.fragmentShader,l.update(x),$t=l.getVertexShaderID(x),Y=l.getFragmentShaderID(x);const J=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,_t=U.isBatchedMesh===!0,Yt=!!x.map,ve=!!x.matcap,I=!!W,_e=!!x.aoMap,Gt=!!x.lightMap,Bt=!!x.bumpMap,Mt=!!x.normalMap,ne=!!x.displacementMap,ut=!!x.emissiveMap,Nt=!!x.metalnessMap,Pe=!!x.roughnessMap,Ce=x.anisotropy>0,P=x.clearcoat>0,S=x.dispersion>0,k=x.iridescence>0,$=x.sheen>0,tt=x.transmission>0,j=Ce&&!!x.anisotropyMap,It=P&&!!x.clearcoatMap,ct=P&&!!x.clearcoatNormalMap,Rt=P&&!!x.clearcoatRoughnessMap,Pt=k&&!!x.iridescenceMap,ot=k&&!!x.iridescenceThicknessMap,mt=$&&!!x.sheenColorMap,Ft=$&&!!x.sheenRoughnessMap,at=!!x.specularMap,dt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,z=tt&&!!x.transmissionMap,st=tt&&!!x.thicknessMap,lt=!!x.gradientMap,yt=!!x.alphaMap,nt=x.alphaTest>0,Z=!!x.alphaHash,wt=!!x.extensions;let Vt=fi;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const xe={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:he,fragmentShader:Ot,defines:x.defines,customVertexShaderID:$t,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:_t,batchingColor:_t&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ps,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:ve,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:G,aoMap:_e,lightMap:Gt,bumpMap:Bt,normalMap:Mt,displacementMap:f&&ne,emissiveMap:ut,normalMapObjectSpace:Mt&&x.normalMapType===Ef,normalMapTangentSpace:Mt&&x.normalMapType===Sf,metalnessMap:Nt,roughnessMap:Pe,anisotropy:Ce,anisotropyMap:j,clearcoat:P,clearcoatMap:It,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:k,iridescenceMap:Pt,iridescenceThicknessMap:ot,sheen:$,sheenColorMap:mt,sheenRoughnessMap:Ft,specularMap:at,specularColorMap:dt,specularIntensityMap:Wt,transmission:tt,transmissionMap:z,thicknessMap:st,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Ss&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:nt,alphaHash:Z,combine:x.combine,mapUv:Yt&&v(x.map.channel),aoMapUv:_e&&v(x.aoMap.channel),lightMapUv:Gt&&v(x.lightMap.channel),bumpMapUv:Bt&&v(x.bumpMap.channel),normalMapUv:Mt&&v(x.normalMap.channel),displacementMapUv:ne&&v(x.displacementMap.channel),emissiveMapUv:ut&&v(x.emissiveMap.channel),metalnessMapUv:Nt&&v(x.metalnessMap.channel),roughnessMapUv:Pe&&v(x.roughnessMap.channel),anisotropyMapUv:j&&v(x.anisotropyMap.channel),clearcoatMapUv:It&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(x.sheenRoughnessMap.channel),specularMapUv:at&&v(x.specularMap.channel),specularColorMapUv:dt&&v(x.specularColorMap.channel),specularIntensityMapUv:Wt&&v(x.specularIntensityMap.channel),transmissionMapUv:z&&v(x.transmissionMap.channel),thicknessMapUv:st&&v(x.thicknessMap.channel),alphaMapUv:yt&&v(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||Ce),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Yt||yt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:qt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:wt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&x.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(y(b,x),M(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function M(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){const b=m[x.type];let C;if(b){const D=zn[b];C=ep.clone(D.uniforms)}else C=x.uniforms;return C}function w(x,b){let C;for(let D=0,U=h.length;D<U;D++){const O=h[D];if(O.cacheKey===b){C=O,++C.usedTimes;break}}return C===void 0&&(C=new cv(i,b,x,r),h.push(C)),C}function E(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function T(x){l.remove(x)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function fv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,v,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||pv),n.length>1&&n.sort(f||uh),s.length>1&&s.sort(f||uh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function mv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new dh,i.set(n,[o])):s>=r.length?(o=new dh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new pe};break;case"SpotLight":e={position:new L,direction:new L,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){const t=new gv,e=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new ge,o=new ge;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,M=0,_=0,w=0,E=0,T=0;c.sort(_v);for(let x=0,b=c.length;x<b;x++){const C=c[x],D=C.color,U=C.intensity,O=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*U,u+=D.g*U,f+=D.b*U;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],U);T++}else if(C.isDirectionalLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,G=e.get(C);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=V,d++}else if(C.isSpotLight){const V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(D).multiplyScalar(U),V.distance=O,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[v]=V;const W=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,W.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=H,_++}v++}else if(C.isRectAreaLight){const V=t.get(C);V.color.copy(D).multiplyScalar(U),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=V,g++}else if(C.isPointLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const W=C.shadow,G=e.get(C);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=V,m++}else if(C.isHemisphereLight){const V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(U),V.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=T,n.version=xv++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function fh(i){const t=new Mv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new fh(i),t.set(s,[a])):r>=o.length?(a=new fh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`;function Sv(i,t,e){let n=new zu;const s=new kt,r=new kt,o=new Ee,a=new Gu({depthPacking:wf}),l=new Yp,c={},h=e.maxTextureSize,u={[vi]:tn,[tn]:vi,[ln]:ln},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:bv,fragmentShader:wv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Re;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Kt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let p=this.type;this.render=function(E,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const x=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(di),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=p!==Kn&&this.type===Kn,O=p===Kn&&this.type!==Kn;for(let H=0,V=E.length;H<V;H++){const W=E[H],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const et=G.getFrameExtents();if(s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y)),G.map===null||U===!0||O===!0){const At=this.type!==Kn?{minFilter:un,magFilter:un}:{};G.map!==null&&G.map.dispose(),G.map=new Mn(s.x,s.y,At),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const it=G.getViewportCount();for(let At=0;At<it;At++){const qt=G.getViewport(At);o.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),D.viewport(o),G.updateMatrices(W,At),n=G.getFrustum(),_(T,R,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&y(G,R),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(x,b,C)};function y(E,T){const R=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,R,d,v,null)}function M(E,T,R,x){let b=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const D=b.uuid,U=T.uuid;let O=c[D];O===void 0&&(O={},c[D]=O);let H=O[U];H===void 0&&(H=b.clone(),O[U]=H,T.addEventListener("dispose",w)),b=H}if(b.visible=T.visible,b.wireframe=T.wireframe,x===Kn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=i.properties.get(b);D.light=R}return b}function _(E,T,R,x,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Kn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=t.update(E),O=E.material;if(Array.isArray(O)){const H=U.groups;for(let V=0,W=H.length;V<W;V++){const G=H[V],et=O[G.materialIndex];if(et&&et.visible){const it=M(E,et,x,b);E.onBeforeShadow(i,E,T,R,U,it,G),i.renderBufferDirect(R,null,U,it,E,G),E.onAfterShadow(i,E,T,R,U,it,G)}}}else if(O.visible){const H=M(E,O,x,b);E.onBeforeShadow(i,E,T,R,U,H,null),i.renderBufferDirect(R,null,U,H,E,null),E.onAfterShadow(i,E,T,R,U,H,null)}}const D=E.children;for(let U=0,O=D.length;U<O;U++)_(D[U],T,R,x,b)}function w(E){E.target.removeEventListener("dispose",w);for(const R in c){const x=c[R],b=E.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const Ev={[Ha]:Va,[Ga]:qa,[Wa]:Ya,[As]:Xa,[Va]:Ha,[qa]:Ga,[Ya]:Wa,[Xa]:As};function Tv(i,t){function e(){let z=!1;const st=new Ee;let lt=null;const yt=new Ee(0,0,0,0);return{setMask:function(nt){lt!==nt&&!z&&(i.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){z=nt},setClear:function(nt,Z,wt,Vt,xe){xe===!0&&(nt*=Vt,Z*=Vt,wt*=Vt),st.set(nt,Z,wt,Vt),yt.equals(st)===!1&&(i.clearColor(nt,Z,wt,Vt),yt.copy(st))},reset:function(){z=!1,lt=null,yt.set(-1,0,0,0)}}}function n(){let z=!1,st=!1,lt=null,yt=null,nt=null;return{setReversed:function(Z){if(st!==Z){const wt=t.get("EXT_clip_control");Z?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),st=Z;const Vt=nt;nt=null,this.setClear(Vt)}},getReversed:function(){return st},setTest:function(Z){Z?J(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Z){lt!==Z&&!z&&(i.depthMask(Z),lt=Z)},setFunc:function(Z){if(st&&(Z=Ev[Z]),yt!==Z){switch(Z){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Z}},setLocked:function(Z){z=Z},setClear:function(Z){nt!==Z&&(st&&(Z=1-Z),i.clearDepth(Z),nt=Z)},reset:function(){z=!1,lt=null,yt=null,nt=null,st=!1}}}function s(){let z=!1,st=null,lt=null,yt=null,nt=null,Z=null,wt=null,Vt=null,xe=null;return{setTest:function(le){z||(le?J(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(le){st!==le&&!z&&(i.stencilMask(le),st=le)},setFunc:function(le,mn,Ne){(lt!==le||yt!==mn||nt!==Ne)&&(i.stencilFunc(le,mn,Ne),lt=le,yt=mn,nt=Ne)},setOp:function(le,mn,Ne){(Z!==le||wt!==mn||Vt!==Ne)&&(i.stencilOp(le,mn,Ne),Z=le,wt=mn,Vt=Ne)},setLocked:function(le){z=le},setClear:function(le){xe!==le&&(i.clearStencil(le),xe=le)},reset:function(){z=!1,st=null,lt=null,yt=null,nt=null,Z=null,wt=null,Vt=null,xe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,M=null,_=null,w=null,E=null,T=new pe(0,0,0),R=0,x=!1,b=null,C=null,D=null,U=null,O=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,W=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=W>=2);let et=null,it={};const At=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),he=new Ee().fromArray(At),Ot=new Ee().fromArray(qt);function $t(z,st,lt,yt){const nt=new Uint8Array(4),Z=i.createTexture();i.bindTexture(z,Z),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<lt;wt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(st+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return Z}const Y={};Y[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(As),Bt(!1),Mt(fl),J(i.CULL_FACE),_e(di);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function vt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function zt(z,st){return u[z]!==st?(i.bindFramebuffer(z,st),u[z]=st,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function _t(z,st){let lt=d,yt=!1;if(z){lt=f.get(st),lt===void 0&&(lt=[],f.set(st,lt));const nt=z.textures;if(lt.length!==nt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,wt=nt.length;Z<wt;Z++)lt[Z]=i.COLOR_ATTACHMENT0+Z;lt.length=nt.length,yt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(lt)}function Yt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}const ve={[Oi]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};ve[jd]=i.MIN,ve[Zd]=i.MAX;const I={[Jd]:i.ZERO,[Qd]:i.ONE,[tf]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(z,st,lt,yt,nt,Z,wt,Vt,xe,le){if(z===di){v===!0&&(vt(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),z!==Yd){if(z!==g||le!==x){if((p!==Oi||_!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,_=Oi),le)switch(z){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,w=null,E=null,T.set(0,0,0),R=0,g=z,x=le}return}nt=nt||st,Z=Z||lt,wt=wt||yt,(st!==p||nt!==_)&&(i.blendEquationSeparate(ve[st],ve[nt]),p=st,_=nt),(lt!==y||yt!==M||Z!==w||wt!==E)&&(i.blendFuncSeparate(I[lt],I[yt],I[Z],I[wt]),y=lt,M=yt,w=Z,E=wt),(Vt.equals(T)===!1||xe!==R)&&(i.blendColor(Vt.r,Vt.g,Vt.b,xe),T.copy(Vt),R=xe),g=z,x=!1}function Gt(z,st){z.side===ln?vt(i.CULL_FACE):J(i.CULL_FACE);let lt=z.side===tn;st&&(lt=!lt),Bt(lt),z.blending===Ss&&z.transparent===!1?_e(di):_e(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const yt=z.stencilWrite;a.setTest(yt),yt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function Mt(z){z!==Wd?(J(i.CULL_FACE),z!==C&&(z===fl?i.cullFace(i.BACK):z===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),C=z}function ne(z){z!==D&&(V&&i.lineWidth(z),D=z)}function ut(z,st,lt){z?(J(i.POLYGON_OFFSET_FILL),(U!==st||O!==lt)&&(i.polygonOffset(st,lt),U=st,O=lt)):vt(i.POLYGON_OFFSET_FILL)}function Nt(z){z?J(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Pe(z){z===void 0&&(z=i.TEXTURE0+H-1),et!==z&&(i.activeTexture(z),et=z)}function Ce(z,st,lt){lt===void 0&&(et===null?lt=i.TEXTURE0+H-1:lt=et);let yt=it[lt];yt===void 0&&(yt={type:void 0,texture:void 0},it[lt]=yt),(yt.type!==z||yt.texture!==st)&&(et!==lt&&(i.activeTexture(lt),et=lt),i.bindTexture(z,st||Y[z]),yt.type=z,yt.texture=st)}function P(){const z=it[et];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(z){he.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),he.copy(z))}function Ft(z){Ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ot.copy(z))}function at(z,st){let lt=c.get(st);lt===void 0&&(lt=new WeakMap,c.set(st,lt));let yt=lt.get(z);yt===void 0&&(yt=i.getUniformBlockIndex(st,z.name),lt.set(z,yt))}function dt(z,st){const yt=c.get(st).get(z);l.get(st)!==yt&&(i.uniformBlockBinding(st,yt,z.__bindingPointIndex),l.set(st,yt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,it={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,M=null,_=null,w=null,E=null,T=new pe(0,0,0),R=0,x=!1,b=null,C=null,D=null,U=null,O=null,he.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:vt,bindFramebuffer:zt,drawBuffers:_t,useProgram:Yt,setBlending:_e,setMaterial:Gt,setFlipSided:Bt,setCullFace:Mt,setLineWidth:ne,setPolygonOffset:ut,setScissorTest:Nt,activeTexture:Pe,bindTexture:Ce,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:Pt,texImage3D:ot,updateUBOMapping:at,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:$,texSubImage3D:tt,compressedTexSubImage2D:j,compressedTexSubImage3D:It,scissor:mt,viewport:Ft,reset:Wt}}function Av(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return d?new OffscreenCanvas(P,S):vr("canvas")}function v(P,S,k){let $=1;const tt=Ce(P);if((tt.width>k||tt.height>k)&&($=k/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor($*tt.width),It=Math.floor($*tt.height);u===void 0&&(u=m(j,It));const ct=S?m(j,It):u;return ct.width=j,ct.height=It,ct.getContext("2d").drawImage(P,0,0,j,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+It+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,S,k,$,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=S;if(S===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),S===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){const It=tt?wo:me.getTransfer($);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=It===ye?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(P,S){let k;return P?S===null||S===Wi||S===pr?k=i.DEPTH24_STENCIL8:S===An?k=i.DEPTH32F_STENCIL8:S===fr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===pr?k=i.DEPTH_COMPONENT24:S===An?k=i.DEPTH_COMPONENT32F:S===fr&&(k=i.DEPTH_COMPONENT16),k}function w(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Je?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){const S=P.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function T(P){const S=P.target;S.removeEventListener("dispose",T),b(S)}function R(P){const S=n.get(P);if(S.__webglInit===void 0)return;const k=P.source,$=f.get(k);if($){const tt=$[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&x(P),Object.keys($).length===0&&f.delete(k)}n.remove(P)}function x(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const k=P.source,$=f.get(k);delete $[S.__cacheKey],o.memory.textures--}function b(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let tt=0;tt<S.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=P.textures;for(let $=0,tt=k.length;$<tt;$++){const j=n.get(k[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(P)}let C=0;function D(){C=0}function U(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function O(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function H(P,S){const k=n.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,P,S);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function V(P,S){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Y(k,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function W(P,S){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Y(k,P,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function G(P,S){const k=n.get(P);if(P.version>0&&k.__version!==P.version){J(k,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}const et={[Gi]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},it={[un]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},At={[Tf]:i.NEVER,[Df]:i.ALWAYS,[Af]:i.LESS,[wu]:i.LEQUAL,[Rf]:i.EQUAL,[Lf]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function qt(P,S){if(S.type===An&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Je||S.magFilter===No||S.magFilter===Lr||S.magFilter===Qn||S.minFilter===Je||S.minFilter===No||S.minFilter===Lr||S.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,At[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==Lr&&S.minFilter!==Qn||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function he(P,S){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));const $=S.source;let tt=f.get($);tt===void 0&&(tt={},f.set($,tt));const j=O(S);if(j!==P.__cacheKey){tt[j]===void 0&&(tt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[j].usedTimes++;const It=tt[P.__cacheKey];It!==void 0&&(tt[P.__cacheKey].usedTimes--,It.usedTimes===0&&x(S)),P.__cacheKey=j,P.__webglTexture=tt[j].texture}return k}function Ot(P,S,k){return Math.floor(Math.floor(P/k)/S)}function $t(P,S,k,$){const j=P.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,$,S.data);else{j.sort((ot,mt)=>ot.start-mt.start);let It=0;for(let ot=1;ot<j.length;ot++){const mt=j[It],Ft=j[ot],at=mt.start+mt.count,dt=Ot(Ft.start,S.width,4),Wt=Ot(mt.start,S.width,4);Ft.start<=at+1&&dt===Wt&&Ot(Ft.start+Ft.count-1,S.width,4)===dt?mt.count=Math.max(mt.count,Ft.start+Ft.count-mt.start):(++It,j[It]=Ft)}j.length=It+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ot=0,mt=j.length;ot<mt;ot++){const Ft=j[ot],at=Math.floor(Ft.start/4),dt=Math.ceil(Ft.count/4),Wt=at%S.width,z=Math.floor(at/S.width),st=dt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Wt,z,st,lt,k,$,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function Y(P,S,k){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);const tt=he(P,S),j=S.source;e.bindTexture($,P.__webglTexture,i.TEXTURE0+k);const It=n.get(j);if(j.version!==It.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const ct=me.getPrimaries(me.workingColorSpace),Rt=S.colorSpace===hi?null:me.getPrimaries(S.colorSpace),Pt=S.colorSpace===hi||ct===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ot=v(S.image,!1,s.maxTextureSize);ot=Pe(S,ot);const mt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type);let at=M(S.internalFormat,mt,Ft,S.colorSpace,S.isVideoTexture);qt($,S);let dt;const Wt=S.mipmaps,z=S.isVideoTexture!==!0,st=It.__version===void 0||tt===!0,lt=j.dataReady,yt=w(S,ot);if(S.isDepthTexture)at=_(S.format===gr,S.type),st&&(z?e.texStorage2D(i.TEXTURE_2D,1,at,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,at,ot.width,ot.height,0,mt,Ft,null));else if(S.isDataTexture)if(Wt.length>0){z&&st&&e.texStorage2D(i.TEXTURE_2D,yt,at,Wt[0].width,Wt[0].height);for(let nt=0,Z=Wt.length;nt<Z;nt++)dt=Wt[nt],z?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,nt,at,dt.width,dt.height,0,mt,Ft,dt.data);S.generateMipmaps=!1}else z?(st&&e.texStorage2D(i.TEXTURE_2D,yt,at,ot.width,ot.height),lt&&$t(S,ot,mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,at,ot.width,ot.height,0,mt,Ft,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,at,Wt[0].width,Wt[0].height,ot.depth);for(let nt=0,Z=Wt.length;nt<Z;nt++)if(dt=Wt[nt],S.format!==Qe)if(mt!==null)if(z){if(lt)if(S.layerUpdates.size>0){const wt=Gl(dt.width,dt.height,S.format,S.type);for(const Vt of S.layerUpdates){const xe=dt.data.subarray(Vt*wt/dt.data.BYTES_PER_ELEMENT,(Vt+1)*wt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Vt,dt.width,dt.height,1,mt,xe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,ot.depth,mt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,at,dt.width,dt.height,ot.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,ot.depth,mt,Ft,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,at,dt.width,dt.height,ot.depth,0,mt,Ft,dt.data)}else{z&&st&&e.texStorage2D(i.TEXTURE_2D,yt,at,Wt[0].width,Wt[0].height);for(let nt=0,Z=Wt.length;nt<Z;nt++)dt=Wt[nt],S.format!==Qe?mt!==null?z?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,at,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,nt,at,dt.width,dt.height,0,mt,Ft,dt.data)}else if(S.isDataArrayTexture)if(z){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,at,ot.width,ot.height,ot.depth),lt)if(S.layerUpdates.size>0){const nt=Gl(ot.width,ot.height,S.format,S.type);for(const Z of S.layerUpdates){const wt=ot.data.subarray(Z*nt/ot.data.BYTES_PER_ELEMENT,(Z+1)*nt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ot.width,ot.height,1,mt,Ft,wt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,mt,Ft,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,ot.width,ot.height,ot.depth,0,mt,Ft,ot.data);else if(S.isData3DTexture)z?(st&&e.texStorage3D(i.TEXTURE_3D,yt,at,ot.width,ot.height,ot.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,mt,Ft,ot.data)):e.texImage3D(i.TEXTURE_3D,0,at,ot.width,ot.height,ot.depth,0,mt,Ft,ot.data);else if(S.isFramebufferTexture){if(st)if(z)e.texStorage2D(i.TEXTURE_2D,yt,at,ot.width,ot.height);else{let nt=ot.width,Z=ot.height;for(let wt=0;wt<yt;wt++)e.texImage2D(i.TEXTURE_2D,wt,at,nt,Z,0,mt,Ft,null),nt>>=1,Z>>=1}}else if(Wt.length>0){if(z&&st){const nt=Ce(Wt[0]);e.texStorage2D(i.TEXTURE_2D,yt,at,nt.width,nt.height)}for(let nt=0,Z=Wt.length;nt<Z;nt++)dt=Wt[nt],z?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,mt,Ft,dt):e.texImage2D(i.TEXTURE_2D,nt,at,mt,Ft,dt);S.generateMipmaps=!1}else if(z){if(st){const nt=Ce(ot);e.texStorage2D(i.TEXTURE_2D,yt,at,nt.width,nt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ft,ot)}else e.texImage2D(i.TEXTURE_2D,0,at,mt,Ft,ot);g(S)&&p($),It.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function J(P,S,k){if(S.image.length!==6)return;const $=he(P,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);const j=n.get(tt);if(tt.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+k);const It=me.getPrimaries(me.workingColorSpace),ct=S.colorSpace===hi?null:me.getPrimaries(S.colorSpace),Rt=S.colorSpace===hi||It===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!Pt&&!ot?mt[Z]=v(S.image[Z],!0,s.maxCubemapSize):mt[Z]=ot?S.image[Z].image:S.image[Z],mt[Z]=Pe(S,mt[Z]);const Ft=mt[0],at=r.convert(S.format,S.colorSpace),dt=r.convert(S.type),Wt=M(S.internalFormat,at,dt,S.colorSpace),z=S.isVideoTexture!==!0,st=j.__version===void 0||$===!0,lt=tt.dataReady;let yt=w(S,Ft);qt(i.TEXTURE_CUBE_MAP,S);let nt;if(Pt){z&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,Ft.width,Ft.height);for(let Z=0;Z<6;Z++){nt=mt[Z].mipmaps;for(let wt=0;wt<nt.length;wt++){const Vt=nt[wt];S.format!==Qe?at!==null?z?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Vt.width,Vt.height,at,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,Wt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Vt.width,Vt.height,at,dt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,Wt,Vt.width,Vt.height,0,at,dt,Vt.data)}}}else{if(nt=S.mipmaps,z&&st){nt.length>0&&yt++;const Z=Ce(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ot){z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,at,dt,mt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,mt[Z].width,mt[Z].height,0,at,dt,mt[Z].data);for(let wt=0;wt<nt.length;wt++){const xe=nt[wt].image[Z].image;z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,xe.width,xe.height,at,dt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,Wt,xe.width,xe.height,0,at,dt,xe.data)}}else{z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,at,dt,mt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,at,dt,mt[Z]);for(let wt=0;wt<nt.length;wt++){const Vt=nt[wt];z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,at,dt,Vt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,Wt,at,dt,Vt.image[Z])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=tt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function vt(P,S,k,$,tt,j){const It=r.convert(k.format,k.colorSpace),ct=r.convert(k.type),Rt=M(k.internalFormat,It,ct,k.colorSpace),Pt=n.get(S),ot=n.get(k);if(ot.__renderTarget=S,!Pt.__hasExternalTextures){const mt=Math.max(1,S.width>>j),Ft=Math.max(1,S.height>>j);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,Rt,mt,Ft,S.depth,0,It,ct,null):e.texImage2D(tt,j,Rt,mt,Ft,0,It,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,ot.__webglTexture,0,ne(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,ot.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(P,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const $=S.depthTexture,tt=$&&$.isDepthTexture?$.type:null,j=_(S.stencilBuffer,tt),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=ne(S);ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,j,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{const $=S.textures;for(let tt=0;tt<$.length;tt++){const j=$[tt],It=r.convert(j.format,j.colorSpace),ct=r.convert(j.type),Rt=M(j.internalFormat,It,ct,j.colorSpace),Pt=ne(S);k&&ut(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Rt,S.width,S.height):ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);const tt=$.__webglTexture,j=ne(S);if(S.depthTexture.format===mr)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===gr)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Yt(P){const S=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=$}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?_t(S.__webglFramebuffer[0],P):_t(S.__webglFramebuffer,P)}else if(k){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),zt(S.__webglDepthbuffer[$],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,j)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),zt(S.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,S,k){const $=n.get(P);S!==void 0&&vt($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Yt(P)}function I(P){const S=P.texture,k=n.get(P),$=n.get(S);P.addEventListener("dispose",T);const tt=P.textures,j=P.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)k.__webglFramebuffer[ct][Rt]=i.createFramebuffer()}else k.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)k.__webglFramebuffer[ct]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(It)for(let ct=0,Rt=tt.length;ct<Rt;ct++){const Pt=n.get(tt[ct]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ut(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const Rt=tt[ct];k.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ct]);const Pt=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),mt=M(Rt.internalFormat,Pt,ot,Rt.colorSpace,P.isXRRenderTarget===!0),Ft=ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,k.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),qt(i.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)vt(k.__webglFramebuffer[ct][Rt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else vt(k.__webglFramebuffer[ct],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ct=0,Rt=tt.length;ct<Rt;ct++){const Pt=tt[ct],ot=n.get(Pt);let mt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,ot.__webglTexture),qt(mt,Pt),vt(k.__webglFramebuffer,P,Pt,i.COLOR_ATTACHMENT0+ct,mt,0),g(Pt)&&p(mt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),qt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)vt(k.__webglFramebuffer[Rt],P,S,i.COLOR_ATTACHMENT0,ct,Rt);else vt(k.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ct,0);g(S)&&p(ct),e.unbindTexture()}P.depthBuffer&&Yt(P)}function _e(P){const S=P.textures;for(let k=0,$=S.length;k<$;k++){const tt=S[k];if(g(tt)){const j=y(P),It=n.get(tt).__webglTexture;e.bindTexture(j,It),p(j),e.unbindTexture()}}}const Gt=[],Bt=[];function Mt(P){if(P.samples>0){if(ut(P)===!1){const S=P.textures,k=P.width,$=P.height;let tt=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),ct=S.length>1;if(ct)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Rt=P.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const ot=n.get(S[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,tt,i.NEAREST),l===!0&&(Gt.length=0,Bt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Gt.push(j),Bt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);const ot=n.get(S[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ne(P){return Math.min(s.maxSamples,P.samples)}function ut(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Nt(P){const S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Pe(P,S){const k=P.colorSpace,$=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ps&&k!==hi&&(me.getTransfer(k)===ye?($!==Qe||tt!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=ve,this.setupRenderTarget=I,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut}function Rv(i,t){function e(n,s=hi){let r;const o=me.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===vu)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===yu)return i.RGB;if(n===Qe)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===bu)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===mo||n===go||n===vo||n===xo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===bc||n===wc||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`;class Lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Uu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dv extends Ns{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Lv,p={},y=e.getContextAttributes();let M=null,_=null;const w=[],E=[],T=new kt;let R=null;const x=new cn;x.viewport=new Ee;const b=new cn;b.viewport=new Ee;const C=[x,b],D=new Qp;let U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=w[Y];return J===void 0&&(J=new oa,w[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=w[Y];return J===void 0&&(J=new oa,w[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=w[Y];return J===void 0&&(J=new oa,w[Y]=J),J.getHandSpace()};function H(Y){const J=E.indexOf(Y.inputSource);if(J===-1)return;const vt=w[J];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||o),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<w.length;Y++){const J=E[Y];J!==null&&(E[Y]=null,w[Y].disconnect(J))}U=null,O=null,g.reset();for(const Y in p)delete p[Y];t.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,zt=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?gr:mr,zt=y.stencil?pr:Wi);const Yt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Mn(f.textureWidth,f.textureHeight,{format:Qe,type:sn,depthTexture:new Qc(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Qe,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Y){for(let J=0;J<Y.removed.length;J++){const vt=Y.removed[J],zt=E.indexOf(vt);zt>=0&&(E[zt]=null,w[zt].disconnect(vt))}for(let J=0;J<Y.added.length;J++){const vt=Y.added[J];let zt=E.indexOf(vt);if(zt===-1){for(let Yt=0;Yt<w.length;Yt++)if(Yt>=E.length){E.push(vt),zt=Yt;break}else if(E[Yt]===null){E[Yt]=vt,zt=Yt;break}if(zt===-1)break}const _t=w[zt];_t&&_t.connect(vt)}}const G=new L,et=new L;function it(Y,J,vt){G.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(vt.matrixWorld);const zt=G.distanceTo(et),_t=J.projectionMatrix.elements,Yt=vt.projectionMatrix.elements,ve=_t[14]/(_t[10]-1),I=_t[14]/(_t[10]+1),_e=(_t[9]+1)/_t[5],Gt=(_t[9]-1)/_t[5],Bt=(_t[8]-1)/_t[0],Mt=(Yt[8]+1)/Yt[0],ne=ve*Bt,ut=ve*Mt,Nt=zt/(-Bt+Mt),Pe=Nt*-Bt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pe),Y.translateZ(Nt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_t[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ce=ve+Nt,P=I+Nt,S=ne-Pe,k=ut+(zt-Pe),$=_e*I/P*Ce,tt=Gt*I/P*Ce;Y.projectionMatrix.makePerspective(S,k,$,tt,Ce,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function At(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,vt=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),D.near=b.near=x.near=J,D.far=b.far=x.far=vt,(U!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,O=D.far),D.layers.mask=Y.layers.mask|6,x.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const zt=Y.parent,_t=D.cameras;At(D,zt);for(let Yt=0;Yt<_t.length;Yt++)At(_t[Yt],zt);_t.length===2?it(D,x,b):D.projectionMatrix.copy(x.projectionMatrix),qt(Y,D,zt)};function qt(Y,J,vt){vt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let he=null;function Ot(Y,J){if(h=J.getViewerPose(c||o),m=J,h!==null){const vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let zt=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let I=0;I<vt.length;I++){const _e=vt[I];let Gt=null;if(d!==null)Gt=d.getViewport(_e);else{const Mt=u.getViewSubImage(f,_e);Gt=Mt.viewport,I===0&&(t.setRenderTargetTextures(_,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(_))}let Bt=C[I];Bt===void 0&&(Bt=new cn,Bt.layers.enable(I),Bt.viewport=new Ee,C[I]=Bt),Bt.matrix.fromArray(_e.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(_e.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),I===0&&(D.matrix.copy(Bt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(Bt)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const I=u.getDepthInformation(vt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<vt.length;I++){const _e=vt[I].camera;if(_e){let Gt=p[_e];Gt||(Gt=new Uu,p[_e]=Gt);const Bt=u.getCameraImage(_e);Gt.sourceTexture=Bt}}}}for(let vt=0;vt<w.length;vt++){const zt=E[vt],_t=w[vt];zt!==null&&_t!==void 0&&_t.update(zt,J,c||o)}he&&he(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const $t=new Xu;$t.setAnimationLoop(Ot),this.setAnimationLoop=function(Y){he=Y},this.dispose=function(){}}}const Pi=new qe,Iv=new ge;function zv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Lu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,Pi.copy(_),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(Pi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));const w=M.program;n.updateUBOMapping(y,w);const E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){const M=u();y.__bindingPointIndex=M;const _=i.createBuffer(),w=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,T=_.length;E<T;E++){const R=Array.isArray(_[E])?_[E]:[_[E]];for(let x=0,b=R.length;x<b;x++){const C=R[x];if(d(C,E,x,w)===!0){const D=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let H=0;H<U.length;H++){const V=U[H],W=v(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+O,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,_,w){const E=y.value,T=M+"_"+_;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{const R=w[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(y){const M=y.uniforms;let _=0;const w=16;for(let T=0,R=M.length;T<R;T++){const x=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,C=x.length;b<C;b++){const D=x[b],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,H=U.length;O<H;O++){const V=U[O],W=v(V),G=_%w,et=G%W.boundary,it=G+et;_+=et,it!==0&&w-it<W.storage&&(_+=w-it),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=W.storage}}}const E=_%w;return E>0&&(_+=w-E),y.__size=_,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Fv{constructor(t={}){const{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=xn;let E=0,T=0,R=null,x=-1,b=null;const C=new Ee,D=new Ee;let U=null;const O=new pe(0);let H=0,V=e.width,W=e.height,G=1,et=null,it=null;const At=new Ee(0,0,V,W),qt=new Ee(0,0,V,W);let he=!1;const Ot=new zu;let $t=!1,Y=!1;const J=new ge,vt=new L,zt=new Ee,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ve(){return R===null?G:1}let I=n;function _e(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),I===null){const F="webgl2";if(I=_e(F,A),I===null)throw _e(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Gt,Bt,Mt,ne,ut,Nt,Pe,Ce,P,S,k,$,tt,j,It,ct,Rt,Pt,ot,mt,Ft,at,dt,Wt;function z(){Gt=new qg(I),Gt.init(),at=new Rv(I,Gt),Bt=new Og(I,Gt,t,at),Mt=new Tv(I,Gt),Bt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),ne=new $g(I),ut=new fv,Nt=new Av(I,Gt,Mt,ut,Bt,at,ne),Pe=new Hg(_),Ce=new Xg(_),P=new e0(I),dt=new Ng(I,P),S=new Yg(I,P,ne,dt),k=new Zg(I,S,P,ne),ot=new jg(I,Bt,Nt),ct=new Bg(ut),$=new dv(_,Pe,Ce,Gt,Bt,dt,ct),tt=new zv(_,ut),j=new mv,It=new yv(Gt),Pt=new Fg(_,Pe,Ce,Mt,k,d,l),Rt=new Sv(_,k,Bt),Wt=new Uv(I,ne,Bt,Mt),mt=new kg(I,Gt,ne),Ft=new Kg(I,Gt,ne),ne.programs=$.programs,_.capabilities=Bt,_.extensions=Gt,_.properties=ut,_.renderLists=j,_.shadowMap=Rt,_.state=Mt,_.info=ne}z();const st=new Dv(_,I);this.xr=st,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(V,W,!1))},this.getSize=function(A){return A.set(V,W)},this.setSize=function(A,F,X=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,W=F,e.width=Math.floor(A*G),e.height=Math.floor(F*G),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(V*G,W*G).floor()},this.setDrawingBufferSize=function(A,F,X){V=A,W=F,G=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(At)},this.setViewport=function(A,F,X,q){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,F,X,q),Mt.viewport(C.copy(At).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(qt)},this.setScissor=function(A,F,X,q){A.isVector4?qt.set(A.x,A.y,A.z,A.w):qt.set(A,F,X,q),Mt.scissor(D.copy(qt).multiplyScalar(G).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){Mt.setScissorTest(he=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let q=0;if(A){let N=!1;if(R!==null){const rt=R.texture.format;N=rt===$c||rt===Kc||rt===Yc}if(N){const rt=R.texture.type,ft=rt===sn||rt===Wi||rt===fr||rt===pr||rt===Wc||rt===Xc,St=Pt.getClearColor(),B=Pt.getClearAlpha(),Q=St.r,ht=St.g,K=St.b;ft?(m[0]=Q,m[1]=ht,m[2]=K,m[3]=B,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Q,v[1]=ht,v[2]=K,v[3]=B,I.clearBufferiv(I.COLOR,0,v))}else q|=I.COLOR_BUFFER_BIT}F&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Pt.dispose(),j.dispose(),It.dispose(),ut.dispose(),Pe.dispose(),Ce.dispose(),k.dispose(),dt.dispose(),Wt.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ne),st.removeEventListener("sessionend",yi),rn.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=ne.autoReset,F=Rt.enabled,X=Rt.autoUpdate,q=Rt.needsUpdate,N=Rt.type;z(),ne.autoReset=A,Rt.enabled=F,Rt.autoUpdate=X,Rt.needsUpdate=q,Rt.type=N}function nt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Z(A){const F=A.target;F.removeEventListener("dispose",Z),wt(F)}function wt(A){Vt(A),ut.remove(A)}function Vt(A){const F=ut.get(A).programs;F!==void 0&&(F.forEach(function(X){$.releaseProgram(X)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,q,N,rt){F===null&&(F=_t);const ft=N.isMesh&&N.matrixWorld.determinant()<0,St=wi(A,F,X,q,N);Mt.setMaterial(q,ft);let B=X.index,Q=1;if(q.wireframe===!0){if(B=S.getWireframeAttribute(X),B===void 0)return;Q=2}const ht=X.drawRange,K=X.attributes.position;let Et=ht.start*Q,ae=(ht.start+ht.count)*Q;rt!==null&&(Et=Math.max(Et,rt.start*Q),ae=Math.min(ae,(rt.start+rt.count)*Q)),B!==null?(Et=Math.max(Et,0),ae=Math.min(ae,B.count)):K!=null&&(Et=Math.max(Et,0),ae=Math.min(ae,K.count));const Xt=ae-Et;if(Xt<0||Xt===1/0)return;dt.setup(N,q,St,X,B);let ee,te=mt;if(B!==null&&(ee=P.get(B),te=Ft,te.setIndex(ee)),N.isMesh)q.wireframe===!0?(Mt.setLineWidth(q.wireframeLinewidth*ve()),te.setMode(I.LINES)):te.setMode(I.TRIANGLES);else if(N.isLine){let Ct=q.linewidth;Ct===void 0&&(Ct=1),Mt.setLineWidth(Ct*ve()),N.isLineSegments?te.setMode(I.LINES):N.isLineLoop?te.setMode(I.LINE_LOOP):te.setMode(I.LINE_STRIP)}else N.isPoints?te.setMode(I.POINTS):N.isSprite&&te.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))te.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ct=N._multiDrawStarts,Lt=N._multiDrawCounts,bt=N._multiDrawCount,Me=B?P.get(B).bytesPerElement:1,fe=ut.get(q).currentProgram.getUniforms();for(let gt=0;gt<bt;gt++)fe.setValue(I,"_gl_DrawID",gt),te.render(Ct[gt]/Me,Lt[gt])}else if(N.isInstancedMesh)te.renderInstances(Et,Xt,N.count);else if(X.isInstancedBufferGeometry){const Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,Ct);te.renderInstances(Et,Xt,Lt)}else te.render(Et,Xt)};function xe(A,F,X){A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,Qi(A,F,X),A.side=vi,A.needsUpdate=!0,Qi(A,F,X),A.side=ln):Qi(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),p=It.get(X),p.init(F),M.push(p),X.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),A!==X&&A.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const q=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const rt=N.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){const St=rt[ft];xe(St,X,N),q.add(St)}else xe(rt,X,N),q.add(rt)}),p=M.pop(),q},this.compileAsync=function(A,F,X=null){const q=this.compile(A,F,X);return new Promise(N=>{function rt(){if(q.forEach(function(ft){ut.get(ft).currentProgram.isReady()&&q.delete(ft)}),q.size===0){N(A);return}setTimeout(rt,10)}Gt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let le=null;function mn(A){le&&le(A)}function Ne(){rn.stop()}function yi(){rn.start()}const rn=new Xu;rn.setAnimationLoop(mn),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(A){le=A,st.setAnimationLoop(A),A===null?rn.stop():rn.start()},st.addEventListener("sessionstart",Ne),st.addEventListener("sessionend",yi),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,R),p=It.get(A,M.length),p.init(F),M.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ot.setFromProjectionMatrix(J,Nn,F.reversedDepth),Y=this.localClippingEnabled,$t=ct.init(this.clippingPlanes,Y),g=j.get(A,y.length),g.init(),y.push(g),st.enabled===!0&&st.isPresenting===!0){const rt=_.xr.getDepthSensingMesh();rt!==null&&ji(rt,F,-1/0,_.sortObjects)}ji(A,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(et,it),Yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Yt&&Pt.addToRenderList(g,A),this.info.render.frame++,$t===!0&&ct.beginShadows();const X=p.state.shadowsArray;Rt.render(X,A,F),$t===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,N=g.transmissive;if(p.setupLights(),F.isArrayCamera){const rt=F.cameras;if(N.length>0)for(let ft=0,St=rt.length;ft<St;ft++){const B=rt[ft];Bs(q,N,A,B)}Yt&&Pt.render(A);for(let ft=0,St=rt.length;ft<St;ft++){const B=rt[ft];Zi(g,A,B,B.viewport)}}else N.length>0&&Bs(q,N,A,F),Yt&&Pt.render(A),Zi(g,A,F);R!==null&&T===0&&(Nt.updateMultisampleRenderTarget(R),Nt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,F),dt.resetDefaultState(),x=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],$t===!0&&ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ji(A,F,X,q){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ot.intersectsSprite(A)){q&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);const ft=k.update(A),St=A.material;St.visible&&g.push(A,ft,St,X,zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ot.intersectsObject(A))){const ft=k.update(A),St=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),zt.copy(ft.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(St)){const B=ft.groups;for(let Q=0,ht=B.length;Q<ht;Q++){const K=B[Q],Et=St[K.materialIndex];Et&&Et.visible&&g.push(A,ft,Et,X,zt.z,K)}}else St.visible&&g.push(A,ft,St,X,zt.z,null)}}const rt=A.children;for(let ft=0,St=rt.length;ft<St;ft++)ji(rt[ft],F,X,q)}function Zi(A,F,X,q){const N=A.opaque,rt=A.transmissive,ft=A.transparent;p.setupLightsView(X),$t===!0&&ct.setGlobalState(_.clippingPlanes,X),q&&Mt.viewport(C.copy(q)),N.length>0&&bi(N,F,X),rt.length>0&&bi(rt,F,X),ft.length>0&&bi(ft,F,X),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Bs(A,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Mn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?_i:sn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const rt=p.state.transmissionRenderTarget[q.id],ft=q.viewport||C;rt.setSize(ft.z*_.transmissionResolutionScale,ft.w*_.transmissionResolutionScale);const St=_.getRenderTarget(),B=_.getActiveCubeFace(),Q=_.getActiveMipmapLevel();_.setRenderTarget(rt),_.getClearColor(O),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Pt.render(X);const ht=_.toneMapping;_.toneMapping=fi;const K=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),$t===!0&&ct.setGlobalState(_.clippingPlanes,q),bi(A,X,q),Nt.updateMultisampleRenderTarget(rt),Nt.updateRenderTargetMipmap(rt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ae=0,Xt=F.length;ae<Xt;ae++){const ee=F[ae],te=ee.object,Ct=ee.geometry,Lt=ee.material,bt=ee.group;if(Lt.side===ln&&te.layers.test(q.layers)){const Me=Lt.side;Lt.side=tn,Lt.needsUpdate=!0,Ji(te,X,q,Ct,Lt,bt),Lt.side=Me,Lt.needsUpdate=!0,Et=!0}}Et===!0&&(Nt.updateMultisampleRenderTarget(rt),Nt.updateRenderTargetMipmap(rt))}_.setRenderTarget(St,B,Q),_.setClearColor(O,H),K!==void 0&&(q.viewport=K),_.toneMapping=ht}function bi(A,F,X){const q=F.isScene===!0?F.overrideMaterial:null;for(let N=0,rt=A.length;N<rt;N++){const ft=A[N],St=ft.object,B=ft.geometry,Q=ft.group;let ht=ft.material;ht.allowOverride===!0&&q!==null&&(ht=q),St.layers.test(X.layers)&&Ji(St,F,X,B,ht,Q)}}function Ji(A,F,X,q,N,rt){A.onBeforeRender(_,F,X,q,N,rt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(_,F,X,q,A,rt),N.transparent===!0&&N.side===ln&&N.forceSinglePass===!1?(N.side=tn,N.needsUpdate=!0,_.renderBufferDirect(X,F,q,N,A,rt),N.side=vi,N.needsUpdate=!0,_.renderBufferDirect(X,F,q,N,A,rt),N.side=ln):_.renderBufferDirect(X,F,q,N,A,rt),A.onAfterRender(_,F,X,q,N,rt)}function Qi(A,F,X){F.isScene!==!0&&(F=_t);const q=ut.get(A),N=p.state.lights,rt=p.state.shadowsArray,ft=N.state.version,St=$.getParameters(A,N.state,rt,F,X),B=$.getProgramCacheKey(St);let Q=q.programs;q.environment=A.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(A.isMeshStandardMaterial?Ce:Pe).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Q===void 0&&(A.addEventListener("dispose",Z),Q=new Map,q.programs=Q);let ht=Q.get(B);if(ht!==void 0){if(q.currentProgram===ht&&q.lightsStateVersion===ft)return Hs(A,St),ht}else St.uniforms=$.getUniforms(A),A.onBeforeCompile(St,_),ht=$.acquireProgram(St,B),Q.set(B,ht),q.uniforms=St.uniforms;const K=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(K.clippingPlanes=ct.uniform),Hs(A,St),q.needsLights=Ar(A),q.lightsStateVersion=ft,q.needsLights&&(K.ambientLightColor.value=N.state.ambient,K.lightProbe.value=N.state.probe,K.directionalLights.value=N.state.directional,K.directionalLightShadows.value=N.state.directionalShadow,K.spotLights.value=N.state.spot,K.spotLightShadows.value=N.state.spotShadow,K.rectAreaLights.value=N.state.rectArea,K.ltc_1.value=N.state.rectAreaLTC1,K.ltc_2.value=N.state.rectAreaLTC2,K.pointLights.value=N.state.point,K.pointLightShadows.value=N.state.pointShadow,K.hemisphereLights.value=N.state.hemi,K.directionalShadowMap.value=N.state.directionalShadowMap,K.directionalShadowMatrix.value=N.state.directionalShadowMatrix,K.spotShadowMap.value=N.state.spotShadowMap,K.spotLightMatrix.value=N.state.spotLightMatrix,K.spotLightMap.value=N.state.spotLightMap,K.pointShadowMap.value=N.state.pointShadowMap,K.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=ht,q.uniformsList=null,ht}function Hn(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=_o.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Hs(A,F){const X=ut.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function wi(A,F,X,q,N){F.isScene!==!0&&(F=_t),Nt.resetTextureUnits();const rt=F.fog,ft=q.isMeshStandardMaterial?F.environment:null,St=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ps,B=(q.isMeshStandardMaterial?Ce:Pe).get(q.envMap||ft),Q=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ht=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),K=!!X.morphAttributes.position,Et=!!X.morphAttributes.normal,ae=!!X.morphAttributes.color;let Xt=fi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xt=_.toneMapping);const ee=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,te=ee!==void 0?ee.length:0,Ct=ut.get(q),Lt=p.state.lights;if($t===!0&&(Y===!0||A!==b)){const Be=A===b&&q.id===x;ct.setState(q,A,Be)}let bt=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Lt.state.version||Ct.outputColorSpace!==St||N.isBatchedMesh&&Ct.batching===!1||!N.isBatchedMesh&&Ct.batching===!0||N.isBatchedMesh&&Ct.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ct.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ct.instancing===!1||!N.isInstancedMesh&&Ct.instancing===!0||N.isSkinnedMesh&&Ct.skinning===!1||!N.isSkinnedMesh&&Ct.skinning===!0||N.isInstancedMesh&&Ct.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ct.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ct.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ct.instancingMorph===!1&&N.morphTexture!==null||Ct.envMap!==B||q.fog===!0&&Ct.fog!==rt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ct.numPlanes||Ct.numIntersection!==ct.numIntersection)||Ct.vertexAlphas!==Q||Ct.vertexTangents!==ht||Ct.morphTargets!==K||Ct.morphNormals!==Et||Ct.morphColors!==ae||Ct.toneMapping!==Xt||Ct.morphTargetsCount!==te)&&(bt=!0):(bt=!0,Ct.__version=q.version);let Me=Ct.currentProgram;bt===!0&&(Me=Qi(q,F,N));let fe=!1,gt=!1,ie=!1;const Ht=Me.getUniforms(),Ie=Ct.uniforms;if(Mt.useProgram(Me.program)&&(fe=!0,gt=!0,ie=!0),q.id!==x&&(x=q.id,gt=!0),fe||b!==A){Mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ht.setValue(I,"projectionMatrix",A.projectionMatrix),Ht.setValue(I,"viewMatrix",A.matrixWorldInverse);const on=Ht.map.cameraPosition;on!==void 0&&on.setValue(I,vt.setFromMatrixPosition(A.matrixWorld)),Bt.logarithmicDepthBuffer&&Ht.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ht.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,gt=!0,ie=!0)}if(N.isSkinnedMesh){Ht.setOptional(I,N,"bindMatrix"),Ht.setOptional(I,N,"bindMatrixInverse");const Be=N.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ht.setValue(I,"boneTexture",Be.boneTexture,Nt))}N.isBatchedMesh&&(Ht.setOptional(I,N,"batchingTexture"),Ht.setValue(I,"batchingTexture",N._matricesTexture,Nt),Ht.setOptional(I,N,"batchingIdTexture"),Ht.setValue(I,"batchingIdTexture",N._indirectTexture,Nt),Ht.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&Ht.setValue(I,"batchingColorTexture",N._colorsTexture,Nt));const Ke=X.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&ot.update(N,X,Me),(gt||Ct.receiveShadow!==N.receiveShadow)&&(Ct.receiveShadow=N.receiveShadow,Ht.setValue(I,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ie.envMap.value=B,Ie.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Ie.envMapIntensity.value=F.environmentIntensity),gt&&(Ht.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&Vs(Ie,ie),rt&&q.fog===!0&&tt.refreshFogUniforms(Ie,rt),tt.refreshMaterialUniforms(Ie,q,G,W,p.state.transmissionRenderTarget[A.id]),_o.upload(I,Hn(Ct),Ie,Nt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(_o.upload(I,Hn(Ct),Ie,Nt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ht.setValue(I,"center",N.center),Ht.setValue(I,"modelViewMatrix",N.modelViewMatrix),Ht.setValue(I,"normalMatrix",N.normalMatrix),Ht.setValue(I,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Be=q.uniformsGroups;for(let on=0,Fo=Be.length;on<Fo;on++){const Si=Be[on];Wt.update(Si,Me),Wt.bind(Si,Me)}}return Me}function Vs(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ar(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,X){const q=ut.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ut.get(A.texture).__webglTexture=F,ut.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const X=ut.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const Rr=I.createFramebuffer();this.setRenderTarget=function(A,F=0,X=0){R=A,E=F,T=X;let q=!0,N=null,rt=!1,ft=!1;if(A){const B=ut.get(A);if(B.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(B.__webglFramebuffer===void 0)Nt.setupRenderTarget(A);else if(B.__hasExternalTextures)Nt.rebindTextures(A,ut.get(A.texture).__webglTexture,ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const K=A.depthTexture;if(B.__boundDepthTexture!==K){if(K!==null&&ut.has(K)&&(A.width!==K.image.width||A.height!==K.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(A)}}const Q=A.texture;(Q.isData3DTexture||Q.isDataArrayTexture||Q.isCompressedArrayTexture)&&(ft=!0);const ht=ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ht[F])?N=ht[F][X]:N=ht[F],rt=!0):A.samples>0&&Nt.useMultisampledRTT(A)===!1?N=ut.get(A).__webglMultisampledFramebuffer:Array.isArray(ht)?N=ht[X]:N=ht,C.copy(A.viewport),D.copy(A.scissor),U=A.scissorTest}else C.copy(At).multiplyScalar(G).floor(),D.copy(qt).multiplyScalar(G).floor(),U=he;if(X!==0&&(N=Rr),Mt.bindFramebuffer(I.FRAMEBUFFER,N)&&q&&Mt.drawBuffers(A,N),Mt.viewport(C),Mt.scissor(D),Mt.setScissorTest(U),rt){const B=ut.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,B.__webglTexture,X)}else if(ft){const B=F;for(let Q=0;Q<A.textures.length;Q++){const ht=ut.get(A.textures[Q]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Q,ht.__webglTexture,X,B)}}else if(A!==null&&X!==0){const B=ut.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,B.__webglTexture,X)}x=-1},this.readRenderTargetPixels=function(A,F,X,q,N,rt,ft,St=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(B=B[ft]),B){Mt.bindFramebuffer(I.FRAMEBUFFER,B);try{const Q=A.textures[St],ht=Q.format,K=Q.type;if(!Bt.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(K)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-q&&X>=0&&X<=A.height-N&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(F,X,q,N,at.convert(ht),at.convert(K),rt))}finally{const Q=R!==null?ut.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Q)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,q,N,rt,ft,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(B=B[ft]),B)if(F>=0&&F<=A.width-q&&X>=0&&X<=A.height-N){Mt.bindFramebuffer(I.FRAMEBUFFER,B);const Q=A.textures[St],ht=Q.format,K=Q.type;if(!Bt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(K))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.bufferData(I.PIXEL_PACK_BUFFER,rt.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(F,X,q,N,at.convert(ht),at.convert(K),0);const ae=R!==null?ut.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,ae);const Xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ff(I,Xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,rt),I.deleteBuffer(Et),I.deleteSync(Xt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){const q=Math.pow(2,-X),N=Math.floor(A.image.width*q),rt=Math.floor(A.image.height*q),ft=F!==null?F.x:0,St=F!==null?F.y:0;Nt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,ft,St,N,rt),Mt.unbindTexture()};const Cr=I.createFramebuffer(),Pr=I.createFramebuffer();this.copyTextureToTexture=function(A,F,X=null,q=null,N=0,rt=null){rt===null&&(N!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=N,N=0):rt=0);let ft,St,B,Q,ht,K,Et,ae,Xt;const ee=A.isCompressedTexture?A.mipmaps[rt]:A.image;if(X!==null)ft=X.max.x-X.min.x,St=X.max.y-X.min.y,B=X.isBox3?X.max.z-X.min.z:1,Q=X.min.x,ht=X.min.y,K=X.isBox3?X.min.z:0;else{const Ke=Math.pow(2,-N);ft=Math.floor(ee.width*Ke),St=Math.floor(ee.height*Ke),A.isDataArrayTexture?B=ee.depth:A.isData3DTexture?B=Math.floor(ee.depth*Ke):B=1,Q=0,ht=0,K=0}q!==null?(Et=q.x,ae=q.y,Xt=q.z):(Et=0,ae=0,Xt=0);const te=at.convert(F.format),Ct=at.convert(F.type);let Lt;F.isData3DTexture?(Nt.setTexture3D(F,0),Lt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Nt.setTexture2DArray(F,0),Lt=I.TEXTURE_2D_ARRAY):(Nt.setTexture2D(F,0),Lt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const bt=I.getParameter(I.UNPACK_ROW_LENGTH),Me=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fe=I.getParameter(I.UNPACK_SKIP_PIXELS),gt=I.getParameter(I.UNPACK_SKIP_ROWS),ie=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ee.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ee.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Q),I.pixelStorei(I.UNPACK_SKIP_ROWS,ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,K);const Ht=A.isDataArrayTexture||A.isData3DTexture,Ie=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const Ke=ut.get(A),Be=ut.get(F),on=ut.get(Ke.__renderTarget),Fo=ut.get(Be.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,on.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let Si=0;Si<B;Si++)Ht&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ut.get(A).__webglTexture,N,K+Si),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ut.get(F).__webglTexture,rt,Xt+Si)),I.blitFramebuffer(Q,ht,ft,St,Et,ae,ft,St,I.DEPTH_BUFFER_BIT,I.NEAREST);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||A.isRenderTargetTexture||ut.has(A)){const Ke=ut.get(A),Be=ut.get(F);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Cr),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pr);for(let on=0;on<B;on++)Ht?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.__webglTexture,N,K+on):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ke.__webglTexture,N),Ie?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Be.__webglTexture,rt,Xt+on):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Be.__webglTexture,rt),N!==0?I.blitFramebuffer(Q,ht,ft,St,Et,ae,ft,St,I.COLOR_BUFFER_BIT,I.NEAREST):Ie?I.copyTexSubImage3D(Lt,rt,Et,ae,Xt+on,Q,ht,ft,St):I.copyTexSubImage2D(Lt,rt,Et,ae,Q,ht,ft,St);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ie?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Lt,rt,Et,ae,Xt,ft,St,B,te,Ct,ee.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Lt,rt,Et,ae,Xt,ft,St,B,te,ee.data):I.texSubImage3D(Lt,rt,Et,ae,Xt,ft,St,B,te,Ct,ee):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,rt,Et,ae,ft,St,te,Ct,ee.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,rt,Et,ae,ee.width,ee.height,te,ee.data):I.texSubImage2D(I.TEXTURE_2D,rt,Et,ae,ft,St,te,Ct,ee);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,gt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ie),rt===0&&F.generateMipmaps&&I.generateMipmap(Lt),Mt.unbindTexture()},this.initRenderTarget=function(A){ut.get(A).__webglFramebuffer===void 0&&Nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Nt.setTextureCube(A,0):A.isData3DTexture?Nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Nt.setTexture2DArray(A,0):Nt.setTexture2D(A,0),Mt.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Mt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Qt=Math.PI*2,ce=(i,t,e)=>Math.max(t,Math.min(e,i)),Le=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),xt=(i,t,e)=>{const n=ce((e-i)/(t-i),0,1);return n*n*(3-2*n)};function nn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class Nv{context;master;sub;subs=[];dry;rumble;rain;gust;wash;hiss;undertow;distant;calls=[];below;motor;bow;stern;sky;right=new L;offset=new L;harmonics=[];rand=nn(952);lastImpact=-2;constructor(){const t=this.context=new AudioContext({latencyHint:"interactive"});t.state==="running"&&t.suspend(),this.master=t.createGain();const e=t.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=10,e.ratio.value=4,e.attack.value=.003,e.release.value=.36,this.master.gain.value=0,this.master.connect(e).connect(t.destination),this.sub=t.createGain(),this.sub.gain.value=0,this.sub.connect(this.master);for(const[n,s]of[[36,1],[54,.35]]){const r=t.createOscillator(),o=t.createGain();r.frequency.value=n,o.gain.value=s,r.connect(o).connect(this.sub),this.subs.push(r)}this.bow=t.createStereoPanner(),this.stern=t.createStereoPanner(),this.sky=t.createStereoPanner(),this.below=t.createStereoPanner();for(const n of[this.bow,this.stern,this.sky,this.below])n.connect(this.master);this.dry=t.createBuffer(2,t.sampleRate*6,t.sampleRate),this.rumble=t.createBuffer(2,t.sampleRate*6,t.sampleRate);for(let n=0;n<2;n++){const s=this.dry.getChannelData(n),r=this.rumble.getChannelData(n);let o=0;for(let l=0;l<s.length;l++)s[l]=this.rand()*2-1,o=o*.988+s[l]*.069,r[l]=o;const a=r[r.length-1]-r[0];for(let l=0;l<256;l++)r[l]+=a*(1-l/256)**2}this.rain=this.noise(this.dry,4210,"bandpass",.52),this.gust=this.noise(this.rumble,340,"bandpass",1.08),this.wash=this.noise(this.rumble,114,"lowpass",.7,this.stern),this.hiss=this.noise(this.dry,1170,"bandpass",.82,this.bow),this.undertow=this.noise(this.rumble,77,"lowpass",1.14),this.distant=t.createGain(),this.distant.gain.value=0,this.distant.connect(this.below);for(const n of[1,.51,.14]){const s=t.createOscillator(),r=t.createGain();r.gain.value=n,s.connect(r).connect(this.distant),this.calls.push(s)}this.motor=t.createGain(),this.motor.gain.value=0,this.motor.connect(this.stern);for(const n of[.3,.22,.11,.067,.039]){const s=t.createOscillator(),r=t.createGain();s.frequency.value=48,r.gain.value=n,s.connect(r).connect(this.motor),this.harmonics.push(s)}}start(){for(const t of[this.rain,this.gust,this.wash,this.hiss,this.undertow])t.source.start(0,this.rand()*5);for(const t of this.harmonics)t.start();for(const t of this.subs)t.start();for(const t of this.calls)t.start()}noise(t,e,n,s,r=this.master){const o=this.context,a=o.createBufferSource(),l=o.createBiquadFilter(),c=o.createGain();return c.gain.value=0,l.type=n,l.frequency.value=e,l.Q.value=s,a.buffer=t,a.loop=!0,a.connect(l).connect(c).connect(r),{filter:l,gain:c,source:a}}hit(t,e,n,s,r=!1,o=this.sky){const{source:a,filter:l,gain:c}=this.noise(r?this.dry:this.rumble,n,"lowpass",1.1,o),h=t+Math.min(.102,s*.053);c.gain.setValueAtTime(1e-5,t),c.gain.exponentialRampToValueAtTime(e,h),c.gain.exponentialRampToValueAtTime(1e-4,t+s),l.frequency.setValueAtTime(n,h),l.frequency.exponentialRampToValueAtTime(n*.41,t+s),a.playbackRate.value=.77+this.rand()*.31,a.start(t,this.rand()*5),a.stop(t+s+.1),a.onended=()=>{a.disconnect(),l.disconnect(),c.disconnect()}}wind=1;rainLevel=1;cinema=null;update(t,e,n,s,r,o,a,l){const c=this.context.currentTime,h=r.position,u=this.right.set(1,0,0).applyQuaternion(r.quaternion),f=this.offset,{whale:d,rumble:m}=a,v=l>0,g=this.cinema;if(this.sub.gain.setTargetAtTime(g?.6*g.sub:0,c,.5),this.undertow.gain.gain.setTargetAtTime(Math.max(.79*l+.64*m,g?1.1*g.rumble:0),c,.16),this.undertow.filter.frequency.setTargetAtTime(v?64:74+m*98,c,.21),d.visibility>0){f.copy(d.center).sub(h),this.below.pan.setTargetAtTime(f.normalize().dot(u)*.84,c,.19);const D=t%17.3,U=77-26*xt(3.2,9.7,D)+3.6*Math.sin(1.1*D)+.61*Math.sin(11.1*D),O=xt(1.9,4.7,D)*(1-xt(6.4,11.2,D));for(const[H,V]of this.calls.entries())V.frequency.setTargetAtTime(U*(H+1)+H*.84,c,.093);this.distant.gain.setTargetAtTime(.059*O*d.visibility,c,.29)}else this.distant.gain.setTargetAtTime(0,c,.13);e.local(f,0,.85,-5.4).sub(h);const p=ce(32/(10+f.length()),.39,1.54);this.bow.pan.setTargetAtTime(ce(f.normalize().dot(u)*1.72,-.81,.81),c,.081),e.local(f,0,.35,4.7).sub(h);const y=ce(25/(9+f.length()),.3,1.54);this.stern.pan.setTargetAtTime(ce(f.normalize().dot(u)*1.72,-.81,.81),c,.081),s&&this.sky.pan.setTargetAtTime(f.copy(o).sub(h).normalize().dot(u)*.65,c,.015);const M=xt(0,12,Math.abs(e.speed)),_=Math.abs(e.throttle),w=e.impact,E=ce(.08*Math.abs(e.heaveVelocity),0,1),T=(.48+.21*n+.15*Math.sin(t*.77)+.09*Math.sin(t*1.91)+.09*E+.54*m)*this.wind;this.rain.gain.gain.setTargetAtTime((.059+.075*T)*this.rainLevel,c,.26),this.gust.gain.gain.setTargetAtTime(.18+.25*T,c,.44),this.gust.filter.frequency.setTargetAtTime(132+487*T,c,.39),this.wash.gain.gain.setTargetAtTime((.24+.27*E+.29*w)*y,c,.157),this.hiss.gain.gain.setTargetAtTime((.041+.226*w+.11*M*e.bowContact)*p,c,.095),this.hiss.filter.frequency.setTargetAtTime(980+1221*w+M*414,c,.095);const R=e.stage.list[0].sound,b=(31+(e.rpm-650)/5750*34+M*5+Math.sin(t*9)*(.34+R.growl*1.8))*R.pitch,C=Math.sqrt(e.stage.list.length);this.motor.gain.setTargetAtTime((.052+M*.052+_*.058)*y*(.8+.2*C),c,.21);for(let D=0;D<this.harmonics.length;D++)this.harmonics[D].frequency.setTargetAtTime(b*(D+1)+D*.263,c,.28);if(e.slam>.265&&t-this.lastImpact>.51&&(this.lastImpact=t,this.hit(c,.64*e.slam*p,155,1.18,!1,this.bow),this.hit(c+.032,.47*e.slam*p,2461,1.98,!0,this.bow)),s){this.hit(c,1.31,190,2.1),this.hit(c+.048,.48,1147,1.46,!0);for(let D=0;D<10;D++)this.hit(c+.16+D*.297+this.rand()*.17,(1-D*.075)*1.38,59+this.rand()*62,2.17+this.rand()*3.8)}}fade(t){const e=this.context.currentTime;this.master.gain.setTargetAtTime(t?.56:0,e,t?.175:.055)}}class kv{mix;started=!1;running=!1;muted=!1;paused=!1;nextThunder=1/0;cinema=null;constructor(){this.prepare()}prepare(){if(window.AudioContext)try{this.mix??=new Nv}catch{}}unlock(){this.muted||(this.mix||this.prepare(),this.mix&&(this.started||(this.mix.start(),this.started=!0),this.sync()))}toggle(){return this.muted=!this.muted,this.unlock(),this.sync(),!this.muted}pause(t){this.paused=t,this.sync()}sync(){if(!this.mix||!this.started)return;const t=!this.paused&&!this.muted;t!==this.running&&(this.mix.fade(t),this.running=t),this.paused&&this.mix.context.state==="running"&&this.mix.context.suspend(),!this.paused&&this.mix.context.state!=="running"&&this.mix.context.resume()}update(t,e,n,s,r,o,a,l){s>0&&(this.nextThunder=t+s);const c=t>=this.nextThunder;c&&(this.nextThunder=1/0),this.mix&&(this.mix.wind=this.wind,this.mix.rainLevel=this.rainLevel,this.mix.cinema=this.cinema),this.started&&!this.paused&&this.mix?.update(t,e,n,c,r,o,a,l)}wind=1;rainLevel=1}function Ov(i,t,e){const n=[],s=[],r=[],o=[];function a(f,d,m,v){if(m===0){v.push(d);return}const g=d[0]-f[0],p=d[1]-f[1],y=(t()+t()-1)*.312,M=[(f[0]+d[0])*.5-p*y,(f[1]+d[1])*.5+g*y,(f[2]+d[2])*.5+Math.hypot(g,p)*(t()-.5)*.39];a(f,M,m-1,v),a(M,d,m-1,v)}function l(f,d,m,v,g){const p=[f];a(f,d,v,p);const y=n.length/3;for(let M=0;M<p.length;M++){const _=p[Math.max(0,M-1)],w=p[Math.min(M+1,p.length-1)],E=w[0]-_[0],T=w[1]-_[1],R=M/(p.length-1),x=m*(v>=7?1:1-.68*R),b=(.58+x*1.75)/Math.max(1e-5,Math.hypot(E,T));for(const C of[-1,1])n.push(p[M][0]-C*T*b,p[M][1]+C*E*b,p[M][2]),s.push(C),r.push(x*(.83+t()*.35));if(M>0){const C=y+(M-1)*2;o.push(C,C+1,C+2,C+2,C+1,C+3)}}for(let M=0;M<g;M++){const _=p[Math.floor((.05+t()*.76)*(p.length-1))],w=t()<.5?-1:1,E=Math.hypot(d[1]-f[1],d[0]-f[0])*(.18+t()*.39),T=[_[0]+E*(.19+t()*.97)*w,_[1]-E*t(),_[2]+E*(t()-.5)];l(_,T,m*(.18+.29*t()),Math.max(3,v-2),v>=7?3:0)}}const c=[0,i,0],h=[(-.43+t()*.83)*i,-12,9*t()];l(c,h,e,7,7);for(const f of[-1,1])l(c,[f*i*t()*.81,i*(.63+t()*.72),11],.48,6,3);const u=new Re;return u.setAttribute("position",new oe(n,3)),u.setAttribute("side",new oe(s,1)),u.setAttribute("intensity",new oe(r,1)),u.setIndex(o),u}function Bv(i){if(i<0||i>1.6)return 0;const t=.48*xt(0,.031,i)*(1-xt(.043,.115,i)),e=Math.max(0,i-.108),n=Math.exp(-4.25*e)*xt(.089,.117,i),s=.24*xt(.305,.343,i)*Math.exp(-6.83*Math.max(0,i-.343));return t+n+s}class Hv{next=.63;start=-5;random;weather;world;boltLight={value:0};direction=new L;first=!0;strength=1;deepStrike=!1;illuminate=!1;reveal=0;pressure=0;enabled;mesh;constructor(t,e=!0,n=568){this.random=nn(n),this.weather=nn(n^1940555508),this.world=t,this.enabled=e,this.mesh=new Kt(new Re,new Ue({uniforms:{uCurrent:this.boltLight},side:ln,transparent:!0,depthWrite:!1,blending:bo,forceSinglePass:!0,vertexShader:`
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
        }`})),this.mesh.visible=!1,this.mesh.renderOrder=1,this.mesh.frustumCulled=!1}allowed=!0;frenzy=0;update(t,e,n,s=!0){let r=0;const o=this.enabled&&this.allowed;if(o||(this.deepStrike=!1),(!o||!s)&&(this.illuminate=!1),t>=this.next&&o){const c=this.weather,h=this.deepStrike=!this.first&&c()<.156;this.illuminate=h&&s;const u=this.first?-.248:c()*Qt,f=h?180+c()*178:this.first?726:456+c()*519,d=(h?.34:this.first?.17:.145+c()*.193)*f;this.mesh.position.set(n.x+f*Math.sin(u),0,n.z-f*Math.cos(u)),this.mesh.rotation.y=-u,this.mesh.geometry.dispose(),this.mesh.geometry=Ov(d,this.random,f*.00193),this.strength=h?2.24:this.first?.95:.74+c()*.28,this.first=!1,this.start=t,this.next=t+((h?9:5.2)+c()*7.7)*(1-.88*this.frenzy),this.direction.copy(this.mesh.position),this.direction.y=d,r=f/343}const a=t-this.start;this.reveal=this.illuminate?xt(.015,.23,a)*(1-xt(1.8,4.34,a)):0,this.pressure=this.illuminate?xt(0,.35,a)*(1-xt(1.7,5.4,a)):0;const l=o?this.deepStrike?xt(0,.055,a)*Math.exp(-2.94*Math.max(0,a-.105)):Bv(a):0;return l>0?this.world.uBolt.value.copy(this.direction).sub(e).normalize():this.world.uBolt.value.copy(this.world.uLight.value),this.mesh.visible=l>.013,this.world.uFlash.value=l*this.strength*1.02,this.boltLight.value=l*12.4,r}}const Cn=`uniform float uTime, uFlash, uStorm, uHaze, uClear, uCloud, uFade, uVortex, uSeaRise, uStars, uDusk;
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
`;function Vv(i,t){const e=new Jp,n=nn(676),s=t?20700:37100;e.setAttribute("position",new oe([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),e.setIndex([0,1,2,2,1,3]);const r=new Float32Array(s*4);for(let a=0;a<r.length;a++)r[a]=n();e.setAttribute("seed",new Rc(r,4)),e.instanceCount=s;const o=new Kt(e,new Ue({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:Cn+`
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
      }`}));return o.frustumCulled=!1,o.renderOrder=5,o}const Gv=`varying vec3 vRay;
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
`;function Wv(i){const t=new Kt(new Po(50,32,16),new Ue({uniforms:i,side:tn,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 vRay;
      void main() {
        vRay = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        // The dome is drawn without depth: pin it to the far clip plane so
        // the camera's near plane (700 m in the far pass) never clips it.
        gl_Position.z = gl_Position.w * .99999;
      }`,fragmentShader:Cn+Gv}));return t.renderOrder=-10,t.frustumCulled=!1,t}const Pn=.514444,ju=745.7,Xv=3.28084,Ve={stock:{key:"stock",name:"Pilot hull",bareMassKg:8200,waterlineM:11.1,planeStartKn:0,planeEndKn:26,planeMax:.55,wallSpeedKn:27,humpDrag:.3,planeRelief:.3,thrustFloorKn:7,bollardNPerHp:32,turnRateMul:1,skidOnPlane:.25,maxPlaningWaveM:3,waveEntryMul:1,draftM:1,slamDamageMul:.001,tankL:900},gofast:{key:"gofast",name:"Go-fast hull",bareMassKg:2600,waterlineM:9.2,planeStartKn:16,planeEndKn:28,planeMax:1,wallSpeedKn:95,humpDrag:1.6,planeRelief:.84,maxPlaningWaveM:2.2,thrustFloorKn:12,bollardNPerHp:24,turnRateMul:1.5,skidOnPlane:1.1,waveEntryMul:.4,draftM:.7,slamDamageMul:.0055,tankL:520},har9a:{key:"har9a",name:"HAR9A hull (arcade)",bareMassKg:2600,waterlineM:9.2,planeStartKn:16,planeEndKn:28,planeMax:1,wallSpeedKn:1500,humpDrag:1.6,planeRelief:.84,maxPlaningWaveM:3.5,thrustFloorKn:12,bollardNPerHp:24,turnRateMul:1.5,skidOnPlane:1.1,waveEntryMul:.4,draftM:.7,slamDamageMul:.0055,tankL:520}},de={propEfficiency:.55,asternPowerFraction:.55,asternDragMul:5,humpTrimRad:.11,planeLiftM:.24,idleRpm:650,heatThrottle:.78,heatPerS:.02,coolPerS:.07,coolSpeedMs:15,overheatPowerMul:.45,overheatClear:.6,idleBurnFraction:.1,refuelLPerS:60,launchArmMinS:1.6,launchArmMaxS:4.5,launchArmMaxSpeedKn:9,launchBurstS:2.6,launchBurstThrustMul:1.4,launchMaxRudder:.45,launchRechargeS:45,liftoffMaxS:7,stormWaveHeightM:3.2,maxStepM:1.6,damageDragMul:.6};function qv(i){return 1.34*Math.sqrt(i*Xv)}const ol={f115:{brand:"Yamaha",model:"F115",hp:115,weightKg:171,cylinders:4,displacementL:1.832,maxRpm:6300,wotRpmLow:5300,burnLPerH:36,burnEstimated:!0,sound:{pitch:1,growl:.2},size:1},f200:{brand:"Yamaha",model:"F200",hp:200,weightKg:227,cylinders:4,displacementL:2.785,maxRpm:6e3,wotRpmLow:5e3,burnLPerH:70,burnEstimated:!0,sound:{pitch:.92,growl:.3},size:1.15},f300:{brand:"Yamaha",model:"F300",hp:300,weightKg:254,cylinders:6,displacementL:4.169,maxRpm:6e3,wotRpmLow:5e3,burnLPerH:100,burnEstimated:!0,sound:{pitch:.8,growl:.4},size:1.3},df300ap:{brand:"Suzuki",model:"DF300AP",hp:300,weightKg:274,cylinders:6,displacementL:4.028,maxRpm:6300,wotRpmLow:5700,burnLPerH:103,burnEstimated:!0,sound:{pitch:.82,growl:.45},size:1.32},df350a:{brand:"Suzuki",model:"DF350A",hp:350,weightKg:330,cylinders:6,displacementL:4.39,maxRpm:6300,wotRpmLow:5700,burnLPerH:125,burnEstimated:!0,sound:{pitch:.78,growl:.5},size:1.4},racing450r:{brand:"Mercury Racing",model:"450R",hp:450,weightKg:313,cylinders:8,displacementL:4.6,maxRpm:6400,wotRpmLow:5800,burnLPerH:165,burnEstimated:!0,sound:{pitch:.7,growl:.85},size:1.45},verado600:{brand:"Mercury",model:"Verado V12 600",hp:600,weightKg:572,cylinders:12,displacementL:7.6,maxRpm:6400,wotRpmLow:5600,burnLPerH:212,burnEstimated:!0,sound:{pitch:.6,growl:.55},size:1.7},xto425:{brand:"Yamaha",model:"XTO 425",hp:425,weightKg:453,cylinders:8,displacementL:5.559,maxRpm:6e3,wotRpmLow:5e3,burnLPerH:160,burnEstimated:!0,sound:{pitch:.66,growl:.7},size:1.55}},al=[{key:"stock",name:"Di serie",badge:"",hull:"stock",motors:["f115"],heatMul:.5,topSpeedKn:22,arcadeMul:1,mismatch:0,blurb:"Calma, pesante, docile: 22 kn"},{key:"one",name:"Livello 1",badge:"LIVELLO 1",hull:"stock",motors:["f200"],heatMul:.6,topSpeedKn:32,arcadeMul:1,mismatch:0,blurb:"Più scattante: 32 kn"},{key:"two",name:"Livello 2",badge:"LIVELLO 2",hull:"stock",motors:["f300"],heatMul:.8,topSpeedKn:43,arcadeMul:1,mismatch:0,blurb:"Scia più larga, prua che si alza un po’: 43 kn"},{key:"three",name:"Livello 3",badge:"LIVELLO 3",hull:"stock",motors:["df300ap","df300ap"],heatMul:1.4,topSpeedKn:56,arcadeMul:1,mismatch:0,blurb:"Due Suzuki: 56 kn"},{key:"nitro",name:"Nitro",badge:"NITRO",hull:"gofast",motors:["racing450r","racing450r","racing450r","racing450r"],heatMul:3.2,topSpeedKn:99,arcadeMul:1,mismatch:0,blurb:"Scafo da corsa, 4× 450R: 99 kn"},{key:"har9a",name:"Modalità HAR9A",badge:"HAR9A",hull:"har9a",motors:["verado600","verado600","verado600","verado600"],heatMul:3.2,topSpeedKn:500,arcadeMul:10,mismatch:0,blurb:"Quattro V12 600: 500 kn, da fermo tieni premuto Maiusc per armare il lancio"},{key:"mixed",name:"Eliche spaiate",badge:"HAR9A?",hull:"gofast",motors:["xto425","xto425","xto425","df350a"],heatMul:3.2,topSpeedKn:250,arcadeMul:4,mismatch:1,blurb:"Tre Yamaha e un Suzuki, 250 kn: tira da un lato"}],Yv=ol[al[0].motors[0]].hp,Kv=ol[al[0].motors[0]].weightKg;function $v(i){const t=new Map;for(const e of i){const n=`${e.brand} ${e.model}`;t.set(n,(t.get(n)??0)+1)}return[...t].map(([e,n])=>`${n}× ${e}`).join(" + ")}function jv(i){const t=i.motors.map(r=>ol[r]),e=t.reduce((r,o)=>r+o.hp,0),n=t.reduce((r,o)=>r+o.weightKg,0),s=t.reduce((r,o)=>r+o.burnLPerH,0);return{...i,list:t,totalHp:e,motorWeightKg:n,massAddKg:n-Kv,massKg:Ve[i.hull].bareMassKg+n,burnLPerH:s,powerMul:e/Yv,setupName:`${$v(t)}, ${e.toLocaleString("it-IT")} hp`}}const lr=al.map(jv);function Zv(i){return i==="on"?lr[1]:lr.find(t=>t.key===i)??lr[0]}const Zu=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Ju(i){return(i.planeStartKn>0?i.planeStartKn:qv(i.waterlineM))*Pn}function Qu(i,t,e=1){return Zu(Ju(t),t.planeEndKn*Pn,Math.abs(i))*t.planeMax*e}function Jv(i,t){return Zu(Ju(t),t.planeEndKn*Pn,Math.abs(i))}function td(i,t,e=1,n=t.wallSpeedKn){const s=Math.abs(i),r=1+Math.pow(s/(n*Pn),6),o=Jv(s,t),a=t.humpDrag*4*o*(1-o),l=1-t.planeRelief*Qu(s,t,e);return r*l+a}function Qv(i,t,e,n=1,s=e.wallSpeedKn){return i*t*t*td(t,e,n,s)}const qi=(i,t,e)=>Math.max(t,Math.min(e,i)),tx=(i,t,e)=>{const n=qi((e-i)/(t-i),0,1);return n*n*(3-2*n)};function ed(i,t,e,n){const s=e.thrustFloorKn*Pn,r=i*de.propEfficiency/Math.max(Math.abs(t),s);return Math.min(r,e.bollardNPerHp*n)}function nd(i){return Math.max(Ve[i.hull].wallSpeedKn,1.45*i.topSpeedKn)}function ex(i){const t=Ve[i.hull],e=i.topSpeedKn*Pn;return ed(i.totalHp*ju*i.arcadeMul,e,t,i.totalHp*i.arcadeMul)/(e*e*td(e,t,1,nd(i)))}const ph=new Map;function nx(i){let t=ph.get(i.key);return t===void 0&&ph.set(i.key,t=ex(i)),t}function ix(i,t,e,n=1,s=0,r=1){const o=Ve[e.hull],a=qi(Math.abs(t),0,1)*(t<0?de.asternPowerFraction:1),l=e.totalHp*ju*a*n*e.arcadeMul,c=a>0?Math.sign(t)*ed(l,i,o,e.totalHp*n*a*e.arcadeMul):0,h=Qv(nx(e),i,o,r,nd(e))*(1+s*de.damageDragMul)*(i<0?de.asternDragMul:1);return(c-h*Math.sign(i))/e.massKg}function id(i,t,e=1){return Qu(i,Ve[t.hull],e)}function sx(i,t,e,n=0){const s=Math.max(...e.list.map(l=>l.maxRpm)),r=e.topSpeedKn*Pn,o=.72+.28*qi(Math.abs(t)/r,0,1),a=Math.pow(qi(Math.abs(i),0,1),.7)*o;return de.idleRpm+(s-de.idleRpm)*Math.max(a,n*.62)}function rx(i,t,e,n,s){const r=Math.abs(t),o=r>de.heatThrottle?de.heatPerS*n.heatMul*((r-de.heatThrottle)/(1-de.heatThrottle))*(1+.6*(1-id(e,n))):0,a=de.coolPerS*(.5+.5*qi(Math.abs(e)/de.coolSpeedMs,0,1)),l=qi(i.heat+(o-a)*s,0,1),c=i.overheated?l>de.overheatClear:l>=1;return{heat:l,overheated:c}}function ox(i,t){const e=qi(Math.abs(i),0,1);return t.burnLPerH*(de.idleBurnFraction+(1-de.idleBurnFraction)*Math.pow(e,1.6))}function ax(i,t,e,n,s){const r=Ve[e.hull];return s?Math.min(r.tankL,i+de.refuelLPerS*n):Math.max(0,i-ox(t,e)/3600*n)}function cx(i,t,e,n){const s=Math.abs(e)/Pn/30,r=Math.min(s,40);return i*t*r*r*Ve[n.hull].slamDamageMul}function sd(i,t){const e=Ve[t.hull].maxPlaningWaveM;return 1-.7*tx(e*.8,e*1.6,i)}function lx(i,t){return sd(i,t)>.6}const hx=()=>({phase:"idle",t:0,charge:1,spin:0});function ux(i,t,e){const n=Ve[t.stage.hull].key==="har9a",s=i.phase==="ignite"||i.phase==="liftoff"?i.charge:Math.min(1,i.charge+e/de.launchRechargeS),r=i.t+e;switch(i.phase){case"idle":return t.held&&n&&s>=1&&t.seaOk&&Math.abs(t.speedMs)<de.launchArmMaxSpeedKn*Pn?{phase:"arming",t:0,charge:s,spin:0}:{...i,t:r,charge:s,spin:0};case"arming":return t.held?r>de.launchArmMaxS?{phase:"failed",t:0,charge:s*.5,spin:0}:{...i,t:r,charge:s,spin:0}:r<de.launchArmMinS?{phase:"idle",t:0,charge:s,spin:0}:Math.abs(t.rudder)>de.launchMaxRudder?{phase:"failed",t:0,charge:0,spin:Math.sign(t.rudder)*1.4}:{phase:"ignite",t:0,charge:0,spin:0};case"ignite":return r>=de.launchBurstS?{phase:"liftoff",t:0,charge:0,spin:0}:{...i,t:r,spin:0};case"liftoff":return t.plane>=.9||r>de.liftoffMaxS?{phase:"cooldown",t:0,charge:0,spin:0}:{...i,t:r,spin:0};case"cooldown":return s>=1?{phase:"idle",t:0,charge:s,spin:0}:{...i,t:r,charge:s,spin:0};case"failed":return r>1.2?{phase:"cooldown",t:0,charge:s,spin:0}:{...i,t:r,charge:s,spin:0}}}function dx(i){return i.phase==="ignite"?de.launchBurstThrustMul:1}function fx(i){return i.phase==="arming"?0:i.phase==="ignite"||i.phase==="liftoff"?1:null}const Er=[];for(const[i,t,e]of[[5.55,1.7,.94],[3.42,1.86,1.06],[1.18,1.9,1.1],[-1.18,1.8,1.1],[-3.42,1.52,1.06],[-5.55,.78,.94]])for(const n of[-1,-.39,.39,1])Er.push({x:t*n,z:i,weight:e});const px=Er.reduce((i,t)=>i+t.weight,0),mx=Er.reduce((i,t)=>i+t.weight*t.x*t.x,0),gx=Er.reduce((i,t)=>i+t.weight*t.z*t.z,0),$n=1.75;class vx{position=new L;attitude=new hn;euler=new qe(0,0,0,"YXZ");speed=8.6*$n;throttle=.54;rudder=0;heading=0;yawRate=0;pitch=0;roll=0;heaveVelocity=0;sinkM=0;capsizeRad=0;pitchRate=0;rollRate=0;drift=0;level=0;bowWater=0;previousDepth=0;carrier=0;initialized=!1;autoCruise=!0;clock=0;power=1;stage=lr[0];heat={heat:0,overheated:!1};fuelL=Ve.stock.tankL;damage=0;launch=hx();plane=0;rpm=de.idleRpm;trim=0;lift=0;waveHeightM=0;refuelling=!1;impact=0;slam=0;bowContact=0;course=new L;get knots(){return this.speed/Pn}setStage(t){const e=this.fuelL/Ve[this.stage.hull].tankL;this.stage=t,this.power=t.powerMul,this.fuelL=e*Ve[t.hull].tankL}moor(){this.autoCruise=!1,this.speed=0,this.throttle=0}advance(t,e){this.clock+=t;const n=Ve[this.stage.hull];e.thrust!==0&&(this.autoCruise=!1);let s=this.autoCruise?.54:e.thrust;const r=lx(this.waveHeightM,this.stage);this.launch=ux(this.launch,{held:e.launch===!0,speedMs:this.speed,rudder:this.rudder,plane:this.plane,seaOk:r,stage:this.stage},t);const o=fx(this.launch);o!==null&&(s=o,this.autoCruise=!1),this.launch.spin!==0&&(this.yawRate+=this.launch.spin),this.throttle=Le(this.throttle,s,s<this.throttle?3.8:2.4,t),this.rudder=Le(this.rudder,e.turn,4.8,t),this.heat=rx(this.heat,this.throttle,this.speed,this.stage,t),this.fuelL=ax(this.fuelL,this.throttle,this.stage,t,this.refuelling),this.refuelling&&(this.damage=Math.max(0,this.damage-t*.05));const a=dx(this.launch)*(this.heat.overheated?de.overheatPowerMul:1)*(this.fuelL>0?1:0),l=sd(this.waveHeightM,this.stage);this.plane=id(this.speed,this.stage,l),this.rpm=sx(this.throttle,this.speed,this.stage,this.launch.phase==="arming"?xt(0,de.launchArmMinS,this.launch.t):0);const c=this.pitch-this.trim-xt(3,12,this.speed/$n)*.058,h=this.speed>0?(.47*xt(.18,.48,c)+this.impact*.24*this.bowContact)*n.waveEntryMul:0;let u=this.speed/$n;const f=ix(this.speed,this.throttle,this.stage,a,this.damage,l),d=u*(h+Math.abs(this.rudder)*.069)+c*Math.min(4,Math.abs(u)*.64);u+=(f/$n-d)*t,this.speed=u*$n;const m=this.stage.topSpeedKn*Pn,v=this.plane*xt(.3,1,Math.abs(this.speed)/m),g=ce(Math.abs(u)/7,.155,1.15)*n.turnRateMul/(1+v*n.skidOnPlane*2),p=this.stage.mismatch*.05*Math.sin(this.clock*1.7)*xt(0,10,Math.abs(this.speed));this.yawRate=Le(this.yawRate,this.rudder*g*.48*(u<-.28?-1:1)+p,2.6,t),this.heading+=this.yawRate*t;const y=1+this.plane*n.skidOnPlane*Math.abs(this.rudder)*2.5+this.stage.mismatch*.4,M=.5*Math.abs(u)+.5;this.drift=Le(this.drift,ce(-u*this.yawRate*.24*y-this.roll*1.72,-M,M),1.6,t);const _=Math.sin(this.heading),w=Math.cos(this.heading);this.course.set(u*_+this.drift*w-.23,0,-u*w+this.drift*_+.47).multiplyScalar($n),this.position.addScaledVector(this.course,t);const E=this.plane/Math.max(.01,n.planeMax),T=4*E*(1-E),R=Math.min(1,n.humpDrag/1.6),x=this.launch.phase==="arming"?xt(0,de.launchArmMinS,this.launch.t)*.08:0;this.trim=Le(this.trim,de.humpTrimRad*T*R+.02*this.plane+x,3,t),this.lift=Le(this.lift,de.planeLiftM*this.plane*(n.planeMax<1?.35:1),2.5,t)}followWave(t){const e=this.position,n=t.rogue?.height(e.x,e.z)??0,s=n-this.carrier;this.carrier=n,e.y+=s,this.level+=s,this.bowWater+=s}step(t,e,n){this.advance(t,n),this.followWave(e);const s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.position,a=xt(0,18,Math.abs(this.carrier));let l=0,c=0,h=0,u=0;for(const x of Er){const{x:b,z:C,weight:D}=x,U=e.height(o.x+r*b-s*C,o.z+s*b+r*C);l+=D*U,c+=D*b*U,h+=D*C*U,C<-5&&(u+=U*.25)}const f=l/px,d=xt(3,12,this.speed/$n),m=f-.153+d*.082+this.lift-this.sinkM,v=ce(Math.atan(-h/gx)*.94+d*.058+this.trim,-.52-.49*a,.55+.5*a),g=ce(Math.atan(c/mx)*.76-this.yawRate*this.speed/$n*.037,-.72-.24*a,.72+.24*a)+this.capsizeRad;this.initialized||(o.y=this.level=m,this.pitch=v,this.roll=g,this.bowWater=u,this.previousDepth=u-o.y-5.55*Math.sin(this.pitch),this.initialized=!0);const p=Math.max(.001,t),y=ce((m-this.level)/p,-9,9),M=(u-this.bowWater)/p-this.heaveVelocity-5.55*this.pitchRate;this.bowWater=u,this.level=m;const _=Math.max(1,Math.ceil(t*100)),w=t/_;for(let x=0;x<_;x++){const b=m-o.y,C=b*88+(y*.69-this.heaveVelocity)*12.7;this.heaveVelocity+=ce(C,-9.81-13*xt(.1,1.2,-b),38)*w,this.heaveVelocity=ce(this.heaveVelocity,-10.5,8.5),o.y+=this.heaveVelocity*w;const D=v-this.pitch;this.pitchRate+=(D*77-this.pitchRate*11.45)*w,this.rollRate+=((g-this.roll)*34-this.rollRate*6.1)*w,this.pitch+=this.pitchRate*w,this.roll+=this.rollRate*w}const E=o.y-m;if(E>.54){const x=E-.54,b=1-Math.exp(-12*t*x);o.y-=x*b,this.heaveVelocity=Le(this.heaveVelocity,Math.min(y,0),b*22,t)}o.y<m-.67&&(o.y=m-.67,this.heaveVelocity=Math.max(this.heaveVelocity,Math.min(4,y*.55)));const T=u-o.y-5.55*Math.sin(this.pitch),R=xt(-.97,.12,T);if(this.bowContact=xt(-1.4,-.25,T),this.slam=Math.max(0,xt(1.9,10,M)*R*xt(0,.3,T-this.previousDepth+.16)),this.impact=Math.max(this.slam,this.impact*Math.exp(-t*3.1)),this.previousDepth=T,this.slam>.2){const x=cx(this.slam,this.waveHeightM,this.speed,this.stage);this.damage=Math.min(1,this.damage+x*t),this.stage.arcadeMul<=1&&(this.speed*=Math.exp(-Math.min(x*40,21)*t*this.plane))}this.attitude.setFromEuler(this.euler.set(this.pitch,-this.heading,this.roll))}local(t,e,n,s){return t.set(e,n,s).applyQuaternion(this.attitude).add(this.position)}}class xx{x=0;z=0;nx=0;nz=-1;distance=0;amplitude=0;phase=0;spacing=6350;seed=0;leading=0;current=NaN;peak=0;offset=0;setWeather(t){const e=nn(t),n=e()*Qt;this.nx=Math.sin(n),this.nz=-Math.cos(n),this.x=e()*800-400,this.z=e()*800-400,this.spacing=4800+e()*3450,this.leading=this.spacing*(.24+.52*e()),this.seed=t,this.current=NaN}update(t,e,n){const s=(e-this.x)*this.nx+(n-this.z)*this.nz,r=this.leading-29*t,o=Math.round((s-r)/this.spacing);if(o!==this.current){const l=nn(this.seed^Math.imul(o,1373058189));this.peak=121+23*l(),this.offset=this.spacing*(l()-.5)*.28,this.current=o}this.distance=r+o*this.spacing+this.offset,this.phase=t*.41;const a=s-this.distance;return this.amplitude=this.peak*(1-xt(710,1220,Math.abs(a))),.13*(1-xt(175,550,Math.abs(a)))+.87*Math.exp(-((a+31)**2)/15600)}bend(t){return 12*Math.sin(.018*t+this.phase*.4)+3.6*Math.sin(.063*t-this.phase)}velocity(t,e){return this.amplitude?(this.height(t+this.nx,e+this.nz)-this.height(t-this.nx,e-this.nz))*14.5:0}height(t,e){if(!this.amplitude)return 0;const n=t-this.x,s=e-this.z,r=s*this.nx-n*this.nz,o=n*this.nx+s*this.nz-this.distance+this.bend(r);if(o<-360||o>570)return 0;const a=.96+.092*Math.sin(r*.025-this.phase*.55)+.029*Math.sin(r*.088+this.phase),l=o/(o<0?78:136),c=(o+129)/59,h=(o-212)/87;return this.amplitude*(a*Math.exp(-l*l)-.122*Math.exp(-c*c)-.054*Math.exp(-h*h))}}const re=128,Zn=re-1,xa=re*re,ws=new Int32Array(re),Eo=new Float32Array(re*2);for(let i=0;i<re;i++){for(let t=1;t<re;t<<=1)ws[i]=ws[i]*2+ +!!(i&t);Eo[i*2]=Math.cos(Qt*i/re),Eo[i*2+1]=Math.sin(Qt*i/re)}function mh(i,t,e){for(let n=1;n<re;n*=2){const s=n*t;for(let r=0;r<n;r++){const o=Eo[r*re/n],a=Eo[r*re/n+1];for(let l=r*t;l<re*t;l+=s*2)for(let c=l;c<l+e*re;c+=e){const h=c+s,u=i[h]*o-i[h+1]*a,f=i[h]*a+i[h+1]*o,d=i[h+2]*o-i[h+3]*a,m=i[h+2]*a+i[h+3]*o;i[h]=i[c]-u,i[h+1]=i[c+1]-f,i[h+2]=i[c+2]-d,i[h+3]=i[c+3]-m,i[c]+=u,i[c+1]+=f,i[c+2]+=d,i[c+3]+=m}}}}function _x(i){const t=nn(i.seed),e=[],{span:n,minLength:s,maxLength:r,rms:o,chop:a,peak:l}=i,c=Qt/n,h=Math.sqrt(9.81*Qt/l),u=(m,v)=>{const g=Math.max(0,v*.935-m*.355),p=Math.max(0,v*.46+m*.888);return g**(n>100?6:3.7)+.23*p**5+.012};let f=0;for(let m=0;m<re/2;m++)for(let v=m?-re/2+1:1;v<re/2;v++){const g=Math.hypot(v,m)*c,p=Qt/g;if(p<s||p>r)continue;const y=Math.sqrt(9.81*g),M=y<=h?.07:.09,_=Math.exp(-.5*((y-h)/(M*h))**2),E=y**-5*Math.exp(-1.25*(h/y)**4)*3.2**_*.5*y/(g*g)*xt(s,s*1.38,p)*(1-xt(r*.76,r,p)),T=v*c/g,R=m*c/g,x=Math.sqrt(-Math.log(1-t())*E*u(T,R)),b=Math.sqrt(-Math.log(1-t())*E*u(-T,-R)),C=t()*Qt,D=t()*Qt;f+=2*(x*x+b*b),e.push((ws[v&Zn]+ws[m]*re)*4,(ws[-v&Zn]+ws[-m&Zn]*re)*4,y,T*a,R*a,g*a,x*Math.cos(C),x*Math.sin(C),b*Math.cos(D),b*Math.sin(D))}const d=o/Math.sqrt(f);for(let m=0;m<e.length;m+=10)for(let v=6;v<10;v++)e[m+v]*=d;return Float32Array.from(e)}class _a{band;data=new Float32Array(xa*4);white=new Float32Array(xa);modes;weights=new Float64Array(8);constructor(t){this.band=t,this.modes=_x(t)}update(t,e,n){const s=this.modes,r=this.data;r.fill(0);for(let l=0;l<s.length;l+=10){const c=s[l],h=s[l+1],u=t*s[l+2],f=Math.cos(u)*n,d=Math.sin(u)*n,m=(s[l+6]+s[l+8])*f+(s[l+7]+s[l+9])*d,v=(s[l+7]-s[l+9])*f+(s[l+8]-s[l+6])*d,g=s[l+3],p=s[l+4],y=s[l+5];r[c]=m*(1-g),r[c+1]=v*(1-g),r[h]=m*(1+g),r[h+1]=-v*(1+g),r[c+2]=-v*(p+y),r[c+3]=m*(p+y),r[h+2]=-v*(p-y),r[h+3]=-m*(p-y)}mh(r,4,re*4),mh(r,re*4,4);const o=Math.exp(-e/this.band.life),a=this.band.breaking;for(let l=0;l<xa;l++){const c=l*4+3,h=ce((r[c]-a)*3.6,0,1);this.white[l]=Math.max(this.white[l]*o,h),r[c]=this.white[l]}}height(t,e,n=2){const s=re/this.band.span,r=this.data,o=t*s,a=e*s;let l=o,c=a;for(let h=0;;h++){const u=Math.floor(l),f=Math.floor(c),d=l-u,m=c-f,v=(u&Zn)*4,g=(u+1&Zn)*4,p=(f&Zn)*re*4,y=(f+1&Zn)*re*4,M=p+v,_=p+g,w=y+v,E=y+g,T=(1-d)*(1-m),R=d*(1-m),x=(1-d)*m,b=d*m;if(h===n)return r[M]*T+r[_]*R+r[w]*x+r[E]*b;l=o-s*(r[M+1]*T+r[_+1]*R+r[w+1]*x+r[E+1]*b),c=a-s*(r[M+2]*T+r[_+2]*R+r[w+2]*x+r[E+2]*b)}}smoothHeight(t,e,n=3){const s=re/this.band.span,r=t*s,o=e*s,a=this.data,l=this.weights;let c=r,h=o;for(let u=0;;u++){const f=Math.floor(c),d=Math.floor(h);gh(c-f,l,0),gh(h-d,l,4);let m=0,v=0,g=0;for(let p=0;p<4;p++){const y=(d+p-1&Zn)*re,M=l[4+p];for(let _=0;_<4;_++){const w=(y+(f+_-1&Zn))*4,E=M*l[_];u===n?g+=E*a[w]:(m+=E*a[w+1],v+=E*a[w+2])}}if(u===n)return g;c=r-s*m,h=o-s*v}}}function gh(i,t,e){const n=1-i;t[e]=n*n*n/6,t[e+1]=(4-6*i*i+3*i*i*i)/6,t[e+2]=(4-6*n*n+3*n*n*n)/6,t[e+3]=i*i*i/6}class Mx{rogue=new xx;swell=new _a({span:318,minLength:7.7,maxLength:198,rms:1.98,chop:.84,breaking:.324,life:1.75,peak:79,seed:4185});chop=new _a({span:43.7,minLength:1.07,maxLength:10.8,rms:.132,chop:1.23,breaking:.35,life:.81,peak:53,seed:5667});ripple=new _a({span:5.97,minLength:.148,maxLength:1.6,rms:.015,chop:1.08,breaking:.36,life:.26,peak:19,seed:77});bands=[this.swell,this.chop,this.ripple];surge=0;shore=null;weather=1;rise=0;update(t,e){this.surge=xt(-.83,.95,Math.cos(t*.177+.7)*.84+Math.cos(t*.318-.24)*.34);const n=this.weather;this.swell.update(t,e,(.68+this.surge*.73)*n),this.chop.update(t,e,(.95+this.surge*.18)*Math.sqrt(n)),this.ripple.update(t,e,(.94+this.surge*.12)*Math.pow(n,.25))}height(t,e){const n=this.swell.smoothHeight(t,e)+this.chop.height(t,e,1)+this.rogue.height(t,e);return(this.shore?n*this.shore(t,e):n)+this.rise}}const yx=`attribute float birth;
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
`,bx=`uniform sampler2D uSpray;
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
`;class vh{points;stream;data;capacity;cursor=0;uploaded=0;count=0;constructor(t,e,n){this.capacity=e,this.data=new Float32Array(e*12),this.stream=new ap(this.data,12).setUsage(If);const s=new Re;s.setAttribute("position",new ys(this.stream,3,0)),s.setAttribute("birth",new ys(this.stream,1,3)),s.setAttribute("flight",new ys(this.stream,4,4)),s.setAttribute("appearance",new ys(this.stream,4,8)),s.setDrawRange(0,0);const r=new Ue({defines:n?{PLUME:1}:{},uniforms:t,transparent:!0,depthWrite:!1,vertexShader:Cn+yx,fragmentShader:bx});this.points=new fp(s,r),this.points.frustumCulled=!1,this.points.renderOrder=n?3:4}emit(t,e,n,s,r,o,a,l,c,h,u,f){let d=this.cursor*12;const m=this.data;m[d++]=t,m[d++]=e,m[d++]=n,m[d++]=s,m[d++]=r,m[d++]=o,m[d++]=a,m[d++]=l,m[d++]=c,m[d++]=h,m[d++]=u,m[d++]=f,this.cursor=(this.cursor+1)%this.capacity,this.count=Math.min(this.capacity,this.count+1)}clear(){this.cursor=this.uploaded=this.count=0,this.stream.clearUpdateRanges(),this.points.geometry.setDrawRange(0,0)}flush(){this.cursor!==this.uploaded&&(this.cursor<this.uploaded&&(this.stream.addUpdateRange(this.uploaded*12,(this.capacity-this.uploaded)*12),this.uploaded=0),this.stream.addUpdateRange(this.uploaded*12,(this.cursor-this.uploaded)*12),this.stream.needsUpdate=!0,this.points.geometry.setDrawRange(0,this.count),this.uploaded=this.cursor)}}class wx{group=new Ae;cloud;drops;random=nn(69927);pt=new L;drizzle=nn(84672);spindrift=nn(5389);detail;lastDepth=new Float32Array(28).fill(NaN);impacts=new Float32Array(28);constructor(t,e){this.detail=e?.61:1,this.cloud=new vh(t,2304,!0),this.drops=new vh(t,e?28672:65536,!1),this.group.add(this.cloud.points,this.drops.points)}splash(t,e,n,s,r,o){const a=this.random,l=Math.min(400,Math.round(40*r*this.detail));for(let c=0;c<l;c++){const h=a()*6.283,u=o*(.3+a()*.9),f=1.2+r*.8*a();this.cloud.emit(t+Math.cos(h)*u,n-.1,e+Math.sin(h)*u,s-a()*.05,Math.cos(h)*f,1.5+r*(.9+a()*1.1),Math.sin(h)*f,.5+.12*r+a()*.4,(.8+a()*1.4)*(.8+.1*r),.5+a()*.5,-.3+a()*.8,.5+a()*.4)}}rooster(t,e,n,s,r){if(s<.02)return;const o=this.random,a=Math.cos(t.heading),l=Math.sin(t.heading),c=Math.floor(n*260*s*this.detail*Math.sqrt(r)+o());for(let h=0;h<c;h++){const u=(o()-.5)*.9*r,f=t.local(this.pt,u,-.2,6.6+o()*.8),d=2.5+s*(5+o()*6),m=t.speed*(.25+o()*.35),v=(o()-.5)*2.4;this.cloud.emit(f.x,f.y,f.z,e-o()*n,a*v-l*m,d,l*v+a*m,.6+s*.9+o()*.5,1+o()*1.6+s,.45+o()*.45,-.3+o()*.8,.5)}}blow(t,e,n,s,r){const o=this.random,a=Math.round(60*this.detail);for(let l=0;l<a;l++){const c=o()*6.283,h=o()*.4;this.cloud.emit(t+Math.cos(c)*h,n,e+Math.sin(c)*h,s-o()*.1,Math.cos(c)*(.3+o()*.8),r*(.9+o()*.9),Math.sin(c)*(.3+o()*.8),.9+o()*.7,.9+o()*1.2,.55+o()*.4,-.3+o()*.8,.9)}}resetSurface(){this.cloud.clear(),this.drops.clear(),this.lastDepth.fill(NaN),this.impacts.fill(0)}crest(t,e,n,s){const r=t.rogue;if(r.amplitude<4)return;const o=this.spindrift,a=(s.z-r.z)*r.nx-(s.x-r.x)*r.nz,l=xt(4,78,r.amplitude);for(let c=0;c<Math.floor(384*n*this.detail+o());c++){const h=a+(o()-.5)*810,u=r.distance-r.bend(h)-o()*14,f=r.x+u*r.nx-h*r.nz,d=r.z+u*r.nz+h*r.nx,m=t.height(f,d),v=28+o()*22;this.cloud.emit(f,m-.6,d,e-o()*n,-r.nx*v,8+o()*15,-r.nz*v,1.4+o()*1.55,13+o()*27,l*(.35+.89*o()),o()*2-1,.24+.48*o())}}breakers(t,e,n,s){const r=this.random,o=t.swell,a=o.data,l=o.band.span/re,c=Math.round(s.x/l),h=Math.round(s.z/l);for(let u=0;u<Math.floor(8200*n*this.detail);u++){const f=r()*Qt,d=(7+r()*107)/l,m=c+Math.round(d*Math.cos(f)),v=h+Math.round(d*Math.sin(f)),g=((v&re-1)*re+(m&re-1))*4,p=a[g+3];if(p<.35||a[g]<.47)continue;const y=m*l+a[g+1]+(r()-.5)*l,M=v*l+a[g+2]+(r()-.5)*l,_=t.height(y,M),w=_-Math.max(t.height(y+.77,M-2.76),t.height(y-.77,M+2.76));if(w<-.38)continue;const E=(.31+.69*xt(-.35,1.17,w))*p;if(this.cloud.emit(y,_-.13,M,e-r()*n,-1.86-r()*3.7,1.58+r()*2.3*E,2.58+r()*4,.55+r()*.96,1.95+r()*4.76,.31+1.46*E,r()*.92-.05,.68+r()*.32),d*l<58)for(let T=0;T<12;T++)this.drops.emit(y+r()-.5,_,M+r()-.5,e,-1.94-r()*4,r()*5.25*E,r()*6,.69+r()*.51,.009+r()*.038,.54,0,.88)}}rainHits(t,e,n,s,r){const o=this.drizzle,a=Math.floor((1210+524*e.surge)*r*this.detail+o()),l=this.pt;for(let c=0;c<a;c++){const h=o()<.074;if(h){const d=o()<.741,m=d?2.23+o()*3.92:1.61-o()*4.77;t.local(l,(o()-.5)*(d?3.57:2.89),d?1.507-.036*m:4.09,m)}else{const d=o()*Qt,m=1.9+o()*16;l.set(n.x+Math.sin(d)*m,0,n.z+Math.cos(d)*m),l.y=e.height(l.x,l.z)+.017}const u=o()*Qt,f=.52+o()*1.12;for(let d=0;d<3;d++){const m=u+d*Qt/3;this.drops.emit(l.x,l.y,l.z,s-o()*r,(h?t.course.x:0)+Math.cos(m)*.64,f*(.58+o()*.61),(h?t.course.z:0)+Math.sin(m)*.64,f*.173,.009+o()*.018,.11+o()*.23,0,.08)}}}update(t,e,n,s,r){const o=this.random,a=Math.cos(t.heading),l=Math.sin(t.heading),c=xt(.5,11.8,Math.abs(t.speed)/$n),h=t.impact,u=e.rogue.velocity(t.position.x,t.position.z),f=(-.685*a+.728*l)*(.73+.27*Math.sin(1.72*s));for(const d of[-1,1])for(let m=0;m<14;m++){const v=-5.86+m*.91,g=m>11,p=t.speed<-.45?xt(3.4,6,v):1-xt(-4.18,-.81,v),y=2.18-2.05*Math.max(0,-v/6.76)**2.73,M=t.local(this.pt,d*(g?1.86:y),-.04,v),_=e.height(M.x,M.z),w=_-M.y,E=d>0?m:m+14,T=this.lastDepth[E];this.lastDepth[E]=w;const R=Number.isFinite(T)?xt(1.8,10,(w-T)/Math.max(.001,r)):0,x=Math.max(this.impacts[E]*Math.exp(-r*6.3),R*xt(-1.15,-.1,w));this.impacts[E]=x;const b=xt(-1.21,.07,w);if(b<.012)continue;const C=c*(.34+.596*p+(g?.48:0)),D=h*(.09+p*.49)+xt(.15,1.5,w)*.25+x*(.62+.59*p),U=b*Math.min(2.23,C+D),O=1-.19*d*f+.073*Math.sin(5.36*s+d*1.96+m*.26),H=Math.floor(r*(7+41*U)*b+o());for(let V=0;V<H;V++){const W=M.x+(o()-.5)*.49,G=M.z+(o()-.5)*.67,et=.71+Math.min(9.41,(.41+o()*1.04)*U*(1.57+2.74*p*O)),it=(.23+.77*xt(.24,.87,x+.57*h))*p*(.49+.51*Math.cos(8.12*s+1.8*m+d*1.06))*xt(.47,1.14,U),At=d*(.73+(1.47+o()*2.07)*U),qt=t.speed*(g?-.08:.37+.36*p)*(.64+o()*.67),he=a*At+l*qt,Ot=l*At-a*qt,$t=(.78+o()*1.26)*(.88+U*.33+p*.39),Y=.42+.079*et+o()*.29,J=s-r*o();if(this.cloud.emit(W,_-.22,G,J,he,et+u,Ot,Y,$t,(.57+U*.385)*(.39+o()*.86),-.26+o()*.71,.45+o()*.48),it>.374){const zt=Math.min(12.7,et*(1.53+.38*o())+1.42*it);this.cloud.emit(W,_-.13,G,J,he*.89,zt+u,Ot*.94,Y*1.19,$t*1.32,.42*it,o()-.77,.48);for(let _t=0;_t<Math.floor(172*it*this.detail);_t++){const Yt=.75+o()*.46;this.drops.emit(W+o()*.49-.24,_,G+o()*.65-.33,J,Yt*he+o()*2.13-1.06,zt*(.56+.49*o())+u,Yt*Ot+o()*2.2-1.1,Y*(.81+o()*.53),.009+o()**2*.034,.42+o()*.39,0,.17+o()*.37)}}const vt=Math.floor((14+U*46)*this.detail+o());for(let zt=0;zt<vt;zt++){const _t=o(),Yt=.34+o()*.94;this.drops.emit(W+o()*.31-.155,_-.06+o()*.22,G+o()*.4-.2,J,he*Yt+o()*2.77-1.385,et*(.26+_t*1.15)+o()*.77+u,Ot*Yt+o()*2-1,Y*(.52+o()*.83),.007+o()**3*.033,.46+o()*.48,0,o()*.63)}}}this.breakers(e,s,r,n),this.crest(e,s,r,n),this.rainHits(t,e,n,s,r),this.drops.flush(),this.cloud.flush()}}const $s=new L;function vn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;$s.copy(t),$s[n]=0,$s.normalize();const c=.5*o/(o+a),h=1-$s.angleTo(i)/l;return Math.sign($s[e])===1?h*c:a/(o+a)+c+c*(1-h)}class cl extends Ki{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new L,g=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[y+0]=vn(v,c,"z","y",r,n),d[y+1]=1-vn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-vn(v,c,"z","y",r,n),d[y+1]=1-vn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-vn(v,c,"x","z",r,t),d[y+1]=vn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-vn(v,c,"x","z",r,t),d[y+1]=1-vn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-vn(v,c,"x","y",r,t),d[y+1]=1-vn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=vn(v,c,"x","y",r,t),d[y+1]=1-vn(v,c,"y","x",r,e);break}}static fromJSON(t){return new cl(t.width,t.height,t.depth,t.segments,t.radius)}}const Se=[1251360,.54,.13],Fn=[1382428,.63,.07],En=[1649729,.33,.24],Dt=[8951970,.3,.8],Ut=[3160129,.39,.69],Rn=[12698038,.38,.27],Ze=[14504217,.34,.13],Is=[9396786,.34,.69],_n=[11777181,.89,0],Ic=[16758358,.23,.04,14];class Ln{xyz=[];normals=[];color=[];material=[];indices=[];add(t,e,n,s,r){n&&t.applyMatrix4(new ge().compose(new L(...n),s??new hn,new L(...r??[1,1,1])));const o=t.getAttribute("position"),a=t.getAttribute("normal"),l=this.xyz.length/3,c=new pe(e[0]);for(let u=0;u<o.count;u++)this.xyz.push(o.getX(u),o.getY(u),o.getZ(u)),this.normals.push(a.getX(u),a.getY(u),a.getZ(u)),this.color.push(c.r,c.g,c.b),this.material.push(e[1],e[2],e[3]??0);const h=t.getIndex();if(h)for(let u=0;u<h.count;u++)this.indices.push(l+h.getX(u));else for(let u=0;u<o.count;u++)this.indices.push(l+u);t.dispose()}box(t,e,n,s=0,r=[0,0,0]){const o=s>0?new cl(...e,1,s):new Ki(...e);this.add(o,n,t,new hn().setFromEuler(new qe(...r,"YXZ")))}rod(t,e,n,s,r=n,o=8){const a=new L(...e).sub(new L(...t)),l=a.length();if(l<1e-5)return;const c=new hn().setFromUnitVectors(new L(0,1,0),a.normalize()),h=[(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2];this.add(new tl(r,n,l,o),s,h,c)}wire(t,e,n,s=t.length*3,r=!1,o=6){const a=new Nu(t.map(l=>new L(...l)),r);this.add(new il(a,s,e,o,r),n)}sphere(t,e,n){this.add(new Po(1,16,10),n,t,void 0,e)}ring(t,e,n,s,r=[0,0,0],o=Math.PI*2){this.add(new nl(e,n,10,Math.max(5,Math.ceil(5.5*o)),o),s,t,new hn().setFromEuler(new qe(...r)))}panel(t,e,n,s=!1){const r=new Re,o=[],a=[];for(let l=0;l<t.length;l++)if(o.push(...t[l],...e[l]),l){const c=(l-1)*2;s?a.push(c,c+2,c+1,c+1,c+2,c+3):a.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",new oe(o,3)),r.setIndex(a),r.computeVertexNormals(),this.add(r,n)}finish(){const t=new Re;return t.setAttribute("position",new oe(this.xyz,3)),t.setAttribute("normal",new oe(this.normals,3)),t.setAttribute("albedo",new oe(this.color,3)),t.setAttribute("surface",new oe(this.material,3)),t.setIndex(this.indices),t}}function Sx(i){for(const e of[-1,1]){const n=e*1.05;for(let r=0;r<3;r++){const o=.49+r*.224;i.rod([n,4.08,o],[e*1.44,4.08,o],.018,Ut)}i.rod([e*1.844,1.152,6.266],[e*1.393,1.152,6.266],.059,Fn),i.rod([e*.427,1.187,6.268],[e*.424,.067,6.238],.046,Ut),i.box([e*.702,1.036,6.271],[.358,.154,.042],Ut,.016),i.box([e*.702,1.032,6.296],[.317,.104,.018],Se,.008);for(let r=0;r<3;r++)i.box([e*.702,.992+r*.041,6.312],[.304,.012,.008],Dt);for(let r=0;r<9;r++){const o=5.648-.662*r,a=e*(2.066+.025*Math.sin(r));i.sphere([a,1.104-.018*o,o],[.021,.021,.021],Is)}for(const r of[.58,.95]){const o=1.875*e;i.rod([o-.134,r,6.392],[o+.134,r,6.392],.028,Ut);for(const a of[-.097,.097])i.rod([o+a,r,6.386],[o+a,r,6.43],.023,Dt)}for(const r of[-2.463,.839])i.rod([1.45*e,2.17,r],[1.509*e,2.17,r],.138,Ut,.133,20),i.rod([1.502*e,2.17,r],[1.528*e,2.17,r],.108,Dt,.099,18),i.rod([1.53*e,2.17-.061,r],[1.53*e,2.17+.061,r],.018,Is);i.box([e*1.515,1.736,-.654],[.126,.084,4.406],Ut,.018,[.058,0,0]);const s=e*1.272;i.wire([[e*1.452,1.788,1.576],[s,2.35,1.854],[s,3.61,1.813],[e*1.18,3.714,1.806],[e*.32,3.746,1.815],[e*.237,3.891,1.821]],.019,Fn,33);for(const r of[2.501,3.212,3.56])i.box([s,r,1.833],[.066,.041,.09],Dt);i.rod([1.398*e,1.53,2.118],[1.398*e,1.62,2.118],.057,Ut),i.rod([1.398*e,1.565,2.113],[1.398*e,1.716,2.348],.042,Dt);for(let r=0;r<4;r++)i.rod([e*.382,1.521,1.986+r*.074],[e*.382,1.555,1.986+r*.074],.013,Dt)}i.box([-.126,1.487,2.05],[1.078,.125,.338],Ut,.012);for(let e=0;e<6;e++)i.rod([-.627,1.557,1.946+.05*e],[.38,1.557,1.946+.05*e],.009,Dt);i.box([-1.179,1.501,3.088],[.742,.248,.715],Ut,.047,[.036,0,0]);for(const e of[2.813,3.378])i.box([-1.179,1.738,e],[.432,.434,.082],En,.039),i.rod([-1.179,1.845,e-.041],[-1.179,1.845,e+.041],.283,Ut,.283,24),i.rod([-1.179,1.845,e-.072],[-1.179,1.845,e+.072],.092,Dt,.079,14);const t=[];for(let e=0;e<=158;e++){const n=e*.49;t.push([-1.179+.2*Math.cos(n),1.845+.204*Math.sin(n),2.863+e*.00287])}i.wire(t,.02,_n,176),i.wire([[-1.366,1.86,3.283],[-1.457,1.756,3.42],[-1.606,1.406,3.672],[-1.775,1.36,4.33],[-1.788,1.318,5.11],[-1.683,1.33,5.654],[-1.451,1.496,5.938]],.023,_n,48),i.box([-.132,.999,6.294],[.546,.352,.066],En,.028);for(let e=0;e<8;e++){const n=Qt*e/8;i.rod([-.132+.212*Math.cos(n),.999+.127*Math.sin(n),6.31],[-.132+.212*Math.cos(n),.999+.127*Math.sin(n),6.354],.016,Dt)}i.ring([-.132,1,6.398],.094,.023,Ut,[0,Math.PI/2,0]),i.box([0,2.237,-5.248],[.697,.162,.832],Ut,.04,[.195,0,0]);for(const e of[-.178,.178])i.rod([e,2.24,-5.224],[e,2.572,-5.224],.079,Dt),i.rod([e,2.553,-5.224],[e,2.598,-5.224],.117,Ut);i.rod([0,2.325,-5.736],[0,2.583,-6.566],.039,Se),i.box([-.792,4.113,.13],[.623,.106,.61],Ze,.035),i.rod([-.792,4.136,.13],[-.792,4.291,.13],.211,Rn,.19,20),i.sphere([-.792,4.283,.13],[.19,.134,.19],Rn),i.ring([-.792,4.263,.13],.195,.01,Ut,[Math.PI/2,0,0])}function rd(i,t){const e=new Qc(t,t);e.minFilter=e.magFilter=un;const n=new Mn(t,t,{depthTexture:e}),s=new ge;function r(o,a){i.updateMatrixWorld(),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.setRenderTarget(n),o.render(a,i)}return{camera:i,transform:s,depth:e,render:r}}function xh(i){const t=new cn(139,1,.24,8);return t.position.set(1.36*i,2.51,4.62),t.lookAt(.44*i,1.32,4.01),rd(t,512)}function Ex(i){const t=new Kt(i,new Gu),e=xh(-1),n=xh(1),s=rd(new Wu(-8,8,8,-8,.1,46),1024),r=new ge,o=new L,a={portMatrix:{value:e.transform},stbdMatrix:{value:n.transform},portDepth:{value:e.depth},stbdDepth:{value:n.depth},skyMatrix:{value:s.transform},skyDepth:{value:s.depth}};let l=!0;return{uniforms:a,render(c,h,u){l&&(e.render(c,t),n.render(c,t),l=!1),r.makeRotationFromQuaternion(u.attitude).transpose(),o.copy(h.uLight.value).transformDirection(r),s.camera.position.copy(o).multiplyScalar(22),s.camera.position.y+=2.3,s.camera.lookAt(0,2.3,0),s.render(c,t)}}}const Tx=`uniform sampler2D portDepth, stbdDepth, skyDepth;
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
`,Ax=`uniform sampler2D uSteel;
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
`,Li=i=>2.18-.123*Math.max(i/6.26,0)**3-2.105*Math.max(-i/6.76,0)**2.73,Di=i=>1.46-.035*i+.86*Math.max(-i/6.76,0)**2.4,_h=[3554366,.47,.32],Ma=[6497052,.66,.12],so=[11845315,.24,.89],Mh=[6969660,.69,.02];function od(i){const t=(l,c,h,u)=>{const f=Math.max(0,1-u);return[l*Li(c)*h,Di(c)*u,c+Math.max(-c/6.76,0)**5*f*1.04-Math.max(c/6.26,0)**3*Math.max(0,.31-u)*.37]},e=Array.from({length:41},(l,c)=>-6.76+c*.3255),n=[[1,1,En],[1,.86,En],[.977,.716,En],[.969,.622,Rn],[.935,.24,En],[.91,.13,Ut],[.86,-.11,En],[.65,-.42,Ma],[.11,-.82,Ma],[0,-.846,Ut]];for(const l of[-1,1]){let c=e.map(h=>t(l,h,1,1));for(let h=1;h<n.length;h++){const[u,f,d]=n[h],m=e.map(v=>t(l,v,u,f));i.panel(c,m,d,l===1),c=m}for(const[h,u]of[[.91,.095],[.8,.03],[.218,.037],[.998,.035]]){const f=e.map(d=>t(l,d,.94+.06*h,h));i.wire(f,u,h===.998?Dt:Fn,54,!1,8)}for(let h=-6.25;h<6.15;h+=.58){const u=t(l,h,.985,.754);i.sphere(u,[.018,.019,.019],Dt)}for(let h=0;h<7;h++){const u=5.42-h*1.6,f=l*Li(u),d=Di(u);i.rod([f*.966,d*.56,u],[f,d*.88,u],.008,Ut),i.box([f*.988,d*.85,u+.12],[.039,.065,.203],Se)}}const s=e.map(l=>t(1,l,1,1)),r=e.map(l=>t(-1,l,1,1));i.panel(r,s,_h,!0);for(const l of[-6.76,6.26]){const c=n.map(([u,f])=>t(-1,l,u,f)),h=n.map(([u,f])=>t(1,l,u,f));i.panel(c,h,En,l===6.26)}i.rod([0,-1.2,5.57],[0,-1.75,-4.84],.16,Ma,.095),i.wire([[0,2.56,-6.775],[0,.9,-6.12],[0,-.1,-5.61],[0,-1.62,-4.84]],.073,Fn);for(const l of[2.23,3.16,4.09,5.02,5.95])i.rod([-Li(l),Di(l)+.004,l],[Li(l),Di(l)+.004,l],.009,Ut);for(const l of[-1,1])i.box([l*.88,1.355,4.15],[1.55,.047,1.28],Ut,.021,[.035,0,0]),i.box([l*.88,1.381,4.15],[1.49,.025,1.218],_h,.01,[.035,0,0]),i.box([l*.88,1.402,4.59],[.28,.02,.082],Se),i.rod([l*.88-.1,1.427,4.59],[l*.88+.1,1.427,4.59],.018,so);for(const l of[-1,1]){const c=[];for(const f of[-6.46,-5.42,-4.26,-3.05,-1.65,-.32,1.02,2.31,3.58,4.9,6.05]){const d=l*(Li(f)-.103),m=Di(f);i.rod([d,m,f],[d,m+.96,f],.027,Dt),i.rod([d,m-.02,f],[d,m+.095,f],.055,Ut),i.rod([d,m+.08,f],[d,m+.1,f],.059,so),c.push([d,m+.957,f])}i.wire(c,.032,so,54),i.wire(c.map(f=>[f[0],f[1]-.487,f[2]]),.021,Dt,48);const h=c[c.length-1],u=l===1?.89:.16;i.wire([h,[l*1.819,2.207,6.155],[l*u,2.207,6.155],[l*(u-.07),2.14,6.155],[l*(u-.07),1.24,6.155]],.031,Dt,24),i.rod([l*1.951,1.737,6.155],[l*(u-.07),1.737,6.155],.021,Dt),i.box([l*1.39,1.35,5.84],[.48,.12,.24],Ut,.037);for(const f of[-.124,.124]){const d=l*1.39+f;i.rod([d,1.37,5.84],[d,1.6,5.84],.065,Ut,.062,12),i.rod([d,1.586,5.84],[d,1.622,5.84],.092,Dt,.09,12)}for(const f of[1.54,2.72]){const d=l*(Li(f)+.18),m=Di(f),v=m-(f<2?.159:.293)+l*.034;i.wire([[d-l*.28,m+.95,f-.24],[d-l*.21,m+.89,f-.156],[d,v+.481,f],[d,v+.266,f]],.019,Se),i.rod([d,v,f],[d,v+.474,f],.057,Fn),i.sphere([d,v,f],[.263,.433,.265],Fn),i.rod([d,v+.331,f],[d,v+.402,f],.073,Ut)}for(const f of[2.16,3.63]){const d=l*(Li(f)-.1),m=Di(f)+.957,v=f>3?.117:-.019;for(let g=0;g<(f>3?7:5);g++){const p=[];for(let y=0;y<20;y++){const M=Qt*y/20,_=M*2+g*.82+f*l,w=(1-Math.cos(M))*.5;p.push([d+l*(.084+.024*g+.046*Math.cos(_)),m+.045-(.782+.027*g+v)*w+.031*Math.sin(_),f+(.143+.015*g+.127*w)*Math.sin(M)+.053*Math.cos(_)+w*v])}i.wire(p,.028,g%3===0?Mh:_n,28,!0,6)}for(const g of[-1,1]){const p=f+g*.105;i.wire([[d+l*.212,m-.13,p],[d+l*.217,m+.094,p],[d,m+.087,p],[d-l*.064,m,p],[d+l*.012,m-.114,p],[d+l*.104,m-.149,p]],.022,Mh,19,!0)}i.wire([[d,m-.19,f+.34],[d,m+.065,f+.32],[d+l*.098,m+.064,f+.22],[d+l*.174,m-.352,f+.223],[d+l*.203,m-.754-v,f+.192],[d+l*.216,m-.941-v,f-.035],[d+l*.16,m-.816-v,f-.246]],.022,_n)}i.box([l*1.9,.711,6.285],[.259,1.35,.245],Fn,.102,[0,0,-l*.095]),i.rod([l*.86,.046,6.141],[l*.86,.046,6.38],.162,Dt,.168,14),i.rod([l*.86,.046,6.382],[l*.86,.046,6.399],.116,Se,.116,14),i.box([l*1.02,.53,6.268],[.343,.127,.088],Ut,.026),i.box([l*1.02,.53,6.319],[.24,.071,.027],Ic,.012),i.rod([l*1.36,1.3,4.54],[l*1.36,2.56,4.54],.032,Dt),i.rod([l*1.36,2.34,4.54],[l*2.029,2.26,4.54],.023,Dt),i.rod([l*1.36,1.343,4.54],[l*1.36,1.438,4.54],.078,Ut),i.box([l*1.36,2.601,4.494],[.292,.183,.169],Ut,.032,[.52,0,0]),i.box([l*1.36,2.559,4.585],[.238,.122,.035],Ic,.012,[.52,0,0])}i.wire([[-.26,3.48,-6.46],[-.131,3.56,-6.667],[.131,3.56,-6.667],[.26,3.48,-6.46]],.033,so);for(const l of[.78,1.31])i.wire([[l,1.22,5.975],[l,1.47,6.12],[l,1.475,6.394],[l,1.354,6.485],[l,.013,6.383]],.028,Dt),i.rod([l,.42,6.21],[l,.42,6.43],.028,Dt);for(let l=0;l<5;l++)i.rod([.77,1.19-.257*l,6.482-.019*l],[1.32,1.19-.257*l,6.482-.019*l],.033,Dt);const o=[-1.172,1.965,6.232];i.ring(o,.31,.089,Ze);const a=[];for(let l=0;l<4;l++){const c=l*Qt/4+.52;i.ring(o,.31,.091,Rn,[0,0,c],.264);for(const h of[c,c+.261]){const u=[o[0]+.31*Math.cos(h),o[1]+.31*Math.sin(h),o[2]];i.ring(u,.092,.005,Is,[Math.PI/2,c,0])}}for(let l=0;l<32;l++){const c=l*Qt/32,h=.404+.024*Math.cos(4*c);a.push([o[0]+h*Math.cos(c),o[1]+h*Math.sin(c),o[2]])}i.wire(a,.012,_n,40,!0)}const Rx=i=>[2570311,.17,.21,-i],zc=[16714757,.28,.4,6],Cx=[65472,.28,.32,5],yh=[16775391,.22,.13,11],xs=[10302482,.51,.15];function js(i,t,e,n,s,r){const o=(a,l,c,h)=>{i.box([t[0]+Math.sin(s)*a,t[1],t[2]+Math.cos(s)*a],[e+l,n+l,c],h,.048,[0,s,0])};o(0,.136,.113,xs),o(.035,.11,.098,Dt),o(.065,.069,.094,Fn),o(.088,0,.062,Rx(r))}function ad(i){i.box([0,2.052,-.69],[2.98,1.596,5.103],xs,.189),i.box([0,2.414,-.735],[2.962,.967,5.063],Ze,.153),i.box([0,3.196,-.708],[2.809,1.44,4.947],Ze,.178),i.box([0,3.96,-.71],[3.095,.227,5.284],Ze,.101),i.box([0,3.855,-.71],[3.068,.061,5.24],xs,.022);for(const t of[-1,1]){for(let e=0;e<5;e++){const n=1.084-e*.888;js(i,[t*1.394,3.241,n],.674,.845,Math.PI/2*t,[.82,.52,.94,.68,.35][e]),i.box([1.501*t,2.753,n],[.064,.046,.823],Ut,.012);for(const s of[-.344,.344])i.rod([1.446*t,2.332,n+s],[1.506*t,2.332,n+s],.024,Dt);i.rod([1.47*t,2.412,n],[1.47*t,2.41,n+.802],.017,xs)}i.rod([t*1.559,2.55,1.65],[t*1.559,2.55,-2.956],.026,Dt);for(let e=0;e<5;e++){const n=1.63-e*1.11;i.rod([t*1.44,2.55,n],[t*1.568,2.55,n],.02,Ut)}i.box([t*1.421,3.36,1.569],[.085,.475,.178],Ut,.027);for(let e=0;e<8;e++)i.box([t*1.481,3.17+e*.052,1.57],[.041,.017,.163],Dt);i.wire([[t*1.365,4.038,1.502],[t*1.365,4.319,1.432],[t*1.365,4.355,1.304],[t*1.365,4.355,-2.599],[t*1.365,4.295,-2.77],[t*1.365,4.02,-2.81]],.022,Dt);for(const e of[.58,-.42,-1.4,-2.343])i.rod([t*1.365,4.01,e],[t*1.365,4.355,e],.021,Dt);i.box([t*1.479,4.104,-1.7],[.172,.148,.324],Se,.029),i.box([t*1.514,4.143,-1.734],[.135,.079,.167],t===1?Cx:zc,.031),i.box([t*1.321,2.062,-.933],[.421,.951,1.438],Ze,.043),i.box([t*1.537,2.06,-.933],[.028,.785,1.309],xs);for(let e=0;e<11;e++)i.box([t*1.554,1.731+e*.065,-.933],[.045,.028,1.21],Ut);i.box([t*1.33,1.658,-3.567],[.454,.36,.359],Ut,.046),i.rod([t*1.33,1.745,-3.567],[t*1.33,2.3,-3.567],.16,Dt,.111),i.rod([t*1.33,2.28,-3.567],[t*1.33,2.333,-3.567],.144,Se)}for(const t of[-.882,0,.882])js(i,[t,3.24,-3.166],.707,.9,Math.PI,t===0?.29:.6),i.rod([t,2.762,-3.265],[t,2.762,-3.329],.038,Dt,.031,12);i.box([-.125,2.568,1.834],[1.055,2.106,.158],Ut,.075),i.box([-.125,2.58,1.918],[.94,2.008,.061],En,.056),js(i,[-.125,3.145,1.943],.707,.755,0,.61),js(i,[.807,3.206,1.775],.66,.837,0,1.16),js(i,[-.993,3.201,1.761],.406,.816,0,.18),i.rod([.223,2.528,1.944],[.223,2.528,2.024],.041,Is),i.rod([.057,2.528,2.012],[.248,2.528,2.012],.016,Dt);for(const t of[1.808,2.47,3.394])i.box([-.612,t,1.948],[.147,.086,.047],Dt,.017);i.box([.922,2.077,1.929],[.67,.81,.271],Dt,.033),i.box([.922,2.049,2.075],[.58,.69,.029],Ut,.021),i.box([.922,2.142,2.103],[.226,.129,.031],Se),i.box([.922,2.142,2.124],[.172,.071,.012],[7787717,.4,.22,.54]);for(const t of[-1.405,-.947])i.wire([[t,1.417,2.121],[t,3.789,2.13],[t,4.262,2.064],[t,4.309,1.886],[t,4.04,1.713]],.025,Dt);for(let t=0;t<9;t++)i.rod([-1.4,1.579+t*.301,2.144],[-.948,1.579+t*.301,2.144],.024,Dt);i.box([.734,1.719,2.782],[1.151,.668,.833],Dt,.062),i.box([.734,2.032,2.782],[1.208,.113,.855],Rn,.043);for(const t of[.324,1.14])i.box([t,1.969,3.202],[.104,.2,.046],Ut,.018),i.box([t,2.095,2.77],[.048,.031,.824],Se);i.box([0,4.078,-1.015],[1.702,.087,1.989],xs,.028);for(const t of[-.17,-.67,-1.17,-1.67])i.box([0,4.111,t],[1.632,.063,.048],Ze)}function cd(i){i.box([0,4.163,1.054],[.674,.235,.75],Ut,.04),i.rod([0,4.22,1.054],[0,7.26,1.054],.092,Ut,.056);for(const e of[-1,1]){i.rod([.285*e,4.12,1.054+.214],[.121*e,6.961,1.054],.045,Ut,.023),i.rod([.282*e,4.128,1.054-.22],[.126*e,6.914,1.054],.035,Dt,.021),i.rod([e*1.347,4.121,1.751],[e*.18,6.817,1.054],.012,Dt),i.rod([e*1.515,2.299,4.448],[e*.414,6.893,1.054],.012,Ut),i.rod([e*.426,6.841,1.054],[e*1.29,4.12,-2.64],.009,Se),i.wire([[e*1.284,4.139,-2.639],[e*.986,5.111,-1.265],[e*.18,6.85,1.054]],.01,Se);for(let n=0;n<7;n++){const s=4.328+n*.337;i.rod([e*(.283-n*.02),s,1.054+.16],[e*(.283-n*.02),s,1.054-.15],.014,Dt)}}for(const[e,n]of[[4.602,.42],[5.552,.739],[6.11,.78],[6.893,1.236]])i.box([0,e,1.054],[n,.056,.414],Ut,.018);i.rod([0,5.821,1.204],[0,5.821,1.429],.151,Dt,.129,16),i.rod([0,5.821,1.436],[0,5.821,1.45],.107,yh,.107,16),i.rod([.32,6.92,1.054],[.32,7.144,1.054],.161,Rn,.128,16),i.sphere([.32,7.155,1.054],[.146,.077,.15],Rn),i.rod([-.423,6.911,1.054],[-.423,7.13,1.054],.09,Se),i.rod([-.423,7.014,1.054],[-.423,7.14,1.054],.092,zc,.081),i.sphere([-.423,7.149,1.054],[.081,.044,.081],zc),i.rod([0,7.268,1.054],[0,7.855,1.054],.041,Se,.031),i.rod([0,7.81,1.054],[0,7.939,1.054],.038,yh);for(const e of[-.987,.948]){const n=e>0?7.015:6.371;i.rod([e,4.024,-2.033],[e,4.27,-2.033],.086,Dt),i.rod([e,4.269,-2.033],[e,4.731,-2.033],.036,Se,.023),i.rod([e,4.731,-2.033],[e,n,-1.85],.014,Rn,.009),i.rod([e,4.349,-2.033],[e,4.423,-2.033],.047,Ze)}i.rod([0,4.181,-2.258],[0,4.503,-2.258],.089,Ut),i.box([0,4.534,-2.265],[.492,.221,.213],Dt,.028,[-.223,0,0]),i.box([0,4.508,-2.372],[.41,.146,.033],Ic,.012,[-.223,0,0])}function Px(){const i=new Ln;return i.rod([0,0,0],[0,.226,0],.102,Rn,.081),i.box([0,.248,0],[1.646,.114,.193],Rn,.042),i.box([0,.198,0],[1.609,.043,.18],Dt,.017),i.finish()}function Lx(){const i=new Ln;return i.rod([0,0,0],[.021,.54,-.012],.013,Ut,.008),i.rod([.021,.548,-.012],[0,.548,.028],.017,Dt),i.rod([0,.212,.028],[0,.871,.028],.014,Fn),i.rod([0,.218,.042],[0,.86,.042],.007,Se),i.finish()}const Dx=[2764598,.42,.28],Ix=[1908514,.4,.3],zx=[1447963,.36,.34],Ux=[13225168,.4,.3],Fx=[4870232,.42,.3],ld=6.32,Nx=1.05,Uc=.26;function kx(i){return i==="Suzuki"?Ix:i.startsWith("Mercury")?zx:Dx}function Ox(i,t,e,n){const s=kx(n),r=(o,a,l)=>[t+o*e,Nx+a*e,ld+l*e];i.box(r(0,.05,.08),[.46*e,.42*e,.16*e],Ut,.02),i.rod(r(0,-.2,Uc),r(0,.45,Uc),.07*e,Dt),i.box(r(0,-.35,.34),[.3*e,.9*e,.42*e],Ut,.05),i.box(r(0,-.98,.3),[.12*e,.5*e,.56*e],Se,.04),i.sphere(r(0,-1.28,.42),[.11*e,.11*e,.34*e],Se),i.box(r(0,-1.12,.1),[.02*e,.26*e,.6*e],Se,0),i.rod(r(0,-1.28,.62),r(0,-1.28,.78),.05*e,Dt);for(let o=0;o<3;o++){const a=o/3*Math.PI*2;i.box(r(Math.sin(a)*.14,-1.28+Math.cos(a)*.14,.73),[.26*e,.07*e,.03*e],Dt,.01,[.35,0,a])}i.box(r(0,.62,.3),[.5*e,.72*e,.68*e],s,.08),i.box(r(0,1.02,.3),[.44*e,.1*e,.6*e],Fx,.03),i.box(r(0,.55,.65),[.42*e,.05*e,.03*e],Ux,.005),i.box(r(0,.3,-.06),[.2*e,.16*e,.1*e],Fn,.03)}function Bx(i){const t=i.list.length,e=Math.max(...i.list.map(s=>s.size)),n=Math.min(.92,3.2/Math.max(1,t))*(.6+.4*e);return i.list.map((s,r)=>({x:(r-(t-1)/2)*n,scale:.78*s.size,brand:s.brand}))}const Hx=i=>i*.5;class Vx{group=new Ae;motors=[];key="";material;constructor(t){this.material=t}set(t){if(t.key!==this.key){this.key=t.key;for(const e of this.motors)this.group.remove(e),e.geometry.dispose();this.motors=Bx(t).map(({x:e,scale:n,brand:s})=>{const r=new Ln;Ox(r,0,n,s);const o=ld+Uc*n,a=r.finish();a.translate(0,0,-o),a.computeBoundingSphere();const l=new Kt(a,this.material);return l.position.set(e,0,o),this.group.add(l),l})}}update(t,e){for(const n of this.motors)n.rotation.set(-e*.12,Hx(t),0,"YXZ")}}function Gx(i){const t=new Ln;od(t),ad(t),Sx(t),cd(t);const e=t.finish(),n=Ex(e),s=new jt,r=new Ue({uniforms:{...i,...n.uniforms,toHull:{value:s}},vertexShader:`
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
      }`,fragmentShader:Cn+Tx+Ax}),o=new Ae,a=new Kt(e,r),l=new Kt(Px(),r);l.position.set(0,6.98,1.054);const c=Lx(),h=[-.882,0,.882].map(f=>{const d=new Kt(c,r);return d.position.set(f,2.762,-3.329),d}),u=new Vx(r);return o.add(a,l,...h,u.group),{group:o,update(f,d,m){n.render(m,i,f),u.set(f.stage),u.update(f.rudder,f.plane),o.position.copy(f.position),o.quaternion.copy(f.attitude),o.updateMatrix(),s.setFromMatrix4(o.matrix).transpose(),l.rotation.y=d*1.65;for(const v of h)v.rotation.z=.383*Math.cos(d*4.24+v.position.x*.18)}}}class ll{vertices=[];coords=[];indices=[];tags=[];patch(t,e,n,s){const r=this.vertices.length/3;for(let o=0;o<=e;o++)for(let a=0;a<=t;a++){const l=a/t,c=o/e,[h,u,f]=s(l,c);if(this.vertices.push(h,u,f),this.coords.push(l,c),this.tags.push(n),a===t||o===e)continue;const d=r+a+o*(t+1),m=d+t+1;this.indices.push(d,d+1,m,m,d+1,m+1)}}geometry(){const t=new Re;return t.setAttribute("position",new oe(this.vertices,3)),t.setAttribute("uv",new oe(this.coords,2)),t.setAttribute("part",new oe(this.tags,1)),t.setIndex(this.indices),t.computeVertexNormals(),t}}const hl=`uniform vec3 uHull;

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
`,Wx=`attribute float part;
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
`,Xx=`uniform sampler2D uFoam, uSteel;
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
`,ro=[[26.2,.24,.04,.04],[26.12,.23,1.65,1.2],[25.89,.21,2.98,2.06],[25.43,.19,4.12,2.84],[24.6,.18,5.08,3.57],[23,.15,5.85,4.05],[20,.09,6.29,4.41],[17,.01,6.52,4.73],[14,0,6.61,4.92],[11,-.06,6.62,5.03],[7,-.12,6.6,5.28],[3,-.14,6.45,5.39],[0,-.09,6.18,5.36],[-4,.06,5.51,4.97],[-8,.16,4.41,4.25],[-11,.19,3.21,3.44],[-14,.1,2.01,2.46],[-17,-.03,1.19,1.72],[-19,-.04,1.02,1.03],[-21.3,-.07,1.74,.58],[-23.8,-.09,1.21,.19],[-24.3,-.09,.02,.02]];function qx(){const i=new ll;i.patch(80,56,0,(t,e)=>{const n=t*(ro.length-1),s=Math.min(ro.length-2,Math.floor(n)),r=ro[s],o=ro[s+1],a=n-s,[l,c,h,u]=r.map((g,p)=>g+(o[p]-g)*a),f=Qt*(e-.5),d=Math.cos(f),m=Math.sin(f),v=Math.exp(-(((l-19)/5.2)**2))*(.39*Math.exp(-m*m*54)+.12*Math.cos(m*11));return[l,c+u*d+v*Math.max(0,d),h*m]});for(const t of[-1,1])i.patch(44,16,1,(e,n)=>{const s=n*Qt,r=(1-e**2.8)**.58,o=-18.7-9.3*e**1.84,a=-23.9-4.1*e-1.79*Math.sin(e*5.85)-.094*Math.sin(74*e);return[o-(o-a)*(.5+.5*Math.cos(s)),-.08-.53*e+1.07*e**4+Math.sin(s)*.75*r,t*e*11.34]}),i.patch(50,16,2,(e,n)=>{const s=Qt*n,r=(1-e**2.35)**.54,o=9.7-10.1*e+1.12*Math.sin(e*3.6),a=t*(4.54+9.45*e),l=(Math.sin(e*67)*.109+Math.cos(e*36)*.087)*r;return[o+r*(3.15+.63*Math.sin(e*5.3))*Math.cos(s)+l,-1.32-2.13*Math.sin(e*2.46)+r*(.63*Math.sin(s)+.2*Math.cos(s)),a]}),i.patch(14,10,4,(e,n)=>{const s=Qt*e,r=Math.PI*n;return[15.34+.28*Math.cos(s)*Math.sin(r),.36+.19*Math.cos(r),t*(6.54+.13*Math.sin(s)*Math.sin(r))]});return i.patch(18,12,3,(t,e)=>{const n=(1-t)**.77;return[-8.25-2.93*t+2.13*Math.cos(e*Qt)*n,3.55+1.76*t,.45*n*Math.sin(e*Qt)]}),i.geometry()}function Yx(i){return new Kt(qx(),new Ue({uniforms:{uHull:i.uHull,uFoam:i.uFoam,uSteel:i.uSteel,uTime:i.uTime,uFlash:i.uFlash},side:ln,vertexShader:hl+Wx,fragmentShader:Xx}))}const Kx=`attribute float part;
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
`,$x=`varying vec2 vUv;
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
`;function jx(i,t){const e=nn(37562),n=new ll;n.patch(t?9:14,40,0,(o,a)=>{const l=a*Qt,c=Math.sin(1.79*o)*(1+.028*Math.cos(10*l)*o);return[c*Math.cos(l),.76*Math.cos(o*1.79)+.081*o**4*Math.sin(10*l),c*Math.sin(l)]});for(let o=0;o<16;o++){const a=o%4===0,l=o*Qt/16,c=a?2.73:2.18+e()*2.57;n.patch(t?9:16,1,a?1:2,(h,u)=>{const f=a?.32+.12*Math.cos(h*17+l):.91-h*.48,d=(u-.5)*(a?.38+.16*Math.cos(h*29+l):.067)*(1-h**4),m=l+.38*Math.sin(h*4.7+l)+.76*h;return[f*Math.cos(l)+d*Math.cos(m),-.081-c*h,f*Math.sin(l)+d*Math.sin(m)]})}const s=new Iu(n.geometry(),new Ue({uniforms:{uHull:i.uHull,uTime:i.uTime},transparent:!0,blending:bo,depthWrite:!1,side:ln,forceSinglePass:!0,vertexShader:hl+Kx,fragmentShader:$x}),t?83:117),r=new en;for(let o=0;o<s.count;o++){const a=o%7,l=e()*Qt,c=Math.sqrt(e()),h=13*Math.sin(a*2.33)+16*Math.cos(l)*c,u=(a-3)*13.5+15*Math.sin(l)*c;r.position.set(h,1.9-6.4*e(),u),r.rotation.set(-.19+e()*.78,(e()-.5)*.95,.39+.43*e()),r.scale.setScalar(.23+e()**1.67*1.19),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}return s.frustumCulled=!1,s}const Zx=`attribute float part;
varying vec2 vUv;
varying vec3 vPoint;
varying float vPart;
void main() {
  vPart=part;
  vPoint=position;
  vUv=uv;
  gl_Position=projectBelow(position);
}
`,Jx=`uniform sampler2D uFoam,uSteel;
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
`;function Zs(i){const t=(e,n)=>Math.exp((Math.cos(i-e)-1)*n);return Math.min(1,1.08*t(-.62,18)+.83*t(-2.73,28)+.67*t(1.65,14)+.38*t(.53,42))}function Qx(i,t){const e=new ll,n=nn(45734);function s(r,o,a,l,c,h,u,f=0,d=0,m=0){const v=(M,_,w)=>{const E=r+(M-.5)*o*(1-f*w),T=a+(l-a)*(.5+(_-.5)*(1-f*w))+d*w,R=c+(h-c)*w+m*w*(.8*M-.61*_-.1);return[T*Math.cos(E),R,T*Math.sin(E)]},g=u+n()*.34,p=Math.max(1,Math.ceil(o*7)),y=t?1:Math.min(4,1+Math.floor((h-c)/28));e.patch(p,1,g,(M,_)=>v(M,_,1)),e.patch(p,y,g,(M,_)=>v(M,0,_)),e.patch(p,y,g,(M,_)=>v(M,1,_));for(const M of[0,1])e.patch(1,y,g,(_,w)=>v(M,_,w))}for(let r=0;r<5;r++){const o=42+r*6,a=27-r*1.8,l=-9-r*9.9-r*r*1.7;for(let c=0;c<o;c++){const h=(c+.5*(r%2))*Qt/o,u=Zs(h)*Math.exp(-.33*r),f=l-n()*.64-u*(9+n()*22),d=u*(n()-.6);s(h,Qt/o*.995,a+d,a+4,l-41,f,0,0,d,3*d),c%3!==1&&n()>.023+u&&s(h,Qt/o*.26,a-.89,a+.32,l-31,f-n()*1.3,1),n()>.22+u&&s(h,Qt/o*.93,a-.55,a+.16,f-4.67,f-4.32,2)}}e.patch(112,7,0,(r,o)=>[Math.cos(Qt*r)*20,-93-84*o,Math.sin(Qt*r)*20]),e.patch(112,1,0,(r,o)=>[Math.cos(Qt*r)*o*24,-174,Math.sin(Qt*r)*o*24]);for(let r=0;r<63;r++){const o=r*Qt/63,a=Zs(o),l=n()**4+a*1.8,c=-3.6-6.9*l;a<.84&&n()>.042&&(s(o,.097,28.3,33,-26,c,1,0,-l*.8,l*(n()-.5)*7),n()>.21+a&&s(o,.093,29.1,31.8,c-.36,c+.49,0)),s(o,.098,33.4,44,-34,-7.1-n()*1.22-8.5*a,0,0,-a,a*6),r%7!==0&&n()>.11+a&&(s(o,.044,34,42.2,-15,-6.5-n()-3*a,1,.02,0,.72),n()>.5+a&&s(o,.008,34.3,37+4*n(),-9,-6.09-3*a,2)),s(o,.092,43,52,-36,-10.5-6*n(),0),n()>.28&&s(o,.077,52.5,67,-54,-13-n()*16,1)}for(let r=0;r<9;r++){const o=r*Qt/9+.08,a=Zs(o);for(const l of[-1,1]){const c=o+l*.056,h=3.4-n()**4*8.8;s(c,.089,34.3,42.9,-33,-3.3-7*a,1),n()>.12+a&&s(c,.071,35.1,41.6,-12,h,3,.24,-1.89,1+n()*3.1)}a<.51&&s(o,.074,29.5,35,-24,1.72-6*a,3,.19,-7.44,1.27),s(o,.136,41,87,-65,-11-11*a,1),s(o,.081,42,117,-49,-9.2-8*a,3);for(let l=0;l<7;l++){const c=48+l*8.2;s(o,.198,c,c+4.3,-35,-8-l*.94-a*12,0,.08)}}e.patch(t?164:238,t?18:29,5,(r,o)=>{const a=Qt*r,l=Zs(a),c=22-7*l+144*o**1.54,h=c*Math.cos(a),u=c*Math.sin(a),f=1.94*Math.sin(h*.28+Math.cos(u*.43))+1.4*Math.sin(u*.37+h*.17)+.69*Math.sin(u*1.41+.94*h)+.43*Math.cos(.89*u-1.9*h),d=1-xt(18,32,c+l*6),m=-12.6+f+l*(9+3.6*Math.cos(c*.17))-d*39-xt(52,156,c)*12;return[h,m,u]});for(let r=0;r<130;r++){const o=r*2.39996,a=45+n()**1.7*119;s(o,(.77+n()*4.9)/a,a,a+n()*7+1.7,-76,-2.1-27*n()**1.5,3,.04+n()*.37,n()*5-2,4*n()-2)}for(let r=0;r<(t?172:301);r++){const o=n()*Qt,a=Zs(o),l=27+n()**1.5*29-a*5,c=.34+n()**2.1*(1.4+a*2.4),h=-10+5*a+n()*2;s(o,c*1.57/l,l,l+c*1.41,h-5,h+c,4,.35,n()-.6,2.3*c*(n()-.5))}for(const r of[-2.7,-.75,-.58,1.61])s(r,.106,21+n()*4,42,-12,-1.9-n()*3,3,.2,-1,6.3);return new Kt(e.geometry(),new Ue({side:ln,uniforms:{uHull:i.uHull,uFoam:i.uFoam,uSteel:i.uSteel,uTime:i.uTime},vertexShader:hl+Zx,fragmentShader:Jx}))}class ya{scene=new Ac;target;subject;scale;constructor(t,e,n){this.subject=t,this.scene.add(t),this.scale=e,this.target=new Mn(1,1,{type:n?_i:sn,generateMipmaps:!0,minFilter:Qn})}get texture(){return this.target.texture}draw(t,e,n,s){const{subject:r,target:o,scale:a}=this;r.position.copy(n.center),r.rotation.y=n.angle;const{x:l,y:c}=s.uSize.value;o.setSize(Math.max(1,Math.round(l*a)),Math.max(1,Math.round(c*a))),t.setRenderTarget(o),t.render(this.scene,e)}}class t2{world;whale;jellyfish;abyss;scale;constructor(t,e,n){this.world=t,this.scale=n?.61:.79;const s=Yx(t);s.scale.setScalar(2.14);const r=Qx(t,n);r.scale.set(2.37,1.63,2.37),r.rotation.x=.091,r.rotation.z=-.048,this.whale=new ya(s,this.scale*.62,e),this.jellyfish=new ya(jx(t,n),this.scale,e),this.abyss=new ya(r,this.scale,e),t.uWhale.value=this.whale.texture,t.uJellies.value=this.jellyfish.texture,t.uRuins.value=this.abyss.texture}render(t,e,n,s){const{world:r}=this,{whale:o,jellyfish:a,abyss:l}=n,c=r.uEncounter.value;if(c.set(o.visibility,a.visibility,l.visibility*s,0),!c.x&&!c.y&&!c.z)return;c.w=Math.log2(r.uSize.value.y*this.scale/640);const h=t.getClearAlpha();t.setClearAlpha(0),c.x&&this.whale.draw(t,e,o,r),c.y&&this.jellyfish.draw(t,e,a,r),c.z&&this.abyss.draw(t,e,l,r),t.setClearAlpha(h)}}const e2=""+new URL("sky-DIVK0xYu.jpg",import.meta.url).href,n2=""+new URL("spray-ifwL5-sD.jpg",import.meta.url).href,i2=""+new URL("foam-BWaNFK9z.jpg",import.meta.url).href,s2=""+new URL("metal-DgapFq12.jpg",import.meta.url).href;async function r2(){const i=new Zp,[t,e,n,s]=await Promise.all([e2,n2,i2,s2].map(r=>i.loadAsync(r)));t.wrapS=t.wrapT=ui;for(const r of[n,s])r.wrapS=r.wrapT=Gi,r.anisotropy=4;return{sky:t,spray:e,foam:n,steel:s}}function o2(i){return{uTime:{value:0},uFlash:{value:0},uStorm:{value:0},uHaze:{value:1},uShore:{value:null},uShoreRect:{value:new Ee},uCover:{value:null},uRock:{value:new L(.34,.31,.28)},uMacchia:{value:0},uDusk:{value:0},uCliff:{value:0},uClear:{value:0},uCloud:{value:1},uFade:{value:0},uVortex:{value:0},uSeaRise:{value:0},uStars:{value:0},uSunColor:{value:new L},uSkyTint:{value:new L},uHorizon:{value:new L},uAmbient:{value:new L},uLight:{value:new L(-.18,.21,-1).normalize()},uBolt:{value:new L},uHull:{value:new L},uStern:{value:new L},uAxis:{value:new Ee},uWave:{value:new Ee},uRidge:{value:new Ee},uWhale:{value:null},uJellies:{value:null},uRuins:{value:null},uEncounter:{value:new Ee},uDeckL:{value:new L},uDeckR:{value:new L},uCabin:{value:new L},uSearch:{value:new L},uForward:{value:new L},uSky:{value:i.sky},uSpray:{value:i.spray},uFoam:{value:i.foam},uSteel:{value:i.steel},uSize:{value:new kt}}}function a2(i,t){i.uHull.value.copy(t.position),i.uAxis.value.set(Math.cos(t.heading),Math.sin(t.heading),t.speed,t.impact),t.local(i.uStern.value,0,.93,6.34),t.local(i.uDeckL.value,-1.36,2.62,4.54),t.local(i.uDeckR.value,1.36,2.62,4.54),t.local(i.uCabin.value,0,3.04,-.71),t.local(i.uSearch.value,0,4.501,-2.405),i.uForward.value.set(0,-.227,-1).normalize().applyQuaternion(t.attitude)}const Fc=new Jc,hd=new Re;hd.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3));function Nc(i,t){const e=new Kt(hd,new Ue({uniforms:t,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = position.xy * .5 + .5;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,fragmentShader:`varying vec2 vUv;
`+i}));return e.frustumCulled=!1,e}const Dn=320,ci=2.5,bh=12;class c2{pixels=new Uint8Array(Dn*Dn*4);texture=new Sr(this.pixels,Dn,Dn,Qe);origin=new kt;invSize=ci/Dn;trail=[];constructor(){this.texture.minFilter=this.texture.magFilter=Je}stamp(t,e,n,s,r){const o=(t-this.origin.x)*ci-.5,a=(e-this.origin.y)*ci-.5,l=n*ci,c=1/(l*l),h=Math.max(0,Math.ceil(a-l)),u=Math.min(Dn-1,Math.floor(a+l)),f=Math.max(0,Math.ceil(o-l)),d=Math.min(Dn-1,Math.floor(o+l));for(let m=h;m<=u;m++){const v=(m-a)**2*c;for(let g=f;g<=d;g++){const p=1-v-(g-o)**2*c;if(p>0){const y=(m*Dn+g)*4+r,M=p*p*(3-2*p)*s*255;M>this.pixels[y]&&(this.pixels[y]=M)}}}}update(t,e,n){const s=n.uStern.value,r=Math.abs(e.speed),o=xt(.3,7.6,r),{x:a,y:l}=n.uAxis.value,c=this.trail[this.trail.length-1];if(!c)for(let h=144;h>0;h--)this.trail.push({x:s.x-l*h*.65,z:s.z+a*h*.65,t:t-h*.65/Math.max(r,1),cs:a,sn:l,speed:r,power:o});for((!c||t-c.t>=.058||(s.x-c.x)**2+(s.z-c.z)**2>.46)&&this.trail.push({x:s.x,z:s.z,t,cs:a,sn:l,speed:r,power:o});this.trail.length&&this.trail[0].t<t-bh;)this.trail.shift();this.origin.set((Math.round(s.x*ci)-Dn/2)/ci,(Math.round(s.z*ci)-Dn/2)/ci),this.pixels.fill(0);for(const h of this.trail){if(h.power<.02)continue;const u=t-h.t,f=h.x-.31*u,d=h.z+.42*u,m=h.power*Math.exp(-.28*u)*(1-xt(7,bh,u));this.stamp(f,d,2.55+u*1.08,m,0);for(const v of[-1,1]){const g=v*(2.35+u*ce(.286*h.speed,1.4,3.7));this.stamp(f+g*h.cs,d+g*h.sn,1.75+.38*u,m*.96,1);const p=v*(1.05+.52*u);this.stamp(f+p*h.cs,d+p*h.sn,1.15+u*.62,m,2)}}this.texture.needsUpdate=!0}}const l2=`uniform sampler2D uSw, uCh, uRi, uWash;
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
`,h2=`uniform sampler2D uN0, uN1, uN2, uFoam, uWash;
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
uniform float uMacchia;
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
    float shoal = exp(-max(depth, .3) / 6.5);
    vec3 sunlit = mix(mix(vec3(.012,.07,.12), vec3(.004,.27,.27), exp(-max(depth, .3) / 32.)), vec3(.07,.52,.47), shoal) * (.5 + .5*uSunColor.r/1.7);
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
      // Rocky coasts and moles have no running breakers.
      float beach = smoothstep(70., 22., toShore) * smoothstep(0., 3., toShore) * (1. - min(1., uMacchia * 1.6));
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
}`;function ba(i,t){const e=new Re,n=[],s=[];for(let r=0;r<=t;r++){const o=r/t,a=29*o+47*o*o+1420*o**9;for(let l=0;l<=i;l++){const c=2*l/i-1,h=c*(1.59+(Math.PI-1.59)*c**6);if(n.push(a*Math.sin(h),0,-a*Math.cos(h)),l<i&&r<t){const u=(i+1)*r+l,f=u+i+1;s.push(u,u+1,f,u+1,f+1,f)}}}return e.setAttribute("position",new oe(n,3)),e.setIndex(s),e}function u2(i,t,e,n){const s=new Re,r=[],o=[];for(let a=0;a<=n;a++){const l=i*Math.pow(t/i,a/n);for(let c=0;c<=e;c++){const h=2*Math.PI*c/e;if(r.push(l*Math.sin(h),0,-l*Math.cos(h)),c<e&&a<n){const u=(e+1)*a+c,f=u+e+1;o.push(u,u+1,f,u+1,f+1,f)}}}return s.setAttribute("position",new oe(r,3)),s.setIndex(o),s}const d2=`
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
}`;function f2(i,t,e){const n=t?i.data:new Uint8Array(re*re*4),s=new Sr(n,re,re,Qe,t?An:sn);s.minFilter=s.magFilter=Je,s.wrapS=s.wrapT=Gi;const r=new Mn(re,re,{type:e?_i:sn,depthBuffer:!1,wrapS:Gi,wrapT:Gi,minFilter:Qn,magFilter:Je,generateMipmaps:!0}),o=i.band.span,a=i.band.rms*12,l=Nc(d2,{field:{value:s},spacing:{value:o/re/(t?1:a)}});function c(h){if(!t)for(let u=0;u<n.length;u++){const f=u%4===3?i.data[u]:i.data[u]/a+.5;n[u]=Math.min(255,Math.max(0,255*f))}s.needsUpdate=!0,h.setRenderTarget(r),h.render(l,Fc)}return{upload:c,displacement:s,scale:a,normals:r.texture,span:o}}class p2{sea=new Mx;wash=new c2;mesh;farMesh;bands;world;constructor(t,e,n,s){this.world=e;const r=t.extensions.has("OES_texture_float_linear");this.bands=this.sea.bands.map(u=>f2(u,r,n));const[o,a,l]=this.bands,c={...e,uSw:{value:o.displacement},uCh:{value:a.displacement},uRi:{value:l.displacement},uN0:{value:o.normals},uN1:{value:a.normals},uN2:{value:l.normals},uWash:{value:this.wash.texture},uOrigin:{value:this.wash.origin},uInvSize:{value:this.wash.invSize}},h=new Ue({uniforms:c,defines:{SPAN0:o.span.toFixed(5),SPAN1:a.span.toFixed(5),SPAN2:l.span.toFixed(5),...r?{}:{ENCODED:1,SCALES:`vec3(${o.scale},${a.scale},${l.scale})`}},vertexShader:Cn+wh+l2,fragmentShader:Cn+wh+h2});this.mesh=new Kt(s?ba(336,208):ba(512,320),h),this.full=this.mesh.geometry,this.mesh.frustumCulled=!1,this.farMesh=new Kt(u2(1380,6e4,96,22),h),this.farMesh.frustumCulled=!1}light=null;full;setDetail(t){t&&(this.light??=ba(240,150)),this.mesh.geometry=t?this.light:this.full}upload(t,e,n){const s=this.sea.rogue;this.world.uWave.value.set(s.x,s.z,s.nx,s.nz),this.world.uRidge.value.set(s.distance,s.amplitude,s.phase,0),this.wash.update(n,e,this.world);for(const r of this.bands)r.upload(t)}}const m2=`uniform sampler2D frame, tight, broad, halo;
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
`,g2=`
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
}`;class v2{renderer;world;frame;pyramid;bloom;final;wet={value:0};iris={value:1};rush={value:0};shadow=0;exposure=1;constructor(t,e,n,s=!1){this.renderer=t,this.world=e;const r=n?_i:sn;this.frame=new Mn(1,1,{type:r,depthBuffer:!0,samples:s?2:4}),this.pyramid=Array.from({length:5},()=>new Mn(1,1,{type:r,depthBuffer:!1})),this.bloom=Nc(g2,{source:{value:null},size:{value:new kt},cut:{value:0}}),this.final=Nc(m2,{...e,frame:{value:this.frame.texture},tight:{value:this.pyramid[1].texture},broad:{value:this.pyramid[3].texture},halo:{value:this.pyramid[4].texture},uIris:this.iris,uWet:this.wet,uRush:this.rush})}resize(t,e){this.world.uSize.value.set(t,e),this.renderer.setSize(t,e,!1),this.frame.setSize(t,e);for(const n of this.pyramid)t=Math.max(1,Math.round(t*.5)),e=Math.max(1,Math.round(e*.5)),n.setSize(t,e)}render(t,e,n,s){const{renderer:r,world:o}=this,a=o.uFlash.value;this.shadow=Math.max(a,this.shadow*Math.exp(-n*2.32)),this.iris.value=this.exposure/(1+.265*this.shadow),this.wet.value=Math.max(o.uAxis.value.w,this.wet.value*Math.exp(-n*.65)),r.setRenderTarget(this.frame),s?(r.render(s.scene,s.camera),r.autoClear=!1,r.clearDepth(),r.render(t,e),r.autoClear=!0):r.render(t,e);const l=this.bloom.material.uniforms;let c=this.frame;for(const h of this.pyramid)l.size.value.set(c.width,c.height),l.cut.value=c===this.frame?1:0,l.source.value=c.texture,r.setRenderTarget(h),r.render(this.bloom,Fc),c=h;r.setRenderTarget(null),r.render(this.final,Fc)}}const Mo=8.8,rr=55,Sh=Math.log(rr/Mo);class x2{camera=new cn(44,1,.11,1900);target=new L;yaw=.623;tilt=.093;range=18.65;currentYaw=this.yaw;currentTilt=this.tilt;currentRange=this.range;lift=0;track=0;height=0;started=!1;baseFov=44;fovExtra=0;shakeLevel=0;seed=0;aimUp=0;aimUpTarget=0;fovTarget=0;shake=0;resize(t){this.camera.aspect=t,this.baseFov=ce(44+(1.45-t)*31,44,78),this.camera.fov=this.baseFov+this.fovExtra,this.camera.updateProjectionMatrix()}pan(t,e){this.yaw-=t*.0047,this.tilt=ce(this.tilt+e*.0038,-.179,1.31)}get zoomRatio(){return Math.log(rr/this.range)/Sh}set zoomRatio(t){this.range=ce(rr*Math.exp(-ce(t,0,1)*Sh),Mo,rr)}cinematic(t,e,n,s=0,r,o=0){if(this.yaw+=t,r!==void 0){let a=this.track-r;a+=Math.round((this.yaw-a)/(2*Math.PI))*2*Math.PI,this.yaw=Le(this.yaw,a,2.5,o)}this.tilt=ce(e,-.45,1.31),this.range=ce(n,Mo,140),this.aimUpTarget=s}zoom(t){this.range=ce(this.range*Math.exp(ce(t,-1,1)),Mo,rr)}reset(){this.aimUpTarget=0,this.yaw=Math.round(this.yaw/(2*Math.PI))*2*Math.PI+.623,this.tilt=.093,this.range=18.65}update(t,e,n){const{camera:s,target:r}=this;this.currentYaw=Le(this.currentYaw,this.yaw,19,n),this.currentTilt=Le(this.currentTilt,this.tilt,18,n),this.currentRange=Le(this.currentRange,this.range,11,n),this.track=Le(this.track,t.heading,4.8,n);const o=this.currentYaw-this.track,a=this.currentRange*ce(.52/s.aspect,1,1.5),l=a*Math.cos(this.currentTilt),c=t.position.x+l*Math.sin(o),h=t.position.z+l*Math.cos(o),u=e.rogue?.height(t.position.x,t.position.z)??0,f=t.position.y-u;this.started||(this.height=f),this.height=Le(this.height,f,5.7,n),this.aimUp=Le(this.aimUp,this.aimUpTarget,3,n);const d=u+2.53+.55*this.height+.45*f+this.aimUp,m=u+2.53+this.height*.81+a*Math.sin(this.currentTilt),v=e.height(c,h)+1.04;let g=v;for(let y=1;y<=6;y++){const M=y*.103,w=(e.height(c+(t.position.x-c)*M,h+(t.position.z-h)*M)+.65-M*d)/(1-M);g=Math.max(g,w)}const p=Math.max(0,g-m);if(this.lift=this.started?Le(this.lift,p,p>this.lift?11:2.7,n):p,this.started=!0,r.set(t.position.x,d,t.position.z),s.position.set(c,Math.max(v,m+this.lift),h),this.fovExtra=Le(this.fovExtra,this.fovTarget,4,n),this.shakeLevel=Le(this.shakeLevel,this.shake,9,n),Math.abs(this.camera.fov-(this.baseFov+this.fovExtra))>.01&&(s.fov=this.baseFov+this.fovExtra,s.updateProjectionMatrix()),this.shakeLevel>.002){this.seed+=n*37;const y=this.shakeLevel*.22;s.position.x+=Math.sin(this.seed*1.7)*y,s.position.y+=Math.sin(this.seed*2.3+1.1)*y*.7,r.x+=Math.sin(this.seed*2.9+2)*y*.5,r.y+=Math.cos(this.seed*3.7)*y*.4}s.lookAt(r)}}function Eh(i,t,e){let n=null,s;const r=()=>{n=null,i.classList.remove("live"),e?.()};i.addEventListener("pointerdown",a=>{n!==null||a.button!==0||(n=a.pointerId,i.setPointerCapture(n),s=i.getBoundingClientRect(),i.classList.add("live"),t(a,s))}),i.addEventListener("pointermove",a=>{a.pointerId===n&&t(a,s)});const o=a=>{a.pointerId===n&&r()};return i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("lostpointercapture",o),r}function _2(i,t,e){const n=document.getElementById("touch"),s=document.getElementById("stick"),r=document.getElementById("slider"),[o,a]=n.querySelectorAll("button"),l={turn:0,thrust:0},c=Eh(s,(m,v)=>{const g=m.clientX-v.left-v.width/2,p=m.clientY-v.top-v.height/2,y=Math.hypot(g,p),M=v.width*.35,_=Math.min(1,M/Math.max(1,y));s.style.setProperty("--x",g*_+"px"),s.style.setProperty("--y",p*_+"px");const w=ce((y-5)/(M-5),0,1)/Math.max(1,y);l.turn=g*w,l.thrust=-p*w},()=>{l.turn=l.thrust=0,s.style.removeProperty("--x"),s.style.removeProperty("--y")});for(let m=0;m<=24;m++)r.append(document.createElement("i"));const h=()=>{const m=Math.round(i.zoomRatio*1e3)/10;r.style.setProperty("--zoom",m+"%"),r.setAttribute("aria-valuenow",String(m))},u=m=>{i.zoomRatio=m,h(),e()},f=Eh(r,(m,v)=>{u((v.bottom-m.clientY)/v.height)});o.addEventListener("click",()=>u(i.zoomRatio+.1)),a.addEventListener("click",()=>u(i.zoomRatio-.1)),n.addEventListener("pointerdown",t),n.addEventListener("keydown",m=>{if(m.code==="Space"&&m.target!==r&&m.stopPropagation(),m.target!==r)return;const v={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05,Home:-1,End:1};Object.hasOwn(v,m.key)&&(m.preventDefault(),m.stopPropagation(),u(i.zoomRatio+v[m.key]))});const d=()=>{c(),f()};return window.addEventListener("resize",d),h(),n.hidden=!1,{helm:l,clear:d,sync:h}}let Th=0;function ue(i,t=1800){const e=document.getElementById("notice");clearTimeout(Th),e.innerText=i,e.classList.toggle("visible",!!i),t&&(Th=window.setTimeout(()=>e.classList.remove("visible"),t))}function ud(){document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled?document.documentElement.requestFullscreen().then(()=>screen.orientation.lock?.("landscape")).catch(()=>{document.fullscreenElement||ue("Schermo intero non disponibile.")}):ue("Usa lo schermo intero del browser.")}const M2=["W Accelera · S Rallenta o retromarcia · A / D Vira","Trascina per guardarti intorno · Rotella per lo zoom · R Ripristina la visuale","Doppio clic per la visuale libera · Esc Rilascia il mouse","Spazio Pausa · M Carta e audio · L Fulmini","P Pilota automatico · B Motori · Maiusc Arma il lancio HAR9A · E Incontri rari · F Schermo intero · H Chiudi l’aiuto"].join(`
`),dd="storm-passage.encounters";function y2(i){const t=i.get("event");if(t==="off"||t==="on")return t==="on";try{return localStorage.getItem(dd)!=="off"}catch{return!0}}function b2(i){try{localStorage.setItem(dd,i?"on":"off")}catch{}const t=new URL(location.href);if(t.searchParams.has("event")){t.searchParams.delete("event");try{history.replaceState(history.state,"",t)}catch{}}}class w2{helm={thrust:0,turn:0};keys=new Set;fingers=new Map;touch;hidden=!1;stopped=!1;help=!1;drawUntil=0;lastCursor=0;encounterSwitch=document.querySelector("#encounters");get encounters(){return this.encounterSwitch.checked}constructor(t,e,n,s,r){const o=()=>{this.drawUntil=performance.now()+690,t.classList.remove("idle"),clearTimeout(this.lastCursor),this.lastCursor=window.setTimeout(()=>t.classList.add("idle"),2e3)},a=document.getElementById("settings"),l=document.getElementById("settings-button"),c=document.getElementById("settings-panel"),h=g=>{c.hidden=!g,l.setAttribute("aria-expanded",String(g))};l.addEventListener("click",()=>{h(c.hidden),c.hidden&&t.focus({preventScroll:!0})});const u=g=>{!c.hidden&&!a.contains(g.target)&&h(!1)};document.addEventListener("pointerdown",u),document.addEventListener("focusin",u),this.encounterSwitch.checked=r;const f=()=>{b2(this.encounters),o(),c.hidden&&ue(this.encounters?"Incontri rari attivi":"Incontri rari disattivati")};this.encounterSwitch.addEventListener("change",f),o(),(matchMedia("(pointer: coarse)").matches||new URLSearchParams(location.search).get("controls")==="touch")&&(this.touch=_2(e,()=>n.unlock(),o));const d=()=>{e.reset(),this.touch?.sync()},m=()=>{this.keys.clear(),this.fingers.clear(),this.touch?.clear()};document.addEventListener("visibilitychange",()=>{this.hidden=document.hidden,m(),n.pause(this.paused),o()}),window.addEventListener("blur",m),window.addEventListener("resize",o),window.addEventListener("keydown",g=>{if(g.ctrlKey||g.metaKey||g.altKey)return;const p=g.code;if(!(p==="Space"&&a.contains(g.target))){if(p==="Escape"&&!c.hidden){h(!1),t.focus({preventScroll:!0});return}if(["KeyW","KeyA","KeyS","KeyD","KeyR","KeyF","KeyH","KeyE","KeyL","KeyM","ShiftLeft","ShiftRight","Space","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Escape"].includes(p)&&(p!=="Escape"&&g.preventDefault(),this.keys.add(p),!g.repeat))switch(o(),p!=="KeyM"&&p!=="Escape"&&p!=="KeyE"&&n.unlock(),p!=="KeyH"&&(this.help&&ue(""),this.help=!1),p){case"KeyE":this.encounterSwitch.checked=!this.encounters,f();break;case"KeyH":this.help=!this.help,ue(this.help?M2:"",0);break;case"KeyF":ud();break;case"KeyR":d();break;case"KeyM":ue(n.toggle()?"Audio attivo":"Audio disattivato");break;case"KeyL":s.enabled=!s.enabled,ue(s.enabled?"Fulmini attivi":"Fulmini disattivati");break;case"Space":this.stopped=!this.stopped,n.pause(this.paused),ue(this.stopped?"In pausa · Premi Spazio per riprendere":"");break}}}),window.addEventListener("keyup",g=>this.keys.delete(g.code)),t.addEventListener("pointerdown",g=>{o(),n.unlock(),t.focus({preventScroll:!0}),document.pointerLockElement!==t&&(t.setPointerCapture(g.pointerId),this.fingers.set(g.pointerId,{x:g.clientX,y:g.clientY}))}),t.addEventListener("pointermove",g=>{if(o(),document.pointerLockElement===t){e.pan(g.movementX,g.movementY);return}const p=this.fingers.get(g.pointerId);if(!p)return;const y=g.clientX,M=g.clientY;if(this.fingers.size===2){for(const[_,w]of this.fingers)if(_!==g.pointerId){const E=Math.max(1,Math.hypot(w.x-p.x,w.y-p.y)),T=Math.max(1,Math.hypot(w.x-y,w.y-M));e.zoom(Math.log(E/T)),this.touch?.sync()}}else e.pan(y-p.x,M-p.y);p.x=y,p.y=M});const v=g=>{this.fingers.delete(g.pointerId)};t.addEventListener("pointerup",v),t.addEventListener("pointercancel",v),t.addEventListener("lostpointercapture",v),t.addEventListener("contextmenu",g=>g.preventDefault()),t.addEventListener("dblclick",()=>{document.pointerLockElement?document.exitPointerLock():t.requestPointerLock?t.requestPointerLock()?.catch(d):d()}),t.addEventListener("wheel",g=>{o(),e.zoom(g.deltaY*(g.deltaMode===1?.037:.00125)),this.touch?.sync(),g.preventDefault()},{passive:!1})}get paused(){return this.stopped||this.hidden}get needsDraw(){return!this.paused||performance.now()<this.drawUntil}sample(){const t=(e,n)=>Number(this.keys.has(e)||this.keys.has(n));return this.helm.thrust=ce(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")+(this.touch?.helm.thrust??0),-1,1),this.helm.turn=ce(t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+(this.touch?.helm.turn??0),-1,1),this.helm.launch=t("ShiftLeft","ShiftRight")>0,this.helm}}const wa={whale:{span:770,jitter:.2,near:96,far:184,depth:20,speed:8.7},jellyfish:{span:540,jitter:.23,near:80,far:139,depth:7,speed:1.52},abyss:{span:1060,jitter:.12,near:259,far:396,depth:182,speed:0}};class Sa{center=new L;angle=0;visibility=0;kind;seed;dx;dz;course;cos;sin;i=NaN;j=NaN;x=0;z=0;phase=0;constructor(t,e){this.kind=t,this.seed=e;const n=nn(e);this.dx=n()*wa[t].span,this.dz=n()*wa[t].span,this.course=n()*Qt,this.cos=Math.cos(this.course),this.sin=Math.sin(this.course)}sample(t,e){const{span:n,jitter:s,near:r,far:o,depth:a,speed:l}=wa[this.kind],c=this.dx+this.cos*l*t,h=this.dz-this.sin*l*t,u=Math.floor((e.x-c)/n),f=Math.floor((e.z-h)/n);if(u!==this.i||f!==this.j){this.i=u,this.j=f;const p=nn(this.seed^Math.imul(u,73856093)^Math.imul(f,19349663)^2654435769);this.x=(u+.5+(p()*2-1)*s)*n,this.z=(f+.5+(p()*2-1)*s)*n,this.phase=p()*Qt}const d=this.phase+t*.089,m=this.kind==="whale",v=m?14*Math.sin(d):0;this.center.set(this.x+c-this.sin*v,-a+(m?2.3*Math.sin(d*1.71):0),this.z+h-this.cos*v),this.angle=m?this.course+Math.atan2(14*.089*Math.cos(d),l):this.course+this.phase;const g=Math.hypot(e.x-this.center.x,e.z-this.center.z);this.visibility=1-xt(r,o,g)}}class S2{whale;jellyfish;abyss;wave;active;rumble=0;constructor(t,e,n=!0){const s=nn(e);this.active=n,this.wave=t,t.setWeather(s()*4294967296),this.whale=new Sa("whale",s()*4294967296),this.jellyfish=new Sa("jellyfish",s()*4294967296),this.abyss=new Sa("abyss",s()*4294967296)}get enabled(){return this.active}setEnabled(t){this.active=t,!t&&(this.wave.amplitude=this.rumble=0,this.whale.visibility=this.jellyfish.visibility=this.abyss.visibility=0)}update(t,e,n=!0,s=!0){if(this.enabled){if(!n){this.wave.amplitude=this.rumble=0,this.whale.visibility=this.jellyfish.visibility=this.abyss.visibility=0;return}this.rumble=this.wave.update(t,e.x,e.z),s||(this.wave.amplitude=this.rumble=0),this.whale.sample(t,e),this.jellyfish.sample(t,e),this.abyss.sample(t,e)}}}const _s=[{key:"napoli",name:"Golfo di Napoli",base:"zone/napoli/",port:"Rotta da Ischia Porto",title:"Napoli"},{key:"calabria",name:"Paola–Scalea (Calabria)",base:"zone/calabria/",port:"Rotta da Sangineto Lido",title:"Sangineto Lido"},{key:"buggerru",name:"Buggerru (Sardegna)",base:"zone/buggerru/",port:"Rotta dal porto di Buggerru",title:"Buggerru"}],kc="coastliner.zona";function E2(){if(typeof location>"u")return _s[0];let i=new URLSearchParams(location.search).get("zona");try{i&&_s.some(t=>t.key===i)?localStorage.setItem(kc,i):i=localStorage.getItem(kc)}catch{}return!_s.some(t=>t.key===i)&&window.name.startsWith("zona=")&&(i=window.name.slice(5)),_s.find(t=>t.key===i)??_s[0]}const Hi=E2();function T2(i){window.name=`zona=${i}`;try{localStorage.setItem(kc,i)}catch{}const t=new URL(location.href);for(const e of["zona","to","reset","autopilot"])t.searchParams.delete(e);try{history.replaceState(null,"",t.href)}catch{}location.reload()}const A2={BASE_URL:"./"},R2=A2,C2=`${R2?.BASE_URL}${Hi.base}`;async function P2(i){const t=await fetch(C2+i);if(!t.ok)throw new Error(`${i}: ${t.status}`);return await t.json()}const Ii=new Map;function fd(i){let t=Ii.get(i);if(t)Ii.delete(i);else if(t=P2(i),t.catch(()=>Ii.delete(i)),Ii.size>24){for(const e of Ii.keys())if(e!=="base.json"){Ii.delete(e);break}}return Ii.set(i,t),t}function pd(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function md(i){const t=new Int16Array(pd(i).buffer);for(let e=1;e<t.length;e++)t[e]+=t[e-1];return t}async function $i(i){const t=await fd("base.json");if(!(i in t))throw new Error(`${i}: missing`);return t[i]}async function gd(i){return md(await $i(i))}async function L2(i){return pd(await $i(i))}const vd=(i,t,e)=>fd(`p${Math.floor(t/i.block)}_${Math.floor(e/i.block)}.json`);async function D2(i,t,e){return md((await vd(i,t,e)).t[`${t}_${e}`])}async function xd(i,t,e,n){return(await vd(i,e,n))[t][`${e}_${n}`]??[]}function I2(){return $i("index.json")}class zs{meta;data;constructor(t,e){this.meta=t,this.data=e}static async load(t){return new zs(t,await gd(t.file))}sample(t,e){const{x0:n,z0:s,nx:r,nz:o,step:a,scale:l}=this.meta,c=Math.min(r-1.0001,Math.max(0,(t-n)/a)),h=Math.min(o-1.0001,Math.max(0,(e-s)/a)),u=Math.floor(c),f=Math.floor(h),d=c-u,m=h-f,v=this.data,g=v[f*r+u],p=v[f*r+u+1],y=v[(f+1)*r+u],M=v[(f+1)*r+u+1];return((g*(1-d)+p*d)*(1-m)+(y*(1-d)+M*d)*m)*l}}const xi=2100,Ah=[650,1250],z2=[1,2,4],U2=12;function F2(i){return i<Ah[0]?0:i<Ah[1]?1:2}function Do(i,t,e,n,s){const r=Math.max(i*e-n,0,n-(i+1)*e),o=Math.max(t*e-s,0,s-(t+1)*e);return Math.hypot(r,o)}function Rh(i,t,e,n,s,r,o,a,l=t){const c=Math.floor((t-1)/o)+1,h=Math.floor((l-1)/o)+1,u=2*(c+h)-4,f=new Float32Array((c*h+u)*3),d=new Float32Array((c*h+u)*3),m=e/(2*r);let v=0;for(let M=0;M<h;M++){const _=M*o,w=_*t,E=Math.max(0,_-1)*t,T=Math.min(l-1,_+1)*t;for(let R=0;R<c;R++){const x=R*o,b=(i[w+Math.min(t-1,x+1)]-i[w+Math.max(0,x-1)])*m,C=(i[T+x]-i[E+x])*m,D=1/Math.sqrt(b*b+1+C*C);f[v]=n+x*r,d[v++]=-b*D,f[v]=i[w+x]*e,d[v++]=D,f[v]=s+_*r,d[v++]=-C*D}}const{index:g,edge:p}=N2(c,h);for(const M of p)for(let _=0;_<3;_++)f[v]=f[M*3+_]-(_===1?a:0),d[v++]=d[M*3+_];const y=new Re;return y.setAttribute("position",new Te(f,3)),y.setAttribute("normal",new Te(d,3)),y.setIndex(g),y.computeBoundingSphere(),y}const Ch=new Map;function N2(i,t){const e=`${i}x${t}`;let n=Ch.get(e);if(n)return n;const s=[];for(let c=0;c<i;c++)s.push(c);for(let c=1;c<t;c++)s.push(c*i+i-1);for(let c=i-2;c>=0;c--)s.push((t-1)*i+c);for(let c=t-2;c>=1;c--)s.push(c*i);const r=i*t,o=((i-1)*(t-1)+s.length)*6,a=r+s.length<65536?new Uint16Array(o):new Uint32Array(o);let l=0;for(let c=0;c<t-1;c++)for(let h=0;h<i-1;h++){const u=c*i+h;a[l++]=u,a[l++]=u+i,a[l++]=u+1,a[l++]=u+1,a[l++]=u+i,a[l++]=u+i+1}for(let c=0;c<s.length;c++){const h=(c+1)%s.length;a[l++]=s[c],a[l++]=r+c,a[l++]=s[h],a[l++]=s[h],a[l++]=r+c,a[l++]=r+h}return n={index:new Te(a,1),edge:new Uint32Array(s)},Ch.set(e,n),n}const k2=`varying vec3 vPos;
varying vec3 vNormal;
void main() {
  vPos = position;
  vNormal = normal;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`,O2=`varying vec3 vPos;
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
    float shown = smoothstep(.36, .54, bush + .16 * (big - .5));
    vec3 earth = mix(vec3(.34, .255, .17), vec3(.42, .33, .23), grain);
    vec3 leaf = mix(vec3(.125, .155, .07), vec3(.20, .19, .095), noise(vPos.xz * .05 + 9.)) * (.8 + .4 * noise(vPos.xz * 1.3));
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
`;class B2{near=new Ae;far=new Ae;index;compact;material;farMaterial;chunks=new Map;known=new Set;lastKey="";waiting=0;constructor(t,e,n){this.index=e,this.compact=n;const s=r=>new Ue({uniforms:{...t,uFar:{value:r}},vertexShader:Cn+k2,fragmentShader:Cn+O2});this.material=s(0),this.farMaterial=s(1);for(const[r,o]of e.terrain.chunks)this.known.add(`${r}_${o}`);this.loadOuter(n)}async loadOuter(t){const{outer:e}=this.index,n=await gd(e.file),s=t?2:1,r=Rh(n,e.nx,e.scale,e.x0,e.z0,e.step,s,60,e.nz),o=new Kt(r,this.farMaterial);o.frustumCulled=!1,this.far.add(o)}async load(t){t.loading=!0;try{t.heights=await D2(this.index,t.i,t.j)}catch(e){console.warn(`terrain chunk ${t.i}_${t.j}`,e)}t.loading=!1}mesh(t,e){const n=t.meshes[e];if(n)return n;const s=this.index.terrain,r=z2[e],o=Rh(t.heights,s.n,s.scale,t.i*s.chunk,t.j*s.chunk,s.step,r,U2*r),a=new Kt(o,this.material);return a.visible=!1,this.near.add(a),t.meshes[e]=a,a}update(t){const e=this.index.terrain,n=Math.floor(t.x/e.chunk),s=Math.floor(t.z/e.chunk),r=Math.ceil(xi/e.chunk);this.waiting=0;const o=performance.now()+4;let a=!1;for(let c=s-r;c<=s+r;c++)for(let h=n-r;h<=n+r;h++){const u=`${h}_${c}`;if(!this.known.has(u))continue;let f=this.chunks.get(u);f||(f={i:h,j:c,heights:null,loading:!1,meshes:[null,null,null],shown:-1},this.chunks.set(u,f));const d=Do(h,c,e.chunk,t.x,t.z);if(d>xi){this.show(f,-1);continue}if(!f.heights){this.waiting++,f.loading||this.load(f);continue}const m=F2(this.compact?d*1.6:d);if(!f.meshes[m]){if(a&&performance.now()>o){this.waiting++;continue}a=!0}this.show(f,m)}const l=`${n}_${s}`;if(l!==this.lastKey){this.lastKey=l;for(const c of this.chunks.values())(Math.abs(c.i-n)>r||Math.abs(c.j-s)>r)&&this.show(c,-1)}}show(t,e){t.shown!==e&&(t.shown>=0&&(t.meshes[t.shown].visible=!1),e>=0&&(this.mesh(t,e).visible=!0),t.shown=e)}height(t,e){const n=this.index.terrain,s=Math.floor(t/n.chunk),r=Math.floor(e/n.chunk),o=`${s}_${r}`;if(!this.known.has(o))return 0;const a=this.chunks.get(o);if(!a?.heights)return this.prefetch(s,r),null;const l=Math.min(n.n-1.0001,Math.max(0,(t-s*n.chunk)/n.step)),c=Math.min(n.n-1.0001,Math.max(0,(e-r*n.chunk)/n.step)),h=Math.floor(l),u=Math.floor(c),f=l-h,d=c-u,m=a.heights,v=n.n,g=m[u*v+h],p=m[u*v+h+1],y=m[(u+1)*v+h],M=m[(u+1)*v+h+1];return((g*(1-f)+p*f)*(1-d)+(y*(1-f)+M*f)*d)*n.scale}prefetch(t,e){const n=`${t}_${e}`;let s=this.chunks.get(n);s||(s={i:t,j:e,heights:null,loading:!1,meshes:[null,null,null],shown:-1},this.chunks.set(n,s)),!s.heights&&!s.loading&&this.load(s)}get visibleChunks(){let t=0;for(const e of this.chunks.values())e.shown>=0&&t++;return t}}async function H2(i){const t=i.cover;if(!t)return null;const e=await L2(t.file),n=new Uint8Array(t.nx*t.nz*4);for(let r=0;r<e.length;r++){const o=e[r];n[r*4]=o&1?255:0,n[r*4+1]=o&2?255:0,n[r*4+2]=o&4?255:0,n[r*4+3]=o&8?255:0}const s=new Sr(n,t.nx,t.nz,Qe,sn);return s.minFilter=s.magFilter=Je,s.needsUpdate=!0,s}const V2=1/40,G2=600;class ul{texture;rect=new Ee;factor;shore;depth;nx;nz;x0;z0;step;constructor(t,e){this.shore=t,this.depth=e;const{nx:n,nz:s,x0:r,z0:o,step:a}=t.meta;this.nx=n,this.nz=s,this.x0=r,this.z0=o,this.step=a,this.factor=new Float32Array(n*s);const l=new Uint8Array(n*s*4);for(let c=0;c<s;c++)for(let h=0;h<n;h++){const u=c*n+h,f=t.data[u]*t.meta.scale,d=r+h*a,m=o+c*a,v=Ph(e.sample(d,m),f),g=Lh(0,220,f),p=Lh(.4,6,v),y=f<=0?0:g*(.12+.88*p);this.factor[u]=y,l[u*4]=Math.round(y*255),l[u*4+1]=Math.round(Math.min(255,Math.max(0,v*4))),l[u*4+2]=Math.round(Math.min(255,Math.max(0,128+f/16))),l[u*4+3]=255}this.texture=new Sr(l,n,s,Qe,sn),this.texture.minFilter=this.texture.magFilter=Je,this.texture.needsUpdate=!0,this.rect.set(r-a/2,o-a/2,1/(n*a),1/(s*a))}static async load(t){const[e,n]=await Promise.all([zs.load(t.shore),zs.load(t.depth)]);return new ul(e,n)}depthAt(t,e){return Ph(this.depth.sample(t,e),this.shore.sample(t,e))}sample(t,e){const n=(t-this.x0)/this.step,s=(e-this.z0)/this.step;if(n<0||s<0||n>this.nx-1||s>this.nz-1)return 1;const r=Math.min(this.nx-2,Math.floor(n)),o=Math.min(this.nz-2,Math.floor(s)),a=n-r,l=s-o,c=this.factor,h=o*this.nx+r;return(c[h]*(1-a)+c[h+1]*a)*(1-l)+(c[h+this.nx]*(1-a)+c[h+this.nx+1]*a)*l}}function Ph(i,t){return t<=0?Math.min(i,0):Math.max(i,Math.min(t,G2)*V2)}function Lh(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}const W2=`attribute vec3 color;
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
`,X2=`varying vec3 vPos;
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
  if (vFacade.z < -1.5) {
    // Clay tiles: courses along the slope, a few sun-bleached or mossy.
    float course = .5 + .5 * sin(vFacade.x * 21.), row = fract(vFacade.y * 2.6);
    albedo *= .80 + .34 * noiseS(vFacade.xy * vec2(1.3, 2.1)) + near * (.10 * course - .10 * step(.86, row));
  }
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
`;function Dh(i,t=!1){return new Ue({uniforms:i,defines:t?{FACADE:1}:{},vertexShader:Cn+W2,fragmentShader:Cn+X2,side:ln})}function q2(i){let t=0;for(let e=0,n=i.length/2;e<n;e++){const s=(e+1)%n;t+=i[e*2]*i[s*2+1]-i[s*2]*i[e*2+1]}return t/2}function Y2(i){const t=[];for(let e=i.length-2;e>=0;e-=2)t.push(i[e],i[e+1]);return t}function hr(i){return i.map((t,e)=>{const n=q2(t)>0;return e===0===n?t:Y2(t)})}class On{positions=[];normals=[];colors=[];indices=[];get vertexCount(){return this.positions.length/3}vertex(t,e,n,s,r,o,a){return this.positions.push(t,e,n),this.normals.push(s,r,o),this.colors.push(a[0],a[1],a[2]),this.vertexCount-1}tri(t,e,n,s){let r=(e[1]-t[1])*(n[2]-t[2])-(e[2]-t[2])*(n[1]-t[1]),o=(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2]),a=(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);const l=Math.hypot(r,o,a)||1;r/=l,o/=l,a/=l;const c=this.vertexCount;for(const h of[t,e,n])this.vertex(h[0],h[1],h[2],r,o,a,s);this.indices.push(c,c+1,c+2)}rock(t,e,n,s,r,o,a,l){const c=p=>{const y=Math.sin(a*12.9898+p*78.233)*43758.5453;return y-Math.floor(y)},h=c(1)*6.2832,u=(c(2)-.5)*.9,f=Math.cos(h),d=Math.sin(h),m=Math.cos(u),v=Math.sin(u),g=[];for(let p=0;p<12;p++){const[y,M,_]=$2[p],w=.72+.56*c(10+p);let E=y*w*s,T=M*w*r,R=_*w*o;const x=T*m-R*v,b=T*v+R*m;T=x,R=b;const C=E*f+R*d,D=-E*d+R*f;g.push([t+C,e+T,n+D])}for(let p=0;p<20;p++){const[y,M,_]=j2[p],w=.9+.2*c(40+p);this.tri(g[y],g[M],g[_],[l[0]*w,l[1]*w,l[2]*w])}}quad(t,e,n,s,r){const o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=s[0]-t[0],h=s[1]-t[1],u=s[2]-t[2];let f=a*u-l*h,d=l*c-o*u,m=o*h-a*c;const v=Math.hypot(f,d,m)||1;f/=v,d/=v,m/=v;const g=this.vertexCount;for(const p of[t,e,n,s])this.vertex(p[0],p[1],p[2],f,d,m,r);this.indices.push(g,g+1,g+2,g,g+2,g+3)}walls(t,e,n,s,r=0){for(const o of hr(t)){const a=o.length/2;if(a<3)continue;const l=[];for(let c=0;c<a;c++){const h=(c+a-1)%a,u=(c+1)%a;let f=o[c*2+1]-o[h*2+1],d=-(o[c*2]-o[h*2]),m=o[u*2+1]-o[c*2+1],v=-(o[u*2]-o[c*2]);const g=Math.hypot(f,d)||1,p=Math.hypot(m,v)||1;f/=g,d/=g,m/=p,v/=p;let y=f+m,M=d+v;const _=Math.hypot(y,M);if(_<1e-6)y=f,M=d;else{const w=Math.min(3,2/_);y=y/_*w,M=M/_*w}l.push(y*r,M*r)}for(let c=0;c<a;c++){const h=(c+1)%a,u=o[c*2],f=o[c*2+1],d=o[h*2],m=o[h*2+1];this.quad([d+l[h*2],e,m+l[h*2+1]],[u+l[c*2],e,f+l[c*2+1]],[u,n,f],[d,n,m],s)}}}cap(t,e,n){const s=hr(t),r=Ih(s[0]),o=s.slice(1).map(Ih);if(r.length<3)return;let a;try{a=Ro.triangulateShape(r,o)}catch{return}const l=[r,...o].flat(),c=this.vertexCount;for(const h of l)this.vertex(h.x,e,h.y,0,1,0,n);for(const[h,u,f]of a){const d=l[h].x,m=l[h].y,v=l[u].x,g=l[u].y,p=l[f].x,y=l[f].y;(v-d)*(y-m)-(g-m)*(p-d)<0?this.indices.push(c+h,c+u,c+f):this.indices.push(c+h,c+f,c+u)}}prism(t,e,n,s,r,o=0){this.walls(t,e,n,s,o),this.cap(t,n,r)}box(t,e,n,s,r,o,a,l){const c=Math.sin(a),h=Math.cos(a),u=(g,p,y)=>[t+h*g-c*y,e+p,n+c*g+h*y],f=s/2,d=r/2,m=o/2,v=[u(-f,-d,-m),u(f,-d,-m),u(f,-d,m),u(-f,-d,m),u(-f,d,-m),u(f,d,-m),u(f,d,m),u(-f,d,m)];this.quad(v[4],v[7],v[6],v[5],l),this.quad(v[0],v[1],v[2],v[3],l),this.quad(v[0],v[4],v[5],v[1],l),this.quad(v[2],v[6],v[7],v[3],l),this.quad(v[1],v[5],v[6],v[2],l),this.quad(v[3],v[7],v[4],v[0],l)}cylinder(t,e,n,s,r,o,a,l,c=!0){const h=this.vertexCount;for(let u=0;u<=a;u++){const f=u/a*Math.PI*2,d=Math.cos(f),m=Math.sin(f);this.vertex(t+d*r,n,e+m*r,d,0,m,l),this.vertex(t+d*o,s,e+m*o,d,0,m,l)}for(let u=0;u<a;u++){const f=h+u*2;this.indices.push(f,f+2,f+1,f+1,f+2,f+3)}if(c&&o>0){const u=this.vertex(t,s,e,0,1,0,l);for(let f=0;f<a;f++){const d=h+f*2+1;this.indices.push(u,d+2,d)}}}merlons(t,e,n,s=.8,r=1.2,o=.6,a=.5,l=.5){for(const c of hr(t)){const h=c.length/2;for(let u=0;u<h;u++){const f=(u+1)%h,d=c[u*2],m=c[u*2+1],v=c[f*2],g=c[f*2+1],p=Math.hypot(v-d,g-m);if(p<s)continue;const y=(v-d)/p,M=(g-m)/p,_=M,w=-y,E=Math.atan2(y,-M)+Math.PI/2,T=Math.floor((p-s)/(s+o)),R=T>0?(p-s)/T:0;for(let x=0;x<=T;x++){const b=s/2+x*R,C=d+y*b-_*a,D=m+M*b-w*a;this.box(C,e+r/2,D,s,r,l,E,n)}}}}build(){const t=new Re;return t.setAttribute("position",new oe(this.positions,3)),t.setAttribute("normal",new oe(this.normals,3)),t.setAttribute("color",new oe(this.colors,3)),t.setIndex(new Zc(this.indices,1)),t.computeBoundingSphere(),t}}const pn=(1+Math.sqrt(5))/2,K2=Math.hypot(1,pn),$2=[[-1,pn,0],[1,pn,0],[-1,-pn,0],[1,-pn,0],[0,-1,pn],[0,1,pn],[0,-1,-pn],[0,1,-pn],[pn,0,-1],[pn,0,1],[-pn,0,-1],[-pn,0,1]].map(i=>i.map(t=>t/K2)),j2=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];function Ih(i){const t=[];for(let e=0;e<i.length;e+=2)t.push(new kt(i[e],i[e+1]));return t}function Sn(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ze(i,t){return[i[0]*t,i[1]*t,i[2]*t]}class _d{f=new Float32Array(4096*7);c=new Uint8Array(4096*8);i=new Uint32Array(8192);nv=0;ni=0;get empty(){return this.ni===0}vertex(t,e,n,s,r,o,a,l,c,h,u,f,d){if((this.nv+1)*7>this.f.length){const p=new Float32Array(this.f.length*2);p.set(this.f),this.f=p;const y=new Uint8Array(this.c.length*2);y.set(this.c),this.c=y}let m=this.nv*7;const v=this.f;v[m++]=t,v[m++]=e,v[m++]=n,v[m++]=h,v[m++]=u,v[m++]=f,v[m]=d,m=this.nv*8;const g=this.c;return g[m++]=Math.min(255,a*255),g[m++]=Math.min(255,l*255),g[m++]=Math.min(255,c*255),g[m++]=255,g[m++]=Math.round(s*127)&255,g[m++]=Math.round(r*127)&255,g[m]=Math.round(o*127)&255,this.nv++}tri(t,e,n){if(this.ni+3>this.i.length){const s=new Uint32Array(this.i.length*2);s.set(this.i),this.i=s}this.i[this.ni++]=t,this.i[this.ni++]=e,this.i[this.ni++]=n}prism(t,e,n,s,r,o,a=!1){const l=hr(t);for(const d of l){const m=d.length/2;for(let v=0;v<m;v++){const g=(v+1)%m,p=d[v*2],y=d[v*2+1],M=d[g*2],_=d[g*2+1],w=M-p,E=_-y,T=Math.hypot(w,E);if(T<.05)continue;const R=E/T,x=-w/T,b=o<0?-1:T,C=this.vertex(M,e,_,R,0,x,s[0],s[1],s[2],T,0,b,o),D=this.vertex(p,e,y,R,0,x,s[0],s[1],s[2],0,0,b,o),U=this.vertex(p,n,y,R,0,x,s[0],s[1],s[2],0,n-e,b,o),O=this.vertex(M,n,_,R,0,x,s[0],s[1],s[2],T,n-e,b,o);this.tri(C,D,U),this.tri(C,U,O)}}if(a&&l.length===1&&l[0].length===8&&zh(l[0])){this.gable(l[0],n,s,r);return}const c=this.nv;for(const d of l)for(let m=0;m<d.length;m+=2)this.vertex(d[m],n,d[m+1],0,1,0,r[0],r[1],r[2],0,0,-1,-1);if(l.length===1&&l[0].length===8&&zh(l[0])){this.tri(c,c+2,c+1),this.tri(c,c+3,c+2);return}const h=l.map(d=>{const m=[];for(let v=0;v<d.length;v+=2)m.push(new kt(d[v],d[v+1]));return m}),u=h.flat();let f=[];try{f=Ro.triangulateShape(h[0],h.slice(1))}catch{return}for(const[d,m,v]of f)(u[m].x-u[d].x)*(u[v].y-u[d].y)-(u[m].y-u[d].y)*(u[v].x-u[d].x)<0?this.tri(c+d,c+m,c+v):this.tri(c+d,c+v,c+m)}gable(t,e,n,s){const r=Math.hypot(t[2]-t[0],t[3]-t[1])+Math.hypot(t[6]-t[4],t[7]-t[5]),o=Math.hypot(t[4]-t[2],t[5]-t[3])+Math.hypot(t[0]-t[6],t[1]-t[7]),a=r>=o?0:2,l=M=>[t[(a+M*2)%8],t[(a+M*2+1)%8]],[c,h,u,f]=[l(0),l(1),l(2),l(3)],d=Math.min(3.2,Math.min(r,o)/4*.62),m=[(c[0]+f[0])/2,(c[1]+f[1])/2],v=[(h[0]+u[0])/2,(h[1]+u[1])/2],g=.35,p=g*d/(Math.min(r,o)/4),y=(M,_,w,E)=>{const T=(G,et)=>{const it=Math.hypot(G[0]-et[0],G[1]-et[1])||1;return[G[0]+(G[0]-et[0])/it*g,G[1]+(G[1]-et[1])/it*g]},R=T(M,w),x=T(_,E);let b=-(_[1]-M[1]),C=_[0]-M[0];const D=Math.hypot(b,C)||1;b/=D,C/=D,b*(M[0]-w[0])+C*(M[1]-w[1])<0&&(b=-b,C=-C);const U=Math.min(r,o)/4,O=1/Math.hypot(U,d),H=Math.hypot(_[0]-M[0],_[1]-M[1]),V=(G,et,it,At,qt)=>this.vertex(G,et,it,b*d*O,U*O,C*d*O,s[0],s[1],s[2],At,qt,-2,-1),W=V(R[0],e-p,R[1],0,0);V(x[0],e-p,x[1],H,0),V(E[0],e+d,E[1],H,U),V(w[0],e+d,w[1],0,U),(x[1]-R[1])*(E[0]-R[0])-(x[0]-R[0])*(E[1]-R[1])>0?(this.tri(W,W+1,W+2),this.tri(W,W+2,W+3)):(this.tri(W,W+2,W+1),this.tri(W,W+3,W+2))};y(c,h,m,v),y(f,u,m,v);for(const[M,_,w]of[[f,c,m],[h,u,v]]){const E=Math.hypot(_[0]-M[0],_[1]-M[1])||1,T=(_[1]-M[1])/E,R=-(_[0]-M[0])/E,x=this.vertex(M[0],e,M[1],T,0,R,n[0],n[1],n[2],0,0,-1,-1);this.vertex(_[0],e,_[1],T,0,R,n[0],n[1],n[2],0,0,-1,-1),this.vertex(w[0],e+d,w[1],T,0,R,n[0],n[1],n[2],0,0,-1,-1),T*(w[0]-(m[0]+v[0])/2)+R*(w[1]-(m[1]+v[1])/2)>0?this.tri(x,x+2,x+1):this.tri(x,x+1,x+2)}}ribbon(t,e,n,s,r,o){const a=t.length/2,l=e/2;let c=-1;for(let h=0;h<a;h++){const u=Math.max(0,h-1),f=Math.min(a-1,h+1);let d=t[f*2]-t[u*2],m=t[f*2+1]-t[u*2+1];const v=Math.hypot(d,m)||1;d/=v,m/=v;const g=t[h*2],p=t[h*2+1],y=n(g,p)+s,M=this.vertex(g-m*l,y,p+d*l,0,1,0,r[0],r[1],r[2],0,0,-1,-1);this.vertex(g+m*l,y,p-d*l,0,1,0,r[0],r[1],r[2],0,0,-1,-1),c>=0&&!(o&&h%2===0)&&(this.tri(c,M,M+1),this.tri(c,M+1,c+1)),c=M}}build(){const t=new Re,e=new Float32Array(this.nv*3),n=new Float32Array(this.nv*4),s=new Uint8Array(this.nv*4),r=new Int8Array(this.nv*4);for(let o=0;o<this.nv;o++){const a=o*7,l=o*8;e[o*3]=this.f[a],e[o*3+1]=this.f[a+1],e[o*3+2]=this.f[a+2];for(let c=0;c<4;c++)n[o*4+c]=this.f[a+3+c],s[o*4+c]=this.c[l+c],r[o*4+c]=this.c[l+4+c]}return t.setAttribute("position",new Te(e,3)),t.setAttribute("facade",new Te(n,4)),t.setAttribute("color",new Te(s,4,!0)),t.setAttribute("normal",new Te(r,4,!0)),t.setIndex(new Te(this.nv<65536?new Uint16Array(this.i.subarray(0,this.ni)):this.i.slice(0,this.ni),1)),t.computeBoundingSphere(),t}}function zh(i){let t=0;for(let e=0;e<4;e++){const n=e*2,s=(e+1)%4*2,r=(e+2)%4*2,o=Math.sign((i[s]-i[n])*(i[r+1]-i[s+1])-(i[s+1]-i[n+1])*(i[r]-i[s]));if(o&&t&&o!==t)return!1;o&&(t=o)}return!0}class Z2{jobs=[];add(t){this.jobs.push(t)}run(t){const e=performance.now()+t;for(;this.jobs.length&&performance.now()<e;)this.jobs[0].next().done&&this.jobs.shift()}get busy(){return this.jobs.length>0}}const Tt={wall:[.86,.84,.78],roof:[.7,.68,.63],stone:[.62,.52,.38],stoneTop:[.56,.47,.35],concrete:[.6,.58,.54],concreteTop:[.66,.64,.6],rubble:[.46,.43,.39],asphalt:[.3,.3,.29],shed:[.74,.74,.72],lighthouse:[.92,.92,.9],hullWhite:[.9,.9,.86],hullBlue:[.1,.28,.58],hullRed:[.62,.14,.12],deck:[.58,.48,.34],wood:[.5,.4,.28],iron:[.12,.12,.13],buoyRed:[.85,.12,.08],buoyGreen:[.08,.55,.2],buoyYellow:[.9,.72,.1]},Ea={industrial:6,roof:7},jn={kasbah:1,tower:2,lighthouse:3,cityWall:4,generated:5,brickRuin:6,stoneRuin:7};class J2{group=new Ae;waiting=0;chunks=new Map;known=new Set;index;terrain;material;townMaterial;crew;options;constructor(t,e,n,s,r,o){this.townMaterial=s,this.crew=r,this.index=t,this.terrain=e,this.material=n,this.options=o;for(const[a,l]of t.buildings?.chunks??[])this.known.add(`${a}_${l}`)}async load(t){t.loading=!0;try{t.records=await xd(this.index,"b",t.i,t.j)}catch(e){console.warn(`buildings ${t.i}_${t.j}`,e),t.records=[]}t.loading=!1}update(t){const e=this.index.terrain.chunk,n=Math.floor(t.x/e),s=Math.floor(t.z/e),r=Math.ceil(xi/e);this.waiting=0;for(let o=s-r;o<=s+r;o++)for(let a=n-r;a<=n+r;a++){const l=`${a}_${o}`;if(!this.known.has(l))continue;let c=this.chunks.get(l);c||(c={i:a,j:o,records:null,loading:!1,mesh:null,building:!1},this.chunks.set(l,c));const h=Do(a,o,e,t.x,t.z)<=xi;if(c.mesh){c.mesh.visible=h;continue}if(h){if(this.waiting++,!c.records){c.loading||this.load(c);continue}this.terrain.height((a+.5)*e,(o+.5)*e)!==null&&(c.building||(c.building=!0,this.crew.add(this.build(c))))}}}base(t){let e=1/0;for(let n=0;n<t.length;n+=2){const s=this.terrain.height(t[n],t[n+1]);s!==null&&s<e&&(e=s)}return Number.isFinite(e)?Math.max(.3,e)-.4:.3}*build(t){const e=new On,n=new _d;let s=0;for(const o of t.records){++s%12===0&&(yield);const[a,l,,c,...h]=o;if(a===jn.generated&&!this.options.generated)continue;const u=h[0],f=this.base(u),d=f+Math.max(2.5,l),m=Sn(u[0],u[1]),v=.9+.2*m;switch(a){case jn.kasbah:e.prism(h,f-1,d,Tt.stone,Tt.stoneTop,1.3),e.merlons([h[0]],d,Tt.stone,1.1,1.6,.7,.3,.7),h.length>1&&e.merlons([h[1]],d,ze(Tt.stone,.96),.9,.7,.5,-.1,.4),Ta(e,h[0],f+(d-f)*.66,.25,.3,ze(Tt.stone,1.06)),Ta(e,h[0],d-.05,.2,.25,ze(Tt.stone,1.04));break;case jn.tower:if(e.prism(h,f-1,d,ze(Tt.stone,.95),Tt.stoneTop,.8),e.merlons([h[0]],d,Tt.stone,.9,1.3,.5,.3,.6),Ta(e,h[0],d-.05,.2,.25,ze(Tt.stone,1.02)),Md(u)===e_(t.records)){const[g,p]=Aa(u);e.cylinder(g,p,d,d+7,.08,.06,6,Tt.iron),e.box(g+1,d+6.3,p,2,1.3,.04,0,t_),e.cylinder(g+1,p+.03,d+5.85,d+6.75,.35,.35,8,Tt.wall,!1)}break;case jn.cityWall:e.prism(h,f-.5,d,ze(Tt.stone,1.05),Tt.stoneTop);break;case jn.lighthouse:e.prism(h,f,d,Tt.lighthouse,Tt.concrete),e.cylinder(Aa(u)[0],Aa(u)[1],d,d+1.6,1.1,1.1,10,Tt.iron);break;case jn.brickRuin:case jn.stoneRuin:{const g=Math.max(1,Math.round((d-f-.4)/4.3)),p=a===jn.brickRuin?ze([.56,.4,.29],v):ze([.5,.46,.39],v);n.prism(h,f,d,p,[.24,.19,.15],128+g+Math.min(9.9,(d-f-.5)/g)/10);break}default:{const g=Sn(u[1],u[0]),p=c===Ea.industrial||c===Ea.roof,y=ze(p?Tt.shed:Fh[Math.floor(g*Fh.length)],v),M=!p&&l<14&&m<this.options.tiles,_=M?ze(Q2,.85+.3*g):ze(Tt.roof,.92+.16*m),w=Math.min(15,Math.max(1,Math.round((d-f-.4)/3.2))),E=Math.min(9.9,(d-f-.8)/w),T=c===Ea.roof||d-f<2.6?-1:c*16+w+E/10;n.prism(h,f,d,y,_,T,M)}}}yield;const r=new Ae;n.empty||r.add(Uh(new Kt(n.build(),this.townMaterial))),e.vertexCount&&r.add(Uh(new Kt(e.build(),this.material))),t.mesh=r,t.records=[],this.group.add(r)}get visibleCount(){let t=0;for(const e of this.chunks.values())e.mesh?.visible&&t++;return t}}function Uh(i){return i.matrixAutoUpdate=!1,i}const Fh=[[.84,.78,.64],[.82,.64,.36],[.78,.5,.38],[.86,.83,.77],[.78,.58,.52],[.84,.74,.46],[.88,.86,.82],[.68,.4,.32],[.62,.68,.62]],Q2=[.58,.25,.14],t_=[.78,.08,.1];function Ta(i,t,e,n,s,r){const o=t.length/2;for(let a=0;a<o;a++){const l=(a+1)%o,c=t[a*2],h=t[a*2+1],u=t[l*2],f=t[l*2+1],d=Math.hypot(u-c,f-h);if(d<.5)continue;const m=(u-c)/d,v=(f-h)/d,g=Math.atan2(m,-v)+Math.PI/2;i.box((c+u)/2,e,(h+f)/2,d+n,s,n,g,r)}}function Md(i){let t=0;const e=i.length/2;for(let n=0;n<e;n++){const s=(n+1)%e;t+=i[n*2]*i[s*2+1]-i[s*2]*i[n*2+1]}return Math.abs(t/2)}function e_(i){let t=0;for(const e of i)e[0]===jn.tower&&(t=Math.max(t,Md(e[4])));return t}function Aa(i){let t=0,e=0;const n=i.length/2;for(let s=0;s<i.length;s+=2)t+=i[s],e+=i[s+1];return[t/n,e/n]}async function n_(i){return i.harbour?$i(i.harbour):null}const Nh=3.2;async function i_(i){return i.boats?$i(i.boats):null}function s_(i,t,e,n){const s=t.len,r=s*.34,o=Math.sin(t.h),a=Math.cos(t.h),l=(g,p,y)=>[t.x+a*g-o*y,e+p,t.z+o*g+a*y],c=7,h=-.55*(s/8),u=.85*(s/8)+.25,f=[];for(let g=0;g<=c;g++){const p=g/c,y=s/2-p*s,M=r/2*Math.pow(Math.sin(Math.PI*(.08+.92*p)),.55)*(p>.92?.35:1),_=u+.18*Math.pow(Math.abs(p-.45)*2,2);f.push([y,Math.max(.08,M),_])}for(let g=0;g<c;g++){const[p,y,M]=f[g],[_,w,E]=f[g+1],T=M-.22,R=E-.22;for(const b of[1,-1]){const C=l(b*y*.15,h,p),D=l(b*w*.15,h,_),U=l(b*y,T,p),O=l(b*w,R,_),H=l(b*y,M,p),V=l(b*w,E,_);b>0?(i.quad(C,D,O,U,Tt.hullWhite),i.quad(U,O,V,H,n)):(i.quad(D,C,U,O,Tt.hullWhite),i.quad(O,U,H,V,n))}i.quad(l(-y*.15,h,p),l(y*.15,h,p),l(w*.15,h,_),l(-w*.15,h,_),Tt.hullWhite);const x=u-.3;i.quad(l(-y*.92,x,p),l(-w*.92,x,_),l(w*.92,x,_),l(y*.92,x,p),Tt.deck)}const[d,m,v]=f[0];i.quad(l(-m,h,d),l(m,h,d),l(m,v,d),l(-m,v,d),n),s>8.5?(i.box(...l(0,u-.3+1.7/2,s*.12),r*.55,1.7,s*.2,t.h,Tt.hullWhite),i.box(...l(0,u-.3+1.7+.03,s*.12),r*.62,.06,s*.24,t.h,n)):i.box(...l(0,u+1.2,-s*.1),.1,2.4,.1,t.h,Tt.wood)}function r_(i,t,e){const n=t.len,s=n*.31,r=.55+n*.05,o=Math.sin(t.h),a=Math.cos(t.h),l=(w,E,T)=>[t.x+a*w-o*T,e+E,t.z+o*w+a*T],c=Sn(t.x*1.3,t.z),h=c<.78?[.9,.9,.88]:c<.9?[.16,.24,.38]:[.55,.16,.13],u=c<.4?[.14,.25,.45]:[.3,.32,.34],f=[n*.5,n*.1,-n*.25,-n*.5],d=[s*.44,s*.5,s*.36,.05];for(let w=0;w<3;w++){for(const E of[1,-1]){const T=l(E*d[w]*.72,-.4,f[w]),R=l(E*d[w+1]*.72,-.4,f[w+1]*.94),x=l(E*d[w],r,f[w]),b=l(E*d[w+1],r+.12*w,f[w+1]);E>0?i.quad(T,R,b,x,w===0?u:h):i.quad(R,T,x,b,w===0?u:h)}i.quad(l(-d[w],r-.05,f[w]),l(d[w],r-.05,f[w]),l(d[w+1],r+.07*w,f[w+1]),l(-d[w+1],r+.07*w,f[w+1]),[.82,.8,.74])}i.quad(l(d[0]*.72,-.4,f[0]),l(-d[0]*.72,-.4,f[0]),l(-d[0],r,f[0]),l(d[0],r,f[0]),h);const m=t.kind==="sail",v=m?.5:.8+n*.05,g=-n*.2,p=n*(m?.12:.2),y=s*.33,M=[.1,.13,.17],_=[.88,.88,.86];if(i.quad(l(-y,r,g),l(y,r,g),l(y*.9,r+v,g+v*.9),l(-y*.9,r+v,g+v*.9),M),i.quad(l(y,r,g),l(y,r,p),l(y*.9,r+v,p),l(y*.9,r+v,g+v*.9),m||c<.72?_:M),i.quad(l(-y,r,p),l(-y,r,g),l(-y*.9,r+v,g+v*.9),l(-y*.9,r+v,p),m||c<.72?_:M),i.quad(l(-y*.9,r+v,g+v*.9),l(y*.9,r+v,g+v*.9),l(y*.9,r+v,p),l(-y*.9,r+v,p),_),m){const w=n*1.25;i.box(...l(0,r+w/2,-n*.06),.13,w,.13,t.h,[.78,.78,.76]),i.box(...l(0,r+1.25,n*.15),.26,.26,n*.4,t.h,[.2,.3,.48])}}const kh=[Tt.hullBlue,Tt.hullBlue,Tt.hullRed,[.1,.45,.5]],o_=13.02,Oh=[{name:"navy",hull:1649729,cabin:14504217},{name:"white",hull:15131608,cabin:2842526},{name:"green",hull:3107658,cabin:15262938},{name:"red",hull:10103586,cabin:15262938}];function Bh(i,t,e){const n=new pe(t),s=new pe(e),r=i.getAttribute("albedo");for(let o=0;o<r.count;o++)Math.abs(r.getX(o)-n.r)<1e-4&&Math.abs(r.getY(o)-n.g)<1e-4&&Math.abs(r.getZ(o)-n.b)<1e-4&&r.setXYZ(o,s.r,s.g,s.b);r.needsUpdate=!0}function a_(i){const t=new Ln;od(t),ad(t),cd(t);const e=t.finish();return i.hull!==En[0]&&Bh(e,En[0],i.hull),i.cabin!==Ze[0]&&Bh(e,Ze[0],i.cabin),e.computeBoundingSphere(),e}const c_=[8422266,.74,.04],Ra=[3816764,.7,.04],l_=[4869450,.66,.08],Hh=[9073746,.62,.05];function yd(i=4.6){const t=new Ln,e=.11+.035*i,n=i*.42,s=n/2-e,r=s,o=-i/2+r,a=i/2,l=[],c=e+.08;for(let u=0;u<=6;u++)l.push([s,c,a-u/6*(a-o-.2)]);for(let u=0;u<=10;u++){const f=u/10*Math.PI;l.push([s*Math.cos(f),c+.12*Math.sin(f),o-r*1.15*Math.sin(f)])}for(let u=0;u<=6;u++)l.push([-s,c,o+.2+u/6*(a-o-.2)]);t.wire(l,e,c_,l.length*2,!1,12);for(const u of[-1,1])t.wire([[u*(s+e*.9),c-.02,a-.05],[u*(s+e*.9),c-.02,o]],.02,Ra,6,!1,5),t.sphere([u*s,c,a],[e*.98,e*.98,e*.5],Ra);t.box([0,.1,(a+o)/2-.1],[n-2*e+.05,.08,a-o+.1],l_),t.box([0,.36,a-.06],[n-2*e,.6,.07],Hh),t.box([0,.72,a+.26],[.34,.42,.5],Se,.04),t.rod([0,.52,a+.3],[0,-.3,a+.34],.055,Ut),t.box([0,-.32,a+.38],[.08,.1,.34],Ut,.02),t.box([0,.34,a-i*.3],[n-2*e,.05,.28],Hh),i>4.9&&(t.box([0,.5,o+.9],[.5,.7,.4],Ra,.03),t.rod([0,.86,o+.75],[0,1,o+.6],.015,Dt));const h=t.finish();return h.computeBoundingSphere(),h}const h_=`uniform sampler2D uSteel;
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
`,bd=9,wd=7.6;function Js(i){return new Ue({uniforms:i,vertexShader:`
      attribute vec3 albedo, surface;
      varying vec3 vTint, vFinish, vNormal, vWorld, vLocal;
      void main() {
        vTint = albedo; vFinish = surface; vLocal = position;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vWorld = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
      }`,fragmentShader:Cn+h_})}class u_{group=new Ae;boats=[];constructor(t,e){const n=new Map,s=new Map;for(const r of t){const o=Sn(r.x,r.z);let a,l;if(r.len>=bd){const c=Oh[Math.floor(o*Oh.length)];let h=n.get(c.name);h||n.set(c.name,h=a_(c));const u=r.len/o_;a=new Kt(h,e),a.scale.setScalar(u),l=-.15*u}else if(r.len<wd){const c=Math.round((3.9+(r.len-7)*1.5)*10)/10;let h=s.get(c);h||s.set(c,h=yd(c)),a=new Kt(h,e),l=-.1}else continue;a.position.set(r.x,l,r.z),a.rotation.y=-r.h,this.group.add(a),this.boats.push({mesh:a,spot:r,y:l,phase:o*6.283,roll:.6+o})}}get count(){return this.boats.length}update(t,e,n){const s=.02+.08*e;for(const r of this.boats){if(r.mesh.visible=Math.hypot(r.spot.x-n.x,r.spot.z-n.z)<650,!r.mesh.visible)continue;const o=t*.55+r.phase;r.mesh.position.y=r.y+s*Math.sin(o)*.8,r.mesh.rotation.z=s*.35*Math.sin(o*.83+1.3)*r.roll,r.mesh.rotation.x=s*.18*Math.sin(o*.61+2.1)}}}async function d_(i){return i.rotonde?$i(i.rotonde):null}function f_(i){const t=i.bearing_deg*Math.PI/180;return[i.root[0]+Math.sin(t)*i.length_m,i.root[1]-Math.cos(t)*i.length_m]}function Sd(i,t){const e=i.bearing_deg*Math.PI/180,n=Math.sin(e),s=-Math.cos(e),r=-s,o=n,a=Math.atan2(n,-s),[l,c]=i.root,h=i.length_m,u=i.root_setback_m??0,f=i.deck_height_m,d=t?t(l,c):null,m=Math.max(f,(d??f-.4)+.25),v=p=>u>0&&p<u?m+(f-m)*(p/u):f;return{dx:n,dz:s,nx:r,nz:o,heading:a,L:h,setback:u,deck:f,level:v,at:(p,y,M=0)=>[l+n*p+r*y,v(p)+M,c+s*p+o*y],platform:i.end_platform_m??0,W:i.deck_width_m}}function p_(i,t,e=null){const n=new On,s=Sd(i,e),{heading:r,L:o,W:a,deck:l,at:c,setback:h,platform:u}=s,[f,d]=i.root,m=i.railing_height_m,v=u>0?a*1.6:a,g=Math.min(h,o);if(g>0){const R=s.level(0)-.2,x=s.level(g)-.2,b=(C,D,U)=>{const[O,,H]=c(C,D);return[O,U,H]};for(const[C,D]of[[.2,-.2]])n.quad(b(0,-a/2,R+C),b(g,-a/2,x+C),b(g,a/2,x+C),b(0,a/2,R+C),Tt.concreteTop),n.quad(b(0,a/2,R+D),b(g,a/2,x+D),b(g,-a/2,x+D),b(0,-a/2,R+D),Tt.concrete),n.quad(b(0,-a/2,R+D),b(g,-a/2,x+D),b(g,-a/2,x+C),b(0,-a/2,R+C),Tt.concrete),n.quad(b(0,a/2,R+C),b(g,a/2,x+C),b(g,a/2,x+D),b(0,a/2,R+D),Tt.concrete)}const p=o-u-g;p>0&&n.box(...c(g+p/2,0,-.2),a,.4,p,r,Tt.concreteTop),u>0&&n.box(...c(o-u/2,0,-.2),v,.4,u,r,Tt.concreteTop);const y=Math.max(1,Math.round(o/i.pillar_bay_m)),M=a/2-i.pillar_diameter_m*.8;for(let R=0;R<=y;R++){const x=Math.min(o-i.pillar_diameter_m,R*o/y),b=i.pillars_per_row===1?[0]:[-M,M],C=x>o-u;for(const D of C?[-v/2+.5,-M,M,v/2-.5]:b){const[U,,O]=c(x,D);n.cylinder(U,O,-3.5,s.level(x)-.3,i.pillar_diameter_m/2,i.pillar_diameter_m/2,8,Tt.concrete,!1)}}const w=Math.max(1,Math.round(o/2.5)),E=R=>R>o-u?v/2-.08:a/2-.08;for(const R of[-1,1])for(let x=0;x<=w;x++){const b=x*o/w;if(n.box(...c(b,R*E(b),m/2),.1,m,.1,r,Tt.iron),x<w){const C=(x+1)*o/w;for(const D of[m,m*.55]){const[U,O,H]=c(b,R*E(b),D),[V,W,G]=c(C,R*E(C),D);n.box((U+V)/2,(O+W)/2,(H+G)/2,.05,.05,Math.hypot(V-U,G-H,W-O),r,Tt.iron)}}}if(n.box(...c(o-.05,0,m),v,.06,.06,r,Tt.iron),u>0)for(const R of[-1,1])n.box(...c(o-u,R*(a/2+(v-a)/4),m),(v-a)/2,.06,.06,r,Tt.iron);for(let R=12;R<o-4;R+=18){for(const b of[-1,1])n.box(...c(R,b*(a/2-.5),.45),.4,.08,1.8,r,Tt.wood),n.box(...c(R,b*(a/2-.35),.25),.08,.5,1.6,r,Tt.iron);const x=R+9;x<o-2&&(n.cylinder(c(x,a/2-.2)[0],c(x,a/2-.2)[2],s.level(x),s.level(x)+4.2,.07,.05,6,Tt.iron),n.box(...c(x,a/2-.2,4.35),.5,.3,.5,r,Tt.lighthouse))}if(i.root_rock_mound){const[R,x]=i.shore_root??[f,d];n.cylinder(R,x,-1.5,Math.min(1.2,l-.5),9,3.5,12,Tt.rubble)}const T=new Kt(n.build(),t);return T.matrixAutoUpdate=!1,T}const Ca=960;class m_{group=new Ae;cells=new Map;material;crew;compact;boulders;constructor(t,e,n,s,r){this.material=n,this.crew=s,this.compact=r,this.boulders=[...[11,23,37,51].map(v_),x_(),__(),M_()];for(const o of t.solids)this.cell(o.rings[0][0],o.rings[0][1]).solids.push(o);for(const o of e)this.cell(o.x,o.z).boats.push(o);for(const o of t.props??[])this.cell(o[1],o[2]).props.push(o)}cell(t,e){const n=Math.floor(t/Ca),s=Math.floor(e/Ca),r=`${n}_${s}`;let o=this.cells.get(r);return o||this.cells.set(r,o={i:n,j:s,solids:[],boats:[],props:[],mesh:null,rocks:[],building:!1}),o}update(t){const e=this.compact?750:1500;for(const n of this.cells.values()){const s=Do(n.i,n.j,Ca,t.x,t.z);if(n.mesh){n.mesh.visible=s<xi;for(const r of n.rocks)r.visible=s<e}else!n.building&&s<xi&&(n.building=!0,this.crew.add(this.build(n)))}}*build(t){const e=new On,n=[[],[],[],[],[],[],[]];for(const o of t.solids)o.kind==="breakwater"?(e.walls(o.rings,o.base,o.top-.6,ze(Tt.rubble,.75),Nh),e.prism(o.rings,o.top-.6,o.top,Tt.concrete,Tt.concreteTop),yield*this.armour(n,o)):o.kind==="tetra"?(e.walls(o.rings,o.base,o.top-2.8,ze(Tt.rubble,.42),1),e.cap(o.rings,o.top-2.8,ze(Tt.rubble,.36)),yield*this.tetrapods([n[4]],o,2.35,1.8)):o.kind==="rubble"?(e.walls(o.rings,o.base,o.top-1.3,ze(Tt.rubble,.6),1),e.cap(o.rings,o.top-1.3,ze(Tt.rubble,.55)),yield*this.tetrapods(n.slice(0,4),o,2.1,1.12)):o.kind==="wall"?e.prism(o.rings,o.base,o.top,Vh,ze(Vh,1.12)):o.kind==="road"?e.prism(o.rings,o.base,o.top,ze(Tt.concrete,.86),[.44,.4,.35]):e.prism(o.rings,o.base,o.top,Tt.concrete,[.56,.52,.46]),yield;for(const o of t.boats)o.kind?r_(e,o,0):s_(e,o,0,kh[Math.floor(Sn(o.x,o.z)*kh.length)]),yield;for(const o of t.props)this.prop(e,n[5],n[6],o),yield;const s=new Ae;if(e.vertexCount){const o=new Kt(e.build(),this.material);o.matrixAutoUpdate=!1,s.add(o)}const r=new pe;for(let o=0;o<7;o++){if(!n[o].length)continue;const a=new Iu(this.boulders[o],this.material,n[o].length);n[o].forEach((l,c)=>{a.setMatrixAt(c,l.m),a.setColorAt(c,r.setRGB(l.c[0],l.c[1],l.c[2]))}),a.computeBoundingSphere(),a.matrixAutoUpdate=!1,s.add(a),o<5&&t.rocks.push(a),yield}t.mesh=s,this.group.add(s)}prop(t,e,n,[s,r,o,a,l]){if(s==="umbrella"){const c=oo[l%oo.length];t.cylinder(r,o,a-.2,a+2,.04,.04,4,[.8,.8,.78],!1),t.cylinder(r,o,a+1.75,a+2.35,1.35,.05,8,c,!1),t.box(r+1.2,a+.12,o+.5,.8,.06,1.8,l,oo[(l+2)%oo.length])}else if(s==="car"){const c=Math.floor((l+5)/10),h=.92+.16*Sn(r,o);n.push({m:new ge().compose(new L(r,a,o),new hn().setFromEuler(new qe(0,-(l-c*10),0)),new L(h,h*(c===0?1.12:1),h)),c:Gh[c%Gh.length]})}else if(s==="torre")t.box(r,a+3.4,o,5,6.8,5,.75,[.88,.87,.83]),t.box(r,a+7.9,o,6,2.2,6,.75,[.14,.19,.24]),t.box(r,a+9.2,o,7,.4,7,.75,[.88,.87,.83]),t.cylinder(r,o,a+9.4,a+14,.09,.05,5,Tt.iron);else if(s==="beacon"){const c=l?Tt.buoyRed:Tt.buoyGreen;t.cylinder(r,o,a,a+4.6,.32,.22,8,c),t.cylinder(r,o,a+4.6,a+5.2,.42,.42,8,Tt.iron)}else if(s==="tree"){const c=Sn(r,o),h=new L(l,l*(.75+.4*c),l);e.push({m:new ge().compose(new L(r,a+l*.8,o),new hn().setFromEuler(new qe(0,c*6.28,0)),h),c:c<.7?[.13,.18,.08]:[.2,.22,.1]})}}*tetrapods(t,e,n,s){const r=e.rings[0],o=Math.hypot(r[2]-r[0],r[3]-r[1])>Math.hypot(r[4]-r[2],r[5]-r[3])?0:2,a=v=>[r[(o+v*2)%8],r[(o+v*2+1)%8]],[l,c,,h]=[a(0),a(1),a(2),a(3)],u=Math.hypot(c[0]-l[0],c[1]-l[1]),f=Math.hypot(h[0]-l[0],h[1]-l[1]),d=n*(this.compact?1.2:1);let m=0;for(let v=0;v<=u;v+=d)for(let g=-3.2;g<=f+3.2;g+=d){const p=Sn(v+l[0],g+l[1]),y=Sn(g*3.1+l[1],v*1.7),M=(v+(p-.5)*1.5)/u,_=(g+(y-.5)*1.5)/f,w=Math.max(0,Math.min(1,Math.min(_,1-_)*2.6+.25)),E=s*(.95+.25*p)*(this.compact?1.12:1);t[Math.floor(p*3.999)%t.length].push({m:new ge().compose(new L(l[0]+(c[0]-l[0])*M+(h[0]-l[0])*_,-.9+(e.top+.4)*w+(y-.5)*.9,l[1]+(c[1]-l[1])*M+(h[1]-l[1])*_),new hn().setFromEuler(new qe(p*6.28,y*6.28,(p+y)*3.14)),new L(E,E,E)),c:ze([.4,.35,.295],.72+.5*y)}),++m%60===0&&(yield)}}*armour(t,e){const n=this.compact?3.3:2.5,s=n/2.1,r=new hn,o=new qe,a=new L,l=new L;let c=0;for(const h of hr(e.rings)){const u=h.length/2;for(let f=0;f<u;f++){const d=(f+1)%u,m=h[f*2],v=h[f*2+1],g=Math.hypot(h[d*2]-m,h[d*2+1]-v);if(g<1.5)continue;const p=(h[d*2]-m)/g,y=(h[d*2+1]-v)/g;let M=0;for(let _=-.9;_<e.top-.2;_+=1.25*s,M++){const w=Nh*(e.top-_)/(e.top-e.base);for(let E=M%2*n*.5+.5;E<g;E+=n){const T=m+p*E,R=v+y*E,x=Sn(T,R),b=Sn(R*1.7,T*.3),C=(.9+.75*x)*s,D=w+C*.35+(b-.5)*.6;a.set(T+y*D+p*(x-.5)*.7,_+(b-.5)*.4,R-p*D+y*(x-.5)*.7),l.set(C*(.85+.4*b),C*(.6+.3*x),C*(.8+.45*(1-x))),r.setFromEuler(o.set((b-.5)*.9,x*6.283,0,"YXZ")),t[Math.floor(b*3.999)].push({m:new ge().compose(a,r,l),c:g_[Math.floor(x*3.999)]}),++c%60===0&&(yield)}}}}}}const g_=[[.42,.4,.37],[.47,.44,.39],[.36,.35,.34],[.49,.42,.34]];function v_(i){const t=new On;t.rock(0,0,0,1,1,1,i,[1,1,1]);for(let e=0;e<t.positions.length;e+=3){const n=new L(t.positions[e],t.positions[e+1],t.positions[e+2]).normalize().multiplyScalar(.9);n.x+=t.normals[e],n.y+=t.normals[e+1],n.z+=t.normals[e+2],n.normalize().toArray(t.normals,e)}return Io(t)}const Vh=[.56,.45,.335],oo=[[.85,.2,.15],[.95,.75,.15],[.15,.4,.75],[.9,.9,.88],[.2,.6,.45],[.92,.5,.2]];function Io(i){const t=new Re;return t.setAttribute("position",new Te(new Float32Array(i.positions),3)),t.setAttribute("normal",new Te(new Float32Array(i.normals),3)),t.setAttribute("color",new Te(new Float32Array(i.colors),3)),t.setIndex(i.indices),t}function x_(){const i=new On,t=[[0,1,0],[.943,-.333,0],[-.471,-.333,.816],[-.471,-.333,-.816]];for(const[e,n,s]of t){const r=new L(e,n,s),o=new L(Math.abs(n)>.9?1:0,Math.abs(n)>.9?0:1,0).cross(r).normalize(),a=r.clone().cross(o),l=(u,f)=>Array.from({length:6},(d,m)=>{const v=m/6*Math.PI*2;return r.clone().multiplyScalar(u).addScaledVector(o,Math.cos(v)*f).addScaledVector(a,Math.sin(v)*f).toArray()}),c=l(0,.46),h=l(1,.3);for(let u=0;u<6;u++){const f=(u+1)%6;i.quad(c[u],c[f],h[f],h[u],[1,1,1]),u>0&&u<5&&i.tri(h[0],h[u],h[f],[1,1,1])}}return Io(i)}function __(){const i=new On;return i.rock(0,0,0,1,1,1,5,[1,1,1]),i.rock(.45,-.25,.3,.7,.6,.7,9,[.9,.9,.9]),i.rock(-.4,-.2,-.35,.7,.65,.7,14,[.85,.9,.85]),Io(i)}const Gh=[[.86,.86,.84],[.5,.52,.54],[.12,.13,.15],[.55,.12,.1],[.14,.24,.42],[.72,.73,.74],[.3,.32,.33],[.78,.76,.7]];function M_(){const i=new On;return i.box(0,.62,0,1.75,.62,4.1,0,[1,1,1]),i.box(0,1.16,.25,1.5,.52,2.2,0,[.16,.18,.2]),i.box(0,1.44,.3,1.42,.08,1.8,0,[1,1,1]),i.box(0,.24,0,1.6,.32,3.3,0,[.07,.07,.07]),Io(i)}const y_=.14,b_=20,w_=[.56,.5,.4],S_=[.7,.69,.66],E_=[.86,.86,.82];class T_{group=new Ae;waiting=0;chunks=new Map;known=new Set;index;terrain;material;crew;compact;constructor(t,e,n,s,r){this.crew=s,this.compact=r,this.index=t,this.terrain=e,this.material=n;for(const[o,a]of t.roads?.chunks??[])this.known.add(`${o}_${a}`)}async load(t){t.loading=!0;try{t.records=await xd(this.index,"r",t.i,t.j)}catch(e){console.warn(`roads ${t.i}_${t.j}`,e),t.records=[]}t.loading=!1}update(t){const e=this.index.terrain.chunk,n=Math.floor(t.x/e),s=Math.floor(t.z/e),r=Math.ceil(xi/e);this.waiting=0;for(let o=s-r;o<=s+r;o++)for(let a=n-r;a<=n+r;a++){const l=`${a}_${o}`;if(!this.known.has(l))continue;let c=this.chunks.get(l);c||(c={i:a,j:o,records:null,loading:!1,mesh:null,building:!1},this.chunks.set(l,c));const h=Do(a,o,e,t.x,t.z)<=(this.compact?1300:xi);if(c.mesh){c.mesh.visible=h;continue}if(h){if(this.waiting++,!c.records){c.loading||this.load(c);continue}this.terrain.height((a+.5)*e,(o+.5)*e)!==null&&(c.building||(c.building=!0,this.crew.add(this.build(c))))}}}height(t,e){const n=this.terrain.height(t,e);return(n===null?.3:Math.max(.3,n))+y_}*build(t){const e=new _d,n=(o,a)=>this.height(o,a);let s=0;for(const o of t.records){++s%12===0&&(yield);const[a,l,...c]=o;if(c.length<4||this.compact&&a>=5)continue;const h=[];for(let f=0;f+3<c.length;f+=2){const d=c[f],m=c[f+1],v=c[f+2],g=c[f+3],p=Math.max(1,Math.ceil(Math.hypot(v-d,g-m)/b_));for(let y=0;y<p;y++)h.push(d+(v-d)*y/p,m+(g-m)*y/p)}h.push(c[c.length-2],c[c.length-1]);const u=ze(Tt.asphalt,a<=1?.9:a>=5?1.15:1);e.ribbon(h,l,n,0,a===6?w_:u,!1),a<=2&&(e.ribbon(h,l+.7,n,-.02,S_,!1),e.ribbon(h,.18,n,.015,E_,!0))}yield;const r=new Kt(e.build(),this.material);r.matrixAutoUpdate=!1,t.mesh=r,t.records=[],this.group.add(r)}}const Wh=[[.78,.6,.48],[.62,.45,.32],[.46,.32,.22]],Xh=[[.9,.9,.88],[.2,.32,.6],[.76,.22,.2],[.95,.8,.3],[.25,.5,.35],[.1,.1,.12],[.85,.5,.65]],qh=[[.2,.22,.3],[.5,.45,.36],[.1,.1,.12],[.7,.7,.68]];function A_(i,t,e,n){const s=new On,r=i,o=r*.47;s.box(0,o+r*.21,0,.38*(r/1.7),r*.42,.22*(r/1.7),0,t),s.box(0,o+r*.47,0,.5*(r/1.7),r*.08,.2*(r/1.7),0,t);for(const a of[-1,1])s.box(a*.25*(r/1.7),o+r*.24,0,.09,r*.36,.09,0,e);return s.box(0,o+r*.47+r*.08,0,.17,r*.13,.19,0,e),s.box(0,o+r*.47+r*.15,-.01,.19,r*.04,.21,0,n),s.build()}function Yh(i,t){const e=new On,n=i*.47;return e.box(0,-n/2,0,.12,n,.14,0,t),e.build()}class R_{group=new Ae;walkers=[];deck;random;constructor(t,e,n,s){this.deck=e;let r=s>>>0||7;this.random=()=>(r^=r<<13,r^=r>>>17,r^=r<<5,(r>>>0)%1e5/1e5);const o=this.random;for(let a=0;a<n;a++){const l=1.5+o()*.35,c=Xh[Math.floor(o()*Xh.length)],h=Wh[Math.floor(o()*Wh.length)],u=o()<.7?[.08,.06,.05]:[.3,.2,.12],f=qh[Math.floor(o()*qh.length)],d=new Ae,m=new Kt(A_(l,c,h,u),t),v=new Kt(Yh(l,f),t),g=new Kt(Yh(l,f),t),p=l*.47;v.position.set(-.08,p,0),g.position.set(.08,p,0),d.add(m,v,g),this.group.add(d),this.walkers.push({group:d,left:v,right:g,s:2+o()*(e.length-4),t:(o()-.5)*(e.width-1.6),speed:(.7+o()*.7)*(o()<.5?-1:1),phase:o()*6.283,pause:0,height:l})}}update(t,e){const n=this.deck;for(const s of this.walkers){s.pause>0?s.pause-=e:(s.s+=s.speed*e,s.s>n.length-1.5||s.s<1.5?(s.s=Math.max(1.5,Math.min(n.length-1.5,s.s)),s.pause=4+this.random()*12,s.speed=-s.speed,s.t=(this.random()-.5)*(n.width-1.6)):this.random()<e*.02&&(s.pause=5+this.random()*15,s.t=Math.sign(s.t||1)*(n.width/2-.5)));const[r,o,a]=n.at(s.s,s.t);s.group.position.set(r,o,a);const l=s.pause<=0,c=l?n.heading+(s.speed>0?0:Math.PI):n.heading+(s.t>0?Math.PI/2:-Math.PI/2);s.group.rotation.y=-c;const h=l?Math.sin(t*6+s.phase)*.55:0;s.left.rotation.x=h,s.right.rotation.x=-h,s.group.position.y+=l?Math.abs(Math.sin(t*6+s.phase))*.03:0}}}const C_=[[0,-5.3],[0,0],[0,5.3]],Kh=2;function P_(i,t,e){const n=i.bx-i.ax,s=i.bz-i.az,r=n*n+s*s||1,o=Math.max(0,Math.min(1,((t-i.ax)*n+(e-i.az)*s)/r));return Math.hypot(t-(i.ax+n*o),e-(i.az+s*o))-i.r}class L_{capsules=[];dynamic=[];contact=0;basin;shore;constructor(t,e){this.basin=t,this.shore=e}inBasin(t,e){const n=this.basin;if(!n)return!1;const{x0:s,z0:r,nx:o,nz:a,step:l}=n.meta;return t>s+l&&e>r+l&&t<s+(o-2)*l&&e<r+(a-2)*l}distance(t,e){let n=1/0;this.inBasin(t,e)?n=this.basin.sample(t,e):this.shore&&(n=this.shore.shore.sample(t,e));for(const s of this.dynamic)n=Math.min(n,P_(s,t,e));for(const s of this.capsules){const r=s.bx-s.ax,o=s.bz-s.az,a=r*r+o*o||1,l=Math.max(0,Math.min(1,((t-s.ax)*r+(e-s.az)*o)/a)),c=s.ax+r*l,h=s.az+o*l;n=Math.min(n,Math.hypot(t-c,e-h)-s.r)}return n}gradient(t,e,n){const r=this.distance(t+1.5,e)-this.distance(t-1.5,e),o=this.distance(t,e+1.5)-this.distance(t,e-1.5),a=Math.hypot(r,o);return a<1e-6?(n[0]=0,n[1]=0):(n[0]=r/a,n[1]=o/a),n}depth(t,e){return this.shore?this.shore.depthAt(t,e):1/0}resolve(t,e){const n=t.position,s=Math.sin(t.heading),r=Math.cos(t.heading),o=[0,0];let a=0;for(const[u,f]of C_){const d=n.x+r*u-s*f,m=n.z+s*u+r*f,v=this.distance(d,m);if(v>=Kh)continue;this.gradient(d,m,o);const g=Kh-v;n.x+=o[0]*g,n.z+=o[1]*g,a=Math.max(a,Math.min(1,g))}if(a>0){const u=Math.abs(t.speed);t.speed*=Math.exp(-e*7),t.impact=Math.max(t.impact,xt(1.5,9,u)*.9),this.contact=Math.max(this.contact,a*xt(.3,6,u))}const l=this.depth(n.x,n.z);let c=!1;const h=(t.stage?Ve[t.stage.hull]:Ve.stock).draftM;return l>.05&&l<h&&!this.inBasin(n.x,n.z)&&(t.speed*=Math.exp(-e*2.5),c=!0),this.contact*=Math.exp(-e*3),{hit:a,grounded:c,depth:l}}}class D_{legs;leg;next=0;autopilot=!1;landmarks;constructor(t,e){this.landmarks=Object.values(e.landmarks),this.legs=Object.entries(t.legs).map(([n,s])=>{const r=n.split("→")[1]?.trim().toLowerCase()??"",o=this.landmarks.find(a=>r&&a.name.toLowerCase()===r)??this.landmarks.find(a=>r&&r.includes(a.name.toLowerCase().split(" ")[0]));return{key:Ed(n),name:n,points:s,view:o?[o.x,o.z]:null}}),this.leg=this.legs[0]}select(t){const e=this.legs.find(n=>n.key===t);!e||e===this.leg||(this.leg=e,this.next=0)}update(t,e){const n=this.leg.points;for(;this.next<n.length-1&&Qs(n[this.next],t,e)<60;)this.next++;this.next===n.length-1&&Qs(n[this.next],t,e)<60&&(this.next=n.length-1)}get target(){return this.leg.points[this.next]}get arrived(){return this.next===this.leg.points.length-1}distance(t,e){return Qs(this.target,t,e)}bearing(t,e){const[n,s]=this.target;return Math.atan2(n-t,-(s-e))}remaining(t,e){const n=this.leg.points;let s=Qs(n[this.next],t,e);for(let r=this.next;r<n.length-1;r++)s+=Qs(n[r],n[r+1][0],n[r+1][1]);return s}nearest(t,e){let n=this.landmarks[0],s=1/0;for(const r of this.landmarks){const o=Math.hypot(r.x-t,r.z-e);o<s&&(s=o,n=r)}return{name:n.name,distance:s}}viewError(t,e,n){const s=this.leg.view;if(!s)return 0;const r=Math.atan2(s[0]-t,-(s[1]-e))-n;return Math.atan2(Math.sin(r),Math.cos(r))}posed(t,e,n){return this.arrived&&this.distance(t,e)<60&&Math.abs(this.viewError(t,e,n))<.12}steer(t,e,n,s,r){const o=this.distance(t,e);if(this.arrived&&o<60){const c=this.viewError(t,e,n);return Math.abs(c)>.1?(r.turn=ce(c*2,-1,1),r.thrust=s>2.5?-.25:s<1?.18:0):(r.thrust=s>.5?-.3:0,r.turn=0),r}let a=this.bearing(t,e)-n;a=Math.atan2(Math.sin(a),Math.cos(a)),r.turn=ce(a*1.6,-1,1);const l=1-Math.min(1,Math.abs(a)/1.2);return r.thrust=ce(.25+.5*l,.25,.75)*(this.arrived?ce(o/200,.2,1):1),r}}function Qs(i,t,e){return Math.hypot(i[0]-t,i[1]-e)}function Ed(i){return i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function $h(i){return(Math.round(i*180/Math.PI)%360+360)%360}class I_{group=new Ae;meshes=[];constructor(t,e){const n=new On;n.cylinder(0,0,-.9,.9,.75,.75,10,Tt.buoyYellow),n.cylinder(0,0,.9,1.4,.75,.45,10,Tt.buoyYellow),n.cylinder(0,0,1.4,2.6,.08,.08,6,Tt.iron,!1),n.box(0,2.9,0,.7,.08,.08,Math.PI/4,Tt.buoyYellow),n.box(0,2.9,0,.7,.08,.08,-Math.PI/4,Tt.buoyYellow);const s=n.build(),r=new Set;for(const o of Object.values(t.legs))for(const[a,l]of o){const c=`${Math.round(a)}_${Math.round(l)}`;if(r.has(c))continue;r.add(c);const h=new Kt(s,e);h.position.set(a,0,l),h.visible=!1,this.group.add(h),this.meshes.push({mesh:h,x:a,z:l})}}update(t,e,n){for(const s of this.meshes){const r=Math.hypot(s.x-t.x,s.z-t.z);s.mesh.visible=r<1500,s.mesh.visible&&(s.mesh.position.y=e.height(s.x,s.z)+.1,s.mesh.rotation.z=.06*Math.sin(n*1.3+s.x*.01),s.mesh.rotation.x=.06*Math.cos(n*1.1+s.z*.01))}}}class z_{root=document.getElementById("hud");compass=document.getElementById("hud-compass");speed=document.getElementById("hud-speed");next=document.getElementById("hud-next");place=document.getElementById("hud-place");auto=document.getElementById("hud-auto");drive=document.getElementById("hud-drive");canvas=document.getElementById("minimap");sounder=document.getElementById("sounder");trace=[];lastTrace=-1;map;onMapClick=null;route;shore;size=160;window=6e3;last=-1;compact=matchMedia("(max-width: 640px), (max-height: 500px)");constructor(t,e,n){this.route=e,this.shore=n;const{nx:s,nz:r}=n.shore.meta;this.map=document.createElement("canvas"),this.map.width=s,this.map.height=r;const o=this.map.getContext("2d"),a=o.createImageData(s,r),l=n.shore.data,{x0:c,z0:h,step:u}=n.shore.meta;for(let f=0;f<s*r;f++){const d=l[f]<=0,m=!d&&n.depthAt(c+f%s*u,h+Math.floor(f/s)*u)<5;a.data[f*4]=d?208:m?70:36,a.data[f*4+1]=d?188:m?130:84,a.data[f*4+2]=d?150:m?160:132,a.data[f*4+3]=255}o.putImageData(a,0,0),this.root.hidden=!1,this.canvas.title="Apri la carta (M)",this.canvas.addEventListener("click",()=>this.onMapClick?.()),this.canvas.addEventListener("keydown",f=>{f.code!=="Enter"&&f.code!=="Space"||(f.preventDefault(),f.stopPropagation(),this.onMapClick?.())})}update(t,e,n,s=[]){if(n-this.last<.12)return;this.last=n;const r=$h(t.heading);this.compass.textContent=`${String(r).padStart(3,"0")}° ${F_(r)}`;const o=t.speed*1.9438;this.speed.textContent=o>100?`${Math.round(o)} kn · ${Math.round(o*1.852)} km/h`:`${ki(Math.max(0,o))} kn`;const a=t.launch,l=a.phase==="idle"?a.charge<1?`in carica ${Math.round(a.charge*100)}%`:"pronto":U_[a.phase];this.drive.textContent=this.compact.matches?`carb. ${Math.round(t.fuelL)} L · danni ${Math.round(t.damage*100)}% · temp. ${Math.round(t.heat.heat*100)}%${t.heat.overheated?" CALDO":""}`:`${ki(o)} kn · planata ${ki(t.plane,2)} · lancio ${l} · temperatura ${Math.round(t.heat.heat*100)}%${t.heat.overheated?" CALDO":""} · carburante ${Math.round(t.fuelL)} L · danni ${Math.round(t.damage*100)}% · onde ${ki(t.waveHeightM)} m
${t.stage.setupName} · ${t.rpm.toFixed(0)} giri/min`;const{x:c,z:h}=t.position;if(e){const u=e.distance(c,h),f=$h(e.bearing(c,h)),d=e.remaining(c,h);this.next.textContent=e.arrived&&u<60?`Arrivo: ${Ms(e.leg.name)}`:`Tappa ${e.next+1}/${e.leg.points.length} · ${ao(u)} · ${String(f).padStart(3,"0")}° · mancano ${ao(d)}`;const m=e.nearest(c,h);this.place.textContent=`${m.name} · ${ao(m.distance)}`,this.auto.hidden=!e.autopilot}this.drawMap(c,h,t.heading,e,s),this.drawSounder(t,n)}drawSounder(t,e){const{x:n,z:s}=t.position,r=this.shore.depthAt(n,s),o=this.shore.shore.sample(n,s);if(!(o>0&&r<Pa)){this.sounder.hidden||(this.sounder.hidden=!0,this.trace.length=0);return}this.sounder.hidden=!1,e-this.lastTrace>.25&&(this.lastTrace=e,this.trace.push(r),this.trace.length>La&&this.trace.shift());const l=160,c=64,h=jh(this.sounder,l,c);if(!h)return;h.clearRect(0,0,l,c);const u=14,f=g=>u+(c-u-2)*Math.min(g,Pa)/Pa;h.fillStyle="#245484",h.fillRect(0,u,l,c-u),h.beginPath(),h.moveTo(l,c);const d=this.trace.length;for(let g=0;g<d;g++){const p=l-(d-1-g)*l/(La-1);h.lineTo(p,f(this.trace[g]))}h.lineTo(l-(d-1)*l/(La-1),c),h.closePath(),h.fillStyle="#c9b48a",h.fill();const m=Ve[t.stage.hull].draftM;h.strokeStyle="#ffffffb0",h.setLineDash([3,3]),h.beginPath(),h.moveTo(0,f(m)),h.lineTo(l,f(m)),h.stroke(),h.setLineDash([]);const v=r-m;h.fillStyle=v<.5?"#ff6a4a":"#ffffff",h.font="600 11px system-ui, sans-serif",h.textAlign="left",h.fillText(v<=0?"IN SECCA":`chiglia +${ki(v)} m`,6,11),h.textAlign="right",h.fillStyle="#ffffffc0",h.fillText(`riva ${ao(o)}`,l-6,11)}drawMap(t,e,n,s,r){const o=this.size,a=jh(this.canvas,o,o);if(!a)return;const l=this.shore.shore.meta,c=o/this.window;a.clearRect(0,0,o,o),a.save(),a.beginPath(),a.arc(o/2,o/2,o/2-1,0,Math.PI*2),a.clip(),a.fillStyle="#245484",a.fillRect(0,0,o,o);const h=this.map.width/(l.nx*l.step),u=(t-this.window/2-l.x0)*h,f=(e-this.window/2-l.z0)*h,d=this.window*h;a.imageSmoothingEnabled=!0,a.drawImage(this.map,u,f,d,d,0,0,o,o);const m=(v,g)=>[o/2+(v-t)*c,o/2+(g-e)*c];for(const[v,g]of Object.entries(this.route.legs)){a.beginPath();for(let p=0;p<g.length;p++){const[y,M]=m(g[p][0],g[p][1]);p===0?a.moveTo(y,M):a.lineTo(y,M)}a.strokeStyle=s&&s.leg.name===v?"#ffd24a":"#ffffff80",a.lineWidth=s&&s.leg.name===v?2:1,a.stroke()}if(s){const[v,g]=m(s.target[0],s.target[1]);a.beginPath(),a.arc(v,g,3.5,0,Math.PI*2),a.fillStyle="#ffd24a",a.fill()}for(const v of r){const[g,p]=m(v.x,v.z);if(g<-4||p<-4||g>o+4||p>o+4)continue;const y=v.big?3:2;a.beginPath(),a.arc(g,p,y,0,Math.PI*2),a.fillStyle=v.colour,a.fill(),a.beginPath(),a.moveTo(g,p),a.lineTo(g+Math.sin(v.heading)*(y+3),p-Math.cos(v.heading)*(y+3)),a.strokeStyle=v.colour,a.lineWidth=1,a.stroke()}a.translate(o/2,o/2),a.rotate(n),a.beginPath(),a.moveTo(0,-7),a.lineTo(4.5,6),a.lineTo(-4.5,6),a.closePath(),a.fillStyle="#ffffff",a.fill(),a.restore(),a.beginPath(),a.arc(o/2,o/2,o/2-1,0,Math.PI*2),a.strokeStyle="#bddfff60",a.lineWidth=1.5,a.stroke(),a.fillStyle="#ffffffc0",a.font=this.compact.matches?"600 15px system-ui, sans-serif":"10px system-ui, sans-serif",a.textAlign="center",a.fillText("N",o/2,this.compact.matches?16:11)}}const Pa=12,La=80;function jh(i,t,e){const n=Math.min(2,devicePixelRatio||1),s=Math.round(t*n),r=Math.round(e*n);(i.width!==s||i.height!==r)&&(i.width=s,i.height=r);const o=i.getContext("2d");return o?.setTransform(n,0,0,n,0,0),o}function ao(i){return i>=1e3?`${ki(i/1e3)} km`:`${Math.round(i)} m`}const U_={idle:"pronto",arming:"armato",ignite:"accensione",liftoff:"decollo",cooldown:"raffreddamento",failed:"fallito"};function F_(i){return["N","NE","E","SE","S","SO","O","NO"][Math.round(i/45)%8]}const Jn={clear:{name:"Sole",clear:1,haze:.045,sea:.38,rain:!1,lightning:!1,sky:[.1,.3,.82],horizon:[.56,.7,.88],cloud:.12,exposure:.42,description:"Cielo azzurro, mare leggero (Beaufort 1–3)"},fair:{name:"Poco nuvoloso",clear:.9,haze:.16,sea:.48,rain:!1,lightning:!1,sky:[.18,.4,.84],horizon:[.62,.72,.87],cloud:.38,exposure:.46,description:"Nubi sparse (Beaufort 3–4)"},overcast:{name:"Coperto",clear:.75,haze:.3,sea:.5,rain:!1,lightning:!1,sky:[.5,.54,.6],horizon:[.66,.68,.72],cloud:.9,exposure:.62,description:"Cielo grigio e uniforme (Beaufort 3–5)"},haze:{name:"Foschia / scirocco",clear:.95,haze:.9,sea:.36,rain:!1,lightning:!1,sky:[.55,.52,.5],horizon:[.78,.68,.52],cloud:.2,exposure:.55,description:"Pulviscolo caldo, visibilità ridotta"},fog:{name:"Nebbia",clear:.8,haze:4,sea:.15,rain:!1,lightning:!1,sky:[.6,.62,.66],horizon:[.7,.71,.73],cloud:1,exposure:.7,description:"Nubi basse sul mare, visibilità di poche centinaia di metri"},drizzle:{name:"Pioggia leggera",clear:.6,haze:.6,sea:.4,rain:!0,lightning:!1,sky:[.42,.46,.52],horizon:[.55,.58,.62],cloud:1,exposure:.75,description:"Grigio, pioviggine (Beaufort 3–4)"},rain:{name:"Pioggia",clear:.35,haze:.8,sea:.6,rain:!0,lightning:!1,sky:[.3,.33,.38],horizon:[.42,.45,.5],cloud:1,exposure:.85,description:"Nubi scure, pioggia continua (Beaufort 4–6)"},thunder:{name:"Temporale",clear:.15,haze:.9,sea:.75,rain:!0,lightning:!0,sky:[.2,.23,.28],horizon:[.3,.33,.38],cloud:1,exposure:.95,description:"Celle temporalesche, rovesci, qualche fulmine (Beaufort 5–7)"},stars:{name:"Notte serena",clear:1,haze:.09,sea:.3,rain:!1,lightning:!1,sky:[.1,.3,.82],horizon:[.56,.7,.88],cloud:.06,exposure:.55,description:"Notte limpida e calma (Beaufort 2–3)"},apocalypse:{name:"Apocalisse",clear:0,haze:1.25,sea:1,rain:!0,lightning:!0,sky:[.07,.04,.05],horizon:[.26,.08,.04],cloud:1,exposure:1.05,description:"Il disastro assoluto: 30 s di preavviso, poi 40 s di caos a cui non sopravvivrai"},storm:{name:"Burrasca",clear:0,haze:1,sea:1,rain:!0,lightning:!0,sky:[.1,.13,.18],horizon:[.036,.06,.096],cloud:1,exposure:1,description:"La tempesta originale: possibili onde anomale"}},Us={dawn:{name:"Alba",hour:5.6},morning:{name:"Mattina",hour:9},noon:{name:"Mezzogiorno",hour:12.75},afternoon:{name:"Pomeriggio",hour:16.5},sunset:{name:"Tramonto",hour:19.1},night:{name:"Notte",hour:23}},Td=new Set(["clear","fair","haze"]),Ad=new Set(["stars"]),N_=new Set(["dawn","morning","night"]);function Rd(i,t){return!Jn[i]||!Us[t]?!1:t==="night"?!Td.has(i):Ad.has(i)?!1:i==="fog"?N_.has(t):!0}function Cd(i,t){return Rd(i,t)?i:t==="night"&&Td.has(i)?"stars":Ad.has(i)?"clear":i==="fog"?"haze":dl}const dl="clear",Pd="afternoon",co=40*Math.PI/180,k_=10.8,O_=196;function B_(i){const t=23.44*Math.PI/180*Math.sin(2*Math.PI/365*(O_-81)),n=(i-1+k_/15-12)*15*Math.PI/180,s=Math.sin(co)*Math.sin(t)+Math.cos(co)*Math.cos(t)*Math.cos(n),r=Math.asin(ce(s,-1,1)),o=Math.atan2(Math.sin(n),Math.cos(n)*Math.sin(co)-Math.tan(t)*Math.cos(co))+Math.PI,a=Math.cos(r);return{direction:new L(Math.sin(o)*a,Math.sin(r),-Math.cos(o)*a),elevation:r,azimuth:o}}class H_{preset=dl;time=Pd;target={clear:0,haze:1,sea:1,exposure:1,cloud:1,dusk:0,light:new L(-.18,.21,-1).normalize(),sunColor:new L,sky:new L,horizon:new L,ambient:new L};current={clear:0,haze:1,sea:1,exposure:1,cloud:1,dusk:0,light:new L(-.18,.21,-1).normalize(),sunColor:new L,sky:new L,horizon:new L,ambient:new L};rain=!0;lightning=!0;stormLight=new L(-.18,.21,-1).normalize();settled=!1;world;hazeOverride;constructor(t,e){this.world=t,this.hazeOverride=e}get heavy(){return this.preset==="storm"||this.preset==="apocalypse"}set(t,e,n=!1){Jn[t]&&(this.preset=t),Us[e]&&(this.time=e),this.compute(),(n||!this.settled)&&(this.snap(),this.settled=!0)}compute(){const t=Jn[this.preset],e=this.target,n=B_(Us[this.time].hour),s=n.elevation,r=xt(-.12,.06,s),o=1-xt(.05,.45,s);e.clear=t.clear,e.haze=this.hazeOverride??t.haze,e.sea=t.sea,e.cloud=t.cloud,this.rain=t.rain,this.lightning=t.lightning;const a=(1-.85*t.cloud)*r;e.sunColor.set(1,.93-.38*o,.84-.62*o).multiplyScalar(1.7*a),s>.02?e.light.copy(n.direction):e.light.set(.3,.5,.8).normalize(),e.light.lerp(this.stormLight,1-t.clear).normalize();const l=new L(.02,.03,.06);e.sky.set(...t.sky).lerp(new L(t.sky[0]*.5+.2,t.sky[1]*.6+.24,t.sky[2]*.4+.27),o*(1-t.cloud)).lerp(l,1-r),e.horizon.set(...t.horizon).lerp(new L(1,.56,.27),o*.8*(1-.7*t.cloud)).lerp(l.clone().multiplyScalar(1.4),1-r),e.ambient.copy(e.sky).lerp(e.horizon,.5).multiplyScalar(.55+.25*t.cloud).lerp(l.clone().multiplyScalar(1.6),1-r),e.dusk=o*r*(1-.7*t.cloud),e.exposure=t.exposure*(1+.6*(1-r))}snap(){const t=this.current,e=this.target;t.clear=e.clear,t.haze=e.haze,t.sea=e.sea,t.exposure=e.exposure,t.cloud=e.cloud,t.dusk=e.dusk,t.light.copy(e.light),t.sunColor.copy(e.sunColor),t.sky.copy(e.sky),t.horizon.copy(e.horizon),t.ambient.copy(e.ambient),this.apply()}update(t){const e=this.current,n=this.target,s=1-Math.exp(-t*.9);e.clear=Le(e.clear,n.clear,.9,t),e.haze=Le(e.haze,n.haze,.9,t),e.sea=Le(e.sea,n.sea,.5,t),e.exposure=Le(e.exposure,n.exposure,.9,t),e.cloud=Le(e.cloud,n.cloud,.5,t),e.dusk=Le(e.dusk,n.dusk,.9,t),e.light.lerp(n.light,s).normalize(),e.sunColor.lerp(n.sunColor,s),e.sky.lerp(n.sky,s),e.horizon.lerp(n.horizon,s),e.ambient.lerp(n.ambient,s),this.apply()}apply(){const t=this.world,e=this.current;t.uClear.value=e.clear,t.uCloud.value=e.cloud,t.uDusk.value=e.dusk,t.uStars.value=this.preset==="stars"?1:0,t.uHaze.value=e.haze,t.uLight.value.copy(e.light),t.uSunColor.value.copy(e.sunColor),t.uSkyTint.value.copy(e.sky),t.uHorizon.value.copy(e.horizon),t.uAmbient.value.copy(e.ambient)}}const Ld="storm-passage.weather",Dd="storm-passage.time";function V_(i){const t=(n,s,r,o)=>{const a=i.get(n);if(a&&r[a])return a;try{const l=localStorage.getItem(s);if(l&&r[l])return l}catch{}return o},e=t("time",Dd,Us,Pd);return{preset:Cd(t("weather",Ld,Jn,dl),e),time:e}}function Zh(i,t){try{localStorage.setItem(Ld,i),localStorage.setItem(Dd,t)}catch{}}const ur=lr;function Jh(i){return Zv(i)}function G_(i){const t=ur.indexOf(i);return ur[(t+1)%ur.length]}const zo={countdownS:30,cinemaS:40,respawnS:3,seaExtra:.7,surgeM:3.5,beamCrestM:55,beamCrestSpeedMs:26,beamCrestStartM:156,monsterCrestM:170,monsterSpeedMs:34,monsterStartM:320,spinRadS:.9,sinkM:9,capsizeRad:1.35,shakeMax:1},To=zo.countdownS,Oc=zo.cinemaS,Id=zo.respawnS,tr="apocalypse",lo="overcast",Da="night",Ts=[{key:"drawin",title:"La coperta si stringe",startS:0},{key:"beam",title:"Una cresta al traverso",startS:5},{key:"eye",title:"Sotto l’occhio",startS:12},{key:"monster",title:"L’onda mostruosa",startS:17},{key:"under",title:"Trascinati a fondo",startS:27},{key:"black",title:"Buio",startS:36}];function zd(i){let t=0;for(let e=0;e<Ts.length;e++)i>=Ts[e].startS&&(t=e);return{index:t,beat:Ts[t]}}const Ud=()=>({phase:"off",t:0});function W_(){return{phase:"countdown",t:0}}function X_(i,t){const e=i.t+t;switch(i.phase){case"off":return i;case"countdown":return e>=To?{phase:"cinema",t:e-To}:{phase:"countdown",t:e};case"cinema":return e>=Oc?{phase:"respawn",t:e-Oc}:{phase:"cinema",t:e};case"respawn":return e>=Id?Ud():{phase:"respawn",t:e}}}function Qh(i){if(i.phase==="countdown")return{phase:"cinema",t:0};if(i.phase==="cinema"){const{index:t}=zd(i.t),e=Ts[t+1];return e?{phase:"cinema",t:e.startS}:{phase:"respawn",t:0}}return i}const q_=i=>i.phase==="countdown"?Math.ceil(To-i.t-1e-6):0;function Y_(i){const t=zo,e=ce(i,0,Oc),n=xt(0,5,e),s=xt(5,6.5,e)*(1-xt(12,14,e)),r=t.beamCrestStartM-ce(e-5,0,9)*t.beamCrestSpeedMs,o=xt(17,20,e)*(1-xt(27,31,e)),a=t.monsterStartM-ce(e-17,0,16)*t.monsterSpeedMs,l=o*(1-xt(0,120,Math.abs(a))),c=.2*xt(25,28,e)+.8*xt(29,35,e),h=xt(36,40,e),u=e<15.5;return{index:zd(e).index,vortex:n,sea:t.seaExtra*xt(0,10,e),frenzy:n*(1-xt(35,40,e)),surgeM:t.surgeM*xt(3,14,e),crestFromBeam:u,crestDistanceM:u?r:a,crestAmplitudeM:u?t.beamCrestM*s:t.monsterCrestM*o,spinRadS:t.spinRadS*xt(9.5,11,e)*(1-xt(13,16,e)),sinkM:t.sinkM*c,capsizeRad:t.capsizeRad*xt(25,31,e),fade:h,orbitRadS:.25+.2*n,rangeM:20+30*xt(0,25,e),tiltRad:.2+.2*Math.sin(e*.35)+.15*xt(25,33,e),shake:ce(t.shakeMax*(.3*n+.7*s+.9*l+.4*c),0,t.shakeMax),fovExtra:12*n,wind:1+.8*n*(1-h),rumble:.5*n+.5*l,sub:xt(17,27,e)*(1-h)}}const Vi={dolphins:{name:"Delfini",minDepth:4,weight:60,length:2.5,duration:55},whale:{name:"Balenottera comune",minDepth:25,weight:18,length:18,duration:70},giant:{name:"Balena gigante",minDepth:40,weight:6,length:28,duration:80},shark:{name:"Squalo",minDepth:8,weight:7,length:5,duration:45},megalodon:{name:"Megalodonte",minDepth:50,weight:1,length:17,duration:60}};function K_(i,t,e=.35){if(t>=e)return null;const n=t/e,s=Object.keys(Vi).filter(a=>i>=Vi[a].minDepth),r=s.reduce((a,l)=>a+Vi[l].weight,0);if(!r)return null;let o=0;for(const a of s)if(o+=Vi[a].weight/r,n<o)return a;return s[s.length-1]}const gs=[6055536,.55,.05],$_=[12173252,.6,.03],j_=[3818576,.6,.04],Z_=[4872820,.6,.04],J_=[5922650,.62,.04],Q_=[3882813,.65,.04];function zi(i,t,e,n){const s=[e[0]+.01,e[1],e[2]+.01];i.panel(t,[e,s],n),i.panel(t,[e,s],n,!0)}function Fd(i){const t=new Ln,e=Vi[i].length;if(i==="dolphins"){t.sphere([0,0,0],[.24,.27,e*.46],gs),t.sphere([0,-.05,.05],[.2,.2,e*.4],$_),t.sphere([0,.02,-e*.48],[.08,.08,.22],gs),zi(t,[[0,.2,-.15],[0,.2,.3]],[0,.6,.28],gs),zi(t,[[-.12,.02,e*.42],[.12,.02,e*.42]],[0,0,e*.42],gs),t.box([0,.02,e*.46],[.9,.04,.3],gs,.01);for(const s of[-1,1])t.box([s*.3,-.08,-.2],[.4,.04,.2],gs,.01,[0,0,s*.5])}else if(i==="whale"||i==="giant"){const s=i==="whale"?j_:Z_,r=e*.075;t.sphere([0,0,0],[r,r*1.1,e*.5],s),t.sphere([0,-.2*r,-e*.3],[r*.9,r*.8,e*.22],s),zi(t,[[0,r*.9,e*.2],[0,r*.9,e*.32]],[0,r*1.5,e*.33],s),t.box([0,0,e*.5],[e*.22,r*.2,e*.06],s,.05);for(const o of[-1,1])t.box([o*r*1.2,-r*.5,-e*.15],[e*.1,r*.15,e*.06],s,.03,[0,0,o*.4])}else{const s=i==="shark"?J_:Q_,r=e*.09;t.sphere([0,0,0],[r,r*1.2,e*.5],s),t.sphere([0,0,-e*.42],[r*.6,r*.6,e*.14],s),zi(t,[[0,r,-e*.08],[0,r,e*.14]],[0,r+e*.17,e*.12],s),zi(t,[[0,0,e*.42],[0,0,e*.5]],[0,e*.2,e*.55],s),zi(t,[[0,0,e*.44],[0,0,e*.5]],[0,-e*.11,e*.53],s);for(const o of[-1,1])zi(t,[[o*r*.8,-r*.3,-e*.15],[o*r*.8,-r*.3,-e*.02]],[o*(r+e*.14),-r*.5,e*.08],s)}const n=t.finish();return n.computeBoundingSphere(),n}const tu=new Map;function tM(i){let t=tu.get(i);return t||tu.set(i,t=Fd(i)),t}class eM{group=new Ae;sighting=null;nextRoll=25;material;random;onSighting=null;constructor(t,e){this.material=t;let n=e>>>0||1;this.random=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)%1e5/1e5)}get current(){return this.sighting?.kind??null}spawn(t,e,n,s,r){const o=Vi[t],a=t==="dolphins"?3+Math.floor(this.random()*3):1,l=[],c=this.random()<.5?-1:1,h=70+this.random()*60,u=c*(25+this.random()*30),f=Math.sin(s),d=Math.cos(s);for(let v=0;v<a;v++){const g=new Kt(tM(t),this.material);g.visible=!1,this.group.add(g);const p=(v-(a-1)/2)*3.5;l.push({mesh:g,x:e+f*h+d*(u+p),z:n-d*h+f*(u+p),heading:s+(this.random()-.5)*.4,speed:t==="dolphins"?6:t==="shark"?3:t==="megalodon"?3.5:2.2,phase:this.random()*6.283,lane:p,wasUp:!1})}const m=(t==="whale"||t==="giant")&&this.random()<.35?r+15+this.random()*20:t==="megalodon"?r+12+this.random()*15:-1;this.sighting={kind:t,animals:l,born:r,ends:r+o.duration,breachAt:m},this.onSighting?.(o.name)}clear(){if(this.sighting){for(const t of this.sighting.animals)this.group.remove(t.mesh);this.sighting=null}}update(t,e,n,s,r,o,a,l){if(e<=0)return;if(!this.sighting){if(t>this.nextRoll){this.nextRoll=t+20+this.random()*15;const d=K_(o,this.random());d&&this.spawn(d,n,s,r,t)}return}const c=this.sighting,h=c.animals.every(d=>Math.hypot(d.x-n,d.z-s)>700);if(t>c.ends||h){this.clear(),this.nextRoll=t+10;return}const u=c.kind,f=Vi[u].length;for(const d of c.animals){if(u==="shark"||u==="megalodon"){const M=u==="shark"?28:45,_=t*(d.speed/M)+d.phase;d.x=n+Math.cos(_)*M,d.z=s+Math.sin(_)*M,d.heading=Math.atan2(-Math.sin(_),-Math.cos(_))+Math.PI/2}else d.heading+=Math.sin(t*.13+d.phase)*.08*e,d.x+=Math.sin(d.heading)*d.speed*e,d.z-=Math.cos(d.heading)*d.speed*e;const m=a.height(d.x,d.z);let v=m,g=0,p=0,y=!0;if(u==="dolphins"){const M=(t*2.86+d.phase)%6.283,_=Math.sin(M);v=m+(_>0?_*1.7-.2:_*1.2-.3),g=-Math.cos(M)*.9*(_>-.2?1:.3);const w=_>0;w!==d.wasUp&&l&&l.splash(d.x,d.z,m,t,w?.6:1.1,1.2),d.wasUp=w,y=v>m-.6}else if(u==="whale"||u==="giant")if(c.breachAt>0&&t>c.breachAt&&t<c.breachAt+4.5){const _=(t-c.breachAt)/4.5,w=Math.sin(_*Math.PI);v=m+w*f*.45-f*.1,g=-1.1+_*2.4,p=_*.9,_>.55&&!d.wasUp&&l&&(l.splash(d.x,d.z,m,t,4+f*.15,f*.5),d.wasUp=!0),y=!0}else{const _=Math.sin(t*.45+d.phase);v=m+(_>.3?-f*.055+(_-.3)*f*.07:-f*.12-(.3-_)*f*.3),_>.75&&Math.sin(t*.45+d.phase+.02)<_&&l&&Math.floor(t*8)%8===0&&l.blow(d.x-Math.sin(d.heading)*f*.3,d.z+Math.cos(d.heading)*f*.3,v+f*.07,t,f*.4),d.wasUp=!1,y=v>m-f*.12}else{if(c.breachAt>0&&t>c.breachAt&&t<c.breachAt+3.6){const _=(t-c.breachAt)/3.6,w=Math.sin(_*Math.PI);v=m+w*f*.5-f*.12,g=-1+_*2,_>.6&&!d.wasUp&&l&&(l.splash(d.x,d.z,m,t,3+f*.2,f*.45),d.wasUp=!0)}else v=m-f*.1+Math.sin(t*.7+d.phase)*f*.015,d.wasUp=!1;y=!0}d.mesh.visible=y,d.mesh.position.set(d.x,v,d.z),d.mesh.rotation.set(g,-d.heading,p,"YXZ")}}}const Bn={zodiac:{kind:"zodiac",name:"Gommone di soccorso",lengthM:6,beamM:2.1,draftM:.4,cruiseKn:25,maxKn:35,turnRadS:.6,freeboardM:.65,blip:"#e8a33c",note:"5 m rigid inflatable with a single outboard, typical of harbour rescue craft; 6 m over all"},police:{kind:"police",name:"Motovedetta della polizia",lengthM:22,beamM:5.6,draftM:1.4,cruiseKn:24,maxKn:32,turnRadS:.25,freeboardM:1.8,blip:"#4a8dff",note:"22 m coastal patrol boat, white with a blue stripe; speeds after common 20-25 m patrol craft"},navy:{kind:"navy",name:"Corvetta militare",lengthM:90,beamM:12,draftM:3.6,cruiseKn:16,maxKn:26,turnRadS:.06,freeboardM:6,blip:"#9aa3a8",note:"90 m corvette in haze grey, proportions after the European 90 m designs"},carrier:{kind:"carrier",name:"Portaerei",lengthM:333,beamM:77,draftM:11.3,cruiseKn:20,maxKn:30,turnRadS:.025,freeboardM:20,blip:"#b8bfc4",note:"Nimitz-class proportions: 333 m over all, 41 m hull, 77 m flight deck, 11.3 m draught"},submarine:{kind:"submarine",name:"Sottomarino",lengthM:75,beamM:7.5,draftM:5.8,cruiseKn:10,maxKn:12,turnRadS:.05,freeboardM:1.7,blip:"#3c4248",note:"75 m diesel-electric boat surfaced, after the Kilo / Type 209 proportions; only the top of the hull shows"},container:{kind:"container",name:"Portacontainer",lengthM:220,beamM:32,draftM:10,cruiseKn:14,maxKn:20,turnRadS:.03,freeboardM:8,blip:"#d9843a",note:"220 m Panamax feeder: 32 m beam, 10 m draught, accommodation aft, stacks 4-6 high"},cruise:{kind:"cruise",name:"Nave da crociera",lengthM:240,beamM:32,draftM:8,cruiseKn:16,maxKn:21,turnRadS:.03,freeboardM:10,blip:"#f2f0e6",note:"240 m mid-size cruise ship, nine passenger decks; speeds after the 1990s-2000s classes"},pirate:{kind:"pirate",name:"Galeone dei pirati",lengthM:30,beamM:7.5,draftM:2.2,cruiseKn:7,maxKn:9,turnRadS:.15,freeboardM:2.2,blip:"#c0392b",note:'Wooden three-masted "bateau pirate" of holiday marinas, motor driven; 26 m hull plus bowsprit'},yacht:{kind:"yacht",name:"Yacht a motore",lengthM:35,beamM:7.6,draftM:2,cruiseKn:12,maxKn:24,turnRadS:.18,freeboardM:2.6,blip:"#f7f5ec",note:"35 m planing motor yacht with a flybridge; proportions after the common 35 m production yachts"},trawler:{kind:"trawler",name:"Peschereccio",lengthM:18,beamM:6,draftM:2.4,cruiseKn:8,maxKn:10,turnRadS:.22,freeboardM:1.8,blip:"#3f7fd6",note:"18 m wooden-style coastal trawler, wheelhouse forward and net drum aft, as in the Kélibia fleet"}},Zt=[15263455,.45,.1],Ui=[15790056,.35,.15],Ge=[1120804,.2,.4],be=[8226444,.6,.25],br=[5133143,.85,.08],mi=[5909028,.75,.05],eu=[1977674,.6,.15],an=[3817285,.7,.1],li=[1711392,.5,.2],nu=[2767442,.55,.3],Yn=[5913122,.7,.05],Fs=[10123858,.7,.03],Bc=[15129794,.85,0],yo=[10103586,.5,.15],Nd=[12071466,.5,.2],iu=[1920666,.4,.2],kd=[3837183,.3,.1,6],Ia=[2051724,.55,.15],nM=[3122137,.2,.1],za=[13214282,.35,.8],su=[[10170151,.6,.2],[2780840,.6,.2],[4161343,.6,.2],[14256939,.6,.2],[9080724,.6,.2],[14737368,.6,.2]];function Mi(i,t){const e=t.n??28,n=-t.L/2,s=t.L/2,r=t.deck??0,o=(h,u)=>{const f=t.bow/u,d=t.stern/u;let m=1;if(h<f){const v=1-h/f;m=1-v*v}if(h>1-d){const v=(h-(1-d))/d;m*=1-(1-t.sternW)*v*v}return Math.max(0,m)},a=(h,u,f)=>{const d=h.rake??0,m=n+d,v=s-m,g=[];for(let p=0;p<=e;p++){const y=p/e,M=h.w>0?o(y,v):0,_=h.y+(f&&t.sheer?t.sheer*(1-y)*(1-y):0);g.push([u*(t.B/2)*h.w*M,_,m+y*v])}return g};for(const h of[-1,1])for(let u=0;u+1<t.lines.length;u++)i.panel(a(t.lines[u],h,u===0),a(t.lines[u+1],h,!1),t.finishes[u],h>0);i.panel(a(t.lines[r],-1,r===0),a(t.lines[r],1,r===0),t.deckFinish??t.finishes[r],!0);const l=h=>t.lines.map(u=>[h*(t.B/2)*u.w*t.sternW,u.y,s]);i.panel(l(-1),l(1),t.finishes[Math.max(0,r-1)],!0);const c=t.lines[r];return h=>{const u=n+(c.rake??0),f=s-u;return t.B/2*c.w*o(Math.min(1,Math.max(0,(h-u)/f)),f)}}function gi(i,t,e,n,s,r,o=!0,a=!0){i.box(t,e,n,Math.min(.12,e[0]*.03));const l=t[1]-e[1]/2+s;if(o&&i.box([t[0],l,t[2]-e[2]/2],[e[0]-.3,r,.1],Ge),a)for(const c of[-1,1])i.box([t[0]+c*e[0]/2,l,t[2]],[.1,r,e[2]-.4],Ge)}function Od(i,t,e,n,s,r=.1){const o=[t[0],t[1]+n,t[2]],a=[[t[0]-e,t[1],t[2]-e],[t[0]+e,t[1],t[2]-e],[t[0]+e,t[1],t[2]+e],[t[0]-e,t[1],t[2]+e]];for(const l of a)i.rod(l,o,r,s,r*.5,6);for(const l of[.35,.7]){const c=a.map(h=>[h[0]+(o[0]-h[0])*l,h[1]+n*l,h[2]+(o[2]-h[2])*l]);for(let h=0;h<4;h++)i.rod(c[h],c[(h+1)%4],r*.6,s,r*.6,5)}return o}function Tr(i,t,e,n){i.rod([t[0],t[1]-e*.15,t[2]],[t[0],t[1],t[2]],e*.03,n,e*.03,6),i.box([t[0],t[1]+e*.04,t[2]],[e,e*.08,e*.12],n,0,[0,.4,0])}function Bd(i,t,e,n,s,r,o){for(let a=n;a<=s;a+=r)for(const l of[-1,1])i.sphere([l*(t(a)+o*.6),e,a],[o,o,o*2.2],Se)}function iM(i){const t=Bn.police,e=t.freeboardM,n=Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:1.35,w:1,rake:.6},{y:.8,w:.99,rake:1.2},{y:.3,w:.98,rake:1.5},{y:0,w:.95,rake:1.8},{y:-.9,w:.7,rake:3},{y:-t.draftM,w:0,rake:4.5}],finishes:[Zt,iu,Zt,yo,an,an],bow:8,stern:3,sternW:.8,sheer:.9,deckFinish:Rn});for(const o of[-1,1])i.box([o*(n(-6.2)+.03),1.05,-6.2],[.05,1.5,.45],yo,0,[.55*o,0,0]),i.box([o*(n(-5.4)+.03),1.05,-5.4],[.05,1.5,.3],iu,0,[.55*o,0,0]);gi(i,[0,e+1.1,.5],[4.6,2.2,10],Zt,1.2,.7),i.box([0,e+2.27,.5],[4.9,.14,10.4],Zt),gi(i,[0,e+3.3,-.8],[3.8,1.9,4.6],Zt,.9,.85,!1,!0),i.box([0,e+3.45,-3.05],[3.5,1.05,.08],Ge,0,[.42,0,0]);for(const o of[-1,1])i.rod([o*1.75,e+2.9,-3],[o*1.75,e+4,-2.6],.03,Zt,.03,5);i.box([0,e+4.3,-.8],[4.1,.14,5],Zt),i.box([0,e+4.5,-2],[2.2,.2,.4],kd,.06),i.box([0,e+4.5,-2],[.5,.26,.3],an,.04),i.rod([.9,e+4.37,-1.2],[.9,e+4.7,-1.2],.05,Dt,.05,6),i.rod([.9,e+4.75,-.95],[.9,e+4.75,-1.45],.18,an,.2,10),i.rod([-1,e+4.5,-1.2],[-1,e+4.5,-1.65],.06,Dt,.12,8);for(const o of[-1,1])i.sphere([o*1.4,e+4.5,.6],[.17,.12,.17],Zt);for(const o of[-1,1])i.rod([o*1.9,e+4.37,.9],[o*2.1,e+8.2,.7],.018,Se,.008,4);const s=[0,e+7.4,1.6];for(const[o,a]of[[-1.1,.6],[1.1,.6],[0,-.9]])i.rod([o,e+4.37,1.2+a],s,.06,Zt,.04,6);i.rod(s,[0,e+8.6,1.6],.05,Zt,.03,6),Tr(i,[0,e+6.4,1.3],1.8,Zt),i.box([0,e+7.9,1.6],[.5,.25,.3],an,.03),i.sphere([0,e+8.7,1.6],[.1,.1,.1],[16777215,.3,.1,3]),i.rod([0,e+.2,10.4],[0,e+2.4,10.4],.03,Zt,.03,5),i.box([.22,e+2.1,10.4],[.42,.28,.02],yo);const r=[];for(const[o,a]of[[-2.1,1.7],[-2.1,5.3],[2.1,5.3],[2.1,1.7]])i.rod([o,e+2.34,a],[o,e+3.3,a],.025,Dt,.025,5),r.push([o,e+3.3,a]);i.wire(r,.025,Dt,12,!1,5),i.box([0,e+2.75,2.2],[1.4,.8,.5],Zt,.06,[-.35,0,0]);for(const o of[-1,1])i.box([o*.55,e+2.75,3.1],[.5,.8,.5],an,.1);i.box([0,e+.3,-7.6],[.9,.55,.9],an,.06),i.rod([-.45,e+.45,-7.6],[.45,e+.45,-7.6],.16,Ut,.16,8),i.box([0,e+.08,-5.5],[1.6,.16,1.6],Zt,.03);for(const o of[-8.6,9.6])for(const a of[-1,1])i.rod([a*1.2,e,o],[a*1.2,e+.55,o],.11,Ut,.11,8);i.rod([0,e,8.9],[0,e+1,8.9],.17,Ut,.17,10),i.rod([-.42,e+.75,8.9],[.42,e+.75,8.9],.06,Ut,.06,6),i.ring([0,e+.2,8.9],.5,.045,_n,[Math.PI/2,0,0]),i.box([1.6,e+2.65,3.6],[1.5,.55,3.3],Ze,.22),i.box([1.6,e+2.5,3.6],[1,.3,2.6],an,.05),i.rod([2.5,e+2.34,5.6],[2.5,e+4.4,5.6],.06,Zt,.05,6),i.rod([2.5,e+4.4,5.6],[1.6,e+4.4,4],.05,Zt,.05,6);for(const o of[-1,1]){const a=[];for(let l=-8;l<=10;l+=2){const c=o*(n(l)-.14);i.rod([c,e,l],[c,e+.95,l],.022,Dt,.022,5),a.push([c,e+.95,l])}i.wire(a,.024,Dt,14,!1,5),i.wire(a.map(l=>[l[0],l[1]-.45,l[2]]),.016,Dt,14,!1,4);for(const l of[-2.2,1.2,4.6])i.ring([o*(n(l)-.1),e+.9,l],.32,.07,Ze,[0,Math.PI/2,0])}Bd(i,n,1.25,-5,8,2.6,.2)}function sM(i){const t=Bn.navy,e=t.freeboardM;Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:0,w:.97,rake:4},{y:-2.4,w:.72,rake:9},{y:-t.draftM,w:0,rake:15}],finishes:[be,mi,mi],bow:32,stern:10,sternW:.85,sheer:1.6,deckFinish:br}),i.box([0,e+.9,-28],[3.6,1.8,4.2],be,.45),i.rod([0,e+1.5,-30],[0,e+1.9,-37.5],.17,be,.12),gi(i,[0,e+2.2,-10],[10.5,4.4,15],be,3.1,.9),gi(i,[0,e+5.8,-8.5],[7.5,2.8,8],be,1.7,.8);for(const s of[-1,1])i.box([s*5.4,e+5.4,-12],[1.2,1.1,2.6],be,.1);const n=Od(i,[0,e+7.2,-6],1.6,10,be,.12);Tr(i,[n[0],n[1]+.3,n[2]],4.5,be),i.sphere([0,e+9.4,-1],[1.6,1.3,1.6],Zt),i.rod([0,e+7.2,-2],[0,e+8.3,-2],.5,be,.5,8),i.box([0,e+2.4,4],[3.2,4.8,5.5],be,.3),i.box([0,e+4.9,4],[3.3,.4,5.6],Se,.1);for(const s of[-1,1])for(let r=0;r<2;r++)i.rod([s*2.2,e+.6,8+r*1.6],[s*3.6,e+2.4,2+r*1.6],.45,be,.45,8);gi(i,[0,e+2.3,16],[8.4,4.6,13],be,2.4,.6,!1,!0),i.box([0,e+.08,33.5],[11.2,.16,20],br),i.ring([0,e+.2,33.5],4.2,.08,Zt,[Math.PI/2,0,0]);for(const s of[-1,1]){for(let r=-20;r<=40;r+=10)i.sphere([s*5.2,e+.9,r],[.5,.45,.9],Zt);for(let r=-30;r<=42;r+=4)i.rod([s*5.8,e,r],[s*5.8,e+1.1,r],.03,be,.03,5)}}function rM(i){const t=Bn.carrier,e=41,n=t.freeboardM;Mi(i,{L:t.lengthM,B:e,lines:[{y:n-2.4,w:1.22},{y:13,w:1},{y:0,w:.98,rake:10},{y:-7,w:.72,rake:22},{y:-t.draftM,w:0,rake:36}],finishes:[be,be,mi,mi],bow:110,stern:30,sternW:.8,n:40,deckFinish:be}),i.box([0,n-1.2,0],[50,2.4,325],br);const s=8*(Math.PI/180),r=200;i.box([-2-r/2*Math.sin(s),n-1.25,45],[30,2.3,r],br,0,[0,s,0]);for(const c of[-1,1])i.box([c*24.6,n+.02,0],[.4,.04,318],Zt);gi(i,[18,n+4.5,15],[9,9,26],be,7.2,1),gi(i,[18,n+11.5,13],[8.5,5,15],be,3.6,1.1);for(const c of[-1,1])i.box([18+c*5.2,n+12.2,10],[1.5,1.2,4],be,.1);i.box([18,n+15.5,22],[4,5,5],be,.3);const o=Od(i,[18,n+14,14],2.6,18,be,.18);Tr(i,[o[0],o[1]+.4,o[2]],9,be),i.box([18,n+18,11],[5.5,.5,5.5],be,0,[0,.6,0]),i.sphere([18,n+16.5,25],[1.6,1.4,1.6],Zt);const a=(c,h)=>{const u=Math.cos(h),f=Math.sin(h),d=(v,g,p)=>[c[0]+v*u+p*f,c[1]+g,c[2]-v*f+p*u],m=[0,h,0];i.box(d(0,1.3,0),[1.6,1.5,16],be,.5,m),i.box(d(0,1.1,1.5),[11,.25,5],be,.08,m),i.box(d(0,1.2,6.5),[5.5,.2,2.4],be,.06,m);for(const v of[-1,1])i.box(d(v*.9,2.6,6),[.2,2.4,3],be,.04,[0,h,v*.3]);i.box(d(0,1.6,-5.5),[1.2,.5,2.2],Ge,.2,m)},l=[[-14,-140,.1],[-5,-142,-.1],[4,-144,.1],[13,-140,0],[12,50,.9],[12,66,.9],[12,82,.9],[-8,100,.3]];for(const[c,h,u]of l)a([c,n,h],u);for(const[c,h]of[[26,60],[26,-60],[-26,-30]])i.box([c,n-4,h],[4,3,14],be,.3)}function oM(i){const t=Bn.submarine,e=t.beamM/2,n=t.freeboardM-e;i.sphere([0,n,0],[e,e,t.lengthM/2],li),i.sphere([0,n,-8],[e*.97,e*.97,27],li),i.sphere([0,n,8],[e*.97,e*.97,27],li),i.box([0,t.freeboardM-.2,2],[1.8,.5,48],li,.1),i.box([0,t.freeboardM+2.4,-6],[2.4,5.6,9.5],li,.45),i.box([0,t.freeboardM+3.9,-7],[8.5,.32,2.2],li,.08),i.rod([.5,t.freeboardM+5.1,-8],[.5,t.freeboardM+8.5,-8],.12,Ut,.1,6),i.rod([-.5,t.freeboardM+5.1,-6.5],[-.5,t.freeboardM+7.8,-6.5],.14,Ut,.14,6),i.rod([0,t.freeboardM+5.1,-4.5],[0,t.freeboardM+7,-4.5],.1,Ut,.08,6),i.box([0,n+.6,34.5],[.45,5.6,4],li,.1),i.box([0,n-.3,34],[7.6,.32,3],li,.08),i.ring([0,n,37.2],1.3,.14,Is,[0,0,0]);for(let s=0;s<5;s++){const r=s/5*Math.PI*2;i.box([Math.cos(r)*.7,n+Math.sin(r)*.7,37.4],[.9,.08,.5],Is,.02,[0,0,r+.6])}}function aM(i){const t=Bn.container,e=t.freeboardM,n=Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:0,w:.98,rake:6},{y:-6,w:.8,rake:10},{y:-t.draftM,w:0,rake:14}],finishes:[nu,mi,mi],bow:55,stern:28,sternW:.7,sheer:2.2,n:32,deckFinish:br});i.sphere([0,-6,-104],[2.8,3,10],mi),i.box([0,e+1.4,-100],[n(-100)*1.9,1.4,12],nu,.1),i.box([0,e+.9,-19],[30,1.8,158],an);const s=12,r=2.44,o=2.59;let a=7;const l=()=>(a=a*1103515245+12345&2147483647,a/2147483647);for(let c=0;c<12;c++){const h=-92+c*12.9,u=4+Math.floor(l()*3);for(let f=0;f<s;f++){const d=(f-(s-1)/2)*r,m=Math.max(2,u-(l()<.25?1+Math.floor(l()*2):0));for(let v=0;v<m;v++)i.box([d,e+1.8+(v+.5)*o,h],[r-.08,o-.06,12.2],su[Math.floor(l()*su.length)])}}i.box([0,e+9,72],[26,18,14],Zt,.1);for(let c=0;c<6;c++)i.box([0,e+2.4+c*2.8,72],[26.1,.8,14.1],Ge);i.box([0,e+19.3,70],[33,2.6,4.5],Zt,.1),i.box([0,e+19.3,67.6],[32.6,1.1,.1],Ge),i.box([0,e+22,80],[4.5,8,6.5],an,.3),i.box([0,e+25.6,80],[4.6,1.2,6.6],Nd,.1),i.rod([0,e+20.6,71],[0,e+30,71],.15,Zt,.08),Tr(i,[0,e+27,71],5,Zt);for(const c of[-1,1])i.box([c*11.5,e+4,82],[2.6,2.4,7],Ze,.6);i.rod([0,e+2.8,-100],[0,e+16,-100],.2,Zt,.1)}function cM(i){const t=Bn.cruise,e=t.freeboardM;Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e,w:1},{y:6.5,w:1,rake:2},{y:5.4,w:1,rake:3},{y:0,w:.98,rake:10},{y:-5,w:.8,rake:16},{y:-t.draftM,w:0,rake:24}],finishes:[Zt,Ge,Zt,eu,eu],bow:70,stern:30,sternW:.75,sheer:2.8,n:32,deckFinish:Zt});const n=2.9,s=[30,30,30,30,29,28,26,22,18],r=[200,200,196,190,184,174,160,132,92],o=[8,8,9,10,11,13,15,18,14];for(let a=0;a<9;a++){const l=e+(a+.5)*n;i.box([0,l,o[a]],[s[a],n,r[a]],Zt,.08),i.box([0,l+.2,o[a]],[s[a]+.1,1.1,r[a]-8],Ge),i.box([0,l+.2,o[a]-r[a]/2],[s[a]-2,1.1,.1],Ge)}i.box([0,e+3*n,10],[33,.3,186],Zt);for(const a of[-1,1])for(let l=-60;l<=72;l+=12)i.box([a*16.6,e+3*n+1.5,l],[2.8,2.3,8.4],Ze,.6);i.box([0,e+6.5*n,-62],[36,2.6,5],Zt,.2),i.box([0,e+6.5*n,-64.6],[35.5,1.2,.1],Ge),i.rod([0,e+7*n,-60],[0,e+9*n+10,-58],.25,Zt,.1),Tr(i,[0,e+9*n+6,-59],5,Zt),i.box([0,e+9*n+4.5,52],[6.5,9,12],Zt,.6,[0,0,0]),i.box([0,e+9*n+8.3,52],[6.7,1.6,12.2],Nd,.1),i.box([0,e+9*n+9.3,50],[3,.8,7],Se,.2),i.box([0,e+9*n+.2,14],[8,.3,16],nM),i.box([0,e+9*n+.1,-22],[14,.2,40],Fs);for(const a of[-1,1])for(let l=-40;l<=0;l+=8)i.box([a*5,e+9*n+.5,l],[1.8,.5,.7],Zt,.1)}function lM(i){const t=Bn.pirate,e=26,n=t.freeboardM,s=Mi(i,{L:e,B:t.beamM,lines:[{y:n+.9,w:1},{y:n,w:1},{y:1.5,w:1,rake:.6},{y:1,w:1,rake:1},{y:.5,w:.99,rake:1.4},{y:0,w:.97,rake:1.8},{y:-1.4,w:.72,rake:3},{y:-t.draftM,w:0,rake:4}],finishes:[Yn,Yn,yo,Se,Yn,Se,Se],bow:9,stern:5,sternW:.7,sheer:1,deck:1,deckFinish:Fs});i.box([0,n+1.5,9.5],[6.6,3,7],Yn,.1),i.box([0,n+3.1,9.5],[6.9,.25,7.3],Fs),i.box([0,n+1.8,13.05],[5,.8,.1],Ge),i.box([0,n+.9,6],[6,1.2,.1],Ge);for(const a of[-1,1])i.box([a*2.9,n+3.9,13],[.35,.6,.35],za,.08);i.rod([0,n+1.2,-12.5],[0,n+2.6,-18],.16,Yn,.08),i.sphere([0,n+1,-13.3],[.42,.6,.5],za);const r=[[-7.5,15,[8.5,7]],[.5,17.5,[9,7.5,5.5]],[8.5,12.5,[6.5,5]]],o=[];for(const[a,l,c]of r){const h=a>6?n+3.2:n;i.rod([0,h,a],[0,h+l,a],.24,Yn,.1),i.box([0,h+l*.62,a],[1.4,.2,.9],Yn,.05),c.forEach((u,f)=>{const d=h+l*(.5+f*.2);i.rod([-u/2,d,a],[u/2,d,a],.1,Yn,.06),i.box([0,d-.35,a],[u*.92,.55,.6],Bc,.25)});for(const u of[-1,1])for(const f of[-1.2,0,1.2])i.rod([u*(s(a+f)-.1),n+.9,a+f],[u*.3,h+l*.85,a],.025,_n,.025,4);o.push([0,h+l,a])}i.rod(o[0],[0,n+2.6,-18],.03,_n,.03,4),i.rod(o[0],o[1],.03,_n,.03,4),i.rod(o[1],o[2],.03,_n,.03,4),i.rod(o[2],[0,n+3.3,13],.03,_n,.03,4);for(const a of[-1,1])for(const l of[-4,-1,2])i.rod([a*(s(l)-.6),n+.6,l],[a*(s(l)+.5),n+.7,l],.14,Ut,.12,6);i.box([0,.2,13.2],[.25,2.6,1.2],Yn,.05),i.sphere([0,n+4.6,12.5],[.3,.4,.3],za)}function hM(i){const t=Bn.yacht,e=t.freeboardM,n=33.5,s=Mi(i,{L:n,B:t.beamM,lines:[{y:e,w:1},{y:1.9,w:1,rake:.8},{y:1.3,w:1,rake:1.4},{y:0,w:.97,rake:2.6},{y:-1.1,w:.7,rake:4.5},{y:-t.draftM,w:0,rake:7}],finishes:[Ui,Ge,Ui,an,an],bow:12,stern:4,sternW:.85,sheer:.8,deckFinish:Fs});i.box([0,e+1.2,1.5],[6.2,2.4,17],Ui,.3);for(const r of[-1,1])i.box([r*3.12,e+1.5,1.5],[.1,.9,15],Ge);i.box([0,e+1.6,-7.2],[5.4,1,.1],Ge,0,[0,0,.5]),i.box([0,e+3.3,4.5],[4.8,1.8,9.5],Ui,.3),i.box([0,e+3.5,-.3],[4.2,.9,.1],Ge,0,[0,0,.4]);for(const r of[-1,1])i.rod([r*2.3,e+4.2,8],[r*1.6,e+6.4,7.4],.12,Ui,.1);i.box([0,e+6.4,7.4],[3.4,.25,.8],Ui,.1),i.sphere([0,e+6.9,7.4],[.5,.4,.5],Zt),i.rod([0,e+6.5,7],[0,e+8.2,7],.04,Dt,.03,5),i.box([0,e+4.4,1.2],[3.2,.35,2.6],Bc,.12),i.box([0,e+4.5,6.5],[1.2,.6,2.2],Bc,.1),i.box([0,e+.4,13.5],[2,.7,4.2],an,.3),i.box([0,1,n/2+.6],[5.6,.22,1.6],Fs,.05);for(const r of[-1,1])for(let o=-12;o<=10;o+=3)i.rod([r*(s(o)-.1),e,o],[r*(s(o)-.1),e+.95,o],.02,Dt,.02,5);i.box([0,e+.3,-13.5],[1.2,.6,1.4],Ui,.1)}function uM(i){const t=Bn.trawler,e=t.freeboardM,n=Mi(i,{L:t.lengthM,B:t.beamM,lines:[{y:e+.8,w:1},{y:e,w:1},{y:.45,w:1,rake:.4},{y:-.25,w:.97,rake:.8},{y:-1.6,w:.72,rake:2},{y:-t.draftM,w:0,rake:3.5}],finishes:[Ia,Ia,Ia,Se,mi],bow:7,stern:4,sternW:.75,sheer:.9,deck:1,deckFinish:Fs});gi(i,[0,e+1.25,-3.5],[3.6,2.5,4.5],Zt,1.7,.8),i.box([0,e+2.6,-3.5],[3.8,.15,4.7],Zt),i.box([0,e+2,-3.5],[3.4,1,.1],Ge,0,[0,0,0]),i.rod([0,e+2.6,-2.2],[0,e+9,-2.2],.1,Zt,.05);for(const s of[-1,1])i.rod([0,e+4.8,-2.2],[s*2.9,e+7.6,2.4],.07,Zt,.05),i.rod([s*2.9,e+7.6,2.4],[s*2.4,e+.9,6.5],.015,Dt,.015,4),i.rod([s*1.6,e,8.2],[s*1.1,e+3.2,7.8],.09,Ut,.09,6);i.rod([-1.1,e+3.2,7.8],[1.1,e+3.2,7.8],.09,Ut,.09,6),i.rod([-1.3,e+1,5.5],[1.3,e+1,5.5],.65,_n,.65,10);for(const s of[-1,1])i.box([s*1.45,e+.6,5.5],[.12,1.2,1.6],Ut,.02);i.box([0,e+.3,1.5],[1.6,.6,2.2],an,.1),i.box([0,e+1,-2.2],[1,.25,1.6],Ze,.1),Bd(i,n,e+.1,-4,7,2.2,.22),i.sphere([0,e+2.7,-5.2],[.2,.2,.2],kd)}const dM={police:iM,navy:sM,carrier:rM,submarine:oM,container:aM,cruise:cM,pirate:lM,yacht:hM,trawler:uM},ru=new Map;function fM(i){let t=ru.get(i);if(t)return t;if(i==="zodiac")t=yd(5);else{const e=new Ln;dM[i](e),t=e.finish(),t.computeBoundingSphere()}return ru.set(i,t),t}const er=.514444,pM=2200,mM=700,gM=520;function dr(i,t,e,n){return Math.atan2(e-i,-(n-t))}function vM(i){return i-Math.round(i/(2*Math.PI))*2*Math.PI}function xM(i,t,e,n){const s=vM(t-i),r=Math.max(-e*n,Math.min(e*n,s));return i+r}function ou(i,t,e){const n=i.length;if(n<2)return i.map(r=>({...r}));const s=[];for(let r=0;r<n;r++){const o=i[Math.max(0,r-1)],a=i[Math.min(n-1,r+1)];let l=a.x-o.x,c=a.z-o.z;const h=Math.hypot(l,c)||1;l/=h,c/=h;const u=c,f=-l,d=i[r],m=Math.max(150,t*.5),v=e(d.x+u*m,d.z+f*m)>=e(d.x-u*m,d.z-f*m)?1:-1;s.push({x:d.x+u*v*t,z:d.z+f*v*t})}return s}function au(i,t){if(i.length<3)return i.map(n=>({...n}));const e=[{...i[0]}];for(let n=1;n<i.length-1;n++){const s=e[e.length-1];Math.hypot(i[n].x-s.x,i[n].z-s.z)>=t&&e.push({...i[n]})}return e.push({...i[i.length-1]}),e}function _M(i,t,e){const n=Object.entries(i.legs),s=[],r=[],o=[],a=[["yacht","pirate","trawler","police","yacht","zodiac","pirate"],["police","yacht","trawler","zodiac","yacht"]],l=[["container","cruise","navy","carrier","submarine","container"],["container","navy","cruise"]];n.forEach(([h,u],f)=>{const d=au(u.map(([_,w])=>({x:_,z:w})),120),m={key:`inshore-${f}`,points:d,mode:"shuttle",waitIndex:0},v={key:`offshore-${f}`,points:ou(d,900,t),mode:"shuttle",waitIndex:0};s.push(m,v),r.push({lane:m.key,kinds:a[f%a.length]}),r.push({lane:v.key,kinds:l[f%l.length]});const g=ou(d,1300,t),p=Math.floor(d.length*.35),y=Math.max(1,d.length-3),M=_=>dr(d[Math.max(0,_-1)].x,d[Math.max(0,_-1)].z,d[_].x,d[_].z);f===0?(o.push({kind:"cruise",x:g[p].x,z:g[p].z,heading:M(p)+.4}),o.push({kind:"yacht",x:g[p].x+260,z:g[p].z-140,heading:M(p)-.3}),o.push({kind:"container",x:g[y].x,z:g[y].z,heading:M(y)+.2}),o.push({kind:"navy",x:g[y].x-420,z:g[y].z+160,heading:M(y)-.5})):(o.push({kind:"yacht",x:g[p].x,z:g[p].z,heading:M(p)}),o.push({kind:"trawler",x:g[p].x+180,z:g[p].z+90,heading:M(p)+.6}),o.push({kind:"yacht",x:g[y].x,z:g[y].z,heading:M(y)+.9}))});const c=i.harbour_exit.map(([h,u])=>({x:h,z:u}));if(c.length>2){let h=0,u=1/0;for(let p=0;p<c.length;p++){const y=Math.hypot(c[p].x-e.x,c[p].z-e.z);y<u&&(u=y,h=p)}let f=h,d=0;for(;f>1&&d<150;)d+=Math.hypot(c[f].x-c[f-1].x,c[f].z-c[f-1].z),f--;const m=au(c,25);let v=0,g=1/0;for(let p=0;p<m.length;p++){const y=Math.hypot(m[p].x-c[f].x,m[p].z-c[f].z);y<g&&(g=y,v=p)}s.push({key:"port",points:m,mode:"port",waitIndex:Math.max(1,v)}),r.push({lane:"port",kinds:["trawler","police","zodiac"]})}return{lanes:s,fleet:r,anchored:o}}class MM{group=new Ae;ships=[];material;random;nextId=1;constructor(t,e){this.material=t;let n=e>>>0||1;this.random=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)%1e5/1e5)}make(t,e,n,s){const r=Bn[t],o=new Kt(fM(t),this.material);o.frustumCulled=!0,this.group.add(o);const a={id:this.nextId++,kind:t,spec:r,mesh:o,x:e,z:n,heading:s,speed:0,y:0,pitch:0,roll:0,lane:null,next:0,dir:1,state:"sail",until:0,goal:null,arrived:!1,anchorHeading:s,phase:this.random()*6.283,lastSpray:0,capsules:[]};return o.position.set(e,0,n),o.rotation.y=-s,this.ships.push(a),a}populate(t,e){for(const n of t.fleet){const s=t.lanes.find(o=>o.key===n.lane);if(!s||s.points.length<2)continue;const r=s.points.length;n.kinds.forEach((o,a)=>{if(s.mode==="port"){const y=s.points[r-1],M=this.make(o,y.x,y.z,dr(y.x,y.z,s.points[r-2].x,s.points[r-2].z));M.lane=s,M.dir=-1,M.next=r-2,M.state="away",M.until=e+20+a*110+this.random()*40,M.mesh.visible=!1,M.speed=0;return}const l=(a+.5)/n.kinds.length*(r-1),c=Math.floor(l),h=l-c,u=s.points[c],f=s.points[Math.min(r-1,c+1)],d=a%2===0?1:-1,m=u.x+(f.x-u.x)*h,v=u.z+(f.z-u.z)*h,g=d>0?Math.min(r-1,c+1):c,p=this.make(o,m,v,dr(m,v,s.points[g].x,s.points[g].z));p.lane=s,p.dir=d,p.next=g,p.speed=p.spec.cruiseKn*er})}for(const n of t.anchored){const s=this.make(n.kind,n.x,n.z,n.heading);s.state="anchored",s.anchorHeading=n.heading}}summon(t,e,n,s){const r=this.make(t,e,n,s);return r.state="goal",r}order(t,e,n,s){t.goal={x:e,z:n,speedMs:s*er},t.arrived=!1,t.state="goal"}dismiss(t){const e=this.ships.indexOf(t);e>=0&&this.ships.splice(e,1),this.group.remove(t.mesh)}solids(t){t.length=0;for(const e of this.ships)for(const n of e.capsules)t.push(n);return t}touching(t,e,n){for(const s of this.ships)for(const r of s.capsules){const o=r.bx-r.ax,a=r.bz-r.az,l=o*o+a*a||1,c=Math.max(0,Math.min(1,((t-r.ax)*o+(e-r.az)*a)/l));if(Math.hypot(t-(r.ax+o*c),e-(r.az+a*c))-r.r<n)return s}return null}blips(t){t.length=0;for(const e of this.ships)!e.mesh.visible&&e.state==="away"||t.push({x:e.x,z:e.z,heading:e.heading,colour:e.spec.blip,big:e.spec.lengthM>100});return t}update(t,e,n,s,r,o,a,l){for(const c of this.ships){const h=c.spec,u=h.lengthM;let f=null,d=0;if(c.state==="goal"&&c.goal){const y=Math.hypot(c.goal.x-c.x,c.goal.z-c.z),M=Math.max(6,u*.2);y<M?(c.arrived=!0,d=0):(f=c.goal,d=Math.min(c.goal.speedMs,Math.max(1.5,(y-M)/5)))}else if(c.state==="anchored")c.heading=c.anchorHeading+.12*Math.sin(t*.04+c.phase);else if(c.state==="wait"||c.state==="away")t>=c.until&&(c.state==="wait"?(c.dir=1,c.next=Math.min(c.lane.points.length-1,c.next+1)):(c.dir=-1,c.next=c.lane.points.length-2,c.mesh.visible=!0),c.state="sail");else if(c.lane){const y=c.lane,M=y.points.length;f=y.points[c.next],d=h.cruiseKn*er;const _=Math.max(30,u*.6);Math.hypot(f.x-c.x,f.z-c.z)<_&&(y.mode==="port"?c.dir<0&&c.next<=y.waitIndex?(c.state="wait",c.until=t+45+this.random()*60,f=null):c.dir>0&&c.next>=M-1?(c.state="away",c.until=t+60+this.random()*120,c.mesh.visible=!1,c.speed=0,f=null):c.next+=c.dir:(c.next+=c.dir,(c.next>=M||c.next<0)&&(c.dir=c.dir>0?-1:1,c.next+=2*c.dir))),y.mode==="port"&&(d=Math.min(d,5*er))}if(f){const y=dr(c.x,c.z,f.x,f.z),M=h.turnRadS*Math.max(.35,Math.min(1,c.speed/(h.cruiseKn*er)));c.heading=xM(c.heading,y,M,e)}const m=u<40?.8:u<120?.25:.08;c.speed+=Math.max(-m*e*2,Math.min(m*e,d-c.speed)),c.speed<0&&(c.speed=0),c.x+=Math.sin(c.heading)*c.speed*e,c.z-=Math.cos(c.heading)*c.speed*e;const v=Math.hypot(c.x-s,c.z-r),g=Math.hypot(c.x-o,c.z-a),p=v<pM&&c.state!=="away";if(c.mesh.visible=p,p){const y=Math.sin(c.heading),M=Math.cos(c.heading),_=u*.4,w=h.beamM*.4,E=n.height(c.x+y*_,c.z-M*_),T=n.height(c.x-y*_,c.z+M*_),R=n.height(c.x+M*w,c.z+y*w),x=n.height(c.x-M*w,c.z-y*w),b=Math.max(.12,Math.min(1,50/u));if(c.y=(E+T+R+x)/4*b+n.height(c.x,c.z)*(1-b)*.5,c.pitch=Math.atan2(E-T,2*_)*b,c.roll=Math.atan2(R-x,2*w)*b,c.mesh.position.set(c.x,c.y,c.z),c.mesh.rotation.set(c.pitch,-c.heading,c.roll,"YXZ"),l&&c.speed>2.5&&g<gM&&t-c.lastSpray>.3){c.lastSpray=t;const C=c.x+y*u*.47,D=c.z-M*u*.47;l.splash(C,D,E,t,Math.min(3,.35+c.speed/7),Math.min(5,.6+h.beamM*.25))}}if(g<mM&&c.state!=="away"){const y=Math.max(1,Math.ceil(u/30)),M=Math.sin(c.heading),_=Math.cos(c.heading),w=h.beamM/2+.6;if(c.capsules.length!==y){c.capsules.length=0;for(let E=0;E<y;E++)c.capsules.push({ax:0,az:0,bx:0,bz:0,r:w})}for(let E=0;E<y;E++){const T=-u/2+E/y*u+w*.5,R=-u/2+(E+1)/y*u-w*.5,x=c.capsules[E];x.ax=c.x+M*T,x.az=c.z-_*T,x.bx=c.x+M*R,x.bz=c.z-_*R,x.r=w}}else c.capsules.length=0}}}const In=6,yM=[.78,.76,.6];function bM(i,t){return-4*t*i*(1-i)}class wM{mesh;segments;positions;normals;radius;constructor(t,e=22,n=.075){this.segments=e,this.radius=n;const r=(e+1)*In;this.positions=new Float32Array(r*3),this.normals=new Float32Array(r*3);const o=new Float32Array(r*3),a=new Float32Array(r*3);for(let h=0;h<r;h++)o.set(yM,h*3),a.set([.9,0,0],h*3);const l=[];for(let h=0;h<e;h++)for(let u=0;u<In;u++){const f=h*In+u,d=h*In+(u+1)%In,m=f+In,v=d+In;l.push(f,m,d,d,m,v)}const c=new Re;c.setAttribute("position",new Te(this.positions,3)),c.setAttribute("normal",new Te(this.normals,3)),c.setAttribute("albedo",new Te(o,3)),c.setAttribute("surface",new Te(a,3)),c.setIndex(l),this.mesh=new Kt(c,t),this.mesh.frustumCulled=!1,this.mesh.visible=!1}hide(){this.mesh.visible=!1}set(t,e,n,s,r,o,a){const l=s-t,c=r-e,h=o-n,u=Math.hypot(l,h)||1,f=-h/u,d=l/u,m=this.positions,v=this.normals,g=this.radius;for(let y=0;y<=this.segments;y++){const M=y/this.segments,_=t+l*M,w=e+c*M+bM(M,a),E=n+h*M;for(let T=0;T<In;T++){const R=T/In*Math.PI*2,x=Math.cos(R)*f,b=Math.sin(R),C=Math.cos(R)*d,D=(y*In+T)*3;m[D]=_+x*g,m[D+1]=w+b*g,m[D+2]=E+C*g,v[D]=x,v[D+1]=b,v[D+2]=C}}const p=this.mesh.geometry;p.getAttribute("position").needsUpdate=!0,p.getAttribute("normal").needsUpdate=!0,this.mesh.visible=!0}}const ho=[1911370,.8,.02],SM=[15229978,.7,.02],cu=[12159590,.75,.02],EM=[15790314,.7,.02],lu=[1382428,.6,.05];function Ua(i,t){const e=new Ln;i(e);const n=e.finish();return n.computeBoundingSphere(),new Kt(n,t)}class hu{group=new Ae;armL;armR;legL;legR;body;pose="stand";jump=null;phase=Math.random()*6.283;constructor(t){this.body=Ua(o=>{o.box([0,.8366+1.78*.2,0],[.4,1.78*.4,.24],ho,.03),o.box([0,.8366+1.78*.22,0],[.44,1.78*.3,.3],SM,.04),o.box([0,.8366+1.78*.46,0],[.5,.1,.22],ho,.02),o.sphere([0,.8366+1.78*.47+.19,0],[.11,.13,.12],cu),o.box([0,.8366+1.78*.47+.3,.01],[.26,.07,.27],EM,.02),o.box([0,.8366+1.78*.47+.27,-.14],[.24,.02,.1],lu)},t);const s=o=>Ua(a=>{a.box([0,-1.78*.17,0],[.1,1.78*.34,.1],ho,.02),a.sphere([0,-1.78*.36,0],[.055,.06,.055],cu)},t),r=()=>Ua(o=>{o.box([0,-.8366*.5,0],[.14,.8366,.15],ho,.02),o.box([0,-.8366+.05,.03],[.14,.1,.24],lu,.02)},t);this.armL=s(),this.armR=s(),this.legL=r(),this.legR=r(),this.armL.position.set(-.3,.8366+1.78*.44,0),this.armR.position.set(.3,.8366+1.78*.44,0),this.legL.position.set(-.1,.8366,0),this.legR.position.set(.1,.8366,0),this.group.add(this.body,this.armL,this.armR,this.legL,this.legR)}place(t,e,n,s){this.group.position.set(t,e,n),this.group.rotation.set(0,-s,0)}leap(t,e,n,s,r=2){const o=this.group.position;this.jump={ax:o.x,ay:o.y,az:o.z,bx:e,by:n,bz:s,t0:t,dur:r},this.pose="jump",this.group.rotation.y=-Math.atan2(e-o.x,-(s-o.z))}get jumping(){return this.jump!==null}update(t){const e=this.jump;if(e){const s=Math.min(1,(t-e.t0)/e.dur),r=Math.sin(s*Math.PI)*1.6;this.group.position.set(e.ax+(e.bx-e.ax)*s,e.ay+(e.by-e.ay)*s+r,e.az+(e.bz-e.az)*s),this.armL.rotation.set(-2.6,0,.5),this.armR.rotation.set(-2.6,0,-.5),this.legL.rotation.x=-.9,this.legR.rotation.x=-.5,s>=1&&(this.jump=null,this.pose="stand");return}const n=t*4.2+this.phase;switch(this.pose){case"haul":{const s=Math.sin(n);this.armL.rotation.set(-1.3+.5*s,0,.15),this.armR.rotation.set(-1.3-.5*s,0,-.15),this.legL.rotation.x=.35,this.legR.rotation.x=-.35,this.body.rotation.x=.18+.08*s;break}case"work":{const s=Math.sin(n*1.6);this.body.rotation.x=.55,this.armL.rotation.set(-1.9+.3*s,0,.3),this.armR.rotation.set(-1.9-.3*s,0,-.3),this.legL.rotation.x=.5,this.legR.rotation.x=.5;break}default:{const s=Math.sin(t*.9+this.phase)*.05;this.body.rotation.x=s,this.armL.rotation.set(.1+s,0,.12),this.armR.rotation.set(-.6,0,-.12),this.legL.rotation.x=0,this.legR.rotation.x=0}}}}const kn={distressS:20,spawnM:520,approachKn:26,towKn:6.5,standOffM:16,towLineM:22,lineS:9,releaseS:7,freeDepthM:4,freeClearM:70,fuelGiftFrac:.25,shallowZodiacM:0},Hd=()=>({phase:"off",t:0,zodiac:!1,dry:!1});function TM(i,t,e){const n=i.t+t;switch(i.phase){case"off":return i;case"approach":return e?{...i,phase:"line",t:0}:{...i,t:n};case"line":return n>=kn.lineS?{...i,phase:"tow",t:0}:{...i,t:n};case"tow":return e?{...i,phase:"release",t:0}:{...i,t:n};case"release":return n>=kn.releaseS?{...i,phase:"leave",t:0}:{...i,t:n};case"leave":return e?Hd():{...i,t:n}}}function uu(i,t){return i==="tow"?!0:i==="line"?t>=2:i==="release"?t<5:!1}function AM(i,t,e,n,s,r=1500){let o=i,a=t;for(let l=20;l<=r;l+=20)if(o=i+e[0]*l,a=t+e[1]*l,n(o,a)>=kn.freeDepthM&&s(o,a)>=kn.freeClearM)return[o,a];return[o,a]}class RM{state=Hd();group=new Ae;launch=null;free=[0,0];traffic;scene;rope;hauler;runner;bow=new L;stand=new L;post=new L;deck=new L;clock=0;constructor(t,e,n){this.traffic=t,this.scene=e,this.rope=new wM(n),this.hauler=new hu(n),this.runner=new hu(n),this.group.add(this.rope.mesh,this.hauler.group,this.runner.group),this.group.visible=!1}get active(){return this.state.phase!=="off"}call(t,e,n){if(this.active)return;const s=this.scene.seaward(t,e);this.free=AM(t,e,s,this.scene.depthAt,this.scene.clearAt);const r=this.scene.depthAt(t,e)<kn.shallowZodiacM,o=t+s[0]*kn.spawnM,a=e+s[1]*kn.spawnM;this.launch=this.traffic.summon(r?"zodiac":"police",o,a,dr(o,a,t,e)),this.state={phase:"approach",t:0,zodiac:r,dry:n},this.group.visible=!0,this.rope.hide()}skip(){!this.active||this.state.phase==="release"||this.state.phase==="leave"||(this.state={...this.state,phase:"release",t:0},this.launch&&(this.launch.x=this.free[0],this.launch.z=this.free[1],this.launch.speed=0))}onLaunch(t,e,n,s){return this.launch.mesh.localToWorld(t.set(e,n,s))}update(t,e,n,s){const r=this.state,o=this.launch;if(r.phase==="off"||!o)return{hold:null,text:"",launch:null};this.clock+=t;const a=this.clock,l=kn;let c=!1,h=null,u="";const f=this.scene.seaward(e,n),d=o.spec.lengthM,m=o.spec.freeboardM;switch(r.phase){case"approach":{const w=e+f[0]*l.standOffM,E=n+f[1]*l.standOffM;this.traffic.order(o,w,E,l.approachKn),c=o.arrived;const T=Math.hypot(o.x-e,o.z-n);u=`${o.spec.name} in arrivo · ${Math.round(T)} m`;break}case"line":o.goal=null,o.speed=0,u=r.t<2?"Un agente salta a bordo":r.t<7?"Fissa la cima a prua":"Cima fissata · va in tensione";break;case"tow":{this.traffic.order(o,this.free[0],this.free[1],l.towKn),c=o.arrived;const w=Math.sin(o.heading),E=Math.cos(o.heading),T=d*.5+l.towLineM;h={x:o.x-w*T,z:o.z+E*T,heading:o.heading,speed:o.speed};const R=Math.hypot(this.free[0]-e,this.free[1]-n);u=`A rimorchio · ${Math.round(R)} m alle acque libere`;break}case"release":o.goal=null,o.speed=0,u=r.t<5?"Mollano la cima":r.dry?`Libero · ti hanno dato il ${Math.round(l.fuelGiftFrac*100)}% del pieno`:"Libero · puoi ripartire";break;case"leave":{const w=o.x+f[0]*900,E=o.z+f[1]*900;o.goal||this.traffic.order(o,w,E,l.approachKn),c=o.arrived||Math.hypot(o.x-e,o.z-n)>800,u="";break}}const v=this.scene.bow(this.bow),g=this.scene.foredeck(this.stand);o.mesh.updateMatrixWorld();const p=this.onLaunch(this.post,0,m+.7,d*.5-1.2);this.onLaunch(this.deck,-.9,m,d*.5-3.2),this.hauler.place(this.deck.x,this.deck.y,this.deck.z,o.heading+Math.PI),this.hauler.pose=uu(r.phase,r.t)&&r.phase!=="release"?"haul":"stand",this.hauler.update(a);const y=(r.phase==="line"||r.phase==="release")&&r.t<2,M=r.phase==="line"&&r.t>=7||r.phase==="release"&&r.t>=5,_=r.phase==="line"&&r.t>=2&&r.t<7||r.phase==="release"&&r.t>=2&&r.t<5;if(y&&!this.runner.jumping&&r.t<.5?this.runner.leap(a,g.x,g.y,g.z,2):M&&!this.runner.jumping&&this.runner.pose!=="stand"?(this.onLaunch(this.deck,.9,m,d*.5-2.4),this.runner.leap(a,this.deck.x,this.deck.y,this.deck.z,2)):this.runner.jumping||(_?(this.runner.place(g.x,g.y,g.z,s),this.runner.pose="work"):(r.phase==="approach"||r.phase==="leave"||r.phase==="line"&&r.t<2||r.phase==="tow"||r.phase==="release"&&r.t>=7)&&(this.onLaunch(this.deck,.9,m,d*.5-2.4),this.runner.place(this.deck.x,this.deck.y,this.deck.z,o.heading+Math.PI),this.runner.pose="stand")),this.runner.update(a),uu(r.phase,r.t)){const w=r.phase==="tow"?.35:1.6;this.rope.set(p.x,p.y,p.z,v.x,v.y,v.z,w)}else this.rope.hide();return this.state=TM(r,t,c),this.state.phase==="off"&&(this.traffic.dismiss(o),this.launch=null,this.group.visible=!1,this.rope.hide()),{hold:h,text:u,launch:o}}}const or={minDepthM:30,rollEveryS:40,chance:.22,minGapS:240,warnS:5,slowKn:3,fastKn:9,escapeFastS:18,escapeM:380,biteEveryS:7,biteDamage:.34,grabHoldS:6,eatS:10,respawnS:3,sharkSpeedMs:7.5,krakenSpeedMs:3.2,ringM:16},Hc=()=>({phase:"off",kind:"megalodon",t:0,slowS:0,fastS:0,bites:0});function CM(i,t,e){const n=i.t+t;switch(i.phase){case"off":return i;case"hunt":{const s=e.slow?i.slowS+t:0,r=e.fast?i.fastS+t:0;return e.far||r>=or.escapeFastS?{...i,phase:"off",t:0,slowS:0,fastS:0}:(i.kind==="kraken"?s>=or.grabHoldS:e.damage>=1)?{...i,phase:"eat",t:0,slowS:s,fastS:r}:{...i,t:n,slowS:s,fastS:r}}case"eat":return n>=or.eatS?{...i,phase:"respawn",t:0}:{...i,t:n};case"respawn":return n>=or.respawnS?Hc():{...i,t:n}}}const PM={megalodon:"Megalodonte",kraken:"Piovra gigante"},Fa=[5909818,.55,.05],LM=[13209487,.6,.03],DM=[15913546,.3,.1,3],IM=9,Na=8,zM=.514444;class UM{group=new Ae;state=Hc();material;random;nextRoll=60;lastEnd=-1e9;clock=0;shark=null;sx=0;sz=0;sHeading=0;circle=0;charge=-1;lastBite=-1e9;kraken=null;mantle=null;tentacles=[];kx=0;kz=0;constructor(t,e){this.material=t;let n=e>>>0||3;this.random=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)%1e5/1e5)}get active(){return this.state.phase!=="off"}buildKraken(){const t=new Ae,e=new Ln;e.sphere([0,0,0],[5.2,4.2,5.6],Fa),e.sphere([0,2.6,-1.5],[3.4,2.4,3.2],Fa);for(const s of[-1,1])e.sphere([s*2.4,1.2,-3.8],[.9,.9,.7],DM),e.sphere([s*2.4,1.2,-4.45],[.35,.5,.2],[1052688,.3,.1]);const n=e.finish();n.computeBoundingSphere(),this.mantle=new Kt(n,this.material),t.add(this.mantle);for(let s=0;s<Na;s++){const r=new Ae,o=s/Na*Math.PI*2;r.position.set(Math.cos(o)*4.2,-.8,Math.sin(o)*4.2);let a=r;const l=[],c=[];for(let h=0;h<IM;h++){const u=2.4-h*.16,f=.95-h*.09,d=.85-h*.09,m=new Ln;m.rod([0,0,0],[0,u,0],Math.max(.12,f),Fa,Math.max(.1,d),10);for(let M=0;M<3;M++)m.sphere([0,u*(.2+.3*M),-Math.max(.1,f)*.95],[.16,.12,.16],LM);const v=m.finish();v.computeBoundingSphere();const g=new Kt(v,this.material),p=new Ae;p.add(g),a.add(p);const y=new Ae;y.position.set(0,u,0),p.add(y),a=y,l.push(p),c.push(g)}t.add(r),this.tentacles.push({root:r,joints:l,angle:o})}t.visible=!1,this.group.add(t),this.kraken=t}start(t,e,n,s){if(this.active)return;this.state={phase:"hunt",kind:t,t:0,slowS:0,fastS:0,bites:0};const r=Math.sin(s),o=Math.cos(s);t==="megalodon"?(this.shark||(this.shark=new Kt(Fd("megalodon"),this.material),this.group.add(this.shark)),this.shark.visible=!0,this.circle=Math.PI,this.sx=e-r*120,this.sz=n+o*120,this.charge=-1,this.lastBite=-1e9):(this.kraken||this.buildKraken(),this.kraken.visible=!0,this.kx=e+r*60,this.kz=n-o*60)}end(){this.shark&&(this.shark.visible=!1),this.kraken&&(this.kraken.visible=!1),this.lastEnd=this.clock,this.state=Hc()}update(t,e,n,s,r,o,a,l,c,h,u){this.clock=t;const f=or,d={warn:!1,text:"",bite:0,shake:0,fade:0,sinkM:0,capsizeRad:0,held:!1,respawn:!1,rumble:0,sub:0},m=this.state;if(m.phase==="off")return u&&t>this.nextRoll&&(this.nextRoll=t+f.rollEveryS,l>=f.minDepthM&&t-this.lastEnd>f.minGapS&&this.random()<f.chance&&this.start(this.random()<.6?"megalodon":"kraken",n,s,r)),d;const v=Math.abs(o)/zM,g=c.height(n,s);let p=0;if(m.kind==="megalodon"&&this.shark){const E=this.shark,T=17;if(m.phase==="hunt"){const R=45-27*Math.min(1,m.slowS/6),x=f.sharkSpeedMs/R;this.circle+=x*e;const b=n+Math.cos(this.circle)*R,C=s+Math.sin(this.circle)*R,D=Math.atan2(-Math.sin(this.circle),Math.cos(this.circle));let U=g-T*.1+Math.sin(t*.9)*.25,O=0;if(this.charge<0&&v<f.slowKn&&m.slowS>2&&t-this.lastBite>f.biteEveryS&&(this.charge=t),this.charge>=0){const H=Math.min(1,(t-this.charge)/2.2),V=this.sx,W=this.sz;this.sx=V+(n-V)*Math.min(1,H*1.15),this.sz=W+(s-W)*Math.min(1,H*1.15),this.sHeading=Math.atan2(n-V,-(s-W)),U=g-T*.1+Math.sin(H*Math.PI)*4.5,O=-.6*Math.sin(H*Math.PI),H>=1&&(this.charge=-1,this.lastBite=t,p=f.biteDamage,this.state={...this.state,bites:m.bites+1},d.shake=1,h&&h.splash(n,s,g,t,5,7),this.sx=b,this.sz=C)}else this.sx+=(b-this.sx)*Math.min(1,e*2),this.sz+=(C-this.sz)*Math.min(1,e*2),this.sHeading=D;E.position.set(this.sx,U,this.sz),E.rotation.set(O,-this.sHeading,Math.sin(t*1.3)*.1,"YXZ"),d.rumble=.3,d.sub=.2+.5*Math.min(1,m.slowS/6)}else if(m.phase==="eat"){const R=m.t/f.eatS,x=Math.sin(Math.min(1,R*2.5)*Math.PI*.5);this.sx=n,this.sz=s,E.position.set(n,g-6+x*7-R*4,s),E.rotation.set(-1.1*x+R*.6,-r+Math.sin(t*2.1)*.5,Math.sin(t*3.7)*.4*x,"YXZ"),h&&Math.floor(t*3)!==Math.floor((t-e)*3)&&R<.7&&h.splash(n,s,g,t,4,8),d.held=!0,d.shake=.8*(1-R),d.capsizeRad=1.3*Math.min(1,R*1.6),d.sinkM=8*Math.max(0,(R-.3)/.7),d.fade=Math.max(0,(R-.7)/.3),d.rumble=1,d.sub=1}}else if(m.kind==="kraken"&&this.kraken){const E=this.kraken;if(m.phase==="hunt"){const C=n-this.kx,D=s-this.kz,U=Math.hypot(C,D)||1,O=Math.min(U,f.krakenSpeedMs*e);this.kx+=C/U*O,this.kz+=D/U*O,d.rumble=.4,d.sub=.3+.6*Math.min(1,m.slowS/f.grabHoldS)}else if(m.phase==="eat"){this.kx+=(n-this.kx)*Math.min(1,e*1.5),this.kz+=(s-this.kz)*Math.min(1,e*1.5);const C=m.t/f.eatS;d.held=!0,d.shake=.6,d.capsizeRad=.9*Math.min(1,C*2),d.sinkM=9*Math.max(0,(C-.25)/.75),d.fade=Math.max(0,(C-.7)/.3),d.rumble=1,d.sub=1}const T=Math.hypot(n-this.kx,s-this.kz)<f.ringM+4,R=c.height(this.kx,this.kz);E.position.set(this.kx,R-2.2+Math.sin(t*.5)*.3,this.kz),E.rotation.y=-Math.atan2(n-this.kx,-(s-this.kz));const x=m.phase==="eat"?Math.min(1,m.t/3):.25*Math.min(1,m.slowS/f.grabHoldS)*(T?1:.3),b=f.ringM*(1-.8*x);for(let C=0;C<this.tentacles.length;C++){const D=this.tentacles[C],U=D.angle+Math.sin(t*.3+C)*.15;D.root.position.set(Math.cos(U)*4.2,-.8,Math.sin(U)*4.2),D.root.rotation.set(0,-U+Math.PI/2,0);const O=Math.atan2(b-4.2,6);for(let H=0;H<D.joints.length;H++){const V=H/(D.joints.length-1),W=Math.sin(t*1.7+C*1.3+H*.8)*.12+Math.sin(t*.7+H*.5)*.08,G=H===0?-O:V<.45?.22:.3+.55*x;D.joints[H].rotation.set(G+W,0,Math.cos(t*1.1+C+H)*.06)}}if(h&&m.phase==="hunt"&&Math.floor(t*2)!==Math.floor((t-e)*2)){const C=Math.floor(this.random()*Na),D=this.tentacles[C].angle;h.splash(this.kx+Math.cos(D)*b*.8,this.kz+Math.sin(D)*b*.8,R,t,1.2,2)}}const y=Math.hypot(n-(m.kind==="megalodon"?this.sx:this.kx),s-(m.kind==="megalodon"?this.sz:this.kz)),M=m.kind==="kraken"?y<f.ringM+4:!0,_=CM(this.state,e,{slow:v<f.slowKn&&M,fast:v>f.fastKn,far:y>f.escapeM,damage:Math.min(1,a+p)});if(d.bite=p,_.phase==="off"&&m.phase==="hunt")return this.end(),d.text=m.kind==="megalodon"?"Sei sfuggito al megalodonte":"Sei sfuggito alla piovra gigante",d;_.phase==="respawn"&&m.phase==="eat"&&(d.respawn=!0),_.phase==="respawn"&&(d.fade=1-_.t/f.respawnS),_.phase==="off"?this.end():this.state=_;const w=PM[m.kind];if(_.phase==="hunt"){d.warn=_.t<f.warnS;const E=Math.max(0,f.escapeFastS-_.fastS);d.text=`PERICOLO · ${w} · ${Math.round(y)} m · supera ${f.fastKn} kn per ${Math.ceil(E)} s o allontanati di ${f.escapeM} m`+(m.kind==="megalodon"?` · morsi ${_.bites}/3`:_.slowS>0?` · presa tra ${Math.ceil(f.grabHoldS-_.slowS)} s`:"")}else _.phase==="eat"&&(d.text=m.kind==="megalodon"?"Il megalodonte ha azzannato lo scafo":"Avvolti e trascinati a fondo");return d}}const uo=.2;class FM{scale=.01;cx=0;cz=0;w=1;h=1;minScale=.001;box;outer;constructor(t,e){this.box=t,this.outer=e}x(t){return this.w/2+(t-this.cx)*this.scale}y(t){return this.h/2+(t-this.cz)*this.scale}resize(t,e){this.w=Math.max(1,t),this.h=Math.max(1,e);const[n,s,r,o]=this.box,[a,l,c,h]=this.outer;this.minScale=Math.max(.9*Math.min(this.w/(r-n),this.h/(o-s)),this.w/(c-a),this.h/(h-l)),this.scale=vs(this.scale,this.minScale,uo),this.keepInside()}fit([t,e,n,s],r){const o=Math.max(1,this.w-r.left-r.right),a=Math.max(1,this.h-r.top-r.bottom);this.scale=vs(Math.min(o/Math.max(1,n-t),a/Math.max(1,s-e)),this.minScale,uo),this.cx=(t+n)/2+(r.right-r.left)/2/this.scale,this.cz=(e+s)/2+(r.bottom-r.top)/2/this.scale,this.keepInside()}centre(t,e,n=this.scale){this.scale=vs(n,this.minScale,uo),this.cx=t,this.cz=e,this.keepInside()}pan(t,e){this.cx-=t/this.scale,this.cz-=e/this.scale,this.keepInside()}zoom(t,e,n){const s=this.scale;this.scale=vs(s*n,this.minScale,uo),this.cx+=(t-this.w/2)*(1/s-1/this.scale),this.cz+=(e-this.h/2)*(1/s-1/this.scale),this.keepInside()}keepInside(){const[t,e,n,s]=this.outer,r=this.w/2/this.scale,o=this.h/2/this.scale;this.cx=vs(this.cx,t+r,n-r),this.cz=vs(this.cz,e+o,s-o)}}function NM(i,t,e,n,s){const r=[...e],o=[];for(const a of i){const{x:l,y:c,w:h}=a,u=[[l+7,c],[l-7-h,c],[l-h/2,c+7+t/2],[l-h/2,c-7-t/2]];for(const[f,d]of u){const m={x:f-2,y:d-t/2,w:h+4,h:t};if(!(m.x<4||m.y<4||m.x+m.w>n-4||m.y+m.h>s-4)&&!r.some(v=>kM(m,v))){r.push(m),o.push({label:a,x:f,y:d});break}}}return o}function kM(i,t){return i.x<t.x+t.w&&t.x<i.x+i.w&&i.y<t.y+t.h&&t.y<i.y+i.h}function vs(i,t,e){return t>e?(t+e)/2:Math.min(e,Math.max(t,i))}const ka=["ischia","capri","napoli","procida","sorrento","vesuvio","faraglioni","sangineto","paola","scalea","isola_dino","isola_cirella","cetraro","diamante","buggerru","pan_di_zucchero","cala_domestica","capo_pecora","masua"],du=8,OM=300;class BM{root;canvas;scaleBar;controls;routeButtons=new Map;index;route;land;shore;view;surroundings=null;surroundingsAsked=!1;legHit=[];boat={x:0,z:0,heading:0};current=null;pointers=new Map;travelled=0;pinched=!1;lastTap={time:-1/0,x:0,y:0};moved=!1;frame=0;onSelectLeg=null;constructor(t,e,n,s){this.index=t,this.route=e,this.shore=n,this.land=s;const[r,o,a,l]=nr(t.outer),c=3*t.outer.step;this.view=new FM(nr(n.shore.meta),[r+c,o+c,a-c,l-c]),this.root=document.createElement("div"),this.root.id="bigmap",this.root.hidden=!0,this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","Carta nautica"),this.root.innerHTML=`
      <canvas></canvas>
      <div class="legend"><b>N ↑</b><span></span></div>
      <button type="button" class="close" aria-label="Chiudi la carta">${fo("M5 5l14 14M19 5L5 19")}</button>
      <div class="tools">
        <button type="button" aria-label="Avvicina">${fo("M5 12h14M12 5v14")}</button>
        <button type="button" aria-label="Allontana">${fo("M5 12h14")}</button>
        <button type="button" aria-label="Centra sulla barca">${fo("M12 2v4M12 18v4M2 12h4M18 12h4M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12")}</button>
      </div>
      <div class="routes" role="group" aria-label="Destinazione"></div>`,this.canvas=this.root.querySelector("canvas"),this.scaleBar=this.root.querySelector(".legend span");const h=this.root.querySelector(".routes");for(const[v,g]of Object.entries(e.legs)){const p=document.createElement("button");p.type="button";const y=document.createElement("small");y.textContent=`${Math.round(HM(g)/1e3)} km`,p.append(Ms(v),y),p.addEventListener("click",()=>{this.select(v),this.showRoute()}),this.routeButtons.set(v,p),h.append(p)}document.body.append(this.root),this.controls=[...this.root.querySelectorAll(".legend, .close, .tools, .routes")];const[u,f,d]=this.root.querySelectorAll(".tools button");u.addEventListener("click",()=>this.zoom(innerWidth/2,innerHeight/2,1.6)),f.addEventListener("click",()=>this.zoom(innerWidth/2,innerHeight/2,1/1.6)),d.addEventListener("click",()=>{this.moved=!0,this.view.centre(this.boat.x,this.boat.z,Math.max(this.view.scale,.05)),this.redraw()}),this.root.querySelector(".close").addEventListener("click",()=>this.close()),this.root.addEventListener("keydown",v=>{(v.code==="Space"||v.code==="Enter")&&v.stopPropagation()}),this.canvas.addEventListener("pointerdown",v=>this.down(v)),this.canvas.addEventListener("pointermove",v=>this.move(v)),this.canvas.addEventListener("pointerup",v=>this.up(v));const m=v=>{this.pointers.delete(v.pointerId)&&(this.travelled=1/0)};this.canvas.addEventListener("pointercancel",m),this.canvas.addEventListener("lostpointercapture",m),this.canvas.addEventListener("contextmenu",v=>v.preventDefault()),this.canvas.addEventListener("wheel",v=>{v.preventDefault(),this.zoom(v.clientX,v.clientY,Math.exp(-v.deltaY*(v.deltaMode===1?.05:.0016)))},{passive:!1}),window.addEventListener("resize",()=>{this.open&&(this.moved?this.view.resize(innerWidth,innerHeight):this.frameView(),this.redraw())})}get open(){return!this.root.hidden}show(t,e,n,s){this.boat={x:t,z:e,heading:n},this.root.hidden=!1,this.pointers.clear(),this.mark(s),this.loadSurroundings(),this.moved=!1,this.frameView(),this.draw()}close(){this.root.hidden=!0,this.pointers.clear(),document.querySelector("canvas")?.focus({preventScroll:!0})}toggle(t,e,n,s){this.open?this.close():this.show(t,e,n,s)}refresh(t,e,n,s){this.open&&(this.boat={x:t,z:e,heading:n},this.mark(s),this.redraw())}loadSurroundings(){this.surroundingsAsked||(this.surroundingsAsked=!0,zs.load(this.index.outer).then(({meta:t,data:e})=>{const n=new ImageData(t.nx,t.nz);for(let r=0;r<e.length;r++){const o=e[r]>0;n.data.set(o?[208,188,150,255]:[36,84,132,255],r*4)}const s=document.createElement("canvas");s.width=t.nx,s.height=t.nz,s.getContext("2d").putImageData(n,0,0),this.surroundings=s,this.open&&this.redraw()}).catch(()=>{this.surroundingsAsked=!1}))}frameView(){this.view.resize(innerWidth,innerHeight),innerWidth<=640||innerHeight<=500?this.showRoute():this.view.fit(nr(this.shore.shore.meta),this.insets())}showRoute(){const t=this.current&&this.route.legs[this.current]||Object.values(this.route.legs)[0],e=[this.boat.x,...t.map(s=>s[0])],n=[this.boat.z,...t.map(s=>s[1])];this.view.fit([Math.min(...e),Math.min(...n),Math.max(...e),Math.max(...n)],this.insets()),this.redraw()}insets(){const[t,e,n,s]=this.controls.map(o=>o.getBoundingClientRect()),r=innerHeight>innerWidth;return{top:r?e.bottom+16:24,right:innerWidth-n.left+12,bottom:innerHeight-s.top+16,left:r?t.left+12:t.right+12}}mark(t){this.current=t;for(const[e,n]of this.routeButtons)n.setAttribute("aria-pressed",String(e===t))}select(t){this.mark(t),this.onSelectLeg?.(t),this.redraw()}zoom(t,e,n){this.moved=!0,this.view.zoom(t,e,n),this.redraw()}redraw(){this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.open&&this.draw()}))}draw(){const t=Math.min(2,devicePixelRatio||1),e=innerWidth,n=innerHeight,s=Math.round(e*t),r=Math.round(n*t);(this.canvas.width!==s||this.canvas.height!==r)&&(this.canvas.width=s,this.canvas.height=r);const o=this.canvas.getContext("2d");o.setTransform(t,0,0,t,0,0);const{view:a}=this;o.fillStyle="#0b1b2b",o.fillRect(0,0,e,n),o.imageSmoothingEnabled=!0;const l=(y,[M,_,w,E])=>o.drawImage(y,a.x(M),a.y(_),(w-M)*a.scale,(E-_)*a.scale);this.surroundings&&l(this.surroundings,nr(this.index.outer)),l(this.land,nr(this.shore.shore.meta)),this.legHit=[];const c=[],h=Object.entries(this.route.legs).sort(([y],[M])=>+(y===this.current)-+(M===this.current));o.lineJoin=o.lineCap="round";for(const[y,M]of h){const _=y===this.current,w=M.map(([R,x])=>[a.x(R),a.y(x)]);o.beginPath(),w.forEach(([R,x],b)=>b?o.lineTo(R,x):o.moveTo(R,x)),o.strokeStyle="#06142370",o.lineWidth=_?7:4.5,o.stroke(),o.strokeStyle=_?"#ffd24a":"#ffffffd0",o.lineWidth=_?4:2,o.stroke();const[E,T]=w[w.length-1];o.beginPath(),o.arc(E,T,7,0,Math.PI*2),o.fillStyle=_?"#ffd24a":"#ffffff",o.fill(),o.strokeStyle="#061423b0",o.lineWidth=1.5,o.stroke(),c.push({x:E-8,y:T-8,w:16,h:16}),this.legHit.push({key:y,points:w})}const u=y=>(ka.indexOf(y)+ka.length+1)%(ka.length+1);o.font="600 13px system-ui, sans-serif",o.textAlign="left",o.textBaseline="middle";const f=Object.entries(this.index.landmarks).map(([y,M])=>({key:y,name:M.name,x:a.x(M.x),y:a.y(M.z),w:o.measureText(M.name).width})).filter(y=>y.x>0&&y.y>0&&y.x<e&&y.y<n).sort((y,M)=>u(y.key)-u(M.key));o.fillStyle="#ffffff",o.strokeStyle="#061423b0",o.lineWidth=1.5;for(const y of f)o.beginPath(),o.arc(y.x,y.y,3.5,0,Math.PI*2),o.fill(),o.stroke();const d=a.x(this.boat.x),m=a.y(this.boat.z),g=[...this.controls.map(y=>{const M=y.getBoundingClientRect();return{x:M.left,y:M.top,w:M.width,h:M.height}}),...c,{x:d-11,y:m-11,w:22,h:22}];o.strokeStyle="#061423d0",o.lineWidth=3.5;for(const{label:y,x:M,y:_}of NM(f,18,g,e,n))o.strokeText(y.name,M,_),o.fillText(y.name,M,_);o.save(),o.translate(d,m),o.rotate(this.boat.heading),o.beginPath(),o.moveTo(0,-12),o.lineTo(8,10),o.lineTo(0,6),o.lineTo(-8,10),o.closePath(),o.fillStyle="#ff4a3a",o.fill(),o.strokeStyle="#ffffff",o.lineWidth=1.5,o.stroke(),o.restore();const p=[1e4,5e3,2e3,1e3,500,200].find(y=>y*a.scale<=90)??200;this.scaleBar.textContent=p>=1e3?`${p/1e3} km`:`${p} m`,this.scaleBar.style.width=`${p*a.scale}px`}down(t){t.button!==0||this.pointers.size===2||(this.pointers.size?this.pinched=!0:(this.travelled=0,this.pinched=!1),this.canvas.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))}move(t){const e=this.pointers.get(t.pointerId);if(!e)return;const n=t.clientX-e.x,s=t.clientY-e.y;this.travelled+=Math.hypot(n,s);const r=[...this.pointers].find(([o])=>o!==t.pointerId)?.[1];if(r){const o=Math.max(20,Math.hypot(e.x-r.x,e.y-r.y)),a=Math.max(20,Math.hypot(t.clientX-r.x,t.clientY-r.y));this.view.pan(n/2,s/2),this.zoom((t.clientX+r.x)/2,(t.clientY+r.y)/2,a/o)}else this.travelled>du&&(this.moved=!0,this.view.pan(n,s),this.redraw());e.x=t.clientX,e.y=t.clientY}up(t){if(!this.pointers.delete(t.pointerId)||this.pointers.size||this.pinched||this.travelled>du)return;const{clientX:e,clientY:n,timeStamp:s}=t,r=this.lastTap;if(s-r.time<OM&&Math.hypot(e-r.x,n-r.y)<30){this.lastTap={time:-1/0,x:e,y:n},this.zoom(e,n,2);return}this.lastTap={time:s,x:e,y:n};const o=this.legAt(e,n,t.pointerType==="mouse"?14:26);o&&o!==this.current&&this.select(o)}legAt(t,e,n){let s=null;for(const r of this.legHit)for(let o=0;o<r.points.length-1;o++){const a=VM(t,e,r.points[o],r.points[o+1]);a<n&&(n=a,s=r.key)}return s}}function fo(i){return`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${i}"/></svg>`}function nr(i){return[i.x0,i.z0,i.x0+i.nx*i.step,i.z0+i.nz*i.step]}function HM(i){let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);return t}function VM(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r||1,a=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/o));return Math.hypot(i-(e[0]+a*s),t-(e[1]+a*r))}const po=document.getElementById("loading"),Uo=document.getElementById("progress");Uo.dataset.started="true";Uo.textContent="Preparo la scena";loadingProgress(100);function Vd(i){console.error(i),Uo.hidden=!0,document.getElementById("failure").textContent=`Impossibile avviare il gioco. Controlla che WebGL 2 e l’accelerazione hardware siano attivi. (${i instanceof Error?i.message.slice(0,160):"errore sconosciuto"})`,document.getElementById("retry").hidden=!1}function GM(){document.getElementById("settings").hidden=!1,po.classList.add("ready"),po.setAttribute("aria-hidden","true"),matchMedia("(prefers-reduced-motion: reduce)").matches?po.remove():window.setTimeout(()=>po.remove(),350)}const WM=25,Gd=`storm-passage.position.${Hi.key}`;function XM(){try{const i=localStorage.getItem(Gd);if(!i)return null;const t=JSON.parse(i);return[t.x,t.z,t.heading].every(Number.isFinite)?t:null}catch{return null}}function qM(i,t,e){try{localStorage.setItem(Gd,JSON.stringify({x:Math.round(i*10)/10,z:Math.round(t*10)/10,heading:Math.round(e*1e3)/1e3}))}catch{}}async function YM(){const i=document.querySelector("canvas"),t=new Fv({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance"}),e=matchMedia("(pointer:coarse)").matches,n=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),s=new URLSearchParams(location.search),r=r2(),o=I2().catch(B=>(console.warn("Geographic data unavailable, open sea only.",B),null)),a=new kv,l=o2(await r),c=Number(s.get("haze"));l.uHaze.value=c>0?c:1;const h=new H_(l,c>0?c:null),u=V_(s);h.set(u.preset,u.time,!0);const f=document.getElementById("weather"),d=document.getElementById("time");for(const[B,Q]of Object.entries(Jn)){const ht=document.createElement("option");ht.value=B,ht.textContent=Q.name,f.append(ht)}for(const[B,Q]of Object.entries(Us)){const ht=document.createElement("option");ht.value=B,ht.textContent=Q.name,d.append(ht)}f.value=h.preset,d.value=h.time;const m=document.getElementById("weather-detail");m.textContent=Jn[h.preset].description,document.getElementById("fullscreen-button").addEventListener("click",ud);const v=document.getElementById("zone");for(const B of _s)v.add(new Option(B.name,B.key,!1,B===Hi));v.value=Hi.key,v.addEventListener("change",()=>T2(v.value)),document.getElementById("port-name").textContent=Hi.port;const g=()=>{for(const B of f.options)B.disabled=!Rd(B.value,d.value)};g(),h.preset===tr&&(h.set("thunder",h.time,!0),f.value="thunder");let p=Ud(),y=-1,M=!1;const _=document.getElementById("notice"),w=()=>{p.phase==="off"&&(p=W_(),y=-1,M=!1,f.disabled=!0,d.disabled=!0,_?.classList.add("warning"),ue("APOCALISSE TRA 30",0))},E=()=>{if(g(),f.value===tr){w();return}f.value=Cd(f.value,d.value),h.set(f.value,d.value),Zh(h.preset,h.time),m.textContent=Jn[h.preset].description,ue(`${Jn[h.preset].name} · ${Us[h.time].name}`)};f.addEventListener("change",E),d.addEventListener("change",E),u.preset===tr&&w();const T=new p2(t,l,n,e),R=new t2(l,n,e),x=new vx,b=Gx(l),C=new wx(l,e),U=!matchMedia("(prefers-reduced-motion: reduce)").matches&&s.get("lightning")!=="off",O=crypto.getRandomValues(new Uint32Array(1))[0],H=new Hv(l,U,O^608135816),V=new S2(T.sea.rogue,O,y2(s)),W=new x2,G=new v2(t,l,n,e),et=new w2(i,W,a,H,V.enabled),it=new Ac,At=Wv(l),qt=Vv(l,e);it.add(T.mesh,b.group,C.group,H.mesh,qt);const he=B=>{h.update(B),T.sea.weather=h.current.sea,qt.visible=h.rain,H.allowed=h.lightning,G.exposure=h.current.exposure,a.wind=.25+.75*h.current.sea,a.rainLevel=h.rain?1:0};he(0);const Ot=await o;let $t=null,Y=null,J=null,vt=null,zt=null;const _t=new Z2;let Yt=null,ve=null,I=null,_e=null,Gt=null,Bt=null,Mt=null,ne=null,ut=null,Nt=null,Pe=null;const Ce=[];let P,S=null,k=!1;if(Ot?.rock&&(l.uRock.value.fromArray(Ot.rock),l.uCliff.value=1,l.uMacchia.value=Ot.macchia??0),Ot){$t=new B2(l,Ot,e);const B=new Ac;B.add(At,$t.far,T.farMesh),it.add($t.near),P={scene:B,camera:new cn},[Y,S]=await Promise.all([ul.load(Ot),Ot.route?$i(Ot.route).catch(()=>null):null]),l.uShore.value=Y.texture,l.uShoreRect.value.copy(Y.rect);const Q=Y;T.sea.shore=(Lt,bt)=>Q.sample(Lt,bt);const[ht,K,Et,ae,Xt]=await Promise.all([n_(Ot).catch(()=>null),i_(Ot).catch(()=>null),d_(Ot).catch(()=>null),H2(Ot).catch(()=>null),Ot.basin?zs.load(Ot.basin).catch(()=>null):null]);l.uCover.value=ae;const ee=Dh(l),te=Dh(l,!0),Ct=$t;if(J=new J2(Ot,Ct,ee,te,_t,{generated:s.get("generated")!=="off",tiles:Hi.key==="buggerru"?.9:Hi.key==="calabria"?.75:.5}),it.add(J.group),vt=new T_(Ot,Ct,te,_t,e),it.add(vt.group),ve=new L_(Xt,Y),ht){const Lt=(K?.moored??[]).filter(bt=>bt.kind||bt.len>=wd&&bt.len<bd);zt=new m_(ht,Lt,ee,_t,e),it.add(zt.group)}if(K){const Lt=ve;for(const bt of K.moored){const Me=Math.sin(bt.h)*bt.len*.5,fe=-Math.cos(bt.h)*bt.len*.5;Lt.capsules.push({ax:bt.x-Me,az:bt.z-fe,bx:bt.x+Me,bz:bt.z+fe,r:1.7})}Bt=new u_(K.moored.filter(bt=>!bt.kind),Js(l)),it.add(Bt.group)}if(s.get("wildlife")!=="off"&&(Mt=new eM(Js(l),O^2654435769),Mt.onSighting=Lt=>ue(`${Lt}!`,3e3),it.add(Mt.group)),Et){const Lt=Et;Ce.push({ready:()=>Ct.height(Lt.root[0],Lt.root[1])!==null,build:()=>{it.add(p_(Lt,ee,(gt,ie)=>Ct.height(gt,ie)));const fe=Sd(Lt,(gt,ie)=>Ct.height(gt,ie));Yt=new R_(ee,{length:fe.L,width:fe.W,heading:fe.heading,at:(gt,ie)=>fe.at(gt,ie)},14,O^1540483477),it.add(Yt.group)}});const[bt,Me]=f_(Et);ve.capsules.push({ax:Et.root[0],az:Et.root[1],bx:bt,bz:Me,r:Et.deck_width_m/2+.6})}if(S&&Y&&ve&&s.get("traffic")!=="off"){const Lt=Y,bt=ve;ne=new MM(Js(l),O^668265263);const Me=Ot.landmarks.harbour_entrance??{x:-60,z:318};ne.populate(_M({...S,legs:Object.fromEntries(Object.entries(S.legs).filter(([gt])=>Ot.traffic_legs?.includes(gt)??!0))},(gt,ie)=>Lt.shore.sample(gt,ie),{x:Me.x,z:Me.z}),0),it.add(ne.group);const fe=[0,0];ut=new RM(ne,{bow:gt=>x.local(gt,0,2.64,-6.76),foredeck:gt=>x.local(gt,0,1.96,-4.6),depthAt:(gt,ie)=>Lt.depthAt(gt,ie),clearAt:(gt,ie)=>bt.distance(gt,ie),seaward:(gt,ie)=>{if(bt.gradient(gt,ie,fe),Math.hypot(fe[0],fe[1])<.5){const Ie=Lt.shore.sample(gt+40,ie)-Lt.shore.sample(gt-40,ie),Ke=Lt.shore.sample(gt,ie+40)-Lt.shore.sample(gt,ie-40),Be=Math.hypot(Ie,Ke)||1;return[Ie/Be,Ke/Be]}return[fe[0],fe[1]]}},Js(l)),it.add(ut.group)}if(s.get("danger")!=="off"&&(Nt=new UM(Js(l),O^374761393),it.add(Nt.group)),S&&Object.keys(S.legs).length){I=new D_(S,Ot),_e=new I_(S,ee),it.add(_e.group),Gt=new z_(Ot,S,Y);const Lt=I,bt=document.getElementById("destination");for(const Ht of Lt.legs){const Ie=document.createElement("option");Ie.value=Ht.key,Ie.textContent=Ms(Ht.name),bt.append(Ie)}const Me=s.get("to");Me&&Lt.legs.some(Ht=>Ht.key===Me)&&Lt.select(Me),bt.value=Lt.leg.key,bt.addEventListener("change",()=>{Lt.select(bt.value),ue(`Destinazione: ${Ms(Lt.leg.name)}`)}),document.getElementById("destination-row").hidden=!1;const fe=document.getElementById("autopilot"),gt=(Ht,Ie=!0)=>{Lt.autopilot=Ht,fe.checked=Ht,Ht&&(k=!1),Ie&&ue(Ht?"Pilota automatico attivo":"Pilota automatico disattivato")};fe.addEventListener("change",()=>gt(fe.checked)),window.addEventListener("keydown",Ht=>{Ht.code==="KeyP"&&!Ht.ctrlKey&&!Ht.metaKey&&!Ht.altKey&&!Ht.repeat&&gt(!Lt.autopilot)}),document.getElementById("autopilot-row").hidden=!1,s.get("autopilot")==="on"&&gt(!0,!1);const ie=new BM(Ot,S,Y,Gt.map);Pe=ie,ie.onSelectLeg=Ht=>{Lt.select(Ed(Ht)),bt.value=Lt.leg.key,ue(`Destinazione: ${Ms(Lt.leg.name)}`)},Gt.onMapClick=()=>ie.toggle(x.position.x,x.position.z,x.heading,Lt.leg.name),window.addEventListener("keydown",Ht=>{Ht.ctrlKey||Ht.metaKey||Ht.altKey||Ht.repeat||(Ht.code==="KeyM"?ie.toggle(x.position.x,x.position.z,x.heading,Lt.leg.name):Ht.code==="Escape"&&ie.open&&ie.close())})}}else it.add(At);let $=e?.72:1;function tt(){const B=Math.max(1,innerWidth),Q=Math.max(1,innerHeight),ht=Math.min(devicePixelRatio,Math.sqrt($*(e?131e4:253e4)/(B*Q)));G.resize(Math.round(B*ht),Math.round(Q*ht)),W.resize(B/Q)}const j=s.get("risoluzione")!=="fissa",It=e?.26:.3;let ct=0,Rt=0,Pt=1,ot=0;function mt(B,Q){if(!j||Q>250||document.hidden||_t.busy||(ct+=Q,++Rt<45))return;const ht=ct/Rt;ct=Rt=0;let K=$;if(ht>19.5)Pt=$*.95,ot=B+3e4,K=Math.max(It,$*Math.max(.6,Math.pow(16.7/ht,1.1)));else if(ht<17.4&&$<1){const Et=B>ot?1:Pt;K=Math.min(Et,$*1.12)}Math.abs(K-$)>.02&&($=K,T.setDetail(e&&$<.45),tt())}window.addEventListener("resize",tt),tt();const Ft=2.3;let at=Ft,dt=0;const Wt=S?.harbour_exit??[],z={x:-57,z:-9.12,heading:0};if(S?.spawn&&Wt.length>1){const[B,Q]=S.spawn,ht=Wt.find(([K,Et])=>Math.hypot(K-B,Et-Q)>2)??Wt[Wt.length-1];z.x=B,z.z=Q,z.heading=Math.atan2(ht[0]-B,-(ht[1]-Q)),k=!I?.autopilot,x.moor()}x.position.set(z.x,0,z.z),x.heading=z.heading;const st=s.has("reset")?null:XM();st&&(x.position.set(st.x,0,st.z),x.heading=st.heading,k=!1);let lt=0,yt=0,nt=!1,Z=-10,wt=-10,Vt=0,xe="",le=!1;const mn=[],Ne=document.getElementById("rescue"),yi=()=>{!ut||ut.active||k||(ut.call(x.position.x,x.position.z,x.fuelL<=0),ue(ut.state.zodiac?"Soccorsi chiamati: arriva un gommone":"Soccorsi chiamati: arriva la motovedetta",4e3),Vt=0)};Ne.addEventListener("click",yi),window.addEventListener("keydown",B=>{B.code==="KeyR"&&!B.ctrlKey&&!B.metaKey&&!B.altKey&&!B.repeat&&Vt>0&&yi()});const rn=document.getElementById("boost"),ji=document.getElementById("boost-detail"),Zi=document.getElementById("hud-boost"),Bs="storm-passage.boost";let bi=ur[0];if(rn)for(const B of ur){const Q=document.createElement("option");Q.value=B.key,Q.textContent=B.name,rn.append(Q)}const Ji=(B,Q=!0)=>{bi=B,x.setStage(B),rn&&(rn.value=B.key),ji&&(ji.textContent=`${B.setupName} · ${B.blurb}`),Zi&&(Zi.textContent=B.badge,Zi.hidden=!B.badge);try{localStorage.setItem(Bs,B.key)}catch{}Q&&ue(`${B.name}: ${B.setupName}`)};rn?.addEventListener("change",()=>Ji(Jh(rn.value))),window.addEventListener("keydown",B=>{B.code==="KeyB"&&!B.ctrlKey&&!B.metaKey&&!B.altKey&&!B.repeat&&Ji(G_(bi))});{let B=null;try{B=localStorage.getItem(Bs)}catch{}Ji(Jh(s.get("boost")??B),!1)}const Qi={thrust:0,turn:0},Hn={x:0,z:0,heading:0},Hs={x:0,z:0,nx:0,nz:-1},wi=document.getElementById("hud-cinema-row"),Vs=document.getElementById("hud-cinema");let Ar=0,Rr=!0;const Cr=B=>{const Q=T.sea.rogue,ht=x.heading+(B?-Math.PI/2:0);Q.nx=Math.sin(ht),Q.nz=-Math.cos(ht),Q.x=x.position.x,Q.z=x.position.z,Rr=B},Pr=()=>{l.uFade.value=0,l.uVortex.value=0,l.uSeaRise.value=0,T.sea.rise=0,H.frenzy=0,a.cinema=null,x.sinkM=0,x.capsizeRad=0,wi.hidden=!0},A=B=>{if(p.phase==="off")return;const Q=p.phase;p=X_(p,B);const ht=p.phase;if(ht==="countdown"){const K=q_(p);K!==y&&(y=K,ue(K>10?`APOCALISSE TRA ${K}`:`APOCALISSE TRA ${K} · TORNA A RIVA`,0)),K<=10&&!M&&(M=!0,h.set(tr,h.time)),a.wind=Math.max(a.wind,.6+.4*(1-K/To)),wi.hidden=!1,Vs.textContent=`Apocalisse · conto alla rovescia ${K} s · N salta`;return}if(ht==="cinema"){if(Q!=="cinema"){Hn.x=x.position.x,Hn.z=x.position.z,Hn.heading=x.heading,x.moor(),I&&(I.autopilot=!1),_?.classList.remove("warning"),ue("",0),M||h.set(tr,h.time);const Xt=T.sea.rogue;Object.assign(Hs,{x:Xt.x,z:Xt.z,nx:Xt.nx,nz:Xt.nz}),Cr(!0)}const K=Y_(p.t);K.crestFromBeam!==Rr&&Cr(K.crestFromBeam),l.uVortex.value=K.vortex,l.uFade.value=K.fade,l.uSeaRise.value=K.surgeM,T.sea.rise=K.surgeM,H.frenzy=K.frenzy,H.allowed=!0,T.sea.weather=h.current.sea+K.sea,a.wind=K.wind,a.cinema={rumble:K.rumble,sub:K.sub};const Et=T.sea.rogue,ae=(x.position.x-Et.x)*Et.nx+(x.position.z-Et.z)*Et.nz;Et.distance=ae+K.crestDistanceM,Et.amplitude=K.crestAmplitudeM,Et.phase=at*.41,x.heading+=K.spinRadS*B,x.sinkM=K.sinkM,x.capsizeRad=K.capsizeRad,W.cinematic(K.orbitRadS*B,K.tiltRad,K.rangeM),W.shake=Math.max(W.shake,K.shake),W.fovTarget+=K.fovExtra,K.sinkM>.5&&at-Ar>.4&&(Ar=at,C.splash(x.position.x,x.position.z,x.position.y+K.sinkM,at,2.5+K.sinkM*.4,5)),wi.hidden=!1,Vs.textContent=`Apocalisse · ${K.index+1}/${Ts.length} ${Ts[K.index].title} · ${ki(p.t)} s · N salta`;return}if(ht==="respawn"){Q!=="respawn"&&(x.position.set(Hn.x,0,Hn.z),x.heading=Hn.heading,x.heaveVelocity=0,x.moor(),Pr(),Object.assign(T.sea.rogue,Hs),T.sea.rogue.amplitude=0,W.cinematic(0,.093,18.65),h.set(lo,Da,!0),f.value=lo,d.value=Da,g(),Zh(lo,Da),m.textContent=Jn[lo].description,C.resetSurface(),ue("Ti risvegli dov’eri. È notte, il cielo è coperto e il mare ha dimenticato.",5e3)),l.uFade.value=1-Math.min(1,p.t/Id);return}Pr(),f.disabled=!1,d.disabled=!1};window.addEventListener("keydown",B=>{B.code==="KeyN"&&!B.ctrlKey&&!B.metaKey&&!B.altKey&&!B.repeat&&(ut?.active?ut.skip():p=Qh(p))});let F=x.launch.phase,X=!1,q=!1;const N=B=>{const Q=x.launch,ht=x.knots;Q.phase!==F&&(F=Q.phase,Q.phase==="arming"?ue("Lancio armato: tieni premuto… rilascia per partire",2500):Q.phase==="ignite"?ue("ACCENSIONE",1500):Q.phase==="failed"?ue("Lancio fallito"+(Q.spin!==0?": testacoda":""),2e3):Q.phase==="liftoff"&&ue("Decollo",1200)),x.heat.overheated!==X&&(X=x.heat.overheated,ue(X?"Motori surriscaldati: riduci il gas":"Motori raffreddati",2500)),x.fuelL<=0!==q&&(q=x.fuelL<=0,q&&ue("Carburante finito: chiama i soccorsi o torna all’ormeggio",4e3));const K=Q.phase==="arming"?Math.min(1,Q.t/de.launchArmMinS):0,Et=Q.phase==="liftoff"?1-Q.t/de.liftoffMaxS:0;W.fovTarget=x.plane*6*Math.min(1,ht/40)+(Q.phase==="ignite"?4:0)+Et*8-K*3,W.shake=Math.max(K*.3,Q.phase==="ignite"?.7:0,Et*.9,x.slam*.4*x.plane,x.heat.overheated?.12:0),G.rush.value=Math.max(Et*.9,Q.phase==="ignite"?.4:0,.18*x.plane*Math.max(0,(ht-45)/25));const ae=x.plane*Math.min(1,Math.max(0,(ht-14)/26))*(x.stage.hull==="stock"?.35:1);C.rooster(x,at,B,Math.max(ae,Q.phase==="ignite"?.8:0,K*.5),x.stage.list.length)};V.update(0,x.position);for(let B=6;B>0;B--)T.sea.update(Ft-.6-B*.18,.18);for(let B=11;B>=0;B--){const Q=Ft-B*.05;T.sea.update(Q,.05),x.step(.05,T.sea,et.helm),W.update(x,T.sea,.05),C.update(x,T.sea,W.camera.position,Q,.05)}function rt(B){const Q=dt===0;Q||mt(B,B-dt);const ht=Q?1/60:Math.max(0,Math.min(.067,(B-dt)*.001));if(dt=B,Q||et.needsDraw){const K=et.paused?0:ht,Et=et.encounters!==V.enabled;if(Q||K>0||Et){at+=K,l.uTime.value=at;const Xt=T.sea.rogue.amplitude>0;Et&&V.setEnabled(et.encounters);const ee=!Y||Y.depthAt(x.position.x,x.position.z)>WM;if(he(K),V.update(at-Ft,x.position,ee,h.heavy),Et&&(Xt||T.sea.rogue.amplitude>0)&&C.resetSurface(),Q||K>0){T.sea.update(at,K);let te=et.sample();if(p.phase==="cinema"&&(te={thrust:0,turn:0,launch:!1}),k&&te.thrust!==0&&(k=!1),I&&(I.update(x.position.x,x.position.z),I.autopilot))if(te.thrust!==0||te.turn!==0)I.autopilot=!1,document.getElementById("autopilot").checked=!1,ue("Pilota automatico disattivato: sei al timone");else{te=I.steer(x.position.x,x.position.z,x.heading,x.speed,Qi);const fe=I.posed(x.position.x,x.position.z,x.heading);fe&&!nt&&ue(`Sei arrivato: ${Ms(I.leg.name)}`,4e3),nt=fe}x.waveHeightM=h.current.sea*h.current.sea*de.stormWaveHeightM*(1+.5*T.sea.surge),x.refuelling=k,ne&&(ne.update(at,K,T.sea,W.camera.position.x,W.camera.position.z,x.position.x,x.position.z,C),ve&&ne.solids(ve.dynamic));const Ct=ut?.active?ut.update(K,x.position.x,x.position.z,x.heading):null;xe=Ct?.text??"",Ct&&(ut.state.phase==="line"||ut.state.phase==="tow"||ut.state.phase==="release")&&(te={thrust:0,turn:0,launch:!1});let Lt=!1;const bt=Math.min(48,Math.max(1,Math.ceil(Math.abs(x.speed)*K/de.maxStepM)));for(let fe=0;fe<bt;fe++)if(x.step(K/bt,T.sea,te),k)x.position.x=z.x,x.position.z=z.z,x.heading=z.heading;else if(Ct?.hold){const gt=Ct.hold,ie=1-Math.exp(-K*3);x.position.x+=(gt.x-x.position.x)*ie,x.position.z+=(gt.z-x.position.z)*ie,x.heading+=(gt.heading-x.heading-Math.round((gt.heading-x.heading)/(2*Math.PI))*2*Math.PI)*ie,x.speed=gt.speed}else if(ve){const gt=ve.resolve(x,K/bt);if(gt.grounded&&(Lt=!0),gt.hit>.05&&ve.contact>.3||gt.grounded){const ie=gt.hit>.05&&ne?ne.touching(x.position.x,x.position.z,2.6):null;if(ie){const Ht=Math.abs(x.speed);at-wt>3&&(wt=at,x.damage=Math.min(1,x.damage+.03+.12*Math.min(1,Math.max(0,(Ht-1)/8))),ue(`Collisione: ${ie.spec.name.toLowerCase()}`,2e3))}else at-Z>4&&(Z=at,ue(gt.grounded?"Acqua bassa: in secca":"Urto allo scafo",1500))}}if(Nt&&K>0){const fe=Y?Y.depthAt(x.position.x,x.position.z):0,gt=Nt.update(at,K,x.position.x,x.position.z,x.heading,x.speed,x.damage,fe,T.sea,C,et.encounters&&p.phase==="off"&&!ut?.active&&!k);gt.bite>0&&(x.damage=Math.min(1,x.damage+gt.bite),x.impact=Math.max(x.impact,1),ue(`Morso · danni ${Math.round(x.damage*100)}%`,1500)),gt.warn&&!le?(le=!0,_?.classList.add("warning"),ue(`PERICOLO · ${Nt.state.kind==="megalodon"?"UN MEGALODONTE TI DÀ LA CACCIA":"EMERGE UNA PIOVRA GIGANTE"} · SCAPPA!`,0)):!gt.warn&&le&&(le=!1,_?.classList.remove("warning"),ue("",0)),Nt.active?(W.shake=Math.max(W.shake,gt.shake),x.sinkM=gt.sinkM,x.capsizeRad=gt.capsizeRad,gt.held&&(x.speed*=Math.exp(-K*4),te={thrust:0,turn:0,launch:!1}),l.uFade.value=Math.max(l.uFade.value,gt.fade),a.cinema={rumble:gt.rumble,sub:gt.sub},Nt.state.phase==="eat"&&W.cinematic(.3*K,.42,26),wi.hidden=!1,Vs.textContent=gt.text):!ut?.active&&p.phase==="off"&&(gt.text&&ue(gt.text,3e3),a.cinema&&(a.cinema=null),x.sinkM=0,x.capsizeRad=0,l.uFade.value>0&&gt.fade===0&&(l.uFade.value=0),wi.hidden=!0),gt.respawn&&(x.position.set(z.x,0,z.z),x.heading=z.heading,x.heaveVelocity=0,x.damage=0,x.fuelL=Ve[x.stage.hull].tankL,x.sinkM=0,x.capsizeRad=0,x.moor(),k=!0,I&&(I.autopilot=!1),W.cinematic(0,.093,18.65),C.resetSurface(),ue(`${Nt.state.kind==="megalodon"?"Divorato dal megalodonte":"Preso dalla piovra"}. Ti risvegli all’ormeggio.`,6e3)),Nt.state.phase==="respawn"&&(l.uFade.value=gt.fade)}const Me=!k&&p.phase==="off"&&(x.fuelL<=0||Lt||ve!==null&&ve.contact>.25&&Math.abs(x.speed)<.4);Vt=Me?Vt+K:0,ut&&!ut.active&&Vt>=kn.distressS&&yi(),ut?.active?(ut.state.phase!=="leave"&&W.cinematic(.16*K,.3,30),Ne.hidden=!1,Ne.disabled=!0,Ne.textContent=xe||"Soccorsi"):Me&&ut?(Ne.hidden=!1,Ne.disabled=!1,Ne.textContent=`Chiama i soccorsi${e?"":" (R)"} · automatico tra ${Math.ceil(kn.distressS-Vt)} s`):Ne.hidden=!0,N(K),A(K)}else x.followWave(T.sea);at-lt>2&&!k&&(lt=at,qM(x.position.x,x.position.z,x.heading)),b.update(x,at,t),a2(l,x),T.upload(t,x,at),l.uStorm.value=T.sea.surge}if(W.update(x,T.sea,ht),$t?.update(W.camera.position),J?.update(W.camera.position),vt?.update(W.camera.position),zt?.update(W.camera.position),_t.run(Q?40:e?3:5),Yt&&K>0&&Yt.update(at,K),_e?.update(W.camera.position,T.sea,at),Bt?.update(at,h.current.sea,W.camera.position),Mt&&K>0){const Xt=Y?Y.depthAt(x.position.x,x.position.z):60;Mt.update(at,K,x.position.x,x.position.z,x.heading,Xt,T.sea,C)}Pe?.open&&I&&at-yt>.5&&(yt=at,Pe.refresh(x.position.x,x.position.z,x.heading,I.leg.name)),Gt?.update(x,I,at,ne?ne.blips(mn):mn);for(let Xt=Ce.length-1;Xt>=0;Xt--)Ce[Xt].ready()&&Ce.splice(Xt,1)[0].build();const ae=H.update(at-Ft,W.camera.position,x.position,V.enabled);if(K>0&&(C.update(x,T.sea,W.camera.position,at,K),a.update(at,x,T.sea.surge,ae,W.camera,H.mesh.position,V,H.pressure)),R.render(t,W.camera,V,H.reveal),P){const Xt=P.camera,ee=W.camera;Xt.position.copy(ee.position),Xt.quaternion.copy(ee.quaternion),Xt.fov=ee.fov,Xt.aspect=ee.aspect,Xt.near=700,Xt.far=9e4,Xt.updateProjectionMatrix()}G.render(it,W.camera,K,P)}requestAnimationFrame(rt)}Object.assign(window,{__sp:{terrain:$t,weather:h,world:l,vessel:x,camera:W,scene:it,farPass:P,renderer:t,shore:Y,buildings:J,collider:ve,wildlife:Mt,bigMap:Pe,navigator:I,traffic:ne,rescue:ut,danger:Nt,callRescue:yi,hunt:B=>Nt?.start(B,x.position.x,x.position.z,x.heading),apocalypse:{get:()=>p,set:B=>p=B,start:w,skip:()=>p=Qh(p)}}}),Uo.textContent="Preparo la costa";const ft=W.camera.position,St=performance.now()+9e3;do $t?.update(ft),J?.update(ft),vt?.update(ft),zt?.update(ft),_t.run(25),await new Promise(B=>setTimeout(B,0));while(performance.now()<St&&(_t.busy||($t?.waiting??0)+(J?.waiting??0)+(vt?.waiting??0)>0));requestAnimationFrame(B=>{try{rt(B),GM()}catch(Q){Vd(Q)}})}YM().catch(Vd);
