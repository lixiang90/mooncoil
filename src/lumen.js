'use strict';
// Small independent room objects keep art effects, trials, and delayed attacks
// on the same fixed clock as the snake. Only the run survives a checkpoint.
function foeScale(boss){
  if(isDawn()){
    const k=age(),carry=run.dawn?1:run.voyage?1.25:1.62;
    return carry*(boss?[3.54,4.48,5.65,7.46][k]:2.76+.8*k+.1*(run.room-1))
  }
  if(run.bells&&boss)return [2.65,2.15,1.95,2.62,2.53,2.47,2.63][run.chapter];
  if(!longRoad())return boss?[1.65,2.36,2.93][run.chapter]:1+.67*run.chapter+.11*(run.room-1);
  const k=age(),carry=run.voyage?1:1.42-.06*k;
  return carry*(boss?[1.46,1.88,2.3,2.81][k]:1.48+.59*k+.11*(run.room-1))
}
function initLumen(){
  Object.assign(B,{wells:[],flashes:[],dangers:[],blooms:[],impact:[],mines:[],stop:0,mirror:0,mirrorCd:0,energy:42,lockout:0,hits:0,stars:0,starCd:0,mantle:!!level('mantle')});
  B.p.frenzy=0;
  if(isBoss()&&level('dew')){B.p.armor++;run.hp=min(run.max,run.hp+1)}
  if(run.route==='trial'){
    const opt=trialOf(run.chapter);
    B.waves=1;
    B.trial={...opt,t:opt.time,n:0,index:0,spawn:6,delay:0,won:false};
    placeLight()
  }
  if(isDawn())initDay()
}
function chargeArt(n){
  const ready=B.energy>=100;
  B.energy=min(100,B.energy+n);
  if(!ready&&B.energy>=100&&!B.finish){fx('coin');ring(B.p.x,B.p.y,23,arts[run.skill].tone)}
}
function bestTarget(o,strong=false,exclude=null,range=999){
  let nearest=null,value=-Infinity;
  for(const e of B.enemies)if(e!==exclude&&e.hp>0&&e.spawn<=0){
    const d=distance(o,e),v=strong?e.hp:-d;
    if(v>value&&d<range){value=v;nearest=e}
  }
  return nearest
}
function arrow(o,e,dmg,c,extra=0){
  friendly(o.x,o.y,angleTo(o,e)+extra,dmg);
  Object.assign(B.shots.at(-1),{art:true,color:c})
}
function bolt(o,e,c,life=.22){
  B.flashes.push({x:o.x,y:o.y,x2:e.x,y2:e.y,c,life,t:life})
}
function summonStars(count){B.stars+=count;B.starCd=0}
function castArt(){
  if(mode!=='play'||!B||B.finish||B.fallen||B.lockout>0)return;
  if(B.energy<100){
    announce('星辉 '+floor(B.energy)+' / 100　吞食月屑、合围或击败敌人可充能');return
  }
  const {p}=B,id=run.skill,art=arts[id];
  B.energy=28*level('chart');B.lockout=1.35;B.unstarted=false;run.casts++;
  say(p,art.name,art.tone,true);ring(p.x,p.y,97,art.tone,.64);
  particle(p.x,p.y,art.tone,40,140,3);kick(2);fx(id);
  if(id==='wave'){
    const n=min(12,B.enemyShots.filter(b=>b.t>0).length);
    clearShots(p,720);p.guard=max(p.guard,.85);
    ring(p.x,p.y,430,art.tone,.78);
    const target=bestTarget(p);
    if(target)for(let i=0;i<n+10;i++)arrow(p,target,17,art.tone,(i%9-4)*.26);
  }
  if(id==='stasis'){B.stop=4;B.lockout=7;ring(p.x,p.y,550,art.tone,1)}
  if(id==='meteor')summonStars(7);
  if(id==='twin')B.mirror=10;
  if(level('inkstone'))p.cd=0;
  if(level('sunray'))for(const e of B.enemies)if(e.spawn<=0)e.weak=2;
  if(B.sets.includes('星'))summonStars(5);
  if(level('mirror'))for(const e of B.enemies)if(e.hp>0){
    bolt(p,e,'#ebbcff');wound(e,50*level('mirror'),'#ebbcff')
  }
}
function meteor(pos,dmg,delay,r=42){
  B.impact.push({x:pos.x,y:pos.y,dmg,r,t:delay,d:delay})
}
function onFangHit(b,e){
  B.hits++;
  if(level('rouge')&&B.hits%3===0)explode(e,49,28*level('rouge'),'#ff7970');
  if(e.hp<=e.max/2)b.dmg*=1+.35*level('razor');
  if(level('tuning')){
    const to=bestTarget(e,false,e,112);
    if(to){bolt(e,to,'#7fe7ff');wound(to,b.dmg*.6*level('tuning'),'#aaf6ff')}
  }
  if(level('comet')&&B.hits%6===0)meteor(e,80*level('comet'),.24)
}
function onMoonEaten(){
  const {p}=B;
  chargeArt(13);
  if(B.sets.includes('潮')){clearShots(p,45);p.cd=max(0,p.cd-.35);ring(p.x,p.y,45,'#6ae5ff',.24)}
  if(level('pearl')&&run.food%3===0){
    const e=bestTarget(p);
    if(e)for(let j=-1;j<=1;j++)arrow(p,e,14*level('pearl'),'#85efff',j*.27)
  }
  if(level('quill')&&run.food%4===0)B.mines.push({...p.trail[run.len*4],t:6});
  if(B.trial?.id==='harvest'&&!B.finish)completeLight()
}
function onClosedLoop(o,points,r){
  chargeArt(21+10*level('ringlet'));
  if(level('knot')&&run.loops%2===0)addSpool(o.x,o.y);
  if(level('gong')){
    const e=bestTarget(o,true);
    if(e)meteor(e,95*level('gong'),.18,57)
  }
  if(B.trial?.id==='seal'&&B.trial.delay<=0&&distance(o,B.trial)<r+8)completeLight();
  if(level('hook'))for(const e of B.enemies)if(distance(e,o)<r+78){
    if(!e.boss){e.x=lerp(e.x,o.x,.58);e.y=lerp(e.y,o.y,.58)}
    wound(e,35*level('hook'),'#8eeaff')
  }
  const boss=B.boss;
  if(boss?.id==='umbra'){
    const scales=boss.tail.filter(s=>!s.silent&&pointIn(s,points));
    if(scales.length){
      for(const s of scales)s.silent=true;
      wound(boss,62*min(8,scales.length),'#ffe4a3');bolt(o,boss,'#ffe4a3')
    }
  }
}
function tickLumen(dt){
  const {p}=B;
  B.stop=max(0,B.stop-dt);B.lockout=max(0,B.lockout-dt);chargeArt(1.9*dt);
  for(const tag of ['flashes','impact','wells','mines']){
    B[tag]=B[tag].filter(o=>{
      o.t-=dt;
      if(tag==='impact'&&o.t<=0){explode(o,o.r,o.dmg,'#ffbf61');fx('blast')}
      if(tag==='mines'&&(o.t<=0||bestTarget(o,false,null,26))){
        explode(o,59,77*level('quill'),'#d9a8ff',true);return false
      }
      if(tag==='wells'&&(o.tick-=dt)<=0){o.tick=1;explode(o,45,32*level('foam'),'#6cdaff',true)}
      return o.t>0
    })
  }
  if(B.stars>0&&(B.starCd-=dt)<=0){
    const target=bestTarget(p,true);
    if(target){
      B.starCd=.25;B.stars--;
      meteor(target,72,.21,53)
    }
  }
  if(B.mirror>0){
    B.mirror=max(0,B.mirror-dt);
    if((B.mirrorCd-=dt)<=0){
      const head=p.trail[min(72,run.len*3)];
      const e=bestTarget(head);
      if(e){B.mirrorCd=.28;arrow(head,e,damage()+13,honey)}
    }
  }
  if(run.bells&&B.boss?.rage&&B.stop<=0){
    B.encore=(B.encore??.6)-dt*slow();
    if(B.encore<=0){
      B.encore=night()?6:8;
      voyageTrap(encoreBiome(run.chapter))
    }
  }
  if(isDawn())tickDay(dt);
  tickObstacles(dt);
}
function placeLight(){
  const t=B.trial;
  if(t.id==='harvest')return;
  const r=dice(getSeed(991+t.n));
  // Opposite halves alternate to make each trial a path through the room.
  t.x=round((t.n%2?105:408)+r()*124);t.y=round(120+r()*152);
  t.delay=t.n?.38:0
}
function completeLight(){
  const t=B.trial;
  if(t.n>=t.count)return;
  t.n++;const o=t.id==='harvest'?B.p:t;
  fx('coin');ring(o.x,o.y,39,honey);particle(o.x,o.y,honey,12,65);
  if(t.n<t.count)placeLight()
}
function tickTrial(dt){
  const t=B.trial;
  t.t-=dt;t.spawn-=dt;t.delay-=dt;
  if(t.id==='silkroad'&&t.delay<=0&&touchesSilk(t)){weave(t);completeLight()}
  if(t.id==='beacon'&&t.delay<=0&&distance(t,B.p)<21)completeLight();
  if(t.id==='break'&&t.delay<=0&&B.p.dash>0&&distance(t,B.p)<29)completeLight();
  if(t.id==='harvest'&&B.items.filter(a=>a.type==='moon').length<7&&B.t%1.1<dt)putFood();
  if(t.spawn<=0&&B.enemies.length<4){
    t.spawn=4.6;
    spawnEnemy(pick(B.r,chapters[run.chapter].enemies))
  }
  if(t.n>=t.count){
    t.won=true;run.trials++;run.gold+=24;if(longRoad())run.marks++;
    return true
  }
  return t.t<=0
}
const naturalMoves={
 jelly:['bubble'],shrimp:['anchor'],bulb:['mend'],mask:['blink'],cog:['ram'],coal:['ember'],kite:['ribbon'],hare:['stamp'],
 koi:['undertow','ram','wakes','bubble'],
 hart:['petal','leap','ram','grove'],
 anvil:['hammers','grind','anvilFire','hammers'],
 umbra:['starlight','eights','ram','constellation','ribbon']
};
function voyagePlan(e,a){
  if(e.boss&&!e.rage&&e.hp<e.max*.5){
    e.rage=true;ring(e.x,e.y,128,'#e489ff');kick(3);
    say(e,(isDawn()?['暴雨','返场','封冬','破晓']:['逆流','盛放','白热','月蚀'])[age()],'#ff9c80',true)
  }
  const moves=naturalMoves[e.id],move=moves[e.phase++%moves.length];
  e.bounced=false;
  plan(e,move,move==='ram'?.76:e.boss?.79:move==='mend'?1.55:.61,a)
}
function curved(e,a,v,spin){
  const n=B.enemyShots.length;
  bullet(e,a,v,3.7);
  if(B.enemyShots.length>n)B.enemyShots.at(-1).curve=spin
}
function releaseVoyage(e,p){
  const {x,y,a,act,rage}=e;
  e.cd=e.boss?(rage?.98:1.42):1.92+B.r()*1.33;
  if(dayMoves[e.id])return dayCast(e,p);
  switch(act){
    case 'bubble':
      for(let i=0;i<(e.boss?18:6);i++)curved(e,a+i*TAU/(e.boss?18:6),87,i%2?.35:-.35);
      if(e.boss)fan(e,10,122,a+.17);
      break;
    case 'anchor':
      for(let i=0;i<3;i++)zone(clamp(p.x+cos(p.a)*i*49,44,596),clamp(p.y+sin(p.a)*i*49,80,315),25,.89+i*.19);
      break;
    case 'mend':
      for(const u of B.enemies)if(u!==e&&!u.boss&&u.hp>0&&u.hp<u.max&&distance(u,e)<143){
        u.hp=min(u.max,u.hp+round(u.max*.24));bolt(e,u,'#90ffad',.54);say(u,'+','#90ffad')
      }
      fan(e,5,71,a);break;
    case 'blink':
      e.x=clamp(2*p.x-x,52,588);e.y=clamp(2*p.y-y,90,306);
      if(distance(p,e)<65)e.x=p.x<320?p.x+92:p.x-92;
      e.spawn=.8;e.preview=false;ring(x,y,24,'#ff94ce');e.cd=1.8;break;
    case 'ember':
      e.barrage=4;e.gap=0;break;
    case 'ribbon':
      for(const j of [-1,1])for(let i=0;i<(e.boss?10:2);i++)
        curved(e,a+j*.22+i*(e.boss?TAU/10:.32),95+9*(i%2),j*.66);
      break;
    case 'stamp':
      for(let i=0;i<4;i++){
        const o=p.trail[floor(i*run.len*.9)];zone(o.x,o.y,27,.95+.15*i)
      }
      bullet(e,a,126);break;
    case 'undertow':
      addTide(x>320,rage);e.barrage=4;e.gap=.35;break;
    case 'wakes':
      for(let j=0;j<12;j++)curved(e,a+j*TAU/12,124,1.23);
      for(let i=0;i<4;i++)zone(100+i*141,clamp(p.y+sin(i*3)*54,80,310),40,.97+.18*i);
      break;
    case 'petal':
      for(let j=0;j<5;j++)for(let k=-1;k<=1;k++)curved(e,a+j*TAU/5+k*.16,79, .38);
      break;
    case 'leap':
      for(let i=0;i<9;i++){
        const u=a+i*TAU/9;zone(x+cos(u)*85,y+sin(u)*85,29,.9+i*.12)
      }
      if(rage)fan(e,7,108,a);break;
    case 'grove':
      plant(3);if(B.enemies.length<3)spawnEnemy('bulb');break;
    case 'hammers':
      B.hammer={e,i:0,t:0};e.cd=3.7;break;
    case 'grind':
      addSaws(rage?3:2);fan(e,9,97,a);break;
    case 'anvilFire':
      for(let j=0;j<15;j++)zone(43+j*39,clamp(p.y+sin(j*.84)*45,85,311),31,.99+.091*j);
      fan(e,13,101);break;
    case 'starlight':
      orbitRay(320,198,141,a,1.46,rage?3:2);
      e.barrage=6;e.gap=.21;break;
    case 'eights':
      for(let j=0;j<16;j++){
        const u=j*TAU/16;zone(320+195*sin(u),198+82*sin(u*2),29,.85+j*.103)
      }
      break;
    case 'constellation':
      for(const s of e.tail.filter((q,i)=>i%4===0&&!q.silent))bullet(s,angleTo(s,p),100);
      fan(e,rage?13:9,106,a);
      if(e.rage&&B.enemies.length===1)spawnEnemy('kite');break
  }
}
function shadowCoil(e){
  // The black snake has a physical trail like the player's. An attack
  // windup shouldn't pile twenty scales on top of the same point.
  e.tail=Array.from({length:21},(_,i)=>{
    const a=i*.158;
    return {x:e.x+75*sin(a),y:e.y+59*(1-cos(a)),t:-i*.073,silent:false}
  })
}
function slither(e,dt){
  const lead=e.tail[0],d=distance(lead,e);
  if(d>=10){
    e.tail.unshift({x:lerp(lead.x,e.x,10/d),y:lerp(lead.y,e.y,10/d),t:0,silent:false});
    e.tail.pop()
  }
  for(const s of e.tail){
    s.t+=dt;
    if(!s.silent&&s.t>1.05&&s.t<2.52&&distance(s,B.p)<12)hurt()
  }
}
function addTide(fromRight,fast=false){
  if(B.dangers.some(z=>z.kind==='tide'))return;
  const y=112+B.r()*170;
  B.dangers.push({kind:'tide',x:fromRight?610:30,y,dir:fromRight?-1:1,gap:fast?34:44,speed:fast?150:115,warn:1.12})
}
function plant(count){
  if(B.blooms.length>4)return;
  for(let j=0;j<count;j++){
    const a=B.r()*TAU;
    const x=clamp(B.p.x+cos(a)*(86+j*25),51,589),y=clamp(B.p.y+sin(a)*(91+j*12),96,301);
    B.blooms.push({x,y,t:2.28+j*.28,d:2.28+j*.28})
  }
}
function addSaws(n){
  if(B.dangers.filter(z=>z.kind==='saw').length>=3)return;
  const base=94+B.r()*48;
  for(let j=0;j<n;j++){
    const dir=(j+B.cycle)%2?-1:1;
    B.dangers.push({kind:'saw',x:dir>0?28:612,y:base+j*79,dir,warn:.98+.27*j,speed:159+j*29})
  }
}
function orbitRay(x,y,r,a,speed,count){
  if(B.dangers.some(z=>z.kind==='ray'))return;
  B.dangers.push({kind:'ray',x,y,r,a,speed,count,warn:1.36,t:2.3})
}
function voyageTrap(j){
  if(j===3)addTide(B.cycle%2===1);
  if(j===4)plant(3+B.cycle%2);
  if(j===5)addSaws(3);
  if(j===6)orbitRay(173+(B.cycle%2)*295,198,156,B.r()*PI,(B.cycle%2?1:-1)*1.27,2)
}
function tickObstacles(dt){
  const {p}=B,s=B.stop>0?0:dt*slow();
  if(B.hammer&&(B.hammer.t-=s)<=0){
    const h=B.hammer;
    const x=clamp(p.x+cos(p.a)*32,39,601),y=clamp(p.y+sin(p.a)*32,80,319);
    zone(x,y,47+h.i*6,.89);h.t=.68;
    if(++h.i===3){h.e.exposed=2.18;say(h.e,'散热 ×2',honey,true);B.hammer=null}
  }
  B.blooms=B.blooms.filter(q=>{
    q.t-=s;
    if(distance(p,q)<21){
      chargeArt(19);ring(q.x,q.y,45,'#ffb8df');fx('eat');return false
    }
    if(q.t<=0){fan(q,8,88);ring(q.x,q.y,52,'#ff4871');fx('blast');return false}
    return true
  });
  B.dangers=B.dangers.filter(z=>{
    if((z.warn-=s)>0)return true;
    if(z.kind==='ray'){
      z.a+=z.speed*s;z.t-=s;
      const d=distance(z,p);
      for(let j=0;j<z.count;j++){
        const a=turn(z.a+TAU*j/z.count,angleTo(z,p));
        if(d<z.r+4&&cos(a)>0&&abs(sin(a)*d)<8)hurt()
      }
      return z.t>0
    }
    z.x+=z.dir*z.speed*s;
    if(z.kind==='saw'&&distance(z,p)<21){
      if(p.dash>0){chargeArt(16);fx('kill');particle(z.x,z.y,honey,19,105);return false}
      hurt()
    }
    if(z.kind==='tide'&&abs(z.x-p.x)<9&&abs(z.y-p.y)>z.gap-5)hurt();
    return z.x>=17&&z.x<=623
  })
}
