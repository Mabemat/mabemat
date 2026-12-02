---
title: "Semaine 13 - Indicateurs statistiques"
layout: "automatismes-2nde"
auto_number: 13
weight: 13
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
On considère la série statistique suivante, déjà rangée dans l'ordre croissant :

$$4\ ;\quad 7\ ;\quad 7\ ;\quad 9\ ;\quad 12\ ;\quad 15\ ;\quad 16$$

Déterminer la médiane et l'étendue de cette série.
---CORR---
La série compte $7$ valeurs. Comme $7$ est impair, la médiane est la valeur du milieu, celle de rang $\dfrac{7+1}{2}=4$.

En comptant à partir de la gauche, la $4^\text{e}$ valeur est :

$$\text{Médiane}={\color{#4A5D7A}9}$$

L'étendue est l'écart entre la plus grande et la plus petite valeur :

$$16-4={\color{#4A5D7A}12}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Une série statistique est donnée par le tableau suivant :

| Valeur | 2 | 3 | 5 | 8 |
|---|---|---|---|---|
| Effectif | 4 | 6 | 5 | 5 |

Calculer la moyenne de cette série.
---CORR---
La moyenne est la somme de toutes les valeurs, chacune comptée autant de fois que son effectif (en orange), divisée par l'effectif total (en vert) :

$$\begin{aligned}
\overline{x} &= \dfrac{\textcolor{#D36740}{2\times 4+3\times 6+5\times 5+8\times 5}}{\textcolor{#5E9B4B}{4+6+5+5}} \\
&= \dfrac{\textcolor{#D36740}{8+18+25+40}}{\textcolor{#5E9B4B}{20}} \\
&= \dfrac{91}{20} \\
&= \textcolor{#4A5D7A}{4{,}55}
\end{aligned}$$

On divise bien par l'effectif total $20$, et non par le nombre de valeurs différentes.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
On considère la série suivante, rangée dans l'ordre croissant :

$$\begin{aligned}& 3\ ;\ 5\ ;\ 5\ ;\ 6\ ;\ 8\ ;\ 9 \\ & 9\ ;\ 11\ ;\ 12\ ;\ 14\ ;\ 15\ ;\ 18\end{aligned}$$

Déterminer le premier quartile $Q_1$ et le troisième quartile $Q_3$.
---CORR---
La série compte $12$ valeurs.

Pour $Q_1$, on calcule le quart de l'effectif :

$$\dfrac{12}{4}=3$$

Ce nombre est entier, donc $Q_1$ est la valeur de rang $3$ :

$$Q_1={\color{#4A5D7A}5}$$

Pour $Q_3$, on calcule les trois quarts de l'effectif :

$$\dfrac{3\times 12}{4}=9$$

Ce nombre est entier, donc $Q_3$ est la valeur de rang $9$ :

$$Q_3={\color{#4A5D7A}12}$$

Au moins un quart des valeurs sont inférieures ou égales à $Q_1$, et au moins trois quarts sont inférieures ou égales à $Q_3$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=3x-7$.

Déterminer l'antécédent de $-1$ par $f$.
---CORR---
On résout l'équation $f(x)=-1$. On ajoute $7$ à chaque membre, puis on divise par $3$ :

$$\begin{aligned}
3x-7 &= -1 \\
3x &= 6 \\
x &= \dfrac{6}{3} \\
x &= {\color{#4A5D7A}2}
\end{aligned}$$

Vérification :

$$\begin{aligned}
f(2) &= 3\times 2-7 \\
&= -1
\end{aligned}$$

{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On ajoute $3$ à toutes les valeurs d'une série statistique dont la moyenne vaut $12$.

La moyenne de la nouvelle série est :

<div class="qcm-choix">
<span><strong>A.</strong> $12$</span>
<span><strong>B.</strong> $15$</span>
<span><strong>C.</strong> $36$</span>
<span><strong>D.</strong> $4$</span>
</div>
---CORR---
Si on ajoute la même quantité à chaque valeur, la somme totale augmente de cette quantité autant de fois qu'il y a de valeurs. En divisant par l'effectif, la moyenne augmente donc exactement de la même quantité.

$$\begin{aligned}
\overline{x}_\text{nouvelle} &= 12+3 \\
&= {\color{#4A5D7A}15}
\end{aligned}$$

La réponse C multiplierait la moyenne par $3$ au lieu de lui ajouter $3$.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Dans une classe, la moyenne des $12$ filles est $14$ et celle des $8$ garçons est $9$.

La moyenne de la classe entière est :

<div class="qcm-choix">
<span><strong>A.</strong> $12$</span>
<span><strong>B.</strong> $11{,}5$</span>
<span><strong>C.</strong> $23$</span>
<span><strong>D.</strong> $12{,}5$</span>
</div>
---CORR---
On ne peut pas faire la moyenne des deux moyennes : les groupes n'ont pas le même effectif. Il faut reconstituer la somme totale des notes (filles en orange, garçons en vert) et la diviser par l'effectif total :

$$\begin{aligned}
\overline{x} &= \dfrac{\textcolor{#D36740}{12\times 14}+\textcolor{#5E9B4B}{8\times 9}}{\textcolor{#D36740}{12}+\textcolor{#5E9B4B}{8}} \\
&= \dfrac{\textcolor{#D36740}{168}+\textcolor{#5E9B4B}{72}}{20} \\
&= \dfrac{240}{20} \\
&= \textcolor{#4A5D7A}{12}
\end{aligned}$$

La réponse B est le piège : c'est $\dfrac{14+9}{2}$, la moyenne des deux moyennes, qui ne tient pas compte du fait qu'il y a plus de filles que de garçons.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
On considère la série statistique suivante, déjà rangée dans l'ordre croissant :

$$5\ ;\quad 6\ ;\quad 8\ ;\quad 8\ ;\quad 11\ ;\quad 14\ ;\quad 19$$

Déterminer la médiane et l'étendue de cette série.
---CORR---
La série compte $7$ valeurs. Comme $7$ est impair, la médiane est la valeur du milieu, celle de rang $\dfrac{7+1}{2}=4$.

En comptant à partir de la gauche, la $4^\text{e}$ valeur est :

$$\text{Médiane}={\color{#4A5D7A}8}$$

L'étendue est l'écart entre la plus grande et la plus petite valeur :

$$19-5={\color{#4A5D7A}14}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Une série statistique est donnée par le tableau suivant :

| Valeur | 1 | 4 | 6 | 9 |
|---|---|---|---|---|
| Effectif | 5 | 5 | 4 | 6 |

Calculer la moyenne de cette série.
---CORR---
La moyenne est la somme de toutes les valeurs, chacune comptée autant de fois que son effectif (en orange), divisée par l'effectif total (en vert) :

$$\begin{aligned}
\overline{x} &= \dfrac{\textcolor{#D36740}{1\times 5+4\times 5+6\times 4+9\times 6}}{\textcolor{#5E9B4B}{5+5+4+6}} \\
&= \dfrac{\textcolor{#D36740}{5+20+24+54}}{\textcolor{#5E9B4B}{20}} \\
&= \dfrac{103}{20} \\
&= \textcolor{#4A5D7A}{5{,}15}
\end{aligned}$$

On divise bien par l'effectif total $20$, et non par le nombre de valeurs différentes.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
On considère la série suivante, rangée dans l'ordre croissant :

$$\begin{aligned}& 2\ ;\ 4\ ;\ 4\ ;\ 7\ ;\ 7\ ;\ 10 \\ & 11\ ;\ 13\ ;\ 13\ ;\ 16\ ;\ 17\ ;\ 20\end{aligned}$$

Déterminer le premier quartile $Q_1$ et le troisième quartile $Q_3$.
---CORR---
La série compte $12$ valeurs.

Pour $Q_1$, on calcule le quart de l'effectif :

$$\dfrac{12}{4}=3$$

Ce nombre est entier, donc $Q_1$ est la valeur de rang $3$ :

$$Q_1={\color{#4A5D7A}4}$$

Pour $Q_3$, on calcule les trois quarts de l'effectif :

$$\dfrac{3\times 12}{4}=9$$

Ce nombre est entier, donc $Q_3$ est la valeur de rang $9$ :

$$Q_3={\color{#4A5D7A}13}$$

Au moins un quart des valeurs sont inférieures ou égales à $Q_1$, et au moins trois quarts sont inférieures ou égales à $Q_3$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=4x+5$.

Déterminer l'antécédent de $-3$ par $f$.
---CORR---
On résout l'équation $f(x)=-3$. On retranche $5$ à chaque membre, puis on divise par $4$ :

$$\begin{aligned}
4x+5 &= -3 \\
4x &= -8 \\
x &= \dfrac{-8}{4} \\
x &= {\color{#4A5D7A}-2}
\end{aligned}$$

Vérification :

$$\begin{aligned}
f(-2) &= 4\times(-2)+5 \\
&= -3
\end{aligned}$$

{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On retranche $5$ à toutes les valeurs d'une série statistique dont la moyenne vaut $21$.

La moyenne de la nouvelle série est :

<div class="qcm-choix">
<span><strong>A.</strong> $26$</span>
<span><strong>B.</strong> $21$</span>
<span><strong>C.</strong> $16$</span>
<span><strong>D.</strong> $105$</span>
</div>
---CORR---
Si on retranche la même quantité à chaque valeur, la somme totale diminue de cette quantité autant de fois qu'il y a de valeurs. En divisant par l'effectif, la moyenne diminue donc exactement de la même quantité.

$$\begin{aligned}
\overline{x}_\text{nouvelle} &= 21-5 \\
&= {\color{#4A5D7A}16}
\end{aligned}$$

La réponse D multiplierait la moyenne par $5$ au lieu de lui retrancher $5$.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Dans une classe, la moyenne des $15$ filles est $12$ et celle des $5$ garçons est $16$.

La moyenne de la classe entière est :

<div class="qcm-choix">
<span><strong>A.</strong> $13{,}5$</span>
<span><strong>B.</strong> $14$</span>
<span><strong>C.</strong> $28$</span>
<span><strong>D.</strong> $13$</span>
</div>
---CORR---
On ne peut pas faire la moyenne des deux moyennes : les groupes n'ont pas le même effectif. Il faut reconstituer la somme totale des notes (filles en orange, garçons en vert) et la diviser par l'effectif total :

$$\begin{aligned}
\overline{x} &= \dfrac{\textcolor{#D36740}{15\times 12}+\textcolor{#5E9B4B}{5\times 16}}{\textcolor{#D36740}{15}+\textcolor{#5E9B4B}{5}} \\
&= \dfrac{\textcolor{#D36740}{180}+\textcolor{#5E9B4B}{80}}{20} \\
&= \dfrac{260}{20} \\
&= \textcolor{#4A5D7A}{13}
\end{aligned}$$

La réponse B est le piège : c'est $\dfrac{12+16}{2}$, la moyenne des deux moyennes, qui ne tient pas compte du fait qu'il y a trois fois plus de filles que de garçons.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
