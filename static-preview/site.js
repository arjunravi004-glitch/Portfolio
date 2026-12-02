(()=>{
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const progress=$('.progress');
 const updateProgress=()=>{if(!progress)return;const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'};
 addEventListener('scroll',updateProgress,{passive:true});updateProgress();
 const toggle=$('.menu-toggle'),nav=$('.nav-menu');
 if(toggle){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open)});$$('a',nav).forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}))}
 const reveal=$$('.reveal');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add('in-view'));
 const filterButtons=$$('.filter-btn'),cards=$$('.project-list .work-card');
 filterButtons.forEach(btn=>btn.addEventListener('click',()=>{filterButtons.forEach(b=>b.classList.toggle('active',b===btn));const filter=btn.dataset.filter;cards.forEach(card=>{card.hidden=filter!=='all'&&!card.dataset.category.split(' ').includes(filter)})}));
 const processItems=$$('.process-item');
 processItems.forEach(item=>item.addEventListener('click',()=>{processItems.forEach(i=>i.classList.toggle('active',i===item));}));
 // Subtle pointer parallax on the hero orb; disabled for touch and reduced-motion users.
 const orb=$('.hero-art');if(orb&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*10,y=(e.clientY/innerHeight-.5)*10;orb.style.transform=`translate3d(${x}px,${y}px,0)`},{passive:true})}
})();