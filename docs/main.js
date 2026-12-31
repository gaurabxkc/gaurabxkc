'use strict';
// The page: keys, touch, gamepad, the demo, and starting over.
const LINKS=['android-voicemail','college-wifi','traverse-checker','ioe-exam-notice-bot','cliamp-plugin-autoplay','cliamp-plugin-pomodoro'];
const ROOMC=['#233c4a','#133a5c','#24452b','#20363b','#46181d','#071a2b'];
(function(){
  const $=s=>document.querySelector(s),cv=$('#game'),c=cv.getContext('2d'),scr=mk(VW,VH),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  loadGame();const DM=demoInputs();let S,V,lay,mode='demo',di=0,acc=0,last=0,idle=0,out=null,hands=newHands(),keys=new Set(),ptr=new Map(),pk=0,mut=0,stp=0,z=-1;
  const fresh=()=>{S=newGame(LV);V=newView(S);V.snd=mode==='play';di=0;document.querySelectorAll('#apps a').forEach(a=>a.classList.remove('on'));z=-1};
  const leave=m=>{if(!out)out={m,t:0}};
  function fit(){
    const w=innerWidth,h=innerHeight,touch=matchMedia('(pointer: coarse)').matches;
    lay=touch?(h>w?tall(Math.round(Math.min(640,Math.max(430,340*(h*.88)/w)))):LAY.wide):LAY.desk;
    let k=Math.min(w/lay.w,(h-(touch?0:96))/lay.h);const d=devicePixelRatio||1;if(!touch&&k*d>=2)k=Math.floor(k*d)/d;
    cv.width=lay.w;cv.height=lay.h;cv.style.width=lay.w*k+'px';cv.style.height=lay.h*k+'px';c.imageSmoothingEnabled=false;
  }
  addEventListener('resize',fit);fit();fresh();
  const KM={ArrowLeft:LEFT,KeyA:LEFT,ArrowRight:RIGHT,KeyD:RIGHT,ArrowUp:JUMP,KeyW:JUMP,Space:JUMP,KeyZ:JUMP,KeyX:JUMP,KeyK:JUMP,ArrowDown:DOWN,KeyS:DOWN};
  const wake=()=>{idle=0;if(mode==='demo'){mode='wait';auStart();leave('play');return true}if(mode==='pause'){mode='play';return true}return false};
  const sound=()=>{AU.on=!AU.on;mut=8};
  const start=()=>{stp=8;if(wake())return;if(S.done)leave('play');else if(mode==='play')mode='pause'};
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('a')&&e.code==='Enter')return;
    if(e.code==='KeyM'){sound();return}if(e.code==='KeyR'){auStart();mode='wait';leave('play');return}
    if(e.code==='Enter'||e.code==='KeyP'||e.code==='Escape'){if(!e.repeat)start();e.preventDefault();return}
    if(KM[e.code]){e.preventDefault();if(!e.repeat&&wake())return;keys.add(e.code)}
  });
  addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>{keys.clear();ptr.clear();if(mode==='play'&&!S.done)mode='pause';AU.mode='off'});
  document.addEventListener('visibilitychange',()=>{if(AU.c)document.hidden?AU.c.suspend():AU.c.resume()});
  const role=e=>{
    const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*lay.w,y=(e.clientY-r.top)/r.height*lay.h,[px,py,l]=lay.pad,big=lay===LAY.desk?6:26;
    for(const[i,[a,b]]of lay.st.entries())if(x>a-10&&x<a+34&&y>b-12&&y<b+18)return i?'start':'sound';
    if(Math.hypot(x-px,y-py)<l+big+6){const u=x-px,v=y-py;return Math.abs(u)<l*.22&&Math.abs(v)<l*.22?0:v>Math.abs(u)*1.15?DOWN:v<-Math.abs(u)*1.6?JUMP:u>0?RIGHT:LEFT}
    if(Math.hypot(x-lay.a[0],y-lay.a[1])<lay.a[2]+big||Math.hypot(x-lay.b[0],y-lay.b[1])<lay.b[2]+big)return JUMP;return 0;
  };
  cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);const r=role(e);if(r==='sound'){auStart();sound();return}if(r==='start'){start();return}if(wake())return;ptr.set(e.pointerId,r)});
  cv.addEventListener('pointermove',e=>{if(ptr.has(e.pointerId)){const r=role(e);if(typeof r==='number')ptr.set(e.pointerId,r)}});
  for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>ptr.delete(e.pointerId));cv.addEventListener('contextmenu',e=>e.preventDefault());
  function input(){
    let I=0;for(const k of keys)I|=KM[k];for(const v of ptr.values())I|=v;
    for(const g of navigator.getGamepads?.()||[])if(g){const b=i=>g.buttons[i]?.pressed;if(g.axes[0]<-.4||b(14))I|=LEFT;if(g.axes[0]>.4||b(15))I|=RIGHT;if(g.axes[1]>.6||b(13))I|=DOWN;if(b(0)||b(1)||b(2)||b(3))I|=JUMP;if(b(9)&&!pk)start();pk=b(9)}
    return I;
  }
  function tick(){
    let I=input();if(I){if(wake())I=0;idle=0}else if(mode==='play'&&++idle>60*50)leave('demo');
    if(mode==='demo')I=DM[di++]||0;else if(mode==='wait')I=0;
    if(mode!=='pause'){step(S,I,(...a)=>{ev(S,V,...a);if(a[0]==='fixed')document.querySelectorAll('#apps a')[a[1]]?.classList.add('on')});vstep(S,V);if(calm)V.shake=0}
    if(mode==='demo'&&di>DM.length+90)leave('demo');
    if(out){out.t++;V.iris=Math.min(1,out.t/26);if(out.t>34){mode=out.m;out=null;fresh()}}
    moveHands(hands,mode==='demo'?I:0);hands.v+=((mode==='demo'?1:0)-hands.v)*.09;if(hands.v<.01)hands.v=0;
    AU.zone=S.p.room?3:zoneOf(S.p.x);AU.mode=mode==='play'?V.mode:'off';if(mut)mut--;if(stp)stp--;
    const n=zoneOf(S.p.x);if(n!==z){z=n;document.body.style.backgroundColor=ROOMC[z]}
    return I;
  }
  let I=0;
  function loop(t){
    requestAnimationFrame(loop);acc=Math.min(acc+(t-last||0),110);last=t;let n=0;while(acc>=16.6){acc-=1000/60;I=tick();n++}if(!n)return;
    render(scr.x,S,V);const s=scr.x;
    if(mode==='demo'&&(V.f>>5)%3&&!V.panel)txt(s,'PRESS ANY BUTTON',VW/2,163,'#ffd23f',1,1);
    if(mode==='pause'){R(s,0,0,VW,VH,'rgba(8,16,26,.55)');txt(s,'PAUSED',VW/2,74,'#fff',3,1);txt(s,'PRESS ANYTHING TO GO ON',VW/2,100,'#ffd23f',1,1)}
    if(mode==='play'&&S.done&&S.f-S.done>200&&(V.f>>5)%3)txt(s,'START TO PLAY AGAIN',VW/2,163,'#ffd23f',1,1);
    if(mode==='play'&&!S.p.room&&S.f<420&&S.p.x<160){const a=cl(S.f/30)*cl((160-S.p.x)/60);s.globalAlpha=a;txt(s,lay===LAY.desk?'ARROWS TO MOVE, SPACE TO JUMP':'A TO JUMP',VW/2,163,'#ffd23f',1,1);s.globalAlpha=1}
    drawConsole(c,lay,scr,{I,hands,led:mode!=='pause',start:stp,mute:mut,off:!AU.on,b:0});
  }
  $('#apps').innerHTML=APPS.map((a,i)=>{const s=A.app[i],o=mk(s.width*3,s.height*3);o.x.drawImage(s,0,0,o.width,o.height);return `<a href="https://github.com/gaurabxkc/${LINKS[i]}" style="--k:${AC[i]}"><img src="${o.toDataURL()}" alt=""><span>${['Dhaka Voice','Dhaka Wi-Fi','traverse-checker','Exam notice bot','cliamp autoplay','cliamp pomodoro'][i]}</span></a>`}).join('')+'<a href="https://github.com/gaurabxkc"><span>github.com/gaurabxkc</span></a>';
  if(/[?&]test/.test(location.search))window.T={get S(){return S},get V(){return V},get mode(){return mode},get lay(){return lay.n},get L(){return lay},get held(){return ptr.size}};
  requestAnimationFrame(loop);
})();
