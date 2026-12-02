---
title: "Semaine 15 — Fonctions, variations et statistiques"
layout: "automatismes-1re"
level: "1re"
auto_number: 15
weight: 15
---

<div class="auto1-open" data-mode="seance">

{{< auto1-exo numero="01" >}}
Voici la représentation graphique d'une fonction $f$ définie sur $[-3\ ;\ 6]$.

<img src="graphe_f04_3.svg" alt="Graphique" style="display:block;margin:1rem auto;max-width:360px">

Quel est le minimum de $f$ sur $[-3\ ;\ 6]$ ?
---CORR---
Le minimum de $f$ est l'ordonnée du point le plus bas de la courbe.
<img src="corrige-q01.svg" alt="Point le plus bas de la courbe" style="display:block;margin:1rem auto;width:100%;max-width:404px">

Le point le plus bas de la courbe a pour ordonnée $-4$.

Le minimum de $f$ est donc $\boldsymbol{-4}$.
{{< /auto1-exo >}}

{{< auto1-exo numero="02" >}}
Ranger dans l'ordre croissant les trois nombres suivants :

$$A=0{,}375\qquad B=\dfrac{38}{100}\qquad C=\dfrac{7}{20}$$
---CORR---
Pour comparer ces trois nombres, on les écrit sous forme décimale :
$A = 0,375$<br>

$$\begin{aligned}
B &= \dfrac{38}{100} \\
&= 0,38
\end{aligned}$$

$$\begin{aligned}
C &= \dfrac{7}{20} \\
&= \dfrac{7 \times 5}{20\times 5} \\
&= \dfrac{35}{100} \\
&= 0,35
\end{aligned}$$

On a donc : $0,35 < 0,375 < 0,38$.
Finalement : $\boldsymbol{C < A < B}$.
{{< /auto1-exo >}}

{{< auto1-exo numero="03" >}}
Simplifier $3a\times 1-a$.
---CORR---
Tout nombre multiplié par $1$ est égal à lui-même : $3a\times 1=3a$.

$$\begin{aligned}
3a\times 1-a &= 3a-a \\
&= \boldsymbol{2a}
\end{aligned}$$

{{< /auto1-exo >}}

