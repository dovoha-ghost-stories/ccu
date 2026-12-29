// 大學部宿舍室內：格局依現場照片與住宿生描述重建。GEO 產生幾何（瀏覽器與離線算光共用），DORM 是執行時
const GEO=(()=>{
const FH=3.24,CW=4.7,CO=6.2,H=2.95,T=[0,1,2,3,4,5,6,7].map(k=>-14+k*4); // T[k]：從交誼廳端數來第 k 間寢室中心
// 材質貼圖涵蓋的公尺數
const SZ={flo:1.32,floL:1.2,redt:.66,wall:3,ceil:3,ceilp:1.2,gran:1,granr:.6,steel:1.2,steelh:1.2,otile:1.04,stone:1,conc:2.4,doorw:1,wood:1,frame:1,alum:1,mesh:.36,bw:.8,bf:.8,lob:2.4,vfl:.8,pave:1.6,ter:2,tered:1,cem:1.4,cloth:.6,cur:.9,black:1,white:1,plas:1,brown:1,rail:1,lam:1,check:.5,red:1,ivory:1,bump:1,porc:1,blue:1,rfl:1.32,wallp:3,wallc:3,wallr:3,peel:3,cemw:3,cemc:3,ceilr:3,slat:1.05,steelv:2.32,bpv:1.04,stoneb:1,granW:1,lgran:1,soil:1.4,card:.7,dwood:.8,swood:.6,ward:1,rattan:.4,lamd:1,acy:.33,oldt:1.5};
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
function Mod(name){const Q=[],L=[],S=[],m={name,Q,L,S,
 q(mat,o,u,v,p={}){Q.push({m:mat,o,u,v,...p})},
 fl(mat,x0,z0,x1,z1,y=0,p){m.q(mat,[x0,y,z1],[x1-x0,0,0],[0,0,z0-z1],p)},
 ce(mat,x0,z0,x1,z1,y,p){m.q(mat,[x0,y,z0],[x1-x0,0,0],[0,0,z1-z0],p)},
 w(mat,x0,z0,x1,z1,y0,y1,p){m.q(mat,[x0,y0,z0],[x1-x0,0,z1-z0],[0,y1-y0,0],p)},// 由室內看過去，左到右
 seg(a,b,c,d){S.push([a,b,c,d])},
 xs(x,z,w,d=w,r=0){const c=Math.cos(r),s=Math.sin(r),P=(a,b)=>[x+a*c+b*s,z-a*s+b*c];m.seg(...P(-w,-d),...P(w,d));m.seg(...P(-w,d),...P(w,-d))},
 // 牆：op=[起,迄,下,上]；sk 踢腳；bd 地磚紅邊
 W(mat,x0,z0,x1,z1,o={}){const L0=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L0,dz=(z1-z0)/L0,y0=o.y0||0,y1=o.y1||H,at=a=>[x0+dx*a,z0+dz*a],pc=(a,b,c,d,mt=mat)=>{if(b-a<.004||d-c<.004)return;const p=at(a),q=at(b);m.w(mt,p[0],p[1],q[0],q[1],c,d,o.p)};
  const nx=-dz,nz=dx,sk=(a,b)=>{const p=at(a),q=at(b);if(b-a<.01)return;if(o.sk){const e=.014,h=o.skh||.1;m.w(o.sk,p[0]+nx*e,p[1]+nz*e,q[0]+nx*e,q[1]+nz*e,y0,y0+h);m.q(o.sk,[p[0]+nx*e,y0+h,p[1]+nz*e],[q[0]-p[0],0,q[1]-p[1]],[-nx*e,0,-nz*e])}
   if(o.bd){const w=.13;m.q(o.bd,[p[0]+nx*w,y0+.004,p[1]+nz*w],[q[0]-p[0],0,q[1]-p[1]],[-nx*w,0,-nz*w])}if(o.col!==0)m.seg(p[0],p[1],q[0],q[1])};
  let c=0;for(const[a,b,e,f]of(o.op||[]).slice().sort((p,q)=>p[0]-q[0])){const lo=o.dado;if(lo){pc(c,a,y0,lo[1],lo[0]);pc(c,a,lo[1],y1)}else pc(c,a,y0,y1);sk(c,a);pc(a,b,y0,e,lo&&e<=lo[1]?lo[0]:mat);pc(a,b,f,y1);if(e>y0+.25)sk(a,b);c=b}
  if(o.dado){pc(c,L0,y0,o.dado[1],o.dado[0]);pc(c,L0,o.dado[1],y1)}else pc(c,L0,y0,y1);sk(c,L0)},
 box(mat,x0,y0,z0,x1,y1,z1,p={}){const s=p.skip||'';if(!s.includes('s'))m.w(mat,x0,z1,x1,z1,y0,y1,p);if(!s.includes('n'))m.w(mat,x1,z0,x0,z0,y0,y1,p);if(!s.includes('e'))m.w(mat,x1,z1,x1,z0,y0,y1,p);if(!s.includes('w'))m.w(mat,x0,z0,x0,z1,y0,y1,p);if(!s.includes('u'))m.fl(p.top||mat,x0,z0,x1,z1,y1,p);if(!s.includes('d'))m.ce(mat,x0,z0,x1,z1,y0,p);if(p.col){m.seg(x0,z0,x1,z0);m.seg(x1,z0,x1,z1);m.seg(x1,z1,x0,z1);m.seg(x0,z1,x0,z0)}},
 // 任意方向方塊：中心底 c，三軸向量（全長）
 ob(mat,c,a,b,d,p={}){if((a[1]*b[2]-a[2]*b[1])*d[0]+(a[2]*b[0]-a[0]*b[2])*d[1]+(a[0]*b[1]-a[1]*b[0])*d[2]<0)d=d.map(x=>-x);const f=(o,u,v)=>m.q(mat,o,u,v,p),n=k=>k.map(x=>-x),o=add(add(add(c,a,-.5),b,-.5),d,-.5);f(add(o,d),a,b);f(add(o,a),n(a),b);f(add(add(o,a),d),n(d),b);f(o,d,b);f(add(add(o,b),d),a,n(d));f(o,a,d)},
 rb(mat,cx,y0,cz,w,h,d,r,p={}){const c=Math.cos(r),s=Math.sin(r);m.ob(mat,[cx,y0+h/2,cz],[w*c,0,-w*s],[0,h,0],[d*s,0,d*c],p);if(p.col){const k=(i,j)=>[cx+i*w/2*c+j*d/2*s,cz-i*w/2*s+j*d/2*c],A=k(-1,-1),B=k(1,-1),C=k(1,1),D=k(-1,1);m.seg(...A,...B);m.seg(...B,...C);m.seg(...C,...D);m.seg(...D,...A)}},
 cyl(mat,a,b,r,n=8,p={}){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d),k=d.map(x=>x/l),h=Math.abs(k[1])>.9?[1,0,0]:[0,1,0],c=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],nm=v=>{const s=Math.hypot(...v);return v.map(x=>x/s)},e=nm(c(h,k)),f=c(k,e);
  for(let i=0;i<n;i++){const t0=i/n*6.28318,t1=(i+1)/n*6.28318,P=t=>add(add(a,e,Math.cos(t)*r),f,Math.sin(t)*r),p0=P(t0),p1=P(t1);m.q(mat,p0,[p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],d,{sm:1,...p})}if(p.cap){const s=r*1.4;m.q(mat,add(add(b,e,-s/2),f,-s/2),e.map(x=>x*s),f.map(x=>x*s),p)}},
 dec(mat,x,y,z,w,h,n,p={}){if(p.flat){const{flat,g:_g,...o}=p;return flat>0?m.fl(mat,x-w/2,z-h/2,x+w/2,z+h/2,y,{fit:1,...o}):m.ce(mat,x-w/2,z-h/2,x+w/2,z+h/2,y,{fit:1,...o})}const d={s:[1,0],n:[-1,0],e:[0,-1],w:[0,1]}[n],k={s:[0,1],n:[0,-1],e:[1,0],w:[-1,0]}[n],g=p.g==null?.012:p.g;m.q(mat,[x-d[0]*w/2+k[0]*g,y-h/2,z-d[1]*w/2+k[1]*g],[d[0]*w,0,d[1]*w],[0,h,0],{fit:1,...p})},
 lamp(g,o,u,v,pw=1){L.push({g,o,u,v,pw})},bulb(g,o,pw=1,r=.04){L.push({g,o,r,pw})},
 // 左右對稱：把 f 建的東西鏡到 x 的另一側
 mir(f,gm={},only){const t=Mod(name);f(t,1);if(!only)m.put(t);const fx=v=>[-v[0],v[1],v[2]];for(const q of t.Q){if(q.tri){m.q(q.m,fx(q.o),fx(q.v),fx(q.u),{...q});continue}const u=fx(q.u);m.q(q.m,add(fx(q.o),u),u.map(x=>-x),fx(q.v),{...q,m:undefined,o:undefined,u:undefined,v:undefined,...(q.em!=null?{em:gm[q.em]??q.em}:{}),...(q.dk!=null?{dk:q.dk<16?q.dk+8:q.dk+2}:{}),...(q.m=='dglow'||q.m=='plate'?{cell:q.cell+8}:q.m=='rooms'?{cell:1}:{})})}
  for(const l of t.L){const g=gm[l.g]??l.g;if(l.r)L.push({...l,g,o:fx(l.o)});else{const u=fx(l.u);L.push({...l,g,o:add(fx(l.o),u),u:u.map(x=>-x),v:fx(l.v)})}}for(const s of t.S)S.push([-s[0],s[1],-s[2],s[3]])},
 put(t){for(const q of t.Q)Q.push(q);for(const l of t.L)L.push(l);for(const s of t.S)S.push(s)}};
 const oq=m.q;m.q=(mat,o,u,v,p={})=>{const{m:_a,o:_b,u:_c,v:_d,...r}=p;oq(mat,o,u,v,r)};return m}

// 輕鋼架燈具：n 支燈管各屬哪個光群（-1 = 壞掉）
function panel(m,x,z,y,gs,rot=0,l=1.18,w=.56){const a=rot?[w,l]:[l,w];m.ce('louv',x-a[0]/2,z-a[1]/2,x+a[0]/2,z+a[1]/2,y-.004,{fit:1,rotuv:rot});const n=gs.length;gs.forEach((g,i)=>{const t=((i+.5)/n-.5)*w*.86;const x0=rot?x+t-.028:x-l*.46,x1=rot?x+t+.028:x+l*.46,z0=rot?z-l*.46:z+t-.028,z1=rot?z+l*.46:z+t+.028;m.ce(g<0?'tubeoff':'tube',x0,z0,x1,z1,y-.012,g<0?{}:{em:g});if(g>=0)m.lamp(g,[x0,y-.03,z0],[x1-x0,0,0],[0,0,z1-z0],1.25)})}
const bare=(m,g,x,z,y)=>{m.cyl('ivory',[x,y,z],[x,y-.05,z],.055,8);m.cyl('tube',[x,y-.05,z],[x,y-.14,z],.032,8,{em:g,cap:1});m.bulb(g,[x,y-.19,z],2.1)};

// ---------- 樓梯間（單側，x 為右側；門在 z=5.2 面向電梯間）----------
// 照片：門內是一段通道，走到底是轉角平台，接著往電梯背後轉，繞中間的天井一圈，四段、每段五階到下一樓。
// 一樓沒有門也沒有地下室：開口一進去就先上六階，到第一個轉角平台（離地約一公尺）；平台正前方是矮牆和扶手，要從那裡往下看，才看得到底下那塊鋪舊方磚的空地。
const ST={z0:5.2,zp:6.7,za:7.85,zb:9.02,z3:10.12,xa:.46,xb:1.56,xc:2.68,xe:2.76,xd:3.6,x1:CW-.01,ch:.5,r:FH/20,e:FH*.3},SQ=FH/4;
// 某一點離該層平台多高（0～一層樓）；天井裡不會站人
const stairH=(x,z)=>{const{za,zb,xb,xc,xe,xd}=ST,k=(a,b,t)=>Math.min(1,Math.max(0,(t-a)/(b-a)));if(z<za)return x>xc?0:SQ*k(xc,xb,x);if(z>=zb)return SQ*(2+k(xb,xe,x));return x<(xb+xd)/2?SQ*(1+k(za,zb,z)):SQ*(3+k(zb,za,z))};
const inStair=(x,z)=>x<ST.x1&&(z>ST.z0+.05&&x>ST.xc-.02||z>ST.zp-.02&&x>ST.xa-.05)&&z<ST.z3+.15;
function qn(m,mat,o,u,v,n,p){const c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(c[0]*n[0]+c[1]*n[1]+c[2]*n[2]<0){o=add(o,u);u=u.map(a=>-a)}m.q(mat,o,u,v,p)}
// 一段樓梯：p 天井側起點、d 往上的方向、w 靠牆的方向、fw 寬、R 水平長、y0 起點高
function fly(m,p,d,w,fw,R,y0,n=5){const r=ST.r,t=R/(n-1),D=[d[0],0,d[1]],W=[w[0],0,w[1]],up=[0,1,0],at=(s,q,h)=>[p[0]+d[0]*s+w[0]*q,h,p[1]+d[1]*s+w[1]*q],mul=(a,k)=>a.map(x=>x*k),nd=mul(D,-1);
 for(let i=0;i<n;i++){const s=t*i,Y=y0+r*(i+1);qn(m,'ter',at(s,0,Y-r),mul(W,fw),[0,r,0],nd);for(const[a,b]of[[.06,.2],[fw-.16,fw]])qn(m,'tered',add(at(s,a,Y-r),D,-.003),mul(W,b-a),[0,r,0],nd);
  if(i<n-1){qn(m,'ter',at(s,0,Y),mul(W,fw),mul(D,t),up);for(const[a,b]of[[.06,.2],[fw-.16,fw]])qn(m,'tered',at(s,a,Y+.003),mul(W,b-a),mul(D,t),up)}
  const A=at(s-.012,.2,Y-.02),B=at(s+.035,fw-.16,Y+.006);m.box('black',Math.min(A[0],B[0]),A[1],Math.min(A[2],B[2]),Math.max(A[0],B[0]),B[1],Math.max(A[2],B[2]),{skip:'d'})}
 /* 底面多出 6 公分，接到矮牆外側，才不會從底下看到縫 */const ow=.06,fo=fw+ow;qn(m,'ceil',at(0,-ow,y0-.3),mul(W,fo),add(mul(D,R),[0,r*n,0]),[0,-1,0]);qn(m,'ceil',at(0,-ow,y0-.3),mul(W,fo),[0,.14,0],nd);qn(m,'ceil',at(R,-ow,y0+r*n-.3),mul(W,fo),[0,.14,0],D);qn(m,'tered',at(0,fw-.008,y0),add(mul(D,R),[0,r*n,0]),[0,.3,0],mul(W,-1))}
// 天井邊的矮牆（可斜）：從 A 到 B，w 指向樓梯這一側；上面一支不鏽鋼扶手
const PH=.68,RH=1.04;
function par(m,A,B,a,b,w){const U=[B[0]-A[0],b-a,B[1]-A[1]],W=[w[0],0,w[1]],at=(q,h)=>[A[0]+w[0]*q,h,A[1]+w[1]*q],sl=Math.abs(b-a)>.01;
 qn(m,'wall',at(.06,a-.1),U,[0,PH+.1,0],W);{const t=sl?.3:.16;qn(m,'wall',at(-.06,a-t),U,[0,PH+t,0],W.map(x=>-x))}qn(m,'ter',at(-.085,a+PH+.03),U,W.map(x=>x*.17),[0,1,0]);for(const s of[1,-1])qn(m,'ter',at(s*.085,a+PH-.01),U,[0,.04,0],W.map(x=>x*s));
 qn(m,'tered',at(.068,a),U,[0,sl?.3:.12,0],W);m.cyl('rail',[A[0],a+RH,A[1]],[B[0],b+RH,B[1]],.026,6)}
