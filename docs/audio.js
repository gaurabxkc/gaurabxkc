'use strict';
// A little original tune and all the sound effects, made from plain oscillators.
const AU={c:null,on:true,zone:0,mode:'play',i:0,t:0};
const LEAD=['7.4.797.4.2.0.24','9.7.4.7.9--.c.9.','5.9.c.9.7.5.4.5.','7--.2.4.7.......','7.4.797.c.b.9.7.','b.9.7.4.7--.4.7.','9.5.9.c.b.7.b.e.','c---..7.c.......'].join('');
const ROOT=[0,-3,5,7,0,4,5,0],THIRD=[4,3,4,4,4,3,4,4],hz=n=>523.25*2**(n/12);
function auStart(){
  if(AU.c){AU.c.resume();return}
  const K=window.AudioContext||window.webkitAudioContext;if(!K)return;const c=AU.c=new K();
  AU.out=c.createGain();AU.out.gain.value=.5;AU.out.connect(c.destination);
  AU.lp=c.createBiquadFilter();AU.lp.type='lowpass';AU.lp.frequency.value=9000;AU.mus=c.createGain();AU.mus.gain.value=.5;AU.lp.connect(AU.mus);AU.mus.connect(AU.out);
  const b=AU.nz=c.createBuffer(1,c.sampleRate*.5,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  AU.t=c.currentTime+.1;setInterval(auTick,40);
}
function note(f,t,d,type,v,to,dst){const c=AU.c,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dst||AU.out);o.start(t);o.stop(t+d+.02)}
function hiss(t,d,v,hp,dst){const c=AU.c,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=AU.nz;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(dst||AU.out);s.start(t,Math.random()*.2,d+.02)}
function auTick(){
  const c=AU.c;if(!c||c.state!=='running')return;if(AU.t<c.currentTime-.3)AU.t=c.currentTime+.05;
  while(AU.t<c.currentTime+.16){
    const i=AU.i%128,b=i>>4,s=i&15,t=AU.t,m=AU.mode,z=AU.zone,D=AU.lp;AU.i++;AU.t+=.125;
    if(m==='night'){if(s%8===3){note(4300,t,.03,'sine',.03);note(4300,t+.05,.03,'sine',.03)}continue}
    if(m==='off'||!AU.on)continue;
    AU.lp.frequency.setTargetAtTime(z===3?900:z===5?2600:9000,t,.3);
    const q=LEAD[i];if(q!=='.'&&q!=='-'){let n=1;while(LEAD[i+n]==='-')n++;note(hz(parseInt(q,16)+(z===4?0:z===5?-12:0)),t,.13*n+.09,z===2||z===5?'triangle':'square',z===2||z===5?.2:.075,0,D)}
    const r=ROOT[b];if([0,6,8,14].includes(s))note(hz(r-24),t,.2,'triangle',.32,0,D);if(s===11)note(hz(r-17),t,.16,'triangle',.24,0,D);
    if(s%2===0)note(hz(r+[0,THIRD[b],7,12][(s>>1)%4]-12),t,.09,'square',.026,0,D);
    if(z!==5){if(s===0||s===8||(z===4&&s%4===0))note(150,t,.12,'sine',.5,45,D);if(s===4||s===12)hiss(t,.1,.16,1500,D);if(s%2===0||z===4)hiss(t,.03,.05,7000,D)}
  }
}
function sfx(n,a){
  if(!AU.c||!AU.on)return;const t=AU.c.currentTime,s=(f,d,k,ty='square',v=.09,to)=>note(f,t+k,d,ty,v,to);
  ({jump(){s(300,.16,0,'square',.07,640)},momo(){s(988,.07,0);s(1319,.2,.06)},stomp(){s(520*1.12**Math.min(a||1,8),.13,0,'square',.1,150);hiss(t,.06,.15,900)},brk(){hiss(t,.18,.3,500);s(180,.12,0,'square',.1,60)},stm(){s(784,.06,0);s(1175,.16,.05);hiss(t,.2,.05,4000)},bonk(){s(130,.08,0,'square',.1,90)},boing(){s(180,.28,0,'triangle',.35,900)},
  app(){[0,4,7,12,16,19,24].forEach((k,i)=>s(hz(k-5),.22,i*.065,'square',.08))},fixed(){[12,19,24].forEach((k,i)=>s(hz(k),.3,i*.05,'triangle',.18))},convert(){s(900+Math.random()*500,.12,Math.random()*.15,'triangle',.12,1800)},hurt(){s(300,.3,0,'sawtooth',.1,80)},fall(){s(500,.5,0,'square',.07,70)},umb(){s(500,.2,0,'triangle',.25,1000)},tea(){[0,3,7,10,12,15,19].forEach((k,i)=>s(hz(k),.1,i*.05))},sink(){s(400,.4,0,'triangle',.3,90)},warp(){s(120,.35,0,'triangle',.3,500)},popup(){s(620,.05,0);s(470,.1,.06)},ring(){for(let i=0;i<6;i++)s(i%2?1300:1050,.04,i*.045,'square',.02)},meh(){s(420,.3,0,'sawtooth',.05,330)},ribbit(){s(190,.06,0,'sawtooth',.06,260);s(190,.09,.09,'sawtooth',.06,290)},home(){[0,4,7,12,7,12,16,19].forEach((k,i)=>s(hz(k-12),.4,i*.13,'triangle',.25))}}[n]||(()=>{}))();
}
