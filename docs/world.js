'use strict';
// Skies, far-away scenery and the ground of the six areas.
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),bay=(x,y)=>B4[(y&3)*4+(x&3)];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const ns=s=>{const r=rng(s),a=Array.from({length:512},r);return x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return a[i&511]*(1-u)+a[(i+1)&511]*u}};
const sw=(z,f)=>Math.ceil(((ZX[z+1]-ZX[z])*TW+2*VW)*f)+VW+8;
function sky(cols,h=VH){
  const c=mk(VW,VH),d=c.x.createImageData(VW,VH),P=cols.map(hex),n=cols.length-1;
  for(let y=0;y<VH;y++)for(let x=0;x<VW;x++){const v=Math.min(n-.001,y/h*n),i=Math.floor(v),k=P[(v-i-.5)*2.3+.5>bay(x,y)?i+1:i],o=(y*VW+x)*4;d.data[o]=k[0];d.data[o+1]=k[1];d.data[o+2]=k[2];d.data[o+3]=255}
  c.x.putImageData(d,0,0);return c;
}
function himal(w,h,seed,o){
  const c=mk(w,h),r=rng(seed),N=ns(seed+1),M=ns(seed+2),pk=[];
  for(let x=-30;x<w+90;x+=o.gap*(.65+r()*.7))pk.push([x,h*(o.lo+r()*(o.hi-o.lo)),.5+r()*.4]);
  for(let x=0;x<w;x++){
    let b=-1,p;for(const q of pk){const v=q[1]-Math.abs(x-q[0])*q[2];if(v>b){b=v;p=q}}
    for(let y=Math.round(h-b-(N(x*.28)-.5)*5);y<h;y++){
      const dp=y-(h-p[1]),rx=p[0]+(M(dp*.1+p[0])-.5)*dp*1.1,lit=(x<rx)===(o.sun>0),snow=dp<p[1]*o.snow+(N(x*.35+40)-.5)*24,fc=M((x-rx)*.17+dp*.13+p[0]*.7)>.64;
      let k=snow?(lit?(fc?o.c[1]:o.c[0]):(fc?o.c[1]:o.c[2])):(lit?(fc?o.c[2]:o.c[3]):(fc?o.c[3]:o.c[4]));
      if((y-h+o.fade)/o.fade*1.15>bay(x,y))k=o.haze;R(c.x,x,y,1,1,k);
    }
  }
  return c;
}
function ridge(w,h,seed,lo,hi,sc,col,rim,tr){
  const c=mk(w,h),N=ns(seed),M=ns(seed+9);
  for(let x=0;x<w;x++){let y=h-(lo+(hi-lo)*(N(x*sc)*.72+N(x*sc*3.1+50)*.28))*h;if(tr)y-=M(x*.45)*tr;y=Math.round(y);R(c.x,x,y,1,h-y,col);if(rim)R(c.x,x,y,1,1+(x*7%3>1),rim)}
  return c;
}
function terraces(w,h,seed,lo,hi,cols,line,step=5){
  const c=mk(w,h),N=ns(seed),M=ns(seed+5);
  for(let x=0;x<w;x++){
    const y0=Math.round(h-(lo+(hi-lo)*N(x*.0105))*h),sl=1+.35*Math.sin(x/61+seed);let pb=-1;
    for(let y=y0;y<h;y++){const d=(y-y0)*sl+4*Math.sin(x/19+seed)+3*M(x*.03),b=Math.floor((d+40)/step);R(c.x,x,y,1,1,b!==pb&&pb>=0?line:cols[(b*5+Math.floor(M(x*.02+b*3.3)*3))%cols.length]);pb=b}
    R(c.x,x,y0,1,1,cols[1]);
  }
  return c;
}
function blobs(c,x,y,r,[d,m,l],seed){
  const q=rng(seed),b=[];for(let i=0;i<9;i++){const a=q()*6.28,k=q()*r*.62;b.push([x+Math.cos(a)*k*1.15,y+Math.sin(a)*k*.8,r*(.36+q()*.22)])}
  for(const[a,e,s]of b)disc(c,a,e+1,s+1,d);for(const[a,e,s]of b)disc(c,a-1,e-1,s*.82,m);for(const[a,e,s]of b)disc(c,a-s*.32,e-s*.4,s*.38,l);
}
function treeS(w,h,pal,seed,dots){const c=mk(w,h);R(c.x,w/2-2,h*.55,4,h*.45,'#6b4226');R(c.x,w/2-2,h*.55,1,h*.45,'#8f5c36');blobs(c.x,w/2,h*.36,w*.42,pal,seed);if(dots){const q=rng(seed+3);for(let i=0;i<22;i++)R(c.x,w/2+(q()-.5)*w*.8,h*.36+(q()-.5)*h*.46,2,2,dots[i%dots.length])}return outline(c,pal[3]||INK)}
function cloudS(w,h,pal,seed){const c=mk(w,h),q=rng(seed),b=[];for(let i=0;i<9;i++){const u=q()*2-1;b.push([w/2+u*w*.36,h-2-(1-Math.abs(u))*h*.32,(1-Math.abs(u)*.7)*h*.42+1])}
  c.x.save();c.x.beginPath();c.x.rect(0,0,w,h-1);c.x.clip();for(const[x,y,r]of b)disc(c.x,x,y,r,pal[1]);for(const[x,y,r]of b)disc(c.x,x-1,y-2,r*.86,pal[0]);R(c.x,w*.12,h-3,w*.76,2,pal[2]);c.x.restore();return c}
