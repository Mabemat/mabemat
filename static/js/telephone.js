/* MaBémat - affichage sur téléphone (écran de 700 px ou moins). Sur ordinateur, ce fichier ne fait rien.
   - grands tableaux des exercices : la colonne des titres reste fixe, « Fais glisser » tant qu'il reste une suite ;
   - formules trop larges : réduites juste ce qu'il faut ;
   - ponctuation : « : ; ? ! » ne passent jamais seuls à la ligne. */
(function () {
  'use strict';
  var tel = window.matchMedia('(max-width: 700px)');
  if (!tel.matches) return;

  function ponctuation() {
    var zone = document.querySelector('main, .page-home');
    if (!zone) return;
    var w = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, null), n, l = [];
    while ((n = w.nextNode())) if (/ [:;?!»]|« /.test(n.data) && !n.parentElement.closest('.katex, pre, code, script, style, svg')) l.push(n);
    l.forEach(function (t) { t.data = t.data.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); });
  }

  function figer(table) {
    /* Colonnes fixes : la première, et la deuxième si la première n'est qu'un numéro de ligne (tableur) */
    var lignes = [].slice.call(table.rows), premieres = lignes.filter(function (r) { return r.cells.length > 2 && r.cells[0].colSpan === 1; });
    if (!premieres.length) return;
    var r = premieres[premieres.length - 1], w0 = r.cells[0].offsetWidth, nb = w0 < 50 ? 2 : 1;
    var large = w0 + (nb === 2 ? r.cells[1].offsetWidth : 0);
    if (large > table.parentElement.clientWidth * 0.55) { if (nb === 1) return; nb = 1; }
    lignes.forEach(function (x) {
      for (var c = 0, col = 0; c < x.cells.length && col < nb; c++) {
        var cel = x.cells[c];
        if (col + cel.colSpan > nb) break;
        cel.classList.add('tel-fixe');
        cel.style.left = (col ? w0 : 0) + 'px';
        col += cel.colSpan;
      }
    });
  }

  function tableaux() {
    document.querySelectorAll('.xo table').forEach(function (t) {
      if (t.closest('.tel-tableau') || t.closest('.katex')) return;
      var parent = t.parentElement;
      if (!parent.clientWidth || t.offsetWidth <= parent.clientWidth + 2) return;
      var boite = document.createElement('div'), glisse = document.createElement('div'), indice = document.createElement('span');
      boite.className = 'tel-tableau';
      glisse.className = 'tel-glisse';
      glisse.tabIndex = 0;
      glisse.setAttribute('role', 'region');
      glisse.setAttribute('aria-label', 'Tableau, à faire glisser');
      indice.className = 'tel-indice';
      indice.setAttribute('aria-hidden', 'true');
      indice.textContent = 'Fais glisser →';
      parent.insertBefore(boite, t);
      boite.appendChild(indice);
      boite.appendChild(glisse);
      glisse.appendChild(t);
      figer(t);
      function fin() { boite.classList.toggle('au-bout', glisse.scrollLeft + glisse.clientWidth >= glisse.scrollWidth - 12); }
      glisse.addEventListener('scroll', fin, { passive: true });
      fin();
    });
  }

  /* Formule trop large pour l'écran : un peu réduite pour rester entière (au-delà, elle défile au doigt) */
  function formules() {
    document.querySelectorAll('.as-q .katex-display, .xo .katex-display, .lc-enonce .katex-display').forEach(function (d) {
      var k = d.querySelector('.katex');
      if (!k || !d.clientWidth || k.style.fontSize || d.scrollWidth <= d.clientWidth + 2) return;
      var taille = parseFloat(getComputedStyle(k).fontSize);
      k.style.fontSize = (taille * Math.max(.68, d.clientWidth / d.scrollWidth * .98)).toFixed(1) + 'px';
    });
  }
  function larges() { tableaux(); formules(); }

  function tout() { ponctuation(); larges(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(formules); }
  if (document.readyState === 'complete') tout(); else window.addEventListener('load', tout);
  /* Tableaux d'une correction ou d'une séance qui s'ouvre */
  document.addEventListener('click', function (e) { if (e.target.closest('button, a[href^="#"]')) setTimeout(larges, 80); });
  window.addEventListener('hashchange', function () { setTimeout(larges, 80); });
})();
