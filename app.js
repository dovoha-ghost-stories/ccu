{
const $=i=>document.getElementById(i),D=CCU,ST=STORIES,ON=ST.filter(s=>s.acc>=0);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seen=new Set();try{seen=new Set(JSON.parse(localStorage.getItem('ccu-seen')||'[]'))}catch(e){}
let kind='',cur=null,thread=null,night=true,view='';
const P=f=>{const o=[];for(let i=0;i<f.length;i+=2)o.push([f[i],f[i+1]]);return o};
const inside=(x,y,q)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>y)!=(q[j][1]>y)&&x<(q[j][0]-q[i][0])*(y-q[i][1])/(q[j][1]-q[i][1])+q[i][0])c=!c;return c};
const edge=(x,y,q)=>{let m=1e9;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[j],b=q[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));m=Math.min(m,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy))}return m};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;

// ---------- 介面 ----------
const sheet=$('sheet'),body=$('body');
const isV=s=>/^[SFA]\d/.test(s);
function open(title,html,nav){document.body.classList.toggle('wide',view=='why');if(view!='why'&&thread)setThread(null);$('shT').textContent=title;body.innerHTML=html;body.scrollTop=0;sheet.hidden=false;document.body.classList.add('open');$('sPrev').hidden=$('sNext').hidden=!nav;dirty=true}
function close(){if(thread)setThread(null);sheet.hidden=true;document.body.classList.remove('wide');document.body.classList.remove('open');cur=null;view='';setHash('');dirty=true;marks()}
function setHash(h){try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}}
const hit=s=>{const q=$('find').value.trim().toLowerCase();return(!kind||s.k==kind)&&(!q||(s.t+s.p+s.s+(s.n||'')+KIND[s.k][1]+s.v.map(v=>v[1]).join('')).toLowerCase().includes(q))};
function list(){view='list';cur=null;const r=ST.filter(hit),q=$('find').value.trim();
 const b=q?D.B.map((b,i)=>[b,i]).filter(([b])=>b[0]&&b[0].includes(q)):[];
 open(`${r.length} 則怪談，已看 ${ST.filter(s=>seen.has(s.id)).length} 則`,r.map(s=>`<button class="row${seen.has(s.id)?' seen':''}" data-s="${s.id}"><i>${KIND[s.k][0]}</i><span><b>${esc(s.t)}</b><span>${esc(s.p)}${s.acc<0?'，位置待確認':''}</span></span></button>`).join('')+(b.length?`<h3>校園建築</h3>`+b.map(([b,i])=>`<button class="row" data-b="${i}"><i>樓</i><span><b>${esc(b[0])}</b></span></button>`).join(''):'')+(r.length||b.length?'':'<p>沒有符合的怪談。換個關鍵字，或把類型改回「全部」。</p>'),false);marks()}
function story(id,fly=true){const s=ST.find(s=>s.id==id);if(!s)return;cur=s;view='story';seen.add(id);try{localStorage.setItem('ccu-seen',JSON.stringify([...seen]))}catch(e){}
 const field=s.v.filter(v=>isV(v[0])).length;
 open(KIND[s.k][1]+'怪談',`<h2>${esc(s.t)}</h2><p class="where">${esc(s.p)}${s.acc==1?'':s.acc==0?'（約略位置）':'（位置待確認，未標在地圖上）'}</p><p class="lead">${esc(s.s)}</p>${horror&&s.acc>=0?`<button class="play">${horror.GRP.includes(s.id)?'體驗學士班宿舍夜巡':'體驗這則怪談'}</button>`:''}<h3>${s.v.length>1?`${s.v.length} 個版本怎麼說`:'出處'}</h3><ul class="ver">${s.v.map(([k,t])=>`<li>${isV(k)?`<b>${k[0]=='S'?'學生訪談 '+k:k[0]=='F'?'田野紀錄 '+k:'匿名訪談'}</b>`:SRC[k][1]?`<a href="${esc(SRC[k][1])}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a>`:`<b>${esc(SRC[k][0])}</b>`}${esc(t)}</li>`).join('')}</ul>${s.n?`<p class="note">${esc(s.n)}</p>`:''}`,true);
 setHash(id);marks();const v=$('veil');v.classList.remove('hit');void v.offsetWidth;v.classList.add('hit');if(window.bell)bell();if(fly&&s.acc>=0&&flyTo)flyTo(s.x,s.y,s.h*.45,s.k=='road'?190:230)}
function step(d){const r=ST.filter(s=>!kind||s.k==kind);let i=r.indexOf(cur);story(r[(i+d+r.length)%r.length].id)}
const bars=(a,m)=>a.map(([n,v])=>`<div class="hb"><span>${n}</span><u style="width:${v/m*100}%"></u><b>${v} 組</b></div>`).join('');
function findings(){view='find';cur=null;open('小組田野訪談',`<h2>同一個故事，<br>每個人說的都不一樣</h2><p class="lead">我們在校園裡訪問了 8 組中正學生。5 組講到同一件事：男宿和女宿曾經對調。</p>
<div class="big"><div><b>5</b>組聽過「女宿換男宿」</div><div><b>2</b>組完全沒聽過鬼故事</div><div><b>3</b>則是網路上找不到的</div></div>
<h3>「女宿換男宿」的五種說法</h3><ul class="ver"><li><b>S01</b>E 棟原本是女宿，後來改成男宿。</li><li><b>S02</b>E 棟換成男宿，是為了「壓陰氣」。</li><li><b>S03</b>要用男生的陽氣鎮住陰氣，「道家就是這個樣子」。</li><li><b>S04</b>忘記是 E 棟還是 B 棟，只記得以前是女宿。</li><li><b>S07</b>整個男女宿位置互換，衣櫃也全部加了隔板。</li></ul>
<h3>從哪裡聽來</h3>${bars([['Dcard、網路',3],['學長姐',3],['室友',2],['老師',1],['親身經驗',1]],3)}<p class="where">一組可能有好幾個來源。</p>
<h3>為什麼會一直傳下去</h3><p>「即便這最後是假的，我們也是會一代一代傳下去。」S03 認為，嚇學弟妹本身就是樂趣。</p><p>S04 的學生沒有特別往下傳，因為新生自己上 Dcard 查就知道了。</p><p>S02 反而有點失望：來中正以前很期待，結果「鬼故事比我想像中少很多」。</p>
<h3>關於這張地圖</h3><p>「打貓學園怪談」小組製作，是「民雄學．學民雄」的課程作業。打貓是民雄的舊稱。</p><p>受訪者一律匿名，S 是學生訪談，F 是現場紀錄，「匿名訪談」是後來另外補問的。這裡收錄的是傳說，除了 E 棟幾則附上查證結果，其他沒有查證真假，也不追究當事人是誰。</p><p>建築、道路和水域來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a>（ODbL）。沒有樓層資料的建築高度是估計值，後山地形、樹木和立體角色都是示意。</p><p>音效裡的木門和哭聲是真實錄音，都來自 Freesound，有剪輯。木門：tec studios（CC0，取自 ESC-50 資料集）。哭聲：CUeckermann〈Woman\'s harmonics - Crying〉（<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>）。</p><p class="note">有些傳說提到死亡。如果你最近很難受，可以撥安心專線 1925，24 小時都有人接聽。</p>`,false);marks()}
let setThread=t=>{thread=t};
function why(){view='why';cur=null;open('故事解析',WHY(THREADS,ST),false);setHash('why');marks()}
function building(i,fly){const b=D.B[i];view='b';cur=null;const near=ON.filter(s=>inside(s.x,s.y,P(b[3]))||edge(s.x,s.y,P(b[3]))<14);
 open('校園建築',`<h2>${esc(b[0]||'未命名建築')}</h2><p>${b[1]?`地上 ${b[1]} 層`:'OpenStreetMap 沒有樓層資料，圖上高度是估計值'}</p>${near.length?'<h3>這裡的怪談</h3>'+near.map(s=>`<button class="row" data-s="${s.id}"><i>${KIND[s.k][0]}</i><span><b>${esc(s.t)}</b></span></button>`).join(''):'<p>目前沒有收錄這裡的怪談。</p>'}`,false);
 if(fly&&flyTo){const c=cen(P(b[3]));flyTo(c[0],c[1],12,230)}marks()}