function storey(m,y,o){const{z0,zp,za,zb,z3,xa,xb,xc,xe,xd,x1,ch,r}=ST,q=SQ,F=o.first,e=F?ST.e:0,P=[[xc,z0],[x1,z0],[x1,z3-ch],[x1-ch,z3],[xa+ch,z3],[xa,z3-ch],[xa,zp],[xc,zp],[xc,z0]],g=o.g||0;
 for(let i=0;i<8;i++)m.W('wall',...P[i],...P[i+1],{y0:y-e,y1:y+FH,col:o.main?1:0,...(i?{}:{op:[F?[.02,x1-xc-.08,y-e,y-e+2.6]:[.08,1.18,y,y+2.12]]})});
 const slab=(a,b,c,d,L)=>{m.fl('ter',a,b,c,d,L);m.ce('ceil',a,b,c,d,L-.16)},sk=(a,b,c,d,L)=>{const l=Math.hypot(c-a,d-b),n=[-(d-b)/l*.01,(c-a)/l*.01];m.w('tered',a+n[0],b+n[1],c+n[0],d+n[1],L,L+.12)};
 // 通道與四個轉角平台
 if(F){const n=6,t=(zp-z0-.02)/(n-1);for(let i=0;i<n;i++){const Z=z0+.02+t*i,Y=y-e+r*(i+1);m.w('ter',x1,Z,xc,Z,Y-r,Y);for(const[a,b]of[[xc,xc+.16],[x1-.16,x1]]){m.w('tered',b,Z-.003,a,Z-.003,Y-r,Y);if(i<n-1)m.fl('tered',a,Z,b,Z+t,Y+.003)}if(i<n-1)m.fl('ter',xc,Z,x1,Z+t,Y);m.box('black',xc+.16,Y-.02,Z-.012,x1-.16,Y+.006,Z+.035,{skip:'d'})}
  for(const[x,n0]of[[xc+.008,[1,0,0]],[x1-.008,[-1,0,0]]])qn(m,'tered',[x,y-e,z0+.02],[0,e,zp-z0-.02],[0,.3,0],n0)}
 else{slab(xc,z0,x1,zp,y);sk(x1,z0,x1,zp,y);sk(xc,zp,xc,z0,y);m.fl('tered',xc,z0,xc+.12,zp,y+.003);m.fl('tered',x1-.12,z0,x1,zp,y+.003)}
 slab(xc,zp,x1,za,y);sk(x1,zp,x1,za,y);m.fl('tered',x1-.12,zp,x1,za,y+.003);m.fl('tered',xc,za-.18,F?x1:xd,za-.06,y+.003);m.w('ceil',xc,za,x1,za,y-.16,y);
 slab(xa,zp,xb,za,y+q);sk(xb,zp,xa,zp,y+q);sk(xa,za,xa,zp,y+q);
 slab(xa,zb,xb,z3,y+2*q);sk(xa,z3-ch,xa,zb,y+2*q);sk(xa+ch,z3,xa,z3-ch,y+2*q);sk(xb,z3,xa+ch,z3,y+2*q);
 slab(xe,zb,x1,z3,y+3*q);sk(x1,zb,x1,z3-ch,y+3*q);sk(x1,z3-ch,x1-ch,z3,y+3*q);sk(x1-ch,z3,xe,z3,y+3*q);m.w('ceil',xd,zb,xe,zb,y+3*q-.16,y+3*q);
 // 四段樓梯
 fly(m,[xc,za],[-1,0],[0,-1],za-zp,xc-xb,y);fly(m,[xb,za],[0,1],[-1,0],xb-xa,zb-za,y+q);fly(m,[xb,zb],[1,0],[0,1],z3-zb,xe-xb,y+2*q);fly(m,[xd,zb],[0,-1],[1,0],x1-xd,zb-za,y+3*q);
 // 天井四周的矮牆；一樓的第一個平台正前方整段都是矮牆
 par(m,[F?x1:xd,za],[xc,za],y,y,[0,-1]);par(m,[xc,za],[xb,za],y,y+q,[0,-1]);par(m,[xb,za],[xb,zb],y+q,y+2*q,[-1,0]);par(m,[xb,zb],[xe,zb],y+2*q,y+3*q,[0,1]);par(m,[xe,zb],[xd,zb],y+3*q,y+3*q,[0,1]);par(m,[xd,zb],[xd,za],y+3*q,y+FH,[1,0]);
 for(const[x,z,L,c]of[[xd,za,y,1],[xc,za,y,0],[xb,za,y+q,1],[xb,zb,y+2*q,1],[xe,zb,y+3*q,0],[xd,zb,y+3*q,1]]){if(c){m.box('wall',x-.06,L-.3,z-.06,x+.06,L+PH,z+.06,{skip:'u'});m.fl('ter',x-.085,z-.085,x+.085,z+.085,L+PH+.031)}m.cyl('rail',[x,L+PH,z],[x,L+RH,z],.024,6)}
 // 壁燈：第一個平台、對角的平台
 m.box('ivory',x1-.07,y+2.25,7.17,x1,y+2.4,7.33,{skip:'e'});m.cyl('tube',[x1-.1,y+2.25,7.25],[x1-.1,y+2.14,7.25],.034,8,{em:g,cap:1});m.bulb(g,[x1-.17,y+2.1,7.25],1.5);
 {const L=y+2*q,X=1.12;m.box('ivory',X-.09,L+2.05,z3-.07,X+.09,L+2.2,z3,{skip:'s'});m.cyl('tube',[X,L+2.05,z3-.1],[X,L+1.94,z3-.1],.034,8,{em:g,cap:1});m.bulb(g,[X,L+1.9,z3-.17],1.7)}
 m.dec('switch',x1,y-e+1.12,z0+.32,.12,.07,'w');
 if(F){flat(m,y);// 滅火器：靠走廊牆的角落，09–16 側三支、另一側兩支
  for(const[z,p]of[[7.62,{}],[7.44,{}],[7.26,{dk:90}]]){const x=x1-.12;m.cyl('red',[x,y+.02,z],[x,y+.46,z],.075,10,{cap:1,...p});m.cyl('black',[x,y+.46,z],[x,y+.56,z],.024,6,{cap:1,...p});m.cyl('black',[x,y+.5,z],[x-.08,y+.28,z],.01,4,p)}
  // 隔牆上的電箱：01–08 側是一整片，09–16 側是兩個小的
  m.dec('steelv',xc,y-e+1.86,6.02,.86,1.62,'e',{dk:92});m.dec('steelv',xc,y-e+1.12,5.62,.5,.56,'e',{dk:90});m.dec('steelv',xc,y-e+1.2,6.05,.22,.42,'e',{dk:90})}
 else{fr(m,2.76,z0,3.86,y,2.12);if(o.plate!=null)m.dec('fplate',3.31,y+2.42,z0,.34,.2,'s',{cell:o.plate});
  if(o.dyn){const p={dk:40};m.w('steeld',3.86,z0+.02,2.76,z0+.02,y,y+2.12,{fit:1,...p});m.w('steeld',2.76,z0+.062,3.86,z0+.062,y,y+2.12,{fit:1,...p});m.w('frame',2.76,z0+.02,2.76,z0+.062,y,y+2.12,p);m.box('rail',2.86,y+.98,z0+.09,3.72,y+1.05,z0+.15,p);
   for(const z of[5.72,5.94])m.dec('steelv',xc,y+.6,z,.18,.68,'e');
   // 大電箱：只有 09–16 側（tag 91）
   const x=x1,k={skip:'e',dk:90};m.box('ecab',x-.16,y+.32,5.75,x,y+1.95,6.6,k);for(let i=0;i<3;i++)for(let j=0;j<3;j++)m.box('black',x-.17,y+1.12+i*.25,5.84+j*.13,x-.155,y+1.22+i*.25,5.87+j*.13,k);m.box('black',x-.17,y+1.0,5.76,x-.158,y+1.02,6.59,k);for(const h of[.75,1.45])m.box('rail',x-.2,y+h,5.8,x-.16,y+h+.07,5.85,{dk:90})}
  else m.w('steeld',2.76,z0+.02,3.86,z0+.02,y,y+2.12,{fit:1})}}
// 一樓底下的空地：舊方磚、紙箱、紙屑、壓扁的罐子。只能從轉角的矮牆往下看
function flat(m,y){const{za,zb,z3,xa,xb,xc,x1}=ST,g=y-ST.e;m.fl('oldt',xa,za,x1,z3,g);m.w('wall',xa,za+.055,xc,za+.055,g,y+SQ-.16);m.w('wall',xc,za+.055,x1,za+.055,g,y);
 const a=2.62,b=8.98,c=2.98,d=9.28;m.box('card',a,g,b,c,g+.24,d,{skip:'u'});m.fl('dark',a+.012,b+.012,c-.012,d-.012,g+.03);m.w('card',c-.01,b+.012,a+.01,b+.012,g+.03,g+.24);m.w('card',a+.01,d-.012,c-.01,d-.012,g+.03,g+.24);m.w('card',a+.012,b+.01,a+.012,d-.01,g+.03,g+.24);m.w('card',c-.012,d-.01,c-.012,b+.01,g+.03,g+.24);m.q('card',[a,g+.24,b],[c-a,0,0],[0,.07,-.13]);m.q('card',[c,g+.24,b],[0,0,d-b],[.14,-.05,0]);
 for(const[x,z,w,t,k]of[[2.4,8.7,.2,.4,0],[3.72,8.75,.13,1.9,1],[3.25,8.85,.26,2.6,2],[2.2,9.3,.24,.7,2],[3.95,9.02,.1,.9,1],[4.3,8.7,.12,2.2,1],[4.42,9.3,.2,.2,0],[2.12,8.98,.2,1.2,3],[3.5,9.45,.14,2.9,1],[3.42,9.12,.16,.7,3],[4.05,9.6,.2,1.4,0],[2.75,9.6,.18,2.4,2],[1.2,8.8,.2,.9,0],[1.7,9.5,.14,.3,1]]){const s=Math.sin(t),c2=Math.cos(t);m.q('litter',[x-(c2+s)*w/2,g+.007+k*.001,z-(s-c2)*w/2],[c2*w,0,s*w],[s*w,0,-c2*w],{cell:k})}}
function fr(m,x0,z,x1,y,h,mt='frame'){for(const[a,b]of[[x0-.07,x0],[x1,x1+.07]])m.box(mt,a,y,z-.06,b,y+h+.07,z+.06);m.box(mt,x0,y+h,z-.06,x1,y+h+.07,z+.06)}
// 三樓以上共用：y=0 是目前這一層的平台。動態群組 64＝上一層（十樓時隱藏）、66＝十樓的頂
// 光群：0 這一層 1 底下 2 上一層
function STAIR(){const m=Mod('stair'),{z0,zp,za,z3,xa,xc,x1,ch}=ST;storey(m,-2*FH,{g:1});storey(m,-FH,{g:1});storey(m,0,{g:0,main:1,dyn:1,plate:1});m.fl('oldt',xa,zp,x1,z3,-2*FH-.03);const n=m.Q.length;storey(m,FH,{g:2,plate:2});m.ce('ceil',xa,zp,x1,z3,2*FH-.02);for(let i=n;i<m.Q.length;i++)m.Q[i].dk=64;
 const p={dk:66,no:1},t=FH+.9;m.ce('ceil',xc,z0,x1,zp,FH-.16,p);m.ce('ceil',xa,zp,x1,za,FH-.165,p);m.w('ceil',xa,za,x1,za,FH-.165,t,p);m.ce('ceil',xa,za,x1,z3,t,p);for(const[a,b,c,d]of[[x1,za,x1,z3-ch],[x1,z3-ch,x1-ch,z3],[x1-ch,z3,xa+ch,z3],[xa+ch,z3,xa,z3-ch],[xa,z3-ch,xa,za]])m.w('wall',a,b,c,d,FH,t,p);return m}
// 一、二樓共用：y=0 是一樓地面
function STAIR1(){const m=Mod('stair1');storey(m,ST.e,{first:1,main:1});storey(m,ST.e+FH,{dyn:1,plate:3});storey(m,ST.e+2*FH,{});m.ce('ceil',ST.xa,ST.zp,ST.x1,ST.z3,ST.e+3*FH-.02);return m}
// ---------- 樓層（one=一樓）----------
// 光群：0 電梯間 1 逃生燈(綠) 2 右走廊 3 左走廊 4 夜色 5 交誼A/大廳A 6 交誼B/大廳B 7 後側A 8 後側B 9 衛浴 10 出口燈(白) 11 紅燈/販賣機
const RD=k=>T[k]+(k%2?-.75:.75); // 門中心
function win(m,x0,z0,x1,z1,y0,y1,cols,o={}){const L=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L,nx=-dz,nz=dx,mt=o.mt||'alum',t=.05,d=.06,at=(a,y)=>[x0+dx*a,y,z0+dz*a],bar=(a0,a1,b0,b1)=>{const c=at((a0+a1)/2,(b0+b1)/2);m.ob(mt,c,[dx*(a1-a0),0,dz*(a1-a0)],[0,b1-b0,0],[nx*d,0,nz*d])};
 const T0=y1-y0>1.1&&!o.plain?y0+(y1-y0)*.26:y0;bar(0,L,y0,y0+t);bar(0,L,y1-t,y1);if(T0>y0)bar(0,L,T0-t/2,T0+t/2);let s=0;const tot=cols.reduce((a,b)=>a+b,0);bar(0,t,y0,y1);for(const c of cols){s+=c/tot*L;bar(Math.min(s-t/2,L-t),Math.min(s+t/2,L),y0,y1)}
 if(o.g!==0){const a=at(0,y0),b=at(L,y0);m.w(o.g||'glass',a[0],a[2],b[0],b[2],y0,y1,{no:1,nl:1,fit:1})}}
// 寢室門：k 為由交誼廳端數來第幾間，牆在 x=CO 面向 -x
function roomDoor(m,k){const z=RD(k),w=.92,h=2.08,s=k%2?1:-1,x=CO,no=k;
 for(const[a,b]of[[z-w/2-.07,z-w/2],[z+w/2,z+w/2+.07]])m.box('frame',x-.02,0,a,x+.14,h+.07,b);m.box('frame',x-.02,h,z-w/2,x+.14,h+.07,z+w/2);
 m.fl('redt',x,z-w/2,x+.14,z+w/2,.004);
 // 門扇（可隱藏）
 m.w('doorw',x+.09,z-w/2,x+.09,z+w/2,0,h,{fit:1,dk:no});for(let i=0;i<3;i++){const y=1.62-i*.3;m.dec('dwf',x+.09,y,z+s*.12,.25,.25,'w',{g:.006,dk:no});m.dec('dglow',x+.09,y,z+s*.12,.19,.19,'w',{g:.012,dk:no,cell:no})}
 m.dec('plate',x+.09,1.87,z+s*.12,.24,.1,'w',{dk:no,cell:no});m.cyl('rail',[x+.09,1,z-s*.38],[x+.02,1,z-s*.38],.026,8,{cap:1,dk:no});
 // 氣窗
 const c=z+s*1.35;m.box('alum',x-.015,1.93,c-.33,x+.02,2.34,c+.33,{skip:'e'});m.dec('dglow',x-.015,2.135,c-.15,.24,.32,'w',{g:.006,cell:no});m.dec('dglow',x-.015,2.135,c+.15,.24,.32,'w',{g:.006,cell:no});
 // 紗門：鉸鏈在氣窗側
 const A=[24,46,18,40,30,14,50,22][k]*Math.PI/180,hz=z+s*(w/2+.02),L=.86,dx=-Math.sin(A)*L,dz=s*Math.cos(A)*L,hx=x-.03,P=(a,y,e=0)=>[hx+dx*a,y,hz+dz*a],B=(a0,a1,y0,y1,mt='sfr')=>m.ob(mt,P((a0+a1)/2,(y0+y1)/2),[dx*(a1-a0),0,dz*(a1-a0)],[0,y1-y0,0],[dz/L*.032,0,-dx/L*.032]);
 B(0,.09,.02,2.04);B(.91,1,.02,2.04);B(.09,.91,1.95,2.04);B(.09,.91,.86,1.04);B(.09,.91,.02,.1);B(.09,.91,.1,.34);for(let i=0;i<7;i++)m.ob('black',P(.15+i*.115,.22),[dx*.018,0,dz*.018],[0,.2,0],[dz/L*.036,0,-dx/L*.036]);
 for(const[y0,y1]of[[1.04,1.95],[.34,.86]])m.w('mesh',...[P(.09,0),P(.91,0)].flatMap(p=>[p[0],p[2]]),y0,y1,{no:1});m.seg(hx,hz,hx+dx,hz+dz)}
