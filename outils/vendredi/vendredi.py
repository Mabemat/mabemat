#!/usr/bin/env python3
"""
Mise à jour du vendredi : repères d'automatismes, leçon à apprendre et chapitre en cours des 1re.

    python3 vendredi.py lire CAHIER [AAAA-MM-JJ]
        Lit le cahier de textes et affiche ce qui est sûr et ce qui est à demander. N'écrit rien.
        CAHIER : fichier d'une séance JSON par ligne {"id", "data"}, dossier contenant seances/*.json,
        ou ancien export cahier-de-textes-AAAA-MM-JJ.json. Date : aujourd'hui par défaut.

    python3 vendredi.py pages
        Dernière séance et dernière semaine en ligne pour chaque niveau. N'écrit rien.

    python3 vendredi.py fixer 6e1=33:2027-01-08 [3e4=30:2027-01-08 ...]
        Écrit dans data/automatismes.toml : classe=prochaine séance:date de la dernière ligne prise en compte.

    python3 vendredi.py chapitre 7
        Écrit dans data/chapitres.toml le chapitre en cours des 1re (ouvert d'office sur téléphone).

Règle : une ligne « Automatismes » sans numéro n'est JAMAIS comptée. Si la dernière ligne d'une classe
n'a pas de numéro, son repère ne bouge pas et la question est posée à Mathilde.
Python 3 seul, sans rien à installer.
"""
import datetime as dt, glob, json, os, re, sys

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TOML = os.path.join(RACINE, 'data', 'automatismes.toml')
CHAPITRES = os.path.join(RACINE, 'data', 'chapitres.toml')
SEMAINE = os.path.join(RACINE, 'outils', 'lecon', 'semaine.json')
ORIGINE_AB = dt.date(2026, 8, 31)      # lundi d'une semaine A, comme dans le cahier de textes

# nom sur le site -> identifiant de la classe dans le cahier de textes
CLASSES = {'6e1': 'c1783102232574', '6e2': 'c1783102246657', '3e4': 'c1783102252173',
           '2nde': 'c1783102259190', '1re': 'c1783102267175'}
MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split()
LIGNE = re.compile(r'^\s*Automatismes?\b(.*)$', re.I)
NUMEROS = re.compile(r'^[\s:\-–]*(?:s[ée]ances?|semaines?)?[\s:\-–]*(?:n°|no)?\s*(\d+)(?:\s*(?:,|et|à|-|/|\+)\s*(\d+))?', re.I)


def lire_cahier(chemin):
    if os.path.isdir(chemin):
        out = [{**json.load(open(f, encoding='utf8')), 'id': os.path.basename(f)[:-5]}
               for f in glob.glob(os.path.join(chemin, 'seances', '*.json'))]
    else:
        texte = open(chemin, encoding='utf8').read()
        try:
            d = json.loads(texte)
            out = d['seancesData'] if 'seancesData' in d else None
        except ValueError:
            out = None
        if out is None:
            out = []
            for l in texte.splitlines():
                if l.lstrip().startswith('{'):
                    o = json.loads(l)
                    if isinstance(o.get('data'), dict):
                        out.append({**o['data'], 'id': o['id']})
    if not out:
        raise SystemExit('Cahier de textes vide ou illisible : ne rien mettre à jour.')
    out = [s for s in out if s.get('date')]
    return sorted(out, key=lambda s: (s['date'], s.get('heureDebut') or ''))


def lire_toml():
    t = open(TOML, encoding='utf8').read()
    reperes = {}
    for bloc in re.split(r'(?m)^(?=\[)', t):
        m = re.match(r'\[\[college\.\w+\]\]', bloc)
        if m:
            c = re.search(r'classe\s*=\s*"([^"]+)"', bloc).group(1)
            reperes[c] = {'prochaine': int(re.search(r'prochaine\s*=\s*(\d+)', bloc).group(1)),
                          'jusquau': re.search(r'jusquau\s*=\s*"([^"]+)"', bloc).group(1)}
    lundis = re.findall(r'"(\d{4}-\d\d-\d\d)"', t.split('lundis', 1)[1])
    return t, reperes, lundis


def automatismes(seances, classe):
    """Liste de (date, titre, numéro ou None) : une ligne du cahier commençant par « Automatismes »."""
    out = []
    for s in seances:
        if s['classeId'] != CLASSES[classe]:
            continue
        for l in (s.get('notes') or '').split('\n'):
            m = LIGNE.match(l)
            if m:
                n = NUMEROS.match(m.group(1))
                out.append((s['date'], s.get('titre') or '', int(n.group(2) or n.group(1)) if n else None))
    return out


def jour(iso):
    d = dt.date.fromisoformat(iso)
    return f"{'lun mar mer jeu ven sam dim'.split()[d.weekday()]} {d.day:02d}/{d.month:02d}"


