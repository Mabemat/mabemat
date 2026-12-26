---
title: "Exercices type brevet - Proportionnalité"
layout: "brevet"
level: "3e"
chapter: "chapitre-06-proportionnalite"
has_brevetcorr: true
corrections_actives: [1, 2]
---
{{< brevet-exo num="1" source="DNB Juin 2025 Amérique du Nord" >}}
---INTRO---
À l'approche d'une course organisée par son collège, Malo s'entraîne sur un parcours de 13,5&nbsp;km.<br><br>
La courbe ci-dessous représente la distance parcourue par Malo (en kilomètres) en fonction du temps écoulé (en minutes).
<img src="/mabemat/figures/3e/chapitre-06/1-1.svg" alt="Distance parcourue par Malo en fonction du temps" style="display:block; margin:1rem auto; max-height:460px; max-width:100%;">
---Q---
Le temps et la distance parcourue par Malo sont-ils proportionnels ?
---CORR---
La représentation graphique de la distance parcourue en fonction du temps n'est pas un segment contenant l'origine : la distance parcourue par Malo n'est pas proportionnelle au temps de course.
---Q---
Quelle distance Malo a-t-il parcourue au bout de 20 minutes ?<br><br>
Aucune justification n'est attendue.
---CORR---
On lit sur la courbe qu'au bout de 20 minutes, Malo a parcouru 4,5&nbsp;km.
---Q---
Combien de temps a-t-il mis pour faire les 9 premiers kilomètres ?<br><br>
Aucune justification n'est attendue.
---CORR---
Malo a parcouru les 9 premiers kilomètres en 50 minutes.
---Q---
Quelle est la vitesse moyenne de Malo lors de cette course ? Exprimer le résultat au dixième de km/h près.
---CORR---
Malo a parcouru les 13,5&nbsp;km en 80 minutes.<br><br>
Sans compter son arrêt de 10 minutes, sa vitesse moyenne a été de :
$$v_1 = \dfrac{13{,}5}{\frac{70}{60}} = 13{,}5 \times \dfrac{60}{70} = \dfrac{81}{7} \approx 11{,}6 \text{ (km/h)}$$
Avec son arrêt de 10 minutes, sa vitesse moyenne a été de :
$$v_2 = \dfrac{13{,}5}{\frac{80}{60}} = 13{,}5 \times \dfrac{60}{80} = \dfrac{81}{8} \approx 10{,}1 \text{ (km/h)}$$
---Q---
Louise et Hillal ont couru sur le même parcours de 13,5&nbsp;km. Louise a une vitesse régulière égale à 12&nbsp;km/h et Hillal a une vitesse régulière égale à 10&nbsp;km/h.
---SUB-Q---
Sachant que Louise et Hillal sont partis en même temps, qui a été le premier à franchir la ligne d'arrivée ?
---SUB-CORR---
Louise courant plus vite qu'Hillal est arrivée la première.
---SUB-Q---
Quelle distance sépare Louise et Hillal, lorsque le premier des deux franchit la ligne d'arrivée ?
---SUB-CORR---
Louise a parcouru les 13,5&nbsp;km à la vitesse de 12&nbsp;km/h en un temps $t$ tel que $t = \dfrac{13{,}5}{12}$.<br><br>
Au bout de ce temps, Hillal a parcouru $10 \times \dfrac{13{,}5}{12} = \dfrac{135}{12} = 11{,}25$&nbsp;(km).<br><br>
Hillal est donc à ce moment à $13{,}5 - 11{,}25 = 2{,}25$&nbsp;(km) de l'arrivée, donc de Louise.
{{< /brevet-exo >}}

{{< brevet-exo num="2" source="DNB Juin 2025 Centres étrangers" >}}
---INTRO---
Un agriculteur souhaite cultiver un champ représenté par le triangle ABC ci-dessous.<br><br>
Sur la figure qui n'est pas à l'échelle, on a les informations suivantes :
<ul style="margin:0.5rem 0 0.5rem 1.2rem;"><li>le triangle ABC est rectangle en B ;</li><li>les points C, E et A sont alignés ;</li><li>les points C, D et B sont alignés ;</li><li>AB = 600 m ; BC = 450 m ; CD = 270 m.</li></ul>
<img src="/mabemat/figures/3e/chapitre-06/2-1.svg" alt="Champ triangulaire ABC avec le triangle CDE" style="display:block; margin:1rem auto; max-height:300px; max-width:100%;">
<em>Les parties A et B sont indépendantes.</em>
---Q---
---PART--- Partie A : étude géométrique du terrain
---Q---
Montrer que le segment [AC] mesure 750 mètres.
---CORR---
Le triangle ABC est rectangle en B. D'après le théorème de Pythagore :
$$\begin{aligned}
\text{AC}^2 &= \text{AB}^2 + \text{BC}^2 \\
\text{AC}^2 &= 600^2 + 450^2 \\
\text{AC}^2 &= 360\,000 + 202\,500 \\
\text{AC}^2 &= 562\,500
\end{aligned}$$
Donc $\text{AC} = \sqrt{562\,500} = 750$&nbsp;m.
---Q---

