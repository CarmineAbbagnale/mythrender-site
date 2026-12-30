// Tocca una schermata per vederla grande.
(function(){
  var d=document.createElement('dialog'); if(!d.showModal) return;
  d.className='zoom'; d.setAttribute('aria-label','Schermata ingrandita');
  var big=document.createElement('img'), b=document.createElement('button'); big.alt='';
  b.type='button'; b.textContent='Chiudi'; d.appendChild(big); d.appendChild(b); document.body.appendChild(d);
  b.addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d||e.target===big)d.close()});
  document.querySelectorAll('.mph-f img,.pcf-f img,.hero-show img').forEach(function(i){
    i.classList.add('zoomable'); i.tabIndex=0; i.setAttribute('role','button'); i.setAttribute('aria-label',i.alt+'. Ingrandisci');
    function open(){big.src=i.currentSrc.replace('-pc-640.','-pc.')||i.src; big.alt=i.alt; d.showModal()}
    i.addEventListener('click',open);
    i.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
  });
})();