$('chips').innerHTML=[['','全部'],...Object.entries(KIND).map(([k,v])=>[k,v[1]])].map(([k,n])=>`<button data-k="${k}" aria-pressed="${!k}">${n}</button>`).join('');
$('chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;if(cur){close();if(innerWidth>=820)view='list'}if(goHome)goHome();for(const x of $('chips').children)x.setAttribute('aria-pressed',x==b);marks();if(view=='list')list()};
body.onclick=e=>{if(e.target.closest('.play')&&cur){const id=cur.id;close();horror.start(id);return}const th=e.target.closest('.thr');if(th){const t=THREADS.find(t=>t.id==th.dataset.t),on=thread!=t;setThread(on?t:null);for(const x of body.querySelectorAll('.thr'))x.setAttribute('aria-pressed',on&&x==th);return}const r=e.target.closest('.row');if(r)r.dataset.s?story(r.dataset.s):building(+r.dataset.b,true)};
$('find').oninput=()=>{marks();if(innerWidth>=820)list()};
$('find').onkeydown=e=>{if(e.key=='Enter'){e.target.blur();list()}};
$('bList').onclick=list;let horror=null;$('bTour').onclick=()=>{if(horror){close();horror.gate()}else story(ST[0].id)};$('bFind').onclick=findings;$('bWhy').onclick=why;
$('sX').onclick=close;$('sPrev').onclick=()=>step(-1);$('sNext').onclick=()=>step(1);
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.key=='Escape')close();if(cur&&e.key=='ArrowRight')step(1);if(cur&&e.key=='ArrowLeft')step(-1)});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h=='why'){if(view!='why')why()}else if(h&&(!cur||cur.id!=h))story(h)});
const cen=q=>{let a=0,x=0,y=0;for(let i=0,j=q.length-1;i<q.length;j=i++){const f=q[j][0]*q[i][1]-q[i][0]*q[j][1];a+=f;x+=(q[j][0]+q[i][0])*f;y+=(q[j][1]+q[i][1])*f}return[x/(3*a),y/(3*a)]};
// 圖示顯示目前狀態；說明文字寫狀態與按下後的動作
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,SPK='<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>';
const icon=(b,d,l)=>{b.innerHTML=svg(d);b.setAttribute('aria-label',l);b.title=l};
const sndIcon=on=>{for(const i of['cSnd','wSnd'])icon($(i),SPK+(on?'<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>'),on?'目前有聲音，按下靜音':'目前靜音，按下開啟聲音')};
const dayIcon=n=>icon($('cDay'),n?'<path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2z" fill="currentColor"/>':'<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/>',n?'目前是夜晚，按下切換到白天':'目前是白天，按下切換到夜晚');
sndIcon(false);dayIcon(true);
let goHome=null,dirty=true,flyTo=null,marks=()=>{};

// ---------- 3D ----------
try{
const V=THREE.Vector3,R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true});
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,4,6000);
const O=new THREE.OrbitControls(cam,$('gl'));
O.screenSpacePanning=false;O.enableDamping=!calm;O.dampingFactor=.09;O.minDistance=70;O.maxDistance=2300;O.maxPolarAngle=1.42;
O.mouseButtons={LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};O.touches={ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_ROTATE};
const hemi=new THREE.HemisphereLight(0,0,1),sun=new THREE.DirectionalLight(0,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-1000,right:1000,top:900,bottom:-900,near:100,far:3000});sun.shadow.bias=-.0006;sun.shadow.normalBias=1.5;
sun.position.set(-700,1100,500);S.add(hemi,sun);S.fog=new THREE.FogExp2(0,.0004);

