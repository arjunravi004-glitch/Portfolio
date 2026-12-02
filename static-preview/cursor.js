(()=>{
 const fine=matchMedia('(pointer:fine)').matches, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!fine||reduced)return;
 const cursor=document.createElement('div');cursor.className='custom-cursor';cursor.innerHTML='<span></span><i></i>';document.body.appendChild(cursor);
 let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,raf;
 const move=e=>{tx=e.clientX;ty=e.clientY;cursor.classList.add('is-visible')};
 addEventListener('pointermove',move,{passive:true});
 const loop=()=>{x+=(tx-x)*.22;y+=(ty-y)*.22;cursor.style.transform=`translate3d(${x}px,${y}px,0)`;raf=requestAnimationFrame(loop)};loop();
 document.querySelectorAll('a,button,[role="button"],.process-item').forEach(el=>{el.addEventListener('pointerenter',()=>cursor.classList.add('is-hover'));el.addEventListener('pointerleave',()=>cursor.classList.remove('is-hover'))});
 addEventListener('pointerdown',()=>cursor.classList.add('is-down'));addEventListener('pointerup',()=>cursor.classList.remove('is-down'));
 addEventListener('blur',()=>cursor.classList.remove('is-visible'));
})();