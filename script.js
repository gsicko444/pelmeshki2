
const burger=document.querySelector('.burger'),nav=document.querySelector('.nav');
if(burger&&nav){burger.addEventListener('click',()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open?'true':'false');burger.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.textContent='☰';burger.setAttribute('aria-expanded','false')}))}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const canvas=document.getElementById('priceChart');
if(canvas){const ctx=canvas.getContext('2d');const labels=['2017','2018','2019','2020','2021','2022','2023','2024','2025'];const sets=[{name:'Тюмень',color:'#a9432f',data:[298.37,310.33,328.82,365.80,373.15,384.50,390.32,449.44,511.86]},{name:'Сургут',color:'#354b3b',data:[376.92,358.18,410.08,431.66,405.37,419.55,396.55,496.88,547.22]},{name:'Новый Уренгой',color:'#c18b3e',data:[355.89,365.04,347.53,386.67,390.62,407.31,449.77,501.26,433.97]}];
function draw(){const dpr=window.devicePixelRatio||1,w=canvas.clientWidth,h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);const pad={l:48,r:18,t:22,b:35},cw=w-pad.l-pad.r,ch=h-pad.t-pad.b;const min=250,max=600;ctx.clearRect(0,0,w,h);ctx.font='10px Manrope';ctx.fillStyle='#8b8578';ctx.strokeStyle='#e8dfd0';ctx.lineWidth=1;
[300,400,500,600].forEach(v=>{let y=pad.t+(max-v)/(max-min)*ch;ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(w-pad.r,y);ctx.stroke();ctx.fillText(v,pad.l-31,y+4)});
labels.forEach((l,i)=>{let x=pad.l+i*cw/(labels.length-1);ctx.fillText(l,x-11,h-10)});
sets.forEach(s=>{ctx.strokeStyle=s.color;ctx.lineWidth=2.8;ctx.lineJoin='round';ctx.beginPath();s.data.forEach((v,i)=>{let x=pad.l+i*cw/(labels.length-1),y=pad.t+(max-v)/(max-min)*ch;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();s.data.forEach((v,i)=>{let x=pad.l+i*cw/(labels.length-1),y=pad.t+(max-v)/(max-min)*ch;ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(x,y,3.2,0,Math.PI*2);ctx.fill()})})}
draw();window.addEventListener('resize',draw)}
