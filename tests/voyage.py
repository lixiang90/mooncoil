"""Exercise migration, all Book II routes, the belfry and hazard rendering."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys

root=Path.cwd()
game=root/(sys.argv[1] if len(sys.argv)>1 else 'Mooncoil.html')
simulation=(root/'tests/run.js').read_text('utf-8')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(viewport=dict(width=1280,height=720),offline=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack))
    page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    page.goto(game.as_uri())
    go=page.evaluate
    def wait(m):
        page.wait_for_function('mode==="'+m+'"',timeout=3000)
    def click(text,m):
        page.get_by_text(text,exact=True).first.click(timeout=2800)
        wait(m)
    def quit_save():
        page.keyboard.press('Escape')
        wait('pause')
        click('保存并退出','ask')
        click('退出','home')
    def checkpoint():
        return go('[profile.pending,profile.voyage,profile.gauntlet]')
    wait('home')
    assert go('[chapters.length,Object.keys(relics).length,Object.keys(bestiary).length,lore.length,endingIds.length]')==[11,47,34,37,4]
    go("""()=>{
      const fields=runData();
      for(let k of Object.keys(legacyFields({})))delete fields[k];
      fields.roomActive=true;fields.chapter=1;fields.items={heart:1,fang:1};fields.max=6;
      localStorage.setItem('mooncoil-v1',JSON.stringify({profile:{pending:fields,clears:1,history:[0,1,7],relics:['heart','fang']}}))
    }""")
    page.reload()
    wait('home')
    click('继续旅途','save')
    click('回到房间','play')
    assert go('run.skill==="wave"&&run.chapter===1&&!run.voyage&&run.items.heart===1')
    quit_save()
    old=checkpoint()[0]
    click('篇章选择','volumes')
    click('星海远航','depart')
    click('玩法说明','guide')
    page.keyboard.press('Escape')
    wait('depart')
    click('登上纸船','story')
    page.wait_for_timeout(300)
    click('选择星术','arts')
    click('查看遗物','gifts')
    page.keyboard.press('Escape')
    wait('arts')
    click('停星','play')
    assert go('run.chapter===3&&run.voyage&&run.skill==="stasis"&&level("chart")===1')
    page.keyboard.press('ArrowRight')
    page.wait_for_function('run.food>=1&&tracks[2].currentTime>0',timeout=3000)
    go('B.energy=100;B.p.guard=4')
    page.keyboard.press('e')
    assert go('B.stop>3&&run.casts===1&&B.energy>=28')
    quit_save()
    a,b,c=checkpoint()
    assert a==old and b and not c
    click('七钟连战','belfry')
    click('选择星术','arts')
    click('天火','warning')
    click('敲响铜钟','play')
    quit_save()
    assert checkpoint()[:2]==[a,b] and checkpoint()[2]['bells']
    page.reload()
    wait('home')
    click('继续旅途','save')
    click('回到房间','play')
    assert go('run')==b
    page.keyboard.press('Escape')
    click('放弃旅途','ask')
    click('结算','results')
    assert checkpoint()[0]==a and checkpoint()[1] is None and checkpoint()[2]['bells']
    page.wait_for_timeout(490)
    click('返回标题','home')
    click('继续连战','belfry')
    click('继续连战','play')
    assert go('run.bells&&run.skill==="meteor"')
    go('defeat()')
    assert checkpoint()==[a,None,None]
    go('title()')
    click('回响图鉴','codex')
    page.get_by_role('button',name='下一页').click()
    assert go("document.querySelectorAll('.entry').length")==20
    page.get_by_role('button',name='下一页').click()
    assert go("document.querySelectorAll('.entry').length")==7
    page.keyboard.press('e')
    assert go("document.querySelectorAll('.entry').length")==20
    go('codex(2,7)')
    page.keyboard.press('Enter')
    wait('story')
    assert go('pageID===7')
    page.wait_for_timeout(300)
    page.keyboard.press('Escape')
    wait('codex')
    assert go('selected===11')
    print("Save upgrade, three independent slots, music, keyboard and codex passed")
    result=go("""()=>{
      opt.mute=true;
      for(let id of Object.keys(relics))icon(id);
      for(let i=10;i<lore.length;i++)homeArt(2.9,i);
      for(let j=3;j<=10;j++){
        run=runData();run.chapter=j;run.room=5;run.voyage=true;run.route='boss';
        startBattle();B.unstarted=false;B.p.guard=80;
        for(const id of chapters[j].enemies)spawnEnemy(id);
        for(let i=0;i<2400;i++){
          const e=B.boss;
          if(i===450)e.hp=e.max*.46;
          if(i%70===0)drawRoom();
          if(i%230===0)j>=7?dayTrap(j):voyageTrap(j);
          if(i%480===0){run.skill=Object.keys(arts)[i/480%4];B.energy=100;castArt()}
          B.p.shot=60;B.mirrorCd=3;B.shots=[];B.impact=[];B.stars=0;
          update(1/120)
        }
        if(B.boss.phase<4||!B.boss.rage)throw Error('Missing encounter phase '+j+': '+B.boss.phase);
        for(const key of ['enemies','enemyShots','zones','dangers'])for(const p of B[key])if(!Number.isFinite(p.x+p.y))throw Error('coordinate '+key)
      }
      run=runData();run.chapter=3;run.voyage=true;run.room=2;run.route='trial';run.night=true;
      startBattle();B.p.guard=60;B.unstarted=false;
      for(let i=0;i<3400&&mode==='play';i++)update(1/120);
      if(B.trial.won||run.marks||mode!=='gift'||B.waves!==1)throw Error('Night timeout failed');
      run=runData();run.chapter=4;run.voyage=true;run.room=5;
      for(let id of ['dew','iris','tuning','shell','foam','quill','mirror','comet','mantle','vine','dial','ringlet'])grant(id);
      run.hp=3;startBattle();let hp=run.hp;
      if(hp!==4||B.p.armor!==1||!B.sets.includes('星')||!B.sets.includes('潮'))throw Error('set or dew');
      run=legacyFields(JSON.parse(JSON.stringify(profile.voyage)));startBattle();
      if(profile.voyage.hp!==3||run.hp!==4)throw Error('checkpoint');
      for(let i=0;i<9;i++)collect({type:'moon',x:0,y:0});
      if(run.hp!==5||B.mines.length!==2||B.p.light<5.7)throw Error('moon artifacts');
      B.p.guard=0;hurt();dash();drawRoom();
      if(B.p.frenzy!==4||B.wells.length!==1)throw Error('dash artifacts');
      return true
    }""")
    assert result
    print("Eight enraged bosses, traps, night timeout and relic synergies passed")
    for i in range(4):
        r=page.evaluate(simulation,dict(seed=412,strategy='steer',voyage=True,skill=i,ending=i,trials=i>=2,visitors=i==3))
        assert r['last']==55 and r['finished'] and r['mode']=='results' and r['ending']==33+i,r
        assert r['course']==[1,0,1,0] and r['casts']>0
        if i>=2: assert r['marks']==8
        if i==3: assert r['visits']==8
        assert go('!profile.voyage')
        print('Book II start, ending',i+1,'casts',r['casts'],'marks',r['marks'],'visits',r['visits'])
    r=page.evaluate(simulation,dict(seed=43,strategy='steer',carry=True,skill=0,ending=3,trials=True))
    assert r['finished'] and r['ending']==36 and r['last']==55 and len(r['events'])==3,r
    assert go('!profile.pending')
    print('Eleven chapters with carryover passed')
    r=page.evaluate(simulation,dict(seed=412,strategy='steer',bells=True,skill=2))
    assert r['finished'] and r['mode']=='bellResult' and r['ending']==23 and len(r['arr'])==7,r
    assert go('profile.bells===1&&profile.records["普通"]>0&&!profile.gauntlet&&profile.history.includes(23)')
    assert not errors,errors
    print('Belfry time trial and bonus story passed')
    browser.close()
