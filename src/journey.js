'use strict';
function chooseArt(){
  const back=run.bells?bellsMenu:()=>story(isDawn()?24:10);
  modal('arts','choice keep',()=>heading('引路蛾的赠礼','选择一门星术')+
    '<p class="desc">吞食、合围和击杀积攒星辉。蓄满后按 E 或点按图标施展。同时获得一件遗物。</p><div class="cards">'+
    Object.entries(arts).map(([id,a])=>card(id,a.name,a.desc,a.hint,'赠 · '+(canTake(a.gift)?relics[a.gift].name:'22 枚金币'),()=>{
      run.skill=id;logEntry('awakened',id);grant(a.gift);fx('treasure');if(run.bells)bossIntro();else startBattle()
    })).join('')+'</div>'+actionsRow(button('查看遗物','book',()=>showGifts()),button(run.bells?'返回连战':'回看剧情','back',back)),back)
}
function showGifts(){
  modal('gifts','choice keep',()=>heading('星术赠礼','引路蛾的行囊')+
    '<div class="cards">'+Object.values(arts).map(a=>{
      const q=relics[a.gift];return card(q.id,q.name,q.desc,a.name,'返回星术',chooseArt)
    }).join('')+'</div>'+button('返回','back',chooseArt),chooseArt)
}
function visit(){
  const [title,line,reply,id1,id2]=wayfarer(),fee=16+age()*5;
  function exchange(id,life){
    if(life)run.hp--;else run.gold-=fee;
    if(id)grant(id);else if(life)run.gold+=28;else run.hp=min(run.max,run.hp+2);
    fx('treasure');run.shrine++;
    modal('bought','promptBox',()=>heading(title,id?relics[id].name:life?'一小袋金币':'一碗热汤')+
      medal(id||(life?'gold':'hp'))+'<p class="desc">'+reply+'</p>'+readout()+button('继续前行','next',bossIntro))
  }
  function deal(id,life){
    const q=canTake(id)?relics[id]:null,ok=life?run.hp>1:run.gold>=fee&&(q||run.hp<run.max);
    return card(q?id:life?'gold':'hp',q?q.name:life?'一小袋金币':'一碗热汤',q?q.desc:life?'获得 28 枚金币。':'回复 2 颗心。',life?'一段回忆':'一份盘缠',
      ok?life?'付出 1 颗心':'付出 '+fee+' 金币':life?'生命不足':run.gold<fee?'需要 '+fee+' 金币':'生命已满',ok?()=>exchange(q?.id,life):null)
  }
  modal('visit','choice',()=>heading('旅途奇遇',title)+'<p class="desc topline">'+line+'</p><div class="cards">'+deal(id1,false)+deal(id2,true)+'</div>'+readout()+button('道别','next',bossIntro))
}
function storyLines(id,reading){
  const lines=lore[id].lines.slice();
  if(reading||!run)return lines;
  const [a,b,c,d]=run.course;
  if(id===10&&!run.voyage)lines[0]=run.calls[2]?'你顺着补好的红围巾爬上阿遥肩头。她托着月亮，低头看见井水里有个孩子在招手。':'钟舌被红线牢牢缝住了。寂静里，你们听见船底轻轻擦过井壁的声音。';
  if(id===12)lines[0]=(a?'借着船头那一点光，':'趁着万家渔火亮起，')+lines[0];
  if(id===14)lines[0]=(b?'那朵白花落在鹿角间的一条木凳上。':'花雨过后，鹿角间露出一条木凳。')+'阿遥坐了一会儿，眼泪大颗大颗掉在凳脚边。';
  if(id===17)lines[0]=(c?'怀表又走过三分钟。':'沿着那排新点亮的路灯，你们找到了月台。')+lines[0];
  if(id===18)lines[2]=(d?'检票钳在阿灯和朔的名字旁打了两颗小星星。':'第四张票长得像一条河。每念到一个名字，车上就亮起一盏灯。')+'车窗映出几种可能的明天。阿灯报站：“下一站，钟楼！”';
  const [roof,song,ember,cord]=run.homeward;
  if(id===24&&!run.dawn){
    const clue=run.calls.length?(run.calls[1]?'阿遥摸摸那张小手牵蛇尾的画。':'当初留下的名单在阿遥怀里微微发热。'):'朔第一次跟你并排靠在窗边。';
    lines[0]=clue+(c?'那只怀表刚好走完三分钟，夜车就停在井口。':'城里的路灯照着回家的铁轨。夜车停在井口。')
  }
  if(id===26)lines[0]=(roof?'红伞下，':'屋檐下，')+lines[0];
  if(id===27&&run.calls.length){
    lines[1]=(run.calls[0]?'一只小鸟飞回你的角上。那心跳，你在庭院里听过。':'你吐出庭院里吞下的钥匙，打开了鸟笼。小鸟一头钻进你怀里。')+'卖鸟的小孩说：“我替你送过好几次信。她每次都说，等我演完这一场。”'
  }
  if(id===28)lines[0]=(song?'歌声落下，':'散场锣的余音里，')+lines[0];
  if(id===29&&run.course.length){
    lines[0]=(b?'阿灯从白花里抖落一粒糖霜。':'一片沾着春雨的花瓣，落在糖饼摊上。')+'摊主转身找钱，整条街就静止了。炉火烫得阿灯直吸气。“咦，我又知道烫了。”'
  }
  if(id===30)lines[0]=(ember?'朔嘴角还沾着一粒糖。':'每家每户都打开了窗。')+lines[0];
  if(id===32)lines[0]=(cord?'顺着你心跳的节拍，':'在满城的呼唤里，')+lines[0];
  if(id===33)lines[1]='那天早晨很吵。阿灯的糖饼摊开了张，朔帮他收钱。'+(roof?'阿遥撑着补好的红伞，在巷口等你。':'你钻回修好的屋檐下，阿遥正替你把围巾晒在太阳里。');
  if(id===34)lines[0]=(ember?'朔把剩下的半块糖饼推给阿灯。':'从街坊们借来的第一勺火，点着了家里的炉子。')+'你把月亮轻轻放进炉膛。锅里咕嘟一声，冒出一颗迟到的汤圆。';
  if(id===36&&run.course.length)lines[1]=(a?'那一盏船灯，挂在了新年第一班车的车头。':'港口亮起万盏渔火，为新年的第一班车送行。')+'火车在糖饼摊门口破例停了三分钟。阿灯坐在车厢里，第一次做了乘客。';
  return lines
}
function settleEnd(id){
  profile[slotKey()]=null;profile.clears++;profile.best=max(profile.best,5*run.chapter+5);
  profile.total+=run.kills;profile.record=max(profile.record,run.marks);save();
  fx('treasure');story(id)
}
const secrets={
  9:'回应城邦，也守护回忆。在一局里完成 3 次衔月。',
  21:'远航时既为众人也为故人作过选择，成功通过至少 1 次远航试炼。',
  22:'同一局里，收集 2 枚远航星印，至少发动 7 次衔月。'
};
Object.assign(secrets,{
  7:'通过第三章，在井底看见旧梦。',8:'通过第三章，在井底看见旧梦。',
  19:'通过第七章，在车窗里看见旧梦。',20:'通过第七章，在车窗里看见旧梦。',
  33:'到达第十一章的曦光钟楼。',34:'到达第十一章的曦光钟楼。',
  35:'第三部里既为众人、也为故人作过选择，并完成 2 次织光。',
  36:'一局里获得 2 枚星印，完成 4 次织光和 8 次衔月。'
});
function codex(tab=0,focus=0){
  const lists=[Object.keys(relics),Object.keys(bestiary),lore.map((_,i)=>i),Object.keys(arts)];
  const seen=[profile.relics,profile.foes,profile.history,Array.from(new Set(['wave',...profile.awakened]))];
  const keys=lists[tab],open=k=>seen[tab].includes(k),size=20,start=floor(focus/size)*size;
  const page=keys.slice(start,start+size),pages=Math.ceil(keys.length/size);
  function view(k){
    const section=$('.pageText'),obj=[relics,bestiary,lore,arts][tab][k];
    const hint=tab===0?'在旅途中拾取这件遗物。':tab===1?'在地牢中与它相遇。':tab===3?'登上纸船，选择这门星术。':secrets[k]||(k===23?'通过第三章后，在标题页挑战七钟连战。':k>=24?'沿着归途的金线前进。':k<7?'在井下寻找散落的记忆。':'登上纸船，沿星河前行。');
    section.innerHTML=medal(open(k)?tab===2?obj.icon:k:'lock')+'<h3>'+(open(k)?obj.name:'尚未发现')+'</h3><p class="desc">'+
      (open(k)?tab===2?obj.tag+'　·　确认重读':obj.desc:hint)+'</p>'
  }
  const move=d=>codex(tab,((start/size+pages+d)%pages)*size);
  modal('codex','pages',()=>heading('井底的收藏','回响图鉴')+
   '<div class="tabs">'+['遗物','异兽','手记','星术'].map((s,i)=>'<button class="tab '+(tab===i?'active':'')+'" '+action(()=>codex(i))+'>'+s+'　'+
   seen[i].length+' / '+lists[i].length+'</button>').join('')+'</div>'+
   '<div class="archive rowc"><div class="gallery">'+page.map((k,i)=>'<button class="entry" aria-label="条目 '+(start+i+1)+'" '+action(()=>{
     if(tab===2&&open(k))story(k,true,()=>codex(tab,start+i));else view(k)
   })+'>'+icon(open(k)?tab===2?lore[k].icon:k:'lock')+'</button>').join('')+'</div><div class="pageText col"></div></div>'+
   '<div class="pager rowc">'+(pages>1?iconButton('left','上一页',()=>move(-1))+(start/size+1)+' / '+pages+iconButton('right','下一页',()=>move(1)):'')+
   '<span>旧梦 '+profile.history.filter(i=>echoes.includes(i)).length+' / 7　 ·　 终局 '+profile.history.filter(i=>endingIds.includes(i)).length+' / 4</span></div>'+
   '<div class="exit">'+iconButton('close','返回标题',title)+'</div>',title,5,focus-start+4);
  view(keys[focus]);
  items.slice(4,4+page.length).forEach((el,i)=>el.addEventListener('pointerenter',()=>view(page[i])));
  customKey=k=>{
    if(k==='KeyQ'||k==='KeyE'){codex((tab+(k==='KeyE'?1:3))%4);return true}
    if(k==='PageDown'||k==='PageUp'){move(k==='PageDown'?1:-1);return true}
    if(moveKeys.includes(k)){
      let i=selected;
      if(k==='KeyD'||k==='ArrowRight')i++;
      if(k==='KeyA'||k==='ArrowLeft')i--;
      if(k==='KeyW'||k==='ArrowUp')i=i<4?items.length-1:i<9?tab:i-5;
      if(k==='KeyS'||k==='ArrowDown')i=i<4?4:i===items.length-1?tab:min(items.length-1,i+5);
      select(i);if(page[selected-4]!==undefined)view(page[selected-4]);
      return true
    }
  }
}
// The belfry is an independent checkpoint and has its own best times.
const encoreBiome=i=>[3,4,5,6,3,4,5][i];
const bellRank=()=>run.assist||run.coached?'轻松':night()?'长夜':'普通';
const bellTime=t=>mmss(t)+'.'+floor(t*10)%10;
function bellsMenu(){
  resetUI();run=runData();run.bells=true;run.room=5;run.route='boss';
  function start(){
    run.len=25;run.gold=15;run.coached=run.assist;
    for(const id of ['heart','shield','wind','fang','rush','loop'])grant(id);
    chooseArt()
  }
  const a=profile.gauntlet;
  function draw(sel=0){
    const label=bellRank(),best=profile.records[label];
    modal('belfry','belfry',()=>heading('钟楼顶层　·　首领挑战','七钟连战')+
      '<div class="rowc seals">'+chapters.slice(0,7).map((ch,i)=>'<div class="'+(i<(a?.chapter||0)?'rung':'')+'">'+medal(ch.boss)+chapterMark[i]+'</div>').join('')+'</div>'+
      '<p class="desc">连续迎战七位首领。首领生命减半后，还会出现另一章的机关。<br>每次获胜可选一件遗物，进入下一战前回复 1 颗心。</p>'+
      '<p class="bellStats">通关 '+profile.bells+' 次　 ·　 '+label+'最佳 <b>'+(best?bellTime(best):'—')+'</b></p>'+
      (a?'<p class="desc">第 '+(a.chapter+1)+' 钟　·　'+chapters[a.chapter].name+'　·　'+arts[a.skill].name+'　·　'+bellTime(a.time)+'</p><br>'+
        actionsRow(button('继续连战','resume',()=>{run=legacyFields(JSON.parse(JSON.stringify(a)));startBattle()}),
        button('重新挑战','retry',()=>ask('放弃连战进度？','只清除本次连战的进度。剧情存档和最佳纪录会保留。',()=>{profile.gauntlet=null;save();bellsMenu()},bellsMenu,'确定')),button('返回','back',title)):
        actionsRow(button('选择星术','sword',start),button(label+'模式','retry',()=>{
          if(run.assist)run.assist=false;
          else if(!run.night)run.night=true;
          else{run.night=false;run.assist=true}
          draw(1)
        }),button('返回','back',title))),title,1,sel)
  }
  draw()
}
function finishBells(win){
  profile.gauntlet=null;profile.total+=run.kills;
  if(win){
    const key=bellRank();
    profile.bells++;
    profile.records[key]=min(run.time,profile.records[key]||Infinity);
    save();fx('treasure');story(23)
  }else{save();bellResult(false)}
}
function bellResult(win){
  const key=bellRank(),time=profile.records[key];
  modal('bellResult','results',()=>heading(key+'模式　·　七钟连战',win?'群钟齐鸣':'余音未歇')+
    '<p class="desc">敲响 '+(win?7:run.chapter)+' / 7　 ·　 星术 '+arts[run.skill].name+'　 ·　 衔月 '+run.loops+' 次</p>'+
    '<p class="bellStats">本次 <b>'+bellTime(run.time)+'</b>　 ·　 最佳 <b>'+(time?bellTime(time):'—')+'</b></p>'+
    '<div class="bag">'+Object.keys(run.items).map(id=>icon(id)).join('')+'</div>'+
    actionsRow(button('再战七钟','retry',bellsMenu),button('返回标题','home',title)),title);
  choiceTime=performance.now()+400
}