function corridor(m,one,rm=T.map((_,k)=>k),gap){const x0=CW,x1=CO,G=2;m.fl('flo',x0,-16,x1,16);m.ce('ceil',x0,-16,x1,16,H);
 m.W('wall',x1,-16,x1,16,{sk:'redt',bd:'redt',op:[...rm.map(k=>[RD(k)+16-.46,RD(k)+16+.46,0,2.08]),...(gap?[[gap[0]+16,gap[1]+16,0,GH]]:[])]});rm.forEach(k=>{roomDoor(m,k);m.seg(x1+.09,RD(k)-.46,x1+.09,RD(k)+.46)});
 const a=z=>16-z,op=[[a(15.6),a(14.3),.9,2.35],[a(13.6),a(12.3),0,2.42],[a(5.2),a(2.6),0,2.5]];
 if(one){op.push([a(2.6)+.9,a(-7)-.1,0,2.62])}else op.push([a(-1),a(-1.36),.14,2.36],[a(-2.35),a(-4.05),.44,2.3],[a(-4.85),a(-5.1),.5,2.25],[a(-5.4),a(-5.65),.5,2.25],[a(-7.3),a(-8.7),0,2.12]);
 m.W('wall',x0,16,x0,-16,{sk:'redt',bd:'redt',op});
 win(m,x0-.02,15.6,x0-.02,14.3,.9,2.35,[1,2.2,1]);m.seg(x0,-16,x0,-15.9);
 if(!one){// 天井側：弧形水泥窗台、窄窗
  const n0=-4.05,n1=-2.35,d=.6;m.w('wall',x0-d,n0,x0,n0,.44,2.3);m.w('wall',x0,n1,x0-d,n1,.44,2.3);m.ce('wall',x0-d,n0,x0,n1,2.3);m.fl('conc',x0-d*.5,n0,x0,n1,.442);
  for(let i=0;i<5;i++){const p=t=>[x0-d*.5-Math.sin(t)*d*.42,.44+(1-Math.cos(t))*.4],A=p(i/5*1.571),B=p((i+1)/5*1.571);m.q('conc',[A[0],A[1],n0],[0,0,n1-n0],[B[0]-A[0],B[1]-A[1],0],{flip:1})}
  m.w('conc',x0+.006,n1,x0+.006,n0,.1,.45);win(m,x0-d+.06,n1,x0-d+.06,n0,.84,2.3,[1,2.4]);
  for(const[p,q,y0,y1]of[[-1,-1.36,.14,2.36],[-4.85,-5.1,.5,2.25],[-5.4,-5.65,.5,2.25]]){m.w('wall',x0-.2,q,x0,q,y0,y1);m.w('wall',x0,p,x0-.2,p,y0,y1);m.fl('wall',x0-.2,q,x0,p,y0);m.ce('wall',x0-.2,q,x0,p,y1);win(m,x0-.17,p,x0-.17,q,y0,y1,[1])}}
 // 兩端玻璃門：tag 50 交誼廳端、51 衛浴端（左走廊 52、53）
 for(const e of[-1,1]){const z=16*e,vend=0;const wl=e<0?[x0,z,x1,z]:[x1,z,x0,z];m.W('wall',...wl,{sk:'redt',bd:'redt',op:vend?[[.16,1.26,0,2.2]]:[[.32,1.2,0,2.12]]});
  if(!vend){const q=e<0?[x0+.32,z,x0+1.2,z]:[x1-.32,z,x1-1.2,z],n0=m.Q.length;win(m,q[0]+(q[2]-q[0])*.05,z,q[2]-(q[2]-q[0])*.05,z,.1,2.07,[1],{plain:1});const hx=x0+.32+(e<0?.12:.76);for(const k of[-1,1])m.cyl('rail',[hx,.75,z-k*.07],[hx,1.55,z-k*.07],.014,6);for(let i=n0;i<m.Q.length;i++)m.Q[i].dk=e<0?50:51;for(const X of[x0+.32,x0+1.2])m.box('alum',X-.045,0,z-.05,X+.045,2.12,z+.05);m.box('alum',x0+.32,2.07,z-.05,x0+1.2,2.14,z+.05);m.box('redt',x0+.3,0,z-.05,x1-.28,.09,z+.05);m.box('ivory',x0+.68,2.3,z-e*.06-.02,x0+.84,2.46,z-e*.06+.02);m.dec('ir',x0+.76,2.38,z-e*.085,.11,.11,e<0?'s':'n',{g:.004})}
  else{fr(m,x0+.16,z,x0+1.26,0,2.2)}}
 // 樑、線槽、管線
 for(const z of[-7.05,5.35,12.05])m.box('ceil',x0,2.5,z-.15,x1,H,z+.15);for(const z of[-6.8,5.6])m.box('tray',x0,2.36,z-.12,x1,2.5,z+.02);
 m.box('tray',x1-.19,2.42,-16,x1,2.56,16);m.cyl('frame',[x1-.05,2.36,-16],[x1-.05,2.36,16],.018,5);m.cyl('frame',[x1-.1,2.38,-16],[x1-.1,2.38,16],.012,4);
 const px=x1-.42;m.cyl('pipe',[px,2.74,-15.8],[px,2.74,-7.5],.065,10);m.cyl('pipe',[px,2.74,-7.5],[px,2.33,-6.9],.065,10);m.cyl('pipe',[px,2.33,-6.9],[px,2.33,-6.3],.065,10);m.cyl('pipe',[px,2.33,-6.3],[px,2.72,-5.8],.065,10);m.cyl('pipe',[px,2.72,-5.8],[px,2.72,15.8],.065,10);
 for(const z of[-13,-9,-2.9,1.1,6.6,10.9]){m.cyl('pipe',[px,2.72,z],[px,2.46,z+.1],.045,8);m.cyl('pipe',[px,2.46,z+.1],[x1,2.3,z+.12],.045,8)}for(const z of[-14.5,-11,-4.4,-.6,3.4,8.2,13.6])m.box('tray',px-.08,2.6,z,x1,2.64,z+.03);
 for(const z of[-14.6,-10.4,-4.2,.4,8.6,13.2])bare(m,G,(x0+x1)/2,z,H);
 m.box('white',(x0+x1)/2-.09,H-.07,3.2,(x0+x1)/2+.09,H,4.5);m.box('tube',(x0+x1)/2-.02,H-.12,3.28,(x0+x1)/2+.02,H-.08,4.42,{em:G,no:1});m.lamp(G,[(x0+x1)/2-.03,H-.14,3.28],[.06,0,0],[0,0,1.14],1.5);
 // 消防箱、緊急照明、出口燈、灰盒
 const hz=one?6.1:1.75;m.box('red',x0,.45,hz-.36,x0+.05,1.95,hz+.36,{skip:'w'});m.dec('hyd',x0+.05,1.2,hz,.72,1.5,'e',{g:.004});m.dec('led',x0+.05,1.8,hz+.24,.07,.07,'e',{em:16,g:.02});
 m.box('ivory',x0,1.95,8.4,x0+.07,2.25,8.6);m.box('frame',x0,2.05,-6.6+.4,x0+.12,2.4,-5.95);
 for(const[z,sd]of[[-9.7,1],[9.4,-1]]){m.box('white',x0,2.02,z-.17,x0+.05,2.2,z+.17);m.dec('sign',x0+.05,2.11,z,.33,.17,'e',{cell:sd>0?0:1,em:10,g:.004});m.lamp(10,[x0+.07,2.03,z+.16],[0,0,-.32],[0,.16,0],1.1)}
 m.dec('paper',x1,1.55,-9.1,.21,.3,'w',{cell:1});m.dec('paper',x1,1.52,6.9,.21,.3,'w',{cell:2});m.dec('switch',x1-.15,1.15,-16,.12,.07,'s');m.dec('switch',x1-.15,1.15,16,.12,.07,'n');if(one)m.dec('switch',x0-.1+.45,1.15,1.55,.12,.07,'e');else m.dec('switch',x0,1.12,5.62,.12,.07,'e');for(const z of[-9.2,9.1])m.dec('outlet',x0,.3,z,.12,.1,'e');
 for(const z of[1.9,-11.7])m.dec('drain',x0+.3,.006,z,.11,.11,'s',{flat:1});
 for(const e of[-1,1]){// 陽台與內側雜草空地
  const z=16*e,a=Math.min(z,z+1.45*e),b=Math.max(z,z+1.45*e),X0=x0-.15,X1=x1+.35,g=e<0?(one?14:13):12;m.fl('bpv',X0,a,X1,b,.03);m.ce('conc',X0,a,X1,b+.0,2.75);const o=e>0?b:a;m.box('stone',X0,.03,Math.min(o,o+.15*e),X1,1.08,Math.max(o,o+.15*e),{});m.box('conc',X0,2.45,Math.min(o,o+.2*e),X1,2.75,Math.max(o,o+.2*e));m.w('otile',...(e>0?[X0,z+.05,X1,z+.05]:[X1,z-.05,X0,z-.05]),.03,2.75);m.w('otile',...(e>0?[X1,b,X1,a]:[X1,b,X1,a]),.03,2.75);
  m.Q.splice(m.Q.length-2,1);for(const[p,q,y0,y1]of[[X0,x0+.27,0,2.75],[x0+1.25,X1,0,2.75],[x0+.27,x0+1.25,2.14,2.75]])m.w('otile',...(e>0?[p,z+.055,q,z+.055]:[q,z-.055,p,z-.055]),y0,y1);
  m.dec('noclimb',x0+.75,.86,o,.36,.12,e>0?'n':'s');m.seg(X0,o,X1,o);m.seg(X1,z,X1,o);m.seg(X0,z,X0,o);m.box('ivory',x1-.0+.05,2.0,z+e*.055-(e<0?.07:0),x1+.3,2.12,z+e*.055+(e>0?.07:0));m.dec('tube',x1+.175,2.06,z+e*.127,.2,.07,e>0?'s':'n',{em:g,g:.004});m.lamp(g,e>0?[x1+.08,2.03,z+.15]:[x1+.27,2.03,z-.15],[e*.19,0,0],[0,.06,0],2.2);
  // 內側空地：低緣石、土、雜草
  const gx0=1.4,gx1=X0,za=Math.min(z-e*.2,o),zb=Math.max(z-e*.2,o);m.fl('soil',gx0,za,gx1,zb,.0);m.box('conc',gx1-.14,0,za,gx1,.34,zb);m.box('stone',gx0,0,o-.07,gx1,.9,o+.07);m.box('stone',gx0-.14,0,za,gx0,.9,zb);let sd=e>0?3:5;const rn=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<46;i++){const x=gx0+.2+rn()*(gx1-gx0-.5),w=za+.12+rn()*(zb-za-.24),t=rn()*3.14,h=.25+rn()*.6,l=.3+rn()*.4;m.q('weed',[x-Math.cos(t)*l/2,0,w-Math.sin(t)*l/2],[Math.cos(t)*l,0,Math.sin(t)*l],[(rn()-.5)*.2,h,(rn()-.5)*.2],{fit:1,cell:i%4,no:1})}}}
function hallHalf(m,one){// 電梯間右半
 const P=one?[]:[[0,.6,1.7,.6,.92,2.28],[1.7,.6,3.2,1.45,.3,2.28],[3.2,1.45,3.2,1.85],[3.2,1.85,3.75,1.85],[3.75,1.85,CW,2.6]];
 m.W('granW',CW,ST.z0,2.35,ST.z0,{y1:2.6,op:[one?[.08,2,0,2.6]:[CW-3.86,CW-2.76,0,2.12]],sk:'redt',bd:'redt'});m.W('gran',2.35,ST.z0,2.35,4.5,{y1:2.6,sk:'granr',skh:.12});if(one)m.fl('redt',2.7,ST.z0-.13,4.62,ST.z0+.02,.004);else fr(m,2.76,ST.z0,3.86,0,2.12);
 m.box('white',3.05,2.2,ST.z0-.1,3.57,2.4,ST.z0-.05);m.dec('sign',3.31,2.3,ST.z0-.1,.5,.19,'n',{cell:2,em:1,g:.004});m.lamp(1,[3.55,2.2,ST.z0-.13],[-.48,0,0],[0,.19,0],1.7);m.lamp(1,[3.07,2.18,ST.z0-.08],[.48,0,0],[0,0,-.03],2.2);
 one?m.dec('floorno',2.35,1.75,4.85,.26,.2,'e',{cell:0}):m.dec('floorno',4.3,1.75,ST.z0,.26,.2,'n',{cell:0});
 if(!one){for(const[a,b,c,d,y0,y1]of P)m.W('wall',a,b,c,d,{y1:2.6,sk:'redt',bd:'redt',op:y0?[[0,Math.hypot(c-a,d-b),y0,y1]]:[]});win(m,1.7,.6,3.2,1.45,.3,2.28,[1,1.5]);
  m.fl('flo',0,.6,1.7,1.45);m.fl('flo',0,1.45,3.2,1.85);m.fl('flo',0,1.85,3.75,2.6);m.q('flo',[1.7,0,1.45],[1.5,0,0],[0,0,-.85],{tri:1});m.q('flo',[3.75,0,2.6],[CW-3.75,0,0],[0,0,-.75],{tri:1});
  m.ce('ceil',0,.6,1.7,1.45,2.42);m.ce('ceil',0,1.45,3.2,1.85,2.42);m.q('ceil',[1.7,2.42,1.45],[0,0,-.85],[1.5,0,0],{tri:1});m.w('ceil',0,1.85,3.2,1.85,2.42,2.6);m.ce('ceilp',0,1.85,3.75,2.6,2.6);m.q('ceilp',[3.75,2.6,2.6],[0,0,-.75],[CW-3.75,0,0],{tri:1});
  const n=[(2.6-1.85)/1.21,(CW-3.75)/1.21],c=[(3.75+CW)/2,(1.85+2.6)/2],u=[(CW-3.75)/1.21,(2.6-1.85)/1.21];m.q('rooms',[c[0]-u[0]*.27-u[1]*.012,1.62,c[1]-u[1]*.27+u[0]*.012],[u[0]*.54,0,u[1]*.54],[0,.2,0],{fit:1,cell:0,mm:1});m.dec('switch',2.9,1.2,1.85,.12,.07,'s');
  m.box('ivory',c[0]-.12,1.95,c[1]-.02,c[0]+.02,2.2,c[1]+.1);m.cyl('black',[1.1,2.415,1.2],[1.1,2.42,1.2],.09,12,{cap:1})}
 m.fl('flo',0,2.6,CW,ST.z0);m.ce('ceilp',0,2.6,CW,ST.z0,2.6);m.w('ceil',CW,ST.z0,CW,2.6,2.5,2.6);panel(m,1.7,3.4,2.6,[0,0,0],0,1.18,.56);
 for(const q of[0,1])m.w('steelh',1.2+(q?.004:-.475)+.471,4.6,1.2+(q?.004:-.475),4.6,0,2.1,{dk:44+q});m.fl('redt',.7,4.5,1.7,4.72,.003);
 // 電梯門框
 const e=1.2;m.box('steel',e-.6,0,4.44,e-.475,2.42,4.62);m.box('steel',e+.475,0,4.44,e+.6,2.42,4.62);m.box('steel',e-.475,2.1,4.44,e+.475,2.42,4.62);m.box('black',e-.13,2.2,4.425,e+.13,2.28,4.44,{skip:'s'});
 m.w('granr',e-.6,4.488,e-.72,4.488,0,2.6);m.w('granr',e+.72,4.488,e+.6,4.488,0,2.6);for(const q of[-1,1])m.seg(e+q*.475,4.44,e+q*.6,4.44);
 for(const X of[e-.475,e+.475]){m.w('steel',X,X<e?4.72:4.6,X,X<e?4.6:4.72,0,2.1)}}
function hallMid(m,one){const e=1.2;m.W('gran',2.35,4.5,-2.35,4.5,{y1:2.6,sk:'granr',skh:.14,bd:'redt',op:[[2.35-e-.6,2.35-e+.6,0,2.42],[2.35+e-.6,2.35+e+.6,0,2.42]]});
 if(!one)win(m,-1.7,.6,1.7,.6,.92,2.28,[1,2.3,1],{plain:1});
 m.dec('cork',0,1.62,4.5,.92,.7,'n');m.dec('floorno',0,2.2,4.5,.24,.17,'n',{cell:0});m.box('steel',-.05,1.03,4.47,.05,1.25,4.5,{skip:'s'});m.dec('callbtn',0,1.14,4.47,.08,.19,'n',{g:.004});m.dec('outlet',0,.78,4.5,.17,.12,'n');m.dec('paper',2.02,1.55,4.5,.21,.3,'n',{cell:0});m.dec('paper',-2.02,1.42,4.5,.21,.3,'n',{cell:3});m.dec('dis',2.02,1.85,4.5,.16,.16,'n');m.box('steel',-2.12,.9,4.47,-1.95,1.2,4.5,{skip:'s'})}
