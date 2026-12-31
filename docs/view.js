'use strict';
// Draws the game and all the small things that make it feel alive.
const TITLES=['MISSED CALLS','THE LOGIN PAGE','BAD READINGS','REFRESH, REFRESH, REFRESH','THE QUEUE RAN OUT','NO BREAKS'];
const APPS=[['DHAKA VOICE','VOICEMAIL FOR ANDROID'],['DHAKA WI-FI','LOGS IN TO THE CAMPUS WIFI FOR YOU'],['TRAVERSE-CHECKER','CATCHES A BAD SURVEY IN THE FIELD'],['EXAM NOTICE BOT','NEW EXAM NOTICES, SENT TO DISCORD'],['CLIAMP AUTOPLAY','KEEPS THE MUSIC GOING'],['CLIAMP POMODORO','STOPS THE MUSIC FOR A BREAK']];
const AC=['#ff8c1a','#2e7fe0','#49b84a','#17b3a3','#e63946','#ffd23f'];
const BC=[['#d9694a','#a8452f','#f3977a'],['#e8a33d','#b87421','#ffce7a'],['#b3a68f','#83765f','#d6cbb3'],['#4f8f7e','#2f6356','#7fbfa9'],['#2f3440','#14171e','#ff8c1a'],['#2f7f9a','#174c62','#66b7cd']];
const FL=['#2e7fe0','#ffffff','#e63946','#49b84a','#ffd23f'];
const ln=(c,x0,y0,x1,y1,k)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;c.fillStyle=k;for(let n=0;n<900;n++){c.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const q=2*e;if(q>=dy){e+=dy;x0+=sx}if(q<=dx){e+=dx;y0+=sy}}};
const circ=(c,x,y,r,k,t=1)=>{c.fillStyle=k;const n=Math.max(12,r*7|0);let a,b;for(let i=0;i<n;i++){const u=Math.round(x+r*Math.cos(i/n*6.2832)),v=Math.round(y+r*Math.sin(i/n*6.2832));if(u!==a||v!==b)c.fillRect(u,v,t,t);a=u;b=v}};
const wire=(c,x0,y0,x1,y1,sag,k)=>{c.fillStyle=k;const n=Math.abs(x1-x0)|0;for(let i=0;i<=n;i++){const u=i/n;c.fillRect(Math.round(x0+(x1-x0)*u),Math.round(y0+(y1-y0)*u+sag*4*u*(1-u)),1,1)}};
const tints={};function tint(s,k){const id=(s.id=s.id||(tints.n=(tints.n||0)+1))+k;if(!tints[id]){const o=mk(s.width,s.height);o.x.drawImage(s,0,0);o.x.globalCompositeOperation='source-in';R(o.x,0,0,s.width,s.height,k);tints[id]=o}return tints[id]}
let LV,GROUND,MASK,TMP,DARK,GLOW,RAY,TREE,BUSH,TANKS,BLK,HOUSE,ROOMBG;
function art2(){
  A.plant=spr(`....g...g...
.g..lg.gl.g.
.lg.gggg.gl.
..ggglggggg.
.gGgggggGgg.
..GgGggGgG..
..uuuuuuuu..
...uuuuuU...
...uuuuuU...
....uuuU....`);
  A.plant2=spr(`...oo...oo..
..oyyo.oyyo.
..oyoo.ooyo.
...oog.goo..
.oo.gg.g.oo.
oyyogGggoyyo
.oo.gGgg.oo.
..uuuuuuuu..
...uuuuuU...
...uuuuuU...
....uuuU....`);
  A.dish=spr(`.qWWq.......
qWWWWq...r..
WWWWWWq.Q...
qWWWWWWQ....
.qWWWWWWq...
..qqWWWWq...
....qqqq....
.....QQ.....
.....QQ.....
....QQQQ....`);
  TREE=[treeS(56,64,['#1f7a35','#3fb34f','#a4e65c'],3),treeS(54,60,['#c23a1c','#f0602e','#ffb04a'],7,['#ffd23f','#fff2d1','#49b84a'])];
  BUSH=mk(34,20);blobs(BUSH.x,17,12,11,['#0f3a40','#1c5c55','#3f8f74'],4);
  GLOW=[56,30,20].map(r=>{const c=mk(r*2,r*2);for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){const d=Math.hypot(x-r+.5,y-r+.5)/r;if(d<1){const v=cl((1-d)*1.5),q=Math.floor(v*4+bay(x,y))/4;if(q>0)R(c.x,x,y,1,1,`rgba(0,0,0,${Math.min(1,q)})`)}}return c});
  RAY=[...Array(6)].map((_,i)=>{const c=mk(180,180);for(let y=0;y<180;y++)for(let x=0;x<180;x++){const u=x-90,v=y-90,d=Math.hypot(u,v);if(d>88||d<10)continue;const a=((Math.atan2(v,u)/(Math.PI/6)+i/3)%2+2)%2;if(a<1&&1-d/88>bay(x,y)*.95)R(c.x,x,y,1,1,'#fff4c2')}return c});
  MASK=mk(VW*2+80,VH);for(let x=0;x<80;x++)for(let y=0;y<VH;y++)if((x+10*Math.sin(y/17))/80>bay(x,y))R(MASK.x,VW+x,y,1,1,'#000');R(MASK.x,VW+80,0,VW,VH,'#000');
  TMP=mk(VW,VH);DARK=mk(VW,VH);
  TANKS=[0,1].map(o=>{const c=mk(34,42),x=c.x,k=['#0d0f14','#1d2027','#2c313c','#454d5c','#6b7687','#454d5c','#2c313c','#23272f','#1d2027','#14161c'];
    for(let i=0;i<30;i++)R(x,2+i,11,1,31,k[Math.min(9,i/3|0)]);for(let y=17;y<42;y+=8){R(x,1,y,32,2,'#11141a');R(x,8,y,8,1,'#5a6474')}
    if(o){R(x,2,8,30,4,'#454d5c');R(x,5,9,24,2,'#0f4a5c');R(x,8,9,14,1,'#5fd6c8');R(x,26,0,3,9,'#2c313c');R(x,27,0,1,9,'#6b7687')}else{for(let i=0;i<5;i++)R(x,4+i*1.6,11-i*1.4,26-i*3.2,2,k[2+(i>>1)]);R(x,12,2,10,4,'#2c313c');R(x,13,2,5,1,'#6b7687')}
    R(x,13,24,7,8,'#5fc3f0');R(x,15,22,3,2,'#5fc3f0');R(x,16,21,1,1,'#5fc3f0');R(x,14,26,1,4,'#d6f4ff');return outline(c)});
  const B=f=>{const c=mk(16,16);f(c.x);return c},fr=(x,m,d,l)=>{R(x,0,0,16,16,INK);R(x,1,1,14,14,m);R(x,1,1,14,1,l);R(x,1,1,1,14,l);R(x,1,14,14,1,d);R(x,14,1,1,14,d)};
  BLK={brk:BC.map((k,z)=>B(x=>{fr(x,k[0],k[1],z===4?'#4a5160':k[2]);if(z===4){for(let i=3;i<13;i+=2)for(let j=3;j<13;j+=2)R(x,i,j,1,1,'#0f1116');R(x,1,1,14,1,k[2])}else{R(x,1,5,14,1,k[1]);R(x,1,10,14,1,k[1]);R(x,7,1,1,4,k[1]);R(x,4,6,1,4,k[1]);R(x,11,6,1,4,k[1]);R(x,7,11,1,3,k[1]);R(x,2,2,4,1,k[2]);R(x,8,2,5,1,k[2]);R(x,5,7,5,1,k[2])}})),
    stm:B(x=>{R(x,0,2,16,14,INK);R(x,1,0,14,3,INK);R(x,2,1,12,2,'#f3d596');R(x,1,3,14,12,'#dcab62');for(const y of[5,9,13])R(x,1,y,14,1,'#a9743a');R(x,1,3,14,1,'#f9e3b0');for(let i=2;i<15;i+=3)R(x,i,6,1,3,'#c58f4c'),R(x,i+1,10,1,3,'#c58f4c');R(x,1,3,1,12,'#f3d596');R(x,14,3,1,12,'#a9743a')}),
    used:B(x=>{fr(x,'#8d97a3','#626d7a','#b3bfca');for(const[i,j]of[[3,3],[12,3],[3,12],[12,12]])R(x,i,j,1,1,INK)}),
    app:[0,1,2].map(i=>B(x=>{fr(x,['#ffd23f','#ffdc62','#ffe78a'][i],'#d98a12','#fff6c9');for(const[a,b]of[[2,2],[13,2],[2,13],[13,13]])R(x,a,b,1,1,'#b86f0a');const y=3+(i>1?1:i);R(x,6,y,4,4,INK);for(let k=0;k<4;k++)R(x,4+k,y+4+k,8-k*2,1,INK);R(x,4,12,8,1,INK)}))};
  HOUSE=(()=>{const c=mk(92,86),x=c.x;R(x,10,42,72,44,'#b9553f');for(let y=44;y<86;y+=4)for(let i=10+(y%8?0:4);i<80;i+=8)if((i*5+y)%7<3)R(x,i,y,5,2,(i+y)%3?'#cc6b52':'#9c4231');R(x,14,20,64,24,'#ffe9c4');R(x,74,20,4,24,'#dcc08f');R(x,78,42,4,44,'#8f3b2b');
    for(let k=0;k<13;k++)R(x,8+k*2,22-k,76-k*4,1,k%3?'#8a3f2f':'#b25a43');R(x,2,40,88,4,'#7a3426');R(x,2,40,88,1,'#c06a50');for(let i=4;i<88;i+=6)R(x,i,43,3,2,'#5b2519');R(x,62,4,8,14,'#a94c38');R(x,61,3,10,2,'#dcc08f');
    const w=(a,b,s)=>{R(x,a-2,b-2,s+4,16,'#5a321c');R(x,a,b,s,12,'#ffd76a');R(x,a,b,s,4,'#fff1b0');for(let i=a+3;i<a+s;i+=4)R(x,i,b,1,12,'#8a5a2b');R(x,a,b+6,s,1,'#8a5a2b');R(x,a-3,b+13,s+6,2,'#7b4a2c')};w(22,25,12);w(42,25,12);w(60,25,12);w(56,54,16);
    R(x,22,52,20,34,'#5a321c');R(x,24,54,16,32,'#ffe08a');R(x,24,54,7,32,'#8a5a2b');R(x,25,56,5,12,'#6b4226');R(x,25,71,5,12,'#6b4226');R(x,29,69,1,2,'#ffd23f');return outline(c)})();
  ROOMBG=sky(['#0a4a5a','#0e6c7c','#1a9aa2','#58cfc4'],170);for(let i=0;i<5;i++)for(let y=0;y<150;y++)for(let x=0;x<13;x++)if(bay(x,y)<.3-y/600)R(ROOMBG.x,40+i*56+y*.35+x,y,1,1,'#9ff0e0');
}
const newView=S=>({f:0,cx:0,pt:[],bump:{},cat:{q:[],x:10,y:S.p.y,d:1,m:0,on:1},panel:0,pk:0,px:0,birds:{},lamp:{},near:{},zn:-1,zt:0,cloth:0,mus:1,spin:0,run:0,shake:0,iris:1,wave:0,rest:0,snd:0});
const P=(V,x,y,vx,vy,g,l,c,s=2,o)=>V.pt.push({x,y,vx,vy,g,l,L:l,c,s,...o});
let vr=rng(4);const rr=(a,b)=>a+vr()*(b-a);
function puff(V,x,y,n,cs,v=1.6,g=.05,l=22,s=2){for(let i=0;i<n;i++){const a=vr()*6.28,k=v*(.35+vr()*.65);P(V,x,y,Math.cos(a)*k,Math.sin(a)*k-.4,g,l*(.6+vr()*.6),cs[i%cs.length],s)}}
const say=(V,x,y,t,c='#fff')=>P(V,x,y,0,-.55,0,46,c,1,{t});
const ECOL=[['#49b84a','#3d4856','#e63946'],['#ffffff','#2e7fe0','#dde6ea'],['#ffd23f','#96622f','#86e3f7'],['#2e7fe0','#86e3f7','#ffffff'],['#b3bfca','#7b8896','#ffffff'],['#e63946','#ffffff','#ffd23f']];
function ev(S,V,n,a,b,c){
  const p=S.p,z=zoneOf(p.x);
  if(V.snd)sfx(n==='land'?'':n,n==='stomp'?b:a);
  if(n==='jump')puff(V,p.x+5,p.y+PH,5,['#fff','#e9f0f2'],1.1,.02,14);
  else if(n==='land'){if(a>3)puff(V,p.x+5,p.y+PH,5,['#fff','#e9f0f2'],1.1,.01,13)}
  else if(n==='momo')puff(V,a.x+5,a.y+4,5,['#fff2d1','#ffd23f','#fff'],1.2,.03,18,1);
  else if(n==='stomp'){puff(V,a.x+EW[a.t]/2,a.y+EH[a.t]/2,12,ECOL[a.t],2.2,.1,26);say(V,a.x+EW[a.t]/2,a.y-6,'+'+b,'#ffd23f');V.shake=4}
  else if(n==='brk'){V.shake=4;const k=BC[z];for(let i=0;i<9;i++)P(V,a*16+8,b*16+8,rr(-1.8,1.8),rr(-3.4,-.6),.2,40,k[i%3],3)}
  else if(n==='stm'){V.bump[b*COLS+a]=10;P(V,a*16+3,b*16-6,0,-2.6,.16,30,0,0,{sp:A.momo});for(let i=0;i<5;i++)P(V,a*16+rr(2,14),b*16-2,rr(-.2,.2),rr(-.9,-.4),-.005,30,'rgba(255,255,255,.75)',2)}
  else if(n==='bonk')V.bump[b*COLS+a]=7;
  else if(n==='app'){V.bump[c*COLS+b]=12;V.panel=1;V.pk=a;V.shake=6}
  else if(n==='fixed'){V.wave={x:p.x+5,y:p.y+8,t:0,c:AC[a]};puff(V,p.x+5,p.y+4,18,[AC[a],'#fff','#ffd23f'],3,.06,34);if(a===1)V.wall=1}
  else if(n==='convert'){puff(V,a.x+EW[a.t]/2,a.y+EH[a.t]/2,14,['#fff','#fff2d1',...ECOL[a.t]],2,.02,28);P(V,a.x+3,a.y,0,-2,.05,44,0,0,{sp:A.momo})}
  else if(n==='sleep')say(V,a.x+8,a.y-8,'ZZZ','#bfeef2');
  else if(n==='hurt'){V.shake=8;for(let i=0;i<a;i++)P(V,p.x,p.y,rr(-2.2,2.2),rr(-3.6,-1.6),.16,50,0,0,{sp:A.momo});puff(V,p.x+5,p.y+8,8,['#e63946','#fff'],2,.05,20)}
  else if(n==='boing'){V.cloth=16;V.cx0=p.x}
  else if(n==='umb'){say(V,p.x+5,p.y-14,'UMBRELLA!');puff(V,p.x+5,p.y,10,['#ffd23f','#e63946','#fff'],2,.04,26)}
  else if(n==='tea'){say(V,p.x+5,p.y-14,'CHIYA!','#ffd23f');puff(V,p.x+5,p.y,14,['#cc5c0c','#fff2d1','#ffd23f'],2.4,.04,30);V.shake=5}
  else if(n==='blown')P(V,p.x-6,p.y-18,1.4,-1.6,-.01,110,0,0,{sp:A.umb,sw:1});
  else if(n==='popup')puff(V,a.x+11,a.y+7,8,['#fff','#2e7fe0'],1.6,0,16);
  else if(n==='spawn')puff(V,a.x+8,a.y+8,6,['#86e3f7','#fff'],1.4,0,16);
  else if(n==='fall'){puff(V,p.x+5,Math.min(VH-6,p.y),14,['#fff','#86e3f7'],2.4,.03,28);V.cat.q=[]}
  else if(n==='warp'){V.iris=1;V.cat.hide=p.room}
  else if(n==='home')for(let i=0;i<70;i++)P(V,p.x+rr(-70,90),p.y-rr(30,130),rr(-.5,.5),rr(-.4,.4),.018,150,['#e63946','#ffd23f','#49b84a','#2e7fe0','#ff8c1a','#fff'][i%6],2);
}
function vstep(S,V){
  const p=S.p,f=++V.f,z=zoneOf(p.x);
  if(p.room)V.cx=ROOM*TW;else{const t=cl(p.x+5-140+p.d*14+p.vx*9,0,293*TW-VW),d=t-V.cx;V.cx=Math.abs(d)>420?t:V.cx+d*.085}
  if(V.iris>0)V.iris=Math.max(0,V.iris-.035);
  const quiet=(z===4&&!(S.fix[4]&&S.f-S.fix[4]>FREEZE))||(S.fix[5]&&S.f-S.fix[5]>FREEZE);V.mus+=((quiet?0:1)-V.mus)*.05;V.spin+=V.mus;
  V.mode=S.fix[5]&&S.f-S.fix[5]>FREEZE?'night':quiet?'off':'play';
  for(const q of V.pt){q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;q.l--;if(q.sw)q.x+=Math.sin(f/8)*1.2}V.pt=V.pt.filter(q=>q.l>0);
  for(const k in V.bump)if(--V.bump[k]<=0)delete V.bump[k];
  if(V.shake>0)V.shake--;if(V.cloth>0)V.cloth--;if(V.panel>0&&++V.panel>250)V.panel=0;if(V.wave&&++V.wave.t>60)V.wave=0;if(V.wall&&++V.wall>70)V.wall=0;
  if(S.fr>0)return;
  if(p.on&&Math.abs(p.vx)>.2){const o=V.run;V.run+=Math.abs(p.vx)*.105;if((o|0)!==(V.run|0)&&(V.run|0)%2===0)P(V,p.x+5-p.d*5,p.y+PH-2,-p.d*.35,-.25,0,11,p.pow?'#ffd23f':'rgba(255,255,255,.8)',2)}
  if(p.pow&&f%3===0)P(V,p.x+rr(0,10),p.y+rr(0,16),-p.d*.4,-.3,0,18,['#ffd23f','#ff8c1a','#e63946','#86e3f7','#a9e34b'][f/3%5|0],2);
  V.rest=Math.abs(p.vx)<.1&&p.on?V.rest+1:0;
  // the cat runs where you ran
  const C=V.cat,q=C.q,la=q[q.length-1];
  if(!p.warp&&!p.room){if(!la||Math.abs(la.x-p.x)+Math.abs(la.y-p.y)>.3)q.push({x:p.x,y:p.y,d:p.d});C.m=0;if(q.length>(S.done?9:23)){const n=q.length>40?2:1;let t;for(let i=0;i<n;i++)t=q.shift();C.m=Math.abs(t.x-C.x)>.2;C.up=t.y<C.y-.3||t.y>C.y+1.4;C.x=t.x;C.y=t.y;C.d=t.d}}
  if(z!==V.zn&&!p.room){V.zn=z;V.zt=130}if(V.zt>0)V.zt--;
  for(const d of LV.de){
    const a=Math.abs(p.x-d.x);if(a>260)continue;
    if(d.k==='pigeons'&&a<50&&!V.birds[d.x]){V.birds[d.x]=f}
    if(d.k==='lamp'||d.k==='home')V.lamp[d.x]=cl((V.lamp[d.x]||0)+(a<96||p.x>d.x?.05:0));
    if(['goat','dog','frog'].includes(d.k)){const w=V.near[d.x]||0;if(a<44&&!w){V.near[d.x]=f;if(V.snd)sfx(d.k==='goat'?'meh':d.k==='frog'?'ribbit':'');if(d.k==='goat')say(V,d.x+14,d.y-22,'MEH')}}
  }
  if(V.snd&&f%74===0&&S.en.some(e=>e.t===0&&!e.s&&Math.abs(e.x-p.x)<170))sfx('ring');
  if(z===4&&V.mus>.6&&f%16===0){const d=LV.de.filter(d=>d.k==='speaker'&&Math.abs(d.x-V.cx-160)<200);if(d.length){const s=d[f/16%d.length|0];P(V,s.x+rr(2,16),s.y-34,rr(-.3,.3),-.7,-.003,60,['#ffd23f','#fff','#86e3f7','#a9e34b'][f/16%4|0],1,{note:1})}}
}
const rain=(S,V)=>cl((V.cx+230-ZX[3]*TW)/170)*(1-cl((V.cx+60-ZX[4]*TW)/120))*(S.fix[3]?cl(1-(S.f-S.fix[3]-FREEZE)/80):1);
const DEC={
  plant(c,x,y){put(c,A.plant,x,y-10)},plant2(c,x,y){put(c,A.plant2,x,y-11)},dish(c,x,y){R(c,x+5,y-20,2,20,'#7b8896');put(c,A.dish,x,y-28)},
  stair(c,x,y){R(c,x-1,y-31,30,31,INK);R(c,x,y-30,28,30,'#fff0d2');R(c,x+23,y-30,5,30,'#dcc39a');R(c,x-2,y-33,32,4,'#c4583f');R(c,x-2,y-33,32,1,'#f6a98d');R(c,x+5,y-22,12,22,'#1b4d9c');R(c,x+6,y-21,10,21,'#2e7fe0');R(c,x+8,y-18,6,7,'#86e3f7');R(c,x+14,y-9,1,2,'#ffd23f')},
  flags(c,x,y,f,d){R(c,x,y-58,2,58,'#8f5c36');R(c,x+d.w,y-52,2,52,'#8f5c36');wire(c,x+1,y-57,x+d.w,y-51,10,'#5f3b1c');for(let i=0;i<15;i++){const u=(i+.6)/15.4,X=x+d.w*u,Y=y-57+6*u+40*u*(1-u),w=Math.sin(f/11+i*.8);R(c,X,Y+1,5,6,FL[i%5]);R(c,X+1,Y+7,4,1+(w>.2),FL[i%5]);R(c,X+(w>0?4:0),Y+2,1,4,'rgba(20,30,50,.22)')}},
  pigeons(c,x,y,f,d,S,V){const t=V.birds[d.x];for(let i=0;i<4;i++){const X=x+[0,11,22,34][i],e=t?f-t-i*3:0;if(e>0){if(e<130)put(c,A.pig[1+(f/4+i&1)],X+e*(1.1+i*.28)*(i%2?1:.8),y-6-e*(1.15+i*.2)-Math.sin(e/9)*3)}else put(c,A.pig[0],X,y-6+((f/14+i*2|0)%5===0?1:0),i%2)}},
  tree(c,x,y,f){c.drawImage(TREE[0],x-20,y-62)},tree2(c,x,y,f){c.drawImage(TREE[1],x-19,y-58)},
  bench(c,x,y){R(c,x,y-10,24,3,INK);R(c,x+1,y-9,22,1,'#d99a5b');R(c,x,y-17,24,5,INK);R(c,x+1,y-16,22,1,'#d99a5b');R(c,x+1,y-14,22,1,'#b5743c');for(const k of[2,19])R(c,x+k,y-17,3,17,INK)},
  bike(c,x,y){circ(c,x+6,y-6,6,INK);circ(c,x+25,y-6,6,INK);circ(c,x+6,y-6,5,'#7b8896');circ(c,x+25,y-6,5,'#7b8896');for(const o of[0,1]){ln(c,x+6,y-6-o,x+12,y-14-o,'#e63946');ln(c,x+12,y-14-o,x+22,y-14-o,'#e63946');ln(c,x+22,y-14-o,x+15,y-6-o,'#e63946');ln(c,x+15,y-6-o,x+6,y-6-o,'#e63946');ln(c,x+25,y-6-o,x+22,y-17-o,'#a3202f')}R(c,x+9,y-18,6,2,INK);R(c,x+20,y-19,6,2,INK)},
  dog(c,x,y,f,d,S,V){const w=V.near[d.x];if(w&&f-w<240){put(c,A.dog[1],x,y-9);R(c,x-1,y-10+(f/5&1),2,2,'#96622f')}else{put(c,A.dog[0],x,y-6+(f/40&1?0:0));if((f>>5)%3===0)txt(c,'Z',x+18,y-14,'#fff',1,0,INK)}},
  goat(c,x,y,f,d,S,V){const w=V.near[d.x];put(c,A.goat[w&&f-w<130?0:(f/60&1)],x,y-10,S.p.x<d.x)},
  paddy(c,x,y,f){for(let i=0;i<20;i++){const s=Math.sin(f/22+i*.5)*1.6,h=9+(i*7)%5;ln(c,x+i*2.6,y,x+i*2.6+s,y-h,i%3?'#8fbf3a':'#c9d94a');R(c,x+i*2.6+s,y-h-2,1,3,'#ffd23f')}},
  hut(c,x,y){},
  tea(c,x,y,f){for(const k of[2,44])R(c,x+k,y-36,3,36,'#5f3b1c');R(c,x-1,y-15,50,15,INK);R(c,x,y-14,48,14,'#b5743c');R(c,x,y-14,48,2,'#e2a868');R(c,x+9,y-10,29,9,'#1f3b33');txt(c,'CHIYA',x+14,y-8,'#fff2d1',1,0,0);R(c,x-4,y-43,56,9,INK);for(let i=0;i<9;i++){R(c,x-3+i*6,y-42,6,6,i%2?'#fff':'#e63946');R(c,x-2+i*6,y-36,4,2,i%2?'#fff':'#e63946')}R(c,x-3,y-42,54,1,'rgba(255,255,255,.4)');R(c,x+8,y-22,10,8,'#b3bfca');R(c,x+9,y-24,8,2,'#7b8896');R(c,x+18,y-21,4,2,'#b3bfca');R(c,x+9,y-21,2,5,'#fff');for(const k of[27,33,39]){R(c,x+k,y-18,4,4,'#fff');R(c,x+k,y-18,4,1,'#cc5c0c')}for(let i=0;i<4;i++){const t=(f/2+i*9)%36;R(c,x+12+Math.sin(t/6+i)*2,y-26-t*.6,2,2,`rgba(255,255,255,${.7-t/60})`)}},
  sign(c,x,y){R(c,x+18,y-16,3,16,'#5f3b1c');R(c,x-3,y-34,46,20,INK);R(c,x-2,y-33,44,18,'#e2b36c');R(c,x-2,y-33,44,1,'#ffdc9e');txt(c,'HOLD JUMP',x+20,y-30,'#5f3b1c',1,1,0);txt(c,'TO FLOAT',x+20,y-22,'#5f3b1c',1,1,0)},
  puddle(c,x,y,f){R(c,x,y+1,30,3,'#2f5f66');R(c,x+3,y+1,24,1,'#a5d3cb');const t=f%34;R(c,x+14-t*.35,y+2,t*.7,1,'rgba(230,250,245,.8)')},
  frog(c,x,y,f,d,S,V){const w=V.near[d.x],t=w?f-w:0,h=t&&t<30?Math.sin(t/30*Math.PI)*16:0,m=t?Math.min(t,30)*.9:0;put(c,A.frog[h>1?1:0],x+m,y-6-h)},
  pole(c,x,y,f){R(c,x,y-104,4,104,'#3a2c24');R(c,x,y-104,1,104,'#6a5443');for(const k of[98,88])R(c,x-12,y-k,28,2,'#3a2c24');R(c,x+5,y-84,9,12,'#50636b');R(c,x+5,y-84,9,1,'#86a5ab');for(let i=0;i<5;i++)circ(c,x+2+(i%2?3:-3),y-76+i*3,5+i%3,'#10181d')},
  pc(c,x,y,f,d,S){const on=S.fix[3]&&S.f-S.fix[3]>FREEZE;R(c,x-4,y-13,40,3,'#96622f');R(c,x-4,y-13,40,1,'#c98d50');for(const k of[-2,31])R(c,x+k,y-10,3,10,'#5f3b1c');R(c,x,y-39,30,26,INK);R(c,x+1,y-38,28,24,'#e9e0c8');R(c,x+1,y-16,28,2,'#c3b797');R(c,x+3,y-36,24,17,INK);R(c,x+4,y-35,22,15,on?'#49b84a':'#bfe6f5');R(c,x+24,y-17,2,1,on?'#49b84a':'#e63946');if(on){txt(c,'NEW!',x+15,y-30,'#fff',1,1,INK)}else{const a=f/7;for(let i=0;i<8;i++)R(c,x+14+5*Math.cos(a+i*.55),y-28+5*Math.sin(a+i*.55),2,2,i>5?'#1b4d9c':'#2e7fe0')}},
  speaker(c,x,y,f,d,S,V){const b=V.mus*Math.exp(-(f%30)/9);R(c,x-1,y-35,22,35,INK);R(c,x,y-34,20,34,'#2b303b');R(c,x,y-34,20,1,'#565e6e');R(c,x,y-34,1,34,'#444b59');disc(c,x+10,y-12,8,'#14161c');disc(c,x+10,y-12,6+b*1.6,'#ff8c1a');disc(c,x+10,y-12,4+b,'#1d2027');disc(c,x+10,y-12,1.5,'#7b8896');disc(c,x+10,y-26,4,'#14161c');disc(c,x+10,y-26,2+b*1.4,'#ffd23f')},
  mic(c,x,y){R(c,x+4,y-28,1,28,'#b3bfca');R(c,x,y-2,9,2,'#7b8896');R(c,x+2,y-33,5,6,INK);R(c,x+3,y-32,3,4,'#dde6ea')},
  lamp(c,x,y,f,d,S,V){const l=V.lamp[d.x]||0;R(c,x+2,y-46,3,46,INK);R(c,x+3,y-46,1,46,'#4d6673');R(c,x,y-3,7,3,INK);R(c,x-2,y-56,11,10,INK);R(c,x-1,y-55,9,8,l>.5?'#ffe08a':'#33505c');if(l>.5)R(c,x+1,y-54,5,5,'#fffbe0');R(c,x-3,y-58,13,2,INK)},
  bush(c,x,y){c.drawImage(BUSH,x,y-18)},
  fence(c,x,y,f,d){R(c,x,y-9,d.w,2,'#8fb3ad');for(let i=0;i<d.w;i+=8){R(c,x+i,y-14,4,14,INK);R(c,x+i+1,y-13,2,13,'#bcd6cf')}},
  home(c,x,y,f,d,S,V){for(let i=0;i<5;i++){const t=(f/2+i*13)%65;disc(c,x+66+Math.sin(t/9+i)*3+t*.12,y-84-t*.55,2+t/18,`rgba(190,214,220,${.5-t/140})`)}c.drawImage(HOUSE,x-1,y-86);for(let i=0;i<22;i++){const u=i/21,X=x+3+u*86,Y=y-44+7*Math.sin(u*Math.PI*4)**2,k=['#e63946','#ffd23f','#49b84a','#86e3f7','#ff8c1a'][i%5],o=(f/16+i|0)%3;R(c,X,Y,2,3,o?k:'#fff')}R(c,x+18,y-3,28,3,'#8fb3ad');R(c,x+18,y-3,28,1,'#d5e8e2')}
};
function block(c,img,x,y,V,i){const b=V.bump[i];c.drawImage(img,x,y-(b?Math.round(Math.sin(Math.min(1,b/10)*Math.PI)*6):0))}
function wall(c,x,y,ok,f){
  R(c,x-1,y-2,50,148,INK);R(c,x,y,48,144,'#ffffff');R(c,x,y,48,11,ok?'#49b84a':'#2e7fe0');R(c,x,y,48,1,ok?'#a9e34b':'#86e3f7');R(c,x+38,y+2,7,7,'#e63946');raw(c,'X',x+40,y+3,'#fff',1);R(c,x+3,y+4,2,2,'#fff');R(c,x+7,y+4,2,2,'#fff');
  if(ok){disc(c,x+24,y+58,15,'#49b84a');for(const o of[0,1,2]){ln(c,x+16,y+57+o,x+22,y+63+o,'#fff');ln(c,x+22,y+63+o,x+33,y+51+o,'#fff')}txt(c,'CONNECTED',x+24,y+82,'#23713c',1,1,0);return}
  txt(c,'LOGIN',x+24,y+19,INK,2,1,0);for(const k of[38,58]){R(c,x+4,y+k,40,13,INK);R(c,x+5,y+k+1,38,11,'#eef3f6')}raw(c,'080BCE',x+8,y+42,'#7b8896',1);for(let i=0;i<6;i++)R(c,x+8+i*4,y+64,2,2,INK);if(f>>4&1)R(c,x+33,y+61,1,7,INK);R(c,x+8,y+78,32,13,INK);R(c,x+9,y+79,30,11,'#e63946');txt(c,'SIGN IN',x+24,y+82,'#fff',1,1,0);txt(c,'SESSION',x+24,y+100,'#e63946',1,1,0);txt(c,'EXPIRED',x+24,y+108,'#e63946',1,1,0);txt(c,'AGAIN',x+24,y+122,'#7b8896',1,1,0);
}
function enemy(c,e,x,y,f,S){
  const l=e.vx<0;
  if(e.s===1){const h=Math.max(3,EH[e.t]*(1-e.c/9)|0);if(e.c<12){const s=[A.phone[0],A.popup[0],A.tri,A.wheel[0],A.ghost[0],A.clock[0]][e.t],w=EW[e.t]+2+Math.min(6,e.c);c.drawImage(s,x-1-Math.min(3,e.c>>1),y+EH[e.t]-h,w,h)}return}
  if(e.t===0){const r=(f+e.id*37)%74<26,j=r?(f>>1&1)*2-1:0;put(c,A.phone[f/9&1],x+j,y,!l);if(r)for(let i=0;i<2;i++){const k=((f>>2)+i)%3;c.fillStyle='#fff';for(const s of[-1,1])for(let a=-2;a<=2;a++)c.fillRect(Math.round(x+5+s*(8+k*3-Math.abs(a)*.6)),y+5+a*2,1,2)}}
  else if(e.t===1){put(c,A.popup[0],x,y);R(c,x+5+(f/20&1),y+17,10,1,'rgba(20,30,50,.25)')}
  else if(e.t===2){const s=Math.round(Math.sin(f/13+e.id)*2);for(let i=0;i<18;i++)c.drawImage(l?A.tri:flip(A.tri),0,i,16,1,x-1+Math.round(s*(1-i/17)),y-1+i,16,1);if((S.f+e.id*50)%170<44)txt(c,'?',x+8,y-9,'#e63946',1,1,'#fff')}
  else if(e.t===3)c.drawImage(A.wheel[((-e.x/6|0)%8+8)%8],x-1,y-1);
  else if(e.t===4){put(c,A.ghost[f/12&1],x,y,!l)}
  else if(e.t===5){if(e.s===2){put(c,A.clockz,x,y);if((f+e.id*20)%90<60)txt(c,'Z',x+15,y-5-((f+e.id*20)%90)/6,'#bfeef2',1,0,INK)}else{const h=Math.abs(Math.sin(f/5+e.id))*3|0;put(c,A.clock[f/5&1],x,y-h)}}
}
function render(c,S,V){
  const p=S.p,f=V.f,cx=Math.round(V.cx),pz=zoneOf(p.x);c.save();if(V.shake>0)c.translate((V.shake&1)*2-1,(V.shake>>1&1)*2-1);
  if(p.room||V.cx>=ROOM*TW-10){c.drawImage(ROOMBG,0,0);for(let i=0;i<16;i++){const t=(f*.5+i*47)%190;circ(c,20+(i*61)%280+Math.sin(t/14+i)*3,178-t,1+i%3,'#c9fff2')}const g=(f*.7)%420-50,y=108+8*Math.sin(f/30);disc(c,g,y,5,'#ff8c1a');disc(c,g-1,y-1,3,'#ffc06a');for(let i=0;i<5;i++)R(c,g-6-i,y-i+(f/6&1),1,i*2+1,'#ff8c1a');R(c,g+2,y-1,1,2,INK)}
  else{let b=0,ex=0;for(let i=1;i<6;i++){const e=ZX[i]*TW-cx;if(e>-40&&e<VW+40){b=i;ex=e}}
    if(b){BG[b-1](c,cx,f,S,V);const t=TMP.x;t.globalCompositeOperation='source-over';BG[b](t,cx,f,S,V);t.globalCompositeOperation='destination-in';t.drawImage(MASK,ex-40-VW,0);c.drawImage(TMP,0,0)}else BG[zoneOf(cx+VW/2)](c,cx,f,S,V)}
  // wires between the poles
  for(const o of[0,1,2,3])wire(c,167*16+2-cx,144-97+o*4,180*16+2-cx,144-97+o*4,9+o*4,'#10181d');
  for(const d of LV.de){const x=Math.round(d.x-cx);if(x>-170&&x<VW+40)DEC[d.k](c,x,d.y,f,d,S,V)}
  // cable car rope
  {const a=138.4*16-cx,b=149.4*16-cx;if(b>-20&&a<VW+20){for(const k of[a,b]){R(c,k-2,66,4,64,'#5f3b1c');R(c,k-2,66,1,64,'#96622f');R(c,k-5,64,10,4,'#3d4856')}wire(c,a,66,b,66,3,INK);wire(c,a,70,b,70,3,'#7b8896')}}
  const c0=Math.max(0,cx>>4),c1=Math.min(COLS-1,(cx+VW)>>4),at0=(x,y)=>S.T[y*COLS+x];
  // rising columns, planks, cable car, washing line
  S.pl.forEach((q,i)=>{const x=Math.round(q.x-cx),y=Math.round(q.y);if(x>VW||x+q.w<-4)return;
    if(q.k===1&&q.a){if(q.z===1){R(c,x+1,y,30,VH-y,INK);R(c,x+2,y+1,28,VH-y,'#ffffff');R(c,x+23,y+1,7,VH-y,'#bfe9f8');R(c,x+2,y+1,28,3,'#ffd23f');R(c,x+2,y+4,28,1,'#e0991c');for(let a=y+12;a<VH;a+=9)R(c,x+6,a,13,2,'#d9f3fb')}
      else{R(c,x+1,y,30,VH-y,INK);for(let a=y+1,k=0;a<VH;a+=6,k++){const h=k/8;R(c,x+2,a,28,5,h<.22?'#e63946':h<.55?'#ffd23f':'#49b84a');R(c,x+2,a,28,1,'rgba(255,255,255,.45)')}}}
    else if(q.k===2){const t=S.fix[2]?cl((S.f-S.fix[2]-FREEZE)/34):0,e=(1-t)**2,w=Math.sin(f/17+q.i*2),oy=e*([9,-13,15,-7][q.i]+w*3),sl=e*([5,-6,4,-7][q.i]+w*2);
      ln(c,x,y-22+(q.i?0:-4),x+32,y-22+(q.i===3?-4:0),'#5f3b1c');for(let k=0;k<32;k++){const yy=Math.round(y+oy+sl*(k-16)/16);R(c,x+k,yy-1,1,8,INK);R(c,x+k,yy,1,6,k%8===7?'#5f3b1c':k<16?'#c98d50':'#b5743c');R(c,x+k,yy,1,1,'#f0bf80');if(k===4||k===27)ln(c,x+k,y-22,x+k,yy,'#96622f')}
      if(t<1&&(f+q.i*9)%40<28)txt(c,'?',x+16,y+oy-12,'#e63946',1,1,'#fff');else if(t>=1&&S.f-S.fix[2]<FREEZE+110)txt(c,'OK',x+16,y-13,'#a9e34b',1,1)}
    else if(q.car){const m=x+q.w/2;ln(c,m,70,x+3,y,INK);ln(c,m,70,x+q.w-3,y,INK);R(c,m-6,65,12,6,INK);R(c,m-5,66,10,4,'#e63946');R(c,x-1,y-1,q.w+2,9,INK);R(c,x,y,q.w,7,'#e63946');R(c,x,y,q.w,2,'#ff9b8a');for(let k=6;k<q.w;k+=9)R(c,x+k,y+3,3,3,'#ffd23f')}
    else if(q.k===3){const s=V.cloth?Math.round(Math.sin(V.cloth/16*Math.PI)*12*Math.cos(V.cloth*.9)):0;for(const k of[-5,q.w+2]){R(c,x+k,q.y-8,4,38,INK);R(c,x+k+1,q.y-7,2,37,'#96622f')}const u=cl((V.cx0||0)+5-q.x,4,q.w-4)||22;for(let k=-3;k<q.w+3;k++){const t=k<u?k/u:(q.w-k)/(q.w-u);R(c,x+k,q.y+Math.max(0,t)*s,1,2,'#fff2d1')}
      [['#e63946',9,13],['#ffffff',8,11],['#2e7fe0',9,14],['#ffd23f',7,10]].forEach(([k,w,h],n)=>{const X=x+2+n*10.6,o=Math.max(0,s*.7),sw=Math.sin(f/15+n)*1.4;for(let j=0;j<h;j++)R(c,X+sw*j/h,q.y+2+o+j,w,1,j===h-1?'rgba(20,30,50,.25)':k);R(c,X+w-2+sw*.5,q.y+3+o,1,h-2,'rgba(20,30,50,.18)');if(n===0){R(c,X-2,q.y+2+o,3,5,k);R(c,X+w-1,q.y+2+o,3,5,k)}})}});
  c.drawImage(GROUND,cx,0,VW,VH,0,0,VW,VH);
  // stage lights follow the beat
  for(let x=c0;x<=c1;x++){const z=zoneOf(x*16+1);if(z===4)for(let y=8;y<ROWS;y++)if(at0(x,y)===GND&&at0(x,y-1)!==GND)for(let k=0;k<2;k++)R(c,x*16-cx+k*8+1,y*16+5,6,3,V.mus>.4?((x*2+k+(f/15|0))%4<2?['#ffd23f','#e63946','#49b84a','#2e7fe0','#ff8c1a'][(x+(f/60|0))%5]:'#4a3a2a'):'#33363f')}
  for(const[tx,ty,o]of[[18,6,0],[50,7,1]]){const x=tx*16-cx;if(x>-40&&x<VW+8){c.drawImage(TANKS[o],x-1,ty*16-10);if(o&&!p.room){const b=(f>>3)%4;R(c,x+14,ty*16-24+b,4,4,'#fff');for(let k=0;k<4;k++)R(c,x+12+k,ty*16-20+b+k,8-k*2,1,'#fff')}}}
  for(let x=c0;x<=c1;x++)for(let y=0;y<10;y++){const t=at0(x,y),i=y*COLS+x,X=x*16-cx;
    if(t===BRK)block(c,BLK.brk[zoneOf(x*16+1)],X,y*16,V,i);else if(t===STM){block(c,BLK.stm,X,y*16,V,i);for(let k=0;k<2;k++){const u=(f/2+k*15+x*5)%30;R(c,X+5+k*4+Math.sin(u/5)*1.5,y*16-2-u*.4,2,2,`rgba(255,255,255,${.6-u/55})`)}}
    else if(t===APP){const b=Math.round(Math.sin(f/14)*1.4);block(c,BLK.app[[0,1,2,1][f/9&3]],X,y*16+b,V,i);if(f%50<12)R(c,X+3+f%50,y*16+2+b,1,3,'#fff')}else if(t===USED)block(c,BLK.used,X,y*16,V,i)}
  if(at0(75,3)===WALL){if(75*16-cx<VW&&78*16-cx>-4)wall(c,75*16-cx,0,S.fr>0&&S.lf===1&&S.fr<34,f)}else if(V.wall)wall(c,75*16-cx,V.wall<24?0:-Math.round((V.wall-24)**2*.14),1,f);
  for(let x=c0-1;x<=c1;x++)for(const i of LV.mb[x]||[])if(!S.mo[i]){const m=LV.mo[i];put(c,A.momo,m.x-cx,m.y+Math.round(Math.sin(f/14+m.x/22)*1.5));if((f+i*17)%110<7){R(c,m.x-cx+6,m.y-1,1,3,'#fff');R(c,m.x-cx+5,m.y,3,1,'#fff')}}
  LV.pk.forEach((k,i)=>{if(!S.pk[i]){const x=k.x-cx,y=k.y+Math.sin(f/16)*2;if(k.k==='umb')put(c,A.umb,x-3,y);else{put(c,A.tea,x,y+4);for(let j=0;j<3;j++){const u=(f/2+j*11)%33;R(c,x+3+j*3+Math.sin(u/6)*1.5,y+1-u*.35,1,2,`rgba(255,255,255,${.9-u/40})`)}}}});
  for(const e of S.en)if(e.s<3&&e.x-cx>-30&&e.x-cx<VW+10)enemy(c,e,Math.round(e.x-cx),Math.round(e.y),f,S);
  // silence takes the colour out of everything until the music is back
  if(!p.room){const a=ZX[4]*TW-cx,b=ZX[5]*TW-cx,g=(1-V.mus)*.92;if(!S.fix[4]||S.f-S.fix[4]<FREEZE+90){const q=S.fix[4]&&S.f>S.fix[4]+FREEZE?g:cl((V.cx+250-ZX[4]*TW)/120)*.92;if(a<VW&&b>0&&q>.02){c.globalCompositeOperation='saturation';c.globalAlpha=q;R(c,Math.max(0,a),0,VW,VH,'#808080');c.globalAlpha=1;c.globalCompositeOperation='source-over'}}}
  // the cat
  {const C=V.cat,x=Math.round(C.x-cx)-3,y=Math.round(C.y)+PH;if(p.room||p.warp){if(!p.room)put(c,A.catsit[f%90<6?1:0],WARP[0]*16-16-cx,WARP[1]*16+32-12)}else if(S.done&&p.sit)put(c,A.catnap,GOAL+30-cx,y-6+(f/50&1?0:0));else if(C.m||C.up)put(c,A.cat[C.up?0:(f/5&1)],x,y-10,C.d<0);else put(c,A.catsit[f%130<7?1:0],x+2,y-12,C.d<0)}
  // you
  {const x=Math.round(p.x-cx)-2,y=Math.round(p.y)-1;let s=A.idle;
    if(S.fr>0)s=A.get;else if(p.warp)s=A.idle;else if(S.done&&p.sit)s=f%150<8?A.sitb:A.sit;else if(!p.on)s=p.vy<0||p.gl?A.jump:A.fall;else if(Math.abs(p.vx)>.25)s=A['run'+((V.run|0)%4)];else if(f%140<7)s=A.blink;
    if(!(p.inv&&!p.pow&&(f>>2&1))){if(p.pow)for(let k=3;k>0;k--)c.drawImage(p.d<0?flip(tint(s,['','#ffd23f','#ff8c1a','#e63946'][k])):tint(s,['','#ffd23f','#ff8c1a','#e63946'][k]),x-1-Math.round(p.vx*k*2.4),y-1);
      if(p.warp===1){c.save();c.beginPath();c.rect(0,0,VW,WARP[1]*16);c.clip();put(c,s,x,y);c.restore()}else put(c,s,x,y,p.d<0);
      if(p.umb&&!p.on)put(c,A.umb,x-4,y-13+(p.gl?Math.round(Math.sin(f/9)):0));else if(p.umb){R(c,x+(p.d>0?0:12),y+8,2,10,INK);R(c,x+(p.d>0?0:12),y+8,1,9,'#ffd23f')}}}
  for(const q of V.pt){const x=Math.round(q.x-cx),y=Math.round(q.y);if(q.sp)put(c,q.sp,x,y);else if(q.t)txt(c,q.t,x,y,q.c,1,1);else if(q.note){R(c,x,y,3,2,q.c);R(c,x+2,y-5,1,6,q.c);R(c,x+3,y-5,2,2,q.c)}else R(c,x,y,q.l<q.L*.35?Math.max(1,q.s-1):q.s,q.l<q.L*.35?Math.max(1,q.s-1):q.s,q.c)}
  const rn=p.room?0:rain(S,V);if(rn>0){const n=90*rn|0,x0=ZX[3]*TW-cx,x1=ZX[4]*TW-cx;c.fillStyle='rgba(214,238,236,.62)';for(let i=0;i<n;i++){const s=5+i%3,y=(f*s+i*53)%(VH+30)-20,x=((i*97-f*s*.32)%(VW+40)+VW+40)%(VW+40)-20;if(x>x0-20&&x<x1+20){c.fillRect(x|0,y|0,1,6);c.fillRect((x-1)|0,(y+6)|0,1,4)}}for(let i=0;i<14*rn;i++){const x=(i*71+(f>>3)*37)%VW,g=(()=>{for(let y=4;y<ROWS;y++)if(at0((x+cx)>>4,y)===GND)return y*16;return 0})();if(g&&x>x0&&x<x1){const k=f&7;R(c,x-k*.5,g-1-(k<4?k*.6:2),1,1,'#e9fbf8');R(c,x+k*.5,g-1-(k<4?k*.6:2),1,1,'#e9fbf8')}}}
  if(V.wave){const w=V.wave,r=w.t*6.5;c.globalAlpha=cl(1.4-w.t/45);for(const k of[0,3,6])circ(c,w.x-cx,w.y,Math.max(1,r-k*2),k===3?'#fff':w.c,2);c.globalAlpha=1}
  // night, with pools of light
  if(!p.room){const n=cl((V.cx+250-ZX[5]*TW)/230);if(n>0){const d=DARK.x;d.globalCompositeOperation='source-over';d.clearRect(0,0,VW,VH);R(d,Math.max(0,0),0,VW,VH,`rgba(4,18,38,${(.4*n).toFixed(3)})`);d.globalCompositeOperation='destination-out';{const mx=206-Math.round((cx-ZX[5]*TW)*.02);for(let k=0;k<2;k++)d.drawImage(GLOW[0],mx-28,-12)}for(const q of LV.de){const x=q.x-cx;if(x<-120||x>VW+90)continue;const l=V.lamp[q.x]||0;if(q.k==='lamp'&&l>.1){d.globalAlpha=l;d.drawImage(GLOW[0],Math.round(x+3-56),q.y-50-40);d.drawImage(GLOW[0],Math.round(x+3-56),q.y-50-20);d.globalAlpha=1}if(q.k==='home'){d.drawImage(GLOW[0],Math.round(x-20),q.y-90);d.drawImage(GLOW[0],Math.round(x+20),q.y-80);d.drawImage(GLOW[0],Math.round(x-34),q.y-70)}}d.drawImage(GLOW[1],Math.round(p.x+5-cx)-30,Math.round(p.y+9)-30);for(const e of S.en)if(e.t===5&&e.s<3)d.drawImage(GLOW[2],Math.round(e.x+8-cx)-20,Math.round(e.y+8)-20);c.drawImage(DARK,0,0);
      if(n>.6)for(let i=0;i<22;i++){const x=((i*83+Math.sin(f/50+i)*14-cx*.9)%(VW+20)+VW+20)%(VW+20),y=64+(i*37)%78+Math.cos(f/37+i*2)*8;if(Math.sin(f/19+i*1.7)>-.1){R(c,x,y,2,2,'#e8ff9a');R(c,x-1,y,4,1,'rgba(232,255,154,.35)');R(c,x,y-1,1,4,'rgba(232,255,154,.35)')}}}}
  c.restore();
  // new app
  if(S.fr>0){const x=Math.round(p.x+5-cx),y=Math.round(p.y);R(c,0,0,VW,VH,'rgba(8,16,26,.42)');c.drawImage(RAY[f/4%6|0],x-90,y-100);put(c,A.get,x-7,y-1,p.d<0);const s=A.app[S.lf],t=cl((FREEZE-S.fr)/10),h=Math.round(t*(3-2*t)*18);c.drawImage(s,x-s.width,y-8-h-s.height,s.width*2,s.height*2)}
  hud(c,S,V);
}
function hud(c,S,V){
  const f=V.f;put(c,A.momo,8,8);txt(c,String(S.momo),23,9,'#fff',1);const t=(S.done||S.f)/60|0;txt(c,(t/60|0)+':'+String(t%60).padStart(2,'0'),VW/2,9,'#fff',1,1);
  for(let i=0;i<6;i++){const x=VW-8-(6-i)*20,g=S.fix[i]&&(S.f-S.fix[i]>FREEZE);R(c,x,6,18,17,INK);R(c,x+1,7,16,15,g?AC[i]:'rgba(255,255,255,.16)');if(g){const s=A.app[i];c.drawImage(s,x+9-(s.width>>1),15-(s.height>>1));const k=S.f-S.fix[i]-FREEZE;if(k<30&&(k>>2&1))R(c,x+1,7,16,15,'rgba(255,255,255,.8)')}}
  if(V.panel){const[a,b]=APPS[V.pk],w=Math.max(tw(a,2),tw(b))+22,u=V.panel<14?V.panel/14:V.panel>236?(250-V.panel)/14:1,y=Math.round(VH+4-u*39),x=(VW-w)>>1;R(c,x-1,y-1,w+2,32,INK);R(c,x,y,w,30,'#fffaf0');R(c,x,y,w,3,AC[V.pk]);R(c,x,y+28,w,2,'#e6dcc4');txt(c,a,VW/2,y+7,INK,2,1,0);txt(c,b,VW/2,y+20,'#5c6673',1,1,0)}
  else if(V.zt>0&&!S.fr){const u=V.zt>116?(130-V.zt)/14:V.zt<14?V.zt/14:1,s=TITLES[V.zn];txt(c,s,Math.round(VW/2+(V.zt>116?(1-u)*120:V.zt<14?-(1-u)*120:0)),36,'#fff',2,1)}
  if(S.done&&S.p.sit&&S.f-S.p.sit>30){txt(c,'ALL SIX FIXED',76,46,'#ffd23f',2,1);txt(c,'NOW A BREAK.',76,64,'#fff',1,1)}
  if(V.iris>0){const r=(1-V.iris)**2*210,x=Math.round(S.p.x+5-V.cx),y=Math.round(S.p.y+8);c.fillStyle=INK;for(let j=0;j<VH;j++){const d=r*r-(j-y)*(j-y);if(d<=0)c.fillRect(0,j,VW,1);else{const w=Math.sqrt(d)|0;c.fillRect(0,j,Math.max(0,x-w),1);c.fillRect(x+w,j,VW,1)}}}
}
function loadGame(){LV=makeLevel();art2();buildBG();GROUND=paintLevel(LV)}
const demoInputs=()=>{const a=[];for(const t of DEMO.split(' ')){const n=parseInt(t.slice(1),36),b=parseInt(t[0],16);for(let i=0;i<n;i++)a.push(b)}return a};
