import fs from'node:fs';
const f=e=>({e});
const[VD,VV,VR,VN,VA,VU,VC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(f);
const E=v=>v&&v.e!==undefined;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let at,R;
function parse(s){let t=[...s.matchAll(TR)],i=0;
const is=v=>t[i]&&t[i][5]==v;
const pr=()=>{let x=t[i++];if(!x)throw 0;
if(x[1])return[0,+x[1]];
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let p=x[3].replaceAll('$','').split(':'),A=co(p[0]),B=co(p[1]||p[0]),n=p[1]?[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:[1,A[0],A[1]];R.push(n);return n}
if(x[4]){let w=x[4].toUpperCase();if(is('(')){i++;let a=[];while(!is(')')){a.push(pe(0));if(is(','))i++;else break}if(!is(')'))throw 0;i++;return[4,w,a]}if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];return[3,w]}
if(x[5]=='('){let e=pe(0);if(!is(')'))throw 0;i++;return e}throw 0};
const pu=()=>{let n=0;while(is('-')||is('+')){n^=is('-');i++}let a=pr();while(is('%')){i++;a=[7,0,a]}return n?[6,'-',a]:a};
const lv=['=<><><=>=','&','+-','*/','^'];
const pe=l=>{if(l==5)return pu();let a=pe(l+1);while(t[i]&&t[i][5]&&lv[l].includes(t[i][5])){let p=t[i++][5];a=[5,p,a,pe(l+1)]}return a};
let r=pe(0);if(t[i])throw 0;return r}
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>typeof v=='number'?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:VV)(NR.exec(v));
const nT=n=>''+(+n.toPrecision(15));
const tT=v=>v==null?'':typeof v=='string'?v:E(v)?v:typeof v=='number'?nT(v):v?'TRUE':'FALSE';
const tB=v=>typeof v=='string'?(u=>u=='TRUE'?true:u=='FALSE'?false:VV)(v.toUpperCase()):v==null?false:E(v)?v:v!=0;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=t=>typeof t=='number'?0:typeof t=='string'?'':false;
const od=(a,b)=>{if(a==null)a=z(b);if(b==null)b=z(a);if(rk(a)!=rk(b))return rk(a)-rk(b);if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const fi=x=>isFinite(x)?x:VU;
const gn=a=>{let v=tN(ev(a));return E(v)?v:Math.trunc(v)};
const vl=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.z)return VC;x.v??=ev(x.a)??0;return x.v};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cl=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const nm=a=>{let o=[];for(let x of a){let q=rc(x);if(q){for(let v of cl(q)){if(E(v))return v;typeof v=='number'&&o.push(v)}}else{let v=tN(ev(x));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||E(x)||E(v)||rk(x)!=rk(v))continue;let o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const FN=Object.create(null);
FN.SUM=a=>{let x=nm(a);return E(x)?x:fi(x.reduce((s,v)=>s+v,0))};
FN.AVERAGE=a=>{let x=nm(a);if(E(x))return x;return x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):VD};
FN.MIN=a=>{let x=nm(a);return E(x)?x:x.length?Math.min(...x):0};
FN.MAX=a=>{let x=nm(a);return E(x)?x:x.length?Math.max(...x):0};
FN.COUNT=a=>{let n=0;for(let g of a){let q=rc(g);if(q){for(let v of cl(q))typeof v=='number'&&n++;continue}let v=ev(g);n+=typeof v=='number'?1:typeof v=='boolean'?1:typeof v=='string'&&!E(tN(v))?1:0}return n};
FN.IF=a=>{if(a.length<2|a.length>3)return VV;let c=tB(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false};
FN.VLOOKUP=a=>{if(a.length<3|a.length>4)return VV;let v=ev(a[0]);if(E(v))return v;if(v===null)return VA;let q=rc(a[1]);if(!q)return VV;let c=gn(a[2]);if(E(c))return c;let p=a[3]?tB(ev(a[3])):true;if(E(p))return p;if(c<1)return VV;if(c>q[3]-q[1]+1)return VR;let k=lk(v,cl([2,q[1],q[2],q[1],q[4]]),+p);if(k<0)return VA;return vl(q[1]+c-1,q[2]+k)};
FN.INDEX=a=>{if(a.length<2|a.length>3)return VV;let q=rc(a[0]);if(!q)return VV;let r=gn(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=gn(a[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VV;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return VR;return vl(q[1]+c-1,q[2]+r-1)};
FN.MATCH=a=>{if(a.length<2|a.length>3)return VV;let v=ev(a[0]);if(E(v))return v;if(v===null)return VA;let q=rc(a[1]);if(!q)return VV;let t=1;if(a[2]){t=gn(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[4]-q[2]&&q[3]-q[1])return VA;let k=lk(v,cl(q),t);return k<0?VA:k+1};
FN.CONCAT=a=>{let s='';for(let g of a){let q=rc(g);for(let v of q?cl(q):[ev(g)]){let t=tT(v);if(E(t))return t;s+=t}}return s};
const sd=(a,l)=>{if(!a.length|a.length>2)return VV;let t=tT(ev(a[0]));if(E(t))return t;let n=a[1]?gn(a[1]):1;if(E(n))return n;if(n<0)return VV;return l?t.slice(0,n):n==0?'':t.slice(-n)};
FN.LEFT=a=>sd(a,1),FN.RIGHT=a=>sd(a,0);
FN.LEN=a=>{if(a.length!=1)return VV;let t=tT(ev(a[0]));return E(t)?t:t.length};
FN.DATE=a=>{if(a.length!=3)return VV;let p=a.map(gn);if(p.some(E))return p.find(E);if(p[0]<1900|p[0]>9999)return VU;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:VU};
const pt=(a,k)=>{if(a.length!=1)return VV;let n=tN(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return VU;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
FN.YEAR=a=>pt(a,0),FN.MONTH=a=>pt(a,1),FN.DAY=a=>pt(a,2);
const un2=n=>{let x=tN(ev(n[2]));return E(x)?x:n[0]==6?-x||0:x/100};
const EV=[n=>n[1],n=>vl(n[1],n[2]),()=>VV,()=>VN,n=>{let q=FN[n[1]];return q?q(n[2]):VN},n=>bi(n[1],ev(n[2]),ev(n[3])),un2,un2];
const ev=n=>EV[n[0]](n);
function bi(o,a,b){
if(o=='&'){let s=tT(a),t=tT(b);return E(s)?s:E(t)?t:s+t}
if('<=>'.includes(o[0])){if(E(a))return a;if(E(b))return b;let r=od(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
let x=tN(a),y=tN(b);if(E(x))return x;if(E(y))return y;
if(o=='^'){if(!x&&!y)return VU;if(!x&&y<0)return VD;let p=x**y;return p!=p?VU:fi(p)}
return o=='/'?(y?fi(x/y):VD):fi(o=='+'?x+y:o=='-'?x-y:x*y)}
const fm=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
function solve(t){let cs=t.split('\n').slice(0,-1).map(ln=>{let p=ln.split('\t');return{n:p[0],c:p[0].charCodeAt(0)-64,r:+p[0].slice(1),f:p[1]}});
at={};let fs=[];
for(let x of cs){let g=x.f[0]=='=';R=[];x.a=g?parse(x.f.slice(1)):null;x.R=R;if(!g)x.v=cn(x.f);x.f=g;at[x.r*32+x.c]=x;if(g)fs.push(x)}
for(let x of fs){let d=[];for(let r of x.R){if(r[0]==1){let g=at[r[2]*32+r[1]];if(g?.f)d.push(g)}else d.push(...fs.filter(g=>g.c>=r[1]&&g.c<=r[3]&&g.r>=r[2]&&g.r<=r[4]))}x.d=d}
for(let x of fs){let s=[...x.d],w=new Set;while(s.length){let v=s.pop();if(v==x){x.z=1;break}for(let u of v.d)if(!w.has(u)){w.add(u);s.push(u)}}}
return fs.map(x=>x.n+'\t'+fm(vl(x.c,x.r))+'\n').join('')}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
fs.readdirSync(I).forEach(id=>{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',solve(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