def lecons(seances):
    """Couples (chapitre, leçon) cités dans les notes, ex. ('09', 'I')."""
    out = set()
    for s in seances:
        ch = re.match(r'\s*Ch\s*0*(\d+)', s.get('titre') or '')
        for l in (s.get('notes') or '').split('\n'):
            m = re.search(r'Leçon\s+(.*)', l, re.I)
            if ch and m:
                for n in re.findall(r'\b(?:[IVX]+|\d+(?:\.\d+)+)(?:\.[a-z0-9])?', m.group(1)):
                    out.add((int(ch.group(1)), n.rstrip('.')))
    return out


def chapitre_ecrit():
    return int(re.search(r'(?m)^\s*"1re"\s*=\s*(\d+)', open(CHAPITRES, encoding='utf8').read()).group(1))


def chapitres_en_ligne():
    return sorted(int(re.search(r'chapitre-(\d+)', d).group(1))
                  for d in glob.glob(os.path.join(RACINE, 'content', '1re', 'chapitre-*')) if os.path.isdir(d))


def chapitre_1re(S):
    """Chapitre de la dernière séance de 1re (hors DS). Jamais deviné : au moindre doute, à demander."""
    print('\n=== CHAPITRE EN COURS, 1re ===')
    ecrit, X = chapitre_ecrit(), [s for s in S if s['classeId'] == CLASSES['1re'] and not s.get('ds')]
    print(f'Sur le site : chapitre {ecrit}')
    if not X:
        print('   -> INCHANGÉ : aucune séance')
        return
    s = X[-1]
    champ = re.match(r'\s*Chapitre\s*0*(\d+)', s.get('chapitre') or '')
    titre = re.match(r'\s*Ch\w*\.?\s*0*(\d+)', s.get('titre') or '')
    n = {int(m.group(1)) for m in (champ, titre) if m}
    print(f"   dernière séance : {jour(s['date'])}  {s.get('titre')} | {s.get('chapitre')}")
    if len(n) != 1:
        print(f"   -> À DEMANDER : {'chapitre absent' if not n else 'le titre et le chapitre ne disent pas la même chose'}. Reste à {ecrit}.")
        return
    n, ligne = n.pop(), chapitres_en_ligne()
    if n == ecrit:
        print('   -> INCHANGÉ')
    elif ligne and n not in ligne:
        print(f"   -> À DEMANDER : le chapitre {n} n'a pas de page sur le site. Reste à {ecrit}.")
    elif n < ecrit:
        print(f'   -> À DEMANDER : retour du chapitre {ecrit} au {n}. Reste à {ecrit}.')
    else:
        print(f'   -> SÛR : chapitre {n}')


def fixer_chapitre(x):
    n, avant, ligne = int(x), chapitre_ecrit(), chapitres_en_ligne()
    if ligne and n not in ligne:
        raise SystemExit(f"1re : le chapitre {n} n'a pas de page sur le site")
    t = open(CHAPITRES, encoding='utf8').read()
    open(CHAPITRES, 'w', encoding='utf8').write(re.sub(r'(?m)^(\s*"1re"\s*=\s*)\d+', rf'\g<1>{n}', t))
    print(f'1re : chapitre {avant} -> {n}')


