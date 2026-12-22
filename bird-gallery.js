(()=>{
 const en=document.documentElement.lang==='en',t=(zh,eng)=>en?eng:zh
 const host=document.querySelector('#decisions'),articles=[...host.querySelectorAll('.bird-work-case')]
 const items=articles.flatMap(a=>[...a.querySelectorAll('figure.bird-shot')].map(f=>({f,title:a.querySelector('h3').lastChild.textContent,text:a.querySelector('p').textContent,caption:f.querySelector('b').textContent,href:f.querySelector('a').href})))
 if(items.length!==6)return
 const labels=en?['Tonight','Activity','Result','Devices','Memory','Privacy']:['今晚','过程','结果','设备','记忆','权限']
 const box=document.createElement('div');box.className='bird-view'
 box.innerHTML=`<div class="bv-tabs" role="group" aria-label="${t('切换界面','Screens')}">${labels.map((a,i)=>`<button type="button" data-i="${i}">${a}</button>`).join('')}</div>
 <div class="bv-photo"></div><div class="bv-copy" aria-live="polite"><h3></h3><p></p></div>
 <div class="bv-tools"><button type="button" aria-label="${t('上一张','Previous screen')}">←</button><span></span><button type="button" aria-label="${t('下一张','Next screen')}">→</button><a target="_blank" rel="noopener">${t('查看原图','Full image')} ↗</a></div>`
 const $=s=>box.querySelector(s),tabs=[...box.querySelectorAll('[data-i]')]
 const photo=$('.bv-photo'),tools=$('.bv-tools')
 let index=0
 function show(k){
  index=(k+items.length)%items.length
  const data=items[index]
  tabs.forEach((a,i)=>a.setAttribute('aria-pressed',String(i===index)))
  const figure=data.f.cloneNode(true)
  figure.querySelector('img').loading='eager'
  figure.querySelector('a').setAttribute('aria-label',data.caption+' ↗')
  figure.querySelector('figcaption span').remove()
  photo.replaceChildren(figure)
  $('.bv-copy h3').textContent=data.title
  $('.bv-copy p').textContent=data.text
  $('.bv-tools span').textContent='0'+(index+1)+' / 06'
  $('.bv-tools a').href=data.href
 }
 tabs.forEach((a,i)=>a.onclick=()=>show(i))
 tools.firstElementChild.onclick=()=>show(index-1)
 tools.children[2].onclick=()=>show(index+1)
 box.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));tabs[index].focus({preventScroll:true})}
 let x,y
 photo.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 photo.addEventListener('touchend',e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>48&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY)){e.preventDefault();show(index+Math.sign(d))}},{passive:false})
 show(0)
 articles[0].before(box)
 articles.forEach(a=>a.remove())
 host.querySelector('.bird-scope-note').textContent=t('六张手机界面截图按使用流程排列。选择标签或左右滑动切换，点击截图查看原图。','Six screens follow the mobile workflow. Choose a tab or swipe to browse. Open any screenshot to see the original image.')
})()
const birdBox=document.querySelector('.bird-view')
if(birdBox){
 birdBox.id='screens'
 if(location.hash==='#screens'){
  let canceled=false
  for(const event of ['wheel','touchstart','pointerdown','keydown'])addEventListener(event,()=>canceled=true,{once:true,passive:true})
  addEventListener('load',async()=>{
   await document.fonts.ready
   const start=performance.now()
   function align(){
    if(canceled||location.hash!=='#screens')return
    const offset=birdBox.getBoundingClientRect().top-(innerWidth<=640?62:52)
    if(Math.abs(offset)>2)scrollBy({top:offset,behavior:'instant'})
    if(performance.now()-start<850)requestAnimationFrame(align)
   }
   align()
  })
 }
 const switcher=document.querySelector('[data-language]')
 if(switcher&&location.hash==='#screens')switcher.hash='#screens'
}
