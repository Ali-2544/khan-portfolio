// Safe fallback: portfolio still works if animation CDNs are blocked.
if (!window.gsap) {
  window.ScrollTrigger = window.ScrollTrigger || { update(){}, refresh(){} };
  window.Lenis = window.Lenis || function(){ this.on = function(){}; this.raf = function(){}; };
  const apply = (target, props={}) => {
    const els = typeof target === 'string' ? document.querySelectorAll(target) : (target?.length ? target : [target]);
    els.forEach(el => {
      if (!el || !el.style) return;
      if ('opacity' in props) el.style.opacity = props.opacity;
      const parts = [];
      if ('x' in props) parts.push(`translateX(${props.x}px)`);
      if ('y' in props) parts.push(`translateY(${props.y}px)`);
      if ('scale' in props) parts.push(`scale(${props.scale})`);
      if ('rotate' in props) parts.push(`rotate(${props.rotate}deg)`);
      if (parts.length) el.style.transform = parts.join(' ');
      if ('width' in props) el.style.width = typeof props.width === 'number' ? props.width + 'px' : props.width;
      if ('height' in props) el.style.height = typeof props.height === 'number' ? props.height + 'px' : props.height;
    });
  };
  window.gsap = {
    registerPlugin(){},
    ticker:{ add(){}, lagSmoothing(){} },
    set: apply,
    to(target, props){ apply(target, props); return {}; },
    from(){ return {}; },
    utils:{ toArray(sel){ return Array.from(document.querySelectorAll(sel)); } }
  };
}

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: .22, smoothWheel: true, wheelMultiplier: 1.75, touchMultiplier: 1.6 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time)=>lenis.raf(time*1000));
gsap.ticker.lagSmoothing(0);

const cursor=document.querySelector('.cursor'), ring=document.querySelector('.cursor-ring');
let mx=0,my=0,rx=0,ry=0;
window.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;gsap.set(cursor,{x:mx,y:my});});
gsap.ticker.add(()=>{rx+=(mx-rx)*.18;ry+=(my-ry)*.18;gsap.set(ring,{x:rx,y:ry});});
document.querySelectorAll('a,.magnetic,.project-card,.process-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>gsap.to(ring,{width:70,height:70,duration:.22}));
  el.addEventListener('mouseleave',()=>gsap.to(ring,{width:42,height:42,duration:.22}));
});

document.querySelectorAll('.magnetic').forEach(el=>{
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.16,y:(e.clientY-r.top-r.height/2)*.16,duration:.2});});
  el.addEventListener('mouseleave',()=>gsap.to(el,{x:0,y:0,duration:.45,ease:'elastic.out(1,.45)'}));
});

gsap.to('.loader div',{width:'100%',duration:.8,ease:'power3.inOut'});
gsap.to('.loader',{yPercent:-100,duration:.75,ease:'power4.inOut',delay:.75});
gsap.from('.nav',{y:-80,opacity:0,duration:.8,ease:'power3.out',delay:.95});
window.addEventListener('scroll',()=>document.querySelector('.nav').classList.toggle('scrolled',window.scrollY>60));

gsap.from('.hero-title',{y:80,opacity:0,duration:1,ease:'power4.out',delay:1.05});
gsap.from('.kicker',{y:30,opacity:0,duration:.8,ease:'power3.out',delay:1.15});
gsap.from('.hero-copy,.hero-actions',{y:40,opacity:0,duration:.8,stagger:.12,ease:'power3.out',delay:1.3});
gsap.from('.hero-card',{scale:.75,rotate:18,y:80,opacity:0,duration:1.1,ease:'back.out(1.5)',delay:1.25});
gsap.from('.code-chip,.play-reel',{scale:0,opacity:0,duration:.65,ease:'back.out(1.7)',stagger:.14,delay:1.75});