const hillP=P(D.A.find(a=>a[1]=='後山休閒步道')[2]);
const H=(x,y)=>{if(x<-60||x>760||y>-40||!inside(x,y,hillP))return 0;const t=Math.min(1,edge(x,y,hillP)/110);return t*t*(3-2*t)*34};
const geo=(pos,col,idx)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));if(col)g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));if(idx)g.setIndex(idx);g.computeVertexNormals();return g};
const lam=(c,o={})=>{const m=new THREE.MeshLambertMaterial({color:c,...o});m.onBeforeCompile=DIRT.f;return m};
let ord=0;
const flatMat=c=>lam(c,{depthTest:false,depthWrite:false,side:THREE.DoubleSide});
const flat=(g,c)=>{const X=g.index.array,p=g.attributes.position.array;for(let i=0;i<X.length;i+=3){const a=X[i]*3,b=X[i+1]*3,d=X[i+2]*3;if((p[b+2]-p[a+2])*(p[d]-p[a])-(p[b]-p[a])*(p[d+2]-p[a+2])<0){const t=X[i+1];X[i+1]=X[i+2];X[i+2]=t}}const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);const m=new THREE.Mesh(g,flatMat(c));m.renderOrder=ord++;m.receiveShadow=true;m.frustumCulled=false;S.add(m);return m};
function polys(list,c,lift=0){const pos=[],ix=[];for(const q of list){const v=q.map(p=>new THREE.Vector2(p[0],p[1])),b=pos.length/3;q.forEach(p=>pos.push(p[0],lift,p[1]));THREE.ShapeUtils.triangulateShape(v,[]).forEach(t=>ix.push(b+t[0],b+t[1],b+t[2]))}if(pos.length)return flat(geo(pos,null,ix),c)}
function ribbons(list,w,lift){const pos=[],ix=[];for(let q of list){
  if(lift){const o=[q[0]];for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/7);for(let k=1;k<=n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}q=o}
  const b=pos.length/3;q.forEach((p,i)=>{const a=q[Math.max(0,i-1)],c=q[Math.min(q.length-1,i+1)],pr=i?[p[0]-a[0],p[1]-a[1]]:[c[0]-p[0],c[1]-p[1]];
   let dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const pl=Math.hypot(...pr)||1,cs=Math.max(.5,Math.abs(dx*pr[0]/pl+dy*pr[1]/pl)),k=w/2/cs,y=lift?H(p[0],p[1])+lift:0;
   pos.push(p[0]-dy*k,y,p[1]+dx*k,p[0]+dy*k,y,p[1]-dx*k);if(i){const s=b+i*2;ix.push(s-2,s-1,s,s-1,s+1,s)}})}
 return geo(pos,null,ix)}
// 地面：依序疊畫，避免閃爍
polys([[[-6000,-6000],[6000,-6000],[6000,6000],[-6000,6000]]],0x3c4d3e);
polys(D.C.map(P),0x56694e);
const ar=(k,c)=>polys(D.A.filter(a=>a[0]==k).map(a=>P(a[2])),c);
ar('farm',0x66693a);ar('grass',0x5f8250);ar('wood',0x3b5c3b);ar('park',0x6f7268);ar('plaza',0xa39a80);ar('track',0xa4523c);ar('infield',0x67904f);ar('pitch',0x4d8068);
const water=polys(D.A.filter(a=>a[0]=='water').map(a=>P(a[2])),0x2c6674);
const ln=k=>D.L.filter(l=>k.includes(l[0])).map(l=>P(l[3]));
flat(ribbons(ln('w'),5),0x2c6674);
flat(ribbons(ln('t'),3),0x8a7a55);flat(ribbons(ln('f'),2.6),0xa99c7c);flat(ribbons(ln('x'),3.4),0xc7bb9c);
flat(ribbons(ln('R'),13.5),0xb9b39c);flat(ribbons(ln('r'),10),0xa8a48f);flat(ribbons(ln('R'),12),0x5d6160);flat(ribbons(ln('sr'),8.4),0x6b6f6b);flat(ribbons(ln('p'),9),0xb3a582);
// 跑道線與球場線
{const pos=[];const seg=(a,b)=>pos.push(a[0],0,a[1],b[0],0,b[1]);for(const a of D.A)if(['pitch','track','infield'].includes(a[0])){const q=P(a[2]);q.forEach((p,i)=>seg(q[(i||q.length)-1],p))}
 const l=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(pos,3)),new THREE.LineBasicMaterial({color:0x9da08c,depthTest:false}));l.renderOrder=ord++;S.add(l)}
ord=60;
// 後山
{const g=9,pos=[],ix=[],id={},vx=(i,j)=>{const k=i+','+j;if(!(k in id)){id[k]=pos.length/3;pos.push(i*g,H(i*g,j*g),j*g)}return id[k]};
 for(let i=-8;i<90;i++)for(let j=-80;j<-2;j++)if(inside((i+.5)*g,(j+.5)*g,hillP))ix.push(vx(i,j),vx(i,j+1),vx(i+1,j),vx(i+1,j),vx(i,j+1),vx(i+1,j+1));
 const m=new THREE.Mesh(geo(pos,null,ix),lam(0x3b5c3b));m.receiveShadow=true;m.renderOrder=ord;S.add(m);
 const tr=D.L.filter(l=>'fxt'.includes(l[0])).map(l=>P(l[3])).filter(q=>q.some(p=>H(p[0],p[1])>.5));
 const t=new THREE.Mesh(ribbons(tr,3,.9),lam(0xb9ab86,{side:THREE.DoubleSide}));t.renderOrder=ord+1;S.add(t)}
