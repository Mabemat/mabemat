---
title: "Semaine 19 - Équations avec racines carrées et repère du plan"
layout: "automatismes-2nde"
auto_number: 19
weight: 19
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $[0\,;\,+\infty[$ l'équation :

$$3\sqrt{x}-2=10$$
---CORR---
On isole d'abord la racine. On ajoute $2$ à chaque membre. On divise par $3$. Les deux membres étant positifs, on peut élever au carré :

$$\begin{aligned}
3\sqrt{x} &= 12 \\
\sqrt{x} &= 4 \\
x &= 4^2 \\
&= {\color{#4A5D7A}16}
\end{aligned}$$

Vérification :

$$\begin{aligned}
3\sqrt{16}-2 &= 3\times 4-2 \\
&= 10
\end{aligned}$$

La solution appartient bien à $[0\,;\,+\infty[$.

{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Résoudre dans $\left[0\,;\,+\infty\right[$ l'inéquation :

$$\sqrt{x}\leqslant 5$$
---CORR---
Les deux membres sont positifs, et la fonction racine carrée est croissante sur $\left[0\,;\,+\infty\right[$ : élever au carré ne change donc pas le sens de l'inégalité.

$$\sqrt{x}\leqslant 5 \iff x\leqslant 5^2 \iff x\leqslant 25$$

Sans oublier la condition d'existence $x\geqslant 0$ :

$$S={\color{#4A5D7A}\left[0\,;\,25\right]}$$

Vérification : $\sqrt{25}=5$, et $\sqrt{36}=6>5$, donc $36$ est bien exclu.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Dans un repère du plan, on donne le point $M\,(-2\,;\,5)$.

**a.** Donner les coordonnées du symétrique de $M$ par rapport à l'axe des ordonnées.

**b.** Donner les coordonnées du symétrique de $M$ par rapport à l'origine $O$.
---CORR---
**a.** Une symétrie par rapport à l'axe des ordonnées renvoie chaque point de l'autre côté de l'axe vertical : l'abscisse change de signe, l'ordonnée ne bouge pas.

$${\color{#4A5D7A}(2\,;\,5)}$$

**b.** Une symétrie par rapport à l'origine est un demi-tour autour de $O$ : les **deux** coordonnées changent de signe.

$${\color{#4A5D7A}(2\,;\,-5)}$$

Le repère se lit toujours dans le même ordre : d'abord l'abscisse, sur l'axe horizontal, puis l'ordonnée.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Écrire sous la forme $a\sqrt{b}$, avec $b$ le plus petit entier possible :

$$\sqrt{32}-\sqrt{8}$$
---CORR---
On extrait le plus grand carré parfait de chaque racine ($\textcolor{#D36740}{16}$ pour $32$, $\textcolor{#5E9B4B}{4}$ pour $8$), dans le même calcul :

$$\begin{aligned}
\sqrt{32}-\sqrt{8} &= \sqrt{\textcolor{#D36740}{16}\times 2}-\sqrt{\textcolor{#5E9B4B}{4}\times 2} \\
&= \textcolor{#D36740}{4}\sqrt{2}-\textcolor{#5E9B4B}{2}\sqrt{2} \\
&= \textcolor{#4A5D7A}{2\sqrt{2}}
\end{aligned}$$

Les deux termes ont la même partie irrationnelle $\sqrt{2}$ : on peut les soustraire comme des termes semblables.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Une droite passe par les points $A(-1\,;\,5)$ et $B(3\,;\,3)$.

Son coefficient directeur est :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{1}{2}$</span>
<span><strong>B.</strong> $-\dfrac{1}{2}$</span>
<span><strong>C.</strong> $-2$</span>
<span><strong>D.</strong> $2$</span>
</div>
---CORR---
Le coefficient directeur se calcule par la formule suivante, dans laquelle on remplace les coordonnées :

$$\begin{aligned}
m &= \dfrac{y_B-y_A}{x_B-x_A} \\
&= \dfrac{3-5}{3-(-1)} \\
&= \dfrac{-2}{4} \\
&= {\color{#4A5D7A}-\dfrac{1}{2}}
\end{aligned}$$

La droite descend, donc le coefficient doit être négatif : cela élimine déjà les réponses A et D. La réponse C inverse la fraction.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Un prix a doublé. Cela signifie que ce prix a augmenté de :

<div class="qcm-choix">
<span><strong>A.</strong> $200\,\%$</span>
<span><strong>B.</strong> $2\,\%$</span>
<span><strong>C.</strong> $50\,\%$</span>
<span><strong>D.</strong> $100\,\%$</span>
</div>
---CORR---
Doubler, c'est multiplier par $2$ : le coefficient multiplicateur vaut $2$.

Or ce coefficient s'écrit $1+\dfrac{t}{100}$ :

$$\begin{aligned}2 &= 1+\dfrac{t}{100} \\ \text{donc}\quad \dfrac{t}{100} &= 1 \\ \text{donc}\quad t &= {\color{#4A5D7A}100}\end{aligned}$$

La réponse A confond le coefficient $2$, exprimé en pourcentage, avec le taux d'évolution : augmenter de $200\,\%$ reviendrait à tripler le prix.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $[0\,;\,+\infty[$ l'équation :

$$4\sqrt{x}-3=17$$
---CORR---
On isole d'abord la racine. On ajoute $3$ à chaque membre. On divise par $4$. Les deux membres étant positifs, on peut élever au carré :

$$\begin{aligned}
4\sqrt{x} &= 20 \\
\sqrt{x} &= 5 \\
x &= 5^2 \\
&= {\color{#4A5D7A}25}
\end{aligned}$$

Vérification :

$$\begin{aligned}
4\sqrt{25}-3 &= 4\times 5-3 \\
&= 17
\end{aligned}$$

La solution appartient bien à $[0\,;\,+\infty[$.

{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Résoudre dans $\left[0\,;\,+\infty\right[$ l'inéquation :

$$\sqrt{x}>4$$
---CORR---
Les deux membres sont positifs, et la fonction racine carrée est croissante sur $\left[0\,;\,+\infty\right[$ : élever au carré ne change donc pas le sens de l'inégalité.

$$\sqrt{x}>4 \iff x>4^2 \iff x>16$$

L'inégalité est stricte, donc $16$ est exclu. La condition $x\geqslant 0$ est automatiquement vérifiée.

$$S={\color{#4A5D7A}\left]16\,;\,+\infty\right[}$$

Vérification : $\sqrt{16}=4$, ce qui ne convient pas car l'inégalité est stricte, et $\sqrt{25}=5>4$ convient.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Dans un repère du plan, on donne le point $N\,(4\,;\,-3)$.

**a.** Donner les coordonnées du symétrique de $N$ par rapport à l'axe des abscisses.

**b.** Donner les coordonnées du symétrique de $N$ par rapport à l'origine $O$.
---CORR---
**a.** Une symétrie par rapport à l'axe des abscisses renvoie chaque point de l'autre côté de l'axe horizontal : l'ordonnée change de signe, l'abscisse ne bouge pas.

$${\color{#4A5D7A}(4\,;\,3)}$$

**b.** Une symétrie par rapport à l'origine est un demi-tour autour de $O$ : les **deux** coordonnées changent de signe.

$${\color{#4A5D7A}(-4\,;\,3)}$$

Le repère se lit toujours dans le même ordre : d'abord l'abscisse, sur l'axe horizontal, puis l'ordonnée.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Écrire sous la forme $a\sqrt{b}$, avec $b$ le plus petit entier possible :

$$\sqrt{45}-\sqrt{20}$$
---CORR---
On extrait le plus grand carré parfait de chaque racine ($\textcolor{#D36740}{9}$ pour $45$, $\textcolor{#5E9B4B}{4}$ pour $20$), dans le même calcul :

$$\begin{aligned}
\sqrt{45}-\sqrt{20} &= \sqrt{\textcolor{#D36740}{9}\times 5}-\sqrt{\textcolor{#5E9B4B}{4}\times 5} \\
&= \textcolor{#D36740}{3}\sqrt{5}-\textcolor{#5E9B4B}{2}\sqrt{5} \\
&= \textcolor{#4A5D7A}{\sqrt{5}}
\end{aligned}$$

Les deux termes ont la même partie irrationnelle $\sqrt{5}$ : on peut les soustraire comme des termes semblables.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Une droite passe par les points $A(2\,;\,7)$ et $B(6\,;\,1)$.

Son coefficient directeur est :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{3}{2}$</span>
<span><strong>B.</strong> $-\dfrac{2}{3}$</span>
<span><strong>C.</strong> $-\dfrac{3}{2}$</span>
<span><strong>D.</strong> $-6$</span>
</div>
---CORR---
Le coefficient directeur se calcule par la formule suivante, dans laquelle on remplace les coordonnées :

$$\begin{aligned}
m &= \dfrac{y_B-y_A}{x_B-x_A} \\
&= \dfrac{1-7}{6-2} \\
&= \dfrac{-6}{4} \\
&= {\color{#4A5D7A}-\dfrac{3}{2}}
\end{aligned}$$

La droite descend, donc le coefficient doit être négatif : cela élimine déjà la réponse A. La réponse B inverse la fraction, et la réponse D oublie de diviser par l'écart des abscisses.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Un prix a triplé. Cela signifie que ce prix a augmenté de :

<div class="qcm-choix">
<span><strong>A.</strong> $200\,\%$</span>
<span><strong>B.</strong> $100\,\%$</span>
<span><strong>C.</strong> $3\,\%$</span>
<span><strong>D.</strong> $300\,\%$</span>
</div>
---CORR---
Tripler, c'est multiplier par $3$ : le coefficient multiplicateur vaut $3$.

Or ce coefficient s'écrit $1+\dfrac{t}{100}$ :

$$\begin{aligned}3 &= 1+\dfrac{t}{100} \\ \text{donc}\quad \dfrac{t}{100} &= 2 \\ \text{donc}\quad t &= {\color{#4A5D7A}200}\end{aligned}$$

La réponse D confond le coefficient $3$, exprimé en pourcentage, avec le taux d'évolution : le prix augmente de deux fois sa valeur, pas de trois fois.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
