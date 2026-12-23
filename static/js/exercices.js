/* Pages « Exercices type brevet » et « Vers la 2nde » :
   corrections à ouvrir une par une ou toutes ensemble, QCM cliquable. */
(function () {
  'use strict';
  var boutons = [].slice.call(document.querySelectorAll('[data-corr]'));
  var toutes = document.querySelector('[data-toutes]');

  function montrer(b, oui) {
    document.getElementById(b.dataset.corr).classList.toggle('open', oui);
    b.setAttribute('aria-expanded', oui);
    b.textContent = oui ? 'Cacher la correction' : 'Voir la correction';
  }
  function ouvert(b) { return b.getAttribute('aria-expanded') === 'true'; }
  function majToutes() {
    if (!toutes) return;
    var tout = boutons.length > 0 && boutons.every(ouvert);
    toutes.textContent = tout ? 'Cacher toutes les corrections' : 'Afficher toutes les corrections';
    toutes.setAttribute('aria-pressed', tout);
  }
  boutons.forEach(function (b) {
    b.addEventListener('click', function () { montrer(b, !ouvert(b)); majToutes(); });
  });
  if (toutes) {
    if (!boutons.length) toutes.hidden = true;
    toutes.addEventListener('click', function () {
      var oui = !boutons.every(ouvert);
      boutons.forEach(function (b) { montrer(b, oui); });
      majToutes();
    });
  }

  document.querySelectorAll('[data-qcm]').forEach(function (q) {
    var reps = q.querySelectorAll('[data-rep]'), bonne = q.dataset.bonne;
    reps.forEach(function (r) {
      r.addEventListener('click', function () {
        reps.forEach(function (x) {
          x.classList.toggle('juste', x.dataset.rep === bonne);
          x.classList.toggle('faux', x === r && r.dataset.rep !== bonne);
          x.setAttribute('aria-pressed', x === r);
        });
        q.querySelector('[data-verdict]').textContent =
          r.dataset.rep === bonne ? 'Bravo, c\'est la bonne réponse' : 'Pas tout à fait, voici pourquoi';
        q.querySelector('.corr-box').classList.add('open');
      });
    });
  });
})();