function backHalf(m,one){// 後側通道端、玄關、公共衛浴
 m.W('wall',3.2,12,3.2,13.9,{y1:2.5,sk:'black',op:[[.45,1.4,0,2.1]]});fr2(m,3.2,12.45,13.4,2.1);
 m.fl('flo',3.2,12.1,CW,13.7);m.ce('slat',3.2,12.1,CW,13.7,2.5);m.W('wall',CW,13.7,3.2,13.7,{y1:2.5,sk:'redt',bd:'redt'});m.W('wall',3.2,13.7,3.2,12.1,{y1:2.5,sk:'redt',op:[[.3,1.25,0,2.1]]});m.w('wall',CW,12.1,CW,13.7,2.42,2.5);m.seg(CW,13.6,CW,13.7);m.seg(CW,12.1,CW,12.3);
 // 黃門半開
 m.rb('doorw',2.74,.01,12.36,.9,2.06,.04,-.14,{col:1});m.dec('switch',4.57,1.15,12.1,.12,.07,'s');
 m.W('wall',3.2,12.1,CW,12.1,{y1:2.5,op:[[.3,1.25,0,2.5]],sk:'redt'});m.box('tered',3.5,0,12.03,4.45,.13,12.17);
 const y=.1,X0=1.75,zz=11.18;m.fl('bf',X0,10.25,CW,12.1,y);m.ce('slat',X0,10.25,CW,12.1,2.4);const bw=(a,b,c,d,op,col)=>m.W('wall',a,b,c,d,{y0:y,y1:2.4,dado:['bw',1.62],op,col});
 bw(X0,10.25,CW,10.25);bw(CW,10.25,CW,12.1);bw(CW,12.1,X0,12.1,[[.25,1.2,0,2.4]]);bw(X0,12.1,X0,10.25);
 bw(3.3,10.25,3.3,12.1,[[.12,.8,0,2.05],[1.05,1.73,0,2.05]]);bw(3.24,12.1,3.24,10.25,[[.12,.8,0,2.05],[1.05,1.73,0,2.05]],0);bw(3.24,zz-.03,X0,zz-.03);bw(X0,zz+.03,3.24,zz+.03);
 fr2(m,3.27,10.37,11.05,2.05,y);fr2(m,3.27,11.3,11.98,2.05,y);m.rb('pvc',3.0,y,10.43,.64,1.95,.03,.25,{col:1});m.rb('pvc',2.92,y,12.02,.64,1.95,.03,.05,{col:1});
 // 浴缸
 const tx0=X0+.02,tx1=X0+1.05,tz0=10.27,tz1=11.0;m.box('tub',tx0,y,tz0,tx1,.52,tz1,{skip:'u',col:1});for(const[a,b,c,d]of[[tx0,tz0,tx1,tz0+.09],[tx0,tz1-.09,tx1,tz1],[tx0,tz0+.09,tx0+.09,tz1-.09],[tx1-.09,tz0+.09,tx1,tz1-.09]])m.fl('tub',a,b,c,d,.52);m.fl('tubs',tx0+.09,tz0+.09,tx1-.09,tz1-.09,.2);m.w('tub',tx0+.09,tz0+.09,tx1-.09,tz0+.09,.2,.52);m.w('tub',tx1-.09,tz1-.09,tx0+.09,tz1-.09,.2,.52);m.w('tub',tx1-.09,tz0+.09,tx1-.09,tz1-.09,.2,.52);m.w('tub',tx0+.09,tz1-.09,tx0+.09,tz0+.09,.2,.52);
 m.cyl('rail',[X0,.75,10.62],[X0+.14,.75,10.62],.03,8,{cap:1});m.cyl('ivory',[X0+.12,.74,10.62],[X0+.2,.35,10.8],.012,5);m.cyl('ivory',[X0+.2,.35,10.8],[X0+.1,.62,10.95],.012,5);
 // 蹲式馬桶與高水箱
 const sx=X0+.62,sz=11.66;m.box('porc',sx-.33,y,sz-.16,sx+.3,y+.07,sz+.16,{skip:'du'});m.fl('porc',sx-.33,sz-.16,sx+.3,sz-.11,y+.07);m.fl('porc',sx-.33,sz+.11,sx+.3,sz+.16,y+.07);m.fl('porc',sx+.22,sz-.11,sx+.3,sz+.11,y+.07);m.fl('tubs',sx-.33,sz-.11,sx+.22,sz+.11,y+.01);m.box('porc',sx-.42,y,sz-.14,sx-.31,y+.24,sz+.14);m.box('porc',X0+.01,.86,sz-.2,X0+.2,1.18,sz+.2);m.cyl('pipeg',[X0+.1,.86,sz],[X0+.14,.3,sz],.022,6);m.seg(sx+.3,zz,sx+.3,12.1);
 const GT=one?13:11,GS=one?15:4;m.dec('switch',3.3,1.25,11.17,.1,.07,'e',{});m.dec('switch',3.3,1.25,12.03,.1,.07,'e',{});m.box('sinkc',4.02,.74,10.27,CW-.02,.84,10.76);m.dec('basin',4.36,.846,10.52,.44,.32,'s',{flat:1});m.cyl('rail',[4.36,.84,10.32],[4.36,.94,10.32],.018,8,{cap:1});m.cyl('rail',[4.36,.93,10.32],[4.36,.91,10.44],.012,6,{cap:1});m.w('mirror',4.02,10.262,CW-.04,10.262,1.05,1.75,{fit:1,mir:'sink'});m.cyl('ivory',[4.36,.74,10.5],[4.36,.35,10.4],.028,8);m.seg(4.0,10.8,CW,10.8);m.seg(4.0,10.25,4.0,10.8);for(const[p,q,g]of[[2.5,10.72,GT],[2.5,11.64,GS],[4,11.3,9]]){m.box('ivory',p-.15,2.34,q-.06,p+.15,2.4,q+.06,{skip:'u'});m.dec('tube',p,2.338,q,.24,.09,'s',{flat:-1,em:g});m.lamp(g,[p-.12,2.32,q-.045],[.24,0,0],[0,0,.09],2.2)}}
function fr2(m,x,z0,z1,h,y=0){for(const[a,b]of[[z0-.06,z0],[z1,z1+.06]])m.box('frame',x-.06,y,a,x+.06,h+.06,b);m.box('frame',x-.06,h,z0,x+.06,h+.06,z1)}
function backMid(m){m.fl('vfl',-3.2,12,3.2,13.9);m.ce('ceilp',-3.2,12,3.2,13.9,2.5);m.W('wallc',-3.2,12,3.2,12,{y1:2.5,sk:'black'});m.W('wallp',3.2,13.9,-3.2,13.9,{y1:2.5,sk:'black',op:[[.25,6.15,.86,2.25]]});win(m,2.95,13.9,-2.95,13.9,.86,2.25,[1,1,1.8,1,1]);
 m.box('brown',.5,0,11.985,.56,2.12,12.03);m.box('brown',1.36,0,11.985,1.42,2.12,12.03);m.box('brown',.56,2.06,11.985,1.36,2.12,12.03);m.w('brownd',.56,12.012,1.36,12.012,0,2.06,{fit:1});m.cyl('rail',[1.28,1,12.012],[1.28,1,12.075],.028,8,{cap:1});
 panel(m,-1.9,12.95,2.5,[7,-1,8],0);panel(m,.2,12.95,2.5,[8,-1,-1],0);panel(m,2.2,12.95,2.5,[-1,7,-1],0);m.cyl('pipe',[-3.2,2.36,13.5],[3.2,2.36,13.5],.07,10);m.box('ivory',-.4,1.98,12,-.2,2.28,12.09);m.dec('switch',.32,1.15,12,.12,.07,'s');
 for(let i=0;i<3;i++){const x=-2.1+i*.2;m.cyl('red',[x,.02,13.68],[x,.48,13.68],.07,10,{cap:1});m.cyl('black',[x,.48,13.68],[x,.57,13.68],.025,6,{cap:1});m.cyl('black',[x,.52,13.68],[x+.09,.3,13.62],.01,4)}m.seg(-2.2,13.55,-1.6,13.55);m.seg(-2.2,13.55,-2.2,13.9);m.seg(-1.6,13.55,-1.6,13.9)}
function chair(m,x,z,r,seat='plas'){const c=Math.cos(r),s=Math.sin(r),P=(a,y,b)=>[x+a*c+b*s,y,z-a*s+b*c],B=(a,y,b,w,h,d)=>m.ob(seat,P(a,y,b),[w*c,0,-w*s],[0,h,0],[d*s,0,d*c]);B(0,.44,0,.42,.025,.4);const t=-.2;m.ob(seat,P(0,.68,.23),[.42*c,0,-.42*s],[.07*s,.3,.07*c],[.02*s,0,.02*c]);for(const[a,b]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])m.cyl('black',P(a*1.25,0,b*1.35),P(a,.44,b),.012,5);m.cyl('rail',P(-.2,.4,.12),P(-.2,.72,.24),.01,4);m.cyl('rail',P(.2,.4,.12),P(.2,.72,.24),.01,4);const k=P(0,0,.02);m.xs(k[0],k[2],.24,.26,r)}
function fan(m,x,y,z,n){const k={e:[1,0],w:[-1,0]}[n];m.box('ivory',Math.min(x,x+k[0]*.12),y-.2,z-.07,Math.max(x,x+k[0]*.12),y+.08,z+.07);const c=[x+k[0]*.26,y+.1,z];m.dec('fan',c[0],c[1],c[2],.46,.46,n,{g:0,no:1});m.dec('fan',c[0]-k[0]*.08,c[1],c[2],.44,.44,n,{g:0,no:1});m.cyl('ivory',[c[0]-k[0]*.16,c[1],c[2]],[c[0]+k[0]*.02,c[1],c[2]],.05,8,{cap:1});m.cyl('white',[x+k[0]*.05,y-.2,z],[x+k[0]*.05,y-.62,z],.003,3)}
function lounge(m){const h=2.55,z0=-13.4,z1=-7;m.fl('floL',-CW,z0,CW,z1);m.ce('ceilp',-CW,z0,CW,z1,h);
 m.W('wallp',CW,z1,-CW,z1,{y1:h,sk:'black',skh:.12,op:[[.35,9.05,.78,2.2]]});win(m,4.35,z1,-4.35,z1,.78,2.2,[1,1,2,1,1]);m.W('peel',-CW,z0,CW,z0,{y1:h,sk:'black',skh:.12,op:[[.15,1.05,.1,2.2],[1.05,8.35,.72,2.2],[8.35,9.25,.1,2.2]]});win(m,-3.65,z0,3.65,z0,.72,2.2,[1,1,1.7,1,1]);for(const s of[-1,1]){win(m,s*4.1-.45,z0,s*4.1+.45,z0,.1,2.2,[1],{plain:1});m.seg(s*4.1-.45,z0,s*4.1+.45,z0);m.cyl('rail',[s*3.75,.8,z0+.07],[s*3.75,1.5,z0+.07],.014,6)}
 for(const s of[1,-1]){const a=s>0?[CW,z0,CW,z1]:[-CW,z1,-CW,z0];m.W('wall',...a,{y1:h,sk:'black',skh:.12,op:[s>0?[4.7,6.1,0,2.12]:[.3,1.7,0,2.12]]});fr2(m,s*CW,-8.7,-7.3,2.12);
  // 雙開門：一扇關、一扇往內開
  m.box('doorw',s*CW-.02,.01,-8.7,s*CW+.02,2.1,-8.0,{fitz:1,col:1});for(let i=0;i<3;i++)for(const q of['e','w']){m.dec('dwf',s*CW+(q=='e'?.02:-.02),1.62-i*.3,-8.36,.25,.25,q,{g:.006});m.dec('frost',s*CW+(q=='e'?.02:-.02),1.62-i*.3,-8.36,.19,.19,q,{g:.01})}
  const A=1.25,L=.68,hx=s*CW,hz=-7.32,dx=-s*Math.sin(A)*L,dz=-Math.cos(A)*L;m.ob('doorw',[hx+dx/2,1.055,hz+dz/2],[dx,0,dz],[0,2.09,0],[dz/L*.04,0,-dx/L*.04]);m.seg(hx,hz,hx+dx,hz+dz)}
 m.dec('paper',CW,1.5,-8.36,.21,.3,'e',{cell:0,g:.035});
 const gs=[[14,-1,14,-1],[14,15,-1,-1],[-1,6,-1,5],[-1,-1,15,14],[-1,-1,-1,-1],[5,-1,-1,-1],[15,-1,14,-1],[-1,5,6,-1],[5,6,-1,5]];let i=0;for(const z of[-12.2,-10.2,-8.2])for(const x of[-3,0,3])panel(m,x,z,h,gs[i++],0);
 m.cyl('pipe',[-CW,h-.1,-9.2],[CW,h-.1,-9.2],.075,10);
 // 右牆：緩降機、沙發、電視架、電扇
 const x=CW;m.box('red',x-.17,.95,-12.9,x,1.42,-11.65,{skip:'e'});m.dec('descend',x-.17,1.185,-12.27,1.2,.44,'w',{g:.004});m.box('black',x-.34,1.02,-10.75,x,1.07,-9.95);m.seg(x-.34,-10.75,x-.34,-9.95);m.seg(x-.34,-9.95,x,-9.95);for(const z of[-10.6,-10.1]){m.box('black',x-.28,.98,z-.015,x,1.02,z+.015);m.box('black',x-.025,.72,z-.015,x,1,z+.015);m.ob('black',[x-.12,.86,z],[.2,.24,0],[.02,-.02,0],[0,0,.02])}m.cyl('black',[x-.02,.95,-10.3],[x-.05,.28,-10.15],.008,4);fan(m,x,1.9,-10.45,'w');m.box('ivory',x-.08,1.8,-9.75,x,2.05,-9.6);m.dec('paper',x,1.35,-9.15,.21,.3,'w',{cell:2});m.dec('switch',x,1.1,-9.15,.12,.07,'w');m.dec('outlet',x,.3,-9.9,.12,.12,'w');m.dec('led',x-.08,1.99,-9.68,.03,.03,'w',{em:16,g:.004});
 const sofa=(a,b,c)=>{m.box('sofa',a,.2,b,a+.55,.34,c,{col:1});m.ob('sofa',[a+.6,.53,(b+c)/2],[.1,.02,0],[.09,.46,0],[0,0,c-b]);for(const z of[b+.1,c-.1])for(const q of[.08,.5])m.cyl('black',[a+q,0,z],[a+q,.2,z],.018,5)};sofa(x-.86,-13.2,-11.95);sofa(x-.78,-11.85,-10.6);
 // 左牆：長桌、椅子、書架、木櫃、電扇
 const y=-CW,tb=(z)=>{m.box('lam',y+.12,.7,z,y+.92,.735,z+1.35,{});m.box('wood',y+.16,.62,z+.04,y+.88,.7,z+1.31,{skip:'u'});for(const a of[y+.16,y+.83])for(const b of[z+.04,z+1.26])m.box('wood',a,0,b,a+.055,.7,b+.055,{skip:'u'});};tb(-10.2);tb(-11.56);m.seg(y+.95,-8.82,y+.95,-12.4);m.seg(y+.95,-12.4,y+.65,-12.4);m.seg(y,-8.82,y+.95,-8.82);
 chair(m,y+1.35,-10.75,-1.9);chair(m,y+.55,-11.95,.5);m.box('wood',y+.05,0,-13.3,y+.65,1.72,-12.4,{col:1});m.ob('wood',[y+.4,.55,-12.12],[.6,0,.1],[.02,1.06,-.16],[-.03,.08,.22]);for(const q of[.3,.6,.9])m.ob('wood',[y+.42,q,-12.02],[.56,0,.1],[0,.16,-.03],[0,.02,.05]);fan(m,y,1.9,-9.5,'e');m.dec('paper',y,1.4,-9.05,.21,.3,'e',{cell:1});m.dec('switch',y,1.1,-8.92,.12,.07,'e');m.box('ivory',y+.3,.735,-8.98,y+.52,.98,-8.94);
 // 內窗側：兩台舊冰箱、靠牆床墊
 for(const fx of[-2.6,-1.95]){m.box('fridge',fx,.03,-7.66,fx+.56,1.08,-7.1,{col:1});m.box('black',fx+.02,.7,-7.675,fx+.54,.715,-7.66);m.box('ivory',fx+.44,.78,-7.7,fx+.48,.96,-7.665)}m.ob('matt',[.1,.44,-7.3],[1.9,0,0],[0,.86,.24],[0,-.05,.16]);m.seg(-.9,-7.55,1.1,-7.55);m.seg(-.9,-7.55,-.9,-7);m.seg(1.1,-7.55,1.1,-7);
 m.fl('conc',-CW,-15.7,CW,z0-.02,.05);m.box('stone',-CW,.05,-15.8,CW,1.1,-15.66)}
const STDG={2:3};
function STD(){const m=Mod('std');m.mir(t=>{corridor(t,0);hallHalf(t,0);backHalf(t,0)},STDG);
 // mir 只加了左半的鏡像與原件
 hallMid(m,0);backMid(m);lounge(m);
 // 左右不同處：右側走廊端的百葉門（09 端）、紙箱
 const x=-CW;m.box('frame',x-.03,0,-15.66,x,2.12,-15.6);m.box('frame',x-.03,0,-14.4,x,2.12,-14.34);m.box('frame',x-.03,2.06,-15.6,x,2.12,-14.4);for(const z of[-15.6,-14.99])m.q('louvd',[x-.02,0,z],[0,0,.6],[0,2.06,0],{fit:1});
 m.box('card',5.0-.24,0,15.25,5.2,.5,15.75,{col:1});return m}
