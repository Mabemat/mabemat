---
title: "Semaine 15 - Quartiles, fonctions affines et révisions"
layout: "automatismes-2nde"
auto_number: 15
weight: 15
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
On considère la série suivante, rangée dans l'ordre croissant :

$$\begin{aligned}& 2\ ;\ 4\ ;\ 5\ ;\ 5\ ;\ 7 \\ & 8\ ;\ 10\ ;\ 11\ ;\ 13\ ;\ 15\end{aligned}$$

Déterminer le premier quartile $Q_1$, le troisième quartile $Q_3$, puis l'écart interquartile.
---CORR---
La série compte $10$ valeurs.

Pour $Q_1$, on calcule le quart de l'effectif :

$$\dfrac{10}{4}=2{,}5$$

Ce nombre n'est pas entier, on prend l'entier immédiatement supérieur : $Q_1$ est la valeur de rang $3$.

$$Q_1={\color{#4A5D7A}5}$$

Pour $Q_3$, on calcule les trois quarts de l'effectif :

$$\dfrac{3\times 10}{4}=7{,}5$$

Ce nombre n'est pas entier, on prend l'entier immédiatement supérieur : $Q_3$ est la valeur de rang $8$.

$$Q_3={\color{#4A5D7A}11}$$

L'écart interquartile est la différence entre les deux quartiles :

$$\begin{aligned}
Q_3-Q_1 &= 11-5 \\
&= {\color{#4A5D7A}6}
\end{aligned}$$

Attention : on ne prend pas la moyenne des valeurs de rangs $2$ et $3$, comme on le ferait pour une médiane.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Soit $f$ la fonction affine définie sur $\mathbb{R}$ par $f(x)=-2x+7$.

**a.** Calculer l'image de $-3$ par $f$.

**b.** Déterminer l'antécédent de $1$ par $f$.
---CORR---
**a.** On remplace $x$ par $-3$, sans oublier les parenthèses :

$$\begin{aligned}
f(-3) &= -2\times(-3)+7 \\
&= 6+7 \\
&= {\color{#4A5D7A}13}
\end{aligned}$$

**b.** On résout l'équation $f(x)=1$. On retranche $7$ à chaque membre, puis on divise par $-2$ :

$$\begin{aligned}
-2x+7 &= 1 \\
-2x &= -6 \\
x &= \dfrac{-6}{-2} \\
x &= {\color{#4A5D7A}3}
\end{aligned}$$

Vérification :

$$\begin{aligned}
f(3) &= -2\times 3+7 \\
&= 1
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(x)=3(x-2)+5$.

Montrer que $g$ est une fonction affine, donner son coefficient directeur et son ordonnée à l'origine.\
En déduire son sens de variation.
---CORR---
On développe puis on réduit l'expression :

$$\begin{aligned}
g(x) &= 3(x-2)+5 \\
&= 3x-6+5 \\
&= {\color{#4A5D7A}3x-1}
\end{aligned}$$

$g(x)$ s'écrit sous la forme $mx+p$ : $g$ est une fonction affine, avec

$$m={\color{#4A5D7A}3} \qquad\text{et}\qquad p={\color{#4A5D7A}-1}$$

Comme $m=3>0$ :

$$g\ \text{est}\ {\color{#4A5D7A}\text{croissante}}\ \text{sur}\ \mathbb{R}$$

Attention : l'ordonnée à l'origine n'est pas $5$. Il faut d'abord développer pour lire $m$ et $p$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$(2x-8)(3x+6)=0$$
---CORR---
Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul :

$$\begin{alignedat}{2}
2x-8 &= 0 &\qquad\text{ou}\qquad 3x+6 &= 0 \\
2x &= 8 & 3x &= -6 \\
x &= \dfrac{8}{2} & x &= \dfrac{-6}{3} \\
x &= 4 & x &= -2
\end{alignedat}$$

$$S={\color{#4A5D7A}\left\lbrace -2\,;\,4\right\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le prix d'un article augmente de $20\,\%$, puis baisse de $20\,\%$.

Au total, le prix de l'article a :

<div class="qcm-choix">
<span><strong>A.</strong> retrouvé sa valeur de départ</span>
<span><strong>B.</strong> baissé de $4\,\%$</span>
<span><strong>C.</strong> augmenté de $4\,\%$</span>
<span><strong>D.</strong> baissé de $40\,\%$</span>
</div>
---CORR---
Une hausse de $20\,\%$ revient à multiplier par $\textcolor{#D36740}{1{,}2}$, et une baisse de $20\,\%$ à multiplier par $\textcolor{#5E9B4B}{0{,}8}$. Pour des évolutions successives, on multiplie les coefficients multiplicateurs :

$$\begin{aligned}
\text{CM} &= \textcolor{#D36740}{1{,}2}\times\textcolor{#5E9B4B}{0{,}8} \\
&= 0{,}96 \\
&= 1-0{,}04 \\
&= 1-\dfrac{\color{#4A5D7A}4}{100}
\end{aligned}$$

Le prix a donc baissé de ${\color{#4A5D7A}4\,\%}$.

La réponse A est le piège : la baisse de $20\,\%$ porte sur un prix plus grand que le prix de départ, elle fait donc perdre plus que ce que la hausse avait fait gagner.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
La représentation graphique de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=-2x+3$ passe par le point de coordonnées :

<div class="qcm-choix">
<span><strong>A.</strong> $(0\,;\,-2)$</span>
<span><strong>B.</strong> $(1\,;\,1)$</span>
<span><strong>C.</strong> $(2\,;\,1)$</span>
<span><strong>D.</strong> $(3\,;\,0)$</span>
</div>
---CORR---
Un point appartient à la représentation graphique de $f$ si son ordonnée est l'image de son abscisse. On calcule l'image de l'abscisse de chaque point :

$$\begin{aligned}
f(1) &= -2\times 1+3 \\
&= {\color{#4A5D7A}1}
\end{aligned}$$

Le point de coordonnées $(1\,;\,1)$ est donc sur la droite. Pour les autres : $f(0)=3$, $f(2)=-1$ et $f(3)=-3$, aucun ne convient. La réponse A confond l'ordonnée à l'origine avec le coefficient directeur.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
On considère la série suivante, rangée dans l'ordre croissant :

$$\begin{aligned}& 3\ ;\ 6\ ;\ 6\ ;\ 8\ ;\ 9 \\ & 12\ ;\ 14\ ;\ 14\ ;\ 17\ ;\ 20\end{aligned}$$

Déterminer le premier quartile $Q_1$, le troisième quartile $Q_3$, puis l'écart interquartile.
---CORR---
La série compte $10$ valeurs.

Pour $Q_1$, on calcule le quart de l'effectif :

$$\dfrac{10}{4}=2{,}5$$

Ce nombre n'est pas entier, on prend l'entier immédiatement supérieur : $Q_1$ est la valeur de rang $3$.

$$Q_1={\color{#4A5D7A}6}$$

Pour $Q_3$, on calcule les trois quarts de l'effectif :

$$\dfrac{3\times 10}{4}=7{,}5$$

Ce nombre n'est pas entier, on prend l'entier immédiatement supérieur : $Q_3$ est la valeur de rang $8$.

$$Q_3={\color{#4A5D7A}14}$$

L'écart interquartile est la différence entre les deux quartiles :

$$\begin{aligned}
Q_3-Q_1 &= 14-6 \\
&= {\color{#4A5D7A}8}
\end{aligned}$$

Attention : on ne prend pas la moyenne des valeurs de rangs $2$ et $3$, comme on le ferait pour une médiane.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Soit $f$ la fonction affine définie sur $\mathbb{R}$ par $f(x)=-3x+4$.

**a.** Calculer l'image de $-2$ par $f$.

**b.** Déterminer l'antécédent de $-5$ par $f$.
---CORR---
**a.** On remplace $x$ par $-2$, sans oublier les parenthèses :

$$\begin{aligned}
f(-2) &= -3\times(-2)+4 \\
&= 6+4 \\
&= {\color{#4A5D7A}10}
\end{aligned}$$

**b.** On résout l'équation $f(x)=-5$. On retranche $4$ à chaque membre, puis on divise par $-3$ :

$$\begin{aligned}
-3x+4 &= -5 \\
-3x &= -9 \\
x &= \dfrac{-9}{-3} \\
x &= {\color{#4A5D7A}3}
\end{aligned}$$

Vérification :

$$\begin{aligned}
f(3) &= -3\times 3+4 \\
&= -5
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(x)=-2(x+1)+7$.

Montrer que $g$ est une fonction affine, donner son coefficient directeur et son ordonnée à l'origine.\
En déduire son sens de variation.
---CORR---
On développe puis on réduit l'expression :

$$\begin{aligned}
g(x) &= -2(x+1)+7 \\
&= -2x-2+7 \\
&= {\color{#4A5D7A}-2x+5}
\end{aligned}$$

$g(x)$ s'écrit sous la forme $mx+p$ : $g$ est une fonction affine, avec

$$m={\color{#4A5D7A}-2} \qquad\text{et}\qquad p={\color{#4A5D7A}5}$$

Comme $m=-2<0$ :

$$g\ \text{est}\ {\color{#4A5D7A}\text{décroissante}}\ \text{sur}\ \mathbb{R}$$

Attention : l'ordonnée à l'origine n'est pas $7$. Il faut d'abord développer pour lire $m$ et $p$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$(3x-9)(2x+10)=0$$
---CORR---
Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul :

$$\begin{alignedat}{2}
3x-9 &= 0 &\qquad\text{ou}\qquad 2x+10 &= 0 \\
3x &= 9 & 2x &= -10 \\
x &= \dfrac{9}{3} & x &= \dfrac{-10}{2} \\
x &= 3 & x &= -5
\end{alignedat}$$

$$S={\color{#4A5D7A}\left\lbrace -5\,;\,3\right\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le prix d'un article augmente de $10\,\%$, puis baisse de $10\,\%$.

Au total, le prix de l'article a :

<div class="qcm-choix">
<span><strong>A.</strong> retrouvé sa valeur de départ</span>
<span><strong>B.</strong> augmenté de $1\,\%$</span>
<span><strong>C.</strong> baissé de $1\,\%$</span>
<span><strong>D.</strong> baissé de $20\,\%$</span>
</div>
---CORR---
Une hausse de $10\,\%$ revient à multiplier par $\textcolor{#D36740}{1{,}1}$, et une baisse de $10\,\%$ à multiplier par $\textcolor{#5E9B4B}{0{,}9}$. Pour des évolutions successives, on multiplie les coefficients multiplicateurs :

$$\begin{aligned}
\text{CM} &= \textcolor{#D36740}{1{,}1}\times\textcolor{#5E9B4B}{0{,}9} \\
&= 0{,}99 \\
&= 1-0{,}01 \\
&= 1-\dfrac{\color{#4A5D7A}1}{100}
\end{aligned}$$

Le prix a donc baissé de ${\color{#4A5D7A}1\,\%}$.

La réponse A est le piège : la baisse de $10\,\%$ porte sur un prix plus grand que le prix de départ, elle fait donc perdre plus que ce que la hausse avait fait gagner.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
La représentation graphique de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=4x-5$ passe par le point de coordonnées :

<div class="qcm-choix">
<span><strong>A.</strong> $(0\,;\,5)$</span>
<span><strong>B.</strong> $(2\,;\,4)$</span>
<span><strong>C.</strong> $(1\,;\,-1)$</span>
<span><strong>D.</strong> $(-1\,;\,-1)$</span>
</div>
---CORR---
Un point appartient à la représentation graphique de $f$ si son ordonnée est l'image de son abscisse. On calcule l'image de l'abscisse de chaque point :

$$\begin{aligned}
f(1) &= 4\times 1-5 \\
&= {\color{#4A5D7A}-1}
\end{aligned}$$

Le point de coordonnées $(1\,;\,-1)$ est donc sur la droite. Pour les autres : $f(0)=-5$, $f(2)=3$ et $f(-1)=-9$, aucun ne convient. La réponse A oublie le signe de l'ordonnée à l'origine.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
