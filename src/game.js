'use strict';
// Run data contains only the serializable checkpoint. All transient state
// (projectiles, motion, animations and hit timers) lives in the current room.
let B=null;
const input={keys:new Set(),pointer:null,joy:null};
const level=id=>run.items[id]||0;
function setLevel(kind){
  return Object.keys(run.items).reduce((n,k)=>n+(relics[k].kind===kind?level(k):0),0)
}
const night=()=>run.night&&!run.assist;
const healEvery=()=>level('iris')?9:12;
const distance=(a,b)=>hypot(b.x-a.x,b.y-a.y);
const angleTo=(a,b)=>atan2(b.y-a.y,b.x-a.x);
const turn=(a,b)=>atan2(sin(b-a),cos(b-a));
const dashTime=()=>2.6*(1-.25*level('rush'));
const power=()=>1+.45*level('red');
const hitScale=()=>power()*(run.assist?1.28:1);
const slow=()=>run.assist?.78:1;
const damage=()=>(6+.09*run.len)*(1+.40*level('fang')+.2*level('pierce'));
const isBoss=()=>run.room===5;
const isElite=()=>run.route==='elite';
function getSeed(salt=0){return run.seed+run.chapter*71395+run.room*4551+salt}
function runData(){
  return legacyFields({chapter:0,room:1,route:'fight',seed:floor(Math.random()*1e9),len:16,max:5,hp:5,gold:0,items:{},kills:0,food:0,loops:0,calls:[],time:0,reborn:false,assist:opt.assist})
}
function grant(id){
  if(!relics[id]||level(id)>=relics[id].limit){run.gold+=22;return}
  run.items[id]=level(id)+1;
  if(id==='heart'){run.max++;run.hp=min(run.max,run.hp+2)}
  if(id==='red'){run.max=max(1,run.max-1);run.hp=min(run.max,run.hp)}
  if(id==='feast')run.len=min(48,run.len+5);
  if(id==='luck')run.gold+=22;
  logEntry('relics',id)
}
function canTake(id){return level(id)<relics[id].limit&&(id!=='red'||run.max>2)}
function options(n,salt){
  const pool=Object.keys(relics).filter(id=>canTake(id)&&(!relics[id].day||isDawn())&&(longRoad()||run.bells||run.trials||!additions.some(q=>q[0]===id))),r=dice(getSeed(salt)),ids=[];
  if(isDawn()&&pool.some(id=>relics[id].day)){
    const fresh=pool.filter(id=>relics[id].day);
    ids.push(pool.splice(pool.indexOf(pick(r,fresh)),1)[0])
  }
  while(pool.length&&ids.length<n)ids.push(pool.splice(rnd(r,pool.length),1)[0]);
  return ids
}
function checkpoint(){
  if(!run.bells)profile.activeSlot=slotKey();
  profile[slotKey()]=JSON.parse(JSON.stringify(run));save()
}
function startBattle(){
  delete run.interlude;
  run.roomActive=true;checkpoint();
  const seed=getSeed(isElite()?3:0),r=dice(seed),boss=isBoss();
  // Four trail samples per segment. Resample at fixed spatial intervals;
  // the snake neither contracts while turning nor stretches during dashes.
  const p={x:316,y:196,a:0,trail:[],carry:0,dash:0,cd:0,guard:1,shot:.2,attacks:0,seal:0,touch:false,armor:level('shield'),bite:0,light:0};
  let tx=p.x,ty=p.y;
  for(let j=0;j<=200;j++){
    p.trail.push({x:tx,y:ty});
    const u=j*2.65,arc=44*PI;
    const a=u<arc?.72*sin(u/22):u<2*arc?(u-arc)/44:PI+.54*sin((u-2*arc)/23);
    tx-=2.65*cos(a);ty+=2.65*sin(a)
  }
  B={p,r,t:0,unstarted:true,scene:makeRoom(run.chapter,seed,boss),enemies:[],enemyShots:[],shots:[],zones:[],items:[],particles:[],texts:[],rings:[],scars:[],trails:[],moths:[],charge:0,combo:0,comboT:0,freeze:0,hurt:0,shake:0,phase:0,waves:boss?1:3+(run.room===4?1:0),next:-1,finish:0,fallen:false,elapsed:0};
  B.hazards=[];B.trapTime=5.4;B.cycle=0;
  B.sets=Object.keys(sets).filter(k=>setLevel(k)>=3);
  B.echoes=[];B.recover=B.sets.includes('心');
  initLumen();
  if(night()&&!boss&&!B.trial)B.waves++;
  for(const [x,y] of [[385,196],[246,125],[474,269],[124,222]])putFood(x,y);
  spawnWave();enterPlay()
}
function putFood(x,y){
  const a={x:x??53+B.r()*534,y:y??90+B.r()*211,type:'moon',t:B.r()*6};
  B.items.push(a);return a
}
function spawnEnemy(id,x,y,delay=.55,elite=false){
  const type=bestiary[id],boss=type.boss,p=B.p,r=B.r;
  if(x===undefined){
    for(let i=0;i<48;i++){
      x=54+r()*532;y=93+r()*204;
      if(distance({x,y},p)>125&&B.enemies.every(e=>distance({x,y},e)>59))break
    }
  }
  let hp=round(type.hp*(night()?1.36:1)*foeScale(boss)*(elite?2.3:1));
  const e={id,x,y,hp,max:hp,r:type.r*(elite?1.3:1),boss,elite,speed:type.speed*(elite?1.15:1),a:0,phase:0,spawn:delay,hit:0,slow:0,cast:0,dash:0,thorn:0,fire:0,burn:0,moth:0,cd:.6+r()*1.55,t:r()*TAU,act:'',rage:false};
  e.preview=B.unstarted;
  e.speed*=(1+min(run.chapter,3)*.16)*(night()?1.25:1);
  if(id==='umbra')shadowCoil(e);
  if(isDawn()&&boss)e.cd=.38;
  B.enemies.push(e);logEntry('foes',id);
  if(boss)B.boss=e;
  return e
}
function spawnWave(){
  const r=B.r,j=run.chapter;
  B.phase++;
  if(isBoss()){spawnEnemy(chapters[j].boss,483,191,1);return}
  if(j===0&&run.room===1&&B.phase===1){
    spawnEnemy('shade',133,130,0);spawnEnemy('eye',509,137,0);
    spawnEnemy('bat',537,260,0);spawnEnemy('shade',194,267,0);
    return
  }
  const n=B.trial?3:(isDawn()?5:3)+(longRoad()?1+floor(age()/2):j)+floor(B.phase*.65)+(isElite()?1:0);
  for(let i=0;i<n;i++){
    let id=pick(r,chapters[j].enemies);
    if(longRoad()&&B.phase===1&&i<2)id=chapters[j].enemies[i];
    spawnEnemy(id,undefined,undefined,.65+r()*.47,isElite()&&i===0)
  }
  if(B.phase>1)fx('spawn')
}
function particle(x,y,c,n=8,speed=55,size=2){
  for(let i=0;i<n&&B.particles.length<420;i++){
    const a=Math.random()*TAU,v=speed*(.18+.94*Math.random()),life=.16+Math.random()*.38;
    B.particles.push({x,y,c,vx:v*cos(a),vy:v*sin(a),life,t:life,size:size*(.35+Math.random())})
  }
}
function say(o,msg,c='#fff5c7',big=false){
  if(!opt.numbers&&!big)return;
  B.texts.push({x:o.x+Math.random()*10-5,y:o.y-12,c,msg,t:big?1.05:.62,big})
}
function ring(x,y,r,c,d=.4,poly=null){
  B.rings.push({x,y,r,c,d,t:d,poly})
}
function kick(v){if(opt.shake)B.shake=max(B.shake,v)}
function hurt(){
  const p=B.p;
  if(p.guard>0||p.dash>0||B.finish||B.fallen)return;
  p.guard=1.42;B.combo=0;
  if(B.hearth){B.hearth=false;chargeArt(60);clearShots(p,127);ring(p.x,p.y,127,'#ffb173')}
  if(B.mantle){B.mantle=false;p.frenzy=4;ring(p.x,p.y,62,'#ff9b6c')}
  if(p.armor>0){p.armor--;say(p,'格挡',honey,true);fx('ring');ring(p.x,p.y,34,honey);return}
  run.hp--;B.hurt=.42;B.freeze=.07;kick(4);
  if(B.recover){
    B.recover=false;p.light=6;clearShots(p,500);ring(p.x,p.y,270,honey,.74);
    particle(p.x,p.y,honey,26,165)
  }
  particle(p.x,p.y,'#ff526a',22,92);say(p,'−1','#ff7c82',true);fx('hurt');
  if(run.hp<=0){
    if(level('rebirth')&&!run.reborn){
      run.reborn=true;run.hp=min(3,run.max);p.guard=3;
      say(p,'第二次黎明',honey,true);explode(p,185,95,honey,true);fx('treasure');
    }else{
      B.fallen=true;B.finish=1.2;B.freeze=.14;B.enemyShots.length=0;
      particle(p.x,p.y,honey,54,144,4);fx('fall')
    }
  }
}
function wound(e,amount,c='#fff9dc'){
  if(e.hp<=0||e.spawn>0)return;
  const dmg=max(1,round(amount*hitScale()*(e.exposed>0||e.weak>0?2:1)*(e.silk>0?.1:1)));
  e.hp-=dmg;e.hit=.095;
  if(e.boss&&isDawn())silkGuard(e);
  if(e.hp>0){
    particle(e.x,e.y,c,3,46,1.7);say(e,dmg,c);fx('hit');return
  }
  run.kills++;B.combo++;B.comboT=2.6;chargeArt(4);
  const s=e.boss?4:e.elite?1.8:1;
  B.scars.push({x:e.x,y:e.y,k:s,t:14});
  if(B.scars.length>34)B.scars.shift();
  particle(e.x,e.y,'#ec3c67',round(14*s),72*s,2*s);
  particle(e.x,e.y,'#ffd96b',round(6*s),48*s);
  fx('kill');kick(e.boss?5:1.2);
  if(e.boss){B.freeze=.16;ring(e.x,e.y,160,honey,.8)}
  const gold=bestiary[e.id].gold+level('luck')+(e.elite?4:0)+(B.combo>=6?1:0);
  B.items.push({x:e.x,y:e.y,type:'gold',value:gold,t:0});
  if(e.elite||(!e.boss&&B.items.filter(a=>a.type==='moon').length<7&&B.r()<.43))putFood(e.x,e.y);
  if(!e.boss&&run.hp<run.max&&B.r()<.019)B.items.push({x:e.x,y:e.y,type:'heart',t:0})
}
function clearShots(o,r){
  for(let b of B.enemyShots)if(distance(b,o)<r&&b.t>0){b.t=0;particle(b.x,b.y,'#ff8f86',3,35)}
}
function explode(o,r,dmg,c,clear=false){
  ring(o.x,o.y,r,c);particle(o.x,o.y,c,16,r);
  for(const e of B.enemies)if(distance(o,e)<r+e.r)wound(e,dmg,c);
  if(clear)clearShots(o,r);
  kick(1.5)
}
function friendly(x,y,a,dmg,burst=false,nova=false){
  B.shots.push({x,y,a,dmg,burst,nova,t:2.2,pierce:nova?10:level('pierce')*2,hit:[]})
}
function dash(){
  if(!B||B.finish||B.p.cd>0)return;
  const p=B.p;
  const aim=steering();
  if(aim!==null)p.a=aim;
  B.unstarted=false;p.dash=.235;p.cd=dashTime();p.guard=max(.35,p.guard);p.seal=max(0,p.seal-.2);
  for(let e of B.enemies)e.dashed=false;
  if(level('foam'))B.wells.push({x:p.x,y:p.y,t:3,tick:0});
  if(level('raincoat'))for(let j=-2;j<=2;j++){
    friendly(p.x,p.y,p.a+PI+j*.38,21*level('raincoat'));
    Object.assign(B.shots.at(-1),{art:true,color:'#6cedff'})
  }
  if(level('snowlace')){
    for(const e of B.enemies)if(distance(e,p)<108)e.slow=2.5;
    explode(p,108,46*level('snowlace'),'#b6eaff')
  }
  fx('dash');ring(p.x,p.y,26,'#abf9ff',.25);kick(1.6)
}
function pointIn(p,loop){
  let inside=false;
  for(let i=0,j=loop.length-1;i<loop.length;j=i++){
    const a=loop[i],b=loop[j];
    if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)inside=!inside
  }
  return inside
}
function detectLoop(){
  const p=B.p,t=p.trail;
  if(p.seal>0)return;
  let end=0;
  for(let i=31;i<=run.len*4;i+=1)if(distance(t[i],p)<=13)end=i;
  if(!end){p.touch=false;return}
  if(p.touch&&end<40)return;
  let area=0,x=0,y=0;
  const points=t.slice(0,end+1);
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length];
    area+=a.x*b.y-a.y*b.x;x+=a.x;y+=a.y
  }
  if(abs(area)<940)return;
  const o={x:x/points.length,y:y/points.length},size=sqrt(abs(area)/(2*PI));
  const range=size+39+14*level('loop');
  p.seal=1.23*(1-.25*level('ringlet'));p.touch=true;run.loops++;
  onClosedLoop(o,points,range);
  ring(o.x,o.y,range,'#63fce1',.56,points);ring(o.x,o.y,range*.86,honey,.37);
  for(let e of B.enemies){
    const center=pointIn(e,points);
    if(center||distance(o,e)<range+e.r)wound(e,(center?102:62)*(1+level('loop')*.65)*(1+run.len*.012),'#70ffdf')
  }
  clearShots(o,range+8);
  if(B.sets.includes('环'))B.echoes.push({...o,r:range,t:.53});
  if(level('nova'))for(let j=0;j<10;j++)friendly(o.x,o.y,j*TAU/10,15*level('nova'),false,true);
  B.freeze=max(B.freeze,.048);kick(2.4);particle(o.x,o.y,'#6affdf',31,128,3);say(o,'衔 月','#83ffe2',true);fx('ring')
}
function steering(){
  const p=B.p,keys=input.keys;
  let x=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft')),
  y=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'));
  if(portrait.matches)[x,y]=[y,-x];
  if(input.pointer){x=input.pointer.x-p.x;y=input.pointer.y-p.y;if(hypot(x,y)<8)return p.a}
  else if(input.joy){x=input.joy.x;y=input.joy.y}
  if(!x&&!y)return input.heading??null;
  return atan2(y,x)
}
function moveSnake(dt){
  const p=B.p;
  const dashing=p.dash>0;
  for(const k of ['guard','shot','cd','dash','seal','bite','light','frenzy'])p[k]=max(0,p[k]-dt);
  if(dashing&&!p.dash&&level('vine')){
    for(const e of B.enemies)if(!e.boss&&distance(e,p)<87){e.root=1.35;e.dash=0}
    explode(p,87,30*level('vine'),'#b3f590')
  }
  if(dashing&&!p.dash&&B.sets.includes('影'))explode(p,70,56,'#ffa662',true);
  const want=steering(),speed=p.dash>0?429:103;
  if(want!==null){
    p.a+=clamp(turn(p.a,want),-dt*10.2,dt*10.2);
    if(!input.pointer&&!input.joy)input.heading=abs(turn(p.a,want))<.01?null:want
  }
  const lx=33,hx=607,ly=74,hy=323;
  // A glancing collision slides. A head-on collision chooses the longer wall.
  let vx=cos(p.a),vy=sin(p.a);
  if((p.x<=lx&&vx<0)||(p.x>=hx&&vx>0)){
    vx=p.x<=lx?.09:-.09;vy=abs(vy)>.17?Math.sign(vy):(p.y<198?1:-1)
  }
  if((p.y<=ly&&vy<0)||(p.y>=hy&&vy>0)){
    vy=p.y<=ly?.09:-.09;vx=abs(vx)>.17?Math.sign(vx):(p.x<320?1:-1)
  }
  if((p.x<=lx&&vx<0)||(p.x>=hx&&vx>0)){vx=-vx;vy=p.y<198?.24:-.24}
  p.a=atan2(vy,vx);
  const x=clamp(p.x+cos(p.a)*speed*dt,lx,hx),y=clamp(p.y+sin(p.a)*speed*dt,ly,hy);
  const d=hypot(x-p.x,y-p.y);
  for(let n=2.65-p.carry;n<=d;n+=2.65){
    p.trail.unshift({x:lerp(p.x,x,n/d),y:lerp(p.y,y,n/d)});p.trail.pop()
  }
  p.carry=(p.carry+d)%2.65;p.x=x;p.y=y;
  if(p.dash>0){
    if(level('shell'))for(const b of B.enemyShots)if(b.t>0&&distance(b,p)<22)p.cd=max(p.dash,p.cd-.22);
    clearShots(p,22);particle(x,y,'#62eaea',2,38,2.1);
    if(level('trail')&&(!B.trails.length||distance(p,B.trails.at(-1))>=9))B.trails.push({x,y,t:3})
  }
  detectLoop()
}
function attack(dt){
  const p=B.p;
  B.echoes=B.echoes.filter(o=>{
    if((o.t-=dt)>0)return true;
    explode(o,o.r,72,'#68f4cd',true);fx('ring');return false
  });
  if(p.shot<=0){
    let victim=null,d=p.light?355:179;
    for(const e of B.enemies)if(e.spawn<=0&&e.hp>0&&distance(e,p)<d){d=distance(e,p);victim=e}
    if(victim){
      p.attacks++;p.shot=(p.light?.345:.54)/(1+level('wind')*.32)/(p.frenzy>0?2:1);
      if(p.attacks%5===0&&B.sets.includes('刃')){
        for(let i=0;i<8;i++)friendly(p.x,p.y,TAU*i/8+B.t,12,false,true)
      }
      for(let i=0;i<=level('twins');i++){
        const a=angleTo(p,victim);
        friendly(p.x,p.y,a+(i===0?0:i===1?.27:-.27),damage()*(i?.65:1),!i&&level('fire')&&p.attacks%4===0)
      }
      fx('shoot')
    }
  }
  B.moths=[];
  for(let i=0;i<level('bird');i++){
    const a=B.t*3+i*TAU/level('bird'),o={x:p.x+cos(a)*43,y:p.y+sin(a)*43};
    B.moths.push(o);clearShots(o,11)
  }
  for(const b of B.shots){
    let d=Infinity,victim;
    for(const e of B.enemies)if(e.hp>0&&e.spawn<=0&&!b.hit.includes(e)&&distance(b,e)<d){d=distance(b,e);victim=e}
    if(victim&&!b.nova)b.a+=clamp(turn(b.a,angleTo(b,victim)),-dt*6,dt*6);
    b.x+=dt*cos(b.a)*292;b.y+=dt*sin(b.a)*292;b.t-=dt;
    if(victim&&d<victim.r+6){
      if(level('chill'))victim.slow=2;
      if(!b.nova&&!b.art)onFangHit(b,victim);
      wound(victim,b.dmg,b.color||(b.burst?'#ffb94f':'#b9fbff'));
      if(b.burst)explode(b,46,28*level('fire'),'#ff9040');
      b.hit.push(victim);if(b.pierce--<=0)b.t=0
    }
    if(b.x<0||b.x>640||b.y<25||b.y>350)b.t=0
  }
  B.shots=B.shots.filter(b=>b.t>0)
}
function collect(a){
  if(a.type==='gold'){run.gold+=a.value;fx('coin');return}
  if(a.type==='heart'){run.hp=min(run.max,run.hp+1);fx('eat');return}
  run.food++;B.p.bite=.23;B.p.light=max(B.p.light,3.8+2*level('dial'));
  onMoonEaten();
  const full=run.len>=48;
  if(!full)run.len++;else run.gold+=2;
  if(run.food%healEvery()===0&&run.hp<run.max){
    run.hp++;say(B.p,'生命 +1','#ff98ae',true)
  }else if(!B.finish){
    if(run.food===1)say(B.p,'月光 · 射速提升','#7bffde',true);
    else say(B.p,full?'金币 +2':'蛇节 +1','#7bffde')
  }
  if(level('echo')&&run.food%5===0)explode(B.p,92,level('echo')*42,'#82ffdb',true);
  if(!B.finish){particle(a.x,a.y,'#6effdc',12,68);fx('eat')}
}
function drops(dt){
  const p=B.p;
  const pending=B.items;B.items=[];
  const remaining=pending.filter(a=>{
    a.t+=dt;
    const d=distance(a,p),gold=a.type==='gold';
    if(gold||d<(a.type==='heart'?24:26)*(1+.45*level('feast')))a.pull=true;
    if(a.pull){
      if(d<14||B.finish&&B.finish<.33){collect(a);return false}
      const v=dt*(B.finish?550:gold?262:190);
      a.x+=(p.x-a.x)*v/d;a.y+=(p.y-a.y)*v/d
    }
    return true
  });
  B.items=remaining.concat(B.items);
  if(!B.finish){
    B.charge-=dt;
    if(B.charge<=0&&B.items.filter(a=>a.type==='moon').length<5){putFood();B.charge=2.05}
  }
}
function bullet(e,a,v=85,r=4){
  if(B.enemyShots.length>155)return;
  const speed=v*slow()*(night()?1.22:1);
  B.enemyShots.push({x:e.x,y:e.y,vx:cos(a)*speed,vy:sin(a)*speed,t:7,r})
}
function fan(e,n,v,offset=0){
  for(let i=0;i<n;i++)bullet(e,offset+i*TAU/n,v)
}
function zone(x,y,r,delay){
  B.zones.push({x,y,r,t:delay,d:delay})
}
function plan(e,name,d,a){
  e.act=name;e.cast=d;e.wind=d;e.a=a
}
function think(e,p,d){
  const a=angleTo(e,p),id=e.id;
  if(naturalMoves[id])return voyagePlan(e,a);
  if(e.boss){
    const rage=e.hp<e.max*.48;
    const moves=id==='warden'?['peal','ram','peal','bells']:
    id==='oracle'?['spiral','rain','ink','rain']:
    ['rays','ram','rain','spiral','eclipse','ink'];
    if(rage&&!e.rage){e.rage=true;say(e,'蚀变','#ffa092',true);kick(3);fx('spawn')}
    const move=moves[e.phase++%moves.length];
    plan(e,move,move==='ram'?.82:.7,a)
  }else if(id==='shade'){
    if(d<114)plan(e,'lunge',.36,a)
  }else if(id==='wisp'){
    if(d<51)plan(e,'burst',.78,a)
  }else if(id==='eye'||id==='knight')plan(e,'spit',.47,a);
  else if(id==='scribe')plan(e,'pool',.44,a);
  else plan(e,'ram',id==='crab'?.73:.49,a)
}
function release(e,p){
  const r=B.r,a=e.a,b=e.rage,n=b?4:0,id=e.id;
  e.cd=e.boss?(b?.65:1.09):1.45+r()*1.25;
  if(naturalMoves[id]&&e.act!=='ram')releaseVoyage(e,p);
  else if(e.act==='ram'||e.act==='lunge'){
    e.dash=e.boss?.68:e.act==='lunge'?.26:.57;e.surge=e.act==='lunge'?134:e.boss?310:226;
    fx('rush')
  }else if(e.act==='spit'){
    for(let j=id==='knight'? -1:0;j<=(id==='knight'?1:0);j++)bullet(e,a+j*.28,105+run.chapter*9);
  }else if(e.act==='burst'){
    zone(e.x,e.y,52,.08);wound(e,e.hp+1)
  }else if(e.act==='pool')zone(p.x,p.y,38,.98);
  else if(e.act==='peal'){fan(e,13+n,86,a);if(b)fan(e,11,56,a+.24)}
  else if(e.act==='bells'||e.act==='rain'){
    zone(p.x,p.y,47,.97);
    for(let i=0;i<5+n;i++)zone(60+r()*520,90+r()*209,30+r()*22,1+i*.11)
  }else if(e.act==='spiral'){
    e.volley=b?19:14;e.volleyT=0;e.spin=a;e.cd+=1.4
  }else if(e.act==='ink'){
    if(B.enemies.length<5)for(let j=0;j<(b?3:2);j++)spawnEnemy(id==='queen'?'eye':'bat');
    fan(e,12,85,a)
  }else if(e.act==='rays'){
    fan(e,18+n,76,a);fan(e,13,114,a+.18);
  }else if(e.act==='eclipse'){
    for(let i=0;i<8;i++)zone(47+i*77,p.y,42,1+i*.075);
    fan(e,16,87,a)
  }
  if(e.elite)fan(e,6,69,a);
  if(e.boss)fx('peal');
  e.act=''
}
function foes(dt){
  const p=B.p,world=B.stop>0?0:dt,s=slow()*world;
  for(const e of B.enemies){
    if(e.hp<=0)continue;
    if(e.spawn>0){e.spawn-=dt;continue}
    e.t+=world;e.cd-=s;e.hit-=dt;e.slow-=world;e.thorn-=dt;e.fire-=world;e.moth-=dt;
    if(e.exposed>0)e.exposed-=world;
    if(e.weak>0)e.weak-=world;
    if(e.root>0)e.root-=world;
    if(e.id==='umbra')slither(e,s);
    if(e.barrage>0&&(e.gap-=s)<=0){
      e.barrage--;e.gap=.19;bullet(e,angleTo(e,p),128,3.4)
    }
    let d=distance(p,e);
    if(e.volley>0&&(e.volleyT-=s)<=0){
      e.volley--;e.volleyT=.095;e.spin+=.31;
      for(let i=0;i<3;i++)bullet(e,e.spin+i*TAU/3,86,3.4)
    }
    if(e.cast>0){
      e.cast-=s;
      if(e.cast<=0)release(e,p)
    }else if(e.exposed>0||e.root>0){
      // Paused between attacks. Contact damage still uses the same hitbox.
    }else if(e.dash>0){
      e.dash-=s;
      e.x+=cos(e.a)*e.surge*s;e.y+=sin(e.a)*e.surge*s;
      if(e.id==='parasol'&&e.fire<=0){e.fire=.14;bullet(e,e.a+PI,36,3)}
      if(e.id==='pointer'&&e.dash<=0)for(let j=-2;j<=2;j++)bullet(e,e.a+PI+j*.71,114,3);
      if(e.boss&&e.rage&&e.fire<=0){e.fire=.16;bullet(e,e.a+PI/2,73);bullet(e,e.a-PI/2,73)}
    }else{
      if(e.cd<=0)think(e,p,d);
      const ranged=['eye','knight','scribe','oracle','queen','jelly','bulb','coal','kite','anvil','splotch','fox','corona','swift','aurora'].includes(e.id);
      const orbit=ranged?(d<95?2.75:d<150?1.53:.16):.26*sin(e.t*4);
      const a=angleTo(e,p)+(e.id==='umbra'?.8*sin(e.t*2.5):orbit);
      const v=e.speed*s*(e.slow>0?.6:1)*(e.rage?1.25:1);
      e.x+=v*cos(a);e.y+=v*sin(a)
    }
    for(let other of B.enemies){
      if(e===other||other.spawn>0||e.dash>0||e.boss||!world)continue;
      const q=distance(e,other),overlap=e.r+other.r+3-q;
      if(overlap>0&&q>0){e.x+=(e.x-other.x)/q*overlap*.12;e.y+=(e.y-other.y)/q*overlap*.12}
    }
    const prevX=e.x,prevY=e.y;
    e.x=clamp(e.x,24+e.r,616-e.r);e.y=clamp(e.y,65+e.r,332-e.r);
    if((prevX!==e.x||prevY!==e.y)&&e.dash>0){
      if(e.id==='cog'&&!e.bounced){
        e.bounced=true;e.dash=.58;e.a=prevX!==e.x?PI-e.a:-e.a
      }else e.dash=0;
      if(e.boss){fan(e,11,87);kick(3)}
    }
    d=distance(e,p);
    if(p.dash>0&&d<e.r+15&&!e.dashed){wound(e,42*(1+.4*level('rush')),honey);e.dashed=true;kick(1.7)}
    if(level('thorns')&&e.thorn<=0){
      for(let j=5;j<run.len*4;j+=3)if(distance(p.trail[j],e)<e.r+7){wound(e,14*level('thorns'),'#ff84af');e.thorn=.45;break}
    }
    if(e.moth<=0&&B.moths.some(m=>distance(m,e)<e.r+7)){wound(e,18,honey);e.moth=.27}
    if(e.burn>0)e.burn-=dt;
    if(e.burn<=0&&B.trails.some(a=>distance(a,e)<e.r+11)){wound(e,12*level('trail'),'#ff994b');e.burn=.32}
    if(d<e.r+6&&e.hp>0)hurt()
  }
  B.enemies=B.enemies.filter(e=>e.hp>0);
  B.enemyShots=B.enemyShots.filter(b=>{
    if(b.curve){const a=b.curve*world,vx=b.vx;b.vx=vx*cos(a)-b.vy*sin(a);b.vy=vx*sin(a)+b.vy*cos(a)}
    b.t-=world;b.x+=world*b.vx;b.y+=world*b.vy;
    if(b.t<=0||b.x<22||b.x>618||b.y<62||b.y>334)return false;
    if(distance(p,b)<b.r+5){hurt();return false}
    return true
  });
  B.zones=B.zones.filter(z=>{
    z.t-=s;
    if(z.t>0)return true;
    ring(z.x,z.y,z.r,'#ff5468',.35);particle(z.x,z.y,'#fc4560',17,97);fx('blast');
    if(distance(p,z)<z.r+3)hurt();
    return false
  })
}
// Chapter traps are always announced in world space before they fire.
function traps(dt){
  const {p}=B;
  B.trapTime-=dt*slow();
  if(B.trapTime<=0){
    const j=run.chapter;
    B.trapTime=(longRoad()?(isBoss()?6.7:7.6)-age()*.32:((isElite()||isBoss()?5.4:7.1)-.55*j))*(night()?.78:1);
    const beam=(x,y,w,h,delay=1.36)=>B.hazards.push({x,y,w,h,t:delay,d:delay});
    const h=clamp(p.y-18,65,296),v=clamp(p.x-19,24,578);
    if(isDawn())dayTrap(j);
    else if(longRoad())voyageTrap(j);
    else if(j===0){
      if(B.cycle%2===0||isBoss())beam(24,h,592,36);
      else beam(v,65,38,267)
    }else if(j===1){
      for(let i=-2;i<=2;i++){
        const x=v+112*i;
        if(x>=24&&x<=578)beam(x,65,38,267,1.24+.2*abs(i))
      }
      if(isBoss()||isElite())beam(24,h,592,36,1.72)
    }else{
      beam(24,h,592,36);beam(v,65,38,267);
      if(B.cycle%2||isBoss()){
        beam(24,h>170?h-108:h+108,592,34,1.72);
        beam(v>300?v-175:v+175,65,38,267,1.72)
      }
    }
    B.cycle++;fx('spawn')
  }
  B.hazards=B.hazards.filter(z=>{
    z.t-=dt*slow();
    if(z.t<=0){
      if(!z.fired){z.fired=true;fx('blast');kick(1.7)}
      if(p.x>=z.x-2&&p.y>=z.y-2&&p.x<=z.x+z.w+2&&p.y<=z.y+z.h+2)hurt()
    }
    return z.t>-.19
  })
}
function update(dt){
  B.elapsed+=dt;B.shake=max(0,B.shake-21*dt);B.hurt=max(0,B.hurt-dt);
  if(B.unstarted){if(steering()===null)return;B.unstarted=false}
  if(B.freeze>0){B.freeze-=dt;return}
  B.t+=dt;
  for(const a of B.particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vx*=.98;a.vy*=.98}
  for(const a of B.texts)a.y-=dt*(a.big?24:31);
  for(const k of ['particles','texts','rings','scars','trails'])B[k]=B[k].filter(a=>(a.t-=dt)>0);
  if(B.finish>0){
    B.finish-=dt;
    if(!B.fallen)drops(dt);
    if(B.finish<=0){if(B.fallen)defeat();else victory()}
    return
  }
  B.comboT-=dt;if(B.comboT<=0)B.combo=0;
  run.time+=dt;
  moveSnake(dt);tickLumen(dt);attack(dt);foes(dt);traps(B.stop>0?0:dt);
  if(B.fallen)return;
  drops(dt);
  if(B.trial){
    if(!tickTrial(dt))return;
  }
  if(B.trial||B.boss?.hp<=0||!B.enemies.length){
    if(B.phase<B.waves){
      if(B.next<0)B.next=.86;
      if((B.next-=dt)<=0){B.next=-1;spawnWave()}
    }else{
      B.finish=1.18;B.enemyShots=[];B.shots=[];B.zones=[];B.enemies=[];B.hazards=[];B.dangers=[];B.blooms=[];B.warnings=[];
      ring(B.p.x,B.p.y,160,honey,.93);fx('treasure')
    }
  }
}
