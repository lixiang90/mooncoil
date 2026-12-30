from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
root=Path.cwd()
game = root / (sys.argv[1] if len(sys.argv)>1 else 'Mooncoil.html')
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 t=b.new_page(viewport=dict(width=1280,height=720))
 errors=[]
 t.on('pageerror',lambda e:errors.append(e.stack))
 t.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 def go(s):return t.evaluate(s)
 def key(k,expect=None):
  t.keyboard.press(k)
  if expect: wait(expect)
 def wait(m):
  t.wait_for_function('mode==="'+m+'"',timeout=2200)
 def click(s,m=None):
  t.get_by_text(s,exact=True).first.click(timeout=3000)
  if m: wait(m)
 def perf(n=100):
  print('perf',go('''async()=>{const ts=[];for(let k=0;k<'''+str(n)+''';k++)ts.push(await new Promise(requestAnimationFrame));let a=ts.slice(1).map((v,i)=>v-ts[i]).sort((x,y)=>x-y);return [Math.round(1000*a.length/(ts.at(-1)-ts[0])),a[Math.floor(a.length*.5)],a[Math.floor(a.length*.95)]]}'''))
 if game.name=='Mooncoil.html':
  t.context.set_offline(True)
 t.goto(game.as_uri())
 wait('home');perf(60)
 click('游戏设置','settings')
 key('ArrowLeft');assert go('opt.volume')==5
 key('m');assert go('opt.mute')
 key('m');assert not go('opt.mute')
 key('Escape','home')
 click('回响图鉴','codex');click('异兽　0 / 34');key('Escape','home')
 click('开始游戏','story');t.wait_for_timeout(350);click('玩法说明','guide');key('Escape','story');t.wait_for_timeout(300)
 print('audio',go('tracks.map(a=>[a.readyState,a.currentTime,a.paused,a.volume])'))
 assert go('tracks[0].currentTime>0')
 click('踏入庭院','play')
 key('ArrowRight')
 t.wait_for_timeout(650)
 t.wait_for_function("run.food===1",timeout=1200)
 key('ArrowDown');t.wait_for_timeout(255)
 print('direction',go('[B.p.x,B.p.y,B.p.a]'))
 assert 1.5<go('B.p.a')<1.6
 key('Space');t.wait_for_timeout(170)
 assert go('B.p.cd')>1.8
 key('Escape','pause')
 state=go('B.t')
 t.wait_for_timeout(200)
 assert state==go('B.t')
 click('保存并退出','ask');click('退出','home')
 old=go('profile.pending')
 t.reload();wait('home')
 click('继续旅途','save')
 click('回到房间','play')
 assert old==go('run')
 t.mouse.move(1120,360);t.mouse.down();t.wait_for_timeout(600);t.mouse.up()
 t.wait_for_function("run.food===1",timeout=1200)
 perf()
 print('audio',go('tracks.map(a=>[a.readyState,a.currentTime,a.paused,a.volume])'))
 assert go('tracks[1].currentTime>0')
 key('Escape','pause')
 click('放弃旅途','ask');click('结算','results');t.wait_for_timeout(470)
 click('再度启程','keepsake')
 t.locator('.card').first.click();wait('play')
 assert go('run.max')==6
 go('run.chapter=2;run.room=5;run.len=48;run.max=8;run.hp=8;run.items={wind:2,twins:1,shield:1,trail:2,thorns:1,bird:2,nova:3};startBattle();B.unstarted=false;B.p.guard=50;input.pointer={x:351,y:134}')
 perf(160)
 key('Escape','pause')
 test=(root/'tests/run.js').read_text('utf-8')
 for i in range(3):
  r=t.evaluate(test,dict(strategy="steer",seed=412,ending=i,carry=True,trials=True))
  assert r['finished'] and r['mode']=='results' and r['ending']==33+i,r
  print('Ending',i+1,r['k'],'kills',r['loops'],'loops',r['seconds'],'seconds')
 r=t.evaluate(test,dict(strategy='idle',seed=412))
 assert not r['finished'] and r['mode']=='results',r
 assert not go('profile.pending')
 t.reload()
 wait('home')
 assert go('profile.history.filter(id=>endingIds.includes(id)).length')==3
 click('开始游戏','keepsake')
 click('普通模式')
 assert go('night()')
 t.locator('.card').first.click()
 wait('play')
 assert go('B.waves')==4
 assert not errors,errors
 print('Passed all interactions.')
 b.close()
