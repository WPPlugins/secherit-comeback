(function () {
  'use strict';
  document.addEventListener('click', function (event) {
    var el = event.target.closest('[data-cb-confirm]');
    if (el && !window.confirm(el.getAttribute('data-cb-confirm'))) { event.preventDefault(); }
  });
  document.addEventListener('submit', function (event) {
    var form = event.target.closest('.cb-send');
    if (event.submitter && event.submitter.getAttribute('form')) return;
    if (!form) return;
    var btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = (window.ComebackAdmin && ComebackAdmin.sending) || 'Sending…'; }
  });
})();
(function () {
  'use strict';
  var box = document.querySelector('[data-cb-welcome]');
  if (!box || box.getAttribute('data-running') !== '1' || !window.ComebackAdmin) return;
  var bar = box.querySelector('.cb-progress span');
  var text = box.querySelector('[data-cb-progress-text]');
  function fmt(s, a, b) { return s.replace('%1$s', a).replace('%2$s', b); }
  function poll() {
    var body = new URLSearchParams({ action: 'comeback_progress', _ajax_nonce: ComebackAdmin.nonce });
    fetch(ComebackAdmin.ajax, { method: 'POST', credentials: 'same-origin', body: body })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.success) { setTimeout(poll, 4000); return; }
        var d = res.data;
        var pct = d.total ? Math.min(100, Math.max(5, Math.round(100 * d.read / d.total))) : (d.done ? 100 : 5);
        if (bar) bar.style.width = (d.done ? 100 : pct) + '%';
        if (text) text.textContent = fmt(ComebackAdmin.reading, d.read.toLocaleString(), d.total.toLocaleString());
        if (d.done) { window.location.reload(); return; }
        setTimeout(poll, 500);
      })
      .catch(function () { setTimeout(poll, 4000); });
  }
  poll();
})();
(function () {
  'use strict';
  // Outside the welcome screen: keep reading orders while the page is open, then show the numbers.
  if (!document.querySelector('[data-cb-reading]') || document.querySelector('[data-cb-welcome]') || !window.ComebackAdmin) return;
  function poll() {
    var body = new URLSearchParams({ action: 'comeback_progress', _ajax_nonce: ComebackAdmin.nonce });
    fetch(ComebackAdmin.ajax, { method: 'POST', credentials: 'same-origin', body: body })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.success && res.data.done) { window.location.reload(); return; }
        setTimeout(poll, res && res.success ? 500 : 4000);
      })
      .catch(function () { setTimeout(poll, 4000); });
  }
  poll();
})();
