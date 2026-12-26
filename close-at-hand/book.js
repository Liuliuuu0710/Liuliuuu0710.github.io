const $=s=>document.querySelector(s),url=n=>'close-at-hand/'+String(n).padStart(2,'0')+'.jpg'
let n,start
for(let i=1;i<=5;i++){
 let b=document.createElement('button');b.innerHTML='<img width="78" height="49" alt="'+i+'" src="'+url(i)+'">';b.onclick=()=>location.hash=i;$('.strip').append(b)
}
function render(){
 n=Math.max(1,Math.min(5,parseInt(location.hash.slice(1))||1))
 $('#pg').src=$('#full').href=url(n);$('#pg').alt=(document.documentElement.lang==='en'?['Cane chair by the door','Indoor light','Plants against walls','Ferns and cacti','Stone steps and a spiral staircase']:['藤椅与门','室内光影','墙边植物','蕨叶与仙人掌','石阶与旋梯'])[n-1]
 $('#lang').href=$('#lang').href.split('#')[0]+'#'+n
 $('.counter').textContent=String(n).padStart(2,'0')+' / 05'
 $('#prev').disabled=n===1;$('#next').disabled=n===5
 document.querySelectorAll('.strip button').forEach((a,i)=>{a.classList.toggle('sel',i===n-1);if(i===n-1)$('.strip').scrollLeft=a.offsetLeft-$('.strip').offsetLeft-$('.strip').clientWidth/2+a.clientWidth/2})
}
function step(d){if(n+d>0&&n+d<=5)location.hash=n+d}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
$('#pg').ontouchstart=e=>start=e.touches[0].clientX
$('#pg').ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>55)step(Math.sign(dx))}
onhashchange=render;render()