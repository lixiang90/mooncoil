'use strict';
// Props and silhouettes from the city also appear on the chapter covers.
function parasol(x,y,k,angle=0,c='#f15158'){
  at(x,y,()=>{
    path('M0 -14V16Q-6 20 -6 13',null,ink,3);
    path('M0 -14V16Q-6 20 -6 13',null,honey,1.3);
    path('M-17 1Q-14 -10 0 -11Q14 -10 17 1L8 -1L0 2L-8 -1Z',c,ink,1.8);
    path('M-16 0Q-8 -6 0 -10Q-5 -5 -8 -1M0 -10Q5 -5 8 -1L0 1Z','#ff9873');
    path('M-8 -1Q-6 -6 0 -10V1M0 -10Q6 -6 8 -1M-14 -3Q0 -6 14 -3',null,'#ffdea1',.85);
    star(0,-11,2,honey)
  },k,k,angle)
}
function sunDisk(x,y,r,c,a){
  at(x,y,()=>{
    for(let j=0;j<12;j++)at(0,0,()=>diamond(0,-10,j%2?1.5:2.7,j%2?3:6,c,ink,.84),1,1,j*PI/6+a);
    oval(0,0,9,9,c,ink,1.5);oval(0,0,6,6,ink,ivory,.72);star(0,0,5,honey)
  },r/15)
}
function iceStar(x,y,r,c,a){
  at(x,y,()=>{for(let j=0;j<6;j++)at(0,0,()=>{
    path('M0 0V-12M-3 -10L0 -7L3 -10',null,c,1.67)
  },1,1,j*PI/3)},r/12,r/12,a)
}
function drawCitizen(id,f,eye,pair){
  const d='#0e0e27',cream='#fff8de',rust='#aa363d',pink='#ff7897',wine='#6f264a',blue='#4d56a3',sky='#73d8fe',milk='#dceafd',orange='#ff9545';
  const p=(s,c,b=d,w=1.9)=>path(s,c,b,w);
  const bead=(x,y,k,c)=>{disc(x,y,k+1,d);disc(x,y,k,c);disc(x-1,y-1,k*.56,cream)};
  const cut=(v,c,w=1.8)=>poly(v,c,d,w);
  const ball=(x,y,r,h,c,b)=>{oval(x,y,r,h,b,d,2);oval(x,y-1.7,r-1,h-2,c)};
  const fringes=(x,y,h)=>{rect(x-1,y,3,h,rust);rect(x-2,y+h-4,5,4,pink);disc(x,y+h-5,2,honey)};
  g.lineJoin='round';
  if(id==='parasol'){
    pair(()=>{rect(4,7+f,3,5,d);disc(5,11+f,2,pink)});
    ball(0,1,9,10,'#464979',blue);
    pair(()=>eye(4,3,.87,honey));
    at(0,-3,()=>{parasol(0,0,.89,.15*f);rect(-2,6,4,6,pink)});
    disc(0,10,2,honey)
  }else if(id==='splotch'){
    for(let i=-2;i<=2;i++)disc(i*5,6+sin(i+f)*2,4,d,3);
    p('M-10 5Q-13 -4 -3 -7L4 -15L3 -10Q17 0 8 8Z','#3c366b');
    p('M-9 1Q-10 -5 1 -8Q0 -3 9 -1L4 -1Z','#797fce','#797fce');
    eye(0,2,1.55,pink);dot(-6,-4,cream,3,2);disc(9+f,-10,2,sky)
  }else if(id==='drum'){
    pair(()=>{at(0,0,()=>{line(3,5,13,-7,honey,2);bead(13,-7,3,pink)},1,1,f*.26);cut([1,6,5,14,8,13,6,4],wine)});
    rect(-10,-6,20,14,d);rect(-9,-6,18,12,rust);
    oval(0,-5,11,6,cream,d,2);oval(0,-5,7,3,'#f5b765',wine);
    pair(()=>{eye(4,4,.81);dot(7,1,honey,2,2)});star(0,-6,3,cream)
  }else if(id==='doll'){
    pair(()=>{line(4,-2,12,-18,'#ffc5a5');line(4,9,11,-18,'#f0a26d');fringes(10,0,9+f)});
    cut([-4,1,4,1,10,12,0,15,-10,12],'#e94461');ball(0,-3,10,10,cream,'#ad7a89');
    pair(()=>{disc(8,-10,4,d);bead(8,-11,2,orange);pixLine(3,-2,7,-4,d,2);dot(5,0,pink,2,2)});
    diamond(0,-8,4,5,'#da3152');diamond(0,3,2,1,red);diamond(0,10,3,5,honey)
  }else if(id==='fox'){
    p('M0 6Q-15 12 -15 -6L-11 -2Q-11 -11 -3 -15L-2 -5Q6 -3 0 6',orange);
    pair(()=>{cut([1,-3,10,-12,9,5],rust);disc(5,10+f,3,d)});
    ball(0,2,10,9,'#d77342','#7e3744');pair(()=>{disc(4,2,5,wine,4);eye(4,2,.72,honey)});
    disc(0,6,4,cream,3);dot(-1,4,d,3,2);flame(0,-4,f,1.18)
  }else if(id==='snowfinch'){
    pair(()=>at(6,1,()=>{p('M0 6Q13 4 12 -9L9 -7L9 -11L0 -6Z',sky);pixLine(2,0,10,-6,cream)},1,1,.65*f-.3));
    ball(0,1,10,11,cream,'#858bc1');disc(0,-3,8,blue,6);
    pair(()=>{eye(4,-2,.94,sky);dot(4,6,'#faaf60',2,2)});
    iceStar(-3,-10,6,sky,f*.25);diamond(0,2,3,2,honey,d)
  }else if(id==='corona'){
    sunDisk(0,0,15,orange,.27*f);eye(0,0,1.6,pink);star(0,-1,3,cream)
  }else if(id==='pointer'){
    at(0,0,()=>{cut([-4,1,0,-17,4,1,1,14,-2,14],honey);diamond(0,-6,1.3,5,cream)},1,1,.39*f-.3);
    ball(0,2,10,8,'#99487a','#492347');rect(-8,0,16,6,d);
    pair(()=>{cut([3,-4,11,-6,15,-11,14,-2,6,0],honey);eye(4,3,.83,orange)});bead(0,-6,3,orange)
  }else if(id==='swift'){
    pair(()=>{
      at(3,1,()=>{
        cut([0,-6,13,-14,37,-31,34,-13,27,-6,34,-7,14,9,23,5,10,13,0,8],sky,2.4);
        poly([1,-2,34,-26,28,-14,10,2,26,-3,8,10],'#29549c');
        pixLine(8,6,29,-12,cream,1.5);diamond(19,-6,3,6,honey,wine);
        poly([0,-2,17,-15,5,1],cream)
      },1,1,f?.37:0);
      cut([0,6,8,1,24,31,6,22,0,10],blue);pixLine(3,9,17,24,sky,2)
    });
    ball(0,-2,16,19,cream,'#4877a6');
    cut([-16,-2,-19,-22,-8,-17,0,-22,8,-17,19,-22,16,-2,0,6],'#254278');
    pair(()=>{eye(8,-4,1.38,'#ff6d85');pixLine(4,-6,14,-11,cream,2);fringes(14,5,12+f*3)});
    diamond(0,-15,5,7,honey,d);star(-1,-16,3,cream);cut([-6,2,0,12,6,2,0,-1],orange);
    path('M-13 11Q0 19 13 11',null,red,4)
  }else if(id==='lion'){
    pair(()=>{
      cut([8,-14,27,-25,27,-16,35,-18,29,1,16,2],'#dd3945');fringes(25,7,18);
      for(let j=0;j<4;j++)bead(26-j*1.5,j*7-9,5,j%2?orange:honey)
    });
    ball(0,0,26,25,'#e73b44',wine);
    at(0,14+f*2,()=>{
      ball(0,3,20,11,'#eea240',rust);oval(0,1,17,6,d,cream,1.4);
      for(let i=-2;i<=2;i++)rect(i*5-2,-4,4,4,cream);
      for(let i=-3;i<=3;i++)fringes(i*4,11,5+(3-abs(i))*2)
    });
    pair(()=>{
      ball(13,-5,12,13,cream,'#ec9c55');eye(13,-5,3,honey);disc(13,-5,4,d);dot(12,-7,cream,3,3);
      p('M2 -16Q8 -33 27 -24L30 -29Q29 -18 18 -19Q12 -19 2 -12',honey);
      pixLine(7,-19,19,-24,cream,1.5);ball(7,7,8,5,'#65e7bd','#14727b');disc(5,6,2,d)
    });
    bead(0,-24,8,'#39d5bf');star(0,-24,4,cream);diamond(0,-11,3,5,honey)
  }else if(id==='ursa'){
    pair(()=>{bead(18,-19,9,'#9eaedb');disc(18,-19,5,blue);
      ball(17,16,13,14,milk,'#727fa9');nightLight(27,17+f*4,.95);iceStar(28,-10,7,sky,.16*f)});
    ball(0,-2,25,23,cream,'#929cca');pair(()=>{disc(12,-3,8,'#aac5e3');eye(12,-2,1.54,blue);pixLine(6,-6,17,-10,d,2)});
    oval(0,5,11,8,cream,'#52678a',1.5);disc(0,1,5,d,3);pixLine(0,4,0,8,d);
    p('M-21 8Q0 21 21 8L18 20Q0 30 -18 20Z','#ec4652');iceStar(0,-17,8,blue,0);
    ball(0,20,13,12,'#924335',d);disc(0,19,8,rust);flame(0,25,f*.6,2.43)
  }else if(id==='aurora'){
    oval(0,0,32,32,null,'#c68550',1.44);
    for(let i=0;i<12;i++)at(0,0,()=>diamond(0,32,2,5,honey,d),1,1,i*PI/6+.1*f);
    pair(()=>{
      p('M2 -6Q3 -24 15 -32',null,d,3);bead(15,-32,3,orange);
      at(0,0,()=>{
        p('M3 -6Q21 -28 38 -29L36 -10Q32 0 19 2Q37 7 25 25L23 34L13 23L1 6Z','#dd734d',d,2.6);
        p('M6 -4L34 -24Q30 -1 11 0Q29 4 20 25L7 7','#ffe295','#a13445',1.1);
        diamond(25,-11,6,8,wine,d);star(25,-11,5,cream);diamond(17,11,4,6,'#5a3764');dot(16,9,cream,2,2);
        line(10,-3,30,-21,cream,1.5)
      },f?.82:1,1);
    });
    ball(0,3,11,19,cream,'#985458');ball(0,-6,14,12,'#ffcf77','#c76b4d');
    pair(()=>{eye(6,-5,1.35,pink);pixLine(4,11,9,3,'#e5573e',2)});
    diamond(0,-16,5,8,'#f17149',d);star(0,-16,4,cream);
    sunDisk(0,17,10,honey,f*.26);glow(0,14,18,'#ff9f37',.49)
  }
}
function dawnItem(id){
  const c=relics[id].color,d=ink,w=ivory;
  g.lineJoin='round';g.lineCap='round';
  const outline=(s,t,a=c)=>{path(s,null,d,t+3);path(s,null,a,t)};
  const bowl=()=>{path('M-13 0H13L10 10L4 14H-4L-10 10Z',c,d,2);oval(0,1,13,6,'#753451',d,1.5);rect(-9,9,18,2,honey)};
  switch(id){
    case 'spindle':
      at(0,0,()=>{rect(-8,-11,16,22,d);rect(-7,-9,14,18,'#be602b');
        for(let i=-8;i<9;i+=3)line(-6,i,6,i+1,c,2.3);
        for(const j of [-1,1]){rect(-11,j*10-2,22,5,d);rect(-10,j*10-1,20,3,c)}
        outline('M6 6Q16 6 13 13',1.7);star(-4,-5,5,w)
      },1,1,.46);break;
    case 'silk':case 'brocade':
      path('M-12 -12L12 -14L7 6L13 11L-8 14L-14 8L-7 -6Z',c,d,2);
      for(let i=0;i<4;i++)diamond(-8+i*4,-5+i%2*3,2,3,'#ca4760');outline('M-8 9L7 6',2,'#cc5940');
      if(id==='brocade')blossom(4,0,.85,.21);break;
    case 'needle':outline('M-13 14L10 -10',3,w);oval(10,-10,4,5,d,c,2);path('M11 -10Q-8 -18 -11 2Q8 20 13 5',null,red,2);star(-7,8,4,honey);break;
    case 'knot':for(let i=0;i<4;i++)at(0,-2,()=>{oval(0,-7,5,6,null,d,5);oval(0,-7,5,6,null,c,3)},1,1,i*PI/2);
      diamond(0,-2,4,6,honey,d);rect(-2,9,4,8,red);break;
    case 'raincoat':parasol(0,-1,.9,.43,c);star(-12,4,4,w);break;
    case 'inkstone':oval(0,0,14,12,'#666297',d,2);oval(0,0,11,9,d,c);path('M0 -15Q-16 3 0 6Q16 3 0 -15',c,d,2);star(-2,-2,5,w);break;
    case 'rouge':bowl();disc(0,-3,9,red,6);star(1,-5,5,w);break;
    case 'gong':oval(0,-1,14,14,c,d,2);disc(0,-1,10,'#ab5b35');disc(0,-1,7,honey);star(-2,-2,5,w);outline('M2 3L12 14',2,w);disc(4,5,4,red);break;
    case 'coalpan':bowl();flame(0,3,3,2.27);break;
    case 'snowlace':iceStar(0,0,16,c,.3);diamond(0,0,5,7,w,deep);break;
    case 'sunray':sunDisk(0,0,16,c,0);break
  }
}
function drawCocoon(e){
  const t=B.t,rad=e.r+15;
  at(e.x,e.y,()=>{
    glow(0,0,64,honey,.39);
    oval(0,0,rad,rad,'#ffb33932','#ffe573',1.3);
    for(let i=0;i<5;i++)at(0,0,()=>{
      oval(0,0,rad-2,rad*.53,null,'#ffd077bd',1.4);
      diamond(0,-rad,3,6,ivory,honey)
    },1,1,t*.89+i*TAU/5);
    g.lineWidth=3;g.strokeStyle=ivory;g.beginPath();
    g.arc(0,0,rad+4,-PI/2,-PI/2+TAU*e.silk/4.5);g.stroke()
  });
  for(const o of B.spools){
    const u=lerp(e.x,o.x,.5),v=lerp(e.y,o.y,.5)+22*sin(t*3.1+o.x);
    g.save();g.setLineDash([5,4]);g.lineDashOffset=-t*25;
    g.beginPath();g.moveTo(e.x,e.y);g.quadraticCurveTo(u,v,o.x,o.y);
    g.strokeStyle='#ffdf6fd9';g.lineWidth=1.8;g.stroke();g.restore()
  }
}
function drawLoom(){
  if(B.finish)return;
  const t=B.t,c='#ff4060',rose='#ff9c80',w='#fff7ca';
  for(const z of B.warnings){
    if(z.t>z.d)continue;
    const {x,y}=z,u=clamp(1-z.t/z.d,0,1),live=z.t<=0;
    if(z.kind==='rain'){
      rect(x-z.w,65,2*z.w,267,tint(c,live?.62:.08+.15*u));
      for(let k of [-1,1])rect(x+k*z.w,65,1,267,tint(c,.65+.35*u));
      if(live){
        rect(x-2,65,4,267,w);rect(x-z.w,65,z.w*2,267,grad(x-z.w,0,x+z.w,0,['#ff283600','#ffbb7b','#ff283600']));
        for(let i=0;i<15;i++)rect(x+sin(i*1.4)*12,65+((t*270+i*71)%267),1,23,w)
      }else{
        for(let j=0;j<6;j++)at(x,74+j*47+u*25,()=>poly([-6,-5,0,0,6,-5,0,6],rose));
        rect(x-z.w,65,2*z.w,267*u,'#ff30532d')
      }
    }else if(z.kind==='beat'){
      const r=live?-z.t*z.speed:27;
      if(live){
        oval(x,y,r,r,null,'#ed194a58',14);oval(x,y,r,r,null,'#eb183b',6);oval(x,y,r,r,null,w,2)
      }else{
        oval(x,y,r,r,'#ff355828',rose);oval(x,y,25*u,25*u,null,c,3);
        for(let j=0;j<10;j++)at(x,y,()=>diamond(0,-30,3,6,rose),1,1,j*TAU/10+t*.25)
      }
    }else if(z.kind==='frost'){
      oval(x,y,z.r,z.r,'#ff335038',c,1.4);
      if(live){
        for(let j=-1;j<=1;j++)at(x,y,()=>{diamond(0,0,5,17,'#ff4968','#892851',2);diamond(0,-3,2,9,w)},1,1,j*.85)
      }else iceStar(x,y,6+11*u,rose,t*.8)
    }else if(z.kind==='shutter'){
      for(let j=0;j<z.n;j++)at(x,y,()=>{
        const p=new Path2D();p.arc(0,0,z.r,-z.arc,z.arc);p.arc(0,0,26,z.arc,-z.arc,true);p.closePath();
        path(p,tint(c,live?.64:.08+u*.23),live?w:'#ff5d68',live?3:1.4);
        if(!live){
          g.setLineDash([6,4]);line(26,0,z.r+2,0,rose,1.2);g.setLineDash([]);
          for(let i=0;i<5;i++)star(48+i*56,0,5,rose)
        }else line(26,0,z.r,0,w,4)
      },1,1,z.a+j*TAU/z.n);
      oval(x,y,24,24,'#1c173aaa','#ff8f69');sunDisk(x,y,12,honey,t);
      g.strokeStyle=w;g.lineWidth=2.44;g.beginPath();g.arc(x,y,21,-PI/2,-PI/2+u*TAU);g.stroke()
    }
  }
  for(const o of B.coals)at(o.x,o.y,()=>{
    oval(0,0,14,14,'#ffe36840','#ffe684');flame(0,7,t,2.1);star(0,4,4,w)
  },1,1,upright());
  for(const o of B.spools){
    const y=o.y+sin(o.x+t*3.2)*2;
    glow(o.x,y,30,'#ffbd34',.52);
    oval(o.x,y,15+sin(6*t),15+sin(6*t),'#ff9e201c','#ffe784b0');
    stamp(iconArt('spindle'),o.x,y,.82,upright()+.17*sin(t*4));
    star(o.x-8,y-10,3+sin(t*5),w)
  }
}
function goldTrail(){
  const p=B.p,s=p.trail,t=1-B.weaveTime/1.22;
  alpha(min(1,(1-t)*2.8),()=>{
    for(let i=0;i<run.len;i++){
      const q=s[i*4],k=abs(i/run.len-t*1.54);
      if(k<.45){
        glow(q.x,q.y,19,'#ffb029',.42*(1-k/.45));
        if(!(i%2))star(q.x,q.y,8-14*k,ivory)
      }
    }
    for(let a of [-1,1]){
      g.beginPath();g.moveTo(p.x,p.y);
      for(let i=4;i<run.len*4;i+=3){
        const q=s[i],j=angleTo(q,s[i-3])+PI/2;
        const span=sin(i*.138+B.t*9)*13*a;
        g.lineTo(q.x+cos(j)*span,q.y+sin(j)*span)
      }
      g.lineWidth=2.3;g.strokeStyle='#ffad3a';g.stroke();
      g.lineWidth=.92;g.strokeStyle=ivory;g.stroke()
    }
  })
}
