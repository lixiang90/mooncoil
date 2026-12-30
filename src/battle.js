'use strict';
const aqua='#73ffdd',danger='#ff3558';
const portrait=matchMedia('(max-aspect-ratio:1/1)');
const upright=()=>portrait.matches?-PI/2:0;
let hudStamp='',accumulator=0;
const mmss=t=>[floor(t/60),floor(t%60)].map(x=>('0'+x).slice(-2)).join(':');
function stats(){
  const p=B.p,q=B.trial;
  const code=[q?.n,Math.ceil(q?.t),run.thread,run.weaves,B.boss?.silk>0,B.stop>0,run.max,run.hp,run.gold,run.len,run.chapter,run.room,p.armor,B.phase,B.unstarted,run.food,B.combo,B.finish>0,run.reborn].join('-');
  if(code!==hudStamp){
    hudStamp=code;
    let hp=Array.from({length:run.max},(_,j)=>icon(j<run.hp?'hp':'empty')).join('');
    const steps=[1,2,3,4,5].map(n=>'<i class="'+(n===run.room?'now':n<run.room?'done':'')+'"></i>').join('');
    hud.innerHTML='<div class="strip"><div class="life row">'+hp+(p.armor?'<b>◇ '+p.armor+'</b>':'')+'</div><div class="status row">'+icon('moon')+run.len+' 节'+icon('gold')+run.gold+'</div>'+
      '<div class="level rowc"><b>'+chapterMark[run.chapter]+'</b>'+chapters[run.chapter].name+'<div class="steps row">'+steps+'</div></div>'+
      '<div class="charges row"><span class="wave">'+(q?'试炼 '+q.n+' / '+q.count+' · '+max(0,Math.ceil(q.t))+'s':run.bells?'连战 '+(run.chapter+1)+' / 7':isBoss()?'首领战':(isElite()?'精英 ':'波次 ')+B.phase+' / '+B.waves)+'</span>'+
      '<div class="dashMeter row">'+ico('dash')+'<div><span id="dashText">冲刺</span><i id="dashBar"></i></div></div></div></div>'+
      (B.boss?'<div class="bossbar rowc"><strong>'+(B.boss.silk>0?'触碰线轴破茧':bestiary[B.boss.id].name)+'</strong><div><i id="bossHp"></i></div></div>':'')+
      (B.finish>0&&!B.fallen?'<div class="cleared">✧　'+(q?q.won?'试 炼 成 功':'时 间 到':'净 化 完 成')+'　✧</div>':
      q?'<div class="objective rowc">'+q.goal+'　·　'+q.n+' / '+q.count+'</div>':
      B.unstarted?'<div class="prompt rowc"><b>✦</b> <span class="keyboard"><kbd>W A S D</kbd> 或方向键游动　 ·　 <kbd>空格</kbd> 冲刺　 ·　 </span><span class="mobileonly">拖动屏幕游动　 ·　 </span>'+(run.chapter===7&&run.room===1?'用蛇身触碰金线轴。集齐 '+threadGoal()+' 枚织光，沿途清弹伤敌。':longRoad()?chapters[run.chapter].danger:'吃月屑长大，穿过蛇身合围')+' <b>✦</b></div>':
      (B.boss?'':'<div class="playtips rowc">自动攻击　 ·　 '+(run.loops?'衔月 '+run.loops+' 次':'绕圈穿过蛇身发动衔月')+'　 ·　 再吃 '+(healEvery()-run.food%healEvery())+' 颗月屑回血</div>'))+
      '<i class="lightbar" id="lightBar"></i>'+
      (isDawn()?'<div class="threadMeter rowc">'+icon('spindle')+'织光 '+run.thread+' / '+threadGoal()+'</div>':'')+
      (B.combo>=3?'<div class="combo"><b>× '+B.combo+'</b> 连击</div>':'')
  }
  $('#dashBar').style.transform='scaleX('+(1-B.p.cd/dashTime())+')';
  $('#lightBar').style.transform='scaleX('+min(1,p.light/(3.8+level('dial')*2))+')';
  const cast=$('#cast'),ready=B.energy>=100&&B.lockout<=0;
  cast.style.setProperty('--fill',floor(B.energy*3.6)+'deg');cast.classList.toggle('charged',ready);
  const text=B.stop>0?'时停 '+B.stop.toFixed(1):B.mirror>0?'蜕影 '+B.mirror.toFixed(1):ready?'已就绪':B.energy>=100?'冷却 '+B.lockout.toFixed(1):floor(B.energy)+'%';
  if(cast.lastChild.textContent!==text)cast.lastChild.textContent=text;
  const cd=p.cd>0?p.cd.toFixed(1)+' s':'冲刺';
  if($('#dashText').textContent!==cd)$('#dashText').textContent=cd;
  if(B.boss)$('#bossHp').style.transform='scaleX('+max(0,B.boss.hp/B.boss.max)+')';
  if(!touch.hidden)$('#dash').style.setProperty('--cd',(1-p.cd/dashTime())*360+'deg')
}
function renderSnake(){
  const {p,t}=B,s=p.trail,n=run.len;
  if(B.fallen&&B.finish<.68)return;
  const segment=j=>{
    // Interpolate the most recent partial spacing for subpixel movement.
    const i=j*4-1,f=p.carry/2.65;
    return {x:lerp(s[i].x,s[i-1].x,f),y:lerp(s[i].y,s[i-1].y,f)}
  };
  if(B.fallen)g.globalAlpha*=max(0,(B.finish-.68)*2);
  for(let j=n;j>0;j--){
    const q=segment(j);
    oval(q.x,q.y+4,7,5,'#06051b69')
  }
  if(p.guard>0&&p.guard<1.35&&t>1)g.globalAlpha*=.64+.36*sin(32*t);
  for(let j=n;j>0;j--){
    const q=segment(j),scale=(j>n-3?.53+(n-j)*.148:1)+(p.bite>0&&abs(j-(.23-p.bite)*48)<=1?.18:0);
    if(p.dash>0)glow(q.x,q.y,14,'#48efe6',.25);
    if(p.light>0&&j%2)glow(q.x,q.y,17,'#45ffdf',min(.29,p.light));
    stamp(tailArt(n-j,!!level('thorns')&&j%3===0),q.x,q.y,scale);
    if(j===n){glow(q.x,q.y,15,honey,.35);star(q.x,q.y,5,'#fff1a3')}
  }
  const a=s[4],b=s[9];
  path('M'+a.x+' '+a.y+' Q'+b.x+' '+(b.y+sin(t*10)*8)+' '+s[15].x+' '+s[15].y,null,red,4);
  disc(round(a.x),round(a.y),8,maroon);disc(a.x,a.y-1,7,'#ef3945');
  if(p.light>0)glow(p.x,p.y,26,'#59ffea',min(.56,p.light));
  stamp(headArt(t%4>3.85),p.x,p.y,1+(p.dash>0?.13:0),p.a);
  if(p.armor){
    oval(p.x,p.y,18,18,'#fec85015','#ffe675bc',1);star(p.x+12,p.y-12,3,honey)
  }
  if(p.dash>0)glow(p.x,p.y,27,aqua,.36);
  for(const m of B.moths)moth(m.x,m.y,t,.79);
  g.globalAlpha=1
}
function renderEnemy(e,t){
  const {x,y,r,id}=e;
  if(e.spawn>0&&!e.preview){
    oval(x,y,r+4,r+4,'#d525502b','#ff547391',1);
    star(x,y,8+sin(13*t)*3,'#ff758b');
    glow(x,y,24,'#ff3355',.28);
    if(e.spawn>.28)return
  }
  const frame=floor(e.t*4)%2,air=id==='bat'||id==='wisp'||id==='oracle';
  oval(x,y+r*.82,r*1.1,r*.44,'#050517a6');
  if(e.elite){
    glow(x,y,32,'#ffa222',.3);star(x,y-r-7,5,honey)
  }
  if(e.slow>0)glow(x,y,27,'#59bfff',.55);
  if(e.rage)glow(x,y,41,'#ff2841',.32+.15*sin(5*t));
  if(e.dash>0)particle(x,y,'#ff3356',1,41);
  if(e.cast>0){
    const a=1-e.cast/e.wind;
    glow(x,y,r+13,danger,.3+a*.43);
    oval(x,y,r+2,r+2,null,'#ff6067df',1);
    g.lineWidth=1.7;g.strokeStyle='#fff5a6';g.beginPath();g.arc(x,y,r+2,-PI/2,a*TAU-PI/2);g.stroke()
  }
  alpha(e.spawn>0&&!B.unstarted?(e.preview?.72:1-e.spawn/.28):1,()=>{
    const z=(e.elite?1.32:1)*(e.cast>0?1+sin(t*42)*.032:1);
    stamp(enemySprite(id,frame,e.hit>0),x,y+sin(e.t*(air?6:4))*(air?3:1.32)-(air?2:0),z,upright())
  });
  if(e.root>0)at(x,y,()=>{for(let j=-2;j<=2;j++)diamond(j*5,7,3,6,'#86d591','#284036')},1,1,upright());
  if(e.exposed>0||e.weak>0){glow(x,y,33,'#ff9d47',.4);star(x+13,y-16,7,honey)}
  if(!e.boss&&e.hp<e.max){
    rect(x-10,y-r-7,20,3,'#110c24');rect(x-9,y-r-6,max(1,e.hp/e.max*18),1.55,e.elite?honey:'#ff5474')
  }
}
function dangerZone(z){
  const k=1-z.t/z.d;
  oval(z.x,z.y,z.r,z.r,'#ff30442e','#ff5463db',1);
  oval(z.x,z.y,z.r*k,z.r*k,'#ff292a42','#ff7f6f',.65);
  star(z.x,z.y,6,'#ffaa7c')
}
function beamArt(z){
  const horizontal=z.w>z.h,w=max(z.w,z.h),h=min(z.w,z.h),k=clamp(1-z.t/z.d,0,1);
  at(z.x+z.w/2,z.y+z.h/2,()=>{
    if(z.t>0){
      rect(-w/2,-h/2,w,h,tint('#f32154',.105+.16*k));
      rect(-w/2,-h*k/2,w,h*k,tint('#ff4644',.17+.22*k));
      for(let j of [-1,1]){
        rect(-w/2,j*h/2,w,1,'#ff5c6fbf');
        for(let x=-w/2+12;x<w/2;x+=31)poly([x-3,j*h/2,x+3,j*h/2,x,j*(h/2-5)],'#ff7b7c')
      }
      for(let x=-w/2+26;x<w/2;x+=73)star(x,0,4+sin(B.t*18),'#ffbc88')
    }else{
      const a=max(0,1+z.t/.19);
      rect(-w/2,-h/2,w,h,grad(0,-h/2,0,h/2,['#eb284a98','#ff9c7f','#ffe6bd','#ff9c7f','#e6265188']));
      rect(-w/2,-h*a*.35,w,h*a*.7,'#fff8d7b0');
    }
  },1,1,horizontal?0:PI/2)
}
function drawRoom(){
  const {p,t,elapsed}=B;
  paint(field,()=>{
    g.scale(2,2);g.lineCap='round';g.lineJoin='round';
    rect(0,0,640,360,ink);
    if(B.shake>0)g.translate((Math.random()-.5)*B.shake*2,(Math.random()-.5)*B.shake*2);
    B.scene.draw(elapsed);
    for(const s of B.scars)alpha(min(1,s.t*.6),()=>{
      oval(s.x,s.y,10*s.k,7*s.k,'#7918436f');
      for(let i=0;i<8;i++)disc(s.x+sin(i+s.x)*12*s.k,s.y+cos(i*2.5)*8*s.k,1+i%3,'#8a164466')
    });
    g.save();g.beginPath();g.rect(22,62,596,271);g.clip();
    renderVoyageFloor();
    if(isDawn())drawLoom();
    for(const a of B.trails){
      glow(a.x,a.y,17,'#ff7931',min(.42,a.t));flame(a.x,a.y+3,t,.84)
    }
    for(const z of B.zones)dangerZone(z);
    for(const z of B.hazards)beamArt(z);
    for(const e of B.enemies)if(e.cast>0){
      if(e.act==='ram'||e.act==='lunge'){
        const u=e.act==='lunge'?42:e.boss?218:135;
        const x=e.x+cos(e.a)*u,y=e.y+sin(e.a)*u;
        line(e.x,e.y,x,y,'#ff415534',e.r*1.9);g.setLineDash([6,4]);
        line(e.x,e.y,x,y,'#ff7785ce',1.25);g.setLineDash([])
      }else if(e.act==='burst')dangerZone({x:e.x,y:e.y,t:e.cast,d:e.wind,r:52})
    }
    g.restore();
    for(const a of B.items){
      const y=a.y+sin(elapsed*4+a.x)*2;
      oval(a.x,a.y+6,6,2.5,'#06051b7a');
      if(a.type==='moon'){
        glow(a.x,y,21,'#39e5c1',.29);
        at(a.x,y-1,()=>shard(0,0,5.8,aqua),1,1,upright());star(a.x+5,y-7,2+sin(elapsed*4),ivory)
      }else if(a.type==='heart'){
        glow(a.x,y,20,'#ff5471',.53);stamp(hpArt(true),a.x,y,1,upright())
      }else stamp(coinArt(),a.x,y,.72)
    }
    for(const z of B.rings){
      const k=1-z.t/z.d,R=z.r*(1-(1-k)**3);
      if(z.poly){
        poly(z.poly.flatMap(pt=>[pt.x,pt.y]),tint(z.c,.44*(1-k)),tint(ivory,1-k),2.5);
        alpha(1-k,()=>sigil(z.x,z.y,R/75,z.c))
      }
      oval(z.x,z.y,R,R,tint(z.c,.18*(1-k)),tint(z.c,1-k),.6+2.2*(1-k))
    }
    for(const e of B.enemies)renderEnemy(e,elapsed);
    if(B.boss?.silk>0)drawCocoon(B.boss);
    renderSnake();renderSpells();
    if(isDawn()&&B.weaveTime>0)goldTrail();
    for(const b of B.shots){
      const c=b.color||(b.burst?'#ffc363':aqua);
      line(b.x,b.y,b.x-cos(b.a)*15,b.y-sin(b.a)*15,tint(c,.45),2.5);
      glow(b.x,b.y,9,c,.47);
      at(b.x,b.y,()=>diamond(0,0,6,2.8,'#fcffff',c,1.35),1,1,b.a)
    }
    for(const b of B.enemyShots)if(b.t>0){
      glow(b.x,b.y,13,danger,.39);
      disc(b.x,b.y,b.r+1.4,'#530e39');disc(b.x,b.y,b.r+.3,'#ff2347');disc(b.x-.55,b.y-.55,b.r*.61,'#ffb06b');dot(b.x-2,b.y-2,'#fffeca',2,2)
    }
    for(const a of B.particles){
      const s=max(1,round(a.size*a.t/a.life));dot(a.x,a.y,a.c,s,s)
    }
    for(const a of B.texts)alpha(min(1,a.t*4),()=>{
      g.font='bold '+(a.big?12:8)+'px "Microsoft YaHei",sans-serif';
      g.textAlign='center';g.fillStyle=a.c;g.strokeStyle=ink;g.lineWidth=2;
      at(a.x,a.y,()=>{g.strokeText(a.msg,0,0);g.fillText(a.msg,0,0)},1,1,upright())
    });
    if(B.hurt>0){
      const z=g.createRadialGradient(320,180,30,320,180,310);
      z.addColorStop(0,'#ff164000');z.addColorStop(1,tint(danger,B.hurt));rect(0,0,640,360,z)
    }
  });
  stats()
}
function playFrame(dt){
  accumulator+=dt;
  while(accumulator>=1/120&&mode==='play'){
    update(1/120);accumulator-=1/120
  }
  if(mode==='play')drawRoom()
}
const moveKeys=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowLeft','ArrowRight','ArrowDown'];
function stopInput(){
  input.keys.clear();input.pointer=null;input.joy=null;input.heading=null;
  $('#stick').classList.remove('moving')
}
function enterPlay(){
  stopInput();hudStamp='';accumulator=0;
  show('play',()=>'',pause);
  $('#cast').style.setProperty('--power',arts[run.skill].tone);
  $('#cast').innerHTML=icon(run.skill)+'<b><span class="keyboard">E · </span>'+arts[run.skill].name+'</b><small></small>';
  customKey=k=>{
    if(k==='Escape'||k==='KeyP')pause();
    if(k==='Space'||k==='ShiftLeft')dash();
    if(k==='KeyE')castArt();
    if(moveKeys.includes(k)){input.keys.add(k);input.pointer=null;input.heading=steering()}
    return true
  };
  drawRoom()
}
function pointer(e){
  if(mode!=='play')return;
  if(input.joy&&input.joy.id===e.pointerId){
    const joy=input.joy,x=e.clientX-joy.u,y=e.clientY-joy.v,d=hypot(x,y);
    if(d<4){joy.x=joy.y=0;return}
    joy.x=(portrait.matches?y:x)/d;joy.y=(portrait.matches?-x:y)/d;
    $('#stick i').style.transform='translate('+x/d*min(23,d)+'px,'+y/d*min(23,d)+'px)';
  }else if(e.pointerType==='mouse'&&(e.buttons&1)){
    const q=field.getBoundingClientRect();
    const x=(e.clientX-q.left)/q.width,y=(e.clientY-q.top)/q.height;
    input.pointer=portrait.matches?{x:640*y,y:360*(1-x)}:{x:640*x,y:360*y}
  }
}
function releasePointer(e){
  if(e.pointerType==='mouse')input.pointer=null;
  else if(input.joy?.id===e.pointerId){input.joy=null;$('#stick').classList.remove('moving')}
}
document.addEventListener('keyup',e=>input.keys.delete(e.code));
window.addEventListener('blur',()=>{if(mode==='play')pause()});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(mode==='play')pause();tracks.forEach(a=>a.pause())}
});
window.addEventListener('contextmenu',e=>{if(mode==='play')e.preventDefault()});
window.addEventListener('pointerdown',e=>{
  if(mode!=='play'||e.target.closest('#system'))return;
  e.preventDefault();unlock();
  if(e.target.closest('#cast'))return castArt();
  if(e.target.closest('#dash')||e.button===2)return dash();
  if(e.pointerType!=='mouse'){
    if(input.joy){dash();return}
    input.joy={u:e.clientX,v:e.clientY,x:0,y:0,id:e.pointerId};
    const el=$('#stick');el.classList.add('moving');
    el.style.left=e.clientX+'px';el.style.top=e.clientY+'px';$('#stick i').style.transform='none';
  }
  input.heading=null;pointer(e)
});
window.addEventListener('pointermove',pointer);
window.addEventListener('pointerup',releasePointer);
window.addEventListener('pointercancel',releasePointer)