---SUB-Q---
Montrer que les droites (ED) et (AB) sont parallèles.
---SUB-CORR---
Les droites (DE) et (AB) étant perpendiculaires à la même droite (BC) sont parallèles.
---SUB-Q---
Montrer que le segment [DE] mesure 360 mètres.
---SUB-CORR---
Les points C, E, A sont alignés, les points C, D, B sont alignés et les droites (ED) et (AB) sont parallèles.<br><br>
D'après le théorème de Thalès :
$$\dfrac{\text{CD}}{\text{CB}} = \dfrac{\text{CE}}{\text{CA}} = \dfrac{\text{ED}}{\text{AB}}
\qquad\text{c'est-à-dire}\qquad
\dfrac{270}{450} = \dfrac{\text{CE}}{750} = \dfrac{\text{ED}}{600}$$
En utilisant la première et la troisième fraction :
$$\text{ED} = \dfrac{270 \times 600}{450} = \dfrac{162\,000}{450} = 360$$
Le segment [DE] mesure bien 360&nbsp;m.
---Q---
Montrer que l'aire du triangle CDE est 48&nbsp;600&nbsp;m².
---CORR---
L'aire du triangle CDE est égale à $\dfrac{\text{DE} \times \text{DC}}{2} = \dfrac{360 \times 270}{2} = 180 \times 270 = 48\,600$&nbsp;(m²).
---Q---
---PART--- Partie B : étude du prix du mélange de graines
---Q---
---PART--- L'agriculteur souhaite semer un mélange de graines (blé, seigle et pois) en respectant les indications suivantes.<table style="margin:0.8rem auto; text-align:center;"><tr><th></th><th>Blé</th><th>Seigle</th><th>Pois</th></tr><tr><td>Indication 1 : prix au kilo pour chaque type de graine</td><td>1,40&nbsp;€/kg</td><td>1,30&nbsp;€/kg</td><td>2,10&nbsp;€/kg</td></tr><tr><td>Indication 2 : répartition du type de graines pour 10&nbsp;000&nbsp;m²</td><td>80&nbsp;kg</td><td>60&nbsp;kg</td><td>50&nbsp;kg</td></tr></table>
---Q---
Un vendeur lui propose des sacs contenant un mélange de blé, seigle et pois selon le ratio 16 : 12 : 8.<br><br>
Montrer que la composition de ce sac ne respecte pas l'indication 2.
---CORR---
On a $\dfrac{80}{16} = 5$, $\quad\dfrac{60}{12} = 5\quad$ et $\quad\dfrac{50}{8} = 6{,}25$ : le ratio n'est pas respecté.
---Q---
L'agriculteur souhaite semer le mélange de graines sur la partie du champ représentée par le triangle CDE dont l'aire mesure 48&nbsp;600&nbsp;m². Il a calculé qu'il doit prévoir 388,80&nbsp;kg de blé pour respecter la répartition indiquée dans l'énoncé.<br><br>
Justifier le calcul de l'agriculteur.
---CORR---
Il faut 80&nbsp;kg de blé pour 10&nbsp;000&nbsp;m², soit $\dfrac{80}{10\,000}$&nbsp;kg pour 1&nbsp;m² et enfin, pour le terrain CDE :
$$\dfrac{80}{10\,000} \times 48\,600 = 80 \times 4{,}86 = 388{,}8 \text{ (kg)}$$
---Q---
L'agriculteur dispose d'un budget de 1&nbsp;500&nbsp;€ pour semer le mélange de graines sur la totalité des 48&nbsp;600&nbsp;m² de terrain. Il a calculé qu'il doit acheter 388,80&nbsp;kg de blé, 291,6&nbsp;kg de seigle et 243&nbsp;kg de pois pour respecter la répartition indiquée dans l'énoncé.<br><br>
L'agriculteur dispose-t-il d'un budget suffisant ?
---CORR---
Tout ceci lui coûtera :<br><br>
$388{,}8 \times 1{,}4 + 291{,}6 \times 1{,}3 + 243 \times 2{,}1 = 1\,433{,}7$, soit 1&nbsp;433,70&nbsp;€ : son budget est suffisant.
{{< /brevet-exo >}}
