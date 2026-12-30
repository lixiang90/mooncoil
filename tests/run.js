// Exercise real update ticks up to the results screen. Only rendering and
// menu delays are skipped. Movement and damage are not modified.
({seed, strategy, assist=false, elite=false,gear=0,ending=2,voyage=false,dawn=false,carry=false,skill=0,trials=false,visitors=false,nightMode=false,bells=false})=>{
  opt.mute=true;
  profile.pending=null;
  run=runData();run.assist=assist;run.seed=seed;
  if(gear) grant(keepsakes[gear-1][3])
  let prior=0,trace=[],hist=[],die=[],arr=[];
  const initialRender=drawRoom;
  drawRoom=()=>{};
  run.night=nightMode;
  if(bells){
    bellsMenu();run.seed=seed;run.assist=assist;run.night=nightMode;actions[0]()
  }else if(voyage||dawn){profile.unlocked=dawn?2:1;startAt(dawn?2:1)}else startBattle();
  let step=0;
  while(mode!=='results' && mode!=='bellResult' && step++<420){
    hist.push(mode)
    if(mode==='play'){
      let wave=0,room=run.chapter*5+run.room;
      B.unstarted=false;
      const hp=run.hp;
      for(let i=0;i<120*150&&mode==='play';i++){
        if(strategy==='spin')input.heading=B.t*4.4;
        if(strategy==='steer'&&i%10===0){
          const p=B.p;
          let target=null,dist=800;
          for(const f of B.items){
            const d=distance(p,f);
            if(f.type!=='gold'&&d<dist){dist=d;target=f}
          }
          if(!target)target={x:320+cos(B.t)*132,y:188+sin(B.t)*105}
          if(voyage||dawn||carry||bells){
            if(isDawn()&&!B.trial)for(const f of B.spools)if(distance(p,f)<dist+75){dist=distance(p,f);target=f}
            if(B.energy>=100&&B.enemies.some(e=>!e.spawn||e.spawn<0))castArt();
            const q=B.trial;
            if(q?.id==='seal'){
              if(distance(q,p)<45||q.spin&&distance(q,p)<70){q.spin=true;target={x:q.x+23*cos(B.t*4.4),y:q.y+23*sin(B.t*4.4)}}
              else{target=q;q.spin=false}
            }else if(q&&q.id!=='harvest')target=q
          }
          input.pointer=target;
          if(B.trial?.id==='break'&&distance(p,B.trial)<95)dash();
          if(!(B.trial&&B.trial.id!=='harvest')&&(B.enemies.some(e=>e.hp>0&&distance(p,e)<e.r+26)||B.enemyShots.some(e=>distance(p,e)<22)))dash()
        }
        if(strategy==='patrol'&&i%10===0)input.pointer={x:320+cos(B.t*.65)*233,y:188+sin(B.t*.65)*86};
        update(1/120);
        if(!isFinite(B.p.x)||!isFinite(B.p.y)||B.p.x<32||B.p.x>608||B.p.y<72||B.p.y>324)throw new Error('boundary');
      }
      arr.push({r:room,time:Math.round(run.time-prior),life:hp+'->'+run.hp,len:run.len,loops:run.loops});prior=run.time;
      if(mode==='play')throw new Error('stalled fight '+B.phase+' '+B.enemies.length);
      continue
    }
    let choice=0;
    if(mode==='gift'){
      let q=options(isBoss()||isElite()||B.trial?.won?4:3,371);
      if(strategy!=='idle'){
       let id=['twins','wind','thorns','shield','heart','fire','fang','bird','red','rush','echo','nova','trail','pierce','loop','chill','feast','rebirth','luck','comet','mirror','pearl','ringlet','tuning','chart','mantle'].find(i=>q.includes(i));
       choice=Math.max(0,q.indexOf(id))
      }
    }
    if(mode==='routes'&&elite)choice=1;
    if(mode==='event'&&run.chapter===2)choice=1;
    if(mode==='routes'&&longRoad()&&((trials&&run.room===1)||(visitors&&run.room===3)))choice=2;
    if(mode==='event'&&longRoad())choice=run.chapter%2;
    if(mode==='shop')choice=selected;
    if(mode==='arts')choice=skill;
    if(mode==='sunrise')choice=Math.min(ending,items.length-1);
    actions[items[choice].dataset.id]();
  }
  drawRoom=initialRender;
  return {weaves:run.weaves,homeward:run.homeward,marks:run.marks,visits:run.shrine,course:run.course,casts:run.casts,mode,step,strategy,seed,elite,assist,events:run.calls,len:run.len,k:run.kills,items:run.items,finished:run.hp>0,last:run.chapter*5+run.room,ending:pageID,loops:run.loops,seconds:Math.round(run.time),arr,hist}
}
