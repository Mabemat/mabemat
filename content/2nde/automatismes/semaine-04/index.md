---
title: "Semaine 4 - Factorisation, fractions et pourcentages"
layout: "automatismes-2nde"
auto_number: 4
weight: 4
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Un collège compte $480$ élèves.

**a.** $35\,\%$ des élèves sont en sixième. Combien y a-t-il d'élèves de sixième ?

**b.** $216$ élèves sont demi-pensionnaires. Quelle proportion des élèves cela représente-t-il, en pourcentage ?
---CORR---
**a.** Prendre $35\,\%$ d'un nombre, c'est le multiplier par $\dfrac{35}{100}=0{,}35$ :

$$480\times 0{,}35={\color{#4A5D7A}168}$$

Il y a donc $168$ élèves de sixième.

**b.** Une proportion est un quotient : la partie divisée par le tout.

$$\begin{aligned}
p &= \dfrac{216}{480} \\
&= 0{,}45 \\
&= {\color{#4A5D7A}45\,\%}
\end{aligned}$$

Vérification : $45\,\%$ de $480$ vaut $480\times 0{,}45=216$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Factoriser :

$$B=9x^2-30x+25$$
---CORR---
Trois termes, dont deux sont des carrés : on cherche l'identité remarquable $a^2-2ab+b^2=(a-b)^2$, avec $\textcolor{#D36740}{a=3x}$ et $\textcolor{#5E9B4B}{b=5}$. On fait apparaître les carrés et le double produit dans le même calcul :

$$\begin{aligned}
B &= 9x^2-30x+25 \\
&= {\textcolor{#D36740}{(3x)}}^2-2\times\textcolor{#D36740}{3x}\times\textcolor{#5E9B4B}{5}+{\textcolor{#5E9B4B}{5}}^2 \\
&= \textcolor{#4A5D7A}{(3x-5)^2}
\end{aligned}$$

Le double produit $2\times 3x\times 5=30x$ est bien le terme du milieu, au signe près.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Soit $x$ un réel non nul. Écrire sous la forme d'un seul quotient :

$$C=\dfrac{3}{x}+\dfrac{x-2}{2x}$$
---CORR---
Le dénominateur commun est $2x$. On transforme la première fraction (en orange) puis on additionne les numérateurs, dans le même calcul :

$$\begin{aligned}
C &= \textcolor{#D36740}{\dfrac{3}{x}}+\dfrac{x-2}{2x} \\
&= \textcolor{#D36740}{\dfrac{3\times 2}{x\times 2}}+\dfrac{x-2}{2x} \\
&= \textcolor{#D36740}{\dfrac{6}{2x}}+\dfrac{x-2}{2x} \\
&= \dfrac{\textcolor{#D36740}{6}+x-2}{2x} \\
&= \textcolor{#4A5D7A}{\dfrac{x+4}{2x}}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
On donne les intervalles $I=\left]-\infty\,;\,4\right[$ et $J=\left[-1\,;\,7\right]$.

Déterminer $I\cap J$.
---CORR---
On traduit par des inégalités : $x\in I$ signifie $x<4$, et $x\in J$ signifie $-1\leqslant x\leqslant 7$.

On place les deux intervalles sur une droite graduée, $I$ en bleu et $J$ en rouge :

<img src="/mabemat/images/automatismes/2nde/s04-q04.svg" alt="Droite graduée : I en bleu, J en rouge, leur intersection" style="display:block;margin:1rem auto;width:100%;max-width:560px;">

Un réel appartient à $I\cap J$ s'il vérifie les deux conditions à la fois, donc si $-1\leqslant x<4$. C'est la zone où les deux traits se superposent.

$$I\cap J={\color{#4A5D7A}\left[-1\,;\,4\right[}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Une simplification de $6x-\dfrac{x}{6}$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{37}{6}x$</span>
<span><strong>B.</strong> $-\dfrac{35}{6}x$</span>
<span><strong>C.</strong> $\dfrac{35}{6}x$</span>
<span><strong>D.</strong> $\dfrac{5}{6}x$</span>
</div>
---CORR---
Les deux termes contiennent $x$ : il s'agit d'une soustraction de fractions de dénominateur $6$. On écrit $\textcolor{#D36740}{6x}$ sur $6$ dans le même calcul :

$$\begin{aligned}
6x-\dfrac{x}{6} &= \textcolor{#D36740}{\dfrac{6x\times 6}{6}}-\dfrac{x}{6} \\
&= \textcolor{#D36740}{\dfrac{36x}{6}}-\dfrac{x}{6} \\
&= \dfrac{\textcolor{#D36740}{36x}-x}{6} \\
&= \textcolor{#4A5D7A}{\dfrac{35}{6}x}
\end{aligned}$$

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
On donne la relation $7a+4y=3$. On cherche à isoler $a$. On a :

<div class="qcm-choix">
<span><strong>A.</strong> $a=\dfrac{3}{7}-4y$</span>
<span><strong>B.</strong> $a=\dfrac{4y-3}{7}$</span>
<span><strong>C.</strong> $a=-4y+3$</span>
<span><strong>D.</strong> $a=\dfrac{3-4y}{7}$</span>
</div>
---CORR---
On isole d'abord le terme contenant $a$, en retranchant $4y$ dans chaque membre, puis on divise chaque membre par $7$ :

$$\begin{aligned}
7a+4y &= 3 \\
7a &= 3-4y \\
a &= \textcolor{#4A5D7A}{\dfrac{3-4y}{7}}
\end{aligned}$$

Attention : c'est **tout** le membre de droite qui est divisé par $7$, d'où la barre de fraction qui englobe les deux termes.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Un lycée compte $750$ élèves.

**a.** $24\,\%$ des élèves sont en terminale. Combien y a-t-il d'élèves de terminale ?

**b.** $330$ élèves sont externes. Quelle proportion des élèves cela représente-t-il, en pourcentage ?
---CORR---
**a.** Prendre $24\,\%$ d'un nombre, c'est le multiplier par $\dfrac{24}{100}=0{,}24$ :

$$750\times 0{,}24={\color{#4A5D7A}180}$$

Il y a donc $180$ élèves de terminale.

**b.** Une proportion est un quotient : la partie divisée par le tout.

$$\begin{aligned}
p &= \dfrac{330}{750} \\
&= 0{,}44 \\
&= {\color{#4A5D7A}44\,\%}
\end{aligned}$$

Vérification : $44\,\%$ de $750$ vaut $750\times 0{,}44=330$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Factoriser :

$$B=4x^2+28x+49$$
---CORR---
Trois termes, dont deux sont des carrés : on cherche l'identité remarquable $a^2+2ab+b^2=(a+b)^2$, avec $\textcolor{#D36740}{a=2x}$ et $\textcolor{#5E9B4B}{b=7}$. On fait apparaître les carrés et le double produit dans le même calcul :

$$\begin{aligned}
B &= 4x^2+28x+49 \\
&= {\textcolor{#D36740}{(2x)}}^2+2\times\textcolor{#D36740}{2x}\times\textcolor{#5E9B4B}{7}+{\textcolor{#5E9B4B}{7}}^2 \\
&= \textcolor{#4A5D7A}{(2x+7)^2}
\end{aligned}$$

Le double produit $2\times 2x\times 7=28x$ est bien le terme du milieu.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Soit $x$ un réel non nul. Écrire sous la forme d'un seul quotient :

$$C=\dfrac{5}{x}+\dfrac{x+3}{3x}$$
---CORR---
Le dénominateur commun est $3x$. On transforme la première fraction (en orange) puis on additionne les numérateurs, dans le même calcul :

$$\begin{aligned}
C &= \textcolor{#D36740}{\dfrac{5}{x}}+\dfrac{x+3}{3x} \\
&= \textcolor{#D36740}{\dfrac{5\times 3}{x\times 3}}+\dfrac{x+3}{3x} \\
&= \textcolor{#D36740}{\dfrac{15}{3x}}+\dfrac{x+3}{3x} \\
&= \dfrac{\textcolor{#D36740}{15}+x+3}{3x} \\
&= \textcolor{#4A5D7A}{\dfrac{x+18}{3x}}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
On donne les intervalles $I=\left]-\infty\,;\,2\right]$ et $J=\left[-3\,;\,6\right[$.

Déterminer $I\cap J$.
---CORR---
On traduit par des inégalités : $x\in I$ signifie $x\leqslant 2$, et $x\in J$ signifie $-3\leqslant x<6$.

On place les deux intervalles sur une droite graduée, $I$ en bleu et $J$ en rouge :

<img src="/mabemat/images/automatismes/2nde/s04d-q04.svg" alt="Droite graduée : I en bleu, J en rouge, leur intersection" style="display:block;margin:1rem auto;width:100%;max-width:560px;">

Un réel appartient à $I\cap J$ s'il vérifie les deux conditions à la fois, donc si $-3\leqslant x\leqslant 2$. C'est la zone où les deux traits se superposent.

$$I\cap J={\color{#4A5D7A}\left[-3\,;\,2\right]}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Une simplification de $10x-\dfrac{x}{10}$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{99}{10}x$</span>
<span><strong>B.</strong> $\dfrac{101}{10}x$</span>
<span><strong>C.</strong> $\dfrac{9}{10}x$</span>
<span><strong>D.</strong> $-\dfrac{99}{10}x$</span>
</div>
---CORR---
Les deux termes contiennent $x$ : il s'agit d'une soustraction de fractions de dénominateur $10$. On écrit $\textcolor{#D36740}{10x}$ sur $10$ dans le même calcul :

$$\begin{aligned}
10x-\dfrac{x}{10} &= \textcolor{#D36740}{\dfrac{10x\times 10}{10}}-\dfrac{x}{10} \\
&= \textcolor{#D36740}{\dfrac{100x}{10}}-\dfrac{x}{10} \\
&= \dfrac{\textcolor{#D36740}{100x}-x}{10} \\
&= \textcolor{#4A5D7A}{\dfrac{99}{10}x}
\end{aligned}$$

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
On donne la relation $5x-3c=2$. On cherche à isoler $x$. On a :

<div class="qcm-choix">
<span><strong>A.</strong> $x=\dfrac{2-3c}{5}$</span>
<span><strong>B.</strong> $x=\dfrac{2+3c}{5}$</span>
<span><strong>C.</strong> $x=\dfrac{2}{5}+3c$</span>
<span><strong>D.</strong> $x=2+3c$</span>
</div>
---CORR---
On isole d'abord le terme contenant $x$, en ajoutant $3c$ dans chaque membre, puis on divise chaque membre par $5$ :

$$\begin{aligned}
5x-3c &= 2 \\
5x &= 2+3c \\
x &= \textcolor{#4A5D7A}{\dfrac{2+3c}{5}}
\end{aligned}$$

Attention : c'est **tout** le membre de droite qui est divisé par $5$, d'où la barre de fraction qui englobe les deux termes.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
