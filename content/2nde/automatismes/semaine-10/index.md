---
title: "Semaine 10 - Produit d'un vecteur par un réel et notion de fonction"
layout: "automatismes-2nde"
auto_number: 10
weight: 10
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Soit $\overrightarrow{u}$ un vecteur du plan. Simplifier :

$$4\overrightarrow{u}-7\overrightarrow{u}+2\overrightarrow{u}$$
---CORR---
Tous les termes sont des multiples du même vecteur $\overrightarrow{u}$ : on additionne les coefficients, exactement comme avec des termes en $x$.

$$\begin{aligned}4\overrightarrow{u}-7\overrightarrow{u}+2\overrightarrow{u} &= (4-7+2)\,\overrightarrow{u} \\ &= (-1)\,\overrightarrow{u} \\ &= {\color{#4A5D7A}-\overrightarrow{u}}\end{aligned}$$

Le vecteur obtenu a la même direction et la même longueur que $\overrightarrow{u}$, mais le sens opposé.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2-3x$.

Calculer $f(-2)$ et $f(0)$.
---CORR---
On remplace $x$ par $-2$, en mettant la valeur entre parenthèses :

$$\begin{aligned}
f(-2) &= (-2)^2-3\times(-2) \\
&= 4+6 \\
&= {\color{#4A5D7A}10}
\end{aligned}$$

Attention au double signe : $-3\times(-2)=+6$.

Puis on remplace $x$ par $0$ :

$$\begin{aligned}
f(0) &= 0^2-3\times 0 \\
&= {\color{#4A5D7A}0}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Soient $\overrightarrow{u}$ et $\overrightarrow{v}$ deux vecteurs du plan. Simplifier :

$$3\left(\overrightarrow{u}+2\overrightarrow{v}\right)-2\left(\overrightarrow{u}+3\overrightarrow{v}\right)$$
---CORR---
On distribue chaque coefficient sur la parenthèse qu'il précède, exactement comme avec des nombres, puis on regroupe les $\textcolor{#D36740}{\overrightarrow{u}}$ entre eux et les $\textcolor{#5E9B4B}{\overrightarrow{v}}$ entre eux :

$$\begin{aligned}
3\left(\overrightarrow{u}+2\overrightarrow{v}\right)-2\left(\overrightarrow{u}+3\overrightarrow{v}\right) &= \textcolor{#D36740}{3\overrightarrow{u}}+\textcolor{#5E9B4B}{6\overrightarrow{v}}\textcolor{#D36740}{-2\overrightarrow{u}}\textcolor{#5E9B4B}{-6\overrightarrow{v}} \\
&= \textcolor{#D36740}{3\overrightarrow{u}-2\overrightarrow{u}}+\textcolor{#5E9B4B}{6\overrightarrow{v}-6\overrightarrow{v}} \\
&= \textcolor{#4A5D7A}{\overrightarrow{u}}
\end{aligned}$$

Attention au signe : le $-2$ multiplie aussi le $3\overrightarrow{v}$, ce qui donne bien $-6\overrightarrow{v}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$\dfrac{3x-12}{x+5}=0$$
---CORR---
On cherche d'abord la valeur interdite, celle qui annule le dénominateur :

$$\begin{aligned}
x+5 &= 0 \\
x &= -5
\end{aligned}$$

L'équation n'a de sens que pour $x\neq -5$.

Un quotient est nul si et seulement si son numérateur est nul :

$$\begin{aligned}
3x-12 &= 0 \\
3x &= 12 \\
x &= \dfrac{12}{3} \\
x &= 4
\end{aligned}$$

Comme $4\neq -5$, cette solution est acceptable.

$$S={\color{#4A5D7A}\lbrace 4\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère la fonction $f$ définie par $f(x)=3x^2+2x-1$.

L'image de $-2$ par la fonction $f$ est égale à :

<div class="qcm-choix">
<span><strong>A.</strong> $-17$</span>
<span><strong>B.</strong> $15$</span>
<span><strong>C.</strong> $7$</span>
<span><strong>D.</strong> $-1$</span>
</div>
---CORR---
On remplace $x$ par $-2$, en mettant la valeur entre parenthèses. On calcule d'abord la puissance, puis les produits :

$$\begin{aligned}
f(-2) &= 3\times(-2)^2+2\times(-2)-1 \\
&= 3\times 4-4-1 \\
&= 12-4-1 \\
&= {\color{#4A5D7A}7}
\end{aligned}$$

La réponse A vient de l'erreur classique $(-2)^2=-4$ : le carré d'un nombre négatif est positif.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Parmi les nombres suivants, lequel est le plus grand ?

<div class="qcm-choix">
<span><strong>A.</strong> $20\,\%$ de $110$</span>
<span><strong>B.</strong> $25\,\%$ de $72$</span>
<span><strong>C.</strong> $5\,\%$ de $390$</span>
<span><strong>D.</strong> $10\,\%$ de $190$</span>
</div>
---CORR---
On calcule les quatre valeurs. Prendre $10\,\%$ c'est diviser par $10$, prendre $25\,\%$ c'est diviser par $4$, prendre $5\,\%$ c'est prendre la moitié de $10\,\%$, prendre $20\,\%$ c'est diviser par $5$.

$$10\,\%\text{ de }190=19 \qquad 25\,\%\text{ de }72=18$$

$$\begin{aligned}
5\,\%\text{ de }390 &= 19{,}5 \\
20\,\%\text{ de }110 &= {\color{#4A5D7A}22}
\end{aligned}$$

Le plus grand est donc $20\,\%$ de $110$. Un petit pourcentage d'un grand nombre n'est pas forcément grand : il faut comparer les résultats, pas les pourcentages.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Soit $\overrightarrow{u}$ un vecteur du plan. Simplifier :

$$6\overrightarrow{u}-2\overrightarrow{u}-7\overrightarrow{u}$$
---CORR---
Tous les termes sont des multiples du même vecteur $\overrightarrow{u}$ : on additionne les coefficients, exactement comme avec des termes en $x$.

$$\begin{aligned}
6\overrightarrow{u}-2\overrightarrow{u}-7\overrightarrow{u} &= (6-2-7)\,\overrightarrow{u} \\
&= {\color{#4A5D7A}-3\overrightarrow{u}}
\end{aligned}$$

Le vecteur obtenu a la même direction que $\overrightarrow{u}$, le sens opposé, et une longueur trois fois plus grande.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2-5x$.

Calculer $f(-3)$ et $f(0)$.
---CORR---
On remplace $x$ par $-3$, en mettant la valeur entre parenthèses :

$$\begin{aligned}
f(-3) &= (-3)^2-5\times(-3) \\
&= 9+15 \\
&= {\color{#4A5D7A}24}
\end{aligned}$$

Attention au double signe : $-5\times(-3)=+15$.

Puis on remplace $x$ par $0$ :

$$\begin{aligned}
f(0) &= 0^2-5\times 0 \\
&= {\color{#4A5D7A}0}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Soient $\overrightarrow{u}$ et $\overrightarrow{v}$ deux vecteurs du plan. Simplifier :

$$5\left(\overrightarrow{u}-\overrightarrow{v}\right)-3\left(\overrightarrow{u}-2\overrightarrow{v}\right)$$
---CORR---
On distribue chaque coefficient sur la parenthèse qu'il précède, exactement comme avec des nombres, puis on regroupe les $\textcolor{#D36740}{\overrightarrow{u}}$ entre eux et les $\textcolor{#5E9B4B}{\overrightarrow{v}}$ entre eux :

$$\begin{aligned}
5\left(\overrightarrow{u}-\overrightarrow{v}\right)-3\left(\overrightarrow{u}-2\overrightarrow{v}\right) &= \textcolor{#D36740}{5\overrightarrow{u}}\textcolor{#5E9B4B}{-5\overrightarrow{v}}\textcolor{#D36740}{-3\overrightarrow{u}}\textcolor{#5E9B4B}{+6\overrightarrow{v}} \\
&= \textcolor{#D36740}{5\overrightarrow{u}-3\overrightarrow{u}}\textcolor{#5E9B4B}{-5\overrightarrow{v}+6\overrightarrow{v}} \\
&= \textcolor{#4A5D7A}{2\overrightarrow{u}+\overrightarrow{v}}
\end{aligned}$$

Attention au signe : $-3\times\left(-2\overrightarrow{v}\right)=+6\overrightarrow{v}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$\dfrac{5x-15}{x-2}=0$$
---CORR---
On cherche d'abord la valeur interdite, celle qui annule le dénominateur :

$$\begin{aligned}
x-2 &= 0 \\
x &= 2
\end{aligned}$$

L'équation n'a de sens que pour $x\neq 2$.

Un quotient est nul si et seulement si son numérateur est nul :

$$\begin{aligned}
5x-15 &= 0 \\
5x &= 15 \\
x &= \dfrac{15}{5} \\
x &= 3
\end{aligned}$$

Comme $3\neq 2$, cette solution est acceptable.

$$S={\color{#4A5D7A}\lbrace 3\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère la fonction $f$ définie par $f(x)=2x^2-3x+1$.

L'image de $-2$ par la fonction $f$ est égale à :

<div class="qcm-choix">
<span><strong>A.</strong> $3$</span>
<span><strong>B.</strong> $15$</span>
<span><strong>C.</strong> $-1$</span>
<span><strong>D.</strong> $11$</span>
</div>
---CORR---
On remplace $x$ par $-2$, en mettant la valeur entre parenthèses. On calcule d'abord la puissance, puis les produits :

$$\begin{aligned}
f(-2) &= 2\times(-2)^2-3\times(-2)+1 \\
&= 2\times 4+6+1 \\
&= 8+6+1 \\
&= {\color{#4A5D7A}15}
\end{aligned}$$

La réponse C vient de l'erreur classique $(-2)^2=-4$ : le carré d'un nombre négatif est positif.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Parmi les nombres suivants, lequel est le plus grand ?

<div class="qcm-choix">
<span><strong>A.</strong> $5\,\%$ de $500$</span>
<span><strong>B.</strong> $25\,\%$ de $84$</span>
<span><strong>C.</strong> $10\,\%$ de $240$</span>
<span><strong>D.</strong> $20\,\%$ de $130$</span>
</div>
---CORR---
On calcule les quatre valeurs. Prendre $5\,\%$ c'est diviser par $20$, prendre $20\,\%$ c'est diviser par $5$, prendre $10\,\%$ c'est diviser par $10$, prendre $25\,\%$ c'est diviser par $4$.

$$5\,\%\text{ de }500=25 \qquad 20\,\%\text{ de }130={\color{#4A5D7A}26}$$

$$10\,\%\text{ de }240=24 \qquad 25\,\%\text{ de }84=21$$

Le plus grand est donc $20\,\%$ de $130$. Un petit pourcentage d'un grand nombre n'est pas forcément grand : il faut comparer les résultats, pas les pourcentages.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
