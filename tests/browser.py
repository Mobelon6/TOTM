"""Chromium interaction tests for the shipped media browser with mocked Foundry services."""
import json
from pathlib import Path
from playwright.sync_api import expect

def check_browser(browser):
    root=Path(__file__).resolve().parents[1]
    page=browser.new_page(viewport={"width":1500,"height":920})
    page.set_default_timeout(4000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    def route(r):
        name=r.request.url.rsplit('/',1)[1]
        if name.endswith('.mjs'):
            r.fulfill(path=root/'scripts'/name,content_type='text/javascript')
        elif name:
            r.fulfill(body='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="90"><rect width="100" height="90" fill="teal"/></svg>',content_type='image/svg+xml')
        else:
            r.fulfill(body='<body class="theme-dark"><main id="shm-media-browser"><div class="window-content"><section class="tt-library"></section></div></main></body>',content_type='text/html')
    page.route("http://test/**",route)
    page.goto('http://test/')
    for sheet in ['share-media.css','scripts/presentation.css','scripts/browser.css']:
        page.add_style_tag(path=root/sheet)
    page.add_style_tag(content='body{background:#444}main{display:flex;position:absolute;background:#110e19} .window-content{flex:1;min-width:0} input{font-size:13px}')
    page.evaluate("""async words=>{
      const folders={'':['A','B','C'],A:['A/Sub'],'A/Sub':['A/Sub/Deep'],B:[],C:[]};
      window.sent=[];window.preview=[];window.browsed=[];window.calls=[];
      window.state={mediaBrowserFavorites:{a:{path:'A/',label:'First'},b:{path:'B/',label:'Second'}},
        rememberMediaBrowserChanges:true,mediaSidebarSettings:{enabled:true},blacklistSettings:[],
        mediaSettings:{fullscreen:{darkness:true},popout:{},video:{mute:true}},mediaBrowserConfig:{}};
      const events=new Map();
      window.Hooks={on:(k,f)=>events.set(k,f),off:k=>events.delete(k),callAll:k=>events.get(k)?.()};
      window.CONST={IMAGE_FILE_EXTENSIONS:{webp:1},VIDEO_FILE_EXTENSIONS:{mp4:1}};
      window.ui={notifications:{error:e=>calls.push(e)},'shm-media-sidebar':{deleteHistory:()=>{
        game['shm-media-collection']=[];Hooks.callAll('totm.historyChanged');
      }}};
      const settings={get:(_id,k)=>state[k],set:async(_id,k,v)=>{state[k]=structuredClone(v)}};
      window.game={i18n:{lang:'ru',localize:k=>words[k.split('.').at(-1)]||k},settings,
        user:{isGM:true,can:()=>true},users:{get:id=>({name:'Player'})},modules:{shareMedia:{
          utils:{isVideo:s=>s.endsWith('.mp4'),getMediaSettings:(s,m,v)=>v[m],escapeSource:s=>s},
          settings:{get:k=>state[k],set:(k,v)=>settings.set('totm',k,v)},layers:{popout:class{
            constructor(opts){this.opts=opts}render(){preview.push(this.opts)}
          }},shareables:{manager:{dispatch:async o=>sent.push(o)}}
        }},'shm-media-collection':[{id:'entry',src:'A/pic.webp',settings:{targetUsers:['u']},timestamp:1}]};
      class Base{
        constructor(){this.element=document.querySelector('main');this.position={height:500};}
        setPosition(pos){Object.assign(this.position,pos);for(const [k,v] of Object.entries(pos))this.element.style[k]=v+'px';this._onPosition(pos);}
        _onPosition(){} _onRender(){} _preClose(){} _onClose(){}
      }
      window.foundry={utils:{timeSince:()=>'-1m',getProperty:()=>null,mergeObject:(a,b)=>({...a,...b})},
        applications:{api:{ApplicationV2:Base,HandlebarsApplicationMixin:c=>c,DialogV2:{confirm:async()=>true}},
        apps:{FilePicker:{implementation:{browse:async(s,p)=>{
          browsed.push(p);
          const files=p==='A'?['A/pic.webp','A/video.mp4']:p==='A/Sub/Deep'?['A/Sub/Deep/Needle.webp']:p==='B'?Array.from({length:60},(_,i)=>'B/'+i+'.webp'):[];
          return {target:p,files,dirs:s==='public'?['core']:folders[p]||[]};
        }}}}}};
      const {browserClass}=await import('/browser.mjs');
      const Browser=browserClass();
      window.openBrowser=async()=>{window.app=new Browser();await app._onRender({},{});};
      window.closeBrowser=async()=>{await app._preClose({});app._onClose({});};
      await openBrowser();
    }""",json.loads((root/'languages/ru.json').read_text())['totm']['browser'])
    def cmd(k):
        return page.locator('[data-cmd="'+k+'"]').first
    def folder(k):
        return page.locator('[data-cmd=dir][data-path="'+k+'"]')
    def view(field,mode):
        return page.locator('[data-field="'+field+'"][data-view="'+mode+'"]')
    tree=page.locator('.tt-tree')
    first=tree.locator('.tt-preview').first
    folder('A').click()
    expect(first).to_be_visible()
    expect(folder('A/Sub')).to_be_visible()
    first.click()
    assert page.evaluate('preview.length===1 && sent.length===0')
    first.hover()
    expect(cmd('popout')).to_be_visible()
    assert cmd('popout').bounding_box()['y']<cmd('fullscreen').bounding_box()['y']
    cmd('popout').click()
    assert page.evaluate("sent.length===1 && sent[0].optionValue==='all'")
    first.hover()
    cmd('fullscreen').hover()
    cmd('alt').click()
    assert page.evaluate("sent.length===2 && sent[1].optionValue==='selection' && sent[1].darkness")
    tree.locator('.tt-preview').nth(1).hover()
    expect(page.locator('[data-cmd=chat]')).to_have_count(0)
    view('view','thumb').click()
    first.hover()
    assert cmd('popout').bounding_box()['x']<cmd('fullscreen').bounding_box()['x']
    search=page.locator('.tt-search input')
    search.fill('needle')
    expect(tree.locator('[title="Needle.webp"]')).to_be_visible()
    assert page.evaluate("!browsed.includes('B') && !browsed.includes('C')")
    search.fill('')
    expect(tree.locator('[title="Needle.webp"]')).to_have_count(0)
    expect(first).to_be_visible()
    cmd('edit').click()
    expect(page.locator('[data-cmd=add][data-path=A]')).to_be_hidden()
    page.locator('[data-cmd=add][data-path=C]').click()
    cmd('go').click()
    editor=page.locator('.tt-mark input')
    editor.fill('Renamed');editor.press('Enter')
    expect(cmd('go')).to_have_text('Renamed')
    cmd('go').click();editor.fill('Cancel');editor.press('Escape')
    expect(cmd('go')).to_have_text('Renamed')
    page.locator('.tt-mark [data-cmd=remove]').last.click()
    cmd('edit').click()
    expect(page.locator('[data-cmd=remove]')).to_have_count(0)
    marks=page.locator('.tt-mark')
    src=marks.nth(1).bounding_box();dest=marks.nth(0).bounding_box()
    page.mouse.move(src['x']+8,src['y']+7);page.mouse.down()
    page.mouse.move(dest['x']+8,dest['y']+7,steps=12);page.mouse.up()
    expect(marks.first).to_have_text('Second')
    assert page.evaluate("!app.panel.branch.open.has('B')")
    cmd('go').click()
    expect(folder('B')).to_have_attribute('aria-expanded','true')
    expect(folder('A')).to_have_attribute('aria-expanded','true')
    cmd('history').click()
    expect(page.locator('.tt-hist time')).to_have_text('-1m')
    view('historyView','images').click()
    expect(page.locator('.tt-hist')).to_have_attribute('data-mode','images')
    expect(tree).to_have_attribute('data-mode','thumb')
    cmd('clear').click()
    expect(page.locator('.tt-hist .tt-tile')).to_have_count(0)
    cmd('history').click()
    grip=page.locator('.tt-grip').bounding_box()
    page.mouse.move(grip['x']+70,grip['y']+6);page.mouse.down()
    page.mouse.move(grip['x']+70,grip['y']-70,steps=8);page.mouse.up()
    assert page.evaluate('app.position.height<620 && app.position.width===560')
    cmd('fold').click()
    expect(search).to_be_hidden()
    page.evaluate('async()=>{await closeBrowser();await openBrowser()}')
    expect(search).to_be_hidden()
    expect(marks.first).to_have_text('Second')
    expect(marks.last).to_have_text('Renamed')
    expect(folder('B')).to_have_attribute('aria-expanded','true')
    assert page.evaluate("app.panel.state.historyView==='images' && app.panel.state.view==='thumb'")
    cmd('fold').click()
    cmd('public').click();expect(folder('core')).to_be_visible()
    cmd('data').click();expect(folder('A')).to_be_visible()
    cmd('collapse').click();expect(tree.locator('.tt-tile')).to_have_count(0)
    page.set_viewport_size({"width":800,"height":600})
    cmd('history').click()
    rect=page.locator('.tt-draw').bounding_box()
    assert rect['x']>=0 and rect['x']+rect['width']<=800
    assert not errors,errors
    assert not page.evaluate('calls'),page.evaluate('calls')
    page.close()
    print('TOTM browser passed: tree, search, sharing, drag, edit, resize, independent history and persistence')