gsap.to('.progress',{width:'100%',ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.2}});
gsap.to('.hero-bg-word',{x:-180,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero-card',{y:-65,rotate:4,scale:.97,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.orb-one',{x:-140,y:80,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.orb-two',{x:180,y:-60,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

const revealItems = document.querySelectorAll('.about-phone,.about-copy,.section-head,.contact-box');
revealItems.forEach((el)=>{
  gsap.from(el,{y:70,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%'}});
});

gsap.to('.about-phone',{y:-70,rotate:-2,ease:'none',scrollTrigger:{trigger:'.about',start:'top bottom',end:'bottom top',scrub:true}});
gsap.to('.about-copy',{y:-35,ease:'none',scrollTrigger:{trigger:'.about',start:'top bottom',end:'bottom top',scrub:true}});

gsap.utils.toArray('.about-stats div').forEach((box,i)=>{
  gsap.from(box,{y:42,opacity:0,scale:.9,duration:.65,ease:'back.out(1.4)',delay:i*.08,scrollTrigger:{trigger:box,start:'top 90%'}});
});

gsap.utils.toArray('.process-card').forEach((card,i)=>{
  gsap.from(card,{y:70,opacity:0,scale:.9,duration:.85,ease:'back.out(1.35)',delay:i*.04,scrollTrigger:{trigger:card,start:'top 88%'}});
  gsap.to(card,{y:i%2?-18:18,ease:'none',scrollTrigger:{trigger:'.process',start:'top bottom',end:'bottom top',scrub:.8}});
});

gsap.utils.toArray('.project-card').forEach((card,i)=>{
  gsap.from(card,{y:100,opacity:0,scale:.92,rotate:i%2?3:-3,duration:.85,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%'}});
  gsap.to(card,{y:i%2?-28:28,ease:'none',scrollTrigger:{trigger:'.projects',start:'top bottom',end:'bottom top',scrub:true}});
});






// V21: real falling physics pile for skills (fixed, visible, no empty box)
function initSkillRainPile() {
  const stage = document.querySelector('.skill-cloud');
  const tags = Array.from(document.querySelectorAll('.skill-cloud span'));
  if (!stage || !tags.length || stage.dataset.skillRainReady === '1') return;

  const rect = stage.getBoundingClientRect();
  if (rect.width < 240 || rect.height < 360) {
    setTimeout(initSkillRainPile, 250);
    return;
  }

  stage.dataset.skillRainReady = '1';
  stage.classList.add('skill-rain-active');

  const rand = (min, max) => Math.random() * (max - min) + min;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const floor = H - 44;
  const leftWall = 18;
  const rightWall = W - 18;
  const gravity = 0.34;
  const bounce = 0.34;
  const friction = 0.985;
  const settleFriction = 0.82;

  // Make sure the tags are measurable, visible and controlled by CSS variables.
  tags.forEach((tag, i) => {
    tag.classList.remove('is-dragging');
    tag.style.setProperty('--x', `${rand(40, Math.max(80, W - 160))}px`);
    tag.style.setProperty('--y', `${-180 - i * 72}px`);
    tag.style.setProperty('--rot', `0deg`);
    tag.style.opacity = '1';
    tag.style.visibility = 'visible';
  });

  const bodies = tags.map((el, i) => {
    const w = Math.max(el.offsetWidth, 82);
    const h = Math.max(el.offsetHeight, 44);
    return {
      el,
      w,
      h,
      x: rand(leftWall, Math.max(leftWall + 10, rightWall - w)),
      y: -160 - i * rand(52, 84),
      vx: rand(-1.6, 1.6),
      vy: rand(0.2, 1.4),
      rot: 0,
      vr: 0,
      sleep: false,
      dragging: false,
      dragDX: 0,
      dragDY: 0,
      radius: Math.max(w, h) / 2
    };
  });

  function render() {
    for (const b of bodies) {
      b.el.style.setProperty('--x', `${b.x}px`);
      b.el.style.setProperty('--y', `${b.y}px`);
      b.el.style.setProperty('--rot', `0deg`);
    }
  }

  // Pointer drag support. It also wakes up nearby tags because users expect the pile to feel alive.
  bodies.forEach((b) => {
    b.el.addEventListener('pointerdown', (e) => {
      b.dragging = true;
      b.sleep = false;
      b.el.classList.add('is-dragging');
      b.el.setPointerCapture?.(e.pointerId);
      const r = stage.getBoundingClientRect();
      b.dragDX = e.clientX - r.left - b.x;
      b.dragDY = e.clientY - r.top - b.y;
      b.vx = 0;
      b.vy = 0;
      b.vr = 0;
    });

    b.el.addEventListener('pointermove', (e) => {
      if (!b.dragging) return;
      const r = stage.getBoundingClientRect();
      const nx = e.clientX - r.left - b.dragDX;
      const ny = e.clientY - r.top - b.dragDY;
      b.vx = (nx - b.x) * 0.35;
      b.vy = (ny - b.y) * 0.35;
      b.x = clamp(nx, leftWall, rightWall - b.w);
      b.y = clamp(ny, 30, floor - b.h);
      b.rot = 0;
      render();
    });

    const stop = () => {
      if (!b.dragging) return;
      b.dragging = false;
      b.el.classList.remove('is-dragging');
    };
    b.el.addEventListener('pointerup', stop);
    b.el.addEventListener('pointercancel', stop);
  });

  function step() {
    // Motion
    for (const b of bodies) {
      if (b.dragging) continue;
      if (!b.sleep) {
        b.vy += gravity;
        b.x += b.vx;
        b.y += b.vy;
        b.rot = 0;
      b.vr = 0;
        b.vx *= friction;
        b.vr *= 0.992;
      }

      // Walls
      if (b.x < leftWall) {
        b.x = leftWall;
        b.vx = Math.abs(b.vx) * bounce;
        b.vr = 0;
      }
      if (b.x + b.w > rightWall) {
        b.x = rightWall - b.w;
        b.vx = -Math.abs(b.vx) * bounce;
        b.vr = 0;
      }

      // Floor
      if (b.y + b.h > floor) {
        b.y = floor - b.h;
        b.vy = -Math.abs(b.vy) * bounce;
        b.vx *= settleFriction;
        b.vr = 0;
        if (Math.abs(b.vy) < 0.55 && Math.abs(b.vx) < 0.08) {
          b.vy = 0;
          b.vx *= 0.6;
        }
      }
    }

    // Soft rectangle collision, enough to make a natural pile.
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        if (a.dragging || b.dragging) continue;

        const ax = a.x + a.w / 2;
        const ay = a.y + a.h / 2;
        const bx = b.x + b.w / 2;
        const by = b.y + b.h / 2;
        const dx = bx - ax;
        const dy = by - ay;
        const overlapX = (a.w + b.w) / 2 - Math.abs(dx);
        const overlapY = (a.h + b.h) / 2 - Math.abs(dy);

        if (overlapX > 0 && overlapY > 0) {
          const pushX = Math.sign(dx || rand(-1, 1)) * overlapX * 0.52;
          const pushY = Math.sign(dy || rand(-1, 1)) * overlapY * 0.52;

          if (overlapX < overlapY) {
            a.x -= pushX;
            b.x += pushX;
            const avx = a.vx;
            a.vx = b.vx * 0.42 - pushX * 0.018;
            b.vx = avx * 0.42 + pushX * 0.018;
          } else {
            a.y -= pushY;
            b.y += pushY;
            const avy = a.vy;
            a.vy = b.vy * 0.34 - Math.abs(pushY) * 0.012;
            b.vy = avy * 0.34 + Math.abs(pushY) * 0.012;
          }
          a.vr = 0;
          b.vr = 0;
          a.sleep = false;
          b.sleep = false;
        }
      }
    }

    // Stop jitter once the pile has settled, but keep subtle hover/drag interaction.
    for (const b of bodies) {
      if (!b.dragging && b.y + b.h >= floor - 1 && Math.abs(b.vx) < 0.035 && Math.abs(b.vy) < 0.12) {
        b.vx = 0;
        b.vy = 0;
        b.vr = 0;
      }
    }

    render();
    requestAnimationFrame(step);
  }

  render();
  requestAnimationFrame(step);
}

function armSkillRainPile() {
  const stage = document.querySelector('.skill-cloud');
  if (!stage) return;

  const launch = () => initSkillRainPile();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          launch();
          observer.disconnect();
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    observer.observe(stage);
  }

  setTimeout(() => {
    const r = stage.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) launch();
  }, 800);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', armSkillRainPile);
} else {
  armSkillRainPile();
}

gsap.from('.contact-links a',{y:45,opacity:0,stagger:.1,duration:.75,ease:'back.out(1.5)',scrollTrigger:{trigger:'.contact-links',start:'top 88%'}});
window.addEventListener('resize',()=>ScrollTrigger.refresh());


/* Project cards horizontal movement */
const scroller = document.querySelector('.horizontal-wrap');
const prevBtn = document.querySelector('.project-prev');
const nextBtn = document.querySelector('.project-next');
if (scroller) {
  const moveAmount = () => Math.min(window.innerWidth * 0.85, 560);
  prevBtn?.addEventListener('click', () => scroller.scrollBy({ left: -moveAmount(), behavior: 'smooth' }));
  nextBtn?.addEventListener('click', () => scroller.scrollBy({ left: moveAmount(), behavior: 'smooth' }));

  scroller.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      scroller.scrollLeft += e.deltaY * 1.15;
    }
  }, { passive: false });

  let isDown = false, startX = 0, startLeft = 0;
  scroller.addEventListener('pointerdown', (e) => {
    isDown = true;
    startX = e.clientX;
    startLeft = scroller.scrollLeft;
    scroller.setPointerCapture(e.pointerId);
  });
  scroller.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    scroller.scrollLeft = startLeft - (e.clientX - startX);
  });
  scroller.addEventListener('pointerup', () => isDown = false);
  scroller.addEventListener('pointercancel', () => isDown = false);
}
