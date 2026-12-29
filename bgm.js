// 背景音樂：全部即時合成、旋律原創。跟著場景換，音量壓低
window.BGM=(au,where)=>{
let sd=20261;const r=(a=1,b=0)=>{sd=(sd*48271)%2147483647;return b+(a-b)*(sd/2147483647)};
let c=null,M=null,rv=null,cur=null,name='',ten=null,tenV=0,VOL=.4;const N=m=>440*Math.pow(2,(m-69)/12);
function init(){const a=au();if(!a||c==a.c)return!!c;c=a.c;M=c.createGain();M.gain.value=0;const lim=c.createDynamicsCompressor();lim.threshold.value=-22;lim.ratio.value=6;lim.attack.value=.02;lim.release.value=.4;M.connect(lim).connect(c.destination);
 const L=c.sampleRate*3.4|0,b=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0;for(let i=0;i<L;i++){y+=(r(1,-1)-y)*(.5-.42*i/L);d[i]=y*Math.pow(1-i/L,2.6)}}rv=c.createConvolver();rv.buffer=b;const w=c.createGain();w.gain.value=.9;rv.connect(w).connect(M);return true}
// ---- 樂器 ----
const env=(g,t,a,p,d,rel)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.setTargetAtTime(p*.55,t+a,d*.5);g.gain.setTargetAtTime(0,t+d,rel)};
// 音樂盒：三個泛音，起音硬、尾音長
function box(o,m,t,v,de=0){const f=N(m);for(const[k,a,d]of[[1,1,1.7],[2.01,.3,.8],[5.42,.11,.22]]){const s=c.createOscillator(),g=c.createGain();s.frequency.value=f*k;s.detune.value=de+r(5,-5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.004);g.gain.setTargetAtTime(0,t+.01,d*.42);s.connect(g).connect(o);s.start(t);s.stop(t+d*2.6)}}
// 走音鋼琴：兩條弦差幾分音，越高頻衰得越快
function pno(o,m,t,v){const f=N(m);for(const q of[-6,5])for(let h=1;h<7;h++){const s=c.createOscillator(),g=c.createGain(),d=3.4/h;s.frequency.value=f*h*(1+h*h*.0004);s.detune.value=q+r(3,-3);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.5/(h*h*.8+.2),t+.006);g.gain.setTargetAtTime(0,t+.01,d*.5);s.connect(g).connect(o);s.start(t);s.stop(t+d*3)}}
// 簧風琴：老、慢、會飄
function reed(o,m,t,d,v,wow){for(const[k,q,a]of[[1,-7,1],[1,8,.8],[2,3,.35],[.5,0,.4]]){const s=c.createOscillator(),g=c.createGain();s.type=k==2?'triangle':'sawtooth';s.frequency.value=N(m)*k;s.detune.value=q;if(wow)wow.connect(s.detune);env(g,t,.12,v*a,d,.16);s.connect(g).connect(o);s.start(t);s.stop(t+d+1.2)}}
const lp=(f,q=.7,ty='lowpass')=>{const b=c.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=q;return b},gn=v=>{const g=c.createGain();g.gain.value=v;return g};
// 持續音：回傳可以停掉的節點
function drone(o,L,f0,v,sw=.05){const st=[],F=lp(f0,.8),g=gn(v),l=c.createOscillator(),lg=gn(f0*.45);l.frequency.value=sw;l.connect(lg).connect(F.frequency);l.start();st.push(l);for(const[m,ty,a,de]of L){const s=c.createOscillator(),q=gn(a);s.type=ty;s.frequency.value=N(m);s.detune.value=de;s.connect(q).connect(F);s.start();st.push(s)}F.connect(g).connect(o);return st}
function hiss(o,f,q,v){const b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=r(1,-1);const s=c.createBufferSource();s.buffer=b;s.loop=true;s.connect(lp(f,q,'bandpass')).connect(gn(v)).connect(o);s.start();return[s]}
// ---- 旋律（D 小調，原創）----
const SONG=[[62,1.5],[64,.5],[65,1],[69,1],[70,1.5],[69,.5],[67,2],[65,1],[67,.5],[65,.5],[64,1],[61,1],[62,3],[0,1],[69,1.5],[69,.5],[72,1],[70,1],[69,1],[67,.5],[65,.5],[64,2],[65,1],[64,.5],[62,.5],[64,1],[58,1],[57,3.4],[0,2]],
 CH=[[50,57,65],[55,58,62],[45,52,61],[50,57,62],[53,57,65],[43,55,58],[50,53,56],[45,49,58]],
 LUL=[[69,1],[72,1],[69,1],[67,2],[65,1],[64,1],[67,1],[64,1],[62,3],[65,1],[69,1],[65,1],[64,2],[62,1],[61,1],[64,1],[67,1],[62,3]];
