import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor;
const[V,A,R,U,D,H,C]=['#VALUE!','#N/A','#REF!','#NUM!','#DIV/0!','#NAME?','#CIRC!'].map(c=>[c]);
const isE=v=>Array.isArray(v);
const E2=v=>{if(isE(v))throw v;return v;};
const D0=Date.UTC(1899,11,30);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let RF;
function parse(s){const t=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);let i=0;RF=[];
const op=v=>t[i]?.[5]===v,P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const q=x[3].replaceAll('$','').split(':').map(cv),a=q[0],b=q[1]||a,n=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),...(q[1]?[1]:[])];RF.push(n);return n;}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(pe(1));i++;return['f',w,...a];}return{TRUE:['l',true],FALSE:['l',false]}[w]||['x'];}
if(x[5]=='('){const e=pe(1);i++;return e;}};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:prim();
const pc=()=>{let a=un();while(op('%'))i++,a=['p',a];return a;};
const pe=p=>{let a=pc();while(t[i]&&t[i][5]in P&&P[t[i][5]]>=p){const o=t[i++][5];a=['b',o,a,pe(P[o]+1)];}return a;};
return pe(1);}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:V)(NT.exec(v));
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:v.toUpperCase()=='TRUE';
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x-y;const p=x==1?a.toLowerCase():a,q=x==1?b.toLowerCase():b;return p<q?-1:p>q?1:0;};
function wb(text){const M=new Map(),L=[];
for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=cv(ref),x={c,r,ref};
if(s[0]=='=')x.a=parse(s.slice(1)),x.f=1,x.rf=RF,L.push(x);
else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M.set(r*32+c,x);}
const fs=[...M.values()].filter(x=>x.f);
for(const f of fs){const s=new Set();for(const n of f.rf)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const x=M.get(r*32+c);if(x?.f)s.add(x);}f.d=[...s];}
const circ=new Set();
for(const f of fs){const s=new Set(),q=[...f.d];while(q.length){const w=q.pop();if(w===f){circ.add(f);break;}if(s.has(w))continue;s.add(w);q.push(...w.d);}}
const val=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){if(n[0]=='g'){for(const v of all(n)){if(typeof v=='number')o.push(v);else E2(v);}}else o.push(E2(toN(ev(n))));}return o;};
const look=(v,l,t)=>{let f=-1;const w=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==w)continue;const o=ord(x,v);if(t===0){if(!o)return k;}else if((t>0)==(o<=0))f=k;else break;}return f;};
const sm=x=>x.reduce((s,y)=>s+y,0);
const agg=(a,k)=>{const x=nums(a),s=sm(x);if(k<2)return k?s/x.length:s;let m=x.length?x[0]:0;for(const y of x)if(k==2?y<m:y>m)m=y;return m;};
const wn=n=>Math.trunc(E2(toN(ev(n))));
const side=(a,l)=>{const t=E2(toT(ev(a[0])));const n=a.length==2?wn(a[1]):1;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const part=(a,k)=>{const n=fl(E2(toN(ev(a[0]))));const d=new Date(D0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const G={
SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>{let n=0;for(const x of a){if(x[0]=='g'){for(const v of all(x))n+=typeof v=='number';continue;}const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(toN(v));}return n;},
IF:a=>{const c=E2(toB(ev(a[0])));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{const v=E2(ev(a[0]));const q=a[1];if(q[0]!='g')throw V;const c=wn(a[2]);const p=a.length==4?ev(a[3]):true;if(c<1)throw V;if(c>q[3]-q[1]+1)throw R;const k=look(v,all(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:val(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=a[0];if(q[0]!='g')throw V;let r=wn(a[1]),c=1;if(a.length==3)c=wn(a[2]);if(r<1||c<1)throw V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw R;return val(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=E2(ev(a[0]));const q=a[1];if(q[0]!='g')throw V;let t=1;if(a.length==3)t=Math.sign(wn(a[2]));const k=look(v,all(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){if(x[0]=='g'){for(const v of all(x))s+=E2(toT(v));}else s+=E2(toT(ev(x)));}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>E2(toT(ev(a[0]))).length,
DATE:a=>{const[y,m,d]=a.map(wn);if(y<1900||y>9999)return U;const mo=y*12+m-1,yy=fl(mo/12),t=new Date(0);t.setUTCFullYear(yy,mo-yy*12,1);return Math.round((t-D0)/864e5)+d-1;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function bn(op,a,b){
if(op=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);if(isE(t))return t;return s+t;}
const c={'=':o=>o===0,'<>':o=>o!==0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0}[op];
if(c){if(isE(a))return a;if(isE(b))return b;return c(ord(a,b));}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(op==='/')return y===0?D:x/y;
if(op==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:p;}
return op==='+'?x+y:op==='-'?x-y:x*y;}
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'g':return n.length<6?val(n[1],n[2]):V;
case 'x':return H;
case 'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return isE(x)?x:x===0?0:-x;}
case 'p':{const x=toN(ev(n[1]));return isE(x)?x:x/100;}
case 'f':{const f=Object.hasOwn(G,n[1])?G[n[1]]:0;if(!f)return H;try{return f(n.slice(2));}catch(e){return e;}}
default:return bn(n[1],ev(n[2]),ev(n[3]));}}
const fmt=v=>isE(v)?v[0]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v===0?0:v);
return L.map(x=>`${x.ref}\t${fmt(val(x.c,x.r))}\n`).join('');}
for(const id of readdirSync(I).sort()){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
