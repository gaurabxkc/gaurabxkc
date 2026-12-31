'use strict';
// The handheld the game runs on, and the two hands that play it when nobody else does.
const SKIN=['#eaa870','#c27844','#ffcf9e'],CASE={m:'#2cbba6',l:'#93efdc',d:'#1a8676',s:'#23a08d'};
const LAY={
  desk:{n:'desk',w:420,h:304,x:34,y:7,bw:352,bh:274,sx:50,sy:23,pad:[94,243,22,15],a:[339,234,15],b:[303,253,11],st:[[186,250,'SOUND'],[232,250,'START']],spk:[360,264],r:26},
  wide:{n:'wide',w:520,h:212,x:4,y:4,bw:512,bh:200,sx:100,sy:14,pad:[50,112,31,21],a:[468,92,23],b:[446,148,16],st:[[24,24,'SOUND'],[472,24,'START']],spk:[484,186],r:30}
};
const tall=h=>({n:'tall'+h,w:340,h,x:2,y:2,bw:336,bh:h-8,sx:10,sy:14,pad:[84,Math.round(212+(h-212)*.44),46,31],a:[272,Math.round(212+(h-212)*.36),33],b:[212,Math.round(212+(h-212)*.6),23],st:[[122,h-34,'SOUND'],[186,h-34,'START']],spk:[306,h-26],r:26});
function rr2(c,x,y,w,h,r,k){c.fillStyle=k;for(let j=0;j<h;j++){const d=j<r?r-j-.5:j>=h-r?j-(h-r)+.5:0,i=d>0?Math.round(r-Math.sqrt(Math.max(0,r*r-d*d))):0;c.fillRect(x+i,y+j,w-2*i,1)}}
function sticker(c,s,x,y,k){const w=s.width*k,h=s.height*k,t=tint(s,'#ffffff'),g=(i,a,b)=>c.drawImage(i,Math.round(x-w/2)+a,Math.round(y-h/2)+b,w,h);g(tint(s,CASE.d),0,k+2);for(const a of[-k,0,k])for(const b of[-k,0,k])g(t,a,b);g(s,0,0)}
function shell(q){
  if(q.img)return q.img;const o=mk(q.w,q.h),c=o.x,{x,y,bw,bh,r,sx,sy}=q;
  rr2(c,x-2,y-2,bw+4,bh+7,r+2,INK);rr2(c,x,y,bw,bh+3,r,CASE.d);rr2(c,x,y,bw,bh-3,r,CASE.l);rr2(c,x+2,y+2,bw-3,bh-5,r-1,CASE.m);
  for(let i=0;i<bw*.5;i+=1)if(bay(i,0)>.4)R(c,x+r+i,y+4,1,1,CASE.l);
  rr2(c,sx-9,sy-9,338,201,11,CASE.d);rr2(c,sx-8,sy-8,336,199,10,INK);rr2(c,sx-6,sy-7,332,1,0,'#454d5c');
  raw(c,'GAURABXKC',sx+160-(tw('GAURABXKC')>>1),sy+183,'#8a97a6',1);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)R(c,q.spk[0]-18+i*5+j*2,q.spk[1]-12+j*5,2,2,CASE.d);
  for(const[a,b,t]of q.st){rr2(c,a-2,b-2,28,10,5,CASE.d);raw(c,t,a+12-(tw(t)>>1),b+12,CASE.d,1)}
  const[px,py,l]=q.pad;disc(c,px,py,l+7,CASE.s);disc(c,px,py+1,l+6,'#1f9483');for(const b of[q.a,q.b]){disc(c,b[0],b[1],b[2]+5,CASE.s);disc(c,b[0],b[1]+1,b[2]+4,'#1f9483')}
  {const t=q.pad[1]-q.pad[2]-7,m=(212+t)/2;if(q.n.startsWith('tall')&&t-212>84){sticker(c,A.momo,62,m+6,3);sticker(c,A.catsit[0],150,m-6,3);sticker(c,A.goat[0],258,m+2,3)}}
  return q.img=o;
}
function pad(c,[x,y,l,w],I){
  const h=w>>1,on=[[LEFT,-1,0],[RIGHT,1,0],[JUMP*4,0,-1],[DOWN,0,1]];R(c,x-l,y-h,2*l+1,w,INK);R(c,x-h,y-l,w,2*l+1,INK);R(c,x-l+1,y+h,2*l-1,2,INK);R(c,x-h+1,y+l,w-2,2,INK);
  R(c,x-l+1,y-h+1,2*l-1,w-2,'#3b4456');R(c,x-h+1,y-l+1,w-2,2*l-1,'#3b4456');R(c,x-l+1,y-h+1,2*l-1,1,'#6b7687');R(c,x-h+1,y-l+1,w-2,1,'#6b7687');disc(c,x,y,h*.55,'#2b3140');
  for(const[b,u,v]of on){const p=I&b,cx=x+u*(l-h*.9),cy=y+v*(l-h*.9);if(p){R(c,u?(u>0?x+h:x-l+1):x-h+1,v?(v>0?y+h:y-l+1):y-h+1,u?l-h:w-2,v?l-h:w-2,'#8794a8')}for(let k=0;k<4;k++)for(let j=-k;j<=k;j++)R(c,cx+(u?u*(2-k):j),cy+(v?v*(2-k):j),1,1,p?INK:'#1f2430')}
}
function btn(c,[x,y,r],k,dn,t){const o=dn?2:0;disc(c,x,y+2,r+1,INK);disc(c,x,y+o-1,r+1,INK);disc(c,x,y+2,r,k[1]);disc(c,x,y+o-1,r,dn?k[1]:k[0]);if(!dn){disc(c,x-r*.3,y-1-r*.36,r*.36,k[2])}const k2=r>20?3:1;raw(c,t,x-k2,y+o-(k2>1?8:3),k2>1?k[1]:INK,k2)}
function limb(c,x0,y0,x1,y1,r0,r1,k,e=0){const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/2)||1;for(let i=0;i<=n;i++){const u=i/n;disc(c,x0+(x1-x0)*u,y0+(y1-y0)*u,r0+(r1-r0)*u+e,k)}}
function palms(c,q,v){
  const o=(1-v)*70;
  for(const m of[0,1]){const X=x=>m?q.w-1-x+o:x-o,L=(a,b,d,e,f,g,k,n)=>limb(c,X(a),b+o,X(d),e+o,f,g,k,n);
    L(19,300,24,236,19,17,INK,1.4);L(19,300,24,236,19,17,SKIN[1]);L(20,298,25,237,16,14,SKIN[0]);
    L(-8,336,13,300,25,22,INK,1.4);L(-8,336,13,300,25,22,'#cc5c0c');L(-9,334,11,300,22,19,'#ff8c1a');L(4,286,28,300,2,2,'#ffb061');L(2,291,27,305,1,1,'#cc5c0c')}
}
// from the ball of the hand, over one bent joint, to the tip
function thumb(c,x0,y0,x1,y1,s){
  const kx=x0+(x1-x0)*.5,ky=(y0+y1)/2-9,go=(e,k,d=0,m=0)=>{limb(c,x0,y0+d,kx,ky+d,15-m,11.5-m,k,e);limb(c,kx,ky+d,x1,y1+d,11.5-m,9-m,k,e)};
  go(1.4,INK);go(0,SKIN[1]);go(0,SKIN[0],-1.4,1.6);limb(c,x0-6*s,y0+9,x0+1*s,y0-1,11,11,SKIN[0]);
  limb(c,x0+(kx-x0)*.5,y0+(ky-y0)*.5-9,kx,ky-7.5,1.4,1.8,SKIN[2]);limb(c,kx+2*s,ky-7,x1-(x1-kx)*.45,y1-(y1-ky)*.45-6.2,1.8,1.2,SKIN[2]);
  R(c,kx-2,ky-4,4,1,SKIN[1]);R(c,kx-1,ky-1,4,1,SKIN[1]);
  const a=Math.atan2(y1-ky,x1-kx),nx=x1+Math.cos(a)*3,ny=y1+Math.sin(a)*3-1.6;disc(c,nx,ny,4.4,SKIN[1]);disc(c,nx,ny-.4,3.5,'#ffe3c8');disc(c,nx-1,ny-1.4,1.2,'#fff6ea');
}
const newHands=()=>({lx:0,ly:0,r:0,v:1});
function moveHands(h,I){const tx=(I&RIGHT?1:0)-(I&LEFT?1:0),ty=I&DOWN?1:0;h.lx+=(tx-h.lx)*.34;h.ly+=(ty-h.ly)*.34;h.r+=((I&JUMP?1:0)-h.r)*(I&JUMP?.6:.28)}
// st: {I, hands, led, sound, start}
function drawConsole(c,q,scr,st){
  c.clearRect(0,0,q.w,q.h);const h=st.hands,v=h&&q.n==='desk'?h.v:0;if(v>0)palms(c,q,v);
  c.drawImage(shell(q),0,0);c.drawImage(scr,q.sx,q.sy);for(const[a,b]of[[0,0],[319,0],[0,179],[319,179]])R(c,q.sx+a,q.sy+b,1,1,INK);
  R(c,q.sx-4,q.sy+184,4,3,st.led?'#a9e34b':'#5c2a2a');R(c,q.sx-4,q.sy+184,2,1,st.led?'#f0ffd0':'#8a4a4a');
  pad(c,q.pad,st.I);btn(c,q.a,['#ff5a4f','#c43428','#ffb0a8'],st.I&JUMP,'A');btn(c,q.b,['#ffd23f','#d99a1c','#fff1b0'],st.b,'B');
  q.st.forEach(([a,b],i)=>{const p=i?st.start:st.mute;rr2(c,a,b+(p?1:0),24,6,3,INK);rr2(c,a+1,b+(p?1:0),22,4,2,i?'#3b4456':st.off?'#7a3a3a':'#3b4456')});
  if(v>0){const o=(1-v)*90,[px,py,l]=q.pad,[ax,ay]=q.a;thumb(c,30-o,268+o,px-4+h.lx*l*.6-o,py+2+h.ly*l*.55+o,1);thumb(c,q.w-31+o,268+o,ax+4+(1-h.r)*3+o,ay+3+(1-h.r)*9-h.r+o,-1)}
}
