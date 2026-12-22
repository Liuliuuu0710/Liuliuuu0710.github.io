const $=s=>document.querySelector(s),url=n=>'pages/'+String(n).padStart(2,'0')+'.jpg'
let n,start
for(let i=1;i<=21;i++){
 let b=document.createElement('button');b.innerHTML='<img alt="'+i+'" src="'+url(i)+'">';b.onclick=()=>location.hash=i;$('.strip').append(b)
}
function render(){
 n=Math.max(1,Math.min(21,parseInt(location.hash.slice(1))||1))
 $('#pg').src=$('#full').href=url(n);$('#pg').alt='Photography Portfolio · '+n
 $('#lang').href=$('#lang').href.split('#')[0]+'#'+n
 $('.counter').textContent=String(n).padStart(2,'0')+' / 21'
 $('#prev').disabled=n===1;$('#next').disabled=n===21
 document.querySelectorAll('.tabs a').forEach((a,i)=>a.classList.toggle('active',i===Number(n>=16)))
 document.querySelectorAll('.strip button').forEach((a,i)=>{a.classList.toggle('sel',i===n-1);if(i===n-1)$('.strip').scrollLeft=a.offsetLeft-$('.strip').offsetLeft-$('.strip').clientWidth/2+a.clientWidth/2})
}
function step(d){if(n+d>0&&n+d<=21)location.hash=n+d}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
$('#pg').ontouchstart=e=>start=e.touches[0].clientX
$('#pg').ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>55)step(Math.sign(dx))}
onhashchange=render;render()
