#!/usr/bin/env python3
"""
La leçon à apprendre : extrait les blocs marqués [c] (cœur) des polys de Mme Bertail
et écrit data/lecon.json pour la section de l'accueil.

Utilisation :
    python3 outils/lecon/extraire.py outils/lecon/semaine.json

semaine.json décrit, pour chaque niveau, l'interro de la semaine et les blocs à apprendre :
    {
      "dropbox": "/chemin/vers/Prof/2026-2027",
      "niveaux": {
        "6e": {
          "numero": 11, "semaine": "Semaine du 4 janvier · semaine A",
          "chapitre": "Ch. 9 · Distance et compas",
          "fichier": "6e/Cours/Chapitres/Ch 9 - .../Chapitre 9 - ....tex",
          "preambule": "6e/Cours/Leçon prof.tex",
          "blocs": [ {"ligne": 9, "titre": "Cercle, rayon, diamètre, corde"} ]
        }, ...
      }
    }

« dropbox » : "auto" cherche le dossier 2026-2027 aux endroits habituels.
« jusquau » : date de la dernière séance prise en compte (lue par outils/vendredi, non publiée).
Semaine à cheval sur deux chapitres : ajouter "fichier" et "num" dans les blocs de l'autre chapitre.
Bloc trop gros : ajouter "parties" au bloc pour en faire plusieurs petites définitions. Chaque partie a
un "titre", un "item" (0 = le texte avant la liste, 1 = la première puce, 2 = la deuxième, etc.), et au choix
un "type" (« Définition » par défaut) et une "figure" : {"sans": [...], "points": "C,O"} reprend la figure
du poly sans les morceaux qui suivent ces commentaires (% Corde...) et ne marque que ces points.
« ligne » est le numéro de la ligne \begin{...}[c] dans le fichier chapitre (version prof).
Les énoncés sont recopiés mot pour mot ; les figures TikZ du bloc deviennent des SVG
(static/images/lecon/), les formules restent en LaTeX et sont affichées par KaTeX.
Nécessite pdflatex, pdftocairo et pandoc.
"""
import json, os, re, subprocess, sys, tempfile, hashlib

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SORTIE_JSON = os.path.join(RACINE, 'data', 'lecon.json')
SORTIE_IMG = os.path.join(RACINE, 'static', 'images', 'lecon')

TYPES = {  # nom d'environnement -> étiquette affichée
    'Définition': 'Définition', 'Définitions': 'Définitions',
    'Propriété': 'Propriété', 'Propriétés': 'Propriétés',
    'Théorème': 'Théorème', 'Théorèmes': 'Théorèmes',
    'Vocabulaire': 'Vocabulaire', 'Vocabulaires': 'Vocabulaire',
    'Règle': 'Règle', 'Règles': 'Règles', 'Notation': 'Notation', 'Notations': 'Notations',
    'Corollaire': 'Corollaire', 'Méthode': 'Méthode', 'Méthodes': 'Méthodes',
    'Exemples': 'Exemples', 'Exemple': 'Exemple',
}


def dossier_cours(chemin):
    essais = [chemin, '~/mnt/2026-2027', '~/Dropbox/Prof/2026-2027', '/mnt/user-data/uploads/2026-2027']
    for e in map(os.path.expanduser, essais):
        if os.path.isdir(e):
            return e
    raise SystemExit('Dossier des cours 2026-2027 introuvable : ' + ', '.join(essais))


def lire_bloc(lignes, n):
    """Renvoie (type, corps) du bloc qui commence à la ligne n (1-indexée)."""
    debut = lignes[n - 1]
    m = re.search(r'\\begin\{([^}]+)\}\[c\]', debut)
    if not m:
        raise SystemExit(f'Ligne {n} : pas de \\begin{{...}}[c] ici :\n  {debut.strip()}')
    env = m.group(1)
    reste = debut[m.end():]
    corps, prof = [reste], 1
    for l in lignes[n:]:
        prof += len(re.findall(r'\\begin\{' + re.escape(env) + r'\}', l))
        fin = re.search(r'\\end\{' + re.escape(env) + r'\}', l)
        if fin:
            prof -= 1
            if prof == 0:
                corps.append(l[:fin.start()])
                break
        corps.append(l)
    nom = env.rstrip('*')
    return TYPES.get(nom, nom), ''.join(corps)


