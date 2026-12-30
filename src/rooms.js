'use strict';
const colors=[
 {base:'#29263c',hi:'#524459',shade:'#17182a',edge:'#786374',accent:'#67e1bf',torch:'#ff8936',moss:'#27534c'},
 {base:'#202b49',hi:'#3b5275',shade:'#10162f',edge:'#637ca2',accent:'#75d5fe',torch:'#31daff',moss:'#154062'},
 {base:'#392337',hi:'#5e394d',shade:'#210f25',edge:'#91605c',accent:'#ff9e60',torch:'#ff4a2b',moss:'#702d46'}
];
const bounds={x:24,y:65,w:592,h:267};
function sigil(x,y,s,c){
  at(x,y,()=>{
    for(let r of [41,45,65,72,75])oval(0,0,r,r,null,c,r===72?2:1);
    for(let i=0;i<32;i++)at(0,0,()=>{
      if(i%4===0){
        diamond(0,-67,5,11,c);diamond(0,-55,3,5,c);
        path('M0 -64 Q13 -47 44 -46 M0 -64 Q-13 -47 -44 -46',null,c,1.2)
      }else{
        line(0,-66,0,-70,c,1);
        if(i%2===0)diamond(0,-65,2,4,c)
      }
    },1,1,i*TAU/32);
    path('M12 -29 A31 31 0 1 0 32 8 A29 29 0 0 1 12 -29',c);
    star(11,-7,18,c);star(-5,5,6,c)
  },s)
}
function makeRoom(level,seed,boss){
  if(level>=7)return cityRoom(level,seed,boss);
  if(level>=3)return voyageRoom(level,seed,boss);
  const {base,hi,shade,edge,accent,torch,moss}=colors[level],r=dice(seed),lights=[],flames=[];
  function stone(x,y,w,h,v=0){
    const c=rnd(r,4),a=v?3:1;
    poly([x+2,y,x+w-3,y,x+w,y+2,x+w,y+h-2,x+w-2,y+h,x+1,y+h,x,y+h-3,x,y+2],v?hi:base);
    rect(x+1,y+1,w-1,h-2,tint(c===2?'#ffffff':'#0b0b14',v?r()*.25:r()*.095));
    rect(x+2,y,w-4,a,v?edge:'#aa899229');
    rect(x,y+2,1,h-4,v?hi:'#af96a414');
    rect(x+2,y+h-a,w-3,a,v?shade:'#09091935');
    for(let i=0;i<5;i++)dot(x+r()*(w-5),y+r()*(h-2),r()<.5?'#10092029':'#fff1cc0f',rnd(r,4)+1,rnd(r,2)+1);
    if(r()<.33){
      let u=x+rnd(r,w*.6)+4,q=y;
      for(let j=0;j<3;j++){
        const k=u+rnd(r,11)-4,v=q+1+rnd(r,4);
        pixLine(u,q+1,k,v+1,'#fff3b112');pixLine(u,q,k,v,'#100b1e87');u=k;q=v
      }
    }
  }
  function pillar(x,y,h,w){
    rect(x-w/2-2,y,w+4,h+4,'#09091e');
    for(let j=0;j<h;j+=14)stone(x-w/2,y+j,w,min(13,h-j),1);
    rect(x-w/2+2,y,1,h,edge);rect(x+w/2-4,y,4,h,shade);
    for(let q of [y,y+h-7])stone(x-w/2-2,q,w+4,7,1);
    diamond(x,y+h-7,w*.23,5,honey,ink);diamond(x,y+h-7,w*.15,3,moss)
  }
  function lamp(x,y,size){
    rect(x-4,y+1,9,10,ink);rect(x-3,y+4,7,4,'#6b4136');
    rect(x-6,y,13,5,ink);rect(x-5,y+1,11,2,'#c78141');dot(x-2,y+1,'#ffcb70',3,2);
    flames.push([x,y+1,size])
  }
  function windowArch(x,y,w,h){
    at(x,y,()=>{
      const p='M-15 17V-1Q-15 -10 0 -18Q15 -10 15 -1V17Z';
      path(p,shade,ink,6);path(p,grad(0,-20,0,16,[accent,moss,shade]),hi,3);
      for(let i=-1;i<=1;i++)rect(i*8-1,-10+abs(i)*4,2,26,ink);
      diamond(0,-5,6,9,shade,ink,2);star(0,-6,5,honey);
      rect(-17,13,34,4,ink);
      glow(0,0,22,accent,.22)
    },w/30,h/35)
  }
  const bg=sheet(640,360,()=>{
    rect(0,0,640,360,shade);
    for(let y=49;y<354;y+=28)for(let x=-(y%56?12:28);x<640;x+=36)stone(x,y,35,27);
    texture(22,56,593,280,6300,['#eee7f209','#18142933','#9566890b'],r,3);
    rect(0,35,640,320,'#13133127');
    for(let i=0;i<67;i++){
      let u=r()*585+27,v=r()*252+71;
      if(i<44){if(i%2===0)u=r()<.5?28:595;else v=r()<.5?71:316}
      for(let j=0;j<11;j++){
        let x=u+r()*25-7,y=v+r()*17-4;
        disc(x,y,r()*6,tint(moss,.14+r()*.32),1+r()*3);
        if(r()<.47)dot(x,y,tint(accent,.27),1+rnd(r,3))
      }
    }
    // Gilded inlay on the walking edge
    for(let j=0;j<2;j++) {
      g.strokeStyle=tint(edge,.46);g.lineWidth=1;g.strokeRect(30.5+j*3,73.5+j*3,579-6*j,250-6*j)
    }
    alpha(.17,()=>sigil(320,199,boss?1.47:1.17,accent));
    if(level===1){
      for(let i=0;i<13;i++){
        const u=r()*530+42,v=r()*230+75;
        for(let j=0;j<7;j++)dot(u+r()*63,v+r()*13,'#92d9ff21',2+rnd(r,12));
      }
    }
    if(level===2){
      for(const u of [92,508]){
        rect(u,60,40,276,'#77203765');
        for(const m of [4,34])rect(u+m,60,2,274,'#ffc97246');
        for(let y=80;y<331;y+=18)diamond(u+20,y,6,7,'#be494127')
      }
    }
    // Cast shadows at the foot of every wall
    rect(0,55,640,40,grad(0,55,0,95,['#030417da','#0c091f00']));
    rect(0,295,640,50,grad(0,295,0,345,['#0c091f00','#03051bd9']));
    for(const m of [-1,1])at(m>0?0:640,0,()=>{
      rect(8,0,45,360,grad(8,0,53,0,['#07051ada','#08081700']));
      for(let y=55;y<340;y+=18)stone(0,y,20,17,1);
      rect(0,60,8,282,shade);
      for(let y of [66,148,225,302])pillar(10,y,29,17);
      for(let y of [114,198,272])lamp(16,y,1.55);
    },m,1);
    rect(0,0,640,67,ink);
    for(let y=25;y<56;y+=13)for(let x=y%2?-16:0;x<640;x+=32)stone(x,y,31,12,1);
    for(let i=0;i<8;i++){
      let x=i*80+40;
      if(level===1||level===0&&i%3===0){
        rect(x-25,28,50,31,ink);
        for(let y=44;y<=59;y+=14){
          for(let j=x-23;j<x+20;j+=4){
            if(r()<.28)continue;
            const h=6+rnd(r,6);rect(j,y-h,3,h,pick(r,['#66435d','#835c4a','#46446b','#8b6d5f']));rect(j,y-h+2,3,1,'#b58156')
          }
          rect(x-25,y,50,2,'#372334')
        }
      }else windowArch(x,44,22,27);
    }
    for(let x=0;x<640;x+=40)stone(x,58,39,7,1);
    windowArch(320,45,39,39);
    for(let x of [11,80,160,240,291,349,400,480,560,629]){
      pillar(x,26,40,16);if(x!==291&&x!==349&&x>20&&x<620)lamp(x,44,1.6)
    }
    for(let i=0;i<8;i++)chain(80*i+3,29,80*(i+1)-3,29,10+r()*8,ink,'#55506a',3);
    for(let i=0;i<22;i++)ivy(rnd(r,634),29,9+rnd(r,27),r,shade,moss);
    rect(0,332,640,28,shade);
    for(let x=0;x<640;x+=32){stone(x,332,31,11,1);stone(x-12,344,31,15,1)}
    for(let x=0;x<640;x+=80)stone(x-9,331,18,21,1);
    for(const [u,v] of [[41,334],[149,335],[473,335],[586,334],[99,65],[529,65]]){
      for(let j=0;j<3;j++){let h=4+rnd(r,8);candle(u+j*6,v,h);lights.push([u+j*6,v-h-1])}
    }
    rect(0,334,640,26,grad(0,334,0,360,['#00001000','#050519e3']));
    for(const [x,y] of flames)glow(x,y,64,torch,.34);
    for(const [x,y] of lights)glow(x,y,31,'#f39249',.22);
    glow(320,60,64,accent,.17)
  });
  return {bg,draw(t){
    g.drawImage(bg,0,0);
    for(let [x,y] of lights)flame(x,y,t,.84);
    for(let [x,y,k] of flames)flame(x,y,t,k,torch,level===1?'#a3fffc':'#fff79d');
    for(let i=0;i<58;i++){
      let x=24+i*263%590+3*sin(i+t),y=325-(i*61+t*(i%4+3))%256;
      dot(x,y,tint(accent,.35+.3*sin(2*t+i*11)),1,i%6?1:2)
    }
  }}
}