function town(w,h,seed,o){
  const c=mk(w,h),x=c.x,r=rng(seed);let p=-8;
  while(p<w){
    const bw=18+r()*22|0,bh=h*(o.lo+r()*(o.hi-o.lo))|0,y=h-bh,k=o.cols[r()*o.cols.length|0];
    R(x,p,y,bw,bh,k[0]);R(x,p+bw-4,y,4,bh,k[1]);R(x,p-1,y,bw+2,3,o.cap[0]);R(x,p-1,y+3,bw+2,1,o.cap[1]);
    for(let a=y+8;a<h-4;a+=12)for(let b=p+4;b<p+bw-7;b+=9){R(x,b-1,a-1,6,8,o.frame);R(x,b,a,4,6,r()<o.on?o.lit:o.win);R(x,b,a+3,4,1,o.frame)}
    const t=r();if(t<.45){R(x,p+4,y-8,7,8,o.tank);R(x,p+5,y-9,5,1,o.tank);R(x,p+5,y-7,1,6,o.shine)}else if(t<.7){R(x,p+bw-12,y-8,10,8,k[0]);R(x,p+bw-13,y-9,12,2,o.cap[0])}else if(t<.85){R(x,p+7,y-13,1,13,o.tank);R(x,p+4,y-12,7,1,o.tank);R(x,p+5,y-9,5,1,o.tank)}
    p+=bw+(r()<.3?2:0);
  }
  return c;
}
function campus(w,h){
  const c=mk(w,h),x=c.x;let p=30,n=0;
  while(p<w){
    const bw=170,y=h-64;R(x,p,y,bw,64,'#c4553f');for(let a=y+2;a<h;a+=4)for(let b=p+(a%8?0:4);b<p+bw;b+=8)if((b*7+a*3)%5<2)R(x,b,a,5,2,(b+a)%3?'#d9694f':'#a94431');
    for(const a of[0,21,42])R(x,p-2,y+a,bw+4,3,a?'#f6e9d2':'#fffaf0'),R(x,p-2,y+a+3,bw+4,1,'#8d3a2a');
    for(const a of[6,27,48])for(let b=p+7;b<p+bw-10;b+=15){R(x,b-1,a+y-1,10,14,'#fff6e2');R(x,b,a+y,8,13,'#5fa8c9');R(x,b,a+y,8,3,'#a7dcee');R(x,b+4,a+y,1,13,'#fff6e2');R(x,b,a+y+6,8,1,'#fff6e2')}
    const m=p+bw/2;R(x,m-20,y-13,40,14,'#c4553f');for(let k=0;k<12;k++)R(x,m-24+k*2,y-13-k,48-k*4,1,k?'#7d3323':'#fffaf0');R(x,m-1,y-46,1,24,'#e8eef0');
    for(let k=0;k<7;k++){R(x,m,y-46+k,9-k,1,k===0||k===6?'#1f4fa3':'#d81e3a');R(x,m,y-40+k,10-k,1,k===6?'#1f4fa3':'#d81e3a')}R(x,m+2,y-42,2,2,'#fff');R(x,m+2,y-37,3,2,'#fff');
    disc(x,m,y-5,5,'#fffaf0');R(x,m,y-8,1,4,INK);R(x,m,y-5,3,1,INK);p+=bw+58;n++;
  }
  return c;
}
function hut(){const c=mk(38,32),x=c.x;R(x,4,12,30,20,'#fff4dc');R(x,4,23,30,9,'#d9773f');R(x,30,12,4,20,'#e0c9a0');for(let k=0;k<12;k++)R(x,18-k*1.6,k,3+k*3.2,1,k%3?'#8a6a3a':'#b08a4c');R(x,9,16,6,7,'#6b4226');R(x,10,17,4,5,'#3d4856');R(x,20,18,8,14,'#6b4226');R(x,21,19,6,13,'#8f5c36');return outline(c)}
const WAVES=(z,o)=>o.map(([f,cv,y])=>({f,cv,y}));
let BG;
const river=(c,cx,y,k,hi,f,sp,q=.6)=>{R(c,0,y,VW,VH-y,k[0]);R(c,0,y,VW,1,hi);R(c,0,y+12,VW,VH-y,k[1]);for(let i=0;i<34;i++){const x=((i*61-f*sp*(1+i%3*.4)-cx*q)%(VW+40)+VW+40)%(VW+40)-20;R(c,x,y+3+(i*7)%(VH-y-4),5+i%4*3,1,i%4?hi:'#ffffff')}};
function buildBG(){
  const SUN1=mk(60,60);disc(SUN1.x,30,30,28,'#ffe7a8');disc(SUN1.x,30,30,23,'#fff3cf');disc(SUN1.x,30,30,18,'#ffffff');
  const VIN=[...Array(12)].map((_,i)=>{const c=mk(104,104),a0=i*Math.PI/12;for(let y=0;y<104;y++)for(let x=0;x<104;x++){const u=x-51.5,v=y-51.5,d=Math.hypot(u,v);if(d>51)continue;let a=((Math.atan2(v,u)-a0)%Math.PI+Math.PI)%Math.PI;const hi=Math.abs(a-Math.PI/2)<.26,ho=Math.abs(a-Math.PI/2)<.12;
    let k=d>49?'#fff1b0':d<3?'#fff7df':d<16?(d>14.6?'#a3202f':'#e63946'):(Math.floor(d)%4===0?(hi?'#ffd86a':'#f7982a'):ho?'#fff3b8':hi?'#ffe07a':'#ffc53d');R(c.x,x,y,1,1,k)}
    const q=c.x;q.save();q.translate(52,52);q.rotate(a0);R(q,-9,-6,18,2,'#fff1b0');R(q,-6,5,12,1,'#ffb3b9');q.restore();return c});
  const MOON=mk(56,56);disc(MOON.x,28,28,27,'#ffe9a6');disc(MOON.x,28,28,25,'#fff7dc');for(let i=0;i<12;i++){const a=i*Math.PI/6;R(MOON.x,28+21*Math.sin(a)-(i%3?0:1),28-21*Math.cos(a)-(i%3?0:1),i%3?1:3,i%3?1:3,'#c9a85a')}for(const[x,y,r]of[[18,35,3],[37,17,2],[36,38,2]])disc(MOON.x,x,y,r,'#f3e2b0');
  const cw=['#ffffff','#e3f3fb','#b9dcef'],pw=['#fff8ea','#ffe2c0','#ffc089'],st=rng(77),STARS=[...Array(70)].map(()=>[st()*VW|0,st()*104|0,st()*200|0,st()]);
  const C1=[0,1,2].map(i=>cloudS(54+i*16,17+i*3,pw,30+i)),C2=[0,1,2,3].map(i=>cloudS(58+i*15,22+i*3,cw,40+i)),C3=[0,1].map(i=>cloudS(70+i*20,18+i*4,['#fffef4','#e9f6ea','#c3e3d6'],50+i)),C5=[0,1].map(i=>cloudS(90+i*30,16+i*4,['#ffd98a','#ff9b52','#f0603c'],60+i));
  const dr=(c,z,cx,l)=>{for(const[f,cv,y]of l)c.drawImage(cv,-Math.round((cx-ZX[z]*TW+VW)*f),y)};
  const cloud=(c,l,f,sp,n,yy,seed)=>{for(let i=0;i<n;i++){const s=l[i%l.length],W=VW+140;let x=((i*W/n+seed*37-f*sp*(1+i%3*.3))%W+W)%W-110;c.drawImage(s,Math.round(x),yy[i%yy.length])}};
  const hc=['#e07a5f','#c4583f'],T1=town(sw(0,.3),120,11,{lo:.61,hi:.9,cols:[hc,['#f2c14e','#d39a2c'],['#fff0d2','#dcc39a'],['#66b8a6','#458f80'],['#f0997a','#cf7556'],['#d95d4e','#b3402f']],cap:['#fff4dd','#c79f74'],frame:'#fff4dd',win:'#3f5a72',lit:'#ffe08a',on:.12,tank:'#23262e',shine:'#6b7483'});
  const T4=town(sw(3,.34),70,21,{lo:.35,hi:.85,cols:[['#3c5f66','#30505a'],['#47696b','#37565c'],['#52706d','#3f5d60']],cap:['#6d8f8b','#2b474f'],frame:'#33535b',win:'#294650',lit:'#ffd76a',on:.38,tank:'#1d333b',shine:'#486a72'});
  const L=[
    [[.05,himal(sw(0,.05),104,3,{gap:70,lo:.55,hi:.98,snow:.6,sun:-1,fade:34,haze:'#ffdca6',c:['#ffffff','#ffeeda','#a9cbe6','#dcb9a6','#86aed0']}),34],[.13,ridge(sw(0,.13),60,5,.35,.85,.012,'#86bd8f','#a7d3a0',3),86],[.3,T1,62]],
    [[.12,ridge(sw(1,.12),70,8,.35,.9,.011,'#8fd3a0','#b5e6b0',2),74],[.22,ridge(sw(1,.22),52,9,.4,.9,.017,'#55b86a','#83d67f',6),96],[.4,campus(sw(1,.4),112),32]],
    [[.05,himal(sw(2,.05),134,14,{gap:104,lo:.62,hi:.99,snow:.68,sun:1,fade:30,haze:'#d9f0c4',c:['#ffffff','#e6f3fa','#8dbfe0','#9fb7a8','#5f97bd']}),6],[.18,terraces(sw(2,.18),84,6,.4,.95,['#9ad45c','#7cc452','#c7e06a','#e8d85a','#69b04a'],'#4f9440',4),66],[.42,terraces(sw(2,.42),74,16,.25,.9,['#6cbf3f','#8fd14f','#f0cf45','#4fa63c','#d6e05a'],'#357a35',6),84]],
    [[.08,ridge(sw(3,.08),100,31,.35,.95,.013,'#6f9b98','#86aea8',2),44],[.18,ridge(sw(3,.18),80,33,.35,.95,.016,'#517f82','#648f8f',4),66],[.34,T4,66]],
    [[.1,ridge(sw(4,.1),64,41,.3,.9,.013,'#c93a34','#ff6a3c',3),92]],
    [[.06,ridge(sw(5,.06),96,51,.35,.98,.012,'#114a63','#1d6a7f',3),62],[.16,ridge(sw(5,.16),80,53,.3,.92,.018,'#0c3148','#15506a',6),78]]
  ];
  // small houses on the hills, city lights at night, pines
  {const h=hut(),c=L[2][2][1];for(let x=60;x<c.width-60;x+=118){let y=0;const d=c.x.getImageData(x+18,0,1,74).data;while(y<73&&!d[y*4+3])y++;c.x.drawImage(h,x,y-18)}}
  {const c=L[5][1][1],r=rng(5),pal=['#ffd76a','#ffb347','#fff0b0','#ff8c5a','#8ee6d8'];const d=c.x.getImageData(0,0,c.width,80).data;for(let i=0;i<c.width*1.1;i++){const x=r()*c.width|0,y=26+r()*52|0;if(d[(y*c.width+x)*4+3]&&d[((y-6)*c.width+x)*4+3])R(c.x,x,y,1+(r()<.25),1,pal[r()*5|0])}}
  const PN=mk(sw(5,.42),92);{const r=rng(8);for(let x=6;x<PN.width;x+=15+r()*30){const h=26+r()*44|0;for(let k=0;k<h;k++){const w=(k%7)*.5+k*.2;R(PN.x,x-w,92-h+k,w*2+1,1,'#082433')}}R(PN.x,0,88,PN.width,4,'#082433')}L[5].push([.42,PN,54]);
  const G=[sky(['#3fb0dc','#74cce4','#b8e6da','#fff0c8','#ffd595','#ffb676'],150),sky(['#1c86e0','#3aa4f0','#6fc5f8','#aee3fb','#e2f7fd'],150),sky(['#1fa9c9','#5ccbd2','#a9e4cf','#f4f3c2'],140),sky(['#2f5f6b','#437780','#64958f','#8db4a7','#b7d1bd'],150),sky(['#c81d3c','#ee4137','#ff6f30','#ff9c2e','#ffc94a','#fff0a8'],150),sky(['#04101f','#082038','#0d3550','#15566b','#22807f'],150)];
  BG=[
    (c,cx,f)=>{c.drawImage(G[0],0,0);c.drawImage(SUN1,214-(cx*.02|0),58);cloud(c,C1,f,.06,4,[14,34,22,46],1);
      dr(c,0,cx,L[0].slice(0,2));
      [[60,26,'#e63946','#ffd23f',0],[178,14,'#2e7fe0','#ffffff',2],[272,34,'#49b84a','#ff8c1a',4]].forEach(([x,y,a,b,p])=>{const k=x-cx*.09+10*Math.sin(f/50+p),v=y+5*Math.sin(f/33+p*2);c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<34;i++)c.fillRect(Math.round(k+3+i*1.5+Math.sin(i/7)*2),Math.round(v+8+i*2.4),1,1);for(let j=-5;j<=5;j++){const w=5-Math.abs(j);R(c,k+3-w,v+3+j,w*2+1,1,j<0?a:b)}R(c,k+3,v-2,1,11,INK);for(let i=0;i<4;i++)R(c,k+2+Math.sin(f/9+i)*1.6,v+9+i*2,2,2,i%2?a:b)});
      dr(c,0,cx,L[0].slice(2));for(let i=0;i<4;i++)R(c,0,150+i*8,VW,30,'rgba(38,52,74,.2)')},
    (c,cx,f,S)=>{c.drawImage(G[1],0,0);cloud(c,C2,f,.1,5,[10,40,22,54,4],2);dr(c,1,cx,L[1]);river(c,cx,150,['#3f97d8','#2c78ba'],'#a5dcf7',f,.12);R(c,0,143,VW,7,'#2f9a4c');for(let x=-((cx*.6|0)%9);x<VW;x+=9)R(c,x,141,5,3,'#49b85a');
      const on=S.fix[1]&&S.f-S.fix[1]>FREEZE,x=Math.round(115+228-(cx-ZX[1]*TW+VW)*.4);R(c,x-1,14,2,18,'#dfe8ec');for(let i=0;i<3;i++){const u=on?((f/16-i)%4+4)%4<2.4:(f>>4)%4===0&&i===0;if(!u)continue;const r=6+i*5;for(let a=-9;a<=9;a++)R(c,x+r*Math.sin(a/11),14-r*Math.cos(a/11),2,2,on?'#ffd23f':'#e63946')}},
    (c,cx,f)=>{c.drawImage(G[2],0,0);cloud(c,C3,f,.05,3,[12,30,20],3);dr(c,2,cx,L[2]);river(c,cx,154,['#4fb9d4','#3397b8'],'#c5eef5',f,.55);R(c,0,150,VW,4,'#d9c98f')},
    (c,cx,f,S)=>{c.drawImage(G[3],0,0);dr(c,3,cx,L[3]);const o=(cx-ZX[3]*TW)*.5;R(c,0,128,VW,20,'#2c4148');R(c,0,128,VW,1,'#7fa39d');for(let x=-((o|0)%24);x<VW;x+=24)R(c,x,137,10,1,'#c9d8c4');river(c,cx,148,['#547f78','#3c625e'],'#9cc2b6',f,1.1);
      const b=(f*1.6)%620-90;put(c,A.bus,b,116,0);R(c,b+34,125,16,2,'rgba(255,236,150,.55)');for(let i=0;i<5;i++)R(c,b-3-((f*2+i*7)%14),130-((f+i*3)%5),2,1,'#cfe3dc')},
    (c,cx,f,S,V)=>{c.drawImage(G[4],0,0);cloud(c,C5,f,.05,3,[18,44,8],4);c.drawImage(VIN[(V.spin/7|0)%12],120-Math.round((cx-ZX[4]*TW)*.05),34);dr(c,4,cx,L[4]);
      const o=(cx-ZX[4]*TW+VW)*.3,i0=Math.floor(o/22);for(let i=i0;i<i0+17;i++){const h0=26+((i*37)%29+29)%29,b=V.f/30*Math.PI,h=Math.round(h0+V.mus*(10+9*Math.sin(b+i*1.7)+7*Math.sin(b*2+i*.6))),x=Math.round(i*22-o),y=148-h;R(c,x,y,20,h,'#6e1426');R(c,x+16,y,4,h,'#560d1e');R(c,x,y,20,2,'#ff8a4a');for(let a=y+6;a<146;a+=7)for(let k=0;k<3;k++)R(c,x+3+k*5,a,3,4,((i*5+k*3+(a-y)*2)%7)<4?(V.mus>.5?['#ffd23f','#ff9b3d','#fff1b0'][(i+k+(V.f/30|0))%3]:'#c98a5a'):'#450a18')}
      R(c,0,148,VW,40,'#3a0a16');const j0=Math.floor(cx*.7/11);for(let r=0;r<2;r++)for(let i=j0;i<j0+31;i++){const n=((i*53+r*17)%97+97)%97,x=Math.round(i*11-cx*.7+r*5),b=V.mus*Math.abs(Math.sin(V.f/30*Math.PI/1+n*.12))*5,y=Math.round(160+r*11-b),k=r?'#1f060d':'#2b0811';disc(c,x,y,4,k);R(c,x-5,y+4,11,30,k);if(n%3===0){const u=V.mus>.5?-9-b*.6:-2;ln(c,x-5,y+6,x-7,y+u,k);ln(c,x+5,y+6,x+7,y+u,k);if(n%9===0&&V.mus>.5)R(c,x-8,y+u-2,3,3,['#ffd23f','#86e3f7','#ff8c1a'][n%7%3])}}},
    (c,cx,f,S,V)=>{c.drawImage(G[5],0,0);for(const[x,y,p,k]of STARS){if((f+p)%200<170)R(c,x,y,1,1,k<.2?'#ffd98a':k<.5?'#bfeef2':'#ffffff');if(k<.07&&(f+p)%200<24){R(c,x-1,y,3,1,'#fff');R(c,x,y-1,1,3,'#fff')}}
      const mx=206-Math.round((cx-ZX[5]*TW)*.02),t=S.fix[5]?S.f-S.fix[5]-FREEZE:-1,m=t<0?f/40:Math.max(0,1-t/90)*2.6+0;c.drawImage(MOON,mx,16);const hand=(a,l,k)=>{for(let i=0;i<l;i++)R(c,mx+27+i*Math.sin(a),43+(-i*Math.cos(a)),2,2,k)};hand(t<0?f/480:0,11,'#5c4a2a');hand(m,18,'#d1495b');
      dr(c,5,cx,L[5]);river(c,cx,150,['#0d3a4d','#082838'],'#2f8f96',f,.1);for(let i=0;i<9;i++){const x=((i*71-cx*.6)%VW+VW)%VW;for(let k=0;k<5;k++)R(c,x+Math.sin(f/14+k+i)*2,153+k*5,3,1,'#ffd76a')}}
  ];
}
// ---- ground, painted once for the whole level
const WL=[['#e8876a','#c4583f','#f6a98d'],['#f4c95d','#d39a2c','#ffe19a'],['#62bba8','#3b8f80','#92dccb'],['#dd6452','#b3402f','#f28b78']];
function paintLevel(L){
  const cv=mk(COLS*TW,VH),c=cv.x,q=rng(99),T=L.T,g=(x,y)=>x>=0&&x<COLS&&y<ROWS&&y>=0&&T[y*COLS+x]===GND;
  const tuft=(x,w,y,m,l,d,hi=3,seed=1)=>{const N=ns(seed+x);for(let i=0;i<w;i++){const h=3+N(i*.7)*4|0;R(c,x+i,y,1,h,m);R(c,x+i,y+h,1,1,d);R(c,x+i,y,1,1,l);const t=N(i*1.3+99);if(t>.6)R(c,x+i,y-(t-.6)*hi*3-1,1,(t-.6)*hi*3+1,i%3?m:l)}};
  let bi=0;
  for(const[a,b,t]of L.gr){
    const z=zoneOf(a*TW+1),x=a*TW,w=(b-a+1)*TW,y=t*TW,h=VH-y;
    if(z===0){
      const[m,d,l]=WL[bi++%4];R(c,x,y,w,h,m);for(let yy=y+8,k=0;yy<VH;yy+=4,k++)for(let xx=x+(k%2)*4;xx<x+w-5;xx+=8)if(q()<.32)R(c,xx,yy,6,2,q()<.5?d:l);
      for(let wx=x+12;wx<x+w-24;wx+=36){R(c,wx-3,y+11,22,3,'#7b4a2c');R(c,wx-2,y+14,20,h,'#54301c');for(let py=y+16;py<VH;py++)for(let px=0;px<16;px++)R(c,wx+px,py,1,1,(px%8===7)?'#7b4a2c':((px+py)%4===0||(px-py+400)%4===0)?'#a56a3c':'#241812')}
      R(c,x+w-4,y,4,h,d);R(c,x-1,y,w+2,6,'#f8e8c8');R(c,x-1,y,w+2,2,'#fffdf5');R(c,x-1,y+5,w+2,1,'#c9a878');R(c,x,y+6,w,1,d);for(let k=x+7;k<x+w;k+=16)R(c,k,y+2,1,3,'#e3cda4');
    }else if(z===4){
      R(c,x,y,w,h,'#1d2027');for(let k=x;k<x+w;k+=16){R(c,k,y+9,15,h,'#272b35');R(c,k,y+9,15,1,'#3b414f');for(let j=0;j<16;j++)R(c,k+j%15,y+11+j,1,1,'#3b414f'),R(c,k+14-j%15,y+11+j,1,1,'#3b414f');R(c,k+1,y+10,1,1,'#7b8896')}R(c,x,y,w,3,'#f7f3e8');R(c,x,y+3,w,1,'#b9ad94');R(c,x,y+4,w,5,'#0f1116');
    }else{
      const P=[0,['#c98247','#a9642f','#e0a468'],['#a99d88','#847762','#c9bda5'],['#6a5443','#4e3c30','#836a55'],0,['#1d4a5c','#133646','#2b6377']][z];R(c,x,y,w,h,P[0]);
      if(z===2||z===5)for(let yy=y+4,k=0;yy<VH;yy+=8,k++){let xx=x-(k%2)*5;while(xx<x+w){const s=8+q()*9|0,m=q();R(c,Math.max(x,xx),yy,Math.min(s,x+w-xx),8,P[1]);const v=Math.max(x,xx+1),e=Math.min(xx+s,x+w);R(c,v,yy+1,e-v,7,m<.35?P[2]:m<.75?P[0]:z===2?'#98a27a':'#235568');R(c,v,yy+1,e-v,1,P[2]);xx+=s}}
      else for(let i=0;i<w*h/60;i++){const px=x+q()*w|0,py=y+9+q()*(h-10)|0,s=1+q()*3|0;R(c,px,py,s+1,s,q()<.55?P[1]:P[2])}
      if(!g(a-1,t))R(c,x,y+3,2,h,P[2]);if(!g(b+1,t))R(c,x+w-2,y+3,2,h,P[1]);
      const S=[0,['#4fc84f','#a4ec62','#2c8a3f'],['#a5d64c','#f3e35c','#5f9a35'],['#3f9a62','#7ccf8a','#215c43'],0,['#2f8f7c','#66c9ac','#175248']][z];tuft(x,w,y,...S,z===2?4:3,z);
      if(z===1)for(let k=x+6;k<x+w;k+=23+q()*30){const f=['#ffffff','#ffd23f','#ff7b9c','#ff8c1a'][q()*4|0];R(c,k,y-3,1,3,'#2c8a3f');R(c,k-1,y-5,3,3,f);R(c,k,y-4,1,1,f==='#ffd23f'?'#cc5c0c':'#ffd23f')}
    }
  }
  // inside of the tank
  const X=ROOM*TW;for(let x=0;x<20;x++)for(let y=0;y<ROWS;y++)if(T[y*COLS+ROOM+x]===TANK){R(c,X+x*16,y*16,16,16,'#14323f');R(c,X+x*16,y*16,16,2,'#2c5c6e');R(c,X+x*16+15,y*16,1,16,'#0c222c');R(c,X+x*16+3,y*16+5,2,2,'#3a7184')}
  return cv;
}
