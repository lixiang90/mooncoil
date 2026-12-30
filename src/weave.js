'use strict';
const dayMoves={
  parasol:['ram'],splotch:['blot'],drum:['tap'],doll:['strings'],
  fox:['cinders'],snowfinch:['flurry'],corona:['sunrise'],pointer:['ram'],
  swift:['shower','ram','wings','crossing'],
  lion:['roar','curtain','ram','applause'],
  ursa:['stomp','iceberg','ram','chimney'],
  aurora:['watch','sew','pendulum','silhouette','wings']
};
Object.assign(naturalMoves,dayMoves);
const threadGoal=()=>B.sets.includes('织')?2:3;
function initDay(){
  Object.assign(B,{warnings:[],spools:[],coals:[],weaveTime:0,spoolTimer:3.4,needleCd:0,needles:0,hearth:!!level('coalpan')});
  if(!B.trial)addSpool(454,180)
}
function addSpool(x,y){
  if(B.spools.length>=4||B.trial?.id==='silkroad')return;
  B.spools.push({x:clamp(x,45,596),y:clamp(y,83,312)})
}
function touchesSilk(o,extra=0){
  const reach=19+26*level('silk')+extra;
  for(let i=0;i<run.len*4;i+=4)if(distance(B.p.trail[i],o)<reach)return true;
  return false
}
// Spools are shared by weaving and the bosses. A strong build can break a
// cocoon by swimming through any spool without waiting for it to unravel.
function silkGuard(e){
  const n=e.knots||0,limit=e.id==='aurora'?[.68,.34]:[.5];
  if(n>=limit.length||e.hp>e.max*limit[n])return;
  e.hp=round(e.max*limit[n]);e.knots=n+1;e.silk=4.5;
  ring(e.x,e.y,96,honey,.63);fx('peal');
  if(B.spools.length<2){
    const x=B.p.x<320?425:215;
    addSpool(x,117);addSpool(640-x,273)
  }
  dayTrap(run.chapter);
  say(e,'金 茧',honey,true)
}
function weave(o){
  const p=B.p;
  const boss=B.boss;
  if(boss?.silk>0){
    boss.silk=0;boss.weak=1.6;
    bolt(o,boss,honey,.38);ring(boss.x,boss.y,108,honey,.38);
    particle(boss.x,boss.y,ivory,42,131);say(boss,'破茧 · 双倍伤害',honey,true)
  }
  chargeArt(8+level('spindle')*18);
  particle(o.x,o.y,honey,13,64);ring(o.x,o.y,29,honey,.34);
  if(++run.thread<threadGoal()){fx('coin');return}
  run.thread=0;run.weaves++;B.weaveTime=1.22;
  p.guard=max(p.guard,.86);fx('loom');say(p,'织 光',honey,true);kick(2);
  if(level('silk'))run.hp=min(run.max,run.hp+1);
  if(level('needle'))B.needles+=12;
  if(level('brocade'))p.frenzy=max(5,p.frenzy);
  if(B.sets.includes('织'))p.armor=min(3,p.armor+1);
  for(let i=0;i<run.len*4;i+=12){
    const q=p.trail[i];clearShots(q,68);
    if(i%24===0)ring(q.x,q.y,56,'#ffe68d',.5)
  }
  for(const e of B.enemies)if(touchesSilk(e,54+e.r))wound(e,184+run.len*2,honey);
  if(boss?.id==='aurora'&&boss.hp>0)boss.weak=2.4
}
function rollLoom(dt){
  const p=B.p;
  B.weaveTime=max(0,B.weaveTime-dt);
  if((B.spoolTimer-=dt)<=0){
    B.spoolTimer=3.35;
    let x,y;for(let i=0;i<9;i++){
      x=59+B.r()*520;y=93+B.r()*205;
      if(!touchesSilk({x,y},57)&&B.spools.every(o=>distance(o,{x,y})>80))break
    }
    addSpool(x,y)
  }
  B.spools=B.spools.filter(o=>{
    if(!touchesSilk(o))return true;
    weave(o);return false
  });
  if(B.needles&&(B.needleCd-=dt)<=0){
    const q=p.trail[Math.floor((1-(B.needles-1)%12/12)*(run.len*4-1))],e=bestTarget(q);
    if(e){arrow(q,e,24*level('needle'),honey);B.needles--;B.needleCd=.063}
  }
}
function dayHazard(kind,x,y,delay,duration,params){
  if(B.warnings.length<36)B.warnings.push({kind,x,y,t:delay,d:delay,duration,...params})
}
function showers(x,n=5){
  const direction=B.r()<.5?1:-1;
  for(let i=0;i<n;i++){
    const u=x+direction*(i-floor(n/2))*85;
    if(u>28&&u<612)dayHazard('rain',u,65,.98+i*.16,.27,{w:17})
  }
}
function beat(o,delay=0,size=300,speed=118){
  dayHazard('beat',o.x,o.y,.77+delay,size/speed,{speed})
}
function winter(x,y,count=6){
  const a=B.r()*TAU;
  for(let i=0;i<count;i++){
    const u=a+i*TAU/count;
    dayHazard('frost',clamp(x+cos(u)*95,39,598),clamp(y+sin(u)*68,83,313),1.46+.35*(i%2),2.25,{r:18})
  }
  if(B.coals.length<3)B.coals.push({x:clamp(x+cos(a)*54,55,584),y:clamp(y+sin(a)*44,90,306),t:5})
}
function shutters(o,n=3,delay=1.5,offset=0){
  const a=angleTo(o,B.p)+offset;
  // Only one clock face should be counting down at a time. Room traps,
  // the boss's second beat and a cocoon can all arrive on the same turn.
  const next=B.warnings.reduce((t,z)=>z.kind==='shutter'?max(t,z.t+z.duration+1.28):t,delay);
  dayHazard('shutter',o.x,o.y,next,.29,{n,a,r:305,arc:PI/n*.43,d:min(1.28,next)})
}
function dayTrap(j){
  const p=B.p;
  switch(j){
    case 7:showers(p.x,7);break;
    case 8:beat({x:B.cycle%2?530:110,y:192},0,505,132);break;
    case 9:winter(p.x,p.y,8);break;
    case 10:shutters({x:320,y:198},B.cycle%2?4:3);break
  }
}
function dayCast(e,p){
  const {x,y,a,rage}=e;
  switch(e.act){
    case 'blot':
      for(let j=-1;j<=1;j++)curved(e,a+j*.26,97,-j*.36);
      break;
    case 'tap':beat(e,0,128,91);break;
    case 'strings':
      for(let j=0;j<3;j++){
        const q=p.trail[j*floor(run.len*1.75)];zone(q.x,q.y,26,.94+j*.26)
      }
      break;
    case 'cinders':
      for(let i=-2;i<=2;i++)bullet(e,a+i*.38,113-11*abs(i),3.4);
      break;
    case 'flurry':
      for(const j of [-1,1])curved(e,a+j*.49,122,-j*.51);
      break;
    case 'sunrise':fan(e,6,104,a);fan(e,6,64,a+.5);break;
    case 'shower':showers(p.x,rage?7:5);e.barrage=3;e.gap=.28;break;
    case 'wings':
      for(let j of [-1,1])for(let i=0;i<8;i++)curved(e,a+j*(.32+i*.33),76+i*7,j*.68);
      break;
    case 'crossing':
      for(let i=-3;i<=3;i++)zone(clamp(p.x+i*57,35,600),clamp(p.y+i*27,72,320),28,1.07+abs(i)*.15);
      if(rage)fan(e,11,87);
      break;
    case 'roar':
      beat(e,0,350);beat(e,1.11,350);
      if(rage)beat(e,2.18,350);
      e.cd=2.62;break;
    case 'curtain':
      for(let j=0;j<8;j++){
        const u=x+(j-4)*69;
        if(u>=30&&u<=610)zone(u,clamp(p.y+sin(j*2.2)*35,87,308),34,.87+.11*j)
      }
      break;
    case 'applause':
      fan(e,15,87,a);fan(e,15,128,a+.22);
      if(B.enemies.length<2)spawnEnemy('doll');
      break;
    case 'stomp':
      for(let j=0;j<3;j++)zone(clamp(p.x+cos(p.a)*65*j,62,576),clamp(p.y+sin(p.a)*65*j,109,289),46,.94+.32*j);
      e.exposed=3.4; e.cd=3.5;break;
    case 'iceberg':
      winter(p.x,p.y,rage?10:7);fan(e,11,82,a+.12);break;
    case 'chimney':
      for(let i=0;i<18;i++)curved(e,a+i*TAU/18,89,i%2?.89:-.89);
      if(rage&&B.enemies.length<3)spawnEnemy('fox');
      break;
    case 'watch':
      shutters(e,4,1.56);shutters(e,4,2.86,PI/4);e.cd=2.72;break;
    case 'sew':
      for(let i=0;i<13;i++){
        const u=53+i*44;
        zone(u,198+sin(i*.72+B.t)*76,29,1+i*.1)
      }
      addSpool(320,198);break;
    case 'pendulum':
      for(let j=0;j<22;j++)curved(e,a+TAU*j/22,89+(j%2)*29,j%2?.55:-.55);
      if(rage)beat(e,.47,411,141);
      break;
    case 'silhouette':
      for(let i=0;i<6;i++){
        const q=p.trail[floor(i*.74*run.len)];zone(q.x,q.y,37,1.15+.1*i)
      }
      if(B.enemies.length<3)spawnEnemy('pointer');
      break
  }
}
function tickDay(dt){
  if(B.boss?.silk>0)B.boss.silk=max(0,B.boss.silk-dt);
  rollLoom(dt);
  const p=B.p,s=B.stop>0?0:dt*slow();
  B.coals=B.coals.filter(o=>{
    if(distance(o,p)<22){
      B.warnings=B.warnings.filter(z=>z.kind!=='frost'||distance(z,o)>186);
      ring(o.x,o.y,186,'#ffcf76');chargeArt(15);fx('eat');return false
    }
    return (o.t-=s)>0
  });
  B.warnings=B.warnings.filter(z=>{
    z.t-=s;
    if(z.t>0)return true;
    if(z.t<=-z.duration)return false;
    if(!z.fired){z.fired=true;fx(z.kind==='beat'?'peal':'rush')}
    const d=distance(z,p);
    if(z.kind==='rain'&&abs(z.x-p.x)<z.w+3)hurt();
    if(z.kind==='beat'&&abs(d+z.t*z.speed)<8)hurt();
    if(z.kind==='frost'&&d<z.r+4)hurt();
    if(z.kind==='shutter'&&d<z.r&&d>26){
      const u=(angleTo(z,p)-z.a)*z.n;
      if(abs(atan2(sin(u),cos(u)))<z.arc*z.n)hurt()
    }
    return true
  })
}