// ---- 場景 ----
const SC={
map(o){const st=[...drone(o,[[38,'triangle',.5,0],[38,'triangle',.5,7],[45,'triangle',.3,-4],[53,'sine',.3,0],[60,'sine',.12,5]],420,.03,.04)];let t=c.currentTime+3,i=0;const PH=[[74,77,76],[69,74],[77,76,69,70],[62,69],[81,80,76],[70,69,65]];return{st,go(n){while(t<n){const p=PH[i++%PH.length];p.forEach((m,k)=>box(o,m,t+k*.62+r(.05),.075*(1-k*.14),-14));if(i%3==0)pno(o,38-(i%2)*2,t+2.4,.06);t+=7.5+r(4)}}}},
walk(o){const st=[...drone(o,[[33,'triangle',.5,0],[34,'triangle',.22,0],[45,'sine',.4,5]],260,.028,.03)];
 // 老廣播喇叭：窄頻、些微破音、操場回音
 const sp=gn(1),hp=lp(420,.7,'highpass'),l2=lp(2300,.9),pk=lp(1150,1.1,'peaking'),ws=c.createWaveShaper(),far=lp(1700,.5),og=gn(.085);pk.gain.value=7;const cv=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cv[i]=Math.tanh(x*2.4)*.8}ws.curve=cv;sp.connect(hp).connect(l2).connect(pk).connect(ws).connect(far).connect(og);og.connect(gn(.5)).connect(o);og.connect(rv);for(const[d,v]of[[.27,.5],[.46,.34],[.83,.2]]){const D=c.createDelay(1),g=gn(v);D.delayTime.value=d;og.connect(D).connect(g).connect(o);g.connect(rv)}
 const wow=gn(1),w1=c.createOscillator(),w2=c.createOscillator(),a1=gn(16),a2=gn(9);w1.frequency.value=.23;w2.frequency.value=.71;w1.connect(a1).connect(wow);w2.connect(a2).connect(wow);w1.start();w2.start();st.push(w1,w2,...hiss(gate=gn(0),1500,.6,.05));gate.connect(sp);
 let t=c.currentTime+9,B=1.16;return{st,go(n){while(t<n){const t0=t;gate.gain.setTargetAtTime(1,t0-1.4>c.currentTime?t0-1.4:c.currentTime,.3);let u=t0;SONG.forEach(([m,b],k)=>{const d=b*B*(1+Math.max(0,k-22)*.045);if(m)reed(sp,m,u,d*.94,.1,wow);u+=d});CH.forEach((h,k)=>h.forEach(m=>reed(sp,m,t0+k*4*B,4*B*.95,.032,wow)));gate.gain.setTargetAtTime(0,u+.6,.5);t=u+38+r(26)}}}},
