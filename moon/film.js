(() => {
 const v=document.querySelector('#film'), go=document.querySelector('#watch'), note=document.querySelector('#note');
 const en=document.documentElement.lang==='en', src='moon/film/index.m3u8';
 let engine, target=0, ready=false;
 function fail(){
   if(engine){engine.destroy();engine=null}
   ready=false;go.hidden=false;v.controls=false;
   note.textContent=en?'Playback interrupted. Press play to retry.':'播放中断，点击播放重试。';
 }
 function play(){
   go.hidden=true;v.controls=true;note.textContent='';
   if(!ready){
     ready=true;
     if(v.canPlayType('application/vnd.apple.mpegurl')) v.src=src+(target?'#t='+target:'');
     else if(window.Hls&&Hls.isSupported()){
       engine=new Hls({maxBufferLength:24,backBufferLength:30,startPosition:target,maxBufferSize:65000000});
       engine.on(Hls.Events.ERROR,(_,x)=>{if(x.fatal)fail()});
       engine.loadSource(src);engine.attachMedia(v);
     }else{fail();note.textContent=en?'Please use a current version of Safari, Chrome or Firefox.':'请使用新版 Safari、Chrome 或 Firefox 播放。';return}
   }
   if(v.readyState>=1)v.currentTime=target;
   else v.addEventListener('loadedmetadata',()=>{if(target>0)v.currentTime=target},{once:true});
   v.play().catch(e=>{if(e.name==='NotSupportedError')fail()});
 }
 go.addEventListener('click',()=>{target=0;play()});
 document.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{
   target=Number(b.dataset.time);play();v.scrollIntoView({block:'center'});v.focus({preventScroll:true});
 });
 v.addEventListener('error',fail);
 v.addEventListener('playing',()=>{note.textContent=''});
 v.addEventListener('waiting',()=>{note.textContent=en?'Loading the 1080p film…':'正在加载 1080p 原片…'});
})();
