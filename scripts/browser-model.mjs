export const modes = ['thumb','tiles','images'];
export const sources = ['data','public'];
export function decoded(path) {
  try {return decodeURIComponent(path);} catch {return path;}
}
export const clean = path => String(path??'').replace(/^\/+|\/+$/g,'');
export const basename = path => decoded(clean(path).split('/').pop() || 'root');
export const parent = path => clean(path).split('/').slice(0,-1).join('/');
export const samePath = (a,b) => decoded(clean(a))===decoded(clean(b));
export const below = (path,dir) => !dir || decoded(path).startsWith(decoded(dir)+'/');
export const valid = path => typeof path==='string' && !decoded(path).split('/').some(v=>v==='..'||v==='.');
export function parents(path) {
  const dirs=[];
  for(let p=clean(path);p;p=parent(p))dirs.unshift(p);
  return dirs;
}
export function readState(saved={},favorites={},remember=true) {
  const state=remember?saved:{};
  const branches={};
  for(const src of sources){
    const value=state.branches?.[src]??{};
    branches[src]={
      target:valid(value.target)?clean(value.target):'',
      open:new Set((Array.isArray(value.open)?value.open:[]).filter(valid).map(clean).filter(Boolean)),
      scroll:Math.max(0,Number(value.scroll)||0)
    };
  }
  const bookmarks=[];
  for(const b of Array.isArray(saved.bookmarks)?saved.bookmarks:Object.values(favorites)){
    if(!b||!valid(b.path))continue;
    const source=sources.includes(b.source)?b.source:'data',path=clean(b.path);
    if(!bookmarks.some(f=>f.source===source&&samePath(f.path,path)))
      bookmarks.push({source,path,label:String(b.label||basename(path))});
  }
  return {source:sources.includes(state.source)?state.source:'data',branches,bookmarks,
    view:modes.includes(state.view)?state.view:'tiles',historyView:modes.includes(state.historyView)?state.historyView:'thumb',
    folded:!!state.folded,position:state.position??null};
}
export function snapshot(state){
  return {...state,branches:Object.fromEntries(sources.map(k=>[k,{...state.branches[k],open:[...state.branches[k].open]}]))};
}

// A bounded pool reads directory listings. Only visible branches and their
// descendants are walked. The implicit root contributes direct files only.
export class Catalog {
  constructor(browse,lang){
    this.browse=browse;
    this.sort=new Intl.Collator(lang,{numeric:true,sensitivity:'base'}).compare;
    this.cache=new Map();
    this.pending=[];this.running=0;
  }
  pump(){
    while(this.running<4&&this.pending.length){
      const job=this.pending.shift();
      this.running++;
      job.run().then(job.resolve,job.reject).finally(()=>{this.running--;this.pump();});
    }
  }
  get(source,path,refresh=false){
    const key=source+'/'+path;
    if(!refresh&&this.cache.has(key))return this.cache.get(key);
    const run=async()=>{
      const data=await this.browse(source,path);
      if(typeof data.target==='string'&&!samePath(data.target,path))throw Error('Missing folder: '+decoded(path));
      const dirs=(data.dirs??[]).map(clean).filter(p=>valid(p)&&p&&below(p,path)&&!samePath(p,path));
      const files=(data.files??[]).map(src=>({src,name:basename(src)}));
      dirs.sort((a,b)=>this.sort(basename(a),basename(b)));files.sort((a,b)=>this.sort(a.name,b.name));
      return {path,dirs,files,private:data.private,privateDirs:data.privateDirs??[]};
    };
    const job=new Promise((resolve,reject)=>{this.pending.push({run,resolve,reject});this.pump();});
    this.cache.set(key,job);
    job.catch(()=>{if(this.cache.get(key)===job)this.cache.delete(key);});
    return job;
  }
  async collect(source,open,query,current){
    const rows=new Map(),errors=new Map(),queue=[''],seen=new Set(),term=query.trim().toLocaleLowerCase();
    let cursor=0;
    while(cursor<queue.length&&current()){
      const batch=queue.slice(cursor,cursor+4);cursor+=batch.length;
      await Promise.all(batch.map(async path=>{
        if(seen.has(path))return;
        seen.add(path);
        try{
          const node=await this.get(source,path);
          if(!current())return;
          rows.set(path,node);
          for(const dir of node.dirs)if(open.has(dir)||(term&&path))queue.push(dir);
        }catch(e){errors.set(path,e);}
      }));
      if(cursor%160===0)await new Promise(r=>setTimeout(r,0));
    }
    const match=s=>s.toLocaleLowerCase().includes(term);
    const visit=path=>{
      const node=rows.get(path);
      const entry={path,error:errors.get(path),expanded:!!node,dirs:[],files:[]};
      if(node){
        entry.files=term?node.files.filter(f=>match(f.name)):node.files;
        entry.dirs=node.dirs.map(visit).filter(Boolean);
      }
      return !path||!term||entry.files.length||entry.dirs.length||match(basename(path))||entry.error?entry:null;
    };
    return current()?{tree:visit(''),rows,errors}:null;
  }
}