cut(o){return{st:drone(o,[[26,'triangle',.6,0],[38,'triangle',.4,0],[39,'triangle',.3,3],[45,'sine',.4,0]],300,.03,.07),go(){}}},
dorm(o){const st=[...drone(o,[[26,'triangle',.5,0],[38,'triangle',.4,-4],[38.35,'triangle',.4,0],[50,'sine',.35,6]],300,.032,.035),...hiss(o,210,1.2,.02)];
 // 緊張層：半音疊在一起的高弦
 ten=gn(0);const tl=lp(1500,.6),tr=gn(.7),lf=c.createOscillator(),la=gn(.3);lf.frequency.value=5.3;lf.connect(la).connect(tr.gain);lf.start();st.push(lf);for(const[m,de]of[[74,0],[75,6],[75,-7],[80,4],[81,-5]]){const s=c.createOscillator(),g=gn(.2);s.type='sawtooth';s.frequency.value=N(m);s.detune.value=de;s.connect(g).connect(tl);s.start();st.push(s)}tl.connect(tr).connect(ten);ten.connect(gn(.6)).connect(o);ten.connect(rv);
 let t=c.currentTime+5,i=0;const P=[[38],[50,51],[45],[62,61],[36],[53,50],[57],[44,45],[38,65]];return{st,go(n){while(t<n){const p=P[i++%P.length];p.forEach((m,k)=>pno(o,m,t+k*(.9+r(.3)),.085*(k?.7:1)));if(i%4==2)box(o,86-(i%3),t+3.1,.02,-30);t+=8.5+r(6)}}}},
lull(o,x){const st=drone(o,[[38,'triangle',.4,0],[45,'triangle',.35,4]],220,.02,.05);let t=c.currentTime+1.6,i=0;return{st,go(n,x){const ph=x&&x.ph||0;while(t<n){const[m,b]=LUL[i%LUL.length],B=.78+ph*.17+(i%LUL.length)*.006;if(!(ph==2&&r()<.24))box(o,m+12,t,.05,-22-ph*16+(ph==2&&r()<.12?-90:0));if(i%LUL.length%6==0)box(o,[50,45,53][i/6%3|0],t,.034,-20);t+=b*B;i++;if(i%LUL.length==0)t+=2.4+ph*1.6}}}},
dawn(o){const g=gn(0);g.connect(o);g.connect(rv);const t=c.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+3.5);[[53,60,69],[55,62,70],[57,65,72]].forEach((h,k)=>h.forEach(m=>{for(const q of[-6,6]){const s=c.createOscillator(),e=c.createGain();s.type='triangle';s.frequency.value=N(m);s.detune.value=q;env(e,t+k*3.4,1.6,.013,3.6+(k==2?3:0),1.4);s.connect(e).connect(g);s.start(t+k*3.4);s.stop(t+k*3.4+13)}}));[81,84,89].forEach((m,k)=>box(g,m,t+4.2+k*.8,.012));return{st:[],go(){}}}};
function swap(n,x){if(cur){const o=cur;o.g.gain.cancelScheduledValues(c.currentTime);o.g.gain.setTargetAtTime(0,c.currentTime,n=='hush'?.03:1.1);setTimeout(()=>{for(const s of o.p.st)try{s.stop()}catch(e){}o.g.disconnect()},n=='hush'?400:6000);cur=null;ten=null}
 name=n;if(!SC[n])return;const g=gn(0);g.connect(M);g.connect(rv);const p=SC[n](g,x);g.gain.setTargetAtTime(1,c.currentTime,n=='lull'||n=='dawn'?.4:1.6);cur={g,p}}
let w=null;function tick(){const a=au();w=where();if(a&&a.on&&w&&init()){M.gain.setTargetAtTime(VOL,c.currentTime,.5);if(w.k!=name)swap(w.k,w);if(ten){const v=w.x||0;if(v!=tenV){tenV=v;ten.gain.setTargetAtTime(v*.02,c.currentTime,v?1.2:1.8)}}if(cur)cur.p.go(c.currentTime+2.5,w)}else if(c&&M)M.gain.setTargetAtTime(0,c.currentTime,.15);setTimeout(tick,w&&w.x?90:300)}
let gate;tick();return{get scene(){return name},set vol(v){VOL=v}}};
