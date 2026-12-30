'use strict';
function lanternSky(t){
  for(let j=0;j<8;j++){
    const x=[330,548,583,309,616,524,353,585][j]+4*sin(t*.5+j);
    const y=268-((j*79+t*(3+j%4))%311);
    alpha(min(.86,(268-y)/83),()=>nightLight(x,y,.22+(j%3)*.11,t+j))
  }
  const u=(t%11)*.52;
  if(u<1)alpha(sin(u*PI),()=>{
    const x=522-215*u,y=16+85*u;
    line(x,y,x+85,y-33,grad(x,y,x+85,y-33,['#fffdcf','#ffe68f00']),1.4);star(x,y,4,ivory);glow(x,y,14,honey,.37)
  })
}
let chartURL;
function starMap(){
  if(!chartURL)chartURL=sheet(500,142,()=>{
    const r=dice(734);
    rect(0,0,500,142,grad(0,0,500,113,['#0e2438','#282348','#31192f','#110d28']));
    texture(0,0,500,142,850,['#a7bcdda0','#f4bb9080','#889ed281'],r);
    for(let i=0;i<45;i++)glow(r()*500,r()*142,26+r()*47,pick(r,['#4b85cd','#4b68c5','#9267cd']),.13);
    for(let i=0;i<100;i++)star(500*r(),142*r(),r()*2+.4,ivory);
    for(let y=90;y<143;y+=4)for(let i=0;i<20;i++)rect(r()*500,y,r()*19+3,1,'#7ceaf835');
    const route='M-8 103Q21 63 62 80C98 97 134 61 187 64S268 117 312 83S377 24 437 54Q472 74 512 34';
    path(route,null,'#ffb55d25',6);g.setLineDash([4,4]);path(route,null,'#ffdf85',1.65);g.setLineDash([]);
    for(let i=0;i<4;i++)at(62+i*125,[80,64,83,54][i],()=>{
      const c=newChapters[i].color;
      glow(0,2,61,c,.37);
      for(let a=0;a<6;a++)rect(-28+r()*10,27+a*3,r()*27+22,1,tint(c,.55-.067*a));
      poly([-40,13,-24,3,17,0,40,12,29,20,3,28,-24,23],ink,c,1.2);
      poly([-38,13,-24,3,17,0,38,12,5,19],palettes[i][2]);
      if(i===0){for(let j=-2;j<=2;j++){
        const h=-16-11*(j%2===0);rect(j*13-5,h,10,40,ink);nightLight(j*13,h+3,.48)
      }}else if(i===1){
        for(let a=0;a<20;a++)blossom(r()*59-29,r()*36-27,.6+r()*.42,r()*3)
      }else if(i===2){
        for(let j=-1;j<2;j++){rect(j*17-7,-23,14,36,'#4a1b2a');flame(j*17,-22,1,2)}
        wheel(-20,5,16,1,'#cc6a47',ink)
      }else ellipsePlanet(0,-3,28,c,'#5c4589');
      stamp(enemySprite(newChapters[i].boss),0,-8,.92);
      diamond(0,25,6,9,honey,ink);star(0,25,4,ivory)
    });
    for(let j=0;j<4;j++)moth(124*(j+1)-4,80+sin(j*4)*27,j*2,.69)
  }).toDataURL();
  return chartURL
}
function paperBoat(){
  const p=(s,c,b=ink,w=2)=>path(s,c,b,w);
  p('M-102 -6L-44 4L0 -75L38 3L102 -12L54 42L-57 42Z','#d37e49',ink,4);
  p('M-39 10L0 -71L5 20',ivory);p('M0 -69L42 12L4 17','#feb968');
  p('M-102 -7L52 27L55 42L-58 42Z','#ffcf78');
  p('M-60 41L100 -11L53 41Z','#fff1b3');
  p('M-94 -2L-34 14L-56 35Z','#fff8d9');
  p('M-47 39L81 -4L-7 39','#e29657','#c87549',1);
  for(let j=0;j<4;j++)at(46+j*7,24-j*4,()=>diamond(0,0,4,6,'#bc4f42'),1,1,.58);
  line(0,-69,0,-121,ink,4);line(-1,-69,-1,-121,honey,1.5);
  p('M1 -121Q26 -136 39 -121Q51 -115 68 -119Q40 -93 24 -104Q13 -112 1 -102Z',red);
  p('M2 -119Q23 -131 35 -121Q50 -112 62 -117',null,scarlet,2);
  star(19,-115,7,ivory);
  chain(0,-84,-81,-12,17,ink,'#be9156',4);
  nightLight(-52,-20,1.09);nightLight(-24,-46,.82)
}
function ferryman(){
  const p=(s,c,b=ink,w=2.6)=>path(s,c,b,w);
  p('M-35 69Q-19 25 -25 8H25L41 73Z','#16425b');
  p('M-20 27L5 54L26 22L30 35L3 68L-25 36Z','#227683');
  p('M-16 25L1 46L20 25L6 16Z','#ff9854');
  p('M-32 33C-54 8 -53 -30 -24 -43Q17 -65 42 -28Q55 -3 34 30L31 14Q18 47 -7 38L-26 18Z','#2d243b');
  oval(0,2,35,33,'#ec9974',ink,3);disc(0,-1,34,'#ffcf99',31);
  for(const j of [-1,1])at(0,0,()=>{
    disc(16,4,6,ink,8);disc(17,7,4,'#844036',3);disc(15,0,2,ivory);dot(18,3,ivory);
    pixLine(10,-9,18,-10,'#734353',2);
    disc(23,15,6,'#fc8e76',3);
    p('M26 55Q52 33 53 64Q44 71 25 76Z','#296871');
    disc(37,51,10,ink);disc(37,51,8,'#ffbf8d')
  },j,1);
  p('M-3 21Q1 24 6 20',null,'#9b494a',1.6);
  p('M-40 -1L-37 -24L27 -43L40 -13L37 10L27 -13L20 -8L14 -18Q6 -5 -9 -4L-3 -15Q-19 -5 -24 -7L-35 8Z','#28233e');
  p('M-61 -14Q-44 -27 -36 -51L-17 -67L13 -66L32 -57L45 -32L61 -22Q14 -8 -61 -14Z','#316574',ink,4);
  p('M-42 -39Q-11 -30 40 -40L47 -28Q-23 -20 -48 -28Z','#a73d48');
  p('M-61 -14Q-2 -26 61 -22Q25 -10 -61 -14','#e4a357');
  p('M-33 -50L-16 -63L11 -62L-15 -58Z','#65b7ad','#65b7ad');
  diamond(0,-36,10,14,honey,ink,2);star(0,-36,7,ivory);
  nightLight(47,1,1.3);glow(40,6,44,'#ff9633',.25);
  rect(-19,39,38,25,'#822d37');rect(-18,40,36,19,'#ea5455');diamond(0,50,6,10,honey)
}
function locomotive(){
  const p=(s,c,b=ink,w=3)=>path(s,c,b,w);
  for(let j=3;j>=0;j--)at(67+j*12,8-j*4,()=>{
    rect(-18,-25,31,62,ink);rect(-16,-23,27,56,'#246472');rect(-12,-15,18,22,honey);rect(-5,-15,3,24,ink);rect(-16,18,26,4,'#c9824c')
  },1-j*.1);
  p('M-71 37H73L61 64H-68L-85 51Z','#b93448');
  for(let j=-2;j<3;j++)wheel(j*27-3,57,15,.1,'#ab6445','#38243d');
  p('M-82 -22L-51 -42L17 -34L29 33L-61 43L-84 33Z','#31586a');
  p('M-8 -47L53 -58L66 -42L66 34L-3 34Z','#266778');
  p('M-18 -53L50 -65L76 -52L78 -40L-18 -38Z','#9d3946');
  rect(7,-32,48,39,ink);rect(10,-29,40,32,'#ffbc53');rect(26,-31,5,40,ink);
  rect(0,21,66,4,honey);
  p('M-62 -32L-68 -73L-34 -73L-40 -33Z','#35405c');
  rect(-72,-80,42,13,ink);rect(-70,-78,38,8,'#d88242');rect(-65,-61,29,3,honey);
  for(let k=0;k<=3;k++)oval(-57,k*2,33-k*5,36-k*5,[ink,'#7b5160','#e19c49',ink][k],ink,2.3);
  for(let j=0;j<10;j++)disc(-57+25*cos(j*TAU/10),1+28*sin(j*TAU/10),1.5,honey);
  for(let j=0;j<4;j++)rect(-19,-18+j*8,10,4,ink);
  rect(7,11,44,3,'#499c9b');diamond(25,24,9,7,red,ink);star(25,24,5,honey);
  oval(-57,6,16,18,'#ffb435',ink,3);star(-57,6,15,ivory);glow(-57,6,49,'#ffab31',.6);
  p('M-84 43L-21 43L-8 69L-98 69Z','#b3353e');
  for(let j=0;j<6;j++)line(-81+j*11,48,-89+j*14,65,'#ff9b52',3);
  nightLight(64,27,1.18)
}
function embrace(){
  for(let i=0;i<2;i++){
    const dark=i===1;
    at(0,0,()=>{
      for(let j=26;j>=0;j--){
        const a=-1.83-j*PI/24,x=78*cos(a),y=78*sin(a);
        const k=j>21?1-(j-21)*.107:1;
        if(!dark)stamp(tailArt(j),x,y,1.83*k);
        else{
          disc(x,y,15*k,ink);disc(x,y,13*k,'#70599b');disc(x,y-2,11*k,'#30254e');
          diamond(x,y,6*k,7*k,j%4?'#ab79f6':honey)
        }
      }
      if(dark)stamp(enemySprite('umbra'),-18,-76,.87,1.27);
      else stamp(headArt(),-18,-76,2.09,.04)
    },1,1,i*PI)
  }
  glow(0,0,99,'#ffb553',.4);star(0,0,26,ivory)
}
function skyTale(id,t){
  const u=sin(t*1.44),sway=sin(t*1.18),frame=floor(t*3)%2;
  const picture=(key,fn,x,y,s=1,a=0)=>{
    if(!tales.has(key))tales.set(key,sheet(306,302,fn,153,151));
    stamp(tales.get(key),x,y,s,a)
  };
  const actor=(name,x,y,k,a=0)=>stamp(enemySprite(name,frame),x,y+u*3,k,a);
  const glowColor=chapters[clamp(3+floor((id-11)/2),3,6)].color;
  glow(457,175,135,glowColor,.3);
  if(id===23){
    chain(457,-15,457,85,0,ink,'#e2a057');
    picture('belfry',oldBell,457,161,1.13,.039*u);
    glow(433,246,120,'#ff992a',.45);
    moth(440+sway*27,240+u*8,t,2.5);
    stamp(coinArt(),450+sway*27,253+u*8,1);
    for(let j=0;j<7;j++)star(457+88*cos(j*.84+t*.24),167+88*sin(j*.84+t*.24),4+2*sin(t+j),ivory)
  }else if(id<=12){
    if(id===11){
      picture('child',ferryman,459,148+u,1.09,.03*sway);
      at(457,228+u,()=>{
        path('M-100 -17Q-4 13 100 -17L63 39H-58Z','#f3b86a',ink,4);
        path('M-97 -14L61 38H-58Z',ivory,ink,2);
        path('M-58 38L97 -14L62 38Z','#ffdc88',ink,2);
        path('M-46 35L85 -9L28 32Z','#d37f42');
        star(53,18,9,ivory);nightLight(-79,-25,1.23,t);nightLight(79,-25,1.23,t)
      },1,1,sway*.021)
    }
    if(id===10){
      for(let j=0;j<4;j++)at(425+j*17,105+j*7,()=>{
        rect(-15,-25,31,53,ink);rect(-13,-23,27,49,'#ffb55c');rect(-11,-20,23,43,'#fff1bf');
        star(0,-4,11,'#cb4645');rect(-9,16,19,2,'#6c4a46')
      },1,1,-.38+j*.24+u*.1)
    }
    if(id===12)actor('koi',456,147,2.48,.07*u);
    if(id!==11)picture('ship',paperBoat,id===12?417:458,241+u*4,id===12?.53:1.07,.033*sway);
    for(let j=0;j<7;j++)nightLight(370+(j*103)%189,(j*153+380-t*7%218)%218+42,.31+j%3*.12,t+j);
    for(let i=0;i<44;i++)rect(344+(i*23+t*11)%211,281+i*29%21,i%9+5,1,'#fff4ac9e')
  }else if(id===13||id===14){
    at(460,168,()=>{
      for(let i=0;i<27;i++)at(0,0,()=>blossom(0,91+sin(i*6)*11,.64+i%4*.25,.2,i%3?'#ff9cb4':ivory),1,1,i*TAU/27+.058*t)
    });
    if(id===13){picture('child',ferryman,456,161+u,1.01);blossom(474,220,2.45,.21*t,ivory)}
    else actor('hart',455,180,2.78,.04*u);
    for(let i=0;i<29;i++)blossom(351+i*167%223+sin(t+i)*16,42+(i*131+t*16)%261,.35,t+i)
  }else if(id===15||id===16){
    for(let j of [-1,1])wheel(459+72*j,184+j*31,47,t*.17*j,'#c98445','#68283b',16);
    if(id===15){
      chain(456,10,456,95,0,ink,honey,9);wheel(456,180,93,t*.08,'#ee9b4c','#98503f',24);
      oval(456,180,69,69,ink,'#ffc26a',4);
      for(let i=0;i<12;i++)at(456,180,()=>diamond(0,-55,3,8,honey),1,1,i*TAU/12);
      at(456,180,()=>{line(0,3,0,-51,ivory,4);line(0,0,34,5,honey,5);star(0,0,12,honey)},1,1,.31*t)
    }else actor('anvil',456,169,2.5);
    glow(450,258,112,'#ff5324',.58);for(let i=0;i<13;i++)flame(373+i*14,282,t,1+i%4*.5)
  }else if(id===17||id===19||id===21){
    for(let i=0;i<11;i++){
      const v=(t*.24+i/11)%1;
      alpha(.8*(1-v),()=>disc(402+v*90,101-v*89,7+v*18,i%2?'#e8cba1':'#f5e3ba'))
    }
    for(let i=0;i<4;i++)rect(341,248+6*i,222,3,i%2?ink:'#ba7650');
    picture('rail',locomotive,453+u*2,172+sin(t*5),1.07);
    if(id===19)picture('child',ferryman,485,144+u,.4);
    if(id===21)picture('letter',letter,487,221+u*4,.59,.16);
    for(let i=0;i<3;i++)moth(382+i*57,248+sin(t+i)*9,t+i)
  }else if(id===20){
    picture('yaotrue',()=>yao(true),454,182+u,1.09);
    actor('umbra',506,245,.91);stamp(headArt(),404,241+u,1.92,-.29)
  }else{
    picture('pair',embrace,457,177+u,1.1,t*.19);
    if(id===18)actor('umbra',459,177,1.64);
    if(id===22){glow(454,168,178,'#ff963d',.41);moth(458,179,t,1.5)}
  }
}
