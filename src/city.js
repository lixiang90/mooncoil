'use strict';
// City panoramas share the same roofline at different times of day.
function tileRoof(x,y,s,wall='#293451',tile='#121527',snow=false){
  at(x,y,()=>{
    rect(-27,0,54,44,wall);rect(-30,0,60,4,tile);
    for(let i=-1;i<=1;i++){
      rect(i*17-7,8,14,20,tile);rect(i*17-5,10,10,15,i!==-1?'#fb9e54':'#a05846');
      rect(i*17-1,10,2,16,wall);rect(i*17-5,14,11,1,wall);rect(i*17-5,21,11,1,wall);
    }
    for(let j of [-1,1])rect(j*26-2,1,4,41,tile);
    path('M-38 -8Q-18 -5 0 -25Q16 -6 38 -8L29 0H-30Z',tile,ink,1.7);
    for(let i=-6;i<=6;i++)pixLine(i*4,-16+abs(i)*1.72,i*5,-1,wall,1);
    path('M-37 -8Q-18 -5 0 -25Q16 -6 37 -8',null,snow?'#c8e3ff':'#917178',snow?4:1.6);
    rect(-29,0,58,1,'#c58c62');diamond(0,-24,2,5,honey)
  },s)
}
function drumSkin(x,y,r){
  oval(x,y,r,r,'#bd3842',ink,2);oval(x,y,r*.73,r*.73,'#ffdf9b','#984037',1.42);
  for(let i=0;i<12;i++)disc(x+.86*r*cos(i*PI/6),y+.86*r*sin(i*PI/6),1,honey);
  star(x,y,r*.49,'#c84944')
}
function dialFace(x,y,r,a,c,fill=null){
  at(x,y,()=>{
    oval(0,0,48,48,fill,c,2);
    for(let u of [35,38,45])oval(0,0,u,u,null,c,1);
    for(let j=0;j<60;j++)at(0,0,()=>{
      if(j%5===0)diamond(0,-40,1.9,5,c);
      else rect(-.39,-44,.78,2.7,c)
    },1,1,j*TAU/60);
    for(let j of [0,1])at(0,0,()=>poly([-1,8,-2,-22,0,j?-38:-28,2,-22,1,8],c),1,1,j?a:a/12+.48);
    oval(0,0,5,5,c)
  },r/48)
}
function curtain(x,y,k,flip){
  at(x,y,()=>{
    for(let j=0;j<4;j++)path('M0 0H'+(85-j*17)+'Q53 23 9 37L23 70H0Z',j%2?'#862334':'#bc333f','#510f2d',2);
    path('M4 39Q49 29 85 0',null,'#f59c51',2);rect(2,35,16,4,honey);rect(10,39,3,22,honey)
  },flip?-k:k,k)
}
function goldBridge(x,y,k){
  at(x,y,()=>{
    path('M-94 9Q0 -25 94 9V24Q0 -3 -94 24Z','#8d3833',ink,2);
    for(let j=-7;j<=7;j++){
      const u=j*13,v=17*(j/7)**2;
      rect(u-2,v-26,5,23,'#a65142');diamond(u,v-26,3,4,honey,ink)
    }
    path('M-94 -5Q0 -40 94 -5M-94 9Q0 -25 94 9',null,'#ffb662',2)
  },k)
}
function cityRoom(level,seed,boss){
  const j=level-7,r=dice(seed),c=chapters[level].color;
  const [dark,base,stripe,bright]=[
    ['#0c1b2f','#142d40','#275479','#578eab'],
    ['#241225','#3b1828','#663447','#c37e50'],
    ['#181f39','#283755','#415578','#93afd3'],
    ['#22192d','#392437','#644047','#c18051']
  ][j],lamps=[],fogs=[];
  function rails(x,y,vertical=false){
    const len=vertical?275:600;
    at(x,y,()=>{
      rect(0,-7,len,15,'#0b1021');rect(0,-5,len,10,stripe);rect(0,-4,len,7,base);
      rect(0,-5,len,1,bright);rect(0,3,len,1,bright);
      for(let u=4;u<len;u+=21){
        rect(u,-3,1,6,bright);diamond(u+10,0,3,2,bright)
      }
    },1,1,vertical?PI/2:0)
  }
  const bg=sheet(640,360,()=>{
    rect(0,0,640,360,dark);
    const sky=[['#27466c','#809fb5'],['#631436','#f0965d'],['#475e96','#d6a4bd'],['#b35353','#ffda86']][j];
    rect(0,22,640,48,grad(0,25,0,62,sky));
    if(j===0||j===2){
      for(let i=0;i<22;i++)tileRoof(i*32,42+13*r(),.48+.12*r(),stripe,base,j===2);
      for(let i=0;i<11;i++)tileRoof(4+i*64,49+r()*8,1,base,dark,j===2);
      for(let x=35;x<630;x+=65)lamps.push([x,48,.72]);
      if(j===0)for(let x=0;x<=640;x+=89)chain(x,28,x+89,28,13,dark,bright,5)
    }else if(j===1){
      for(let i=0;i<10;i++){
        const x=i*66;
        curtain(x,4,.87,false);curtain(x+66,4,.87,true);drumSkin(x+33,45,11);
        if(i%2===0)lamps.push([x+2,43,.85])
      }
    }else{
      disc(320,56,23,'#fff3ae');glow(320,50,88,'#ffc955',.54);
      for(let i=0;i<14;i++){
        const x=i*48;
        rect(x,28,9,33,dark);rect(x+2,28,3,33,bright);
        path('M'+x+' 59q22 -44 52 0',null,base,3);
        diamond(x+4,43,6,11,honey,ink,1.5)
      }
    }
    clip('M24 65H616V332H24Z',()=>{
      rect(24,65,592,267,base);
      if(j===0){
        for(let y=63;y<334;y+=19)for(let x=-rnd(r,6)*12;x<615;x+=75){
          rect(x,y,73,18,r()<.5?'#1a3348':'#172e42');
          rect(x,y,73,1,'#9bd6ff21');
          for(let i=0;i<7;i++)rect(x+r()*51,y+3+r()*14,4+r()*19,1,'#60cfde16')
        }
        for(let k=0;k<23;k++){
          let x=r()*580+30,y=74+r()*240;
          oval(x,y,12+r()*44,6+r()*5,'#1b475d85');
          rect(x-16,y,34,.9,'#3e92aa90');rect(x-7,y+3,16,.9,'#59b0c763')
        }
        for(let x of [48,563])for(let y=60;y<331;y+=30){
          rect(x,y,29,29,dark);
          for(let k=0;k<3;k++)rect(x+k*9,y,2,29,stripe)
        }
      }else if(j===1){
        for(let x=21;x<610;x+=22){
          rect(x,61,20,272,r()<.4?'#452331':'#391b2b');
          rect(x,64,1,272,'#f59a5435');rect(x,91+r()*196,21,2,dark);
          for(let k=0;k<22;k++)rect(x+2+r()*16,62+r()*245,1,r()*28,'#ffb57711')
        }
        rect(60,107,521,183,'#6c172653');
        for(let y of [108,112,284,288]){
          line(65,y,575,y,'#d8975055');
          for(let x=70;x<567;x+=16)diamond(x,y,2,4,'#ffb96555')
        }
        for(let x of [90,550])for(let y of [138,257])alpha(.22,()=>drumSkin(x,y,19))
      }else if(j===2){
        for(let y=60;y<335;y+=36)for(let x=-rnd(r,2)*31;x<615;x+=62){
          rect(x,y,61,35,r()<.5?'#202f4a':'#263651');
          rect(x,y,61,1,'#99cfff29');rect(x+1,y,1,34,'#99cfff1c')
        }
        for(let i=0;i<135;i++){
          const x=r()*640,y=r()>.5?330-r()**2*64:65+r()**2*56;
          disc(x,y,8+r()*19,'#7892bc29',3+r()*8)
        }
        for(let i=0;i<44;i++)iceStar(r()*640,r()*273+64,r()*17+4,'#b9d9fa16',r()*6)
      }else{
        for(let i=0;i<48;i++)at(320,198,()=>{
          poly([0,0,370,-23,370,23],i%2?'#aa4f381a':'#210e1e2b');
          line(0,0,370,23,'#df9f6533')
        },1,1,i*TAU/48);
        for(let x of [50,590])dialFace(x,198,84,.39,'#d9884340');
        for(let x of [150,490])for(let y of [77,320])alpha(.23,()=>wheel(x,y,43,.36,bright,dark,17));
        dialFace(320,198,126,1.7,'#f1ae5849')
      }
      for(let i=0;i<2500;i++)dot(24+r()*591,65+r()*268,r()>.6?'#ffffff10':'#070b222a',1+rnd(r,3));
      alpha(j===3?.11:boss?.27:.16,()=>sigil(320,198,boss?1.47:1.17,c));
      rect(23,64,594,269,grad(0,64,0,332,['#09091caa','#0a082200','#05061900','#0a071c00','#07081c90']))
    });
    for(let y of [61,336])rails(20,y);
    for(let x of [20,620])rails(x,61,true);
    for(let x of [7,633]){
      for(let y=80;y<339;y+=48){
        rect(x-7,y-21,14,46,base);rect(x-4,y-20,9,43,stripe);
        if(j===0)parasol(x,y,.68,x===7?-PI/2:PI/2);
        if(j===1)drumSkin(x,y,12);
        if(j===2){iceStar(x,y,14,'#ceeaff',.2);lamps.push([x,y+22,.61])}
        if(j===3)sunDisk(x,y,13,honey,.1)
      }
    }
    if(j===1){curtain(0,23,.96,false);curtain(640,23,.96,true)}
    for(let x=24;x<635;x+=74){
      if(j===2)disc(x,333,17,'#8fafd5',3);
      if(j===3)chain(x,330,x+74,330,14,dark,bright,5);
      if(j===0)lamps.push([x,337,.54])
    }
    rect(0,343,640,17,grad(0,343,0,359,['#0b0d2400','#05051af0']))
  });
  for(let i=0;i<68;i++)fogs.push([r()*640,r()*330,r()*.83+.25]);
  return {bg,draw(t){
    g.drawImage(bg,0,0);
    for(const [x,y,s] of lamps)nightLight(x+sin(t+x)*1.5,y,s,t+x);
    for(let [x,y,v] of fogs){
      if(j===0){
        const u=(y+t*196*v)%330+27;
        line(x,u,x-3,u+8*v,'#8fd7f638',.79);
        if((t+x)%5<.5)oval(x,y,16*((t+x)%5),5*((t+x)%5),null,'#80dffe45')
      }else if(j===2){
        dot(x+sin(t+v+y)*6,(y+t*v*25)%330+30,'#d7edff87',v>.79?2:1,1)
      }else{
        star(x+cos(t*v)*4,(y+330-t*v*11%330)%330+26,1.9*v,tint(honey,.27+.24*sin(x+t*3)))
      }
    }
    if(j===3)alpha(.23,()=>dialFace(320,198,92,t*.26,honey))
  }}
}
const jackets=[];
function volumeArt(i){
  return jackets[i]??=sheet(186,106,()=>{
    const r=dice(999+i),col=volumes[i].tone;
    rect(0,0,186,106,grad(0,0,0,106,[
      ['#091c3d','#126884','#7596a7','#182648'],
      ['#221448','#624ca3','#f19a97','#1b2448'],
      ['#651f4d','#da544a','#ffbc68','#71354a']
    ][i]));
    texture(0,0,186,106,160,['#bedaff7a','#ffdab877'],r);
    for(let j=0;j<40;j++)star(r()*186,r()*74,.5+r()*2,ivory);
    const x=[72,121,90][i];
    glow(x,43,70,col,.67);disc(x,43,34,i===2?'#ffcf6c':ivory);
    for(let j=0;j<12;j++)rect(9+r()*165,22+r()*57,8+r()*28,1,'#fffed890');
    if(i===0){
      for(let j=0;j<11;j++)spire(j*19+4,90+j%3*11,.4+r()*.52,'#182544',true,r);
      at(-95,-29,()=>{coils();breast();ribbons(0);scarf();face(1)},.42);
      for(let j of [0,1]){
        ivy(j*177+4,-5,80,r);
        for(let k=0;k<3;k++){
          const a=(j?181:5)+(j?-1:1)*k*7,b=80+(k*7)%17;
          rect(a-2,b,4,35,'#fff3b3');flame(a,b,1,.88)
        }
      }
      moth(43,42,.7,.8)
    }else if(i===1){
      rect(0,68,187,38,'#242451');
      for(let j=0;j<160;j++)rect(r()*186,68+r()*38,2+r()*15,1,j%4?'#67bffd73':'#f4779399');
      for(let j=0;j<6;j++){
        const u=[10,26,41,145,159,177][j],y=[50,42,56,52,34,45][j];
        rect(u-2,y,4,30,ink);nightLight(u,y,.58,1)
      }
      at(91,77,paperBoat,.57,.57,-.07);
      for(let j of [13,54,154,174])nightLight(j,11+j%7,.46,0)
    }else{
      dialFace(x,43,38,2,'#ffc675');
      for(let j=0;j<6;j++)tileRoof(j*34,59+sin(j*8)*12,.68,'#763b4d','#421d3a',true);
      goldBridge(92,98,1.06);
      stamp(enemySprite('aurora'),92,53,1.34);
      for(let j of [16,170]){
        line(j,0,j,34,ink,2);nightLight(j,33,1,0)
      }
    }
    rect(0,84,186,22,grad(0,84,0,106,['#120f2900','#0e152980']))
  }).toDataURL()
}
let cityURL;
function cityMap(){
  return cityURL??=sheet(500,142,()=>{
    const r=dice(1824);
    rect(0,0,500,142,grad(0,0,500,0,['#142e59','#813447','#2f4064','#a55749']));
    for(let j=0;j<145;j++)star(r()*500,r()*120,r()*2+.3,ivory);
    glow(436,47,145,honey,.61);disc(437,50,43,'#ffcd78');
    dialFace(437,50,47,.4,honey);
    for(let i=0;i<=13;i++)tileRoof(39*i,86+sin(i*2.3)*10,.8,'#422c48','#221d39',i>=6&&i<=9);
    for(let j=0;j<4;j++){
      const x=j*125+62,y=[77,51,73,45][j],ch=chapters[7+j];
      glow(x,y,61,ch.color,.65);
      if(j===0)for(let k=0;k<35;k++){
        const u=r()*128,v=r()*126;
        line(u,v,u-3,v+11,'#ccfaff88',1)
      }
      if(j===1)for(let u of [-1,1])drumSkin(x+u*30,73,17);
      if(j===2)for(let k=0;k<25;k++)disc(252+r()*125,r()*117,1.5,ivory);
      stamp(enemySprite(ch.boss),x,y,1.24)
    }
    for(let j=0;j<5;j++){
      goldBridge(j*125+62,119,.715);
      const x=j*125;
      if(j>0&&j<4){rect(x-2,14,5,128,ink);nightLight(x,27,.98,1)}
    }
    const linePath='M0 110Q62 89 125 111T250 110T375 110T500 109';
    path(linePath,null,'#ffc86935',7);g.setLineDash([5,4]);path(linePath,null,'#ffd673',1.6);g.setLineDash([]);
    for(let j=0;j<4;j++)star(j*125+62,j%2?121:100,5.5,ivory)
  }).toDataURL()
}
function hotpot(){
  oval(0,26,81,28,'#882341',ink,4);
  oval(0,17,81,28,'#e34b4b',ink,3);
  oval(0,17,76,23,null,honey,1.5);
  for(let j=-3;j<=3;j++)diamond(17*j,33-j*j*.68,5,3,'#ffe381');
  path('M-45 -8Q-39 24 0 26Q39 24 45 -8Z','#a84328',ink,3);
  oval(0,-8,46,15,'#ffcf67',ink,3);oval(0,-8,41,12,'#c56e36','#fff2b9',2);
  for(let [x,y] of [[-28,-8],[-9,-13],[15,-12],[30,-6],[1,-6],[-15,0]]) {
    oval(x,y,8,6,'#ffe8ae','#f19147',1);
    disc(x-2,y-2,3,ivory,1.4)
  }
  path('M-31 7Q0 21 31 7',null,'#f9913e',2);star(0,17,4,honey)
}
function dawnScene(id,t){
  const u=sin(t*1.7),v=sin(t*1.3),frame=floor(t*2.7)%2;
  const picture=(key,fn,x,y,k=1,a=0)=>{
    if(!tales.has(key))tales.set(key,sheet(306,302,fn,153,151));
    stamp(tales.get(key),x,y,k,a)
  };
  const actor=(name,x,y,k,a=0)=>stamp(enemySprite(name,frame),x,y+u*4,k,a);
  const tone=chapters[clamp(7+floor((id-25)/2),7,10)].color;
  glow(456,175,160,tone,.36);
  if(id<=26){
    picture('skyline',()=>{
      for(let j=-2;j<=2;j++)tileRoof(j*41,sin(j*9)*35,.9);
      goldBridge(0,55,1.18)
    },456,183);
    if(id===24){
      picture('rail',locomotive,450+u*4,155+sin(t*5),.92);
      for(let i=0;i<2;i++)nightLight(353+205*i,194,.75,t)
    }else if(id===25){
      parasol(484,101+u,4.7,.22+.045*v);
      picture('yaotrue',()=>yao(true),447,187+u,.98);
      stamp(headArt(),440,226+u,2.25,-.3)
    }else{
      actor('swift',453,135,2.47,.08*v);
      picture('letter',letter,450,231+4*v,.88,.12+.05*v)
    }
    for(let j=0;j<56;j++){
      const x=341+j*47%228,y=39+(j*113+t*156)%247;
      line(x,y,x-3,y+11,'#c5f6ff69',1)
    }
  }else if(id<=28){
    picture('stage',()=>{
      rect(-102,-90,204,161,'#340f25');glow(0,18,112,'#ff9740',.64);
      for(let k of [-1,1]){
        curtain(111*k,-91,1.35,k>0);
        drumSkin(79*k,76,29);nightLight(k*55,-48,.75,1)
      }
      for(let j=0;j<3;j++)rect(-111-j*3,91+j*6,222+j*6,6,j%2?'#ac3834':'#fdaa58')
    },457,167);
    if(id===27){
      for(let j=-1;j<=1;j++)line(458+j*48,64,457+j*31,168+u*3,honey,1.5);
      actor('doll',457,168,4.91,.1*u);bird(480,232,v,.74)
    }else{
      actor('lion',457,156,2.47);actor('umbra',450,228,1.16,-.21)
    }
    for(let i=0;i<20;i++)star(346+i*61%225,82+(i*73+t*21)%185,1.7+sin(t+i),honey)
  }else if(id<=30||id===34){
    if(id!==34){
      for(let j=-1;j<=1;j++)tileRoof(456+j*77,152+j*23,1.19,'#394169','#30233d',true);
      for(let i=0;i<68;i++)disc(349+(i*67)%221+7*sin(t+i),37+(i*169+t*18)%241,i%2?1:1.7,ivory)
    }
    if(id===30){
      actor('ursa',454,180,2.87);for(let j=-2;j<=2;j++)flame(456+j*26,262,t+j,2.25);
      glow(453,248,104,'#ff8d3c',.68);moth(451,215+u*8,t,1.37)
    }else{
      if(id===29)picture('child',ferryman,459,166+u,.8);
      else{
        nightLight(369,87,.94,t);nightLight(546,87,.94,t);
        picture('yaotrue',()=>yao(true),433,164+u,.76);
        picture('child',ferryman,494,163-u,.66);
        actor('umbra',528,204,.94,-.46);stamp(headArt(),389,208+v*3,2.25,.62)
      }
      glow(456,230,118,'#ff7031',.62);
      picture('pot',hotpot,457,237,1.21);
      for(let j=0;j<6;j++){
        const q=((t+j)*.38)%1;
        alpha(.64*(1-q),()=>disc(423+j*12+sin(q*4+j)*5,222-q*49,3+q*8,ivory))
      }
      moth(463,210+u*8,t,.93);if(id===34)moth(494,196-v*6,t+1,.9)
    }
  }else{
    glow(457,162,154,'#ffac3c',.63);
    dialFace(457,175,106,t*.59,honey,id>=33?'#ae423f':'#29223f');
    for(let j=0;j<10;j++){
      const a=j*TAU/10+t*.13,b=a+2.44+.38*u;
      line(457+cos(a)*79,175+sin(a)*79,457+cos(b)*79,175+sin(b)*79,'#ffda8569',1.4)
    }
    if(id===31)actor('aurora',457,170,3.21,.06*v);
    if(id===32){
      picture('yaotrue',()=>yao(true),456,181+u,.99);
      stamp(headArt(),435,230+u,2.12,-.4)
    }
    if(id===33){
      disc(457,158,70,'#ffe49d');
      for(let j=-2;j<=2;j++)tileRoof(457+j*43,201+sin(j*4)*25,.92);
      goldBridge(457,251,1.23);
      picture('bell',oldBell,455,152,.76,.22*v);
      parasol(411,197,1.21,-.26)
    }
    if(id===35){
      picture('letter',letter,457,180+u*5,1.39,-.22+.068*v);
      for(let j=0;j<16;j++)blossom(352+j*139%212,59+(j*41+t*12)%239,.55,t+j)
    }
    if(id===36){
      picture('pair',embrace,457,177+u,.96,t*.15);
      sunDisk(457,178,31,honey,.19*t)
    }
    if(id!==31)for(let j of [-1,1])moth(457+j*(69+12*u),107+v*11*j,t+j,1.21);
    for(let j=0;j<24;j++){
      const a=j*TAU/24+t*.095;
      star(457+cos(a)*118,175+sin(a)*118,2.54+sin(t*3+j),ivory)
    }
  }
}