// ---------- 一樓 ----------
const AT=-.12; // 中庭比走廊低一階
function pillar(m,x,z,w=.9,d=.9,h=2.95,y=0){m.box('stoneb',x-w/2-.03,y,z-d/2-.03,x+w/2+.03,.78,z+d/2+.03,{col:1,skip:'d'});m.box('otile',x-w/2,.78,z-d/2,x+w/2,h,z+d/2,{skip:'du'})}
function ONE(){const m=Mod('one');corridor(m,1,[4,5,6,7]);m.mir(t=>corridor(t,1,[0,1,2,3],[GZ0,GZ1]),STDG,1);
 m.mir(t=>{hallHalf(t,1);backHalf(t,1);
  for(const z of[-6.55,-2.7,1.55])pillar(t,CW-.1,z);t.ce('conc',CW-.55,-7,CW,2.6,2.62);t.box('conc',CW-.6,2.62,-7,CW,3.24,2.6,{skip:'d'});
  for(const[a,b]of[[-6.1,-3.15],[-2.25,1.1]]){t.box('stoneb',CW-.42,AT,a,CW-.02,.42,b,{col:1,skip:'d'});}t.seg(CW,-7,CW,-6.9);
  t.seg(CW-.55,1.55,CW-.55,2.05);t.ce('ceilp',0,1.7,CW,2.6,2.6);t.fl('flo',0,1.75,CW,2.6);t.w('conc',0,1.75,CW,1.75,AT,0);t.box('conc',0,2.6,1.5,CW,3.24,1.75,{skip:''});pillar(t,3.35,1.95,.95,.7)},STDG);
 hallMid(m,1);backMid(m);
 m.fl('ring',-CW+.4,-7,CW-.4,1.75,AT,{fit:1});m.fl('conc',-CW,-7,-CW+.4,1.75,AT);m.fl('conc',CW-.4,-7,CW,1.75,AT);
 m.W('otile',-CW,-7,CW,-7,{y0:AT,y1:3.24,dado:['stoneb',.78],op:[[2.9,6.5,.82,2.35]]});win(m,-1.8,-6.98,1.8,-6.98,.82,2.35,[1,1,1.6,1,1]);m.w('cur',-1.8,-7.12,1.8,-7.12,.82,2.35);m.dec('noclimb',-2.6,1.6,-7,.3,.1,'s');
 for(const s of[-1,1]){const q=[s*3.7,-7];m.box('alum',q[0]-.3,1.7,-7,q[0]+.3,2.1,-6.95);m.dec('dark',q[0],1.9,-6.95,.5,.3,'s')}
 // 走廊上靠交誼廳位置的牆（一樓是管理室）
 m.dec('steel',CW,1.05,-9.4,.95,2.08,'e');m.box('frame',CW,0,-9.95,CW+.04,2.15,-9.88);m.box('frame',CW,0,-8.92,CW+.04,2.15,-8.85);m.box('frame',CW,2.09,-9.88,CW+.04,2.15,-8.92);m.dec('mgr',CW,1.62,-9.4,.34,.12,'e',{g:.02});m.dec('sign5',-3.35,1.62,2.3,.56,.16,'s',{cell:0});
 // 飲水機：左走廊靠管理室的牆角
 m.box('black',-CW-.36,0,-7.75,-CW,1.35,-7.35,{col:1});m.dec('disp',-CW-.36,1.05,-7.55,.3,.4,'w');
 // 右走廊靠中庭這段沒有寢室：整面白牆、高處一扇暗窗、一扇鎖住的門、地上兩支滅火器
 m.box('frame',CO-.03,2.05,-3.7,CO,2.5,-2.2,{skip:'e'});m.box('dark',CO-.035,2.1,-3.65,CO-.03,2.45,-2.25,{skip:'e'});m.dec('steeld',CO,1.04,-.35,.95,2.08,'w');m.box('frame',CO-.04,0,-.9,CO,2.15,-.83);m.box('frame',CO-.04,0,.13,CO,2.15,.2);m.box('frame',CO-.04,2.08,-.83,CO,2.15,.13);m.cyl('rail',[CO-.02,1,.0],[CO-.08,1,.0],.025,8,{cap:1});
 for(const z of[-1.45,-1.63]){m.cyl('red',[CO-.14,.02,z],[CO-.14,.5,z],.075,10,{cap:1});m.cyl('black',[CO-.14,.5,z],[CO-.14,.59,z],.025,6,{cap:1});m.cyl('black',[CO-.14,.54,z],[CO-.23,.3,z-.03],.01,4)}m.seg(CO-.23,-1.72,CO-.23,-1.36);m.seg(CO-.23,-1.72,CO,-1.72);m.seg(CO-.23,-1.36,CO,-1.36);
 // 電梯口地上的黑色止滑條
 for(let i=0;i<4;i++)m.fl('black',-3.25,3.78+i*.13,-2.45,3.83+i*.13,.004,{nl:1,em:0});
 
 {const t=Mod('one');lobby(t);turn(t,m)}return m}
// 大廳那一區先照「大門在西、開口在北」的座標蓋好，再整塊轉 90 度接到左走廊外側
const LBX=9.4,LBZ=11.4,LB=(x,z)=>[z+LBX,LBZ-x],LBI=(x,z)=>[LBZ-z,x-LBX],GZ0=1.9,GZ1=5,GH=2.34;
function turn(t,m){const p=v=>[v[2]+LBX,v[1],LBZ-v[0]],d=v=>[v[2],v[1],-v[0]];for(const q of t.Q)m.q(q.m,p(q.o),d(q.u),d(q.v),q);for(const l of t.L)m.L.push(l.r?{...l,o:p(l.o)}:{...l,o:p(l.o),u:d(l.u),v:d(l.v)});for(const q of t.S)m.seg(...LB(q[0],q[1]),...LB(q[2],q[3]));return m}
const LZ0=-29.6,LZ1=-20.6,LX0=-12,LX1=9.5,LH=5.4;
function rail2(m,x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L,nx=-dz,nz=dx,r=.15,y=1.08;const P=(a,t)=>[x0+dx*a+nx*Math.cos(t)*r,y+Math.sin(t)*r,z0+dz*a+nz*Math.cos(t)*r];for(let i=0;i<6;i++){const t0=-1.571+i/6*3.1416,t1=-1.571+(i+1)/6*3.1416,a=P(0,t0),b=P(0,t1);m.q('bump',a,[x1-x0,0,z1-z0],[b[0]-a[0],b[1]-a[1],b[2]-a[2]],{sm:1})}m.seg(x0+nx*.13,z0+nz*.13,x1+nx*.13,z1+nz*.13)}
function LW(m,x0,z0,x1,z1,op=[],o={}){m.W('wall',x0,z0,x1,z1,{y1:o.h||LH,dado:['lgran',.93],op,sk:'granr',skh:.1});const L=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L,nx=-dz,nz=dx,at=a=>[x0+dx*a+nx*.008,z0+dz*a+nz*.008];let c=0;const S=(a,b)=>{if(b-a<.05)return;const p=at(a),q=at(b);m.w('granr',...p,...q,.42,.52);m.w('granr',...p,...q,.8,.88);rail2(m,...p,...q)};for(const[a,b,e]of op.filter(q=>q[2]<1.2).sort((p,q)=>p[0]-q[0])){S(c,a);c=b}S(c,L)}
// 玻璃大門：由外往內看，左起固定玻璃、單扇門、雙扇門、單扇門、固定玻璃；感應機在左邊第一根柱子上。dk 100 是會開的那扇，101／102 是感應機的燈
const GZ=[0,.95,1.8,2.6,3.4,4.25,5.2].map(v=>LZ1-7.1+v),GATE={x:LX0,h:GZ[2],e:GZ[1],dk:100};
function gateway(m){const X=LX0,F='sfr',bar=(z0,z1,y0,y1,t=.04,p={})=>m.box(F,X-t,y0,z0,X+t,y1,z1,p),gl=(z0,z1,y0,y1,p={})=>m.w('glass',X,z0,X,z1,y0,y1,{no:1,nl:1,fit:1,...p}),
 both=(mt,z0,z1,y0,y1,g,p={})=>{m.w(mt,X+g,z1,X+g,z0,y0,y1,p);m.w(mt,X-g,z0,X-g,z1,y0,y1,p)};
 GZ.forEach((z,i)=>{if(i!=3){const c=i==0?z+.035:i==6?z-.035:z;bar(c-.035,c+.035,0,3.35)}});bar(GZ[0],GZ[6],2.24,2.36,.05);bar(GZ[0],GZ[6],3.29,3.35);m.fl('granr',X-.12,GZ[0],X+.001,GZ[6],.003);
 for(const[i,j]of[[0,1],[1,2],[2,4],[4,5],[5,6]])gl(GZ[i],GZ[j],2.36,3.29);
 for(const i of[0,5]){const a=GZ[i]+.05,b=GZ[i+1]-.035;bar(a,b,0,.07);bar(a,b,1.02,1.07);gl(a,b,.07,2.24)}
 const leaf=(z0,z1,h,p={})=>{const t=.022;bar(z0,z0+.055,.015,2.235,t,p);bar(z1-.055,z1,.015,2.235,t,p);bar(z0,z1,.015,.12,t,p);bar(z0,z1,2.165,2.235,t,p);gl(z0+.05,z1-.05,.12,2.17,p.dk?{dk:p.dk}:{});for(const s of p.dk?[]:[-1,1]){m.cyl('rail',[X+s*.055,.92,h],[X+s*.055,1.24,h],.011,8,p);for(const y of[.95,1.21])m.cyl('rail',[X+s*.02,y,h],[X+s*.055,y,h],.007,6,p)}};
 leaf(GZ[1]+.038,GZ[2]-.038,GZ[1]+.066,{dk:100});leaf(GZ[2]+.038,GZ[3]-.003,GZ[3]-.03);leaf(GZ[3]+.003,GZ[4]-.038,GZ[3]+.03);leaf(GZ[4]+.038,GZ[5]-.038,GZ[4]+.066);
 for(const[i,o]of[[0,.05],[1,.1],[4,.1],[5,.05]])for(let k=0;k<3;k++)both('blue',GZ[i]+o,GZ[i+1]-o,1.2+k*.075,1.24+k*.075,.006,i==1?{dk:100}:{});
 // 告示：正面朝外，裡面看到的是紙背
 for(const[z,y,c,q]of[[GZ[2]+.24,1.86,0],[GZ[2]+.47,1.74,1],[GZ[2]+.24,1.5,2],[GZ[2]+.47,1.4,1],[GZ[2]+.24,1.16,3],[GZ[2]+.47,1.06,3],[GZ[1]+.34,1.62,0,1],[GZ[0]+.44,1.72,2]]){const p=q?{dk:100}:{};m.dec('paper',X-.004,y,z,.21,.3,'w',{cell:c,g:.004,...p});m.dec('white',X+.004,y,z,.21,.3,'e',{g:.004,...p})}
 m.box('tered',X-.062,2.37,GZ[3]-.15,X-.05,3.28,GZ[3]+.15);m.dec('redsign',X-.062,2.825,GZ[3],.28,.9,'w',{g:.003});m.box('tered',X+.05,2.37,GZ[3]-.15,X+.058,3.28,GZ[3]+.15);
 // 柱子上的對講機、感應機、開關與線管；左邊玻璃上的酒精機
 const z=GZ[1],x=X-.04;m.box('pvc',x-.014,1.66,z-.012,x,3.3,z+.012);m.box('pvc',x-.01,1.16,z+.012,x,1.52,z+.022);m.box('ivoryd',x-.036,1.53,z-.052,x,1.68,z+.052);for(let i=0;i<5;i++)m.box('dark',x-.038,1.575+i*.017,z-.034,x-.036,1.581+i*.017,z+.034,{skip:'eud'});
 m.box('plas',x-.03,1.27,z-.042,x,1.48,z+.042);m.box('plas',x-.046,1.285,z-.034,x-.03,1.465,z+.034,{skip:'e'});m.dec('rdr',x-.046,1.375,z,.066,.178,'w',{g:.002});m.dec('rled',x-.046,1.437,z-.016,.012,.012,'w',{g:.004,em:16,dk:101});m.dec('rled',x-.046,1.437,z,.052,.03,'w',{g:.0045,em:16,dk:102});
 m.box('ivory',x-.022,1.02,z-.042,x,1.15,z+.042);m.dec('dark',x-.022,1.085,z,.016,.05,'w',{g:.003});m.box('white',x-.05,1.18,z-.36,x,1.5,z-.23);m.box('white',x-.055,1.1,z-.35,x,1.12,z-.24);m.dec('dark',x-.05,1.4,z-.295,.04,.13,'w',{g:.003});m.dec('dark',x-.05,1.225,z-.295,.08,.045,'w',{g:.003});
 // 裡面的開門鈕、門弓器
 m.box('ivory',X+.04,1.02,z-.042,X+.06,1.15,z+.042);m.dec('switch',X+.06,1.085,z,.05,.09,'e',{g:.003});/* 橫拉門走在裡側的軌道上，往左（由外看）滑到固定玻璃後面 */m.box(F,X+.055,2.235,GZ[0],X+.13,2.33,GZ[2]+.03);m.box('steelh',X+.082,0,GZ[0]+.04,X+.098,.012,GZ[2]);for(const q of m.Q)if(q.dk==100)q.o=[q.o[0]+.09,q.o[1],q.o[2]];
 // 門廊的兩支日光燈，從外面照進來
 for(const c of[-1.3,1.3]){m.lamp(5,[X-.42,3.2,GZ[3]+c+.6],[0,0,-1.2],[.06,0,0],1.5);m.lamp(5,[X-.42,3.2,GZ[3]+c+.6],[0,0,-1.2],[0,.06,0],1.1)}
 m.seg(X,GZ[0],X,GZ[1]);m.seg(X,GZ[2],X,GZ[6])}
