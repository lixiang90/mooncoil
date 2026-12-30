'use strict';
// Vignettes use the same moonlit balcony as the title, like a small stage.
const tales=new Map();
let pageID=0;
function birdCage(){
  const bronze='#643a39',shine='#e49746';
  g.lineJoin='round';
  function bar(d,w=4){
    path(d,null,ink,w+3);
    path(d,null,bronze,w+1);
    path(d,null,shine,w*.5)
  }
  for(let dx of [68,34,0,-34,-68]){
    bar('M'+dx+' 69 V-14 Q'+dx+' -90 0 -89',3);
  }
  oval(0,-87,20,6,bronze,ink,2);oval(0,-94,15,5,honey,ink,2);
  oval(0,-106,8,10,null,ink,6);oval(0,-106,8,10,null,shine,3);
  oval(0,69,74,16,'#382438',ink,3);
  oval(0,66,68,12,'#c57c38',ink,2);
  oval(0,65,64,11,'#6e3840',ink);
  bar('M-66 -35 Q0 -18 66 -35',5);
  bar('M-69 58 Q0 84 69 58',6);
  for(let u of [-67,-38,38,67]){
    diamond(u,-29-abs(u)*.07,5,9,honey,ink,1.5);
    diamond(u,71-abs(u)*.12,4,8,honey,ink,1.5)
  }
  // The door and its empty lock
  rect(-29,-20,58,80,'#15344f72');
  bar('M-29 67V-18H29V67',4);
  at(31,-17,()=>{
    bar('M0 0L46 -16V84L0 86Z');
    bar('M22 -9 V85',3);diamond(44,39,9,13,shine,ink,2);diamond(44,39,3,6,ink)
  });
  at(-4,0,()=>{
    oval(0,-8,9,10,null,ink,8);oval(0,-8,9,10,null,honey,5);
    rect(-13,-6,26,22,ink);rect(-11,-4,22,18,'#ef9c35');rect(-10,-4,18,4,'#ffeb8e');
    disc(0,3,3,ink);rect(-2,5,4,5,ink)
  });
  for(let j=0;j<5;j++)star(-53+j*29,61+sin(j)*4,3,'#ffedb2')
}
function bird(x,y,a,s){
  at(x,y,()=>{
    glow(0,0,31,'#ffd83f',.66);
    path('M-18 3L-12 -1Q-9 -9 -4 -3L3 -3L18 -10L12 -3L18 -2Q4 6 -6 6Q-12 6 -12 2Z','#fffad8','#e7aa45',1.1);
    disc(-9,-1,1,ink);
    path('M-3 3Q-2 -7 9 -19L8 -12L14 -16Q15 -9 5 2Z','#fffced','#efb54a',1.1);
    star(-2,2,4,'#fffefd')
  },s,s*(.85+abs(sin(a*5))*.19),.22*sin(a))
}
function oldBell(){
  const d='M-82 65 Q-61 53 -60 4 C-60 -89 54 -93 60 0 Q62 53 82 65Z';
  g.lineJoin='round';
  rect(-7,-110,14,67,ink);rect(-5,-110,5,67,'#ad6140');
  for(let i=0;i<2;i++){
    oval(0,-77+i*14,16+i*13,8,'#7e4341',ink,2.5);
    oval(0,-80+i*14,15+i*13,5,honey,ink,1.2)
  }
  path(d,grad(-68,0,67,0,['#875039','#ffc950','#e89238','#ab4f31','#633649','#b47541']),ink,4);
  clip(d,()=>{
    path('M-19 -59 Q6 -67 26 -51 Q-13 -68 -34 23 L-49 25 Q-50 -28 -19 -59','#ffed91');
    path('M0 -62 Q44 -49 40 39 L22 43 Q40 -35 0 -62','#713843');
    for(let y of [-32,-26,23,28,47]){
      const e='M-71 '+y+'Q0 '+(y+14)+' 71 '+y;
      path(e,null,'#7d3540',5);path(e,null,honey,1.65)
    }
    for(let x=-62;x<64;x+=15)diamond(x,41-x*x/840,4.5,6,honey,ink,1.2);
    texture(-66,-58,132,120,470,['#feef8e44','#48162f33'],dice(67),2);
    poly([20,60,16,29,31,20,22,3,36,-29,27,5,38,20,24,33,37,58],ink)
  });
  path('M-83 54Q0 74 83 54L86 66Q0 97 -86 66Z',honey,ink,3);
  oval(0,68,85,12,'#512432',ink,3);oval(0,65,63,7,ink);
  diamond(0,1,20,25,'#743138',ink,2);diamond(0,1,15,21,honey);
  diamond(0,0,10,15,maroon);star(0,0,8,'#ffeda5');
  path('M-42 -33L-38 -47 M-52 22L-47 -13',null,ivory,3);
  glow(-43,-38,18,honey,.5);star(-43,-38,6,'#fffacd')
}
function letter(){
  g.lineJoin='round';
  const r=dice(144);
  path('M-82 -44L27 -44L53 67L-57 67L-60 59L-66 58Z','#c6895b',ink,3);
  const paper='M-81 -41L-72 -62L56 -62Q44 -39 65 15L69 48Q56 68 42 61L-68 61Q-54 57 -73 0L-78 -25Z';
  path(paper,grad(0,-64,0,64,['#c98751','#ffe4a5','#fff2ba','#f6d497','#ce7746']),ink,3);
  clip(paper,()=>{
    texture(-80,-63,155,150,440,['#e2984944','#8c464931','#fffbcd85'],r,2);
    rect(-61,-43,111,90,'#ffefc488');g.strokeStyle='#d99258';g.strokeRect(-61,-43,111,90);
    for(let i=0;i<3;i++){
      for(let j=0;j<11;j++)rect(-54+j*9,23+7*i,2+rnd(r,7),2,'#995939')
    }
    path('M-64 -22L-34 -10L-28 -17L-18 -17L-25 -12L-19 -7L-8 -14L-3 -11L-7 -3L3 -4L4 1L-14 10L-26 8L-60 1','#f8b583','#763940',2);
    path('M59 -4Q-3 -24 -8 2Q-11 19 15 5L21 -3',null,'#81362b',11);
    path('M59 -4Q-3 -24 -8 2Q-11 19 15 5L21 -3',null,ivory,7);
    path('M-46 -2Q-48 -13 -37 -13 M23 -4Q23 -10 29 -14',null,red,5);
    path('M-6 -22C-17 -37 -1 -38 1 -32Q14 -42 10 -32Z',red);
    star(-27,-28,5,honey);star(32,-23,6,honey)
  });
  path('M-72 -62H55Q44 -57 53 -48H-79Q-91 -63 -72 -62Z','#f3c67c',ink,2);
  oval(54,-55,6,8,'#ac6350',ink,2);oval(55,-55,3,4,'#784443');
  path('M-65 60Q-78 57 -73 44H39Q39 62 52 61Z','#edac68',ink,2);
  disc(30,51,13,maroon);disc(31,50,11,red);disc(31,50,8,'#af193d');star(31,50,6,honey)
}
function yao(end){
  // A half-remembered portrait in a coat made from the night sky.
  const hair='#17132c',lock='#332244',silk='#f7ca97',shade='#ac605e';
  g.lineCap='round';g.lineJoin='round';
  const draw=(d,c,b=ink,w=2.5)=>path(d,c,b,w);
  draw('M-65 -26C-74 -119 60 -133 70 -41C80 25 78 48 108 71Q69 88 39 50L-40 83Q-63 57 -81 68Q-62 40 -65 -26Z',hair);
  draw('M8 4Q48 9 79 22Q68 18 103 48Q68 34 53 44L7 23Z',red);
  draw('M13 8Q52 24 63 31Q40 28 18 23Z',scarlet,null);
  draw('M-51 19Q0 -13 35 14Q63 24 65 86Q34 112 -76 87Q-58 28 -51 19Z','#293250');
  draw('M-52 22L-31 15L-3 57L31 15L46 28L8 96H-37Z',ivory);
  draw('M-64 44Q-50 19 -40 17L-10 64L28 13Q46 19 54 51L30 95L-62 91Z','#45617c');
  draw('M-41 23L-13 64M27 22L-17 90',null,honey,3);
  draw('M-35 1Q-3 15 27 -4L51 12Q26 41 -31 34L-56 24Z',maroon);
  draw('M-48 13Q-4 23 42 5Q11 38 -40 26Z',red,null);
  draw('M-42 21Q-21 33 26 21Q-9 34 -42 21Z',scarlet,null);
  oval(-7,31,9,9,'#d4752f',ink,2);disc(-8,29,6,honey);star(-9,27,5,warmWhite());
  draw('M-57 -53Q-65 -14 -47 1Q-7 30 30 -3Q49 -17 38 -58Q-5 -87 -57 -53Z',shade);
  draw('M-54 -48Q-61 -11 -45 0Q-1 24 25 -4Q42 -28 27 -45Z',silk,null);
  draw('M-62 2Q-71 -40 -62 -65Q-39 -107 18 -94Q65 -88 72 -43L68 12L81 42Q43 41 34 17L41 46Q18 25 20 -13Q29 -46 1 -61Q-5 -39 -28 -29L-20 -50Q-47 -28 -59 -28Z',lock);
  draw('M-53 -75Q23 -126 58 -62Q37 -80 11 -71Q53 -55 43 -19Q41 -44 11 -56Q13 -43 1 -37L1 -61Q-40 -52 -53 -75Z',hair,null);
  draw('M-51 -70Q-24 -88 11 -80L-7 -78L-1 -73L-25 -77L-31 -70L-36 -75Z','#574165',null);
  draw('M39 -66Q64 -49 55 3L49 -9Q56 -44 39 -66Z','#59405c',null);
  for(const x of [-42,0]){
    if(end){
      oval(x,-20,6.6,9,hair);disc(x,-17,4,'#8e4034');disc(x,-14,3,honey,2);disc(x-2,-23,2,ivory)
    }else path('M'+(x-10)+' -22 q9 8 18 -1 l4 2',null,hair,3);
    disc(x-1,-8,7,'#e88e79',2);
    for(let i=-4;i<=3;i+=3)pixLine(x+i,-9,x+i-1,-7,'#c26860')
  }
  path('M-28 1 Q-22 6 -16 1',null,'#813945',1.7);
  at(43,-44,()=>{
    for(let j=0;j<5;j++)at(0,0,()=>oval(0,-10,6,11,red,ink,1.6),1,1,j*TAU/5);
    diamond(0,0,7,12,honey,'#9f4530',2);star(0,0,6,ivory);
    line(2,12,2,39,honey,1.5);diamond(2,41,4,8,honey,ink)
  });
  path('M-53 -66Q-13 -58 17 -71L42 -51',null,honey,2);
  diamond(-18,-63,5,11,honey,ink);star(-18,-64,5,ivory);
  if(end){
    draw('M-49 42Q-91 38 -86 67Q-75 94 -18 62Q-3 51 9 67',null,ink,26);
    draw('M-49 42Q-91 38 -86 67Q-75 94 -18 62Q-3 51 9 67',null,half,20);
    draw('M-49 38Q-91 34 -86 63Q-75 90 -18 58Q-3 47 9 63',null,ivory,11);
    at(-56,34,()=>{disc(-20,0,12,red);stamp(headArt(false),0,-4,2,-.4)})
  }
  draw('M42 43Q59 30 67 55L67 88Q30 100 12 88L-3 63Z','#314064');
  draw('M29 56L18 81Q19 91 24 91',null,honey,2.5);
  draw('M22 58L11 82Q-32 72 -35 61Q-37 53 -24 59Q-9 50 3 61Z',silk);
  function warmWhite(){return '#fffce6'}
}
function vignette(id,t){
  if(id>=24)return dawnScene(id,t);
  if(id>=10)return skyTale(id,t);
  const sway=sin(t*1.5),u=sin(t*1.8);
  function fixed(label,fn){
    if(!tales.has(label))tales.set(label,sheet(300,266,fn,150,133));
    return tales.get(label)
  }
  if(id===1){
    chain(455,-3,455,78,0,ink,'#634c53');
    stamp(fixed('cage',birdCage),455+2*sway,186,1,.018*u);
    bird(397+12*sin(t),126+10*u,t,1.18);
    bird(527+4*u,98+10*sin(t*1.4),t+.4,.86);
    bird(456+9*u,218+6*sin(2*t),t,.7)
  }else if(id===2||id===5){
    for(const x of [394,515])chain(x,-2,455+(x-455)*.26,101,4,ink,'#78554b',9);
    at(455,171,()=>{
      line(0,48,0,111,ink,12);line(1,48,1,110,'#bd7134',7);
      disc(0,102,14,ink);disc(0,102,12,'#ac5739');disc(-3,99,8,honey);
      stamp(fixed('bell',oldBell),0,0);
      if(id===5){
        path('M0 87Q32 115 54 100Q71 91 99 113',null,maroon,11);
        path('M0 85Q32 113 54 98Q71 89 99 111',null,red,6);
        stamp(iconArt('bird'),61,97)
      }
    },1,1,.07*sway);
    if(id===2)stamp(enemySprite('warden'),405,269+u,1.06)
  }else if(id===3||id===4){
    stamp(fixed('letter',letter),458,170+u*4,1.12,.078*sway+.12);
    at(442+11*sway,260+sin(t*3)*3,()=>{
      poly([-45,-17,0,-8,4,-36,22,-8,51,-21,26,6,-27,6],'#e1bf84',ink,1.5);
      poly([-42,-15,15,1,-27,4],ivory);poly([-5,0,3,-33,5,-4],ivory);
      poly([5,-4,3,-33,21,-9],'#aa6154')
    },1,1,.07*u);
    moth(527+9*u,96+6*sway,t,1.25);
    for(let i=0;i<30;i++)rect(375+(i*47+t*4)%156,270+i*13%21,i%8+3,1,'#7ee9ff99')
  }else if(id===6||id===8||id===9){
    stamp(fixed('yao'+(id!==6),()=>yao(id!==6)),466,194+u,1.1);
    if(id===6)moth(433+6*u,245+sway*5,t,1.1);
    for(let i=0;i<88;i++){
      let x=310+(i*71)%290+sin(i+t)*8,y=(i*139+t*(11+i%5))%320;
      dot(x,y,id===9?'#ffe290cc':'#fffde39e',i%2+1,i%3?1:2)
    }
  }
  if(id===9||id===7){
    glow(451,45,282,'#ff9a42',.52);glow(557,188,134,'#ff8248',.3)
  }
}
