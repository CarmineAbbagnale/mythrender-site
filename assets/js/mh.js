(function(){
var d=document,h=d.documentElement,me=d.currentScript,root=new URL("../../",me.src).href;
h.classList.add("js-mh");
function u(p){return root+p}
/* in alto: Scarica e Prova online, sempre visibili */
var cta=d.querySelector("header.mh .mh-cta");
if(cta){cta.textContent="Prova online";var dl=d.createElement("a");dl.className="mbtn mbtn-s mh-cta mh-dl";dl.href=u("la-mia-app/");dl.textContent="Scarica";cta.parentNode.insertBefore(dl,cta)}
/* menu a tutto schermo */
var head=d.querySelector("header.mh"),nav=head&&head.querySelector(".mh-n");
if(nav){
var old=head.querySelectorAll(".mh-t,.mh-k");for(var i=0;i<old.length;i++)old[i].remove();
var b=d.createElement("button");b.type="button";b.className="mh-k";b.textContent="☰";b.setAttribute("aria-label","Apri il menu");b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","mh-menu");head.appendChild(b);
function a(p,t,c){return '<a href="'+u(p)+'"'+(c?' class="'+c+'"':"")+">"+t+"</a>"}
var m=d.createElement("dialog");m.id="mh-menu";m.className="mh-menu";m.setAttribute("aria-label","Menu");
m.innerHTML='<div class="in"><div class="top"><img src="'+u("assets/img/lockup-orizzontale.png")+'" alt="Mythrender" width="147" height="42"><button type="button" aria-label="Chiudi il menu">✕</button></div>'+
"<h2>Gioca</h2>"+a("app/","Prova online","mbtn mbtn-p")+a("la-mia-app/","Scarica l’app","mbtn mbtn-s")+
"<h2>Scopri</h2>"+a("funzioni/","Funzioni")+a("come-funziona/","Come funziona")+a("faq/","Domande frequenti")+
"<h2>Esplora</h2>"+a("il-richiamo-dell-abisso/","Il richiamo dell’abisso")+a("social/","Community")+
'<div class="legal"><h2>Informazioni e tutele</h2>'+a("privacy-policy/","Privacy")+a("cookie/","Cookie")+a("regolamento/","Regolamento e termini")+a("sicurezza/","Sicurezza e account")+a("copyright/","Copyright e licenze")+"</div></div>";
d.body.appendChild(m);
var y=0;
function open(){if(!m.showModal){location.href=u("funzioni/");return}y=scrollY;h.classList.add("mh-lock");var s=d.body.style;s.position="fixed";s.top=-y+"px";s.left=s.right="0";s.width="100%";m.showModal();m.scrollTop=0;b.setAttribute("aria-expanded","true")}
function done(){if(!h.classList.contains("mh-lock"))return;h.classList.remove("mh-lock");var s=d.body.style;s.position=s.top=s.left=s.right=s.width="";scrollTo({top:y,left:0,behavior:"instant"});b.setAttribute("aria-expanded","false")}
function close(){if(m.open)m.close();done()}
b.addEventListener("click",open);
m.addEventListener("close",done);
m.querySelector("button").addEventListener("click",close);
m.addEventListener("click",function(e){if(e.target.closest("a"))close()});
addEventListener("resize",function(){if(innerWidth>900&&m.open)close()});addEventListener("pageshow",close);
}
/* avviso sui cookie: è un'informazione, non un consenso */
var K="mr_cookie_ok",seen=false;try{seen=localStorage.getItem(K)==="1"}catch(e){}
if(!seen&&!/\/cookie\/$/.test(location.pathname)){
var c=d.createElement("aside");c.className="ck";c.setAttribute("aria-label","Informazione sui cookie");
c.innerHTML='<p><b>Cookie e strumenti tecnici</b>Niente cookie di profilazione né pubblicità. Usiamo solo la memoria tecnica del browser e un contatore anonimo delle visite. <a href="'+u("cookie/")+'">Cookie</a> · <a href="'+u("privacy-policy/")+'">Privacy</a></p><button type="button">Ho capito</button>';
c.querySelector("button").addEventListener("click",function(){try{localStorage.setItem(K,"1")}catch(e){}c.remove()});
d.body.appendChild(c);
}
/* comparsa leggera */
var ups=d.querySelectorAll(".up");
if("IntersectionObserver"in window){var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}})},{threshold:.1});ups.forEach(function(x){o.observe(x)})}else ups.forEach(function(x){x.classList.add("in")});
})();
