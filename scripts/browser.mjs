import {Catalog,modes,sources,readState,snapshot,basename,parent,parents,clean,decoded,samePath,below} from './browser-model.mjs';
import {createControlIcon} from './control-icons.mjs';

const ID='totm',get=k=>game.settings.get(ID,k),set=(k,v)=>game.settings.set(ID,k,v);
const local=k=>game.i18n.localize('totm.browser.'+k);
const report=e=>ui.notifications.error(e?.message??String(e));
const fp=()=>foundry.applications.apps.FilePicker.implementation;
const currentHistory=()=>ui['shm-media-sidebar'];
const share=()=>game.modules.shareMedia;
const dialog=()=>foundry.applications.api.DialogV2;
const el=(tag,cls='',text)=>{
  const node=document.createElement(tag);
  if(cls)node.className=cls;
  if(text!=null)node.textContent=text;
  return node;
};
const icons={fold:'chevron-up',unfold:'chevron-down',data:'database',public:'server',up:'turn-up fa-rotate-270',
  newDir:'folder-plus',refresh:'rotate-right',collapse:'angles-up',edit:'bookmark',thumb:'film',tiles:'table-cells-large',
  images:'image',remove:'trash',add:'plus',clear:'broom',fullscreen:'expand',scene:'map',settings:'sliders',
  back:'angle-left',next:'angle-right',private:'eye-slash',visible:'eye',link:'link',selection:'users',fill:'expand',close:'xmark'};
function btn(cmd,label=cmd,text='',symbol=cmd){
  const b=el('button','tt-btn');b.type='button';b.dataset.cmd=cmd;
  b.title=local(label);b.setAttribute('aria-label',b.title);
  if(symbol==='popout'||symbol==='chat')b.append(createControlIcon(symbol==='chat'?'portrait':symbol));
  else if(symbol)b.append(el('i','fa-solid fa-'+icons[symbol]));
  if(text)b.append(el('span','',text));
  return b;
}
const pressed=(button,active)=>button.setAttribute('aria-pressed',String(!!active));
const titleFor=(source,path)=>local(source)+' / '+decoded(path);
const browserFiles=()=>[...Object.keys(CONST.IMAGE_FILE_EXTENSIONS),...Object.keys(CONST.VIDEO_FILE_EXTENSIONS)].map(e=>'.'+e);
let saveQueue=Promise.resolve(),lastSaved;
function store(data){
  lastSaved=data;
  saveQueue=saveQueue.then(()=>set('mediaBrowserState',data)).catch(report);
  return saveQueue;
}

