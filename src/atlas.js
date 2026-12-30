'use strict';
// Shared metalwork, blossom and lantern motifs recur on items and monuments.
function wheel(x,y,r,a,c,b,teeth=12){
  at(x,y,()=>{
    const p=[];
    for(let i=0;i<teeth;i++)for(let j=0;j<4;j++){
      const theta=(i+[0,.12,.53,.65][j])*TAU/teeth,R=j===1||j===2?15:12;
      p.push(cos(theta)*R,sin(theta)*R)
    }
    poly(p,c,ink,1.35);oval(0,0,10,10,b,ink,1.3);
    for(let i=0;i<6;i++)line(0,0,10*cos(i*PI/3),10*sin(i*PI/3),c,2);
    oval(0,0,5,5,c,ink,1);diamond(0,0,3,4,b)
  },r/15,r/15,a)
}
function blossom(x,y,k,a,c='#ff9dba',b='#fff4de'){
  at(x,y,()=>{
    for(let j=0;j<5;j++)at(0,0,()=>{
      path('M0 0 Q-7 -6 -2 -8 L0 -7 L2 -8 Q7 -6 0 0',c,'#5f234b',.48);line(0,-1,0,-5,b,.78)
    },1,1,j*TAU/5);
    disc(0,0,2,honey);star(-.75,-.75,2,ivory)
  },k,k,a)
}
function nightLight(x,y,k,t=0){
  glow(x,y,k*24,'#ff7a22',.4);
  at(x,y,()=>{
    rect(-1,5,3,10,'#da3c44');rect(-3,11,7,2,honey);
    rect(-5,-10,11,20,ink);rect(-4,-9,9,18,'#d78641');
    oval(0,0,8,8,'#dd3736','#361433',1.6);
    oval(0,0,5.5,7.5,'#ff8f37');oval(0,0,3.4,7.5,'#ffda60');
    rect(-6,-7,12,1,honey);rect(-6,6,12,1,honey);star(0,0,4,ivory);
    glow(0,0,12,'#ff9d22',.33+.11*sin(t*3))
  },k,k,.07*sin(t))
}
function drawVisitor(id,f,eye,pair){
  const d='#100d22',coral='#ff6170',mint='#61fce9',blue='#476eb9',violet='#b294ff',ice='#fff5d2',pink='#ff9aba';
  const outline=(p,c,b=d,w=1.85)=>path(p,c,b,w);
  const cap=(x,y,r,h,c,a)=>{oval(x,y,r,h,c,d,1.9);oval(x,y-2,r-1,h-2,a)};
  const gem=(x,y,r,c)=>{diamond(x,y,r,1.42*r,c,d,1.5);star(x-1,y-1,r*.7,ice)};
  if(id==='jelly'){
    for(let i=-2;i<=2;i++)at(i*4,0,()=>{
      const p='M0 0Q'+(4*(i%2?1:-1)+f*4)+' 9 0 '+(12+((i+f)%2)*2);
      outline(p,null,d,4);outline(p,null,i%2?pink:mint,1.8)
    });
    cap(0,-2+f,12-f,10,blue,mint);disc(0,2+f,9,d,4);
    pair(()=>{eye(4,2+f,.78,pink);dot(5,-9,ice,3,2)});gem(0,-5+f,3,coral)
  }else if(id==='shrimp'){
    pair(()=>{
      outline('M2 -6 Q6 -18 15 -11 Q10 -11 9 -7',null,coral,1.35);
      at(0,f*2,()=>outline('M6 2L13 -6L14 -1L18 -4Q21 6 11 9L6 7','#ef5660'));
      rect(5,8,2,4,ice)
    });
    cap(0,0,9,10,'#ac3c53','#ff8966');pair(()=>eye(4,-1,1));
    at(0,6,()=>{outline('M0 -3V7 M-6 2 Q0 12 6 2 M-4 0H4',null,d,4);outline('M0 -3V7 M-6 2 Q0 12 6 2 M-4 0H4',null,'#bce6ff',2)})
  }else if(id==='bulb'){
    pair(()=>{outline('M0 8Q3 1 13 3 Q11 13 0 11','#4eab89');pixLine(3,9,10,5,mint)});
    cap(0,0,8,10,'#375379','#164052');pair(()=>eye(3,2,.77,honey));
    blossom(0,-7,1.13,f*.37,pink)
  }else if(id==='mask'){
    pair(()=>{
      outline('M2 6 Q17 15 14 -2 Q20 12 5 13',pink);
      outline('M1 -7L12 -15L10 -2L14 3L0 12',ice);
      poly([4,-6,10,-11,8,-2],coral)
    });
    poly([-5,-7,5,-7,9,3,0,10,-9,3],ice);
    pair(()=>{pixLine(3,1,8,-1,d,2);pixLine(5,5,9,3,'#d43054');dot(6,1,coral,2,2)});
    gem(0,-4,2.5,coral);blossom(8,-6,.55,f*.5)
  }else if(id==='cog'){
    wheel(0,0,14,f*.37,'#de995d','#703453',9);
    disc(0,0,7,d);eye(0,0,1.6);dot(-5,-9,honey,4)
  }else if(id==='coal'){
    pair(()=>at(6,1,()=>outline('M-3 5Q13 7 12 -9L6 -6L7 -11L-2 -7','#f4773b'),1,1,f?.65:-.16));
    outline('M-7 -3L-3 -15L0 -9L6 -13L8 -2','#ff803b');
    cap(0,1,9,10,'#872d45','#392435');pair(()=>eye(4,0,1,honey));diamond(0,4,4,3,coral,d);
    star(-1,-7,3,'#ffec66')
  }else if(id==='kite'){
    pair(()=>{at(0,0,()=>outline('M9 -2 Q20 0 12 10 T13 16',null,coral,2),1,1,f*.2)});
    diamond(0,0,13,15,violet,d,2);
    poly([-11,0,0,-12,0,0,11,0,0,13,0,0],'#4e407b');
    gem(0,0,7,honey);eye(0,0,1.1);dot(-1,12,coral,3,5)
  }else if(id==='hare'){
    pair(()=>{
      at(3,-4,()=>{cap(0,-6,3.5,9,'#d7acfa',ice);rect(-1,-13,2,9,pink)},1,1,.34+.25*f);
      disc(5,10,3,'#c5bcef')
    });
    cap(0,2,10,9,'#9581ba','#e4d4f9');pair(()=>eye(4,3,1));
    rect(-10,-6,20,5,d);rect(-7,-3,14,1,honey);gem(0,-4,2,honey);
    at(4,9,()=>{rect(-5,-3,11,6,ice);rect(1,-3,1,6,coral);star(-2,0,2,red)},1,1,-.19)
  }else if(id==='koi'){
    pair(()=>{
      at(0,0,()=>{outline('M11 10Q18 -14 38 -19L35 -10L39 -12Q35 8 11 12','#cf324a');
        for(let i=0;i<4;i++)outline('M18 5Q29 1 '+(36-i*2)+' '+(-14+i*5),null,'#ffac54',1.45)},1,1,f*.14);
      outline('M9 -12L14 -30L17 -25L24 -32Q25 -15 15 -8',honey);
      line(12,-13,22,-25,ice,1.4)
    });
    cap(0,-1,22,23,'#42759c','#66dfda');
    for(let j=0;j<=2;j++)for(let i=-2;i<=2;i++)if(abs(i)<2||j)
      oval(i*7,-17+j*5,4,4,i%2?honey:'#ef6753','#be533d');
    pair(()=>{
      eye(12,0,1.96,coral);
      outline('M5 1L19 -9L23 -8L15 -2L8 2',ice);
      outline('M11 11Q32 6 31 21 T23 28',null,d,4);
      outline('M11 11Q32 6 31 21 T23 28',null,'#ffda6e',2);
      diamond(23,28,3,5,honey,d);dot(17,6,ice,3,2)
    });
    cap(0,12,14,8,'#d48760',ice);
    outline('M-8 13Q0 '+(17+3*f)+' 8 13',null,d,2);gem(0,-7,5,honey);star(0,-8,4,ice)
  }else if(id==='hart'){
    pair(()=>{
      const antler='M9 -7Q10 -24 25 -24Q32 -25 32 -35M16 -21L17 -35M24 -24Q31 -16 39 -23M17 -29L11 -32';
      outline(antler,null,d,6);outline(antler,null,'#bf7049',4);outline(antler,null,honey,1.75);
      blossom(17,-33,.63,.2);blossom(32,-22,.88,f*.31);blossom(25,-27,.5,.2,ice);
      at(15,-2,()=>{outline('M-1 -5Q9 -13 19 -7Q13 6 0 4',mint);poly([1,0,14,-6,9,1],'#458d90')},1,1,.15*f);
      outline('M3 8L11 26L14 22L18 26L22 9L15 4','#7ae6c1');blossom(14,17,.85,.1)
    });
    outline('M-18 -10Q0 -25 18 -10L15 5L8 18Q0 25 -8 18L-15 5Z','#bb826e');
    outline('M0 -15L10 -4L4 6L9 13Q0 25 -9 13L-4 6L-10 -4',ice,ice);
    pair(()=>{eye(10,2,1.35,'#ff5d7b');pixLine(7,0,15,-5,d,2);dot(14,6,ice,2,2)});
    gem(0,-9,4,mint);disc(0,13,3,d,2);blossom(-12,-12,1.15,.4)
  }else if(id==='anvil'){
    wheel(0,-2,30,f*.16,'#b65b32','#4b2232',16);
    outline('M-19 4L-26 26L-9 23L0 30L9 23L26 26L19 4','#552f44');
    pair(()=>{
      cap(14,14,10,11,'#482339','#954538');rect(8,13,12,3,'#ffbd50');
      at(29,2+f*5,()=>{
        rect(-4,-14,8,38,d);rect(-2,-14,4,37,'#c0733f');
        outline('M-9 -25L9 -25L12 -20L10 -7L-10 -7L-12 -20','#82617a');
        rect(-10,-22,20,3,'#f59b4e');rect(-9,-11,18,3,'#ffca67');gem(0,-15,4,'#ff7746');
        cap(0,5,8,9,'#392839','#b46c49');pixLine(-5,5,5,5,d);
      },1,1,.11)
    });
    outline('M-16 -19L0 -25L16 -19L20 -1L0 11L-20 -1Z','#372236');
    outline('M-18 -15L0 -23L18 -15L14 -7L0 -11L-14 -7','#b46039');
    pair(()=>{pixLine(3,-4,13,-7,'#ff7929',4);pixLine(4,-3,12,-6,'#fff5a2',2)});
    gem(0,-16,5,honey);gem(0,15,8,'#ff6829');glow(0,14,17,'#ff5924',.65)
  }else if(id==='umbra'){
    for(let r of [27,30])oval(0,0,r,r,null,'#e5a448',1.2);
    for(let j=0;j<12;j++)at(0,0,()=>diamond(0,28,2,j%3?4:8,j%3?violet:honey,d),1,1,TAU*j/12+.06*f);
    pair(()=>{
      outline('M10 -10L16 -31L23 -23L18 -12L30 -14L16 7','#6b4e92');
      outline('M12 -8L17 -27L20 -23L19 -17',honey);
      outline('M10 9Q18 19 33 12L26 21L37 20Q21 35 8 18','#9c56c9')
    });
    cap(0,-2,22,21,'#41264e','#544071');cap(0,3,20,17,'#342444','#181531');
    pair(()=>{eye(11,0,2.1,'#d879ff');glow(11,0,12,'#b843fc',.62);pixLine(6,-4,16,-8,d,2);
      diamond(16,7,2,3,honey);dot(3,9,'#a477aa',1,2)});
    gem(0,-12,6,honey);gem(0,-12,3,violet);
    outline('M0 14V21M0 21L-4 25M0 21L4 25',null,coral,2)
  }
}
function voyageIcon(id){
  const c=arts[id]?.tone||relics[id].color,d='#140f26',b='#57437c',h='#ffb950',w='#fffde1';
  g.lineJoin='round';g.lineCap='round';
  const p=(s,a=c,o=d,k=1.7)=>path(s,a,o,k);
  const stroke=(s,k=3,a=c)=>{p(s,null,d,k+3);p(s,null,a,k);p(s,null,w,.75)};
  const jewel=(x,y,r)=>{diamond(x,y,r,r*1.36,c,d,1.4);star(x-1,y-1,r*.78,w)};
  const sym=fn=>{for(const j of [-1,1])at(0,0,fn,j,1)};
  if(arts[id]){oval(0,0,16,16,'#222046',c,1);glow(0,0,18,c,.29)}
  switch(id){
    case 'tuning':at(0,0,()=>{stroke('M-6 -13V-2Q0 7 6 -2V-13M0 2V14');diamond(0,6,5,4,h,d);star(6,-12,4,w)},1,1,.52);break;
    case 'pearl':sym(()=>p('M0 13L-11 9L-16 -5L-12 -11L-8 -10L-6 -15L0 -12',b));disc(0,-1,10,d);disc(0,-1,9,'#4caac2');disc(-1,-3,7,c);disc(-3,-5,4,w);p('M-16 3L0 8L16 3L9 12H-9Z',c);jewel(0,11,4);break;
    case 'foam':case 'mantle':
      p('M-3 -13Q-11 -12 -11 -3L-16 12L-6 10L2 15L6 9L15 10L9 -7L4 -13Z',b);
      sym(()=>{p('M0 -6L-6 10L-13 10L-10 -8L-6 -11');pixLine(-12,7,-5,4,w)});
      p('M-9 -11L0 -14L9 -11L6 -5L0 -3L-6 -5Z',c);jewel(0,-4,4);if(id==='mantle')flame(0,12,0,1.35);break;
    case 'hook':case 'razor':
      stroke(id==='hook'?'M5 -9V6Q5 18 -7 11Q-12 8 -9 -1':'M0 -9V10M-9 8L0 12L10 5M-7 -2H6');
      p('M-14 3L-11 -7L-5 1Z',w);oval(id==='hook'?5:0,-11,5,5,c,d,1.5);disc(id==='hook'?5:0,-11,2,b);star(9,6,4,h);break;
    case 'shell':p('M-14 11L-10 -4Q-3 -19 10 -10L14 -3L12 8L6 12Z');stroke('M-10 5Q-1 14 7 6Q13 -5 3 -6Q-4 -7 -3 1Q-1 5 3 1',2,'#4487ba');star(-7,-7,4,w);break;
    case 'dial':case 'stasis':
      p('M-9 -11L9 -11Q9 -5 2 0Q10 6 9 11H-9Q-9 6 -2 0Q-9 -5 -9 -11',c);
      poly([-7,-8,7,-8,0,-1],b);poly([-7,9,0,3,7,9],w);
      for(let j of [-1,1]){rect(-11,j*12-2,22,4,d);rect(-10,j*12-1,20,2,h)}
      star(1,0,6,w);if(arts[id])sym(()=>star(12,-1,4,c));break;
    case 'comet':case 'meteor':
      p('M-12 0L4 -14L2 -7L14 -16L12 -4L9 -6L4 8Z');p('M-10 10L9 -10L-2 10',w,w);
      jewel(-6,6,8);star(-8,3,5,w);star(10,8,4,h);break;
    case 'chart':p('M-14 -9L-5 -13L5 -10L14 -14V9L5 13L-5 9L-14 13Z',b);p('M-5 -12L5 -9V12L-5 8Z');p('M-11 6L-6 -4L4 3L10 -9',null,h,1.8);for(const [x,y] of [[-11,6],[-6,-4],[4,3],[10,-9]])star(x,y,3,w);break;
    case 'mirror':at(0,0,()=>{stroke('M0 4V15',4,h);oval(0,-4,11,12,h,d,1.8);oval(0,-4,8,10,b,d);oval(-1,-6,7,7,c);star(-2,-6,6,w);diamond(0,8,6,3,c,d)},1,1,.38);break;
    case 'quill':p('M-11 11Q-8 -13 13 -15L11 -4L5 0L10 -1L4 6Z');oval(5,-7,5,6,'#3b577c',d);star(5,-7,4,h);stroke('M-14 15L3 -4',1.5,h);break;
    case 'ringlet':oval(0,0,12,12,null,d,7);oval(0,0,12,12,null,c,4);sym(()=>jewel(11,2,4));jewel(0,-10,6);star(0,11,5,w);break;
    case 'vine':case 'iris':
      stroke('M-10 12Q10 14 4 -7M0 10Q-10 2 -10 -8',3,'#64ccb1');p('M1 7Q14 -7 15 0Q14 9 1 7','#8dd159');
      if(id==='iris')blossom(1,-5,1.4,0,c);else{jewel(-9,-6,6);jewel(5,-9,5);star(0,9,4,w)}break;
    case 'dew':p('M0 -16Q-5 -7 -11 1Q-15 14 0 15Q15 14 11 1Q9 -5 0 -16');p('M1 -5Q-12 11 0 12Q11 9 1 -5',b,b);star(-2,5,7,w);break;
    case 'wave':p('M-14 7Q-8 7 -6 -4Q-1 -17 13 -7Q3 -8 4 0Q5 4 13 1Q8 17 -14 7');p('M-12 7Q-5 6 -3 0Q0 9 10 3Q4 13 -12 7',blueTone(),blueTone());star(7,-5,5,w);break;
    case 'twin':stroke('M7 -7C-9 -17 -18 2 -8 8S7 8 6 1L4 -1',5);disc(7,-7,7,d);disc(7,-7,6,c);disc(9,-8,2,d);star(-8,-9,5,w);break
  }
  function blueTone(){return '#327dbb'}
}
