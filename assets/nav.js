// assets/nav.js — menu mobile, link «Vai al contenuto» e classe .js (caricato nell'head, senza defer).
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('header.site');
    var nav = header && header.querySelector('nav.primary');
    var row = header && header.querySelector('.nav-row');
    var main = document.getElementById('main-content');
    if (main) {
      if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
      var skip = document.createElement('a');
      skip.className = 'skip-link';
      skip.href = '#main-content';
      skip.textContent = 'Vai al contenuto';
      document.body.insertBefore(skip, document.body.firstChild);
    }
    if (!nav || !row) return;
    nav.id = nav.id || 'site-nav';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-toggle';
    btn.setAttribute('aria-controls', nav.id);
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Apri il menu');
    btn.innerHTML = '<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>';
    row.insertBefore(btn, nav);

    function setOpen(open, returnFocus) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
      if (!open && returnFocus) btn.focus();
    }
    btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (a && nav.classList.contains('open')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false, true);
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !header.contains(e.target)) setOpen(false);
    });
    header.addEventListener('focusout', function (e) {
      if (nav.classList.contains('open') && e.relatedTarget && !header.contains(e.relatedTarget)) setOpen(false);
    });
    var mq = window.matchMedia('(min-width: 761px)');
    var onChange = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else mq.addListener(onChange);
  });
})();
