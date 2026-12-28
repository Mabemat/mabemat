---
title: "Algorithmique"
layout: "livret"
level: "3e"
weight: 18
domaine: "Algorithmique"
niveau_origine: "6e · 5e · 4e"
nb_exercices: 9
has_livretCorr: true
corrections_actives: [1, 2, 3, 4, 5, 6, 7, 8, 9]
fiche_pdf: "fiche_algorithmique.pdf"
coopmaths: "https://coopmaths.fr/alea/?uuid=c8fe9&id=6I1B&n=1&d=10&s=2&s2=false&s3=false&cd=1&uuid=c8fe9&id=6I1B&n=1&d=10&s=1&s2=true&s3=false&cd=1&uuid=594eb&id=6I1B-1&n=1&d=10&s=1&s2=true&s3=true&cd=1&uuid=667d1&id=6I1B-flash1&n=1&d=10&s=4&s2=true&s3=1&s4=false&cd=1&uuid=e9cac&id=6I1B-3&uuid=33c9a&id=4I1&n=1&d=10&cd=1&uuid=33c9a&id=4I1&n=1&d=10&cd=1&uuid=8ded2&id=4I1-2&uuid=8ded2&id=4I1-2&uuid=93d9f&id=5I12&v=eleve&es=1111001&title=Algorithmique"
---

{{< livret-exo num="1" nonum="true" >}}
---INTRO---
Dans le quadrillage, effectuer le programme.<br>Au départ, le lutin est situé dans la case grisée. Chaque déplacement se fait dans une case adjacente.<br>Exécuter le programme.
---Q---
<div class="lv-algo"><img src="script-ex1.svg" alt="Aller en bas, colorier, aller en haut, colorier, aller à gauche, colorier, aller à droite, colorier" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-01.svg" alt="Quadrillage, colonnes A à D, lignes 1 à 4, case C2 grisée"></figure></div></div>
---CORR---
Le lutin part de C2 et passe successivement par C3, C2, B2 et C2. Les cases coloriées sont <strong>C3, C2 et B2</strong>.<br><img src="corr-ex1.svg" alt="Cases C3, C2 et B2 coloriées" class="livret-fig">
{{< /livret-exo >}}

{{< livret-exo num="2" nonum="true" >}}
---INTRO---
Dans le quadrillage, effectuer le programme.<br>Au départ, le lutin est situé dans la case grisée. Chaque déplacement se fait dans une case adjacente.<br>Exécuter le programme.
---Q---
<div class="lv-algo"><img src="script-ex2.svg" alt="Répéter 3 fois : aller à droite, colorier, aller en haut, colorier, aller à droite, colorier" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-02.svg" alt="Quadrillage, colonnes A à I, lignes 1 à 6, case B5 grisée"></figure></div></div>
---CORR---
Le lutin part de B5.<br>1<sup>er</sup> passage dans la boucle : C5, C4 et D4.<br>2<sup>e</sup> passage : E4, E3 et F3.<br>3<sup>e</sup> passage : G3, G2 et H2.<br><img src="corr-ex2.svg" alt="Cases C5, C4, D4, E4, E3, F3, G3, G2 et H2 coloriées" class="livret-fig">
{{< /livret-exo >}}

{{< livret-exo num="3" nonum="true" >}}
---INTRO---
Exécuter le programme et trouver la couleur à noter.
---Q---
<div class="lv-algo"><img src="script-ex3.svg" alt="Aller à x 110 y 50, s'orienter à -90, avancer de 40 pas, tourner à gauche de 90 degrés, avancer de 20 pas, noter la couleur" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-04.svg" alt="Grille de chiffres repérée par x et y"></figure><figure><img src="algorithmique-03.svg" alt="Rose des orientations : 0 vers le haut, 90 vers la droite, 180 vers le bas, -90 vers la gauche"></figure></div></div><p class="lv-legende">Correspondance chiffre-couleur :<br>0 = Blanc, 1 = Noir, 2 = Rouge, 3 = Bleu, 4 = Orange, 5 = Rose, 6 = Jaune, 7 = Vert, 8 = Gris</p>
---CORR---
Le lutin part du point $(110\,;50)$ et regarde vers la gauche ($-90$).<br>Il avance de <span class="lv-nb">$40$ pas</span> : il arrive en $(70\,;50)$.<br>Il tourne à gauche de $90°$ : il regarde vers le bas.<br>Il avance de <span class="lv-nb">$20$ pas</span> : il arrive en $(70\,;30)$, dans la case qui contient le chiffre $2$.<br>La couleur à noter est <strong>Rouge</strong>.
{{< /livret-exo >}}

