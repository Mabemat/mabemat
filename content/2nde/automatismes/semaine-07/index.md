---
title: "Semaine 7 - Équations et équations produits"
layout: "automatismes-2nde"
auto_number: 7
weight: 7
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$(3x-6)(2x+5)=0$$
---CORR---
Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul :

$$\begin{alignedat}{2}
3x-6 &= 0 &\qquad\text{ou}\qquad 2x+5 &= 0 \\
3x &= 6 & 2x &= -5 \\
x &= \dfrac{6}{3} & x &= -\dfrac{5}{2} \\
x &= 2 & &
\end{alignedat}$$

$$S={\color{#4A5D7A}\left\lbrace -\dfrac{5}{2}\,;\,2\right\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$3(x-2)=5x+4$$
---CORR---
On développe d'abord le membre de gauche. On regroupe les termes en $x$ à gauche, en retranchant $5x$ à chaque membre. On ajoute $6$ à chaque membre. On divise chaque membre par $-2$ :

$$\begin{aligned}
3x-6 &= 5x+4 \\
3x-5x-6 &= 4 \\
-2x-6 &= 4 \\
-2x &= 10 \\
x &= \dfrac{10}{-2} \\
x &= {\color{#4A5D7A}-5}
\end{aligned}$$

Vérification : $3\times(-5-2)=-21$ et $5\times(-5)+4=-21$. L'ensemble des solutions est $S=\lbrace -5\rbrace$.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Un rectangle a une longueur de $x+5$ centimètres et une largeur de $x$ centimètres. Son périmètre vaut $46$ centimètres.

Déterminer $x$, puis les dimensions du rectangle.
---CORR---
Le périmètre d'un rectangle est le double de la somme de la longueur et de la largeur. On réduit à l'intérieur de la parenthèse, puis on développe. On retranche $10$ puis on divise par $4$ :

$$\begin{aligned}
2\bigl((x+5)+x\bigr) &= 46 \\
2(2x+5) &= 46 \\
4x+10 &= 46 \\
4x &= 36 \\
x &= \dfrac{36}{4} \\
x &= {\color{#4A5D7A}9}
\end{aligned}$$

Le rectangle mesure donc ${\color{#4A5D7A}14}$ cm de longueur et ${\color{#4A5D7A}9}$ cm de largeur.

Vérification :

$$\begin{aligned}
2\times(14+9) &= 2\times 23 \\
&= 46\ \text{cm}
\end{aligned}$$

{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Développer et réduire :

$$A=(2x-3)^2-(x+1)(x-1)$$
---CORR---
On reconnaît deux identités remarquables, que l'on applique directement dans le même calcul : $(a-b)^2=a^2-2ab+b^2$ pour $\textcolor{#D36740}{(2x-3)^2}$ avec $a=2x$, $b=3$, et $(a+b)(a-b)=a^2-b^2$ pour $\textcolor{#5E9B4B}{(x+1)(x-1)}$ avec $a=x$, $b=1$ :

$$\begin{aligned}
A &= \textcolor{#D36740}{(2x-3)^2}-\textcolor{#5E9B4B}{(x+1)(x-1)} \\
&= \textcolor{#D36740}{\left[(2x)^2-2\times 2x\times 3+3^2\right]}-\textcolor{#5E9B4B}{\left[x^2-1^2\right]} \\
&= \textcolor{#D36740}{\left(4x^2-12x+9\right)}-\textcolor{#5E9B4B}{\left(x^2-1\right)} \\
&= 4x^2-12x+9-x^2+1 \\
&= \textcolor{#4A5D7A}{3x^2-12x+10}
\end{aligned}$$

Attention au signe $-$ devant la deuxième parenthèse : il change le signe de chacun de ses termes.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le produit des solutions de l'équation $(2x+6)(2x+10)=0$ est égal à :

<div class="qcm-choix">
<span><strong>A.</strong> $15$</span>
<span><strong>B.</strong> $0$</span>
<span><strong>C.</strong> $-15$</span>
<span><strong>D.</strong> $8$</span>
</div>
---CORR---
On résout d'abord l'équation. Un produit est nul si et seulement si l'un de ses facteurs est nul :

$$\begin{alignedat}{2}
2x+6 &= 0 &\qquad\text{ou}\qquad 2x+10 &= 0 \\
2x &= -6 & 2x &= -10 \\
x &= \dfrac{-6}{2} & x &= \dfrac{-10}{2} \\
x &= -3 & x &= -5
\end{alignedat}$$

Les deux solutions sont $-3$ et $-5$. On calcule ensuite leur **produit** :

$$(-3)\times(-5)={\color{#4A5D7A}15}$$

Le produit de deux nombres négatifs est positif. La réponse B est le piège classique : c'est le produit des facteurs qui est nul, pas celui des solutions.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
L'étendue de la série $7\,;\,9\,;\,9\,;\,12\,;\,13$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $9$</span>
<span><strong>B.</strong> $6$</span>
<span><strong>C.</strong> $10$</span>
<span><strong>D.</strong> $13$</span>
</div>
---CORR---
L'étendue est l'écart entre la plus grande et la plus petite valeur de la série.

$$13-7={\color{#4A5D7A}6}$$

La réponse A est la médiane, la réponse C la moyenne : trois indicateurs différents à ne pas confondre.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$(5x+10)(3x-9)=0$$
---CORR---
Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul :

$$\begin{alignedat}{2}
5x+10 &= 0 &\qquad\text{ou}\qquad 3x-9 &= 0 \\
5x &= -10 & 3x &= 9 \\
x &= \dfrac{-10}{5} & x &= \dfrac{9}{3} \\
x &= -2 & x &= 3
\end{alignedat}$$

$$S={\color{#4A5D7A}\lbrace -2\,;\,3\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$4(x+3)=7x-6$$
---CORR---
On développe d'abord le membre de gauche. On regroupe les termes en $x$ à gauche, en retranchant $7x$ à chaque membre. On retranche $12$ à chaque membre. On divise chaque membre par $-3$ :

$$\begin{aligned}
4x+12 &= 7x-6 \\
4x-7x+12 &= -6 \\
-3x+12 &= -6 \\
-3x &= -18 \\
x &= \dfrac{-18}{-3} \\
x &= {\color{#4A5D7A}6}
\end{aligned}$$

Vérification : $4\times(6+3)=36$ et $7\times 6-6=36$. L'ensemble des solutions est $S=\lbrace 6\rbrace$.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Un rectangle a une longueur de $x+7$ centimètres et une largeur de $x$ centimètres. Son périmètre vaut $58$ centimètres.

Déterminer $x$, puis les dimensions du rectangle.
---CORR---
Le périmètre d'un rectangle est le double de la somme de la longueur et de la largeur. On réduit à l'intérieur de la parenthèse, puis on développe. On retranche $14$ puis on divise par $4$ :

$$\begin{aligned}
2\bigl((x+7)+x\bigr) &= 58 \\
2(2x+7) &= 58 \\
4x+14 &= 58 \\
4x &= 44 \\
x &= \dfrac{44}{4} \\
x &= {\color{#4A5D7A}11}
\end{aligned}$$

Le rectangle mesure donc ${\color{#4A5D7A}18}$ cm de longueur et ${\color{#4A5D7A}11}$ cm de largeur.

Vérification :

$$\begin{aligned}
2\times(18+11) &= 2\times 29 \\
&= 58\ \text{cm}
\end{aligned}$$

{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Développer et réduire :

$$A=(3x+2)^2-(x+4)(x-4)$$
---CORR---
On reconnaît deux identités remarquables, que l'on applique directement dans le même calcul : $(a+b)^2=a^2+2ab+b^2$ pour $\textcolor{#D36740}{(3x+2)^2}$ avec $a=3x$, $b=2$, et $(a+b)(a-b)=a^2-b^2$ pour $\textcolor{#5E9B4B}{(x+4)(x-4)}$ avec $a=x$, $b=4$ :

$$\begin{aligned}
A &= \textcolor{#D36740}{(3x+2)^2}-\textcolor{#5E9B4B}{(x+4)(x-4)} \\
&= \textcolor{#D36740}{\left[(3x)^2+2\times 3x\times 2+2^2\right]}-\textcolor{#5E9B4B}{\left[x^2-4^2\right]} \\
&= \textcolor{#D36740}{\left(9x^2+12x+4\right)}-\textcolor{#5E9B4B}{\left(x^2-16\right)} \\
&= 9x^2+12x+4-x^2+16 \\
&= \textcolor{#4A5D7A}{8x^2+12x+20}
\end{aligned}$$

Attention au signe $-$ devant la deuxième parenthèse : il change le signe de chacun de ses termes.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le produit des solutions de l'équation $(3x-9)(3x+15)=0$ est égal à :

<div class="qcm-choix">
<span><strong>A.</strong> $15$</span>
<span><strong>B.</strong> $-2$</span>
<span><strong>C.</strong> $0$</span>
<span><strong>D.</strong> $-15$</span>
</div>
---CORR---
On résout d'abord l'équation. Un produit est nul si et seulement si l'un de ses facteurs est nul :

$$\begin{alignedat}{2}
3x-9 &= 0 &\qquad\text{ou}\qquad 3x+15 &= 0 \\
3x &= 9 & 3x &= -15 \\
x &= \dfrac{9}{3} & x &= \dfrac{-15}{3} \\
x &= 3 & x &= -5
\end{alignedat}$$

Les deux solutions sont $3$ et $-5$. On calcule ensuite leur **produit** :

$$3\times(-5)={\color{#4A5D7A}-15}$$

La réponse C est le piège classique : c'est le produit des facteurs qui est nul, pas celui des solutions.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
L'étendue de la série $4\,;\,6\,;\,8\,;\,8\,;\,19$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $8$</span>
<span><strong>B.</strong> $9$</span>
<span><strong>C.</strong> $15$</span>
<span><strong>D.</strong> $19$</span>
</div>
---CORR---
L'étendue est l'écart entre la plus grande et la plus petite valeur de la série.

$$19-4={\color{#4A5D7A}15}$$

La réponse A est la médiane, la réponse B la moyenne : trois indicateurs différents à ne pas confondre.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