function lobby(m){m.fl('lob',LX0,LZ0,LX1,LZ1);m.ce('ceil',LX0,LZ0,LX1,LZ1,LH);
 // 北牆：窗＋信箱；東牆：字畫；南牆：開口；西牆：玻璃大門
 LW(m,LX0,LZ0,LX1,LZ0,[[2.6,4.8,.95,3],[6.6,8,.95,2.9],[12,13.6,.95,2.9],[15.6,17,.95,2.9]]);for(const[a,b,h]of[[2.6,4.8,3],[6.6,8,2.9],[12,13.6,2.9],[15.6,17,2.9]])win(m,LX0+a,LZ0,LX0+b,LZ0,.95,h,[1,1,1,1],{g:'grille',plain:1,mt:'sfr'});
 LW(m,LX1,LZ0,LX1,LZ1);
 LW(m,LX1,LZ1,LX0,LZ1,[[.55,1.85,0,2.75],[4.45,7.45,0,2.75],[LX1+2.2,LX1+4.8,0,2.6],[LX1+6.6,LX1+8.9,0,2.6]]);
 m.W('wall',LX0,LZ1,LX0,LZ0,{y1:LH,op:[[1.9,7.1,0,3.35]],dado:['lgran',.93],sk:'granr'});gateway(m);
 // 上層樑與假陽台
 m.box('wall',LX0,3.35,LZ0,LX1,3.75,LZ0+.35,{skip:'nwe'});m.box('wall',LX0,3.05,LZ1-.35,LX1,3.6,LZ1,{skip:'swe'});for(const x of[-10,-5,0,5])m.box('dark',x,3.9,LZ0,x+1.7,5.1,LZ0+.02,{skip:'n'});for(const x of[-8,-1.5,5]){m.box('dark',x,3.95,LZ1-.02,x+1.6,5.1,LZ1,{skip:'s'});m.cyl('bump',[x-.2,3.85,LZ1-.2],[x+1.8,3.85,LZ1-.2],.17,12,{cap:1})}
 for(const x of[-4.6,3.4]){m.box('lgran',x-.55,0,LZ0,x+.55,.93,LZ0+.6,{col:1});m.box('wall',x-.55,.93,LZ0,x+.55,3.35,LZ0+.6);rail2(m,x-.6,LZ0+.6,x+.6,LZ0+.6)}
 // 燈：牆上日光燈，天花嵌燈全關
 const tl=(g,x,y,z,n)=>{const s=n=='s'?1:-1;m.box('white',x-.62,y-.02,z,x+.62,y+.13,z+s*.1*(s>0?1:1)<z?z:z+.1,{skip:s>0?'n':'s'});const zz=z+s*.13;m.box('tube',x-.6,y+.03,zz-.02,x+.6,y+.07,zz+.02,{em:g,no:1});m.lamp(g,s>0?[x-.6,y+.02,zz+.03]:[x+.6,y+.02,zz-.03],[s*1.2,0,0],[0,.06,0],2.1);m.lamp(g,[x-.6,y,zz-.03],[1.2,0,0],[0,0,.06],1.6)};
 for(const[g,x]of[[5,-8.3],[6,-4.7+4],[5,2],[5,5.9]])tl(g,x,3.05,LZ0+.35,'s');for(const[g,x]of[[5,8.3],[5,3.55],[6,-3.5],[5,-7.75]])tl(g,x,2.82,LZ1-.36,'n');
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=-9.6+i*4.3,z=-27.8+j*2.7;m.cyl('dark',[x,LH-.012,z],[x,LH-.002,z],.12,12);m.dec('dlt',x,LH-.006,z,.26,.26,'s',{flat:-1})}
 // 信箱
 const bx=-7.2,bz=LZ0+.55;m.box('ivory',bx,.1,bz,bx+2.7,1.72,bz+.36,{col:1,skip:'d'});m.box('ivory',bx,0,bz+.02,bx+.1,.1,bz+.34);m.box('ivory',bx+2.6,0,bz+.02,bx+2.7,.1,bz+.34);m.dec('mbox',bx+1.35,.93,bz+.36,2.62,1.5,'s');
 // 登記櫃台（弧形）
 const dx=-6.4,dz=LZ1-2.3,R=1.35,RZ=.95,N=20,E=.42,at=(a,k,g=0)=>[dx+Math.cos(a)*(R*k+g),dz+Math.sin(a)*(RZ*k+g)],up=(mt,A,B,C,y)=>{const u=[B[0]-A[0],0,B[1]-A[1]],v=[C[0]-A[0],0,C[1]-A[1]],ok=u[2]*v[0]-u[0]*v[2]>0;m.q(mt,[A[0],y,A[1]],ok?u:v,ok?v:u,{tri:1})};
 for(let i=0;i<N;i++){const a0=3.1416+i/N*3.1416,a1=3.1416+(i+1)/N*3.1416,p=at(a0,1),q=at(a1,1),P=at(a0,1,.03),Q=at(a1,1,.03),b=at(a0,.96),c=at(a1,.96),p2=at(a0,.64),q2=at(a1,.64);m.seg(...p,...q);m.seg(...p2,...q2);
  m.w('black',c[0],c[1],b[0],b[1],0,.06,{sm:1});m.w('ivoryd',q[0],q[1],p[0],p[1],.06,.8,{sm:1});m.w('gpipe',q[0],q[1],p[0],p[1],.8,.84,{sm:1});m.w('lgran',Q[0],Q[1],P[0],P[1],.84,.885,{sm:1});m.w('ivoryd',b[0],b[1],c[0],c[1],0,.84,{sm:1});m.w('lgran',p2[0],p2[1],q2[0],q2[1],.84,.885,{sm:1});m.ce('ivoryd',0,0,0,0,0);m.Q.pop();up('lgran',p2,q2,P,.885);up('lgran',Q,P,q2,.885)}
 // 左側（電話那端）往後延伸一小段，收在小櫃子
 {const x1=dx+R,xi=dx+R*.64,z1=dz+E;m.w('black',x1-.05,z1,x1-.05,dz,0,.06);m.w('ivoryd',x1,z1,x1,dz,.06,.8);m.w('gpipe',x1,z1,x1,dz,.8,.84);m.box('lgran',xi,.84,dz,x1+.03,.885,z1+.03,{skip:'n'});m.box('ivoryd',xi+.03,0,dz+.02,x1-.01,.84,z1,{skip:'ue'});m.seg(x1,dz,x1,z1);m.seg(x1,z1,xi,z1);m.seg(xi,z1,xi,dz)}
 {const xo=dx-R,xi=dx-R*.64;m.w('lgran',xo-.03,dz,xi,dz,.84,.885);m.box('ivoryd',xo+.01,0,dz-.05,xi-.03,.84,dz,{});m.seg(xo,dz,xi,dz)}
 for(let i=0;i<4;i++){const f=k=>3.1416+.62+(1-k/4)*.62,A=at(f(i),1,.006),B=at(f(i+1),1,.006);m.w('regsign',A[0],A[1],B[0],B[1],.5,.76,{fit:1,cell:i})}
 // 電話、登記簿、筆
 m.rb('white',dx+.86,.885,dz-.5,.2,.045,.17,.5);m.rb('white',dx+.83,.93,dz-.5,.055,.035,.2,.5);m.rb('dwood',dx-.18,.885,dz-.78,.46,.012,.31,.06);m.dec('paper',dx-.29,.9,dz-.785,.2,.28,'s',{flat:1,cell:2});m.dec('paper',dx-.07,.9,dz-.772,.2,.28,'s',{flat:1,cell:1});m.cyl('black',[dx+.12,.893,dz-.72],[dx+.19,.893,dz-.86],.005,5);
 chair(m,dx-.2,dz-.1,3.3);chair(m,dx+.5,dz+.15,2.6);fan(m,-3.3,2.3,LZ1-.02,'w');
 // 沙發區與穿衣鏡、字畫
 const sf=(x,z,r,n)=>{const c=Math.cos(r),s=Math.sin(r),P=(a,y,b)=>[x+a*c+b*s,y,z-a*s+b*c],B=(t,a,y,b,w,h,d)=>m.ob(t,P(a,y,b),[w*c,0,-w*s],[0,h,0],[d*s,0,d*c]);const W=n*.56+.1;B('dwood',0,.36,0,W,.06,.6);B('rattan',0,.4,0,W-.1,.03,.52);B('dwood',0,.93,.3,W,.07,.05);for(let i=0;i<n;i++)B('rattan',(i-(n-1)/2)*.56,.68,.28,.42,.42,.02);for(let i=0;i<=n;i++)B('dwood',(i-n/2)*.56,.65,.29,.05,.6,.04);for(const q of[-1,1]){B('dwood',q*W/2,.6,0,.06,.05,.66);for(const b of[-.27,.27])B('dwood',q*W/2,.3,b,.05,.6,.05)}const k=P(-W/2,0,-.3),l=P(W/2,0,-.3),e=P(W/2,0,.33),f=P(-W/2,0,.33);m.seg(k[0],k[2],l[0],l[2]);m.seg(l[0],l[2],e[0],e[2]);m.seg(e[0],e[2],f[0],f[2]);m.seg(f[0],f[2],k[0],k[2])};
 sf(5.6,-26.1,-1.571,3);sf(8.5,-25.6,1.571,1);sf(8.5,-26.7,1.571,1);sf(7,-24.7,0,2);sf(7,-27.6,3.1416,2);m.box('dwood',6.45,.38,-26.7,7.55,.44,-25.5,{col:1});m.fl('tglass',6.5,-26.65,7.5,-25.55,.445);for(const[a,b]of[[6.5,-26.65],[7.45,-26.65],[6.5,-25.6],[7.45,-25.6]])m.box('dwood',a,0,b,a+.05,.4,b+.05);
 for(const[z,w,h,c]of[[-27.6,1.5,.75,0],[-25.4,.5,1.4,1],[-23.2,1.4,.75,2]]){m.box('dwood',LX1-.04,3.3-h/2-.05,z-w/2-.05,LX1,3.3+h/2+.05,z+w/2+.05);m.dec('ink',LX1-.04,3.3,z,w,h,'w',{cell:c})}
 const mz=-22.6;m.box('dwood',LX1-.62,.1,mz-.72,LX1-.54,2.05,mz-.64);m.box('dwood',LX1-.62,.1,mz+.64,LX1-.54,2.05,mz+.72);m.box('dwood',LX1-.61,1.86,mz-.66,LX1-.55,1.96,mz+.66);m.box('dwood',LX1-.61,.25,mz-.66,LX1-.55,.33,mz+.66);for(const a of[-.68,.68])m.box('dwood',LX1-.85,0,mz+a-.05,LX1-.3,.1,mz+a+.05);m.w('mirror',LX1-.6,mz-.64,LX1-.6,mz+.64,.33,1.86,{fit:1,mir:'lobby',nl:1});m.w('dark',LX1-.56,mz+.64,LX1-.56,mz-.64,.33,1.86);m.seg(LX1-.62,mz-.74,LX1-.62,mz+.74);for(const q of[-.74,.74])m.seg(LX1-.62,mz+q,LX1,mz+q);
 // 販賣機間與通往電梯間的缺口（缺口寬 GZ0..GZ1，就在止滑條旁邊）
 const vx0=1.5,vz1=-16,vz2=vz1+.4,vh=2.75,gx=LBZ-GZ1;m.fl('flo',vx0,LZ1,LX1,vz1);m.fl('flo',gx,vz1,LX1,vz2);m.ce('ceilp',vx0,LZ1,LX1,vz1,vh);m.ce('wall',gx,vz1,LX1,vz2,GH);
 const vw=(a,b,c,d,op,h=vh)=>m.W('wall',a,b,c,d,{y1:h,sk:'redt',bd:'redt',op});vw(LX1,vz1,vx0,vz1,[[0,LX1-gx,0,GH]]);vw(vx0,vz1,vx0,LZ1);vw(vx0,LZ1,LX1,LZ1,[[2.05-vx0,5.05-vx0,0,2.75],[7.65-vx0,8.95-vx0,0,2.75]]);vw(LX1,LZ1,LX1,vz1);vw(LX1,vz1,LX1,vz2,[],GH);vw(gx,vz2,gx,vz1,[],GH);
 m.dec('cork2',4.52,1.5,vz1,1.35,1.03,'n');m.dec('paper',5.55,1.5,vz1,.21,.3,'n',{cell:1});m.dec('paper',5.85,1.42,vz1,.21,.3,'n',{cell:3});const vm=(x,w,c)=>{m.box('white',x,.06,vz1-.8,x+w,1.86,vz1-.04,{col:1});m.dec('vend',x+w/2,1.02,vz1-.8,w-.02,1.62,'n',{cell:c,em:11});m.lamp(11,[x+w*.7,1.0,vz1-.83],[-w*.5,0,0],[0,.7,0],c?1.5:1)};vm(2.42,.98,0);vm(1.62,.72,1);m.box('dark',vx0,.95,-20.1,vx0+.02,2.1,-17.1,{skip:'w'});m.dec('proj',vx0+.02,1.55,-18.3,.8,1.05,'e');panel(m,3.4,-18.4,vh,[-1,-1,-1],0);panel(m,7.4,-18.4,vh,[-1,-1,-1],0);
 // 玻璃門：窄門單扇、寬門雙扇，都往裡面開著
 for(const[h,s,L,A]of[[8.9,-1,1.1,1.5],[5,-1,1.3,1.4],[2.1,1,1.3,1.4]]){const q=[h+s*Math.cos(A)*L,LZ1+Math.sin(A)*L];win(m,h,LZ1+.02,q[0],q[1],.02,2.2,[1],{plain:1});m.seg(h,LZ1,q[0],q[1])}
 for(const[a,b,c]of[[7.65,8.95,[.3,1,.2]],[2.05,5.05,[1,3,1]]]){m.box('alum',a,2.2,LZ1-.03,b,2.27,LZ1+.03);win(m,a,LZ1,b,LZ1,2.25,2.75,c,{plain:1});for(const x of[a,b-.05])m.box('alum',x,0,LZ1-.03,x+.05,2.25,LZ1+.03)}
 // 暗的側室
 const sh=2.65,sw=(...a)=>m.W('wall',...a.slice(0,4),{y1:sh,sk:'granr',op:a[4]});m.fl('lob',LX0,LZ1,vx0,-16.1);m.ce('ceilp',LX0,LZ1,vx0,-16.1,sh);
 sw(-.6,-16.1,LX0,-16.1);sw(LX0,-16.1,LX0,LZ1);sw(LX0,LZ1,-.6,LZ1,[[3.1,5.4,0,2.6],[7.2,9.8,0,2.6]]);sw(-5.5,-16.1,-5.5,LZ1);sw(-5.62,LZ1,-5.62,-16.1);sw(-.6,LZ1,-.6,-16.1,[[1.5,2.4,0,2.1]]);m.box('dark',-.55,0,-19.1,-.5,2.1,-18.2);m.seg(-.6,-19.1,-.6,-18.2);
 m.dec('steel',-9.4,1.05,-16.1,.9,2.08,'n');m.box('wood',-8.2,.68,-17,-7,.72,-16.3,{});for(const[a,b]of[[-8.15,-16.95],[-7.08,-16.95],[-8.15,-16.38],[-7.08,-16.38]])m.box('wood',a,0,b,a+.05,.68,b+.05);m.box('wood',-8.1,.73,-16.98,-7.1,.77,-16.35);for(const[a,b]of[[-8.05,-16.9],[-7.18,-16.9],[-8.05,-16.42],[-7.18,-16.42]])m.box('wood',a,.77,b,a+.05,1.4,b+.05);m.seg(-8.2,-17,-7,-17);m.seg(-8.2,-17,-8.2,-16.1);m.seg(-7,-17,-7,-16.1);m.cyl('red',[-6.3,0,-16.6],[-6.3,.75,-16.6],.26,14,{cap:1});m.seg(-6.6,-16.9,-6,-16.9);m.seg(-6.6,-16.9,-6.6,-16.1);m.seg(-6,-16.9,-6,-16.1);
 m.box('lgran',-5.45,.78,-16.6,-1.2,.86,-16.12);m.w('lgran',-1.2,-16.13,-5.45,-16.13,.86,1.1);for(const x of[-4.4,-3.3,-2.2])m.box('frost',x,.86,-16.55,x+.015,1.95,-16.15);m.seg(-5.45,-16.6,-1.2,-16.6);m.seg(-1.2,-16.6,-1.2,-16.1);m.box('red',-.66,.5,-17.6,-.6,1.95,-16.9,{skip:'e'});m.dec('hyd',-.66,1.22,-17.25,.68,1.42,'w');m.dec('wc',-.6,1.75,-19.4,.2,.24,'w',{cell:0});m.dec('wc',-.6,1.75,-17.95,.2,.24,'w',{cell:1});panel(m,-3.2,-18.4,sh,[-1,-1,-1],0);panel(m,-8.8,-18.4,sh,[-1,-1,-1],0);m.dec('turnoff',-5.5,1.6,-18.2,.16,.66,'e',{});
 // 門廊（隔著玻璃看）
 m.fl('pave',-19.5,-29,LX0,-20.8,-.02);m.ce('conc',-19,-28.6,LX0,-21.6,3.5);for(const z of[-28.1,-22.1]){pillar(m,-18.3,z,1.1,1.1,3.5);pillar(m,-13.4,z,.8,.8,3.5)}for(const z of[-23.8,-26.4]){m.box('white',-15.8,3.42,z-.08,-14.4,3.5,z+.08);m.box('tube',-15.7,3.38,z-.02,-14.5,3.42,z+.02,{em:5,no:1});m.lamp(5,[-15.7,3.36,z-.03],[1.2,0,0],[0,0,.06],2.4)}m.dec('eblk',-17.74,2.1,-28.1,.42,.75,'e');m.dec('eblk',-13,2,-22.51,.42,.75,'n')}