def lire(chemin, auj):
    S = [s for s in lire_cahier(chemin) if s['date'] <= auj]
    _, reperes, lundis = lire_toml()
    print(f'Cahier : {len(S)} séances datées jusqu\'au {auj}, dernière le {S[-1]["date"]}\n')

    print('=== AUTOMATISMES, COLLÈGE ===')
    for c, r in reperes.items():
        L = [x for x in automatismes(S, c) if x[0] > r['jusquau']]
        vides = [x for x in L if x[2] is None]
        nums = [x[2] for x in L if x[2] is not None]
        print(f"\n{c} : repère actuel {r['prochaine']} (lignes prises en compte jusqu'au {r['jusquau']})")
        for d, t, n in L:
            print(f"   {jour(d)}  {'séance ' + str(n) if n else 'SANS NUMÉRO'}  ({t})")
        if not L:
            print('   -> INCHANGÉ : aucune nouvelle ligne Automatismes')
        elif L[-1][2] is None:
            print(f"   -> À DEMANDER : la dernière ligne n'a pas de numéro. Repère laissé à {r['prochaine']}.")
        elif nums[-1] < r['prochaine'] or any(b <= a for a, b in zip(nums, nums[1:])):
            print(f"   -> À DEMANDER : numéros qui reculent ou se répètent {nums}. Repère laissé à {r['prochaine']}.")
        else:
            print(f"   -> SÛR : {c}={nums[-1] + 1}:{L[-1][0]}")
        if vides:
            print(f"   {len(vides)} ligne(s) sans numéro à signaler")

    lundi = dt.date.fromisoformat(auj)
    lundi += dt.timedelta(days=7 - lundi.weekday())
    suivants = [l for l in lundis if l >= lundi.isoformat()]
    print('\n=== SEMAINE À VENIR ===')
    if not suivants:
        print('Plus de semaine de cours dans data/automatismes.toml : calendrier à refaire.')
    else:
        d = dt.date.fromisoformat(suivants[0])
        ab = 'AB'[((d - ORIGINE_AB).days // 7) % 2]
        print(f"Étiquette : Semaine du {'1er' if d.day == 1 else d.day} {MOIS[d.month - 1]} · semaine {ab}")
        print(f'Lycée : semaine {lundis.index(suivants[0]) + 1} (calculée par le site, rien à écrire)')
        if d != lundi:
            print('Pas de cours lundi prochain : vacances.')
    print('\nLycée, numéros écrits dans le cahier et différents du calendrier (à signaler) :')
    ecarts = 0
    for c in ('2nde', '1re'):
        for dd, t, n in automatismes(S, c):
            if n is None or dd < (dt.date.fromisoformat(auj) - dt.timedelta(days=13)).isoformat():
                continue
            j = dt.date.fromisoformat(dd)
            l = (j - dt.timedelta(days=j.weekday())).isoformat()
            attendu = lundis.index(l) + 1 if l in lundis else None
            if n != attendu:
                ecarts += 1
                print(f'   {c} {jour(dd)} : cahier {n}, calendrier {attendu}')
    if not ecarts:
        print('   aucun')

    print('\n=== LEÇON À APPRENDRE ===')
    conf = json.load(open(SEMAINE, encoding='utf8'))['niveaux']
    a = dt.date.fromisoformat(auj)
    jeudi = (a - dt.timedelta(days=(a.weekday() - 3) % 7)).isoformat()
    for niv, cl, fin in (('6e', ['6e1', '6e2'], jeudi), ('3e', ['3e4'], auj), ('2nde', ['2nde'], auj)):
        k = conf[niv]
        dep = k['jusquau']
        print(f"\n{niv} : en ligne interro n° {k['numero']}, {k['semaine']}, {k['chapitre']} (séances jusqu'au {dep})")
        print(f'   nouvelles séances du lendemain du {dep} au {fin} inclus :')
        avant, apres = [], []
        for c in cl:
            X = [s for s in S if s['classeId'] == CLASSES[c]]
            avant.append(lecons(s for s in X if s['date'] <= dep))
            apres.append(lecons(s for s in X if s['date'] <= fin))
            for s in X:
                if dep < s['date'] <= fin:
                    print(f"   {c} {jour(s['date'])}  {s.get('titre')} | {(s.get('notes') or '').replace(chr(10), ' / ')[:160]}")
        new = set.intersection(*apres) - set.intersection(*avant)
        print('   leçons nouvelles' + (' faites par LES DEUX classes' if len(cl) > 1 else '') + ' : '
              + (', '.join(f'Ch {c} leçon {n}' for c, n in sorted(new)) or 'aucune'))

    chapitre_1re(S)


def pages():
    for niv in ('6e', '3e', '2nde', '1re'):
        fichiers = sorted(glob.glob(os.path.join(RACINE, 'content', niv, 'automatismes', 'semaine-*', 'index.md')))
        if niv in ('6e', '3e'):
            n = [int(x) for f in fichiers for x in re.findall(r'-seance titre="\D*(\d+)', open(f, encoding='utf8').read())]
            print(f'{niv} : dernière séance en ligne {max(n)}')
        else:
            print(f'{niv} : dernière semaine en ligne {len(fichiers)}')


def fixer(args):
    t, reperes, _ = lire_toml()
    for x in args:
        m = re.fullmatch(r'(\w+)=(\d+):(\d{4}-\d\d-\d\d)', x)
        if not m or m.group(1) not in reperes:
            raise SystemExit(f'« {x} » : attendu classe=numéro:AAAA-MM-JJ, avec une classe parmi {", ".join(reperes)}')
        c, n, d = m.groups()
        dt.date.fromisoformat(d)
        def remplacer(b):
            s = re.sub(r'(?m)^(\s*prochaine\s*=\s*).*$', rf'\g<1>{n}', b.group(0))
            return re.sub(r'(?m)^(\s*jusquau\s*=\s*).*$', rf'\g<1>"{d}"', s)
        t = re.sub(r'\[\[college\.\w+\]\]\s*classe\s*=\s*"' + c + r'"[^\[]*', remplacer, t)
        print(f"{c} : {reperes[c]['prochaine']} -> {n}")
    t = re.sub(r'(?m)^maj\s*=.*$', f'maj = "{dt.date.today().isoformat()}"', t)
    open(TOML, 'w', encoding='utf8').write(t)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['lire'] and len(a) in (2, 3):
        lire(a[1], a[2] if len(a) == 3 else dt.date.today().isoformat())
    elif a == ['pages']:
        pages()
    elif a[:1] == ['fixer'] and len(a) > 1:
        fixer(a[1:])
    elif a[:1] == ['chapitre'] and len(a) == 2 and a[1].isdigit():
        fixer_chapitre(a[1])
    else:
        raise SystemExit(__doc__)