def couleurs(preambule):
    return '\n'.join(l for l in preambule.splitlines() if l.strip().startswith('\\definecolor'))


def tikz_en_svg(code, defs, nom):
    """Compile une figure TikZ en SVG (fond transparent) et renvoie le nom du fichier."""
    os.makedirs(SORTIE_IMG, exist_ok=True)
    h = hashlib.sha1(code.encode()).hexdigest()[:8]
    fichier = f'{nom}-{h}.svg'
    if os.path.exists(os.path.join(SORTIE_IMG, fichier)):
        return fichier
    doc = (r'\documentclass[border=4pt]{standalone}' '\n'
           r'\usepackage[T1]{fontenc}\usepackage{lmodern}\usepackage[utf8]{inputenc}\usepackage{amsmath,amssymb}' '\n'
           r'\usepackage{tikz}\usetikzlibrary{calc,positioning,arrows.meta,decorations.pathreplacing,decorations.markings,shapes.misc,shapes.geometric}' '\n'
           r'\renewcommand{\familydefault}{\sfdefault}' '\n'
           + defs + '\n' r'\begin{document}' '\n' + code + '\n' r'\end{document}' '\n')
    with tempfile.TemporaryDirectory() as t:
        open(os.path.join(t, 'f.tex'), 'w').write(doc)
        subprocess.run(['pdflatex', '-interaction=nonstopmode', 'f.tex'], cwd=t,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if not os.path.exists(os.path.join(t, 'f.pdf')):
            raise SystemExit(f'Figure {nom} : la compilation TikZ a échoué')
        subprocess.run(['pdftocairo', '-svg', 'f.pdf', os.path.join(SORTIE_IMG, fichier)], cwd=t, check=True)
    return fichier


def nettoyer(tex):
    """Retire la mise en page du poly qui n'a pas de sens sur le site."""
    t = tex
    t = re.sub(r'(?<!\\)%.*', '', t)                       # commentaires
    t = re.sub(r'\\(vspace|hspace)\*?\{[^}]*\}', '', t)
    t = re.sub(r'\\(leavevmode|hfill|newline|noindent|centering|medskip|bigskip|smallskip|par)\b', '\n', t)
    t = re.sub(r'^\s*\$\s*\$\s*(\\\\)?', '', t)            # « $ $ » en tête de bloc
    t = re.sub(r'\\begin\{(multicols)\}\{\d+\}|\\end\{multicols\}', '', t)
    t = re.sub(r'\\begin\{minipage\}(\[[^\]]*\])?\{[^}]*\}|\\end\{minipage\}', '\n', t)
    t = re.sub(r'\\begin\{center\}|\\end\{center\}', '\n', t)
    t = re.sub(r'\\begin\{(itemize|enumerate)\}\[[^\]]*\]', r'\\begin{\1}', t)   # puces colorées du poly
    t = re.sub(r'\\up\{([^}]*)\}', r'\\textsuperscript{\1}', t)
    t = re.sub(r'\\textcolor\{[^}]*\}\{', r'{', t)          # couleurs : le site a sa propre charte
    t = re.sub(r'\\color\{[^}]*\}', '', t)
    t = re.sub(r'\\\\\s*$', '', t.strip())
    return t.strip()


def en_html(tex):
    r = subprocess.run(['pandoc', '--verbose', '-f', 'latex', '-t', 'html', '--wrap=none', '--mathjax'],
                       input=tex, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit('pandoc : ' + r.stderr)
    for l in r.stderr.splitlines():
        if 'Skipped' in l:                                  # du texte du poly a pu être perdu
            print('ATTENTION, commande LaTeX ignorée :', l.strip(), file=sys.stderr)
    h = r.stdout.strip()
    # pandoc --mathjax écrit \( \) et \[ \] : KaTeX auto-render les reconnaît.
    return h


def bloc_en_html(corps, defs, nom):
    figures = []

    def garder_tikz(m):
        f = tikz_en_svg(m.group(0), defs, f'{nom}-{len(figures) + 1}')
        figures.append(f)
        return f'\n\nFIGURE{len(figures) - 1}FIN\n\n'
    corps = re.sub(r'\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}', garder_tikz, corps, flags=re.S)
    html = en_html(nettoyer(corps))
    for i, f in enumerate(figures):
        img = f'<figure class="lc-fig"><img src="images/lecon/{f}" alt="Figure du poly" loading="lazy"></figure>'
        html = re.sub(rf'<p>\s*FIGURE{i}FIN\s*</p>|FIGURE{i}FIN', img, html)
    return html


def decouper(corps, p):
    """Une seule définition d'un bloc qui en contient plusieurs (voir "parties" en tête de fichier)."""
    m = re.search(r'\\begin\{itemize\}(\[.*?\$\}?\])?(.*?)\\end\{itemize\}', corps, flags=re.S)
    if not m:
        raise SystemExit(f"« {p['titre']} » : pas de liste à découper dans ce bloc")
    puces = [x.strip() for x in re.split(r'\\item\b', m.group(2))[1:]]
    if not 0 <= p['item'] <= len(puces):
        raise SystemExit(f"« {p['titre']} » : le bloc n'a que {len(puces)} puces")
    texte = puces[p['item'] - 1] if p['item'] else corps[:m.start()]
    if 'figure' not in p:
        return texte
    f = re.search(r'\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}', corps, flags=re.S).group(0)
    for nom in p['figure'].get('sans', []):
        f, n = re.subn(r'(?m)^[ \t]*% ' + re.escape(nom) + r'[ \t]*\n(?:(?![ \t]*%|\\end).*\n)*', '', f)
        if n != 1:
            raise SystemExit(f"« {p['titre']} » : « % {nom} » introuvable dans la figure")
    if 'points' in p['figure']:
        f = re.sub(r'(\\foreach \\point in )\{[^}]*\}', lambda x: x.group(1) + '{' + p['figure']['points'] + '}', f)
    return texte + '\n\n' + f


def main(conf_path):
    conf = json.load(open(conf_path))
    base = dossier_cours(conf['dropbox'])
    sortie = {'maj': conf.get('maj', ''), 'niveaux': {}}
    for niv, c in conf['niveaux'].items():
        lignes = open(os.path.join(base, c['fichier']), encoding='utf8').readlines()
        defs = couleurs(open(os.path.join(base, c['preambule']), encoding='utf8').read())
        items = []
        for k, b in enumerate(c.get('blocs', [])):
            src = lignes
            if 'fichier' in b:
                src = open(os.path.join(base, b['fichier']), encoding='utf8').readlines()
            typ, corps = lire_bloc(src, b['ligne'])
            nom = f'{niv}-ch{b.get("num", c.get("num", ""))}-{b["ligne"]}'
            for p in b.get('parties', []):
                items.append({
                    'type': p.get('type', 'Définition'),
                    'titre': p['titre'],
                    'html': bloc_en_html(decouper(corps, p), defs, f'{nom}-{p["item"]}'),
                })
            if b.get('parties'):
                continue
            items.append({
                'type': b.get('type', typ),
                'titre': b['titre'],
                'html': bloc_en_html(corps, defs, nom),
            })
        sortie['niveaux'][niv] = {k: v for k, v in c.items() if k not in ('fichier', 'preambule', 'blocs', 'jusquau')}
        sortie['niveaux'][niv]['items'] = items
    os.makedirs(os.path.dirname(SORTIE_JSON), exist_ok=True)
    json.dump(sortie, open(SORTIE_JSON, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    for n, v in sortie['niveaux'].items():
        print(n, len(v['items']), 'blocs')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), 'semaine.json'))
