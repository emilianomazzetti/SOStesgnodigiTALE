/* blog.js: mostra gli ultimi articoli dei blog da ../contenuti/blog/notizie.json.
   Il file è aggiornato ogni giorno da un'automazione: la pagina non contatta i blog.
   I testi arrivano da siti di terzi: si inseriscono solo come testo, mai come HTML. */
(function () {
  'use strict';
  var box = document.getElementById('ultimi');
  var stato = document.getElementById('ultimi-stato');
  if (!box || !stato) return;

  function data(iso, conOra) {
    var d = new Date(iso);
    if (!iso || isNaN(d)) return '';
    var o = { day: 'numeric', month: 'long', year: 'numeric' };
    if (conOra) { o.hour = '2-digit'; o.minute = '2-digit'; }
    return d.toLocaleDateString('it-IT', o);
  }

  function crea(tag, testo, cls) {
    var n = document.createElement(tag);
    if (testo) n.textContent = testo;
    if (cls) n.className = cls;
    return n;
  }

  fetch('../contenuti/blog/notizie.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      var art = ((d && d.articoli) || []).filter(function (a) { return a && a.titolo && /^https?:\/\//i.test(a.link); });
      if (!art.length) { stato.textContent = 'Gli articoli non sono ancora disponibili: l’elenco si aggiorna una volta al giorno.'; return; }
      stato.textContent = 'Aggiornato il ' + data(d.aggiornato, true) + '. ' + art.length + ' articoli.';
      art.forEach(function (a) {
        var li = crea('li', '', 'scheda');
        var h = crea('h3');
        var l = crea('a', '', 'link-esterno');
        l.href = a.link; l.rel = 'noopener noreferrer';
        l.textContent = a.titolo;
        if (a.lingua) l.lang = a.lingua;
        l.appendChild(crea('span', ' (apre un sito esterno)', 'solo-lettori'));
        h.appendChild(l); li.appendChild(h);
        var p = crea('p', '', 'piccolo');
        var b = crea('span', a.blog); if (a.lingua) b.lang = a.lingua;
        p.appendChild(b);
        var dt = data(a.data);
        if (dt) p.appendChild(document.createTextNode(' · ' + dt));
        li.appendChild(p);
        box.appendChild(li);
      });
    })
    .catch(function () { stato.textContent = 'Non riesco a caricare gli ultimi articoli. L’elenco dei blog qui sotto resta disponibile.'; });
})();