// 建築
const cell=document.createElement('canvas'),lit=document.createElement('canvas');
for(const c of[cell,lit]){c.width=c.height=512;const x=c.getContext('2d'),L=c==lit;x.fillStyle=L?'#000':'#fff';x.fillRect(0,0,512,512);sd=11;
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){const on=rnd()<.085,w=rnd();x.fillStyle=L?(on?(w<.35?'#8e1c10':w<.8?'#b9772c':'#8fa58a'):'#000'):'#68706a';x.fillRect(i*64+12,j*64+16,40,30);if(!L){x.fillStyle='#d6d0bc';x.fillRect(i*64+30,j*64+16,4,30);x.fillRect(i*64,j*64+58,64,6)}}}
const tex=c=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
const wp=[],wu=[],wc=[],rp=[],rc=[],ri=[],own=[],rown=[],lp=[],tops=[];
const pal={u:[[.93,.86,.7],[.9,.8,.64],[.88,.84,.74]],d:[[.86,.66,.5],[.84,.69,.55]],c:[[.75,.75,.68]],h:[[.5,.52,.48],[.46,.49,.47]]};
const guess={禮堂:24,體育館:20,創新大樓:27,'工學院(一)':20,'工學院(二)':20,文學院:19,管理學院二館:20,行政大樓:50,'中正大學變電所(C/S)':5};
D.B.forEach((b,i)=>{let q=P(b[3]);let a=0;q.forEach((p,k)=>{const n=q[(k+1)%q.length];a+=p[0]*n[1]-n[0]*p[1]});if(a<0)q.reverse();
 const fh=b[2]=='d'?3.4:3.8,h=b[1]?b[1]*fh:guess[b[0]]||(b[2]=='h'?7:8),cs=pal[b[2]],c=cs[(i*7)%cs.length],ctr=cen(q),off=Math.floor(rnd()*8)/8,offv=Math.floor(rnd()*8)/8;tops[i]=h;
 const tiers=b[0]=='行政大樓'?5:1;
 for(let t=0;t<tiers;t++){const k=1-t*.18,y0=h*t/tiers,y1=h*(t+1)/tiers,qq=q.map(p=>[ctr[0]+(p[0]-ctr[0])*k,ctr[1]+(p[1]-ctr[1])*k]);let d=0;
  qq.forEach((p,j)=>{const n=qq[(j+1)%qq.length],l=Math.hypot(n[0]-p[0],n[1]-p[1]),u0=d/32+off,u1=(d+l)/32+off,v0=y0/(fh*8)+offv,v1=y1/(fh*8)+offv;d+=l;
   wp.push(p[0],y1,p[1],n[0],y0,n[1],p[0],y0,p[1],p[0],y1,p[1],n[0],y1,n[1],n[0],y0,n[1]);wu.push(u0,v1,u1,v0,u0,v0,u0,v1,u1,v1,u1,v0);for(let z=0;z<6;z++)wc.push(...c);own.push(i,i);
   lp.push(p[0],y1,p[1],n[0],y1,n[1]);if(l>3)lp.push(p[0],y0,p[1],p[0],y1,p[1])});
  const s=rp.length/3;qq.forEach(p=>{rp.push(p[0],y1,p[1]);rc.push(c[0]*.82,c[1]*.8,c[2]*.78)});THREE.ShapeUtils.triangulateShape(qq.map(p=>new THREE.Vector2(p[0],p[1])),[]).forEach(t=>{ri.push(s+t[0],s+t[2],s+t[1]);rown.push(i)})}
});
const wg=geo(wp,wc);wg.setAttribute('uv',new THREE.Float32BufferAttribute(wu,2));
const wallM=lam(0xffffff,{vertexColors:true,map:tex(cell),emissiveMap:tex(lit),emissive:0xffffff,side:THREE.DoubleSide});
const walls=new THREE.Mesh(wg,wallM),roofs=new THREE.Mesh(geo(rp,rc,ri),lam(0xffffff,{vertexColors:true,side:THREE.DoubleSide}));
{const n=roofs.geometry.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0)}
for(const m of[walls,roofs]){m.castShadow=m.receiveShadow=true;m.renderOrder=ord+2;S.add(m)}
const rim=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(lp,3)),new THREE.LineBasicMaterial({color:0xfff3cf,transparent:true,opacity:.3}));rim.renderOrder=ord+3;S.add(rim);
// 樹
const altG=[];let forest;const pines=[];
{const t=[],busy=D.B.map(b=>P(b[3]));
 for(const r of D.T){const q=P(r);for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<l;d+=9)t.push([a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l,1])}}
 const trail=D.L.filter(l=>'fxtrsR'.includes(l[0])).map(l=>P(l[3]));
 const nearL=(x,y,m)=>trail.some(q=>{for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],dx=b[0]-a[0],dy=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(x-a[0]-u*dx,y-a[1]-u*dy)<m)return true}return false});
 for(const a of D.A)if(a[0]=='wood'){const q=P(a[2]);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;q.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});
  for(let x=x0;x<x1;x+=12)for(let y=y0;y<y1;y+=12){const X=x+rnd()*10,Y=y+rnd()*10;if(inside(X,Y,q)&&!nearL(X,Y,5)&&!busy.some(b=>inside(X,Y,b)))t.push([X,Y,1.15])}}
 const crown=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),lam(0xffffff),t.length),trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.35,.5,1,5),lam(0x5a4632),t.length),m=new THREE.Matrix4(),c=new THREE.Color();
 t.forEach(([x,y,k],i)=>{const s=k*(3.1+rnd()*1.7),g=H(x,y);m.makeScale(s,s*1.25,s).setPosition(x,g+s*1.9,y);crown.setMatrixAt(i,m);m.makeScale(1,s*1.4,1).setPosition(x,g+s*.6,y);trunk.setMatrixAt(i,m);crown.setColorAt(i,c.setHSL(.29+rnd()*.07,.28,.3+rnd()*.1))});
 forest={list:t,crown,trunk};for(const o of[crown,trunk]){o.castShadow=o==crown;o.receiveShadow=true;o.renderOrder=ord+2;o.frustumCulled=false;S.add(o)}}
// ---------- 立體角色與物件（示意） ----------
const add=(g,m,x,y,z,par=S)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.renderOrder=ord+4;o.castShadow=true;par.add(o);return o};
const gm=document.createElement('canvas');gm.width=gm.height=64;{const x=gm.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffaa');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64)}
const gt=new THREE.CanvasTexture(gm),glow=(c,s,x,y,z,par=S)=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));o.scale.set(s,s,1);o.position.set(x,y,z);o.renderOrder=ord+8;par.add(o);return o};
function figure(c,x,z,s){const g=new THREE.Group(),b=lam(c,{emissive:c,emissiveIntensity:.35}),hair=lam(0x15100f),skin=lam(0xf3e6d2,{emissive:0x55504a});
 const robe=new THREE.LatheGeometry([[0,0],[2.1,0],[1.7,1.6],[1.05,4],[.85,5.6],[.4,6.6],[0,6.7]].map(p=>new THREE.Vector2(...p)),14);add(robe,b,0,0,0,g);
 for(const k of[-1,1]){const a=add(new THREE.CylinderGeometry(.28,.5,3.4,7),b,k*1.2,4.3,.25,g);a.rotation.z=k*.28}
 add(new THREE.SphereGeometry(.85,14,10),skin,0,7.5,.12,g);add(new THREE.SphereGeometry(1,14,10,0,6.3,0,1.75),hair,0,7.6,-.12,g);const back=add(new THREE.CylinderGeometry(.85,1.05,3.6,10),hair,0,6,-.55,g);back.scale.z=.45;
 g.position.set(x,H(x,z),z);g.scale.setScalar(s);S.add(g);return g}