{{< livret-exo num="4" nonum="true" >}}
---INTRO---
Quelle figure est tracée par le stylo à l'exécution du programme ci-dessous ?<br>Un carreau représente <span class="lv-nb">$5$ pas</span>. Le tracé démarre à la croix orange.<br>S'orienter à $90°$ signifie s'orienter vers la droite de l'écran.
---Q---
<div class="lv-algo"><img src="script-ex4.svg" alt="Script : avancer de 20, tourner à droite, avancer de 15, tourner à droite, avancer de 15, tourner à gauche, avancer de 20, tourner à gauche, avancer de 20" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-05.svg" alt=""></figure><figure><img src="algorithmique-07.svg" alt=""></figure><figure><img src="algorithmique-09.svg" alt=""></figure><figure><img src="algorithmique-06.svg" alt=""></figure><figure><img src="algorithmique-08.svg" alt=""></figure></div></div>
---CORR---
Le stylo part vers la droite de <span class="lv-nb">$20$ pas</span> ($4$ carreaux), puis vers le bas de <span class="lv-nb">$15$ pas</span> ($3$ carreaux), puis vers la gauche de <span class="lv-nb">$15$ pas</span>, puis vers le bas de <span class="lv-nb">$20$ pas</span>, et enfin vers la droite de <span class="lv-nb">$20$ pas</span>.<br>C'est la <strong>figure 1</strong>.
{{< /livret-exo >}}

{{< livret-exo num="5" nonum="true" >}}
---INTRO---
Laquelle des $4$ figures ci-dessous va être tracée avec le script fourni ?
---Q---
<div class="lv-algo"><img src="script-ex5.svg" alt="Répéter 8 fois : avancer de 200 pas, tourner de 360/8 degrés" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-10.svg" alt="figure 1"><figcaption>figure 1</figcaption></figure><figure><img src="algorithmique-11.svg" alt="figure 2"><figcaption>figure 2</figcaption></figure><figure><img src="algorithmique-12.svg" alt="figure 3"><figcaption>figure 3</figcaption></figure><figure><img src="algorithmique-13.svg" alt="figure 4"><figcaption>figure 4</figcaption></figure></div></div>
---CORR---
Le script trace $8$ côtés de même longueur, en tournant à chaque fois de $360\div 8=45°$.<br>On obtient un octogone régulier : c'est la <strong>figure 3</strong>.
{{< /livret-exo >}}

{{< livret-exo num="6" nonum="true" >}}
---INTRO---
Laquelle des $4$ figures ci-dessous va être tracée avec le script fourni ?
---Q---
<div class="lv-algo"><img src="script-ex6.svg" alt="Répéter 3 fois : avancer de 400 pas, tourner de 360/3 degrés" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-14.svg" alt="figure 1"><figcaption>figure 1</figcaption></figure><figure><img src="algorithmique-15.svg" alt="figure 2"><figcaption>figure 2</figcaption></figure><figure><img src="algorithmique-16.svg" alt="figure 3"><figcaption>figure 3</figcaption></figure><figure><img src="algorithmique-17.svg" alt="figure 4"><figcaption>figure 4</figcaption></figure></div></div>
---CORR---
Le script trace $3$ côtés de même longueur, en tournant à chaque fois de $360\div 3=120°$.<br>On obtient un triangle équilatéral : c'est la <strong>figure 3</strong>.
{{< /livret-exo >}}

