/* Page de séance d'automatismes, les 4 niveaux :
   - affiche la séance demandée dans l'adresse (#seance-39 au collège, #devoir au lycée) ;
   - ouvre les corrections, une par une ou toutes ; au lycée, celles du devoir demandent le code ;
   - « Projeter en classe » (touche P) : une question à la fois, en grand.
   Raccourcis en projection : flèches (question), espace (correction, puis suite), haut et bas (parties de la correction), + − 0 (taille),
   C (fond sombre), F (plein écran), 1 à 9 (aller à la question), Échap (quitter). */
(function () {
  'use strict';
  var M = window.MB_AUTO, racine = document.documentElement;
  var vues = [].slice.call(document.querySelectorAll('.as-seance'));
  if (!vues.length) return;
  function lire(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function garder(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function tous(sel, dans) { return [].slice.call((dans || document).querySelectorAll(sel)); }

  /* ── Séance affichée ── */
  var ici = null, titreSite = document.title.split(' — ').pop();
  racine.classList.add('js-seance');
  function afficher() {
    var id = decodeURIComponent(location.hash.slice(1));
    ici = vues.filter(function (v) { return v.id === id; })[0] || ici || vues[0];
    vues.forEach(function (v) { v.classList.toggle('ici', v === ici); });
    document.title = ici.dataset.projete.replace(/ · (?!Devoir|Séance).*/, '') + ' — ' + titreSite;
  }
  afficher();
  window.addEventListener('hashchange', function () { afficher(); window.scrollTo({ top: 0, behavior: 'instant' }); });
  if (location.hash) window.addEventListener('load', function () { window.scrollTo({ top: 0, behavior: 'instant' }); });
  if (M.lundis && window.MB_semaine) {
    var s = window.MB_semaine(M.lundis);
    vues.forEach(function (v) {
      if (+v.dataset.semaine !== s.n) return;
      v.classList.add('cette-semaine');
      if (!s.encours) v.querySelector('.as-tag-semaine').textContent = 'À la rentrée';
    });
  }

  /* ── Formules (corrections protégées, ajoutées après le premier rendu) ── */
  function formules(el) {
    if (window.renderMathInElement) window.renderMathInElement(el, { delimiters: [
      { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }] });
  }

  /* ── Code ── */
  var CLE = 'mabemat-corrections';
  function empreinte(t) {   /* FNV-1a 32 bits, comme hash.FNV32a de Hugo */
    var h = 0x811c9dc5;
    for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h;
  }
  function ouvrirProtegees() {
    vues.forEach(function (v) {
      if (!v.hasAttribute('data-protege') || v.classList.contains('ouverte')) return;
      v.classList.add('ouverte');
      tous('[data-c]', v).forEach(function (d) {
        var o = Uint8Array.from(atob(d.dataset.c), function (c) { return c.charCodeAt(0); });
        d.innerHTML = new TextDecoder().decode(o);
        d.removeAttribute('data-c');
      });
      if (window.renderMathInElement) tous('.corr-box', v).forEach(formules);
    });
  }
  function verrouillee(v) { return v.hasAttribute('data-protege') && !v.classList.contains('ouverte'); }
  var fen = null, suite = null;
  function demanderCode(apres) {
    if (!fen) {
      fen = document.createElement('dialog');
      fen.className = 'as-code';
      fen.setAttribute('aria-labelledby', 'as-code-t');
      fen.innerHTML = '<form><h2 id="as-code-t">Correction protégée</h2>' +
        '<label for="as-code-i">Entre le code pour afficher les corrections.</label>' +
        '<input id="as-code-i" type="password" inputmode="numeric" maxlength="8" autocomplete="off">' +
        '<p role="alert"></p><div><button class="rf-pill rf-pill-citron" type="submit">Valider</button>' +
        '<button class="rf-pill" type="button">Annuler</button></div></form>';
      document.body.appendChild(fen);
      var inp = fen.querySelector('input'), err = fen.querySelector('[role="alert"]');
      fen.querySelector('form').addEventListener('submit', function (e) {
        e.preventDefault();
        if (empreinte('mabemat-' + inp.value.trim()) === M.code) {
          try { sessionStorage.setItem(CLE, '1'); } catch (x) {}
          ouvrirProtegees(); fen.close(); if (suite) suite();
        } else { err.textContent = 'Ce n\'est pas le bon code.'; inp.value = ''; inp.focus(); }
      });
      fen.querySelector('button[type="button"]').addEventListener('click', function () { fen.close(); });
    }
    suite = apres;
    fen.querySelector('input').value = ''; fen.querySelector('[role="alert"]').textContent = '';
    fen.showModal(); fen.querySelector('input').focus();
  }
  function avecCode(v, f) { if (verrouillee(v)) demanderCode(f); else f(); }
  /* Code déjà donné dans cet onglet : on ne le redemande pas d'une page à l'autre */
  try { if (sessionStorage.getItem(CLE) === '1') ouvrirProtegees(); } catch (e) {}

  /* ── Corrections ── */
  function ouvert(b) { return b.getAttribute('aria-expanded') === 'true'; }
  function montrer(b, oui) {
    document.getElementById(b.dataset.voir).classList.toggle('open', oui);
    b.setAttribute('aria-expanded', oui);
    b.textContent = oui ? 'Cacher la correction' : 'Voir la correction';
  }
  vues.forEach(function (v) {
    var boutons = tous('[data-voir]', v), tout = v.querySelector('[data-tout]'), fin = v.querySelector('[data-fin]'), vus = [];
    function maj() {
      var o = boutons.length > 0 && boutons.every(ouvert);
      tout.textContent = o ? 'Cacher toutes les corrections' : 'Afficher toutes les corrections';
      tout.setAttribute('aria-pressed', o);
      /* Toutes les corrections vues au moins une fois : la mascotte est fière */
      boutons.forEach(function (b) { if (ouvert(b) && vus.indexOf(b) < 0) vus.push(b); });
      if (fin && fin.hidden && vus.length === boutons.length) fin.hidden = false;
    }
    if (!boutons.length) tout.hidden = true;
    boutons.forEach(function (b) {
      b.addEventListener('click', function () { avecCode(v, function () { montrer(b, !ouvert(b)); maj(); }); });
    });
    tout.addEventListener('click', function () {
      avecCode(v, function () {
        var oui = !boutons.every(ouvert);
        boutons.forEach(function (b) { montrer(b, oui); });
        maj();
      });
    });
    tous('.as-choix', v).forEach(function (q) {   /* QCM de 1re */
      var reps = tous('.xo-rep', q), bonne = q.dataset.bonne, b = q.parentNode.querySelector('[data-voir]');
      if (bonne === undefined) { reps.forEach(function (r) { r.disabled = true; r.style.cursor = 'default'; }); return; }
      reps.forEach(function (r) {
        r.addEventListener('click', function () {
          reps.forEach(function (x) {
            x.classList.toggle('juste', x.dataset.rep === bonne);
            x.classList.toggle('faux', x === r && r.dataset.rep !== bonne);
            x.setAttribute('aria-pressed', x === r);
          });
          if (b) { montrer(b, true); maj(); }
        });
      });
    });
  });

  /* ══ Projection ══ */
  var CITRON = '<path d="M60 6C90 4 116 24 113 56c-3 31-25 50-55 50C28 106 5 86 8 56 11 26 31 8 60 6Z" fill="#EEF773"/>';
  var JOUES = '<circle cx="35" cy="65" r="6" fill="#FF70D2" opacity=".45"/><circle cx="85" cy="65" r="6" fill="#FF70D2" opacity=".45"/>';
  var RIANTS = '<path d="M40 52q6-7 12 0M67 52q6-7 12 0" stroke="#1B1A18" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  function masc(cl, d) { return '<svg class="' + cl + '" aria-hidden="true" viewBox="-20 -24 170 140">' + CITRON + d + JOUES + '</svg>'; }
  var MASC = {
    question: masc('flotte', '<circle cx="45" cy="48" r="8" fill="#1B1A18"/><circle cx="73" cy="48" r="8" fill="#1B1A18"/><circle cx="47" cy="45" r="2.5" fill="#FEFDFB"/><circle cx="75" cy="45" r="2.5" fill="#FEFDFB"/><ellipse cx="60" cy="72" rx="6" ry="8" fill="#1B1A18"/>'),
    bravo: masc('pop', RIANTS + '<path d="M48 64q12 18 24 0Z" fill="#1B1A18"/><path d="M54 72q6 4 12 0" fill="#FF8FA3"/><rect x="-6" y="10" width="8" height="4" rx="2" fill="#FF70D2" transform="rotate(-30 -2 12)"/><rect x="120" y="14" width="8" height="4" rx="2" fill="#395AFA" transform="rotate(25 124 16)"/><rect x="10" y="-10" width="7" height="4" rx="2" fill="#FF7714"/><rect x="98" y="-12" width="7" height="4" rx="2" fill="#46022F" transform="rotate(40 101 -10)"/><circle cx="128" cy="44" r="3" fill="#FF70D2"/><circle cx="-8" cy="46" r="3" fill="#395AFA"/>'),
    fin: masc('pop', RIANTS + '<path d="M52 67q8 8 16 0" stroke="#1B1A18" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M14 18l-8-8M60 -4v-10M106 18l8-8" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>')
  };
  var pj = document.createElement('div');
  pj.className = 'pj';
  pj.setAttribute('role', 'dialog'); pj.setAttribute('aria-modal', 'true'); pj.setAttribute('aria-label', 'Projection de la séance');
  pj.innerHTML =
    '<div class="pj-haut"><span class="pj-qui"><span class="pj-niveau"></span><span class="pj-mono" data-p="qui"></span></span>' +
    '<span class="pj-points" role="tablist" aria-label="Questions"></span>' +
    '<span class="pj-outils"><button type="button" data-a="moins" aria-label="Texte plus petit" title="Texte plus petit (−)">A−</button>' +
    '<button type="button" data-a="plus" aria-label="Texte plus grand" title="Texte plus grand (+)">A+</button>' +
    '<button type="button" data-a="sombre" aria-label="Fond sombre" title="Fond sombre (C)">◐</button>' +
    '<button type="button" data-a="plein" aria-label="Plein écran" title="Plein écran (F)"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3H3v5M21 8V3h-5M3 16v5h5M16 21h5v-5"/></svg></button>' +
    '<button type="button" data-a="quitter" class="pj-quitter" aria-label="Quitter la projection" title="Quitter (Échap)">✕</button></span></div>' +
    '<div class="pj-scene"><div class="pj-carte"><span class="pj-mono pj-numero" aria-live="polite"></span><div class="pj-q"></div><div class="corr" hidden><div class="corr-vue"><div class="corr-tout"></div></div><div class="corr-pages pj-mono" hidden><span aria-live="polite"></span><button type="button" data-a="avant" aria-label="Partie précédente de la correction">←</button><button type="button" data-a="apres" aria-label="Suite de la correction">→</button></div></div></div></div>' +
    '<div class="pj-bas"><button type="button" data-a="prec">← Précédente</button><button type="button" data-a="corr" class="pj-corr"></button><button type="button" data-a="suiv">Suivante →</button></div>' +
    '<div class="pj-masc" aria-hidden="true"></div>';
  document.body.appendChild(pj);
  function el(s) { return pj.querySelector(s); }
  var scene = el('.pj-scene'), carte = el('.pj-carte'), zq = el('.pj-q'), zc = el('.corr'), vue = el('.corr-vue'), tout = el('.corr-tout'), barre = el('.corr-pages'), points = el('.pj-points');
  var pages = [0], hpage = 0, pg = 0, qs = [], q = 0, corr = false, taille = +lire('mabemat-pj-taille') || 1, retour = null, copies = 0;
  if (taille < .6 || taille > 2) taille = 1;

  /* Copie d'un contenu de la page : identifiants des flèches renommés, espaces insécables avant ? ! : ; » */
  function copier(de, vers) {
    vers.innerHTML = de ? de.innerHTML : '';
    copies++;
    tous('marker[id]', vers).forEach(function (m) {
      var a = m.id, n = a + '-p' + copies; m.id = n;
      tous('[marker-end="url(#' + a + ')"]', vers).forEach(function (x) { x.setAttribute('marker-end', 'url(#' + n + ')'); });
    });
    var w = document.createTreeWalker(vers, NodeFilter.SHOW_TEXT), t, L = [];
    while ((t = w.nextNode())) if (!t.parentElement.closest('.katex')) L.push(t);
    L.forEach(function (t) {
      var v = t.nodeValue.replace(/[ \u00A0]+([?!:;»])/g, '\u00A0$1').replace(/«[ \u00A0]+/g, '«\u00A0');
      if (v !== t.nodeValue) t.nodeValue = v;
    });
  }
  /* Sur fond blanc, les couleurs claires des corrections (faites pour le fond prune) reprennent une version foncée */
  var FONCE = { '238, 247, 115': 'var(--pj-rep)', '252, 201, 171': 'var(--pj-rep)', '248, 185, 228': '#C2500F', '169, 229, 180': '#23742F',
    '255, 182, 138': '#C2500F', '255, 179, 179': '#B3261E', '190, 223, 254': '#1F5FA8', '254, 253, 251': 'inherit' };
  function foncer(zone) {
    tous('[style*="color"]', zone).forEach(function (e) {
      var m = /rgb\(([^)]+)\)/.exec(e.style.color);
      if (m && FONCE[m[1]]) e.style.setProperty('color', FONCE[m[1]], 'important');
    });
  }

  /* ── Mise en page ──
     Question seule : taille de la maquette, réduite si elle ne tient pas.
     Avec la correction : dessous si tout tient en grand, sinon à côté, avec la question en plus petit.
     La correction ne descend jamais sous une taille lisible du fond de la classe (3,6 % de la hauteur) :
     si elle est trop longue, elle s'affiche en plusieurs parties (bouton « Suite »). */
  var SOUS = .61, COTE = .7, MINI = 3.6 / 6.2;
  function var_(k, v) { pj.style.setProperty('--' + k, v); }
  function place() { var c = getComputedStyle(scene); return scene.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom); }
  function large(x) { return x.scrollWidth > x.clientWidth + 2; }
  function deborde() { return carte.offsetHeight > place() || large(zq) || large(vue); }
  function tenir(mini) {
    for (var f = 1; ; f = Math.max(mini, f - .04)) {   /* les figures diminuent plus vite que le texte */
      var_('auto', f.toFixed(3)); var_('fig', Math.max(.5, 1 - (1 - f) * 1.8).toFixed(2));
      if (!deborde()) return f;
      if (f <= mini) return 0;
    }
  }
  function mettreACote() {
    pj.classList.add('cote');
    pj.classList.toggle('large', !!zq.querySelector('img, table, .as-choix, .tabx'));
    var_('auto', 1); zc.style.display = 'none';
    for (var t = .56; t > .39; t -= .03) {
      var_('q', t.toFixed(2)); var_('figq', Math.round(40 - (.56 - t) * 110) + 'vh');
      if (carte.offsetHeight <= place() && !large(zq)) break;
    }
    zc.style.display = '';
  }
  /* Une formule plus large que sa colonne est réduite, elle seule */
  function reduireFormules() {
    tous('.katex-display, .pj-q .katex, .corr .katex', carte).forEach(function (k) {
      if (k.classList.contains('katex') && k.closest('.katex-display')) return;
      var bloc = k.classList.contains('katex-display') ? k : k.closest('p, .corr-tout, .pj-q'), l = k.classList.contains('katex-display') ? k.scrollWidth : k.offsetWidth;
      if (l > bloc.clientWidth + 2) { var x = k.classList.contains('katex') ? k : k.querySelector('.katex'); x.setAttribute('data-reduite', ''); x.style.fontSize = Math.max(.5, bloc.clientWidth / l * 1.02).toFixed(2) + 'em'; }
    });
    tous('table, .tabx', carte).forEach(function (t) {
      var b = t.parentElement;
      while (b !== carte && getComputedStyle(b).display === 'inline') b = b.parentElement;
      var l = Math.max(t.offsetWidth, t.scrollWidth, b.scrollWidth);
      if (t.closest('table table') || l <= b.clientWidth + 1) return;
      t.setAttribute('data-reduite', '');
      t.style.zoom = Math.max(.6, b.clientWidth / l * .98).toFixed(3);
    });
  }
  /* Endroits où l'on peut couper la correction : entre deux lignes, jamais au milieu d'une fraction, d'un tableau ou d'une figure */
  function decouper() {
    pages = [0]; pg = 0; vue.style.height = ''; tout.style.transform = ''; barre.hidden = true;
    if (!pj.classList.contains('cote') || zc.offsetHeight <= place() + 1) return;
    barre.hidden = false;
    var h = place() - (zc.offsetHeight - vue.offsetHeight), o = tout.getBoundingClientRect().top, R = [];
    var w = document.createTreeWalker(tout, NodeFilter.SHOW_TEXT), t, r = document.createRange();
    function ajouter(x, marge) { if (x.height > 1 && x.width > 0) R.push([x.top - o + x.height * marge, x.bottom - o - x.height * marge]); }
    while ((t = w.nextNode())) {
      if (!t.nodeValue.trim() || t.parentElement.closest('.katex-mathml')) continue;
      r.selectNodeContents(t); [].forEach.call(r.getClientRects(), function (x) { ajouter(x, .2); });
    }
    tous('img, tr, .tabx, .mfrac, .sqrt, .delimsizing', tout).forEach(function (e) { ajouter(e.getBoundingClientRect(), 0); });
    /* Lignes : éléments qui se chevauchent en hauteur */
    var L = [];
    R.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) {
      var d = L[L.length - 1];
      if (d && x[0] < d[1]) d[1] = Math.max(d[1], x[1]); else L.push([x[0], x[1]]);
    });
    if (!L.length) return;
    /* De préférence entre deux paragraphes, et sans finir une partie sur « … : » */
    var blocs = [].slice.call(tout.children).filter(function (e) { return e.previousElementSibling && getComputedStyle(e).display !== 'inline' && e.tagName !== 'BR'; })
      .map(function (e) { return [e.getBoundingClientRect().top - o, !/[:,]\s*$/.test(e.previousElementSibling.textContent)]; });
    var y = 0, i = 0, fin = L[L.length - 1][1];
    while (fin + 4 - y > h && pages.length < 12) {
      var der = i, bon = 0, note = -1;
      while (der + 1 < L.length && L[der + 1][1] + 4 - y <= h) der++;
      if (der === L.length - 1) break;
      for (var k = der; k >= i && L[k][1] - y > h * .45; k--) {
        var n = 1, bl = blocs.filter(function (b) { return b[0] > L[k][0] && b[0] <= L[k + 1][0] + 6; })[0];
        if (bl) n = bl[1] ? 3 : 2;
        if (n > note) { note = n; bon = k; }
      }
      if (note < 0) bon = der;
      i = bon + 1; y = (L[bon][1] + L[i][0]) / 2; pages.push(y);
    }
    pages.push(fin + 8); hpage = h;
  }
  function montrerPartie(i) {
    pg = i;
    var n = pages.length - 1, plusieurs = n > 1;   /* n = 0 : la correction tient sans découpage */
    if (n) { vue.style.height = Math.min(hpage, pages[i + 1] - pages[i]) + 'px'; tout.style.transform = 'translateY(' + -pages[i] + 'px)'; }
    barre.hidden = !plusieurs;
    barre.firstChild.textContent = 'Partie ' + (i + 1) + ' sur ' + n;
    el('[data-a="avant"]').disabled = i === 0; el('[data-a="apres"]').disabled = i >= n - 1;
    el('[data-a="corr"]').textContent = !corr ? 'Afficher la correction' : i < n - 1 ? 'Suite de la correction' : 'Cacher la correction';
    rangerMascotte();
  }
  /* Mascotte rangée dans la barre du bas : au milieu de l'espace entre « correction » et « Suivante » */
  function rangerMascotte() {
    var g = el('[data-a="corr"]').getBoundingClientRect().right, d = el('[data-a="suiv"]').getBoundingClientRect().left, m = el('.pj-masc');
    m.style.setProperty('--masc-x', Math.round((g + d) / 2) + 'px');
    m.classList.toggle('etroit', d - g < 220);
  }
  /* Question seule avec une figure : la figure passe à droite, en grand, si elle y gagne
     sans que le texte devienne nettement plus petit */
  function figureACote() {
    if (window.innerWidth <= 1100) return;
    var enfants = [].slice.call(zq.children), figs = enfants.filter(function (e) { return e.tagName === 'IMG' || (e.tagName === 'P' && e.children.length === 1 && e.firstElementChild.tagName === 'IMG' && !e.textContent.trim()); });
    var libre = [].some.call(zq.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); });
    if (figs.length !== 1 || enfants.length < 2 || libre || tous('img', zq).length !== 1 ||
      enfants.some(function (e) { return /^inline/.test(getComputedStyle(e).display); })) return;
    var im = zq.querySelector('img'), f0 = tenir(.6), h0 = haut(im), h1, f1;
    zq.style.setProperty('--lignes', enfants.length > 2 ? 'repeat(' + (enfants.length - 2) + ', auto) 1fr' : '1fr');
    figs[0].classList.add('pj-fig'); pj.classList.add('fig-cote');
    f1 = tenir(.6); h1 = haut(im);
    if (h1 < h0 * 1.1 || (f1 || .6) < (f0 || .6) * .8 || (f0 && !f1)) { pj.classList.remove('fig-cote'); if (!tenir(.6)) tenir(.5); }
  }
  /* Hauteur réelle du dessin (l'image garde ses proportions dans sa boîte) */
  function haut(i) { var n = i.naturalWidth / i.naturalHeight || 1; return Math.min(i.clientHeight, i.clientWidth / n); }
  function ajuster() {
    var garde = pg;
    carte.classList.remove('pop'); zc.classList.remove('pop');   /* on mesure sans animation */
    tous('[data-reduite]', carte).forEach(function (k) { k.style.fontSize = ''; k.style.zoom = ''; k.removeAttribute('data-reduite'); });
    var_('taille', 1); pj.classList.remove('cote', 'large', 'moitie', 'fig-cote');
    vue.style.height = ''; tout.style.transform = ''; barre.hidden = true;
    if (!corr) { if (!tenir(.6)) tenir(.5); figureACote(); var_('taille', taille); }
    else {
      var grand = window.innerWidth > 1100;
      if (!tenir(grand ? 1 : .7) && grand) {
        mettreACote();
        /* Longue formule dans la question : elle serait minuscule dans la petite colonne, on essaie dessous */
        var longue = tous('.katex-display', zq).some(function (k) { return k.scrollWidth > k.clientWidth * 1.45; });
        if (longue) { pj.classList.remove('cote', 'large'); if (!tenir(MINI / SOUS)) { longue = false; pj.classList.add('moitie'); mettreACote(); } }
        if (!longue) tenir(MINI / COTE);
      }
      var_('taille', taille);
      if (grand && !pj.classList.contains('cote') && deborde()) { mettreACote(); tenir(MINI / COTE); var_('taille', taille); }
    }
    reduireFormules();
    /* Figure encore un peu trop haute à la taille normale : elle diminue juste de ce qui manque */
    if (taille <= 1) {
      var acote = pj.classList.contains('cote'), bas = function () { return acote ? zq.getBoundingClientRect().bottom - carte.getBoundingClientRect().top : carte.offsetHeight; };
      for (var t2 = 0; t2 < 8 && bas() > place(); t2++) {
        tous('img', acote ? zq : carte).forEach(function (i) { i.setAttribute('data-reduite', ''); i.style.setProperty('zoom', ((+i.style.zoom || 1) * .92).toFixed(3)); });
      }
    }
    decouper();
    /* Dernière partie presque vide : on réduit un peu pour gagner une partie */
    var n = pages.length;
    if (n > 2 && pages[n - 1] - pages[n - 2] < place() * .22) {
      var avant = pj.style.getPropertyValue('--auto');
      var_('auto', avant * .93); decouper();
      if (pages.length >= n) { var_('auto', avant); decouper(); }
    }
    montrerPartie(Math.min(garde, Math.max(0, pages.length - 2)));
    pj.classList.remove('plein');
    var m = el('.pj-masc svg').getBoundingClientRect(), gene = [zq, zc].some(function (z) {
      var b = z.getBoundingClientRect(); return b.width && b.right > m.left && b.left < m.right && b.bottom > m.top;
    });
    pj.classList.toggle('plein', gene || scene.scrollHeight > scene.clientHeight + 2);
    rangerMascotte();
  }
  function rendre(nouvelle) {
    var x = qs[q], fin = q === qs.length - 1;
    el('.pj-niveau').textContent = M.niveau;
    el('[data-p="qui"]').textContent = ici.dataset.projete;
    el('.pj-numero').textContent = 'Question ' + (q + 1) + ' sur ' + qs.length;
    pj.classList.remove('plein');
    pj.classList.toggle('avec-corr', corr);
    if (nouvelle) {
      copier(x.q, zq);
      if (x.choix) {
        var c = x.choix.cloneNode(true);
        tous('.xo-rep', c).forEach(function (r) { r.className = 'xo-rep'; r.disabled = false; r.tabIndex = -1; });
        zq.appendChild(c);
      }
    }
    tous('.as-choix .xo-rep', zq).forEach(function (r) { r.classList.toggle('juste', corr && r.dataset.rep === x.choix.dataset.bonne); });
    zc.hidden = !corr;
    if (corr) { copier(x.c, tout); if (!pj.classList.contains('sombre')) foncer(tout); } else tout.innerHTML = '';
    pg = 0;
    points.innerHTML = '';
    qs.forEach(function (_, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Question ' + (i + 1)); b.setAttribute('aria-selected', i === q);
      if (i < q) b.className = 'vue';
      b.addEventListener('click', function () { aller(i); });
      points.appendChild(b);
    });
    var bc = el('[data-a="corr"]');
    bc.style.visibility = x.c ? '' : 'hidden';
    el('[data-a="prec"]').disabled = q === 0;
    el('[data-a="suiv"]').disabled = fin;
    el('.pj-masc').innerHTML = !corr ? MASC.question : fin ? '<span class="pj-mono pj-fin pop">' + (ici.id === 'devoir' ? 'Devoir<br>terminé !' : 'Séance<br>terminée !') + '</span>' + MASC.fin : MASC.bravo;
    ajuster();
    void carte.offsetWidth;
    (corr ? zc : carte).classList.add('pop');
    if (nouvelle) scene.scrollTop = 0;
    else if (corr && !pj.classList.contains('cote') && scene.scrollHeight > scene.clientHeight + 2) scene.scrollTop = Math.max(0, zc.offsetTop - scene.offsetTop - 12);
  }
  function aller(i) { if (i < 0 || i >= qs.length || i === q) return; q = i; corr = false; rendre(true); }
  function basculer() {
    if (!qs[q].c) return;
    if (corr && pg < pages.length - 2) { montrerPartie(pg + 1); return; }
    avecCode(ici, function () { corr = !corr; rendre(false); });
  }
  function regler(t) { taille = Math.round(Math.max(.6, Math.min(2, t)) * 10) / 10; garder('mabemat-pj-taille', taille); ajuster(); }
  function sombre(oui) { pj.classList.toggle('sombre', oui); garder('mabemat-pj-sombre', oui ? '1' : '0'); }
  function basculerSombre() { sombre(!pj.classList.contains('sombre')); if (corr) rendre(false); }
  function plein() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (racine.requestFullscreen) racine.requestFullscreen().catch(function () {});
  }
  function ouvrir() {
    qs = tous('.as-q', ici).map(function (a) {
      return { q: a.querySelector('.as-enonce'), c: a.querySelector('.corr-box > div'), choix: a.querySelector('.as-choix') };
    });
    q = 0; corr = false; retour = document.activeElement;
    sombre(lire('mabemat-pj-sombre') === '1');
    pj.classList.add('open'); document.body.style.overflow = 'hidden';
    rendre(true);
    el('[data-a="corr"]').focus({ preventScroll: true });
  }
  function quitter() {
    pj.classList.remove('open'); document.body.style.overflow = '';
    if (document.fullscreenElement) document.exitFullscreen();
    if (retour && retour.focus) retour.focus({ preventScroll: true });
  }
  var ACTIONS = {
    moins: function () { regler(taille - .1); }, plus: function () { regler(taille + .1); },
    sombre: basculerSombre, avant: function () { if (pg > 0) montrerPartie(pg - 1); }, apres: function () { if (pg < pages.length - 2) montrerPartie(pg + 1); }, plein: plein, quitter: quitter,
    prec: function () { aller(q - 1); }, suiv: function () { aller(q + 1); }, corr: basculer
  };
  tous('[data-projeter]').forEach(function (b) { b.addEventListener('click', ouvrir); });
  pj.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) ACTIONS[b.dataset.a](); });
  tous('img').forEach(function (i) { i.loading = 'eager'; });
  pj.addEventListener('load', function () { if (pj.classList.contains('open')) ajuster(); }, true);
  window.addEventListener('resize', function () { if (pj.classList.contains('open')) ajuster(); });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || (fen && fen.open)) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName || '')) return;
    var k = e.key;
    if (!pj.classList.contains('open')) { if (k === 'p' || k === 'P') { e.preventDefault(); ouvrir(); } return; }
    if (k === 'Tab') {   /* le clavier reste dans la projection */
      var f = tous('button:not(:disabled)', pj).filter(function (b) { return b.tabIndex >= 0 && b.offsetParent; }), d = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === d) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); d.focus(); }
      return;
    }
    if ((k === ' ' || k === 'Enter') && document.activeElement && document.activeElement.closest('.pj [data-a]:not([data-a="corr"]), .pj-points')) return;
    var fait = true;
    if (k === 'Escape') quitter();
    else if (k === 'ArrowRight' || k === 'PageDown') aller(q + 1);
    else if (k === 'ArrowLeft' || k === 'PageUp') aller(q - 1);
    else if (k === ' ' || k === 'Enter') basculer();
    else if (k === '+' || k === '=') regler(taille + .1);
    else if (k === '-' || k === '_') regler(taille - .1);
    else if (k === '0') regler(1);
    else if (k === 'c' || k === 'C') basculerSombre();
    else if (k === 'ArrowDown' && corr) ACTIONS.apres();
    else if (k === 'ArrowUp' && corr) ACTIONS.avant();
    else if (k === 'f' || k === 'F') plein();
    else if (k >= '1' && k <= '9') aller(+k - 1);
    else fait = false;
    if (fait) e.preventDefault();
  });
  if (/[?&]projection/.test(location.search)) window.addEventListener('load', ouvrir);
})();
