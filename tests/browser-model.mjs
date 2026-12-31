import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readState,snapshot,Catalog,parents,samePath} from '../scripts/browser-model.mjs';
import {routeImage,installNativeShare} from '../scripts/native-share.mjs';

test('legacy bookmarks, independent views, scroll and expansion survive round trip',()=>{
  const state=readState({},[{path:'A/'},{path:'A',label:'duplicate'},{path:'A',source:'public'},{path:'bad/../path'}]);
  assert.equal(state.bookmarks.length,2);
  assert.deepEqual(parents('A/B/C'),['A','A/B','A/B/C']);
  assert.ok(samePath('Maps/White%20Hall','Maps/White Hall/'));
  state.branches.data.open.add('A');state.branches.data.open.add('A/B');
  state.branches.data.scroll=23;state.folded=true;state.view='images';
  state.bookmarks[0].label='rename';state.bookmarks.reverse();
  const saved=JSON.parse(JSON.stringify(snapshot(state)));
  assert.deepEqual(readState(saved),state);
  const reset=readState(saved,{},false);
  assert.equal(reset.folded,false);assert.deepEqual(reset.bookmarks,state.bookmarks);
});
test('recursive search only visits open roots once, raw browsing skips closed children',async()=>{
  const calls=[];
  const cat=new Catalog(async(source,path)=>{
    calls.push(path);
    const dirs={'':['A','other'],A:['A/B','A/C'],'A/B':['A/B/deep'],'A/C':['A/C/side']}[path]??[];
    return {dirs,files:[path+'/image.webp',path+'/other.png']};
  },'ru');
  const open=new Set(['A','A/C']);
  const browse=q=>cat.collect('data',open,q,()=>true);
  const tree=(await browse('')).tree;
  assert.equal(tree.dirs.length,2);
  assert.deepEqual(calls,['','A','A/C']);
  const results=await browse('IMAGE');
  assert.equal(results.tree.dirs[0].dirs[0].dirs[0].files.length,1);
  assert.deepEqual(calls.slice().sort(),['','A','A/C','A/B','A/B/deep','A/C/side'].sort());
  assert.deepEqual((await browse('')).tree,tree);
  assert.deepEqual([...open],['A','A/C']);
  open.delete('A');
  assert.equal((await browse('deep')).tree.dirs.length,0);
});
test('cancelled search cannot overwrite results, pool limited to four even across queries',async()=>{
  let live=true,peak=0,pending=0;
  const cat=new Catalog(async(s,p)=>{
    pending++;peak=Math.max(peak,pending);
    await new Promise(resolve=>setTimeout(resolve,1));pending--;
    return {dirs:p===''?['a']:p==='a'?Array.from({length:20},(_,i)=>'a/'+i):[],files:[]};
  },'en');
  const first=cat.collect('data',new Set(['a']),'foo',()=>live);
  live=false;
  await cat.collect('data',new Set(['a']),'bar',()=>true);
  assert.equal(await first,null);assert.equal(peak,4);
});
test('stock Show Players is opt in, guarded and delegated once with no title leak',()=>{
  let enabled=true,native=0,sent=[];
  class ImagePopout{options={src:'pic.webp'};shareImage(){native++;}}
  class Layer extends ImagePopout{}
  globalThis.game={user:{isGM:true},settings:{get:()=>enabled},modules:{shareMedia:{
    layers:{popout:Layer},api:{popoutToAllUsers:opts=>sent.push(opts)},shareables:{manager:{}},
    settings:{get:()=>({})},utils:{isVideo:s=>s.endsWith('.mp4'),getMediaSettings:()=>({}),escapeSource:s=>s}
  }}};
  globalThis.foundry={applications:{apps:{ImagePopout}},utils:{getProperty:()=>null,mergeObject:x=>x}};
  installNativeShare();
  const img=new ImagePopout();
  img.shareImage({title:'secret'});assert.deepEqual(sent,[{src:'pic.webp'}]);
  img.shareImage({users:['one']});new Layer().shareImage();enabled=false;img.shareImage();
  enabled=true;game.user.isGM=false;img.shareImage();game.user.isGM=true;
  img.options.src='movie.mp4';img.shareImage();assert.equal(native,5);assert.equal(sent.length,1);
  let wrap;
  globalThis.libWrapper={register:(mod,path,fn,type)=>{assert.equal(type,'MIXED');wrap=fn;}};
  installNativeShare();assert.equal(wrap,routeImage);
  wrap.call(new ImagePopout(),()=>native++);assert.equal(sent.length,2);assert.equal(native,5);
});
