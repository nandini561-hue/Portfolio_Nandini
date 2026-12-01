const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,body=document.body;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* wand cursor + sparkle trail */
const cv=$('#sparkles'),cx=cv.getContext('2d'),wand=$('#wand');let parts=[],W,H;
const fit=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};fit();addEventListener('resize',fit);
const hue=()=>getComputedStyle(root).getPropertyValue('--b').trim()||'#eeba30';
function spark(x,y,n=2,burst=false){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=burst?Math.random()*5:Math.random()*1.2;
parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s+(burst?0:.4),l:1,r:Math.random()*2.5+1})}}
addEventListener('pointermove',e=>{wand.style.left=e.clientX+'px';wand.style.top=e.clientY+'px';
body.style.setProperty('--mx',e.clientX+'px');body.style.setProperty('--my',e.clientY+'px');if(!reduce)spark(e.clientX,e.clientY)});
addEventListener('pointerdown',e=>{spark(e.clientX,e.clientY,40,true)});
(function loop(){cx.clearRect(0,0,W,H);const c=hue();
parts=parts.filter(p=>p.l>0);for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.l-=.02;cx.globalAlpha=p.l;cx.fillStyle=c;cx.shadowColor=c;cx.shadowBlur=10;
cx.beginPath();cx.arc(p.x,p.y,p.r*p.l,0,6.28);cx.fill()}requestAnimationFrame(loop)})();
$$('a,button,.scroll').forEach(el=>{el.addEventListener('pointerenter',()=>{wand.style.width=wand.style.height='30px'});
el.addEventListener('pointerleave',()=>{wand.style.width=wand.style.height='14px'})});

/* intro: seal -> letter -> house */
const names={gryffindor:'Gryffindor',slytherin:'Slytherin',ravenclaw:'Ravenclaw',hufflepuff:'Hufflepuff'};
$('#seal').onclick=e=>{spark(e.clientX,e.clientY,60,true);$('#stage1').hidden=true;$('#stage2').hidden=false};
function enter(h){root.dataset.house=h;$('#houseLine').textContent=`${names[h]} · Class of 2029`;
$('#intro').classList.add('gone');body.classList.remove('locked');toast(`The Sorting Hat says: ${names[h]}!`);
spark(innerWidth/2,innerHeight/2,120,true)}
$$('.houses button').forEach(b=>b.onclick=()=>enter(b.dataset.h));
$('#random').onclick=()=>{const k=Object.keys(names);enter(k[Math.floor(Math.random()*4)])};

/* candles */
const cd=$('.candles');for(let i=0;i<14;i++){const c=document.createElement('i');c.className='candle';
c.style.left=(4+i*7)+'%';c.style.top=(4+Math.random()*18)+'%';c.style.setProperty('--d',(2+Math.random()*3)+'s');cd.append(c)}

/* typewriter */
const lines=['B.Tech CSE student at KIIT','Full stack developer in the making','DSA enthusiast · Java · C++ · Python','Open to internships and jobs'];
let li=0,ci=0,del=false;const t=$('#typed');
(function type(){const s=lines[li];ci+=del?-1:1;t.textContent=s.slice(0,ci);let d=del?35:70;
if(!del&&ci===s.length){del=true;d=1600}else if(del&&ci===0){del=false;li=(li+1)%lines.length;d=400}setTimeout(type,d)})();

/* nox / lumos */
$('#lumos').onclick=function(){const n=body.classList.toggle('nox');this.setAttribute('aria-pressed',n);this.textContent=n?'💡 Lumos':'🪄 Nox'};

/* scroll: progress, reveal, counters, active timeline */
$$('.sec h2,.sub,.card,.scroll,.vault').forEach(e=>e.classList.add('reveal'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.reveal,.timeline li').forEach((e,i)=>{e.style.transitionDelay=(i%5)*80+'ms';io.observe(e)});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.count,dec=+el.dataset.dec;let v=0;
const st=()=>{v+=end/50;if(v>=end)v=end;el.textContent=v.toFixed(dec);if(v<end)requestAnimationFrame(st)};st();co.unobserve(el)}));
$$('[data-count]').forEach(e=>co.observe(e));
addEventListener('scroll',()=>{$('#progress').style.width=scrollY/(root.scrollHeight-innerHeight)*100+'%'});

/* 3D tilt */
$$('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-4px)`});
c.addEventListener('pointerleave',()=>c.style.transform='')});

/* scroll cards open */
$$('.scroll').forEach(s=>{const f=()=>s.classList.toggle('open');s.onclick=f;s.onkeydown=e=>{if(e.key==='Enter')f()}});

/* copy contact */
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}
$$('.copy').forEach(b=>b.onclick=e=>{navigator.clipboard?.writeText(b.dataset.copy);spark(e.clientX,e.clientY,40,true);toast('Copied! Owl is on its way.')});