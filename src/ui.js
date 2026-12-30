'use strict';
const ui=$('#ui'),system=$('#system'),scene=$('#scene'),field=$('#field'),hud=$('#hud'),touch=$('#touch');
const paths={
  volume:'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16M19 5Q26 12 19 19',
  mute:'M3 9H7L12 5V19L7 15H3Z M16 10L21 15M21 10L16 15',
  full:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',
  small:'M4 9H9V4M15 4V9H20M20 15H15V20M9 20V15H4',
  gear:'M10 2H14L15 5L17 6L20 5L22 9L19.5 11V13L22 15L20 19L17 18L15 19L14 22H10L9 19L7 18L4 19L2 15L4.5 13V11L2 9L4 5L7 6L9 5ZM16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12Z',
  book:'M2 5Q6 3 12 6Q18 3 22 5V20Q17 18 12 21Q7 18 2 20ZM12 6V21M5 8L9 9M5 12L9 13M16 8V13L17.5 12L19 13V7',
  sword:'M4 20L9 15M5 12L12 19M8 13L17 4L21 3L20 7L11 16M3 19L5 21',
  resume:'M6 4L20 12L6 20Z',
  pause:'M6 5H9V19H6ZM15 5H18V19H15Z',
  back:'M20 12H4L11 5M4 12L11 19',
  next:'M4 12H20L13 5M20 12L13 19',
  close:'M5 5L19 19M19 5L5 19',
  left:'M15 5L8 12L15 19',right:'M9 5L16 12L9 19',
  home:'M2 11L12 3L22 11M5 9V21H10V14H14V21H19V9',
  retry:'M4 5V10H9M4 10A8 8 0 1 1 5 17',
  voyage:'M2 16L6 21H18L22 16ZM11 2L3 13H11ZM14 5L20 13H14Z',
  map:'M3 6L9 3L15 6L21 3V18L15 21L9 18L3 21ZM9 3V18M15 6V21',
  dash:'M3 6L10 12L3 18M12 6L19 12L12 18',
  help:'M8 9A4 4 0 1 1 14 12Q12 13 12 15M12 18V19M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12'
};
function ico(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'}
const homeArt=moonScene(),logo=wordmark();
let mode='home',selected=0,items=[],actions=[],onBack=null,navCols=1,customKey=null,toastTime=0,choiceTime=0;
let time=0,lastFrame=0,homeTime=-5,run=null;
function announce(s){
  const el=$('#notice');el.textContent=s;el.classList.add('show');
  clearTimeout(toastTime);toastTime=setTimeout(()=>el.classList.remove('show'),2100)
}
function action(fn){actions.push(fn);return 'data-id="'+(actions.length-1)+'"'}
function button(s,icon,fn,cl=''){
  return '<button class="btn '+cl+'" '+action(fn)+'><i></i><i></i>'+(icon?ico(icon):'')+'<span>'+s+'</span></button>'
}
function iconButton(icon,label,fn){return '<button title="'+label+'" aria-label="'+label+'" class="ico" '+action(fn)+'>'+ico(icon)+'</button>'}
function select(k,sound=true){
  if(!items.length)return;
  if(items[selected])items[selected].classList.remove('sel');
  k=(k%items.length+items.length)%items.length;
  if(sound&&selected!==k)fx('hover');
  selected=k;items[selected].classList.add('sel');
  if(items[selected].dataset.relic)previewSet(items[selected].dataset.relic);
}
function activate(el){
  if(!el||el.disabled||performance.now()<choiceTime)return;
  const fn=actions[+el.dataset.id];if(fn){unlock();fx('click');fn()}
}
function sys(){
  system.replaceChildren();
  function topIcon(name,label,fn){
    const b=document.createElement('button');b.className='ico';b.innerHTML=ico(name);
    b.setAttribute('aria-label',label);b.title=label;
    b.onclick=()=>{unlock();fn();b.blur()};system.append(b)
  }
  if(mode==='play'){topIcon('pause','暂停  Esc',pause);return}
  topIcon(opt.mute?'mute':'volume',opt.mute?'开启声音  M':'静音  M',toggleMute);
  topIcon(document.fullscreenElement?'small':'full','切换全屏  F',toggleFull);
}
function toggleMute(){opt.mute=!opt.mute;save();fx('click');if(mode==='settings')settings(run?.roomActive?pause:title,selected);else sys()}
async function toggleFull(){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{announce('当前浏览器不支持全屏')}
}
document.addEventListener('fullscreenchange',sys);
function show(name,html,back=null,cols=1,sel=0){
  mode=name;onBack=back;customKey=null;navCols=cols;actions=[];choiceTime=0;
  touch.hidden=name!=='play';
  const arena=!!run?.roomActive&&name!=='story';
  field.hidden=hud.hidden=!arena;scene.classList.toggle('dim',arena);
  ui.innerHTML=html();items=Array.from(ui.querySelectorAll('[data-id]:not(:disabled)'));
  selected=0;select(sel,false);
  sys();homeTime=-5
}
function title(){
  run=null;B=null;
  show('home',()=>'<div class="title"><div class="logo"><h1 aria-label="衔月之蛇"><img alt="" src="'+logo+'"><span>MOONCOIL</span></h1></div><nav class="menu">'+
  button(profile.pending?'继续旅途':'开始游戏',profile.pending?'resume':'sword',newRun)+button(profile.voyage?'继续远航':'星海远航','voyage',newVoyage,'sea')+button('回响图鉴','book',()=>codex())+button('游戏设置','gear',()=>settings(title))+
  '</nav>'+(profile.clears?button(profile.gauntlet?'继续连战':'七钟连战','sword',bellsMenu,'bells'):'')+'</div><div class="hints"><span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 确认</span><span><kbd>Esc</kbd> 返回</span></div><div class="ver">v 2.0.0</div>')
}
ui.onpointermove=e=>{
  let k=items.indexOf(e.target.closest('button'));
  if(k>=0&&k!==selected&&e.pointerType!=='touch')select(k)
};
ui.onclick=e=>activate(e.target.closest('[data-id]'));
document.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  const k=e.code;
  if(['Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Space'].includes(k))e.preventDefault();
  if(e.repeat)return;
  unlock();
  if(k==='KeyM')return toggleMute();
  if(k==='KeyF')return toggleFull();
  if(customKey&&customKey(k))return;
  if(k==='Escape'){if(onBack){fx('click');onBack()}return}
  if(k==='Enter'||k==='Space')return activate(items[selected]);
  if(k==='Tab')return select(selected+(e.shiftKey?-1:1));
  if(['ArrowUp','KeyW'].includes(k))select(selected-navCols);
  if(['ArrowDown','KeyS'].includes(k))select(selected+navCols);
  if(['ArrowLeft','KeyA'].includes(k))select(selected-1);
  if(['ArrowRight','KeyD'].includes(k))select(selected+1);
  if(/^(Digit|Numpad)[1-9]$/.test(k))activate(items[+k.slice(-1)-1])
});
function loop(now){
  const dt=clamp((now-lastFrame)*.001,0,.06);lastFrame=now;
  time+=dt;
  mix(dt);
  if(!field.hidden){
    if(mode==='play')playFrame(dt)
  }else if(time-homeTime>.032){
    homeArt(time,mode==='story'?pageID:0);homeTime=time
  }
  requestAnimationFrame(loop)
}
// Menus use one action table for keyboard, pointer and touch. Every screen
// replaces the table, so a stale press cannot activate a previous choice.
function heading(sub,h){return '<div class="inlay"></div><div class="kicker">'+sub+'</div><h2>'+h+'</h2>'}
function panel(cls,body,story=false){
  return '<div class="'+(story?'story':'modal')+'"><section class="plaque '+cls+'">'+body+'</section></div>'
}
function modal(name,cls,body,...args){show(name,()=>panel(cls,body()),...args)}
function actionsRow(...list){return '<div class="actions">'+list.join('')+'</div>'}
function readout(){
  const stat=(id,text)=>'<span class="row">'+icon(id)+text+'</span>';
  return '<div class="readout rowc">'+stat('hp',run.hp+' / '+run.max)+stat('moon',run.len+' 节')+stat('gold',run.gold)+'</div>'
}
function medal(id){
  return '<div class="medal rowc" style="--tone:'+(relics[id]?.color||arts[id]?.tone||honey)+'">'+icon(id)+'</div>'
}
function resetUI(){run=null;B=null;stopInput()}
function ask(title,msg,yes,no,label='确定'){
  modal('ask','promptBox',()=>heading('衔月之蛇',title)+'<p class="desc">'+msg+'</p>'+actionsRow(button('取消','back',no),button(label,'next',yes)),no)
}
function newRun(far=false){
  const slot=far?'voyage':'pending',again=()=>newRun(far);
  if(profile[slot]){
    const a=profile[slot];
    const resume=()=>{run=legacyFields(JSON.parse(JSON.stringify(a)));startBattle()};
    modal('save','promptBox',()=>heading('未完的旅途',chapters[a.chapter].name)+
      '<p class="desc">第 '+a.room+' 室　 ·　 '+a.len+' 节　 ·　 '+a.kills+' 击破　 ·　 '+mmss(a.time)+'</p>'+
      actionsRow(button('回到房间','resume',resume),button('重新开始','retry',()=>ask('放弃这次旅途？','这会清除房间存档，已收集的回响仍会保留。',()=>{profile[slot]=null;save();again()},again,'重新开始'))),title);
    return
  }
  resetUI();run=runData();
  if(far)return routeMap();
  if(profile.deaths+profile.clears>0)selectKeepsake();
  else story(0)
}
function selectKeepsake(){
  modal('keepsake','keep',()=>heading('再度醒来','挑选一件信物')+'<p class="desc">从上一场梦里，带一样东西回到井口。</p>'+
    '<div class="cards">'+keepsakes.map(([name,pic,desc,id],i)=>{
      const open=i===0||i===1&&profile.best>=2||i===2&&profile.best>=6||profile.clears>0;
      const condition=['','进入第一章第 2 室','抵达溺星书库','达成任意结局'][i];
      return card(open?pic:'lock',name,open?desc:condition,open?'初始遗物':'解锁条件',open?'带上':'未解锁',open?()=>{grant(id);startBattle()}:null)
    }).join('')+'</div>'+actionsRow(button('重读序章','book',()=>story(0,true,selectKeepsake)),
    profile.clears?button(run.night?'长夜模式':'普通模式','sword',()=>{
      run.night=!run.night;
      if(run.night)run.assist=false;
      else run.assist=opt.assist;
      selectKeepsake();select(items.length-2,false);
      announce(run.night?'长夜开启 · 敌人更强，追加一波敌人，机关加速':'已恢复普通旅途')
    }):'',button('返回标题','home',title)),title)
}
function story(id,reading=false,back=null){
  pageID=id;
  const part=lore[id];
  if(!reading)logEntry('history',id);
  const after=()=>{
    if(id===0)return startBattle();
    if(id===10)return chooseArt();
    if(id===18)return terminus();
    if(id===23)return bellResult(true);
    if([2,4,12,14,16].includes(id)){
      run.chapter++;run.room=1;run.route='fight';
      run.hp=min(run.max,run.hp+2);startBattle();return
    }
    if(id===6)return fate();
    if(endingIds.includes(id))return results(true,id)
  };
  const nextLabel=id===23?'连战结算':nextVerbs[id]||'旅途结算';
  show('story',()=>panel('storyText',heading(part.tag,part.name)+
    '<div class="speaker">'+icon(part.icon)+part.who+'</div><div class="dialog">'+storyLines(id,reading).map(p=>'<p>'+p+'</p>').join('')+'</div>'+
    actionsRow(...(reading?[button('返回','back',back)]:
    part.choices?[button('作出抉择','next',()=>eventChoice(id))]:
    [button(nextLabel,'next',after),...(id===0?[button('玩法说明','help',()=>guide(()=>story(0)))]:id===10&&run?.voyage?[button('返回','back',title)]:[])])),true),back||(id===0||id===10&&run?.voyage?title:null));
  choiceTime=performance.now()+190
}
function card(pic,name,desc,badge,foot,fn){
  return '<button class="card" data-relic="'+pic+'" '+(fn?action(fn):'disabled')+'><div class="badge">'+badge+'</div>'+medal(pic)+
  '<strong>'+name+'</strong><span class="desc">'+desc+'</span><footer>'+foot+'</footer></button>'
}
function eventChoice(id){
  const l=lore[id];
  modal('event','choice',()=>heading(l.tag,l.name)+'<p class="desc">'+l.lines[2]+'</p>'+
    '<div class="cards">'+l.choices.map(([name,item,pic,after],i)=>{
      const ok=canTake(pic);
      return card(pic,name,ok?'<b>'+item+'</b>　'+relics[pic].desc:'遗物已满级，改为获得 22 枚金币。',longRoad()?(i?'为故人':'为众人'):(i?'守护回忆':'回应城邦'),longRoad()?'收下信物':i?'系紧红线':'点亮一盏灯',()=>{
        (longRoad()?run.course:run.calls).push(i);grant(pic);fx('treasure');
        modal('resultLine','promptBox',()=>heading(l.who,name)+medal(pic)+'<p class="desc">'+after+'</p><p class="desc"><b>获得 '+(ok?item:'22 枚金币')+'</b></p>'+
          button('继续前行','next',()=>routes(4)))
      })
    }).join('')+'</div>'+readout(),()=>story(id))
}
function fate(){
  const unlockEnd=run.calls.includes(0)&&run.calls.includes(1)&&run.loops>=3;
  const last=settleEnd;
  modal('fate','choice keep',()=>heading('井底 · 第十三响','你想把明天交给谁？')+
    '<p class="desc topline">'+(run.calls[2]?'红线的另一头，有人正轻轻拉着你。':'寂静中，全城的心跳清晰可闻。')+'</p><div class="cards">'+
    card('heart','还给这座城','把月亮送回天空，让所有人醒来。','城邦之愿','松开尾巴',()=>last(7))+
    card('twins','还给阿遥','把月亮藏进心口，守住你们相遇的冬天。','守护之愿','咽下月亮',()=>last(8))+
    card(unlockEnd?'rebirth':'lock',unlockEnd?'还给彼此':'未竟之环',unlockEnd?'闭合红线，听听他们自己的回答。':'同时回应过城邦与回忆，并在一局里发动至少 3 次衔月。','衔月 '+run.loops+' 次',unlockEnd?'衔住蛇尾':'未解锁',unlockEnd?()=>last(9):null)+
    card('chart','星海远航','暂缓归还月亮。携带全部遗物，回复 2 心，继续挑战第四至七章。','第二卷 · 续行','登上纸船',()=>voyageStart(false))+'</div>')
}
function victory(){
  if(run.bells)return run.chapter===6?finishBells(true):gift();
  const n=run.chapter*5+run.room;
  profile.best=max(profile.best,n);save();
  if((run.chapter===2||run.chapter===6)&&isBoss()){story(bossStories[run.chapter]);return}
  gift()
}
function previewSet(id){
  const el=$('.setHint'),kind=relics[id]?.kind;
  if(!el||!kind)return;
  const [name,text,color]=sets[kind];
  const n=setLevel(kind);
  el.innerHTML='<b style="color:'+color+'">'+kind+' · '+name+'</b>　'+(n>=3?'已激活':n===2?'选取后激活':'已集 '+n+'/3 级')+'　'+text
}
function gift(roll=0){
  const bonus=isBoss()||isElite()||B.trial?.won,ids=options(bonus?4:3,371+roll*318),price=12+age()*7+roll*14;
  function reroll(){
    if(run.gold<price){announce('还差 '+(price-run.gold)+' 枚金币');return}
    run.gold-=price;gift(roll+1)
  }
  function after(id){
    if(id)grant(id);
    else{run.hp=min(run.max,run.hp+2);run.gold+=8}
    fx('treasure');
    if(run.bells){run.chapter++;run.hp=min(run.max,run.hp+1);bossIntro();return}
    if(isBoss())story(bossStories[run.chapter]);
    else if(run.room===1)routes(2);
    else if(run.room===2){run.room=3;story(eventStories[run.chapter])}
    else bossIntro()
  }
  modal('gift','choice '+(bonus?'keep':''),()=>heading(chapters[run.chapter].name+' · '+(B.trial?(B.trial.won?'试炼成功  +24 金币'+(longRoad()?'  +1 星印':''):'试炼结束'):isBoss()?'首领净化':isElite()?'精英净化':'房间净化'),'选择一件遗物')+
    readout()+'<div class="cards">'+ids.map((id,i)=>{
      let q=relics[id];return card(id,q.name,q.desc,'「 '+q.kind+' 」'+(level(id)?' 升至 '+(level(id)+1)+' 级':' 新遗物'),'选择 '+(i+1),()=>after(id))
    }).join('')+'</div><div class="setHint"></div>'+actionsRow(button('重抽 · '+price+' 金币','retry',reroll),button('放弃遗物 · 回复 2 心并获得 8 金币','next',()=>after(null))));
  choiceTime=performance.now()+280
}
function routes(room){
  const second=room===2;
  const open=route=>{
    run.room=room;run.route=route;
    if(route==='shop')shop();else if(route==='visitor')visit();else startBattle()
  };
  const ch=chapters[run.chapter],trial=trialOf(run.chapter),visitor=wayfarer();
  const line=second?ch.place:longRoad()?ch.reply[run.course.at(-1)]:['远处传来翅膀扑打风的声音。','有什么东西轻轻啄了一下口袋里的钥匙。','水底的灯火照亮了下一段路。','围巾里的画被体温烘干了。','圣堂里的钟第一次安静了下来。','红线轻轻收紧，催你向前。'][run.chapter*2+run.calls.at(-1)];
  modal('routes','choice',()=>heading('第 '+(run.chapter+1)+' 章 · 第 '+room+' 室','岔路口')+
    '<p class="desc topline">'+line+'</p><div class="cards">'+
    (second?card(ch.enemies[0],ch.road||'雾中小径',ch.danger||'击退徘徊在钟声里的影子，从 3 件遗物中挑选一件。','战斗','稳步前进',()=>open('fight')):
    card('luck','井底集市','向旅商购买遗物或补充生命。离开即将挑战首领。','商店','与旅商交易',()=>open('shop')))+
    card(ch.enemies[longRoad()?1:2],'染血长廊','每一波都有强化的精英。掉落更多金币，结算可从 4 件遗物中选择。','精英战','迎接挑战',()=>open('elite'))+
    (second?card(trial.pic,trial.name,trial.time+' 秒内'+trial.goal+'。成功得 24 金币'+(longRoad()?'和一枚结局星印':'，解锁远航遗物')+'。超时仍可前进。','限时试炼','接受试炼',()=>open('trial')):
    card(visitor[3],visitor[0],visitor[1],'奇遇','前去拜访',()=>open('visitor')))+'</div>'+readout())
}
function shop(stock=options(2,56),heal=false){
  const cost=26+age()*20;
  const buy=(id,j,price)=>{
    if(run.gold<price){announce('还差 '+(price-run.gold)+' 枚金币');return}
    run.gold-=price;
    if(j===2){run.hp=min(run.max,run.hp+2);heal=true}
    else{grant(id);stock[j]=null}
    fx('treasure');shop(stock,heal)
  };
  modal('shop','choice',()=>heading('井底集市','邮差的行囊')+readout()+
    '<div class="cards">'+[...stock,'hp'].map((id,j)=>{
      const med=j===2,ok=med?!heal&&run.hp<run.max:!!id,price=med?12:cost;
      return card(id||'lock',med?'一碗热汤':id?relics[id].name:'已售出',med?'回复 2 颗心。每次到访限购一碗。':id?relics[id].desc:'摊位上只剩下一个浅浅的印子。',med?'补给':'遗物',ok?icon('gold')+price:med&&!heal?'生命已满':'已售出',ok?()=>buy(id,j,price):null)
    }).join('')+'</div><div class="setHint"></div>'+actionsRow(button('离开集市','next',bossIntro)))
  const affordable=items.findIndex(el=>!el.dataset.relic||run.gold>=(el.dataset.relic==='hp'?12:cost));
  if(affordable>0)select(affordable,false)
}
function bossIntro(){
  run.room=5;run.route='boss';
  const ch=chapters[run.chapter],q=bestiary[ch.boss];
  modal('warning','promptBox',()=>heading(ch.name+(run.bells?' · 第 '+(run.chapter+1)+' 钟':' · 首领'),q.name)+medal(q.id)+'<p class="desc">'+q.desc+'</p>'+
    (run.bells?'<p class="desc">半血异象　<b>'+chapters[encoreBiome(run.chapter)].name+'</b><br>'+chapters[encoreBiome(run.chapter)].danger+'</p>':'')+
    button(longRoad()?'迎战首领':'敲响铜钟','sword',startBattle))
}
function defeat(){
  if(run.bells)return finishBells(false);
  profile[slotKey()]=null;profile.deaths++;profile.total+=run.kills;
  profile.best=max(profile.best,run.chapter*5+run.room);save();
  results(false)
}
function results(win,id){
  const msg=win?outroNotes[id]:
  (run.loops===0?'绕一个小圈穿过自己的身体，衔月可以清除弹幕。':'红围巾还在井口。下一次醒来，记得带上一件信物。');
  function retry(){const far=run.voyage;resetUI();newRun(far)}
  modal('results','results',()=>heading(win?lore[id].tag:chapters[run.chapter].name+' · 第 '+run.room+' 室',win?lore[id].name:'梦醒井畔')+
  (win&&profile.clears===1?'<p class="desc"><b>标题画面已解锁「七钟连战」</b></p>':'')+
  '<p class="desc">'+msg+'</p>'+readout()+'<div class="statLine">击破 <b>'+run.kills+'</b>　 衔月 <b>'+run.loops+'</b>　 星术 <b>'+run.casts+'</b>　 用时 <b>'+mmss(run.time)+'</b></div>'+
  '<div class="bag">'+Object.keys(run.items).map(id=>icon(id)).join('')+'</div>'+
  actionsRow(button('再度启程','retry',retry),button('返回标题','home',title)),title);
  choiceTime=performance.now()+400
}
function pause(){
  if(!run||!B||B.finish>0)return;
  stopInput();
  const home=()=>{resetUI();title()};
  const bag=Object.keys(run.items);
  function inspect(id){
    const info=$('.bagText');
    if(info)info.innerHTML='<b>'+relics[id].name+' · '+level(id)+' 级</b>　'+relics[id].desc
  }
  modal('pause','paused',()=>heading(chapters[run.chapter].name+' · 第 '+run.room+' 室','旅途暂停')+
    '<div class="pauseBody"><div class="col">'+button('继续游戏','resume',enterPlay)+button('玩法说明','help',()=>guide(pause))+button('游戏设置','gear',()=>settings(pause))+
    button('保存并退出','home',()=>ask('回到井口？','已自动保存本房间的入口进度。继续旅途时，会从本房间开头重新战斗。',home,pause,'退出'))+
    button('放弃旅途','retry',()=>ask('结束这次旅途？','本局将结算，已发现的图鉴会保留。',defeat,pause,'结算'))+'</div>'+
    '<div class="inventory"><h3>随身遗物　·　'+arts[run.skill].name+' '+floor(B.energy)+'%</h3>'+readout()+
    '<p class="desc">月牙伤害 <b>'+round(damage()*hitScale())+'</b>　冲刺间隔 <b>'+dashTime().toFixed(2)+'s</b></p>'+
    '<div class="bag">'+bag.map(id=>'<button title="'+relics[id].name+'" '+action(()=>inspect(id))+'>'+icon(id)+'<small>'+level(id)+'</small></button>').join('')+'</div>'+
    '<p class="bagText">'+(bag.length?'点选遗物查看效果':'通过战斗或前往集市获得遗物')+'</p>'+
    '<div class="setList">'+Object.entries(sets).map(([k,[name,desc,c]])=>'<button title="'+desc+'" '+action(()=>{$('.bagText').textContent=name+' · 同类遗物集满 3 级。'+desc})+' style="color:'+(setLevel(k)>=3?c:'#9baec4')+'">'+k+' '+min(3,setLevel(k))+'/3</button>').join('')+'</div></div></div>'+
    '<p class="statLine">'+(run.bells?'七钟连战　':'')+(run.assist?'轻松模式　':night()?'长夜模式　':'')+mmss(run.time)+'　 ·　 击破 '+run.kills+'　 ·　 衔月 '+run.loops+(longRoad()&&!run.bells?'　 ·　 星印 '+run.marks:'')+'</p>',enterPlay);
  customKey=k=>{if(k==='KeyP'){enterPlay();return true}}
}
function settings(back,sel=0){
  function change(key,v=1){
    if(key==='volume'){opt.volume=(opt.volume+11+v)%11;opt.mute=false}
    else opt[key]=!opt[key];
    if(key==='assist'&&run){
      run.assist=opt.assist;
      if(run.assist){run.night=false;if(run.bells)run.coached=true}
      if(profile[slotKey()])Object.assign(profile[slotKey()],{assist:run.assist,night:run.night,coached:run.coached})
    }
    save();settings(back,keys.indexOf(key))
  }
  const keys=['volume','mute','shake','numbers','assist'];
  modal('settings','settings',()=>heading('衔月之蛇','游戏设置')+
    '<div class="rows">'+keys.map((key,i)=>{
      const val=key==='volume'?'<div class="gauge row">'+Array.from({length:10},(_,j)=>'<i class="'+(j<opt.volume?'on':'')+'"></i>').join('')+'</div>':opt[key]?'开启':'关闭';
      return '<button class="setting" '+action(()=>change(key))+'><span>'+['音量','静音','屏幕震动','伤害数字','轻松模式'][i]+'</span><b>'+ico('left')+val+ico('right')+'</b></button>'
    }).join('')+'</div><p class="desc">轻松模式会减慢敌人与弹幕，并提升你的伤害。</p><br>'+
    actionsRow(button('返回','back',back),button('玩法说明','help',()=>guide(()=>settings(back)))),back,1,sel);
  for(let el of ui.querySelectorAll('.setting')){
    const i=items.indexOf(el);
    el.onclick=e=>{
      e.stopPropagation();unlock();fx('click');
      const q=el.getBoundingClientRect();
      change(keys[i],e.clientX<q.left+q.width*.66?-1:1)
    }
  }
  customKey=k=>{
    if(selected>=keys.length)return false;
    if(['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(k)){
      change(keys[selected],['ArrowLeft','KeyA'].includes(k)?-1:1);fx('click');return true
    }
    return false
  }
}
function guide(back){
  const tips=[
    ['moon','吞食 · 生长','小满持续前进，触墙会转向。吞食绿色月屑能长到 48 节，短暂提升自动攻击的射速和射程。每 12 颗回一心。','方向键 / WASD / 拖动'],
    ['loop','衔月 · 合围','用蛇头穿过自己的身体，闭合一个圈，震散周围弹幕。圈内伤害最高。只有头部会受伤。','连续转向，绕回蛇身'],
    ['rush','冲刺 · 破阵','冲刺期间无敌，撞穿敌人并消除沿途弹幕。看准红色预警再行动。危急时可在设置里开启轻松模式。','空格 / 右键 / 双指点按'],
    [run?.skill||'wave','星术 · '+arts[run?.skill||'wave'].name,'吞食、合围和击杀积攒星辉。蓄满后，'+arts[run?.skill||'wave'].desc,'E / 点按星术图标']
  ];
  modal('guide','pages',()=>heading('冒险手册','玩法说明')+'<div class="guide">'+tips.map(([id,t,d,k])=>'<section>'+medal(id)+'<h3>'+t+'</h3><p class="desc">'+d+'</p><small>'+k+'</small></section>').join('')+'</div>'+
    '<p class="desc">按住鼠标左键可指引方向。同类遗物集满 <b>3 级</b> 可激活额外能力。每场战斗开始时自动存档。</p><br>'+
    button('返回','back',back),back)
}
document.addEventListener('pointerdown',()=>unlock(),{once:true});
document.addEventListener('contextmenu',e=>{if(e.target.closest('button'))e.preventDefault()});
title();
requestAnimationFrame(loop);
