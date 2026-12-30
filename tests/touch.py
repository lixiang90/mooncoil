"""Check real touch gestures in emulated portrait and landscape viewports."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    for width, height in [(390,844),(844,390)]:
        page = browser.new_page(viewport={"width":width,"height":height},
                                has_touch=True,is_mobile=True,offline=True)
        errors = []
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto((Path.cwd()/'Mooncoil.html').as_uri())
        page.wait_for_timeout(800)
        page.get_by_text('开始游戏',exact=True).tap()
        page.wait_for_timeout(500)
        page.get_by_text('踏入庭院',exact=True).tap()
        page.wait_for_function("mode==='play'")
        session = page.context.new_cdp_session(page)
        def touch(name,x=None,y=None):
            points=[] if x is None else [{"x":x,"y":y,"id":1}]
            session.send("Input.dispatchTouchEvent",{"type":name,"touchPoints":points})
        touch("touchStart",90,200)
        touch("touchMove",90 if width<height else 160,270 if width<height else 200)
        page.wait_for_function('run.food===1',timeout=1600)
        touch("touchEnd")
        page.locator('#dash').tap()
        assert page.evaluate('B.p.cd>1')
        page.get_by_role('button',name="暂停  Esc").tap(timeout=2000)
        page.wait_for_function("mode==='pause'")
        page.get_by_text("继续游戏",exact=True).tap()
        assert page.evaluate("mode==='play'")
        page.evaluate("profile.unlocked=1;title()")
        page.get_by_text("篇章选择",exact=True).tap()
        page.get_by_text("星海远航",exact=True).tap()
        page.get_by_text("登上纸船",exact=True).tap()
        page.wait_for_timeout(330)
        page.get_by_text("选择星术",exact=True).tap()
        page.get_by_text("蜕影",exact=True).tap()
        page.wait_for_function("mode==='play'")
        page.evaluate("B.energy=100")
        page.locator('#cast').tap(timeout=2500)
        assert page.evaluate('run.casts===1&&B.mirror>9&&B.p.cd===0')
        page.locator('#dash').tap(timeout=2500)
        assert page.evaluate('B.p.cd>1.0')
        assert page.evaluate('profile.pending.chapter===0&&profile.voyage.chapter===3')
        page.evaluate('profile.unlocked=2;title()')
        for name in ['篇章选择','归晓之城','走出车站','选择星术','天火']:
            page.wait_for_function('performance.now()>choiceTime')
            page.get_by_text(name,exact=True).tap(timeout=2500)
        page.wait_for_function("mode==='play'&&run.chapter===7")
        touch("touchStart",90,200)
        touch("touchMove",90 if width<height else 160,270 if width<height else 200)
        page.wait_for_function('run.thread===1',timeout=2300)
        touch("touchEnd")
        assert page.locator('.threadMeter').is_visible()
        assert page.evaluate('profile.pending.chapter===0&&profile.voyage.chapter===3&&profile.dawn.chapter===7')
        assert not errors,errors
        print(width, height, "passed touch checks")
        page.close()
    browser.close()
