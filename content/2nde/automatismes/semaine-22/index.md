---
title: "Semaine 22 - Fonction inverse et valeur absolue"
layout: "automatismes-2nde"
auto_number: 22
weight: 22
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $\left]0\,;\,+\infty\right[$ l'inéquation :

$$\dfrac{1}{x}\geqslant 4$$
---CORR---
Sur $\left]0\,;\,+\infty\right[$, la fonction inverse est **décroissante** : passer aux inverses renverse le sens de l'inégalité.

$$\dfrac{1}{x}\geqslant 4 \iff x\leqslant \dfrac{1}{4}$$

Il ne faut pas oublier la condition de départ $x>0$. On garde donc les réels strictement positifs et inférieurs ou égaux à $\dfrac{1}{4}$ :

$$S={\color{#4A5D7A}\left]0\,;\,\dfrac{1}{4}\right]}$$

Vérification : pour $x=\dfrac{1}{4}$, $\dfrac{1}{x}=4$, l'inégalité large est vérifiée ; pour $x=1$, $\dfrac{1}{x}=1<4$, ce qui ne convient pas.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Calculer :

$$\left|-7\right| \qquad \left|3-11\right| \qquad \left|4-4\right|$$
---CORR---
La valeur absolue d'un nombre est sa distance à zéro : elle est toujours positive ou nulle.

$$\left|-7\right|={\color{#4A5D7A}7}$$

Pour les deux autres, on calcule d'abord ce qui est à l'intérieur :

$$\begin{aligned}
\left|3-11\right| &= \left|-8\right| \\
&= {\color{#4A5D7A}8}
\end{aligned}$$

$$\begin{aligned}
\left|4-4\right| &= \left|0\right| \\
&= {\color{#4A5D7A}0}
\end{aligned}$$

Attention : on ne « supprime » pas les barres, on prend la distance à zéro du résultat obtenu à l'intérieur.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$\left|x-3\right|=5$$
---CORR---
On traduit par une distance : $\left|x-3\right|$ est la distance entre $x$ et $3$. On cherche donc les réels situés à une distance de $5$ du nombre $3$.

Il y en a deux, un de chaque côté :

$$\begin{alignedat}{2}
x-3 &= 5 &\qquad\text{ou}\qquad x-3 &= -5 \\
x &= 8 & x &= -2
\end{alignedat}$$

$$S={\color{#4A5D7A}\lbrace -2\,;\,8\rbrace}$$

On peut le lire directement sur une droite graduée : en partant de $3$, on avance de $5$ puis on recule de $5$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
On considère la série statistique, rangée dans l'ordre croissant :

$$4\ ;\ 7\ ;\ 9\ ;\ 9\ ;\ 11$$

Déterminer sa moyenne et sa médiane.
---CORR---
La moyenne est la somme des valeurs divisée par leur nombre :

$$\begin{aligned}
\overline{x} &= \dfrac{4+7+9+9+11}{5} \\
&= \dfrac{40}{5} \\
&= {\color{#4A5D7A}8}
\end{aligned}$$

La série compte $5$ valeurs, un effectif impair : la médiane est la valeur centrale, celle de rang $3$.

$$\text{Médiane}={\color{#4A5D7A}9}$$

Moyenne et médiane sont deux indicateurs différents : ici, la médiane est plus grande que la moyenne, tirée vers le bas par la valeur $4$.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le prix d'un article passe de $80$ € à $60$ €.

Le taux d'évolution de ce prix est :

<div class="qcm-choix">
<span><strong>A.</strong> $-20\,\%$</span>
<span><strong>B.</strong> $+25\,\%$</span>
<span><strong>C.</strong> $-33\,\%$</span>
<span><strong>D.</strong> $-25\,\%$</span>
</div>
---CORR---
Le taux d'évolution se calcule toujours par rapport à la valeur de **départ** :

$$\begin{aligned}
t &= \dfrac{60-80}{80} \\
&= \dfrac{-20}{80} \\
&= -0{,}25
\end{aligned}$$

Il s'agit donc d'une baisse de ${\color{#4A5D7A}25\,\%}$.

La réponse A confond le taux avec la baisse en euros, et la réponse C divise par $60$, c'est-à-dire par la valeur d'arrivée au lieu de la valeur de départ.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
La solution de l'équation $\dfrac{x}{8}=112$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $x=14$</span>
<span><strong>B.</strong> $x=-896$</span>
<span><strong>C.</strong> $x=896$</span>
<span><strong>D.</strong> $x=\dfrac{8}{112}$</span>
</div>
---CORR---
$x$ est divisé par $8$ : pour l'isoler, on multiplie chaque membre par $8$.

$$\begin{aligned}
x &= 112\times 8 \\
&= {\color{#4A5D7A}896}
\end{aligned}$$

La réponse A divise au lieu de multiplier. Un réflexe de contrôle : $x$ vaut le huitième de quelque chose valant $112$, il doit donc être bien plus grand que $112$.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $\left]0\,;\,+\infty\right[$ l'inéquation :

$$\dfrac{1}{x}<2$$
---CORR---
Sur $\left]0\,;\,+\infty\right[$, la fonction inverse est **décroissante** : passer aux inverses renverse le sens de l'inégalité.

$$\dfrac{1}{x}<2 \iff x>\dfrac{1}{2}$$

La condition de départ $x>0$ est alors automatiquement vérifiée, puisque $\dfrac{1}{2}>0$.

$$S={\color{#4A5D7A}\left]\dfrac{1}{2}\,;\,+\infty\right[}$$

Vérification : pour $x=1$, $\dfrac{1}{x}=1<2$, ce qui convient ; pour $x=\dfrac{1}{4}$, $\dfrac{1}{x}=4$, ce qui ne convient pas.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Calculer :

$$\left|-12\right| \qquad \left|5-14\right| \qquad \left|6-6\right|$$
---CORR---
La valeur absolue d'un nombre est sa distance à zéro : elle est toujours positive ou nulle.

$$\left|-12\right|={\color{#4A5D7A}12}$$

Pour les deux autres, on calcule d'abord ce qui est à l'intérieur :

$$\begin{aligned}
\left|5-14\right| &= \left|-9\right| \\
&= {\color{#4A5D7A}9}
\end{aligned}$$

$$\begin{aligned}
\left|6-6\right| &= \left|0\right| \\
&= {\color{#4A5D7A}0}
\end{aligned}$$

Attention : on ne « supprime » pas les barres, on prend la distance à zéro du résultat obtenu à l'intérieur.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$\left|x-2\right|=6$$
---CORR---
On traduit par une distance : $\left|x-2\right|$ est la distance entre $x$ et $2$. On cherche donc les réels situés à une distance de $6$ du nombre $2$.

Il y en a deux, un de chaque côté :

$$\begin{alignedat}{2}
x-2 &= 6 &\qquad\text{ou}\qquad x-2 &= -6 \\
x &= 8 & x &= -4
\end{alignedat}$$

$$S={\color{#4A5D7A}\lbrace -4\,;\,8\rbrace}$$

On peut le lire directement sur une droite graduée : en partant de $2$, on avance de $6$ puis on recule de $6$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
On considère la série statistique, rangée dans l'ordre croissant :

$$3\ ;\ 6\ ;\ 8\ ;\ 12\ ;\ 16$$

Déterminer sa moyenne et sa médiane.
---CORR---
La moyenne est la somme des valeurs divisée par leur nombre :

$$\begin{aligned}
\overline{x} &= \dfrac{3+6+8+12+16}{5} \\
&= \dfrac{45}{5} \\
&= {\color{#4A5D7A}9}
\end{aligned}$$

La série compte $5$ valeurs, un effectif impair : la médiane est la valeur centrale, celle de rang $3$.

$$\text{Médiane}={\color{#4A5D7A}8}$$

Moyenne et médiane sont deux indicateurs différents : ici, la moyenne est plus grande que la médiane, tirée vers le haut par la valeur $16$.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le prix d'un article passe de $150$ € à $120$ €.

Le taux d'évolution de ce prix est :

<div class="qcm-choix">
<span><strong>A.</strong> $-30\,\%$</span>
<span><strong>B.</strong> $-20\,\%$</span>
<span><strong>C.</strong> $-25\,\%$</span>
<span><strong>D.</strong> $+20\,\%$</span>
</div>
---CORR---
Le taux d'évolution se calcule toujours par rapport à la valeur de **départ** :

$$\begin{aligned}
t &= \dfrac{120-150}{150} \\
&= \dfrac{-30}{150} \\
&= -0{,}2
\end{aligned}$$

Il s'agit donc d'une baisse de ${\color{#4A5D7A}20\,\%}$.

La réponse A confond le taux avec la baisse en euros, et la réponse C divise par $120$, c'est-à-dire par la valeur d'arrivée au lieu de la valeur de départ.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
La solution de l'équation $\dfrac{x}{6}=132$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $x=792$</span>
<span><strong>B.</strong> $x=22$</span>
<span><strong>C.</strong> $x=-792$</span>
<span><strong>D.</strong> $x=\dfrac{6}{132}$</span>
</div>
---CORR---
$x$ est divisé par $6$ : pour l'isoler, on multiplie chaque membre par $6$.

$$\begin{aligned}
x &= 132\times 6 \\
&= {\color{#4A5D7A}792}
\end{aligned}$$

La réponse B divise au lieu de multiplier. Un réflexe de contrôle : $x$ vaut le sixième de quelque chose valant $132$, il doit donc être bien plus grand que $132$.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
