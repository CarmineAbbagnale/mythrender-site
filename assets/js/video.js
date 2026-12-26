/* Video a richiesta: il file si scarica solo dopo il clic. Senza JavaScript il poster e' un link diretto all'MP4. */
(function(){
var d=document,all=[].slice.call(d.querySelectorAll("a.vid-play")),cur=null;
function close(){if(!cur)return;var v=cur.v;v.pause();v.removeAttribute("src");v.load();v.parentNode.replaceChild(cur.a,v);cur=null}
all.forEach(function(a){a.addEventListener("click",function(e){
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();close();
 var mob=a.dataset.m&&matchMedia("(max-width:700px)").matches,im=a.querySelector("img"),v=d.createElement("video");
 v.controls=true;v.playsInline=true;v.preload="metadata";v.poster=mob&&a.dataset.posterM||im.currentSrc||im.src;v.setAttribute("aria-label",a.getAttribute("aria-label")||"");
 if(mob)v.className="vert";
 var t=d.createElement("track");t.kind="captions";t.srclang="it";t.label="Italiano";t.src=mob&&a.dataset.vttM?a.dataset.vttM:a.dataset.vtt;v.appendChild(t);
 v.addEventListener("error",function(){if(!cur||cur.v!==v)return;var p=v.parentNode,m=d.createElement("p");close();m.className="vid-err";m.setAttribute("role","alert");m.textContent="Il video non si è caricato. Controlla la connessione e riprova.";if(p.nextElementSibling)p.parentNode.insertBefore(m,p.nextElementSibling);else p.parentNode.appendChild(m)});
 v.src=mob?a.dataset.m:a.href;a.parentNode.replaceChild(v,a);cur={a:a,v:v};v.focus();var pr=v.play();if(pr)pr.catch(function(){});
})});
})();
