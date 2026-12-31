"""Playwright regression for actor sheet controls and viewport clipping."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM"),args=["--no-sandbox"])
    for width in (800,1920):
        page=browser.new_page(viewport={"width":width,"height":620})
        page.route("http://test/**",lambda r:r.fulfill(body="<body></body>",content_type="text/html")
            if r.request.url.endswith("/") else r.fulfill(path=root/"scripts"/r.request.url.split("/")[-1],content_type="text/javascript"))
        page.goto("http://test/")
        page.add_style_tag(path=root/"scripts/presentation.css")
        page.evaluate("""async()=>{
          window.events={};
          window.Hooks={once:(k,f)=>f(),on:(k,f)=>events[k]=f};
          window.game={user:{isGM:true},modules:new Map(),i18n:{localize:k=>k}};
          await import('/actor-portrait-actions.mjs');
        }""")
        for gm in (True,False):
            for media in ("img","video"):
                for npc in (True,False):
                    actual=page.evaluate("""([gm,media,npc])=>{
                      game.user.isGM=gm;
                      const app={document:{documentName:'Actor',img:'portrait.webp'}};
                      const wrapper=npc?'<header class="sheet-header"><div class="left">':'<div class="sidebar"><div class="card">';
                      document.body.innerHTML=wrapper+'<div class="portrait" style="position:fixed;bottom:0;right:0"><'+media+' src="data:," width="120" height="24">';
                      events.renderActorSheetV2(app,document.body);
                      document.querySelector('.portrait').dispatchEvent(new Event('pointerenter'));
                      const menu=document.querySelector('.totm-actor-portrait-actions');
                      const r=menu?.getBoundingClientRect();
                      events.closeApplicationV2(app);
                      return [menu?.childElementCount??0,!r || (r.bottom<=innerHeight && r.right<=innerWidth), !menu?.isConnected];
                    }""",[gm,media,npc])
                    assert actual==[(1 if media=="video" else 2) if gm else 0,True,True],actual
        page.close()
    print("16 portrait checks passed")
    from browser import check_browser
    check_browser(browser)
