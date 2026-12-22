(()=>{
 const d=document.querySelector('dialog'),img=d.querySelector('img'),links=[...document.querySelectorAll('figure a')], [prev,next,close]=d.querySelectorAll('button');
 let index=0,x=null;
 function show(n){
   index=(n+links.length)%links.length;
   const a=links[index];
   img.src=a.href;img.alt=a.firstChild.alt;
   d.querySelector('span').textContent=a.nextElementSibling.lastChild.textContent+'   ·   '+(index+1)+' / '+links.length;
   if(!d.open)d.showModal();
 }
 if(!d.showModal)return;
 links.forEach((link,i)=>link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();show(i)});
 prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);close.onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
 d.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()};
 img.ontouchstart=e=>x=e.touches.length===1?e.touches[0].clientX:null;
 img.ontouchend=e=>{if(x!==null){const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>65)show(index+(dx>0?-1:1))}x=null};
})();
