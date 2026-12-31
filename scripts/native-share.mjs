// Route the stock ImagePopout "Show Players" action through the same pipeline
// as TOTM's window button. Do not turn targeted third-party messages into broadcasts.
export function routeImage(original,...args){
  const media=game.modules.shareMedia;
  const src=this.options?.src;
  if(!game.user?.isGM||!game.settings.get('totm','nativeToPopout')||
    !media?.shareables?.manager||!src||args[0]?.users!=null||
    this instanceof media.layers.popout||media.utils.isVideo(src))
    return original(...args);
  const defaults=media.settings.get('mediaSettings');
  const custom=foundry.utils.getProperty(media.settings.get('mediaBrowserConfig')??{},media.utils.escapeSource(src))??{};
  const settings=foundry.utils.mergeObject(defaults,custom,{inplace:false});
  // Do not leak a document title or issue a second share after an async failure.
  void Promise.resolve(media.api.popoutToAllUsers({...media.utils.getMediaSettings(src,'popout',settings),src}))
    .catch(error=>ui.notifications.error(error.message));
}
export function installNativeShare(){
  if(!game.user.isGM)return;
  const proto=foundry.applications.apps.ImagePopout.prototype;
  const previous=proto.shareImage;
  if(typeof previous!=='function')return;
  if(globalThis.libWrapper?.register){
    globalThis.libWrapper.register('totm','foundry.applications.apps.ImagePopout.prototype.shareImage',routeImage,'MIXED');
  }else{
    proto.shareImage=function(...args){return routeImage.call(this,previous.bind(this),...args);};
  }
}

