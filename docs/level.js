'use strict';
// The level, in 16 px tiles. Six areas, one per app.
const TW=16,VW=320,VH=180,ROWS=12,COLS=330;
const GND=1,BRK=2,STM=3,APP=4,USED=5,TANK=6,WALL=7;
const ZX=[0,54,97,149,193,237,293];
const zoneOf=x=>{let z=0;while(z<5&&x>=ZX[z+1]*TW)z++;return z};
const GOAL=278*TW, WARP=[50,7], ROOM=300;
const EW=[12,22,14,14,14,16], EH=[15,15,16,14,16,16];

function makeLevel(){
  const T=new Uint8Array(ROWS*COLS),L={T,en:[],mo:[],pl:[],pk:[],de:[],cp:[],gr:[],app:{}};
  const set=(x,y,v)=>{T[y*COLS+x]=v};
  const G=(a,b,t)=>{L.gr.push([a,b,t]);for(let x=a;x<=b;x++)for(let y=t;y<ROWS;y++)set(x,y,GND)};
  const top=x=>{for(let y=0;y<ROWS;y++)if(T[y*COLS+x]===GND)return y;return ROWS};
  const M=(x,y)=>L.mo.push({x:x*TW+3,y:y*TW+3});
  const row=(a,b,y)=>{for(let x=a;x<=b;x++)M(x,y)};
  const arc=(a,b,hi,lo)=>{const n=b-a;for(let i=0;i<=n;i++){const u=i/n*2-1;M(a+i,hi+(lo-hi)*u*u)}};
  const E=(t,x,y)=>{const gy=y===undefined?top(Math.floor(x))*TW-EH[t]:y*TW;L.en.push({t,x:x*TW,y:gy,bx:x*TW,by:gy,vx:t===3?-1.25:-.35,vy:0,s:0,c:0,id:L.en.length})};
  const D=(k,x,o)=>L.de.push({k,x:x*TW,y:top(Math.floor(x))*TW,...o});
  const A=(k,x,y)=>{set(x,y,APP);L.app[y*COLS+x]=k};
  const tank=(x,y)=>{for(const c of[0,1])for(const r of[0,1])set(x+c,y+r,TANK)};

  // 1. rooftops, early morning: missed calls
  G(0,11,9);G(14,24,8);G(27,35,9);G(39,52,9);
  row(7,9,8);arc(11,14,5.2,6.4);tank(18,6);row(18,19,5);E(0,22);row(21,23,7);
  E(0,29);set(29,5,STM);L.pl.push({k:3,x:31.5*TW,y:114,w:44,a:1});for(const y of[.6,1.7,2.8])row(32,33,y);
  arc(35,39,5,7);set(42,5,BRK);set(43,5,STM);set(44,5,BRK);E(0,44);E(0,49);A(0,47,5);tank(...WARP);
  D('plant',1);D('plant2',10);D('pigeons',5);D('stair',15);D('plant',24);D('pigeons',21);D('flags',27,{w:8*16});D('plant2',39);D('dish',41);D('plant',52);
  // 2. campus, noon: login pages
  G(55,78,9);
  row(57,59,8);E(1,60.5,6.7);set(62,5,BRK);set(63,5,STM);set(64,5,BRK);E(1,66,6.4);E(1,69.5,7);A(1,72,5);
  for(let x=75;x<78;x++)for(let y=0;y<9;y++)set(x,y,WALL);
  for(let i=0;i<4;i++){L.pl.push({k:1,z:1,i,x:(79+i*2)*TW,w:32,y:214,ty:128-i*16,a:0});M(79.5+i*2,6.4-i)}
  G(87,96,9);arc(88,92,3.4,7.6);set(94,5,STM);
  D('tree',57);D('bench',59);D('bike',65);D('tree',68);D('tree2',73);D('tree2',88);D('dog',90);D('tree',95);
  // 3. terraces, afternoon: bad readings
  G(97,101,9);G(102,105,8);G(106,109,7);G(110,115,6);
  row(99,101,8);row(103,104,7);E(2,104);row(107,108,6);E(2,114);set(111,2,BRK);set(112,2,STM);set(113,2,BRK);arc(115,118,3,5.4);
  G(118,124,8);E(2,123);A(2,121,4);
  for(let i=0;i<4;i++){L.pl.push({k:2,i,x:(125+i*2)*TW,w:32,y:128,a:0});M(125.5+i*2,6.6)}
  G(133,138,8);row(136,137,7);
  L.pl.push({k:0,car:1,x:139*TW,x0:139*TW,x1:149*TW-42,w:42,y:128,a:1,t:0});arc(140,147,4.6,6);
  D('paddy',98);D('goat',107);D('paddy',111);D('hut',114.2);D('tea',133.6);D('goat',119);
  // 4. monsoon: refreshing the exam site
  G(149,157,8);L.pk.push({k:'umb',x:153*TW,y:6.4*TW});arc(158,165,3.2,5.6);
  G(166,176,9);set(169,5,BRK);set(170,5,STM);set(171,5,BRK);E(3,175);row(173,175,8);
  G(179,191,9);row(180,182,8);A(3,186,5);
  D('sign',151,{t:1});D('puddle',155);D('frog',168);D('puddle',172);D('pole',167);D('frog',183);D('puddle',181);D('pole',180);D('pc',188.4);
  // 5. sunset, no music: the queue ran out
  G(194,207,9);arc(191,194,5.4,6.8);E(4,198.5,6.3);set(199,5,BRK);set(200,5,STM);set(201,5,BRK);E(4,203,5.6);A(4,205,5);
  for(let i=0;i<8;i++){L.pl.push({k:1,z:4,i,x:(208+i*2)*TW,w:32,y:214,a:0});if(i%2)M(208.5+i*2,4.2),M(209.1+i*2,3.4)}
  G(224,236,9);L.pk.push({k:'tea',x:226*TW,y:6.8*TW});E(4,231,5);for(let x=229;x<234;x++)set(x,5,x===231?STM:BRK);row(229,233,8);
  D('speaker',195);D('speaker',197);D('mic',202);D('speaker',224.6);D('speaker',228);D('speaker',234.6);
  // 6. night: no breaks
  G(237,250,9);for(const x of[240,243,246,249])E(5,x);row(239,248,8);arc(250,253,5,6);
  G(253,263,8);E(5,257);E(5,260);A(5,261,4);arc(263,266,5,6.6);
  G(266,292,9);row(269,274,8);
  D('lamp',238.6);D('lamp',245);D('bush',242);D('lamp',254);D('bush',258);D('lamp',267);D('fence',269,{w:80});D('lamp',274.4);D('home',279);D('bush',285);D('lamp',287);
  // inside the water tank
  for(let x=ROOM;x<ROOM+20;x++){for(const y of[10,11])set(x,y,TANK);set(x,0,TANK)}
  for(let y=0;y<ROWS;y++){set(ROOM,y,TANK);if(y<7)set(ROOM+19,y,TANK)}
  for(let y=0;y<3;y++)row(ROOM+5,ROOM+14,3.2+y*1.5);set(ROOM+9,6,STM);set(ROOM+10,6,STM);
  for(const x of[2,15,28,40,56,88,98,111,119,134,150,167,180,195,225,238,254,267])L.cp.push({x:x*TW,y:top(x)*TW-18});
  L.mb={};L.mo.forEach((m,i)=>{const c=Math.floor(m.x/TW);(L.mb[c]=L.mb[c]||[]).push(i)});
  return L;
}
if(typeof module!=='undefined')Object.assign(globalThis,{TW,VW,VH,ROWS,COLS,GND,BRK,STM,APP,USED,TANK,WALL,ZX,zoneOf,GOAL,WARP,ROOM,EW,EH,makeLevel});
