const all=s=>Array.from(document.querySelectorAll(s))
const bio=document.querySelector('#panel-about')
const bioScroll=bio.querySelector('.bio-scroll')
function selectBio(i){
 bio.querySelectorAll('[data-bio]').forEach(btn=>{
  const active=Number(btn.dataset.bio)===i
  btn.setAttribute('aria-pressed',String(active))
  document.getElementById(btn.getAttribute('aria-controls')).hidden=!active
 })
 bioScroll.scrollTop=0
 bio.scrollTop=0
}
bio.querySelectorAll('[data-bio]').forEach(btn=>btn.onclick=()=>selectBio(Number(btn.dataset.bio)))
bio.addEventListener('close',()=>selectBio(0))
window.addEventListener('pageshow',e=>{if(e.persisted&&bio.open)selectBio(0)})
function filter(){
 let key=location.hash.slice(1)
 if(["about","contact"].includes(key)){let d=document.querySelector("#panel-"+key);all(".profile[open]").forEach(other=>{if(other!==d)other.close()});if(!d.open){
  if(d===bio)selectBio(0)
  d.showModal()
  d.scrollTop=0
  if(d===bio)bioScroll.scrollTop=0
 }document.querySelector(".lang").hash=key;return}all(".profile[open]").forEach(d=>d.close());
 if(['photography','architecture','landscape','free-to-swim'].includes(key))key='craft'
 if(!['work','craft','plugins'].includes(key))key='all'
 all('.tabs a').forEach(a=>a.classList.toggle('active',a.hash==='#'+key))
 all('.tile').forEach(a=>a.hidden=key!=='all'&&a.dataset.kind!==key)
 document.querySelector('.plugins').hidden=key!=='plugins'
 document.querySelector('sup').textContent=String(key==='plugins'?all('.plugin').length:all('.tile:not([hidden])').length).padStart(2,'0')
 document.querySelector('.lang').hash=key
}
onhashchange=filter;filter()
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)all('video').forEach(v=>{
 const a=v.closest('a')
 a.onmouseenter=()=>{v.muted=true;v.play().then(()=>{if(a.matches(':hover'))v.classList.add('live')}).catch(()=>{})}
 a.onmouseleave=()=>{v.classList.remove('live');v.pause()}
})
const quick=document.querySelector('#quick'), media=document.querySelector('#media'), go=document.querySelector('#go')
let current,hover
function preview(a){
 if(!a)return
 current=a
 const v=a.querySelector('video')
 media.replaceChildren()
 if(v){
 let movie=v.cloneNode();movie.muted=true;movie.controls=true;movie.autoplay=true;media.append(movie)
 }else{const f=a.querySelector('.frame').cloneNode(true);media.append(f)}
 go.textContent=a.querySelector('strong').textContent+' ↗';go.href=a.href
 if(!quick.open)quick.showModal()
}
function move(dir){let cards=all('.tile:not([hidden])');preview(cards[(cards.indexOf(current)+dir+cards.length)%cards.length])}
all('.tile').forEach(a=>{a.addEventListener('mouseenter',()=>hover=a);a.addEventListener('mouseleave',()=>hover=null)})
document.querySelector('#left').onclick=()=>move(-1)
document.querySelector('#right').onclick=()=>move(1)
document.addEventListener('keydown',e=>{
 if(e.repeat||document.querySelector('.profile[open]'))return
 if(e.code==='Space'&&!e.target.matches('video,button')){e.preventDefault();if(quick.open)quick.close();else preview(hover||document.activeElement.closest('.tile')||all('.tile:not([hidden])')[0])}
 if(quick.open&&e.key==='ArrowLeft')move(-1)
 if(quick.open&&e.key==='ArrowRight')move(1)
})
all('dialog').forEach(d=>{
 d.querySelector('button.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left||e.target===d&&e.clientX>d.getBoundingClientRect().right)d.close()}
 d.onclose=()=>{if(d===quick)media.replaceChildren();else if(!d.open&&d.id==='panel-'+location.hash.slice(1))location.hash=document.querySelector('.tabs .active')?.hash||'#all'}
})