const lake=P(D.A.find(a=>a[1]=='寧靜湖')[2]);
const lady=figure(0xf4f4ee,-95,470,2);const ladyG=glow(0x7fa9a8,26,0,5,0,lady);ladyG.scale.set(12,12,1);for(const k of[-1,1]){const e=add(new THREE.SphereGeometry(.17,8,6),new THREE.MeshBasicMaterial({color:0x050303}),k*.3,7.55,.86,lady);e.scale.y=1.5}for(const[x,w]of[[-.62,.34],[.6,.4],[-.12,.16]])add(new THREE.BoxGeometry(w,2.6,.12),lam(0x0b0808),x,6.9,.9,lady);
const ls=ST.find(s=>s.id=='lady');{let best=0;for(let x=-200;x<60;x+=5)for(let y=390;y<560;y+=5)if(inside(x,y,lake)){const e=edge(x,y,lake);if(e>best){best=e;ls.x=x;ls.y=y;ls.r=e}}}
const redL=figure(0xb3201a,330,-250,1.6);redL.position.y=H(330,-250)+9;
{const b=add(new THREE.CylinderGeometry(.5,.8,16,7),lam(0x5a4632),333,H(333,-250)+6,-251);b.castShadow=false;const r=add(new THREE.CylinderGeometry(.3,.5,11,6),b.material,330,H(330,-250)+9,-250.5);r.rotation.z=1.4;add(new THREE.IcosahedronGeometry(5.5,1),lam(0x3f6a3c),336,H(333,-250)+17,-252)}
const mist=glow(0xeaf6ff,46,440,H(440,-215)+14,-215),dark=add(new THREE.IcosahedronGeometry(5,2),new THREE.MeshBasicMaterial({color:0x050807,transparent:true,opacity:.75}),440,H(440,-215)+12,-215);
{const g=new THREE.Group();add(new THREE.BoxGeometry(12,1,6),lam(0xd9c9a0),0,3,0,g);for(const x of[-5,5])add(new THREE.CylinderGeometry(.5,.5,3,6),lam(0x8d7a58),x,1.5,0,g);for(const x of[-4.5,4.5]){add(new THREE.CylinderGeometry(.5,.5,3,8),lam(0xf7f1e0),x,5,0,g);altG.push(glow(0xffa74d,9,x,7.4,0,g))}add(new THREE.BoxGeometry(5,5,.6),lam(0xf4ead0),0,6,-1.5,g);g.position.set(505,H(505,-290),-290);S.add(g)}
// 分手橋
{const l=D.L.find(l=>l[1]=='分手橋'),q=P(l[3]),a=q[0],b=q[q.length-1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=new THREE.Group(),st=lam(0xe9dcc0),n=12;for(let i=0;i<n;i++){const t=(i+.5)/n,y=Math.sin(t*Math.PI)*3.4+.6,o=add(new THREE.BoxGeometry(L/n+.3,.9,5),st,(t-.5)*L,y,0,g);o.rotation.z=Math.cos(t*Math.PI)*.35;for(const z of[-2.3,2.3]){add(new THREE.BoxGeometry(.5,2.2,.4),st,(t-.5)*L,y+1.4,z,g);const r=add(new THREE.BoxGeometry(L/n+.4,.4,.5),lam(0xa8231a),(t-.5)*L,y+2.6,z,g);r.rotation.z=o.rotation.z}}g.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);g.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);S.add(g)}
// 二一門（樹形拱門）
{const g=new THREE.Group(),m=lam(0xcfc4ad);for(const s of[-1,1]){add(new THREE.CylinderGeometry(1,1.5,9,8),m,s*4.6,4.5,0,g);for(const[k,r]of[[1,.5],[.6,1]]){const b=add(new THREE.CylinderGeometry(.35,.7,6*k+2,6),m,s*(5.4+r),10.5,0,g);b.rotation.z=-s*r}}const t=add(new THREE.TorusGeometry(4.6,1,8,20,Math.PI),m,0,9,0,g);g.position.set(205,0,158);g.rotation.y=.55;S.add(g)}
// 圓形拱門、乖乖、電視
{const k=add(new THREE.BoxGeometry(5,7,2),lam(0x3fae52,{emissive:0x1c5a28}),552,tops[D.B.findIndex(b=>b[0]=='創新大樓')]+3.6,201);k.rotation.y=.4}
// 鳳梨田與回頭的那一顆
const pine=(x,z,s)=>{const g=new THREE.Group(),b=add(new THREE.SphereGeometry(1,10,8),lam(0xc98a2e),0,1.6,0,g);b.scale.set(1,1.4,1);for(let i=0;i<9;i++){const l=add(new THREE.ConeGeometry(.22,1.9,4),lam(0x4f8a45),Math.cos(i*.7)*.4,3.6,Math.sin(i*.7)*.4,g);l.rotation.set(Math.sin(i*.7)*.5,0,-Math.cos(i*.7)*.5)}g.position.set(x,0,z);g.scale.setScalar(s);S.add(g);return g};
for(let i=0;i<7;i++)for(let j=0;j<5;j++)if(i!=3||j!=2)pines.push(pine(580+i*10,-620+j*10,1.5));
const head=pine(610,-600,3.4);for(const s of[-1,1]){add(new THREE.SphereGeometry(.2,8,6),new THREE.MeshBasicMaterial({color:0x120805}),s*.36,2,.9,head)}{const m=add(new THREE.TorusGeometry(.32,.07,6,12,Math.PI),new THREE.MeshBasicMaterial({color:0x7a1410}),0,1.35,.98,head);m.rotation.z=Math.PI}
// 紅布樹
{add(new THREE.CylinderGeometry(1.3,2,13,8),lam(0x5a4632),-150,6.5,-668);add(new THREE.CylinderGeometry(1.95,2,2.6,10),lam(0xc3281d,{emissive:0x4a0c08}),-150,6,-668);for(const[x,y,z,r]of[[0,18,0,8],[6,15,2,5.5],[-6,15.5,-2,6]])add(new THREE.IcosahedronGeometry(r,1),lam(0x466e3e),-150+x,y,-668+z)}
const behind=figure(0x2b3a45,715,175,1.5);behind.children.forEach(c=>{c.material=c.material.clone();c.material.transparent=true;c.material.opacity=.55});
// 路燈光點：沿主要道路
const lamps=[];{const pos=[];for(const l of D.L)if('rpR'.includes(l[0])){const q=P(l[3]);for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=14;d<L;d+=42){const X=a[0]+(b[0]-a[0])*d/L-(b[1]-a[1])/L*6,Y=a[1]+(b[1]-a[1])*d/L+(b[0]-a[0])/L*6;pos.push(X,7,Y)}}}
 const p=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(pos,3)),new THREE.PointsMaterial({map:gt,color:0x9db07a,size:17,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.8}));p.renderOrder=ord+7;S.add(p);lamps.push(p)}
