'use strict';
// Entry point and active checkpoint are separate. A journey started at
// the well still occupies the well's slot when it reaches the clock tower.
function recentVolume(){
  const i=volumes.findIndex(v=>v.slot===profile.activeSlot&&profile[v.slot]);
  return i>=0?i:volumes.findIndex(v=>profile[v.slot])
}
function canChallenge(){return unlockedVolume()>0||profile.clears>0}
function volumeSelect(focus=unlockedVolume()){
  resetUI();
  const top=unlockedVolume();
  modal('volumes','books',()=>heading('衔月之蛇　·　十一章','篇章选择')+
    '<div class="bookshelf">'+volumes.map((v,i)=>{
      const a=profile[v.slot],ok=i<=top;
      const note=!ok?'通过第'+(i===1?'三':'七')+'章后解锁':a?'继续 · '+chapters[a.chapter].name+' · 第 '+a.room+' 室':'从第'+['一','四','八'][i]+'章开始';
      return '<button class="bookCover" style="--color:'+v.tone+'" '+(ok?action(()=>newRun(i,true)):'disabled')+'>'+
       '<div class="bookPicture"><img class="land" alt="" src="'+volumeArt(i)+'">'+(ok?'':icon('lock'))+'</div>'+
       '<small>第'+['一','二','三'][i]+'部　·　'+v.range+'</small><strong>'+v.title+'</strong><span>'+v.desc+'</span><footer>'+note+'</footer></button>'
    }).join('')+'</div><p class="desc">主线自动进入下一部，保留本局成长。每个起点各有一个存档。</p><br>'+
    button('返回标题','back',title),title,1,Math.min(focus,top))
}
function newRun(i=0,fromShelf=false){
  if(i>unlockedVolume()||!volumes[i])return volumeSelect();
  const v=volumes[i],a=profile[v.slot],back=fromShelf?()=>volumeSelect(i):title;
  if(a){
    const resume=()=>{
      run=legacyFields(JSON.parse(JSON.stringify(a)));
      if(run.interlude)return crossing(run.interlude);
      startBattle()
    };
    const again=()=>newRun(i,fromShelf);
    modal('save','promptBox',()=>heading(v.title+' 起程 · 第 '+(a.chapter+1)+' 章',chapters[a.chapter].name)+
      '<p class="desc">'+(a.interlude?'剧情存档':'第 '+a.room+' 室')+'　·　'+a.len+' 节　·　'+a.kills+' 击破　·　'+mmss(a.time)+'</p>'+
      actionsRow(button(a.interlude?'继续剧情':'回到房间','resume',resume),
        button('重新开始','retry',()=>ask('从「'+v.title+'」重新开始？','仅清除这一趟旅途的进度。其他起点的存档、已解锁的篇章和图鉴都会保留。',()=>{
          profile[v.slot]=null;save();again()
        },again,'重新开始')))+
      '<div class="exit">'+iconButton('close','返回',back)+'</div>',back);
    return
  }
  resetUI();run=runData();
  if(i)return depart(i);
  if(profile.deaths+profile.clears>0||canChallenge())selectKeepsake();else story(0)
}
function depart(i){
  const v=volumes[i];
  modal('depart','atlas',()=>heading(v.range+' · 独立起点',v.title)+
    '<div class="mapframe"><img alt="航线图" src="'+(i===1?starMap():cityMap())+'"><div>'+
    chapters.slice(v.start,v.start+4).map((c,n)=>'<span style="color:'+c.color+'">'+chapterMark[v.start+n]+' '+c.name+'</span>').join('')+'</div></div>'+
    '<p class="desc">'+(i===1?'带着 26 节蛇身、6 件遗物和 24 金币登船。':'带着 36 节蛇身、14 件遗物和 45 金币下车。')+'<br>开局可选择星术，其他起点的存档会保留。</p><br>'+
    actionsRow(button(i===1?'登上纸船':'走出车站',i===1?'voyage':'map',()=>startAt(i)),
      button(run.night?'长夜模式':opt.assist?'轻松模式':'普通模式','sword',()=>{
        run.night=!run.night;run.assist=!run.night&&opt.assist;depart(i);select(1,false)
      }),button('玩法说明','help',()=>guide(()=>depart(i))),button('返回','back',()=>volumeSelect(i))),()=>volumeSelect(i))
}
function startAt(i){
  if(i<1||i>unlockedVolume())return volumeSelect();
  run.voyage=i===1;run.dawn=i===2;run.chapter=volumes[i].start;
  run.len=i===1?26:36;run.gold=i===1?24:45;
  const gear=['heart','shield','fang','wind','loop','rush'];
  if(i===2)gear.push('heart','wind','fang','twins','thorns','echo','bird','spindle');
  for(const id of gear)grant(id);
  story(i===1?10:24)
}
// Store an interlude before opening its first page. Reloading cannot
// re-award a boss's drops or stack healing by viewing the same page.
function crossing(id){
  run.interlude=id;run.roomActive=false;checkpoint();story(id)
}
function endChapter(){
  const j=run.chapter;
  if(j===10)return crossing(32);
  archiveVisions(j);
  run.chapter++;run.room=1;run.route='fight';run.hp=min(run.max,run.hp+2);
  profile.unlocked=max(unlockedVolume(),volumeOf(run.chapter));
  crossing(bossStories[j])
}
function dawnChoice(){
  const mixed=run.homeward.includes(0)&&run.homeward.includes(1);
  const reply=mixed&&run.weaves>=2,reunion=run.marks>=2&&run.weaves>=4&&run.loops>=8;
  modal('sunrise','choice keep',()=>heading('星印 '+run.marks+' 枚　·　织光 '+run.weaves+' 次　·　衔月 '+run.loops+' 次','钟声响起之前')+
    '<p class="desc">'+['屋檐','散场锣','万家炉火','钟绳'].map((s,i)=>run.homeward[i]?['红伞','最后一句','糖饼','红线'][i]:s).join('　·　')+'</p><div class="cards">'+
    card('sunray','敲响晨钟','让全城人听到第一声早安，推开窗户，各自去过新的一天。','晨市','轻敲铜钟',()=>settleEnd(33))+
    card('coalpan','回家吃饭','把月亮放进炉火，和大家吃一顿一直没能吃上的年夜饭。','团圆','摆好碗筷',()=>settleEnd(34))+
    card(reply?'spindle':'lock',reply?'给昨天的信':'空白的信封',reply?'把你的回答寄给一年前那个抱着小蛇、在井前徘徊的女孩。':secrets[35],'时间的线',reply?'投下回信':'未解锁',reply?()=>settleEnd(35):null)+
    card(reunion?'brocade':'lock',reunion?'明年也来':'未缝好的约定',reunion?'请两只蛾子把昨天和明天缝在一起。空出来的地方，留给今天。':secrets[36],'双蛇织光',reunion?'许下约定':'未解锁',reunion?()=>settleEnd(36):null)+'</div>')
}
