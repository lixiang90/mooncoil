"""Check story handoffs, old journal receipts, independent starts and Book III."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

root=Path.cwd()
game=root/(sys.argv[1] if len(sys.argv)>1 else "Mooncoil.html")
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(viewport=dict(width=1280,height=720),offline=True)
    page.set_default_timeout(4000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack))
    page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    page.goto(game.as_uri())
    go=page.evaluate
    def wait(mode):
        page.wait_for_function("mode==='"+mode+"' && performance.now()>choiceTime")
    def click(text,mode):
        page.wait_for_function('performance.now()>choiceTime')
        page.get_by_text(text,exact=True).first.click()
        wait(mode)
    def load_profile(profile):
        go("profile=>localStorage.setItem('mooncoil-v1',JSON.stringify({profile}))",profile)
        page.reload()
        wait('home')
    def reload():
        page.reload()
        wait('home')
        click('继续旅途','save')
        click('继续剧情','story')
    def locks():
        return go("[...document.querySelectorAll('.bookCover')].map(b=>b.disabled)")
    wait('home')
    click('篇章选择','volumes')
    assert locks()==[False,True,True]
    go('newRun(2)')
    assert go("mode==='volumes'&&!profile.dawn")
    for receipt,level in [({'best':15,'history':[0,1,2,3,4,5]},0),
                          ({'best':15,'history':[0,6,9]},1),
                          ({'best':35,'history':[7,10,16,17,23]},1),
                          ({'best':35,'history':[17,18]},2),
                          ({'history':[22]},2)]:
        load_profile(receipt)
        assert go('unlockedVolume()')==level
    load_profile({})
    click('开始游戏','story')
    click('踏入庭院','play')
    go("""()=>{Object.assign(run,{chapter:2,room:5,route:'boss',gold:137,len:32,
          calls:[0,1,1],loops:3,marks:0,kills:39,items:{shield:1,wind:2},hp:2});
          startBattle();victory()}""")
    assert go("pageID===6&&unlockedVolume()===1&&profile.clears===0&&profile.history.includes(9)")
    a=go('profile.pending')
    assert a['chapter']==3 and a['room']==1 and a['interlude']==6
    reload()
    assert go("pageID===6&&run.hp===4")
    click('随船入港','story')
    reload()
    assert go("pageID===10&&run.hp===4")
    click('选择星术','arts')
    click('天火','play')
    assert go("run.chapter===3&&run.skill==='meteor'&&run.gold===137&&run.len===32&&level('wind')===2")
    assert go("!run.interlude&&!run.voyage&&!profile.voyage&&run.calls.join()==='0,1,1'")
    go("""()=>{Object.assign(run,{chapter:6,room:5,route:'boss',course:[0,1,1,0],
          marks:2,loops:7,thread:0});startBattle();victory()}""")
    assert go("pageID===18&&unlockedVolume()===2&&profile.clears===0&&echoes.every(i=>profile.history.includes(i))")
    reload()
    click('驶向故乡','story')
    assert go("pageID===24&&run.chapter===7&&run.interlude===24")
    click('走进雨巷','play')
    first=go('profile.pending')
    assert go("run.room===1&&!run.dawn&&run.skill==='meteor'&&level('wind')===2&&run.gold===137&&run.marks===2")
    go("title()")
    click('篇章选择','volumes')
    assert locks()==[False]*3
    click('星海远航','depart')
    click('登上纸船','story')
    click('选择星术','arts')
    click('停星','play')
    second=go('profile.voyage')
    go('title()')
    click('篇章选择','volumes')
    click('归晓之城','depart')
    click('走出车站','story')
    assert go('run.chapter===7&&run.gold===45&&run.hp===7&&run.len===36&&Object.values(run.items).reduce((a,b)=>a+b)===14')
    click('选择星术','arts')
    click('蜕影','play')
    page.keyboard.press('ArrowRight')
    page.wait_for_function("run.thread===1&&tracks[3].currentTime>0")
    assert go('profile.pending')==first and go('profile.voyage')==second
    page.reload()
    wait('home')
    click('继续旅途','save')
    click('回到房间','play')
    assert go('run.dawn&&run.chapter===7&&run.skill==="twin"')
    go('defeat();title()')
    assert go('!profile.dawn&&unlockedVolume()===2')
    assert go('profile.pending')==first and go('profile.voyage')==second
    click('篇章选择','volumes')
    click('井底衔月','save')
    click('回到房间','play')
    assert go('run')==first
    print("Both transitions saved and resumed. Legacy records, all three slots and dawn track passed.")
    assert go("""()=>{
        run.chapter=10;run.room=5;run.route='boss';run.len=45;
        grant('spindle');grant('needle');grant('brocade');startBattle();
        const e=B.boss,p=B.p;
        e.spawn=0;
        if(threadGoal()!==2)throw Error('set bonus');
        shutters(e,4);shutters(e,4,2.86,PI/4);
        wound(e,e.max*.37);drawRoom();
        if(!e.silk||!B.spools.length)throw Error('cocoon');
        const clocks=B.warnings.filter(z=>z.kind==='shutter');
        if(clocks.length!==3||clocks.slice(1).some((z,i)=>z.t-z.d<clocks[i].t+clocks[i].duration-.001))
          throw Error('Overlapping clock telegraphs');
        const hp=e.hp;wound(e,100);
        if(e.hp!==hp-10)throw Error('protection');
        const tip=p.trail[(run.len-1)*4];
        if(distance(tip,p)<30)throw Error('tail test must not intersect the head');
        B.spools=[{x:tip.x,y:tip.y}];tickDay(.01);
        if(e.silk||!e.weak||run.thread!==1)throw Error('tail did not break the cocoon');
        B.spools=[{...p.trail[44]}];tickDay(.01);drawRoom();
        if(run.weaves!==1||run.thread||!B.weaveTime||!B.needles||!p.frenzy)throw Error('weave');
        wound(e,e.max*.21);
        if(e.knots!==2||!e.silk)throw Error('second cocoon');
        B.spools=[];B.spoolTimer=10;
        for(let n=0;n<550;n++)tickDay(1/120);
        if(e.silk>0)throw Error('timeout');
        run.homeward=[0,1,1,0];run.loops=10;run.weaves=6;victory();
        return pageID===32&&profile.pending.interlude===32
    }""")
    reload()
    click('迎接清晨','sunrise')
    assert go('items.length===4')
    click('明年也来','story')
    click('旅途结算','results')
    assert go('profile.clears===1&&!profile.pending&&unlockedVolume()===2')
    assert go('profile.voyage')==second
    print("Tail collection, two cocoons, set bonuses and finale checkpoint passed.")
    sim=(root/'tests/run.js').read_text('utf-8')
    for n in range(4):
        r=go(sim,dict(seed=412,strategy='steer',dawn=True,trials=n>=2,visitors=n==2,
                      nightMode=n==3,skill=n,ending=n))
        assert r['finished'] and r['mode']=='results' and r['last']==55 and r['ending']==33+n
        assert r['homeward']==[1,0,1,0] and r['weaves']>0 and r['events']==r['course']==[]
        assert r['marks']==(4 if n>=2 else 0) and not go('profile.dawn')
        print('Book III start, ending',n+1,'weaves',r['weaves'],'loops',r['loops'])
    assert go("endingIds.every(i=>profile.history.includes(i))")
    assert not errors,errors
    browser.close()