// 標記的立柱
for(const s of ON){const y=H(s.x,s.y);s.gy=y;const g=new THREE.BufferGeometry().setFromPoints([new V(s.x,y,s.y),new V(s.x,y+s.h,s.y)]),l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0x9c2a1c,transparent:true,opacity:.7}));l.renderOrder=ord+5;S.add(l);s.ln=l}
// ---------- 標籤 ----------
const T=$('tags'),labels=[];
const short=n=>n.replace('大學部宿舍','').replace('地球與環境科學系 ','').replace('中正大學','').replace('圖書資訊大樓','圖書館');
D.B.forEach((b,i)=>{if(!b[0]||b[2]=='h'||/變電所|設施|水廠/.test(b[0]))return;const e=document.createElement('span');e.className='lb';e.textContent=b[2]=='d'?b[0].replace('大學部宿舍','宿舍 ').replace('研究生宿舍','研宿 '):short(b[0]);const c=cen(P(b[3]));labels.push({e,v:new V(c[0],tops[i]+3,c[1]),r:b[2]=='d'?1:0})});
for(const[n,x,y]of[['寧靜湖',-40,505],['後山',400,-390],['大草皮',-147,60],['噴水池',123,96],['操場',-250,20],['鳳凰大道',-60,-40],['正門',-205,545],['往南華大學',330,-745],['清園',45,118]]){const e=document.createElement('span');e.className='lb';e.textContent=n;labels.push({e,v:new V(x,H(x,y)+4,y),r:1})}
labels.sort((a,b)=>a.r-b.r).forEach(l=>{T.append(l.e);l.w=0});
for(const s of ON){const b=document.createElement('button');b.className='pin';b.innerHTML=`<i>${KIND[s.k][0]}</i>`;b.setAttribute('aria-label',`${s.t}，${s.p}`);b.onclick=()=>story(s.id);T.append(b);s.e=b;s.v3=new V(s.x,s.gy+s.h,s.y)}
marks=()=>{for(const s of ON){s.show=thread?thread.ids.includes(s.id):hit(s)||s==cur;s.e.hidden=s.ln.visible=false;s.ln.visible=s.show;s.e.classList.toggle('seen',seen.has(s.id));s.e.classList.toggle('on',s==cur)}dirty=true};
const red=new THREE.Group();S.add(red);
setThread=t=>{thread=t;for(const o of[...red.children]){red.remove(o);o.geometry.dispose()}marks();if(!t)return;
 const p=ON.filter(s=>t.ids.includes(s.id)).sort((a,b)=>t.ids.indexOf(a.id)-t.ids.indexOf(b.id)).map(s=>s.v3);
 for(let i=1;i<p.length;i++){const m=p[i-1].clone().lerp(p[i],.5);m.y+=Math.min(60,p[i-1].distanceTo(p[i])*.16);const c=new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p[i-1],m,p[i]),24,1.5,6),new THREE.MeshBasicMaterial({color:0xd0281a,fog:false,depthTest:false,transparent:true,opacity:.9}));c.renderOrder=ord+9;red.add(c)}
 const b=new THREE.Box3().setFromPoints(p),c=b.getCenter(new V()),z=b.getSize(new V());flyTo(c.x,c.z,10,Math.max(300,Math.hypot(z.x,z.z)*(W/HH<.8?1.75:1.5)+170))};
