---
title: "Exercices type brevet - Généralités sur les fonctions"
layout: "brevet"
level: "3e"
chapter: "chapitre-05-generalites-sur-les-fonctions"
has_brevetcorr: true
corrections_actives: [1, 2]
---
{{< brevet-exo num="1" source="DNB Septembre 2022 Polynésie" >}}
---INTRO---

---Q---
Voici un tableau de valeurs d'une fonction $f$ :
<table style="margin:0.8rem auto; text-align:center;"><tr><th>$x$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr><tr><th>$f(x)$</th><td>$5$</td><td>$3$</td><td>$1$</td><td>$-1$</td><td>$-5$</td><td>$-7$</td><td>$-9$</td></tr></table>
---SUB-Q---
Quelle est l'image de 3 par la fonction $f$ ?
---SUB-CORR---
L'image de 3 par la fonction $f$ est $f(3) = -5$.
---SUB-Q---
Donner un nombre qui a pour image 5 par la fonction $f$.
---SUB-CORR---
On a $f(-2) = 5$, donc $-2$ a pour image 5 par la fonction $f$.
---SUB-Q---
Donner un antécédent de 1 par la fonction $f$.
---SUB-CORR---
On a $f(0) = 1$, donc 1 a pour antécédent 0 par $f$.
---Q---
On considère le programme de calcul suivant :
<table style="margin:0.8rem auto;"><tr><td>Choisir un nombre<br>Ajouter 1<br>Calculer le carré du résultat</td></tr></table>
---SUB-Q---
Quel résultat obtient-on en choisissant 1 comme nombre de départ ? Et en choisissant $-2$ comme nombre de départ ?
---SUB-CORR---
On a $1 \to 1 + 1 = 2 \to 2^2 = 4$ : 1 donne 4 comme résultat.<br><br>
On a $-2 \to -2 + 1 = -1 \to (-1)^2 = 1$ : $-2$ donne 1 comme résultat.
---SUB-Q---
On note $x$ le nombre choisi au départ et on appelle $g$ la fonction qui à $x$ fait correspondre le résultat obtenu avec le programme de calcul.<br><br>
Exprimer $g(x)$ en fonction de $x$.
---SUB-CORR---
On a $x \to x + 1 \to (x + 1)^2$. Donc $g(x) = (x + 1)^2$.
---Q---
La fonction $h$ est définie par $h(x) = 2x^2 - 3$.
---SUB-Q---
Quelle est l'image de 3 par la fonction $h$ ?
---SUB-CORR---
On a $h(3) = 2 \times 3^2 - 3 = 2 \times 9 - 3 = 18 - 3 = 15$.
---SUB-Q---
Quelle est l'image de $-4$ par la fonction $h$ ?
---SUB-CORR---
On a $h(-4) = 2 \times (-4)^2 - 3 = 2 \times 16 - 3 = 32 - 3 = 29$.
---SUB-Q---
Donner un antécédent de 5 par la fonction $h$. En existe-t-il un autre ?
---SUB-CORR---
Il faut trouver $x$ tel que $2x^2 - 3 = 5$, soit $2x^2 = 8$ ou $x^2 = 4$.<br><br>
Or $2^2 = 4$ et $(-2)^2 = 4$ : il y a deux solutions, 2 et $-2$.
---Q---
On donne les trois représentations graphiques suivantes qui correspondent chacune à une des fonctions $f$, $g$ et $h$ citées dans les questions précédentes.<br><br>
Associer à chaque courbe la fonction qui lui correspond, en expliquant la réponse.
<img src="/mabemat/figures/3e/chapitre-05/1-1.svg" alt="Représentations graphiques n° 1, n° 2 et n° 3" style="display:block; margin:1rem auto; max-height:300px; max-width:100%;">
---CORR---
La représentation n° 1 est celle de $f$ : c'est la seule pour laquelle l'image de 1 est $-1$.<br><br>
La représentation n° 2 est celle de $h$ : on a bien $h(0) = -3$.<br><br>
La représentation n° 3 est celle de $g$ : on a bien $g(0) = 1$.
{{< /brevet-exo >}}

