from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport=dict(width=1280,height=720))
 t.on("pageerror",lambda e:print(e.stack))
 t.goto((Path.cwd()/'index.html').as_uri())
 t.add_style_tag(content="*{animation:none!important;transition:none!important}")
 for w,h in [(1280,720),(1440,900),(844,390),(390,844),(360,640),(320,568),(768,1024),(1024,768),(720,720),(1280,540)]:
  t.set_viewport_size(dict(width=w,height=h))
  r=t.evaluate("""()=>{
  const failures=[]
  const check=label=>{
    for(const el of document.querySelectorAll('#ui button, #ui .plaque,#ui .logo')){
      const r=el.getBoundingClientRect();
      const overflow=el.scrollWidth-el.clientWidth;
      // The title's selection arrows intentionally extend beyond the button.
      if(r.x<-.5||r.y<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5||(overflow>2&&label!=='title'))failures.push([label,el.className,Math.round(r.x),Math.round(r.y),Math.round(r.right),Math.round(r.bottom),overflow])
    }
  };
  title();check('title');volumeSelect();check('volumes');codex(0);check('book');settings(title);check('settings');guide(title);check('guide');
  for(let i=0;i<lore.length;i++){story(i);check('story'+i)}
  run=runData();profile.clears=1;selectKeepsake();check('keep');run.seed=457;run.room=5;run.chapter=2;startBattle();
  for(let id of Object.keys(relics))run.items[id]=1;
  pause();check('pause');
  results(false);check('results');
  run.items={};
  for(let i=0;i<18;i++){gift(i);check('gift'+i)}
  shop();check('shop');dawnChoice();check('sunrise');
  run.chapter=6;run.room=2;run.route='trial';startBattle();
  run.course=[0,1,0,1];run.marks=2;
  for(let [id,fn] of Object.entries({map:()=>depart(1),city:()=>depart(2),arts:chooseArt,artgifts:showGifts,visitor:visit,end:dawnChoice,trial:()=>routes(2),event:()=>routes(4),codex:()=>codex(1,20)})){
    fn();check(id)
  }
  for(let id of eventStories){eventChoice(id);check('decision'+id)}
  run.chapter=10;run.room=5;run.route='boss';run.homeward=[0,1,0,1];run.weaves=12;run.loops=25;
  for(let id of Object.keys(relics))run.items[id]=1;
  startBattle();pause();check('fullbag');guide(pause);check('cityguide');
  bossIntro();check('cityboss');dawnChoice();check('allendings');
  run.interlude=32;story(32);check('lastpage');
  profile.dawn={...run,dawn:true};profile.unlocked=2;volumeSelect();check('unlocked');newRun(2,true);check('save');
  bellsMenu();check("bells");bossIntro();check("warning");bellResult(false);check("result");title();check("title");return failures;
  }""")
  print(w,h,len(r),r[:3])
  assert not r
 b.close()