const q3=new V();let W=1,HH=1;
function place(){const used=[];const pr=v=>{q3.copy(v).project(cam);return q3.z<1?[(q3.x+1)/2*W,(1-q3.y)/2*HH,q3.z]:null};
 const ps=ON.filter(s=>s.show).map(s=>({s,p:pr(s.v3)}));for(const s of ON)if(!s.show)s.e.hidden=true;
 ps.sort((a,b)=>(b.s==cur)-(a.s==cur)||(a.p?a.p[2]:9)-(b.p?b.p[2]:9));
 for(const{s,p}of ps){const ok=p&&p[0]>-30&&p[0]<W+30&&p[1]>0&&p[1]<HH+40;s.e.hidden=!ok;if(!ok)continue;const c=s!=cur&&used.some(u=>Math.abs(u[0]-p[0])<36&&Math.abs(u[1]-p[1])<36);s.e.classList.toggle('mini',c);s.e.style.zIndex=s==cur?3:c?1:2;if(!c)used.push([p[0],p[1]-18,20,20]);s.e.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`}
 const d=cam.position.distanceTo(O.target);
 for(const l of labels){const p=d<(l.r?1050:1900)&&pr(l.v);if(!p||p[0]<0||p[0]>W||p[1]<0||p[1]>HH){l.e.style.opacity=0;continue}if(!l.w)l.w=l.e.offsetWidth/2;const bx=[p[0],p[1]-8,l.w+3,9];
  if(used.some(u=>Math.abs(u[0]-bx[0])<u[2]+bx[2]&&Math.abs(u[1]-bx[1])<u[3]+bx[3])){l.e.style.opacity=0;continue}used.push(bx);l.e.style.opacity=1;l.e.style.transform=`translate(${(p[0]-l.w).toFixed(1)}px,${(p[1]-16).toFixed(1)}px)`}}
// ---------- 鏡頭 ----------
let anim=null;
function go(tx,ty,tz,px,py,pz){const a={t0:performance.now(),f:O.target.clone(),g:new V(tx,ty,tz),p:cam.position.clone(),q:new V(px,py,pz),d:calm?1:1300};anim=a;dirty=true}
const pad=()=>{const op=document.body.classList.contains('open'),wide=innerWidth>=820;cam.setViewOffset(W,HH,op&&wide?-sheet.offsetWidth/2:0,op&&!wide?HH*.2:0,W,HH);dirty=true};
flyTo=(x,z,y,dist)=>{pad();const a=O.getAzimuthalAngle(),pol=top?.05:1.02,g=H(x,z)+y;if(W/HH<.8)dist*=1.25;go(x,g,z,x+Math.sin(a)*Math.sin(pol)*dist,g+Math.cos(pol)*dist,z+Math.cos(a)*Math.sin(pol)*dist)};
let top=false;goHome=()=>home();
function home(){pad();const k=Math.max(1,1.15/(W/HH))**.75;const d=W/HH<.8?1800:1230*k,a=-.32,p=top?.05:.86;const tx=W/HH<.8?-130:-30,tz=W/HH<.8?110:80;go(tx,0,tz,tx+Math.sin(a)*Math.sin(p)*d,Math.cos(p)*d,tz+Math.cos(a)*Math.sin(p)*d)}
function orbit(da,k=1,pol){const o=cam.position.clone().sub(O.target),s=new THREE.Spherical().setFromVector3(o);s.theta+=da;s.radius=Math.max(O.minDistance,Math.min(O.maxDistance,s.radius*k));if(pol!=null)s.phi=pol;o.setFromSpherical(s).add(O.target);go(O.target.x,O.target.y,O.target.z,o.x,o.y,o.z);anim.arc=[da,s.radius,s.phi];anim.d=calm?1:450}
$('cL').onclick=()=>orbit(-.6);$('cR').onclick=()=>orbit(.6);$('cIn').onclick=()=>orbit(0,.66);$('cOut').onclick=()=>orbit(0,1.5);$('cHome').onclick=home;
$('cTop').onclick=()=>{top=!top;$('cTop').textContent=top?'立體':'俯視';orbit(0,1,top?.03:.95)};
O.addEventListener('start',()=>{anim=null});O.addEventListener('change',()=>{dirty=true});
const sky=new THREE.Color();
const fogs=[],wisps=[];{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');sd=23;for(let i=0;i<26;i++){const a=34+rnd()*60,b=50+rnd()*28,q=14+rnd()*26,g=x.createRadialGradient(a,b,0,a,b,q);g.addColorStop(0,'#ffffff30');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128)}const t=new THREE.CanvasTexture(c);
 const sp=[[-100,440],[-30,480],[-180,400],[-260,350],[-420,330],[-520,380],[-560,300],[330,-250],[250,-330],[440,-210],[510,-280],[150,-100],[0,120],[-200,60],[200,150],[560,220],[720,180],[610,-590],[-150,-650],[-350,440]];
 for(const[X,Z]of sp){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,color:0x93a5a0,transparent:true,opacity:.3,depthWrite:false,fog:false}));const w=150+rnd()*150;m.scale.set(w,w*.42,1);m.renderOrder=ord+6;S.add(m);fogs.push({m,X,Z,y:H(X,Z)+13,p:rnd()*9,w})}
 for(const[X,Z,R]of[[-90,450,70],[-230,360,40],[330,-250,90],[450,-230,80],[610,-600,60],[-150,-660,50],[-480,360,60]])for(let i=0;i<4;i++)wisps.push({m:glow(i%3?0x55c9a0:0x6aa6e0,9+rnd()*7,0,0,0),X,Z,R:R*(.4+rnd()*.7),p:rnd()*6.3,v:.1+rnd()*.16})}
function light(){document.body.classList.toggle('day',!night);dayIcon(night);
 sky.set(night?0x0a1110:0x9aa19a);S.background=sky;S.fog.color.copy(sky);
 hemi.color.set(night?0x7f9c9c:0xd4dcdc);hemi.groundColor.set(night?0x241c1a:0x77736a);hemi.intensity=night?.2:.5;sun.color.set(night?0xa9c6cc:0xdfe2da);sun.intensity=night?.2:.42;
 wallM.emissiveIntensity=night?1:0;lamps[0].visible=mist.visible=night;rim.material.opacity=night?.2:.4;rim.material.color.set(night?0xb8c4b4:0x4d4a42);for(const f of fogs)f.m.material.opacity=f.o=night?.3:.42;for(const w of wisps)w.m.visible=night;R.shadowMap.needsUpdate=true;dirty=true}
$('cDay').onclick=()=>{night=!night;light()};
// 環境音：風聲、低鳴、遠處鐘聲（全部即時合成，預設關閉）
let au=null;$('cSnd').onclick=()=>{if(!au){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=new A(),g=c.createGain();g.gain.value=0;g.connect(c.destination);
  const nb=c.createBuffer(1,c.sampleRate*6,c.sampleRate),d=nb.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}for(let i=0;i<4000;i++){const k=i/4000;d[d.length-4000+i]=d[d.length-4000+i]*(1-k)+d[i]*k}
  const n=c.createBufferSource();n.buffer=nb;n.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=2.2;const w=c.createGain();w.gain.value=0;n.connect(f).connect(w).connect(g);n.start();
  const lf=(fr,am,t)=>{const o=c.createOscillator(),a=c.createGain();o.frequency.value=fr;a.gain.value=am;o.connect(a).connect(t);o.start()};lf(.13,60,f.frequency);
  // 陣風：約三成時間無風，其餘強弱、長短、音色都隨機
  let calmed=true;const gust=()=>{const q=!calmed&&Math.random()<.42,v=q?0:.05+Math.pow(Math.random(),1.7)*.4,up=q?2.2:.7+Math.random()*1.8,hold=q?4+Math.random()*6:2+Math.random()*4.5,t=c.currentTime;calmed=q;
   w.gain.setTargetAtTime(v,t,up*.6);f.frequency.setTargetAtTime(260+v*900+Math.random()*90,t,up*.8);window.__wind=v;setTimeout(gust,(up+hold)*1000)};gust();
  for(const[h,v]of[[46,.16],[48.7,.13],[69,.04]]){const o=c.createOscillator(),a=c.createGain();o.type='triangle';o.frequency.value=h;a.gain.value=v;o.connect(a).connect(g);o.start()}
  au={c,g,on:false};// 校園四音鐘聲的小調版：Mi♭–Do–Re–Sol，低、慢、走音，尾音下沉
  const ir=c.createBuffer(2,c.sampleRate*4,c.sampleRate);for(let k=0;k<2;k++){const z=ir.getChannelData(k);for(let i=0;i<z.length;i++)z[i]=(Math.random()*2-1)*Math.pow(1-i/z.length,2.6)}
  const rv=c.createConvolver(),wet=c.createGain(),far=c.createBiquadFilter();rv.buffer=ir;wet.gain.value=.55;far.type='lowpass';far.frequency.value=2100;far.connect(g);far.connect(rv).connect(wet).connect(g);
  let bus=null;window.bell=()=>{if(!au.on)return;const t=c.currentTime+.12;if(bus){bus.gain.cancelScheduledValues(t-.1);bus.gain.setTargetAtTime(0,t-.1,.12)}bus=c.createGain();bus.connect(far);
   [261.63,220,246.94,164.81].forEach((f,i)=>{const s=t+i*1.15,last=i==3,len=last?6.5:3.6;for(const[r,v,e]of[[.5,.1,1],[1,.2,.9],[1.2,.09,.7],[1.5,.05,.55],[2,.12,.6],[2.74,.05,.35],[4.07,.03,.2]]){const o=c.createOscillator(),m=c.createGain();o.frequency.value=f*r;o.detune.setValueAtTime([-6,9,-12,0][i],s);if(last)o.detune.linearRampToValueAtTime(-55,s+len);
    m.gain.setValueAtTime(0,s);m.gain.linearRampToValueAtTime(v,s+.012);m.gain.exponentialRampToValueAtTime(.0001,s+len*e);o.connect(m).connect(bus);o.start(s);o.stop(s+len*e+.05)}})}}
 au.on=!au.on;au.c.resume();au.g.gain.setTargetAtTime(au.on?.5:0,au.c.currentTime,.6);sndIcon(au.on);if(au.on)setTimeout(bell,900)};
document.addEventListener('visibilitychange',()=>{if(au)document.hidden?au.c.suspend():au.on&&au.c.resume()});
// 點建築
let dn=null;$('gl').addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY,performance.now()]});
$('gl').addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6||performance.now()-dn[2]>500)return;const rc=new THREE.Raycaster();cam.updateMatrixWorld();rc.setFromCamera(new THREE.Vector2(e.clientX/W*2-1,1-e.clientY/HH*2),cam);const h=rc.intersectObjects([walls,roofs])[0];if(h)building((h.object==walls?own:rown)[h.faceIndex]);else if(view&&innerWidth<820)close()});
function size(){W=innerWidth;HH=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W,HH,false);cam.aspect=W/HH;cam.updateProjectionMatrix();if(horror)horror.size(W,HH);pad()}
addEventListener('resize',size);new MutationObserver(pad).observe(document.body,{attributes:true,attributeFilter:['class']});
function frame(t,once){if(!once)requestAnimationFrame(frame);if(document.hidden||window.PVON&&!once&&t>9e3)return;if(horror&&horror.on){horror.frame(t);return}
 if(anim){const k=Math.min(1,(performance.now()-anim.t0)/anim.d),e=k*k*(3-2*k);
  if(anim.arc){const o=anim.p.clone().sub(anim.f),s=new THREE.Spherical().setFromVector3(o);s.theta+=anim.arc[0]*e;s.radius+=(anim.arc[1]-s.radius)*e;s.phi+=(anim.arc[2]-s.phi)*e;cam.position.setFromSpherical(s).add(anim.f)}
  else{O.target.lerpVectors(anim.f,anim.g,e);cam.position.lerpVectors(anim.p,anim.q,e)}
  if(k==1)anim=null;dirty=true}
 O.target.x=Math.max(-950,Math.min(950,O.target.x));O.target.z=Math.max(-800,Math.min(720,O.target.z));O.update();
 const u=calm?0:t/1000,r=Math.max(6,ls.r*.55);lady.position.set(ls.x+Math.cos(u*.22)*r,.5+Math.sin(u*1.1)*.8,ls.y+Math.sin(u*.22)*r);{const X=cam.position.x-lady.position.x,Z=cam.position.z-lady.position.z;let w=Math.hypot(X,Z)<420?Math.atan2(X,Z):-u*.22,e=w-lady.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));lady.rotation.y+=e*(calm?1:.025);const c=u%19;lady.visible=calm||c<16.5}
 S.fog.density=Math.min(.0017,(night?.6:.42)/cam.position.distanceTo(O.target));
 for(const f of fogs)f.m.position.set(f.X+Math.sin(u*.05+f.p)*46,f.y,f.Z+Math.cos(u*.037+f.p)*30);
 for(const w of wisps){const a=u*w.v+w.p;w.m.position.set(w.X+Math.cos(a)*w.R,H(w.X,w.Z)+9+Math.sin(u*.8+w.p)*4,w.Z+Math.sin(a*1.3)*w.R);w.m.material.opacity=.45+.4*Math.sin(u*.9+w.p*3)}
 if(night){const d=calm?1:.86+.14*Math.sin(u*1.7)-(Math.sin(u*.61)>.985?.6:0);wallM.emissiveIntensity=d;lamps[0].material.opacity=.62*d}
 mist.material.opacity=.55+.3*Math.sin(u*1.3);dark.scale.setScalar(1+.14*Math.sin(u*.9));redL.children[1].rotation.z=-.28+ -1.2-.35*Math.sin(u*2);
 const da=Math.atan2(cam.position.x-610,cam.position.z+600);let df=da-head.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));head.rotation.y+=df*(calm?1:.03);
 if(dirty){cam.updateMatrixWorld();place();dirty=false}
 R.render(S,cam)}
const bigHead=head;
horror=HORROR({S,R,H,lam,ord,ON,D,P,inside,edge,cen,calm,esc,story,au:()=>au,toggleSound:()=>$('cSnd').onclick(),hemi,sun,wallM,lampPts:lamps[0],trees:forest,pines,
 props:()=>[lady,redL,behind,bigHead,mist,dark,red,...altG,...fogs.map(f=>f.m),...wisps.map(w=>w.m),...ON.map(s=>s.ln)],onExit:()=>{R.setRenderTarget(null);light();marks();size();home()}});
size();light();marks();cam.position.set(-500,900,1400);O.target.set(-20,0,60);home();if(calm||location.hash)anim.d=1;
window.BGM&&BGM(()=>au,()=>{const m=horror.on?horror.mode:'';return m=='in'?horror.dorm.music:{k:m=='walk'?horror.hush?'hush':'walk':m?'cut':'map'}});
window.__map={horror,frame,cam,O,go,flyTo,R};
requestAnimationFrame(frame);
}catch(e){console.error(e);$('gl').hidden=$('ctl').hidden=true;list();$('shT').textContent='這個瀏覽器無法顯示 3D，先看清單'}
const b=$('boot');b.style.opacity=0;b.style.pointerEvents='none';setTimeout(()=>b.remove(),700);
const h=location.hash.slice(1);if(h=='walk'&&horror)horror.gate();else if(h=='why')why();else if(h&&ST.some(s=>s.id==h))story(h);else if(innerWidth>=820)list();
}