{{< livret-exo num="7" nonum="true" >}}
---INTRO---
Quelle figure est tracée par le stylo à l'exécution du programme ci-dessous ?<br>Le tracé démarre à la croix orange.<br>S'orienter à $90°$ signifie s'orienter vers la droite de l'écran.
---Q---
<div class="lv-algo"><img src="script-ex7.svg" alt="Répéter 8 fois : avancer de 20 pas, tourner à gauche de 45 degrés" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-18.svg" alt=""></figure><figure><img src="algorithmique-19.svg" alt=""></figure><figure><img src="algorithmique-20.svg" alt=""></figure><figure><img src="algorithmique-21.svg" alt=""></figure></div></div>
---CORR---
Le stylo part vers la droite et tourne à gauche de $45°$ après chaque côté : l'octogone se trouve donc au-dessus du premier côté.<br>$8\times 45=360$, donc la figure se referme.<br>C'est la <strong>figure 3</strong>.
{{< /livret-exo >}}

{{< livret-exo num="8" nonum="true" >}}
---INTRO---
Quelle figure est tracée par le stylo à l'exécution du programme ci-dessous ?<br>Le tracé démarre à la croix orange.<br>S'orienter à $90°$ signifie s'orienter vers la droite de l'écran.
---Q---
<div class="lv-algo"><img src="script-ex8.svg" alt="Répéter 8 fois : avancer de 10, tourner à gauche de 45, avancer de 20, tourner à droite de 90, avancer de 20, tourner à gauche de 90" class="lv-script"><div class="lv-figs"><figure><img src="algorithmique-22.svg" alt=""></figure><figure><img src="algorithmique-23.svg" alt=""></figure><figure><img src="algorithmique-24.svg" alt=""></figure><figure><img src="algorithmique-25.svg" alt=""></figure></div></div>
---CORR---
Au premier passage dans la boucle, le stylo avance de <span class="lv-nb">$10$ pas</span> vers la droite, puis monte en diagonale de <span class="lv-nb">$20$ pas</span>, puis redescend en diagonale de <span class="lv-nb">$20$ pas</span>.<br>À la fin de chaque passage, il a tourné de $45°$ vers la gauche : la figure se trouve donc au-dessus de la croix. De plus, les deux côtés de chaque pointe ont la même longueur.<br>C'est la <strong>figure 4</strong>.
{{< /livret-exo >}}

{{< livret-exo num="9" nonum="true" >}}
---INTRO---
Compléter le tableau.
---Q---
<table class="livret-tab lv-tab-op"><thead><tr><th>Scratch</th><th>Calcul avec priorités</th><th>Résultat</th></tr></thead><tbody><tr><td><img src="calcul-1.svg" alt="" class="lv-op"></td><td>$(12\times 2)-5$</td><td>$19$</td></tr><tr><td><img src="calcul-2.svg" alt="" class="lv-op"></td><td></td><td></td></tr><tr><td><img src="calcul-3.svg" alt="" class="lv-op"></td><td></td><td></td></tr><tr><td><img src="calcul-4.svg" alt="" class="lv-op"></td><td></td><td></td></tr><tr><td><img src="calcul-5.svg" alt="" class="lv-op"></td><td></td><td></td></tr><tr><td><img src="calcul-6.svg" alt="" class="lv-op"></td><td></td><td></td></tr></tbody></table>
---CORR---
<table class="livret-tab lv-tab-op"><thead><tr><th>Scratch</th><th>Calcul avec priorités</th><th>Résultat</th></tr></thead><tbody><tr><td><img src="calcul-1.svg" alt="" class="lv-op"></td><td>$(12\times 2)-5$</td><td>$19$</td></tr><tr><td><img src="calcul-2.svg" alt="" class="lv-op"></td><td>$9\div(3-2)$</td><td>${\color{#EB7F73}\boldsymbol{9}}$</td></tr><tr><td><img src="calcul-3.svg" alt="" class="lv-op"></td><td>$((9\times 3)+2)+6$</td><td>${\color{#EB7F73}\boldsymbol{35}}$</td></tr><tr><td><img src="calcul-4.svg" alt="" class="lv-op"></td><td>$(9\div(3-2))+6$</td><td>${\color{#EB7F73}\boldsymbol{15}}$</td></tr><tr><td><img src="calcul-5.svg" alt="" class="lv-op"></td><td>$21\div((4-3)+6)$</td><td>${\color{#EB7F73}\boldsymbol{3}}$</td></tr><tr><td><img src="calcul-6.svg" alt="" class="lv-op"></td><td>$6-(3+(8\div 4))$</td><td>${\color{#EB7F73}\boldsymbol{1}}$</td></tr></tbody></table>
{{< /livret-exo >}}
