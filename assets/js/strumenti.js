/* strumenti.js: ricerca e filtri sull'elenco degli strumenti digitali.
   Legge ../contenuti/strumenti/strumenti.json. Nessun servizio esterno. */
(function () {
  'use strict';

  var CATEGORIE = {
    'quiz': 'Quiz e giochi a risposta',
    'creare-giochi-storie': 'Creare giochi e storie',
    'schede-puzzle': 'Schede e puzzle da stampare',
    'coding-robotica': 'Coding e robotica',
    'matematica': 'Matematica',
    'logica-attenzione': 'Logica e attenzione',
    'scienze-simulazioni': 'Scienze e simulazioni',
    'lingue': 'Lingue e parole',
    'musica': 'Musica',
    'arte-disegno': 'Arte e disegno',
    'gestione-classe': 'Gestione della classe',
    'cittadinanza-digitale': 'Cittadinanza e sicurezza',
    'intelligenza-artificiale': 'Intelligenza artificiale',
    'realta-virtuale': 'Realtà virtuale'
  };
  var USI = { 'docente-crea': 'Il docente crea', 'alunni-usano': 'Lo usano gli alunni', 'lim': 'Alla LIM', 'stampa': 'Da stampare' };
  var COSTI = { 'gratuito': 'Gratuito', 'freemium': 'Gratuito con parti a pagamento', 'pagamento': 'A pagamento', 'non-verificato': 'Costo da verificare' };
  var ACCOUNT = { 'no': 'Senza account', 'si': 'Richiede account', 'non-verificato': 'Account da verificare' };
  var ITA = { 'si': 'In italiano', 'parziale': 'In parte in italiano', 'no': 'Non in italiano', 'non-verificato': 'Lingua da verificare' };
  var ORD = { infanzia: 'Infanzia', primaria: 'Primaria', secondaria: 'Secondaria di primo grado' };

  var dati = [];
  var el = function (id) { return document.getElementById(id); };

  /* minuscolo e senza accenti */
  function norm(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function riempi(sel, voci) {
    Object.keys(voci).forEach(function (k) {
      var o = document.createElement('option'); o.value = k; o.textContent = voci[k]; sel.appendChild(o);
    });
  }

  function testoRicerca(s) {
    return norm([s.nome, s.cosa_e, s.cosa_fa, s.uso_in_classe, s.idee_inclusione, CATEGORIE[s.categoria]].join(' '));
  }

  function filtra() {
    var q = norm(el('q').value).split(/\s+/).filter(Boolean);
    var cat = el('f-categoria').value, ord = el('f-ordine').value, uso = el('f-uso').value,
        costo = el('f-costo').value, senza = el('f-senza').checked;
    return dati.filter(function (s) {
      if (cat && s.categoria !== cat) return false;
      if (ord && s.ordini.indexOf(ord) < 0) return false;
      if (uso && s.uso.indexOf(uso) < 0) return false;
      if (costo && s.costo !== costo) return false;
      if (senza && s.account_alunni !== 'no') return false;
      return q.every(function (w) { return s._t.indexOf(w) >= 0; });
    });
  }

  function crea(tag, testo, cls) {
    var n = document.createElement(tag);
    if (testo != null) n.textContent = testo;
    if (cls) n.className = cls;
    return n;
  }
  function riga(dl, titolo, testo) {
    dl.appendChild(crea('dt', titolo)); dl.appendChild(crea('dd', testo));
  }

  function scheda(s) {
    var li = crea('li');
    var art = crea('article', null, 'scheda');
    var h = crea('h3'); h.id = 'h-' + s.id;
    var a = crea('a', s.nome, 'link-esterno');
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    var sr = crea('span', ' (apre un sito esterno in una nuova scheda)', 'solo-lettori');
    a.appendChild(sr); h.appendChild(a); art.appendChild(h);
    art.setAttribute('aria-labelledby', h.id);
    art.appendChild(crea('p', CATEGORIE[s.categoria] || s.categoria, 'piccolo'));

    var et = crea('ul', null, 'etichette');
    [ACCOUNT[s.account_alunni], COSTI[s.costo], ITA[s.lingua_italiano]]
      .concat(s.ordini.map(function (o) { return ORD[o]; }))
      .concat(s.uso.map(function (u) { return USI[u]; }))
      .forEach(function (t) { et.appendChild(crea('li', t, 'etichetta')); });
    art.appendChild(et);

    var dl = crea('dl');
    riga(dl, 'Cos’è', s.cosa_e);
    riga(dl, 'Cosa fa', s.cosa_fa);
    riga(dl, 'In classe', s.uso_in_classe);
    riga(dl, 'Inclusione', s.idee_inclusione);
    riga(dl, 'Privacy', s.note_privacy);
    art.appendChild(dl);
    art.appendChild(crea('p', s.verificato ? 'Link controllato il ' + s.verificato : 'Link non ancora verificato', 'piccolo'));
    li.appendChild(art);
    return li;
  }

  function mostra() {
    var ris = filtra(), ul = el('elenco');
    ul.textContent = '';
    ris.forEach(function (s) { ul.appendChild(scheda(s)); });
    el('vuoto').hidden = ris.length > 0;
    el('conteggio').textContent = ris.length === 1 ? '1 strumento trovato' : ris.length + ' strumenti trovati';
  }

  /* Propone di togliere il primo filtro attivo (ultimo se non ce ne sono) */
  function togliFiltro() {
    var ordine = ['f-senza', 'f-costo', 'f-uso', 'f-ordine', 'f-categoria'];
    for (var i = 0; i < ordine.length; i++) {
      var c = el(ordine[i]);
      if (c.type === 'checkbox' ? c.checked : c.value) { if (c.type === 'checkbox') c.checked = false; else c.value = ''; mostra(); return; }
    }
    el('q').value = ''; mostra();
  }

  /* Preferenze di visualizzazione: sono l'unica cosa salvata nel browser */
  function pref(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var DIM = ['', 'grande', 'enorme'];
  function applicaTema(t) {
    var r = document.documentElement;
    if (t) r.setAttribute('data-theme', t);
    Array.prototype.forEach.call(document.querySelectorAll('[data-tema]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-tema') === t));
    });
  }
  function applicaDim(i) {
    i = Math.max(0, Math.min(2, i));
    if (DIM[i]) document.documentElement.setAttribute('data-size', DIM[i]); else document.documentElement.removeAttribute('data-size');
    return i;
  }

  function avvia() {
    riempi(el('f-categoria'), CATEGORIE); riempi(el('f-ordine'), ORD);
    riempi(el('f-uso'), USI); riempi(el('f-costo'), COSTI);
    // Le categorie senza voci (es. realtà virtuale) non si mostrano nel filtro
    Array.prototype.forEach.call(el('f-categoria').options, function (o) {
      if (o.value && !dati.some(function (s) { return s.categoria === o.value; })) o.remove();
    });
    ['q', 'f-categoria', 'f-ordine', 'f-uso', 'f-costo', 'f-senza'].forEach(function (id) {
      el(id).addEventListener(id === 'q' ? 'input' : 'change', mostra);
    });
    el('azzera').addEventListener('click', function () {
      el('q').value = ''; ['f-categoria', 'f-ordine', 'f-uso', 'f-costo'].forEach(function (i) { el(i).value = ''; });
      el('f-senza').checked = false; mostra();
    });
    el('togli-filtro').addEventListener('click', togliFiltro);
    mostra();
  }

  /* Tema e dimensione: attivi anche se i dati non si caricano */
  var temaSalvato = pref('tema');
  applicaTema(temaSalvato);
  var dim = applicaDim(parseInt(pref('dim') || '0', 10) || 0);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b) return;
    if (b.dataset.tema) { applicaTema(b.dataset.tema); pref('tema', b.dataset.tema); }
    if (b.dataset.dim) { dim = applicaDim(dim + (b.dataset.dim === 'piu' ? 1 : -1)); pref('dim', String(dim)); }
  });

  fetch('../contenuti/strumenti/strumenti.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { dati = d; dati.forEach(function (s) { s._t = testoRicerca(s); }); avvia(); })
    .catch(function () {
      el('conteggio').textContent = '';
      var v = el('vuoto'); v.hidden = false; v.textContent = 'Non riesco a caricare l’elenco. Se apri il file direttamente dal computer, usa un server locale o la versione pubblicata.';
    });
})();
