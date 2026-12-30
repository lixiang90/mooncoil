'use strict';
// Paint each room's masonry, skyline and inlaid floor once. The moving
// pieces are separate from the cache so the arena can stay at 120 Hz.
const palettes=[
 ['#0e2133','#17374a','#307083','#71e7ed','#fed36e'],
 ['#271b36','#392841','#734260','#efa7c6','#a3efc3'],
 ['#231525','#37212a','#7a4340','#ff945b','#ffda64'],
 ['#17162d','#242140','#534485','#a495fd','#ffe6a1']
];
function voyageRoom(level,seed,boss){
  const j=level-3,r=dice(seed),[dark,base,edge,c,light]=palettes[j];
  const hardware=[],lamps=[],garden=[],orbs=[];
  function post(x,y,k){
    at(x,y,()=>{
      rect(-8,-14,16,29,'#0a1024');rect(-6,-11,12,22,edge);
      rect(-4,-9,8,18,base);rect(-9,-14,18,3,edge);rect(-9,11,18,3,edge);
      rect(-8,-13,16,1,c);rect(-8,11,16,1,'#8c6754');diamond(0,0,4,7,light,ink,1.2);star(0,-2,3,ivory)
    },k)
  }
  function stone(x,y,w,h,k=0){
    const fill=r()<.47?base:dark;
    rect(x,y,w,h,'#0d1022');rect(x+1,y,w-2,h-2,k?edge:fill);
    rect(x+1,y,w-2,1,k?c:tint(c,.18));rect(x+2,y+2,w-4,h-6,k?base:tint(c,r()*.045));
    rect(x+3,y+1,1,h-5,tint(c,.09));
    if(k)for(const v of [4,w-5]){dot(x+v,y+h*.45,'#120f20',2,2);dot(x+v,y+h*.45,c)}
  }
  function leaf(x,y,k,a){
    at(x,y,()=>{
      poly([0,0,-3,-5,1,-13,4,-6],r()<.5?'#367466':'#375257',dark,1);
      pixLine(0,0,1,-10,'#5e9889')
    },k,k,a)
  }
  function town(){
    rect(0,27,640,38,grad(0,28,0,65,['#163958','#db785f','#3f5262','#203447']));
    for(let x=-10;x<648;x+=rnd(r,13)+11){
      const h=5+rnd(r,12),w=7+rnd(r,12);
      rect(x,53-h,w,h,dark);poly([x-4,54-h,x+w*.5,47-h,x+w+4,54-h],dark);
      for(let k=0;k<3;k++)if(r()<.65)rect(x+3+k*4,55-h,2,3,light);
      rect(x+3,55,3,rnd(r,7),'#ee9e5f77')
    }
    texture(0,53,640,10,190,['#e3ae6f','#6feae0','#1e4054'],r,6);
    for(let x=0;x<=640;x+=80){
      chain(x,23,x+80,23,15,ink,'#cb8952',5);
      lamps.push([x+40,45,.74]);post(x,46,.96)
    }
  }
  function grove(){
    rect(0,26,640,42,grad(0,26,0,63,['#4c4769','#8d627f','#dd9d91','#583855']));
    for(let i=0;i<66;i++){
      const x=r()*640,y=32+r()*17;
      pixLine(x,67,x+6,19,r()<.5?'#2c2436':'#685066',2+rnd(r,4));
      disc(x,y,r()*11+7,pick(r,['#995273','#ec9b9d','#a35a77']),5)
    }
    for(let x=8;x<640;x+=31){
      const y=42+rnd(r,8);
      rect(x-6,y,13,21,dark);disc(x,y,6,dark);rect(x-4,y,9,17,edge);
      pixLine(x,y,x,y+8,'#cea0ae');pixLine(x-2,y+3,x+2,y+3,'#cea0ae')
    }
    for(let x=0;x<650;x+=85){
      path('M'+x+' 65q0 -22 11 -37l14 -8',null,'#251729',8);
      path('M'+x+' 55q-9 -16 -26 -20',null,'#361f38',5);
      for(let i=0;i<14;i++)garden.push([x-35+r()*70,26+r()*13,r()*.56+.4,r()*6])
    }
  }
  function foundry(){
    rect(0,23,640,45,grad(0,23,0,67,['#160f22','#85363b','#ff8836','#ffc054']));
    for(let x=0;x<650;x+=19){
      rect(x,28,7,34,dark);rect(x+2,28,1,34,'#804138');
      for(let i=0;i<3;i++)dot(x+9+r()*7,33+r()*25,light)
    }
    for(let x=0;x<680;x+=100){
      chain(x,23,x+90,24,22,ink,'#aa6660');hardware.push([x+5,43,23],[x+39,50,13]);
      rect(x+52,25,14,38,'#291626');rect(x+55,25,8,38,edge);rect(x+56,25,2,38,'#da7751');stone(x+49,41,20,10,1)
    }
  }
  function cosmos(){
    rect(0,19,640,51,grad(0,19,0,63,['#100c2c','#48357b','#d17e9f']));
    for(let i=0;i<13;i++)glow(r()*640,48,r()*81+15,'#6688fc',r()*.44);
    texture(0,25,640,35,424,[ivory,c,'#ffa682'],r);
    for(let x=0;x<700;x+=96){
      line(x+6,58,x+49,23,dark,3);line(x+90,58,x+48,23,dark,3);
      line(x,30,x,66,dark,6);rect(x,33,2,24,edge);
      diamond(x,40,6,11,'#9783cb',dark,1.6);diamond(x,40,3,6,light);orbs.push([x,40]);
      star(x+24,41,3,ivory)
    }
    ellipsePlanet(320,48,18,'#c498f1','#674ca0');
    for(let k of [65,584])ellipsePlanet(k,43,9,'#75d4ef','#6462c1')
  }
  function floorArt(){
    rect(24,65,592,267,dark);
    if(j===0){
      for(let y=64;y<334;y+=18)for(let x=22-rnd(r,4)*31;x<617;x+=122){
        stone(x,y,122,19);
        for(let a=0;a<5;a++)rect(x+r()*65,y+r()*13+2,18+r()*38,1,'#49838826')
      }
      for(let x of [94,516]){rect(x,65,29,267,'#102a3ede');rect(x,65,1,267,edge);rect(x+28,65,1,267,edge)}
      for(let i=0;i<120;i++)rect(37+r()*530,65+r()*267,r()*30+3,1,'#76f2f31f')
    }else if(j===1){
      for(let y=66;y<352;y+=31)for(let x=17-rnd(r,2)*26;x<620;x+=54)stone(x,y,54,32);
      for(let i=0;i<210;i++){
        const x=27+r()*588,y=r()<.5?67+r()**2*56:330-r()**2*53;
        disc(x,y,r()*15,'#1d373c69',4);dot(x+2,y,'#b7738d7c',2,2)
      }
      for(let k of [-1,1])at(320,198,()=>{for(let i=0;i<3;i++)
        path('M-289 -110C-196 -81 -225 59 -123 101T99 61 281 111',null,tint(c,.09),1+i*2)},k,1)
    }else if(j===2){
      for(let y=64;y<337;y+=44)for(let x=13;x<625;x+=61){
        stone(x,y,61,44);
        for(let u of [6,53])for(let v of [5,36]){dot(x+u,y+v,'#1c1125',3,3);dot(x+u,y+v,'#a861493d',2,1)}
      }
      for(let x of [75,551]){
        rect(x,65,14,267,'#120e1e');rect(x+1,65,12,267,'#bc543147');
        for(let y=65;y<334;y+=11)rect(x,y,14,5,'#211525')
      }
    }else{
      rect(24,65,592,267,grad(24,122,596,317,['#262347','#1a1832','#2c1f46','#131c38']));
      for(let i=0;i<46;i++)glow(27+r()*587,68+r()*261,26+r()*69,r()<.5?'#8849db':'#458bfc',.07);
      texture(30,68,580,261,760,['#b99de78a','#f5e1ff8b','#638bc680'],r);
      for(let a=0;a<7;a++){
        let o={x:52+r()*502,y:95+r()*180};
        for(let k=0;k<5;k++){
          const x=o.x+(r()-.5)*72,y=o.y+(r()-.5)*66;
          line(o.x,o.y,x,y,'#a7a1ee48');star(x,y,2+r()*3,'#bab8fa9e');o={x,y}
        }
      }
      for(const a of [-.24,.24])at(320,198,()=>oval(0,0,278,68,null,'#d795fe3b',1.45),1,1,a)
    }
    texture(25,66,590,265,3400,['#0508192b','#efd8b719'],r,2);
    for(let y of [70,325]){
      rect(27,y,585,1,tint(c,.44));
      for(let x=36;x<608;x+=23)diamond(x,y,4,2,edge)
    }
    alpha(boss?.32:.19,()=>sigil(320,198,boss?1.49:1.18,c));
    for(let k of [-1,1])at(320,198,()=>{
      path('M135 0H248L272 -10L286 0L272 10L248 0M98 0L114 -5L130 0L114 5Z',null,tint(c,.34));
      diamond(272,0,5,5,tint(c,.4))
    },k,1);
    glow(320,198,201,c,.045);
    rect(24,65,592,267,grad(0,65,0,332,['#04041aa9','#04041a00','#04041a00','#04041a00','#04041a91']))
  }
  const bg=sheet(640,360,()=>{
    rect(0,0,640,360,'#0b0b1c');[town,grove,foundry,cosmos][j]();
    clip('M24 65H616V332H24Z',floorArt);
    for(let x=0;x<640;x+=40){stone(x,58,40,8,1);stone(x,332,40,15,1);stone(x+8,346,40,12)}
    for(let x of [0,616]){
      for(let y=62;y<332;y+=23)stone(x,y,24,23,1);
      for(let y=72;y<346;y+=62){
        post(x+12,y,.9);
        if(j===0)lamps.push([x+12,y,.94]);
        if(j===2)hardware.push([x+12,y,14]);
        if(j===3)orbs.push([x+12,y]);
        if(j===1)for(let i=0;i<11;i++){
          const u=x+12+r()*21-10,v=y-20+r()*46;
          leaf(u,v,.45+r(),r()*6);if(i%2)garden.push([u,v,.37+r()*.57,r()*6])
        }
      }
    }
    for(let x=10;x<640;x+=62){
      if(j===1)for(let i=0;i<10;i++)leaf(x+r()*58,343,.7+r(),r()*2-1);
      if(j===3)for(let y of [337,343])rect(x,y,62,1,c);
      if(j===0)chain(x,333,x+62,333,14,'#0c1022','#b47747',5)
    }
    for(const [x,y,k,a] of garden)blossom(x,y,k,a,r()<.6?'#f495ae':'#efbaca');
    for(const [x,y] of orbs)glow(x,y,30,c,.43);
    rect(0,346,640,14,grad(0,346,0,360,['#0c091900','#04051bf9']))
  });
  const gears=hardware.map(([x,y,k])=>[x,y,k,sprite('gear'+k,k*2+4,()=>wheel(0,0,k,0,'#b56b46','#4b2e3c'))]);
  const dust=Array.from({length:44},()=>[r()*640,r()*330,.33+r()*.67]);
  return {bg,draw(t){
    g.drawImage(bg,0,0);
    for(const [x,y,k,s] of gears)stamp(s,x,y,1,t*(k>16?.42:-.7));
    for(const [x,y,k] of lamps)nightLight(x+sin(t*1.4+x)*1.7,y,k,t+x);
    for(const [x,y] of orbs)star(x,y,4+sin(3*t+x+y)*2,ivory);
    for(const [u,v,k] of dust){
      const x=u+sin(t*k+v)*9,y=(v+(j===1?t:-t)*(j===2?21:9)*k%330+330)%330+20;
      const a=.31+.22*sin(t*3+u);
      if(j===1)at(x,y,()=>oval(0,0,2.6*k,1.17*k,tint(c,a+.19)),1,1,t*k+u);
      else if(j===3)star(x,y,3.3*k,tint(ivory,a));
      else if(j===0)rect(x,y,11*k,.81,tint(c,a*.61));
      else{dot(x,y,tint(light,a),1,2);glow(x,y,6,'#ff692e',a*.3)}
    }
  }}
}
function ellipsePlanet(x,y,r,c,b){
  glow(x,y,r*1.8,c,.38);
  disc(x,y,r,b);disc(x-2,y-3,r*.88,c,r*.76);
  at(x,y,()=>{oval(0,0,r*1.63,r*.29,null,'#fff5cf',1.6);oval(0,0,r*1.85,r*.36,null,'#ffa194',.7)},1,1,-.26);
  star(x-r*.66,y-r*.54,3,ivory)
}
function renderVoyageFloor(){
  const {t,trial:q}=B;
  const warm='#ff9c6c',acid='#ff4b6d',pale='#ffe9b4';
  if(B.stop>0)rect(20,60,600,275,'#9b8fff2c');
  for(const z of B.dangers){
    const {x,y,warn,dir}=z,live=warn<=0;
    if(z.kind==='saw'){
      g.setLineDash([10,6]);line(24,y,616,y,'#ff694da3',1.4);g.setLineDash([]);
      if(!live)for(let u=50;u<604;u+=63)poly([u,y-4,u+6*dir,y,u,y+4],warm);
      glow(x,y,30,danger,.66);wheel(x,y,16,t*dir*6,'#ff7448','#881632',9);
      star(x,y,5+sin(12*t),pale)
    }else if(z.kind==='ray'){
      for(let i=0;i<z.count;i++)at(x,y,()=>{
        if(live){
          rect(0,-7,z.r,14,grad(0,-7,0,7,['#fa164100','#ff153f','#fff4ba','#ff163c','#fc195100']));
          star(z.r,0,8,pale)
        }else{
          g.setLineDash([8,4]);line(0,0,z.r,0,'#ff8087',2);g.setLineDash([]);
          for(let j=19;j<z.r;j+=23)poly([j,-3,j+6,-3,j+3,z.speed>0?5:-9],warm)
        }
      },1,1,z.a+i*TAU/z.count);
      oval(x,y,12,12,'#401a4c',acid,2);star(x,y,9,pale);glow(x,y,26,danger,.5)
    }else{
      for(let j of [-1,1]){
        const v=y+j*z.gap,h=j>0?332-v:v-65;
        rect(x-8,j>0?v:65,16,h,grad(x-8,0,x+8,0,['#ff245425','#ff2647da','#ff675950']));
        for(let i=0;i<h;i+=11){
          const u=v+j*i;
          poly([x-dir*6,u-6,x+dir*(live?6:2),u,x-dir*6,u+6],live?warm:acid,pale,1);
          if(!live)for(let a=1;a<4;a++)poly([x+dir*a*23,u-4,x+dir*(a*23+5),u,x+dir*a*23,u+4],tint(acid,.92-a*.17))
        }
        line(x-14,v,x+14,v,aqua,2);star(x,v,5,ivory);
        line(24,v,616,v,'#52efd443')
      }
    }
  }
  for(const b of B.blooms){
    glow(b.x,b.y,23,'#ff7486',.52);
    blossom(b.x,b.y,1.33,t*.8,honey);star(b.x,b.y,4,ivory);
    g.beginPath();g.arc(b.x,b.y,15,-PI/2,(1-b.t/b.d)*TAU-PI/2);g.strokeStyle=acid;g.lineWidth=2;g.stroke()
  }
  if(B.boss?.tail)for(let i=B.boss.tail.length-1;i>=0;i--){
    const o=B.boss.tail[i],live=o.t>1.05&&o.t<2.52&&!o.silent;
    const warmup=o.t>.57&&o.t<=1.05&&!o.silent;
    const c=live?acid:warmup?honey:'#a677f6',r=11-i*.21;
    alpha(o.silent?.21:live?1:.73,()=>{
      oval(o.x,o.y,r,r,'#180f27',c,1.45);
      diamond(o.x,o.y,r*.66,r*.73,live?'#de1641':i%4?'#61438b':'#ac8649',c);
      if(warmup)star(o.x,o.y,3.7+sin(o.t*22),honey);
      if(live){glow(o.x,o.y,19,danger,.38);star(o.x,o.y,5,warm)}
    })
  }
  for(const z of B.wells){
    glow(z.x,z.y,46,'#6aceff',.47);
    for(let i=0;i<3;i++){const r=44*((t+i/3)%1);oval(z.x,z.y,r,r,null,'#76eaffaf',1)}
    star(z.x,z.y,8,ivory)
  }
  for(const z of B.mines){
    glow(z.x,z.y,18,'#cb83fc',.5);diamond(z.x,z.y,8,8,'#6135bb','#d9a8ff');star(z.x,z.y,6,ivory)
  }
  if(q&&q.id!=='harvest'&&!B.finish)alpha(q.delay>0?.35:1,()=>{
    const {x,y}=q,seal=q.id==='seal';
    glow(x,y,44,'#ffca34',.58);
    for(const r of [seal?41:18,seal?45:22])oval(x,y,r+sin(t*6)*2,r+sin(t*6)*2,'#ffc76019',pale,1);
    for(let i=0;i<6;i++)star(x+cos(t+i*TAU/6)*19,y+sin(t+i*TAU/6)*19,3,pale);
    at(x,y+sin(t*4)*2,()=>{
      if(seal)blossom(0,0,1.94,t*.6,'#ffa9cc');
      if(q.id==='beacon')nightLight(0,0,1.23,t);
      if(q.id==='silkroad')stamp(iconArt('spindle'),0,0,1.04);
      if(q.id==='break'){shard(0,0,12,'#ff8b41');star(-5,-7,5,ivory)}
      poly([-5,-29,5,-29,0,-23],honey,ink,1)
    },1,1,upright())
  })
}
function renderSpells(){
  if(B.finish)return;
  // Keep warnings legible under a fully grown white snake.
  for(const s of B.boss?.tail||[])if(!s.silent&&s.t>1.05&&s.t<2.52)
    diamond(s.x,s.y,2.8,3.8,'#ffe395','#d71841',1.35);
  for(const z of B.impact){
    const d=z.t/z.d*128,x=z.x+d*.59,y=z.y-d;
    oval(z.x,z.y,z.r,z.r,'#ffb5252c','#ffd65b');
    line(x,y,x+25,y-47,'#ff9468ad',7);line(x,y,x+17,y-29,honey,4);
    star(x,y,11,ivory);glow(x,y,20,honey,.6)
  }
  for(const z of B.flashes)alpha(z.t/z.life,()=>{
    line(z.x,z.y,z.x2,z.y2,z.c,4);line(z.x,z.y,z.x2,z.y2,ivory,1.4);
    star(z.x2,z.y2,6,ivory)
  });
  if(B.mirror>0){
    const n=min(72,run.len*3),s=B.p.trail,h=s[n];
    for(let i=10;i>0;i--){
      const o=s[n+i*3];disc(o.x,o.y,6-i*.22,'#d58732');disc(o.x,o.y-1,5-i*.24,honey)
    }
    glow(h.x,h.y,25,honey,.68);stamp(headArt(),h.x,h.y,.76,angleTo(s[n+4],h));star(h.x,h.y-10,5,honey)
  }
  if(B.p.frenzy>0)glow(B.p.x,B.p.y,31,'#ff6a2e',.5);
  if(B.stop>0)for(const e of B.enemies){
    oval(e.x,e.y,e.r+4,e.r+4,'#747afa22','#b7beffaf');star(e.x+e.r-3,e.y-e.r,4,ivory)
  }
}
