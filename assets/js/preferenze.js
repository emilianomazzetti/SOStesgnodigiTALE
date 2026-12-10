/* preferenze.js: tema e dimensione del testo, comuni a tutte le pagine.
   Sono l'unica cosa salvata nel browser. Nessun servizio esterno. */
(function () {
  'use strict';
  function pref(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var DIM = ['', 'grande', 'enorme'];
  function applicaTema(t) {
    if (t) document.documentElement.setAttribute('data-theme', t);
    Array.prototype.forEach.call(document.querySelectorAll('[data-tema]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-tema') === t));
    });
  }
  function applicaDim(i) {
    i = Math.max(0, Math.min(2, i));
    if (DIM[i]) document.documentElement.setAttribute('data-size', DIM[i]); else document.documentElement.removeAttribute('data-size');
    return i;
  }
  applicaTema(pref('tema'));
  var dim = applicaDim(parseInt(pref('dim') || '0', 10) || 0);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b) return;
    if (b.dataset.tema) { applicaTema(b.dataset.tema); pref('tema', b.dataset.tema); }
    if (b.dataset.dim) { dim = applicaDim(dim + (b.dataset.dim === 'piu' ? 1 : -1)); pref('dim', String(dim)); }
  });
})();
