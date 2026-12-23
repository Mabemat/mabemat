/* Automatismes du lycée : quelle est la semaine en cours ?
   Choisie d'après la date du jour et la liste des lundis (data/automatismes.toml) :
   rien à republier d'une semaine à l'autre. Pendant les vacances, c'est la semaine de la rentrée. */
(function () {
  'use strict';
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function semaine(lundis, date) {
    var d = date || new Date(), auj = iso(d);
    var lundi = iso(new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7));
    for (var i = 0; i < lundis.length; i++) if (lundis[i] >= lundi) return { n: i + 1, encours: lundis[i] <= auj };
    return { n: lundis.length + 1, encours: false };
  }
  window.MB_semaine = semaine;

  var bloc = document.querySelector('[data-semaine-repere]');
  if (!bloc) return;
  var liens = [].slice.call(document.querySelectorAll('.as-semaine[data-n]'));
  var s = semaine(JSON.parse(bloc.dataset.lundis));
  var fini = s.n > liens.length;
  liens.forEach(function (a) {
    var n = +a.dataset.n;
    a.classList.toggle('as-faite', n < s.n);
    a.classList.toggle('as-ici', n === s.n);
    if (n === s.n) {
      a.setAttribute('aria-current', 'true');
      a.querySelector('[data-detail]').textContent = 'Semaine ' + n + (s.encours ? ' · cette semaine' : ' · à la rentrée');
    }
  });
  /* Semaine de cours dont la page n'est pas encore en ligne : la mascotte lilas bâille */
  if (fini && s.n <= JSON.parse(bloc.dataset.lundis).length) {
    var att = bloc.querySelector('[data-attente]');
    att.hidden = false;
    bloc.querySelector('.as-repere').hidden = true;
    att.querySelector('[data-r="qui"]').textContent = s.encours ? 'Cette semaine' : 'À la rentrée';
    att.querySelector('[data-r="detail"]').textContent = 'La semaine ' + s.n + ' arrive bientôt.';
    return;
  }
  var a = liens[Math.min(s.n, liens.length) - 1], carte = bloc.querySelector('.as-repere');
  function ecrire(k, t) { carte.querySelector('[data-r="' + k + '"]').textContent = t; }
  carte.href = a.href;
  ecrire('n', a.dataset.n);
  ecrire('titre', a.querySelector('[data-theme]').textContent);
  ecrire('qui', fini ? 'Dernière semaine' : s.encours ? 'Cette semaine' : 'À la rentrée');
})();
