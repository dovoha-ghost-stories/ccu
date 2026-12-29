// 宿舍夜巡：室內第一人稱、可開關的燈、電梯、樓梯、紀錄。由 horror.js 呼叫 DORM(環境)
window.DORM=E=>{
const {R,draw,U,me,key,joy,wc,nz,tone,X,on,au,sp,calm,scare,cl,mx,rn,sg}=E,G=GEO,$=i=>document.getElementById(i),V=THREE.Vector3,FH=G.FH,ST=G.ST;
let TX,LM={},SC=null,ready=false,loading=null;
const Z=new THREE.Scene();Z.background=new THREE.Color(0x000000);
// ---------- 光照貼圖 ----------
async function loadLM(n){const[d,W,g]=G.LMC[n],img=new Image();img.src=`lm-${n}.webp?v=${window.DORMV||1}`;await img.decode();const H=img.height/g,c=document.createElement('canvas');c.width=W;c.height=img.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);const D=x.getImageData(0,0,W,img.height).data,ts=[];
 for(let k=0;k<Math.ceil(g/4);k++){const a=new Uint8Array(W*H*4);for(let j=0;j<4;j++){const s=k*4+j;if(s>=g)break;const o=s*H*W*4;for(let i=0;i<W*H;i++)a[i*4+j]=D[o+i*4]}const t=new THREE.DataTexture(a,W,H,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;ts.push(t)}LM[n]={ts,W,H,a:ts.map(t=>t.image.data)}}
// ---------- 著色器 ----------
const tagD=new Float32Array(128*2*4),tagT=new THREE.DataTexture(tagD,128,2,THREE.RGBAFormat,THREE.FloatType);tagT.magFilter=tagT.minFilter=THREE.NearestFilter;for(let i=0;i<128;i++)tagD[i*4+3]=1;tagT.needsUpdate=true;
const tag=(i,hx,hz,a,v=1,dx=0,dy=0,dz=0)=>{tagD.set([hx,hz,a,v],i*4);tagD.set([dx,dy,dz,0],(128+i)*4);tagT.needsUpdate=true},blackT=new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat);blackT.needsUpdate=true;
const refl=new THREE.WebGLRenderTarget(8,8,{encoding:THREE.sRGBEncoding,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
const CU={tagT:{value:tagT},fp:{value:new V()},fd:{value:new V()},fi:{value:1},cam:{value:new V()},fog:{value:.045},clip:{value:new THREE.Vector4(0,0,0,1e9)},rt:{value:refl.texture},rs:{value:new THREE.Vector2(1,1)},rm:{value:0},pl:{value:new THREE.Vector4()},amb:{value:new THREE.Color(.004,.005,.005)},tm:{value:0}};
const vs=`attribute vec2 uv2;attribute float tg,em;uniform sampler2D tagT;varying vec2 a,b;varying vec3 P,N;varying float e;void main(){vec3 p=position,n=normal;e=em;a=uv;b=uv2;if(tg>-.5){float u=(tg+.5)/128.;vec4 g=texture2D(tagT,vec2(u,.25)),h=texture2D(tagT,vec2(u,.75));float s=sin(g.z),c=cos(g.z);vec2 d=p.xz-g.xy;p.xz=g.xy+vec2(c*d.x+s*d.y,-s*d.x+c*d.y);n.xz=vec2(c*n.x+s*n.z,-s*n.x+c*n.z);p+=h.xyz;if(g.w<.5)p=vec3(0.,-1e4,0.);}vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;N=mat3(modelMatrix)*n;gl_Position=projectionMatrix*viewMatrix*w;}`;
const fsrc=(o)=>`${o.k.map(k=>`#define ${k}`).join('\n')}
varying vec2 a,b;varying vec3 P,N;varying float e;uniform sampler2D map,rt,l0,l1,l2,l3;uniform vec3 gi[17],ei[17],fp,fd,cam,amb,tint;uniform vec4 clip,pl;uniform float fi,fog,rm,tm,rk,flat0,pk;uniform vec2 rs;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){if(dot(P,clip.xyz)+clip.w<0.)discard;
#ifdef ONE
if(dot(N,cam-P)<0.)discard;
#endif
vec4 t=texture2D(map,a);
#ifdef CUT
if(t.a<.45)discard;
#endif
vec3 al=t.rgb*tint,L=amb;vec3 d=P-fp;float r=length(d);vec3 w=d/r;vec3 n=normalize(N);
#ifdef LM
vec4 m;m=texture2D(l0,b);m*=m;L+=m.r*gi[0]+m.g*gi[1]+m.b*gi[2]+m.a*gi[3];
#if LM>1
m=texture2D(l1,b);m*=m;L+=m.r*gi[4]+m.g*gi[5]+m.b*gi[6]+m.a*gi[7];
#endif
#if LM>2
m=texture2D(l2,b);m*=m;L+=m.r*gi[8]+m.g*gi[9]+m.b*gi[10]+m.a*gi[11];m=texture2D(l3,b);m*=m;L+=m.r*gi[12]+m.g*gi[13]+m.b*gi[14]+m.a*gi[15];
#endif
#else
L+=vec3(flat0);
#endif
float ca=dot(w,fd),sp=smoothstep(.80,.93,ca)*.32+smoothstep(.90,.985,ca)*.68;sp*=.95+.05*sin(ca*120.);L+=vec3(1.,.96,.86)*fi*sp*(abs(dot(n,w))*.85+.15)*2.4/(1.+.42*r*r);
vec3 c=al*L;
#ifdef EM
int g=int(e+.5);vec3 E=vec3(0.);for(int i=0;i<17;i++)if(i==g)E=ei[i];
#ifdef TUBE
c=al*(L*.5+.012)+E*1.6;
#else
c=al*(L*.4+E);
#endif
#endif
#ifdef GLOW
c=t.rgb*pk+vec3(.012)*L;
#endif
vec3 vd=P-cam;float vr=length(vd);
#ifdef GLASS
float on=step(1.5,rm)*step(abs(dot(P,pl.xyz)-pl.w),.13);vec3 q=texture2D(rt,gl_FragCoord.xy/rs).rgb*on;float fr=.13+.5*pow(1.-abs(dot(n,vd/vr)),3.);c=q*fr*3.+al*min(L,vec3(.5))*.05;
gl_FragColor=vec4(c*exp(-fog*fog*vr*vr),.2+fr*.4);return;
#endif
#ifdef MIRROR
float on=step(1.5,rm)*step(abs(dot(P,pl.xyz)-pl.w),.13);c=texture2D(rt,gl_FragCoord.xy/rs+(t.r-1.)*.004).rgb*on*.86*t.rgb+(1.-t.rgb)*L*.3+(1.-on)*vec3(.012)*(L*4.+.3);
#endif
#ifdef RF
if(rm>.5&&rm<1.5&&abs(P.y-pl.w)<.03){float fr=pow(1.-abs(vd.y/vr),4.);c+=texture2D(rt,gl_FragCoord.xy/rs+(t.rg-.5)*.035).rgb*rk*(.12+.88*fr);}
#endif
c*=exp(-fog*fog*vr*vr);gl_FragColor=vec4(1.-exp(-c*1.5),1.);}`;
const mats=new Map(),CUTS=new Set(['seal','spill','mesh','fan','weed','chain','shirt','dlt','drain']),DBL=new Set(['cur','frost','frostw','irontx','warn10','spk','sroom','reader','alumw','conc','bump','ivoryd','spane','grille','sfr','blue','ring','cem','soil','tub','tubs','porc','dglow','edisp']),TUB=new Set(['tube']),EMI=new Set(['frostg','red','reader','sign','led','ir','vend']),RFL={flo:.16,floL:.2,rfl:.14,vfl:.3,lob:.85,ter:.08,cfl:.4,pave:.1,bf:.2};
const GI={},UN=n=>GI[n]||(GI[n]={gi:{value:Array.from({length:17},()=>new THREE.Color(0,0,0))},ei:{value:Array.from({length:17},()=>new THREE.Color(0,0,0))}});
function mat(m,n,hasLM,hasEM){const id=m+n+hasLM+hasEM;if(mats.has(id))return mats.get(id);const k=[],lm=LM[n];if(hasLM&&lm)k.push('LM '+(lm.ts.length>2?3:lm.ts.length));if(CUTS.has(m))k.push('CUT 1');if(m=='glass'||m=='tglass')k.push('GLASS 1');else if(m=='mirror')k.push('MIRROR 1');else if(m=='dglow'||m=='spane'||m=='ir')k.push('GLOW 1');else if(TUB.has(m)&&hasEM)k.push('EM 1','TUBE 1');else if(hasEM)k.push('EM 1');if(RFL[m])k.push('RF 1');if(!CUTS.has(m)&&!DBL.has(m)&&!k.some(q=>q[0]=='G'))k.push('ONE 1');
 const u={...CU,...UN(n),map:{value:TX.M[m]},rk:{value:RFL[m]||0},tint:{value:new THREE.Color(1,1,1)},flat0:{value:0},pk:{value:m=='spane'?1.7:m=='ir'?1.6:1},l0:{value:blackT},l1:{value:blackT},l2:{value:blackT},l3:{value:blackT}};if(lm)lm.ts.forEach((t,i)=>u['l'+i].value=t);
 const gl=m=='glass'||m=='tglass',M=new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fsrc({k}),side:THREE.DoubleSide,transparent:gl,depthWrite:!gl});mats.set(id,M);return M}
// ---------- 幾何 → 網格 ----------
function mesh(mod,n,o={}){const g=new THREE.Group(),by=new Map(),lm=G.LMC[n]?G.pack(mod,n):null;let W=1,H=1;if(LM[n]){W=LM[n].W;H=LM[n].H}
 for(const q of mod.Q){const k=q.m+(q.r?1:0)+(q.em!=null?1:0);if(!by.has(k))by.set(k,{m:q.m,l:!!q.r,e:q.em!=null,p:[],n:[],u:[],v:[],t:[],i:[],em:[]});const b=by.get(k),s=b.p.length/3,U1=Math.hypot(...q.u),V1=Math.hypot(...q.v),c=[q.u[1]*q.v[2]-q.u[2]*q.v[1],q.u[2]*q.v[0]-q.u[0]*q.v[2],q.u[0]*q.v[1]-q.u[1]*q.v[0]],cl0=Math.hypot(...c)||1;let u0,u1,v0,v1;
  if(q.fit||TX.NX[q.m]){const nx=TX.NX[q.m]||[1,1],ce=q.cell||0,i=ce%nx[0],j=Math.floor(ce/nx[0]);u0=i/nx[0];u1=(i+1)/nx[0];v0=1-(j+1)/nx[1];v1=1-j/nx[1];const e=.002;u0+=e;u1-=e;if(o.flip&&!['mesh','grille','ring','weed'].includes(q.m))[u0,u1]=[u1,u0]}
  else{const S=G.SZ[q.m]||1,a=U1?(q.o[0]*q.u[0]+q.o[1]*q.u[1]+q.o[2]*q.u[2])/U1:0,d=V1?(q.o[0]*q.v[0]+q.o[1]*q.v[1]+q.o[2]*q.v[2])/V1:0;u0=a/S;u1=(a+U1)/S;v0=d/S;v1=(d+V1)/S}
  const C=q.tri?[[0,0],[1,0],[0,1]]:[[0,0],[1,0],[0,1],[1,1]];for(const[x,y]of C){b.p.push(q.o[0]+q.u[0]*x+q.v[0]*y,q.o[1]+q.u[1]*x+q.v[1]*y,q.o[2]+q.u[2]*x+q.v[2]*y);b.n.push(c[0]/cl0,c[1]/cl0,c[2]/cl0);b.u.push(x?u1:u0,y?v1:v0);const xr=q.rf?1-x:x;q.r?b.v.push((q.r[0]+.5+xr*(q.r[2]-1))/W,(q.r[1]+.5+y*(q.r[3]-1))/H):b.v.push(0,0);b.t.push(q.dk==null?-1:q.dk);b.em.push(q.em||0)}
  q.tri?b.i.push(s,s+1,s+2):b.i.push(s,s+1,s+2,s+2,s+1,s+3)}
 for(const b of by.values()){const G2=new THREE.BufferGeometry();const at=(k,a,s)=>G2.setAttribute(k,new THREE.Float32BufferAttribute(a,s));at('position',b.p,3);at('normal',b.n,3);at('uv',b.u,2);at('uv2',b.v,2);at('tg',b.t,1);at('em',b.em,1);G2.setIndex(b.i);const M=new THREE.Mesh(G2,mat(b.m,n,b.l,b.e));M.frustumCulled=false;M.matrixAutoUpdate=true;if(b.m=='glass'||b.m=='tglass')M.renderOrder=20;M.userData.m=b.m;g.add(M)}
 g.visible=false;Z.add(g);return g}
function mirX(mod,dkAdd){const m=G.Mod(mod.name);for(const q of mod.Q){const f=v=>[-v[0],v[1],v[2]],u=f(q.u);m.Q.push({...q,o:G.add(f(q.o),u),u:u.map(x=>-x),v:f(q.v),rf:q.r&&!q.rf,...(q.dk!=null?{dk:q.dk+dkAdd}:{})})}m.S=mod.S.map(s=>[-s[0],s[1],-s[2],s[3]]);return m}
// ---------- 場景 ----------
const ofcS=[];let S={},B='E',f=1,ZB=null,flip=false;const segs={},LG={};
const step=()=>new Promise(r=>setTimeout(r,0));
async function build(prog){if(ready)return;TX=DORMTEX(THREE);prog(.12);await step();const names=['stair','std','one','shaft','room','car','top','ten'];let i=0;const js=await(await fetch('lm.json?v='+(window.DORMV||1))).json();Object.assign(LG,js);for(const n of names){await loadLM(n);prog(.12+.4*++i/8);await step()}
 const st=G.STAIR();S.sR=mesh(st,'stair');const stL=mirX(st,1);S.sL=mesh(stL,'stair',{});segs.st=st.S;segs.stL=stL.S;prog(.6);await step();
 const std=G.STD();segs.std=std.S;S.std=mesh(std,'std',{flip:0});prog(.7);await step();const one=G.ONE();segs.one=one.S;S.one=mesh(one,'one');prog(.82);await step();S.shaft=mesh(G.SHAFT(),'shaft');prog(.9);await step();
 const rm=G.ROOM();segs.room=rm.S;S.room=mesh(rm,'room');S.roomF=mesh(rm,'room',{flip:1});const car=G.CAR();segs.car=car.S;S.car=[mesh(car,'car'),mesh(car,'car')];const top=G.TOP();segs.top=top.S;S.top=mesh(top,'top');const ten=G.TEN();segs.ten=ten.S;S.ten=mesh(ten,'ten');
 // 車廂門扇、寢室門扇、衣櫃門、電梯門外顯示
 const door=(mt,w,h,t=.04,extra)=>{const m=G.Mod('d');m.box(mt,0,0,-t/2,w,h,t/2,{fit:mt=='steelh'?1:0});if(extra)extra(m);const g=mesh(m,'dyn');return g};
 S.cd=[0,1].map(()=>[door('steelh',.475,2.1,.03),door('steelh',.475,2.1,.03)]);
 S.ward=[1,-1].map(s=>door('ward',.322,1.4,.02));
 {const m=G.Mod('d');for(const[x,c]of[[-1.2,0],[1.2,1]])m.dec('edisp',x,2.24,4.424,.24,.075,'n',{cell:c,em:16,g:.002});S.disp=mesh(m,'dyn')}
 // 宿管中心（C 棟）
 {const m=G.Mod('d'),z=G.LZ1-.02,w=(a,b,y0,y1,t)=>m.w(t||'wall',b,z,a,z,y0,y1);w(-9,-6.5,.93,2.62);w(-9,-6.5,0,.93,'lgran');w(-9,-6.5,.8,.88,'granr');for(let i=0;i<11;i++){const a=-7.62+i*.1;m.w('pvc',a+.1,z-.03-(i%2)*.05,a,z-.03-((i+1)%2)*.05,.02,2.06)}for(const a of[-7.68,-6.52])m.box('frame',a,0,z-.1,a+.06,2.1,z);m.box('frame',-7.68,2.06,z-.1,-6.46,2.12,z);m.cyl('rail',[-6.62,1,z-.09],[-6.62,1.12,z-.09],.012,6);
  const zz=G.LZ1-.03;m.w('ofcw',-9.5,zz,-11.5,zz,1.02,2.0,{fit:1,em:16});m.box('alum',-11.55,.97,zz-.06,-9.45,1.02,zz);m.box('alum',-11.55,2,zz-.06,-9.45,2.05,zz);for(const a of[-11.55,-10.52,-9.5])m.box('alum',a,1.02,zz-.05,a+.05,2,zz);m.box('lgran',-11.6,.93,zz-.3,-9.4,.98,zz);m.dec('ofc',-10.5,2.28,zz,1.1,.28,'n');TX.M.ofcw=TX.T(TX.CV(256,128,(x,w,h)=>{x.fillStyle='#4a4632';x.fillRect(0,0,w,h);const g=x.createRadialGradient(170,60,4,170,60,150);g.addColorStop(0,'#8c8154');g.addColorStop(1,'#1c1a12');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<26;i++){x.fillStyle=`rgba(0,0,0,${.12+.2*(i%2)})`;x.fillRect(i*10,0,5,h)}}));TX.M.ofc=TX.T(TX.CV(440,112,(x,w,h)=>{x.fillStyle='#d9d6c8';x.fillRect(0,0,w,h);x.fillStyle='#22303a';x.font='700 58px "Noto Sans TC",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('宿舍管理中心',w/2,h/2)}));
  // 工讀生的弧形矮桌、椅子與檯燈
  const cx=-8.62,cz=-21.05,Rr=1.02,N=9;for(let i=0;i<N;i++){const a0=3.42+i*(2.58/N),a1=a0+2.58/N,P=(a,r)=>[cx+Math.cos(a)*r,cz+Math.sin(a)*r],o=P(a0,Rr),e=P(a1,Rr),o2=P(a0,Rr-.46),e2=P(a1,Rr-.46);m.w('wood',e[0],e[1],o[0],o[1],.04,.72);m.w('dwood',e[0],e[1],o[0],o[1],0,.05);const c=[(o[0]+e[0]+o2[0]+e2[0])/4,.735,(o[1]+e[1]+o2[1]+e2[1])/4];m.ob('lam',c,[(e[0]-o[0])*1.02,0,(e[1]-o[1])*1.02],[0,.035,0],[o[0]-o2[0],0,o[1]-o2[1]]);m.w('dwood',o2[0],o2[1],e2[0],e2[1],.04,.72)}
  m.dec('paper',-8.4,.756,-21.86,.21,.3,'s',{flat:1,cell:2});m.box('black',-8.98,.753,-21.9,-8.7,.775,-21.7);m.cyl('black',[-9.25,.75,-21.6],[-9.2,1.1,-21.66],.008,5);m.cyl('black',[-9.2,1.1,-21.66],[-9.05,1.13,-21.72],.03,6);m.box('red',-8.18,.753,-21.75,-8.02,.86,-21.66);
  S.ofc=mesh(m,'dyn',{flip:1});for(const[a,b]of[[-9.62,-21.3],[-9.2,-21.95],[-8.62,-22.1],[-8.05,-21.95],[-7.62,-21.3]])ofcS.push([a,b]);}
 // 水泥封門
 {const m=G.Mod('d');m.w('seal',-.1,-.62,-.1,.62,0,2.3,{fit:1});m.fl('spill',-.62,-.6,-.1,.6,.012,{fit:1,rotuv:1});S.cem=mesh(m,'dyn')}
 // 窗外夜景
 const cy=new THREE.CylinderGeometry(70,70,70,48,1,true),bm=new THREE.MeshBasicMaterial({map:TX.M.city,side:2,fog:false});bm.color.setScalar(.6);S.out=new THREE.Mesh(cy,bm);TX.M.city.wrapS=THREE.RepeatWrapping;TX.M.city.repeat.set(3,1.6);TX.M.city.offset.set(0,-.42);S.out.renderOrder=-5;Z.add(S.out);
 S.mom=E.mom(Z);tag(91,0,0,0,0);prog(1);ready=true}
let mirrored=null;
function setFlip(v){if(mirrored===v)return;mirrored=v;const sw=o=>{o.traverse(m=>{if(!m.isMesh||!m.geometry.attributes.uv||!m.userData.m||!(TX.NX[m.userData.m]||DEC.has(m.userData.m)))return;const u=m.geometry.attributes.uv,a=u.array;for(let i=0;i<a.length;i+=8){[a[i],a[i+2]]=[a[i+2],a[i]];[a[i+4],a[i+6]]=[a[i+6],a[i+4]]}u.needsUpdate=true})};if(v||swapped){for(const o of[S.sR,S.sL,S.std,S.one,S.room,S.roomF,...S.car,S.top,S.ten,S.disp,S.cem])sw(o);swapped=!swapped}}
let swapped=false;const DEC=new Set(['floorno','redsign','eblk','cop','hyd','descend','noclimb','cork','cork2','mbox','regsign','mgr','caradv','carsign','turnoff','proj','disp','remo','warn10','sroom','reader']);
// ---------- 狀態 ----------
const DIM={};let st={},T=0,sess=null;
const key0=()=>B+f;
function fl(n=f){const k=B+n;if(DIM[k])return DIM[k];let h=0;for(const c of k)h=(h*131+c.charCodeAt(0)*7919)%99991;const r=()=>(h=(h*16807+11)%2147483647)/2147483647;for(let i=0;i<4;i++)r();
 const o={hall:r()<.55,cR:r()<.45,cL:r()<.4,sR:true,sL:true,LR:false,LL:false,bk:r()<.12,sink:false,tub:false,squat:false,bN:false,bS:false,lobA:true,lobB:true,at:{}};if(n==1){o.hall=o.cR=true}o.lit=Array.from({length:16},()=>r()<.2?(r()<.6?1:2):0);const can=[1,2,4,6,9,10,12,13].filter(()=>r()<.45);o.open=can.slice(0,3);if(!o.open.length)o.open=[2];for(const i of o.open)o.lit[i]=0;o.room={};return DIM[k]=o}
const WH=[.92,1,.93],GR=[.12,1,.72],WM=[1,.8,.5],CO=[1,.95,.82],col=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
// 老燈管：滋滋 → 三秒後點亮；k 為個別性格
const hsh=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
function tubeOn(o,k,id,old){if(!o[k])return 0;const t0=o.at[k];if(t0==null)return old==2?flick(T,id):1;const t=T-t0,d=2.6+hsh(id*3.7)*.9;if(!old)return t<.05?.4:1;if(t<d){const q=hsh(Math.floor(T*17)+id*9);return q>.93?.22:.012+.02*q}if(t<d+.5)return hsh(Math.floor(T*21)+id)>.45?1:.1;return old==2?flick(T,id):1}
const flick=(t,id)=>{if(calm)return .7;const n=hsh(Math.floor(t*14)+id*31),b=Math.sin(t*.7+id*2)+Math.sin(t*1.9+id);return b>.75?(n>.5?1:.12):n>.985?.3:1};
function lights(){const o=fl(),L=(n,g,c,k)=>{const u=GI[n];if(!u)return;const s=LG[n][g];u.gi.value[g].setRGB(c[0]*k*s,c[1]*k*s,c[2]*k*s);u.ei.value[g].setRGB(c[0]*k,c[1]*k,c[2]*k)};for(const n in GI)if(GI[n])GI[n].ei.value[16].setRGB(1,1,1);
 const m=f==1?'one':'std',hall=tubeOn(o,'hall',1),bA=tubeOn(o,'bk',4,1),bB=tubeOn(o,'bk',5,2);L(m,0,WH,hall*1.15);L(m,1,GR,.34);L(m,2,WH,tubeOn(o,'cR',2)*.62);L(m,3,WH,tubeOn(o,'cL',3)*.62);L(m,7,CO,bA*1.3);L(m,8,CO,bB*1.3);L(m,9,WH,tubeOn(o,'sink',6)*.8);L(m,10,[.85,1,.93],.32);L(m,12,WM,tubeOn(o,'bS',9)*.8);
 if(f==1){L(m,5,CO,.95);L(m,6,CO,flick(T,41)*.95);L(m,11,[.72,.62,1],.75+.04*Math.sin(T*9));L(m,13,WH,tubeOn(o,'tub',7)*.8);L(m,15,WH,tubeOn(o,'squat',8)*.8)}
 else{L(m,5,CO,tubeOn(o,'LR',11,1)*1.5);L(m,6,CO,tubeOn(o,'LR',12,2)*1.5);L(m,14,CO,tubeOn(o,'LL',13,1)*1.5);L(m,15,CO,tubeOn(o,'LL',14,2)*1.5);L(m,11,WH,tubeOn(o,'tub',7)*.8);L(m,4,WH,tubeOn(o,'squat',8)*.8);L(m,13,WM,tubeOn(o,'bN',10)*.8)}
 L('stair',0,WM,.62*(o.sR?1:.03));L('shaft',0,WM,50);L('shaft',1,[.7,.8,1],110);L('shaft',2,WH,130*(fl().cR||fl().cL?1:.4));
 const r=curR&&curR.o;L('room',0,WH,r&&r.main?tubeOn(r,'main',21,1)*1.5:0);L('room',1,WM,r&&r.main?tubeOn(r,'main',22,1)*1.3:0);L('room',2,WH,r&&r.bath?.24:0);L('room',3,WH,.5*Math.max(fl()[curR&&curR.k<8?'cR':'cL']?1:.05,0));L('room',4,[.55,.7,1],.10);
 L('car',0,WH,(EV.dark||1)*.17);L('top',0,WM,.55*flick(T,77));L('top',1,[.5,.65,1],.12);L('ten',0,WH,1.05*(alm>.1?.55:1));L('ten',1,GR,.34);L('ten',2,[1,.98,.86],.42);L('ten',3,[1,.06,.04],alm*(calm?.5:.5+.5*Math.sin(T*7))*1.1);
 const dy=(a,b)=>{const u=GI.dyn;if(!u)return;for(const M of mats.values())if(M.uniforms.gi===u.gi)M.uniforms.flat0.value=a};dy(.0)}
const setFlat=(g,v)=>g.traverse(m=>{if(m.isMesh){m.onBeforeRender=()=>{m.material.uniforms.flat0.value=v;m.material.uniformsNeedUpdate=true}}});
// ---------- 聲音 ----------
let rev=null,buz=null,mot=null;
function snd(){if(!on()||rev)return;const c=au().c,ir=c.createBuffer(2,c.sampleRate*1.3,c.sampleRate);for(let k=0;k<2;k++){const z=ir.getChannelData(k);for(let i=0;i<z.length;i++)z[i]=(Math.random()*2-1)*Math.pow(1-i/z.length,3.2)}rev=c.createConvolver();rev.buffer=ir;const w=c.createGain();w.gain.value=.5;rev.connect(w).connect(c.destination);
 const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(Math.sin(i/c.sampleRate*Math.PI*240)>.55?1:.12);
 const loop=(f,q,saw,sv)=>{const g=c.createGain();g.gain.value=0;const n=c.createBufferSource();n.buffer=nb;n.loop=true;const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;n.connect(b).connect(g);n.start();for(const h of saw){const o=c.createOscillator(),a=c.createGain();o.type='sawtooth';o.frequency.value=h;a.gain.value=sv;o.connect(a).connect(g);o.start()}g.connect(c.destination);g.connect(rev);return{g,b}};buz=loop(3400,1.1,[120,240.6],.05);mot=loop(180,.8,[58,87.4],.09)}
const SN=(d,fr,q,v,o={})=>{if(!on())return;snd();const c=au().c,t=c.currentTime+(o.at||0),n=c.createBufferSource(),b=c.createBuffer(1,Math.max(1,c.sampleRate*d|0),c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;n.buffer=b;const l=c.createBiquadFilter(),g=c.createGain();l.type=o.type||'bandpass';l.frequency.setValueAtTime(fr,t);if(o.to)l.frequency.exponentialRampToValueAtTime(o.to,t+d);l.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.006));g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(l).connect(g);g.connect(c.destination);if(rev&&!o.dry)g.connect(rev);n.start(t)};
const OS=(fr,d,v,o={})=>{if(!on())return;snd();const c=au().c,t=c.currentTime+(o.at||0),s=c.createOscillator(),g=c.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(fr,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);g.connect(c.destination);if(rev)g.connect(rev);s.start(t);s.stop(t+d+.05)};
const Y={step:(v=1)=>{SN(.09,rn(900,1300),1.4,.1*v);SN(.13,rn(170,230),1.3,.2*v)},sw:()=>{SN(.03,2600,3,.4);OS(190,.05,.12)},door:()=>{for(let i=0;i<7;i++)OS(rn(300,520),.16,.016,{type:'sawtooth',at:i*.13,to:rn(260,620)});SN(.1,260,2,.35,{at:.9})},bar:()=>{SN(.06,900,3,.5);SN(.12,240,2,.4,{at:.05});for(let i=0;i<4;i++)OS(rn(180,300),.2,.02,{type:'sawtooth',at:.15+i*.15,to:rn(150,330)})},latch:()=>{SN(.03,2100,3,.28);SN(.05,700,3,.3,{at:.07})},shut:()=>{SN(.14,210,1.3,.5);SN(.03,1900,3,.25,{at:.05})},
 // 門軸：黏滑摩擦的脈衝串，經三個共振峰；c 為假時只有輕微風聲
 swing:(c,d=2)=>{SN(d,300,.6,.035,{a:.4,to:220});if(!c||!on())return;snd();const C=au().c,sr=C.sampleRate,n=sr*d|0,b=C.createBuffer(1,n,sr),x=b.getChannelData(0),f0=rn(24,46),g0=rn(.35,.6);let ph=0,am=1;for(let i=0;i<n;i++){const t=i/n,fr=f0*(1+.55*Math.sin(t*rn(5.9,6.1)+f0)+.35*Math.sin(t*17+g0*9))*(t<.12?.6:1);ph+=fr/sr;if(ph>1){ph-=1;am=rn(.35,1);const env=Math.sin(Math.PI*Math.min(1,t*1.04))*(Math.sin(t*9+g0*20)>-.75?1:.08);const w=am*env;for(let k=0;k<26&&i+k<n;k++)x[i+k]+=w*(1-k/26)*(k%2?-1:1)}}
  const s=C.createBufferSource();s.buffer=b;const o=C.createGain();o.gain.value=.5;const f1=rn(430,720);for(const[m,q,v]of[[1,17,1],[1.94,20,.7],[3.2,16,.4],[5.1,12,.16]]){const F=C.createBiquadFilter(),G2=C.createGain(),t=C.currentTime;F.type='bandpass';F.Q.value=q;F.frequency.setValueAtTime(f1*m*.88,t);F.frequency.linearRampToValueAtTime(f1*m*1.14,t+d*.6);F.frequency.linearRampToValueAtTime(f1*m*.98,t+d);G2.gain.value=v;s.connect(F).connect(G2).connect(o)}o.connect(C.destination);if(rev)o.connect(rev);s.start()},
 slam:()=>{SN(.25,130,1.2,.8);OS(62,.4,.3,{to:40})},scr:()=>{for(let i=0;i<5;i++)OS(rn(700,1100),.13,.014,{type:'sawtooth',at:i*.1,to:rn(600,1300)});SN(.05,1600,3,.2,{at:.5})},ding:()=>{OS(1318,1.1,.12);OS(1046,1.4,.1,{at:.22})},roll:(d=2)=>{SN(d,420,.8,.13,{a:.3,to:300});SN(d,1700,2,.03,{a:.2})},btn:()=>{SN(.02,2200,4,.3);OS(880,.07,.05)},lock:()=>{for(let i=0;i<3;i++)SN(.05,700,4,.4,{at:i*.13})},
 // 電梯卡門：金屬刮磨＋撞擊＋馬達空轉
 grind:(d=2.2,v=1)=>{for(let i=0;i<d*9;i++){const t=i*.11+rn(-.03,.03);OS(rn(180,620),rn(.12,.3),.05*v,{type:'sawtooth',at:Math.max(0,t),to:rn(120,900)});SN(rn(.08,.22),rn(700,2600),rn(2,9),.3*v,{at:Math.max(0,t)})}OS(74,d,.2*v,{type:'square',a:.05,to:52});SN(.3,120,1,.9*v);SN(.35,150,1.4,.8*v,{at:d-.2})},
 scrape:()=>{SN(1.5,1500,5,.22,{a:.2,to:2400});for(let i=0;i<8;i++)OS(rn(400,800),.18,.02,{type:'sawtooth',at:i*.17,to:rn(300,900)})}};
const zoneSound=()=>{if(!buz||!on())return;const o=fl(),c=au().c.currentTime,near=(x,z)=>1/(1+Math.pow(Math.hypot(me.x-x,me.z-z)/2.6,2));let v=0;const a=(k,x,z,g)=>{if(!o[k])return;const t=o.at[k]!=null?T-o.at[k]:99;v+=near(x,z)*(t<3.4?1.25:.3)*g};if(f>1){a('LR',2.4,-10,1);a('LL',-2.4,-10,1)}a('bk',0,12.9,1);if(curR&&curR.o.main&&inR())v+=(T-curR.o.at.main<3.2?.9:.16);if(mode=='car')v=0;buz.g.gain.setTargetAtTime(Math.min(.34,v*.26),c,.05);const e=EV.car&&EV.car.v?1:0;mot.g.gain.setTargetAtTime(e*(mode=='car'?.32:.05)+(EV.jam>0?.12:0),c,.15)};
// ---------- 電梯 ----------
const EL=[{x:-1.2,n:0,p:1,d:0,s:'idle',v:0,dy:0,t:0},{x:1.2,n:1,p:4,d:0,s:'idle',v:0,dy:0,t:0}],EV={dark:1,jam:0,car:null,force:null};let mode='walk',lit=new Set(),trips=0,lastEv=0;
function call(){if(EL.some(e=>e.s!='idle'&&e.g==f&&e.s!='shut'))return;let e=EL.filter(e=>Math.round(e.p)==f&&e.s=='idle')[0]||EL.slice().sort((a,b)=>Math.abs(a.p-f)-Math.abs(b.p-f)).find(e=>e.s=='idle'||e.s=='hold');Y.btn();if(!e)return;if(Math.round(e.p)==f){opening(e)}else{e.g=f;e.s='move';e.v=0;e.dy=0}}
function opening(e){e.s='open';e.t=0;e.r=0;const inside=mode=='car'&&EV.car==e;let ev=null;if(inside){trips++;const bad=trips-lastEv;if(EV.force)ev=EV.force;else if(f==1&&e.from>1&&(rn(0,1)<.3||bad>4))ev='jam';else if(rn(0,1)<.17||bad>5)ev='mis';EV.force=null}e.ev=ev;if(ev)lastEv=trips;e.dy=ev=='mis'?(rn(0,1)<.5?-.2:.17):0;Y.ding();setTimeout(()=>ev=='mis'?(Y.scrape(),Y.roll(2)):Y.roll(1.9),500);if(ev=='mis')setTimeout(()=>note('mis'),1600)}
function press(n){if(mode!='car')return;const e=EV.car;if(n=='open'){Y.btn();if(e.s=='jam')Y.grind(.9,.7);else if(e.s=='shut'||e.s=='idle')opening(e);else if(e.s=='hold')e.t=0;return}if(n=='close'){Y.btn();if(e.s=='hold'){e.s='shut';e.t=0;Y.roll(1.8)}return}Y.btn();if(e.s=='jam'){$('eMsg').textContent='沒有反應。';return}if(n==f&&e.s!='move'){if(e.s=='idle')opening(e);return}lit.add(n);redraw();$('eMsg').textContent='';e.g=n;if(e.s=='hold'||e.s=='idle'){if(e.d>0){e.s='shut';e.t=0;Y.roll(1.8)}else go(e)}}
function go(e){if(e.g==null||e.g==Math.round(e.p)){e.s='idle';return}e.s='move';e.v=0;e.from=Math.round(e.p);e.dy=0}
let shown='';function redraw(){const e=EV.car;if(e)TX.cop(Math.round(e.p),e.s=='move'?Math.sign(e.g-e.p):0,lit);for(const q of EL)TX.edisp(q.n,String(Math.round(q.p)),q.s=='move'?Math.sign(q.g-q.p):0);if(!$('ep').hidden)epUI()}
function elev(dt){for(const e of EL){e.t+=dt;const ins=EV.car==e;if(e.s=='open'){const sp=e.ev=='mis'?.36:.55;if(e.t>.5)e.d=Math.min(1,e.d+dt*sp);if(e.ev=='jam'&&e.d>.45){e.s='jam';e.t=0;e.n2=0;EV.jam=1;Y.grind(2.4,1);note('jam')}else if(e.d>=1){e.s='hold';e.t=0}}
  else if(e.s=='jam'){const k=e.t;e.d=.45+(k<2.4?Math.sin(k*41)*.02:0)+(k>5&&k<6.4?Math.sin((k-5)*36)*.035:0)+(k>9.4&&k<10.6?Math.sin((k-9.4)*30)*.045:0);EV.dark=k<2.6?(hsh(Math.floor(T*16))>.4?1:.15):k<11?(hsh(Math.floor(T*9))>.12?.55:.1):1;if(k>5&&e.n2<1){e.n2=1;Y.grind(1.4,.8)}if(k>9.4&&e.n2<2){e.n2=2;Y.grind(1.2,.9)}if(k>13){e.s='open';e.ev=null;e.t=.6;EV.jam=0;EV.dark=1;Y.roll(1.6)}}
  else if(e.s=='hold'){const dx=Math.abs(me.x-e.x)<.62&&me.z>4.25&&me.z<4.98;if(e.t>(ins&&e.g!=null&&e.g!=f?1.2:6)&&!dx){e.s='shut';e.t=0;if(Math.round(e.p)==f)Y.roll(1.8)}}
  else if(e.s=='shut'){const dx=Math.abs(me.x-e.x)<.6&&me.z>4.3&&me.z<4.95&&Math.round(e.p)==f;if(dx){e.s='open';e.t=.6;e.ev=null}else{e.d=Math.max(0,e.d-dt*.55);if(e.d==0){if(e.g!=null&&e.g!=Math.round(e.p))go(e);else{e.s='idle';e.g=null}}}}
  else if(e.s=='move'){const D=e.g-e.p,a=Math.abs(D),q=Math.min(.95,Math.max(.12,a*1.15));e.v+=(q-e.v)*Math.min(1,dt*1.6);const o=Math.round(e.p);e.p+=Math.sign(D)*Math.min(a,e.v*dt);if(Math.round(e.p)!=o)redraw();if(a<.004){e.p=e.g;e.v=0;const tgt=e.g;e.g=null;lit.delete(tgt);if(ins){setF(tgt);opening(e)}else if(tgt==f)opening(e);else e.s='idle';redraw()}}
  if(e.s=='idle'&&!ins&&!calm&&rn(0,1)<dt*.012){e.g=1+Math.floor(rn(0,8.99));if(e.g!=Math.round(e.p)&&e.g!=f)go(e);else e.g=null}
  const vis=Math.round(e.p)==f||ins,h=e.d*.46,i=e.n;/* tag：右 44/45，左 46/47 */const tb=e.x>0?44:46;const k0=tb,k1=tb+1,on2=Math.round(e.p)==f&&e.s!='move';tag(k0,0,0,0,1,(e.x>0?-1:1)*(on2?h:0));tag(k1,0,0,0,1,(e.x>0?1:-1)*(on2?h:0));
  const c=S.car[i],sh=ins&&!calm?(e.s=='move'?.004*Math.sin(T*31):e.s=='jam'&&e.t<2.4?.02*Math.sin(T*47):0):0;c.visible=ins||vis&&e.d>.01;c.position.set(e.x+sh,e.dy+sh*.5,4.52);S.cd[i].forEach((g,j)=>{g.visible=c.visible;g.position.set(e.x+(j?.002+h:-.477-h)+sh,e.dy,4.52+.14)})}}
// ---------- 樓層切換 ----------
function setF(n){f=n;TX.floor(B,Math.min(f,11),{flip});const o=fl(),x=TX.D.dglow.x;for(let i=0;i<16;i++){x.fillStyle=['#0c0c0b','#a8854f','#8d8f80'][o.lit[i]];x.fillRect(i,0,1,1)}TX.M.dglow.needsUpdate=true;if(curR)closeR(true);for(let i=0;i<16;i++)tag(i,0,0,0);for(let i=50;i<54;i++)bdoor[i]=0;for(let i=0;i<10;i++)tag(20+i,0,0,0,i+1==f?0:1);cemK=null;if(B=='E'&&f==sess.cemF){cemK=sess.cemR}cemOn=false}
const hng=(hx,hz,a,x,z)=>{const s=Math.sin(a),c=Math.cos(a),dx=x-hx,dz=z-hz;return[hx+c*dx+s*dz,hz-s*dx+c*dz]},crk=n=>hsh(n*3.7+B.charCodeAt(0)*5.1)<.45;
const sdo={40:{o:0,t:0},41:{o:0,t:0}};function fire(tg){const d=sdo[tg];if(f==11&&tg==41){Y.lock();say('推不開。');return}d.o=d.o?0:1;d.t=T;if(d.o){Y.bar();Y.swing(crk(tg+f*7),2)}else if(crk(tg+f*7))Y.swing(1,1.3)}
let cemK=null,cemOn=false;const bdoor={},sd={40:0,41:0};
// 寢室
let curR=null;const inR=()=>curR&&Math.abs(me.x)>G.CO+.1&&Math.abs(me.z-G.T[curR.i])<2.02&&f==curR.f;
function openR(k){const i=k%8,o=fl();if(curR&&curR.k!=k)closeR(true);if(!curR){const s=k<8?1:-1,sz=i%2?-1:1;const fp=(s*sz<0)!=!!flip;curR={k,i,s,sz,f,a:0,op:1,o:o.room[k]||(o.room[k]={main:false,bath:false,at:{},w:0}),g:fp?S.roomF:S.room};const g=curR.g;g.position.set(s*G.CO,0,G.T[i]);g.scale.set(s,1,sz);curR.sg=segs.room.map(q=>[s*(G.CO+q[0]),G.T[i]+sz*q[1],s*(G.CO+q[2]),G.T[i]+sz*q[3]])}curR.op=1;Y.latch();Y.swing(crk(k+f*17),2.3);if(mom.on){mom.inR=true;setTimeout(Y.scr,1500)}}
function closeR(q){if(!curR)return;if(q){curR.g.visible=false;S.ward.forEach(w=>w.visible=false);tag(curR.k,0,0,0);curR=null}else if(curR.op){curR.op=0;if(crk(curR.k+f*17))Y.swing(1,1.5)}}
// ---------- 夜巡紀錄 ----------
const REC=[['cem','水泥房','六樓和七樓的說法都有：有一間寢室請法師處理沒有用，最後灌滿水泥封起來。','匿名訪談表示是虛構的。你剛剛看到的，也只在眼角出現過一次。'],['ward','衣櫃裡的隔板','衣櫃中間多了一層隔板。傳說以前沒有，是出事之後才全部加裝的。','匿名訪談表示那件事是虛構的。隔板真正的由來，目前沒有查到。'],['mom','走廊上的白衣媽媽','她穿白衣、留黑色長直髮，據說失去過孩子。她跟在要回房間的人背後，趁開門時溜進去。','匿名訪談口述，未收錄於逐字稿，沒有找到其他來源。'],['jam','電梯卡住了','下到一樓，門開到一半，發出很大的摩擦聲，然後就不動了。過一兩分鐘又恢復正常。','組員的親身經驗。'],['mis','電梯沒有對齊','電梯停下來的高度跟地面不一樣，門打開時還有刮擦聲。','學生訪談。'],['tube','三秒後才亮的燈','交誼廳和後側走廊的老燈管，按下去先滋滋作響，大概三秒才亮，有幾支會閃，有幾支不會亮。','組員的親身經驗。'],['alarm','請快離開警戒區域','靠近十樓那扇大鐵門，廣播會不停重複同一句話。','宿舍人員說各棟高樓層都裝了感應裝置，是為了學生安全。當初為什麼要裝，他沒有明說。'],['door','打不開的木門','後側走廊有一扇紅棕色的木門，住在這裡的人說從來沒注意過它。','不知道裡面是什麼。'],['chair','十一樓的椅子','聽說十一樓只有一個小房間，裡面放著一張木頭課桌椅的椅子。','聽說。帶路的人自己也沒有上去過。'],['swap','女宿改成男宿','傳說 E 棟原本是女宿，學校為了改善風水、增加陽氣，才改成男宿。','匿名訪談表示不是這樣：多年前校方高層決議輪調，把男女宿對調，原因不明。']];
let got=new Set();try{got=new Set(JSON.parse(localStorage.getItem('ccu-dorm')||'[]'))}catch(e){}
function note(id,quiet){if(B!='E'&&!['jam','mis','tube','ward','door'].includes(id)||got.has(id))return;got.add(id);try{localStorage.setItem('ccu-dorm',JSON.stringify([...got]))}catch(e){}upd();if(!quiet){const e=$('dToast');e.textContent='寫進夜巡紀錄：'+REC.find(r=>r[0]==id)[1];e.hidden=false;clearTimeout(note.t);note.t=setTimeout(()=>e.hidden=true,3600)}}
const upd=()=>{$('wLog').textContent=`紀錄 ${got.size}/${REC.length}`};
function log(){E.unlock();$('dLog').hidden=false;$('dList').innerHTML='';for(const[id,t,a,b]of REC){const d=document.createElement('article'),h=got.has(id);d.className=h?'':'no';const H=document.createElement('h3');H.textContent=h?t:'還沒遇到';d.append(H);if(h){const p=document.createElement('p');p.textContent=a;const q=document.createElement('p');q.className='q';q.textContent=b;d.append(p,q)}$('dList').append(d)}$('dX').focus({preventScroll:true});$('dLog').scrollTop=0}
const say=(s,ms=3800)=>{const e=$('cap');e.textContent=s;e.style.animation='none';void e.offsetWidth;e.style.animation='';clearTimeout(say.t);say.t=setTimeout(()=>{if(e.textContent==s)e.textContent=''},ms)};
// ---------- 互動 ----------
const tgl=(k,o=fl(),old)=>{o[k]=!o[k];o.at[k]=o[k]?T:null;Y.sw();if(old&&o[k])setTimeout(()=>o[k]&&note('tube'),4200)};
function acts(){const L=[],a=(x,y,z,t,fn,r=1.5,s='',R=.11)=>L.push({x,y,z,t,fn,r:Math.max(r,1.45),s,R}),o=fl(),ax=Math.abs(me.x);
 if(mode=='car'){const e=EV.car;for(const s of[-1,1]){const px=e.x+s*.63,y=e.dy;if(E.touch())a(px,1.3+y,4.78,'按樓層',()=>panel(1),1.6,'電梯',.42);else{const b=(X,Y,t,k)=>a(px+(X/192-.5)*.18*(flip?-1:1),y+2-Y/1450*1.36,4.786,t,()=>press(k),1.7,'電梯',.05);for(let i=0;i<10;i++)b(i%2?132:60,1010-Math.floor(i/2)*110,`按 ${i+1} 樓`,i+1);b(60,1290,'按開門','open');b(132,1290,'按關門','close')}}return L}
 if(Math.abs(me.y)<1.2&&f<11&&ax<G.CW&&me.z>ST.z0)for(const s of[1,-1])a(s*G.CW,1.12,ST.z0+.32,o.sR?'關燈':'開燈',()=>{o.sR=!o.sR;Y.sw()},1.4,'樓梯');
 if(f>1&&Math.abs(me.y)<.6&&ax<G.CW&&me.z>2.4)for(const s of[1,-1]){const tg=s>0?40:41,h=hng(s*3.86,ST.z0+.04,s*sg(sd[tg],0,1)*1.62,s*3.02,ST.z0+.04);a(h[0],1.03,h[1],sdo[tg].o?'關上':me.z<ST.z0+.04?'推開':'推開',()=>fire(tg),1.5,'防火門',.32)}
 if(f==11){a(3.55,.55,3.35,'看看椅子',()=>{say('只有一張木椅，擦得很乾淨。');note('chair');if(sess.goal==0){sess.goal=1}},1.9,'十一樓',.36);return L}
 if(f==10){if(me.z<ST.z0+.05){a(0,1.14,4.47,'叫電梯',call,1.6,'電梯',.13);for(const j of[-1,1])a(4.58,1.02,3.9+j*.46,'推推看',()=>{Y.lock();say('推不動。')},1.6,'大鐵門',.55);a(-4.645,1.16,2.98,'感應學生證',()=>{OS(1900,.09,.1,{type:'square'});OS(1900,.09,.1,{type:'square',at:.16});say('感應器響了兩聲，門沒有開。',3000)},1.7,'自習室',.17)}return L}
 const st2=Math.abs(me.x)>ST.x0&&Math.abs(me.x)<ST.x1&&me.z>ST.z0+.05&&me.z<ST.z3;if(st2)return L;
 if(ax<2.35)a(0,1.14,4.47,'叫電梯',call,1.6,'電梯',.13);
 for(const s of[1,-1]){const c=s>0?'cR':'cL',k0=s>0?0:8;if(f>1){if(ax>G.CW)a(s*G.CW,1.12,5.62,o[c]?'關燈':'開燈',()=>tgl(c),1.5,'走廊')}else a(s*(G.CW+.35),1.15,1.55,o[c]?'關燈':'開燈',()=>tgl(c),1.3,'走廊');
  for(const e of f>1?[-1,1]:[1]){const b=e<0?'bN':'bS',tg=(e<0?50:51)+(s<0?2:0);if(ax>G.CW)a(s*(G.CO-.15),1.15,16*e,o[b]?'關燈':'開燈',()=>tgl(b),1,'陽台');const h=hng(s*5.9,16*e,(bdoor['v'+tg]||0)*1.45*s*e,s*5.12,16*e);if(ax>G.CW)a(h[0],1.05,h[1],bdoor[tg]?'關上':'推開',()=>{bdoor[tg]=bdoor[tg]?0:1;Y.swing(crk(tg+f*5),1.7)},1.5,'玻璃門',.2)}
  for(let i=0;i<8;i++){const k=k0+i,z=G.RD(i),nm=`${'ABCDE'.indexOf(B)+1}${f}${String(k+1).padStart(2,'0')}`;if(Math.abs(me.z-z)>2.2||Math.abs(me.x)>G.CO+1.2)continue;const op=o.open.includes(k);const isR=curR&&curR.k==k,h=hng(s*(G.CO+.09),z+(i%2?1:-1)*.46,isR?s*(i%2?-1:1)*sg(curR.a,0,1)*1.42:0,s*(G.CO+.05),z+(i%2?-.38:.38));if(isR||!inR())a(h[0],1.0,h[1],isR&&curR.op?'關門':op?'開門':'敲門',()=>{if(op){curR&&curR.k==k&&curR.op?closeR():openR(k)}else{X.knock?SNk():0;say(o.lit[k]?'裡面有燈，但沒有人應門。':'沒有人應門。',2600)}},1.25,nm)}
  if(me.z>10.2&&ax<G.CW){if(me.z>12.1)a(s*4.57,1.15,12.1,o.sink?'關燈':'開燈',()=>tgl('sink'),1.5,'洗手台');if(ax>3.3){a(s*3.3,1.25,11.17,o.tub?'關燈':'開燈',()=>tgl('tub'),1.4,'浴缸間');a(s*3.3,1.25,12.03,o.squat?'關燈':'開燈',()=>tgl('squat'),1.4,'廁所')}}
  if(f>1){const h=s>0?'LR':'LL';if(ax<G.CW&&me.z<-6.9)a(s*G.CW,1.1,s>0?-9.15:-8.92,o[h]?'關燈':'開燈',()=>tgl(h,o,1),1.4,'交誼廳'+(s>0?'右半':'左半').replace(/./,c=>flip?(c=='右'?'左':'右'):c))}}
 if(me.z>12){a(.32,1.15,12,o.bk?'關燈':'開燈',()=>tgl('bk',o,1),1.5,'後側走廊');a(.96,1.0,12,'轉門把',()=>{Y.lock();say('打不開。');note('door')},1.5,'木門',.34)}
 if(f==1){a(G.LX0,1.2,-25.1,'走出宿舍',()=>exit(),2,'大門',.8);if(B=='E')a(-6.4,1,-23.3,'翻翻登記簿',()=>{say('夾著一張舊住宿單，棟別欄寫著「女宿」。',5200);note('swap')},1.8,'櫃台',.3);if(B=='C'){a(-10.5,1.4,-20.7,'敲敲窗口',()=>{SNk();say('簾子後面亮著小燈，沒有人出來。')},1.9,'宿管中心',.7);a(-7.1,1.1,-20.7,'拉拉門',()=>{Y.lock();say('塑膠拉門從裡面扣住了。')},1.5,'宿管中心',.45)}a(LXm(),1.2,-21.7,'看看鏡子',()=>say(mom.on?'背後……好像有人。':'只有你，還有你身後的大廳。'),2,'穿衣鏡',.5)}
 if(inR()){const r=curR.o,W=(d,z)=>[curR.s*(G.CO+d),G.T[curR.i]+curR.sz*z];let q=W(2.95,-.42);a(q[0],1.1,q[1],r.main?'關燈':'開燈',()=>tgl('main',r),1.8,'寢室');q=W(.17,-.02);a(q[0],1.15,q[1],r.bath?'關燈':'開燈',()=>tgl('bath',r),1.5,'浴廁');q=W(1.23,1.32);a(q[0],1.1,q[1],r.wo?'關上衣櫃':'打開衣櫃',()=>{r.wo=!r.wo;Y.swing(1,.9);if(r.wo){setTimeout(()=>say('空的。中間隔著一層板子。'),900);note('ward')}},1.5,'衣櫃',.24);q=W(4.1,-1.45);a(q[0],.6,q[1],'躺下來',()=>lie(),1.8,'床',.5)}
 return L}
const LXm=()=>G.LX1-.6,SNk=()=>{for(let i=0;i<3;i++){SN(.09,190,3,.55,{at:i*.3});OS(96,.12,.25,{at:i*.3})}};
let near=null,nearL='';
const aim=new V();function pick(){const L=acts(),p=wc.position,T0=E.touch()?1.8:1;wc.getWorldDirection(aim);let b=null,bd=1;for(const q of L){const dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z;if(Math.hypot(dx,dz)>q.r)continue;const t=dx*aim.x+dy*aim.y+dz*aim.z;if(t<=0)continue;const d=Math.hypot(dx-aim.x*t,dy-aim.y*t,dz-aim.z*t)/(Math.max(q.R,.05*t)*T0);if(d<bd){bd=d;b=q}}const l=b?b.s+b.t:'';near=b;if(l!=nearL){nearL=l;E.show(b&&b.s,b&&b.t)}}
const act=()=>{if(bed){if(bed.ask&&!bed.turn){bed.turn=T}return}if(near&&mode)near.fn()};
// 電梯按鈕面板
function epUI(){const e=EV.car;if(!e)return;$('eNum').textContent=Math.round(e.p);$('eDir').textContent=e.s=='move'?(e.g>e.p?'▲':'▼'):'';for(const b of $('eBtn').children)b.classList.toggle('lit',lit.has(+b.dataset.n))}
function panel(v){if(v)E.unlock();$('ep').hidden=!v;if(v){$('eMsg').textContent='';epUI();$('eBtn').lastChild.focus()}}
// ---------- 白衣媽媽 ----------
const mom={on:false,x:0,z:0,trail:[],inR:false,t:0,seen:0};let bed=null;
function stalk(dt,mv){if(B!='E'||f<2||f>9){mom.on=false;return}if(!mom.on){mom.t+=mv>.1&&Math.abs(me.x)>4.6&&!inR()?dt:0;if(mom.t>sess.momT){mom.on=true;mom.t=0;mom.trail=[]}}
 const tr=mom.trail;if(!tr.length||Math.hypot(me.x-tr[tr.length-1][0],me.z-tr[tr.length-1][1])>.12)tr.push([me.x,me.z]);let d=0,i=tr.length-1;for(;i>0&&d<1.55;i--)d+=Math.hypot(tr[i][0]-tr[i-1][0],tr[i][1]-tr[i-1][1]);if(tr[i]){mom.x=tr[i][0];mom.z=tr[i][1]}if(tr.length>80)tr.shift()}
function lie(){const r=curR.o;if(r.main||r.bath){say('先把燈關掉吧。');return}closeR();const s=curR.s,sz=curR.sz;bed={t:T,x:s*(G.CO+3.42),z:G.T[curR.i]+sz*-1.47,ax:s*(G.CO+3.55),az:G.T[curR.i]+sz*-.62,sz,s,wake:[s*5.2,G.RD(curR.i)],st:0};E.show();nearL='';say('你躺下來，閉上眼睛。',4200);Y.step(.4)}
function bedF(){const b=bed,t=T-b.t,has=B=='E';const turn=b.turn?sg(T-b.turn,0,1.5):0,L=t<2?sg(t,0,2):1;wc.position.set(mx(me.x,b.x,L),mx(1.6,.72,L),mx(me.z,b.z,L));const ty=mx(2.6,.86,turn),tx=mx(b.x+b.s*.7,b.ax,turn),tz=mx(b.z+b.sz*.05,b.az,turn);wc.up.set(0,1,0);wc.lookAt(tx,ty,tz);wc.rotateZ((calm?0:.16)*b.sz*(1-turn*.4));U.fa.value=Math.max(0,t<4?sg(t,1.6,3.2)*.75:.75-sg(t,4,6)*.72);
 const m=S.mom;m.visible=false;if(has&&t>4){m.visible=true;m.position.set(b.ax,.02,b.az);m.scale.set(.9,1.12,1);m.material=m.userData.crouch;m.material.opacity=sg(t,4,8);m.material.color.setScalar(.12+.42*turn)}
 if(t>5&&b.st<1){b.st=1;SN(2.2,620,1.2,.16,{a:.9,to:380,dry:1});}if(t>7.2&&b.st<2){b.st=2;b.ask=1;E.show(has?'床邊有呼吸聲':'睡不著',has?'轉頭看':'起來')}
 if(b.turn){const q=T-b.turn;E.show();if(!has){if(q>.8)wake('');return}if(q>2&&b.st<3){b.st=3;note('mom',1);if(E.scare()){X.hit();SN(1.5,900,.8,.6,{to:500});X.say('把我的孩子還來！',1.25,1.15,1);say('「把我的孩子還來！」',2600)}else{X.say('把我的孩子還來',1.1,.6,.4);say('「把我的孩子……還來。」',2800)}}if(q>2&&E.scare()){m.material=m.userData.face;m.material.opacity=1;m.material.color.setScalar(.55);const k=sg(q,2,2.35),d=new V();wc.updateMatrixWorld();wc.getWorldDirection(d);m.position.copy(wc.position).addScaledVector(d,mx(1.1,.52,k));m.position.y-=.42;m.scale.set(.9,.9,1);if(!calm){wc.position.x+=rn(-.012,.012);wc.position.y+=rn(-.012,.012)}}if(q>3.1)U.fa.value=sg(q,3.1,3.8);if(q>5)wake('你在走廊上醒來。門，是關著的。')}}
function wake(s){const b=bed;bed=null;S.mom.visible=false;me.x=b.wake[0];me.z=b.wake[1];me.y=0;me.yaw=b.s>0?-1.57:1.57;me.pit=0;closeR(true);mom.on=false;mom.t=-40;mom.inR=false;nearL='';U.fa.value=1;if(s)say(s,5200)}
// ---------- 移動與碰撞 ----------
const R0=.2;function push(L){for(const s of L){const dx=s[2]-s[0],dz=s[3]-s[1],l=dx*dx+dz*dz||1e-9,t=cl(((me.x-s[0])*dx+(me.z-s[1])*dz)/l),px=s[0]+dx*t,pz=s[1]+dz*t,ex=me.x-px,ez=me.z-pz,d=Math.hypot(ex,ez);if(d<R0&&d>1e-6){me.x=px+ex/d*R0;me.z=pz+ez/d*R0}}}
const box=(x0,z0,x1,z1)=>[[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]];
function solid(){if(mode=='car'){const e=EV.car,L=segs.car.map(q=>[e.x+q[0],4.52+q[1],e.x+q[2],4.52+q[3]]);if(e.d<.93)L.push([e.x-.5,4.62,e.x+.5,4.62]);return L}
 const L=[],s=me.x>0?1:-1,inS=me.z>ST.z0-.25&&me.z<10.3&&Math.abs(me.x)>2.2&&Math.abs(me.x)<4.85;L.push(...(s>0?segs.st:segs.stL));if(f<10)L.push(...(f==1?segs.one:segs.std));if(f==10)L.push(...segs.ten);if(f==11)L.push(...(s>0?segs.top:[]));if(f==1&&B=='C'&&me.z<-20)for(let i=0;i<4;i++)L.push([...ofcS[i],...ofcS[i+1]]);
 const tg=s>0?40:41;if(f>1&&sd[tg]<.6)L.push([s*2.76,ST.z0,s*3.86,ST.z0]);if(f==11&&s<0)L.push([-3.86,ST.z0,-2.76,ST.z0]);
 L.push([s*ST.xm,ST.z1-.1,s*ST.xm,ST.z2+.1]);if(f==11)L.push([s*ST.x0,ST.z1,s*ST.xm,ST.z1]);if(f==1&&me.y<-.8)L.push([s*ST.x0,ST.z2+.05,s*ST.xm,ST.z2+.05]);
 for(const e of EL)if(!(Math.round(e.p)==f&&e.d>.93&&e.s!='move'))L.push([e.x-.5,4.55,e.x+.5,4.55]);else L.push([e.x-.475,4.5,e.x-.475,4.9],[e.x+.475,4.5,e.x+.475,4.9]);
 for(const q of[1,-1])for(const[e,t]of[[-1,50],[1,51]]){const T1=t+(q<0?2:0);if((bdoor['v'+T1]||0)<.6&&!(f==1&&e<0))L.push([q*5.02,16*e,q*5.9,16*e])}
 if(curR){if(curR.a<.7){const z=G.RD(curR.i);L.push([curR.s*G.CO,z-.46,curR.s*G.CO,z+.46])}L.push(...curR.sg)}return L}
function ground(){if(mode=='car')return EV.car.dy;const ax=Math.abs(me.x);if(ax>ST.x0-.02&&ax<ST.x1+.02&&me.z>ST.z1-.02&&me.z<ST.z3+.1){const h=FH/2;if(me.z>ST.z2)return me.y>=0?h:-h;const t=cl((me.z-ST.z1)/(ST.z2-ST.z1));if(ax<ST.xm){const a=t*h,b=-FH+t*h;return Math.abs(me.y-a)<Math.abs(me.y-b)?a:b}const a=-t*h,b=FH-t*h;return Math.abs(me.y-a)<Math.abs(me.y-b)?a:b}
 if(f==1&&ax<4.2&&me.z>-6.9&&me.z<1.75)return G.AT;if(ax>G.CW-.2&&(f>1?Math.abs(me.z)>16.05:me.z>16.05))return .03;return 0}
const room9=()=>{if(mode=='car')return'電梯';const ax=Math.abs(me.x);if(ax>ST.x0&&ax<ST.x1&&me.z>ST.z0+.05&&me.z<10.3)return'樓梯';if(f==11)return'小房間';if(f==10)return'電梯間';if(inR())return'寢室';if(f==1&&me.z<-15.9)return me.x>1.5&&me.z>-20.6?'販賣機間':me.z<-20.6?'大廳':'側室';if(ax>G.CW)return Math.abs(me.z)>16&&f>1?'陽台':'走廊';if(me.z<-7)return'交誼廳';if(me.z<1.7&&f==1)return'小中庭';if(me.z<5.3)return'電梯間';if(me.z<12.1&&ax>1.7)return'公共衛浴';return'後側走廊'};
// ---------- 畫面 ----------
const fwd=new V(),rcam=new THREE.PerspectiveCamera(),RM4=new THREE.Matrix4();let torchOn=true,W=1,HH=1,quality=1,slow=0;
const PL=()=>{const L=[],p=wc.position,F=fwd;if(S.car[0].visible||S.car[1].visible)for(const e of EL)if(S.car[e.n].visible&&Math.abs(p.x-e.x)<1.6)L.push({n:[0,0,-1],d:-(4.52+1.848),k:2,o:[e.x,4.52+1.848],w:1});if(curR&&inR()){const s=curR.s,sz=curR.sz;L.push({n:[0,0,sz],d:sz*(G.T[curR.i]+sz*(-1.95+.012)),k:2,o:[s*(G.CO+1.25),G.T[curR.i]+sz*-1.94],w:1.2,r:4,bath:1})}
 if(f==1)L.push({n:[-1,0,0],d:-(G.LX1-.6),o:[G.LX1-.6,-21.7],w:1,r:16});else if(f==10){if(mode!='car'&&me.z<5)L.push({n:[0,0,1],d:.6,o:[0,.6],w:2.2,r:5.5})}else if(f<10&&mode!='car'){L.push({n:[0,0,1],d:.6,o:[0,.6],w:2.2,r:5.5});for(const s of[1,-1])for(const e of[-1,1])L.push({n:[0,0,-e],d:-16,o:[s*5.45,16*e],w:.9,r:7})}
 let b=null,bd=1e9;for(const q of L){const h=p.x*q.n[0]+p.z*q.n[2]-q.d;if(h<.03)continue;const d=Math.hypot(p.x-q.o[0],p.z-q.o[1]);if(d>(q.r||5))continue;const vx=(q.o[0]-p.x)/d,vz=(q.o[1]-p.z)/d;if(d>1.4&&vx*F.x+vz*F.z<.25)continue;if(q.bath&&p.z*1&&Math.abs(p.x-q.o[0])>2.2)continue;if(d<bd){bd=d;b=q}}return b};
function setVis(){const car=mode=='car',cl2=car&&EV.car.d<.01,ax=Math.abs(me.x),stR=ax>ST.x0&&ax<ST.x1&&me.z>ST.z0+.1&&me.z<10.3&&!car,s=me.x>0,fd=stR&&f>1&&sd[s?40:41]<.02;S.one.visible=f==1&&!cl2;S.std.visible=f>1&&f<10&&!cl2&&!fd;S.shaft.visible=f<11&&!cl2&&!fd&&Math.abs(me.z)<9;S.shaft.position.y=-(f-1)*FH;S.sR.visible=(s&&stR||!fd&&!cl2&&me.x>-3.5&&me.z>-4||f>9&&s)&&!inR();S.sL.visible=(!s&&stR||!fd&&!cl2&&me.x<3.5&&me.z>-4||f>9&&!s)&&!inR();S.top.visible=f==11&&s;S.ten.visible=f==10&&!cl2&&!fd;S.out.visible=!fd&&!cl2;S.out.position.set(0,-(f-1)*FH+1.5,0);S.disp.visible=!cl2&&f<11&&!car;S.ofc.visible=f==1&&B=='C';if(curR){curR.g.visible=(curR.a>.01||inR())&&!car;S.ward.forEach(w=>w.visible=curR.g.visible)}}
let skip=0;function render(){if(skip)return;wc.updateMatrixWorld();wc.getWorldDirection(fwd);CU.cam.value.copy(wc.position);CU.fp.value.copy(wc.position).addScaledVector(fwd,-.1);CU.fp.value.y-=.22;CU.fd.value.copy(fwd);CU.tm.value=T;{const o=fl(),z=room9(),lit=z=='走廊'?o[me.x>0?'cR':'cL']:z=='電梯間'?o.hall:z=='交誼廳'?o.LR||o.LL:z=='後側走廊'?o.bk:z=='寢室'?curR&&curR.o.main:z=='公共衛浴'?o.sink:z=='大廳'||z=='販賣機間'||z=='電梯';CU.fi.value+=((lit?.16:z=='樓梯'?.4:.8)-CU.fi.value)*.06}const h=Math.min(600,Math.round(HH*.74*quality)),a=W/HH,w=Math.round(h*a);
 const pl=PL();const n=pl?pl.n:[0,1,0],d=pl?pl.d:ground();const fy=!pl&&!bed&&f<11&&quality>.6;CU.rm.value=0;if(pl||fy){const rh=Math.round(h*(pl?.8:.42)),rw=Math.round(rh*a);if(refl.width!=rw||refl.height!=rh)refl.setSize(rw,rh);RM4.set(1-2*n[0]*n[0],-2*n[0]*n[1],-2*n[0]*n[2],2*d*n[0],-2*n[1]*n[0],1-2*n[1]*n[1],-2*n[1]*n[2],2*d*n[1],-2*n[2]*n[0],-2*n[2]*n[1],1-2*n[2]*n[2],2*d*n[2],0,0,0,1);rcam.matrixAutoUpdate=false;rcam.projectionMatrix.copy(wc.projectionMatrix);rcam.projectionMatrixInverse.copy(wc.projectionMatrixInverse);rcam.matrix.multiplyMatrices(RM4,wc.matrixWorld);rcam.matrixWorld.copy(rcam.matrix);rcam.matrixWorldInverse.copy(rcam.matrixWorld).invert();
  CU.clip.value.set(n[0],n[1],n[2],-d-.004);const M=S.mom;let show=false;if(pl&&mom.on&&!bed&&(mode=='walk'||mode=='car')){show=true;M.visible=true;M.material=M.userData.stand;const back=mode=='car'?.62:1;const mx0=mode=='car'?EV.car.x+(me.x>EV.car.x?-.42:.42):mom.x,mz0=mode=='car'?4.52+.5:mom.z;M.position.set(mx0,me.y,mz0);M.scale.set(.76,1.72,1);M.material.opacity=1;const lv=mode=='car'?.62:pl.bath?.3:(fl()[me.x>0?'cR':'cL']||fl().hall?1.15:.5);M.material.color.setScalar(lv);mom.seen+=1/60;if(mom.seen>1.2)note('mom',1)}
  CU.rt.value=blackT;const c0=CU.cam.value.clone();CU.cam.value.setFromMatrixPosition(rcam.matrixWorld);R.setRenderTarget(refl);R.render(Z,rcam);R.setRenderTarget(null);CU.rt.value=refl.texture;CU.cam.value.copy(c0);if(show)M.visible=false;CU.clip.value.set(0,0,0,1e9);CU.rm.value=pl?2:1;CU.pl.value.set(n[0],n[1],n[2],d)}
 CU.rs.value.set(w,h);U.bl.value=.62;U.ab.value=.55;U.gr.value=.075;U.wo.value=0;U.rd.value=0;U.ex.value=1.12;draw(Z,wc,h,.16)}
let alm=0,stepAt=0,echo=0,wasMv=0,ambT=8,alarmT=0;
function frame(dt,t){if(!ready)return;T+=dt;const sec=performance.now();elev(dt);lights();
 if(!bed){const rs=key.shift?3.9:2.15,sx=flip?-1:1;let fx=(joy.x+(key.d||key.arrowright?1:0)-(key.a||key.arrowleft?1:0))*sx,fz=joy.y+(key.w||key.arrowup?1:0)-(key.s||key.arrowdown?1:0);const l=Math.hypot(fx,fz);if(l>1){fx/=l;fz/=l}const sp0=rs*(l>.95&&joy.run?1.6:1),s=Math.sin(me.yaw),c=Math.cos(me.yaw);let mvx=(-s*fz+c*fx)*sp0*dt,mvz=(-c*fz-s*fx)*sp0*dt;const n=Math.ceil(Math.hypot(mvx,mvz)/.09)||1,SG=solid();for(let i=0;i<n;i++){me.x+=mvx/n;me.z+=mvz/n;push(SG);push(SG)}
  // 進出電梯
  if(mode=='walk'){for(const e of EL)if(Math.round(e.p)==f&&e.d>.9&&Math.abs(me.x-e.x)<.6&&me.z>4.78){mode='car';EV.car=e;lit.clear();redraw();panelHint()}}else if(me.z<4.6&&EV.car.d>.9){mode='walk';EV.car=null;panel(0)}
  const g=ground();me.y+=(g-me.y)*Math.min(1,dt*(Math.abs(g-me.y)>.5?30:14));if(me.y>FH/2+.03){me.y-=FH;setF(f+1)}else if(me.y<-FH/2-.03){if(f>1){me.y+=FH;setF(f-1)}}
  const mv=Math.min(1,l);me.bob+=dt*mv*sp0*2.1;if(mv>.2&&me.bob-stepAt>3.1){stepAt=me.bob;Y.step();if(mom.on&&!inR())setTimeout(()=>Y.step(.34),330)}if(wasMv>.3&&mv<.1&&mom.on&&!inR()&&rn(0,1)<.75){setTimeout(()=>Y.step(.4),300);setTimeout(()=>Y.step(.25),760)}wasMv=mv;stalk(dt,mv);
  wc.up.set(0,1,0);wc.position.set(me.x,me.y+1.6+(calm?0:Math.sin(me.bob*2)*.022*mv),me.z);wc.rotation.set(me.pit,me.yaw,calm?0:Math.sin(me.bob)*.004,'YXZ')}
 // 門
 for(const s of[1,-1]){const tg=s>0?40:41,n=Math.hypot(me.x-s*3.31,me.z-ST.z0),can=f<11||s>0;const d=sdo[tg];if(d.o&&f>1&&(!can||T-d.t>4&&n>1.1)){d.o=0;if(crk(tg+f*7)&&n<6)Y.swing(1,1.3)}const want=f==1?1:d.o;if(!want&&sd[tg]>0&&sd[tg]-dt*.62<=0)Y.slam();sd[tg]=f==1?1:cl(sd[tg]+(want?dt*.5:-dt*.62));tag(tg,s*3.86,ST.z0+.04,s*sg(sd[tg],0,1)*1.62,1)}
 for(const s of[1,-1])for(const[e,t0]of[[-1,50],[1,51]]){const t1=t0+(s<0?2:0);const v=bdoor['v'+t1]=cl((bdoor['v'+t1]||0)+(bdoor[t1]?dt*.5:-dt*.6));tag(t1,s*5.9,16*e,v*1.45*s*e,1)}
 if(curR){{const a0=curR.a;curR.a=cl(curR.a+(curR.op?dt*.42:-dt*.62));if(a0>0&&curR.a==0)Y.shut()}const z=G.RD(curR.i),h=z+(curR.i%2?1:-1)*.46,q=sg(curR.a,0,1);tag(curR.k,curR.s*(G.CO+.09),h,curR.s*(curR.i%2?-1:1)*q*1.42*1,1);const r=curR.o;r.w=cl((r.w||0)+(r.wo?dt*.8:-dt*.9));S.ward.forEach((g,i)=>{const sd2=i?-1:1,x=.24+.66*(i?2:1),P=[curR.s*(G.CO+x),G.T[curR.i]+curR.sz*1.292];g.position.set(P[0],.36,P[1]);const o=curR.g;g.scale.set(curR.s*sd2,1,curR.sz);g.rotation.y=curR.s*curR.sz*sd2*r.w*1.75;});if(!curR.op&&curR.a<=0&&!inR()&&!bed)closeR(true)}
 // 水泥房：只在擦身而過時成立
 if(cemK!=null){const i=cemK%8,s=cemK<8?1:-1,dx=s*G.CO-me.x,dz=G.RD(i)-me.z,d=Math.hypot(dx,dz),k=(-dx*Math.sin(me.yaw)-dz*Math.cos(me.yaw))/(d||1),cor=me.x*s>G.CW;if(!cemOn&&cor&&d<2.6&&d>1.1&&k>.35&&k<.965&&!sess.cemDone){cemOn=true;S.cem.position.set(s*(G.CO+.03),0,G.RD(i));S.cem.scale.set(s,1,1);sess.cemT=0}if(cemOn){sess.cemT+=dt;const vis=k>.42;if(!vis&&sess.cemT>.25||!cor){cemOn=false;sess.cemDone=1;note('cem',1)}}S.cem.visible=cemOn}else S.cem.visible=false;
 // 十樓警戒廣播
 const nr=f==10&&mode!='car'&&me.z<ST.z0&&Math.hypot(me.x-4.65,me.z-3.9)<1.62;alm=mx(alm,nr||f==10&&alarmT>4.2?1:0,Math.min(1,dt*4));if(nr){alarmT-=dt;if(alarmT<0){alarmT=7.5;X.say('請快離開警戒區域。警戒區域，請快離開。',.9,.95,.75);OS(980,.5,.07);OS(780,.5,.07,{at:.55});say('「請快離開警戒區域。」',3600);note('alarm')}}else{alarmT=f==10?alarmT-dt:.3;CU.amb.value.setRGB(.004,.005,.005)}
 if(!calm){ambT-=dt;if(ambT<0){ambT=rn(16,38);const q=rn(0,1);if(q<.3)SN(.5,110,1,.12);else if(q<.55)for(let i=0;i<2;i++)SN(.08,170,3,.05,{at:i*.5});else if(q<.8)OS(1150,.16,.03,{to:700});else SN(2.5,240,.7,.05,{a:1})}}
 setVis();const lv=.055;for(const g of[S.cd[0][0],S.cd[0][1],S.cd[1][0],S.cd[1][1]])setL(g,mode=='car'?.34*EV.dark:fl().hall?.4:.03);if(curR)S.ward.forEach(w=>setL(w,curR.o.main?.35:.012));setL(S.cem,fl()[cemK<8?'cR':'cL']?.3:.03);setL(S.ofc,.42);for(const m of S.ofc.children){const k=OFK[m.userData.m];if(k)m.material.uniforms.flat0.value=k}
 U.fa.value=bed?U.fa.value:Math.max(0,U.fa.value-dt*.8);if(bed)bedF();render();if(!bed)pick();zoneSound();nav();
 const ms=performance.now()-sec;slow=slow*.96+dt*1000*.04;if(slow>27&&quality>.55){quality-=.12;slow=18}}
const OFK={wall:.21,lgran:.2,granr:.2,wood:.16,dwood:.12,lam:.3,pvc:.26,frame:.24,ofc:.34};const setL=(g,v)=>{g.children.forEach(m=>{if(!m.userData.own){m.material=m.material.clone();for(const k in CU)m.material.uniforms[k]=CU[k];m.material.uniforms.map.value=TX.M[m.userData.m];m.material.uniforms.flat0={value:0};m.userData.own=1}m.material.uniforms.flat0.value=v})};
let navT='';function nav(){const g=B=='E'?(sess.goal==0?'目標：上到 11 樓':'目標：走出一樓大門'):'';const s=`${B} 棟 ${f} 樓　${room9()}${g?'　'+g:''}`;if(s!=navT){navT=s;$('nav').textContent=s}}
let hinted=0;function panelHint(){if(hinted)return;hinted=1;say('把準心對準按鈕，就能按樓層。',3600)}
// ---------- 進出 ----------
async function enter(b){B=b;flip=b=='C';$('dLoad').hidden=false;const pr=k=>$('dBar').style.width=Math.round(k*100)+'%';try{await build(pr)}catch(e){console.error(e);$('dLoad').hidden=true;throw e}setFlip(flip);sess={goal:0,cemF:rn(0,1)<.5?6:7,cemR:[1,2,5,9,10,12][Math.floor(rn(0,5.99))],momT:rn(16,34),t:T};mode='walk';EV.car=null;EL[0].p=1;EL[1].p=2+Math.floor(rn(0,6.99));for(const e of EL){e.s='idle';e.d=0;e.g=null;e.dy=0}bed=null;mom.on=false;mom.t=0;mom.trail=[];curR=null;setF(1);redraw();me.x=G.LX0+1.3;me.z=-25.1;me.y=0;me.yaw=-1.57;me.pit=0;U.fa.value=1;U.fx.value=flip?1:0;$('dLoad').hidden=true;$('wLog').hidden=false;document.body.classList.add('dorm');OS(1760,.14,.09,{type:'square'});Y.roll(1.2);upd();navT='';nearL='';say(b=='E'?'凌晨兩點，E 棟。聽說十一樓，只有一張椅子。':`${b} 棟。大廳沒有人。`,5200)}
function quit(){U.fx.value=0;$('wLog').hidden=$('ep').hidden=$('dLog').hidden=true;$('dToast').hidden=true;$('dLog').hidden=true;$('ep').hidden=true;document.body.classList.remove('dorm');E.show();$('cap').textContent='';nearL='';bed=null;if(buz&&on()){buz.g.gain.value=0;mot.g.gain.value=0}try{speechSynthesis.cancel()}catch(e){}}
function exit(){const d=sess.goal==1&&B=='E';quit();E.out(B,d?`E 棟夜巡結束。你上去過十一樓，也走出來了。紀錄 ${got.size} / ${REC.length}`:'')}
$('eBtn').innerHTML=[9,10,7,8,5,6,3,4,1,2].map(n=>`<button data-n="${n}">${n}</button>`).join('');$('eBtn').onclick=e=>{const b=e.target.closest('button');if(b){press(+b.dataset.n);epUI()}};$('eOpen').onclick=()=>press('open');$('eShut').onclick=()=>press('close');$('eX').onclick=()=>panel(0);$('wLog').onclick=log;$('dX').onclick=()=>$('dLog').hidden=true;
return{enter,quit,exit,frame,act,get flip(){return flip},size(w,h){W=w;HH=h},press,panel,log,call,get floor(){return f},get mode(){return mode},dbg:{U,EV,EL,setF,acts,fire,sd,sdo,bdoor,Y,crk,walk(){mode='walk';EV.car=null;for(const e of EL){e.s='idle';e.d=0;e.g=null}},openR,lie,mom,fl,get sess(){return sess},get S(){return S},get bed(){return bed},get curR(){return curR},got,CU,get T(){return T},set T(v){T=v},solid,get q(){return quality},set q(v){quality=v},get slow(){return slow},set skip(v){skip=v}},
 key(k){if(!$('dLog').hidden){if(k=='escape')$('dLog').hidden=true;return true}if(!$('ep').hidden&&k=='escape'){panel(0);return true}if(mode=='car'&&/^[0-9]$/.test(k)){press(k=='0'?10:+k);return true}return false}}};