// ---------- 挑空（2 樓以上往上往下看）----------
function SHAFT(){const m=Mod('shaft');let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const pane=(x0,z0,x1,z1,y0,y1,l,cols,e,p)=>{win(m,x0,z0,x1,z1,y0,y1,cols,{g:0,plain:p});const on=rnd();const d=Math.hypot(x1-x0,z1-z0),nx=-(z1-z0)/d*-.03,nz=(x1-x0)/d*-.03;m.w('spane',x0+nx,z0+nz,x1+nx,z1+nz,y0,y1,{fit:1,dk:19+l,cell:on<.36?2:on<.6?1:0,no:1});if(on<.6){const k=.8;m.lamp(0,[x0+(x1-x0)*.1,y0+.1,z0+(z1-z0)*.1].map((v,i)=>v+[-(z1-z0)/d,0,(x1-x0)/d][i]*.05),[(x1-x0)*k,0,(z1-z0)*k],[0,(y1-y0)*k,0],on<.36?.05:.02)}};
 for(let l=1;l<=9;l++){const y=l*FH,B=[y-.55,y+3.24-.55];const wl=(a,b,c,d,o={})=>m.W('otile',a,b,c,d,{y0:y+.1,y1:B[1],col:0,...o});
  // 交誼廳側
  wl(-4.5,-6.9,4.5,-6.9,{op:[[.5,8.5,y+.78,y+2.2]]});pane(-4,-6.9,4,-6.9,y+.78,y+2.2,l+1,[1,1,2,1,1],1);m.box('conc',-4.5,B[0],-6.95,4.5,y+.1,-6.72);
  for(const s of[1,-1]){const W=(z0,z1,x,op)=>s>0?wl(x,z1,x,z0,{op}):wl(-x,z0,-x,z1,{op:op&&op.map(q=>[z1-z0-q[1],z1-z0-q[0],q[2],q[3]])});
   // 走廊側（面向天井中心：右側 normal -x）
   const ww=(z0,z1,op=[])=>{if(s>0)wl(4.5,z0,4.5,z1,{op:op.map(q=>[q[0]-z0,q[1]-z0,q[2],q[3]])});else wl(-4.5,z1,-4.5,z0,{op:op.map(q=>[z1-q[1],z1-q[0],q[2],q[3]])})};
   ww(-6.9,2.2,[[-5.65,-5.4,y+.5,y+2.25],[-5.1,-4.85,y+.5,y+2.25],[-4.05,-2.35,y+.3,y+2.4],[-1.36,-1,y+.14,y+2.36]]);
   const pn=(z0,z1,x,y0,y1,c,p)=>s>0?pane(x,z0,x,z1,y0,y1,l+1,c,2,p):pane(-x,z1,-x,z0,y0,y1,l+1,c,2,p);pn(-5.65,-5.4,4.52,y+.5,y+2.25,[1]);pn(-5.1,-4.85,4.52,y+.5,y+2.25,[1]);pn(-1.36,-1,4.52,y+.14,y+2.36,[1]);
   const nx=s*4.05;m.box('conc',Math.min(nx,s*4.5),y+.25,-4.15,Math.max(nx,s*4.5),y+.84,-2.25,{});m.box('conc',Math.min(nx,s*4.5),y+2.3,-4.15,Math.max(nx,s*4.5),y+2.5,-2.25);m.box('conc',Math.min(nx,s*4.5),y+.84,-4.15,Math.max(nx,s*4.5),y+2.3,-4.05);m.box('conc',Math.min(nx,s*4.5),y+.84,-2.35,Math.max(nx,s*4.5),y+2.3,-2.25);pn(-4.05,-2.35,4.1,y+.84,y+2.3,[1,2.4]);
   m.box('conc',Math.min(s*4.3,s*4.5),B[0],-6.9,Math.max(s*4.3,s*4.5),y+.1,2.2);
   // 電梯間凸窗側面
   const a=[1.72,.52],b=[3.25,1.4],q=s>0?[b[0],b[1],a[0],a[1]]:[-a[0],a[1],-b[0],b[1]];wl(...q,{op:[[.05,1.71,y+.3,y+2.28]]});pane(q[0],q[1],q[2],q[3],y+.3,y+2.28,l+1,[1,1.5],0);const r=s>0?[4.5,1.8,3.25,1.8]:[-3.25,1.8,-4.5,1.8];wl(...r);const t=s>0?[3.25,1.8,3.25,1.4]:[-3.25,1.4,-3.25,1.8];wl(...t)}
  wl(1.72,.52,-1.72,.52,{op:[[.04,3.4,y+.92,y+2.28]]});pane(1.68,.52,-1.68,.52,y+.92,y+2.28,l+1,[1,2.3,1],0,1);m.box('conc',-1.8,B[0],.42,1.8,y+.1,.56);for(const s of[1,-1])m.w('conc',...(s>0?[3.27,1.36,1.74,.46]:[-1.74,.46,-3.27,1.36]),B[0],y+.1)}
 // 一樓（從樓上往下看）
 m.fl('ring',-4.3,-7,4.3,1.75,AT,{fit:1,dk:20});for(const s of[-1,1])for(const z of[-6.55,-2.7,1.55])m.box('otile',s*4.6-.45,AT,z-.45,s*4.6+.45,2.7,z+.45,{dk:20});m.W('otile',-4.5,-6.98,4.5,-6.98,{y0:AT,y1:2.7,col:0,p:{dk:20}});for(const s of[-1,1])m.fl('flo',Math.min(s*4.5,s*6.2),-7,Math.max(s*4.5,s*6.2),2.6,0,{dk:20});m.fl('flo',-4.7,1.75,4.7,4.5,0,{dk:20});
 const ty=10*FH;m.box('conc',-4.8,ty,-7.2,4.8,ty+.9,-6.9);m.box('conc',-4.8,ty,.4,4.8,ty+.9,.8);for(const s of[-1,1])m.box('conc',Math.min(s*4.4,s*4.8),ty,-7,Math.max(s*4.4,s*4.8),ty+.9,.6);
 m.lamp(1,[-4,ty+3,-6.5],[8,0,0],[0,0,7],.06);for(const s of[-1,1])m.lamp(2,s>0?[4.45,2.4,-6]:[-4.45,2.4,1],[0,0,s*7],[0,-1.4,0].map(v=>-v*-1*-1),.12);return m}

// ---------- 寢室（以右側、門偏 +z 的那型為準；原點在房間中心線與走廊牆面）----------
const RM={d0:.16,df:2.95,d1:9,db:10.45,w:1.95};
function ROOM(){const m=Mod('room'),{d0,df,d1,db,w}=RM,h=2.78,hf=2.36,zf=-.3,zw=1.3;
 // 玄關
 m.fl('rfl',d0,zf,df,w);m.ce('wallr',d0,zf,df,w,hf);m.W('wallr',d0,w,d0,zf,{y1:hf,sk:'redt',op:[[w-1.21,w-.29,0,2.08]]});m.W('wallr',df-.05,zw,df-.05,w,{y1:hf});
 m.cyl('dark',[1.5,hf-.008,.5],[1.5,hf-.001,.5],.1,12);m.dec('dlt',1.5,hf-.006,.5,.2,.2,'s',{flat:-1});m.dec('switch',.16+.0,1.15,-.02,.12,.07,'e');
 // 衣櫃四組＋吊櫃（第二組可開，tag 91/92 為門）
 const X=i=>.24+i*.66,WD=(x0,x1,y0,y1,t)=>{m.w('ward',x1,zw,x0,zw,y0,y1,{fit:0,dk:t});};for(let i=0;i<4;i++){const a=X(i),b=X(i+1),c=(a+b)/2;for(const[p,q,k]of[[a,c,1],[c,b,-1]]){WD(p+.004,q-.004,1.8,2.3);m.dec('pull',k>0?q-.05:p+.05,1.9,zw,.03,.11,'n');if(i!=1){WD(p+.004,q-.004,.36,1.77);m.dec('pull',k>0?q-.05:p+.05,1.02,zw,.03,.11,'n')}}WD(a+.004,b-.004,.07,.34);m.dec('pull',c,.22,zw,.11,.03,'n')}
 m.w('black',X(4),zw+.012,X(2),zw+.012,0,2.36);m.w('black',X(1),zw+.012,X(0),zw+.012,0,2.36);m.w('black',X(2),zw+.012,X(1),zw+.012,1.77,2.36);m.w('black',X(2),zw+.012,X(1),zw+.012,0,.36);m.w('ward',X(4),zw+.006,X(4),w,0,2.3);
 {const a=X(1),b=X(2),z=zw+.02;m.w('white',b,w-.03,a,w-.03,.36,1.77);m.w('white',a,w-.03,a,z,.36,1.77);m.w('white',b,z,b,w-.03,.36,1.77);m.fl('white',a,z,b,w-.03,.365);m.ce('white',a,z,b,w-.03,1.765);m.box('white',a,1.0,z+.02,b,1.02,w-.03);m.box('white',(a+b)/2,.36,z+.02,(a+b)/2+.02,1.0,w-.03);m.box('white',(a+b)/2+.02,.68,z+.02,b,.7,w-.03);m.cyl('rail',[a,1.66,w-.3],[b,1.66,w-.3],.012,6);for(const q of[.18,.3,.46])m.cyl('blue',[a+q,1.66,w-.36],[a+q,1.6,w-.24],.004,3)}
 m.seg(X(0),zw,X(4),zw);m.w('wallr',X(4)+.01,zw,df,zw,0,hf);m.seg(X(4),zw,df,zw);
 // 浴廁牆
 m.W('wallr',d0,zf,d0-.001+0,zf,{y1:hf});m.W('wallr',d0,zf,df,zf,{y1:hf,sk:'redt',op:[[.62,1.26,0,2.0],[1.8,2.42,0,2.0]]});for(const[a,b]of[[d0+.62,d0+1.26],[d0+1.8,d0+2.42]]){for(const p of[a-.05,b])m.box('frame',p,0,zf-.1,p+.05,2.05,zf+.02);m.box('frame',a,2,zf-.1,b,2.05,zf+.02);m.box('tered',a,0,zf-.1,b,.1,zf)}
 const y=.08,hb=2.28,zi=zf-.08,xs=1.62,bw=(a,b,c,d,op,o={})=>m.W('wallr',a,b,c,d,{y0:y,y1:hb,dado:['bw',o.d||1.22],op,...o});
 m.fl('bf',d0,-w,xs,zi,y);m.ce('slat',d0,-w,xs,zi,hb);bw(d0,-w,xs,-w);bw(xs,-w,xs,zi);bw(xs,zi,d0,zi,[[xs-d0-1.26,xs-d0-.62,0,2.0]]);bw(d0,zi,d0,-w,[[.05,.68,1.9,2.26]]);win(m,d0,zi-.05,d0,zi-.68,1.9,2.26,[1,1],{plain:1,g:'frostw'});
 // 洗手台、鏡子、柱、馬桶
 m.box('sinkc',.86,.7,-w,xs,.8,-w+.52,{});m.dec('basin',1.26,.806,-w+.26,.46,.34,'s',{flat:1});m.cyl('rail',[1.26,.8,-w+.08],[1.26,.9,-w+.08],.018,8,{cap:1});m.cyl('rail',[1.26,.89,-w+.08],[1.26,.87,-w+.2],.012,6,{cap:1});m.w('mirror',.88,-w+.012,xs-.02,-w+.012,.92,2.1,{fit:1,mir:'bath',nl:1});m.box('white',.86,.9,-w,.88,2.12,-w+.015);m.box('white',.88,2.1,-w,xs,2.12,-w+.015);m.box('wallr',.62,1.22,-w,.86,hb,-w+.4);m.box('bw',.62,y,-w,.86,1.22,-w+.4);m.cyl('gpipe',[.56,y,-w+.1],[.56,hb,-w+.1],.045,8);m.cyl('gpipe',[.56,.16,-w+.1],[.56,.16,-w+.44],.04,8);m.cyl('gpipe',[.56,.16,-w+.44],[xs,.16,-w+.44],.03,8);m.box('gpipe',.66,1.4,-w+.4,.82,1.72,-w+.412);m.cyl('rail',[.9,1.5,-w+.3],[.9,1.5,-w+.02],.008,5);m.cyl('ivory',[1.26,.7,-w+.25],[1.26,.5,-w+.25],.03,8);m.seg(.6,-w+.5,xs,-w+.5);
 const tz=-1.0;m.box('porc',d0+.01,.48,tz-.2,d0+.2,.84,tz+.2);m.cyl('porc',[d0+.42,y,tz],[d0+.42,.42,tz],.15,14);m.box('porc',d0+.12,.2,tz-.12,d0+.4,.44,tz+.12);for(let i=0;i<14;i++){const p=t=>[d0+.42+Math.cos(t)*.22,.45,tz+Math.sin(t)*.18],a=p(i/14*6.283),b=p((i+1)/14*6.283),c=t=>[d0+.42+Math.cos(t)*.13,.45,tz+Math.sin(t)*.1],e=c(i/14*6.283);m.q('seat',e,[a[0]-e[0],0,a[2]-e[2]],[(b[0]-a[0])*.85,0,(b[2]-a[2])*.85]);m.q('porc',[b[0],.3,b[2]],[a[0]-b[0],0,a[2]-b[2]],[0,.15,0],{sm:1})}m.cyl('dark',[d0+.42,.3,tz],[d0+.42,.31,tz],.12,12,{cap:1});m.ob('seat',[d0+.21,.66,tz],[.05,.02,0],[-.05,.4,0],[0,0,.34]);m.seg(d0+.62,tz-.2,d0+.62,tz+.2);m.seg(d0,tz-.2,d0+.62,tz-.2);m.seg(d0,tz+.2,d0+.62,tz+.2);
 m.box('ivory',1.0,hb-.07,-1.05,1.3,hb,-.93,{skip:'u'});m.dec('tube',1.15,hb-.072,-.99,.24,.09,'s',{flat:-1,em:2});m.lamp(2,[1.03,hb-.1,-1.035],[.24,0,0],[0,0,.09],2.4);
 // 淋浴間
 m.fl('bf',xs+.06,-w,df-.1,zi,y-.02);m.ce('slat',xs+.06,-w,df-.1,zi,hb);const o2={d:hb-.001};bw(xs+.06,-w,df-.1,-w,[],o2);bw(df-.1,-w,df-.1,zi,[],o2);bw(df-.1,zi,xs+.06,zi,[[df-.1-(d0+2.42),df-.1-(d0+1.8),0,2]],o2);bw(xs+.06,zi,xs+.06,-w,[],o2);m.box('bw',xs+.06,.86,-w,df-.1,.9,-w+.09);const sx=(xs+df)/2;m.cyl('rail',[sx-.1,.6,-w+.06],[sx+.1,.6,-w+.06],.025,8,{cap:1});m.cyl('ivory',[sx,1.6,-w+.02],[sx,1.72,-w+.13],.014,6);m.cyl('ivory',[sx,1.72,-w+.1],[sx,1.69,-w+.17],.045,10,{cap:1});for(let i=0;i<6;i++){const p=t=>[sx+Math.sin(t*3.14)*.12,1.6-t*1.1,-w+.05],a=p(i/6),b=p((i+1)/6);m.cyl('ivory',a,b,.007,5)}m.cyl('rail',[xs+.1,1.5,-1.6],[xs+.1,1.5,-.9],.01,5);m.dec('drain',sx,.066,-1.5,.1,.1,'s',{flat:1});m.box('ivory',sx-.15,hb-.07,-1.25,sx+.15,hb,-1.13,{skip:'u'});m.dec('tubeoff',sx,hb-.072,-1.19,.24,.09,'s',{flat:-1});
 m.rb('pvc',d0+.65,.1,zi-.36,.62,1.88,.03,1.53,{col:1});m.rb('pvc',d0+2.39,.1,zi-.36,.6,1.88,.03,1.61,{col:1});
 // 主空間
 m.fl('rfl',df,-w,d1,w);m.ce('ceilr',df,-w,d1,w,h);m.W('wallr',df,w,df,-w,{y1:h,sk:'black',op:[[w-zw,w-zf,0,hf]]});m.W('wallr',d1,-w,d1,w,{y1:h,sk:'black',op:[[w-.95,w+.95,.03,2.12]]});for(const s of[1,-1]){m.W('wallr',...(s>0?[d1,w,df,w]:[df,-w,d1,-w]),{y1:h,sk:'black'});m.box('wallr',df,2.32,s>0?w-.42:-w,d1-.6,h,s>0?w:-w+.42,{skip:'u'});m.box('tray',df,2.28,s*(w-.03)-.01,d1,2.31,s*(w-.03)+.01)}
 for(const s of[1,-1]){const Z=(a,b)=>s>0?[w-b,w-a]:[-w+a,-w+b];const B=(mt,x0,y0,a,x1,y1,b,p)=>{const[c,d]=Z(a,b);m.box(mt,x0,y0,c,x1,y1,d,p)};
  for(const[x0,L]of[[df+.12,0],[d1-2.12,1]]){const x1=x0+2;B('ward',x0,.06,.03,x1,.4,.94,{col:1,skip:'d'});B('bedb',x0+.03,.4,.06,x1-.03,.415,.91);for(const x of[x0-.03,x1])B('ward',x,.0,.02,x+.03,x==x0-.03&&!L||x==x1&&L?.72:.5,.96);for(const q of[.5,1.5])m.dec('pull',x0+q,.24,s*(w-.94),.12,.03,s>0?'n':'s');m.dec('bedl',L?x1:x0,.6,s*(w-.84),.13,.13,L?'w':'e',{cell:s>0?(L?1:0):(L?2:3),g:L?.0:.012+.0})}
  B('matt',df+.15,.415,.08,df+2.09,.5,.9);
  for(const x0 of[df+2.2,df+3.12]){const x1=x0+.9;B('lamd',x0,.7,.02,x1,.735,.7);B('ward',x0,0,.02,x0+.025,1.95,.36);B('ward',x1-.025,0,.02,x1,1.95,.36);B('ward',x0,0,.36,x0+.025,.7,.7);for(const q of[1.12,1.45,1.78])B('ward',x0+.025,q,.02,x1-.025,q+.02,.3);B('ward',x0+.44,1.14,.03,x0+.46,1.78,.3);B('wardb',x0+.02,.72,.015,x1-.02,1.95,.025);B('ward',x0+.5,.08,.1,x0+.86,.68,.62);for(const q of[.2,.38,.55])m.dec('pull',x0+.68,q,s*(w-.62),.1,.03,s>0?'n':'s')}
  const a=df+2.2,b=df+4.02,z=s*(w-.7);m.seg(a,z,b,z);m.seg(a,z,a,s*w);m.seg(b,z,b,s*w)}
 chair(m,df+2.55,.98,3.4);chair(m,df+3.5,-.95,.2);m.box('card',df+3.3,1.97,1.55,df+3.75,2.24,1.9);m.box('card',df+2.35,.735,-1.8,df+2.7,.98,-1.5);m.cyl('pvcw',[df+4.25,0,-.95],[df+4.25,.3,-.95],.13,14);m.xs(df+4.25,-.95,.07);
 // 日光燈兩組：靠玄關偏黃、靠窗偏白
 for(const[g,x]of[[1,df+1.7],[0,df+4.4]]){m.box('white',x-.62,h-.05,-.09,x+.62,h,.09,{skip:'u'});for(const q of[-.05,.05]){m.box('tube',x-.6,h-.09,q-.016,x+.6,h-.055,q+.016,{em:g,no:1})}m.lamp(g,[x-.6,h-.12,-.07],[1.2,0,0],[0,0,.14],1.7)}m.cyl('ivory',[df+3,h,.1],[df+3,h-.04,.1],.06,12,{cap:1});
 // 窗側
 win(m,d1,-.95,d1,.95,.03,2.12,[1,1],{});m.seg(d1,-.95,d1,.95);m.box('gpipe',d1-.16,2.14,-1.15,d1,2.3,1.1);m.dec('dark',d1,1.75,-1.45,.52,.44,'w');m.box('gpipe',d1-.02,1.5,-1.73,d1,1.53,-1.17);m.box('gpipe',d1-.02,1.97,-1.73,d1,2,-1.17);
 for(const[a,b]of[[-1.02,-.08],[.02,.86]])for(let i=0;i<14;i++){const t0=a+(b-a)*i/14,t1=a+(b-a)*(i+1)/14,k=i%2?.05:0;m.w('cur',d1-.14+k,t0,d1-.09-k,t1,.06,2.16,{sm:0})}
 m.box('acy',d1-.24,2.36,-.5,d1,2.68,.55,{});m.dec('acf',d1-.24,2.52,.025,1.03,.3,'w');m.box('emer',d1-.23,2.02,-.12,d1-.16,2.24,.02);m.box('ivory',d1-.05,1.95,1.25,d1,2.14,1.37);m.box('ivoryd',d1-.03,1.25,1.22,d1,1.45,1.28);m.dec('remo',d1-.03,1.35,1.25,.05,.17,'w');m.cyl('white',[d1-.01,1.45,1.25],[d1-.01,2.3,1.22],.003,3);m.dec('switch',d1,1.05,1.3,.12,.07,'w');
 m.dec('switch',df,1.1,-.42,.12,.07,'e');m.dec('outlet',df,.3,-.45,.12,.12,'e');m.box('white',df,1.1,-.95,df+.03,1.3,-.83);m.box('brown',df,1.32,-.62,df+.03,1.44,-.4);
 // 陽台
 m.fl('bpv',d1+.1,-w,db,w,-.02);m.ce('conc',d1+.1,-w,db+.5,w,2.7);m.W('otile',d1+.1,w,d1+.1,-w,{y1:2.7,y0:-.02,dado:['conc',.18],op:[[w-.95,w+.95,.03,2.12]]});for(const s of[1,-1])m.W('otile',...(s>0?[db,w,d1+.1,w]:[d1+.1,-w,db,-w]),{y1:2.7,y0:-.02,dado:['conc',.18]});m.box('stone',db,-.02,-w,db+.16,.98,w);m.seg(db,-w,db,w);m.box('conc',db-.2,2.4,-w,db+.3,2.7,w);m.dec('noclimb',db,.8,-.35,.36,.12,'w');
 m.box('steel',d1+.35,.72,-w,d1+1.2,.8,-w+.55);m.dec('basin2',d1+.78,.806,-w+.28,.6,.36,'s',{flat:1});m.box('dark',d1+.37,.05,-w+.02,d1+1.18,.72,-w+.5);m.box('alum',d1+.35,0,-w+.5,d1+.39,.72,-w+.54);m.box('alum',d1+1.16,0,-w+.5,d1+1.2,.72,-w+.54);m.cyl('rail',[d1+.78,1.02,-w],[d1+.78,1,-w+.2],.012,6);m.seg(d1+.3,-w+.55,d1+1.25,-w+.55);
 m.box('ivoryd',db-.05,1.0,.75,db+.32,1.6,1.6);m.dec('acout',db-.05,1.3,1.18,.82,.56,'w');m.cyl('ivory',[db-.05,1.2,1.65],[db-.3,2.2,1.85],.035,8);
 for(let i=0;i<22;i++){const t=i/21,yy=1.98-.34*Math.sin(t*3.1416),z=-w+t*2*w,x=d1+.75;m.dec('chain',x,yy,z,.2,.05,'w',{g:0,no:1,nl:0})}for(const[z,c]of[[-.5,0],[.12,1],[.62,0]]){m.dec('shirt',d1+.75,1.24,z,.55,.8,'w',{g:.0,cell:c,no:1,ang:.3})}
 m.lamp(4,[db+.6,.8,w],[0,0,-2*w],[0,1.8,0],.12);m.lamp(3,[d0+.03,2.05,.3],[0,0,.9],[0,-1.9,0],.18);return m}