{{< brevet-exo num="2" source="DNB Septembre 2025 Polynésie" >}}
---INTRO---
On veut poser du carrelage sur le sol intérieur d'une maison.<br><br>
Le carreleur A fait payer 80&nbsp;€ par m².<br><br>
Le carreleur B fait payer 60&nbsp;€ par m² auxquels il faut ajouter 970&nbsp;€ pour la mise en place du chantier.
---Q---
Montrer que pour une surface dont l'aire est de 20&nbsp;m², le prix est de 1&nbsp;600&nbsp;€ avec le carreleur A et de 2&nbsp;170&nbsp;€ avec le carreleur B.
---CORR---
À 80&nbsp;€ par m², le prix à payer pour 20&nbsp;m² est $20 \times 80 = 1\,600$&nbsp;(€) avec le carreleur A.<br><br>
Avec le carreleur B il faudra payer $20 \times 60 + 970 = 1\,200 + 970 = 2\,170$&nbsp;(€).
---Q---
Calculer le prix à payer pour une surface dont l'aire est 60&nbsp;m² avec le carreleur A, puis avec le carreleur B.
---CORR---
À 80&nbsp;€ par m², le prix à payer pour 60&nbsp;m² est $60 \times 80 = 4\,800$&nbsp;(€).<br><br>
À 60&nbsp;€ par m² plus 970&nbsp;€, le prix à payer au carreleur B est $60 \times 60 + 970 = 3\,600 + 970 = 4\,570$&nbsp;(€).
---Q---
On désigne par $x$ l'aire de la surface à carreler exprimée en m².
<ul style="margin:0.5rem 0 0.5rem 1.2rem;"><li>On appelle $f$ la fonction qui à l'aire à carreler en m² associe le prix en euros à payer avec le carreleur A. On admet que $f$ est définie par $f(x) = 80x$.</li><li>On appelle $g$ la fonction qui à l'aire à carreler en m² associe le prix en euros à payer avec le carreleur B. On admet que $g$ est définie par $g(x) = 60x + 970$.</li></ul>
---SUB-Q---
Quelle est l'image de 70 par la fonction $f$ ?
---SUB-CORR---
$f(70) = 80 \times 70 = 5\,600$.
---SUB-Q---
Quel est l'antécédent de 2&nbsp;400 par la fonction $f$ ?
---SUB-CORR---
On a $f(x) = 80x = 2\,400$, soit $80 \times x = 80 \times 30$, d'où $x = 30$&nbsp;(m²).
---SUB-Q---
Sur le graphique ci-dessous, on a tracé la représentation graphique de la fonction $g$.<br><br>
Tracer la représentation graphique de la fonction $f$ sur ce même graphique.
<img src="/mabemat/figures/3e/chapitre-05/2-1.svg" alt="Représentation graphique de la fonction g" style="display:block; margin:1rem auto; max-height:460px; max-width:100%;">
---SUB-CORR---
On calcule deux images : $f(0) = 80 \times 0 = 0$ et $f(50) = 80 \times 50 = 4\,000$.<br><br>
On place les points de coordonnées $(0\,;0)$ et $(50\,;4\,000)$ : la représentation graphique de $f$ est la droite qui passe par ces deux points.
<img src="/mabemat/figures/3e/chapitre-05/2-2.svg" alt="Représentations graphiques des fonctions f et g, avec la lecture pour 2 800 euros" style="display:block; margin:1rem auto; max-height:460px; max-width:100%;">
---Q---
En utilisant le graphique précédent, estimer l'aire maximale en m² que l'on peut carreler avec un budget de 2&nbsp;800&nbsp;€ si l'on choisit le carreleur B.
---CORR---
On lit environ 30&nbsp;m².
---Q---
Calculer l'aire en m² pour laquelle on paie exactement le même prix avec le carreleur A et le carreleur B.
---CORR---
Le prix à payer est le même si $f(x) = g(x)$, c'est-à-dire :
$$\begin{aligned}
80x &= 60x + 970 \\
20x &= 970 \\
x &= 48{,}5
\end{aligned}$$
Le prix est le même pour une aire de 48,5&nbsp;m².
{{< /brevet-exo >}}
