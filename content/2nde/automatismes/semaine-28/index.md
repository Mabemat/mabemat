---
title: "Semaine 28 - Équations cartésienne et réduite d'une droite"
layout: "automatismes-2nde"
auto_number: 28
weight: 28
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
La droite $(d)$ a pour équation cartésienne $3x-2y+6=0$.

Le point $A(2\,;\,6)$ appartient-il à $(d)$ ?
---CORR---
Un point appartient à une droite si ses coordonnées vérifient l'équation. On remplace $x$ par $2$ et $y$ par $6$ dans le membre de gauche :

$$\begin{aligned}
3\times 2-2\times 6+6 &= 6-12+6 \\
&= 0
\end{aligned}$$

On obtient bien $0$, donc l'égalité $3x-2y+6=0$ est vérifiée :

$${\color{#4A5D7A}A\ \text{appartient à}\ (d)}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Donner l'équation réduite de la droite dont une équation cartésienne est :

$$2x-4y+8=0$$
---CORR---
L'équation réduite est de la forme $y=mx+p$ : il faut donc isoler $y$.

On commence par isoler le terme en $y$. On divise chaque membre par $-4$, sans oublier de diviser **les deux** termes de droite :

$$\begin{aligned}
-4y &= -2x-8 \\
y &= \dfrac{-2x-8}{-4} \\
&= \dfrac{-2}{-4}x+\dfrac{-8}{-4} \\
&= {\color{#4A5D7A}0{,}5x+2}
\end{aligned}$$

Le coefficient directeur vaut $0{,}5$ et l'ordonnée à l'origine $2$.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Déterminer l'équation réduite de la droite passant par les points $A(-1\,;\,5)$ et $B(3\,;\,-3)$.
---CORR---
La droite n'est pas verticale (les abscisses de $A$ et $B$ diffèrent) : son équation réduite est de la forme $y=mx+p$.

On calcule d'abord le coefficient directeur :

$$\begin{aligned}
m &= \dfrac{y_B-y_A}{x_B-x_A} \\
&= \dfrac{-3-5}{3-(-1)} \\
&= \dfrac{-8}{4} \\
&= -2
\end{aligned}$$

L'équation est donc $y=-2x+p$. On détermine $p$ en écrivant que $A$ appartient à la droite :

$$\begin{aligned}5 &= -2\times(-1)+p \\ \text{soit}\quad 5 &= 2+p \\ \text{donc}\quad p &= 3\end{aligned}$$

$${\color{#4A5D7A}y=-2x+3}$$

Vérification avec le point $B$, qui n'a pas servi au calcul de $p$ : $-2\times 3+3=-3$, c'est bien l'ordonnée de $B$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$2x^2-18=0$$
---CORR---
On isole $x^2$ : on ajoute $18$ à chaque membre, puis on divise par $2$. Comme $9>0$, l'équation $x^2=9$ admet ensuite deux solutions opposées :

$$\begin{alignedat}{2}
2x^2-18 &= 0 && \\
2x^2 &= 18 && \\
x^2 &= 9 && \\
x &= \sqrt{9} &\qquad\text{ou}\qquad x &= -\sqrt{9} \\
x &= 3 & x &= -3
\end{alignedat}$$

$$S=\textcolor{#4A5D7A}{\lbrace -3\,;\,3\rbrace}$$

L'erreur classique est de n'en donner qu'une : $(-3)^2$ vaut aussi $9$.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Les droites d'équations $y=-2x+1$ et $4x+2y-9=0$ sont :

<div class="qcm-choix">
<span><strong>A.</strong> sécantes</span>
<span><strong>B.</strong> confondues</span>
<span><strong>C.</strong> parallèles et distinctes</span>
<span><strong>D.</strong> perpendiculaires</span>
</div>
---CORR---
On met la seconde équation sous forme réduite :

$$\begin{aligned}2y &= -4x+9 \\ \text{donc}\quad y &= -2x+4{,}5\end{aligned}$$

Les deux coefficients directeurs valent $-2$ : les droites ont la même inclinaison. Les ordonnées à l'origine, $1$ et $4{,}5$, sont différentes : les droites ne se confondent pas.

$${\color{#4A5D7A}\text{Elles sont parallèles et distinctes.}}$$

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
La moyenne de la série $4\ ;\ 8\ ;\ 8\ ;\ 12$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $32$</span>
<span><strong>B.</strong> $8$</span>
<span><strong>C.</strong> $6$</span>
<span><strong>D.</strong> $10$</span>
</div>
---CORR---
On additionne les valeurs, puis on divise par leur nombre :

$$\begin{aligned}
\dfrac{4+8+8+12}{4} &= \dfrac{32}{4} \\
&= {\color{#4A5D7A}8}
\end{aligned}$$

La réponse A est la somme, pas la moyenne. Un contrôle rapide : la moyenne est toujours comprise entre la plus petite et la plus grande valeur, donc entre $4$ et $12$ ici, ce qui élimine déjà B.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
La droite $(d)$ a pour équation cartésienne $4x-3y-12=0$.

Le point $B(1\,;\,2)$ appartient-il à $(d)$ ?
---CORR---
Un point appartient à une droite si ses coordonnées vérifient l'équation. On remplace $x$ par $1$ et $y$ par $2$ dans le membre de gauche :

$$\begin{aligned}
4\times 1-3\times 2-12 &= 4-6-12 \\
&= -14
\end{aligned}$$

On n'obtient pas $0$, donc l'égalité $4x-3y-12=0$ n'est pas vérifiée :

$${\color{#4A5D7A}B\ \text{n'appartient pas à}\ (d)}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Donner l'équation réduite de la droite dont une équation cartésienne est :

$$3x-6y-18=0$$
---CORR---
L'équation réduite est de la forme $y=mx+p$ : il faut donc isoler $y$.

On commence par isoler le terme en $y$. On divise chaque membre par $-6$, sans oublier de diviser **les deux** termes de droite :

$$\begin{aligned}
-6y &= -3x+18 \\
y &= \dfrac{-3x+18}{-6} \\
&= \dfrac{-3}{-6}x+\dfrac{18}{-6} \\
&= {\color{#4A5D7A}0{,}5x-3}
\end{aligned}$$

Le coefficient directeur vaut $0{,}5$ et l'ordonnée à l'origine $-3$.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Déterminer l'équation réduite de la droite passant par les points $A(2\,;\,1)$ et $B(5\,;\,7)$.
---CORR---
La droite n'est pas verticale (les abscisses de $A$ et $B$ diffèrent) : son équation réduite est de la forme $y=mx+p$.

On calcule d'abord le coefficient directeur :

$$\begin{aligned}
m &= \dfrac{y_B-y_A}{x_B-x_A} \\
&= \dfrac{7-1}{5-2} \\
&= \dfrac{6}{3} \\
&= 2
\end{aligned}$$

L'équation est donc $y=2x+p$. On détermine $p$ en écrivant que $A$ appartient à la droite :

$$\begin{aligned}1 &= 2\times 2+p \\ \text{soit}\quad 1 &= 4+p \\ \text{donc}\quad p &= -3\end{aligned}$$

$${\color{#4A5D7A}y=2x-3}$$

Vérification avec le point $B$, qui n'a pas servi au calcul de $p$ : $2\times 5-3=7$, c'est bien l'ordonnée de $B$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$3x^2-75=0$$
---CORR---
On isole $x^2$ : on ajoute $75$ à chaque membre, puis on divise par $3$. Comme $25>0$, l'équation $x^2=25$ admet ensuite deux solutions opposées :

$$\begin{alignedat}{2}
3x^2-75 &= 0 && \\
3x^2 &= 75 && \\
x^2 &= 25 && \\
x &= \sqrt{25} &\qquad\text{ou}\qquad x &= -\sqrt{25} \\
x &= 5 & x &= -5
\end{alignedat}$$

$$S=\textcolor{#4A5D7A}{\lbrace -5\,;\,5\rbrace}$$

L'erreur classique est de n'en donner qu'une : $(-5)^2$ vaut aussi $25$.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Les droites d'équations $y=3x+2$ et $6x-2y+1=0$ sont :

<div class="qcm-choix">
<span><strong>A.</strong> parallèles et distinctes</span>
<span><strong>B.</strong> sécantes</span>
<span><strong>C.</strong> confondues</span>
<span><strong>D.</strong> perpendiculaires</span>
</div>
---CORR---
On met la seconde équation sous forme réduite :

$$\begin{aligned}-2y &= -6x-1 \\ \text{donc}\quad y &= 3x+0{,}5\end{aligned}$$

Les deux coefficients directeurs valent $3$ : les droites ont la même inclinaison. Les ordonnées à l'origine, $2$ et $0{,}5$, sont différentes : les droites ne se confondent pas.

$${\color{#4A5D7A}\text{Elles sont parallèles et distinctes.}}$$

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
La moyenne de la série $5\ ;\ 9\ ;\ 9\ ;\ 13$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $36$</span>
<span><strong>B.</strong> $11$</span>
<span><strong>C.</strong> $7$</span>
<span><strong>D.</strong> $9$</span>
</div>
---CORR---
On additionne les valeurs, puis on divise par leur nombre :

$$\begin{aligned}
\dfrac{5+9+9+13}{4} &= \dfrac{36}{4} \\
&= {\color{#4A5D7A}9}
\end{aligned}$$

La réponse A est la somme, pas la moyenne. Un contrôle rapide : la moyenne est toujours comprise entre la plus petite et la plus grande valeur, donc entre $5$ et $13$ ici, ce qui élimine déjà A.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