{{< auto1-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'inéquation $-3(x+7)(x-2)>0$.
---CORR---
$(x+7)(x-2)$ est un produit de deux fonctions affines.

L'équation $x+7=0$ a pour solution $x=-7$.

L'équation $x-2=0$ a pour solution $x=2$.

Le tableau de signe du produit $-3(x+7)(x-2)$ est :

{{< tableau >}}
x : -\infty -7 2 +\infty
-3 : - | - | -
x+7 : - 0 + | +
x-2 : - | - 0 +
-3(x+7)(x-2) : - 0 + 0 -
{{< /tableau >}}

On en déduit que l'ensemble des solutions est $\boldsymbol{]-7\ ;\ 2[}.$
{{< /auto1-exo >}}

{{< auto1-exo numero="05" >}}
Soit $h$ la fonction définie par $h(x)=-6x+3$.

Calculer $h(-3)+h(1)$.
---CORR---
On calcule les deux images dans le même calcul, $h(-3)$ en orange et $h(1)$ en vert :

$$\begin{aligned}
h(-3)+h(1) &= \textcolor{#D36740}{\bigl(-6\times(-3)+3\bigr)}+\textcolor{#5E9B4B}{\bigl(-6\times 1+3\bigr)} \\
&= \textcolor{#D36740}{(18+3)}+\textcolor{#5E9B4B}{(-6+3)} \\
&= \textcolor{#D36740}{21}+(\textcolor{#5E9B4B}{-3}) \\
&= \boldsymbol{18}
\end{aligned}$$
{{< /auto1-exo >}}

{{< auto1-exo numero="06" >}}
Donner le premier quartile de la série statistique suivante :

$$5\ ;\ 17\ ;\ 14\ ;\ 6\ ;\ 20\ ;\ 23\ ;\ 8\ ;\ 16\ ;\ 15$$
---CORR---
La série triée par ordre croissant est : $5$ ; $6$ ; $8$ ; $14$ ; $15$ ; $16$ ; $17$ ; $20$ ; $23$. <br>
<img src="corrige-q05-devoir.svg" alt="Courbe au-dessus de l'axe sur [3,3 ; 5,9]" style="display:block;margin:1rem auto;width:100%;max-width:404px">
La série contient $9$ valeurs. <br>

Pour trouver le rang de $Q_1$, on calcule le quart de 9 qui vaut
$\dfrac{9}{4}=2{,}25$ <br>
On arrondit à l'entier supérieur qui vaut $3$. <br>
Le premier quartile est donc la valeur de rang $3$ de la série classée : $Q_1=8$.
{{< /auto1-exo >}}

</div>

<div class="auto1-open" data-mode="devoir">

{{< qcm correct="3" type="auto" >}}
---Q---
Voici la représentation graphique d'une fonction $f$ définie sur $[-3\ ;\ 6]$.

<img src="graphe_f04_3_devoir.svg" alt="Graphe" style="display:block;margin:1rem auto;max-width:360px">

Une seule affirmation est correcte :

- Le maximum de $f$ est $6$.
- $f(-0{,}2) \times f(-1{,}3) < 0$
- L'inéquation $f(x) \leqslant 0$ a pour ensemble de solutions $[-3\ ;\ -2[\cup]-2\ ;\ 2]$.
- $f$ est positive sur $[3{,}3\ ;\ 5{,}9]$

---CORR---
$\bullet$ $f$ est positive sur $[3{,}3\,;\,5{,}9]$<br>
Cette affirmation est correcte : <br>
$f$ est positive sur $[3{,}3\,;\,5{,}9]$ car la courbe se situe au-dessus de l'axe des abscisses sur cet intervalle.<br>
$\bullet$ L'inéquation $f(x) \leqslant 0$ a pour ensemble de solutions $[-3\,;\,-2[\cup]-2\,;\,2]$.<br>
Cette affirmation est fausse : <br>
Les solutions de l'inéquation $f(x) \leqslant 0$ sont les abscisses des points de la courbe situés en dessous ou sur l'axe des abscissses.<br>
$\bullet$ Le maximum de $f$ est $6$.<br>
Cette affirmation est fausse : <br>
Le point le plus haut de la courbe a pour ordonnée $3$. C'est le maximum de $f$.<br>
$\bullet$ $f(-0{,}2) \times f(-1{,}3) < 0$<br>
Cette affirmation est fausse : <br>
$f(-0{,}2) <0$ et  $f(-1{,}3) < 0$, donc le produit est positif.

La bonne réponse est la réponse <span class="rep">D</span>.
{{< /qcm >}}

{{< auto1-exo numero="02" >}}
Ranger dans l'ordre croissant les trois nombres suivants :

$$A=\dfrac{6}{10}\qquad B=\dfrac{31}{50}\qquad C=0{,}59$$
---CORR---
Pour comparer ces trois nombres, on les écrit sous forme décimale :<br>

$$\begin{aligned}
A &= \dfrac{6}{10} \\
&= 0,6
\end{aligned}$$

$$\begin{aligned}
B &= \dfrac{31}{50} \\
&= \dfrac{31 \times 2}{50\times 2} \\
&= \dfrac{62}{100} \\
&= 0,62
\end{aligned}$$

$C = 0,59$

On a donc : $0,59 < 0,6 < 0,62$.<br>
Finalement : $\boldsymbol{C < A < B}$.
{{< /auto1-exo >}}

{{< auto1-exo numero="03" >}}
Simplifier $0\times a$.
---CORR---
Tout nombre multiplié par $0$ est égal à $0$.<br>
$0 \times a = \boldsymbol{0}$
{{< /auto1-exo >}}

{{< auto1-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'inéquation $9(x-6)(x+9)<0$.
---CORR---
$(x-6)(x+9)$ est un produit de deux fonctions affines.<br>
L'équation $x-6=0$ a pour solution $x=6$.<br>
L'équation $x+9=0$ a pour solution $x=-9$.<br>
Le tableau de signe du produit  $9(x-6)(x+9)$ est : <br>

{{< tableau >}}
x : -\infty -9 6 +\infty
9 : + | + | +
x+9 : - 0 + | +
x-6 : - | - 0 +
9(x-6)(x+9) : + 0 - 0 +
{{< /tableau >}}

On en déduit que l'ensemble des solutions est $\boldsymbol{]-9\,;\,6[}.$
{{< /auto1-exo >}}

{{< auto1-exo numero="05" >}}
Soit $k$ la fonction définie par $k(x)=6x-5$.

Calculer $k(0)+k(3)$.
---CORR---
On calcule les deux images dans le même calcul, $k(0)$ en orange et $k(3)$ en vert :

$$\begin{aligned}
k(0)+k(3) &= \textcolor{#D36740}{\bigl(6\times 0-5\bigr)}+\textcolor{#5E9B4B}{\bigl(6\times 3-5\bigr)} \\
&= \textcolor{#D36740}{(0-5)}+\textcolor{#5E9B4B}{(18-5)} \\
&= \textcolor{#D36740}{-5}+\textcolor{#5E9B4B}{13} \\
&= \boldsymbol{8}
\end{aligned}$$
{{< /auto1-exo >}}

{{< auto1-exo numero="06" >}}
Donner le premier quartile de la série statistique suivante :

$$28\ ;\ 9\ ;\ 20\ ;\ 12\ ;\ 13$$
---CORR---
La série triée par ordre croissant est : $9$  ;  $12$  ;  $13$  ;  $20$  ;  $28$.<br>
La série contient $5$ valeurs.<br>
Pour trouver le rang de $Q_1$, on calcule le quart de 5 qui vaut
$\dfrac{5}{4}=1{,}25$<br>
On arrondit à l'entier supérieur qui vaut $2$.<br>
Le premier quartile est donc la valeur de rang $2$ de la série classée : $Q_1=12$.
{{< /auto1-exo >}}

</div>
