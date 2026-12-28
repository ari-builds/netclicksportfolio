/* Azends-style persistent card choreography: cards scatter, then sort into 3 lanes as you scroll. */
(function(){
const sec=document.getElementById('flow');if(!sec||!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});
const stage=sec.querySelector('.fl-stage'),cards=[...sec.querySelectorAll('.fl-card')],lanes=[...sec.querySelectorAll('.fl-lane')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// scatter positions (fractions of stage), hand-tuned like Azends' orbit arrays
const SC=[[-.42,-.30],[-.12,-.40],[.20,-.34],[.40,-.12],[.36,.24],[.06,.36],[-.26,.30],[-.44,.06],[.44,-.40]];
function laneTarget(c){const lane=lanes[+c.dataset.lane],r=lane.getBoundingClientRect(),s=stage.getBoundingClientRect(),i=+c.dataset.slot;
  return {x:r.left-s.left+r.width/2-s.width/2,y:r.top-s.top+70+i*(c.offsetHeight+10)-s.height/2+c.offsetHeight/2}}
function build(){
  ScrollTrigger.getAll().forEach(t=>t.vars.id==='flow'&&t.kill());
  const s=stage.getBoundingClientRect(),W=s.width,H=s.height;
  cards.forEach((c,k)=>{const p=SC[k%SC.length];gsap.set(c,{x:p[0]*W,y:p[1]*H,rotate:(k%2?1:-1)*(4+k%3*2),xPercent:-50,yPercent:-50,left:'50%',top:'50%'})});
  if(reduce){cards.forEach(c=>{const t=laneTarget(c);gsap.set(c,{x:t.x,y:t.y,rotate:0})});lanes.forEach(l=>l.classList.add('on'));return}
  const tl=gsap.timeline({scrollTrigger:{id:'flow',trigger:sec,start:'top top',end:'+='+innerHeight*2.2,pin:true,scrub:1,anticipatePin:1}});
  tl.to(cards,{y:(k)=>'+='+(k%2?-18:18),duration:.4,ease:'sine.inOut'},0)
    .to('.fl-intro',{opacity:0,y:-30,duration:.3},.35)
    .fromTo(lanes,{opacity:0,y:40},{opacity:1,y:0,stagger:.08,duration:.35},.35);
  cards.forEach((c,k)=>{tl.to(c,{x:()=>laneTarget(c).x,y:()=>laneTarget(c).y,rotate:0,duration:.6,ease:'power3.inOut'},.45+k*.04)});
  tl.add(()=>{},1.4);
  lanes.forEach((l,i)=>{const b=l.querySelector('b'),n=+b.dataset.n,o={v:0};tl.to(o,{v:n,duration:.4,onUpdate:()=>b.textContent=Math.round(o.v)},1.0+i*.1)});
  tl.fromTo(".fl-out",{opacity:0,y:20},{opacity:1,y:0,duration:.25},1.1).to(".fl-ul path",{strokeDashoffset:0,duration:.3},1.25);
}
const go=()=>{build();if(window.__lenis&&!window.__lenis.__st){window.__lenis.on('scroll',ScrollTrigger.update);window.__lenis.__st=1}ScrollTrigger.refresh()};
addEventListener('load',()=>setTimeout(go,150));let rt,lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth===lastW)return;lastW=innerWidth;clearTimeout(rt);rt=setTimeout(go,250)});
})();
