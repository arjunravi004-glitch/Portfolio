(async()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(pointer:fine)').matches;
  if(reduced)return;
  const host=document.createElement('div');host.id='motion-world';host.className='motion-world';host.setAttribute('aria-hidden','true');document.body.prepend(host);
  try{
    const [THREE,gsapModule,lenisModule]=await Promise.all([
      import('https://esm.sh/three@0.180.0'),
      import('https://esm.sh/gsap@3.14.2'),
      import('https://esm.sh/lenis@1.3.17')
    ]);
    const gsap=gsapModule.gsap||gsapModule.default;const Lenis=lenisModule.default;
    const {ScrollTrigger}=await import('https://esm.sh/gsap@3.14.2/ScrollTrigger');gsap.registerPlugin(ScrollTrigger);
    const lenis=new Lenis({duration:1.12,smoothWheel:true,wheelMultiplier:.92,touchMultiplier:1.2});
    lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;host.appendChild(renderer.domElement);
    const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x09090d,.026);
    const camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,100);camera.position.set(0,0,10);
    scene.add(new THREE.AmbientLight(0xaaa4c8,1.15));
    const key=new THREE.PointLight(0xd8c9ff,110,35);key.position.set(4,4,5);scene.add(key);
    const rim=new THREE.PointLight(0xc6ff70,75,32);rim.position.set(-5,-2,2);scene.add(rim);
    const back=new THREE.PointLight(0x7561c6,130,40);back.position.set(0,5,-8);scene.add(back);
    const sculpture=new THREE.Group();sculpture.position.set(2.65,.05,-1.1);scene.add(sculpture);
    const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.18,.34,260,36,2,5),new THREE.MeshPhysicalMaterial({color:0xb9a3f5,metalness:.56,roughness:.19,clearcoat:1,clearcoatRoughness:.12,iridescence:.8,iridescenceIOR:1.5,iridescenceThicknessRange:[100,650]}));knot.rotation.set(.35,-.42,.18);sculpture.add(knot);
    const inner=new THREE.Mesh(new THREE.IcosahedronGeometry(.48,5),new THREE.MeshPhysicalMaterial({color:0xe5dfff,metalness:.25,roughness:.12,transmission:.25,thickness:1.2,clearcoat:1}));sculpture.add(inner);
    const rings=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(2+i*.28,.009,8,220),new THREE.MeshBasicMaterial({color:0xc5ff72,transparent:true,opacity:.58}));r.rotation.set(.7+i*.62,.25+i*.9,.35+i*.5);sculpture.add(r);rings.push(r)}
    const count=1500,positions=new Float32Array(count*3);for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*35;positions[i*3+1]=(Math.random()-.5)*22;positions[i*3+2]=-Math.random()*35}const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xd8d1f4,size:.025,transparent:true,opacity:.7}));scene.add(dust);
    let tx=0,ty=0,mx=0,my=0,progress=0;const clock=new THREE.Clock();
    const onPointer=e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2};if(fine)addEventListener('pointermove',onPointer,{passive:true});
    const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress=max>0?scrollY/max:0};addEventListener('scroll',onScroll,{passive:true});onScroll();
    let raf=0;const render=()=>{raf=requestAnimationFrame(render);const t=clock.getElapsedTime();mx+=(tx-mx)*.045;my+=(ty-my)*.045;const p=progress;sculpture.rotation.x=.25+my*.24+p*Math.PI*1.05;sculpture.rotation.y=-.42+mx*.35+p*Math.PI*1.8;sculpture.rotation.z=.18+Math.sin(t*.18)*.12+p*.45;sculpture.position.x=2.65-p*5.2+mx*.38;sculpture.position.y=.05+Math.sin(t*.45)*.14+my*.28+Math.sin(p*Math.PI*2)*.35;sculpture.scale.setScalar(1+Math.sin(p*Math.PI)*.18+Math.sin(t*.55)*.025);camera.position.x+=(mx*.45-camera.position.x)*.025;camera.position.y+=(-my*.32-p*.28-camera.position.y)*.025;camera.position.z+=(10-p*1.8-camera.position.z)*.025;camera.lookAt(mx*.12,-p*.1,-1.4);rings.forEach((r,i)=>{r.rotation.x+=.0015*(i+1);r.rotation.y-=.0011*(i+1)});dust.rotation.y=t*.008+p*.2;renderer.render(scene,camera)};render();
    const resize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))};addEventListener('resize',resize);
    const reveal=gsap.utils.toArray('main section,.v6-work-card,.v6-cap-item,.v6-timeline article,.case-section,.skill-card');reveal.forEach(el=>gsap.fromTo(el,{y:48,autoAlpha:0,filter:'blur(8px)'},{y:0,autoAlpha:1,filter:'blur(0px)',duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
    gsap.utils.toArray('.v6-hero h1,.page-hero h1,.case-hero h1').forEach(el=>gsap.fromTo(el,{y:45,autoAlpha:0},{y:0,autoAlpha:1,duration:1.2,ease:'power4.out',delay:.12}));
    gsap.utils.toArray('.v6-work-card,.work-card').forEach(card=>{card.addEventListener('pointermove',e=>{if(!fine)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(card,{rotateY:x*2.5,rotateX:-y*2.5,transformPerspective:900,duration:.35})});card.addEventListener('pointerleave',()=>gsap.to(card,{rotateY:0,rotateX:0,duration:.6,ease:'power3.out'}))});
    window.addEventListener('beforeunload',()=>{cancelAnimationFrame(raf);lenis.destroy();renderer.dispose();removeEventListener('resize',resize);removeEventListener('pointermove',onPointer);removeEventListener('scroll',onScroll)});
  }catch(error){host.classList.add('motion-fallback');console.warn('Motion engine fallback:',error)}
})();