// ---------- 電梯車廂（原點在門中心地面，往 +z 深入）----------
function CAR(){const m=Mod('car'),w=.78,d0=.24,d1=1.86,h=2.32,D=.475;m.fl('cfl',-w+.12,d0+.1,w-.12,d1-.12,0);for(const[a,b,c,d]of[[-w,.04,w,d0+.1],[-w,d1-.12,w,d1],[-w,d0+.1,-w+.12,d1-.12],[w-.12,d0+.1,w,d1-.12]])m.fl('black',a,b,c,d,0);m.ce('black',-w,d0,w,d1,h);
 m.w('steelv',-w,d1,w,d1,h*0+0,h);/* 後牆 normal -z 需反向 */m.Q.pop();m.w('steelv',w,d1,-w,d1,0,h);m.w('steelv',-w,d1,-w,d0,0,h);m.w('steelv',w,d0,w,d1,0,h);m.w('steelv',-w,d0,-D,d0,0,h);m.w('steelv',D,d0,w,d0,0,h);m.w('steelv',-D,d0,D,d0,2.1,h);for(const s of[-1,1]){m.w('steel',...(s>0?[D,d0,D,.16]:[-D,.16,-D,d0]),0,2.1);m.seg(s*D,d0,s*w,d0);m.seg(s*D,.0,s*D,d0);m.seg(s*w,d0,s*w,d1)}m.seg(-w,d1,w,d1);
 for(const z of[.78,1.32])for(const s of[-1,1])m.box('black',s*w-.002,0,z-.003,s*w+.002,h,z+.003);for(const x of[-.28,.28])m.box('black',x-.003,0,d1-.002,x+.003,h,d1+.002);
 m.w('mirror',.76,d1-.012,-.76,d1-.012,.98,2.12,{fit:1,mir:'car',nl:1});m.box('rail',-w,.94,d1-.02,w,.98,d1);
 const R=(a,b)=>m.cyl('rail',a,b,.02,8,{cap:1});R([-w+.07,.84,d1-.12],[-w+.07,.84,.62]);R([w-.07,.84,d1-.12],[w-.07,.84,.62]);R([-w+.14,.84,d1-.06],[w-.14,.84,d1-.06]);for(const s of[-1,1])for(const z of[.66,d1-.16])R([s*w,.84,z],[s*(w-.07),.84,z]);
 for(const s of[-1,1]){m.box('steel',s*.63-.1,.62,d0,s*.63+.1,2.02,d0+.02,{skip:'n'});m.dec('cop',s*.63,1.32,d0+.02,.18,1.36,'s',{g:.003})}
 m.dec('caradv',-w,1.45,1.12,.74,.72,'e',{g:.01});m.dec('carsign',-w,1.95,1.12,.34,.2,'e',{g:.01});m.box('black',w-.05,.95,.42,w,1.35,.68);m.box('ivory',w-.05,1.4,.44,w,1.58,.6);m.dec('paper',w,1.75,.58,.21,.3,'w',{cell:0});m.cyl('white',[.5,h,.45],[.5,h-.05,.45],.05,10,{cap:1});m.cyl('black',[.5,h-.05,.45],[.5,h-.08,.45],.03,8,{cap:1});
 for(const x of[-.45,.45])for(const z of[.6,1.5]){m.cyl('rail',[x,h-.012,z],[x,h-.001,z],.085,14);m.dec('tube',x,h-.013,z,.13,.13,'s',{flat:-1,em:0});m.lamp(0,[x-.05,h-.03,z-.05],[.1,0,0],[0,0,.1],3.2)}return m}

// ---------- 11 樓小房間（右側樓梯門外）----------
// ---------- 十樓：沒有走廊，只有電梯間；右端大鐵門、左端自習室毛玻璃門，都不開放 ----------
function TEN(){const m=Mod('ten'),X=CW,z0=2.6,z1=ST.z0,zd=3.9;m.mir(t=>hallHalf(t,0));hallMid(m,0);for(let i=m.Q.length;i--;)if(m.Q[i].m=='rooms')m.Q.splice(i,1);
 // 右：大鐵門（雙開、推把），上方警示燈與喇叭
 const D=.92;m.W('granW',X,z0,X,z1,{y1:2.6,sk:'redt',bd:'redt'});for(const[a,b]of[[zd-D-.09,zd-D],[zd+D,zd+D+.09]])m.box('ironf',X-.09,0,a,X,2.29,b,{skip:'e'});m.box('ironf',X-.09,2.2,zd-D-.09,X,2.29,zd+D+.09,{skip:'e'});m.box('irond',X-.05,0,zd-D,X-.012,2.2,zd+D,{skip:'e'});m.box('black',X-.056,0,zd-.006,X-.05,2.2,zd+.006,{skip:'e'});
 for(const s of[-1,1]){const c=zd+s*D/2;m.dec('irontx',X-.05,1.1,c,D-.02,2.19,'w',{g:.002});m.box('steel',X-.13,.98,c-.36,X-.1,1.06,c+.36);for(const e of[-.3,.3])m.box('steel',X-.13,.96,c+e-.03,X-.05,1.08,c+e+.03);for(const y of[.25,1.1,1.85])m.cyl('black',[X-.06,y,zd+s*(D-.02)],[X-.06,y+.14,zd+s*(D-.02)],.014,6)}
 m.dec('warn10',X-.05,1.62,zd-D/2,.44,.3,'w',{g:.006});m.box('white',X-.1,2.33,zd-.27,X,2.53,zd+.27,{skip:'e'});m.dec('sign',X-.1,2.43,zd,.5,.18,'w',{cell:2,em:1,g:.004});m.lamp(1,[X-.12,2.34,zd-.24],[0,0,.48],[0,.18,0],1.5);
 m.box('ivory',X-.07,2.3,zd-D-.3,X,2.48,zd-D-.14,{skip:'e'});m.dec('spk',X-.07,2.39,zd-D-.22,.13,.15,'w');m.cyl('red',[X-.05,2.36,zd+D+.22],[X-.05,2.47,zd+D+.22],.045,10,{em:3,cap:1});m.bulb(3,[X-.18,2.4,zd+D+.2],2.2,.03);
 // 左：自習室毛玻璃（鋁框），門旁感應器
 const A=(a,b,y0,y1)=>m.box('alumw',-X-.03,y0,a,-X+.03,y1,b,{skip:'w'});m.w('frostg',-X,z1,-X,z0,0,2.6,{fit:1,em:2});
 for(const z of[z0+.03,2.98,zd-.03,zd+.03,4.82,z1-.03])A(z-.03,z+.03,0,2.6);A(z0,z1,0,.1);A(z0,z1,2.14,2.22);A(z0,z1,2.54,2.6);for(const s of[-1,1])m.cyl('steel',[-X+.07,.85,zd+s*.1],[-X+.07,1.35,zd+s*.1],.014,8);m.lamp(2,[-X+.04,.2,z1-.1],[0,0,-2.4],[0,2.3,0],.6);
 m.dec('sroom',-X+.03,2.38,zd,.62,.2,'e',{g:.004});m.box('black',-X+.03,1.08,2.93,-X+.055,1.24,3.03,{skip:'w'});m.dec('reader',-X+.055,1.16,2.98,.09,.15,'e',{g:.002,em:16});
 m.seg(-X,z0,-X,z1);return m}
function TOP(){const m=Mod('top'),x0=2.1,x1=5.0,z0=2.35,z1=5.2,h=2.5;m.fl('cem',x0,z0,x1,z1);m.ce('cemc',x0,z0,x1,z1,h);m.W('cemw',x1,z1,x0,z1,{y1:h,op:[[x1-3.86,x1-2.76,0,2.12]]});m.W('cemw',x0,z1,x0,z0,{y1:h});m.W('cemw',x0,z0,x1,z0,{y1:h,op:[[1.05,1.85,1.75,2.15]]});m.W('cemw',x1,z0,x1,z1,{y1:h});win(m,x0+1.05,z0,x0+1.85,z0,1.75,2.15,[1,1],{plain:1});fr(m,2.76,z1,3.86,0,2.12);
 // 木製課桌椅的椅子，背對門
 const cx=3.55,cz=3.35,r=.14,c=Math.cos(r),s=Math.sin(r),P=(a,y,b)=>[cx+a*c+b*s,y,cz-a*s+b*c],B=(a,y,b,w,hh,d,t='swood')=>m.ob(t,P(a,y,b),[w*c,0,-w*s],[0,hh,0],[d*s,0,d*c]);for(let i=0;i<4;i++)B(0,.43,-.15+i*.1,.38,.018,.088);for(const a of[-.17,.17]){B(a,.21,-.17,.032,.42,.032);B(a,.41,.19,.032,.82,.032);B(a,.2,.01,.02,.03,.34);B(a,.4,.01,.022,.045,.34)}B(0,.4,-.17,.32,.045,.02);B(0,.2,.19,.32,.03,.02);for(const y of[.6,.76])B(0,y,.19,.33,.075,.016);
 m.seg(cx-.2,cz-.2,cx+.2,cz-.2);m.seg(cx+.2,cz-.2,cx+.2,cz+.2);m.seg(cx+.2,cz+.2,cx-.2,cz+.2);m.seg(cx-.2,cz+.2,cx-.2,cz-.2);
 m.cyl('black',[3.5,h,3.9],[3.5,h-.32,3.9],.004,3);m.cyl('ivory',[3.5,h-.32,3.9],[3.5,h-.38,3.9],.025,8);m.cyl('tube',[3.5,h-.38,3.9],[3.5,h-.46,3.9],.03,8,{em:0,cap:1});m.bulb(0,[3.5,h-.5,3.9],1.4);m.lamp(1,[x0+1.1,1.8,z0+.03],[.7,0,0],[0,.3,0],.5);m.box('tray',x0,h-.2,z0+.02,x0+.05,h-.15,z1);return m}
const DOOR=(w,h,mt,k)=>{const m=Mod('door');if(mt=='steeld'){m.box('steeld',-w/2,0,-.02,w/2,h,.02,{fit:1})}else m.box(mt,0,0,-.02,w,h,.02,{});return m};

// 光照貼圖排版（離線與瀏覽器結果必須一致）
const LMC={stair:[9,512,3],stair1:[9,512,1],std:[9,512,16],one:[8,768,16],shaft:[3.2,512,3],room:[13,384,5],car:[16,192,1],top:[14,192,2],ten:[13,320,4]};
function pack(m,n){const[d,W,G]=LMC[n],a=[];m.Q.forEach((q,i)=>{if(q.nl||q.em!=null)return;const f=l=>Math.max(2,Math.min(230,Math.round(l*d)+1)),w=f(Math.hypot(...q.u)),h=f(Math.hypot(...q.v));a.push([i,w,h])});a.sort((p,q)=>q[2]-p[2]||q[1]-p[1]||p[0]-q[0]);let x=0,y=0,rh=0,u=0;for(const[i,w,h]of a){if(x+w+1>W){x=0;y+=rh;rh=0}m.Q[i].r=[x,y,w,h];x+=w+1;rh=Math.max(rh,h+1);u+=w*h}const H=Math.ceil((y+rh)/4)*4;return{W,H,G,dens:d,use:u/W/H}}
return{GATE,LB,LBI,turn,GZ0,GZ1,ONE1:[4,5,6,7,8,9,10,11],pack,LMC,STD,ONE,SHAFT,ROOM,CAR,TOP,TEN,RM,AT,LX0,LX1,LZ0,LZ1,RD,win,FH,CW,CO,H,T,SZ,ST,stairH,inStair,add,Mod,panel,bare,fr,STAIR,STAIR1}})();
if(typeof module!='undefined')module.exports=GEO;
