import{mkdirSync as mk,readdirSync as ls,readFileSync as rd,writeFileSync as wr}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=x=>({e:x}),X=v=>v&&v.e,L=Math.floor;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)],K=(c,r)=>r*32+c;let Q;
function P(s){let t=[],q;Q=[];T.lastIndex=0;while(T.lastIndex<s.length&&(q=T.exec(s)))t.push(q);let i=0;
const o=v=>t[i]?.[5]===v,h=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const[a,c]=e[3].replaceAll('$','').split(':').map(A),z=c||a,g=['g',Math.min(a[0],z[0]),Math.min(a[1],z[1]),Math.max(a[0],z[0]),Math.max(a[1],z[1]),!c];Q.push(g);return g}
if(e[4]){const v=e[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(y());i++;return['f',v,a]}return v==='TRUE'?['l',!0]:v==='FALSE'?['l',!1]:['w',v]}
const f=y();return i++,f};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p());
const z=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const y=h(h(h(h(h(z,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return y()}
const D=(y,m,d)=>{y-=m<=2?1:0;const e=L(y/400),o=y-e*400;return e*146097+o*365+L(o/4)-L(o/100)+L((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const V=z=>{z+=719468;const e=L(z/146097),a=z-e*146097,o=L((a-L(a/1460)+L(a/36524)-L(a/146096))/365),n=a-(365*o+L(o/4)-L(o/100)),q=L((5*n+2)/153),m=q+(q<10?3:-9);return[o+e*400+(m<=2?1:0),m,n-L((153*q+2)/5)+1]};
const H=D(1899,12,30),U=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function S(s){const C=new Map(),W=[];for(const l of s.split('\n')){if(!l)continue;const[f,v]=l.split('\t'),[a,b]=A(f),x={c:a,r:b,f};if(v[0]==='='){x.a=P(v.slice(1));x.q=Q;W.push(x)}else x.v=v[0]==="'"?v.slice(1):v==='TRUE'?!0:v==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(v)?+v:v;C.set(K(a,b),x)}
const dp=new Map();for(const f of W){const u=new Set();for(const n of f.q)for(const y of W)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])u.add(K(y.c,y.r));dp.set(K(f.c,f.r),u)}
const Y=new Set();for(const f of W){const k=K(f.c,f.r),e=new Set([k]),t=[...dp.get(k)];while(t.length){const q=t.pop();if(q===k){Y.add(k);break}if(e.has(q))continue;e.add(q);for(const z of dp.get(q))t.push(z)}}
const fi=x=>Number.isFinite(x)?x:E('#NUM!');
const n=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v==='boolean')return+v;const q=U.exec(v);return q?q[2]?+q[1]/100:+q[1]:E('#VALUE!')};
const tx=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const bo=v=>{if(typeof v==='boolean')return v;if(X(v))return v;if(v===null)return!1;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?!0:u==='FALSE'?!1:E('#VALUE!')};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cv=(a,b)=>{a=a===null?(typeof b==='number'?0:typeof b==='string'?'':!1):a;b=b===null?(typeof a==='number'?0:typeof a==='string'?'':!1):b;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const c=a.toLowerCase(),d=b.toLowerCase();return c<d?-1:c>d?1:0}const c=Number(a),d=Number(b);return c<d?-1:c>d?1:0};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=cv(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>X(v)?v:Math.trunc(v);
const gt=(c,r)=>{const k=K(c,r),x=C.get(k);if(!x)return null;if(!x.a)return x.v;if(Y.has(k))return E('#CIRC!');if(x.d)return x.v;x.d=1;return(x.v=ev(x.a))===null?x.v=0:x.v};
const co=(a,b,g,d)=>{const o=[];for(let r=b;r<=d;r++)for(let e=a;e<=g;e++)o.push(gt(e,r));return o};
const nm=a=>{const o=[];for(const x of a){if(x[0]==='g')for(const v of co(x[1],x[2],x[3],x[4])){if(X(v))return v;if(typeof v==='number')o.push(v)}else{const v=n(ev(x));if(X(v))return v;o.push(v)}}return o};
const sm=(a,d)=>{const x=nm(a);if(X(x))return x;if(d&&!x.length)return E('#DIV/0!');let s=0;for(const v of x)s+=v;return fi(d?s/x.length:s)};
const ex=(a,h)=>{const x=nm(a);if(X(x))return x;let q=x.length?x[0]:0;for(const v of x)if(h?v>q:v<q)q=v;return q};
const sd=(a,l)=>{if(a.length<1||a.length>2)return E('#VALUE!');const t=tx(ev(a[0]));if(X(t))return t;const q=a.length===2?wh(n(ev(a[1]))):1;if(X(q))return q;if(q<0)return E('#VALUE!');return l?t.slice(0,q):q===0?'':t.slice(-q)};
const pt=(a,k)=>{if(a.length!==1)return E('#VALUE!');let q=n(ev(a[0]));if(X(q))return q;q=L(q);if(q<61||q>2958465)return E('#NUM!');return V(q+H)[k]};
const J={SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let q=0;for(const x of a){if(x[0]==='g'){for(const v of co(x[1],x[2],x[3],x[4]))if(typeof v==='number')q++;continue}const v=ev(x);if(typeof v==='number')q++;else if(typeof v==='boolean'||(typeof v==='string'&&!X(n(v))))q++}return q},IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=bo(ev(a[0]));if(X(q))return q;return q?ev(a[1]):a.length===3?ev(a[2]):!1},VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=a[1];if(q[0]!=='g')return E('#VALUE!');const c=wh(n(ev(a[2])));if(X(c))return c;const z=a.length===4?bo(ev(a[3])):!0;if(X(z))return z;if(c<1)return E('#VALUE!');if(c>q[3]-q[1]+1)return E('#REF!');const k=lk(v,co(q[1],q[2],q[1],q[4]),z?1:0);return k<0?E('#N/A'):gt(q[1]+c-1,q[2]+k)},INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=a[0];if(q[0]!=='g')return E('#VALUE!');let r=wh(n(ev(a[1])));if(X(r))return r;let c=1;if(a.length===3){c=wh(n(ev(a[2])));if(X(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return gt(q[1]+c-1,q[2]+r-1)},MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=a[1];if(q[0]!=='g')return E('#VALUE!');let t=1;if(a.length===3){t=wh(n(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return E('#N/A');const k=lk(v,co(q[1],q[2],q[3],q[4]),t);return k<0?E('#N/A'):k+1},CONCAT:a=>{let s='';for(const x of a){const q=x[0]==='g'?co(x[1],x[2],x[3],x[4]):[ev(x)];for(const v of q){const t=tx(v);if(X(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(a.length!==1)return E('#VALUE!');const t=tx(ev(a[0]));return X(t)?t:t.length},DATE:a=>{if(a.length!==3)return E('#VALUE!');const q=[];for(const x of a){const v=wh(n(ev(x)));if(X(v))return v;q.push(v)}const[y,m,d]=q;if(y<1900||y>9999)return E('#NUM!');const o=y*12+(m-1),e=L(o/12),s=D(e,o-e*12+1,1)+(d-1)-H;return s<61||s>2958465?E('#NUM!'):s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bi(o,a,b){if(o==='&'){const s=tx(a);if(X(s))return s;const t=tx(b);return X(t)?t:s+t}if('<=>'.includes(o[0])){if(X(a))return a;if(X(b))return b;const q=cv(a,b);return o==='='?!q:o==='<>'?q!==0:o==='<'?q<0:o==='>'?q>0:o==='<='?q<=0:q>=0}const x=n(a);if(X(x))return x;const y=n(b);if(X(y))return y;if(o==='/')return y===0?E('#DIV/0!'):fi(x/y);if(o!=='^')return fi(o==='+'?x+y:o==='-'?x-y:x*y);if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');const q=Math.pow(x,y);return Number.isNaN(q)?E('#NUM!'):fi(q)}
function ev(q){switch(q[0]){case'l':return q[1];case'w':return E('#NAME?');case'g':return q[5]?gt(q[1],q[2]):E('#VALUE!');case'n':{const v=ev(q[2]);if(q[1]==='+')return v;const x=n(v);return X(x)?x:x===0?0:-x}case'p':{const x=n(ev(q[1]));return X(x)?x:x/100}case'f':{const f=J[q[1]];return f?f(q[2]):E('#NAME?')}case'b':return bi(q[1],ev(q[2]),ev(q[3]))}}
const fm=v=>X(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
return W.map(x=>`${x.f}\t${fm(gt(x.c,x.r))}\n`).join('')}
for(const i of ls(I).sort()){const o=O+'/'+i;mk(o,{recursive:!0});wr(o+'/values.txt',S(rd(I+'/'+i+'/workbook.txt','utf8')))}