export class LibraryPanel{
  constructor(app,root){
    this.app=app;this.root=root;
    this.state=readState(lastSaved??get('mediaBrowserState')??{},get('mediaBrowserFavorites'),get('rememberMediaBrowserChanges'));
    this.catalog=new Catalog((s,p)=>fp().browse(s,p,{extensions:browserFiles()}),game.i18n.lang);
    this.life=new AbortController();this.version=0;this.editing=false;
    this.observers=new Map();this.historyOpen=false;
    this.fileData=new WeakMap();
  }
  get branch(){return this.state.branches[this.state.source];}
  $(sel){return this.root.querySelector(sel);}
  on(target,key,fn,opts={}){
    target.addEventListener(key,fn,{...opts,signal:this.life.signal});
  }
  init(){
    const root=this.root,s=this.state;
    const frame=this.app.element;
    frame.classList.add('totm-library');
    this.head=el('div','tt-head');
    const tabs=el('div','tt-tabs tt-extra');
    for(const src of sources)tabs.append(btn(src,src,local(src)));
    const path=el('div','tt-path tt-extra');
    this.address=el('input');this.address.type='text';this.address.placeholder='/';
    this.address.setAttribute('aria-label',local('path'));
    this.paths=el('datalist');this.paths.id='totm-directory-paths';
    this.address.setAttribute('list',this.paths.id);path.append(this.paths);
    path.append(btn('up'),this.address,btn('refresh'),btn('newDir'),btn('private'));
    const search=el('label','tt-search tt-extra');
    this.input=el('input');this.input.type='search';this.input.placeholder=local('searchHint');
    search.append(el('span','',local('search')),this.input);
    const tools=this.viewRow(false);
    tools.append(btn('collapse'),btn('fold',s.folded?'unfold':'fold','',s.folded?'unfold':'fold'),btn('edit'));
    this.marks=el('div','tt-marks');
    this.head.append(tabs,path,search,tools,this.marks);
    this.tree=el('div','tt-tree');this.tree.tabIndex=0;
    this.status=el('div','tt-status');this.status.setAttribute('role','status');
    this.grip=el('div','tt-grip');this.grip.title=local('resize');
    this.grip.tabIndex=0;this.grip.setAttribute('role','separator');this.grip.setAttribute('aria-label',local('resize'));
    this.tab=btn('history','history',local('history'),null);
    this.draw=el('aside','tt-draw');this.draw.hidden=true;
    const hrow=this.viewRow(true);hrow.append(btn('clear'));
    this.hist=el('div','tt-hist');
    this.draw.append(hrow,this.hist);
    root.replaceChildren(this.head,this.status,this.tree,this.grip,this.draw,this.tab);
    this.tab.hidden=!get('mediaSidebarSettings').enabled||get('blacklistSettings').includes(game.userId);
    root.classList.toggle('tt-folded',s.folded);
    this.on(root,'click',e=>this.click(e).catch(report));
    this.on(root,'keydown',e=>this.key(e));
    this.on(this.address,'input',e=>{
      if(!e.inputType||e.inputType==='insertReplacementText'){
        const path=clean(this.address.value);
        if([...this.paths.options].some(o=>o.value===path))this.go(path).catch(report);
      }
    });
    this.on(this.address,'blur',()=>{this.address.value=decoded(this.branch.target);});
    this.on(this.input,'input',()=>this.search());
    this.on(this.tree,'scroll',()=>{if(!this.input.value.trim()&&!this.restoring){this.branch.scroll=this.tree.scrollTop;this.save();}this.hideTools();},{passive:true});
    this.on(this.hist,'scroll',()=>this.hideTools(),{passive:true});
    this.on(root,'pointerover',e=>this.hover(e));
    this.on(root,'pointermove',e=>{if(!this.tile&&e.target.closest('.tt-tile'))this.hover(e);});
    this.on(root,'focusin',e=>this.hover(e));
    this.on(root,'pointerout',e=>this.leave(e));
    this.on(root,'focusout',e=>this.leave(e));
    this.on(this.grip,'pointerdown',e=>this.dragHeight(e));
    this.on(this.marks,'pointerdown',e=>this.dragMark(e));
    this.on(document,'pointerdown',e=>{if(!this.float?.contains(e.target)&&!this.tools?.contains(e.target))this.hideTools();}, {capture:true});
    this.on(window,'resize',()=>{this.resize(this.app.position.height);this.place();});
    this.resizer=new ResizeObserver(()=>this.place());this.resizer.observe(this.head);
    this.historyHook=Hooks.on('totm.historyChanged',()=>{if(this.historyOpen)this.renderHistory();});
    this.paintHeader();this.place();
    return this.renderTree({restore:true});
  }
  viewRow(history){
    const row=el('div','tt-view');
    row.append(el('span','',local('mode')));
    const group=el('div','tt-group');
    for(const mode of modes){
      const b=btn('view',mode,'',mode);
      b.dataset.field=history?'historyView':'view';b.dataset.view=mode;
      group.append(b);
    }
    row.append(group,el('div','tt-space'));return row;
  }
  place(){
    if(!this.root?.isConnected||!this.head)return;
    const rect=this.root.getBoundingClientRect();
    this.tab.style.top=Math.max(42,this.head.offsetHeight/2)+'px';
    const flip=rect.left<370&&innerWidth-rect.right>rect.left;
    this.root.classList.toggle('tt-flip',flip);
    this.root.classList.toggle('tt-inset',Math.max(rect.left,innerWidth-rect.right)<370);
  }
  resize(height){
    const max=Math.min(innerHeight-4,innerHeight-Math.max(0,this.app.position.top??0)-2);
    this.app.setPosition({height:Math.min(max,Math.max(300,Math.round(height)))});
    this.save();
  }
  dragHeight(e){
    if(e.button!==0)return;
    e.preventDefault();e.stopPropagation();
    const h=this.app.position.height,y=e.clientY;
    this.grip.setPointerCapture(e.pointerId);
    this.grip.onpointermove=ev=>this.resize(h+ev.clientY-y);
    this.grip.onlostpointercapture=()=>{this.grip.onpointermove=null;};
  }
  save(immediate=false){
    clearTimeout(this.timer);
    const commit=()=>{
      const {top,left,height}=this.app.position;
      if(!this.app.minimized)this.state.position={top,left,height};
      const data=snapshot(this.state);
      return store(get('rememberMediaBrowserChanges')?data:{bookmarks:data.bookmarks});
    };
    if(immediate)return commit();
    this.timer=setTimeout(commit,260);
  }
  destroy(){
    this.version++;this.life.abort();clearTimeout(this.timer);clearTimeout(this.searchTimer);
    this.resizer.disconnect();this.hideTools();
    for(const observer of this.observers.values())observer.disconnect();
    this.observers.clear();Hooks.off('totm.historyChanged',this.historyHook);
    this.catalog.cache.clear();clearInterval(this.clock);
  }
  paintHeader(){
    const s=this.state,path=this.branch.target;
    this.address.value=decoded(path);
    const options=new Set();
    for(const node of this.rows?.values()??[]){
      if(this.branch.open.has(node.path)||!node.path)for(const dir of node.dirs)options.add(dir);
    }
    this.paths.replaceChildren(...Array.from(options,p=>new Option(decoded(p),decoded(p))));
    for(const src of sources)pressed(this.$('[data-cmd="'+src+'"]'),s.source===src);
    for(const b of this.root.querySelectorAll('[data-view]'))pressed(b,b.dataset.view===s[b.dataset.field]);
    this.tree.dataset.mode=s.view;this.hist.dataset.mode=s.historyView;
    this.$('[data-cmd=up]').disabled=!path;
    this.$('[data-cmd=newDir]').disabled=!this.app.canCreateFolder;
    const priv=this.$('[data-cmd=private]');
    priv.disabled=!path||s.source!=='data'||!game.user.isGM||!this.rows?.get(path);
    const hidden=!!this.rows?.get(path)?.private;
    priv.title=local(hidden?'makeVisible':'makePrivate');priv.setAttribute('aria-label',priv.title);
    priv.firstElementChild.className='fa-solid fa-'+icons[hidden?'private':'visible'];
    pressed(this.$('[data-cmd=edit]'),this.editing);
    this.paintMarks();
  }
  paintMarks(){
    const s=this.state;
    const nodes=s.bookmarks.map((b,i)=>{
      const row=el('div','tt-mark');row.dataset.i=String(i);
      const name=btn('go',this.editing?'rename':'go',b.label,null);
      name.title=titleFor(b.source,b.path);name.setAttribute('aria-label',b.label);
      pressed(name,b.source===s.source&&samePath(b.path,this.branch.target));
      row.append(name);
      if(this.editing)row.append(btn('remove'));
      return row;
    });
    this.marks.replaceChildren(...nodes);
    for(const b of this.tree.querySelectorAll('[data-cmd=add]')){
      b.hidden=!this.editing||s.bookmarks.some(x=>x.source===s.source&&samePath(x.path,b.dataset.path));
    }
  }
  rename(button,i){
    const b=this.state.bookmarks[i],input=el('input');
    input.type='text';input.value=b.label;input.maxLength=100;input.setAttribute('aria-label',local('rename'));
    let done=false;
    const finish=keep=>{
      if(done)return;done=true;
      if(keep)b.label=input.value.trim()||basename(b.path);
      button.firstElementChild.textContent=b.label;button.setAttribute('aria-label',b.label);
      input.replaceWith(button);this.save();
    };
    input.onkeydown=e=>{
      e.stopPropagation();
      if(['Escape','Enter'].includes(e.key)){e.preventDefault();finish(e.key==='Enter');}
    };
    input.onblur=()=>finish(true);
    button.replaceWith(input);input.focus();input.select();
  }
  dragMark(e){
    if(this.editing||e.button!==0||!e.isPrimary)return;
    const row=e.target.closest('.tt-mark');if(!row)return;
    e.target.setPointerCapture(e.pointerId);
    const box=this.marks;let over,drag=false;
    this.blockClick=false;
    box.onpointermove=ev=>{
      if(!drag&&Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<6)return;
      if(!drag){
        drag=true;row.classList.add('tt-moving');this.blockClick=true;
      }
      over?.classList.remove('tt-target');
      over=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.tt-mark');
      if(!box.contains(over))over=null;
      if(over!==row)over?.classList.add('tt-target');
    };
    const stop=ev=>{
      box.onpointermove=box.onpointerup=box.onpointercancel=box.onlostpointercapture=null;
      row.classList.remove('tt-moving');over?.classList.remove('tt-target');
      if(ev.type==='pointerup'&&drag&&over&&over!==row){
        const list=this.state.bookmarks;
        list.splice(+over.dataset.i,0,...list.splice(+row.dataset.i,1));this.paintMarks();this.save();
      }
    };
    box.onpointerup=box.onpointercancel=box.onlostpointercapture=stop;
  }

