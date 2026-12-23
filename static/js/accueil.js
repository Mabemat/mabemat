/* MaBémat - accueil de la refonte
   - mascotte du hero qui suit la souris
   - « La leçon à apprendre » : onglets par niveau, liste à cocher, cartes « Me tester »
   Les cases cochées sont gardées sur l'appareil de l'élève (localStorage), par niveau et
   par numéro d'interro : la semaine suivante, la liste repart de zéro. */
(function () {
  'use strict';
  var moinsDeMouvement = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── Mascotte du hero ── */
  var masc = document.querySelector('.ac-mascotte');
  var yeux = masc && masc.querySelector('.ac-yeux');
  if (masc && yeux) {
    var attente = null;
    document.addEventListener('mousemove', function (e) {
      if (moinsDeMouvement && moinsDeMouvement.matches) return;
      if (attente) return;
      attente = requestAnimationFrame(function () {
        attente = null;
        var r = masc.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        var d = Math.max(1, Math.hypot(dx, dy));
        yeux.style.transform = 'translate(' + (dx / d * 4).toFixed(1) + 'px,' + (dy / d * 3).toFixed(1) + 'px)';
      });
    });
  }

  /* ── La leçon à apprendre ── */
  var section = document.getElementById('lecon');
  if (!section) return;

  function lire(cle) { try { return JSON.parse(localStorage.getItem(cle) || 'null'); } catch (e) { return null; } }
  function ecrire(cle, v) { try { localStorage.setItem(cle, JSON.stringify(v)); } catch (e) { /* navigation privée */ } }

  section.classList.add('js-lecon');

  var onglets = Array.prototype.slice.call(section.querySelectorAll('.ac-onglet'));
  var panneaux = Array.prototype.slice.call(section.querySelectorAll('.lc-panneau'));

  function choisir(niveau, focus) {
    var trouve = false;
    onglets.forEach(function (o) {
      var actif = o.getAttribute('data-niveau') === niveau;
      if (actif) trouve = true;
      o.setAttribute('aria-selected', actif ? 'true' : 'false');
      o.tabIndex = actif ? 0 : -1;
      if (actif && focus) o.focus();
    });
    if (!trouve) return false;
    panneaux.forEach(function (p) { p.hidden = p.getAttribute('data-niveau') !== niveau; });
    ecrire('mabemat-lecon-niveau', niveau);
    return true;
  }

  onglets.forEach(function (o, i) {
    o.addEventListener('click', function () { choisir(o.getAttribute('data-niveau')); });
    o.addEventListener('keydown', function (e) {
      var j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % onglets.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + onglets.length) % onglets.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = onglets.length - 1;
      if (j !== null) { e.preventDefault(); choisir(onglets[j].getAttribute('data-niveau'), true); }
    });
  });

  panneaux.forEach(function (p) {
    var cle = 'mabemat-lecon-' + p.getAttribute('data-cle');
    var sues = lire(cle) || {};
    var cases = p.querySelectorAll('.lc-case');
    var cartes = p.querySelectorAll('.lc-carte');
    var total = cases.length;
    var nbSues = p.querySelector('.lc-nb-sues');

    function maj() {
      var n = 0;
      cases.forEach(function (c) {
        var su = !!sues[c.getAttribute('data-i')];
        c.checked = su;
        if (su) n++;
      });
      cartes.forEach(function (c) {
        var su = !!sues[c.getAttribute('data-i')];
        c.classList.toggle('est-sue', su);
        c.querySelector('.lc-basculer').textContent = su ? 'Pas encore sue' : 'Je la sais';
      });
      nbSues.textContent = n;
      p.setAttribute('data-etat', n === 0 ? 'rien' : (n === total ? 'tout' : 'encours'));
    }
    function basculer(i) {
      if (sues[i]) delete sues[i]; else sues[i] = true;
      ecrire(cle, sues);
      maj();
    }

    cases.forEach(function (c) {
      c.addEventListener('change', function () {
        var i = c.getAttribute('data-i');
        if (c.checked) sues[i] = true; else delete sues[i];
        ecrire(cle, sues);
        maj();
      });
    });

    function montrer(carte, voir) {
      carte.querySelector('.lc-recto').hidden = voir;
      carte.querySelector('.lc-verso').hidden = !voir;
      carte.classList.toggle('est-vue', voir);
    }
    cartes.forEach(function (carte) {
      var i = carte.getAttribute('data-i');
      carte.querySelector('.lc-retourner').addEventListener('click', function () {
        montrer(carte, true);
        carte.querySelector('.lc-basculer').focus();
      });
      carte.querySelector('.lc-cacher').addEventListener('click', function () {
        montrer(carte, false);
        carte.querySelector('.lc-retourner').focus();
      });
      carte.querySelector('.lc-basculer').addEventListener('click', function () { basculer(i); });
    });

    /* Téléphone : énoncés à déplier, et une seule carte à la fois (assets/css/telephone.css) */
    p.querySelectorAll('.lc-deplier').forEach(function (b, k) {
      function deplier(oui) {
        b.parentElement.classList.toggle('est-ouverte', oui);
        b.setAttribute('aria-expanded', oui ? 'true' : 'false');
      }
      b.addEventListener('click', function () { deplier(!b.parentElement.classList.contains('est-ouverte')); });
      if (k === 0) deplier(true);
    });
    function carteTel(k) {
      cartes.forEach(function (c, j) { c.classList.toggle('est-active', j === k); });
    }
    cartes.forEach(function (carte, k) {
      function suite(su) {
        var i = carte.getAttribute('data-i');
        if (su) sues[i] = true; else delete sues[i];
        ecrire(cle, sues);
        maj();
        montrer(carte, false);
        var suivante = (k + 1) % cartes.length;
        carteTel(suivante);
        cartes[suivante].querySelector('.lc-retourner').focus({ preventScroll: true });
      }
      carte.querySelector('.lc-su').addEventListener('click', function () { suite(true); });
      carte.querySelector('.lc-revoir').addEventListener('click', function () { suite(false); });
    });
    carteTel(0);

    var liste = p.querySelector('.lc-liste'), jeu = p.querySelector('.lc-cartes');
    var boutons = p.querySelectorAll('.lc-mode');
    /* « La liste » et « Me tester » : deux onglets, une seule vue affichée à la fois */
    function ouvrir(b, focus) {
      if (b.getAttribute('aria-selected') === 'true') return;
      var mode = b.getAttribute('data-mode');
      boutons.forEach(function (x) {
        x.setAttribute('aria-selected', x === b ? 'true' : 'false');
        x.tabIndex = x === b ? 0 : -1;
      });
      liste.hidden = mode !== 'liste';
      jeu.hidden = mode !== 'test';
      if (mode === 'test') { cartes.forEach(function (c) { montrer(c, false); }); carteTel(0); }  // on repart cartes cachées, à la première
      if (focus) b.focus();
    }
    boutons.forEach(function (b, i) {
      b.addEventListener('click', function () { ouvrir(b); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        ouvrir(boutons[(i + 1) % boutons.length], true);
      });
    });

    maj();
  });

  /* Niveau affiché : celui du lien (#lecon-3e), sinon le dernier choisi sur cet appareil */
  function depuisAncre() {
    var m = /^#lecon-(.+)$/.exec(location.hash);
    if (m && choisir(decodeURIComponent(m[1]))) {
      section.scrollIntoView({ behavior: (moinsDeMouvement && moinsDeMouvement.matches) ? 'auto' : 'smooth' });
      return true;
    }
    return false;
  }
  if (!depuisAncre()) { var dernier = lire('mabemat-lecon-niveau'); if (dernier) choisir(dernier); }
  window.addEventListener('hashchange', depuisAncre);

  /* Formules : KaTeX (chargé par l'en-tête) avec les délimiteurs \( \) et \[ \] du poly */
  function formules() {
    if (typeof renderMathInElement !== 'function') return false;
    renderMathInElement(section, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false
    });
    return true;
  }
  if (!formules()) window.addEventListener('load', formules);
})();
