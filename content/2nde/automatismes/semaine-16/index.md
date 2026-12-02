---
title: "Semaine 16 - Fonctions affines, puissances et notation scientifique"
layout: "automatismes-2nde"
auto_number: 16
weight: 16
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Écrire sous la forme $2^n$, où $n$ est un entier relatif :

$$A=\dfrac{2^{7}\times 2^{-3}}{2^{-2}}$$
---CORR---
On utilise deux règles : pour un produit de puissances de même base, on additionne les exposants (en orange) ; pour un quotient, on les soustrait (en vert).

$$\begin{aligned}
A &= \dfrac{2^{7}\times 2^{-3}}{2^{-2}} \\
&= \dfrac{2^{\textcolor{#D36740}{7+(-3)}}}{2^{-2}} \\
&= \dfrac{2^{4}}{2^{-2}} \\
&= 2^{\textcolor{#5E9B4B}{4-(-2)}} \\
&= 2^{\textcolor{#5E9B4B}{4+2}} \\
&= \textcolor{#4A5D7A}{2^{6}}
\end{aligned}$$

Attention à la double soustraction : $4-(-2)=4+2$. On peut vérifier : $2^6=64$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Déterminer la fonction affine $f$ telle que $f(2)=1$ et $f(5)=10$.
---CORR---
Une fonction affine s'écrit $f(x)=mx+p$. On calcule d'abord le coefficient directeur :

$$\begin{aligned}
m &= \dfrac{f(5)-f(2)}{5-2} \\
&= \dfrac{10-1}{3} \\
&= \dfrac{9}{3} \\
&= 3
\end{aligned}$$

On a donc $f(x)=3x+p$. Pour trouver $p$, on utilise l'une des deux informations, par exemple $f(2)=1$ :

$$\begin{aligned}
3\times 2+p &= 1 \\
6+p &= 1 \\
p &= -5
\end{aligned}$$

$$f(x)={\color{#4A5D7A}3x-5}$$

Vérification avec l'autre donnée :

$$\begin{aligned}
f(5) &= 3\times 5-5 \\
&= 10
\end{aligned}$$

{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Calculer et donner le résultat en écriture scientifique :

$$B=\dfrac{6\times 10^{5}\times 4\times 10^{-8}}{3\times 10^{-2}}$$
---CORR---
On regroupe les nombres (en orange) et les puissances de dix (en vert), puis on calcule les deux parties dans le même calcul :

$$\begin{aligned}
B &= \textcolor{#D36740}{\dfrac{6\times 4}{3}}\times\textcolor{#5E9B4B}{\dfrac{10^{5}\times 10^{-8}}{10^{-2}}} \\
&= \textcolor{#D36740}{\dfrac{24}{3}}\times\textcolor{#5E9B4B}{\dfrac{10^{5+(-8)}}{10^{-2}}} \\
&= \textcolor{#D36740}{8}\times\textcolor{#5E9B4B}{\dfrac{10^{-3}}{10^{-2}}} \\
&= \textcolor{#D36740}{8}\times\textcolor{#5E9B4B}{10^{-3-(-2)}} \\
&= \textcolor{#4A5D7A}{8\times 10^{-1}}
\end{aligned}$$

Le nombre $8$ vérifie bien $1\leqslant 8<10$ : c'est donc l'écriture scientifique. On peut vérifier : $B=0{,}8$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Dresser le tableau de signes de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=5x-15$.
---CORR---
On cherche la racine :

$$\begin{aligned}
5x-15 &= 0 \\
5x &= 15 \\
x &= \dfrac{15}{5} \\
x &= 3
\end{aligned}$$

Le coefficient directeur $5$ est positif, donc $f$ est croissante : négative avant sa racine, positive après.

{{< tableau >}}
x : -\infty 3 +\infty
f(x) : - 0 +
{{< /tableau >}}

$$\begin{aligned}{\color{#4A5D7A}f(x)<0} &\ {\color{#4A5D7A}\text{sur}\ \left]-\infty\,;\,3\right[} \\ {\color{#4A5D7A}f(x)>0} &\ {\color{#4A5D7A}\text{sur}\ \left]3\,;\,+\infty\right[}\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère le nombre $N=\dfrac{10^{6}}{5^{3}}$. On a :

<div class="qcm-choix">
<span><strong>A.</strong> $N=2^{3}$</span>
<span><strong>B.</strong> $N=20$</span>
<span><strong>C.</strong> $N=\dfrac{1}{10^{3}}$</span>
<span><strong>D.</strong> $N=8\times 10^{3}$</span>
</div>
---CORR---
On décompose $10=\textcolor{#D36740}{2}\times\textcolor{#5E9B4B}{5}$ pour faire apparaître le $\textcolor{#5E9B4B}{5}$ du dénominateur, on simplifie, puis on regroupe $\textcolor{#D36740}{2^3}$ avec $\textcolor{#5E9B4B}{5^3}$ pour reformer une puissance de dix :

$$\begin{aligned}
N &= \dfrac{10^{6}}{5^{3}} \\
&= \dfrac{(\textcolor{#D36740}{2}\times\textcolor{#5E9B4B}{5})^{6}}{\textcolor{#5E9B4B}{5}^{3}} \\
&= \dfrac{\textcolor{#D36740}{2^{6}}\times\textcolor{#5E9B4B}{5^{6}}}{\textcolor{#5E9B4B}{5^{3}}} \\
&= \textcolor{#D36740}{2^{6}}\times\textcolor{#5E9B4B}{5^{6-3}} \\
&= \textcolor{#D36740}{2^{3}}\times\textcolor{#D36740}{2^{3}}\times\textcolor{#5E9B4B}{5^{3}} \\
&= 8\times(\textcolor{#D36740}{2}\times\textcolor{#5E9B4B}{5})^{3} \\
&= \textcolor{#4A5D7A}{8\times 10^{3}}
\end{aligned}$$

On peut vérifier : $\dfrac{1\,000\,000}{125}=8\,000$.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Un article coûte $40$ €. Son prix augmente de $15\,\%$.

Son nouveau prix, en euros, est :

<div class="qcm-choix">
<span><strong>A.</strong> $6$</span>
<span><strong>B.</strong> $55$</span>
<span><strong>C.</strong> $46$</span>
<span><strong>D.</strong> $41{,}5$</span>
</div>
---CORR---
Augmenter de $15\,\%$ revient à multiplier par $1+0{,}15=1{,}15$ :

$$40\times 1{,}15={\color{#4A5D7A}46}$$

La réponse A donne la hausse seule ($15\,\%$ de $40$), sans l'ajouter au prix de départ, et la réponse B ajoute $15$ € au lieu de $15\,\%$.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Écrire sous la forme $3^n$, où $n$ est un entier relatif :

$$A=\dfrac{3^{8}\times 3^{-5}}{3^{-1}}$$
---CORR---
On utilise deux règles : pour un produit de puissances de même base, on additionne les exposants (en orange) ; pour un quotient, on les soustrait (en vert).

$$\begin{aligned}
A &= \dfrac{3^{8}\times 3^{-5}}{3^{-1}} \\
&= \dfrac{3^{\textcolor{#D36740}{8+(-5)}}}{3^{-1}} \\
&= \dfrac{3^{3}}{3^{-1}} \\
&= 3^{\textcolor{#5E9B4B}{3-(-1)}} \\
&= 3^{\textcolor{#5E9B4B}{3+1}} \\
&= \textcolor{#4A5D7A}{3^{4}}
\end{aligned}$$

Attention à la double soustraction : $3-(-1)=3+1$. On peut vérifier : $3^4=81$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Déterminer la fonction affine $f$ telle que $f(1)=-1$ et $f(5)=7$.
---CORR---
Une fonction affine s'écrit $f(x)=mx+p$. On calcule d'abord le coefficient directeur :

$$\begin{aligned}
m &= \dfrac{f(5)-f(1)}{5-1} \\
&= \dfrac{7-(-1)}{4} \\
&= \dfrac{8}{4} \\
&= 2
\end{aligned}$$

On a donc $f(x)=2x+p$. Pour trouver $p$, on utilise l'une des deux informations, par exemple $f(1)=-1$ :

$$\begin{aligned}
2\times 1+p &= -1 \\
2+p &= -1 \\
p &= -3
\end{aligned}$$

$$f(x)={\color{#4A5D7A}2x-3}$$

Vérification avec l'autre donnée :

$$\begin{aligned}
f(5) &= 2\times 5-3 \\
&= 7
\end{aligned}$$

{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Calculer et donner le résultat en écriture scientifique :

$$B=\dfrac{8\times 10^{7}\times 3\times 10^{-9}}{4\times 10^{-3}}$$
---CORR---
On regroupe les nombres (en orange) et les puissances de dix (en vert), puis on calcule les deux parties dans le même calcul :

$$\begin{aligned}
B &= \textcolor{#D36740}{\dfrac{8\times 3}{4}}\times\textcolor{#5E9B4B}{\dfrac{10^{7}\times 10^{-9}}{10^{-3}}} \\
&= \textcolor{#D36740}{\dfrac{24}{4}}\times\textcolor{#5E9B4B}{\dfrac{10^{7+(-9)}}{10^{-3}}} \\
&= \textcolor{#D36740}{6}\times\textcolor{#5E9B4B}{\dfrac{10^{-2}}{10^{-3}}} \\
&= \textcolor{#D36740}{6}\times\textcolor{#5E9B4B}{10^{-2-(-3)}} \\
&= \textcolor{#4A5D7A}{6\times 10^{1}}
\end{aligned}$$

Le nombre $6$ vérifie bien $1\leqslant 6<10$ : c'est donc l'écriture scientifique. On peut vérifier : $B=60$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Dresser le tableau de signes de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=6x-24$.
---CORR---
On cherche la racine :

$$\begin{aligned}
6x-24 &= 0 \\
6x &= 24 \\
x &= \dfrac{24}{6} \\
x &= 4
\end{aligned}$$

Le coefficient directeur $6$ est positif, donc $f$ est croissante : négative avant sa racine, positive après.

{{< tableau >}}
x : -\infty 4 +\infty
f(x) : - 0 +
{{< /tableau >}}

$$\begin{aligned}{\color{#4A5D7A}f(x)<0} &\ {\color{#4A5D7A}\text{sur}\ \left]-\infty\,;\,4\right[} \\ {\color{#4A5D7A}f(x)>0} &\ {\color{#4A5D7A}\text{sur}\ \left]4\,;\,+\infty\right[}\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère le nombre $N=\dfrac{10^{5}}{2^{3}}$. On a :

<div class="qcm-choix">
<span><strong>A.</strong> $N=5^{3}$</span>
<span><strong>B.</strong> $N=1{,}25\times 10^{4}$</span>
<span><strong>C.</strong> $N=12{,}5$</span>
<span><strong>D.</strong> $N=\dfrac{1}{2^{2}}$</span>
</div>
---CORR---
On décompose $10=\textcolor{#D36740}{2}\times\textcolor{#5E9B4B}{5}$ pour faire apparaître le $\textcolor{#D36740}{2}$ du dénominateur, on simplifie, puis on écrit le résultat en écriture scientifique :

$$\begin{aligned}
N &= \dfrac{10^{5}}{2^{3}} \\
&= \dfrac{(\textcolor{#D36740}{2}\times\textcolor{#5E9B4B}{5})^{5}}{\textcolor{#D36740}{2}^{3}} \\
&= \dfrac{\textcolor{#D36740}{2^{5}}\times\textcolor{#5E9B4B}{5^{5}}}{\textcolor{#D36740}{2^{3}}} \\
&= \textcolor{#D36740}{2^{5-3}}\times\textcolor{#5E9B4B}{5^{5}} \\
&= 4\times 3\,125 \\
&= 12\,500 \\
&= \textcolor{#4A5D7A}{1{,}25\times 10^{4}}
\end{aligned}$$

La réponse C est le résultat divisé par mille : l'ordre de grandeur ne colle pas.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Un article coûte $60$ €. Son prix augmente de $25\,\%$.

Son nouveau prix, en euros, est :

<div class="qcm-choix">
<span><strong>A.</strong> $75$</span>
<span><strong>B.</strong> $85$</span>
<span><strong>C.</strong> $15$</span>
<span><strong>D.</strong> $62{,}5$</span>
</div>
---CORR---
Augmenter de $25\,\%$ revient à multiplier par $1+0{,}25=1{,}25$ :

$$60\times 1{,}25={\color{#4A5D7A}75}$$

La réponse C donne la hausse seule ($25\,\%$ de $60$), sans l'ajouter au prix de départ, et la réponse B ajoute $25$ € au lieu de $25\,\%$.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
