'use strict';
// Game rules only: no drawing, no randomness, so a recorded run always plays back the same.
const PW=10,PH=18,LEFT=1,RIGHT=2,JUMP=4,DOWN=8,FREEZE=62;
const nop=()=>{},cl1=(v,a,b)=>v<a?a:v>b?b:v;
function newGame(L){
  return {L,f:0,T:L.T.slice(),fix:[0,0,0,0,0,0],lf:0,momo:0,fr:0,stm:{},cp:0,falls:0,hurts:0,stomps:0,done:0,sp:0,
    p:{x:34,y:126,vx:0,vy:0,d:1,on:1,coy:0,buf:0,j:0,hold:0,inv:0,pow:0,umb:0,pi:-1,kb:0,ch:0,warp:0,wt:0,room:0,gl:0},
    en:L.en.map(e=>({...e})),mo:new Uint8Array(L.mo.length),pk:new Uint8Array(L.pk.length),pl:L.pl.map(q=>({...q,dx:0,dy:0}))};
}
function cloneGame(S){
  const x=S.p.x;
  return {...S,T:S.T.slice(),fix:S.fix.slice(),stm:{...S.stm},p:{...S.p},en:S.en.map(e=>Math.abs(e.x-x)<520?{...e}:e),mo:S.mo.slice(),pk:S.pk.slice(),pl:S.pl.map(q=>({...q}))};
}
function at(S,c,r){
  if(c<0)return GND;if(c>=COLS||r>=ROWS)return 0;
  if(r<0)return S.T[c]===WALL?WALL:0;
  return S.T[r*COLS+c];
}
function platforms(S){
  const p=S.p;
  S.pl.forEach((q,i)=>{
    const ox=q.x,oy=q.y;
    if(q.car){
      if(p.pi===i){q.t=0;q.x=Math.min(q.x1,q.x+1.3)}
      else if(++q.t>70&&p.x<q.x0+60)q.x=Math.max(q.x0,q.x-2.2);
    }else if(q.k===1&&S.fix[q.z]){
      const t=S.f-S.fix[q.z]-FREEZE;
      if(q.z===1){const u=Math.max(0,Math.min(1,(t-34-q.i*9)/26));q.a=u>0?1:0;q.y=214+(q.ty-214)*(1-(1-u)**3)}
      else{const u=Math.max(0,Math.min(1,(t-10-q.i*4)/50));q.a=u>0?1:0;q.y=214+(120+20*Math.sin(S.f*Math.PI/60+q.i*1.05)-214)*u}
    }else if(q.k===2)q.a=S.fix[2]&&S.f-S.fix[2]>FREEZE+34?1:0;
    q.dx=q.x-ox;q.dy=q.y-oy;
  });
}
function convert(S,k,E){
  S.en=S.en.map(e=>{
    if(e.t!==k||e.s>1)return e;
    if(e.s===0&&Math.abs(e.x-S.p.x)<330){if(k!==5)S.momo++;E(k===5?'sleep':'convert',e)}
    return {...e,s:k===5?2:3};
  });
  if(k===1)for(let i=0;i<S.T.length;i++)if(S.T[i]===WALL)S.T[i]=0;
  E('fixed',k);
}
function hitBlock(S,c,r,E){
  const i=r*COLS+c,id=at(S,c,r);
  if(id===BRK){S.T[i]=0;E('brk',c,r)}
  else if(id===STM){const n=S.stm[i]=(S.stm[i]||0)+1;S.momo++;if(n>=4)S.T[i]=USED;E('stm',c,r)}
  else if(id===APP){S.T[i]=USED;const k=S.L.app[i];S.fix[k]=S.f;S.lf=k;S.fr=FREEZE;E('app',k,c,r)}
  else{E('bonk',c,r);return}
  for(const e of S.en)if(e.s===0&&Math.abs(e.x+EW[e.t]/2-c*16-8)<15&&Math.abs(e.y+EH[e.t]-r*16)<5){e.s=1;e.c=0;E('stomp',e,1)}
}
function hurt(S,E,dir){
  const p=S.p,n=Math.min(5,S.momo);S.momo-=n;S.hurts++;p.inv=100;p.kb=16;p.vx=dir*1.9;p.vy=-3;p.on=0;p.hold=0;E('hurt',n);
}
function step(S,I,E){
  E=E||nop;S.f++;const p=S.p,T=TW;
  if(S.fr>0){if(--S.fr===0)convert(S,S.lf,E);return}
  if(S.done){const w=GOAL+10-p.x;I=Math.abs(w)<2.5?0:w>0?RIGHT:LEFT;if(I)p.vx=cl1(p.vx,-1,1);else{p.vx=0;p.d=1;if(!p.sit)p.sit=S.f}}
  if(p.warp){
    p.wt++;p.vx=p.vy=0;
    if(p.warp===1){p.y+=.7;if(p.wt>30){p.x=(ROOM+2)*T;p.y=2*T;p.warp=0;p.room=1;p.pi=-1;E('warp')}}
    else if(p.wt>16){p.x=WARP[0]*T+11;p.y=WARP[1]*T-PH;p.warp=0;p.room=0;p.vy=-5;p.on=0;E('warp')}
    return;
  }
  platforms(S);
  if(p.pi>=0){const q=S.pl[p.pi];if(q.a&&q.k!==3){p.x+=q.dx;p.y=q.y-PH}}
  // run
  const l=I&LEFT,r=I&RIGHT,j=I&JUMP,press=j&&!p.j;p.j=j?1:0;
  const max=p.pow?2.35:1.75,acc=p.on?.17:.12;
  if(p.kb>0)p.kb--;
  else if(r&&!l){p.vx=Math.min(max,p.vx+acc*(p.vx<0?2.2:1));p.d=1}
  else if(l&&!r){p.vx=Math.max(-max,p.vx-acc*(p.vx>0?2.2:1));p.d=-1}
  else{p.vx*=p.on?.8:.95;if(Math.abs(p.vx)<.06)p.vx=0}
  // down into the open water tank
  if((I&DOWN)&&p.on&&!p.room){const c=Math.floor((p.x+PW/2)/T);if((c===WARP[0]||c===WARP[0]+1)&&Math.round((p.y+PH)/T)===WARP[1]){p.warp=1;p.wt=0;p.x=WARP[0]*T+11;E('sink');return}}
  // jump, forgiving at ledges and just before landing
  p.buf=press?7:Math.max(0,p.buf-1);p.coy=p.on?6:Math.max(0,p.coy-1);
  if(p.buf&&p.coy){p.vy=-5.5;p.on=0;p.buf=p.coy=0;p.hold=1;E('jump')}
  if(!j)p.hold=0;
  // sideways
  p.x+=p.vx;
  const t0=Math.floor(p.y/T),b0=Math.floor((p.y+PH-1)/T);
  if(p.vx>0){const c=Math.floor((p.x+PW-.001)/T);for(let y=t0;y<=b0;y++)if(at(S,c,y)){p.x=c*T-PW;p.vx=0;break}}
  else if(p.vx<0){const c=Math.floor(p.x/T);for(let y=t0;y<=b0;y++)if(at(S,c,y)){p.x=(c+1)*T;p.vx=0;break}}
  for(const q of S.pl)if(q.k===1&&q.a&&p.x+PW>q.x&&p.x<q.x+q.w&&p.y+PH>q.y+7){
    if(p.x+PW/2<q.x+q.w/2)p.x=q.x-PW;else p.x=q.x+q.w;p.vx=0;
  }
  if(!p.room)p.x=Math.max(2,Math.min(291*T,p.x));
  // up and down
  const feet=p.y+PH;
  p.vy+=p.vy<0&&p.hold?.22:.4;p.gl=0;
  if(p.umb&&j&&p.vy>.5){p.vy=Math.min(p.vy,.8);p.gl=1}
  if(p.vy>5)p.vy=5;
  const fall=p.vy>.5;p.y+=p.vy;p.on=0;p.pi=-1;
  const c0=Math.floor(p.x/T),c1=Math.floor((p.x+PW-.001)/T);
  if(p.vy>=0){
    const y=Math.floor((p.y+PH)/T);
    if(feet<=y*T+.5)for(let c=c0;c<=c1;c++)if(at(S,c,y)){if(fall)E('land',p.vy);p.y=y*T-PH;p.vy=0;p.on=1;p.ch=0;break}
    let best=-1;
    S.pl.forEach((q,i)=>{if(q.a&&p.x+PW>q.x&&p.x<q.x+q.w&&feet<=q.y-q.dy+7&&p.y+PH>=q.y&&(best<0||q.y<S.pl[best].y))best=i});
    if(best>=0){
      const q=S.pl[best];p.y=q.y-PH;p.ch=0;
      if(q.k===3){p.vy=j?-7.6:-6.4;p.hold=1;E('boing',q)}
      else{if(fall)E('land',p.vy);p.vy=0;p.on=1;p.pi=best}
    }
  }else{
    const y=Math.floor(p.y/T),a=at(S,c0,y),b=at(S,c1,y);
    if(a||b){
      if(!a&&b&&p.x+PW-c1*T<=4)p.x=c1*T-PW;
      else if(a&&!b&&(c0+1)*T-p.x<=4)p.x=(c0+1)*T;
      else{const m=Math.floor((p.x+PW/2)/T);p.y=(y+1)*T;p.vy=.6;p.hold=0;hitBlock(S,at(S,m,y)?m:a?c0:c1,y,E);if(S.fr)return}
    }
  }
  if(p.inv>0)p.inv--;if(p.pow>0&&--p.pow===0)E('calm');
  // momos and pickups
  const mc=Math.floor(p.x/T);
  for(let c=mc-1;c<=mc+1;c++){const a=S.L.mb[c];if(a)for(const i of a)if(!S.mo[i]){const m=S.L.mo[i];if(p.x+PW>m.x-1&&p.x<m.x+11&&p.y+PH>m.y-1&&p.y<m.y+10){S.mo[i]=1;S.momo++;E('momo',m)}}}
  S.L.pk.forEach((k,i)=>{if(!S.pk[i]&&p.x+PW>k.x&&p.x<k.x+16&&p.y+PH>k.y&&p.y<k.y+16){S.pk[i]=1;if(k.k==='umb')p.umb=1;else p.pow=260;E(k.k,k)}});
  if(p.umb&&p.x>ZX[4]*T+20){p.umb=0;E('blown')}
  // the exam site keeps sending refresh wheels until the bot is found
  if(!S.fix[3]&&p.x>164*T&&p.x<187*T&&++S.sp%118===60){S.en=S.en.concat({t:3,x:188.6*T,y:9*T-26,bx:0,by:0,vx:-1.25,vy:-2,s:0,c:0,id:S.f});E('spawn',S.en[S.en.length-1])}
  // annoyances
  for(const e of S.en){
    if(e.s>=2)continue;const w=EW[e.t],h=EH[e.t],dx=e.x-p.x;
    if(e.s===1){if(e.t===1){if(++e.c>150&&!S.fix[1]&&Math.abs(dx+w/2)>34&&Math.abs(dx)<300){e.s=0;e.c=0;E('popup',e)}}else if(++e.c>24)e.s=3;continue}
    if(Math.abs(dx)>300)continue;
    if(e.t===1){e.x=e.bx+14*Math.sin(S.f/64+e.id);e.y=e.by+8*Math.sin(S.f/36+e.id)}
    else if(e.t===4){e.x=e.bx+22*Math.sin(S.f/78+e.id);e.y=e.by+17*Math.sin(S.f/44+e.id*2)}
    else if(e.t===3){
      e.vy=Math.min(5,e.vy+.25);e.x+=e.vx;e.y+=e.vy;const r=Math.floor((e.y+h)/T),c=Math.floor((e.x+w/2)/T);
      if(e.vy>=0&&at(S,c,r)===GND&&e.y+h-e.vy<=r*T+1){e.y=r*T-h;e.vy=0;if(!at(S,Math.floor((e.x-2)/T),r))e.vy=-3.9}
      if(e.y>VH+20)e.s=3;
    }else{
      let v=e.vx;if(e.t===5&&Math.abs(dx)<130)v=dx>0?-.72:.72;if(e.t===2&&(S.f+e.id*50)%170<44)v=0;
      const c=Math.floor((v>0?e.x+w:e.x)/T),r=Math.floor((e.y+h+2)/T);
      if(v){if(at(S,c,r-1)||!at(S,c,r)){e.vx=-e.vx}else{e.x+=v;e.vx=Math.sign(v)*Math.abs(e.vx)}}
    }
    if(p.x+PW>e.x+1&&p.x<e.x+w-1&&p.y+PH>e.y+1&&p.y<e.y+h){
      if(p.pow){e.s=1;e.c=0;S.momo+=2;S.stomps++;E('stomp',e,2)}
      else if(fall&&feet<=e.y+9){p.vy=j?-5.6:-4;p.hold=j?1:0;p.on=0;p.pi=-1;p.y=e.y-PH;e.s=1;e.c=0;p.ch++;S.stomps++;S.momo+=p.ch;E('stomp',e,p.ch)}
      else if(!p.inv)hurt(S,E,dx+w/2>5?-1:1);
    }
  }
  // checkpoints, falling, going home
  if(p.on&&!p.room&&p.pi<0)while(S.cp<S.L.cp.length-1&&p.x>=S.L.cp[S.cp+1].x)S.cp++;
  if(p.y>VH+26){const c=S.L.cp[S.cp];S.falls++;E('fall');Object.assign(p,{x:c.x,y:c.y,vx:0,vy:0,inv:80,pow:0,kb:0,pi:-1,on:1})}
  if(p.room&&p.x>(ROOM+18.2)*T){p.warp=2;p.wt=0;E('sink')}
  if(!S.done&&p.x>=GOAL&&p.on&&!p.room){S.done=S.f;E('home')}
}
if(typeof module!=='undefined')Object.assign(globalThis,{PW,PH,LEFT,RIGHT,JUMP,DOWN,FREEZE,newGame,cloneGame,step});
