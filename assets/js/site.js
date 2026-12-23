(function(){
var d=document,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var hd=d.querySelector(".hd");function sc(){hd&&hd.classList.toggle("solid",scrollY>40)}sc();addEventListener("scroll",sc,{passive:true});
var bg=d.querySelector(".burger"),nv=d.querySelector(".nav");
if(bg){var sy=0,lk=false;
function lock(){if(lk)return;lk=true;sy=scrollY;d.documentElement.classList.add("navlock");var s=d.body.style;s.position="fixed";s.top=-sy+"px";s.left="0";s.right="0";s.width="100%"}
function unlock(){if(!lk)return;lk=false;d.documentElement.classList.remove("navlock");var s=d.body.style;s.position=s.top=s.left=s.right=s.width="";scrollTo({top:sy,left:0,behavior:"instant"})}
function cl(){nv.classList.remove("open");bg.setAttribute("aria-expanded","false");unlock()}
bg.addEventListener("click",function(e){e.stopPropagation();if(nv.classList.contains("open")){cl()}else{nv.classList.add("open");bg.setAttribute("aria-expanded","true");lock()}});
nv.addEventListener("click",function(e){if(e.target.closest("a"))cl()});
d.addEventListener("click",function(e){if(nv.classList.contains("open")&&!nv.contains(e.target))cl()});
d.addEventListener("keydown",function(e){if(e.key==="Escape")cl()});
addEventListener("resize",function(){if(innerWidth>900)cl()});addEventListener("pageshow",cl)}
var els=d.querySelectorAll(".rv");
if("IntersectionObserver"in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add("in")});
/* counters */
var cs=d.querySelectorAll("[data-count]");
function run(el){var t=+el.dataset.count,s=el.dataset.suffix||"",f=new Intl.NumberFormat("it-IT");if(rm){el.textContent=f.format(t)+s;return}var t0=performance.now(),du=1200;(function st(n){var p=Math.min(1,(n-t0)/du),v=Math.round(t*(1-Math.pow(1-p,3)));el.textContent=f.format(v)+s;if(p<1)requestAnimationFrame(st)})(t0)}
if("IntersectionObserver"in window){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);co.unobserve(e.target)}})},{threshold:.5});cs.forEach(function(c){co.observe(c)})}else cs.forEach(run);
/* parallax leggero */
var px=d.querySelectorAll("[data-px]");
if(px.length&&!rm&&!matchMedia("(max-width:900px)").matches){var tk=false;addEventListener("scroll",function(){if(tk)return;tk=true;requestAnimationFrame(function(){px.forEach(function(e){var r=e.parentElement.getBoundingClientRect(),c=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));e.style.transform="translateY("+(c*-18).toFixed(1)+"px) scale(1.06)"});tk=false})},{passive:true})}
/* video hero: solo se connessione e preferenze lo consentono */
var hv=d.getElementById("heroVideo");
if(hv){var cn=navigator.connection||{},ok=!rm&&!cn.saveData&&!/2g/.test(cn.effectiveType||"");
 if(ok){var mob=matchMedia("(max-width:900px)").matches;hv.src=mob?hv.dataset.m:hv.dataset.d;hv.addEventListener("canplay",function(){hv.classList.add("on");hv.play().catch(function(){})},{once:true});hv.load()}}
d.querySelectorAll("video[data-lazy]").forEach(function(v){if(!("IntersectionObserver"in window))return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!v.src){v.src=v.dataset.src}v.play&&v.play().catch(function(){})}else v.pause&&v.pause()})},{threshold:.25});o.observe(v)});
/* FAQ */
var q=d.getElementById("faqSearch");
if(q){var qs=[].slice.call(d.querySelectorAll("details.q")),ch=[].slice.call(d.querySelectorAll(".chip")),cat="all",no=d.querySelector(".none");
 function ap(){var t=q.value.trim().toLowerCase(),n=0;qs.forEach(function(e){var m=(cat==="all"||e.dataset.cat===cat)&&(!t||e.textContent.toLowerCase().indexOf(t)>-1);e.style.display=m?"":"none";if(m)n++});no.style.display=n?"none":"block"}
 q.addEventListener("input",ap);ch.forEach(function(c){c.addEventListener("click",function(){ch.forEach(function(x){x.setAttribute("aria-pressed","false")});c.setAttribute("aria-pressed","true");cat=c.dataset.cat;ap()})})}
})();