  search(){
    this.version++;clearTimeout(this.searchTimer);
    this.searchTimer=setTimeout(()=>this.renderTree({restore:true}).catch(report),this.input.value?240:0);
  }
  async renderTree({restore=false,reveal=null}={}){
    if(this.life.signal.aborted)return;
    clearTimeout(this.searchTimer);
    const id=++this.version,s=this.state,b=this.branch,term=this.input.value.trim();
    const current=()=>id===this.version&&!this.life.signal.aborted;
    this.status.textContent=local('loading');
    const result=await this.catalog.collect(s.source,b.open,term,current);
    if(!result||!current())return;
    this.rows=result.rows;
    if(!term&&!result.errors.size){
      if(!this.rows.has(b.target))b.target='';
      for(const path of b.open){
        const owner=this.rows.get(parent(path));
        if(owner&&!owner.dirs.includes(path))b.open.delete(path);
      }
    }
    const frag=document.createDocumentFragment();
    const append=(entry,depth)=>{
      const {path,files,dirs,expanded,error}=entry;
      if(path){
        const row=el('div','tt-folder');row.dataset.path=path;
        row.style.setProperty('--level',Math.min(depth,7));
        const name=btn('dir','folders',basename(path),null);name.dataset.path=path;
        name.prepend(el('i','fa-solid fa-folder'+(expanded?'-open':'')));
        name.title=decoded(path);name.setAttribute('aria-label',basename(path));
        name.setAttribute('aria-expanded',String(expanded));pressed(name,path===b.target);
        const plus=btn('add');plus.dataset.path=path;plus.hidden=true;
        row.append(name,plus);frag.append(row);
      }
      if(error){frag.append(el('div','tt-empty',error.message));return;}
      if(files.length){
        const group=this.files(files,false);group.style.setProperty('--level',Math.min(depth+1,7));frag.append(group);
      }
      if(expanded&&!files.length&&!dirs.length)frag.append(el('div','tt-empty',local(term?'emptySearch':'empty')));
      for(const sub of dirs)append(sub,depth+1);
    };
    append(result.tree,-1);
    const scroll=restore?(term?0:b.scroll):this.tree.scrollTop;
    this.hideTools();this.restoring=true;
    this.tree.replaceChildren(frag);this.watch(this.tree);
    this.status.textContent=result.errors.size?local('incomplete'):'';
    this.paintHeader();this.tree.scrollTop=scroll;
    if(reveal!==null){
      const target=[...this.tree.querySelectorAll('.tt-folder')].find(v=>v.dataset.path===reveal);
      if(target)this.tree.scrollTop+=target.getBoundingClientRect().top-this.tree.getBoundingClientRect().top;
      else this.tree.scrollTop=0;
    }
    this.restoring=false;
    if(!term)b.scroll=this.tree.scrollTop;
    this.save();
  }
  async go(path,source=this.state.source){
    if(this.life.signal.aborted)return;
    const id=++this.version;clearTimeout(this.searchTimer);
    this.input.value='';this.status.textContent=local('loading');
    const chain=[];let current='';
    try{
      for(const p of parents(path)){
        const folder=await this.catalog.get(source,current);
        if(id!==this.version)return;
        current=folder.dirs.find(dir=>samePath(dir,p));
        if(!current)throw Error(local('missing')+' '+decoded(p));
        chain.push(current);
      }
    }catch(error){
      if(id===this.version){this.status.textContent='';this.address.value=decoded(this.branch.target);report(error);await this.renderTree({restore:true});}
      return;
    }
    this.state.source=source;
    for(const dir of chain)this.branch.open.add(dir);
    this.branch.target=current;
    await this.renderTree({reveal:current});
  }
  async toggle(path){
    if(this.input.value.trim())return this.go(path);
    const b=this.branch;
    if(b.open.has(path)){
      b.open.delete(path);
      if(b.target===path||below(b.target,path))b.target=parent(path);
    }else{
      b.open.add(path);b.target=path;
    }
    await this.renderTree();
  }
  async create(){
    if(!this.app.canCreateFolder)return;
    const source=this.state.source,folder=this.branch.target;
    const name=await dialog().prompt({
      window:{title:local('newDir')},content:'<input type="text" name="dirname" required autofocus>',
      ok:{callback:(_e,button)=>button.form.elements.dirname.value.trim()},rejectClose:false
    });
    if(!name||this.life.signal.aborted)return;
    if(/[\\/%]/.test(name)||['.','..'].includes(name))throw Error(local('invalid'));
    const path=[decoded(folder),name].filter(Boolean).join('/');
    await fp().createDirectory(source,path);
    await this.catalog.get(source,folder,true);
    if(!this.life.signal.aborted)await this.go(path,source);
  }
  async privacy(){
    const path=this.branch.target,source=this.state.source,row=this.rows.get(path);
    if(!game.user.isGM||!path||source!=='data'||!row)return;
    const yes=await dialog().confirm({window:{title:local(row.private?'makeVisible':'makePrivate')},
      content:foundry.utils.escapeHTML(decoded(path)),rejectClose:false});
    if(!yes||this.life.signal.aborted)return;
    await fp().configurePath(source,path,{private:!row.private});
    this.catalog.cache.clear();await this.renderTree();
  }
  files(files,history){
    const group=el('div','tt-files');
    for(const f of files){
      const tile=el('div','tt-tile'),video=share().utils.isVideo(f.src);
      const media=el('button','tt-preview');media.type='button';media.dataset.cmd='preview';
      media.title=f.name;media.setAttribute('aria-label',f.name);
      const picture=el(video?'video':'img');picture.dataset.src=f.src;
      if(video){picture.muted=true;picture.preload='metadata';picture.playsInline=true;}
      else {picture.alt='';picture.decoding='async';}
      picture.onerror=()=>{picture.hidden=true;media.classList.add('tt-broken');};
      media.append(picture,el('span','tt-name',f.name));
      if(video)media.append(el('i','fa-solid fa-circle-play tt-play'));
      this.fileData.set(tile,{...f,video});tile.append(media);
      if(history){
        const meta=el('div','tt-meta'),stamp=el('time');
        stamp.dataset.at=f.timestamp;stamp.textContent=foundry.utils.timeSince(f.timestamp);
        const recipients=(f.settings?.targetUsers??[]).map(id=>game.users.get(id)?.name).filter(Boolean);
        const users=el('i','fa-solid fa-'+(recipients.length?'user':'user-slash'));
        users.title=recipients.join(', ')||local('noPlayers');
        users.setAttribute('aria-label',users.title);
        meta.append(users,stamp);tile.append(meta);
      }
      group.append(tile);
    }
    return group;
  }
  watch(area){
    this.observers.get(area)?.disconnect();
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries)if(isIntersecting&&target.isConnected&&target.dataset.src){
        observer.unobserve(target);target.src=target.dataset.src;delete target.dataset.src;
      }
    },{root:area,rootMargin:'240px 0px'});
    area.querySelectorAll('[data-src]').forEach(node=>observer.observe(node));
    this.observers.set(area,observer);
  }
  renderHistory(){
    this.hideTools();
    const scroll=this.hist.scrollTop;
    const list=[...(game['shm-media-collection']??[])].filter(m=>m.src)
      .sort((a,b)=>b.timestamp-a.timestamp).map(m=>({...m,name:basename(m.src.split(/[?#]/)[0])}));
    this.hist.replaceChildren(list.length?this.files(list,true):el('div','tt-empty',local('empty')));
    this.hist.scrollTop=scroll;this.watch(this.hist);
    this.$('[data-cmd=clear]').disabled=!list.length;
  }
  history(){
    this.historyOpen=!this.historyOpen;
    this.draw.hidden=!this.historyOpen;
    this.root.classList.toggle('tt-open',this.historyOpen);
    pressed(this.tab,this.historyOpen);this.place();clearInterval(this.clock);
    if(this.historyOpen){
      this.renderHistory();
      this.clock=setInterval(()=>{
        for(const node of this.hist.querySelectorAll('time'))node.textContent=foundry.utils.timeSince(+node.dataset.at);
      },60000);
    }else{
      this.observers.get(this.hist)?.disconnect();this.hist.replaceChildren();
    }
  }
  key(e){
    if(e.target===this.address&&e.key==='Enter'){
      e.preventDefault();this.go(clean(this.address.value.trim())).catch(report);
    }
    if(e.target===this.grip&&['ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();this.resize(this.app.position.height+(e.key==='ArrowDown'?20:-20));
    }
    if(e.key==='Escape'){
      if(this.float)this.hideTools();
      else if(this.input.value){this.input.value='';this.search();}
      else if(this.editing){this.editing=false;this.paintHeader();}
      else return;
      e.stopPropagation();e.preventDefault();
    }
  }
  settings(file){
    const {utils,settings}=share();
    const own=foundry.utils.getProperty(settings.get('mediaBrowserConfig')??{},utils.escapeSource(file.src))??{};
    return foundry.utils.mergeObject(settings.get('mediaSettings'),own,{inplace:false});
  }
  async show(file,mode,alternate){
    if(!file||!game.user.isGM||this.sending||mode==='chat'&&file.video)return;
    const {utils,layers,shareables}=share();
    const preview=mode==='preview';
    if(preview)mode='popout';
    const opts={...utils.getMediaSettings(file.src,mode,this.settings(file)),src:file.src};
    if(preview)return new layers.popout(opts).render({force:true});
    this.sending=true;
    try{
      const scene=mode==='scene';
      await shareables.manager.dispatch({...opts,mode,optionName:scene?'display':'users',
        optionValue:scene?(alternate?'fill':'fit'):(alternate?'selection':'all')});
    }finally{this.sending=false;}
  }

  hideTools(){
    clearTimeout(this.leaveTimer);
    this.tools?.remove();this.float?.remove();this.tools=this.float=this.tile=this.activeButton=null;
  }
  leave(e){
    if(!this.tile)return;
    const dest=e.relatedTarget;
    if(dest instanceof Node&&(this.tile.contains(dest)||this.float?.contains(dest)))return;
    if(!this.float?.classList.contains('tt-pinned'))this.leaveTimer=setTimeout(()=>this.hideTools(),160);
  }
  hover(e){
    if(this.float?.contains(e.target)){clearTimeout(this.leaveTimer);return;}
    if(this.float?.classList.contains('tt-pinned'))return;
    const tile=e.target.closest('.tt-tile');if(!tile)return;
    clearTimeout(this.leaveTimer);
    if(this.tile!==tile){
      this.hideTools();this.tile=tile;
      const tools=this.tools=el('div','tt-tools'),file=this.fileData.get(tile);
      for(const cmd of ['settings','popout','fullscreen','chat','scene']){
        if(cmd==='chat'&&file.video)continue;
        tools.append(btn(cmd));
      }
      tile.append(tools);
    }
    const b=e.target.closest('.tt-tools button');
    if(b&&this.activeButton!==b){
      if(this.float?.classList.contains('tt-pinned'))return;
      this.activeButton=b;this.float?.remove();this.float=null;
      if(b.dataset.cmd!=='settings')this.menu(b,false);
    }
  }
  menu(button,settings){
    const file=this.fileData.get(this.tile),mode=button.dataset.cmd;
    this.float?.remove();
    const box=this.float=el('div','tt-fly');
    if(settings){
      box.classList.add('tt-pinned');
      const config=this.settings(file);
      for(const section of ['fullscreen','popout','video']){
        if(section!=='fullscreen'&&!file.video)continue;
        box.append(el('strong','',local(section)));
        for(const [key,value] of Object.entries(config[section]??{})){
          const label=el('label'),check=el('input');check.type='checkbox';check.checked=value;
          check.onchange=async()=>{
            const {utils,settings:store}=share();check.disabled=true;
            try{
              const data=store.get('mediaBrowserConfig')??{};
              foundry.utils.setProperty(data,[utils.escapeSource(file.src),section,key].join('.'),check.checked);
              await store.set('mediaBrowserConfig',data);
            }catch(e){check.checked=!check.checked;report(e);}finally{check.disabled=false;}
          };
          label.append(check,game.i18n.localize('share-media.ui.settings.'+key+'.label'));box.append(label);
        }
      }
      if(file.id){
        const remove=btn('deleteMedia','deleteMedia',local('deleteMedia'),'remove');box.append(remove);
      }
    }else{
      const k=mode==='scene'?'fill':'selection';
      const alt=btn('alt',k,local(k),k);alt.dataset.mode=mode;box.append(alt);
    }
    this.root.append(box);
    const base=this.root.getBoundingClientRect(),r=button.getBoundingClientRect(),bounds=box.getBoundingClientRect();
    const horizontal=button.closest('[data-mode="thumb"]');
    let x=horizontal?r.right-bounds.width:r.right+2,y=horizontal?r.bottom+2:r.top;
    if(x+bounds.width>innerWidth-5)x=r.left-bounds.width-2;
    if(y+bounds.height>innerHeight-5)y=horizontal?r.top-bounds.height-2:r.bottom-bounds.height;
    box.style.left=Math.max(2,x)-base.left+'px';box.style.top=Math.max(2,y)-base.top+'px';
  }
  async click(e){
    const b=e.target.closest('[data-cmd]');if(!b||b.disabled)return;
    const {cmd,path,field,view,mode}=b.dataset,s=this.state;
    const index=Number(b.closest('.tt-mark')?.dataset.i);
    if(cmd==='settings'){
      if(this.float?.classList.contains('tt-pinned'))this.hideTools();
      else this.menu(b,true);
      return;
    }
    const file=this.fileData.get(b.closest('.tt-tile')??this.tile);
    if(cmd==='preview')return this.show(file,cmd);
    // Keep the hovered button mounted so a click cannot re-trigger its flyout.
    if(this.tools?.contains(b)&&['popout','fullscreen','chat','scene'].includes(cmd)){
      this.float?.remove();this.float=this.activeButton=null;
      return this.show(file,cmd,e.shiftKey);
    }
    this.hideTools();
    switch(cmd){
      case 'alt':return this.show(file,mode,true);
      case 'deleteMedia':return currentHistory().deleteMedia(file.id);
      case 'view':
        s[field]=view;this.paintHeader();this.save();return;
      case 'data':case 'public':
        if(s.source===cmd)return;
        this.input.value='';s.source=cmd;await this.renderTree({restore:true});return;
      case 'up':return this.go(parent(this.branch.target));
      case 'refresh':this.catalog.cache.clear();return this.renderTree();
      case 'private':return this.privacy();
      case 'newDir':return this.create();
      case 'dir':return this.toggle(path);
      case 'collapse':
        this.input.value='';this.branch.open.clear();this.branch.target='';
        return this.renderTree({reveal:''});
      case 'edit':
        this.editing=!this.editing;this.paintHeader();return;
      case 'fold':
        s.folded=!s.folded;this.root.classList.toggle('tt-folded',s.folded);
        b.replaceWith(btn('fold',s.folded?'unfold':'fold','',s.folded?'unfold':'fold'));this.save();return;
      case 'history':return this.history();
      case 'clear':
        if(await dialog().confirm({window:{title:local('clear')},content:local('confirmClear'),rejectClose:false}))
          await currentHistory().deleteHistory();
        return;
      case 'go':
        if(this.blockClick&&e.detail){this.blockClick=false;return;}
        if(this.editing)return this.rename(b,index);
        return this.go(s.bookmarks[index].path,s.bookmarks[index].source);
      case 'remove':if(!this.editing)return;s.bookmarks.splice(index,1);break;
      case 'add':
        if(!this.editing||s.bookmarks.some(x=>x.source===s.source&&samePath(x.path,path)))return;
        s.bookmarks.push({source:s.source,path,label:basename(path)});break;
      default:return;
    }
    this.paintMarks();this.save();
  }
}

export function browserClass(){
  const {ApplicationV2,HandlebarsApplicationMixin}=foundry.applications.api;
  return class MediaBrowser extends HandlebarsApplicationMixin(ApplicationV2){
    static DEFAULT_OPTIONS={
      id:'shm-media-browser',window:{title:'share-media.ui.browser.label',icon:'fa-solid fa-photo-film',resizable:false},
      position:{width:560,height:660}
    };
    static PARTS={library:{template:'modules/totm/templates/ui/browser-body.hbs'}};
    static _instance=null;
    static get implementation(){
      const cls=CONFIG.shareMedia.ui.MediaBrowser;
      return cls===this||cls.prototype instanceof this?cls:this;
    }
    constructor(options={}){
      super(options);
      if(MediaBrowser._instance)return MediaBrowser._instance;
      MediaBrowser._instance=this;
    }
    static openFromSceneControl(){
      if(!game.user.isGM)return;
      const active=game.canvas?.activeLayer?.options?.name??game.canvas?.activeLayer?.name;
      if(active&&active!=='shm-media-layer')this.previous=active;
      this.fromControl=true;
      game.canvas?.['shm-media-layer']?.activate();
      return (this._instance??new this()).render({force:true});
    }
    get target(){return this.panel?.branch.target??'';}
    get canCreateFolder(){
      const path=this.target;
      if(this.panel.state.source!=='data'||!game.user.isGM||game.user.can('FILES_UPLOAD')===false)return false;
      const [type,id]=path.split('/');
      if(['worlds','systems','modules'].includes(type)&&!id)return false;
      if(type==='worlds')return game.world.id===id;
      if(type==='systems')return id===game.system.id&&!!game.system.flags?.canUpload;
      if(type==='modules')return !!game.modules.get(id)?.flags?.canUpload;
      return true;
    }
    async _onRender(context,options){
      await super._onRender(context,options);
      if(this.panel){await this.panel.save(true);this.panel.destroy();}
      this.panel=new LibraryPanel(this,this.element.querySelector('.tt-library'));
      const pos=this.panel.state.position??{};
      const width=Math.min(560,innerWidth-8),height=Math.min(Math.max(300,pos.height||660),innerHeight-8);
      this.element.classList.add('totm-library');
      this.setPosition({width,height,left:Math.max(0,Math.min(pos.left??(innerWidth-width)/2,innerWidth-width)),
        top:Math.max(0,Math.min(pos.top??(innerHeight-height)/2,innerHeight-height))});
      await this.panel.init();
    }
    _onPosition(position){
      super._onPosition(position);
      this.panel?.place();
    }
    async _preClose(opts){
      await super._preClose(opts);
      await this.panel?.save(true);
    }
    _onClose(opts){
      this.panel?.destroy();this.panel=null;
      super._onClose(opts);
      if(MediaBrowser._instance===this)MediaBrowser._instance=null;
      if(MediaBrowser.fromControl){
        MediaBrowser.fromControl=false;
        const controls=ui.controls,previous=MediaBrowser.previous;MediaBrowser.previous=null;
        if(controls?.control?.name==='shm-media-layer'&&previous&&controls.controls?.[previous])
          void controls.activate({control:previous});
      }
    }
  };
}
