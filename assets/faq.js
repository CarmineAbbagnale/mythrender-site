document.addEventListener('DOMContentLoaded', function () {
  var n = 0;
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (!btn) return;
    btn.type = 'button';
    if (panel) {
      n += 1;
      var pid = panel.id || ('faq-risposta-' + n);
      panel.id = pid;
      btn.setAttribute('aria-controls', pid);
    }
    btn.addEventListener('click', function () {
      var willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });
});
