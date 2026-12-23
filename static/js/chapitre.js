/* Page de chapitre : sommaire « Dans ce chapitre » construit à partir des titres de la leçon.
   Chargé avant KaTeX, pour que les formules des titres soient mises en forme aussi dans le sommaire. */
(function () {
  'use strict';
  var texte = document.getElementById('texte-lecon'), plan = document.getElementById('plan-lecon');
  if (!texte || !plan) return;
  var liens = [];
  texte.querySelectorAll('h2, h3').forEach(function (h, i) {
    h.id = 's' + (i + 1);
    var li = document.createElement('li'), a = document.createElement('a');
    li.className = h.tagName === 'H3' ? 'plan-2' : 'plan-1';
    a.href = '#' + h.id;
    a.innerHTML = h.innerHTML;
    li.appendChild(a); plan.appendChild(li);
    liens.push({ h: h, a: a });
  });
  var details = plan.parentNode;
  if (!liens.length) { details.parentNode.remove(); return; }

  /* Tableaux larges : ils défilent dans leur cadre au lieu de déborder */
  texte.querySelectorAll('table').forEach(function (t) {
    var d = document.createElement('div');
    d.className = 'table-scroll';
    t.parentNode.insertBefore(d, t); d.appendChild(t);
  });

  /* Sur téléphone le sommaire est replié au départ, et se replie après un clic */
  var etroit = window.matchMedia('(max-width: 1000px)');
  function regler() { details.open = !etroit.matches; }
  regler();
  etroit.addEventListener('change', regler);
  plan.addEventListener('click', function (e) { if (etroit.matches && e.target.closest('a')) details.open = false; });

  /* Section en cours de lecture */
  var attente = false;
  function suivre() {
    attente = false;
    var ici = liens[0];
    liens.forEach(function (l) { if (l.h.getBoundingClientRect().top <= 160) ici = l; });
    liens.forEach(function (l) {
      var oui = l === ici;
      if (oui && !l.a.classList.contains('ici') && !etroit.matches) {
        var r = l.a.getBoundingClientRect(), c = details.getBoundingClientRect();
        if (r.bottom > c.bottom || r.top < c.top) details.scrollTop += r.top - c.top - 80;
      }
      l.a.classList.toggle('ici', oui);
      if (oui) l.a.setAttribute('aria-current', 'true'); else l.a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () { if (!attente) { attente = true; requestAnimationFrame(suivre); } }, { passive: true });
  suivre();
})();
