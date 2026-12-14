document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.install-tabs').forEach(function (group) {
    var btns = Array.prototype.slice.call(group.querySelectorAll('.tabbtn'));
    var panels = group.querySelectorAll('.panel');
    function select(btn, focus) {
      btns.forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p) { p.classList.remove('active'); });
      var target = group.querySelector('#' + btn.dataset.tab);
      if (target) target.classList.add('active');
      if (focus) btn.focus();
    }
    var current = btns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; });
    btns.forEach(function (btn, i) {
      btn.setAttribute('role', 'tab');
      btn.type = 'button';
      btn.id = btn.id || ('tabbtn-' + btn.dataset.tab);
      btn.setAttribute('aria-controls', btn.dataset.tab);
      var panel = group.querySelector('#' + btn.dataset.tab);
      if (panel) { panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', btn.id); }
      btn.tabIndex = btn.getAttribute('aria-selected') === 'true' ? 0 : -1;
      btn.addEventListener('click', function () { select(btn, false); });
      btn.addEventListener('keydown', function (e) {
        var k = e.key, j = -1;
        if (k === 'ArrowRight') j = (i + 1) % btns.length;
        else if (k === 'ArrowLeft') j = (i - 1 + btns.length) % btns.length;
        else if (k === 'Home') j = 0;
        else if (k === 'End') j = btns.length - 1;
        if (j >= 0) { e.preventDefault(); select(btns[j], true); }
      });
    });
    if (btns.length && current.length !== 1) select(current[0] || btns[0], false);
  });
});
