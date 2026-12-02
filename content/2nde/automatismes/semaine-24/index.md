---
title: "Semaine 24 - Parité et nombres premiers"
layout: "automatismes-2nde"
auto_number: 24
weight: 24
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Décomposer $180$ en produit de facteurs premiers.
---CORR---
On divise successivement par les nombres premiers, en commençant par le plus petit. À chaque ligne, on décompose le dernier facteur (en orange) :

$$\begin{aligned}
180 &= 2\times\textcolor{#D36740}{90} \\
&= 2\times 2\times\textcolor{#D36740}{45} \\
&= 2\times 2\times 3\times\textcolor{#D36740}{15} \\
&= 2\times 2\times 3\times 3\times 5 \\
&= \textcolor{#4A5D7A}{2^2\times 3^2\times 5}
\end{aligned}$$

Vérification : $4\times 9\times 5=180$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Démontrer que le carré d'un nombre entier impair est impair.
---CORR---
On traduit l'hypothèse : soit $n$ un entier impair. Il existe alors un entier $k$ tel que

$$n=2k+1$$

On calcule le carré en développant l'identité remarquable. Pour reconnaître un nombre impair, il faut le mettre sous la forme $2\times\text{entier}+1$. On factorise donc les deux premiers termes par $2$ :

$$\begin{aligned}
n^2 &= (2k+1)^2 \\
&= 4k^2+4k+1 \\
&= {\color{#4A5D7A}2\left(2k^2+2k\right)+1}
\end{aligned}$$

Comme $2k^2+2k$ est un entier, $n^2$ est bien impair.

Tout est dans la mise en forme finale : sans elle, on n'a pas démontré la parité.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Le nombre $91$ est-il premier ? Justifier.
---CORR---
Un nombre premier n'a que deux diviseurs : $1$ et lui-même. On teste donc les nombres premiers successifs, en s'arrêtant dès que leur carré dépasse $91$ (car $10^2=100>91$, il suffit de tester jusqu'à $9$).

$91$ n'est pas pair, la somme de ses chiffres est $10$ donc il n'est pas divisible par $3$, il ne se termine ni par $0$ ni par $5$. On teste $7$ :

$$91=7\times 13$$

Le nombre $91$ admet donc d'autres diviseurs que $1$ et lui-même : il ${\color{#4A5D7A}\text{n'est pas premier}}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Dans un repère orthonormé, on donne $A(-1\,;\,3)$ et $B(3\,;\,6)$.

Calculer la distance $AB$.
---CORR---
On applique la formule issue du théorème de Pythagore :

$$\begin{aligned}
AB &= \sqrt{(x_B-x_A)^2+(y_B-y_A)^2} \\
&= \sqrt{(3-(-1))^2+(6-3)^2} \\
&= \sqrt{4^2+3^2} \\
&= \sqrt{16+9} \\
&= \sqrt{25} \\
&= {\color{#4A5D7A}5}
\end{aligned}$$

Les différences sont élevées au carré : leur signe n'a aucune importance.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Parmi les $1\,500$ logements que compte une ville, $20\,\%$ sont des maisons, et $60\,\%$ de celles-ci sont des T2.

Le nombre de maisons T2 est :

<div class="qcm-choix">
<span><strong>A.</strong> $300$</span>
<span><strong>B.</strong> $180$</span>
<span><strong>C.</strong> $120$</span>
<span><strong>D.</strong> $900$</span>
</div>
---CORR---
On prend d'abord $\textcolor{#D36740}{20\,\%}$ des logements (les maisons), puis $\textcolor{#5E9B4B}{60\,\%}$ de ces maisons. Attention : les $60\,\%$ portent sur les **maisons**, pas sur l'ensemble des logements. On enchaîne les deux coefficients dans le même calcul :

$$\begin{aligned}
N &= 1\,500\times\textcolor{#D36740}{0{,}20}\times\textcolor{#5E9B4B}{0{,}60} \\
&= 300\times\textcolor{#5E9B4B}{0{,}60} \\
&= \textcolor{#4A5D7A}{180}
\end{aligned}$$

Il y a $300$ maisons, dont $\textcolor{#4A5D7A}{180}$ sont des T2. La réponse A s'arrête à la première étape.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Lors d'une élection, $\dfrac{1}{4}$ des électeurs ont voté pour A, $30\,\%$ pour B, $\dfrac{1}{5}$ pour C, et le reste pour D.

La proportion d'électeurs ayant voté pour D est :

<div class="qcm-choix">
<span><strong>A.</strong> $15\,\%$</span>
<span><strong>B.</strong> $20\,\%$</span>
<span><strong>C.</strong> $30\,\%$</span>
<span><strong>D.</strong> $25\,\%$</span>
</div>
---CORR---
La somme des quatre proportions vaut $1$, puisque chaque électeur a voté pour exactement un candidat. La part de D est donc ce qui reste quand on retire les parts de A, B et C, converties en écriture décimale (en orange) :

$$\begin{aligned}
p_D &= 1-\left(\textcolor{#D36740}{\dfrac{1}{4}}+\textcolor{#D36740}{30\,\%}+\textcolor{#D36740}{\dfrac{1}{5}}\right) \\
&= 1-\left(\textcolor{#D36740}{0{,}25}+\textcolor{#D36740}{0{,}30}+\textcolor{#D36740}{0{,}20}\right) \\
&= 1-0{,}75 \\
&= 0{,}25 \\
&= \textcolor{#4A5D7A}{25\,\%}
\end{aligned}$$

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Décomposer $252$ en produit de facteurs premiers.
---CORR---
On divise successivement par les nombres premiers, en commençant par le plus petit. À chaque ligne, on décompose le dernier facteur (en orange) :

$$\begin{aligned}
252 &= 2\times\textcolor{#D36740}{126} \\
&= 2\times 2\times\textcolor{#D36740}{63} \\
&= 2\times 2\times 3\times\textcolor{#D36740}{21} \\
&= 2\times 2\times 3\times 3\times 7 \\
&= \textcolor{#4A5D7A}{2^2\times 3^2\times 7}
\end{aligned}$$

Vérification : $4\times 9\times 7=252$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Démontrer que le carré d'un nombre entier pair est pair.
---CORR---
On traduit l'hypothèse : soit $n$ un entier pair. Il existe alors un entier $k$ tel que

$$n=2k$$

On calcule le carré. Pour reconnaître un nombre pair, il faut le mettre sous la forme $2\times\text{entier}$. On factorise donc par $2$ :

$$\begin{aligned}
n^2 &= (2k)^2 \\
&= 4k^2 \\
&= {\color{#4A5D7A}2\left(2k^2\right)}
\end{aligned}$$

Comme $2k^2$ est un entier, $n^2$ est bien pair.

Tout est dans la mise en forme finale : sans elle, on n'a pas démontré la parité.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Le nombre $87$ est-il premier ? Justifier.
---CORR---
Un nombre premier n'a que deux diviseurs : $1$ et lui-même. On teste donc les nombres premiers successifs, en s'arrêtant dès que leur carré dépasse $87$ (car $10^2=100>87$, il suffit de tester jusqu'à $9$).

$87$ n'est pas pair. On calcule la somme de ses chiffres :

$$8+7=15$$

$15$ est divisible par $3$, donc $87$ aussi :

$$87=3\times 29$$

Le nombre $87$ admet donc d'autres diviseurs que $1$ et lui-même : il ${\color{#4A5D7A}\text{n'est pas premier}}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Dans un repère orthonormé, on donne $A(2\,;\,-1)$ et $B(-4\,;\,7)$.

Calculer la distance $AB$.
---CORR---
On applique la formule issue du théorème de Pythagore :

$$\begin{aligned}
AB &= \sqrt{(x_B-x_A)^2+(y_B-y_A)^2} \\
&= \sqrt{(-4-2)^2+(7-(-1))^2} \\
&= \sqrt{(-6)^2+8^2} \\
&= \sqrt{36+64} \\
&= \sqrt{100} \\
&= {\color{#4A5D7A}10}
\end{aligned}$$

Les différences sont élevées au carré : leur signe n'a aucune importance.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Parmi les $2\,500$ logements que compte une ville, $40\,\%$ sont des maisons, et $25\,\%$ de celles-ci sont des T2.

Le nombre de maisons T2 est :

<div class="qcm-choix">
<span><strong>A.</strong> $250$</span>
<span><strong>B.</strong> $1\,000$</span>
<span><strong>C.</strong> $625$</span>
<span><strong>D.</strong> $100$</span>
</div>
---CORR---
On prend d'abord $\textcolor{#D36740}{40\,\%}$ des logements (les maisons), puis $\textcolor{#5E9B4B}{25\,\%}$ de ces maisons. Attention : les $25\,\%$ portent sur les **maisons**, pas sur l'ensemble des logements. On enchaîne les deux coefficients dans le même calcul :

$$\begin{aligned}
N &= 2\,500\times\textcolor{#D36740}{0{,}40}\times\textcolor{#5E9B4B}{0{,}25} \\
&= 1\,000\times\textcolor{#5E9B4B}{0{,}25} \\
&= \textcolor{#4A5D7A}{250}
\end{aligned}$$

Il y a $1\,000$ maisons, dont $\textcolor{#4A5D7A}{250}$ sont des T2. La réponse B s'arrête à la première étape.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Lors d'une élection, $\dfrac{1}{5}$ des électeurs ont voté pour A, $35\,\%$ pour B, $\dfrac{1}{4}$ pour C, et le reste pour D.

La proportion d'électeurs ayant voté pour D est :

<div class="qcm-choix">
<span><strong>A.</strong> $25\,\%$</span>
<span><strong>B.</strong> $15\,\%$</span>
<span><strong>C.</strong> $20\,\%$</span>
<span><strong>D.</strong> $30\,\%$</span>
</div>
---CORR---
La somme des quatre proportions vaut $1$, puisque chaque électeur a voté pour exactement un candidat. La part de D est donc ce qui reste quand on retire les parts de A, B et C, converties en écriture décimale (en orange) :

$$\begin{aligned}
p_D &= 1-\left(\textcolor{#D36740}{\dfrac{1}{5}}+\textcolor{#D36740}{35\,\%}+\textcolor{#D36740}{\dfrac{1}{4}}\right) \\
&= 1-\left(\textcolor{#D36740}{0{,}20}+\textcolor{#D36740}{0{,}35}+\textcolor{#D36740}{0{,}25}\right) \\
&= 1-0{,}80 \\
&= 0{,}20 \\
&= \textcolor{#4A5D7A}{20\,\%}
\end{aligned}$$

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
