#!/usr/bin/env python3
"""
Reporte sur le site les cœurs des polys : chaque bloc \\begin{...}[c] de la version prof
devient un bloc « coeur » dans le lecon.md du même chapitre (class="environment propriete coeur").
Le texte des leçons n'est jamais modifié, seule la classe du bloc change.

    python3 outils/coeurs/marquer.py "/chemin/vers/Prof/2026-2027"            (essai, n'écrit rien)
    python3 outils/coeurs/marquer.py "/chemin/vers/Prof/2026-2027" --ecrire
"""
import difflib, glob, os, re, sys, unicodedata

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DOSSIERS = {'6e': '6e', '3e': '3e', '2nde': '2ndes', '1re': '1ere'}
GENRES = {'definition': 'definition', 'definitions': 'definition', 'propriete': 'propriete',
          'proprietes': 'propriete', 'theoreme': 'theoreme', 'theoremes': 'theoreme',
          'corollaire': 'corollaire', 'corollaires': 'corollaire', 'methode': 'methode', 'methodes': 'methode',
          'regle': 'regle', 'regles': 'regle', 'vocabulaire': 'vocabulaire', 'notation': 'notation',
          'exemple': 'exemple', 'exemples': 'exemple'}
# Un même bloc n'a pas toujours le même nom dans le poly et sur le site
PROCHES = [{'propriete', 'theoreme', 'corollaire', 'regle'}, {'definition', 'vocabulaire', 'notation', 'regle'}]


def sans_accent(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if not unicodedata.combining(c)).lower()


def simple(s):
    # commentaires LaTeX (pas dans le HTML, où « % » sert aux largeurs)
    if '<div' not in s:
        s = re.sub(r'(?<!\\)%.*', '', s)
    s = re.sub(r'\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}', ' ', s, flags=re.S)
    s = re.sub(r'<h[2-4].*', ' ', s, flags=re.S)          # le bloc s'arrête au titre suivant
    s = re.sub(r'<[^>]*>', ' ', s)
    s = re.sub(r'\\(begin|end|vspace|hspace|includegraphics|color|textcolor)\*?(\[[^\]]*\])?\{[^}]*\}', ' ', s)
    s = re.sub(r'\\[a-zA-Z]+', ' ', s)
    return ' '.join(re.findall(r'[a-z0-9]+', sans_accent(s)))


def compatibles(a, b):
    return a == b or any(a in p and b in p for p in PROCHES)


def blocs_tex(chemin):
    t = open(chemin, encoding='utf8').read()
    for m in re.finditer(r'\\begin\{([^}]+)\}\[c\]', t):
        nom = m.group(1)
        g = GENRES.get(sans_accent(nom.rstrip('*')))
        if not g or t[t.rfind('\n', 0, m.start()) + 1:m.start()].lstrip().startswith('%'):
            continue
        fin = t.find('\\end{' + nom + '}', m.end())
        yield g, simple(t[m.end():fin])


def blocs_md(t):
    deb = [(m.start(), m.group(1)) for m in re.finditer(r'<div class="environment ([a-z]+)[^"]*"', t)]
    for i, (p, g) in enumerate(deb):
        yield p, g, simple(t[p:deb[i + 1][0] if i + 1 < len(deb) else len(t)])


def ressemble(a, b):
    ma, mb = a.split(), b.split()
    n = sum(x.size for x in difflib.SequenceMatcher(None, ma, mb, autojunk=False).get_matching_blocks())
    # surtout « le poly se retrouve sur le site », un peu « et pas grand-chose d'autre »
    return .75 * n / max(1, len(ma)) + .25 * n / max(1, len(mb))


def main():
    prof, ecrire = sys.argv[1], '--ecrire' in sys.argv
    for niv, dos in DOSSIERS.items():
        for md in sorted(glob.glob(f'{RACINE}/content/{niv}/chapitre-*/lecon.md')):
            num = int(re.search(r'chapitre-(\d+)', md).group(1))
            tex = [f for f in glob.glob(f'{prof}/{dos}/Cours/Chapitres/Ch {num} - */Chapitre {num} - *.tex')
                   if not re.search(r'[ _]El[eè]ves?\.tex$', unicodedata.normalize('NFC', f))]
            if len(tex) != 1:
                print(f'{niv} ch{num} : version prof introuvable ({len(tex)})'); continue
            brut = open(md, encoding='utf8').read()
            t = re.sub(r'(<div class="environment [a-z]+) coeur"', r'\1"', brut)
            site, pris, rates = list(blocs_md(t)), set(), []
            coeurs = list(blocs_tex(tex[0]))
            # les paires les plus ressemblantes d'abord, chaque bloc ne servant qu'une fois
            paires = sorted(((ressemble(txt, s) + (.05 if g == gs else 0), -k, -i) for k, (g, txt) in enumerate(coeurs)
                             for i, (_, gs, s) in enumerate(site) if compatibles(g, gs)), reverse=True)
            faits = {}
            for n, k, i in paires:
                if -k not in faits and -i not in pris and n >= .45:
                    faits[-k] = (n, -i); pris.add(-i)
            for k, (g, txt) in enumerate(coeurs):
                if k not in faits:
                    rates.append(f'      non trouvé : {g} : {txt[:90]}')
                elif faits[k][0] < .7:
                    rates.append(f'      à vérifier ({faits[k][0]:.2f}) {txt[:80]}  ->  {site[faits[k][1]][2][:80]}')
            print(f'{niv} ch{num} : {len(pris)}/{len(coeurs)} cœurs'); [print(r) for r in rates]
            if '--json' in sys.argv:
                print('JSON', os.path.relpath(md, RACINE), sorted(pris))
            if ecrire:
                for i in sorted(pris, reverse=True):
                    p = site[i][0]
                    t = t[:p] + re.sub(r'^<div class="environment ([a-z]+)"', r'<div class="environment \1 coeur"', t[p:p + 200]) + t[p + 200:]
                if t != brut:
                    open(md, 'w', encoding='utf8').write(t)


if __name__ == '__main__':
    main()
